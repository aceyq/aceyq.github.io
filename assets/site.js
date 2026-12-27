/* Pages, the trading card, the dog, the music player and all the small interactions. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = window.ACE, root = document.documentElement, view = $("#view");
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} }, load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const icons = r => $$("[data-icon]", r).forEach(n => { if (!n.firstChild) n.innerHTML = ART.icon(n.dataset.icon); });
const pic = (tag, cls, icon, ...kids) => { const n = el(tag, cls); n.innerHTML = ART.icon(icon); n.append(...kids); if (tag === "button") n.type = "button"; return n; };
const again = (n, cls, ms) => { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); setTimeout(() => n.classList.remove(cls), ms); };
const mid = n => { const b = n.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };

/* ---- motion on or off ---- */
let calm = load("ace-calm") ? load("ace-calm") === "1" : matchMedia("(prefers-reduced-motion: reduce)").matches;
function setCalm(v) { calm = v; root.dataset.calm = v ? "1" : "0"; SCENE.setCalm(v); const b = $("#calm"); b.setAttribute("aria-pressed", !v); b.textContent = v ? "Turn animations on" : "Turn animations off"; }
$("#calm").onclick = e => { setCalm(!calm); save("ace-calm", calm ? "1" : "0"); if (!calm) SCENE.burst(...mid(e.currentTarget), 20); };

/* ---- day and night ---- */
const themeBtn = $("#theme");
const label = () => themeBtn.setAttribute("aria-label", root.dataset.theme === "night" ? "Switch to day" : "Switch to night");
themeBtn.onclick = () => { root.dataset.theme = root.dataset.theme === "night" ? "day" : "night"; save("ace-theme", root.dataset.theme); label(); SCENE.build(); SCENE.burst(...mid(themeBtn), 26); dog.react(); };

/* ---- moving between pages ---- */
const templates = Object.fromEntries($$("template[data-page]").map(t => [t.dataset.page, t]));
const single = Object.keys(templates).length > 0;              // preview build keeps every page in one file
const nameOf = href => (href.split(/[?#]/)[0].split("/").pop() || "index.html").replace(".html", "").replace("index", "home");
const tabs = $$("#nav a[data-go]").map(a => a.dataset.go), pages = single ? Object.keys(templates) : tabs;
const parent = n => tabs.includes(n) ? n : "projects";       // case studies belong to Projects
const reading = n => n !== "home" && n !== "interests";   // plain pages: no scenery effects, no Toffee, no music button
if (single) $$("a[href$='.html']").forEach(a => (a.href = "#" + nameOf(a.getAttribute("href"))));
let current = root.dataset.page, stop = [], token = 0;
async function getPage(name) {
  if (single) return { html: templates[name].innerHTML, title: templates[name].dataset.title };
  const r = await fetch(name === "home" ? "index.html" : name + ".html"); if (!r.ok) throw r.status;
  const d = new DOMParser().parseFromString(await r.text(), "text/html"); return { html: $("#view", d).innerHTML, title: d.title };
}
async function show(name, done) {
  const mine = ++token; let p;
  try { p = await getPage(name); } catch { location.href = name === "home" ? "index.html" : name + ".html"; return; }
  SCENE.wipe(() => { if (mine !== token) return; view.innerHTML = p.html; document.title = p.title; current = root.dataset.page = name; scrollTo(0, 0); mount(); view.focus({ preventScroll: true }); if (!calm) view.animate([{ opacity: 0 }, { opacity: 1 }], 220); if (done) done(); });
}
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (a?.target) closeMenu();
  if (a?.dataset.jump) { e.preventDefault(); const n = $("#" + a.dataset.jump); n.scrollIntoView({ behavior: calm ? "auto" : "smooth" }); n.focus({ preventScroll: true }); return; }
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target || a.hasAttribute("download")) return;
  const raw = a.getAttribute("href") || "", name = single ? raw.slice(1) : nameOf(raw);
  if (single ? raw[0] !== "#" || !pages.includes(name) : !/^[\w-]+\.html$/.test(raw) || location.protocol === "file:") return;
  e.preventDefault(); closeMenu(); if (name === current) return;
  if (single) location.hash = name; else { history.pushState({ name }, "", raw); show(name); }
});
if (single) addEventListener("hashchange", () => { const n = location.hash.slice(1) || "home"; if (pages.includes(n) && n !== current) show(n); });
else addEventListener("popstate", () => { const n = nameOf(location.pathname); if (n !== current) show(n); });

