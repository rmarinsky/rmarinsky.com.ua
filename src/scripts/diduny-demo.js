// Live demo of the Diduny app: the live panel, the meeting reminder, notes and Telegram, as in the app's uk/en localization.
// One demo per page. On the home band tabs choose the scene; on the Diduny page the .step in the middle of the screen does.

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ms = (v) => (reduce ? 0 : v);
const el = (id) => document.getElementById(id);
const timeline = () => {
  let ts = [];
  return { at(t, fn) { ts.push(setTimeout(fn, ms(t))); }, stop() { ts.forEach(clearTimeout); ts = []; } };
};
const OUT = "cubic-bezier(.23,1,.32,1)";
const ICON = {
  mic: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="5.5" y="1.5" width="5" height="8" rx="2.5"/><path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2"/></svg>',
  globe: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5c-2 2-2 11 0 13M8 1.5c2 2 2 11 0 13"/></svg>',
  rec: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6.5"/><circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/></svg>',
};
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function initDidunyDemo() {
  const root = document.querySelector("[data-diduny-demo]");
  const stringsNode = el("diduny-demo-strings");
  if (!root || !stringsNode) return;
  const S = JSON.parse(stringsNode.textContent || "{}");
  const P = S.panel;
  const win = root.querySelector(".diduny-win");
  const [scene, title, clock, panel, heads, sugg, pill, cal, cursor] = ["dScene", "dWinTitle", "dClock", "dPanel", "dHeads", "dSugg", "dPill", "dCal", "dCursor"].map(el);
  const [dpStatus, dpTimer, dpText, dpWave, dpSeg, dpOutField, dpIcon, dpTitle, dpOutLabel, dpOut, dpCap, dpStopKey, dpStop] =
    ["dpStatus", "dpTimer", "dpText", "dpWave", "dpSeg", "dpOutField", "dpIcon", "dpTitle", "dpOutLabel", "dpOut", "dpCap", "dpStopKey", "dpStop"].map(el);
  const D = { tl: timeline(), current: null };
  const waveBars = Array.from({ length: 7 }, () => { const b = document.createElement("b"); dpWave.appendChild(b); return b; });
  const speaker = (n, room) => (room ? S.speakers.room : S.speakers.remote).replace("%n", n);

  const R = S.rec;
  const SCENES = {
    slack: (m = S.slack) => `<div class="msg"><div class="av">${esc(m.initials)}</div><div><div class="who">${esc(m.who)}<span>10:42</span></div>${esc(m.ask)}</div></div><div class="compose" id="dCompose" aria-live="polite"><span class="caret"></span></div><div class="keys" id="dKeys"></div>`,
    rec: `<div class="rec"><div class="rec-list"><div class="on">${esc(R.meeting)}<small>${esc(R.meetingWhen)}</small></div><div>${esc(R.call)}<small>${esc(R.callWhen)}</small></div><div>${esc(R.note)}<small>${esc(R.noteWhen)}</small></div></div><div class="rec-main"><h4>${esc(R.meeting)}</h4><div class="rec-meta">${esc(R.meta)}</div><div class="notes-h">${esc(R.notes)}<span><i>${esc(R.copy)}</i><i>${esc(R.more)} ⌄</i></span></div><div class="notes-prog" id="nProg"><span class="n-ring"></span>${esc(R.writing)}</div><div id="nBody" hidden><div class="notes-sec"><b>${esc(R.decisions)}</b><ul><li>${esc(R.decision)}<small>03:12</small></li></ul></div><div class="notes-sec"><b>${esc(R.actions)}</b><ul><li>${esc(R.action1)}</li><li>${esc(R.action2)}</li></ul></div><div class="notes-sec"><b>${esc(R.questions)}</b><ul><li>${esc(R.question)}</li></ul></div><div class="notes-foot">${esc(R.disclaimer)}</div></div></div></div>`,
    tg: `<div class="tg"><div class="b me" id="tgVoice" hidden><div class="fw">${esc(S.tg.forwarded)}</div><div class="voice"><span class="play">▶</span><span class="wv">${Array.from({ length: 26 }, (_, i) => `<i style="height:${4 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16)}px"></i>`).join("")}</span><small>0:42</small></div></div><div class="b" id="tgReply" hidden><div class="q">${esc(S.tg.voice)}</div>${esc(S.tg.reply)}<div class="tg-btn">${esc(S.tg.copy)}</div></div></div>`,
    call: `<div class="call"><div class="tile" id="tA"><div class="av" style="background:#5f6368">AM</div><span>Alex Müller</span></div><div class="tile" id="tJ"><div class="av" style="background:#7b6f5d">JW</div><span>Jana Weiss</span></div><div class="tile"><div class="av" style="background:#8a4a5a">РМ</div><span>${esc(S.you)}</span></div></div>`,
    term: '<div class="term"><div><span class="dim">~/web %</span> claude</div><div class="dim">Claude Code · ~/web</div><div class="prompt">&gt; <span id="dCompose" aria-live="polite"><span class="caret"></span></span></div><div class="keys" id="dKeys" style="color:#8e8e93"></div></div>',
  };

  function status(text, kind = "") { dpStatus.className = "dp-status " + kind; dpStatus.lastElementChild.textContent = text; }
  function wave(tl, from, to) {
    for (let t = from; t < to; t += 120) tl.at(t, () => waveBars.forEach((b, i) => { b.style.height = 3 + Math.random() * (i % 3 === 1 ? 16 : 11) + "px"; }));
    tl.at(to, () => waveBars.forEach((b) => { b.style.height = "3px"; }));
  }
  function timer(tl, from, to) { for (let t = from, s = 0; t <= to; t += 1000, s++) tl.at(t, () => { dpTimer.textContent = "0:" + String(s).padStart(2, "0"); }); }
  function pressKeys(tl, at, label, keys) {
    tl.at(at, () => { el("dKeys").innerHTML = keys.map((k) => `<span class="key">${k}</span>`).join("") + `<span>${esc(label)}</span>`; });
    tl.at(at + 150, () => el("dKeys").querySelectorAll(".key").forEach((k) => k.classList.add("down")));
    tl.at(at + 260, () => el("dKeys").querySelectorAll(".key").forEach((k) => k.classList.remove("down")));
  }
  function streamWords(tl, at, text, step = 170) {
    const words = text.split(" ");
    tl.at(at, () => { dpText.className = "t"; dpText.textContent = ""; });
    words.forEach((w, i) => tl.at(at + i * step, () => { dpText.textContent += (i ? " " : "") + w; }));
    return at + words.length * step;
  }
  // meeting turns: original grey, translation under it (no original = transcript only)
  function meetingTurns(tl, t, turns) {
    const start = t;
    turns.forEach(([tile, who, orig, tr]) => {
      let o, d;
      tl.at(t, () => {
        root.querySelectorAll(".call .tile").forEach((x) => x.classList.toggle("talk", x.id === tile || (!tile && !x.id)));
        const turn = document.createElement("div"); turn.className = "turn";
        turn.innerHTML = `<b>${esc(who)}</b><div class="o"></div><div class="tr"></div>`; dpText.append(turn);
        o = turn.querySelector(".o"); d = turn.querySelector(".tr"); dpText.parentNode.scrollTop = 1e4;
      });
      const words = (orig || tr).split(" ");
      words.forEach((w, i) => tl.at(t + 60 + i * 150, () => { (orig ? o : d).textContent += (i ? " " : "") + w; dpText.parentNode.scrollTop = 1e4; }));
      t += 60 + words.length * 150 + 200;
      if (orig) tl.at(t, () => { d.textContent = tr; d.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "none" }], { duration: ms(220), easing: OUT }); dpText.parentNode.scrollTop = 1e4; });
      t += orig ? 700 : 400;
    });
    wave(tl, start, t + 2400); timer(tl, start, t + 2400);
    tl.at(t, () => root.querySelectorAll(".call .tile").forEach((x) => x.classList.remove("talk")));
    return t;
  }
  // Diduny Cloud translates live: a phrase shows in Ukrainian as spoken, then turns into English
  function livePhrases(tl, at, pairs) {
    tl.at(at, () => { dpText.className = "t"; dpText.innerHTML = ""; });
    let t = at;
    pairs.forEach(([uk, en]) => {
      const words = uk.split(" ");
      let span;
      tl.at(t, () => { span = document.createElement("span"); span.className = "uk"; dpText.append(span); });
      words.forEach((w, i) => tl.at(t + 20 + i * 170, () => { span.textContent += (span.textContent || span.previousSibling ? " " : "") + w; }));
      t += 20 + words.length * 170 + 250;
      tl.at(t, () => {
        span.animate([{ opacity: 1 }, { opacity: 0, filter: "blur(2px)" }], { duration: ms(140), easing: "ease-in" }).onfinish = () => {
          span.className = ""; span.textContent = (span.previousSibling ? " " : "") + en;
          span.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "none" }], { duration: ms(200), easing: OUT });
        };
      });
      t += 450;
    });
    return t;
  }
  function setupPanel(mode) {
    dpSeg.hidden = mode !== "record"; dpOutField.hidden = mode === "record";
    dpText.className = "t"; dpText.innerHTML = ""; dpTimer.textContent = "0:00"; status(P.starting);
    if (mode === "record") { dpIcon.innerHTML = ICON.rec; dpTitle.textContent = P.meetingRecording; dpCap.textContent = ""; dpStopKey.textContent = "⌥⌘M"; return; }
    if (mode === "meeting") {
      dpIcon.innerHTML = ICON.globe; dpTitle.textContent = P.meetingTranslation; dpOutLabel.textContent = P.between; dpOut.textContent = "EN ↔ UK";
      dpCap.innerHTML = `<a>${esc(P.hideOriginal)}</a>`; dpStopKey.textContent = "⌥⌘M"; return;
    }
    const tr = mode === "translate";
    dpOutLabel.textContent = P.result; dpIcon.innerHTML = tr ? ICON.globe : ICON.mic;
    dpTitle.textContent = tr ? P.translation : P.dictation; dpOut.textContent = tr ? P.english : P.original;
    dpCap.textContent = tr ? P.liveTranslation : ""; dpStopKey.textContent = tr ? "⇧ ×2" : "⌥ ×2"; dpText.className = "t ph";
  }
  // one recording: keys → panel → live words → stop → result pasted, panel closes
  function record(tl, { mode, keys, keyLabel, said, result }) {
    setupPanel(mode);
    pressKeys(tl, 300, keyLabel, keys);
    tl.at(560, () => panel.classList.add("on"));
    tl.at(900, () => status(P.live, "live"));
    const spoken = Array.isArray(said) ? livePhrases(tl, 1100, said) : streamWords(tl, 1100, said);
    wave(tl, 900, spoken + 300); timer(tl, 900, spoken + 300);
    const stopAt = spoken + 500;
    pressKeys(tl, stopAt, S.keys.stop, keys);
    tl.at(stopAt + 120, () => dpStop.classList.add("press"));
    tl.at(stopAt + 220, () => { dpStop.classList.remove("press"); status(mode === "translate" ? P.formatting : P.finalizing); });
    const doneAt = stopAt + (mode === "translate" ? 500 : 700);
    tl.at(doneAt, () => { status(P.complete, "ok"); el("dKeys").innerHTML = ""; });
    tl.at(doneAt + 500, () => panel.classList.remove("on"));
    tl.at(doneAt + 750, () => {
      el("dCompose").innerHTML = `<span class="fix">${esc(result)}</span><span class="caret"></span>`;
      el("dKeys").innerHTML = `<span>${esc(mode === "translate" ? S.keys.pastedEnglish : S.keys.pasted)}</span>`;
    });
  }
  function moveCursorTo(target, dur) {
    const w = win.getBoundingClientRect(), r = target.getBoundingClientRect();
    cursor.style.transition = `left ${ms(dur)}ms cubic-bezier(.77,0,.175,1), top ${ms(dur)}ms cubic-bezier(.77,0,.175,1)`;
    cursor.style.left = r.left - w.left + r.width * 0.5 + "px"; cursor.style.top = r.top - w.top + r.height * 0.6 + "px";
  }
  function press(tl, at, target) {
    tl.at(at, () => { target.classList.add("press"); cursor.classList.add("press"); });
    tl.at(at + 100, () => { target.classList.remove("press"); cursor.classList.remove("press"); });
  }
  const popIn = (node) => node.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: ms(220), easing: OUT });

  const demos = {
    dictate(tl) {
      title.textContent = S.titles.slack; scene.innerHTML = SCENES.slack();
      record(tl, { mode: "dictate", keys: ["⌥", "⌥"], keyLabel: S.keys.optionTwice, said: S.dictate, result: S.dictate });
    },
    english(tl) {
      title.textContent = S.titles.term; scene.innerHTML = SCENES.term;
      record(tl, { mode: "translate", keys: ["⇧", "⇧"], keyLabel: S.keys.shiftTwice,
        said: [["Перепиши тести входу", "Rewrite the login tests"], ["на фікстури, без затримок.", "to use fixtures instead of waits."]],
        result: "Rewrite the login tests to use fixtures instead of waits." });
    },
    meeting(tl) {
      title.textContent = S.titles.slack; scene.innerHTML = SCENES.slack(); clock.textContent = "14:58";
      // 1. two minutes before: a banner slides in from the screen edge
      tl.at(300, () => { heads.classList.add("on"); heads.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: ms(300), easing: OUT }); });
      // 2. at 15:00 the banner grows into the full-screen reminder
      tl.at(2000, () => { clock.textContent = "15:00"; el("nbWhen").textContent = S.heads.now; });
      tl.at(2600, () => {
        const w = win.getBoundingClientRect(), r = heads.getBoundingClientRect();
        cal.classList.add("on", "grow");
        cal.animate([{ clipPath: `inset(${r.top - w.top}px ${w.right - r.right}px ${w.bottom - r.bottom}px ${r.left - w.left}px round 14px)` }, { clipPath: "inset(0px 0px 0px 0px round 12px)" }],
          { duration: ms(520), easing: "cubic-bezier(.32,.72,0,1)" });
        heads.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(160), fill: "forwards" }).onfinish = () => { heads.classList.remove("on"); heads.getAnimations().forEach((a) => a.cancel()); };
        setTimeout(() => cal.classList.remove("grow"), ms(120));
      });
      tl.at(3300, () => { cursor.style.transition = "none"; cursor.style.left = "85%"; cursor.style.top = "88%"; cursor.classList.add("on"); });
      tl.at(4100, () => moveCursorTo(el("dJoin"), 700));
      press(tl, 5000, el("dJoin"));
      // 3. Join starts a meeting recording with a live transcript
      tl.at(5150, () => {
        title.textContent = S.titles.meet; scene.innerHTML = SCENES.call; setupPanel("record");
        cal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(180), easing: "ease-in" }).onfinish = () => { cal.classList.remove("on"); cursor.classList.remove("on"); };
      });
      tl.at(5500, () => panel.classList.add("on"));
      tl.at(5800, () => status(P.live, "live"));
      const [a, b, c] = S.meetingTurns;
      meetingTurns(tl, 6000, [["tA", speaker(1), null, a[0]], [null, speaker(2, true), null, b[0]], ["tJ", speaker(3), null, c[0]]]);
    },
    detect(tl) {
      title.textContent = S.titles.zoom; scene.innerHTML = SCENES.call; clock.textContent = "11:20";
      tl.at(300, () => el("tA").classList.add("talk"));
      tl.at(900, () => sugg.classList.add("on"));
      tl.at(1800, () => { cursor.style.transition = "none"; cursor.style.left = "40%"; cursor.style.top = "80%"; cursor.classList.add("on"); });
      tl.at(1900, () => moveCursorTo(el("dSuggStart"), 700));
      tl.at(2700, () => { el("dSuggStart").classList.add("press"); cursor.classList.add("press"); });
      tl.at(2800, () => { el("dSuggStart").classList.remove("press"); cursor.classList.remove("press"); sugg.classList.remove("on"); });
      tl.at(3000, () => { cursor.classList.remove("on"); setupPanel("record"); panel.classList.add("on"); });
      tl.at(3300, () => status(P.live, "live"));
      const [a, b, c] = S.detectTurns;
      meetingTurns(tl, 3500, [["tA", speaker(1), null, a], [null, speaker(2, true), null, b], ["tJ", speaker(3), null, c]]);
    },
    notes(tl) {
      title.textContent = S.titles.recordings; scene.innerHTML = SCENES.rec;
      tl.at(900, () => { el("nProg").innerHTML = `<span class="n-ring"></span>${esc(R.checking)}`; });
      tl.at(1900, () => {
        el("nProg").remove(); const b = el("nBody"); b.hidden = false;
        [...b.children].forEach((c, i) => c.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: ms(220), delay: ms(i * 60), easing: OUT, fill: "both" }));
      });
    },
    telegram(tl) {
      title.textContent = S.titles.telegram; scene.innerHTML = SCENES.tg;
      tl.at(400, () => { const m = el("tgVoice"); m.hidden = false; popIn(m); });
      tl.at(1000, () => { title.textContent = `Diduny · ${S.tg.typing}`; });
      tl.at(2400, () => { title.textContent = S.titles.telegram; const r = el("tgReply"); r.hidden = false; popIn(r); });
    },
    inplace(tl) {
      title.textContent = S.titles.globex; scene.innerHTML = SCENES.slack(S.client);
      const uk = "Привіт! Надішлю звіт до пʼятниці, бракує тільки цифр із зустрічей.", en = "Hi! I'll send the report by Friday; only the meeting numbers are missing.";
      tl.at(0, () => { el("dCompose").innerHTML = `<span id="ipText">${uk}</span><span class="caret"></span>`; el("dKeys").innerHTML = `<span>${esc(S.keys.writeClient)}</span>`; });
      tl.at(700, () => { el("ipText").classList.add("sel"); el("dKeys").innerHTML = `<span>${esc(S.keys.select)}</span>`; });
      pressKeys(tl, 1900, S.keys.translateSelection, ["⌥", "⌘"]);
      tl.at(2100, () => {
        const w = win.getBoundingClientRect(), r = el("ipText").getBoundingClientRect();
        pill.className = "ip-pill on"; el("dPillText").textContent = S.pill.translating;
        pill.style.left = Math.min(r.right - w.left - 60, w.width - 150) + "px"; pill.style.top = r.bottom - w.top + 8 + "px";
        pill.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: ms(200), easing: "cubic-bezier(.34,1.56,.64,1)" });
      });
      tl.at(3200, () => {
        const t = el("ipText"); t.classList.remove("sel"); t.textContent = en; t.classList.add("fix");
        pill.classList.add("done"); el("dPillText").textContent = S.pill.translated; el("dKeys").innerHTML = `<span>${esc(S.keys.replaced)}</span>`;
      });
      tl.at(4400, () => { pill.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(150), easing: "ease-in" }).onfinish = () => pill.classList.remove("on"); });
    },
    layout(tl) {
      title.textContent = S.titles.slack; scene.innerHTML = SCENES.slack();
      tl.at(0, () => { el("dKeys").innerHTML = `<span>${esc(S.keys.wrongLayout)}</span>`; });
      const words = [["Dcnubye", "Встигну"], [",tp", "без"], ["ghj,ktv", "проблем"]];
      let t = 300;
      words.forEach(([typed, fixed]) => {
        [...(typed + " ")].forEach((ch, i) => tl.at(t + i * 90, () => { const c = el("dCompose"); c.insertBefore(document.createTextNode(ch), c.querySelector(".caret")); }));
        t += (typed.length + 1) * 90;
        tl.at(t + 60, () => {
          const c = el("dCompose"), caret = c.querySelector(".caret");
          // drop the wrong word with its space, put the fixed word in its place
          for (let n = typed.length + 1; n > 0; n--) caret.previousSibling.remove();
          const fx = document.createElement("span"); fx.className = "fix"; fx.textContent = fixed; c.insertBefore(fx, caret); c.insertBefore(document.createTextNode(" "), caret);
          el("dKeys").innerHTML = `<span>${esc(S.keys.layoutFixed)}</span>`;
        });
        t += 200;
      });
    },
  };

  function play(name) {
    D.tl.stop(); D.current = name;
    root.querySelectorAll("[data-play]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.play === name)));
    document.querySelectorAll(".step[data-demo]").forEach((s) => s.classList.toggle("on", s.dataset.demo === name));
    [panel, heads, sugg, pill, cursor].forEach((n) => n.classList.remove("on")); cal.classList.remove("on", "grow");
    clock.textContent = ""; waveBars.forEach((b) => { b.style.height = "3px"; });
    win.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    demos[name](D.tl);
  }

  scene.innerHTML = SCENES.term;
  root.querySelector("[data-replay]")?.addEventListener("click", () => play(D.current || "english"));
  if (root.dataset.didunyDemo === "tabs") {
    root.querySelector(".demo-tabs")?.addEventListener("click", (e) => { const n = e.target.closest("[data-play]")?.dataset.play; if (n) play(n); });
    // play once when the band is mostly on screen
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); play("english"); } }), { threshold: 0.6 });
    io.observe(root);
  } else {
    // the step that crosses the middle of the screen plays; a click on a step plays it too
    const narrow = matchMedia("(max-width: 860px)").matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.target.dataset.demo !== D.current) play(e.target.dataset.demo); }),
      { rootMargin: narrow ? "-70% 0px -25% 0px" : "-45% 0px -45% 0px" });
    document.querySelectorAll(".step[data-demo]").forEach((s) => { io.observe(s); s.addEventListener("click", () => play(s.dataset.demo)); });
  }
}
