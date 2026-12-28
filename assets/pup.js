/* How Toffee is drawn. Everything here is in sprite pixels on one small canvas,
   and turning around flips only this drawing, never his menu, words or anything else on the page. */
(() => {
const R = ART.rows, X = 5, Y = 16, W = 38, H = 35;               // where his 28 x 18 body sits on the canvas
const DAY = { o:"#6b3d2e", g:"#f3b562", l:"#ffe3ae", d:"#d58f42", k:"#33202a", p:"#ff7fa5", r:"#ff6f9f", w:"#fffaf2" };
const SUIT = { ...DAY, g:"#cf6a3c", d:"#8f4527", l:"#ffedd8" };  // red panda costume
const INK = { ...DAY, P:"#ff9dbb", Q:"#d9507a", b:"#a9d4f7", B:"#6ea6da", R:"#e8455f", G:"#7fbf7a", y:"#f8d465", Y:"#d39427", n:"#3f4d7d", N:"#5f70a8", t:"#a96b3d", s:"#eef3fb", K:"#3a2a3a" };
const TOP = R.stand.slice(0, 13), LOW = R.sniff.slice(0, 13), WAG = R.wag.slice(0, 13);
const row = "...........................", put = (s, i, t) => s.slice(0, i) + t + s.slice(i + t.length);
const FRONT = [row, put(row, 9, "ooooooooo"), put(row, 7, "oogggggggggoo"), put(row, 6, "oddgggggggggddo"), put(row, 6, "oddggkgggkggddo"), put(row, 6, "oddggggkggggddo"), put(row, 6, "oddglllklllgddo"), put(row, 7, "oooglllllgooo"), put(row, 10, "orrrrro"), put(row, 9, "ogglwlggo"), ...Array(4).fill(put(row, 9, "oggllLggo".replace("L", "l"))), put(row, 9, "oggogoggo"), put(row, 9, "oggo.oggo"), put(row, 9, "ollo.ollo"), put(row, 10, "oo...oo")];
const BACK = FRONT.map((r, i) => i >= 3 && i <= 6 ? put(row, 6, "oddgggggggggddo") : i === 7 ? put(row, 7, "ooogggggggooo") : i === 9 ? put(row, 9, "ogoollogo") : i >= 10 && i <= 11 ? put(row, 9, "ogollogo".padEnd(8) + "o").replace(" ", "g") : i >= 12 && i <= 13 ? put(row, 9, "ogggggggo") : r);
const cache = {}, sheet = (rows, pal, id) => cache[id + (pal === SUIT)] ||= ART.paint(rows, pal);

/* What he can wear. x and y are measured from his head (or back) when he stands. */
const WEAR = {
  bandana: { slot: "neck", x: 14, y: 6, a: ["oPPPPPo", ".oPwPPo", "..oPPo.", "...oo.."] },
  bow: { slot: "neck", x: 15, y: 5, a: ["oo.oo.", "obBbo.", "obBbo.", "oo.oo."] },
  tie: { slot: "neck", x: 17, y: 6, a: [".nnn.", "..n..", "..R..", ".nnn.", ".nRn.", "..n.."] },
  collar: { slot: "neck", x: 15, y: 6, a: ["oyyyyy", "..oyYy", "...yy."] },
  strawberry: { slot: "head", x: 14, y: -6, a: ["....G....", "..GGGGG..", ".oRRGRRo.", "oRyRRRyRo", "oRRRyRRRo", "oRyRRRRyo", ".ooooooo."] },
  chef: { slot: "head", x: 14, y: -7, a: ["..ooooo..", ".owwwwwo.", "owwwwwwwo", "owwswwswo", ".owswwso.", ".owwwwwo.", ".oPPPPPo.", "..ooooo.."] },
  flowers: { slot: "head", x: 14, y: -2, a: [".P..w..P.", "PyPwywPyP", "GPGGwGGPG"] },
  gradcap: { slot: "head", x: 12, y: -5, a: ["....oooo....", "..oonNNnoo..", "oonNNNNNNnoo", "..oonnnnoy..", "..onnnnnoy..", "...oooooYY.."] },
  nightcap: { slot: "head", x: 9, y: -6, a: [".......ooo...", ".....oobbbo..", "...oobbbwbbo.", ".oobbwbbbbbo.", "owwobbbbbbbbo", "owwoswswswsso", ".oo.ooooooooo"] },
  phones: { slot: "head", x: 14, y: -2, a: ["..ooooo..", ".oPPPPPo.", "oPooooo..", "oPo......", "oPPo.....", "oQQo.....", "oQQo.....", ".oo......"] },
  crown: { slot: "head", x: 15, y: -3, a: ["y..y..y", "yo.y.oy", "yyyyyyy", "yRyyyRy"] },
  glasses: { slot: "face", x: 14, y: 0, a: ["....KKK.", "...K...K", "KKKK...K", "...K...K", "....KKK."] },
  backpack: { slot: "back", x: 7, y: 3, a: ["..ooo..", ".obbbo.", "obbbbbo", "obwwwbo", "obBBBbo", "ooooooo"] },
};
// how far head and back move in each pose, measured from standing
const AT = { stand: [0, 0, 0, 0], sit: [-6, 1, -4, 4], tilt: [-5, 1, -4, 4], sniff: [0, 3, 0, 0], sleep: [0, 8, 1, 4], stretch: [3, 7, 0, 1] };
const cv = document.createElement("canvas"); cv.width = 28; cv.height = 18;

/* Legs. A foot stays planted while the body passes over it, then swings forward. */
const GAIT = {
  walk:   { reach: 2.6, down: .62, lift: 1.4, bob: .4, order: [0, .5, .25, .75] },   // near hind, far hind, near front, far front
  trot:   { reach: 4,   down: .5,  lift: 2,   bob: .8, order: [0, .5, .5, 0] },
  gallop: { reach: 6.6, down: .28, lift: 2.6, bob: 1.8, order: [0, .1, .46, .58] },
};
const foot = (g, i, phase) => { const p = ((phase + g.order[i]) % 1 + 1) % 1; if (p < g.down) return [g.reach - 2 * g.reach * p / g.down, 0]; const q = (p - g.down) / (1 - g.down), e = q * q * (3 - 2 * q); return [-g.reach + 2 * g.reach * e, -Math.sin(q * Math.PI) * g.lift]; };
const HIP = [4.5, 6, 15.5, 17], GROUND = 15.4;

function paint(c, o) {
  const pal = o.wear?.suit ? SUIT : DAY, dot = (col, x, y, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
  const limb = (x0, y0, x1, y1, fat, col, paw) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) * 1.6), bend = Math.min(1.6, Math.abs(x1 - x0) * .22); for (let i = 0; i <= n; i++) { const k = i / n; dot(col, x0 + (x1 - x0) * k + Math.sin(k * Math.PI) * bend - fat / 2, y0 + (y1 - y0) * k - fat / 2 + 1, fat, fat); } if (paw) { dot(paw, x1 - 1, y1, 3, 2); } };
  const stamp = (a, x, y) => a.forEach((r, j) => [...r].forEach((ch, i) => INK[ch] && dot(INK[ch], x + i, y + j)));
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (o.dir < 0) c.setTransform(-1, 0, 0, 1, 2 * X + 28, 0);       // the only flip on the whole site
  c.translate(X, Y);
  let p = o.pose, base = "stand", lift = 0, feet = null, top = TOP, id = "top", face = true;
  if (o.gait) { const g = GAIT[o.gait]; feet = HIP.map((h, i) => { const [fx, fy] = foot(g, i, o.phase); return [h + fx, GROUND + fy]; }); lift = Math.round(-Math.abs(Math.sin(o.phase * Math.PI * (o.gait === "gallop" ? 1 : 2))) * g.bob); if (Math.floor(o.phase * 2) % 2) { top = WAG; id = "wag"; } }
  else if (p === "crouch") { feet = HIP.map((h, i) => [h + (i > 1 ? 1.5 : -1), GROUND]); lift = 2; }
  else if (p === "leap") { feet = [[0, 13], [1, 12], [22, 12], [23, 11]]; lift = -1; }
  else if (p === "point" || p === "point2") { feet = [[4.5, GROUND], [6, GROUND], [22, p === "point" ? 11 : 10], [16.5, GROUND]]; if (p === "point2") { top = WAG; id = "wag"; } }
  else if (p === "dig" || p === "dig2") { feet = [[3.5, GROUND], [5, GROUND], [p === "dig" ? 21 : 17, p === "dig" ? 13 : GROUND], [p === "dig" ? 17 : 21, p === "dig" ? GROUND : 13]]; top = LOW; id = "low"; base = "sniff"; lift = 0; }
  else if (p === "lie") { feet = [[8, 16], [9, 16], [22, 16], [23, 16]]; lift = 4; }
  if (feet) {
    limb(HIP[1], 12 + lift, ...feet[1], 4, pal.o); limb(HIP[1], 12 + lift, ...feet[1], 2, pal.d, pal.l); limb(HIP[3], 12 + lift, ...feet[3], 4, pal.o); limb(HIP[3], 12 + lift, ...feet[3], 2, pal.d, pal.l);
    limb(HIP[0], 12 + lift, ...feet[0], 4, pal.o); limb(HIP[2], 12 + lift, ...feet[2], 4, pal.o);
    c.drawImage(sheet(top, pal, id), 0, lift);
    limb(HIP[0], 12 + lift, ...feet[0], 2, pal.g, pal.l); limb(HIP[2], 12 + lift, ...feet[2], 2, pal.g, pal.l);
  } else if (p === "front" || p === "rear") { c.drawImage(sheet(p === "front" ? FRONT : BACK, pal, p), 0, 0); base = "front"; }
  else {
    const over = { perk: "sit", paw: "sit", paw2: "sit", five: "sit", bliss: "sit", tub: "sit", tub2: "sit", nap: "sleep" }[p], key = over || p, s = sheet(R[key] || R.stand, pal, key); c.drawImage(s, 0, 18 - s.height);
    base = key === "happy" ? "sit" : /^(wag|walk)/.test(key) ? "stand" : key; if (key.startsWith("roll")) face = false;
    if (p === "perk") { dot(pal.o, 8, 0, 3); dot(pal.o, 7, 1, 1, 2); dot(pal.d, 8, 1, 3, 2); }
    if (p === "bliss") { dot(pal.g, 13, 3); dot(pal.k, 12, 4); dot(pal.k, 13, 3); dot(pal.k, 14, 4); }
    const arm = { paw: [20, 10], paw2: [20, 12], five: [20, 4] }[p]; if (arm) { limb(13.5, 11, ...arm, 4, pal.o); dot(pal.o, arm[0] - 2, arm[1] - 1, 5, 4); limb(13.5, 11, ...arm, 2, pal.g, pal.l); }
  }
  const [hx, hy, bx, by] = base === "front" ? [-6, 1, 0, 0] : AT[base] || AT.stand, w = o.wear || {};
  if (w.suit && face) { stamp([".oo..oo.", "owwoowwo", "owPoowPo"], 15 + hx, -2 + hy + lift); if (base === "stand" || base === "sniff") { dot(SUIT.l, 2, 4 + lift, 2, 1); dot(SUIT.d, 3, 6 + lift, 3, 1); } }
  const show = k => { const q = WEAR[k]; if (!q || !face) return; const back = q.slot === "back"; if (base === "front" && (back || q.slot === "face")) return; if (base === "sleep" && q.slot === "neck") return; stamp(q.a, q.x + (back ? bx : hx), q.y + (back ? by : hy) + lift); };
  ["back", "neck", "face", "head"].forEach(k => w[k] && show(w[k]));
  if (p === "nap") { for (let j = 0; j < 8; j++) { const l = j === 0 ? 3 : j < 2 ? 1 : 0; dot(INK.o, 2 + l, 9 + j, 14 - l); dot([INK.P, INK.s, INK.b, INK.s][j >> 1], 3 + l, 9 + j, 12 - l); } dot(INK.o, 2, 17, 14); }
  if (p === "tub" || p === "tub2") { for (let j = 0; j < 7; j++) { const l = j > 4 ? 1 : 0; dot(INK.o, 2 + l, 11 + j, 19 - 2 * l); if (j && j < 6) dot(j === 1 ? INK.b : INK.s, 3 + l, 11 + j, 17 - 2 * l); } [[4, 10], [8, 9], [12, 10], [16, 9], [18, 10]].forEach(([a, b], i) => { const u = b + ((p === "tub") === (i % 2 === 0) ? 0 : -1); dot(INK.B, a, u, 3, 2); dot(INK.s, a, u, 2, 1); }); }
  if (p === "sniff" && o.lap) dot(INK.p, 23, 9, 1, 2);
}
/* A small picture of one accessory for the collection */
const icon = k => { const q = k === "suit" ? { a: ["oo...oo", "owo.owo", "oggggo.", "ogkggko", "olllwlo", ".ooooo."].map(r => r.padEnd(7, ".")) } : WEAR[k], w = Math.max(...q.a.map(r => r.length)), h = q.a.length, s = Math.max(w, h) + 1, P = { ...INK, ...(k === "suit" ? SUIT : {}) }; return `<svg class="px" viewBox="${(w - s) / 2} ${(h - s) / 2} ${s} ${s}" shape-rendering="crispEdges" aria-hidden="true">${q.a.map((r, j) => [...r].map((ch, i) => P[ch] ? `<path fill="${P[ch]}" d="M${i} ${j}h1v1h-1z"/>` : "").join("")).join("")}</svg>`; };
window.PUP = { W, H, X, Y, paint, icon, GAIT, WEAR, foot };
})();
