"use strict";
// 🥋 Shortcut Dojo — mental-math tricks. 5 questions per round, typed on the big keypad (never multiple choice).
// L("💡 Show me a trick", "💡 Zeig mir einen Trick") plays the shortcut step by step (48 + 29 → 48 + 30 − 1). A wrong answer shows the trick
// automatically. No timer (stress-free); a 🔥 streak glows for answers right first time without help.
// 📖 Trick Book: the 10 most useful shortcuts as cards (rule + worked example + "show me another"), each with
// "Practise this trick" = a 5-question round of only that trick (normal stars).
(function () {
  const T = {
    makeTen() { const a = rand(6, 9), b = rand(11 - a, 9), need = 10 - a; return { q: `${a} + ${b}`, ans: a + b, steps: [L(`${a} needs ${need} more to make 10`, `${a} braucht noch ${need} bis zur 10`), L(`Split ${b} into ${need} + ${b - need}`, `Zerlege ${b} in ${need} + ${b - need}`), `10 + ${b - need} = ${a + b}`] }; },
    doubles() { const d = rand(3, 10); return Math.random() < 0.5 ? { q: `${d} + ${d + 1}`, ans: 2 * d + 1, steps: [L(`${d} + ${d + 1} is almost a double`, `${d} + ${d + 1} ist fast eine Verdopplung`), `${d} + ${d} = ${2 * d}`, L(`one more: ${2 * d + 1}`, `eins mehr: ${2 * d + 1}`)] }
      : { q: `${d} + ${d}`, ans: 2 * d, steps: [L(`Doubles! ${d} twice`, `Verdoppeln! Zweimal ${d}`), `${d} + ${d} = ${2 * d}`] }; },
    tenPlus() { const a = rand(1, 9), t = rand(1, 8) * 10; return { q: `${t} + ${a}`, ans: t + a, steps: [L(`${t} is ${t / 10} tens`, `${t} sind ${t / 10} Zehner`), L(`${t / 10} tens and ${a} ones = ${t + a}`, `${t / 10} Zehner und ${a} Einer = ${t + a}`)] }; },
    add9() { const a = rand(12, 80), n = pick([9, 19]); return { q: `${a} + ${n}`, ans: a + n, steps: [L(`${n} is ${n + 1} take away 1`, `${n} ist ${n + 1} minus 1`), `${a} + ${n + 1} = ${a + n + 1}`, `${a + n + 1} − 1 = ${a + n}`] }; },
    sub9() { const a = rand(20, 90); return { q: `${a} − 9`, ans: a - 9, steps: [L("Take away 10, then give 1 back", "Nimm 10 weg und gib 1 zurück"), `${a} − 10 = ${a - 10}`, `${a - 10} + 1 = ${a - 9}`] }; },
    times5() { const n = rand(2, 20); return { q: `${n} × 5`, ans: n * 5, steps: [L("× 5 is half of × 10", "× 5 ist die Hälfte von × 10"), `${n} × 10 = ${n * 10}`, L(`half of ${n * 10} = ${n * 5}`, `die Hälfte von ${n * 10} = ${n * 5}`)] }; },
    times10() { const n = rand(3, 99); return { q: `${n} × 10`, ans: n * 10, steps: [L("× 10: every digit moves up one place", "× 10: jede Ziffer rückt eine Stelle nach links"), `${n} → ${n * 10}`] }; },
    comp() { const a = rand(21, 69), b = rand(1, 3) * 10 + pick([8, 9]), up = 10 - b % 10; return { q: `${a} + ${b}`, ans: a + b, steps: [L(`${b} is close to ${b + up}`, `${b} ist fast ${b + up}`), `${a} + ${b + up} = ${a + b + up}`, L(`give back ${up}: ${a + b}`, `${up} wieder abziehen: ${a + b}`)] }; },
    shift() { const b = rand(1, 5) * 10 + pick([8, 9]), a = rand(b + 11, 99), up = 10 - b % 10; return { q: `${a} − ${b}`, ans: a - b, steps: [L(`Add ${up} to BOTH numbers — the gap stays the same`, `Zähle zu BEIDEN Zahlen ${up} dazu — der Abstand bleibt gleich`), `${a + up} − ${b + up}`, `= ${a - b}`] }; },
    times4() { const n = rand(6, 25); return { q: `${n} × 4`, ans: n * 4, steps: [L("× 4 = double, then double again", "× 4 = verdoppeln, dann nochmal verdoppeln"), L(`double ${n} = ${2 * n}`, `${n} verdoppelt = ${2 * n}`), L(`double ${2 * n} = ${4 * n}`, `${2 * n} verdoppelt = ${4 * n}`)] }; },
    times9() { const n = rand(3, 12); return { q: `9 × ${n}`, ans: 9 * n, steps: [L(`9 × ${n} = 10 × ${n}, take away one ${n}`, `9 × ${n} = 10 × ${n}, dann einmal ${n} abziehen`), `10 × ${n} = ${10 * n}`, `${10 * n} − ${n} = ${9 * n}`] }; },
    dh() { const a = rand(3, 12) * 2, b = pick([5, 15, 25, 35, 45]); return { q: `${a} × ${b}`, ans: a * b, steps: [L("Double & halve: same answer, easier numbers", "Verdoppeln & halbieren: gleiches Ergebnis, leichtere Zahlen"), L(`half of ${a} = ${a / 2}, double ${b} = ${2 * b}`, `${a} halbiert = ${a / 2}, ${b} verdoppelt = ${2 * b}`), `${a / 2} × ${2 * b} = ${a * b}`] }; },
    split() { const a = rand(12, 49), b = rand(3, 9), t = a - a % 10, o = a % 10; if (!o) return T.split();
      return { q: `${a} × ${b}`, ans: a * b, steps: [L(`Split ${a} into ${t} + ${o}`, `Zerlege ${a} in ${t} + ${o}`), `${t} × ${b} = ${t * b}`, `${o} × ${b} = ${o * b}`, `${t * b} + ${o * b} = ${a * b}`] }; },
    near100() { const a = rand(120, 700), n = pick([98, 99, 198, 199, 298]), up = n % 100 === 98 ? 2 : 1; return { q: `${a} + ${n}`, ans: a + n, steps: [L(`${n} is close to ${n + up}`, `${n} ist fast ${n + up}`), `${a} + ${n + up} = ${a + n + up}`, L(`give back ${up}: ${a + n}`, `${up} wieder abziehen: ${a + n}`)] }; },
    times11() { const n = rand(12, 45); return { q: `${n} × 11`, ans: n * 11, steps: [L("× 11 = × 10, plus one more", "× 11 = × 10, plus einmal mehr"), `${n} × 10 = ${n * 10}`, `${n * 10} + ${n} = ${n * 11}`] }; },
    times11d() { let n; do n = rand(12, 89); while (n % 10 === 0); const a = Math.floor(n / 10), b = n % 10, m = a + b;
      return { q: `${n} × 11`, ans: n * 11, steps: [L(`Pull the digits apart: ${a} _ ${b}`, `Zieh die Ziffern auseinander: ${a} _ ${b}`), L(`In the middle goes ${a} + ${b} = ${m}`, `In die Mitte kommt ${a} + ${b} = ${m}`),
        m < 10 ? `${a} ${m} ${b} → ${n * 11}` : L(`${m} is two digits: carry the 1 → ${a + 1} ${m - 10} ${b} → ${n * 11}`, `${m} hat zwei Ziffern: die 1 wandert nach vorn → ${a + 1} ${m - 10} ${b} → ${n * 11}`)] }; },
    sq5() { const d = rand(1, 9), n = d * 10 + 5; return { q: `${n} × ${n}`, ans: n * n, steps: [L(`Ends in 5! Take the front digit: ${d}`, `Endet auf 5! Nimm die vordere Ziffer: ${d}`),
      L(`${d} × the next number up: ${d} × ${d + 1} = ${d * (d + 1)}`, `${d} mal die nächste Zahl: ${d} × ${d + 1} = ${d * (d + 1)}`), L(`Stick 25 on the end → ${n * n}`, `Häng 25 hinten dran → ${n * n}`)] }; },
    nbr() { const m = rand(2, 9) * 10, k = pick([1, 1, 2]); return { q: `${m - k} × ${m + k}`, ans: m * m - k * k, steps: [L(`${m - k} and ${m + k} sit ${k} either side of ${m}`, `${m - k} und ${m + k} liegen je ${k} neben ${m}`),
      `${m} × ${m} = ${m * m}`, L(`Take away ${k} × ${k} = ${k * k} → ${m * m - k * k}`, `Zieh ${k} × ${k} = ${k * k} ab → ${m * m - k * k}`)] }; },
    plus9() { return Math.random() < 0.6 ? T.add9() : T.near100(); },
    times25() { const n = rand(2, 9) * 4; return { q: `${n} × 25`, ans: n * 25, steps: [L("Four 25s make 100", "Viermal 25 ist 100"), `${n} ÷ 4 = ${n / 4}`, `${n / 4} × 100 = ${n * 25}`] }; },
  };
  const DOJO = { 1: ["makeTen", "doubles", "tenPlus"], 2: ["add9", "sub9", "times5", "times10", "doubles"], 3: ["comp", "shift", "times4", "times9", "add9"],
    4: ["dh", "split", "comp", "shift", "times9", "times11d"], 5: ["near100", "times11d", "times25", "dh", "split", "sq5", "nbr"] };
  // the Trick Book: 🌱/🌿/🌳 = roughly which age band the trick suits (everyone may open every card)
  const BOOK = [
    { k: "makeTen", age: "🌱", t: ["Make ten", "Mach die 10"], rule: ["Fill up to 10 first, then add the rest.", "Erst bis 10 auffüllen, dann den Rest dazu."], ex: "8 + 5 = 8 + 2 + 3 = 13" },
    { k: "plus9", age: "🌱", t: ["+ 9 and + 99", "+ 9 und + 99"], rule: ["Add 10 (or 100), then take 1 away.", "Plus 10 (oder 100), dann 1 weg."], ex: "47 + 9 = 47 + 10 − 1 = 56" },
    { k: "times5", age: "🌿", t: ["× 5", "· 5"], rule: ["Times 10, then halve it.", "Mal 10, dann halbieren."], ex: "16 × 5 = 160 ÷ 2 = 80" },
    { k: "times9", age: "🌿", t: ["× 9", "· 9"], rule: ["Times 10, then take one away.", "Mal 10, dann einmal abziehen."], ex: "9 × 7 = 70 − 7 = 63" },
    { k: "times4", age: "🌿", t: ["× 4", "· 4"], rule: ["Double it, then double again.", "Verdoppeln, dann nochmal verdoppeln."], ex: "13 × 4: 13 → 26 → 52" },
    { k: "times11d", age: "🌳", t: ["× 11 magic", "· 11 Zauber"], rule: ["Pull the two digits apart and put their sum in the middle.", "Zieh die zwei Ziffern auseinander und schreib ihre Summe in die Mitte."], ex: "36 × 11 → 3 (3+6) 6 = 396" },
    { k: "times25", age: "🌳", t: ["× 25", "· 25"], rule: ["Four 25s make 100: divide by 4, then times 100.", "Viermal 25 ist 100: durch 4, dann mal 100."], ex: "24 × 25 = 6 × 100 = 600" },
    { k: "dh", age: "🌳", t: ["Double & halve", "Verdoppeln & halbieren"], rule: ["Halve one number, double the other — same answer!", "Eine Zahl halbieren, die andere verdoppeln — gleiches Ergebnis!"], ex: "14 × 5 = 7 × 10 = 70" },
    { k: "sq5", age: "🌳", t: ["Squares ending in 5", "Quadrate mit 5 am Ende"], rule: ["Front digit × the next number up, then write 25.", "Vordere Ziffer mal die nächste Zahl, dann 25 dranhängen."], ex: "25 × 25: 2 × 3 = 6 → 625" },
    { k: "nbr", age: "🌳", t: ["Neighbours of a round number", "Nachbarn einer runden Zahl"], rule: ["Square the middle number, then take away 1.", "Die Mitte mal sich selbst, dann 1 weg."], ex: "19 × 21 = 20 × 20 − 1 = 399" },
  ];
  const tl = a => L(a[0], a[1]);
  const PRAISE = () => L(["Lightning! ⚡", "Smart!", "Ninja brain! 🥋", "Super!", "Yes!"], ["Blitzschnell! ⚡", "Schlau!", "Ninja-Hirn! 🥋", "Super!", "Ja!"]);

  function start(stage, lv, api, only) {
    const qs = []; let last = null;
    for (let i = 0; i < 5; i++) { let k; if (only) k = only; else do k = pick(DOJO[lv]); while (k === last && DOJO[lv].length > 1); last = k; qs.push(T[k]()); }
    let i = 0, tries = 0, hint = false, streak = 0, busy = false; const score = [];
    const dots = el("div", { class: "dojo-dots" }), board = el("div", { class: "chalk" }), side = el("div", { class: "side" }), flame = el("div", { class: "flame" });
    const trickBtn = el("button", { class: "small-btn", onclick: () => showTrick() }, L("💡 Show me a trick", "💡 Zeig mir einen Trick"));
    const bookBtn = el("button", { class: "small-btn", onclick: () => { if (!busy) { sfx.click(); openBook(); } } }, L("📖 Trick Book", "📖 Trickbuch"));
    const main = el("div", {}, el("div", { class: "row" }, dots, flame, bookBtn), el("div", { class: "row" }, el("div", {}, board, trickBtn), side));
    const bookEl = el("div", { class: "bookwrap" }); stage.append(main, bookEl);
    const kp = keypad(side, { label: L("Answer:", "Ergebnis:"), onEnter: check, maxLen: 5 });
    let stepsEl, qEl;
    function show() {
      const Q = qs[i]; tries = 0; hint = false; board.innerHTML = "";
      qEl = el("div", { class: "dojo-q" }, `${Q.q} = ?`); stepsEl = el("div", { class: "steps" }); board.append(qEl, stepsEl);
      kp.clear(); kp.unlock(); dots.innerHTML = "";
      for (let j = 0; j < qs.length; j++) dots.append(el("span", { class: "qdot" + (j < i ? " done s" + score[j] : j === i ? " now" : "") }));
      setText(flame, streak >= 2 ? `🔥 × ${streak}` : "");
      if (i === 0) api.say(only ? L(`Practise: ${tl(BOOK.find(b => b.k === only).t)}! Tap 💡 if you forget the trick.`, `Üben: ${tl(BOOK.find(b => b.k === only).t)}! Tipp auf 💡, wenn du den Trick vergisst.`)
        : L("Use a clever trick in your head — or tap 💡 to see one! The 📖 Trick Book has all the tricks.", "Rechne mit einem schlauen Trick im Kopf — oder tipp auf 💡! Im 📖 Trickbuch stehen alle Tricks."));
    }
    function showTrick() {
      if (hint || busy) return; hint = true; const Q = qs[i]; stepsEl.innerHTML = "";
      Q.steps.forEach((s, j) => api.later(j * 900, () => { stepsEl.append(el("div", { class: "step" }, s)); sfx.click(); }));
    }
    function check(v) {
      if (busy) return; const Q = qs[i];
      if (v === Q.ans) {
        busy = true; kp.lock(); const s = tries === 0 && !hint ? 3 : tries <= 1 ? 2 : 1; score.push(s); streak = s === 3 ? streak + 1 : 0;
        sfx.good(); setText(qEl, `${Q.q} = ${Q.ans}`); qEl.classList.add("right"); api.say(s === 3 ? pick(PRAISE()) : L("Got it! 👍", "Geschafft! 👍"));
        api.later(950, () => { busy = false; i++; if (i < qs.length) show(); else end(); });
      } else {
        tries++; kp.shake(); sfx.soft();
        if (!hint) { api.say(L("Close! Watch this trick…", "Knapp! Schau dir diesen Trick an…")); showTrick(); } else api.say(L("Follow the steps on the board.", "Folge den Schritten an der Tafel."));
      }
    }
    function end() {
      const avg = score.reduce((a, b) => a + b, 0) / score.length, lightning = score.filter(s => s === 3).length;
      api.finish(avg >= 2.6 ? 3 : avg >= 1.8 ? 2 : 1, L(`${lightning} of ${score.length} lightning answers ⚡`, `${lightning} von ${score.length} Blitz-Antworten ⚡`));
    }
    // ---- 📖 Trick Book (shown instead of the round; closing it returns to the same question) ----
    function openBook() {
      main.style.display = "none"; bookEl.innerHTML = "";
      const close = el("button", { class: "small-btn", onclick: () => { sfx.click(); bookEl.innerHTML = ""; main.style.display = ""; kp.clear(); } }, L("✖ Back to my round", "✖ Zurück zu meiner Runde"));
      const grid = el("div", { class: "book" });
      BOOK.forEach((b, n) => grid.append(el("button", { class: "tcard", onclick: () => { sfx.click(); openCard(b); } },
        el("span", { class: "tt" }, `${n + 1}. ${tl(b.t)} ${b.age}`), tl(b.rule), el("span", { class: "ex" }, b.ex))));
      bookEl.append(el("div", { class: "book-head" }, el("h2", {}, L("📖 Trick Book — top 10 shortcuts", "📖 Trickbuch — die 10 besten Abkürzungen")), close), grid);
      api.say(L("Pick a trick to see how it works!", "Such dir einen Trick aus und schau, wie er geht!"));
    }
    function openCard(b) {
      bookEl.innerHTML = ""; const steps = el("div", { class: "steps" }), qn = el("div", { class: "dojo-q" });
      const another = () => { const Q = T[b.k](); setText(qn, `${Q.q} = ?`); steps.innerHTML = "";
        Q.steps.forEach((s, j) => api.later(600 + j * 1100, () => { if (steps.isConnected) { steps.append(el("div", { class: "step" }, s)); sfx.click(); } }));
        api.later(600 + Q.steps.length * 1100, () => { if (qn.isConnected) { setText(qn, `${Q.q} = ${Q.ans}`); sfx.good(); } }); };
      bookEl.append(el("div", { class: "chalk" }, el("div", { class: "tt" }, `${tl(b.t)} ${b.age}`), el("div", { class: "rule" }, tl(b.rule)), qn, steps),
        el("div", { class: "book-btns" },
          el("button", { class: "small-btn", onclick: () => { sfx.click(); another(); } }, L("🔁 Another example", "🔁 Noch ein Beispiel")),
          el("button", { class: "big go", onclick: () => practise(b.k) }, L("🥋 Practise this trick", "🥋 Diesen Trick üben")),
          el("button", { class: "small-btn", onclick: () => { sfx.click(); openBook(); } }, L("📖 All tricks", "📖 Alle Tricks"))));
      api.say(tl(b.rule)); another();
    }
    function practise(k) { sfx.click(); stage.innerHTML = ""; activeKeypad = null; CUR.round = start(stage, lv, api, k); }
    show();
    return { qs, openBook, openCard: n => openCard(BOOK[n]), practise, book: BOOK, async solve() { while (i < qs.length) { kp.enter(qs[i].ans); await wait(1100); } } };
  }
  STATIONS.dojo = { id: "dojo", get name() { return L("Shortcut Dojo", "Trick-Dojo"); }, emoji: "🥋", get blurb() { return L("clever mental tricks", "schlaue Rechentricks"); }, x: 69, y: 28, start };
})();
