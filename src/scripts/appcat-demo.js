// Live demo of AppCat: the routing picker (PickerView metrics at 0.72) and the cat handoff from AppCat's picker motion.

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ms = (v) => (reduce ? 0 : v);
const el = (id) => document.getElementById(id);
const BOUNCE = "cubic-bezier(.34,1.56,.64,1)", OUT = "cubic-bezier(.23,1,.32,1)", INOUT = "cubic-bezier(.77,0,.175,1)";
const timeline = () => {
  let ts = [];
  return { at(t, fn) { ts.push(setTimeout(fn, ms(t))); }, stop() { ts.forEach(clearTimeout); ts = []; } };
};

export function initAppCatDemo() {
  const root = document.querySelector("[data-appcat-demo]");
  const stringsNode = el("appcat-demo-strings");
  if (!root || !stringsNode) return;
  const S = JSON.parse(stringsNode.textContent || "{}");
  const [aBody, aRow, aPicker, aKey, aDest, aDestIcon, aDestUrl, aDestText, pounce, pico, fly, aCursor, cat, catHead, catShut, catEyes, catZz, catArm] =
    ["aBody", "aRow", "aPicker", "aKey", "aDest", "aDestIcon", "aDestUrl", "aDestText", "pounce", "pico", "fly", "aCursor", "cat", "catHead", "catShut", "catEyes", "catZz", "catArm"].map(el);

  // a Teams link: browsers and their profiles first, then the native apps whose host rules match
  const acAll = [
    { n: "Chrome", f: "google-chrome", sub: S.work }, { n: "Chrome", f: "google-chrome", sub: S.personal },
    { n: "Edge", f: "microsoft-edge", sub: "Acme" }, { n: "Edge", f: "microsoft-edge", sub: "Globex" },
    { n: "Safari", f: "safari" }, { n: "Zen", f: "zen" },
    { n: "Teams", f: "teams", sub: "Acme" }, { n: "Teams", f: "teams", sub: "Globex" }, { n: "Teams", f: "teams", sub: "Initech" },
  ];
  const acItems = [
    { n: "Safari", f: "safari" }, { n: "Chrome", f: "google-chrome", sub: S.work }, { n: "Chrome", f: "google-chrome", sub: S.personal },
    { n: "Zen", f: "zen" }, { n: "Edge", f: "microsoft-edge" },
  ];
  const icon = (f) => `/images/app-icons/${f}.png`;
  const renderRow = (items) => {
    aRow.innerHTML = items.map((it, i) => `<div class="ac-tile" role="option"><div class="ac-chip"><img src="${icon(it.f)}" alt=""></div><div class="ac-title">${it.n}</div><div class="ac-sub"><span class="kc">${i + 1}</span>${it.sub ? `<em>${it.sub}</em>` : ""}</div></div>`).join("");
  };
  const A = { tl: timeline(), mode: "pick" };
  const tiles = () => [...aRow.children];
  const focus = (i) => tiles().forEach((t, j) => t.classList.toggle("focus", j === i));
  const rel = (node) => { const b = aBody.getBoundingClientRect(), r = node.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };
  const moveCursor = (x, y, dur) => { aCursor.style.transition = `left ${ms(dur)}ms ${INOUT}, top ${ms(dur)}ms ${INOUT}`; aCursor.style.left = x + "px"; aCursor.style.top = y + "px"; };
  const click = (tl, at) => { tl.at(at, () => aCursor.classList.add("press")); tl.at(at + 90, () => aCursor.classList.remove("press")); };
  const chipOf = (i) => rel(tiles()[i].querySelector(".ac-chip"));

  function showDest(it, url, text) {
    aDestIcon.src = icon(it.f); aDestUrl.textContent = url;
    aDestText.textContent = text || `${it.n}${it.sub ? ` · ${S.profile} ${it.sub}` : ""} ${S.opened}`;
    aDest.style.display = "block";
    aDest.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: ms(300), easing: BOUNCE });
  }
  function openPicker(x, y, place) {
    aPicker.style.display = "block";
    const b = aBody.getBoundingClientRect(), w = aPicker.offsetWidth, h = aPicker.offsetHeight;
    const { left, top } = place(b, w, h);
    aPicker.style.left = left + "px"; aPicker.style.top = top + "px"; aPicker.style.transformOrigin = `${x - left}px ${y - top}px`;
    aPicker.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms(120), easing: OUT });
    aPicker.animate([{ transform: "scale(.8)" }, { transform: "none" }], { duration: ms(340), easing: BOUNCE });
  }
  const closePicker = () => { aPicker.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.92)" }], { duration: ms(120), easing: OUT, fill: "forwards" }).onfinish = () => { aPicker.style.display = "none"; }; };

  // cat handoff: the icon lands by the sleeping cat, the cat flicks it into the app window
  const kf = (node, frames, dur) => node.animate(frames.map(([offset, v, easing]) => ({ offset, ...v, easing: easing || "linear" })), { duration: dur, fill: "both" });
  function card(x, y, app, url, text) {
    if (reduce) { showDest(app, url, text); return; }
    const base = "translate(55px,10px) scale(.73)", D = 1300, hitAt = 590, b = aBody.getBoundingClientRect();
    pico.src = icon(app.f); pounce.style.display = "block";
    pounce.style.left = Math.max(8, Math.min(x - 100, b.width - 206)) + "px";
    pounce.style.top = Math.max(8, Math.min(y - 30 - pounce.offsetHeight / 2, b.height - pounce.offsetHeight - 8)) + "px";
    cat.style.transform = "translate(-23px,4px)";
    pounce.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: BOUNCE });
    const sleep = "translate(3px,15px) rotate(9deg)", awake = "none";
    pico.animate([{ opacity: 0, transform: base + " translateY(-14px) scale(.4)" }, { opacity: 1, transform: base }], { duration: 280, delay: 40, easing: BOUNCE, fill: "both" });
    kf(catHead, [[0, { transform: sleep }], [0.19, { transform: sleep }, BOUNCE], [0.36, { transform: awake }], [0.66, { transform: awake }, INOUT], [0.86, { transform: sleep }], [1, { transform: sleep }]], D);
    kf(catShut, [[0, { opacity: 1 }], [0.26, { opacity: 1 }, "step-end"], [0.27, { opacity: 0 }], [0.8, { opacity: 0 }, "step-end"], [0.81, { opacity: 1 }], [1, { opacity: 1 }]], D);
    kf(catEyes, [[0, { opacity: 0 }], [0.26, { opacity: 0 }, "step-end"], [0.27, { opacity: 1 }], [0.8, { opacity: 1 }, "step-end"], [0.81, { opacity: 0 }], [1, { opacity: 0 }]], D);
    kf(catZz, [[0, { opacity: 0.8, transform: "none" }], [0.2, { opacity: 0, transform: "translate(6px,-10px)" }], [1, { opacity: 0, transform: "translate(6px,-10px)" }]], D);
    kf(catArm, [[0, { transform: "none" }], [0.33, { transform: "none" }, OUT], [0.41, { transform: "rotate(-55deg)" }, "ease-in"], [0.455, { transform: "rotate(-6deg)" }],
      [0.58, { transform: "rotate(-6deg)" }, INOUT], [0.74, { transform: "none" }], [1, { transform: "none" }]], D);
    pounce.querySelectorAll(".ring").forEach((r, i) => r.animate([{ opacity: 0.7, transform: "translate(55px,10px) scale(.5)" },
      { opacity: 0, transform: `translate(55px,10px) scale(${1.5 + i * 0.3})` }], { duration: 500, delay: hitAt, fill: "both" }));
    A.tl.at(hitAt, () => {
      const r = pico.getBoundingClientRect(), x0 = r.left - b.left + r.width / 2, y0 = r.top - b.top + r.height / 2;
      const x1 = b.width - 16 - b.width * 0.31, y1 = 104, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 110;
      pico.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
      fly.src = pico.src; fly.style.display = "block"; fly.style.offsetPath = `path("M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}")`;
      fly.animate([{ offsetDistance: "0%", transform: "rotate(0deg) scale(1)" }, { offsetDistance: "100%", transform: "rotate(340deg) scale(1.5)" }],
        { duration: 520, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" }).onfinish = () => {
        fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }); showDest(app, url, text);
      };
    });
    pounce.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.97)" }], { duration: 170, delay: 1150, fill: "forwards" }).onfinish = () => { pounce.style.display = "none"; };
  }

  function reset() {
    A.tl.stop(); aBody.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    [aPicker, pounce, fly, aDest].forEach((n) => { n.style.display = "none"; });
    aCursor.style.transition = "none"; aCursor.style.left = "82%"; aCursor.style.top = "86%"; aKey.classList.remove("on");
    root.querySelectorAll("[data-aplay]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.aplay === A.mode)));
  }
  function play(mode = A.mode) {
    A.mode = mode; reset(); const tl = A.tl;
    renderRow(mode === "all" ? acAll : acItems); aPicker.style.setProperty("--s", mode === "all" ? "0.56" : "0.72"); focus(0);
    if (mode === "all") {
      const l = rel(el("aLink3")), x = l.x + 80, y = l.y + l.h / 2;
      tl.at(200, () => moveCursor(x, y, 600));
      click(tl, 900);
      tl.at(1000, () => openPicker(x, y, (b, w, h) => ({ left: Math.max(8, (b.width - w) / 2), top: Math.max(8, Math.min(y - h - 18, b.height - h - 8)) })));
      // the pointer passes the Edge profiles, then the keyboard picks Teams · Globex by its badge (8)
      [2, 3].forEach((i, k) => tl.at(1500 + k * 450, () => { const c = chipOf(i); moveCursor(c.x + c.w / 2, c.y + c.h / 2, 340); }));
      [2, 3].forEach((i, k) => tl.at(1780 + k * 450, () => focus(i)));
      tl.at(2700, () => { aKey.textContent = "8"; aKey.classList.add("on"); focus(7); });
      tl.at(2850, () => aKey.classList.add("down"));
      tl.at(2980, () => aKey.classList.remove("down"));
      tl.at(3300, () => { aKey.classList.remove("on"); closePicker(); });
      tl.at(3380, () => { const c = chipOf(7); card(c.x + c.w / 2, c.y + c.h / 2, acAll[7], "teams.microsoft.com/l/meetup-join/globex", S.teamsOpened); });
      return;
    }
    if (mode === "rule") {
      const l = rel(el("aLink2")), x = l.x + 50, y = l.y + l.h / 2;
      tl.at(200, () => moveCursor(x, y, 600));
      click(tl, 900);
      tl.at(1000, () => card(x, y, { n: "Figma", f: "figma" }, "figma.com/design/q3-roadmap", S.ruleOpened));
      return;
    }
    const l = rel(el("aLink")), x = l.x + 60, y = l.y + l.h / 2;
    tl.at(200, () => moveCursor(x, y, 600));
    click(tl, 900);
    tl.at(1000, () => openPicker(x, y, (b, w, h) => ({ left: Math.max(8, Math.min(x - w / 2, b.width - w - 8)), top: Math.max(8, Math.min(y + 18, b.height - h - 8)) })));
    // hover across tiles, the focus ring follows the pointer
    [1, 2, 1].forEach((i, k) => tl.at(1500 + k * 520, () => { const c = chipOf(i); moveCursor(c.x + c.w / 2, c.y + c.h / 2, 380); }));
    [1, 2, 1].forEach((i, k) => tl.at(1800 + k * 520, () => focus(i)));
    click(tl, 3300);
    tl.at(3400, closePicker);
    tl.at(3480, () => { const c = chipOf(1); card(c.x + c.w / 2, c.y + c.h / 2, acItems[1], "github.com/acme/web/pull/412"); });
  }

  renderRow(acItems);
  root.querySelector(".demo-tabs")?.addEventListener("click", (e) => { const m = e.target.closest("[data-aplay]")?.dataset.aplay; if (m) play(m); });
  root.querySelector("[data-replay]")?.addEventListener("click", () => play());
  root.querySelectorAll(".link-msg a").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); play(); } }), { threshold: 0.6 });
  io.observe(root);
}
