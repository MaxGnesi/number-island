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
    lines(fa, fb) { const a = fa || rand(1, 3) * 10 + rand(1, 3), b = fb || rand(1, 3) * 10 + rand(1, 3), a1 = Math.floor(a / 10), a0 = a % 10, b1 = Math.floor(b / 10), b0 = b % 10;
      const h = a1 * b1, m = a1 * b0 + a0 * b1, o = a0 * b0, ln = n => pl(n, "line", "lines", "Linie", "Linien");
      return { a, b, q: `${a} × ${b}`, ans: a * b, steps: [L(`Draw ${a}: ${ln(a1)}, a gap, ${ln(a0)}`, `Zeichne ${a}: ${ln(a1)}, eine Lücke, ${ln(a0)}`), L(`Cross them with ${b}: ${ln(b1)}, a gap, ${ln(b0)}`, `Kreuze sie mit ${b}: ${ln(b1)}, eine Lücke, ${ln(b0)}`),
        L(`Count the dots: left ${h} | middle ${m} | right ${o}`, `Zähl die Punkte: links ${h} | Mitte ${m} | rechts ${o}`), m >= 10 ? L(`Middle is ${m}: carry the 1 → ${h} × 100 + ${m} × 10 + ${o} = ${a * b}`, `Die Mitte ist ${m}: 1 wandert nach links → ${h} × 100 + ${m} × 10 + ${o} = ${a * b}`) : `${h} | ${m} | ${o} → ${a * b}`] }; },
    plus9() { return Math.random() < 0.6 ? T.add9() : T.near100(); },
    times25() { const n = rand(2, 9) * 4; return { q: `${n} × 25`, ans: n * 25, steps: [L("Four 25s make 100", "Viermal 25 ist 100"), `${n} ÷ 4 = ${n / 4}`, `${n / 4} × 100 = ${n * 25}`] }; },
  };
  const DOJO = { 1: ["makeTen", "doubles", "tenPlus"], 2: ["add9", "sub9", "times5", "times10", "doubles"], 3: ["comp", "shift", "times4", "times9", "add9"],
    4: ["dh", "split", "comp", "shift", "times9", "times11d", "lines"], 5: ["near100", "times11d", "times25", "dh", "split", "sq5", "nbr"] };
  Object.assign(T, TRICKS.T); for (const lv in TRICKS.LEVELS) DOJO[lv].push(...TRICKS.LEVELS[lv]);   // + the new tricks in js/tricks.js
  // the Trick Book: 🌱/🌿/🌳 = roughly which age band the trick suits (everyone may open every card)
  const BOOK = [
    { k: "makeTen", cat: "add", age: "🌱", t: ["Make ten", "Mach die 10"], rule: ["Fill up to 10 first, then add the rest.", "Erst bis 10 auffüllen, dann den Rest dazu."], ex: "8 + 5 = 8 + 2 + 3 = 13", why: ["10 is the friendliest number: we count in tens because we have 10 fingers!", "10 ist die freundlichste Zahl: Wir zählen in Zehnern, weil wir 10 Finger haben!"] },
    { k: "plus9", cat: "add", age: "🌱", t: ["+ 9 and + 99", "+ 9 und + 99"], rule: ["Add 10 (or 100), then take 1 away.", "Plus 10 (oder 100), dann 1 weg."], ex: "47 + 9 = 47 + 10 − 1 = 56", why: ["9 is just 10 with one missing. Add the 10, then give 1 back.", "9 ist einfach 10, nur eins fehlt. Plus 10, dann 1 zurückgeben."] },
    { k: "times5", cat: "mul", age: "🌿", t: ["× 5", "· 5"], rule: ["Times 10, then halve it.", "Mal 10, dann halbieren."], ex: "16 × 5 = 160 ÷ 2 = 80", why: ["5 is half of 10, so 5 lots of something is half of 10 lots.", "5 ist die Hälfte von 10, also ist 5-mal etwas die Hälfte von 10-mal."] },
    { k: "times9", cat: "mul", age: "🌿", t: ["× 9", "· 9"], rule: ["Times 10, then take one away.", "Mal 10, dann einmal abziehen."], ex: "9 × 7 = 70 − 7 = 63", why: ["Nine bags = ten bags minus one bag.", "Neun Tüten = zehn Tüten minus eine Tüte."] },
    { k: "times4", cat: "mul", age: "🌿", t: ["× 4", "· 4"], rule: ["Double it, then double again.", "Verdoppeln, dann nochmal verdoppeln."], ex: "13 × 4: 13 → 26 → 52", why: ["4 = 2 × 2, so doubling twice is the same as × 4.", "4 = 2 × 2, also ist zweimal verdoppeln dasselbe wie × 4."] },
    { k: "times11d", cat: "mul", age: "🌳", t: ["× 11 magic", "· 11 Zauber"], rule: ["Pull the two digits apart and put their sum in the middle.", "Zieh die zwei Ziffern auseinander und schreib ihre Summe in die Mitte."], ex: "36 × 11 → 3 (3+6) 6 = 396", why: ["× 11 = × 10 + × 1: 360 + 36. The 3 and the 6 stay at the ends and meet in the middle.", "× 11 = × 10 + × 1: 360 + 36. Die 3 und die 6 bleiben außen und treffen sich in der Mitte."] },
    { k: "times25", cat: "mul", age: "🌳", t: ["× 25", "· 25"], rule: ["Four 25s make 100: divide by 4, then times 100.", "Viermal 25 ist 100: durch 4, dann mal 100."], ex: "24 × 25 = 6 × 100 = 600", why: ["Four 25-cent coins make 100 cents. So count the fours!", "Vier 25-Cent-Münzen sind 100 Cent. Also zähl die Vierer!"] },
    { k: "dh", cat: "mul", age: "🌳", t: ["Double & halve", "Verdoppeln & halbieren"], rule: ["Halve one number, double the other — same answer!", "Eine Zahl halbieren, die andere verdoppeln — gleiches Ergebnis!"], ex: "14 × 5 = 7 × 10 = 70", why: ["Same tiles, new shape: half as many rows, each twice as long (like Tile Yard\'s halve & double).", "Gleiche Fliesen, neue Form: halb so viele Reihen, jede doppelt so lang (wie Halbieren & Verdoppeln im Fliesenhof)."] },
    { k: "sq5", cat: "mul", age: "🌳", t: ["Squares ending in 5", "Quadrate mit 5 am Ende"], rule: ["Front digit × the next number up, then write 25.", "Vordere Ziffer mal die nächste Zahl, dann 25 dranhängen."], ex: "25 × 25: 2 × 3 = 6 → 625", why: ["25 × 25 = 20 × 30 + 5 × 5. The two 5s make the 25 at the end; 2 × 3 makes the hundreds.", "25 × 25 = 20 × 30 + 5 × 5. Die beiden 5er machen die 25 am Ende; 2 × 3 macht die Hunderter."] },
    { k: "nbr", cat: "mul", age: "🌳", t: ["Neighbours of a round number", "Nachbarn einer runden Zahl"], rule: ["Square the middle number, then take away 1.", "Die Mitte mal sich selbst, dann 1 weg."], ex: "19 × 21 = 20 × 20 − 1 = 399", why: ["Take a 20 × 20 square, move one strip to the other side: it fits, except one tiny 1 × 1 square.", "Nimm ein 20 × 20-Quadrat und schieb einen Streifen um: Er passt, bis auf ein winziges 1 × 1-Quadrat."] },
    { k: "lines", cat: "world", flag: "🇯🇵", age: "🌿", t: ["Japanese line multiplication", "Japanisches Linien-Malnehmen"], rule: ["Draw both numbers as crossing lines, then count the dots: left = hundreds, middle = tens, right = ones.", "Zeichne beide Zahlen als sich kreuzende Linien und zähl die Punkte: links = Hunderter, Mitte = Zehner, rechts = Einer."], ex: "12 × 21 → 2 | 5 | 2 = 252",
      why: ["Each group of dots is one piece of the floor: tens × tens are hundreds, ones × ones are ones — the same split as in the Tile Yard.", "Jede Punktgruppe ist ein Stück vom Boden: Zehner × Zehner sind Hunderter, Einer × Einer sind Einer — dieselbe Teilung wie im Fliesenhof."], draw: true },
  ];
  BOOK.push(...TRICKS.BOOK);
  const TABS = [["add", "➕", ["Plus", "Plus"]], ["sub", "➖", ["Minus", "Minus"]], ["mul", "✖️", ["Times", "Mal"]], ["div", "➗", ["Divide", "Geteilt"]], ["pct", "%", ["Percent", "Prozent"]], ["world", "🌍", ["Around the world", "Aus aller Welt"]]];
  const inTab = (b, tab) => b.cat === tab || (tab === "world" && b.flag);
  const MUL3 = ["lines", "lattice", "vedic"];          // the same 2-digit multiplication, three ways (+ the Tile Yard floor)
  // tricks you can't guess by staring at the numbers get a one-time animated example the first time they appear (S.seenTricks)
  const NO_INTRO = new Set(["makeTen", "doubles", "tenPlus", "times10", "ltr", "friends"]);
  const CARD_OF = { add9: "plus9", near100: "plus9" };
  const cardFor = k => BOOK.find(b => b.k === (CARD_OF[k] || k));
  const tl = a => L(a[0], a[1]);
  // line multiplication picture: a's digits = lines one way, b's digits = lines across; rotated −45° so the
  // hundreds dots sit left, tens in the middle, ones right. Lines appear, then dots group by group, then the counts.
  function drawLines(a, b, host, api) {
    const A = [Math.floor(a / 10), a % 10], B = [Math.floor(b / 10), b % 10], g = 16, gap = 40;
    const pos = D => { const out = []; let v = 0; D.forEach((n, gi) => { for (let i = 0; i < n; i++) { out.push({ v, gi }); v += g; } v += gap - g; }); return out; };
    const ys = pos(A), xs = pos(B), xm = xs[xs.length - 1].v + 24, ym = ys[ys.length - 1].v + 24;
    const R = (x, y) => [(x + y) * Math.SQRT1_2, (y - x) * Math.SQRT1_2];
    const pts = [R(-24, -24), R(xm, -24), R(-24, ym), R(xm, ym)], x0 = Math.min(...pts.map(p => p[0])) - 10, x1 = Math.max(...pts.map(p => p[0])) + 10, y0 = Math.min(...pts.map(p => p[1])) - 10, y1 = Math.max(...pts.map(p => p[1])) + 50;
    const svg = sv("svg", { class: "linepic", viewBox: `${x0} ${y0} ${x1 - x0} ${y1 - y0}` }); host.innerHTML = ""; host.append(svg);
    const line = (p, q, col, t) => api.later(t, () => { const l = sv("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, "stroke-width": 4, "stroke-linecap": "round", class: "drawIn" }, svg); });
    ys.forEach((r, i) => line(R(-24, r.v), R(xm, r.v), "#ffcc80", 200 + i * 220));
    xs.forEach((c, i) => line(R(c.v, -24), R(c.v, ym), "#90caf9", 900 + ys.length * 220 + i * 220));
    const COL = ["#ff8a80", "#ffff8d", "#b9f6ca"], t0 = 1400 + (ys.length + xs.length) * 220, groups = [[], [], []];
    for (const r of ys) for (const c of xs) groups[r.gi + c.gi].push(R(c.v, r.v));
    groups.forEach((G, k) => api.later(t0 + k * 700, () => { if (!svg.isConnected) return; sfx.coin();
      for (const p of G) sv("circle", { cx: p[0], cy: p[1], r: 6, fill: COL[k], class: "ghostIn" }, svg);
      const cx = G.reduce((s, p) => s + p[0], 0) / G.length;
      svText(svg, cx, y1 - 14, G.length, { "font-size": 26, "font-weight": 800, fill: COL[k] }); }));
  }
  const DRAW = { lines: (Q, host, api) => drawLines(Q.a, Q.b, host, api), ...TRICKS.DRAW };
  const PRAISE = () => L(["Lightning! ⚡", "Smart!", "Ninja brain! 🥋", "Super!", "Yes!"], ["Blitzschnell! ⚡", "Schlau!", "Ninja-Hirn! 🥋", "Super!", "Ja!"]);

  // only = one trick key (Trick Book "practise") or a list of keys (📚 topic view: e.g. only the adding tricks)
  function start(stage, lv, api, only) {
    const qs = []; let last = null, pool = Array.isArray(only) ? only : only ? [only] : DOJO[lv];
    for (let i = 0; i < 5; i++) { let k; do k = pick(pool); while (k === last && pool.length > 1); last = k; qs.push({ ...T[k](), k }); }
    let i = 0, tries = 0, hint = false, streak = 0, busy = false, introBtn = null, bookTab = "add"; const score = [];
    const dots = el("div", { class: "dojo-dots" }), board = el("div", { class: "chalk" }), side = el("div", { class: "side" }), flame = el("div", { class: "flame" });
    const trickBtn = el("button", { class: "small-btn", onclick: () => showTrick() }, L("💡 Show me a trick", "💡 Zeig mir einen Trick"));
    const bookBtn = el("button", { class: "small-btn", onclick: () => { if (!busy) { sfx.click(); openBook(); } } }, L("📖 Trick Book", "📖 Trickbuch"));
    const main = el("div", {}, el("div", { class: "row" }, dots, flame, bookBtn), el("div", { class: "row" }, el("div", {}, board, trickBtn), side));
    const bookEl = el("div", { class: "bookwrap" }); stage.append(main, bookEl);
    const kp = keypad(side, { label: L("Answer:", "Ergebnis:"), onEnter: check, maxLen: 5 });
    let stepsEl, qEl;
    function show() {
      const Q = qs[i], card = cardFor(Q.k); tries = 0; hint = false; board.innerHTML = "";
      if (card && !NO_INTRO.has(card.k) && !S.seenTricks[card.k] && typeof only !== "string") return intro(card);
      qEl = el("div", { class: "dojo-q" }, `${Q.q} ${Q.eq || "="} ?`); stepsEl = el("div", { class: "steps" }); board.append(qEl, stepsEl);
      kp.clear(); kp.unlock(); dots.innerHTML = "";
      for (let j = 0; j < qs.length; j++) dots.append(el("span", { class: "qdot" + (j < i ? " done s" + score[j] : j === i ? " now" : "") }));
      setText(flame, streak >= 2 ? `🔥 × ${streak}` : "");
      if (i === 0) api.say(only && !Array.isArray(only) ? L(`Practise: ${tl(BOOK.find(b => b.k === only).t)}! Tap 💡 if you forget the trick.`, `Üben: ${tl(BOOK.find(b => b.k === only).t)}! Tipp auf 💡, wenn du den Trick vergisst.`)
        : L("Use a clever trick in your head — or tap 💡 to see one! The 📖 Trick Book has all the tricks.", "Rechne mit einem schlauen Trick im Kopf — oder tipp auf 💡! Im 📖 Trickbuch stehen alle Tricks."));
    }
    // first time a trick appears: one animated example, then "my turn" (never again: S.seenTricks)
    function intro(b) {
      kp.lock(); board.innerHTML = ""; const qn = el("div", { class: "dojo-q" }), steps = el("div", { class: "steps" }), pic = el("div", { class: "linehost" });
      introBtn = el("button", { class: "big go", onclick: () => { sfx.click(); S.seenTricks[b.k] = true; save(); introBtn = null; show(); } }, L("▶ Got it, my turn!", "▶ Verstanden, jetzt ich!"));
      board.append(el("div", { class: "tt" }, L("🌟 New trick: ", "🌟 Neuer Trick: ") + `${tl(b.t)} ${b.flag || ""}`), el("div", { class: "rule" }, tl(b.rule)), qn, el("div", { class: "card-body" }, DRAW[b.k] ? pic : null, steps), introBtn);
      demo(b, T[b.k](), qn, steps, pic); api.say(L("A new trick! Watch one example, then it's your turn.", "Ein neuer Trick! Schau dir ein Beispiel an, dann bist du dran."));
    }
    // plays one worked example: question, picture, steps one by one, then the answer
    function demo(b, Q, qn, steps, pic) {
      setText(qn, `${Q.q} ${Q.eq || "="} ?`); steps.innerHTML = ""; if (DRAW[b.k]) DRAW[b.k](Q, pic, api);
      reveal(steps, Q.steps, 600, DRAW[b.k] ? 1400 : 1100, () => { if (qn.isConnected) { setText(qn, `${Q.q} ${Q.eq || "="} ${Q.ans}${Q.unit ? " " + Q.unit : ""}`); sfx.good(); } });
    }
    // steps one by one: automatic — or, in 👩‍🏫 teacher mode, a ▶ Next step button so the class can guess first
    function reveal(host, list, t0, gap, done) {
      if (!S.teacher) { list.forEach((s, j) => api.later(t0 + j * gap, () => { if (host.isConnected) { host.append(el("div", { class: "step" }, s)); sfx.click(); } })); if (done) api.later(t0 + list.length * gap, done); return; }
      let j = 0; const btn = el("button", { class: "small-btn next-step", onclick: () => { sfx.click(); btn.before(el("div", { class: "step" }, list[j++])); if (j >= list.length) { btn.remove(); if (done) done(); } } }, L("▶ Next step", "▶ Nächster Schritt"));
      host.append(btn);
    }
    function showTrick() {
      if (hint || busy) return; hint = true; const Q = qs[i]; stepsEl.innerHTML = ""; reveal(stepsEl, Q.steps, 0, 900);
    }
    function check(v) {
      if (busy) return; const Q = qs[i];
      if (v === Q.ans) {
        busy = true; kp.lock(); const s = tries === 0 && !hint ? 3 : tries <= 1 ? 2 : 1; score.push(s); streak = s === 3 ? streak + 1 : 0;
        sfx.good(); setText(qEl, `${Q.q} ${Q.eq || "="} ${Q.ans}${Q.unit ? " " + Q.unit : ""}`); qEl.classList.add("right"); api.say(s === 3 ? pick(PRAISE()) : L("Got it! 👍", "Geschafft! 👍"));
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
      const grid = el("div", { class: "book" }), tabs = el("div", { class: "book-tabs" });
      for (const [id, icon, name] of TABS) tabs.append(el("button", { class: "book-tab" + (id === bookTab ? " on" : ""), onclick: () => { sfx.click(); bookTab = id; openBook(); } }, `${icon} ${tl(name)}`));
      BOOK.filter(b => inTab(b, bookTab)).forEach(b => grid.append(el("button", { class: "tcard" + (S.seenTricks[b.k] ? " seen" : ""), onclick: () => { sfx.click(); openCard(b); } },
        el("span", { class: "tt" }, `${b.flag ? b.flag + " " : ""}${tl(b.t)} ${b.age}`), tl(b.rule), el("span", { class: "ex" }, b.ex))));
      bookEl.append(el("div", { class: "book-head" }, el("h2", {}, L("📖 Trick Book", "📖 Trickbuch")), tabs, close), grid);
      api.say(L("Pick a trick to see how it works!", "Such dir einen Trick aus und schau, wie er geht!"));
    }
    function openCard(b, nums) {    // nums = [a, b]: show this card with fixed numbers ("the same numbers, 3 ways")
      bookEl.innerHTML = ""; S.seenTricks[b.k] = true; save(); bookTab = inTab(b, bookTab) ? bookTab : b.cat;
      const steps = el("div", { class: "steps" }), qn = el("div", { class: "dojo-q" }), pic = el("div", { class: "linehost" });
      let Q = null; const another = fixed => { Q = fixed ? T[b.k](...fixed) : T[b.k](); demo(b, Q, qn, steps, pic); };
      const ways = MUL3.includes(b.k) ? el("div", { class: "ways" }, L("Same numbers, other ways: ", "Gleiche Zahlen, andere Wege: "),
        ...MUL3.filter(k => k !== b.k).map(k => { const c = cardFor(k); return el("button", { class: "small-btn", onclick: () => { sfx.click(); openCard(c, [Q.a, Q.b]); } }, `${c.flag} ${tl(c.t)}`); }),
        el("button", { class: "small-btn", onclick: () => { sfx.click(); playStation("tiles", false, { level: 5, label: "🥋", run: (st, l, a) => STATIONS.tiles.area(st, 5, a, [Q.a, Q.b]) }); } }, L("🧱 as a Tile Yard floor", "🧱 als Fliesenboden"))) : null;
      bookEl.append(el("div", { class: "book-btns" },
          el("button", { class: "small-btn", onclick: () => { sfx.click(); another(); } }, L("🔁 Another example", "🔁 Noch ein Beispiel")),
          el("button", { class: "big go", onclick: () => practise(b.k) }, L("🥋 Practise this trick", "🥋 Diesen Trick üben")),
          el("button", { class: "small-btn", onclick: () => { sfx.click(); openBook(); } }, L("📖 All tricks", "📖 Alle Tricks"))),   // buttons on top: a tall card never pushes them off the screen
        el("div", { class: "chalk" }, el("div", { class: "tt" }, `${b.flag ? b.flag + " " : ""}${tl(b.t)} ${b.age}`), el("div", { class: "rule" }, tl(b.rule)), qn, el("div", { class: "card-body" }, DRAW[b.k] ? pic : null, steps), ways,
        el("div", { class: "why" }, L("❓ Why it works: ", "❓ Warum es klappt: "), tl(b.why))));
      api.say(tl(b.rule)); another(nums);
    }
    function practise(k) { sfx.click(); stage.innerHTML = ""; activeKeypad = null; CUR.round = start(stage, lv, api, k); }
    show();
    return { qs, openBook, openCard: (n, nums) => openCard(BOOK[n], nums), practise, book: BOOK, async solve() { while (i < qs.length) { if (introBtn) { introBtn.click(); await wait(50); } kp.enter(qs[i].ans); await wait(1100); } } };
  }
  // ✏️ teacher's own multiplication, shown three ways (🇯🇵 lines → 🇮🇹 lattice / 🇮🇳 crosswise / 🧱 floor via the card buttons)
  const own = { fields: [["a", 11, 99], ["b", 11, 99]], sep: "×", run: (stage, api, [a, b]) => { const r = start(stage, 4, api, ["lines"]); r.openBook(); r.openCard(BOOK.findIndex(c => c.k === "vedic"), [a, b]); return r; } };
  STATIONS.dojo = { own, id: "dojo", tricks: Object.keys(T), get name() { return L("Shortcut Dojo", "Trick-Dojo"); }, emoji: "🥋", get blurb() { return L("clever mental tricks", "schlaue Rechentricks"); }, x: 69, y: 28, start };
})();
