/* The living pixel sky behind every page, plus the sparkle layer in front of it. */
(() => {
const sky = document.getElementById("sky"), fx = document.getElementById("fx");
const g = sky.getContext("2d"), f = fx.getContext("2d");
let place = "", quiet = false;   // fewer petals and no cursor trail on pages people read closely
let W, H, px, back, clouds, lights, petals, hearts, bits = [], calm = false, shot = null, tick = 0;
let seed; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const R = Math.random, night = () => document.documentElement.dataset.theme === "night";
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const DAY = { sky: ["#c3e3fb", "#cfe7fc", "#dfe8fb", "#f0e2f3", "#fadde9", "#fde3ea", "#fef0ea", "#fff6e8"], hills: ["#fccddd", "#d4eacf", "#badcbd"], tuft: "#a2cda9", trunk: ["#9a6d65", "#b48780"], bloom: ["#ee92b4", "#fbabc6", "#fdc7da", "#ffe6ee"], cloud: ["#ffffff", "#fdf1f6", "#f5e3f0"] };
const NIGHT = { sky: ["#19133a", "#241a4a", "#33265e", "#453372", "#5a4081", "#754f8c", "#925f95", "#ae7099"], hills: ["#5b3580", "#3b2566", "#2a1a50"], tuft: "#4b3280", trunk: ["#3b2145", "#54305c"], bloom: ["#a3558f", "#cb6fa5", "#ea96bf", "#fbcbe0"], cloud: ["#8a63b5", "#744fa3", "#5f3f91"] };

const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
function blob(c, x, y, r) { for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); c.fillRect(Math.round(x - w), Math.round(y + j), w * 2 + 1, 1); } }