/* ---- phone menu ---- */
const menuBtn = $("#menu"), nav = $("#nav");
const closeMenu = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
menuBtn.onclick = () => menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open"));
addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

/* ---- Toffee ---- */
const dog = (() => {
  const T = A.toffee, box = $("#dogbox"), btn = $("#dog"), cv = $("canvas", btn), bub = $("#bubble"), tag = $("#tag"), hat = $("#hat"), bone = $("#bone"), c = cv.getContext("2d");
  cv.width = 26; cv.height = 18; bone.innerHTML = ART.icon("bone");
  const spot = () => current === "home" && innerWidth > 960 ? innerWidth / .8 - 150 : 20, GOALS = Object.keys(T.milestones).map(Number);
  let hidden = load("ace-dog") === "off", x = -1, dir = 1, mode = "sit", until = 90, t = 0, jump = 0, pets = +load("ace-pets") || 0, hush, awake = 0, over = false, zoom = 0, away, hint;
  const say = (s, ms = 2200) => { bub.textContent = s; place(); bub.classList.add("on"); clearTimeout(hush); hush = setTimeout(() => bub.classList.remove("on"), ms); };
  // He keeps to the grass on the left, clear of the footer and every button.
  const limit = () => innerWidth / .8 - 130;
  const label = () => { tag.textContent = over && pets ? T.name + " ♡ " + pets : T.name; btn.setAttribute("aria-label", "Pet " + T.name + (pets ? ". Pets so far: " + pets : "")); };
  const draw = n => { const s = ART.dog[n]; c.clearRect(0, 0, 26, 18); c.drawImage(s, 0, 18 - s.height);
    const low = n === "sleep", sit = n === "sit" || n === "happy", hx = low ? 62 : sit ? 38 : 64, hy = low ? 33 : sit ? -10 : -13; hat.hidden = pets < 25; hat.style.left = (dir > 0 ? hx : 104 - hx - 32) + "px"; hat.style.top = hy + "px"; };
  const wear = () => { hat.innerHTML = pets >= 100 ? '<svg viewBox="0 0 12 8" shape-rendering="crispEdges"><path fill="#6e4a63" d="M0 1h1v1h1v1h1v1h1V3h1V1h2v2h1v1h1V3h1V2h1V1h1v7H0z"/><path fill="#fbd983" d="M1 3h1v1h1v1h2V4h1V2v2h1v1h2V4h1V3h1v4H1z"/><path fill="#e0475f" d="M5 5h2v1H5z"/></svg>' : '<svg viewBox="0 0 12 6" shape-rendering="crispEdges"><path fill="#a3d3a6" d="M0 3h12v2H0z"/><path fill="#f58ba5" d="M1 1h2v1h1v2H3v1H1V4H0V2h1zM9 1h2v1h1v2h-1v1H9V4H8V2h1z"/><path fill="#fff" d="M5 0h2v1h1v2H7v1H5V3H4V1h1z"/><path fill="#fbd983" d="M1 2h2v2H1zM5 1h2v2H5zM9 2h2v2H9z"/></svg>'; };
  function place() { const m = limit(); if (calm && !zoom) x = spot(); x = Math.max(8, Math.min(m, x)); box.style.transform = `translate(${Math.round(x)}px, ${-Math.round(jump > 0 ? Math.sin(jump / 14 * Math.PI) * 24 : 0)}px)`; cv.style.transform = `scaleX(${dir})`; box.classList.toggle("flip", x > m - 40 && m > 170);
    const w = bub.offsetWidth;
    const right = innerWidth / .8 - 14; bub.style.left = Math.min(8, right - x - w) + "px"; }
  const step = () => { t++; if (jump > 0) jump--; box.classList.toggle("asleep", mode === "sleep" && !calm);
    if (calm) { draw("sit"); place(); return; }
    if (zoom > 0) { zoom--; x += dir * 15; const m = limit(); if (x >= m) { x = m; dir = -1; } if (x <= 8) { x = 8; dir = 1; } draw(t % 2 ? "walk1" : "walk2"); place(); return; }
    if (over && mode !== "eat" && mode !== "happy") { mode = "wag"; until = t + 6; }
    if (t > until) { mode = mode === "sleep" ? "sit" : "sleep"; until = t + (mode === "sleep" ? 420 : 160); }
    if (x < 0) x = spot(); const far = x - spot(); if (Math.abs(far) > 4) { dir = far > 0 ? -1 : 1; x += dir * 3; draw(t % 4 < 2 ? "walk1" : "walk2"); place(); return; } dir = 1;   // after zoomies he trots back to his spot
    if (mode === "happy" || mode === "eat") draw(t % 4 < 2 ? "happy" : "sit"); else if (mode === "wag") draw(t % 4 < 2 ? "stand" : "wag"); else draw(mode);
    place(); };
  setInterval(() => document.hidden || box.hidden || step(), 85);
  const toggle = $("#dogtoggle");
  const show = () => { const q = reading(current); box.hidden = hidden || q; toggle.hidden = q; x = spot(); toggle.textContent = (hidden ? "Show " : "Hide ") + T.name; };
  toggle.onclick = () => { hidden = !hidden; save("ace-dog", hidden ? "off" : "on"); show(); };
  const cheer = () => { mode = "happy"; until = t + 26; jump = calm ? 0 : 14; };
  const near = v => { clearTimeout(away); if (v) { box.classList.add("near"); over = true; } else away = setTimeout(() => { box.classList.remove("near"); label(); }, 2600), over = false; label(); };
  box.addEventListener("pointerenter", e => e.pointerType !== "touch" && near(true)); box.addEventListener("pointerleave", () => near(false));
  box.addEventListener("focusin", () => near(true)); box.addEventListener("focusout", () => near(false));
  btn.onclick = () => { pets++; save("ace-pets", pets); cheer(); wear(); box.classList.add("near"); label(); const [a, b] = mid(cv); SCENE.lift(a, b - 20, 6);
    if (GOALS.includes(pets)) { say(T.milestones[pets], 3800); if (pets === 50) zoom = 70; if (pets === 100) SCENE.burst(a, b, 70); SCENE.rain(); }
    else if (pets % 3 === 1) say(T.says[Math.floor(pets / 3) % T.says.length]); };
  bone.onclick = () => { mode = "eat"; until = t + 34; const [a, b] = mid(cv); const treat = el("i", "drop"); treat.innerHTML = ART.icon("bone"); box.append(treat); setTimeout(() => { treat.remove(); SCENE.burst(a + dir * 24, b + 10, 14); say("crunch crunch!"); SCENE.lift(a, b - 16, 4); }, calm ? 0 : 620); };
  wear(); label();
  return { say, cheer, show, react() { mode = root.dataset.theme === "night" ? "sleep" : "sit"; until = t + 300; } };
})();

