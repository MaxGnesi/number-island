"use strict";
// ⚓ Treasure Dock — division as fair sharing + chunking. Tap "Give 10 to each" etc. to deal gems into k chests.
// Big deals first = fewer deals = more stars (that's partial quotients). Leftovers stay on the dock: the remainder.
// Gems are drawn base-10 style: a gold rod = 10, a dot = 1.
(function () {
  const LV = { 1: { n: [4, 12], k: [2, 3], rem: false, deals: [1, 2] }, 2: { n: [10, 30], k: [2, 5], rem: false, deals: [1, 2, 5] },
    3: { n: [20, 60], k: [2, 5], rem: true, deals: [1, 2, 5, 10] }, 4: { n: [40, 100], k: [3, 6], rem: true, deals: [1, 2, 5, 10, 20] },
    5: { n: [80, 200], k: [3, 9], rem: true, deals: [1, 2, 5, 10, 20, 50] } };
  const plan = (q, deals) => { const out = []; for (const d of deals.slice().sort((a, b) => b - a)) while (q >= d) { out.push(d); q -= d; } return out; };
  function gems(n) { const box = el("div", { class: "gemset" }); for (let i = 0; i < Math.floor(n / 10); i++) box.append(el("span", { class: "rod" })); for (let i = 0; i < n % 10; i++) box.append(el("span", { class: "gem" })); return box; }

  function start(stage, lv, api) {
    const C = LV[lv], k = rand(...C.k); let n;
    if (!C.rem) n = k * rand(Math.max(1, Math.ceil(C.n[0] / k)), Math.floor(C.n[1] / k)); else n = rand(Math.max(C.n[0], k * 3), C.n[1]);
    const q = Math.floor(n / k), rmd = n % k, opt = plan(q, C.deals);
    let pile = n, per = 0, deals = [], busy = false, phase = "deal", tries = 0, kp = null;
    const pileEl = el("div", { class: "pile" }), chestsEl = el("div", { class: "chests" }), logEl = el("div", { class: "hop-info" }), btns = el("div", { class: "cards" }), side = el("div", { class: "side" });
    const chests = []; for (let i = 0; i < k; i++) { const c = el("div", { class: "chest" }, el("div", { class: "lid" }), el("div", { class: "inside" })); chests.push(c); chestsEl.append(c); }
    for (const d of C.deals) btns.append(el("button", { class: "card-btn fwd", onclick: () => deal(d) }, L(`Give ${d} to each`, `Gib jedem ${d}`)));
    stage.style.position = "relative";
    stage.append(el("div", { class: "question" }, L(`Share ${n} gems fairly into ${k} chests`, `Verteil ${n} Edelsteine gerecht auf ${k} Truhen`)), el("div", { class: "row dock-row" }, el("div", { class: "dock-area" }, pileEl, chestsEl), side), btns, logEl);
    api.say(lv === 1 ? L("Every chest must get the same. Tap a button to deal!", "Jede Truhe muss gleich viel bekommen. Tipp auf einen Knopf zum Verteilen!") : L("Deal big handfuls first — fewer deals, more stars!", "Verteil zuerst große Handvoll — weniger Runden, mehr Sterne!"));

    function render() {
      pileEl.innerHTML = ""; pileEl.append(el("div", { class: "pile-n" }, L(`💎 ${pile} on the dock`, `💎 ${pile} auf dem Steg`)), gems(pile));
      for (const c of chests) { const ins = c.querySelector(".inside"); ins.innerHTML = ""; ins.append(gems(per)); }
      setText(logEl, deals.length ? L(`Each chest got: ${deals.join(" + ")}`, `Jede Truhe bekam: ${deals.join(" + ")}`) : "");
    }
    function deal(d) {
      if (busy || phase !== "deal") return;
      if (pile < d * k) { sfx.soft(); shake(pileEl); api.say(L(`Giving ${d} to each of ${k} chests needs ${d * k} gems — only ${pile} left!`, `${d} für jede der ${k} Truhen braucht ${d * k} Edelsteine — es sind nur noch ${pile} da!`)); return; }
      busy = true; pile -= d * k; per += d; deals.push(d); sfx.coin();
      const sr = stage.getBoundingClientRect(), pr = pileEl.getBoundingClientRect();
      for (const c of chests) {
        const cr = c.getBoundingClientRect(), f = el("div", { class: "flyer" }, `+${d}💎`);
        f.style.left = pr.left - sr.left + pr.width / 2 + "px"; f.style.top = pr.top - sr.top + 20 + "px"; stage.append(f);
        requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${cr.left - pr.left - pr.width / 2 + cr.width / 2 - 20}px, ${cr.top - pr.top}px)`; f.style.opacity = "0.2"; }));
        setTimeout(() => f.remove(), 500);
      }
      api.later(480, () => { busy = false; render(); if (pile < k) endDeal(); });
    }
    function endDeal() {
      phase = "ask"; btns.querySelectorAll("button").forEach(b => b.disabled = true);
      api.say(rmd ? L(`${pl(rmd, "gem", "gems")} can't be shared fairly — that's the remainder! Now: how many in each chest?`, `${pl(rmd, "", "", "Edelstein kann", "Edelsteine können")} nicht gerecht verteilt werden — das ist der Rest! Und jetzt: Wie viele sind in jeder Truhe?`) : L("All shared, nothing left over! How many gems are in each chest?", "Alles verteilt, nichts übrig! Wie viele Edelsteine sind in jeder Truhe?"));
      kp = keypad(side, { label: L("Gems in each chest:", "Edelsteine pro Truhe:"), onEnter: v => {
        if (v === q) {
          kp.lock(); sfx.good(); let stars = 3; if (deals.length > opt.length + 1) stars--; if (tries) stars--;
          const how = deals.length <= opt.length ? L("⚡ Big smart deals!", "⚡ Groß und schlau verteilt!") : L(`Pip's way: ${opt.join(" + ")} (${pl(opt.length, "deal", "deals")}).`, `Pips Weg: ${opt.join(" + ")} (${pl(opt.length, "", "", "Runde", "Runden")}).`);
          api.later(700, () => api.finish(stars, `${n} ÷ ${k} = ${q}${rmd ? L(` remainder ${rmd}`, ` Rest ${rmd}`) : ""}. ${how}`));
        } else { tries++; kp.shake(); sfx.soft(); api.say(L(`Add up what each chest got: ${deals.join(" + ")}`, `Rechne zusammen, was jede Truhe bekam: ${deals.join(" + ")}`)); }
      } });
    }
    render();
    return { n, k, q, async solve() { for (const d of opt) { deal(d); await wait(560); } await wait(100); if (kp) kp.enter(q); } };
  }
  STATIONS.dock = { id: "dock", get name() { return L("Treasure Dock", "Schatzsteg"); }, emoji: "⚓", get blurb() { return L("share & divide", "Teilen & Verteilen"); }, x: 79, y: 62, start };
})();
