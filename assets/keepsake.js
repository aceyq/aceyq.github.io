/* The last friendship reward: a golden envelope with one special trading card inside. */
window.makeKeepsake = ({ $, el, ART, A, tilt, earn, calm }) => {
  const K = A.keepsake; let box, live = [];
  const flower = (s, c, m = "#ffe28f") => `<svg viewBox="-26 -26 52 52" style="${s}">${[0, 1, 2, 3, 4].map(i => `<path transform="rotate(${i * 72})" d="M0 0C-9-6-11-19-4-24L0-20 4-24C11-19 9-6 0 0Z" fill="${c}" stroke="#fff" stroke-width="1.4"/>`).join("")}<circle r="3.6" fill="${m}"/></svg>`;
  const star = s => `<svg class="tw" viewBox="-10 -10 20 20" style="${s}"><path d="M0-10L2-2 10 0 2 2 0 10-2 2-10 0-2-2Z" fill="#fff6cf" stroke="#d79a2b" stroke-width=".8"/></svg>`;
  const shine = '<div class="holo"></div><div class="glit"></div><div class="glare"></div>', resume = () => $("#nav a:not([data-go])");
  const esc = s => s.replace(/&/g, "&amp;");
  const html = () => `<button class="close" type="button">Close</button>
<div class="ks-env" aria-hidden="true"><i class="ks-in"></i><i class="ks-front"></i><i class="ks-flap"></i><i class="ks-seal">${ART.icon("heart")}</i></div>
<div class="ks-wrap"><div class="stage"><div class="card gold"><i class="edge"></i><i class="edge"></i>
<div class="face front"><div class="plane base"><div class="inner">
<div class="ctop"><span class="no">Friendship<br>MAX</span><strong>${esc(K.title)}</strong></div>
<div class="photo"><img src="assets/img/ace-toffee.png" width="150" height="101" alt="Pixel art of Acelynn with her arm around Toffee, who wears a graduation cap, under cherry blossoms"><div class="holo"></div></div>
<p class="strip">${K.edition}</p><p class="ks-msg">${K.message}</p>
<div class="ks-emblem">${ART.icon("paw")}${ART.icon("heart")}${ART.icon("cap")}</div>
<div class="cfoot"><span class="ks-rare"><svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0-9.5L2.6-3 9.5-2.6 4.200 1.800 6 8.600 0 4.900-6 8.600-4.200 1.800-9.5-2.6-2.6-3Z" fill="#e5a92f"/></svg>Secret rare</span><span>${K.number} ✿</span></div></div>${shine}</div>
<div class="plane pop">${flower("width:4.4em;left:-1.9em;top:15em", "#f9a3bd")}${flower("width:2.8em;left:-1.2em;top:-1.2em", "#fcccd9", "#f9a3bd")}${flower("width:4.2em;right:-1.4em;top:-1.3em", "#ffd98a", "#fff")}${star("width:1.9em;right:-.6em;top:17em")}${star("width:1.5em;left:1.4em;top:19.6em;animation-delay:.7s")}</div></div>
<div class="face back"><div class="plane base"><div class="inner bk"><p class="ttl">Acelynn Qiao</p><dl class="ks-facts">${K.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
<div class="ks-cta"><p>Want to work with Ace?</p><div class="ks-links"></div></div><div class="cfoot"><span>${K.paw}</span><span>${K.number} ✿</span></div></div>${shine}</div></div></div></div>
<div class="ks-acts"><button class="btn hot" type="button" id="ksflip"><span>Flip the card</span></button><a class="btn" id="kssave" href="assets/img/ace-and-toffee-card.png" download="ace-and-toffee-card.png">Save a picture</a></div></div>`;
  function reveal(again) {
    if (box?.open) return; box?.remove(); box = el("dialog", "ks"); box.id = "ks"; box.setAttribute("aria-label", K.title + ", " + K.edition); box.innerHTML = html(); document.body.append(box);
    const w = $(".ks-links", box), go = (words, sel, o = {}) => { const a = el("a", "", words); const from = $(sel); a.href = o.href || from.getAttribute("href"); if (o.href || from?.target) { a.target = "_blank"; a.rel = "noopener"; } if (from?.hasAttribute?.("data-rv")) a.setAttribute("data-rv", ""); else if (!a.target) a.addEventListener("click", () => box.close()); w.append(a); };
    go("View resume", "#nav a:not([data-go])"); go("Get in touch", '#nav a[data-go="contact"]'); go("LinkedIn", "body", { href: A.toffee.links.linkedin }); go("Explore projects", '#nav a[data-go="projects"]');
    if (window.PREVIEW) { const s = $("#kssave", box); s.removeAttribute("download"); s.target = "_blank"; }
    const card = $(".card", box), front = $(".front", box), back = $(".back", box), t = tilt($(".stage", box), card, { max: 22, idle: true, own: live }); back.inert = true;
    const flip = () => { const b = t.turn(); front.inert = b; back.inert = !b; $("#ksflip span", box).textContent = b ? "Flip it back" : "Flip the card"; }; card.addEventListener("click", e => { if (!e.target.closest("a")) flip(); }); $("#ksflip", box).onclick = flip;
    const base = $(".front .base", box), ph = $(".photo", box), hole = () => { let x = 0, y = 0, n = ph; while (n && n !== base) { x += n.offsetLeft + n.clientLeft * (n !== ph); y += n.offsetTop + n.clientTop * (n !== ph); n = n.offsetParent; } [["--pl", x], ["--pt", y], ["--pr", x + ph.offsetWidth], ["--pb", y + ph.offsetHeight]].forEach(([k, v]) => base.style.setProperty(k, v + "px")); };
    const end = () => { live.forEach(f => f()); live = []; }; box.addEventListener("close", () => { end(); box.remove(); }); $(".close", box).onclick = () => box.close(); box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.showModal(); hole(); document.fonts?.ready.then(hole);
    if (!again && !calm()) {
      box.classList.add("opening"); for (let i = 0; i < 34; i++) { const s = el("i", "ks-spark"), a = Math.random() * 6.28, d = 120 + Math.random() * 260; s.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 60}px;--t:${1.5 + Math.random() * .9}s;--c:${["#ffe28f", "#ffc3d5", "#fff", "#c9e4fb"][i % 4]};--z:${8 + Math.random() * 14}px`; box.append(s); }
      card.classList.add("shiny"); setTimeout(() => { card.classList.remove("shiny"); box.classList.remove("opening"); }, 4600); }
    earn?.("card", 0);
  }
  return reveal;
};
