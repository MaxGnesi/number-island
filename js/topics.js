"use strict";
// 📚 Topics — a teacher/parent view: the same maths topic seen from different angles across the island.
// E.g. ➕ adding = hop it on the number line (🐸), do it with a mental trick (🥋), match sum twins (🐙), solve a story (🏅).
// Every place is open here (no star lock). A grown-up can pin the level (1–5); "own level" uses the child's level.
// A round at a pinned level that differs from the child's own level never moves their level (see finish() in core.js).
// Item: { st, how: [en, de], run?(stage, lv, api), chal?, lv?: [min, max] }  — no run = the place's normal round.
(function () {
  const dojo = sets => (stage, lv, api) => STATIONS.dojo.start(stage, lv, api, sets[lv]);
  const frog = kind => (stage, lv, api) => STATIONS.frog.start(stage, lv, api, kind);
  const pipes = op => (stage, lv, api) => STATIONS.pipes.start(stage, lv, api, op);
  const tiles = kind => (stage, lv, api) => STATIONS.tiles.start(stage, lv, api, kind);
  const chal = st => ({ st, chal: true, how: ["🏅 Story problems in two steps", "🏅 Sachaufgaben in zwei Schritten"] });

  const T = [
    { id: "add", icon: "➕", t: ["Adding", "Plus"], g: ["Adding as hops on a number line, as mental tricks (make 10, +9), and as matching sums that are the same.", "Addieren als Sprünge am Zahlenstrahl, als Kopfrechentricks (bis 10 auffüllen, +9) und als gleiche Summen finden."], items: [
      { st: "frog", how: ["Hop forward on a number line", "Vorwärts springen am Zahlenstrahl"], run: frog("add") },
      { st: "dojo", how: ["Mental tricks: make 10, +9, left to right, friends", "Kopftricks: bis 10, +9, links nach rechts, Freunde"], run: dojo({ 1: ["makeTen", "doubles", "tenPlus", "abacus"], 2: ["add9", "doubles", "makeTen", "ltr", "friends"], 3: ["comp", "add9", "ltr", "friends"], 4: ["comp", "add9", "friends"], 5: ["near100", "comp", "friends"] }) },
      { st: "dojo", how: ["🛒 Round & estimate: is my money enough?", "🛒 Runden & überschlagen: Reicht mein Geld?"], lv: [3, 5], run: dojo({ 3: ["estimate"], 4: ["estimate"], 5: ["estimate"] }) },
      { st: "pipes", how: ["Connect sums with the same value", "Summen mit gleichem Wert verbinden"], run: pipes("add") },
      chal("frog")] },
    { id: "sub", icon: "➖", t: ["Taking away", "Minus"], g: ["Subtraction as hopping back, as counting up (the shopkeeper's way), and as moving both numbers (the gap stays the same).", "Subtrahieren als Rückwärtsspringen, als Ergänzen (wie im Laden) und als gleichsinniges Verschieben (der Abstand bleibt)."], items: [
      { st: "frog", how: ["Hop backwards on a number line", "Rückwärts springen am Zahlenstrahl"], run: frog("back") },
      { st: "frog", how: ["Count up like a shopkeeper", "Ergänzen wie im Laden"], run: frog("up") },
      { st: "dojo", how: ["Mental tricks: −9, move both, 1000 − n", "Kopftricks: −9, beide verschieben, 1000 − n"], lv: [2, 5], run: dojo({ 2: ["sub9"], 3: ["shift", "sub9", "from999"], 4: ["shift", "from999"], 5: ["shift", "from999"] }) },
      { st: "pipes", how: ["Connect differences with the same value", "Differenzen mit gleichem Wert verbinden"], run: pipes("sub") },
      chal("frog")] },
    { id: "mul", icon: "✖️", t: ["Times", "Mal"], g: ["Multiplication as rows × columns of tiles (the area model), as times-table tricks, and as equal products.", "Multiplizieren als Reihen × Spalten (Flächenmodell), als Einmaleins-Tricks und als gleiche Produkte."], items: [
      { st: "tiles", how: ["Rows × columns of tiles", "Reihen × Spalten aus Fliesen"], run: tiles("area") },
      { st: "tiles", how: ["Smart ways: split, round up, halve & double", "Schlaue Wege: zerlegen, aufrunden, halbieren & verdoppeln"], lv: [3, 5], run: tiles("area") },
      { st: "dojo", how: ["Times tricks: ×5, ×8, ×9, ×15, ×19", "Mal-Tricks: ·5, ·8, ·9, ·15, ·19"], lv: [2, 5], run: dojo({ 2: ["times5", "times10", "fingers9"], 3: ["times4", "times9", "times5", "times8", "split"], 4: ["dh", "split", "times9", "times11d", "times15", "times19"], 5: ["times11d", "times25", "dh", "sq5", "nbr", "times15"] }) },
      { st: "dojo", how: ["🌍 World methods: 🇯🇵 lines, 🇮🇹 lattice, 🇪🇬 doubling", "🌍 Wege aus aller Welt: 🇯🇵 Linien, 🇮🇹 Gitter, 🇪🇬 Verdoppeln"], lv: [3, 5], run: dojo({ 3: ["lines", "egypt"], 4: ["lines", "lattice", "vedic", "egypt"], 5: ["lattice", "vedic", "egypt"] }) },
      { st: "pipes", how: ["Connect products with the same value", "Produkte mit gleichem Wert verbinden"], run: pipes("mul") },
      chal("tiles")] },
    { id: "div", icon: "➗", t: ["Sharing & dividing", "Teilen"], g: ["Division as fair sharing in chunks (deal 1, 5, 10 at a time), with remainders, and as matching ÷ facts.", "Dividieren als gerechtes Verteilen in Portionen (1, 5, 10 auf einmal), mit Rest, und als passende Geteilt-Aufgaben."], items: [
      { st: "dock", how: ["Deal gems fairly into chests", "Edelsteine gerecht in Truhen verteilen"] },
      { st: "dojo", how: ["Mental tricks: ÷4, ÷5, halve both, ÷25", "Kopftricks: :4, :5, beide halbieren, :25"], lv: [2, 5], run: dojo({ 2: ["div4", "halveBoth"], 3: ["div4", "halveBoth"], 4: ["div5", "halveBoth", "div4"], 5: ["div25", "div5", "halveBoth"] }) },
      { st: "dojo", how: ["Divide in chunks · digit-sum leftovers (÷ 9, ÷ 3)", "In Stücken teilen · Quersumme: Rest bei : 9 und : 3"], lv: [4, 5], run: dojo({ 4: ["divLtr"], 5: ["divLtr", "digitSum"] }) },
      { st: "pipes", how: ["Connect ÷ facts with their answer", "Geteilt-Aufgaben mit dem Ergebnis verbinden"], run: pipes("div") },
      chal("dock")] },
    { id: "frac", icon: "🍕", t: ["Fractions", "Brüche"], g: ["Fractions as slices of a pizza, equivalent fractions (same amount, different slices), and adding two fractions.", "Brüche als Pizzastücke, gleichwertige Brüche (gleich viel, andere Stücke) und zwei Brüche addieren."], items: [
      { st: "pizza", how: ["Cut and serve pizza slices", "Pizza schneiden und servieren"] },
      { st: "pizza", how: ["Same amount, different slices", "Gleich viel, andere Stücke"], lv: [3, 3] },
      { st: "pizza", how: ["Two orders on one plate (adding)", "Zwei Bestellungen auf einem Teller (addieren)"], lv: [4, 5] },
      { st: "pipes", how: ["Connect fractions that are equal", "Gleichwertige Brüche verbinden"], run: pipes("frac") },
      { st: "dojo", how: ["Percent in your head: 10%, 50%, 25%", "Prozent im Kopf: 10 %, 50 %, 25 %"], lv: [4, 5], run: dojo({ 4: ["pct"], 5: ["pct"] }) },
      chal("pizza")] },
    { id: "shape", icon: "📐", t: ["Area & perimeter", "Fläche & Umfang"], g: ["Area as tiles inside, perimeter as fence around; then estimating a curvy area and measuring a wobbly edge.", "Fläche als Fliesen innen, Umfang als Zaun außen; dann eine krumme Fläche schätzen und einen wackeligen Rand messen."], items: [
      { st: "tiles", how: ["Area: count the floor tiles", "Fläche: Fliesen zählen"], run: tiles("area") },
      { st: "tiles", how: ["Perimeter: build the fence", "Umfang: den Zaun bauen"], lv: [2, 5], run: tiles("fence") },
      { st: "lake", how: ["Estimate a curvy area with paintballs", "Eine krumme Fläche mit Farbkugeln schätzen"], run: (s, lv, a) => STATIONS.lake.darts(s, lv, a) },
      { st: "lake", how: ["Measure a wobbly shore with a stick", "Ein wackeliges Ufer mit einem Stab messen"], lv: [4, 5], run: (s, lv, a) => STATIONS.lake.ruler(s, lv, a) },
      chal("tiles"), chal("lake")] },
    { id: "time", icon: "🕰️", t: ["Time", "Uhrzeit"], g: ["Reading and setting a clock, then minutes ↔ hours (base 60) and durations.", "Uhr lesen und stellen, dann Minuten ↔ Stunden (60er-System) und Zeitspannen."], items: [
      { st: "clock", how: ["Set the clock hands", "Die Zeiger stellen"], lv: [1, 4], run: (s, lv, a) => STATIONS.clock.setClock(s, lv, a) },
      { st: "clock", how: ["Hours ↔ minutes, durations", "Stunden ↔ Minuten, Zeitspannen"], lv: [4, 5], run: (s, lv, a) => STATIONS.clock.convert(s, lv, a) },
      chal("clock")] },
    { id: "equal", icon: "⚖️", t: ["Balance & equals", "Gleichgewicht & ist gleich"], g: ["What \"=\" really means: both sides are worth the same — on a seesaw, as twin calculations, as equal fractions.", "Was \"=\" wirklich heißt: beide Seiten sind gleich viel wert — auf der Wippe, als Rechen-Zwillinge, als gleiche Brüche."], items: [
      { st: "seesaw", how: ["Balance the seesaw (weight × distance)", "Die Wippe ausbalancieren (Gewicht × Abstand)"] },
      { st: "pipes", how: ["Connect twins with the same value", "Zwillinge mit gleichem Wert verbinden"] },
      { st: "pizza", how: ["Same amount, different slices", "Gleich viel, andere Stücke"], lv: [3, 3] },
      chal("seesaw"), chal("pipes")] },
    { id: "tricks", icon: "🧠", t: ["Smart tricks", "Schlaue Tricks"], g: ["Mental-math strategies: the efficient way earns ⚡, so children discover shortcuts instead of being told them.", "Kopfrechenstrategien: der schlaue Weg bringt ⚡, so entdecken Kinder Abkürzungen selbst."], items: [
      { st: "dojo", how: ["5 trick questions + the Trick Book", "5 Trick-Aufgaben + das Trickbuch"] },
      { st: "dojo", how: ["🌍 Tricks from around the world", "🌍 Tricks aus aller Welt"], run: dojo({ 1: ["abacus", "fingers9"], 2: ["abacus", "fingers9", "gauss", "oddSq"], 3: ["gauss", "oddSq", "from999", "lines", "egypt"], 4: ["lattice", "vedic", "egypt", "gauss", "from999"], 5: ["lattice", "vedic", "egypt", "from999", "gauss"] }) },
      { st: "frog", how: ["Fewest hops: +20 −1 instead of +19", "Wenigste Sprünge: +20 −1 statt +19"], lv: [3, 5], run: frog("add") },
      { st: "tiles", how: ["Smart ways to split a big floor", "Schlaue Wege, einen großen Boden zu teilen"], lv: [3, 5], run: tiles("area") },
      chal("dojo")] },
  ];

  let LV = 0, cur = T[0].id;          // LV 0 = the child's own level at each place; a grown-up can pin 1–5 (not saved)
  const tl = a => L(a[0], a[1]);
  const levelFor = it => { const lv = LV || levelOf(it.st), [lo, hi] = it.lv || [1, MAX_LEVEL]; return Math.max(lo, Math.min(hi, lv)); };

  function open(id) {
    if (id) cur = id; const tp = T.find(t => t.id === cur);
    CUR = null; activeKeypad = null; $("#overlay").classList.add("hidden"); show("topics");
    const lvRow = $("#topicLv"); lvRow.innerHTML = "";
    lvRow.append(el("span", { class: "lbl" }, L("Level:", "Stufe:")));
    for (const v of [0, 1, 2, 3, 4, 5]) lvRow.append(el("button", { class: "lv-btn" + (v === LV ? " on" : ""), title: v ? "" : L("Each place at the child's own level", "Jeder Ort auf der eigenen Stufe des Kindes"),
      onclick: () => { sfx.click(); LV = v; open(); } }, v ? String(v) : L("👤 own", "👤 eigene")));
    const chips = $("#topicChips"); chips.innerHTML = "";
    for (const t of T) chips.append(el("button", { class: "topic-chip" + (t.id === cur ? " on" : ""), onclick: () => { sfx.click(); open(t.id); } }, el("span", { class: "ti" }, t.icon), tl(t.t)));
    const body = $("#topicBody"); body.innerHTML = "";
    body.append(el("h2", {}, `${tp.icon} ${tl(tp.t)}`), el("p", { class: "topic-g" }, tl(tp.g)));
    const grid = el("div", { class: "angles" });
    tp.items.forEach((it, n) => { const st = STATIONS[it.st], lv = levelFor(it);
      grid.append(el("button", { class: "angle" + (it.chal ? " chal" : ""), onclick: () => play(tp, it) },
        el("span", { class: "a-emoji" }, st.emoji), el("span", { class: "a-place" }, st.name), el("span", { class: "a-how" }, tl(it.how)),
        el("span", { class: "a-lv" }, L(`Level ${lv}`, `Stufe ${lv}`) + (unlocked(it.st) ? "" : " · 🔓")))); });
    body.append(grid);
    say(L(`${tl(tp.t)}: the same topic, different ways to see it. Pick one!`, `${tl(tp.t)}: dasselbe Thema, verschiedene Blickwinkel. Such dir einen aus!`));
  }
  function play(tp, it) { sfx.click(); playStation(it.st, false, { tid: tp.id, level: levelFor(it), run: it.run, chal: !!it.chal, label: tp.icon }); }

  window.TOPICS = { T, show: open, play: (tid, n) => { const tp = T.find(t => t.id === tid); play(tp, tp.items[n]); }, get LV() { return LV; }, set LV(v) { LV = v; } };
})();
