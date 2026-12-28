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
let current = root.dataset.page, stop = [], token = 0, then = null, bakes = null;
async function getPage(name) {
  if (single) return { html: templates[name].innerHTML, title: templates[name].dataset.title };
  const r = await fetch(name === "home" ? "index.html" : name + ".html"); if (!r.ok) throw r.status;
  const d = new DOMParser().parseFromString(await r.text(), "text/html"); return { html: $("#view", d).innerHTML, title: d.title };
}
async function show(name) {
  const mine = ++token; let p;
  try { p = await getPage(name); } catch { location.href = name === "home" ? "index.html" : name + ".html"; return; }
  SCENE.wipe(() => { if (mine !== token) return; view.innerHTML = p.html; document.title = p.title; current = root.dataset.page = name; document.querySelector("#ks")?.close(); scrollTo(0, 0); mount(); view.focus({ preventScroll: true }); if (!calm) view.animate([{ opacity: 0 }, { opacity: 1 }], 220); const f = then; then = null; f?.(); });
}
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (a?.target) closeMenu(); if (e.defaultPrevented) return;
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

/* ---- Toffee: his code is in toffee.js ---- */
function go(name, after) { if (name === current) return after?.(); then = after; if (single) location.hash = name; else { history.pushState({ name }, "", name === "home" ? "index.html" : name + ".html"); show(name); } }
let reveal = null; const dog = makeToffee({ $, el, ART, SCENE, A, save, load, go, gallery: () => bakes, reveal: again => (reveal ||= makeKeepsake({ $, el, ART, A, tilt, calm: () => calm }))(again), state: { get page() { return current; }, get calm() { return calm; } } });

/* ---- secret: type "ace" ---- */
let typed = "";
addEventListener("keydown", e => { typed = (typed + e.key.toLowerCase()).slice(-3); if (typed === "ace") { typed = ""; SCENE.rain(); dog.cheer(); dog.say("You found a secret!", 3400); $(".card")?.classList.add("shiny"); setTimeout(() => $(".card")?.classList.remove("shiny"), 6000); } });
document.addEventListener("pointerdown", e => { const b = e.target.closest(".btn,.flip,.icon-btn,.treat,.cup,.names button,.ab button,.dial,.q summary"); if (b) SCENE.burst(e.clientX, e.clientY, 7); });

