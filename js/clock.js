"use strict";
// 🕰️ Clock Tower — time, the "60 system". Kids move the hands with jump buttons (+1 h, +15 min, −5 min …), like the
// frog's number line but in base 60: crossing :60 starts a new hour (not :100 like money). Fewer moves = more stars.
// L4: durations ("the film lasts 1 h 40 min — when does it end?") and minutes → hours + minutes.
// L5: the decimal trap (1.5 h = 90 min, NOT 1 h 50 min) and seconds → minutes + seconds.
(function () {
  const two = n => String(n).padStart(2, "0");
  const fmtT = m => { m = ((m % 720) + 720) % 720; return `${Math.floor(m / 60) || 12}:${two(m % 60)}`; };
  const words = m => { m = ((m % 720) + 720) % 720; const h = Math.floor(m / 60) || 12, nx = h % 12 + 1, mm = m % 60;
    if (S.lang === "de") return mm === 0 ? `${h} Uhr` : mm === 30 ? `halb ${nx}` : mm === 15 ? `Viertel nach ${h}` : mm === 45 ? `Viertel vor ${nx}` : mm < 30 ? `${mm} nach ${h}` : `${60 - mm} vor ${nx}`;   // German: half past 3 = "halb 4"
    return mm === 0 ? `${h} o'clock` : mm === 30 ? `half past ${h}` : mm === 15 ? `quarter past ${h}` : mm === 45 ? `quarter to ${nx}` : mm < 30 ? `${mm} past ${h}` : `${60 - mm} to ${nx}`; };
  const BTN = { 1: [-60, -30, 30, 60], 2: [-60, -15, 15, 60], 3: [-60, -15, -5, 5, 15, 60], 4: [-60, -15, -5, 5, 15, 60] };
  const fmtB = d => (d > 0 ? "+" : "−") + (Math.abs(d) === 60 ? "1 h" : `${Math.abs(d)} min`);
  const hm = d => `${d >= 60 ? Math.floor(d / 60) + " h " : ""}${d % 60 ? d % 60 + " min" : ""}`.trim();
  function fewest(s, t, btns) { const seen = new Map([[s, null]]); let q = [s];
    while (q.length) { const nq = []; for (const p of q) { if (p === t) { const path = []; let c = t; while (c !== s) { const [pr, b] = seen.get(c); path.unshift(b); c = pr; } return path; }
      for (const b of btns) { const n = ((p + b) % 720 + 720) % 720; if (!seen.has(n)) { seen.set(n, [p, b]); nq.push(n); } } } q = nq; } return []; }

  function start(stage, lv, api) {
    if (lv >= 5 || (lv === 4 && Math.random() < 0.5)) return convert(stage, lv, api);
    return setClock(stage, lv, api);
  }

  function clockFace(parent) {
    const svg = sv("svg", { class: "board clock-board", viewBox: "0 0 300 300" }, parent);
    sv("circle", { cx: 150, cy: 150, r: 140, fill: "#fffdf5", stroke: "#6d4c41", "stroke-width": 10 }, svg);
    for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 126 : 118; sv("line", { x1: 150 + Math.sin(a) * r1, y1: 150 - Math.cos(a) * r1, x2: 150 + Math.sin(a) * 132, y2: 150 - Math.cos(a) * 132, stroke: "#5d4037", "stroke-width": i % 5 ? 2 : 4 }, svg); }
    for (let h = 1; h <= 12; h++) { const a = h * 30 * Math.PI / 180; svText(svg, 150 + Math.sin(a) * 98, 150 - Math.cos(a) * 98 + 10, h, { "font-size": 28, "font-weight": 800, fill: "#3e2723" }); }
    const hour = sv("line", { x1: 150, y1: 150, x2: 150, y2: 82, stroke: "#3e2723", "stroke-width": 12, "stroke-linecap": "round", class: "hand" }, svg);
    const min = sv("line", { x1: 150, y1: 150, x2: 150, y2: 36, stroke: "#e65100", "stroke-width": 7, "stroke-linecap": "round", class: "hand" }, svg);
    sv("circle", { cx: 150, cy: 150, r: 9, fill: "#3e2723" }, svg);
    return { svg, set(abs) { min.style.transform = `rotate(${abs * 6}deg)`; hour.style.transform = `rotate(${abs * 0.5}deg)`; } };
  }

  // ---------- set the clock (L1–L4) ----------
  function setClock(stage, lv, api) {
    const btns = BTN[Math.min(lv, 4)], step = lv === 1 ? 30 : lv === 2 ? 15 : 5;
    let start = rand(0, 11) * 60 + (lv >= 3 ? rand(0, 11) * 5 : 0), target, text, hidden = false;
    if (lv <= 3) { do target = rand(0, 11) * 60 + rand(0, 60 / step - 1) * step; while (target === start); text = [L("Set the clock to ", "Stell die Uhr auf "), el("b", {}, words(target)), ` (${fmtT(target)})`]; }
    else { const dur = rand(5, 34) * 5; target = (start + dur) % 720; hidden = true;
      const what = pick(S.lang === "de" ? [["🎬 Der Film beginnt um", "und dauert", "Wann ist er zu Ende?"], ["🚌 Der Bus fährt um", "los und braucht", "Wann kommt er an?"], ["⚽ Das Spiel beginnt um", "und dauert", "Wann ist der Schlusspfiff?"]]
        : [["🎬 The film starts at", "and lasts", "When does it end?"], ["🚌 The bus leaves at", "and takes", "When does it arrive?"], ["⚽ The match starts at", "and lasts", "When is the final whistle?"]]);
      text = [`${what[0]} ${fmtT(start)}${L("", " Uhr")} ${what[1]} `, el("b", {}, hm(dur)), `. ${what[2]}`]; }
    const best = fewest(start, target, btns), opt = best.length;
    let abs = start, moves = [], busy = false, done = false, tries = 0, crossedTold = false;
    const face = el("div", { class: "board-wrap clock-wrap" }), cardRow = el("div", { class: "cards" }), info = el("div", { class: "hop-info" });
    stage.append(el("div", { class: "question" }, ...text), el("div", { class: "row" }, face), cardRow, info);
    const clk = clockFace(face); clk.set(abs);
    for (const b of btns) cardRow.append(el("button", { class: "card-btn " + (b > 0 ? "fwd" : "bwd"), onclick: () => move(b) }, fmtB(b)));
    const undoBtn = el("button", { class: "small-btn", onclick: undo }, L("↩️ Undo", "↩️ Zurück")), doneBtn = el("button", { class: "big go", onclick: () => check(true) }, L("✔ That's the time!", "✔ Das ist die Uhrzeit!"));
    stage.append(el("div", { class: "row" }, undoBtn, hidden ? doneBtn : null));
    api.say(hidden ? L("Start from the start time and add the time it lasts — move the hands!", "Fang bei der Startzeit an und rechne die Dauer dazu — beweg die Zeiger!")
      : L("Move the hands with the buttons. The short hand shows the hour, the long hand the minutes.", "Beweg die Zeiger mit den Knöpfen. Der kurze Zeiger zeigt die Stunde, der lange die Minuten."));
    const cur = () => ((abs % 720) + 720) % 720;
    const movesTxt = () => moves.length ? `${pl(moves.length, "move", "moves", "Zug", "Züge")}: ${moves.map(fmtB).join(" ")}` : "";
    function move(b) {
      if (busy || done) return; sfx.click(); const before = cur(); abs += b; moves.push(b); clk.set(abs); setText(info, movesTxt());
      if (!crossedTold && Math.abs(b) < 60 && Math.floor((before + b + 720) / 60) !== Math.floor((before + 720) / 60)) { crossedTold = true;
        api.say(b > 0 ? L("Past :60 — a new hour starts! Clocks count to 60, not 100.", "Über :60 hinaus — eine neue Stunde beginnt! Uhren zählen bis 60, nicht bis 100.")
          : L("Back past the hour — the minutes go 0 → 55, 50…", "Zurück über die volle Stunde — die Minuten gehen 0 → 55, 50…")); }
      if (!hidden) busy = true, setTimeout(() => { busy = false; check(false); }, 420);
    }
    function undo() { if (busy || done || !moves.length) return; sfx.click(); abs -= moves.pop(); clk.set(abs); setText(info, movesTxt()); }
    function check(pressed) {
      if (done) return;
      if (cur() === target) {
        done = true; sfx.good(); const stars = Math.max(1, (moves.length <= opt ? 3 : moves.length <= opt + 2 ? 2 : 1) - (tries ? 1 : 0));
        const tip = moves.length <= opt ? L(`⚡ Only ${pl(moves.length, "move", "moves", "Zug", "Züge")}!`, `⚡ Nur ${pl(moves.length, "move", "moves", "Zug", "Züge")}!`) : L(`Pip's way: ${best.map(fmtB).join(" ")}.`, `Pips Weg: ${best.map(fmtB).join(" ")}.`);
        setText(info, `${fmtT(target)} — ${words(target)}`); api.later(900, () => api.finish(stars, `${fmtT(target)} ✔ ${tip}`)); return;
      }
      if (pressed) { tries++; sfx.soft(); const d = ((target - cur()) % 720 + 720) % 720, dd = d > 360 ? d - 720 : d;
        api.say(dd > 0 ? L(`Not yet — it still has ${hm(dd)} to go.`, `Noch nicht — es fehlen noch ${hm(dd)}.`) : L(`A bit too far — go back ${hm(-dd)}.`, `Ein bisschen zu weit — geh ${hm(-dd)} zurück.`)); }
    }
    return { async solve() { while (moves.length) undo(); for (const b of best) { move(b); await wait(450); } if (hidden) check(true); } };
  }

  // ---------- conversions (L4–L5): two keypad steps when the answer has two parts ----------
  function convert(stage, lv, api) {
    let Q; const HRS = L("hours", "Stunden"), MINS = L("minutes", "Minuten"), SECS = L("seconds", "Sekunden");
    const kind = lv === 4 ? "m2hm" : pick(["dec", "dec", "s2ms", "hm2m"]);
    if (kind === "m2hm") { const m = rand(13, 40) * 5; Q = { text: `${m} ${MINS} = ? h ? min`, parts: [[HRS, Math.floor(m / 60)], [MINS, m % 60]], blocks: m, unit: 60,
      hint: L("Make groups of 60 minutes — each group is 1 hour.", "Mach Gruppen aus 60 Minuten — jede Gruppe ist 1 Stunde."), note: `${m} min = ${Math.floor(m / 60)} h ${m % 60} min` }; }
    if (kind === "dec") { const h = pick([0.5, 1.5, 2.5, 0.25, 1.25, 0.75, 1.75, 2.25]), fl = Math.floor(h), fr = h % 1;
      Q = { text: `${h} ${HRS} = ? ${MINS}`, parts: [[MINS, h * 60]],
      hint: L(`Careful! ${fl ? fl + " hour" + (fl > 1 ? "s" : "") + " and " : ""}${fr === 0.5 ? "a half" : fr === 0.25 ? "a quarter" : "three quarters"} — an hour has 60 minutes, not 100!`,
        `Achtung! ${fl ? fl + (fl > 1 ? " Stunden" : " Stunde") + " und " : ""}${fr === 0.5 ? "eine halbe Stunde" : fr === 0.25 ? "eine Viertelstunde" : "eine Dreiviertelstunde"} — eine Stunde hat 60 Minuten, nicht 100!`),
      note: L(`${h} h = ${h * 60} min (not ${fl ? fl + " h " : ""}${Math.round(fr * 100)} min — clocks count in 60s!)`, `${h} Stunden = ${h * 60} Minuten (nicht ${fl ? fl + " Std. " : ""}${Math.round(fr * 100)} Min.! Uhren zählen in 60ern.)`) }; }
    if (kind === "s2ms") { const sec = rand(7, 59) * 5; Q = { text: `${sec} ${SECS} = ? min ? s`, parts: [[MINS, Math.floor(sec / 60)], [SECS, sec % 60]], blocks: sec, unit: 60,
      hint: L("60 seconds make 1 minute.", "60 Sekunden sind 1 Minute."), note: `${sec} s = ${Math.floor(sec / 60)} min ${sec % 60} s` }; }
    if (kind === "hm2m") { const h = rand(1, 3), m = rand(1, 11) * 5; Q = { text: `${h} h ${m} min = ? ${MINS}`, parts: [[MINS, h * 60 + m]],
      hint: L(`Each hour is 60 minutes: ${h} × 60, then add ${m}.`, `Jede Stunde hat 60 Minuten: ${h} × 60, dann plus ${m}.`), note: `${h} h ${m} min = ${h * 60 + m} min` }; }
    let part = 0, tries = 0;
    const q = el("div", { class: "question" }, Q.text), side = el("div", { class: "side" }), vis = el("div", { class: "blocks60" });
    if (Q.blocks) { let left = Q.blocks; while (left > 0) { const n = Math.min(60, left); vis.append(el("div", { class: "b60" + (n < 60 ? " part" : ""), style: `flex:${n}` }, n)); left -= n; } }
    stage.append(q, el("div", { class: "row" }, el("div", { class: "board-wrap" }, Q.blocks ? vis : el("div", { class: "big-emoji" }, "🕰️")), side));
    const kp = keypad(side, { label: `${Q.parts[0][0]}:`, onEnter: v => {
      if (v === Q.parts[part][1]) { sfx.good(); part++; if (part < Q.parts.length) { kp.clear(); kp.setLabel(`${Q.parts[part][0]}:`); return; }
        kp.lock(); setText(q, Q.note.split(" (")[0] + " ✔"); api.later(800, () => api.finish(tries === 0 ? 3 : tries === 1 ? 2 : 1, Q.note)); }
      else { tries++; kp.shake(); sfx.soft(); api.say(Q.hint); } } });
    api.say(kind === "dec" ? L("Clocks don't count to 100… they count to 60!", "Uhren zählen nicht bis 100… sie zählen bis 60!")
      : Q.blocks ? L("Each full bar is 60 — count the bars!", "Jeder volle Balken ist 60 — zähl die Balken!") : L("Remember: 1 hour = 60 minutes.", "Denk dran: 1 Stunde = 60 Minuten."));
    return { async solve() { for (const [, v] of Q.parts) { kp.enter(v); await wait(80); } } };
  }
  STATIONS.clock = { id: "clock", get name() { return L("Clock Tower", "Uhrturm"); }, emoji: "🕰️", get blurb() { return L("time in 60s", "Zeit in 60ern"); }, x: 88, y: 40, start, setClock, convert };
})();
