"use strict";
// ⚖️ Seesaw Park — the simplest physics: balance. Tap an animal in the tray, then tap a peg on the right side.
// The seesaw tilts live (weight × distance on each side), so the child SEES too heavy / too light — no red X.
// L1 same animal, same spot · L2 two light ones = one heavy, or the first lever with doubles (2 kg on 4 = 4 kg on 2) · L3 distance matters (lever: 4 × 3 = 6 × 2)
// L4 two animals on the left · L5 a mystery box: balance it, then work out how heavy it is.
(function () {
  const ANIMAL = { 1: "🐭", 2: "🐱", 3: "🐶", 4: "🐷", 5: "🐼", 6: "🦁", 8: "🐘" }, WS = [1, 2, 3, 4, 5, 6, 8];
  const torque = list => list.reduce((s, [w, d]) => s + w * d, 0);
  function gen(lv) {
    for (let t = 0; t < 500; t++) {
      let left, sol;
      if (lv === 1) { const w = pick([1, 2, 3, 4, 5]), d = rand(1, 5); left = [[w, d]]; sol = [[w, d]]; }
      if (lv === 2 && Math.random() < 0.5) { const w = pick([1, 2, 4]), d = pick([2, 4]), o = [[2 * w, d / 2], [w / 2, 2 * d]].filter(([w2, d2]) => ANIMAL[w2] && d2 >= 1 && d2 <= 5 && w2 % 1 === 0); if (!o.length) continue; left = [[w, d]]; sol = [pick(o)]; }   // first lever: double the weight, half the distance
      else if (lv === 2) { const a = pick([1, 2, 3, 4]), b = pick([1, 2, 3, 4]), d = rand(1, 5); if (!ANIMAL[a + b]) continue; left = [[a + b, d]]; sol = [[a, d], [b, d]]; }
      if (lv === 3) { const w = pick(WS), d = rand(1, 5), opts = []; for (const w2 of WS) for (let d2 = 1; d2 <= 5; d2++) if (w2 !== w && w2 * d2 === w * d) opts.push([w2, d2]); if (!opts.length) continue; left = [[w, d]]; sol = [pick(opts)]; }
      if (lv >= 4) { sol = [[pick(WS), rand(1, 5)]]; if (Math.random() < 0.5) sol.push([pick(WS.slice(0, 4)), rand(1, 5)]); const T = torque(sol);
        if (lv === 4) { const pairs = []; for (const a of WS) for (let da = 1; da <= 5; da++) for (const b of WS) for (let db = da + 1; db <= 5; db++) if (a * da + b * db === T) pairs.push([[a, da], [b, db]]); if (!pairs.length) continue; left = pick(pairs); }
        else { const ds = [1, 2, 3, 4, 5].filter(d => T % d === 0 && T / d >= 2 && T / d <= 30 && d > 1); if (!ds.length) continue; const d = pick(ds); left = [[-(T / d), d]]; } }   // negative weight = mystery box
      const tray = sol.map(s => s[0]); for (let i = 0; i < (lv === 1 ? 2 : 3); i++) tray.push(pick(WS.slice(0, lv <= 2 ? 5 : 7)));
      return { left, sol, tray: tray.sort((a, b) => a - b) };
    }
    return gen(1);
  }

  function start(stage, lv, api) {
    const G = gen(lv), box = G.left[0][0] < 0 ? -G.left[0][0] : 0, Tl = torque(G.left.map(([w, d]) => [Math.abs(w), d])), opt = G.sol.length;
    const tray = G.tray.map((w, i) => ({ w, i, peg: 0 })); let sel = null, moves = 0, done = false, tries = 0, kp = null;
    const svg = sv("svg", { class: "board seesaw-board", viewBox: "0 0 1000 430" }), trayEl = el("div", { class: "cards tray" }), info = el("div", { class: "hop-info" }), side = el("div", { class: "side" });
    stage.append(el("div", { class: "question" }, box ? L("📦 Balance the mystery box — then say how heavy it is!", "📦 Bring die Wippe mit der Geheimkiste ins Gleichgewicht — und sag, wie schwer sie ist!") : L("⚖️ Make the seesaw balance!", "⚖️ Bring die Wippe ins Gleichgewicht!")),
      el("div", { class: "row" }, el("div", { class: "board-wrap seesaw-wrap" }, svg), side), trayEl, info);
    api.say(lv === 1 ? L("Tap an animal, then tap a spot on the RIGHT side.", "Tipp ein Tier an, dann einen Platz auf der RECHTEN Seite.") : lv === 3 || (lv === 2 && G.sol.length === 1) ? L("Hmm, no animal as heavy as that one… but sitting further out makes you count more!", "Hmm, kein Tier ist so schwer wie das da… aber wer weiter außen sitzt, zählt mehr!") : L("Tap an animal, then a spot on the right side. Watch the seesaw!", "Tipp ein Tier an, dann einen Platz rechts. Schau auf die Wippe!"));
    const X = (side, d) => 500 + side * d * 86;
    function draw() {
      svg.innerHTML = ""; const Tr = tray.reduce((s, a) => s + (a.peg ? a.w * a.peg : 0), 0), diff = Tl - Tr, ang = diff === 0 ? 0 : -Math.sign(diff) * Math.min(12, 4 + Math.abs(diff) * 0.8);   // even a small difference tilts visibly
      sv("rect", { x: 0, y: 0, width: 1000, height: 430, rx: 24, fill: "#e1f5fe" }, svg); sv("rect", { x: 0, y: 380, width: 1000, height: 50, fill: "#9ccc65" }, svg);
      sv("polygon", { points: "500,300 450,385 550,385", fill: "#8d6e63", stroke: "#5d4037", "stroke-width": 4 }, svg);
      const g = sv("g", { class: "plank", style: `transform: rotate(${ang}deg); transform-origin: 500px 300px` }, svg);
      sv("rect", { x: 40, y: 290, width: 920, height: 20, rx: 8, fill: "#ffb74d", stroke: "#e65100", "stroke-width": 4 }, g);
      for (const sd of [-1, 1]) for (let d = 1; d <= 5; d++) {
        const x = X(sd, d); sv("circle", { cx: x, cy: 300, r: 6, fill: "#5d4037" }, g); svText(g, x, 335, d, { "font-size": 20, "font-weight": 800, fill: "#5d4037" });
        if (sd === 1) { const hit = sv("rect", { x: x - 40, y: 80, width: 80, height: 240, class: "peg-hit" + (sel ? " armed" : "") }, g); hit.addEventListener("click", () => place(d)); }
      }
      const stack = (x, list) => list.forEach((a, k) => { const y = 280 - k * 62;
        const t = svText(g, x, y, a.box ? "📦" : ANIMAL[a.w], { "font-size": 54, class: a.click ? "seat" : "" });
        svText(g, x + 30, y - 36, a.box ? (done ? box : "?") : a.w, { "font-size": 20, "font-weight": 800, fill: "#fff", stroke: "#333", "stroke-width": 4, "paint-order": "stroke" });
        if (a.click) t.addEventListener("click", a.click); });
      const byPeg = {}; for (const [w, d] of G.left) (byPeg[-d] = byPeg[-d] || []).push(w < 0 ? { box: true } : { w });
      for (const a of tray) if (a.peg) (byPeg[a.peg] = byPeg[a.peg] || []).push({ w: a.w, click: () => lift(a) });
      for (const k in byPeg) stack(X(Math.sign(k), Math.abs(k)), byPeg[k]);
      const bal = diff === 0 && tray.some(a => a.peg);
      svText(svg, 500, 50, bal ? L("⚖️ Balanced!", "⚖️ Im Gleichgewicht!") : diff > 0 ? L("⬅️ left side is heavier", "⬅️ links ist schwerer") : diff < 0 ? L("right side is heavier ➡️", "rechts ist schwerer ➡️") : "", { "font-size": 26, "font-weight": 800, fill: bal ? "#2e7d32" : "#5d4037" });
      trayEl.innerHTML = "";
      for (const a of tray) if (!a.peg) trayEl.append(el("button", { class: "card-btn animal" + (sel === a ? " sel" : ""), onclick: () => { sfx.click(); sel = sel === a ? null : a; draw(); } }, `${ANIMAL[a.w]} ${a.w}`));
      return bal;
    }
    function place(d) {
      if (!sel || done) return; sel.peg = d; sel = null; moves++; sfx.hop(); const bal = draw();
      if (bal) win(); else if (moves === opt + 3 && lv >= 3) api.say(L(`Tip: each animal counts weight × spot number. The left side counts ${box ? "?" : Tl}.`, `Tipp: Jedes Tier zählt Gewicht × Platznummer. Die linke Seite zählt ${box ? "?" : Tl}.`));
    }
    function lift(a) { if (done) return; sfx.click(); a.peg = 0; draw(); }
    function win() {
      done = true; sfx.good(); const stars = moves <= opt ? 3 : moves <= opt + 2 ? 2 : 1;
      const sum = tray.filter(a => a.peg).map(a => `${a.w}×${a.peg}`).join(" + "), Tr = tray.reduce((s, a) => s + (a.peg ? a.w * a.peg : 0), 0);
      if (!box) { setText(info, `${G.left.map(([w, d]) => `${w}×${d}`).join(" + ")} = ${sum} = ${Tl}`); draw(); api.later(900, () => api.finish(stars, L(`Balanced! Left ${Tl} = right ${Tr}. ${moves <= opt ? "⚡ Perfect first try!" : ""}`, `Im Gleichgewicht! Links ${Tl} = rechts ${Tr}. ${moves <= opt ? "⚡ Perfekt beim ersten Versuch!" : ""}`))); return; }
      const d = G.left[0][1]; setText(info, L(`Right side: ${sum} = ${Tr}`, `Rechte Seite: ${sum} = ${Tr}`)); api.say(L(`Balanced! The box sits on spot ${d}. Box × ${d} = ${Tr}… so how heavy is the box?`, `Im Gleichgewicht! Die Kiste sitzt auf Platz ${d}. Kiste × ${d} = ${Tr}… wie schwer ist also die Kiste?`));
      kp = keypad(side, { label: L("The box weighs:", "Die Kiste wiegt:"), onEnter: v => { if (v === box) { kp.lock(); sfx.good(); draw(); api.later(800, () => api.finish(Math.max(1, stars - Math.min(tries, 1)), L(`? × ${d} = ${Tr}, so the box weighs ${box}!`, `? × ${d} = ${Tr}, also wiegt die Kiste ${box}!`))); }
        else { tries++; kp.shake(); sfx.soft(); api.say(L(`? × ${d} = ${Tr}. Which number times ${d} makes ${Tr}?`, `? × ${d} = ${Tr}. Welche Zahl mal ${d} ergibt ${Tr}?`)); } } });
    }
    draw();
    return { async solve() { for (const a of tray) a.peg = 0; for (const [w, d] of G.sol) { sel = tray.find(a => a.w === w && !a.peg); place(d); await wait(100); } if (kp) kp.enter(box); } };
  }
  STATIONS.seesaw = { id: "seesaw", get name() { return L("Seesaw Park", "Wippen-Park"); }, emoji: "⚖️", get blurb() { return L("balance & weigh", "ausbalancieren & wiegen"); }, x: 20, y: 37, start };
})();