/* ---- 3D tilt used by the big card and the project cards ---- */
function tilt(stage, card, { max = 16, idle = false, own = stop } = {}) {
  let tx = 50, ty = 50, x = 50, y = 50, on = 0, go = 0, rot = 0, want = 0, live = true, hot = false, last = 0, vel = 0, seen = 0;
  const move = e => { const b = stage.getBoundingClientRect(); tx = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100)); ty = Math.max(0, Math.min(100, (e.clientY - b.top) / b.height * 100)); hot = true; go = 1; if (idle && !calm && Math.random() < .12) SCENE.burst(e.clientX, e.clientY, 1); };
  const leave = () => { hot = false; tx = ty = 50; go = 0; };
  stage.addEventListener("pointermove", move); stage.addEventListener("pointerleave", leave); stage.addEventListener("pointercancel", leave);
  const run = t => {
    if (!live) return; requestAnimationFrame(run);
    if (idle && !hot && !calm) { tx = 50 + Math.sin(t / 1500) * 34; ty = 50 + Math.cos(t / 2100) * 26; go = .62; }
    const k = hot ? .16 : .06; x += (tx - x) * k; y += (ty - y) * k; on += (go - on) * .1;
    if (calm) { rot = want; vel = 0; } else { vel = (vel + (want - rot) * .035) * .82; rot += vel; }
    const m = calm ? 0 : hot ? max : max * .55, s = card.style;
    if (Math.abs(x - last) + Math.abs(on) + Math.abs(vel) + Math.abs(rot - seen) < .002) return; last = x; seen = rot;
    const back = Math.cos(rot * Math.PI / 180) < 0;
    s.setProperty("--mx", (back ? 100 - x : x) + "%"); s.setProperty("--my", y + "%"); s.setProperty("--on", on.toFixed(3));
    s.setProperty("--px", ((x - 50) / 50).toFixed(3)); s.setProperty("--py", ((y - 50) / 50).toFixed(3));
    s.setProperty("--d", (Math.hypot(x - 50, y - 50) / 50).toFixed(3));
    s.transform = `rotateX(${((50 - y) / 50 * m).toFixed(2)}deg) rotateY(${((x - 50) / 50 * m + rot).toFixed(2)}deg)`;
  };
  requestAnimationFrame(run); own.push(() => (live = false));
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
    A.artists.forEach((n, i) => { const p = pic("li", "pc " + ["pink", "sky", "cream", "red"][i % 4], ["star", "heart", "music"][i % 3], el("b", "", n)); $("#artists").append(p); });
    // the TV and the game console: pick from the list, or use their own buttons
    const pick = (items, screen, list, buttons) => { let at = 0; const set = (i, zap = true) => { at = (i + items.length) % items.length; const s = items[at]; screen.innerHTML = ART.icon(s.icon); screen.append(el("b", "", s.name)); screen.classList.toggle("dark", s.icon === "ghost"); if (zap && !calm) again(screen, "zap", 300); $$("button", list).forEach((b, k) => b.setAttribute("aria-pressed", k === at)); };
      items.forEach((s, i) => { const b = el("button", "", s.name); b.type = "button"; b.onclick = () => set(i); list.append(b); }); buttons.forEach(([b, d]) => (b.onclick = () => { set(at + d); const k = $("i", b); if (k) k.style.rotate = at * 60 + "deg"; })); set(0, false); };
    pick(A.watching, $("#tv"), $("#shows"), [[$("#dial"), 1]]); pick(A.playing, $("#game"), $("#games"), [[$("#btna"), 1], [$("#btnb"), -1]]);
    $("#foodtitle").textContent = A.foodTitle; bakery();
    A.drinks.forEach(d => { const n = pic("button", "cup", d.icon, el("span", "", d.name)); n.onclick = () => again(n, "sip", 750); $("#cups").append(n); });
    A.foods.forEach(f => $("#foods").append(pic("li", "", f.icon, el("span", "", f.name))));
    A.now.filter(n => n.text).forEach((n, i) => { const li = pic("li", "", n.icon, el("b", "", n.label), el("span", "", (n.text))); li.style.setProperty("--r", [-2, 1.4, -1, 2][i % 4] + "deg"); $("#now").append(li); });
    A.interests.forEach((n, i) => { const b = el("button", "flip " + n.color); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.style.setProperty("--r", [-2.4, 1.6, -1, 2.2, -1.6][i % 5] + "deg"); const inn = el("span", "in"), f = el("span", "f"), k = el("span", "k"); f.innerHTML = ART.icon(n.icon); f.append(el("b", "", n.name)); k.append(el("b", "", n.name), el("span", "", n.back)); inn.append(f, k); b.append(inn); b.onclick = () => b.setAttribute("aria-pressed", b.classList.toggle("on")); $("#deck").append(b); });
    const panda = $("#panda"); if (load("ace-panda")) panda.classList.add("found");
    panda.onclick = () => { panda.classList.add("found"); save("ace-panda", "1"); const s = $("#pandasay"); s.classList.add("on"); setTimeout(() => s.classList.remove("on"), 3200); SCENE.lift(...mid(panda), 8); SCENE.rain(["#d0703f", "#fff0d9", "#ffb6cd"]); };
    player($("#deckplayer"));
    // Someone pressed play inside Spotify's own player: Toffee puts his headphones on.
    const tune = () => setTimeout(() => document.activeElement?.closest?.(".slot, #mpbox") && dog.listen(), 0); addEventListener("blur", tune); stop.push(() => removeEventListener("blur", tune));
  },
  "sound-lab"() { toy(); },
  "repeat-signal"() {
    const box = $("#rsviz"), tabs = $$(".vtab", box), rows = $$("li", box);
    tabs.forEach(b => (b.onclick = () => { tabs.forEach(n => n.setAttribute("aria-pressed", n === b)); b.dataset.v.split("|").forEach((v, i) => { const [w, lo, hi] = v.split(" "), n = $("i", rows[i]); n.style.setProperty("--w", w + "%"); n.style.setProperty("--lo", lo + "%"); n.style.setProperty("--hi", hi + "%"); $("b", rows[i]).textContent = w + "%"; }); }));
  },
  contact() {
    copier($("#copy"), A.email);
  },
};

