/* Toffee, the golden retriever who knows his way around.
   He only does things a visitor asks for. His words live in data.js, his drawings in pup.js. */
window.makeToffee = ({ $, el, ART, SCENE, A, save, load, state, go, gallery, reveal }) => {
  const T = A.toffee, L = T.lines, root = document.documentElement, box = $("#dogbox"), btn = $("#dog"), cv = $("canvas", btn), c = cv.getContext("2d");
  const bub = $("#bubble"), tag = $("#tag"), carry = $("#carry"), dream = $("#dream"), menu = $("#dogmenu"), toggle = $("#dogtoggle"), nav = $("#nav"), menuBtn = $("#menu");
  const PX = 3.2, DW = 28 * PX, DH = 18 * PX, any = l => l[Math.random() * l.length | 0], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  cv.width = PUP.W; cv.height = PUP.H; cv.style.cssText = `width:${PUP.W * PX}px;height:${PUP.H * PX}px;left:${-PUP.X * PX}px;top:${-PUP.Y * PX}px;transform-origin:${(PUP.X + 14) * PX}px ${(PUP.Y + 14) * PX}px`;
  let hidden = load("ace-dog") === "off", throws = 0, gear = "", gearOff, held = "";
  let x = 0, y = 0, dir = 1, pose = "sit", fixed = false, busy = false, job = 0, t = 0, idle = 0, asleep = false, tucked = false, tiltAt = 70, bubAt = null, hush, lit, moving = false, lap = false, reward = false, bed = null, from = 0;
  const calm = () => state.calm, night = () => root.dataset.theme === "night", phone = () => getComputedStyle(menuBtn).display !== "none";

  /* ---- friendship: kept only in this browser ---- */
  const blank = () => ({ did: {}, xp: 0, seen: 1, tricks: [], wear: {}, met: false });
  let F = blank(); try { F = { ...F, ...JSON.parse(load("ace-friend") || "{}") }; } catch {}
  let pets = +load("ace-pets") || 0;
  const keep = () => save("ace-friend", JSON.stringify(F)), level = () => T.levels.filter(l => F.xp >= l.at).length;
  const earn = (id, first = 10) => { const n = F.did[id] || 0; F.did[id] = n + 1; F.xp += n === 0 ? first : n < 3 ? 2 : 0; keep(); };
  const has = w => w.pets ? pets >= w.pets : level() >= w.level;
  const slot = id => id === "suit" ? "suit" : PUP.WEAR[id].slot;

  /* ---- drawing ---- */
  const outfit = () => { const w = { ...F.wear }; if (gear) w.head = gear; else if (!w.head) { if (asleep && night()) w.head = "nightcap"; else if (state.page === "interests") w.head = "chef"; } return w; };
  const MOUTH = { sit: [18, 5], tilt: [19, 5], happy: [18, 5], perk: [18, 5], sniff: [24, 8], dig: [24, 8], dig2: [24, 8], stand: [23, 4], front: [13, 7] };
  const render = o => { PUP.paint(c, { dir, wear: outfit(), lap, ...o }); if (held) { const m = MOUTH[o.gait ? "stand" : o.pose] || MOUTH.stand; carry.style.top = (m[1] - 1.5) * PX + "px"; carry.style.left = (dir > 0 ? m[0] - 2 : 28 - m[0] - 6) * PX + "px"; } };
  const hold = icon => { held = icon || ""; carry.innerHTML = icon ? ART.icon(icon) : ""; carry.hidden = !icon; };
  const lean = a => { cv.style.rotate = Math.abs(a) < .4 ? "" : a.toFixed(1) + "deg"; };
  const spot = () => { const s = $(".tspot"); if (!s) return null; const b = s.getBoundingClientRect(); return b.width || b.height ? { x: b.left, y: b.top + b.height - DH } : null; };
  const place = () => { box.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; if (bub.classList.contains("on")) seat(); if (!menu.hidden) seatMenu(); };
  // At rest he belongs to the page; while guiding he belongs to the screen, like the menu bar.
  const pin = v => { if (v === fixed) return; fixed = v; y += v ? -scrollY : scrollY; box.classList.toggle("out", v); place(); };
  const bedHere = () => { const s = spot(); return s && { x: s.x, y: s.y + (fixed ? 0 : scrollY) }; };
  const settle = () => { const s = bedHere(); if (!s) return; x = s.x; y = s.y; place(); };

  /* ---- speech bubble: always inside the screen, never under the menu bar ---- */
  function seat() { const v = fixed ? 0 : scrollY, w = bub.offsetWidth, h = bub.offsetHeight, vy = y - v; const bx = clamp(x + DW / 2 - w / 2, 10, Math.max(10, root.clientWidth - w - 10)), tall = outfit().head ? 26 : 8;
    const by = bubAt ?? (vy - h - tall - 10 > 72 ? vy - h - tall : vy + DH + 10); bub.style.left = bx - x + "px"; bub.style.top = by + v - y + "px"; }
  const quiet = () => { clearTimeout(hush); bub.classList.remove("on", "ask", "hi"); bubAt = null; };
  function say(text, ms = 2600, link) {
    clearTimeout(hush); bub.classList.remove("hi"); bub.replaceChildren(el("span", "", text));
    if (link) { link.classList.add("go"); const no = el("button", "", "No thanks"); no.type = "button"; no.onclick = () => home(); bub.append(link, no); }
    bub.classList.add("on"); bub.classList.toggle("ask", !!link); seat(); if (ms) hush = setTimeout(quiet, ms);
  }

  /* ---- one thing at a time: starting something new, or cancelling, stops the last ---- */
  const STOP = {};
  const waits = new Set(), next = () => { job++; const l = [...waits]; waits.clear(); l.forEach(f => f()); return job; };
  const wait = (ms, id = job) => new Promise((ok, no) => { if (id !== job) return no(STOP); const cut = () => { clearTimeout(n); no(STOP); }, n = setTimeout(() => { waits.delete(cut); ok(); }, ms); waits.add(cut); });
  const still = ms => wait(calm() ? 0 : ms);
  // He shows his face for a moment as he turns, so he never flips over like paper.
  async function face(d) { if (d === dir) return; if (!calm()) { pose = "front"; render({ pose }); await wait(130); } dir = d; pose = "stand"; render({ pose }); await still(60); }

  /* ---- running. Speed rises and falls smoothly, and his legs turn with the distance covered,
     so a planted foot stays where it landed. ---- */
  const SPEED = (() => { const up = .3, dn = .42, s = k => k * k * (3 - 2 * k), v = [], sum = [0]; for (let i = 0; i <= 100; i++) { const k = i / 100; v.push(k < up ? s(k / up) : k > 1 - dn ? s((1 - k) / dn) : 1); if (i) sum.push(sum[i - 1] + (v[i] + v[i - 1]) / 2); } const all = sum[100]; return k => { const f = k * 100, i = Math.min(99, f | 0); return (sum[i] + (sum[i + 1] - sum[i]) * (f - i)) / all; }; })();
  const stride = g => 2 * PUP.GAIT[g].reach * PX / PUP.GAIT[g].down;
  let phase = 0, puffAt = 0, runs = 0; const log = window.TOFFEE_LOG;
  const puff = () => { const p = el("i", "tpuff"); const b = box.getBoundingClientRect(); p.style.left = b.left + (dir > 0 ? 14 : DW - 30) + "px"; p.style.top = b.top + DH - 8 + "px"; document.body.append(p); setTimeout(() => p.remove(), 620); };
  // one smooth curve that leaves and arrives level; "to" may keep moving, for example while the page scrolls
  const leg = (to, me, len, id = job) => new Promise((ok, no) => {
    const x0 = x, y0 = y, g0 = to(), dx = g0.x - x0, dy = g0.y - y0, at = k => { const u = 1 - k, a = 3 * u * u * k, b = 3 * u * k * k, e = k * k * k; return [x0 + dx * (a * .42 + b * .58 + e), y0 + dy * (b + e)]; };
    const N = 48, cum = [0]; let last = at(0); for (let i = 1; i <= N; i++) { const p = at(i / N); cum.push(cum[i - 1] + Math.hypot(p[0] - last[0], p[1] - last[1])); last = p; }
    const D = cum[N], ms = len || clamp(460 + D * 1.05, 420, 2050), T0 = performance.now(); let s0 = 0, tilt = 0, then = T0; moving = true;
    const f = now => {
      if (id !== job || me !== runs) { if (me === runs) { moving = false; lean(0); } return no(STOP); }
      const k = clamp((now - T0) / ms, 0, 1), s = SPEED(k) * D; let i = 1; while (i < N && cum[i] < s) i++;
      const u = (i - 1 + (s - cum[i - 1]) / Math.max(.001, cum[i] - cum[i - 1])) / N, [px, py] = at(clamp(u, 0, 1)), g = to(), nx = px + (g.x - g0.x) * k, ny = py + (g.y - g0.y) * k;
      const dt = Math.max(1, now - then), v = (s - s0) / dt * 1000, gait = v < 85 ? "walk" : v < 300 ? "trot" : "gallop"; phase += (s - s0) / stride(gait); puffAt += s - s0; s0 = s; then = now;
      const slope = clamp(Math.atan2(ny - y, Math.abs(nx - x) + .01) * 57.3, -24, 24) * dir; if (v > 60) tilt += (slope - tilt) * .12; else tilt *= .8;
      x = nx; y = ny; place(); lean(tilt); render({ gait, phase }); log?.push({ now, x, y, v, gait, phase, dir });
      if (Math.abs(dy) > 60 && puffAt > 105 && k < .9) { puffAt = 0; puff(); }
      k < 1 ? requestAnimationFrame(f) : (moving = false, lean(0), pose = "stand", ok());
    };
    requestAnimationFrame(f);
  });
  async function run(to, { ready = true, ms } = {}) {
    const goal = typeof to === "function" ? to : () => to, g = goal(), me = ++runs, mine = () => { if (me !== runs) throw STOP; }; if (!g) return; moving = false;
    if (calm()) { x = g.x; y = g.y; place(); return; }
    const dx = g.x - x, dy = g.y - y, d = Math.hypot(dx, dy); if (d < 3) return;
    if (Math.abs(dx) > 6) await face(dx > 0 ? 1 : -1); mine();
    if (ready && d > 240) { pose = "crouch"; await wait(150); mine(); }
    // A steep climb becomes a zigzag, the way a dog takes a hill.
    const steep = Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.1, W = root.clientWidth;
    if (steep) { const side = x + DW / 2 < W / 2 ? 1 : -1, swing = clamp(Math.abs(dy) * .55, 90, 300), mx = clamp((side > 0 ? Math.max(x, g.x) : Math.min(x, g.x)) + side * swing, 8, W - DW - 8), my = y + dy * .52; const m = { x: mx, y: my }; await face(mx > x ? 1 : -1); mine(); await leg(() => m, me, clamp(330 + Math.hypot(m.x - x, m.y - y) * .82, 420, 1050)); const h = goal(); await face(h.x > x ? 1 : -1); mine(); const q = goal(); ms ||= clamp(330 + Math.hypot(q.x - x, q.y - y) * .82, 420, 1050); }
    await leg(goal, me, ms);
  }
  const unlight = () => { if (lit && nav.contains(lit)) menuIdle(); lit?.classList.remove("toffee-here"); lit = null; };
  async function act(fn, back = true) {
    const id = next(); if (gear === "gradcap") gear = ""; reward = false; box.classList.remove("away"); close(false); quiet(); unlight(); hold(); clearToys(); busy = true; idle = 0; asleep = tucked = false; lap = false; lean(0);
    try { await fn(); if (back) await goHome(); } catch (e) { if (e !== STOP) throw e; } finally { if (id === job) { busy = false; pose = "sit"; hold(); pin(false); settle(); setTimeout(news, 500); } }
  }
  // Home may be off the screen after scrolling. Then he runs off the edge towards it, so nobody sees a jump.
  async function goHome() {
    quiet(); unlight(); hold(); if (!spot()) return; const to = () => { const h = bedHere(); return fixed ? { x: h.x, y: clamp(h.y, -DH - 30, innerHeight + 30) } : h; }, g = to(), d = Math.hypot(g.x - x, g.y - y);
    if (d > 3) { await run(to); } await face(1); if (d > 3) { pose = "stand"; await still(140); }
  }
  const home = () => { if (busy) act(async () => {}); };
  const point = n => { unlight(); lit = n; n.classList.add("toffee-here"); };

  /* ---- showing the way: he finds the real button, wherever it is on this screen ---- */
  const guide = (id, find, words, item, linkText, after) => act(async () => {
    earn("guide:" + id); const link = find.cloneNode(false); ["id", "aria-current", "aria-label"].forEach(k => link.removeAttribute(k)); link.className = ""; link.textContent = linkText;
    link.addEventListener("click", e => { if (after) { e.preventDefault(); after(); } home(); });
    pin(true); from = scrollY; if (item) hold(item);
    if (phone()) { nav.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true"); }
    point(find); pose = "perk"; await still(320);                     // he hears you, and the button lights up straight away
    const small = phone(), aim = () => { const b = find.getBoundingClientRect(); return { x: small ? root.clientWidth - DW - 18 : clamp(b.left - DW * .62, 8, root.clientWidth - DW - 8), y: small ? b.top + b.height / 2 - DH * .62 : $(".bar").getBoundingClientRect().bottom + 14 }; };
    await run(aim); await face(small ? -1 : 1); pose = "point"; bubAt = small ? nav.getBoundingClientRect().bottom + 12 : null;
    say(words, 0, link); await wait(small ? 14000 : 10000);
  }).finally(() => { if (!busy) menuIdle(); });
  function menuIdle() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  const tab = n => $(`#nav a[data-go="${n}"]`), smooth = () => calm() ? "auto" : "smooth";
  const show = {
    resume: () => guide("resume", $("#nav a:not([data-go])"), T.guide.resume, "", "Open resume"),
    experience: () => guide("experience", tab("experience"), T.guide.experience, "", "See experience"),
    projects: () => guide("projects", tab("projects"), T.guide.projects, "", "See projects"),
    skills: () => guide("skills", tab("experience"), T.guide.skills, "", "See her skills", () => visit("experience#skills")),
    contact: () => guide("contact", tab("contact"), T.guide.contact, "mail", "Contact Ace"),
    bakery: () => {
      const arrive = () => { const b = $("#bakery"); b.scrollIntoView({ behavior: smooth(), block: "start" }); b.focus({ preventScroll: true }); act(async () => { earn("guide:bakery"); pose = "happy"; await wait(700); say(T.guide.arrived); await wait(2600); }); };
      if (state.page === "interests") return arrive(); gear = "chef"; clearTimeout(gearOff); gearOff = setTimeout(() => (gear = ""), 14000);
      guide("bakery", tab("interests"), T.guide.bakery, "cookie", "Visit the bakery", () => { gear = ""; go("interests", arrive); });
    },
  };
  // "projects", "experience#skills", "resume" or a full address
  function visit(to) { const [p, h] = to.split("#"); go(p, () => { const n = h && $("#" + h); if (n) { n.scrollIntoView(); n.focus({ preventScroll: true }); } }); }
  function linkTo([words, to], cls = "tm-link") {
    const a = el("a", cls, words);
    if (/^https?:/.test(to)) { a.href = to; a.target = "_blank"; a.rel = "noopener"; }
    else if (to === "resume") { const r = $("#nav a:not([data-go])"); a.href = r.getAttribute("href"); if (r.target) { a.target = "_blank"; a.rel = "noopener"; } if (r.hasAttribute("data-rv")) a.setAttribute("data-rv", ""); }
    else { a.href = to.replace(/^([\w-]+)/, "$1.html"); a.addEventListener("click", e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); close(false); visit(to); }); }
    return a;
  }

  /* ---- playing ---- */
  const at = () => { const b = btn.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  let toys = []; const clearToys = () => { toys.forEach(n => n.remove()); toys = []; };
  const thing = (icon, size = 26) => { const n = el("i", "tthing"); n.innerHTML = ART.icon(icon); n.style.width = size + "px"; document.body.append(n); toys.push(n); return n; };
  const put = (n, a, b, r = 0) => (n.style.transform = `translate(${a}px,${b}px) rotate(${r}deg)`);
  const toss = (n, x0, y0, x1, y1, ms, arc, spin = 540, id = job) => new Promise((ok, no) => { const t0 = performance.now(), f = now => { if (id !== job) return no(STOP); const k = Math.min(1, (now - t0) / ms); put(n, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * arc, k * spin); k < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
  const beat = async (list, ms, times = 1) => { for (let i = 0; i < times; i++) for (const p of list) { pose = p; if (!calm()) render({ pose }); await wait(calm() ? 0 : ms); } };
  const love = n => { const [a, b] = at(); SCENE.lift(a, b - 16, n); };
  const side = () => { const r = root.clientWidth - x - DW, l = x; return r > 260 || r > l ? 1 : -1; };   // whichever way has room
  const done = (id, pts) => earn("play:" + id, pts);
  const game = (id, fn) => () => act(async () => { done(id); await fn(); });

  const pet = game("pet", async () => {
    pets++; save("ace-pets", pets); const [a, b] = at(); SCENE.lift(a, b - 16, 5);
    if (T.milestones[pets]) { pose = "happy"; say(T.milestones[pets], 3600); if (pets === 100) SCENE.burst(a, b, 70); if (pets === 50 && !calm()) { await wait(600); const x0 = x, s = side(); await run({ x: clamp(x + s * 560, 10, root.clientWidth - DW - 10), y }); await run({ x: x0, y }); } else { SCENE.rain(); await wait(3000); } return; }
    pose = "bliss"; await wait(900); pose = "happy"; if (pets % 3 === 1) say(any(T.says)); await wait(1000);
  });
  const belly = game("belly", async () => { if (!calm()) await beat(["crouch", "lie"], 150); say(L.belly, 2300); for (let i = 0; i < 4; i++) { pose = "roll"; love(1); await wait(520); } if (!calm()) { pose = "lie"; await wait(260); } pose = "happy"; await wait(600); });
  const fetchBall = game("fetch", async () => {
    throws++; const s = side(), n = thing("ball", 22), far = Math.min(root.clientWidth * .42, 480, s > 0 ? root.clientWidth - x - DW - 30 : x - 20), [a, b] = at(), ex = a + s * far, x0 = x, y0 = y;
    if (calm()) { clearToys(); hold("ball"); say(any(T.fetch), 2400); await wait(2400); return; }
    await face(s); pose = "perk"; await toss(n, a, b - 10, ex, b + 12, 900, 120); await run({ x: x + s * far - s * 40, y }); pose = "sniff"; await wait(160); clearToys(); hold("ball"); await run({ x: x0, y: y0 }, { ready: false }); await face(s); pose = "wag"; say(any(T.fetch), 2600); await wait(1100);
    if (throws % 3 === 0) { const p = $("#pal"); p.innerHTML = ART.icon("panda"); p.hidden = false; void p.offsetWidth; p.classList.add("on"); say(L.panda, 3600); await wait(3400).finally(() => { p.classList.remove("on"); setTimeout(() => (p.hidden = true), 400); }); }
    await wait(1200);
  });
  const flower = game("flower", async () => { const n = thing("flower", 28), [a, b] = at(); pose = "tilt"; if (!calm()) await toss(n, a + 30, b - 130, a + 22, b - 6, 900, 0, 0); clearToys(); pose = "sniff"; await still(500); pose = "happy"; hold("flower"); say(L.flower, 2600); SCENE.burst(a + 24, b - 6, 10); await wait(2500); });
  const shake = game("shake", async () => { say(L.shake, 2400); await beat(["paw", "paw2"], 210, 4); pose = "happy"; await wait(700); });
  const five = game("five", async () => { pose = "perk"; await still(350); pose = "five"; say(L.five, 1900); const [a, b] = at(); await still(180); SCENE.burst(a + 26, b - 20, 22); await wait(900); pose = "happy"; await wait(800); });
  const butterfly = game("butterfly", async () => {
    const n = thing("butterfly", 30), s = side(), x0 = x, y0 = y, id = job, span = Math.min(330, (s > 0 ? root.clientWidth - x - DW : x) - 40); let [a, b] = at();
    if (!calm()) { let bx = a + 30, by = b - 70, on = true; const flit = now => { if (!on || id !== job) return; const k = now / 1000; bx += (a + 26 * dir + Math.sin(k * 2.3) * 16 - bx) * .05; by += (b - 58 + Math.sin(k * 5) * 14 - by) * .08; put(n, bx - 15, by - 15, Math.sin(k * 9) * 14); [a, b] = at(); a += dir * 46; requestAnimationFrame(flit); }; requestAnimationFrame(flit);
      pose = "tilt"; await wait(700); await run({ x: x0 + s * span, y: y0 }, { ready: false }); pose = "leap"; render({ pose }); await wait(260); await run({ x: x0 + s * span * .35, y: y0 }, { ready: false }); on = false; await face(1); }
    [a, b] = at(); pose = "sit"; put(n, a + 14, b - 32); say(L.butterfly, 2600); await wait(2600); if (!calm()) await toss(n, a + 14, b - 32, a + 190, b - 260, 1100, 20, 20); });
  const dig = game("dig", async () => {
    const [a, b] = at(), key = (F.did["play:dig"] || 1) - 1, [icon, words] = T.treasure[key % T.treasure.length]; pose = "sniff"; await still(500); say(L.digging, 1900);
    for (let i = 0; i < 7; i++) { pose = i % 2 ? "dig" : "dig2"; if (!calm()) { SCENE.burst(a + dir * 20, b + 22, 3, ["#a96b3d", "#7d4d2c", "#c98f5b"]); await wait(170); } }
    pose = "happy"; hold(icon); say(words, 3200); love(2); await wait(3000); });
  // Three bushes. He dives in, they shuffle about, and you find him.
  const seek = game("seek", async () => {
    const s = side(), room = Math.min(330, (s > 0 ? root.clientWidth - x - DW : x) - 6), gap = Math.max(74, room / 3), where = Math.random() * 3 | 0, y0 = y; let pick;
    const picked = new Promise(ok => (pick = ok)), row = [0, 1, 2].map(i => { const b = el("button", "tbush"); b.type = "button"; b.setAttribute("aria-label", "Look in bush " + (i + 1)); b.innerHTML = ART.icon("bush"); b.style.left = clamp(x + DW / 2 + s * (gap * i + 88) - 40, 4, root.clientWidth - 84) + "px"; b.style.top = y0 + DH - 66 + "px"; b.disabled = true; document.body.append(b); toys.push(b); return b; });
    say(L.hide, 1500); await still(900); await run({ x: parseFloat(row[1].style.left) - 5, y: y0 }, { ready: false }); pose = "crouch"; await still(120); box.classList.add("away"); quiet();
    try { for (let i = 0; i < 6 && !calm(); i++) { const b = row[i % 3]; b.classList.add("rustle"); await wait(190); b.classList.remove("rustle"); } x = parseFloat(row[where].style.left) - 5; place(); row[where].classList.add("tail");
      const hint = el("p", "thint", L.seek); hint.setAttribute("role", "status"); hint.style.left = clamp(parseFloat(row[1].style.left) + 40, 90, root.clientWidth - 90) + "px"; hint.style.top = y0 - 48 + "px"; document.body.append(hint); toys.push(hint); row.forEach((b, i) => { b.disabled = false; b.onclick = () => { if (i === where) pick(true); else { b.classList.add("rustle"); hint.textContent = L.nope; setTimeout(() => b.classList.remove("rustle"), 400); } }; });
      const found = await Promise.race([picked, wait(20000).then(() => false)]); hint.remove(); row.forEach(b => (b.disabled = true)); box.classList.remove("away"); row[where].classList.remove("tail"); pose = "leap"; render({ pose }); await still(200); pose = "happy"; love(5); say(found ? L.found : L.gaveup, 2300); await wait(2200); } finally { row.forEach(b => b.remove()); } });
  const toy = game("toy", async () => { const n = thing("panda", 26), [a, b] = at(); if (!calm()) { pose = "tilt"; await toss(n, a - 60, b - 150, a + 18, b - 14, 600, 0); } say(L.toy, 2600); for (let i = 0; i < 3 && !calm(); i++) { pose = "perk"; await toss(n, a + 18, b - 14, a + 18, b - 14, 520, 60, 360); pose = "happy"; await wait(120); } clearToys(); hold("panda"); pose = "wag"; await wait(1300); });

  /* tricks he can learn */
  const TR = {
    sit: async () => { pose = "stand"; await still(300); pose = "crouch"; await still(120); pose = "sit"; await wait(900); },
    spin: async () => { for (let i = 0; i < 2; i++) await beat(["stand", "front"], 95).then(() => { dir = -dir; return beat(["stand", "rear"], 95); }).then(() => (dir = -dir)); pose = "stand"; await wait(200); },
    roll: async () => { await beat(["crouch", "lie"], 150); await beat(["roll", "roll2", "roll"], 170); dir = -dir; await beat(["lie"], 150); dir = -dir; pose = "stand"; await wait(200); },
  };
  const ORDER = [["sit", 1], ["spin", 2], ["roll", 3]];
  const trick = id => () => act(async () => { done("trick:" + id); await TR[id](); pose = "happy"; love(3); say(T.tricks[id].yes, 1900); await wait(1700); });
  // A lesson takes two goes: he nearly gets it, you show him again, and then it's his for good.
  const teach = id => () => act(async () => {
    const k = T.tricks[id]; hold(); say(k.tries[0], 1900); if (id === "sit") { await beat(["lie", "stand"], 420); pose = "tilt"; } else if (id === "spin") { await beat(["front", "stand"], 260); pose = "tilt"; } else { await beat(["crouch", "lie", "roll"], 300); pose = "tilt"; } await wait(1100);
    let next; const again = new Promise(ok => (next = ok)), b = el("button", "tm-go", "Show him again"); b.type = "button"; b.onclick = next; clearTimeout(hush); bub.replaceChildren(el("span", "", k.tries[1]), b); bub.classList.add("on", "ask"); seat(); b.focus({ preventScroll: true });
    await Promise.race([again, wait(20000).then(() => { throw STOP; })]); quiet(); btn.focus({ preventScroll: true });
    if (!F.tricks.includes(id)) F.tricks.push(id); done("trick:" + id, 14); await TR[id](); pose = "happy"; const [a, c2] = at(); SCENE.burst(a, c2 - 10, 26); say(k.yes + " (" + k.name + " is in my tricks now)", 3000); await wait(2900);
  }, true).finally(() => { if (!busy) { pose = "sit"; quiet(); settle(); } });

  /* ---- treats and care: always optional, and he's always fine without them ---- */
  const care = (id, fn) => () => act(async () => { earn("care:" + id); await fn(); });
  const treat = care("biscuit", async () => { const n = thing("bone", 30), [a, b] = at(); pose = "perk"; if (!calm()) await toss(n, a + 11, b - 150, a + 11, b - 12, 560, 0); clearToys(); pose = "happy"; say(any(T.treats), 2400); SCENE.burst(a + 24, b + 8, 12); await wait(700); pose = "wag"; love(3); await wait(1500); });
  const water = care("water", async () => { const n = thing("water", 40), [a, b] = at(); put(n, a + 34, b - 6); pose = "stand"; await still(350); for (let i = 0; i < 7; i++) { pose = "sniff"; lap = i % 2 === 0; if (!calm()) render({ pose }); await still(190); } lap = false; clearToys(); pose = "happy"; say(L.water, 2100); await wait(2000); });
  const brush = care("brush", async () => { const n = thing("brush", 34), [a, b] = at(), id = job, t0 = performance.now(); pose = "bliss"; if (!calm()) { const f = now => { if (id !== job || !n.isConnected) return; const k = (now - t0) / 420; put(n, a - 34 + (Math.sin(k) + 1) * 13, b - 22 + (Math.sin(k) + 1) * -5, -28 + Math.sin(k) * 9); requestAnimationFrame(f); }; requestAnimationFrame(f); for (let i = 0; i < 4; i++) { await wait(560); SCENE.burst(a - 14 + i * 5, b - 14, 3); } } clearToys(); pose = "happy"; say(L.brush, 2100); await wait(2000); });
  const bath = care("bath", async () => { say(L.bath, 2300); const [a, b] = at(); for (let i = 0; i < 9; i++) { pose = i % 2 ? "tub" : "tub2"; if (!calm()) SCENE.burst(a - 24 + Math.random() * 48, b - 4, 2, ["#fff", "#cfe9fb", "#ffd9e6"]); await still(300); } if (calm()) { pose = "tub"; await wait(1600); }
    const x0 = x; for (let i = 0; i < 10 && !calm(); i++) { pose = i % 2 ? "stand" : "wag"; x = x0 + (i % 2 ? 3 : -3); place(); if (i % 3 === 0) SCENE.burst(a, b, 5, ["#8fc8ee", "#cfe9fb"]); await wait(75); } x = x0; place(); pose = "happy"; say(L.dry, 2000); await wait(1900); });
  const nap = () => { earn("care:nap"); close(); quiet(); act(async () => { say(L.nap, 1700); await beat(["crouch", "lie"], 260); await wait(900); }, false).then(() => { if (busy) return; asleep = tucked = true; idle = 9999; }); };
  const wakeUp = () => act(async () => { earn("care:wake"); pose = "sleep"; await still(300); pose = "stretch"; await still(900); pose = "bliss"; say(L.wake, 2200); love(2); await wait(2000); });

  const pick = () => { const g = gallery(), today = g.today(), finish = () => { g.show(today, true); g.note(any(T.picks).replace("{dessert}", g.name)); }; if (box.hidden) return finish();
    // He trots up beside the Polaroid, so the photo and his opinion are on screen together.
    act(async () => {
      earn("guide:pick"); const album = $("#album"), b0 = album.getBoundingClientRect(), low = b0.bottom + 74 - innerHeight, by = low > 0 ? low : b0.top < 90 ? b0.top - 90 : 0;
      if (Math.abs(by) > 4) { scrollBy({ top: by, behavior: smooth() }); await still(420); }
      const b = album.getBoundingClientRect(), to = { x: b.left - 6, y: b.bottom + scrollY - DH + 8 }; pose = "perk"; await still(250); await run(to); await face(1);
      const under = () => (bubAt = y - scrollY + DH + 6);
      if (!calm()) { pose = "sniff"; under(); say(T.thinking, 1500); await wait(1300); }
      const line = any(T.picks).replace("{dessert}", g.name); g.show(today, true); g.note(""); pose = "happy"; under(); say(line, 3800); love(4); await wait(3800); }); };

  /* ---- his menu. Class names start with tm- so no other style on the site can touch them. ---- */
  let view = "top";
  const row = (icon, words, fn, o = {}) => ({ icon, words, fn, ...o }), to = v => () => open(v);
  const VIEWS = {
    top: () => ({ t: T.hello, rows: [row("search", "Show me around", to("tour")), row("paper", "Get to know Ace", to("ask")), row("ball", "Play with Toffee", to("play")), row("bone", "Treats and care", to("care")), row("bow", "My collection", to("wear"))], foot: true }),
    tour: () => ({ t: "Where would you like to go?", up: "top", rows: [row("paper", "Find her resume", show.resume), row("quest", "See her experience", show.experience), row("laptop", "View her projects", show.projects), row("search", "Find her skills", show.skills), row("mail", "Email, GitHub and LinkedIn", to("links")), row("cookie", "Visit her bakery", show.bakery)] }),
    links: () => ({ t: "Three ways to reach her", up: "tour", rows: [row("mail", "Go to the contact page", show.contact), row("paper", "Copy her email", copy), row("laptop", "Open her GitHub", null, { href: T.links.github }), row("quest", "Open her LinkedIn", null, { href: T.links.linkedin })], note: "GitHub and LinkedIn open in a new tab." }),
    ask: () => ({ t: "Ask me about Ace", up: "top", rows: [...T.ask.map((q, i) => row(q.icon, q.q, to("ask:" + i))), row("paw", "Recommend a project", to("rec")), ...(level() >= 3 ? [row("star", "Tell me something about Ace", to("fact"))] : []), ...(level() >= 4 ? [row("cap", "Give me the special tour", special)] : [])] }),
    rec: () => ({ t: "What are you interested in?", up: "ask", rows: T.recommend.map((q, i) => row(q.icon, q.q, to("rec:" + i))) }),
    play: () => ({ t: "What are we playing?", up: "top", grid: true, rows: [row("heart", "Pet him", pet), row("ball", "Fetch", fetchBall), row("paw", "Belly rub", belly), row("flower", "Give a flower", flower), row("star", "Tricks", to("tricks")), ...(level() >= 2 ? [row("butterfly", "Chase a butterfly", butterfly)] : []), ...(level() >= 3 ? [row("bush", "Hide-and-seek", seek), row("search", "Dig for a surprise", dig)] : [])], note: level() < 3 ? "More games appear as you become friends." : "" }),
    tricks: () => ({ t: "Watch this!", up: "play", rows: [...(level() >= 2 ? [row("paw", "Shake his paw", shake), row("star", "High five", five)] : []), ...ORDER.filter(([id, n]) => F.tricks.includes(id) || level() >= n).map(([id]) => F.tricks.includes(id) ? row("bone", T.tricks[id].name, trick(id)) : row("quest", T.tricks[id].ask, teach(id)))], note: level() < 3 ? "He can learn more tricks once you’re better friends." : "" }),
    care: () => ({ t: "You’re very kind", up: "top", grid: true, rows: [row("bone", "Dog biscuit", treat), row("water", "Fresh water", water), row("brush", "Brush his fur", brush), row("drop", "Bubble bath", bath), row("panda", "Squeaky toy", toy), ...(bed ? [row("star", "Wake him gently", wakeUp)] : [row("heart", "Tuck him in", nap)])] }),
    wear: () => ({ t: "My collection", up: "top", grid: true, rows: [...T.wardrobe.filter(w => !w.pets || has(w)).map(w => has(w) ? row(null, w.name, () => dress(w), { art: w.id, on: F.wear[slot(w.id)] === w.id }) : row(null, T.levels[w.level - 1].name, null, { art: w.id, locked: true })), ...(level() >= 5 ? [row("badge", "Friendship card", () => { close(false); reveal(true); })] : [])], note: "Choose something to put it on, and again to take it off." }),
    friend: () => { const n = level(), next = T.levels[n]; return { t: T.levels[n - 1].name, up: "top", list: T.levels.map((l, i) => [i < n, l.name, l.gets]), rows: n >= 5 ? [row("badge", "See the friendship card", () => { close(false); reveal(true); })] : [], note: next ? "Try new things with him to get closer. Everything about Ace is always open, whatever the level." : "You’ve unlocked everything. Thank you for spending time here!", small: ["Start over", to("reset")] }; },
    reset: () => ({ t: "Start the friendship over?", up: "friend", p: "This clears his tricks, his outfit and your progress in this browser. The rest of the site stays the same.", rows: [row("heart", "Keep everything", to("friend")), row("paw", "Yes, start over", reset)] }),
  };
  const answer = (q, up) => ({ t: q.q, up, p: q.a, links: q.links });
  function build(v) { const [k, i] = v.split(":"); if (k === "ask" && i) { earn("ask:" + T.ask[i].id); return answer(T.ask[i], "ask"); } if (k === "rec" && i) { earn("rec", 10); return answer(T.recommend[i], "rec"); } if (k === "fact") { const n = (F.did.fact || 0) % T.facts.length, f = T.facts[n]; earn("fact", 10); return { t: "Did you know?", up: "ask", p: f.t, links: [f.link], rows: [row("star", "Another one", to("fact"))] }; } return VIEWS[k](); }
  function open(v = "top") {
    quiet(); idle = 0; if (menu.hidden) bed = tucked ? "tucked" : asleep ? "dozing" : null; asleep = tucked = false; view = v; const d = build(v); menu.replaceChildren(); menu.scrollTop = 0;
    const bar = el("div", "tm-bar"); if (d.up) { const b = el("button", "tm-back"); b.type = "button"; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'; b.append("Back"); b.onclick = to(d.up); bar.append(b); }
    const x0 = el("button", "tm-x", "×"); x0.type = "button"; x0.setAttribute("aria-label", "Close Toffee’s menu"); x0.onclick = () => close(); bar.append(x0); const head = el("p", "tm-title", d.t); head.id = "dogmenu-t"; if (d.up) menu.append(bar, head); else { bar.prepend(head); menu.append(bar); }
    if (d.p) menu.append(el("p", "tm-text", d.p)); if (d.list) { const u = el("ol", "tm-levels"); d.list.forEach(([on, a, b]) => { const li = el("li", on ? "on" : ""); li.innerHTML = ART.icon("heart"); const w = el("span"); w.append(el("b", "", a), el("small", "", b)); li.append(w); if (on) li.setAttribute("aria-label", a + ", reached"); u.append(li); }); menu.append(u); }
    if (d.links) { const w = el("div", "tm-links"); d.links.forEach(l => w.append(linkTo(l))); menu.append(w); }
    const list = el("div", "tm-list" + (d.grid ? " tm-grid" : "")); (d.rows || []).forEach(r => { const b = el(r.href ? "a" : "button", "tm-row"); if (r.href) { b.href = r.href; b.target = "_blank"; b.rel = "noopener"; b.onclick = () => earn("guide:links"); } else { b.type = "button"; if (r.locked) { b.disabled = true; b.classList.add("tm-locked"); b.setAttribute("aria-label", "A surprise. Unlocks at " + r.words); } else b.onclick = r.fn; } b.innerHTML = r.art ? PUP.icon(r.art) : ART.icon(r.icon); b.append(el("span", "", r.words)); if (r.on !== undefined) b.setAttribute("aria-pressed", r.on); list.append(b); }); menu.append(list);
    if (d.note) menu.append(el("p", "tm-note", d.note)); if (d.small) { const b = el("button", "tm-small", d.small[0]); b.type = "button"; b.onclick = d.small[1]; menu.append(b); }
    if (d.foot) { const b = el("button", "tm-friend"); b.type = "button"; const n = level(); b.setAttribute("aria-label", "Friendship: " + T.levels[n - 1].name + ", level " + n + " of 5"); const h = el("i"); h.innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? "on" : ""}">${ART.icon("heart")}</i>`).join(""); b.append(h, el("span", "", T.levels[n - 1].name)); b.onclick = to("friend"); menu.append(b); }
    menu.hidden = false; btn.setAttribute("aria-expanded", "true"); seatMenu(); (menu.querySelector(".tm-list button:not(:disabled),.tm-list a,.tm-links a") || $(".tm-back", menu)).focus({ preventScroll: true });
  }
  function seatMenu() { const w = menu.offsetWidth, h = menu.offsetHeight, v = fixed ? 0 : scrollY, vy = y - v, W = root.clientWidth; let mx = clamp(x + DW / 2 - w / 2, 10, Math.max(10, W - w - 10)), my = vy - h - 24;
    if (my < 74) { my = clamp(vy + DH - h, 74, Math.max(74, innerHeight - h - 10)); if (my + h > vy - 6) mx = x + DW + 12 + w < W ? x + DW + 12 : x - w - 12 > 10 ? x - w - 12 : mx; } menu.style.left = mx + "px"; menu.style.top = my + v + "px"; }
  function close(focus = true) { if (menu.hidden) return; const had = menu.contains(document.activeElement); menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (bed && !busy) { asleep = true; tucked = bed === "tucked"; idle = 9999; } bed = null; if (focus && had) btn.focus({ preventScroll: true }); setTimeout(news, 700); }
  async function copy() { earn("guide:email"); let ok = true; try { await navigator.clipboard.writeText(A.email); } catch { ok = false; } act(async () => { pose = "happy"; hold("mail"); say(ok ? "Copied! It’s " + A.email : A.email, 5200); await wait(5000); }); }
  function dress(w) { const s = slot(w.id), on = F.wear[s] === w.id; if (on) delete F.wear[s]; else F.wear[s] = w.id; earn("wear:" + w.id, 6); keep(); const top = menu.scrollTop, i = [...menu.querySelectorAll(".tm-row")].indexOf(document.activeElement); open("wear"); menu.scrollTop = top; menu.querySelectorAll(".tm-row")[i]?.focus({ preventScroll: true }); love(2); step(); }
  function reset() { F = blank(); F.met = true; pets = 0; save("ace-pets", 0); keep(); open("top"); step(); }

  /* ---- levelling up: a few quiet words once he's home and nobody is busy ---- */
  function news() {
    if (busy || asleep || box.hidden || !menu.hidden || document.querySelector("dialog[open]") || level() <= F.seen) return;
    const n = level(); if (n >= 5) { if (inView()) gift(); return; } if (!inView()) return; F.seen = n; keep();
    act(async () => { pose = "happy"; love(5); say(T.levels[n - 1].say, 4200); await wait(4200); });
  }
  const inView = () => { const b = btn.getBoundingClientRect(); return b.top > 60 && b.bottom < innerHeight; };
  // The last reward: he runs off, comes back in a graduation cap with a golden envelope, and sets it down.
  const gift = () => act(async () => {
    const s = side() * -1, y0 = y, x0 = x, off = s > 0 ? root.clientWidth + 30 : -DW - 40, id = job; reward = true;
    try {
      pose = "happy"; love(6); await wait(700); if (!calm()) { for (let i = 0; i < 3; i++) { y = y0 - 14; place(); pose = "leap"; await wait(130); y = y0; place(); pose = "crouch"; await wait(110); } }
      await run({ x: off, y: y0 }); gear = "gradcap"; clearTimeout(gearOff); await still(700); hold("envelope"); await run({ x: x0, y: y0 }, { ready: false }); await face(1);
      const room = root.clientWidth - x - DW, d = room > 96 ? 1 : -1; await face(d); pose = "sniff"; await still(260); hold();
      const e = el("button", "tenv"); e.type = "button"; e.setAttribute("aria-label", "Open the golden envelope"); e.innerHTML = ART.icon("envelope"); e.style.left = x + (d > 0 ? DW + 14 : -78) + "px"; e.style.top = y0 + DH - 62 + "px"; document.body.append(e); toys.push(e); const [a, b] = at(); SCENE.burst(a + d * 70, b, 24, ["#ffe28f", "#fff6cf", "#ffb6cd"]);
      let ok; const opened = new Promise(r => (ok = r)); e.onclick = () => ok(true); pose = "sit"; await still(200); pose = "perk"; say(T.levels[4].say, 0); const did = await Promise.race([opened, wait(45000).then(() => false)]);
      quiet(); clearToys(); if (did) { F.seen = 5; F.wear.head ||= "gradcap"; F.wear.neck ||= "collar"; keep(); reveal(false); pose = "happy"; await wait(1500); }
    } finally { if (id === job) { reward = false; gear = ""; } }
  });

  /* ---- the special tour: he walks the home page and says why each thing matters ---- */
  function special() {
    if (state.page !== "home") return go("home", () => setTimeout(special, 500));
    let i = 0, card, ended = false; const stops = T.tour;
    const end = () => { if (ended) return; ended = true; card.remove(); unlight(); removeEventListener("keydown", esc); };
    const esc = e => { if (e.key === "Escape") { end(); home(); } };
    act(async () => {
      card = el("div", "tcard"); card.setAttribute("role", "region"); card.setAttribute("aria-label", "Toffee’s special tour"); document.body.append(card); toys.push(card); addEventListener("keydown", esc);
      let step2; const draw = () => { const s = stops[i]; card.replaceChildren(); const top = el("div", "tm-bar"); top.append(el("small", "", "Stop " + (i + 1) + " of " + stops.length)); const x1 = el("button", "tm-x", "×"); x1.type = "button"; x1.setAttribute("aria-label", "End the tour"); x1.onclick = () => { end(); home(); }; top.append(x1); const h = el("p", "tm-title", s.t); h.tabIndex = -1; card.append(top, h, el("p", "tm-text", s.a)); const w = el("div", "tm-links"); const b = el("button", "tm-go", i < stops.length - 1 ? "Next stop" : "Finish"); b.type = "button"; b.onclick = () => step2(1); w.append(b); if (s.link) w.append(linkTo(s.link)); if (i) { const p = el("button", "tm-prev", "Previous"); p.type = "button"; p.onclick = () => step2(-1); w.append(p); } card.append(w); h.focus({ preventScroll: true }); };
      try { while (i < stops.length) {
        const n = $(stops[i].at), asked = new Promise(r => (step2 = r)); draw(); if (n) { point(n); const r = n.getBoundingClientRect(), want = 100 + DH; scrollBy({ top: r.top - want, behavior: smooth() }); const aim = () => { const b = n.getBoundingClientRect(); return { x: clamp(b.right - DW - 12, 8, root.clientWidth - DW - 8), y: b.top + scrollY - DH + 3 }; };
          const walk = run(aim).then(() => face(-1)).then(() => (pose = "point")); walk.catch(() => {}); const id = job; const dirn = await Promise.race([asked, wait(6e5, id)]); i += dirn; } else i++; }
        earn("tour", 40); } finally { end(); }
    });
  }

  btn.onclick = () => { if (bub.classList.contains("hi")) { quiet(); return open(); } if (!menu.hidden) return close(); if (busy) return reward ? undefined : home(); open(); };
  btn.ondblclick = () => { if (!busy) pet(); };
  addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!menu.hidden) close(); else if (busy) { menuIdle(); home(); } else if (bub.classList.contains("on")) quiet(); });
  document.addEventListener("pointerdown", e => { if (!menu.hidden && !menu.contains(e.target) && !box.contains(e.target)) close(false); else if (busy && fixed && !box.contains(e.target) && !nav.contains(e.target)) home(); });

  /* ---- resting: sits, tilts his head now and then, dozes off if nobody needs him ---- */
  const label = () => { tag.textContent = F.met ? T.tip : T.name; };
  const TWO = { wag: ["stand", "wag"], point: ["point", "point2"], happy: ["happy", "sit"], roll: ["roll", "roll2"] };
  const step = () => {
    t++; if (moving) return; let p = pose;
    if (!busy && menu.hidden) { idle++; if (calm()) { p = "sit"; if (!tucked) asleep = false; } else if (!asleep && idle > 260) asleep = true; p = asleep ? (tucked ? "nap" : "sleep") : idle > tiltAt && idle < tiltAt + 12 && !calm() ? "tilt" : "sit"; if (idle > tiltAt + 12) tiltAt = idle + 70 + Math.random() * 60; if (gear === "phones" && !asleep && !calm()) p = t % 8 < 4 ? "sit" : "tilt"; if (bub.classList.contains("hi") && !calm()) p = t % 6 < 3 ? "paw" : "five"; }
    else if (!busy) p = bed ? (bed === "tucked" ? "nap" : "sleep") : calm() ? "sit" : t % 8 < 4 ? "happy" : "sit";
    if (!calm() && TWO[p]) p = TWO[p][(t % 4) >> 1];
    const zz = asleep && !busy && !calm(); box.classList.toggle("asleep", zz); dream.classList.toggle("on", zz && t % 170 > 110); render({ pose: p });
  };
  setInterval(() => document.hidden || box.hidden || step(), 95);
  dream.innerHTML = ART.icon("bone");
  const wake = () => { if (tucked || !asleep || busy || !menu.hidden) return void (tucked || (idle = 0)); act(async () => { pose = "stretch"; await still(800); }); };
  box.addEventListener("pointerenter", e => { if (e.pointerType !== "touch") { label(); wake(); } });
  const arrange = () => { if (!busy) settle(); }; addEventListener("resize", () => { if (busy) home(); else arrange(); }); new ResizeObserver(arrange).observe($("#view")); document.fonts?.ready.then(arrange);
  // Guiding stops when someone scrolls away to read. A leftover nudge from a trackpad doesn't count.
  addEventListener("scroll", () => { if (busy && fixed && lit && Math.abs(scrollY - from) > 60) home(); }, { passive: true });

  /* ---- hello: once per visitor, only on the home page, and never on top of something they're doing ---- */
  let lastTouch = 0, hello; ["pointerdown", "keydown", "wheel", "touchstart"].forEach(k => addEventListener(k, () => (lastTouch = performance.now()), { passive: true, capture: true }));
  function greet() {
    clearInterval(hello); if (F.met) return; const t0 = performance.now(); hello = setInterval(() => {
      if (F.met || state.page !== "home" || box.hidden) return clearInterval(hello); const now = performance.now(); if (now - t0 < 2500 || document.hidden || busy || !menu.hidden || now - lastTouch < 2500 || !inView() || document.querySelector("dialog[open]")) return;
      clearInterval(hello); F.met = true; keep(); idle = 0; asleep = false; say(T.hi, 6500); bub.classList.add("hi"); const x1 = el("button", "tm-x", "×"); x1.type = "button"; x1.setAttribute("aria-label", "Dismiss"); x1.onclick = e => { e.stopPropagation(); quiet(); }; bub.append(x1); $("span", bub).onclick = () => { quiet(); open(); }; seat(); box.classList.add("hello"); setTimeout(() => box.classList.remove("hello"), 6500); label();
    }, 250);
  }

  let was = null;
  const refresh = () => {
    next(); busy = moving = reward = false; pose = "sit"; idle = 0; asleep = tucked = false; bed = null; lean(0); hold(); unlight(); quiet(); clearToys(); menu.hidden = true; btn.setAttribute("aria-expanded", "false"); box.classList.remove("away"); if (gear !== "phones") gear = "";
    const here = ["home", "interests"].includes(state.page); box.hidden = hidden || !here || !spot(); toggle.hidden = !here; toggle.textContent = (hidden ? "Show " : "Hide ") + T.name; pin(false); settle(); label(); step();
    // Coming from the other page he lives on, he trots in from the edge.
    if (!box.hidden && was && was !== state.page && !calm() && inView()) { const h = bedHere(), s = h.x < root.clientWidth / 2 ? -1 : 1; x = s < 0 ? -DW - 20 : root.clientWidth + 10; place(); act(async () => {}); }
    was = state.page; if (state.page === "home") greet(); setTimeout(news, 1500);
  };
  toggle.onclick = () => { hidden = !hidden; save("ace-dog", hidden ? "off" : "on"); was = null; refresh(); };
  return {
    say, show: refresh, pick, guide: show, open, tour: special, earn, get state() { return { x, y, dir, pose, fixed, busy, moving, level: level(), F, asleep, view }; },
    cheer() { if (!box.hidden) act(async () => { pose = "happy"; await wait(1600); }, false); },
    react() { if (box.hidden || busy) return; if (night()) { idle = 9999; asleep = true; } else { asleep = true; tucked = false; wake(); } },
    listen() { if (box.hidden) return; gear = "phones"; idle = 0; if (asleep) wake(); clearTimeout(gearOff); gearOff = setTimeout(() => (gear = ""), 22000); },
  };
};
