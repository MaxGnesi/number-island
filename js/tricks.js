"use strict";
// 🧠 More tricks for the 🥋 Shortcut Dojo (loaded before dojo.js, which merges them in).
// Everyday shortcuts: ÷4, ÷5, halve both, ÷25, left-to-right, friendly pairs, 1000 − n, ×8, ×15, ×19, percent in your head.
// 🧠 Mental-math classics (picked from Benjamin & Shermer's "Secrets of Mental Math" for everyday use, ≤ class 6):
// times left to right (card for dojo.js's `split`), divide in chunks, digit-sum leftovers (÷ 9, ÷ 3), round & estimate (Q.eq = "≈").
// 🌍 Tricks from around the world: Gauss's rainbow 🇩🇪, Egyptian doubling 🇪🇬, Italian lattice 🇮🇹, Vedic crosswise and
// "all from 9" 🇮🇳, abacus fives 🇯🇵, odd numbers build squares 🇬🇷, the ×9 finger computer 🖐️ (Japanese lines live in dojo.js).
//   T[k](…)  → { q, ans, steps, …picture data }        (lines / lattice / vedic accept fixed numbers: T.lattice(12, 23))
//   BOOK     → Trick Book cards { k, cat, flag?, age, t, rule, ex, why }   cat: add | sub | mul | div | pct | world
//   DRAW[k](Q, host, api) → an animated chalk picture of one example (also used by the first-time intro)
//   LEVELS   → which new tricks join each Dojo level
(function () {
  const dig = n => [Math.floor(n / 10), n % 10];
  const noZero = (lo, hi) => { let n; do n = rand(lo, hi); while (n % 10 === 0); return n; };
  const T = {
    // ---------- everyday shortcuts ----------
    div4() { const n = rand(6, 30) * 4; return { q: `${n} ÷ 4`, ans: n / 4, steps: [L("÷ 4 = halve, then halve again", "÷ 4 = halbieren, dann nochmal halbieren"), L(`half of ${n} = ${n / 2}`, `die Hälfte von ${n} = ${n / 2}`), L(`half of ${n / 2} = ${n / 4}`, `die Hälfte von ${n / 2} = ${n / 4}`)] }; },
    div5() { const n = rand(3, 30) * 5; return { q: `${n} ÷ 5`, ans: n / 5, steps: [L("÷ 5 = double it, then ÷ 10", "÷ 5 = verdoppeln, dann ÷ 10"), L(`double ${n} = ${2 * n}`, `${n} verdoppelt = ${2 * n}`), `${2 * n} ÷ 10 = ${n / 5}`] }; },
    halveBoth() { const d = pick([4, 6, 8, 12, 14, 16, 20]), a = rand(3, 12); let x = d * a, y = d; const steps = [L("Halve both numbers — the answer stays the same", "Beide Zahlen halbieren — das Ergebnis bleibt gleich")];
      do { x /= 2; y /= 2; steps.push(`${x} ÷ ${y}`); } while (y % 2 === 0 && y > 2 && x % 2 === 0);
      steps.push(`${x} ÷ ${y} = ${a}`); return { q: `${d * a} ÷ ${d}`, ans: a, steps }; },
    div25() { const n = rand(2, 16) * 25; return { q: `${n} ÷ 25`, ans: n / 25, steps: [L("Four 25s make 100: × 4, then ÷ 100", "Vier 25er sind 100: · 4, dann : 100"), `${n} × 4 = ${4 * n}`, `${4 * n} ÷ 100 = ${n / 25}`] }; },
    ltr() { const a = rand(23, 68), b = noZero(12, 29), t = b - b % 10; return { q: `${a} + ${b}`, ans: a + b, steps: [L("Left to right: the tens first", "Von links nach rechts: zuerst die Zehner"), `${a} + ${t} = ${a + t}`, `${a + t} + ${b % 10} = ${a + b}`] }; },
    friends() { const a = noZero(11, 47), c = 10 - a % 10, b = rand(12, 39); return { q: `${a} + ${b} + ${c}`, ans: a + b + c, steps: [L(`Friends! ${a} + ${c} makes a round number`, `Freunde! ${a} + ${c} gibt eine runde Zahl`), `${a} + ${c} = ${a + c}`, `${a + c} + ${b} = ${a + b + c}`] }; },
    from999() { const N = pick([100, 1000, 1000]), n = N === 100 ? rand(12, 89) : rand(112, 989), m = String(n - 1).padStart(String(N - 1).length, "0");
      return { q: `${N} − ${n}`, ans: N - n, steps: [L("Take 1 from both — the gap stays the same", "Bei beiden 1 wegnehmen — der Abstand bleibt gleich"), `${N - 1} − ${n - 1}`,
        L("Every digit from 9 — no borrowing!", "Jede Ziffer von 9 abziehen — kein Borgen!"), [...m].map(d => `9 − ${d} = ${9 - d}`).join(" · ") + ` → ${N - n}`] }; },
    times8() { const n = rand(6, 25); return { q: `${n} × 8`, ans: 8 * n, steps: [L("× 8 = double, double, double", "· 8 = verdoppeln, verdoppeln, verdoppeln"), `${n} → ${2 * n}`, `${2 * n} → ${4 * n}`, `${4 * n} → ${8 * n}`] }; },
    times15() { const n = rand(2, 16) * 2; return { q: `${n} × 15`, ans: 15 * n, steps: [L("× 15 = × 10, plus half of that", "· 15 = · 10, plus die Hälfte davon"), `${n} × 10 = ${10 * n}`, L(`half of ${10 * n} = ${5 * n}`, `die Hälfte von ${10 * n} = ${5 * n}`), `${10 * n} + ${5 * n} = ${15 * n}`] }; },
    times19() { const n = rand(3, 9), m = pick([19, 29, 99]); return { q: `${n} × ${m}`, ans: n * m, steps: [L(`${m} is ${m + 1} take away 1`, `${m} ist ${m + 1} minus 1`), `${n} × ${m + 1} = ${n * (m + 1)}`, L(`take away one ${n}: ${n * m}`, `einmal ${n} abziehen: ${n * m}`)] }; },
    pct() {
      const p = pick([10, 50, 25, 5, 15]), base = { 10: rand(2, 30) * 10, 50: rand(4, 50) * 2, 25: rand(2, 25) * 4, 5: rand(1, 15) * 20, 15: rand(1, 15) * 20 }[p], t = base / 10;
      const steps = { 10: [L("10% = ÷ 10", "10 % = : 10"), `${base} ÷ 10 = ${t}`], 50: [L("50% = half", "50 % = die Hälfte"), L(`half of ${base} = ${base / 2}`, `die Hälfte von ${base} = ${base / 2}`)],
        25: [L("25% = half of half", "25 % = die Hälfte der Hälfte"), `${base} → ${base / 2} → ${base / 4}`], 5: [L("5% = half of 10%", "5 % = die Hälfte von 10 %"), `10% = ${t}`, L(`half: ${t / 2}`, `die Hälfte: ${t / 2}`)],
        15: [L("15% = 10% + 5%", "15 % = 10 % + 5 %"), `10% = ${t}, 5% = ${t / 2}`, `${t} + ${t / 2} = ${t * 1.5}`] }[p];
      return { q: L(`${p}% of ${base}`, `${p} % von ${base}`), ans: base * p / 100, steps };
    },
    // ---------- 🌍 tricks from around the world ----------
    gauss() { const n = pick([6, 8, 10, 10, 12, 20]), s = n * (n + 1) / 2; return { n, q: `1 + 2 + … + ${n}`, ans: s, steps: [L(`Pair the ends: 1 + ${n} = ${n + 1}, 2 + ${n - 1} = ${n + 1} …`, `Paare die Enden: 1 + ${n} = ${n + 1}, 2 + ${n - 1} = ${n + 1} …`),
      L(`${n / 2} pairs of ${n + 1}`, `${n / 2} Paare mit je ${n + 1}`), `${n / 2} × ${n + 1} = ${s}`] }; },
    egypt() { const a = pick([11, 12, 13, 14, 15, 17, 18, 19, 21, 22, 25]), b = rand(12, 25), rows = []; for (let p = 1; p <= a; p *= 2) rows.push([p, p * b]);
      const use = rows.filter(([p]) => a & p); return { a, b, q: `${a} × ${b}`, ans: a * b, steps: [L(`Keep doubling: ${rows.map(([p, v]) => `${p} → ${v}`).join(", ")}`, `Immer verdoppeln: ${rows.map(([p, v]) => `${p} → ${v}`).join(", ")}`),
        `${a} = ${use.map(r => r[0]).reverse().join(" + ")}`, L(`Add their partners: ${use.map(r => r[1]).reverse().join(" + ")} = ${a * b}`, `Addiere die Partner: ${use.map(r => r[1]).reverse().join(" + ")} = ${a * b}`)] }; },
    lattice(a0, b0) { const a = a0 || noZero(12, 49), b = b0 || noZero(12, 49), [a1, a2] = dig(a), [b1, b2] = dig(b);
      const band = [0, 0, 0, 0]; [[a1, 1], [a2, 0]].forEach(([x, px]) => [[b1, 1], [b2, 0]].forEach(([y, py]) => { const p = x * y; band[px + py] += p % 10; band[px + py + 1] += Math.floor(p / 10); }));
      return { a, b, band, q: `${a} × ${b}`, ans: a * b, steps: [L("A 2 × 2 grid with diagonal stripes: one number on top, one on the side", "Ein 2 × 2-Gitter mit schrägen Streifen: eine Zahl oben, eine an der Seite"),
        L(`Each box: digit × digit = ${a1 * b1}, ${a2 * b1}, ${a1 * b2}, ${a2 * b2}`, `Jedes Kästchen: Ziffer · Ziffer = ${a1 * b1}, ${a2 * b1}, ${a1 * b2}, ${a2 * b2}`),
        L(`Add along each stripe: ${band.slice().reverse().join(" | ")}`, `Entlang jedes Streifens addieren: ${band.slice().reverse().join(" | ")}`), `${band[3]} × 1000 + ${band[2]} × 100 + ${band[1]} × 10 + ${band[0]} = ${a * b}`] }; },
    vedic(a0, b0) { const a = a0 || noZero(11, 39), b = b0 || noZero(11, 39), [a1, a2] = dig(a), [b1, b2] = dig(b), h = a1 * b1, m = a1 * b2 + a2 * b1, o = a2 * b2;
      return { a, b, q: `${a} × ${b}`, ans: a * b, steps: [L(`Right ( | ): ${a2} × ${b2} = ${o}`, `Rechts ( | ): ${a2} × ${b2} = ${o}`), L(`Crosswise ( ✕ ): ${a1} × ${b2} + ${a2} × ${b1} = ${m}`, `Über Kreuz ( ✕ ): ${a1} × ${b2} + ${a2} × ${b1} = ${m}`),
        L(`Left ( | ): ${a1} × ${b1} = ${h}`, `Links ( | ): ${a1} × ${b1} = ${h}`), `${h} × 100 + ${m} × 10 + ${o} = ${a * b}`] }; },
    abacus() { const a = rand(6, 9), b = rand(6, 9); return { a, b, q: `${a} + ${b}`, ans: a + b, steps: [`${a} = 5 + ${a - 5}, ${b} = 5 + ${b - 5}`, L("The two 5s make 10", "Die zwei 5er machen 10"), `10 + ${a - 5} + ${b - 5} = ${a + b}`] }; },
    oddSq() { const k = rand(3, 7), odds = Array.from({ length: k }, (_, i) => 2 * i + 1); return { k, q: k <= 4 ? odds.join(" + ") : `1 + 3 + 5 + … + ${2 * k - 1}`, ans: k * k,
      steps: [L(`That's ${k} odd numbers (${odds.join(", ")})`, `Das sind ${k} ungerade Zahlen (${odds.join(", ")})`), L(`${k} odd numbers build a ${k} × ${k} square`, `${k} ungerade Zahlen bauen ein ${k} × ${k}-Quadrat`), `${k} × ${k} = ${k * k}`] }; },
    fingers9() { const n = rand(2, 9); return { n, q: `9 × ${n}`, ans: 9 * n, steps: [L(`Hold up 10 fingers and fold down finger number ${n}`, `Halte 10 Finger hoch und knick Finger Nummer ${n} ein`),
      L(`${n - 1} finger${n > 2 ? "s" : ""} on the left = ${n - 1} tens`, `${n - 1} Finger links = ${n - 1} Zehner`), L(`${10 - n} on the right = ${10 - n} ones → ${9 * n}`, `${10 - n} rechts = ${10 - n} Einer → ${9 * n}`)] }; },
    // ---------- 🧠 mental-math classics (left to right, chunks, digit sums, estimating) ----------
    divLtr() { const k = rand(3, 8), q = noZero(13, 49), n = k * q, big = 10 * Math.floor(q / 10) * k, rest = n - big;
      return { k, n, big, rest, q: `${n} ÷ ${k}`, ans: q, steps: [L(`Split ${n} into pieces that share nicely by ${k}: ${big} + ${rest}`, `Zerlege ${n} in Teile, die gut durch ${k} gehen: ${big} + ${rest}`),
        `${big} ÷ ${k} = ${big / k}`, `${rest} ÷ ${k} = ${rest / k}`, `${big / k} + ${rest / k} = ${q}`] }; },
    digitSum() { const d = pick([9, 9, 3]), n = rand(112, 989), ds = [...String(n)].reduce((a, c) => a + +c, 0), r = n % d;
      return { d, n, ds, q: L(`leftover of ${n} ÷ ${d}`, `Rest von ${n} : ${d}`), ans: r, steps: [L(`Add the digits: ${[...String(n)].join(" + ")} = ${ds}`, `Ziffern addieren: ${[...String(n)].join(" + ")} = ${ds}`),
        d === 9 ? (ds >= 9 ? L(`Take away 9s: ${ds} → ${r}`, `9er wegnehmen: ${ds} → ${r}`) : L(`${ds} is less than 9`, `${ds} ist kleiner als 9`)) : L(`${ds} ÷ 3 leaves ${ds % 3}`, `${ds} : 3 lässt ${ds % 3} übrig`),
        L(`${n} ÷ ${d} leaves ${r}`, `${n} : ${d} lässt ${r} übrig`)] }; },
    estimate() { const money = Math.random() < 0.4, cnt = money ? 3 : rand(3, 4);
      if (money) { const p = Array.from({ length: cnt }, () => rand(1, 9) + pick([0.95, 0.99, 0.1, 0.2, 0.49, 0.89])), r = p.map(Math.round), f = x => x.toFixed(2) + " €";
        return { nums: p.map(f), round: r.map(x => x + " €"), q: p.map(f).join(" + "), eq: "≈", ans: r.reduce((a, b) => a + b, 0), unit: "€",
          steps: [L("Round every price to whole euros", "Jeden Preis auf ganze Euro runden"), p.map((x, i) => `${f(x)} → ${r[i]}`).join(" · "), `${r.join(" + ")} = ${r.reduce((a, b) => a + b, 0)} €`] }; }
      const n = Array.from({ length: cnt }, () => { let x; do x = rand(11, 89); while (x % 10 === 5 || x % 10 === 0); return x; }), r = n.map(x => Math.round(x / 10) * 10);
      return { nums: n, round: r, q: n.join(" + "), eq: "≈", ans: r.reduce((a, b) => a + b, 0),
        steps: [L("Round every number to the nearest ten", "Jede Zahl auf den nächsten Zehner runden"), n.map((x, i) => `${x} → ${r[i]}`).join(" · "), `${r.join(" + ")} = ${r.reduce((a, b) => a + b, 0)}`] }; },
  };

  // which new tricks join each Dojo level (on top of the old ones in dojo.js)
  const LEVELS = { 1: ["abacus"], 2: ["ltr", "friends", "fingers9", "div4"], 3: ["halveBoth", "times8", "from999", "gauss", "oddSq", "div4", "estimate", "split"],
    4: ["div5", "times15", "times19", "egypt", "lattice", "vedic", "pct", "divLtr", "estimate"], 5: ["div25", "pct", "from999", "lattice", "egypt", "divLtr", "digitSum", "estimate"] };

  const BOOK = [
    { k: "comp", cat: "add", age: "🌿", t: ["Round up & give back", "Aufrunden & zurückgeben"], rule: ["Round to a ten, add, then give back the extra.", "Auf einen Zehner runden, addieren, dann das Zuviel zurückgeben."], ex: "48 + 29 = 48 + 30 − 1 = 77", why: ["Adding 30 is easy. 29 is just 30 with one missing — so give that one back.", "30 dazu ist leicht. 29 ist einfach 30 mit einem weniger — also gib das eine zurück."] },
    { k: "ltr", cat: "add", age: "🌿", t: ["Left to right", "Von links nach rechts"], rule: ["Add the tens first, then the ones — the way you read.", "Erst die Zehner, dann die Einer — so wie du liest."], ex: "47 + 36 → 77 → 83", why: ["Big parts first: you know early about how big the answer is, and you only keep one number in your head.", "Große Teile zuerst: Du weißt früh, wie groß das Ergebnis ungefähr ist, und musst dir nur eine Zahl merken."] },
    { k: "friends", cat: "add", age: "🌿", t: ["Friendly pairs", "Zahlenfreunde"], rule: ["Find two numbers that make a round number and add those first.", "Such zwei Zahlen, die zusammen rund sind, und rechne die zuerst."], ex: "27 + 18 + 3 = 30 + 18 = 48", why: ["You may add in any order — so pick the order that makes it easy.", "Beim Plus darfst du die Reihenfolge tauschen — also nimm die leichteste."] },
    { k: "shift", cat: "sub", age: "🌿", t: ["Move both", "Beide verschieben"], rule: ["Add the same to both numbers: the gap stays the same.", "Zähl zu beiden Zahlen dasselbe dazu: der Abstand bleibt gleich."], ex: "83 − 58 = 85 − 60 = 25", why: ["Two kids 25 cm apart both step onto a 2 cm box: they are still 25 cm apart.", "Zwei Kinder stehen 25 cm auseinander und steigen beide auf eine 2-cm-Kiste: immer noch 25 cm."] },
    { k: "from999", cat: "sub", flag: "🇮🇳", age: "🌿", t: ["1000 − n: all from 9", "1000 − n: alle von 9"], rule: ["Take 1 from both, then take every digit from 9 — no borrowing!", "Nimm bei beiden 1 weg, dann jede Ziffer von 9 abziehen — kein Borgen!"], ex: "1000 − 364 = 999 − 363 = 636", why: ["Moving both numbers keeps the gap, and 9 minus a digit never needs borrowing. From India's Vedic maths: \"all from 9 and the last from 10\".", "Beide verschieben hält den Abstand, und 9 minus eine Ziffer braucht nie Borgen. Aus der indischen Vedischen Mathematik: „alle von 9, die letzte von 10“."] },
    { k: "times8", cat: "mul", age: "🌿", t: ["× 8", "· 8"], rule: ["Double, double, double.", "Verdoppeln, verdoppeln, verdoppeln."], ex: "13 × 8: 26 → 52 → 104", why: ["8 = 2 × 2 × 2, so three doublings are × 8.", "8 = 2 · 2 · 2, also ist dreimal verdoppeln · 8."] },
    { k: "times15", cat: "mul", age: "🌳", t: ["× 15", "· 15"], rule: ["Times 10, then add half of that.", "Mal 10, dann die Hälfte davon dazu."], ex: "14 × 15 = 140 + 70 = 210", why: ["15 = 10 + 5, and 5 lots are half of 10 lots.", "15 = 10 + 5, und 5-mal ist die Hälfte von 10-mal."] },
    { k: "times19", cat: "mul", age: "🌳", t: ["× 19, × 99", "· 19, · 99"], rule: ["Times the round number, then take one lot away.", "Mal die runde Zahl, dann einmal abziehen."], ex: "6 × 19 = 120 − 6 = 114", why: ["19 bags = 20 bags minus 1 bag. Great for prices like 1.99!", "19 Tüten = 20 Tüten minus 1 Tüte. Super für Preise wie 1.99!"] },
    { k: "div4", cat: "div", age: "🌿", t: ["÷ 4", ": 4"], rule: ["Halve, then halve again.", "Halbieren, dann nochmal halbieren."], ex: "96 ÷ 4: 48 → 24", why: ["Share between 2 kids, then each shares again with a friend: 4 equal shares.", "Teil unter 2 Kindern, dann teilt jedes nochmal mit einem Freund: 4 gleiche Teile."] },
    { k: "halveBoth", cat: "div", age: "🌿", t: ["Halve both", "Beide halbieren"], rule: ["Halve both numbers — the answer stays the same.", "Beide Zahlen halbieren — das Ergebnis bleibt gleich."], ex: "72 ÷ 4 = 36 ÷ 2 = 18", why: ["Half the sweets for half the kids: everyone still gets the same.", "Halb so viele Bonbons für halb so viele Kinder: jedes bekommt gleich viel."] },
    { k: "div5", cat: "div", age: "🌳", t: ["÷ 5", ": 5"], rule: ["Double it, then ÷ 10.", "Verdoppeln, dann : 10."], ex: "85 ÷ 5 = 170 ÷ 10 = 17", why: ["Every number has twice as many 5s as 10s.", "In jeder Zahl stecken doppelt so viele 5er wie 10er."] },
    { k: "div25", cat: "div", age: "🌳", t: ["÷ 25", ": 25"], rule: ["Times 4, then ÷ 100.", "Mal 4, dann : 100."], ex: "300 ÷ 25 = 1200 ÷ 100 = 12", why: ["Four 25s make 100, so there are 4 times as many 25s as 100s.", "Vier 25er sind 100, also gibt es 4-mal so viele 25er wie 100er."] },
    { k: "pct", cat: "pct", age: "🌳", t: ["Percent in your head", "Prozent im Kopf"], rule: ["10% = ÷ 10 · 50% = half · 25% = half of half · 5% = half of 10%", "10 % = : 10 · 50 % = die Hälfte · 25 % = Hälfte der Hälfte · 5 % = Hälfte von 10 %"], ex: "15% of 60 = 6 + 3 = 9", why: ["Percent means \"out of 100\": 10% is 10 out of 100 — one tenth.", "Prozent heißt „von 100“: 10 % sind 10 von 100 — ein Zehntel."] },
    { k: "gauss", cat: "world", flag: "🇩🇪", age: "🌿", t: ["Gauss's rainbow", "Gauß' Regenbogen"], rule: ["Pair the first and the last number: every pair makes the same sum.", "Paare die erste und die letzte Zahl: jedes Paar ergibt dieselbe Summe."], ex: "1 + … + 10 = 5 × 11 = 55", why: ["Carl Gauss, aged 7, in Germany: his teacher wanted 1 + 2 + … + 100. He saw 50 pairs of 101 = 5050 in seconds!", "Carl Gauß, 7 Jahre, Deutschland: Der Lehrer wollte 1 + 2 + … + 100. Er sah 50 Paare mit 101 = 5050 — in Sekunden!"] },
    { k: "egypt", cat: "world", flag: "🇪🇬", age: "🌳", t: ["Egyptian doubling", "Ägyptisches Verdoppeln"], rule: ["Keep doubling, pick the rows that add up to the first number, add their partners.", "Immer verdoppeln, die Zeilen wählen, die zusammen die erste Zahl ergeben, ihre Partner addieren."], ex: "13 × 18: 8 + 4 + 1 → 144 + 72 + 18 = 234", why: ["Only doubling and adding — no times tables! Every number is made of 1, 2, 4, 8 …: that's binary, how computers multiply. 3500 years old.", "Nur verdoppeln und addieren — kein Einmaleins! Jede Zahl besteht aus 1, 2, 4, 8 …: das ist binär, so rechnen Computer. 3500 Jahre alt."] },
    { k: "lattice", cat: "world", flag: "🇮🇹", age: "🌳", t: ["Italian lattice", "Italienisches Gitter"], rule: ["Numbers around a grid, a small times fact in each box, then add along the diagonal stripes.", "Zahlen ums Gitter, in jedes Kästchen eine kleine Malaufgabe, dann entlang der schrägen Streifen addieren."], ex: "24 × 35 = 840", why: ["Each stripe is one place value — thousands, hundreds, tens, ones — like the pieces of the Tile Yard floor. Used in Italy 600 years ago (\"gelosia\").", "Jeder Streifen ist eine Stelle — Tausender, Hunderter, Zehner, Einer — wie die Stücke im Fliesenhof. In Italien vor 600 Jahren benutzt („Gelosia“)."] },
    { k: "vedic", cat: "world", flag: "🇮🇳", age: "🌳", t: ["Vertically & crosswise", "Senkrecht & über Kreuz"], rule: ["Right: ones × ones. Cross: the two cross products. Left: tens × tens.", "Rechts: Einer · Einer. Kreuz: die zwei Kreuzprodukte. Links: Zehner · Zehner."], ex: "12 × 23: 2 | 7 | 6 → 276", why: ["The same three pieces as the Japanese lines and the Tile Yard floor — just written very short. From India.", "Dieselben drei Teile wie bei den japanischen Linien und im Fliesenhof — nur ganz kurz geschrieben. Aus Indien."] },
    { k: "abacus", cat: "world", flag: "🇯🇵", age: "🌱", t: ["Abacus fives", "Abakus-Fünfer"], rule: ["See 7 as 5 + 2 and 8 as 5 + 3: the two 5s make 10.", "Sieh 7 als 5 + 2 und 8 als 5 + 3: die zwei 5er machen 10."], ex: "7 + 8 = 10 + 2 + 3 = 15", why: ["On a Japanese or Chinese abacus one bead is worth 5, so kids there see numbers as \"5 and some more\".", "Auf dem japanischen oder chinesischen Abakus ist eine Perle 5 wert, darum sehen Kinder dort Zahlen als „5 und noch ein paar“."] },
    { k: "oddSq", cat: "world", flag: "🇬🇷", age: "🌿", t: ["Odd numbers build squares", "Ungerade Zahlen bauen Quadrate"], rule: ["1 + 3 + 5 + …: count the odd numbers, then square that count.", "1 + 3 + 5 + …: zähl die ungeraden Zahlen und nimm die Anzahl mal sich selbst."], ex: "1 + 3 + 5 + 7 = 4 × 4 = 16", why: ["Each odd number is an L-shaped layer around the square. Pythagoras' pupils in ancient Greece laid it with pebbles.", "Jede ungerade Zahl ist eine L-Schicht um das Quadrat. Die Schüler von Pythagoras im alten Griechenland legten das mit Kieseln."] },
    { k: "fingers9", cat: "world", flag: "🖐️", age: "🌱", t: ["× 9 finger computer", "· 9 Finger-Computer"], rule: ["Fold down finger n: fingers left of it are tens, right of it are ones.", "Knick Finger n ein: die Finger links davon sind Zehner, rechts davon Einer."], ex: "9 × 4: 3 | 6 → 36", why: ["9 × n = 10 × n − n: the tens go up by one and the ones go down by one each time.", "9 · n = 10 · n − n: die Zehner werden jedes Mal eins mehr, die Einer eins weniger."] },
    // 🧠 mental-math classics — chosen for everyday use (shopping, sharing a bill, checking an answer)
    { k: "split", cat: "mul", age: "🌿", t: ["Times left to right", "Mal von links nach rechts"], rule: ["Split the big number into tens and ones, multiply both, add.", "Zerleg die große Zahl in Zehner und Einer, nimm beide mal, addiere."], ex: "47 × 6 = 240 + 42 = 282", why: ["The big part first tells you early about how big the answer is — 6 tickets at 47 € is \"240 and a bit\". It is the same as two pieces of a Tile Yard floor.", "Der große Teil zuerst sagt dir früh, wie groß das Ergebnis ungefähr ist — 6 Karten zu 47 € sind „240 und ein bisschen“. Das sind dieselben zwei Stücke wie bei einem Boden im Fliesenhof."] },
    { k: "divLtr", cat: "div", age: "🌳", t: ["Divide in chunks", "In Stücken teilen"], rule: ["Split the number into a big easy piece and a small rest, divide each, add.", "Zerleg die Zahl in ein großes leichtes Stück und einen kleinen Rest, teil beide, addiere."], ex: "156 ÷ 4 = 120 ÷ 4 + 36 ÷ 4 = 30 + 9 = 39", why: ["Sharing 156 € between 4 friends: first everyone gets 30 € (that's 120 €), then the last 36 € — 9 € each.", "156 € unter 4 Freunden teilen: zuerst bekommt jeder 30 € (das sind 120 €), dann die letzten 36 € — je 9 €."] },
    { k: "digitSum", cat: "div", age: "🌳", t: ["Digit sum: leftovers with 9 and 3", "Quersumme: Rest bei 9 und 3"], rule: ["Add the digits. What's left over from the digit sum is what's left over from the number.", "Addiere die Ziffern. Was bei der Quersumme übrig bleibt, bleibt auch bei der Zahl übrig."], ex: "523 ÷ 9: 5 + 2 + 3 = 10 → 1 left over", why: ["Every 10 is 9 + 1 and every 100 is 99 + 1 — so each digit leaves exactly itself over. Handy to check: does it share fairly? Is my answer right?", "Jede 10 ist 9 + 1 und jede 100 ist 99 + 1 — also lässt jede Ziffer genau sich selbst übrig. Praktisch zum Prüfen: Geht das Teilen auf? Stimmt mein Ergebnis?"] },
    { k: "estimate", cat: "add", age: "🌿", t: ["Round & estimate", "Runden & überschlagen"], rule: ["Round every number to an easy one (tens, whole euros), then add the easy numbers.", "Runde jede Zahl auf eine leichte (Zehner, ganze Euro), dann addiere die leichten Zahlen."], ex: "4.95 € + 2.10 € + 5.98 € ≈ 5 + 2 + 6 = 13 €", why: ["At the shop you rarely need the exact sum — you need to know quickly if your money is enough. Estimating also catches wrong answers on a calculator.", "Im Laden brauchst du selten die genaue Summe — du willst schnell wissen, ob dein Geld reicht. Überschlagen entdeckt auch falsche Ergebnisse auf dem Taschenrechner."] },
  ];

  // ---------- chalk pictures (each animates one example with api.later, so it stops when the child leaves) ----------
  const COL = ["#ff8a80", "#ffd180", "#ffff8d", "#b9f6ca", "#80d8ff", "#b388ff", "#ff80ab", "#ccff90", "#84ffff", "#ea80fc"];
  const mk = (host, w, h) => { const s = sv("svg", { class: "linepic", viewBox: `0 0 ${w} ${h}` }); host.innerHTML = ""; host.append(s); return s; };
  const txt = (svg, x, y, t, col = "#fff", size = 22) => svText(svg, x, y, t, { "font-size": size, "font-weight": 800, fill: col });
  const DRAW = {

    split(Q, host, api) {   // area picture: tens-strip and ones-strip side by side
      const [a, b] = Q.q.split(" × ").map(Number), t = a - a % 10, o = a % 10, sc = Math.min(5, 300 / a), h = Math.min(18 * b, 150), svg = mk(host, a * sc + 60, h + 80);
      txt(svg, 14, 40 + h / 2 + 7, b, "#80d8ff", 22);
      api.later(300, () => { sv("rect", { x: 30, y: 40, width: t * sc, height: h, rx: 6, fill: COL[4], class: "ghostIn" }, svg); txt(svg, 30 + t * sc / 2, 30, t, "#ffd180", 20); sfx.click(); });
      api.later(1000, () => { sv("rect", { x: 34 + t * sc, y: 40, width: o * sc, height: h, rx: 6, fill: COL[3], class: "ghostIn" }, svg); txt(svg, 34 + t * sc + o * sc / 2, 30, o, "#ffd180", 20); sfx.click(); });
      api.later(1800, () => { txt(svg, 30 + t * sc / 2, 40 + h / 2 + 8, t * b, "#3e2723", 22); txt(svg, 34 + t * sc + o * sc / 2, 40 + h + 26, o * b, COL[3], 20); sfx.coin(); });
    },
    divLtr(Q, host, api) {   // a bar for n, cut into the big easy piece and the rest
      const W = 300, svg = mk(host, W + 20, 150), wb = W * Q.big / Q.n;
      txt(svg, 10 + W / 2, 28, Q.n, "#fff", 22); sv("rect", { x: 10, y: 40, width: W, height: 40, rx: 8, fill: "#ffffff22", stroke: "#fff", "stroke-width": 2 }, svg);
      api.later(500, () => { sv("rect", { x: 10, y: 40, width: wb, height: 40, rx: 8, fill: COL[4], class: "ghostIn" }, svg); txt(svg, 10 + wb / 2, 67, Q.big, "#3e2723", 20); sfx.click(); });
      api.later(1100, () => { sv("rect", { x: 12 + wb, y: 40, width: W - wb - 2, height: 40, rx: 8, fill: COL[1], class: "ghostIn" }, svg); txt(svg, 12 + wb + (W - wb) / 2, 67, Q.rest, "#3e2723", 18); sfx.click(); });
      api.later(1900, () => { txt(svg, 10 + wb / 2, 115, `÷ ${Q.k} = ${Q.big / Q.k}`, COL[4], 20); txt(svg, 12 + wb + (W - wb) / 2, 115, `÷ ${Q.k} = ${Q.rest / Q.k}`, COL[1], 18); sfx.coin(); });
      api.later(2700, () => { txt(svg, 10 + W / 2, 145, `${Q.big / Q.k} + ${Q.rest / Q.k} = ${Q.ans}`, "#b9f6ca", 22); sfx.coin(); });
    },
    digitSum(Q, host, api) {   // the digits drop out of the number and are added up
      const D = [...String(Q.n)], svg = mk(host, 300, 170);
      D.forEach((d, i) => txt(svg, 100 + i * 50, 40, d, "#ffd180", 34));
      D.forEach((d, i) => api.later(500 + i * 450, () => { txt(svg, 100 + i * 50, 100, d, "#fff", 26); if (i) txt(svg, 75 + i * 50, 100, "+", "#fff", 22); sfx.click(); }));
      api.later(700 + D.length * 450, () => { txt(svg, 150, 150, `= ${Q.ds} → ${Q.ans}`, "#b9f6ca", 28); sfx.coin(); });
    },
    estimate(Q, host, api) {   // every number hops to its round neighbour
      const k = Q.nums.length, svg = mk(host, 320, 50 + k * 34);
      Q.nums.forEach((x, i) => { const y = 34 + i * 34; txt(svg, 80, y, x, "#fff", 20);
        api.later(500 + i * 500, () => { txt(svg, 160, y, "→", "#ffd180", 20); txt(svg, 240, y, Q.round[i], COL[3], 22); sfx.click(); }); });
    },
    gauss(Q, host, api) {
      const n = Q.n, g = 34, W = n * g + 20, base = 190, svg = mk(host, W, 210);
      for (let i = 1; i <= n; i++) txt(svg, 10 + (i - .5) * g, base, i, "#fff", 18);
      for (let j = 1; j <= n / 2; j++) api.later(400 + j * 450, () => {
        const x1 = 10 + (j - .5) * g, x2 = 10 + (n + 1 - j - .5) * g, ry = 22 + (n / 2 - j) * (120 / (n / 2));
        sv("path", { d: `M${x1} ${base - 20} A${(x2 - x1) / 2} ${ry} 0 0 1 ${x2} ${base - 20}`, fill: "none", stroke: COL[(j - 1) % COL.length], "stroke-width": 4, class: "drawIn" }, svg);
        txt(svg, (x1 + x2) / 2, base - 24 - ry, n + 1, COL[(j - 1) % COL.length], 15); sfx.click(); });
    },
    egypt(Q, host, api) {
      const rows = []; for (let p = 1; p <= Q.a; p *= 2) rows.push([p, p * Q.b]);
      const svg = mk(host, 260, 40 + rows.length * 36);
      txt(svg, 70, 26, "1 → …", "#ffd180", 18); txt(svg, 190, 26, `× ${Q.b}`, "#ffd180", 18);
      rows.forEach(([p, v], i) => api.later(300 + i * 450, () => { txt(svg, 70, 60 + i * 36, p); txt(svg, 190, 60 + i * 36, v); sfx.click(); }));
      const t0 = 600 + rows.length * 450;
      rows.forEach(([p], i) => { if (Q.a & p) api.later(t0 + i * 300, () => { sv("rect", { x: 30, y: 38 + i * 36, width: 210, height: 30, rx: 8, fill: "none", stroke: "#b9f6ca", "stroke-width": 3, class: "ghostIn" }, svg); txt(svg, 15, 60 + i * 36, "✔", "#b9f6ca", 18); }); });
    },
    lattice(Q, host, api) {
      const [a1, a2] = dig(Q.a), [b1, b2] = dig(Q.b), c = 80, x0 = 70, y0 = 50, svg = mk(host, 300, 290);
      [a1, a2].forEach((d, i) => txt(svg, x0 + i * c + c / 2, y0 - 14, d, "#ffd180", 28)); [b1, b2].forEach((d, i) => txt(svg, x0 + 2 * c + 18, y0 + i * c + c / 2 + 10, d, "#80d8ff", 28));
      for (let i = 0; i <= 2; i++) { sv("line", { x1: x0 + i * c, y1: y0, x2: x0 + i * c, y2: y0 + 2 * c, stroke: "#fff", "stroke-width": 3 }, svg); sv("line", { x1: x0, y1: y0 + i * c, x2: x0 + 2 * c, y2: y0 + i * c, stroke: "#fff", "stroke-width": 3 }, svg); }
      for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) sv("line", { x1: x0 + (k + 1) * c, y1: y0 + r * c, x2: x0 + k * c, y2: y0 + (r + 1) * c, stroke: "#ffffff88", "stroke-width": 2 }, svg);   // one diagonal per box
      let t = 300; for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const p = [a1, a2][k] * [b1, b2][r], x = x0 + k * c, y = y0 + r * c;
        api.later(t, () => { txt(svg, x + 24, y + 32, Math.floor(p / 10), "#fff", 24); txt(svg, x + 56, y + 66, p % 10, "#fff", 24); sfx.click(); }); t += 500; }
      const spot = [[x0 + 1.6 * c, y0 + 2 * c + 32], [x0 + 0.6 * c, y0 + 2 * c + 32], [x0 - 24, y0 + 1.5 * c + 10], [x0 - 24, y0 + 0.5 * c + 10]];
      Q.band.forEach((s, i) => api.later(t + 400 + i * 600, () => { txt(svg, spot[i][0], spot[i][1], s, COL[i * 2], 26); sfx.coin(); }));
    },
    vedic(Q, host, api) {
      const [a1, a2] = dig(Q.a), [b1, b2] = dig(Q.b), svg = mk(host, 240, 210), X = [80, 160], ya = 40, yb = 120;
      X.forEach((x, i) => { txt(svg, x, ya, [a1, a2][i], "#ffd180", 34); txt(svg, x, yb, [b1, b2][i], "#80d8ff", 34); });
      const ln = (x1, x2, col, t) => api.later(t, () => { sv("line", { x1, y1: ya + 8, x2, y2: yb - 30, stroke: col, "stroke-width": 4, "stroke-linecap": "round", class: "drawIn" }, svg); sfx.click(); });
      ln(160, 160, COL[3], 400); api.later(900, () => txt(svg, 190, 190, a2 * b2, COL[3], 26));
      ln(80, 160, COL[2], 1500); ln(160, 80, COL[2], 1700); api.later(2200, () => txt(svg, 120, 190, a1 * b2 + a2 * b1, COL[2], 26));
      ln(80, 80, COL[0], 2800); api.later(3300, () => txt(svg, 50, 190, a1 * b1, COL[0], 26));
    },
    abacus(Q, host, api) {
      const svg = mk(host, 330, 190);
      [Q.a, Q.b].forEach((v, r) => { const y = 50 + r * 80; sv("circle", { cx: 50, cy: y, r: 26, fill: "#ffab40" }, svg); txt(svg, 50, y + 8, 5, "#3e2723", 24);
        for (let i = 0; i < v - 5; i++) sv("circle", { cx: 100 + i * 30, cy: y, r: 12, fill: "#80d8ff" }, svg); txt(svg, 250, y + 8, `= ${v}`, "#fff", 26); });
      api.later(1200, () => { sv("rect", { x: 16, y: 16, width: 68, height: 148, rx: 30, fill: "none", stroke: "#b9f6ca", "stroke-width": 4, class: "ghostIn" }, svg); txt(svg, 50, 186, "10", "#b9f6ca", 22); sfx.coin(); });
      api.later(2200, () => { sv("rect", { x: 84, y: 28, width: Math.max(Q.a, Q.b) * 30 - 130, height: 124, rx: 20, fill: "none", stroke: "#ffff8d", "stroke-width": 3, class: "ghostIn" }, svg); sfx.coin(); });
    },
    oddSq(Q, host, api) {
      const k = Q.k, c = Math.min(40, 240 / k), svg = mk(host, k * c + 20, k * c + 20);
      for (let m = 0; m < k; m++) api.later(300 + m * 550, () => { sfx.click();
        for (let x = 0; x <= m; x++) for (let y = 0; y <= m; y++) if (Math.max(x, y) === m) sv("rect", { x: 10 + x * c, y: 10 + y * c, width: c - 3, height: c - 3, rx: 4, fill: COL[m], class: "ghostIn" }, svg);
        txt(svg, 10 + m * c + c / 2 - 1, 10 + m * c + c / 2 + 7, 2 * m + 1, "#3e2723", Math.min(20, c * .5)); });
    },
    fingers9(Q, host, api) {
      const n = Q.n, svg = mk(host, 400, 200), X = i => 30 + i * 34 + (i >= 5 ? 24 : 0);
      for (let i = 0; i < 10; i++) { const r = sv("rect", { x: X(i), y: 40, width: 26, height: 100, rx: 13, fill: "#ffcc80", class: "finger" }, svg); txt(svg, X(i) + 13, 170, i + 1, "#fff", 16);
        if (i === n - 1) api.later(700, () => { r.setAttribute("y", 110); r.setAttribute("height", 30); r.setAttribute("fill", "#8d6e63"); sfx.click(); }); }
      api.later(1600, () => { txt(svg, (X(0) + X(n - 2) + 26) / 2, 26, n - 1, COL[0], 26); sfx.coin(); });
      api.later(2400, () => { txt(svg, (X(n) + X(9) + 26) / 2, 26, 10 - n, COL[3], 26); sfx.coin(); });
    },
  };
  window.TRICKS = { T, BOOK, DRAW, LEVELS };
})();