/* ---- secret: type "ace" ---- */
let typed = "";
addEventListener("keydown", e => { typed = (typed + e.key.toLowerCase()).slice(-3); if (typed === "ace") { typed = ""; SCENE.rain(); dog.say("you found a secret!", 3400); dog.cheer(); $(".card")?.classList.add("shiny"); setTimeout(() => $(".card")?.classList.remove("shiny"), 6000); } });
document.addEventListener("pointerdown", e => { const b = e.target.closest(".btn,.flip,.icon-btn,.treat,.cup,.names button,.ab button,.dial,.piece,.q summary"); if (b) SCENE.burst(e.clientX, e.clientY, 7); });

/* ---- 3D tilt used by the big card and the project cards ---- */
function tilt(stage, card, { max = 16, idle = false, flip = false } = {}) {
  let tx = 50, ty = 50, x = 50, y = 50, on = 0, go = 0, rot = 0, want = 0, live = true, hot = false, last = 0, vel = 0;
  const move = e => { const b = stage.getBoundingClientRect(); tx = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100)); ty = Math.max(0, Math.min(100, (e.clientY - b.top) / b.height * 100)); hot = true; go = 1; if (idle && !calm && Math.random() < .12) SCENE.burst(e.clientX, e.clientY, 1); };
  const leave = () => { hot = false; tx = ty = 50; go = 0; };
  stage.addEventListener("pointermove", move); stage.addEventListener("pointerleave", leave); stage.addEventListener("pointercancel", leave);
  const run = t => {
    if (!live) return; requestAnimationFrame(run);
    if (idle && !hot && !calm) { tx = 50 + Math.sin(t / 1500) * 34; ty = 50 + Math.cos(t / 2100) * 26; go = .62; }
    const k = hot ? .16 : .06; x += (tx - x) * k; y += (ty - y) * k; on += (go - on) * .1;
    if (calm) { rot = want; vel = 0; } else { vel = (vel + (want - rot) * .035) * .82; rot += vel; }
    const m = calm ? 0 : hot ? max : max * .55, s = card.style;
    if (Math.abs(x - last) + Math.abs(on) + Math.abs(vel) < .002) return; last = x;
    const back = Math.cos(rot * Math.PI / 180) < 0;
    s.setProperty("--mx", (back ? 100 - x : x) + "%"); s.setProperty("--my", y + "%"); s.setProperty("--on", on.toFixed(3));
    s.setProperty("--px", ((x - 50) / 50).toFixed(3)); s.setProperty("--py", ((y - 50) / 50).toFixed(3));
    s.setProperty("--d", (Math.hypot(x - 50, y - 50) / 50).toFixed(3));
    s.transform = `rotateX(${((50 - y) / 50 * m).toFixed(2)}deg) rotateY(${((x - 50) / 50 * m + rot).toFixed(2)}deg)`;
  };
  requestAnimationFrame(run); stop.push(() => (live = false));
  return { turn() { want += 180; return (want / 180) % 2 === 1; } };
}