function tree(c, x, y, size, dir, T) {
  const tips = [];
  const grow = (x, y, a, len, w, n) => {
    const steps = Math.ceil(len), bend = (rnd() - .5) * .5;
    for (let i = 0; i < steps; i++) { a += bend / steps; x += Math.cos(a); y += Math.sin(a); const t = Math.max(1, Math.round(w * (1 - i / steps * .35)));
      c.fillStyle = T.trunk[0]; c.fillRect(Math.round(x - t / 2), Math.round(y), t, 1); if (t > 2) { c.fillStyle = T.trunk[1]; c.fillRect(Math.round(x - t / 2), Math.round(y), Math.ceil(t / 3), 1); } }
    if (n < 3) tips.push([x, y]);
    if (n > 0) { const k = n > 2 ? 2 : 3; for (let i = 0; i < k; i++) grow(x, y, a + (i - (k - 1) / 2) * .75 + (rnd() - .5) * .35 + dir * .1, len * (.66 + rnd() * .18), w * .62, n - 1); }
  };
  grow(x, y, -Math.PI / 2 + dir * .14, size * .34, size * .085, 4);
  const puffs = tips.flatMap(([a, b]) => Array.from({ length: 3 }, () => [a + (rnd() - .5) * size * .13, b + (rnd() - .6) * size * .11, size * (.03 + rnd() * .032)]));
  T.bloom.forEach((color, i) => { c.fillStyle = color; puffs.forEach(([a, b, r]) => blob(c, a - i * r * .22, b - i * r * .26, Math.max(1, Math.round(r * (1.15 - i * .27))))); });
  puffs.forEach(([a, b, r]) => { for (let i = 0; i < 3; i++) { c.fillStyle = T.bloom[1 + Math.floor(rnd() * 3)]; c.fillRect(Math.round(a + (rnd() - .5) * r * 3), Math.round(b + (rnd() - .5) * r * 2.6), 2, 1); } });
}
function cloud(T, s) {
  const w = Math.round(46 * s), h = Math.round(20 * s), [c, x] = mk(w, h);
  T.cloud.slice().reverse().forEach((color, i) => { x.fillStyle = color; const o = (2 - i) * 1.6 * s;
    [[10, 14, 5], [18, 9, 7], [28, 11, 7.5], [37, 14, 5]].forEach(([a, b, r]) => blob(x, a * s, b * s + o - 1, Math.round((r - (i * .4)) * s))); });
  x.clearRect(0, Math.round(17 * s), w, h); return c;
}
function build() {
  px = innerWidth < 700 ? 3 : 4; W = Math.ceil(innerWidth / px); H = Math.ceil(innerHeight / px);
  for (const c of [sky, fx]) { c.width = W; c.height = H; }
  const T = night() ? NIGHT : DAY; let c; [back, c] = mk(W, H); seed = 77;
  // Every gap between two sky colors gets two in-between shades, which keeps the pixel dots faint.
  const hex = v => [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)), S = T.sky.flatMap((v, i) => { const a = hex(v), b = hex(T.sky[i + 1] || v); return (T.sky[i + 1] ? [0, 1, 2] : [0]).map(k => `rgb(${a.map((q, j) => Math.round(q + (b[j] - q) * k / 3))})`); });
  const horizon = H * .86, n = S.length;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = Math.min(n - 1.001, y / horizon * (n - 1)), i = Math.floor(v);
    c.fillStyle = S[Math.min(n - 1, i + ((v - i) * 16 > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0))]; c.fillRect(x, y, 1, 1);
  }
  if (!quiet) {   // the sun and moon stay on Home and Interests, and only smile on Interests
  const mx = Math.round(W * (W > 230 ? .8 : .84)), my = Math.round(W > 230 ? 36 : H * .17), r = W > 230 ? 13 : 9;
  c.globalAlpha = .22; c.fillStyle = night() ? "#ffd9f2" : "#fff6d6"; blob(c, mx, my, r + 9); blob(c, mx, my, r + 4); c.globalAlpha = 1;
  c.fillStyle = night() ? "#fff0c9" : "#fde494"; blob(c, mx, my, r);
  if (night()) { c.fillStyle = "#f2d6b0"; blob(c, mx - 5, my - 4, 2); blob(c, mx + 6, my + 1, 1); blob(c, mx + 2, my - 8, 1); }
  else for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = "#fde494"; blob(c, mx + Math.cos(a) * (r + 5), my + Math.sin(a) * (r + 5), 1); }
  if (place === "interests") { c.fillStyle = "#7a4a5c"; c.fillRect(mx - 5, my, 2, 2); c.fillRect(mx + 4, my, 2, 2); c.fillRect(mx - 1, my + 3, 3, 1); c.fillStyle = "#ff9dc0"; c.fillRect(mx - 8, my + 3, 2, 1); c.fillRect(mx + 7, my + 3, 2, 1); } }
  const hill = (color, base, amp, freq, ph, dots) => { for (let x = 0; x < W; x++) { const y = Math.round(H * base + Math.sin(x / W * freq + ph) * amp); c.fillStyle = color; c.fillRect(x, y, 1, H); if (dots && rnd() < .12) { c.fillStyle = T.tuft; c.fillRect(x, y + 2 + Math.floor(rnd() * 14), 1, 2); } if (dots && rnd() < .05) { c.fillStyle = T.bloom[2]; c.fillRect(x, y + 3 + Math.floor(rnd() * 14), 2, 1); } } };
  hill(T.hills[0], .84, 5, 7, 1); hill(T.hills[1], .89, 4, 5, 3, 1);
  const big = Math.min(H * .62, W * .5);
  if (W > 230) { tree(c, W * .055, H * .95, big, 1, T); tree(c, W * .965, H * .96, big * .86, -1, T); tree(c, W * .2, H * .9, big * .3, -1, T); tree(c, W * .8, H * .91, big * .34, 1, T); }
  else { tree(c, W * .06, H * .96, big * .9, 1, T); tree(c, W * .95, H * .97, big * .8, -1, T); }
  hill(T.hills[2], .955, 2.5, 6, .5, 1);
  clouds = Array.from({ length: W > 230 ? 6 : 4 }, (_, i) => ({ c: cloud(T, [1.25, .8, 1, .6, 1.4, .7][i]), x: (i * .19 + .03) * W, y: H * [.1, .27, .06, .4, .3, .16][i], v: .035 + i % 3 * .025 }));
  lights = Array.from({ length: Math.round(W * H / (night() ? 700 : 2600)) }, () => ({ x: R() * W | 0, y: R() * H * .72 | 0, p: R() * 9, s: R() < .22 }));
  petals = Array.from({ length: Math.round(W / 9) }, () => ({ x: R() * W, y: R() * H, v: .16 + R() * .3, w: R() * 6.3, k: R() * 3 | 0 }));
  hearts = Array.from({ length: W > 230 ? 6 : 3 }, () => ({ x: R() * W, y: R() * H, v: .1 + R() * .12, w: R() * 6 }));
  frame();
}
const plus = (c, x, y, r, color) => { c.fillStyle = color; c.fillRect(x - r, y, r * 2 + 1, 1); c.fillRect(x, y - r, 1, r * 2 + 1); };
const HEART = [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]];
const heart = (c, x, y, color) => { c.fillStyle = color; HEART.forEach(([a, b]) => c.fillRect(x + a | 0, y + b | 0, 1, 1)); };
function frame() {
  const N = night(), T = N ? NIGHT : DAY; tick++;
  g.drawImage(back, 0, 0);
  for (const s of lights) { const a = Math.sin(tick * .06 + s.p); if (a < -.3) continue; if (s.s && a > .35) plus(g, s.x, s.y, a > .8 ? 2 : 1, N ? "#fff3d6" : "#ffffff"); else { g.fillStyle = N ? (a > .5 ? "#ffffff" : "#c9a9ee") : "#ffffff"; g.fillRect(s.x, s.y, 1, 1); } }
  for (const c of clouds) { if (!calm) c.x += c.v; if (c.x > W + 4) c.x = -c.c.width; g.globalAlpha = N ? .55 : .95; g.drawImage(c.c, c.x | 0, c.y | 0); g.globalAlpha = 1; }
  if (N) { // fireflies and the odd shooting star
    for (let i = 0; i < 16; i++) { const x = (i * .0637 * W * 1.3 + Math.sin(tick * .012 + i * 2) * 14) % W, y = H * .7 + (i * 29 % 40) / 40 * H * .24 + Math.cos(tick * .017 + i) * 7, a = Math.sin(tick * .08 + i * 1.7); if (a > 0) { g.globalAlpha = a * .4; g.fillStyle = "#ffe28a"; blob(g, x, y, 2); g.globalAlpha = 1; g.fillStyle = "#fff6c4"; g.fillRect(x | 0, y | 0, 1, 1); } }
    if (!calm && !shot && R() < .004) shot = { x: R() * W * .6, y: R() * H * .25, l: 26 };
    if (shot) { for (let i = 0; i < 9; i++) { g.globalAlpha = 1 - i / 9; g.fillStyle = "#fff"; g.fillRect(shot.x - i * 2 | 0, shot.y - i | 0, 2, 1); } g.globalAlpha = 1; shot.x += 5; shot.y += 2.5; if (!--shot.l) shot = null; }
  }
  if (!calm) {
    for (const h of quiet ? [] : hearts) { h.y -= h.v; h.w += .03; if (h.y < -6) { h.y = H + 4; h.x = R() * W; } heart(g, h.x + Math.sin(h.w) * 4, h.y, N ? "#f7a3c8" : "#f794b4"); }
    for (const p of quiet ? petals.slice(0, 5) : petals) { p.y += p.v; p.w += .045; p.x += .1 + Math.sin(p.w) * .28; if (p.y > H) { p.y = -3; p.x = R() * W * 1.1 - W * .1; } if (p.x > W) p.x = -2;
      const x = p.x | 0, y = p.y | 0, t = Math.sin(p.w) > 0; g.fillStyle = T.bloom[p.k]; if (t) { g.fillRect(x, y, 2, 1); g.fillRect(x + 1, y + 1, 2, 1); } else { g.fillRect(x + 1, y, 1, 1); g.fillRect(x, y + 1, 2, 1); } g.fillStyle = T.bloom[3]; g.fillRect(x + 1, y, 1, 1); }
  }
}
function particles() {
  f.clearRect(0, 0, W, H);
  bits = bits.filter(b => b.l > 0);
  for (const b of bits) { b.l--; b.x += b.vx; b.y += b.vy; b.vy += b.g; const x = b.x | 0, y = b.y | 0, r = b.l / b.m;
    if (b.k === "heart") heart(f, x, y, b.c); else if (b.k === "petal") { f.fillStyle = b.c; f.fillRect(x, y, 2, 1); f.fillRect(x + 1, y + 1, 1, 1); } else plus(f, x, y, r > .66 ? 1 : r > .33 ? 2 : 0, b.c); }
  if (wipe) drawWipe();
}
const HUES = ["#fff3c9", "#ffffff", "#ffb6cd", "#f58ba5", "#b5dcfa"];
const burst = (cx, cy, n = 18, kind) => { if (calm || quiet) return; for (let i = 0; i < n; i++) { const a = R() * 6.283, v = .5 + R() * 2.2, l = 14 + R() * 18; bits.push({ x: cx / px, y: cy / px, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6, g: .06, l, m: l, c: Array.isArray(kind) ? kind[i % kind.length] : kind === "heart" ? ["#ff6fa5", "#ff9dc4", "#ffd0e4"][i % 3] : HUES[i % 5], k: Array.isArray(kind) ? "spark" : kind || (i % 5 ? "spark" : "heart") }); } };
/* hearts that drift up slowly, for petting */
const lift = (cx, cy, n = 5) => { if (calm) return; for (let i = 0; i < n; i++) { const l = 26 + R() * 22; bits.push({ x: cx / px + (R() - .5) * 18, y: cy / px - R() * 4, vx: (R() - .5) * .3, vy: -.45 - R() * .4, g: 0, l, m: l, c: ["#e0475f", "#f58ba5", "#ffb6cd"][i % 3], k: "heart" }); } };
const rain = colors => { for (let i = 0; i < 160; i++) { const l = 60 + R() * 70; bits.push({ x: R() * W, y: -R() * H * .5, vx: R() * .6 - .1, vy: .6 + R(), g: .012, l, m: l, c: (colors || ["#f794b4", "#ffcad9", "#b5dcfa", "#e0475f"])[i % (colors ? colors.length : 4)], k: i % 3 ? "petal" : "heart" }); } };
/* Page change: little tiles sweep across, the page swaps, the tiles sweep off. */
let wipe = null;
function drawWipe() {
  const t = Math.min(1, (performance.now() - wipe.t0) / 330), S = Math.ceil(W / (W > 230 ? 18 : 9)), tiles = ["#ffc3d6", "#ffdde7", "#cfe7fb", "#fff4e0"];
  for (let y = 0; y * S < H; y++) for (let x = 0; x * S < W; x++) { const d = (x * S / W + y * S / H) / 2, v = Math.max(0, Math.min(1, t * 1.9 - d * .9)), k = wipe.out ? 1 - v : v; if (k <= 0) continue;
    const s = Math.ceil(S * k), o = (S - s) / 2 | 0; f.fillStyle = tiles[(x + y * 3) % 4]; f.fillRect(x * S + o, y * S + o, s, s); if (k > .8) heart(f, x * S + S / 2 - 2, y * S + S / 2 - 2, "#ffffff"); }
  if (t >= 1) { const done = wipe.done; if (wipe.out) wipe = null; else wipe = { t0: performance.now() + 50, out: true }; if (done) done(); }
}
let lastT = 0, lx = 0, ly = 0;
addEventListener("pointermove", e => { if (calm || quiet || e.pointerType === "touch") return; if (Math.hypot(e.clientX - lx, e.clientY - ly) > 22) { lx = e.clientX; ly = e.clientY; const l = 16 + R() * 8; bits.push({ x: e.clientX / px + R() * 4 - 2, y: e.clientY / px + 2 + R() * 3, vx: 0, vy: .14, g: .01, l, m: l, c: HUES[R() * 5 | 0], k: R() < .16 ? "heart" : "spark" }); } }, { passive: true });
function loop(t) { requestAnimationFrame(loop); if (document.hidden || t - lastT < (wipe ? 16 : 38)) return; if (!wipe || tick % 2 === 0 || t - lastT > 38) { if (!calm) frame(); } lastT = t; if (bits.length || wipe || dirty) { particles(); dirty = bits.length || wipe; } }
let dirty = true, rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(build, 120); });
window.SCENE = { build, burst, rain, lift, setQuiet(v, name) { const k = v ? "quiet" : name; if (k !== place) { place = k; quiet = v; if (back) build(); } quiet = v; }, setCalm(v) { calm = v; bits = []; dirty = true; frame(); }, wipe(done) { if (calm || quiet) return done(); wipe = { t0: performance.now(), done }; dirty = true; } };
build(); requestAnimationFrame(loop);
})();
