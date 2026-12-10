"use strict";
// 🎯 Paintball Lake — measuring shapes you can't count.
// AREA (Monte Carlo): throw random paintballs at a field of known size; the share that lands in the lake × field area
// ≈ lake area. A chart shows the estimate settling as throws grow 1 → 10 → 100 → 1000; the real area is revealed at the end.
// PERIMETER (ruler walk, level 4+): walk a 4 m, 2 m, 1 m stick around the shore. For a smooth lake the answers settle;
// for a jagged coastline (level 5) they keep growing — the coastline paradox.
(function () {
  // friendly fields first: 100 m² (% = m²), then 200 / 50 m²; odd sizes like 13 × 9 only from level 4
  function field(lv) { if (lv === 1) return [10, 10]; if (lv === 2) return pick([[10, 10], [20, 10]]); if (lv === 3) return pick([[20, 10], [10, 5], [20, 5]]); return [rand(8, 14), rand(6, 10)]; }
  function blob(W, H, jag) {
    const cx = W / 2, cy = H / 2, rx = W * 0.35, ry = H * 0.35, ph = [0, 0, 0].map(() => Math.random() * 6.283), a = [0.16, 0.1, 0.06];
    const f = t => 1 + a[0] * Math.sin(2 * t + ph[0]) + a[1] * Math.sin(3 * t + ph[1]) + a[2] * Math.sin(5 * t + ph[2]);
    let pts = []; const n = jag ? 24 : 720;
    for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI; pts.push([cx + rx * f(t) * Math.cos(t), cy + ry * f(t) * Math.sin(t)]); }
    if (jag) for (let k = 0; k < 5; k++) {                       // midpoint displacement → wiggly at every scale
      const np = [];
      for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), d = (Math.random() * 2 - 1) * 0.3 * len;
        np.push(p, [Math.min(W - 0.2, Math.max(0.2, (p[0] + q[0]) / 2 - dy / len * d)), Math.min(H - 0.2, Math.max(0.2, (p[1] + q[1]) / 2 + dx / len * d))]); }
      pts = np;
    }
    return pts;
  }
  const polyArea = p => Math.abs(p.reduce((s, [x, y], i) => { const [x2, y2] = p[(i + 1) % p.length]; return s + x * y2 - x2 * y; }, 0)) / 2;
  const polyLen = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0);
  function inside(p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // walk a stick of length L around the closed outline: each step lands on the shore exactly L away (as the crow flies)
  function rulerWalk(pts, SL) {
    const P = [...pts, pts[0]], chain = [P[0]]; let cur = P[0], a = P[0], i = 0, steps = 0;
    outer: while (steps < 5000) {
      while (i < P.length - 1) {
        const b = P[i + 1];
        if (dist(cur, b) >= SL) { let lo = 0, hi = 1; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (dist(cur, lerp(a, b, m)) < SL) lo = m; else hi = m; }
          cur = a = lerp(a, b, hi); chain.push(cur); steps++; continue outer; }
        i++; a = P[i];
      }
      break;
    }
    const rest = dist(cur, P[0]); chain.push(P[0]);
    return { steps, rest, chain, total: steps * SL + rest };
  }
  function fieldSvg(W, H, s, pad, shape, coast) {
    const svg = sv("svg", { class: "board", viewBox: `0 0 ${W * s + 2 * pad} ${H * s + 2 * pad}` });
    sv("rect", { x: pad, y: pad, width: W * s, height: H * s, fill: coast ? "#29b6f6" : "#8bc34a", stroke: "#33691e", "stroke-width": 3 }, svg);
    for (let x = 1; x < W; x++) sv("line", { x1: pad + x * s, y1: pad, x2: pad + x * s, y2: pad + H * s, stroke: "#ffffff40" }, svg);
    for (let y = 1; y < H; y++) sv("line", { x1: pad, y1: pad + y * s, x2: pad + W * s, y2: pad + y * s, stroke: "#ffffff40" }, svg);
    const shapeEl = sv("path", { d: "M" + shape.map(([x, y]) => `${(pad + x * s).toFixed(1)} ${(pad + y * s).toFixed(1)}`).join(" L") + " Z",
      fill: coast ? "#ffe0a3" : "#4fc3f7", stroke: coast ? "#a1887f" : "#0277bd", "stroke-width": 3 }, svg);
    svText(svg, pad + W * s / 2, pad - 6, `${W} m`, { "font-size": 18, "font-weight": 800 });
    svText(svg, pad - 8, pad + H * s / 2, `${H} m`, { "font-size": 18, "font-weight": 800, "text-anchor": "end" });
    return { svg, shapeEl };
  }

  function start(stage, lv, api) { return lv >= 4 && Math.random() < (lv === 5 ? 0.5 : 0.4) ? ruler(stage, lv, api) : darts(stage, lv, api); }

  // ---------- area by paintballs ----------
  function darts(stage, lv, api) {
    const [W, H] = field(lv), A = W * H, lake = blob(W, H, false), exact = polyArea(lake), s = Math.min(560 / W, 380 / H), pad = 48;
    let N = 0, k = 0, tries = 0, busy = false, done = false, phase = lv >= 3 ? "field" : "darts"; const hist = [], mile = {};
    const { svg, shapeEl } = fieldSvg(W, H, s, pad, lake, false), dotsG = sv("g", {}, svg);
    const info = el("div", { class: "hop-info" }, L(`The field is ${W} m × ${H} m`, `Das Feld ist ${W} m × ${H} m`) + (phase === "field" ? L(" — how big is it?", " — wie groß ist es?") : ` = ${A} m²`));
    const stats = el("div", { class: "lab-stats" }), chart = sv("svg", { class: "chart", viewBox: "0 0 300 170" }), btns = el("div", { class: "cards" });
    for (const n of [1, 10, 100, 1000]) btns.append(el("button", { class: "card-btn fwd", onclick: () => shoot(n) }, `🎯 ${n}`));
    const side = el("div", { class: "side" }), lab = el("div", { class: "side lab" }, stats, chart, btns);   // board | lab (stats, chart, 🎯 buttons) | keypad: fits one screen
    stage.append(el("div", { class: "question" }, L("🎯 How big is the lake?", "🎯 Wie groß ist der See?")), info, el("div", { class: "row lake-row" }, el("div", { class: "board-wrap" }, svg), lab, side));
    const kp = keypad(side, { label: phase === "field" ? L("Field area (m²) =", "Fläche vom Feld (m²) =") : L("Lake ≈ ? m²", "See ≈ ? m²"), onEnter: check });
    api.say(phase === "field" ? L(`First, the whole field: ${W} m × ${H} m = ?`, `Zuerst das ganze Feld: ${W} m × ${H} m = ?`) : L("You can't count the squares in a wobbly lake… so throw paintballs at random! Blue splash = lake.", "In einem wackeligen See kann man keine Kästchen zählen… also wirf Farbkugeln, einfach zufällig! Blauer Klecks = See."));

    function update() {
      const pct = N ? k / N * 100 : 0;
      stats.innerHTML = ""; stats.append(el("div", {}, L(`🎯 Paintballs: ${N}`, `🎯 Farbkugeln: ${N}`)), el("div", {}, L(`💧 In the lake: ${k}`, `💧 Im See: ${k}`)), el("div", {}, N ? L(`= ${k} out of ${N} (${pct.toFixed(1)}%)`, `= ${k} von ${N} (${pct.toFixed(1)} %)`) : ""));
    }
    function drawChart(showTrue) {
      chart.innerHTML = ""; const X = n => 34 + Math.log10(Math.max(1, n)) / Math.log10(5000) * 256, Y = p => 150 - p * 140;
      sv("rect", { x: 0, y: 0, width: 300, height: 170, rx: 12, fill: "#fff" }, chart);
      sv("line", { x1: 34, y1: 150, x2: 292, y2: 150, stroke: "#999" }, chart); sv("line", { x1: 34, y1: 10, x2: 34, y2: 150, stroke: "#999" }, chart);
      for (const n of [1, 10, 100, 1000]) svText(chart, X(n), 165, n, { "font-size": 11, fill: "#666" });
      for (const p of [0, 0.5, 1]) svText(chart, 30, Y(p) + 4, `${p * 100}%`, { "font-size": 10, fill: "#666", "text-anchor": "end" });
      svText(chart, 160, 22, L("% of paintballs in the lake", "% der Farbkugeln im See"), { "font-size": 11, fill: "#666" });
      if (showTrue) { sv("line", { x1: 34, y1: Y(exact / A), x2: 292, y2: Y(exact / A), stroke: "#2e7d32", "stroke-width": 2, "stroke-dasharray": "6 4" }, chart); svText(chart, 290, Y(exact / A) - 5, L("real lake", "echter See"), { "font-size": 11, fill: "#2e7d32", "text-anchor": "end" }); }
      if (hist.length) { sv("polyline", { points: hist.map(([n, p]) => `${X(n)},${Y(p)}`).join(" "), fill: "none", stroke: "#0d47a1", "stroke-width": 2.5 }, chart);
        for (const [n, p] of hist) sv("circle", { cx: X(n), cy: Y(p), r: 3.5, fill: "#0d47a1" }, chart); }
    }
    function shoot(n) {
      if (busy || done) return;
      if (phase === "field") { api.say(L(`First work out the field: ${W} × ${H}.`, `Rechne zuerst das Feld aus: ${W} × ${H}.`)); return; }
      if (N >= 5000) { api.say(L("That's plenty of paint! Now type your answer.", "Das ist genug Farbe! Tipp jetzt deine Antwort ein.")); return; }
      n = Math.min(n, 5000 - N); busy = true; let left = n; const per = Math.max(1, Math.ceil(n / 25)); if (n <= 10) sfx.splash(); else sfx.coin();
      const tick = () => {
        if (!api.live()) return; const m = Math.min(per, left);
        for (let i = 0; i < m; i++) {
          const x = Math.random() * W, y = Math.random() * H, inn = inside(lake, x, y); N++; if (inn) k++;
          sv("circle", { cx: pad + x * s, cy: pad + y * s, r: n <= 10 ? 7 : n <= 100 ? 4 : 2.5, fill: inn ? "#0d47a1" : "#ff7043", opacity: 0.85 }, dotsG);
          if ([10, 100, 1000, 5000].includes(N)) mile[N] = k / N;
        }
        left -= m; update();
        if (left > 0) requestAnimationFrame(tick);
        else { busy = false; hist.push([N, k / N]); drawChart(false);
          if (N >= 100 && N - n < 100) api.say(lv === 1 && N === 100 ? L(`${k} of 100 paintballs landed in the lake. The field is 100 m²… so the lake is about…?`, `${k} von 100 Farbkugeln sind im See gelandet. Das Feld ist 100 m² groß… also ist der See ungefähr…?`) : L("Good data! Throw more for a better guess, or type your answer.", "Gute Daten! Wirf mehr für eine bessere Schätzung, oder tipp deine Antwort ein."));
          if (N >= 1000 && N - n < 1000) api.say(L("1000 paintballs — real scientist level! ⚡", "1000 Farbkugeln — wie ein echter Forscher! ⚡")); }
      };
      requestAnimationFrame(tick);
    }
    function check(v) {
      if (done) return;
      if (phase === "field") {
        if (v === A) { phase = "darts"; kp.clear(); kp.setLabel(L("Lake ≈ ? m²", "See ≈ ? m²")); setText(info, L(`The field is ${W} m × ${H} m = ${A} m²`, `Das Feld ist ${W} m × ${H} m = ${A} m²`)); sfx.good(); api.say(L("Now throw paintballs! More throws = better guess. 1000 for a ⚡ star!", "Jetzt wirf Farbkugeln! Mehr Würfe = bessere Schätzung. 1000 für einen ⚡-Stern!")); }
        else { tries++; kp.shake(); sfx.soft(); api.say(L(`${W} rows of ${H} squares — ${W} × ${H}!`, `${W} Reihen mit je ${H} Kästchen — ${W} × ${H}!`)); }
        return;
      }
      if (N < 100) { kp.shake(); api.say(L("Throw at least 100 paintballs first!", "Wirf zuerst mindestens 100 Farbkugeln!")); return; }
      const est = k / N * A;
      if (Math.abs(v - est) <= Math.max(1, est * 0.05) || Math.abs(v - exact) <= Math.max(1, exact * 0.05)) {
        done = true; kp.lock(); btns.querySelectorAll("button").forEach(b => b.disabled = true); drawChart(true); shapeEl.setAttribute("stroke", "#ffd600"); shapeEl.setAttribute("stroke-width", 6); sfx.good();
        const stars = tries === 0 ? (N >= 1000 || lv === 1 ? 3 : 2) : tries === 1 ? 2 : 1;
        const ms = [10, 100, 1000, 5000].filter(M => mile[M] != null).map(M => L(`${M} balls → ${Math.round(mile[M] * A)} m²`, `${M} Kugeln → ${Math.round(mile[M] * A)} m²`)).join(" · ");
        api.say(L(`The real lake is ${exact.toFixed(1)} m². See how the line gets closer with more paintballs?`, `Der echte See ist ${exact.toFixed(1)} m² groß. Siehst du, wie die Linie mit mehr Farbkugeln immer näher kommt?`));
        api.later(1800, () => api.finish(stars, L(`Your answer: ${v} m². Real lake: ${exact.toFixed(1)} m². ${ms}. ${N >= 1000 ? "⚡ Lots of data = close answer!" : "Throw 1000 next time for a ⚡ star!"}`, `Deine Antwort: ${v} m². Echter See: ${exact.toFixed(1)} m². ${ms}. ${N >= 1000 ? "⚡ Viele Daten = genaue Antwort!" : "Wirf nächstes Mal 1000 für einen ⚡-Stern!"}`)));
      } else { tries++; kp.shake(); sfx.soft(); const pct = Math.round(k / N * 100); api.say(L(`${k} of ${N} landed in the lake — about ${pct}% of them. ${pct}% of ${A} m² is…?`, `${k} von ${N} sind im See gelandet — ungefähr ${pct} %. ${pct} % von ${A} m² sind…?`)); }
    }
    update(); drawChart(false);
    return { exact, async solve() { if (phase === "field") kp.enter(A); shoot(1000); await wait(1500); kp.enter(Math.round(k / N * A)); } };
  }

  // ---------- perimeter by ruler walk ----------
  function ruler(stage, lv, api) {
    const coast = lv === 5 && Math.random() < 0.5, W = rand(10, 14), H = rand(8, 10), shape = blob(W, H, coast), real = polyLen(shape), s = Math.min(560 / W, 380 / H), pad = 48;
    const sticks = [4, 2, 1], extra = coast ? [0.5, 0.25, 0.1] : [0.5, 0.25];
    const { svg } = fieldSvg(W, H, s, pad, shape, coast), chainG = sv("g", {}, svg);
    const table = el("div", { class: "lab-table" });
    const walkBtn = el("button", { class: "big go", onclick: walk }, L("📏 Walk a 4 m stick around", "📏 Mit dem 4-m-Stock herumgehen")), side = el("div", { class: "side" }, walkBtn, table);
    stage.append(el("div", { class: "question" }, coast ? L("🏝️ How long is the coastline?", "🏝️ Wie lang ist die Küste?") : L("📏 How far is it around the lake?", "📏 Wie weit ist es einmal um den See?")), el("div", { class: "row" }, el("div", { class: "board-wrap" }, svg), side));
    const kp = keypad(side, { label: "", onEnter: check }); kp.lock();
    api.say(L("No squares to count on a curvy shore… so walk a stick around it, step by step!", "Am kurvigen Ufer gibt es keine Kästchen zum Zählen… also geh mit einem Stock Schritt für Schritt herum!"));
    let idx = 0, res = null, tries = 0, phase = "walk";
    function animate(r, ms) {
      return new Promise(done => { const n = r.chain.length; let i = 1; const dt = Math.max(8, ms / n);
        const tick = () => { if (!api.live()) return; chainG.innerHTML = "";
          sv("polyline", { points: r.chain.slice(0, i + 1).map(([x, y]) => `${pad + x * s},${pad + y * s}`).join(" "), fill: "none", stroke: "#d32f2f", "stroke-width": 3 }, chainG);
          if (n < 200) for (const [x, y] of r.chain.slice(0, i + 1)) sv("circle", { cx: pad + x * s, cy: pad + y * s, r: 4, fill: "#b71c1c" }, chainG);
          if (i++ < n - 1) setTimeout(tick, dt); else done(); };
        tick(); });
    }
    const row = (len, r) => table.append(el("div", {}, L(`📏 ${len} m stick: ${r.steps} steps + a last bit (${r.rest.toFixed(1)} m) ≈ `, `📏 ${len}-m-Stock: ${r.steps} Schritte + ein letztes Stück (${r.rest.toFixed(1)} m) ≈ `), el("b", {}, `${r.total.toFixed(1)} m`)));
    async function walk() {
      if (phase !== "walk") return; phase = "anim"; walkBtn.disabled = true; sfx.click();
      const len = sticks[idx]; res = rulerWalk(shape, len); await animate(res, 1400); if (!api.live()) return;
      phase = "ask"; kp.unlock(); kp.clear(); kp.setLabel(L(`${res.steps} steps × ${len} m =`, `${res.steps} Schritte × ${len} m =`)); api.say(L(`${res.steps} steps of ${len} m — how far is that?`, `${res.steps} Schritte mit je ${len} m — wie weit ist das?`));
    }
    async function check(v) {
      if (phase !== "ask") return; const len = sticks[idx];
      if (v !== res.steps * len) { tries++; kp.shake(); sfx.soft(); api.say(L(`${res.steps} steps, each ${len} m long: ${res.steps} × ${len}.`, `${res.steps} Schritte, jeder ${len} m lang: ${res.steps} × ${len}.`)); return; }
      sfx.good(); row(len, res); kp.lock(); kp.clear(); kp.setLabel(""); idx++;
      if (idx < sticks.length) { phase = "walk"; walkBtn.disabled = false; setText(walkBtn, L(`📏 Now a shorter ${sticks[idx]} m stick`, `📏 Jetzt ein kürzerer ${sticks[idx]}-m-Stock`)); api.say(L("Does a shorter stick change the answer? Try it!", "Ändert ein kürzerer Stock die Antwort? Probier es aus!")); return; }
      phase = "auto"; walkBtn.style.display = "none"; api.say(L("Now Pip measures with tiny sticks… watch!", "Jetzt misst Pip mit winzigen Stöcken… schau zu!"));
      for (const len2 of extra) { const r = rulerWalk(shape, len2); await animate(r, 700); if (!api.live()) return; row(len2, r); await wait(300); }
      const msg = coast ? L("It keeps GROWING! The closer you look, the more wiggles a coastline has — that's the coastline paradox. 🤯", "Es wird immer LÄNGER! Je genauer du hinschaust, desto mehr Zacken hat eine Küste — das ist das Küstenparadox. 🤯")
        : L(`The answers settle near ${real.toFixed(1)} m — that's the real distance around the lake!`, `Die Antworten pendeln sich bei ${real.toFixed(1)} m ein — das ist der echte Umfang vom See!`);
      api.say(msg); api.later(2500, () => api.finish(tries === 0 ? 3 : tries === 1 ? 2 : 1, msg));
    }
    return { coast, async solve() { for (let j = 0; j < 3; j++) { await walk(); await wait(50); kp.enter(res.steps * sticks[idx]); await wait(200); } } };
  }
  STATIONS.lake = { id: "lake", get name() { return L("Paintball Lake", "Farbklecks-See"); }, emoji: "🎯", get blurb() { return L("measure the wobbly lake", "den wackeligen See messen"); }, x: 48, y: 51, start, darts, ruler };   // darts/ruler exposed for tests
})();