/* ---- each page's own setup ---- */
const mounts = {
  home() {
    A.cardBack.forEach(c => { const d = el("div"); d.innerHTML = ART.icon(c.icon); d.append(el("dt", "", c.label), el("dd", "", c.text)); $("#cback").append(d); });
    $$("[data-status]").forEach(n => (n.textContent = A.status));
    const card = $(".card"), ph = $(".photo", card), base = $(".base", card);
    // Tell the foil where the photo is, so it can leave your face alone.
    const hole = () => { let x = 0, y = 0, n = ph; while (n && n !== base) { x += n.offsetLeft + n.clientLeft * (n !== ph); y += n.offsetTop + n.clientTop * (n !== ph); n = n.offsetParent; } base.style.setProperty("--pl", x + "px"); base.style.setProperty("--pt", y + "px"); base.style.setProperty("--pr", x + ph.offsetWidth + "px"); base.style.setProperty("--pb", y + ph.offsetHeight + "px"); };
    hole(); document.fonts?.ready.then(hole); const ro = new ResizeObserver(hole); ro.observe(ph); stop.push(() => ro.disconnect());
    const sky = () => root.style.setProperty("--skytop", $(".stagewrap").getBoundingClientRect().top + scrollY + "px"); sky(); addEventListener("resize", sky); document.fonts?.ready.then(sky); stop.push(() => removeEventListener("resize", sky));
    const t = tilt($(".stage"), card, { max: 20, idle: true }), btn = $("#flip"), front = $(".front"), backF = $(".back");
    backF.inert = true;
    const flip = () => { const b = t.turn(); front.inert = b; backF.inert = !b; btn.setAttribute("aria-pressed", b); $("span", btn).textContent = b ? "Flip back" : "Flip my card"; const [x, y] = mid(card); setTimeout(() => SCENE.burst(x, y, 30), 180); };
    card.addEventListener("click", e => { if (!e.target.closest("a")) flip(); }); btn.onclick = flip;
  },
  about() {
    const p = A.photos[0]; if (p) { const im = el("img"); im.src = p.src; im.alt = p.alt || ""; $("#portrait").append(im); } else $("#portrait").remove();
    A.profile.filter(p => p.text).forEach(p => { const d = el("div"); d.append(el("dt", "", p.label), el("dd", "", p.text)); $("#profile").append(d); });
  },
  interests() {
    A.listening.forEach(n => $("#listening").append(el("span", "", n)));
    const wall = A.photos.slice(1); if (wall.length) { $("#wallbox").hidden = false; wall.forEach(p => { const f = el("figure", "pola"), im = el("img"); im.src = p.src; im.alt = p.alt || ""; im.loading = "lazy"; f.append(im, el("figcaption", "", p.caption || "")); $("#wall").append(f); }); }
    A.artists.forEach((n, i) => { const p = pic("li", "pc " + ["pink", "sky", "cream", "red"][i % 4], ["star", "heart", "music"][i % 3], el("b", "", n)); $("#artists").append(p); });
    // the TV and the game console: pick from the list, or use their own buttons
    const pick = (items, screen, list, buttons) => { let at = 0; const set = (i, zap = true) => { at = (i + items.length) % items.length; const s = items[at]; screen.innerHTML = ART.icon(s.icon); screen.append(el("b", "", s.name)); screen.classList.toggle("dark", s.icon === "ghost"); if (zap && !calm) again(screen, "zap", 300); $$("button", list).forEach((b, k) => b.setAttribute("aria-pressed", k === at)); };
      items.forEach((s, i) => { const b = el("button", "", s.name); b.type = "button"; b.onclick = () => set(i); list.append(b); }); buttons.forEach(([b, d]) => (b.onclick = () => { set(at + d); const k = $("i", b); if (k) k.style.rotate = at * 60 + "deg"; })); set(0, false); };
    pick(A.watching, $("#tv"), $("#shows"), [[$("#dial"), 1]]); pick(A.playing, $("#game"), $("#games"), [[$("#btna"), 1], [$("#btnb"), -1]]);
    $("#shopsign").textContent = A.bakerySign; $("#foodtitle").textContent = A.foodTitle;
    A.bakery.forEach(b => { const n = pic("button", "treat", b.icon, el("span", "", b.name), el("small", "", b.note || "")); n.onclick = () => { again(n, "nom", 650); SCENE.lift(...mid(n), 4); }; $("#treats").append(n); });
    A.drinks.forEach(d => { const n = pic("button", "cup", d.icon, el("span", "", d.name)); n.onclick = () => again(n, "sip", 750); $("#cups").append(n); });
    A.foods.forEach(f => $("#foods").append(pic("li", "", f.icon, el("span", "", f.name))));
    A.now.filter(n => n.text).forEach((n, i) => { const li = pic("li", "", n.icon, el("b", "", n.label), el("span", "", (n.text))); li.style.setProperty("--r", [-2, 1.4, -1, 2][i % 4] + "deg"); $("#now").append(li); });
    A.interests.forEach((n, i) => { const b = el("button", "flip " + n.color); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.style.setProperty("--r", [-2.4, 1.6, -1, 2.2, -1.6][i % 5] + "deg"); const inn = el("span", "in"), f = el("span", "f"), k = el("span", "k"); f.innerHTML = ART.icon(n.icon); f.append(el("b", "", n.name)); k.append(el("b", "", n.name), el("span", "", n.back)); inn.append(f, k); b.append(inn); b.onclick = () => b.setAttribute("aria-pressed", b.classList.toggle("on")); $("#deck").append(b); });
    const panda = $("#panda"); if (load("ace-panda")) panda.classList.add("found");
    panda.onclick = () => { panda.classList.add("found"); save("ace-panda", "1"); const s = $("#pandasay"); s.classList.add("on"); setTimeout(() => s.classList.remove("on"), 3200); SCENE.lift(...mid(panda), 8); SCENE.rain(["#d0703f", "#fff0d9", "#ffb6cd"]); };
    // Puzzle pieces: a knob on the right of each one fits a gap in the next.
    const N = A.funFacts.length, tint = ["#ffc2d5", "#c5e3fb", "#ffeed3", "#f5a3b1"];
    A.funFacts.forEach((f, i) => { const b = el("button", "piece"), knob = i < N - 1 ? "V38C100 38 99 32 107 32C118 32 122 40 122 50S118 68 107 68C99 68 100 62 100 62" : "", gap = i ? "V62C0 62 -1 68 7 68C18 68 22 60 22 50S18 32 7 32C-1 32 0 38 0 38" : "";
      b.type = "button"; b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", "Fun fact " + (i + 1)); b.style.zIndex = 1;
      b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0H100${knob}V100H0${gap}Z" fill="${tint[i % 4]}" stroke="#5a3450" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
      const q = el("span", "qm", "?"), s = el("span", "", (f)); if (i) s.style.left = "26%"; b.append(q, s); b.onclick = () => { const o = b.classList.toggle("on"); b.setAttribute("aria-pressed", o); b.setAttribute("aria-label", o ? f : "Fun fact " + (i + 1)); if ($$(".piece.on").length === N) SCENE.rain(); }; $("#pieces").append(b); });
    $("#pieces").style.gridTemplateColumns = `repeat(${N}, 1fr)`;
    player($("#deckplayer"));
  },
  "sound-lab"() { toy(); },
  contact() {
    $("#copy").onclick = async e => { const s = $("span", e.currentTarget); try { await navigator.clipboard.writeText(A.email); s.textContent = "Copied!"; } catch { s.textContent = "Select it to copy"; } setTimeout(() => (s.textContent = "Copy email"), 2400); };
  },
};

