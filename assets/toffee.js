/* Toffee, the golden retriever who knows his way around.
   He only does things a visitor asks for. His words live in data.js. */
window.makeToffee = ({ $, el, ART, SCENE, A, save, load, state, go, gallery }) => {
  const T = A.toffee, root = document.documentElement, box = $("#dogbox"), btn = $("#dog"), cv = $("canvas", btn), c = cv.getContext("2d");
  const bub = $("#bubble"), tag = $("#tag"), hat = $("#hat"), carry = $("#carry"), dream = $("#dream"), menu = $("#dogmenu"), toggle = $("#dogtoggle"), nav = $("#nav"), menuBtn = $("#menu");
  const PX = 3.2, DW = 28 * PX, DH = 18 * PX, GOALS = Object.keys(T.milestones).map(Number), any = l => l[Math.random() * l.length | 0];
  cv.width = 28; cv.height = 18;
  let hidden = load("ace-dog") === "off", pets = +load("ace-pets") || 0, throws = 0, gear = "", gearOff;
  let x = 0, y = 0, dir = 1, pose = "sit", fixed = false, busy = false, job = 0, t = 0, idle = 0, asleep = false, tiltAt = 70, bubAt = null, hush, lit;
  const calm = () => state.calm, night = () => root.dataset.theme === "night", phone = () => getComputedStyle(menuBtn).display !== "none";

  /* ---- drawing ---- */
  const S = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${body}</svg>`;
  const HATS = {
    flowers: S(12, 6, '<path fill="#a3d3a6" d="M0 3h12v2H0z"/><path fill="#f58ba5" d="M1 1h2v1h1v2H3v1H1V4H0V2h1zM9 1h2v1h1v2h-1v1H9V4H8V2h1z"/><path fill="#fff" d="M5 0h2v1h1v2H7v1H5V3H4V1h1z"/><path fill="#fbd983" d="M1 2h2v2H1zM5 1h2v2H5zM9 2h2v2H9z"/>'),
    crown: S(12, 8, '<path fill="#6e4a63" d="M0 1h1v1h1v1h1v1h1V3h1V1h2v2h1v1h1V3h1V2h1V1h1v7H0z"/><path fill="#fbd983" d="M1 3h1v1h1v1h2V4h1V2v2h1v1h2V4h1V3h1v4H1z"/><path fill="#e0475f" d="M5 5h2v1H5z"/>'),
    chef: S(12, 10, '<path fill="#6e4a63" d="M3 0h6v1h2v1h1v4h-1v1h-1v3H2V7H1V6H0V2h1V1h2z"/><path fill="#fffaf2" d="M3 1h6v1h2v4h-1v1H2V6H1V2h2z"/><path fill="#e7d9e4" d="M4 3h1v3H4zM7 3h1v3H7z"/><path fill="#f58ba5" d="M3 7h6v2H3z"/>'),
    nightcap: S(14, 10, '<path fill="#6e4a63" d="M5 0h4v1h2v2h1v3h1v4H1V6h1V4h1V2h2zM0 2h3v3H0z"/><path fill="#8fb7ea" d="M5 1h4v1h1v2h1v3H3V5h1V3h1z"/><path fill="#fffaf2" d="M2 7h10v2H2zM1 3h2v1H1zM6 3h1v1H6zM8 5h1v1H8z"/>'),
    phones: S(14, 12, '<path fill="#6e4a63" d="M4 0h6v1h2v2h1v3h-2V3H9V2H5v1H3v3H1V3h1V1h2z"/><path fill="#f58ba5" d="M0 5h4v6H0zM10 5h4v6h-4z"/><path fill="#6e4a63" d="M1 6h1v4H1zM12 6h1v4h-1z"/>'),
  };
  const wearing = () => gear || (night() && asleep ? "nightcap" : state.page === "interests" ? "chef" : night() ? "nightcap" : pets >= 100 ? "crown" : pets >= 25 ? "flowers" : "");
  let worn = null;
  // [hat x, hat y, mouth x, mouth y] in sprite pixels, for each pose
  const AT = { stand: [15.5, -3, 23, 4], sit: [9.5, -2, 18, 5], sleep: [16, 8.4, 24, 14], sniff: [15.5, 0, 24, 8], stretch: [18, 3, 26, 11], roll: [17, 40, 22, 14], tilt: [10.5, -2, 19, 5] };
  const draw = n => {
    const s = ART.dog[n]; c.clearRect(0, 0, 28, 18); c.drawImage(s, 0, 18 - s.height);
    const k = n.startsWith("roll") ? "roll" : n === "happy" ? "sit" : /^(walk|wag)/.test(n) ? "stand" : n, a = AT[k] || AT.stand, w = wearing();
    if (w !== worn) { worn = w; hat.innerHTML = HATS[w] || ""; hat.dataset.kind = w; }
    hat.hidden = !w || k === "roll"; const hw = w === "phones" ? 11 : 9.5, hy = a[1] + (w === "phones" ? 1.5 : w === "chef" ? -4 : w === "nightcap" ? -3.4 : w === "crown" ? -1.6 : 0);
    hat.style.cssText = `width:${hw * PX}px;top:${hy * PX}px;left:${(dir > 0 ? a[0] - 1 : 28 - a[0] + 1 - hw) * PX}px;${dir < 0 ? "transform:scaleX(-1)" : ""}`;
    carry.style.top = (a[3] - 1.5) * PX + "px"; carry.style.left = (dir > 0 ? a[2] - 2 : 28 - a[2] - 6) * PX + "px";
    cv.style.transform = `scaleX(${dir})`;
  };
  const hold = icon => { carry.innerHTML = icon ? ART.icon(icon) : ""; carry.hidden = !icon; };
  const spot = () => { const s = $(".tspot"); if (!s) return null; const b = s.getBoundingClientRect(); return b.width || b.height ? { x: b.left, y: b.top + b.height - DH } : null; };
  const place = () => { box.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; if (bub.classList.contains("on")) seat(); if (!menu.hidden) seatMenu(); };
  // At rest he belongs to the page; while guiding he belongs to the screen, like the menu bar.
  const pin = v => { if (v === fixed) return; fixed = v; y += v ? -scrollY : scrollY; box.classList.toggle("out", v); place(); };
  const settle = () => { const s = spot(); if (!s) return; x = s.x; y = s.y + (fixed ? 0 : scrollY); place(); };

  /* ---- speech bubble: always inside the screen, never under the menu bar ---- */
  function seat() { const v = fixed ? 0 : scrollY, w = bub.offsetWidth, h = bub.offsetHeight, vy = y - v; const bx = Math.max(10, Math.min(root.clientWidth - w - 10, x + DW / 2 - w / 2));
    let by = bubAt ?? (vy - h - 16 > 72 ? vy - h - (hat.hidden ? 6 : 16) : vy + DH + 10); bub.style.left = bx - x + "px"; bub.style.top = by + v - y + "px"; }
  const quiet = () => { clearTimeout(hush); bub.classList.remove("on"); bubAt = null; };
  function say(text, ms = 2600, link) {
    clearTimeout(hush); bub.replaceChildren(el("span", "", text));
    if (link) { link.classList.add("go"); const no = el("button", "", "No thanks"); no.type = "button"; no.onclick = () => home(); bub.append(link, no); }
    bub.classList.add("on"); bub.classList.toggle("ask", !!link); seat(); if (ms) hush = setTimeout(quiet, ms);
  }

  /* ---- one thing at a time: starting something new, or cancelling, stops the last ---- */
  const STOP = {};
  const wait = (ms, id = job) => new Promise((ok, no) => setTimeout(() => id === job ? ok() : no(STOP), ms));
  const move = (tx, ty, { ms, arc = 0 } = {}, id = job) => new Promise((ok, no) => {
    if (calm()) { x = tx; y = ty; place(); return ok(); }
    const x0 = x, y0 = y, d = Math.hypot(tx - x, ty - y), T0 = performance.now(), len = ms || Math.max(260, Math.min(1500, d / .62)); if (Math.abs(tx - x) > 3) dir = tx > x ? 1 : -1; pose = "run";
    const f = now => { if (id !== job) return no(STOP); const k = Math.min(1, (now - T0) / len), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; x = x0 + (tx - x0) * e; y = y0 + (ty - y0) * e - Math.sin(k * Math.PI) * arc; place(); k < 1 ? requestAnimationFrame(f) : ok(); };
    requestAnimationFrame(f);
  });
  const unlight = () => { lit?.classList.remove("toffee-here"); lit = null; };
  async function act(fn, back = true) {
    const id = ++job; close(false); quiet(); unlight(); hold(); busy = true; idle = 0; asleep = false;
    try { await fn(); if (back) await goHome(); } catch (e) { if (e !== STOP) throw e; } finally { if (id === job) { busy = false; pose = "sit"; hold(); pin(false); settle(); } }
  }
  async function goHome() { quiet(); unlight(); hold(); const s = spot(); if (!s) return; const ty = s.y + (fixed ? 0 : scrollY);
    if (Math.abs(y - ty) > 8) { if (fixed && (s.y > innerHeight || s.y < 60)) { box.classList.add("fade"); await wait(calm() ? 0 : 220); box.classList.remove("fade"); return; } await move(x + (s.x - x) * .2, ty, { ms: 480 }); }
    const r = spot(); if (r && Math.abs(x - r.x) > 6) await move(r.x, r.y + (fixed ? 0 : scrollY)); dir = 1; }
  const home = () => { if (busy) act(async () => {}); };
  const point = n => { unlight(); lit = n; n.classList.add("toffee-here"); };

  /* ---- showing the way: he finds the real button, wherever it is on this screen ---- */
  const guide = (find, words, item, linkText, after) => act(async () => {
    const link = find.cloneNode(false); link.removeAttribute("id"); link.removeAttribute("aria-current"); link.removeAttribute("aria-label"); link.className = ""; link.textContent = linkText;
    link.addEventListener("click", e => { if (after) { e.preventDefault(); after(); } home(); });
    pose = "wag"; if (item) hold(item); await wait(calm() ? 0 : 480); pin(true);
    if (phone()) { nav.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true"); await wait(60); }
    const b = find.getBoundingClientRect(), small = phone(), tx = small ? root.clientWidth - DW - 18 : Math.max(8, Math.min(root.clientWidth - DW - 8, b.left - DW * .62)), ty = small ? b.top + b.height / 2 - DH * .62 : $(".bar").getBoundingClientRect().bottom + 12;
    if (!small) await move(tx, y); await move(tx, ty, { ms: 620, arc: small ? 0 : 34 });
    dir = small ? -1 : 1; pose = "wag"; point(find); bubAt = small ? nav.getBoundingClientRect().bottom + 12 : null;
    say(words, 0, link); await wait(small ? 14000 : 9000);
  }).finally(() => { if (!busy) menuIdle(); });
  const menuIdle = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
  const tab = n => $(`#nav a[data-go="${n}"]`);
  const show = {
    resume: () => guide($("#nav a:not([data-go])"), T.guide.resume, "", "Open resume"),
    projects: () => guide(tab("projects"), T.guide.projects, "", "See projects"),
    contact: () => guide(tab("contact"), T.guide.contact, "mail", "Contact Ace"),
    bakery: () => {
      const arrive = () => { const b = $("#bakery"); b.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); b.focus({ preventScroll: true }); act(async () => { settle(); pose = "happy"; await wait(700); say(T.guide.arrived); await wait(2600); }); };
      if (state.page === "interests") return arrive(); gear = "chef"; clearTimeout(gearOff); gearOff = setTimeout(() => (gear = ""), 14000);
      guide(tab("interests"), T.guide.bakery, "cookie", "Visit the bakery", () => { gear = ""; go("interests", arrive); });
    },
  };

  /* ---- playing ---- */
  const at = () => { const b = cv.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  const thing = (icon, size = 26) => { const n = el("i", "tthing"); n.innerHTML = ART.icon(icon); n.style.width = size + "px"; document.body.append(n); return n; };
  const toss = (n, x0, y0, x1, y1, ms, arc, id = job) => new Promise((ok, no) => { const t0 = performance.now(), f = now => { if (id !== job) { n.remove(); return no(STOP); } const k = Math.min(1, (now - t0) / ms); n.style.transform = `translate(${x0 + (x1 - x0) * k}px,${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * arc}px) rotate(${k * 540}deg)`; k < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
  const count = () => { pets++; save("ace-pets", pets); label(); };
  const pet = () => act(async () => {
    count(); const [a, b] = at(); SCENE.lift(a, b - 16, 5);
    if (GOALS.includes(pets)) { pose = "happy"; if (pets === 7) hold("heart"); say(T.milestones[pets], 3600); if (pets === 100) SCENE.burst(a, b, 70); if (pets !== 50) SCENE.rain(); if (pets === 50 && !calm()) { await wait(700); const w = root.clientWidth, x0 = x; await move(Math.max(10, x0 - Math.min(w * .5, 620)), y, { ms: 750 }); await move(x0, y, { ms: 750 }); } else await wait(3200); return; }
    const kind = pets % 6; if (kind === 2 || kind === 5) { pose = "roll"; say(T.belly, 2000); await wait(1900); }
    else if (kind === 4 && !night()) { pose = "wag"; hold("flower"); say(T.flower, 2400); await wait(2400); }
    else if (kind === 0 && !night() && !calm()) { const p = thing("flower", 18), [px, py] = at(), s = state.page === "home" ? -1 : 1; pose = "tilt"; await toss(p, px + s * 40, py - 190, px + s * 120, py + 4, 1500, 0); await move(x + s * 90, y, { ms: 380, arc: 20 }); p.remove(); hold("flower"); say(T.blossom, 2000); pose = "wag"; await wait(1700); }
    else { pose = "happy"; if (pets % 3 === 1) say(any(T.says)); await wait(1500); }
  });
  const treat = () => act(async () => {
    const n = thing("bone", 30), [a, b] = at(); pose = "tilt"; if (!calm()) await toss(n, a + dir * 26 - 15, b - 150, a + dir * 26 - 15, b - 8, 560, 0); n.remove(); pose = "happy"; say(any(T.treats), 2400); SCENE.burst(a + dir * 24, b + 8, 12); await wait(700); pose = "wag"; SCENE.lift(a, b - 16, 3); await wait(1700);
  });
  const fetchBall = () => act(async () => {
    throws++; const s = state.page === "home" && !phone() ? -1 : 1, n = thing("ball", 22), far = Math.min(root.clientWidth * .42, 480, s > 0 ? root.clientWidth - x - DW - 30 : x - 20), [a, b] = at(), ex = a + s * far; dir = s; pose = "tilt";
    if (calm()) { n.remove(); hold("ball"); say(any(T.fetch), 2400); await wait(2400); return; }
    await toss(n, a, b - 10, ex, b + 12, 900, 120); const back = x; await move(x + s * far - s * 40, y, { ms: 850 }); n.remove(); hold("ball"); await wait(180); await move(back, y, { ms: 950 }); dir = s; pose = "wag"; hold("ball"); say(any(T.fetch), 2600); await wait(1100);
    if (throws % 3 === 0) { const p = $("#pal"); p.innerHTML = ART.icon("panda"); p.hidden = false; void p.offsetWidth; p.classList.add("on"); say(T.panda, 3600); await wait(3400).finally(() => { p.classList.remove("on"); setTimeout(() => (p.hidden = true), 400); }); }
    await wait(1200);
  });
  const pick = () => { const g = gallery(), today = g.today(), done = () => { g.show(today, true); g.note(any(T.picks).replace("{dessert}", g.name)); }; if (box.hidden) return done();
    // He hops up beside the Polaroid, so the photo and his opinion are on screen together.
    act(async () => {
      const album = $("#album"), b0 = album.getBoundingClientRect(), low = b0.bottom + 74 - innerHeight, by = low > 0 ? low : b0.top < 90 ? b0.top - 90 : 0;
      if (Math.abs(by) > 4) { scrollBy({ top: by, behavior: calm() ? "auto" : "smooth" }); await wait(calm() ? 0 : 420); }
      const b = album.getBoundingClientRect(), tx = b.left - 6, ty = b.bottom + scrollY - DH + 8; pose = "wag"; await wait(calm() ? 0 : 250); await move(tx, ty, { ms: 620, arc: 30 }); dir = 1;
      const low2 = () => (bubAt = y - scrollY + DH + 6);
      if (!calm()) { pose = "sniff"; low2(); say(T.thinking, 1500); await wait(500); dir = -1; await wait(500); dir = 1; await wait(500); }
      const line = any(T.picks).replace("{dessert}", g.name); g.show(today, true); g.note(""); pose = "happy"; low2(); say(line, 3800); SCENE.lift(...at(), 4); await wait(3800); }); };

  /* ---- his little menu ---- */
  const VIEWS = {
    top: [["paw", "Show me around", () => open("tour")], ["ball", "Play with Toffee", () => open("play")], ["bone", "Give a treat", treat]],
    tour: [["paper", "Find Ace’s resume", show.resume], ["laptop", "See her projects", show.projects], ["mail", "Get in touch", show.contact], ["cookie", "Visit her bakery", show.bakery]],
    play: [["heart", "Pet Toffee", pet], ["ball", "Play fetch", fetchBall]],
  };
  function open(view = "top") {
    quiet(); idle = 0; asleep = false; menu.replaceChildren(); const head = el("p", "", view === "top" ? T.hello : view === "tour" ? T.tour : T.play); head.id = "dogmenu-t"; const x0 = el("button", "x", "×"); x0.type = "button"; x0.setAttribute("aria-label", "Close Toffee’s menu"); x0.onclick = () => close();
    menu.append(head, x0); const list = el("div", "opts"); VIEWS[view].forEach(([i, words, fn]) => { const b = el("button"); b.type = "button"; b.innerHTML = ART.icon(i); b.append(el("span", "", words)); b.onclick = fn; list.append(b); });
    if (view !== "top") { const b = el("button", "back", "Back"); b.type = "button"; b.onclick = () => open("top"); list.append(b); }
    menu.append(list); menu.hidden = false; btn.setAttribute("aria-expanded", "true"); seatMenu(); $("button", list).focus({ preventScroll: true });
  }
  function seatMenu() { const w = menu.offsetWidth, h = menu.offsetHeight, v = fixed ? 0 : scrollY, vy = y - v; const mx = Math.max(10, Math.min(root.clientWidth - w - 10, x + DW / 2 - w / 2)); let my = vy - h - 18; if (my < 74) my = Math.max(74, Math.min(innerHeight - h - 10, vy + DH - h)); let left = mx; if (my + h > vy) left = x + DW + 12 + w < root.clientWidth ? x + DW + 12 : Math.max(10, x - w - 12); menu.style.left = left + "px"; menu.style.top = my + v + "px"; }
  function close(focus = true) { if (menu.hidden) return; const had = menu.contains(document.activeElement); menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (focus && had || had) btn.focus({ preventScroll: true }); }
  btn.onclick = () => { if (!menu.hidden) return pet(); if (busy) return home(); if (asleep) { act(async () => { pose = "stretch"; await wait(calm() ? 0 : 650); }, false).then(() => open()); return; } open(); };
  addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!menu.hidden) close(); else if (busy) { menuIdle(); home(); } });
  document.addEventListener("pointerdown", e => { if (!menu.hidden && !menu.contains(e.target) && !box.contains(e.target)) close(false); else if (busy && fixed && !box.contains(e.target) && !nav.contains(e.target)) home(); });

  /* ---- resting: sits, tilts his head now and then, dozes off if nobody needs him ---- */
  const label = () => { tag.textContent = pets ? T.name + " ♡ " + pets : T.name; };
  const step = () => {
    t++; let p = pose;
    if (!busy && menu.hidden) { idle++; if (calm()) { p = "sit"; asleep = false; } else if (!asleep && idle > 260) asleep = true; p = asleep ? "sleep" : idle > tiltAt && idle < tiltAt + 12 ? "tilt" : "sit"; if (idle > tiltAt + 12) tiltAt = idle + 70 + Math.random() * 60; if (gear === "phones" && !asleep) p = t % 8 < 4 ? "sit" : "tilt"; }
    else if (!busy) p = calm() ? "sit" : t % 6 < 3 ? "happy" : "sit";
    if (calm() && !["sit", "stand", "roll", "happy", "tilt", "sleep"].includes(p)) p = "stand";
    if (!calm()) { if (p === "run") p = t % 3 < 1.5 ? "walk1" : "walk2"; else if (p === "wag") p = t % 4 < 2 ? "stand" : "wag"; else if (p === "happy") p = t % 4 < 2 ? "happy" : "sit"; else if (p === "roll") p = t % 6 < 3 ? "roll" : "roll2"; }
    const nap = asleep && !busy && !calm(); box.classList.toggle("asleep", nap); dream.classList.toggle("on", nap && t % 170 > 110); draw(p);
  };
  setInterval(() => document.hidden || box.hidden || step(), 95);
  dream.innerHTML = ART.icon("bone");
  const wake = () => { if (!asleep || busy) return void (idle = 0); act(async () => { pose = "stretch"; await wait(calm() ? 0 : 800); }); };
  box.addEventListener("pointerenter", e => { if (e.pointerType !== "touch") wake(); });
  const arrange = () => { if (!busy || !fixed) settle(); }; addEventListener("resize", () => { if (busy && fixed) home(); else arrange(); }); new ResizeObserver(arrange).observe($("#view")); document.fonts?.ready.then(arrange);
  // Guiding stops as soon as someone starts scrolling to read.
  addEventListener("scroll", () => { if (busy && fixed) home(); }, { passive: true });

  const refresh = () => { ++job; busy = false; pose = "sit"; idle = 0; asleep = false; hold(); unlight(); quiet(); close(false); if (!gearOff || gear !== "phones") gear = ""; box.hidden = hidden || !["home", "interests"].includes(state.page) || !spot(); toggle.hidden = !["home", "interests"].includes(state.page); toggle.textContent = (hidden ? "Show " : "Hide ") + T.name; pin(false); settle(); step(); };
  toggle.onclick = () => { hidden = !hidden; save("ace-dog", hidden ? "off" : "on"); refresh(); };
  label();
  return {
    say, show: refresh, pick, guide: show, cheer() { if (!box.hidden) act(async () => { pose = "happy"; await wait(1600); }, false); },
    react() { if (box.hidden) return; if (night()) { idle = 9999; asleep = true; } else { asleep = true; wake(); } },
    listen() { if (box.hidden) return; gear = "phones"; idle = 0; if (asleep) wake(); clearTimeout(gearOff); gearOff = setTimeout(() => (gear = ""), 22000); },
  };
};
