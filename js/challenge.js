"use strict";
// 🏅 Challenges — every place has 2 harder story questions that need one or two extra steps of thinking
// (e.g. "the frog hops +5 then −3", "12 slices, you eat ¼ and your friend ⅓ — how many are left?").
// Typed on the keypad; "💡 Hint" reveals one step at a time; a wrong answer shows the next step automatically.
// Finishing with ≥ 2 stars earns that place's badge (🥉 1st, 🥈 3rd, 🥇 6th challenge) with a big celebration.
// Three tiers: tiny (level 1, ages 6–7), easy (level 2) and hard (level 3–5). Each generator returns { q, ans, steps, pic? }.
(function () {
  const P = (n, e) => e.repeat(Math.min(n, 12));
  const G = n => n <= 15 ? "💎".repeat(n) : `💎×${n}`;   // the real number of gems — never one 💎 standing for many
  const C = {
    frog: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const a = rand(2, 6), b = rand(1, 4), c = rand(1, 4); return { pic: "🐸", q: L(`The frog sits on ${a}. It hops +${b}, then +${c} more. Where is it now?`, `Der Frosch sitzt auf ${a}. Er hüpft +${b}, dann noch +${c}. Wo ist er jetzt?`), ans: a + b + c, steps: [`${a} + ${b} = ${a + b}`, `${a + b} + ${c} = ${a + b + c}`] }; },
        () => { const a = rand(10, 15), b = rand(1, 3), c = rand(1, 3); return { pic: "🐸", q: L(`The frog sits on ${a}. It hops back −${b}, then −${c} more. Where is it now?`, `Der Frosch sitzt auf ${a}. Er hüpft −${b} zurück, dann noch −${c}. Wo ist er jetzt?`), ans: a - b - c, steps: [`${a} − ${b} = ${a - b}`, `${a - b} − ${c} = ${a - b - c}`] }; },
      ],
      easy: [
        () => { const a = rand(3, 9), b = rand(3, 6), c = rand(1, 4); return { pic: "🐸", q: L(`The frog sits on ${a}. It hops +${b}, then −${c}. Where is it now?`, `Der Frosch sitzt auf ${a}. Er hüpft +${b}, dann −${c}. Wo ist er jetzt?`), ans: a + b - c, steps: [`${a} + ${b} = ${a + b}`, `${a + b} − ${c} = ${a + b - c}`] }; },
        () => { const a = rand(2, 7), h = rand(2, 4), t = a + h + rand(3, 7); return { pic: "🐸🪷", q: L(`The frog wants to get from ${a} to the lily pad on ${t}. It already hopped +${h}. How far is it still?`, `Der Frosch will von ${a} zum Seerosenblatt auf ${t}. Er ist schon +${h} gehüpft. Wie weit ist es noch?`), ans: t - a - h, steps: [L(`Now it is on ${a} + ${h} = ${a + h}`, `Jetzt ist er auf ${a} + ${h} = ${a + h}`), L(`From ${a + h} to ${t}: ${t} − ${a + h} = ${t - a - h}`, `Von ${a + h} bis ${t}: ${t} − ${a + h} = ${t - a - h}`)] }; },
      ],
      hard: [
        () => { const a = rand(21, 59), b = pick([19, 29, 39]), c = rand(11, 18); return { pic: "🐸", q: L(`The frog sits on ${a}. It hops +${b}, then −${c}. Where does it land?`, `Der Frosch sitzt auf ${a}. Er hüpft +${b}, dann −${c}. Wo landet er?`), ans: a + b - c, steps: [L(`+${b} is +${b + 1} then −1: ${a} → ${a + b}`, `+${b} ist +${b + 1} und dann −1: ${a} → ${a + b}`), `${a + b} − ${c} = ${a + b - c}`] }; },
        () => { const s = rand(14, 48), b = rand(17, 38); return { pic: "🐸❓", q: L(`The frog hopped +${b} and landed on ${s + b}. Where did it start?`, `Der Frosch ist +${b} gehüpft und auf ${s + b} gelandet. Wo ist er gestartet?`), ans: s, steps: [L("Go backwards: undo the hop!", "Rückwärts denken: den Sprung zurück!"), `${s + b} − ${b} = ${s}`] }; },
        () => { const f = rand(12, 40), k = rand(2, 3), g = f + 10 * k + rand(3, 15); return { pic: "🐸 🐸", q: L(`Fred the frog is on ${f}, Fiona on ${g}. Fred hops +10, ${k} times. How far apart are they now?`, `Frosch Fred ist auf ${f}, Fiona auf ${g}. Fred hüpft ${k}-mal +10. Wie weit sind sie jetzt auseinander?`), ans: g - f - 10 * k, steps: [L(`Fred: ${f} + ${10 * k} = ${f + 10 * k}`, `Fred: ${f} + ${10 * k} = ${f + 10 * k}`), `${g} − ${f + 10 * k} = ${g - f - 10 * k}`] }; },
      ] },
    pizza: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const n = pick([4, 6, 8]), a = rand(1, 2), b = rand(1, 2); return { pic: "🍕", q: L(`A pizza has ${n} slices. You eat ${a} and your friend eats ${b}. How many are left?`, `Eine Pizza hat ${n} Stücke. Du isst ${a}, dein Freund isst ${b}. Wie viele sind übrig?`), ans: n - a - b, steps: [L(`Eaten: ${a} + ${b} = ${a + b}`, `Gegessen: ${a} + ${b} = ${a + b}`), `${n} − ${a + b} = ${n - a - b}`] }; },
        () => { const n = pick([2, 3, 4, 5]); return { pic: "🍕🍕", q: L(`Two pizzas, each cut into ${n} slices. How many slices are there?`, `Zwei Pizzas, jede in ${n} Stücke geschnitten. Wie viele Stücke sind es?`), ans: 2 * n, steps: [L(`Double ${n}`, `${n} verdoppeln`), `${n} + ${n} = ${2 * n}`] }; },
      ],
      easy: [
        () => { const n = 8, a = rand(2, 3), b = rand(1, 3); return { pic: "🍕", q: L(`A pizza has ${n} slices. Tom eats ${a}, Mia eats ${b}. How many slices are left?`, `Eine Pizza hat ${n} Stücke. Tom isst ${a}, Mia isst ${b}. Wie viele Stücke sind übrig?`), ans: n - a - b, steps: [L(`Eaten: ${a} + ${b} = ${a + b}`, `Gegessen: ${a} + ${b} = ${a + b}`), `${n} − ${a + b} = ${n - a - b}`] }; },
        () => { const s = pick([4, 6, 8]), k = rand(2, 3); return { pic: P(k, "🍕"), q: L(`There are ${k} pizzas with ${s} slices each. You eat half of ONE pizza. How many slices are left?`, `Es gibt ${k} Pizzas mit je ${s} Stücken. Du isst die Hälfte von EINER Pizza. Wie viele Stücke sind übrig?`), ans: k * s - s / 2, steps: [L(`All slices: ${k} × ${s} = ${k * s}`, `Alle Stücke: ${k} × ${s} = ${k * s}`), L(`Half a pizza = ${s / 2} slices`, `Eine halbe Pizza = ${s / 2} Stücke`), `${k * s} − ${s / 2} = ${k * s - s / 2}`] }; },
      ],
      hard: [
        () => { return { pic: "🍕", q: L("A pizza has 12 slices. You eat 1/4 of it and your friend eats 1/3. How many slices are left?", "Eine Pizza hat 12 Stücke. Du isst 1/4 davon und dein Freund 1/3. Wie viele Stücke sind übrig?"), ans: 5, steps: [L("1/4 of 12 = 3 slices", "1/4 von 12 = 3 Stücke"), L("1/3 of 12 = 4 slices", "1/3 von 12 = 4 Stücke"), "12 − 3 − 4 = 5"] }; },
        () => { const k = pick([2, 3, 4]), s = 8, kids = pick([4, 8].filter(x => (k * s) % x === 0)); return { pic: P(k, "🍕") + " " + P(kids, "🧒"), q: L(`${k} pizzas with ${s} slices each are shared fairly by ${kids} kids. How many slices does each kid get?`, `${k} Pizzas mit je ${s} Stücken werden gerecht an ${kids} Kinder verteilt. Wie viele Stücke bekommt jedes Kind?`), ans: k * s / kids, steps: [L(`All slices: ${k} × ${s} = ${k * s}`, `Alle Stücke: ${k} × ${s} = ${k * s}`), `${k * s} ÷ ${kids} = ${k * s / kids}`] }; },
        () => { const n = pick([12, 15, 18, 21, 24]); return { pic: "🧒🍕", q: L(`${n} kids order. 2/3 of them want pepperoni. How many do NOT want pepperoni?`, `${n} Kinder bestellen. 2/3 von ihnen wollen Salami. Wie viele wollen KEINE Salami?`), ans: n / 3, steps: [L(`1/3 of ${n} = ${n / 3}`, `1/3 von ${n} = ${n / 3}`), L(`2/3 = ${2 * n / 3} want pepperoni`, `2/3 = ${2 * n / 3} wollen Salami`), `${n} − ${2 * n / 3} = ${n / 3}`] }; },
      ] },
    tiles: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const w = rand(2, 4), h = 2; return { pic: "🟧".repeat(w) + " " + "🟧".repeat(w), q: L(`A rug has 2 rows with ${w} tiles in each row. How many tiles?`, `Ein Teppich hat 2 Reihen mit je ${w} Fliesen. Wie viele Fliesen?`), ans: h * w, steps: [L(`Row 1: ${w}, row 2: ${w}`, `Reihe 1: ${w}, Reihe 2: ${w}`), `${w} + ${w} = ${2 * w}`] }; },
        () => { const w = rand(2, 4), h = rand(1, 2); return { pic: "🌻", q: L(`A garden fence has ${w} pieces on top, ${w} at the bottom and ${h} on each side. How many pieces?`, `Ein Gartenzaun hat oben ${w} Stücke, unten ${w} und an jeder Seite ${h}. Wie viele Stücke?`), ans: 2 * w + 2 * h, steps: [L(`Top and bottom: ${w} + ${w} = ${2 * w}`, `Oben und unten: ${w} + ${w} = ${2 * w}`), L(`Sides: ${h} + ${h} = ${2 * h}`, `Seiten: ${h} + ${h} = ${2 * h}`), `${2 * w} + ${2 * h} = ${2 * w + 2 * h}`] }; },
      ],
      easy: [
        () => { const w = rand(3, 5), h = rand(2, 4); return { pic: "🟧", q: L(`A rug is ${h} rows of ${w} tiles. You add one more row. How many tiles now?`, `Ein Teppich hat ${h} Reihen mit je ${w} Fliesen. Du legst noch eine Reihe dazu. Wie viele Fliesen sind es jetzt?`), ans: (h + 1) * w, steps: [L(`Now there are ${h + 1} rows`, `Jetzt sind es ${h + 1} Reihen`), `${h + 1} × ${w} = ${(h + 1) * w}`] }; },
        () => { const s = rand(3, 6); return { pic: "🌻", q: L(`A square garden has sides ${s} long. How many fence pieces go all the way around?`, `Ein quadratischer Garten hat ${s} lange Seiten. Wie viele Zaunstücke braucht man rundherum?`), ans: 4 * s, steps: [L("A square has 4 equal sides", "Ein Quadrat hat 4 gleiche Seiten"), `4 × ${s} = ${4 * s}`] }; },
      ],
      hard: [
        () => { const w = rand(6, 9), h = rand(5, 8), a = rand(2, 3), b = rand(2, 3); return { pic: "🟧🗄️", q: L(`A floor is ${h} × ${w} tiles. A ${a} × ${b} cupboard stands on it. How many tiles can you still see?`, `Ein Boden ist ${h} × ${w} Fliesen groß. Ein ${a} × ${b} Schrank steht darauf. Wie viele Fliesen sieht man noch?`), ans: w * h - a * b, steps: [L(`Whole floor: ${h} × ${w} = ${w * h}`, `Ganzer Boden: ${h} × ${w} = ${w * h}`), L(`Cupboard: ${a} × ${b} = ${a * b}`, `Schrank: ${a} × ${b} = ${a * b}`), `${w * h} − ${a * b} = ${w * h - a * b}`] }; },
        () => { const l = rand(5, 9), w = rand(2, l - 1); return { pic: "🌻", q: L(`A rectangle garden needs ${2 * (l + w)} fence pieces. It is ${l} long. How wide is it?`, `Ein rechteckiger Garten braucht ${2 * (l + w)} Zaunstücke. Er ist ${l} lang. Wie breit ist er?`), ans: w, steps: [L(`Half the fence = one long + one short side: ${2 * (l + w)} ÷ 2 = ${l + w}`, `Der halbe Zaun = eine lange + eine kurze Seite: ${2 * (l + w)} ÷ 2 = ${l + w}`), `${l + w} − ${l} = ${w}`] }; },
        () => { const w = rand(3, 6), l = rand(w + 1, 10); return { pic: "🟧🌻", q: L(`A rectangle floor has ${w * l} tiles and is ${w} wide. How many fence pieces go around it?`, `Ein rechteckiger Boden hat ${w * l} Fliesen und ist ${w} breit. Wie viele Zaunstücke braucht man rundherum?`), ans: 2 * (w + l), steps: [L(`Length: ${w * l} ÷ ${w} = ${l}`, `Länge: ${w * l} ÷ ${w} = ${l}`), L(`Fence: ${l} + ${w} + ${l} + ${w} = ${2 * (w + l)}`, `Zaun: ${l} + ${w} + ${l} + ${w} = ${2 * (w + l)}`)] }; },
      ] },
    dock: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const e = rand(2, 5); return { pic: G(2 * e) + " ➡️ 🧰🧰", q: L(`${2 * e} gems are shared fairly into 2 chests. How many gems in each chest?`, `${2 * e} Edelsteine kommen gerecht in 2 Truhen. Wie viele sind in jeder Truhe?`), ans: e, steps: [L(`Half of ${2 * e}`, `Die Hälfte von ${2 * e}`), `${e} + ${e} = ${2 * e}`] }; },
        () => { const k = rand(2, 3), e = rand(2, 3); return { pic: Array.from({ length: k }, () => "🏴‍☠️" + G(e)).join("  "), q: L(`${k} pirates each get ${e} gems. How many gems is that?`, `${k} Piraten bekommen je ${e} Edelsteine. Wie viele Edelsteine sind das?`), ans: k * e, steps: [Array(k).fill(e).join(" + ") + ` = ${k * e}`] }; },
      ],
      easy: [
        () => { const k = rand(2, 3), e = rand(2, 4), x = rand(1, 3); return { pic: G(k * e) + " ➡️ " + P(k, "🧰"), q: L(`${k * e} gems are shared fairly into ${k} chests. Then each chest gets ${x} more. How many gems are in one chest?`, `${k * e} Edelsteine werden gerecht auf ${k} Truhen verteilt. Dann bekommt jede Truhe noch ${x} dazu. Wie viele sind in einer Truhe?`), ans: e + x, steps: [`${k * e} ÷ ${k} = ${e}`, `${e} + ${x} = ${e + x}`] }; },
        () => { const n = rand(2, 7) * 2 + 1; return { pic: G(n) + " ➡️ 🏴‍☠️🏴‍☠️ 🦜", q: L(`2 pirates share ${n} gems fairly. The leftover gem goes to the parrot. How many does each pirate get?`, `2 Piraten teilen ${n} Edelsteine gerecht. Der übrige geht an den Papagei. Wie viele bekommt jeder Pirat?`), ans: (n - 1) / 2, steps: [L(`The parrot takes 1: ${n} − 1 = ${n - 1}`, `Der Papagei nimmt 1: ${n} − 1 = ${n - 1}`), `${n - 1} ÷ 2 = ${(n - 1) / 2}`] }; },
      ],
      hard: [
        () => { const k = rand(4, 7), e = rand(8, 13), r = rand(1, k - 1), n = k * e + r; return { pic: G(n) + " ➡️ " + P(k, "🧰") + " 🦜", q: L(`${n} gems are shared into ${k} chests, the same in each. Leftovers go to the parrot. How many gems does the parrot get?`, `${n} Edelsteine kommen gerecht in ${k} Truhen. Was übrig bleibt, bekommt der Papagei. Wie viele bekommt der Papagei?`), ans: r, steps: [L(`${k} × ${e} = ${k * e} fits`, `${k} × ${e} = ${k * e} passt`), `${n} − ${k * e} = ${r}`] }; },
        () => { const cap = pick([6, 8, 10]), boats = rand(4, 7), n = cap * (boats - 1) + rand(1, cap - 1); return { pic: "⛵ 🏴‍☠️", q: L(`A boat holds ${cap} pirates. ${n} pirates must cross the sea. How many boats are needed?`, `Ein Boot fasst ${cap} Piraten. ${n} Piraten müssen übers Meer. Wie viele Boote braucht man?`), ans: boats, steps: [L(`${boats - 1} boats carry ${cap * (boats - 1)} pirates`, `${boats - 1} Boote bringen ${cap * (boats - 1)} Piraten`), L(`${n - cap * (boats - 1)} are still waiting — they need one more boat!`, `${n - cap * (boats - 1)} warten noch — sie brauchen noch ein Boot!`), L(`${boats} boats`, `${boats} Boote`)] }; },
        () => { const c = pick([2, 4]), g = rand(11, 25) * 2, s = 2; return { pic: Array.from({ length: c }, () => "🧰" + G(g)).join(" ") + " ➡️ ⛵⛵", q: L(`${c} chests have ${g} gems each. Two ships share all the gems fairly. How many does each ship get?`, `${c} Truhen haben je ${g} Edelsteine. Zwei Schiffe teilen alle gerecht. Wie viele bekommt jedes Schiff?`), ans: c * g / s, steps: [L(`All gems: ${c} × ${g} = ${c * g}`, `Alle: ${c} × ${g} = ${c * g}`), `${c * g} ÷ 2 = ${c * g / 2}`] }; },
      ] },
    dojo: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const d = rand(2, 6); return { pic: "🥋", q: L(`Double ${d}, then add 1.`, `Verdopple ${d} und zähl 1 dazu.`), ans: 2 * d + 1, steps: [`${d} + ${d} = ${2 * d}`, `${2 * d} + 1 = ${2 * d + 1}`] }; },
        () => { const a = rand(2, 8), b = rand(1, 6); return { pic: "🥋", q: `${a} + ${b} + ${10 - a}`, ans: 10 + b, steps: [L(`Find the friends of 10: ${a} + ${10 - a} = 10`, `Such die Zehnerfreunde: ${a} + ${10 - a} = 10`), `10 + ${b} = ${10 + b}`] }; },
      ],
      easy: [
        () => { const n = rand(11, 19), t = rand(3, 8); return { pic: "🥋", q: L(`Double ${n}, then take away ${t}.`, `Verdopple ${n} und nimm dann ${t} weg.`), ans: 2 * n - t, steps: [`${n} + ${n} = ${2 * n}`, `${2 * n} − ${t} = ${2 * n - t}`] }; },
        () => { const a = rand(21, 59); return { pic: "🥋", q: L(`Think of ${a}. Add 9, then add 10. What do you get?`, `Denk an ${a}. Zähl 9 dazu, dann 10. Was kommt raus?`), ans: a + 19, steps: [L(`+9: ${a} + 10 − 1 = ${a + 9}`, `+9: ${a} + 10 − 1 = ${a + 9}`), `${a + 9} + 10 = ${a + 19}`] }; },
      ],
      hard: [
        () => { const n = rand(3, 9); return { pic: "🥋", q: `25 × ${n} × 4`, ans: 100 * n, steps: [L("Swap the order! 25 × 4 = 100", "Tausch die Reihenfolge! 25 × 4 = 100"), `100 × ${n} = ${100 * n}`] }; },
        () => { const n = pick([98, 99]), k = 3; return { pic: "🥋", q: `${n} + ${n} + ${n}`, ans: 3 * n, steps: [L(`Each ${n} is 100 − ${100 - n}`, `Jede ${n} ist 100 − ${100 - n}`), "100 + 100 + 100 = 300", L(`take away 3 × ${100 - n} = ${3 * (100 - n)}: ${3 * n}`, `minus 3 × ${100 - n} = ${3 * (100 - n)}: ${3 * n}`)] }; },
        () => { const d = rand(1, 4), n = d * 10 + 5; return { pic: "🥋", q: `${n} × ${n} − 25`, ans: n * n - 25, steps: [L(`${n} × ${n}: ${d} × ${d + 1} = ${d * (d + 1)}, then 25 → ${n * n}`, `${n} × ${n}: ${d} × ${d + 1} = ${d * (d + 1)}, dann 25 → ${n * n}`), `${n * n} − 25 = ${n * n - 25}`] }; },
      ] },
    pipes: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const a = rand(1, 5), b = rand(1, 4), c = rand(1, a + b - 1); return { pic: "🐙", q: L(`Make the twins equal: ${a} + ${b} = ${c} + ?`, `Mach die Zwillinge gleich: ${a} + ${b} = ${c} + ?`), ans: a + b - c, steps: [`${a} + ${b} = ${a + b}`, `${c} + ${a + b - c} = ${a + b}`] }; },
        () => { const a = rand(2, 9); return { pic: "🐙", q: L(`Make the twins equal: ${a} + ${a} = ? + ${a}`, `Mach die Zwillinge gleich: ${a} + ${a} = ? + ${a}`), ans: a, steps: [L("Both sides have the same numbers!", "Beide Seiten haben die gleichen Zahlen!"), `${a} + ${a} = ${a} + ${a}`] }; },
      ],
      easy: [
        () => { const a = rand(6, 9), b = rand(4, 9); return { pic: "🐙", q: L(`Make the twins equal: ${a} + ${b} = 10 + ?`, `Mach die Zwillinge gleich: ${a} + ${b} = 10 + ?`), ans: a + b - 10, steps: [`${a} + ${b} = ${a + b}`, `${a + b} = 10 + ${a + b - 10}`] }; },
        () => { const a = rand(3, 9), b = rand(3, 9), c = rand(2, Math.min(9, a + b - 1)); return { pic: "🐙", q: L(`Make the twins equal: ${a} + ${b} = ${c} + ?`, `Mach die Zwillinge gleich: ${a} + ${b} = ${c} + ?`), ans: a + b - c, steps: [`${a} + ${b} = ${a + b}`, `${a + b} − ${c} = ${a + b - c}`] }; },
      ],
      hard: [
        () => { const a = rand(31, 68), b = rand(1, 3) * 10 + pick([7, 8, 9]), up = 10 - b % 10; return { pic: "🐙", q: L(`Make the twins equal: ${a} + ${b} = ${a - up} + ?`, `Mach die Zwillinge gleich: ${a} + ${b} = ${a - up} + ?`), ans: b + up, steps: [L(`The left number went DOWN by ${up}…`, `Die linke Zahl ist um ${up} KLEINER geworden…`), L(`…so the right one goes UP by ${up}: ${b} + ${up} = ${b + up}`, `…also wird die rechte um ${up} GRÖSSER: ${b} + ${up} = ${b + up}`)] }; },
        () => { const a = pick([3, 4, 5]), b = rand(4, 9) * 2; return { pic: "🐙", q: L(`Make the twins equal: ${a} × ${b} = ${2 * a} × ?`, `Mach die Zwillinge gleich: ${a} × ${b} = ${2 * a} × ?`), ans: b / 2, steps: [L(`${a} was doubled to ${2 * a}…`, `${a} wurde zu ${2 * a} verdoppelt…`), L(`…so halve ${b}: ${b / 2}`, `…also ${b} halbieren: ${b / 2}`)] }; },
      ] },
    lake: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const k = rand(2, 7); return { pic: "🎯🌊", q: L(`You throw 10 paintballs. ${k} land in the lake. How many land on the grass?`, `Du wirfst 10 Farbkugeln. ${k} landen im See. Wie viele landen auf der Wiese?`), ans: 10 - k, steps: [L(`All 10 minus the ${k} in the lake`, `Alle 10 minus die ${k} im See`), `10 − ${k} = ${10 - k}`] }; },
        () => { const s = rand(2, 4); return { pic: "🟦🚶", q: L(`A square pond has 4 sides, each ${s} m long. You walk around it once. How many metres?`, `Ein quadratischer Teich hat 4 Seiten, jede ${s} m lang. Du gehst einmal herum. Wie viele Meter?`), ans: 4 * s, steps: [`${s} + ${s} = ${2 * s}`, `${2 * s} + ${2 * s} = ${4 * s}`] }; },
      ],
      easy: [
        () => { const k = rand(2, 5), t = 10, m = pick([2, 3]); return { pic: "🎯🌊", q: L(`You throw ${t} paintballs and ${k} land in the lake. If you throw ${t * m}, about how many land in the lake?`, `Du wirfst ${t} Farbkugeln, ${k} landen im See. Wenn du ${t * m} wirfst, wie viele landen ungefähr im See?`), ans: k * m, steps: [L(`${t * m} is ${m} times as many throws`, `${t * m} sind ${m}-mal so viele Würfe`), `${m} × ${k} = ${k * m}`] }; },
        () => { const s = rand(3, 6); return { pic: "🟦🚶", q: L(`A square pond has sides of ${s} m. You walk around it two times. How many metres is that?`, `Ein quadratischer Teich hat ${s} m lange Seiten. Du läufst zweimal rundherum. Wie viele Meter sind das?`), ans: 8 * s, steps: [L(`Once around: 4 × ${s} = ${4 * s} m`, `Einmal rundherum: 4 × ${s} = ${4 * s} m`), `2 × ${4 * s} = ${8 * s}`] }; },
      ],
      hard: [
        () => { const F = pick([100, 200, 400]), part = pick([[1, 4], [1, 2], [3, 4], [1, 5]]), n = 100, hit = n * part[0] / part[1]; return { pic: "🎯🌊", q: L(`The field is ${F} m². You throw ${n} paintballs and ${hit} land in the lake. About how big is the lake (m²)?`, `Das Feld ist ${F} m² groß. Von ${n} Farbkugeln landen ${hit} im See. Wie groß ist der See ungefähr (m²)?`), ans: F * part[0] / part[1], steps: [L(`${hit} out of ${n} = ${part[0]}/${part[1]} of the throws`, `${hit} von ${n} = ${part[0]}/${part[1]} der Würfe`), L(`${part[0]}/${part[1]} of ${F} = ${F * part[0] / part[1]}`, `${part[0]}/${part[1]} von ${F} = ${F * part[0] / part[1]}`)] }; },
        () => { const n = 120, hit = pick([30, 40, 60]), F = n / hit * rand(5, 15) * 10; return { pic: "🎯🌊", q: L(`The field is ${F} m². ${hit} of ${n} paintballs land in the lake. About how big is the lake (m²)?`, `Das Feld ist ${F} m² groß. ${hit} von ${n} Farbkugeln landen im See. Wie groß ist der See ungefähr (m²)?`), ans: F * hit / n, steps: [L(`${hit} of ${n} is 1/${n / hit}`, `${hit} von ${n} ist 1/${n / hit}`), `${F} ÷ ${n / hit} = ${F * hit / n}`] }; },
      ] },
    clock: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const h = rand(1, 6), w = rand(1, 3); return { pic: "🕰️", q: L(`It is ${h} o'clock. What o'clock is it in ${w} hour${w > 1 ? "s" : ""}?`, `Es ist ${h} Uhr. Wie viel Uhr ist es in ${w} Stunde${w > 1 ? "n" : ""}?`), ans: h + w, steps: [`${h} + ${w} = ${h + w}`] }; },
        () => { const n = rand(9, 11), w = 12 - n; return { pic: "🍽️", q: L(`Lunch is at 12 o'clock. It is ${n} o'clock now. How many hours until lunch?`, `Mittagessen ist um 12 Uhr. Jetzt ist es ${n} Uhr. Wie viele Stunden bis zum Essen?`), ans: w, steps: [L(`Count up from ${n} to 12`, `Zähl von ${n} bis 12`), `${n} + ${w} = 12`] }; },
      ],
      easy: [
        () => { const h = rand(1, 6), w = rand(1, 3), d = rand(1, 2); return { pic: "🕰️📺", q: L(`It is ${h} o'clock. The cartoon starts in ${w} hours and lasts ${d} hour${d > 1 ? "s" : ""}. At what o'clock does it end?`, `Es ist ${h} Uhr. Der Zeichentrickfilm fängt in ${w} Stunden an und dauert ${d} Stunde${d > 1 ? "n" : ""}. Um wie viel Uhr ist er zu Ende?`), ans: h + w + d, steps: [L(`It starts at ${h + w} o'clock`, `Er fängt um ${h + w} Uhr an`), `${h + w} + ${d} = ${h + w + d}`] }; },
        () => { const a = pick([15, 20, 30]), b = pick([10, 15]); return { pic: "⏰🏫", q: L(`Getting ready takes ${a} minutes and walking to school ${b} minutes. School starts at 8:00. How many minutes before 8 must you get up?`, `Fertigmachen dauert ${a} Minuten, der Schulweg ${b} Minuten. Die Schule fängt um 8:00 an. Wie viele Minuten vor 8 musst du aufstehen?`), ans: a + b, steps: [L("Add both times", "Zähl beide Zeiten zusammen"), `${a} + ${b} = ${a + b}`] }; },
      ],
      hard: [
        () => { const m = pick([60, 75, 90]), k = 3; return { pic: "⚽", q: L(`Football training lasts ${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}, ${k} times a week. How many minutes is that in a week?`, `Fußballtraining dauert ${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}, ${k}-mal pro Woche. Wie viele Minuten sind das pro Woche?`), ans: m * k, steps: [L(`1 h = 60 min, so one training = ${m} min`, `1 h = 60 min, also ein Training = ${m} min`), `${k} × ${m} = ${m * k}`] }; },
        () => { const t = pick([130, 150, 140]), f = pick([20, 30, 45]); return { pic: "🏃‍♀️⏱️", q: L(`Tom runs the race in ${Math.floor(t / 60)} min ${t % 60} s. Mia is ${f} seconds faster. What is Mia's time in seconds?`, `Tom läuft das Rennen in ${Math.floor(t / 60)} min ${t % 60} s. Mia ist ${f} Sekunden schneller. Wie viele Sekunden braucht Mia?`), ans: t - f, steps: [L(`Tom: 2 min = 120 s, so ${t} s`, `Tom: 2 min = 120 s, also ${t} s`), `${t} − ${f} = ${t - f}`] }; },
        () => { const s = pick([35, 40, 45, 50]), b = pick([30, 40, 45]); return { pic: "🎂⏲️", q: L(`A cake goes in the oven at 5:${s} and bakes for ${b} minutes. How many minutes past 6 o'clock is it ready?`, `Ein Kuchen kommt um 5:${s} Uhr in den Ofen und backt ${b} Minuten. Wie viele Minuten nach 6 Uhr ist er fertig?`), ans: s + b - 60, steps: [L(`From 5:${s} to 6:00 is ${60 - s} min`, `Von 5:${s} bis 6:00 sind es ${60 - s} min`), `${b} − ${60 - s} = ${s + b - 60}`] }; },
      ] },
    seesaw: {
      tiny: [   // level 1 (ages 6–7): numbers within 20, one idea at a time
        () => { const c = rand(1, 3); return { pic: "🐭🐭 ⚖️ ?", q: L(`Two ${c} kg animals sit on the left. One animal sits on the right, same spot. It balances! How heavy is it (kg)?`, `Zwei ${c}-kg-Tiere sitzen links. Ein Tier sitzt rechts, gleicher Platz. Die Wippe ist gerade! Wie schwer ist es (kg)?`), ans: 2 * c, steps: [`${c} + ${c} = ${2 * c}`] }; },
        () => { const l = rand(3, 6), r = rand(1, l - 1); return { pic: "🐶 ⚖️ 🐦", q: L(`Left: ${l} kg. Right: ${r} kg, same spot. How many more kg must go on the right?`, `Links: ${l} kg. Rechts: ${r} kg, gleicher Platz. Wie viele kg müssen rechts noch dazu?`), ans: l - r, steps: [L(`Count up from ${r} to ${l}`, `Zähl von ${r} bis ${l}`), `${r} + ${l - r} = ${l}`] }; },
      ],
      easy: [
        () => { const c = rand(2, 4); return { pic: "🐱🐱 ⚖️ 🐶", q: L(`Two ${c} kg cats sit on the left. One dog sits on the right, same distance. The seesaw is balanced. How heavy is the dog (kg)?`, `Zwei ${c}-kg-Katzen sitzen links. Ein Hund sitzt rechts, gleich weit weg. Die Wippe ist im Gleichgewicht. Wie schwer ist der Hund (kg)?`), ans: 2 * c, steps: [L(`Left: ${c} + ${c} = ${2 * c} kg`, `Links: ${c} + ${c} = ${2 * c} kg`), L(`Balanced means the same: ${2 * c} kg`, `Gleichgewicht heißt gleich viel: ${2 * c} kg`)] }; },
        () => { const l = rand(5, 9), r = rand(1, l - 2); return { pic: "🐶 ⚖️ 🐦", q: L(`Left: a ${l} kg dog. Right: a ${r} kg bird, same distance. How many more kg must go on the right to balance?`, `Links: ein ${l}-kg-Hund. Rechts: ein ${r}-kg-Vogel, gleich weit weg. Wie viele kg müssen rechts noch dazu?`), ans: l - r, steps: [L(`The difference: ${l} − ${r} = ${l - r}`, `Der Unterschied: ${l} − ${r} = ${l - r}`)] }; },
      ],
      hard: [
        () => { const r = pick([2, 3]), w = r * rand(2, 4), d = pick([3, 4, 6].filter(x => (w * x) % r === 0)); return { pic: "⚖️", q: L(`Left: ${w} kg sits ${d} steps from the middle. Right: how heavy must an animal be ${r} steps from the middle to balance (kg)?`, `Links: ${w} kg sitzen ${d} Schritte von der Mitte. Rechts: Wie schwer muss ein Tier ${r} Schritte von der Mitte sein, damit es passt (kg)?`), ans: w * d / r, steps: [L(`Left turning power: ${w} × ${d} = ${w * d}`, `Links: ${w} × ${d} = ${w * d}`), L(`Right must also make ${w * d}: ${w * d} ÷ ${r} = ${w * d / r}`, `Rechts muss auch ${w * d} ergeben: ${w * d} ÷ ${r} = ${w * d / r}`)] }; },
        () => { const a = pick([2, 4, 6]), b = pick([2, 4]); return { pic: "⚖️", q: L(`Left: ${a} kg at 3 steps AND ${b} kg at 1 step. Right: one animal at 2 steps. How heavy must it be (kg)?`, `Links: ${a} kg bei 3 Schritten UND ${b} kg bei 1 Schritt. Rechts: ein Tier bei 2 Schritten. Wie schwer muss es sein (kg)?`), ans: (3 * a + b) / 2, steps: [`${a} × 3 + ${b} × 1 = ${3 * a + b}`, `${3 * a + b} ÷ 2 = ${(3 * a + b) / 2}`] }; },
      ] },
  };

  const BADGE_AT = [1, 3, 6];                                        // 🥉 🥈 🥇 after this many won challenges
  const badgeTier = n => n >= BADGE_AT[2] ? 3 : n >= BADGE_AT[1] ? 2 : n >= BADGE_AT[0] ? 1 : 0;
  const MEDAL = ["", "🥉", "🥈", "🥇"];

  function start(stage, id, lv, api) {
    const pool = C[id][lv <= 1 ? "tiny" : lv <= 2 ? "easy" : "hard"], order = [...pool.keys()].sort(() => Math.random() - 0.5);
    const qs = [pool[order[0]](), pool[order[1 % pool.length]]()];
    let i = 0, shown = 0, tries = 0, busy = false; const score = [];
    const dots = el("div", { class: "dojo-dots" }), board = el("div", { class: "chalk chal" }), side = el("div", { class: "side" });
    const hintBtn = el("button", { class: "small-btn", onclick: () => { if (!busy) { sfx.click(); hint(); } } }, L("💡 Hint (one step)", "💡 Tipp (ein Schritt)"));
    stage.append(el("div", { class: "chal-head" }, L(`🏅 Challenge: ${STATIONS[id].emoji} ${STATIONS[id].name}`, `🏅 Herausforderung: ${STATIONS[id].emoji} ${STATIONS[id].name}`), dots),
      el("div", { class: "row" }, el("div", {}, board, hintBtn), side));
    const kp = keypad(side, { label: L("Answer:", "Ergebnis:"), onEnter: check, maxLen: 5 });
    let stepsEl, qEl;
    function show() {
      const Q = qs[i]; shown = 0; tries = 0; board.innerHTML = "";
      qEl = el("div", { class: "chal-q" }, Q.q); stepsEl = el("div", { class: "steps" });
      board.append(Q.pic ? el("div", { class: "chal-pic" }, Q.pic) : null, qEl, stepsEl);
      kp.clear(); kp.unlock(); dots.innerHTML = "";
      for (let j = 0; j < qs.length; j++) dots.append(el("span", { class: "qdot" + (j < i ? " done s" + score[j] : j === i ? " now" : "") }));
      api.say(i === 0 ? L("A tricky one! Think in two steps. 💡 shows one step at a time.", "Eine knifflige! Denk in zwei Schritten. 💡 zeigt dir einen Schritt.") : L("Last one — you can do it!", "Die letzte — du schaffst das!"));
    }
    function hint() { const Q = qs[i]; if (shown >= Q.steps.length - 1) { api.say(L("That's all the help — the last step is yours!", "Mehr Hilfe gibt's nicht — den letzten Schritt schaffst du!")); return false; }
      stepsEl.append(el("div", { class: "step" }, Q.steps[shown++])); return true; }
    function check(v) {
      if (busy) return; const Q = qs[i];
      if (v === Q.ans) {
        busy = true; kp.lock(); score.push(tries === 0 && shown === 0 ? 3 : tries <= 1 && shown <= 1 ? 2 : 1); sfx.good();
        stepsEl.innerHTML = ""; Q.steps.forEach(s => stepsEl.append(el("div", { class: "step" }, s)));
        api.say(pick(L(["Brilliant thinking! 🧠", "Two steps, no problem!", "Wow, super!"], ["Super gedacht! 🧠", "Zwei Schritte, kein Problem!", "Wow, super!"])));
        api.later(2200, () => { busy = false; i++; if (i < qs.length) show(); else end(); });
      } else {
        tries++; kp.shake(); sfx.soft();
        api.say(hint() ? L("Not yet — here's a step to help.", "Noch nicht — hier ist ein Schritt als Hilfe.") : L("Not yet — look at the steps and try again.", "Noch nicht — schau dir die Schritte an und probier's nochmal."));
      }
    }
    function end() {
      const avg = score.reduce((a, b) => a + b, 0) / score.length, stars = avg >= 2.6 ? 3 : avg >= 1.8 ? 2 : 1;
      api.finish(stars, L(`🏅 Challenge done: ${score.filter(s => s === 3).length} of ${score.length} without help`, `🏅 Herausforderung geschafft: ${score.filter(s => s === 3).length} von ${score.length} ohne Hilfe`));
    }
    show();
    return { qs, async solve() { while (i < qs.length) { kp.enter(qs[i].ans); await wait(2400); } } };
  }
  window.CHALLENGE = { C, start, badgeTier, MEDAL, BADGE_AT };
})();
