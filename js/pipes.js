"use strict";
// 🐙 Octopus Pipes — a "Flow / Numberlink"-style puzzle fused with math: drag pipes to join MATH TWINS
// (7 + 5 ↔ 12, 48 + 29 ↔ 47 + 30, 1/2 ↔ 2/4) without crossing. Twins are NOT colour-coded — the child must
// work out which bubbles belong together. Every puzzle is solvable: it is generated from random non-crossing walks.
// Rules: pipes can't cross or pass through bubbles; dragging back along your pipe shortens it; starting again
// from a bubble redraws that pipe. Joining a wrong pair just wobbles and explains (no red X).
(function () {
  const COLS = ["#ef5350", "#42a5f5", "#66bb6a", "#ffa726", "#ab47bc", "#26c6da"];
  const SIZE = { 1: [4, 2], 2: [5, 3], 3: [5, 3], 4: [6, 4], 5: [6, 5] };   // grid n, number of pairs
  // each twin: [left label, right label, key] — key = the shared value, must be unique inside a puzzle
  const TW = {
    1: () => { const n = rand(3, 10); if (Math.random() < 0.35 && n <= 6) return [String(n), "●".repeat(n), n]; const a = rand(1, n - 1); return [`${a} + ${n - a}`, String(n), n]; },
    2: () => { if (Math.random() < 0.5) { const a = rand(5, 12), b = rand(3, 9); return [`${a} + ${b}`, String(a + b), a + b]; } const a = pick([2, 5, 10]), b = rand(2, 10); return [`${a} × ${b}`, String(a * b), a * b]; },
    3: () => { const r = Math.random();
      if (r < 0.35) { const a = rand(21, 69), b = rand(1, 3) * 10 + 9; return [`${a} + ${b}`, `${a - 1} + ${b + 1}`, a + b]; }
      if (r < 0.65) { const n = rand(3, 9); return [`9 × ${n}`, `${10 * n} − ${n}`, 9 * n]; }
      const n = rand(6, 25); return [`${n} + ${n}`, `2 × ${n}`, 2 * n]; },
    4: () => { const r = Math.random();
      if (r < 0.35) { const a = rand(11, 19), b = rand(3, 6); return [`${a} × ${b}`, String(a * b), a * b]; }
      if (r < 0.65) { const k = rand(3, 8), q = rand(6, 15); return [`${k * q} ÷ ${k}`, String(q), q]; }
      const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), m = rand(2, 3); return [`${a}/${b}`, `${a * m}/${b * m}`, `f${a}/${b}`]; },
    5: () => { const r = Math.random();
      if (r < 0.3) { const n = rand(2, 6) * 4; return [`${n} × 25`, `${n / 4} × 100`, n * 25]; }
      if (r < 0.55) { const a = rand(3, 12) * 2, b = pick([5, 15, 25]); return [`${a} × ${b}`, `${a / 2} × ${b * 2}`, a * b]; }
      if (r < 0.8) { const b = rand(2, 5) * 10 + 9, a = rand(b + 12, 99); return [`${a} − ${b}`, `${a + 1} − ${b + 1}`, a - b]; }
      const [a, b] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 8], [5, 6]]), m = rand(2, 3); return [`${a}/${b}`, `${a * m}/${b * m}`, `f${a}/${b}`]; },
  };

  // twins of ONE operation for the 📚 topic view (same [left, right, key] shape as TW)
  const OP = {
    add: lv => { if (lv >= 3) { const a = rand(21, 69), b = rand(1, 3) * 10 + pick([8, 9]), u = 10 - b % 10; return [`${a} + ${b}`, `${a - u} + ${b + u}`, a + b]; }
      const n = lv === 1 ? rand(3, 10) : rand(11, 20), a = rand(1, n - 1); return [`${a} + ${n - a}`, String(n), n]; },
    sub: lv => { if (lv >= 3) { const b = rand(1, 5) * 10 + pick([8, 9]), a = rand(b + 12, 99), u = 10 - b % 10; return [`${a} − ${b}`, `${a + u} − ${b + u}`, a - b]; }
      const a = lv === 1 ? rand(5, 10) : rand(12, 30), b = rand(1, a - 1); return [`${a} − ${b}`, String(a - b), a - b]; },
    mul: lv => { if (lv <= 2) { const a = pick([2, 5, 10]), b = rand(2, 10); return [`${a} × ${b}`, String(a * b), a * b]; }
      if (lv === 3) { const n = rand(3, 9); return Math.random() < 0.5 ? [`9 × ${n}`, `${10 * n} − ${n}`, 9 * n] : [`${n} × 4`, `${2 * n} × 2`, 4 * n]; }
      if (lv === 4) { const a = rand(11, 19), b = rand(3, 6); return [`${a} × ${b}`, String(a * b), a * b]; }
      const a = rand(3, 12) * 2, b = pick([5, 15, 25]); return [`${a} × ${b}`, `${a / 2} × ${b * 2}`, a * b]; },
    div: lv => { const k = lv <= 2 ? pick([2, 5, 10]) : rand(3, 9), q = lv <= 2 ? rand(2, 10) : rand(6, 15); return [`${k * q} ÷ ${k}`, String(q), q]; },
    frac: lv => { const [a, b] = pick(lv <= 3 ? [[1, 2], [1, 3], [1, 4], [3, 4], [2, 3]] : [[1, 2], [2, 3], [3, 4], [2, 5], [3, 8], [5, 6], [1, 5]]), m = rand(2, lv <= 3 ? 3 : 4); return [`${a}/${b}`, `${a * m}/${b * m}`, `f${a}/${b}`]; },
  };
  function generate(lv) {
    const [n, pairs] = SIZE[lv];
    for (let attempt = 0; attempt < 400; attempt++) {
      const used = new Set(), walks = [];
      for (let p = 0; p < pairs; p++) {
        let ok = false;
        for (let t = 0; t < 40 && !ok; t++) {
          const free = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!used.has(x + "," + y)) free.push([x, y]);
          if (!free.length) break;
          const want = rand(3, n + 1), w = [pick(free)], inW = new Set([w[0].join()]);
          while (w.length < want) {
            const [x, y] = w[w.length - 1], nb = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !used.has(a + "," + b) && !inW.has(a + "," + b));
            if (!nb.length) break; const c = pick(nb); w.push(c); inW.add(c.join());
          }
          const [s, e] = [w[0], w[w.length - 1]];
          if (w.length >= 3 && Math.abs(s[0] - e[0]) + Math.abs(s[1] - e[1]) >= 2) { ok = true; walks.push(w); for (const c of w) used.add(c.join()); }
        }
        if (!ok) break;
      }
      if (walks.length === pairs) return { n, walks };
    }
    return generate(Math.max(1, lv - 1));
  }

  function start(stage, lv, api, op) {   // op: "add" | "sub" | "mul" | "div" | "frac" (📚 topic view), otherwise mixed by level
    const { n, walks } = generate(lv), keys = new Set(), twins = [], gen = () => op ? OP[op](lv) : TW[lv]();
    for (let guard = 0; twins.length < walks.length; guard++) { const t = guard < 300 ? gen() : TW[lv](); if (!keys.has(String(t[2]))) { keys.add(String(t[2])); twins.push(t); } }
    const ends = new Map();     // "x,y" -> { pair, side }
    walks.forEach((w, p) => { const flip = Math.random() < 0.5; ends.set(w[0].join(), { pair: p, side: flip ? 1 : 0 }); ends.set(w[w.length - 1].join(), { pair: p, side: flip ? 0 : 1 }); });
    const paths = walks.map(() => null), done = walks.map(() => false);
    let drag = null, tries = 0, finished = false;
    const CS = 100, svg = sv("svg", { class: "board pipes-board", viewBox: `0 0 ${n * CS} ${n * CS}` });
    stage.append(el("div", { class: "question" }, L("🐙 Join each pair of math twins with a pipe!", "🐙 Verbinde jedes Paar Rechen-Zwillinge mit einem Rohr!")), el("div", { class: "row" }, el("div", { class: "board-wrap" }, svg)),
      el("div", { class: "row" }, el("button", { class: "small-btn", onclick: reset }, L("🔄 Clear pipes", "🔄 Rohre löschen"))));
    api.say(lv <= 2 ? L("Find two bubbles with the same value and drag a pipe between them. Pipes can't cross!", "Finde zwei Blasen mit demselben Wert und zieh ein Rohr dazwischen. Rohre dürfen sich nicht kreuzen!") : L("Twins look different but are worth the same. Drag pipes — no crossing!", "Zwillinge sehen verschieden aus, sind aber gleich viel wert. Zieh Rohre — ohne Kreuzungen!"));

    const occupied = (x, y, except) => { for (let p = 0; p < paths.length; p++) if (p !== except && paths[p] && paths[p].some(c => c[0] === x && c[1] === y)) return true; return false; };
    function draw() {
      svg.innerHTML = "";
      sv("rect", { x: 0, y: 0, width: n * CS, height: n * CS, rx: 18, fill: "#0b4f6c" }, svg);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) sv("rect", { x: x * CS + 3, y: y * CS + 3, width: CS - 6, height: CS - 6, rx: 12, fill: "#13698e" }, svg);
      paths.forEach((pth, p) => { if (!pth || pth.length < 2) return;
        sv("polyline", { points: pth.map(([x, y]) => `${x * CS + CS / 2},${y * CS + CS / 2}`).join(" "), fill: "none", stroke: COLS[p], "stroke-width": done[p] ? 30 : 24, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: done[p] ? 1 : 0.8 }, svg); });
      for (const [k, e] of ends) {
        const [x, y] = k.split(",").map(Number), lab = twins[e.pair][e.side], g = sv("g", {}, svg), on = paths[e.pair] && (done[e.pair] || (drag && drag.pair === e.pair && paths[e.pair][0].join() === k));   // only the start bubble glows — never give away the twin
        sv("circle", { cx: x * CS + CS / 2, cy: y * CS + CS / 2, r: CS * 0.44, fill: done[e.pair] ? COLS[e.pair] : "#fffde7", stroke: on ? COLS[e.pair] : "#ffffff", "stroke-width": 6 }, g);
        const fs = lab.length <= 2 ? 40 : lab.length <= 4 ? 30 : lab.length <= 6 ? 23 : 19;
        svText(g, x * CS + CS / 2, y * CS + CS / 2 + fs * 0.35, lab, { "font-size": fs, "font-weight": 800, fill: done[e.pair] ? "#fff" : "#263238" });
      }
    }
    function cellAt(ev) { const r = svg.getBoundingClientRect(); const x = Math.floor((ev.clientX - r.left) / r.width * n), y = Math.floor((ev.clientY - r.top) / r.height * n); return x >= 0 && y >= 0 && x < n && y < n ? [x, y] : null; }
    function down(ev) {
      if (finished) return; const c = cellAt(ev); if (!c) return; const e = ends.get(c.join());
      if (e) { paths[e.pair] = [c]; done[e.pair] = false; drag = { pair: e.pair }; sfx.click(); svg.setPointerCapture(ev.pointerId); draw(); return; }
      for (let p = 0; p < paths.length; p++) { const pth = paths[p]; if (!done[p] && pth && pth.length) { const h = pth[pth.length - 1]; if (h[0] === c[0] && h[1] === c[1]) { drag = { pair: p }; svg.setPointerCapture(ev.pointerId); return; } } }
    }
    function stepTo(p, c) {
      const pth = paths[p], h = pth[pth.length - 1], dx = Math.sign(c[0] - h[0]), dy = Math.sign(c[1] - h[1]);
      const nx = dx ? [h[0] + dx, h[1]] : [h[0], h[1] + dy];                    // one cell at a time, horizontal first
      if (pth.length > 1 && pth[pth.length - 2].join() === nx.join()) { pth.pop(); return true; }   // backing up
      if (pth.some(q => q.join() === nx.join())) return false;
      const e = ends.get(nx.join());
      if (e) {
        if (e.pair === p) { pth.push(nx); done[p] = true; drag = null; sfx.good(); checkWin(); return false; }
        tries++; sfx.soft(); const a = twins[p], b = twins[e.pair];
        api.say(L(`Hmm — "${a[0]}" and "${b[e.side]}" aren't twins. ${typeof a[2] === "number" ? `"${a[0]}" is worth ${a[2]}.` : "Look at the pieces of the pizza!"}`, `Hmm — „${a[0]}“ und „${b[e.side]}“ sind keine Zwillinge. ${typeof a[2] === "number" ? `„${a[0]}“ ist ${a[2]} wert.` : "Schau dir die Pizzastücke an!"}`));
        return false;
      }
      if (occupied(nx[0], nx[1], p)) { return false; }
      pth.push(nx); return true;
    }
    function move(ev) {
      if (!drag) return; const c = cellAt(ev); if (!c) return; const p = drag.pair;
      let guard = 0; while (drag && guard++ < 12) { const h = paths[p][paths[p].length - 1]; if (h[0] === c[0] && h[1] === c[1]) break; if (!stepTo(p, c)) break; }
      draw();
    }
    function up() { drag = null; draw(); }
    function reset() { if (finished) return; sfx.click(); paths.fill(null); done.fill(false); drag = null; draw(); }
    function checkWin() {
      if (!done.every(Boolean)) { api.say(pick(L(["Connected! 🐙", "Twins found!", "Nice pipe!"], ["Verbunden! 🐙", "Zwillinge gefunden!", "Tolles Rohr!"]))); return; }
      finished = true; draw(); const stars = tries === 0 ? 3 : tries <= 2 ? 2 : 1;
      api.later(700, () => api.finish(stars, twins.map(t => `${t[0]} = ${t[1]}`).join("  |  ")));
    }
    svg.addEventListener("pointerdown", down); svg.addEventListener("pointermove", move); svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
    draw();
    // solve(): replays the generated walks (tests)
    return { twins, walks, n, async solve() { reset(); walks.forEach((w, p) => { paths[p] = w.slice(); done[p] = true; }); checkWin(); } };
  }
  STATIONS.pipes = { id: "pipes", get name() { return L("Octopus Pipes", "Kraken-Rohre"); }, emoji: "🐙", get blurb() { return L("join math twins", "Rechen-Zwillinge verbinden"); }, x: 36, y: 81, start };
})();