/* ---- Spotify: the original playlist, through Spotify's own player ---- */
function player(box) {
  if (box.childElementCount) return;
  if (window.PREVIEW) { const d = el("div", "nospot"); d.append(el("b", "", "Your On Repeat playlist lives here"), el("span", "", "This private preview blocks outside players. On your real site, Spotify’s player loads in this spot.")); const a = el("a", "btn", "Open the playlist on Spotify"); a.href = A.spotifyLink; d.append(a); box.append(d); return; }
  const f = el("iframe"); f.src = A.spotify; f.title = "Acelynn’s On Repeat playlist on Spotify"; f.width = "100%"; f.height = "352"; f.loading = "lazy"; f.allow = "clipboard-write; encrypted-media; fullscreen; picture-in-picture"; box.append(f);
}
const mp = $("#mp"), mpBtn = $("#mpbtn");
mpBtn.onclick = () => { if (current === "interests" && !mp.classList.contains("open")) { $(".music").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); again($(".music"), "glow", 900); return; }
  const o = mp.classList.toggle("open"); mpBtn.setAttribute("aria-expanded", o); $("#mppanel").inert = !o; if (o) player($("#mpbox")); };
$("#mppanel").inert = true;

/* ---- Sound Lab toy: blend four sounds by moving around ---- */
function toy() {
  const cv = $("#toy"), c = cv.getContext("2d"), btn = $("#sound"); if (!cv) return;
  const S = [{ n: "round", x: .14, y: .2, c: "#ff86b2", h: [1, .12, .04] }, { n: "bright", x: .86, y: .2, c: "#ffd45e", h: [.6, .5, .7, .55, .5, .4, .35, .3] }, { n: "hollow", x: .14, y: .8, c: "#8ecbff", h: [1, 0, .55, 0, .36, 0, .25] }, { n: "buzzy", x: .86, y: .8, c: "#b99bff", h: [1, .7, .5, .4, .34, .28, .24, .2] }];
  let px = .5, py = .5, tx = .5, ty = .5, drag = false, live = true, ac, osc, gain, phase = 0;
  const mix = () => { const w = S.map(s => 1 / (Math.hypot(px - s.x, (py - s.y) * .6) ** 2 + .004)), t = w.reduce((a, b) => a + b), q = w.map(v => v / t); return [q, Array.from({ length: 8 }, (_, i) => S.reduce((a, s, j) => a + (s.h[i] || 0) * q[j], 0))]; };
  const at = e => { const b = cv.getBoundingClientRect(); tx = Math.max(.03, Math.min(.97, (e.clientX - b.left) / b.width)); ty = Math.max(.06, Math.min(.94, (e.clientY - b.top) / b.height)); drag = true; };
  cv.addEventListener("pointermove", at); cv.addEventListener("pointerdown", at); cv.addEventListener("pointerleave", () => (drag = false));
  cv.addEventListener("keydown", e => { const m = { ArrowLeft: [-.06, 0], ArrowRight: [.06, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] }[e.key]; if (m) { e.preventDefault(); drag = true; tx = Math.max(.03, Math.min(.97, tx + m[0])); ty = Math.max(.06, Math.min(.94, ty + m[1])); } });
  const quiet = () => { if (ac) { ac.close(); ac = null; } btn.setAttribute("aria-pressed", "false"); $("span", btn).textContent = "Turn sound on"; };
  btn.onclick = () => { if (ac) return quiet(); ac = new (window.AudioContext || window.webkitAudioContext)(); gain = ac.createGain(); gain.gain.value = 0; gain.connect(ac.destination); gain.gain.linearRampToValueAtTime(.05, ac.currentTime + .3);
    osc = Array.from({ length: 8 }, (_, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 196 * (i + 1); g.gain.value = 0; o.connect(g).connect(gain); o.start(); return g; }); btn.setAttribute("aria-pressed", "true"); $("span", btn).textContent = "Turn sound off"; };
  stop.push(() => { live = false; quiet(); });
  const run = t => { if (!live) return; requestAnimationFrame(run); const W = cv.width = cv.clientWidth * 2, H = cv.height = cv.clientHeight * 2;
    if (!drag && !calm) { tx = .5 + Math.cos(t / 1700) * .32; ty = .5 + Math.sin(t / 1150) * .28; } px += (tx - px) * .12; py += (ty - py) * .12; if (!calm) phase += .035;
    const [q, h] = mix(), sum = h.reduce((a, b) => a + b); if (ac) osc.forEach((g, i) => g.gain.setTargetAtTime(h[i] / sum, ac.currentTime, .05));
    c.fillStyle = "#2b1a4d"; c.fillRect(0, 0, W, H); c.fillStyle = "#3d2769"; for (let x = 20; x < W; x += 40) for (let y = 20; y < H; y += 40) c.fillRect(x, y, 4, 4);
    S.forEach((s, i) => { c.strokeStyle = s.c; c.globalAlpha = .15 + q[i] * .85; c.lineWidth = 3 + q[i] * 9; c.beginPath(); c.moveTo(s.x * W, s.y * H); c.lineTo(px * W, py * H); c.stroke(); }); c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { c.strokeStyle = ["#ff9dc4", "#cdb4ff", "#fff"][k]; c.lineWidth = [10, 6, 3][k]; c.globalAlpha = [.35, .6, 1][k]; c.beginPath(); for (let x = 0; x <= W; x += 6) { let v = 0; for (let n = 0; n < 8; n++) v += h[n] * Math.sin((x / W * 12.56 + phase + k * .1) * (n + 1)); const y = H / 2 + v / sum * H * .24; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.globalAlpha = 1;
    S.forEach((s, i) => { const r = (15 + q[i] * 26); c.save(); c.translate(s.x * W, s.y * H); c.rotate(phase * .3); c.fillStyle = s.c; for (let k = 0; k < 5; k++) { c.rotate(1.2566); c.beginPath(); c.ellipse(0, -r * .85, r * .62, r * .8, 0, 0, 7); c.fill(); } c.fillStyle = "#fff6cf"; c.beginPath(); c.arc(0, 0, r * .4, 0, 7); c.fill(); c.restore(); c.fillStyle = "#fff"; c.font = "600 28px Plus Jakarta Sans,sans-serif"; c.textAlign = "center"; c.fillText(s.n + " " + Math.round(q[i] * 100) + "%", s.x * W, s.y * H + (s.y < .5 ? r * 1.7 + 34 : -r * 1.7 - 14)); });
    c.fillStyle = "#fff"; c.beginPath(); c.arc(px * W, py * H, 17, 0, 7); c.fill(); c.fillStyle = "#ff5f9b"; c.beginPath(); c.arc(px * W, py * H, 10, 0, 7); c.fill(); };
  requestAnimationFrame(run);
}

function mount() { stop.forEach(f => f()); stop = []; const q = reading(current); SCENE.setQuiet(q, current); root.dataset.quiet = q ? "1" : "0"; dog.show(); $$("#nav a").forEach(a => a.dataset.go === parent(current) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); if (single) $$("a[href$='.html']", view).forEach(a => (a.href = "#" + nameOf(a.getAttribute("href")))); icons(document); mounts[current]?.(); }
label(); if (calm) setCalm(true); else setCalm(false);
if (single && location.hash.slice(1) && pages.includes(location.hash.slice(1))) { current = root.dataset.page = location.hash.slice(1); view.innerHTML = templates[current].innerHTML; document.title = templates[current].dataset.title; }
mount(); 
window.SITE = { show, dog };
})();
