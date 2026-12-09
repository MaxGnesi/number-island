"use strict";
// 🍕 Pizza Shack — fractions. Choose how many slices to cut, tap slices onto the plate, serve.
// Equivalent fractions are welcome (6/8 for 3/4 → ⚡ "same amount!"); later levels add two orders on one plate.
// Wrong plate → two bars show "wanted" vs "on your plate", so the child sees more/less, no red X.
(function () {
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const LV = {
    1: () => ({ parts: [pick([[1, 2], [1, 4], [1, 3]])], cuts: [2, 3, 4] }),
    2: () => ({ parts: [pick([[2, 3], [3, 4], [1, 6], [5, 6], [3, 8], [1, 2]])], cuts: [3, 4, 6, 8] }),
    3: () => { const o = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]); return { parts: [o], cuts: [3, 4, 6, 8, 12].filter(c => c !== o[1]) }; },
    4: () => ({ parts: pick([[[1, 4], [1, 2]], [[1, 2], [1, 8]], [[1, 3], [1, 6]], [[1, 4], [3, 8]], [[2, 3], [1, 6]], [[1, 4], [1, 4]]]), cuts: [3, 4, 6, 8] }),
    5: () => ({ parts: pick([[[1, 3], [1, 4]], [[1, 2], [1, 3]], [[1, 6], [1, 4]], [[2, 3], [1, 4]], [[1, 2], [1, 12]], [[5, 12], [1, 3]]]), cuts: [6, 8, 12] }),
  };
  const FOLK = ["🐻", "🐱", "🐶", "🐰", "🦊", "🐼", "🐨", "🐯", "🐷", "🐵"];
  const frac = (a, b) => el("span", { class: "frac" }, el("span", {}, a), el("span", {}, b));

  function start(stage, lv, api) {
    const O = LV[lv](); let N = 0, D = 1;
    for (const [a, b] of O.parts) { N = N * b + a * D; D = D * b; } const g = gcd(N, D); N /= g; D /= g;   // target N/D, reduced
    const who = pick(FOLK), who2 = pick(FOLK.filter(f => f !== who));
    let cut = 0, sel = new Set(), tries = 0, done = false;
    const order = el("div", { class: "order" }, O.parts.length === 1 ? [who, L(" wants ", " möchte "), frac(...O.parts[0]), L(" of a pizza", " von einer Pizza")]
      : [who, L(" wants ", " möchte "), frac(...O.parts[0]), L(" and ", " und "), who2, L(" wants ", " möchte "), frac(...O.parts[1]), L(" — one plate for both!", " — ein Teller für beide!")]);
    const svg = sv("svg", { class: "board pizza-board", viewBox: "0 0 360 360" }), plate = el("div", { class: "plate-info" }), bars = el("div", { class: "bars" });
    const cutRow = el("div", { class: "cards" }); for (const c of O.cuts) cutRow.append(el("button", { class: "card-btn cut", onclick: () => setCut(c) }, L(`✂️ ${c} slices`, `✂️ ${c} Stücke`)));
    const serveBtn = el("button", { class: "big go", onclick: serve }, L("🍽️ Serve!", "🍽️ Servieren!"));
    stage.append(order, el("div", { class: "row" }, el("div", { class: "board-wrap" }, svg), el("div", { class: "side" }, plate, bars, serveBtn)), cutRow);
    api.say(lv === 3 ? L("Hmm, no knife for that size today — can you serve the same amount with different slices?", "Hmm, heute fehlt das Messer für diese Größe — kannst du gleich viel mit anderen Stücken servieren?") : L("Pick how many slices to cut, then tap slices to put them on the plate!", "Wähle, in wie viele Stücke du schneidest, und tipp Stücke auf den Teller!"));

    function draw() {
      svg.innerHTML = ""; const cx = 180, cy = 180, r = 150;
      if (!cut) { const w = sv("circle", { cx, cy, r, fill: "#ffd54f", stroke: "#d38b3a", "stroke-width": 10 }, svg); w.addEventListener("click", () => api.say(L("Cut it first! ✂️", "Erst schneiden! ✂️"))); }
      else for (let i = 0; i < cut; i++) {
        const a0 = -Math.PI / 2 + i * 2 * Math.PI / cut, a1 = a0 + 2 * Math.PI / cut, am = (a0 + a1) / 2, on = sel.has(i), off = on ? 14 : 0;
        const gx = Math.cos(am) * off, gy = Math.sin(am) * off, grp = sv("g", { transform: `translate(${gx},${gy})`, class: "slice" }, svg);
        const p = (a, rr) => `${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`;
        sv("path", { d: cut === 1 ? "" : `M${cx} ${cy} L${p(a0, r)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1, r)} Z`, fill: on ? "#ffca28" : "#ffe082", stroke: "#d38b3a", "stroke-width": 5 }, grp);
        for (const [rr, da] of [[0.62, 0], [0.38, 0.25]]) { const a = am + da * (a1 - a0) / 2; sv("circle", { cx: cx + Math.cos(a) * r * rr, cy: cy + Math.sin(a) * r * rr, r: Math.min(14, 90 / cut + 4), fill: on ? "#e53935" : "#c62828aa" }, grp); }
        grp.addEventListener("click", () => toggle(i));
      }
      plate.innerHTML = ""; plate.append(L("On the plate: ", "Auf dem Teller: "), cut ? frac(sel.size, cut) : "—");
    }
    function setCut(c) { if (done) return; sfx.click(); cut = c; sel = new Set(); bars.innerHTML = ""; draw(); }
    function toggle(i) { if (done) return; sfx.click(); sel.has(i) ? sel.delete(i) : sel.add(i); draw(); }
    function serve() {
      if (done) return;
      if (!cut) return api.say(L("Cut the pizza first! ✂️", "Schneide erst die Pizza! ✂️"));
      if (!sel.size) return api.say(L("Tap some slices to put them on the plate.", "Tipp ein paar Stücke an, um sie auf den Teller zu legen."));
      const want = N / D, have = sel.size / cut;
      if (sel.size * D === N * cut) {
        done = true; sfx.good(); const stars = tries === 0 ? 3 : tries === 1 ? 2 : 1;
        const sum = O.parts.length > 1 ? `${O.parts.map(p => p.join("/")).join(" + ")} = ${N}/${D}` : `${N}/${D}`;
        const note = cut !== D ? L(`⚡ Same amount! ${sum} = ${sel.size}/${cut}`, `⚡ Gleich viel! ${sum} = ${sel.size}/${cut}`) : L(`${sum} served — yum!`, `${sum} serviert — lecker!`);
        api.say(O.parts.length > 1 ? L(`${who} ${who2} love it!`, `${who} ${who2} finden es super!`) : L(`${who} loves it!`, `${who} findet es super!`)); api.later(800, () => api.finish(stars, note)); return;
      }
      tries++; sfx.soft();
      bars.innerHTML = ""; bars.append(el("div", { class: "bar" }, el("span", {}, L("wanted", "gewünscht")), el("i", { style: `width:${want * 100}%` })), el("div", { class: "bar mine" }, el("span", {}, L("your plate", "dein Teller")), el("i", { style: `width:${have * 100}%` })));
      api.say(have < want ? L(`${who}: "A bit more, please!"`, `${who}: „Ein bisschen mehr, bitte!“`) : L(`${who}: "Whoa, that's too much pizza!"`, `${who}: „Huch, das ist zu viel Pizza!“`));
    }
    draw();
    return { N, D, async solve() { const c = O.cuts.find(c => c % D === 0); setCut(c); for (let i = 0; i < c / D * N; i++) toggle(i); await wait(100); serve(); } };
  }
  STATIONS.pizza = { id: "pizza", get name() { return L("Pizza Shack", "Pizzabude"); }, emoji: "🍕", get blurb() { return L("slice fractions", "Brüche schneiden"); }, x: 57, y: 73, start };
})();