const copier = (btn, email) => (btn.onclick = async () => { const s = $("span", btn); try { await navigator.clipboard.writeText(email); s.textContent = "Copied!"; } catch { s.textContent = "Select it to copy"; } setTimeout(() => (s.textContent = "Copy email"), 2400); });

/* ---- Baked by Ace: a small photo album. Photos and captions come from data.js ---- */
function bakery() {
  const B = A.baking, L = B.photos.filter(p => p.src).map(p => ({ ...p, caption: (p.caption || "").replace(/[‘’]/g, "'") })), N = L.length, ph = $("#bakes"), day = new Date(), today = N ? Math.floor((Date.UTC(day.getFullYear(), day.getMonth(), day.getDate())) / 864e5) % N : 0, key = [day.getFullYear(), day.getMonth(), day.getDate()].join("-");
  $("#bakeintro").textContent = B.intro; $("#bakelearn").textContent = B.learning; const m = $("#bakemail"); m.textContent = B.email; m.href = "mailto:" + B.email; $("#bakeask").href = "mailto:" + B.email + "?subject=" + encodeURIComponent(B.subject); copier($("#bakecopy"), B.email);
  if (!N) { ph.classList.add("none"); $("#pick").hidden = true; A.bakery.forEach(b => { const n = pic("button", "treat", b.icon, el("span", "", b.name), el("small", "", b.note || "")); n.onclick = () => { again(n, "nom", 650); SCENE.lift(...mid(n), 4); }; $("#treats").append(n); }); bakes = null; return; }
  $("#treats").remove();
  const frame = $("#bakeframe"), dots = $("#bakedots"), count = $("#bakecount"), box = $("#bakebig"), bigImg = $("img", box), bigCap = $("figcaption", box); const stack = $(".stack"); let at = 0, picked = load("ace-pick") === key;
  const fill = (img, p, big) => { img.src = p.src; img.alt = p.alt || p.caption; if (!big) img.style.objectPosition = p.focus || "50% 50%"; };
  const cards = L.map((p, i) => { const b = el("button", "bake"), img = el("img"), cap = el("span", "cap", p.caption); cap.style.setProperty("--n", p.caption.length); b.type = "button"; b.setAttribute("aria-label", p.caption + ". Open a larger photo"); if (i > 1) img.loading = "lazy"; img.decoding = "async"; img.draggable = false; fill(img, p); const fit = () => { if (img.naturalWidth) { n.shape = Math.max(.75, Math.min(1.8, img.naturalWidth / img.naturalHeight)); b.style.setProperty("--r", n.shape); if (i === at) stack.style.setProperty("--r", n.shape); } }, n = p; img.addEventListener("load", fit); fit(); b.append(img, cap); const st = el("span", "pickbadge"); st.innerHTML = ART.icon("paw"); st.append("Toffee’s pick"); st.hidden = true; b.append(st); if (p.badge) { const s = el("span", "sticker"); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.700.8-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>'; s.append(p.badge); b.append(s); b.setAttribute("aria-label", p.caption + ", " + p.badge + ". Open a larger photo"); } frame.append(b); return b; });
  if (N <= 10) L.forEach((p, i) => { const d = el("button"); d.type = "button"; d.setAttribute("aria-label", "Photo " + (i + 1) + ": " + p.caption); d.onclick = () => show(i); dots.append(d); });
  function show(i, chosen) {
    const old = at; at = (i + N) % N; if (chosen) { picked = true; save("ace-pick", key); }
    cards.forEach((n, k) => { n.classList.toggle("on", k === at); n.classList.toggle("left", k !== at && (k === old ? i > old : k < at)); n.tabIndex = k === at ? 0 : -1; n.setAttribute("aria-hidden", k !== at); $(".pickbadge", n).hidden = !(picked && k === today); });
    if (L[at].shape) stack.style.setProperty("--r", L[at].shape);
    if (cards[at].firstChild.loading === "lazy") cards[at].firstChild.loading = "eager"; const nx = cards[(at + 1) % N].firstChild; nx.loading = "eager";
    [...dots.children].forEach((d, k) => d.setAttribute("aria-current", k === at)); count.textContent = at + 1 + " of " + N; if (box.open) { fill(bigImg, L[at], true); bigCap.textContent = L[at].caption; }
  }
  // drag or swipe sideways; a clean tap opens the photo
  const swipe = (n, tap) => { let x0 = null, y0, moved; n.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; moved = false; }); n.addEventListener("pointerup", e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y0)) { moved = true; show(at + (dx < 0 ? 1 : -1)); } }); n.addEventListener("pointercancel", () => (x0 = null)); n.addEventListener("click", e => { if (moved) { moved = false; return; } tap?.(e); }); };
  const enlarge = () => { fill(bigImg, L[at], true); bigCap.textContent = L[at].caption; box.showModal(); };
  swipe(frame, enlarge); swipe($("figure", box));
  const keys = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); const f = frame.contains(document.activeElement); show(at + d); if (f) cards[at].focus({ preventScroll: true }); };
  $("#album").addEventListener("keydown", keys); box.addEventListener("keydown", keys);
  $$("[data-turn]").forEach(b => (b.onclick = () => show(at + +b.dataset.turn))); $(".close", box).onclick = () => box.close(); box.addEventListener("click", e => { if (e.target === box) box.close(); }); box.addEventListener("close", () => cards[at].focus({ preventScroll: true }));
  if (N < 2) $$("[data-turn],#bakedots,#bakecount").forEach(b => (b.hidden = true));
  bakes = { show, today: () => today, name: L[today].caption, note: t => ($("#picknote").textContent = t) }; $("#pick").onclick = () => dog.pick(); show(0);
}

