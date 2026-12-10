"use strict";
// 🐸 Frog Pond — addition & subtraction on an empty number line.
// Tap jump cards (+10, −1 …) to hop the frog onto the lily pad. Fewer hops = more stars, so shortcuts
// (48 + 29 → +20 +10 −1) are discovered, not lectured. Level 4+ adds "count-up" (shopkeeper) subtraction.
(function () {
  const fmt = c => (c > 0 ? "+" : "−") + Math.abs(c);
  const add = (a, b, cards) => ({ mode: "add", start: a, target: a + b, cards, text: `${a} + ${b}`, hello: L(`Start at ${a} and hop ${b} forward. Land on the lily pad!`, `Starte bei ${a} und spring ${b} nach vorne. Lande auf dem Seerosenblatt!`) });
  const back = (a, b, cards) => ({ mode: "back", start: a, target: a - b, cards, text: `${a} − ${b}`, hello: L(`Start at ${a} and hop ${b} backward!`, `Starte bei ${a} und spring ${b} zurück!`) });
  const up = (a, t, cards) => ({ mode: "up", start: a, target: t, cards, text: `${t} − ${a}`, hello: L(`Shopkeeper trick: how far is it from ${a} up to ${t}? Hop there!`, `Kaufmanns-Trick: Wie weit ist es von ${a} bis ${t}? Spring hin!`) });
  const near = () => rand(1, 2) * 10 + pick([7, 8, 9]);
  // one generator per kind and level; GEN mixes them like before. The 📚 topic view asks for one kind.
  const KIND = {
    add: { 1: () => add(rand(0, 10), rand(2, 9), [-1, 1, 2, 5]), 2: () => add(rand(10, 35), rand(6, 19), [-1, 1, 5, 10]), 3: () => add(rand(20, 69), near(), [-1, 1, 10, 20]),
      4: () => add(rand(30, 70), near(), [-1, 1, 10, 20]), 5: () => add(rand(120, 650), rand(1, 2) * 100 + rand(0, 9) * 10 + pick([8, 9]), [-10, -1, 1, 10, 50, 100]) },
    back: { 1: () => back(rand(9, 20), rand(2, 8), [-5, -2, -1, 1]), 2: () => back(rand(25, 50), rand(6, 19), [-10, -5, -1, 1]), 3: () => back(rand(50, 99), near(), [-20, -10, -1, 1]),
      4: () => back(rand(60, 99), near(), [-20, -10, -1, 1]), 5: () => back(rand(400, 900), rand(1, 2) * 100 + rand(1, 9) * 10 + pick([8, 9]), [-100, -50, -10, -1, 1, 10]) },
    up: { 1: () => { const a = rand(5, 10); return up(a, a + rand(3, 9), [-1, 1, 2, 5]); }, 2: () => { const a = rand(10, 30); return up(a, a + rand(8, 25), [-1, 1, 5, 10]); },
      3: () => { const a = rand(21, 69); return up(a, a + rand(13, 30), [-1, 1, 2, 5, 10, 20]); }, 4: () => { const a = rand(21, 69); return up(a, a + rand(13, 45), [-1, 1, 2, 5, 10, 20]); },
      5: () => { const a = rand(100, 500); return up(a, a + rand(105, 390), [-10, -1, 1, 5, 10, 50, 100]); } },
  };
  const GEN = {
    1: () => KIND[Math.random() < 0.6 ? "add" : "back"][1](), 2: () => KIND[Math.random() < 0.6 ? "add" : "back"][2](), 3: () => KIND[Math.random() < 0.6 ? "add" : "back"][3](),
    4: () => KIND[Math.random() < 0.65 ? "up" : "add"][4](), 5: () => KIND[Math.random() < 0.5 ? "up" : "add"][5](),
  };
  // fewest hops from s to t (breadth-first search) — used for stars, Pip's hint and tests
  function bestPath(s, t, cards) {
    const lo = Math.min(s, t) - 120, hi = Math.max(s, t) + 120, from = new Map([[s, null]]); let q = [s];
    while (q.length) { const nq = [];
      for (const p of q) {
        if (p === t) { const path = []; let c = t; while (c !== s) { const [prev, card] = from.get(c); path.unshift(card); c = prev; } return path; }
        for (const c of cards) { const n = p + c; if (n < lo || n > hi || from.has(n)) continue; from.set(n, [p, c]); nq.push(n); }
      } q = nq; }
    return [];
  }

  function start(stage, level, api, kind) {   // kind: "add" | "back" | "up" (📚 topic view), otherwise mixed by level
    const R = typeof kind === "object" ? kind : kind ? KIND[kind][level]() : GEN[level](), best = bestPath(R.start, R.target, R.cards), opt = best.length;
    let pos = R.start, hops = [], busy = false, won = false, kp = null, tries = 0, W = null;
    const ans = el("span", { class: "q-ans" }, " = ?"), q = el("div", { class: "question" }, R.text, ans);
    const svg = sv("svg", { class: "board frog-board", viewBox: "0 0 1000 300" });
    const cardRow = el("div", { class: "cards" }), hopInfo = el("div", { class: "hop-info" }), side = el("div", { class: "side" });
    for (const c of R.cards.slice().sort((a, b) => a - b)) cardRow.append(el("button", { class: "card-btn " + (c > 0 ? "fwd" : "bwd"), onclick: () => hop(c) }, fmt(c)));
    stage.append(q, svg, cardRow, el("div", { class: "row" }, el("button", { class: "small-btn", onclick: undo }, L("↩️ Undo", "↩️ Zurück")), hopInfo), side);
    api.say(R.hello);

    const positions = () => { const p = [R.start]; for (const c of hops) p.push(p[p.length - 1] + c); return p; };
    function computeW(extra) {
      const ps = [...positions(), R.target]; if (extra != null) ps.push(extra);
      let lo = Math.min(...ps), hi = Math.max(...ps); const pad = Math.max(2, Math.ceil((hi - lo) * 0.08)); lo -= pad; hi += pad;
      if (hi - lo < 12) { const m = (hi + lo) / 2; lo = Math.floor(m - 6); hi = Math.ceil(m + 6); }
      W = { lo, hi };
    }
    const X = v => 50 + (v - W.lo) / (W.hi - W.lo) * 900, BASE = 200;
    let frog;
    function draw(reveal) {
      svg.innerHTML = "";
      sv("rect", { x: 0, y: 0, width: 1000, height: 300, rx: 26, fill: "#86d8ee" }, svg);
      for (let i = 0; i < 6; i++) sv("path", { d: `M${60 + i * 170} 60 q 15 -8 30 0 t 30 0`, stroke: "#ffffff88", "stroke-width": 3, fill: "none" }, svg);
      sv("line", { x1: 30, y1: BASE, x2: 970, y2: BASE, stroke: "#2b5d78", "stroke-width": 5, "stroke-linecap": "round" }, svg);
      const span = W.hi - W.lo, [minor, major] = span <= 30 ? [1, 5] : span <= 70 ? [1, 10] : span <= 160 ? [5, 10] : span <= 420 ? [10, 50] : [10, 100];
      for (let v = Math.ceil(W.lo / minor) * minor; v <= W.hi; v += minor) {
        const big = v % major === 0;
        sv("line", { x1: X(v), y1: BASE - (big ? 12 : 7), x2: X(v), y2: BASE + (big ? 12 : 7), stroke: "#2b5d78", "stroke-width": big ? 3 : 2 }, svg);
        if (big && (reveal || R.mode === "up" || v !== R.target)) svText(svg, X(v), BASE + 36, v, { "font-size": 22, fill: "#1c3d50" });
      }
      // lily pad (the goal) and the start stone
      sv("ellipse", { cx: X(R.target), cy: BASE + 2, rx: 30, ry: 11, fill: "#3aa655", stroke: "#1f7a36", "stroke-width": 3 }, svg);
      svText(svg, X(R.target) + 14, BASE - 4, "🌸", { "font-size": 16 });
      svText(svg, X(R.target), BASE + 70, reveal || R.mode === "up" ? R.target : "?", { "font-size": 28, "font-weight": 800, fill: "#1f7a36" });
      if (Math.abs(X(R.target) - X(R.start)) > 40) svText(svg, X(R.start), BASE + 70, R.start, { "font-size": 26, "font-weight": 800, fill: "#7a4a1f" });
      // the jump arcs so far: the "empty number line" written by the child's own hops
      const ps = positions();
      for (let i = 0; i < hops.length; i++) {
        const x1 = X(ps[i]), x2 = X(ps[i + 1]), h = Math.min(120, 26 + Math.abs(x2 - x1) * 0.4), mx = (x1 + x2) / 2, col = hops[i] > 0 ? "#2e7d32" : "#e65100";
        sv("path", { d: `M${x1} ${BASE - 4} Q${mx} ${BASE - 4 - 2 * h} ${x2} ${BASE - 4}`, stroke: col, "stroke-width": 4, fill: "none", "stroke-dasharray": hops[i] > 0 ? "" : "8 6" }, svg);
        svText(svg, mx, BASE - 10 - h, fmt(hops[i]), { "font-size": 22, "font-weight": 800, fill: col });
      }
      frog = svText(svg, X(pos), BASE - 4, "🐸", { "font-size": 46 });
    }
    function animateFrog(from, to) {
      return new Promise(res => {
        const x1 = X(from), x2 = X(to), h = Math.min(120, 26 + Math.abs(x2 - x1) * 0.4), t0 = performance.now(), dur = 380;
        const step = now => { const t = Math.min(1, (now - t0) / dur); frog.setAttribute("x", x1 + (x2 - x1) * t); frog.setAttribute("y", BASE - 4 - Math.sin(Math.PI * t) * h);
          if (t < 1) requestAnimationFrame(step); else res(); };
        requestAnimationFrame(step);
      });
    }
    async function hop(c) {
      if (busy || won) return;
      if (hops.length >= 30) { api.say(L("Whoa, that's a lot of hops! Tap Undo and try bigger jumps.", "Huch, das sind viele Sprünge! Tipp auf Zurück und nimm größere Sprünge.")); return; }
      busy = true; const from = pos, to = pos + c; computeW(to); draw(false); sfx.hop();
      await animateFrog(from, to); hops.push(c); pos = to; draw(false); busy = false; afterHop();
    }
    function info() { const P = positions(); setText(hopInfo, hops.length ? `${pl(hops.length, "hop", "hops", "Sprung", "Sprünge")}:  ${R.start} ` + hops.map((c, i) => `${fmt(c)} → ${P[i + 1]}`).join("  ") : ""); }   // where the frog lands after every hop
    // mixed hops (overshoot, then fix): "back 30 — 2 too far — then forward 2: 98 − 30 + 2 = 70"
    function story() {
      const back = -hops.filter(c => c < 0).reduce((a, b) => a + b, 0), fwd = hops.filter(c => c > 0).reduce((a, b) => a + b, 0);
      if (!back || !fwd) return "";
      if (R.mode === "back") return L(`You jumped back ${back} — that's ${fwd} too far — then forward ${fwd}: ${R.start} − ${back} + ${fwd} = ${R.target}.`, `Du bist ${back} zurückgesprungen — ${fwd} zu weit — dann ${fwd} vor: ${R.start} − ${back} + ${fwd} = ${R.target}.`) + " ";
      return L(`You jumped forward ${fwd} — that's ${back} too far — then back ${back}: ${R.start} + ${fwd} − ${back} = ${R.target}.`, `Du bist ${fwd} vorgesprungen — ${back} zu weit — dann ${back} zurück: ${R.start} + ${fwd} − ${back} = ${R.target}.`) + " ";
    }
    function afterHop() {
      info();
      if (pos === R.target) return win();
      const off = (pos - R.target) * (R.mode === "back" ? -1 : 1);
      if (off > 0) { sfx.splash(); api.say(R.mode === "back" ? L(`Splash! ${off} too far — hop forward ${off} (+${off}).`, `Platsch! ${off} zu weit — spring ${off} vor (+${off}).`) : L(`Splash! ${off} too far — hop back ${off} (−${off}).`, `Platsch! ${off} zu weit — spring ${off} zurück (−${off}).`)); }
      else if (hops.length === opt + 4) api.say(L("Tip: big jumps first, then fix it with small ones!", "Tipp: Erst große Sprünge, dann mit kleinen genau treffen!"));
    }
    function undo() { if (busy || won || !hops.length) return; sfx.click(); hops.pop(); pos = positions().pop(); computeW(); draw(false); info(); }
    function win() {
      won = true; sfx.good(); cardRow.querySelectorAll("button").forEach(b => b.disabled = true);
      const stars = hops.length <= opt ? 3 : hops.length <= opt + 2 ? 2 : 1;
      const tip = hops.length <= opt ? L(`⚡ Shortcut star — only ${pl(hops.length, "hop", "hops", "Sprung", "Sprünge")}!`, `⚡ Abkürzungs-Stern — nur ${pl(hops.length, "hop", "hops", "Sprung", "Sprünge")}!`) : L(`Pip's shortcut: ${best.map(fmt).join(" ")} (${pl(opt, "hop", "hops", "Sprung", "Sprünge")}).`, `Pips Abkürzung: ${best.map(fmt).join(" ")} (${pl(opt, "hop", "hops", "Sprung", "Sprünge")}).`);
      if (R.mode !== "up") { setText(ans, ` = ${R.target}`); draw(true); api.later(900, () => api.finish(stars, `${R.text} = ${R.target}. ${story()}${tip}`)); return; }
      api.say(L(`You made it! Now add up your jumps: ${hops.map(fmt).join(" ")}`, `Geschafft! Jetzt rechne deine Sprünge zusammen: ${hops.map(fmt).join(" ")}`));
      kp = keypad(side, { label: `${R.text} =`, onEnter: v => {
        if (v === R.target - R.start) { kp.lock(); setText(ans, ` = ${v}`); sfx.good(); api.later(700, () => api.finish(stars - Math.min(tries, 1), L(`${R.text} = ${v}. You counted up like a shopkeeper! ${tip}`, `${R.text} = ${v}. Du hast hochgezählt wie ein Kaufmann! ${tip}`))); }
        else { tries++; kp.shake(); sfx.soft(); api.say(L(`Not quite — add your jumps together: ${hops.map(fmt).join(" ")}`, `Noch nicht ganz — rechne deine Sprünge zusammen: ${hops.map(fmt).join(" ")}`)); }
      } });
    }
    computeW(); draw(false);
    return { R, best, async solve() { while (hops.length) undo(); for (const c of best) await hop(c); if (kp) kp.enter(R.target - R.start); } };
  }
  // ✏️ teacher's own numbers: cards to suit the size of the numbers
  const cardsFor = n => n <= 20 ? [-5, -2, -1, 1, 2, 5, 10] : n <= 100 ? [-10, -1, 1, 2, 5, 10, 20] : [-100, -10, -1, 1, 10, 50, 100];
  const own = { fields: [["a", 0, 999], ["b", 1, 999]], get ops() { return [["add", "a + b"], ["back", L("a − b: hop back", "a − b: zurück")], ["up", L("a − b: count up", "a − b: ergänzen")]]; },
    check: ([a, b], op) => op !== "add" && b >= a ? L("For taking away, a must be bigger than b.", "Beim Minus muss a größer als b sein.") : op === "add" && a + b > 999 ? L("Keep a + b up to 999.", "a + b höchstens 999.") : "",
    run: (stage, api, [a, b], op) => start(stage, 3, api, op === "add" ? add(a, b, cardsFor(Math.max(a, b))) : op === "back" ? back(a, b, cardsFor(a)) : up(b, a, cardsFor(a - b))) };
  STATIONS.frog = { own, id: "frog", get name() { return L("Frog Pond", "Froschteich"); }, emoji: "🐸", get blurb() { return L("hop to add & subtract", "Plus & Minus mit Sprüngen"); }, x: 22, y: 60, start };
})();