/* ---- Spotify: the original playlist, through Spotify's own player ---- */
function player(box) {
  if (box.childElementCount) return;
  if (window.PREVIEW) { const d = el("div", "nospot"); d.append(el("b", "", "Your On Repeat playlist lives here"), el("span", "", "This private preview blocks outside players. On your real site, Spotify’s player loads in this spot.")); const a = el("a", "btn", "Open the playlist on Spotify"); a.href = A.spotifyLink; d.append(a); box.append(d); return; }
  const f = el("iframe"); f.src = A.spotify; f.title = "Acelynn’s On Repeat playlist on Spotify"; f.width = "100%"; f.height = "352"; f.loading = "lazy"; f.allow = "clipboard-write; encrypted-media; fullscreen; picture-in-picture"; box.append(f);
}
const mp = $("#mp"), mpBtn = $("#mpbtn");
mpBtn.onclick = () => { if (current === "interests" && !mp.classList.contains("open")) { $(".music").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); again($(".music"), "glow", 900); dog.listen(); return; }
  const o = mp.classList.toggle("open"); mpBtn.setAttribute("aria-expanded", o); $("#mppanel").inert = !o; if (o) { player($("#mpbox")); dog.listen(); } };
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
// A link such as interests.html#bakery opens at that section, once fonts and photos have settled.
const jump = () => { const n = location.hash.length > 1 && !pages.includes(location.hash.slice(1)) && document.getElementById(location.hash.slice(1)); if (n && view.contains(n)) n.scrollIntoView({ block: "start" }); };
if (!single && location.hash) { let moved = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => (moved = true), { once: true, passive: true })); jump(); document.fonts?.ready.then(() => moved || jump()); }
window.SITE = { show, dog };
})();
