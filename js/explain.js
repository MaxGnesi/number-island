"use strict";
// ❓ "How does this work?" — one short, friendly explanation per place, for kids AND teachers/parents.
// Opens from the ❓ button in the play bar (any time — the round waits underneath) and from the results card.
// Style: Feynman-ish — the big idea in plain words, one everyday or nature example where it really fits, then a
// small grey "for grown-ups" note naming the method. Keep each card short; kids read it, not a textbook.
(function () {
  const X = {
    frog: { t: ["Hopping on the number line", "Hüpfen auf dem Zahlenstrahl"], p: [
      ["Adding is hopping forward, taking away is hopping back. The frog doesn't care HOW you get there — only where you land.", "Plus heißt vorwärts hüpfen, minus heißt rückwärts. Dem Frosch ist egal, WIE du hinkommst — nur wo du landest."],
      ["48 + 29 with tiny hops takes forever. Hop +30 and then −1: same lily pad, just 2 hops. It's like taking the lift to floor 30 and walking one step down.", "48 + 29 mit Mini-Hüpfern dauert ewig. Hüpf +30 und dann −1: gleiches Seerosenblatt, nur 2 Sprünge. Wie mit dem Aufzug in den 30. Stock und dann eine Stufe runter."],
      ["Taking away by counting UP: 83 − 67 = how far is it from 67 to 83? 67 → 70 → 80 → 83 is 3 + 10 + 3 = 16. Shopkeepers give change exactly like this!", "Minus durch HOCHzählen: 83 − 67 = wie weit ist es von 67 bis 83? 67 → 70 → 80 → 83 sind 3 + 10 + 3 = 16. So geben Verkäufer Wechselgeld raus!"]],
      g: ["The empty number line: children choose their own jumps, so they build number sense instead of following column rules. Fewer hops = more stars rewards efficient strategies without forcing one.", "Der leere Zahlenstrahl: Kinder wählen ihre eigenen Sprünge und entwickeln Zahlgefühl statt Spaltenregeln. Weniger Sprünge = mehr Sterne belohnt geschickte Wege, ohne einen vorzuschreiben."] },
    pizza: { t: ["Fractions are fair slices", "Brüche sind gerechte Stücke"], p: [
      ["The bottom number tells how many EQUAL slices the pizza is cut into. The top number tells how many slices you take. 3/4 = cut into 4, take 3.", "Die untere Zahl sagt, in wie viele GLEICHE Stücke die Pizza geschnitten ist. Die obere sagt, wie viele du nimmst. 3/4 = in 4 schneiden, 3 nehmen."],
      ["3/4 and 6/8 are the same amount: cut every slice in half and you get twice as many slices, each half as big. Your tummy can't tell the difference!", "3/4 und 6/8 sind gleich viel: Schneid jedes Stück durch, dann hast du doppelt so viele, jedes halb so groß. Dein Bauch merkt keinen Unterschied!"],
      ["An orange comes already split into segments — nature's own fraction kit.", "Eine Orange ist schon in Stücke geteilt — der Bruch-Baukasten der Natur."]],
      g: ["Part-whole fractions with equivalence. A wrong plate shows a 'wanted' vs 'on your plate' bar, so children compare sizes instead of seeing a red cross.", "Bruch als Teil eines Ganzen, mit Gleichwertigkeit. Ein falscher Teller zeigt einen Balken 'bestellt' gegen 'auf dem Teller' — Größen vergleichen statt rotem Kreuz."] },
    tiles: { t: ["Times tables are floors", "Malnehmen ist ein Fliesenboden"], p: [
      ["Area = how many square tiles cover the floor. Every row has the same number of tiles, so rows × tiles-in-a-row counts them all super fast. That's all multiplying is!", "Fläche = wie viele Fliesen den Boden bedecken. Jede Reihe hat gleich viele, also zählt Reihen × Fliesen pro Reihe alles blitzschnell. Mehr ist Malnehmen nicht!"],
      ["Smart ways: cut the floor (5 × 18 = 5 × 10 + 5 × 8), pretend it's bigger and take tiles away (5 × 20 − 5 × 2), or cut it in half and stack it (5 × 18 = 10 × 9). Breaking a chocolate bar doesn't make less chocolate!", "Schlaue Wege: Boden teilen (5 × 18 = 5 × 10 + 5 × 8), so tun als wäre er größer und Fliesen wegnehmen (5 × 20 − 5 × 2), oder halbieren und stapeln (5 × 18 = 10 × 9). Eine Tafel Schokolade zu brechen macht nicht weniger Schokolade!"],
      ["Perimeter is the fence (the edge), area is the floor (the inside). A long thin garden can need a huge fence but have only a tiny lawn.", "Der Umfang ist der Zaun (der Rand), die Fläche ist der Boden (das Innere). Ein langer, dünner Garten braucht viel Zaun, hat aber nur wenig Rasen."]],
      g: ["The area model of multiplication — the same picture later explains the distributive law, long multiplication and (a + b)².", "Das Flächenmodell der Multiplikation — dasselbe Bild erklärt später das Distributivgesetz, das schriftliche Malnehmen und (a + b)²."] },
    dock: { t: ["Dividing is fair sharing", "Teilen ist gerecht verteilen"], p: [
      ["Dividing means sharing so everyone gets the SAME. Pirates are very strict about this!", "Teilen heißt so verteilen, dass jeder GLEICH viel bekommt. Piraten sind da sehr streng!"],
      ["Giving 10 gems to every chest at once is much faster than one by one. Big deals first — that's the secret inside long division.", "Jeder Truhe gleich 10 Edelsteine geben ist viel schneller als einzeln. Erst große Portionen — das ist das Geheimnis der schriftlichen Division."],
      ["The remainder is what's left when there's not enough to go round again. Careful in real life: 50 pirates, 8 per boat = 6 full boats … and 2 pirates still on the beach. You need 7 boats!", "Der Rest ist, was übrig bleibt, wenn es für eine weitere Runde nicht reicht. Vorsicht im echten Leben: 50 Piraten, 8 pro Boot = 6 volle Boote … und 2 Piraten stehen noch am Strand. Man braucht 7 Boote!"]],
      g: ["Division as sharing with partial quotients ('chunking'). Gems are drawn base-10 (rods = 10, dots = 1).", "Division als Verteilen mit Teilquotienten ('Portionieren'). Die Edelsteine sind im Zehnersystem gezeichnet (Stange = 10, Punkt = 1)."] },
    dojo: { t: ["Tricks are clever shortcuts", "Tricks sind schlaue Abkürzungen"], p: [
      ["A trick turns one hard sum into easy ones you already know. It's not magic — every trick has a reason, and you can see it.", "Ein Trick verwandelt eine schwere Aufgabe in leichte, die du schon kannst. Keine Zauberei — jeder Trick hat einen Grund, und man kann ihn sehen."],
      ["× 9 = × 10, then take one away: nine bags of 7 sweets is ten bags minus one bag.", "· 9 = · 10, dann einmal weg: neun Tüten mit 7 Bonbons sind zehn Tüten minus eine Tüte."],
      ["Double & halve: 14 × 5 = 7 × 10. Half as many boxes, each twice as full — the same number of sweets.", "Verdoppeln & halbieren: 14 · 5 = 7 · 10. Halb so viele Kisten, jede doppelt so voll — gleich viele Bonbons."],
      ["The physicist Richard Feynman loved these. Once he raced a man with an abacus: the abacus won at adding, but Feynman won the really hard sum — with a clever shortcut.", "Der Physiker Richard Feynman liebte solche Tricks. Einmal trat er gegen einen Mann mit Abakus an: Beim Plusrechnen gewann der Abakus, aber die richtig schwere Aufgabe gewann Feynman — mit einer schlauen Abkürzung."]],
      g: ["Mental strategies (compensation, doubling/halving, near squares). 💡 shows the steps; a wrong answer shows them automatically. The 📖 Trick Book explains each one.", "Kopfrechenstrategien (Ausgleichen, Verdoppeln/Halbieren, Fast-Quadrate). 💡 zeigt die Schritte, bei einem Fehler erscheinen sie automatisch. Das 📖 Trickbuch erklärt jeden."] },
    pipes: { t: ["= means 'the same amount'", "= heißt 'gleich viel'"], p: [
      ["'=' doesn't mean 'the answer comes next'. It means both sides are twins: 7 + 5 and 12 are the same amount, just dressed differently.", "'=' heißt nicht 'jetzt kommt das Ergebnis'. Es heißt, beide Seiten sind Zwillinge: 7 + 5 und 12 sind gleich viel, nur anders angezogen."],
      ["48 + 29 = 47 + 30: one number gives 1 to the other. Pass a marble from one hand to the other — you're still holding the same marbles.", "48 + 29 = 47 + 30: eine Zahl gibt der anderen 1 ab. Gib eine Murmel von einer Hand in die andere — du hältst immer noch gleich viele Murmeln."],
      ["Pipes can't cross, so think before you draw. Plumbers and electricians plan like this every day.", "Rohre dürfen sich nicht kreuzen, also erst denken, dann zeichnen. Installateure und Elektriker planen jeden Tag so."]],
      g: ["Relational understanding of the equals sign plus a Numberlink-style logic puzzle. Twins are not colour-coded on purpose.", "Relationales Verständnis des Gleichheitszeichens plus ein Numberlink-Logikrätsel. Die Zwillinge sind absichtlich nicht farbig markiert."] },
    lake: { t: ["Measuring with paintballs", "Messen mit Farbkugeln"], p: [
      ["How big is a wiggly lake? You can't count squares. So throw paintballs at random over a field you know. If 1 ball in 4 lands in the water, the lake is about 1/4 of the field.", "Wie groß ist ein wackeliger See? Kästchen zählen geht nicht. Also wirf Farbkugeln zufällig über ein Feld, dessen Größe du kennst. Landet jede 4. Kugel im Wasser, ist der See etwa 1/4 vom Feld."],
      ["Rain does the same! Raindrops fall everywhere, and a lake catches its fair share. 10 throws give a wobbly guess; 1000 throws get really close.", "Regen macht es genauso! Tropfen fallen überall hin, und der See fängt seinen gerechten Anteil. 10 Würfe sind eine wackelige Schätzung, 1000 Würfe kommen ganz nah."],
      ["Coastlines are strange: the shorter your ruler, the more wiggles you measure, so the coast gets LONGER the closer you look.", "Küsten sind seltsam: Je kürzer dein Lineal, desto mehr Zacken misst du — die Küste wird LÄNGER, je genauer du hinschaust."]],
      g: ["The Monte Carlo method (named after a casino because it uses chance) — scientists really use it. The ruler walk shows the coastline paradox (Richardson, Mandelbrot).", "Die Monte-Carlo-Methode (nach einem Casino benannt, weil sie Zufall nutzt) — Forscher benutzen sie wirklich. Der Lineal-Lauf zeigt das Küstenparadox (Richardson, Mandelbrot)."] },
    clock: { t: ["Time counts in sixties", "Die Zeit zählt in Sechzigern"], p: [
      ["Time doesn't count in tens. 60 seconds make a minute and 60 minutes make an hour, so after 9:59 comes 10:00 — not 9:60.", "Die Zeit zählt nicht in Zehnern. 60 Sekunden sind eine Minute, 60 Minuten eine Stunde — nach 9:59 kommt 10:00, nicht 9:60."],
      ["Why 60? About 4000 years ago the Babylonians counted in sixties. 60 splits nicely into halves, thirds, quarters, fifths and sixths — and we still use their idea on every clock!", "Warum 60? Vor etwa 4000 Jahren zählten die Babylonier in Sechzigern. 60 lässt sich schön halbieren, dritteln, vierteln, fünfteln und sechsteln — und wir nutzen ihre Idee noch auf jeder Uhr!"],
      ["The trap: 1.5 hours is one and a HALF hours. Half of 60 is 30, so 1.5 h = 1 h 30 min = 90 min — not 1 h 50 min.", "Die Falle: 1,5 Stunden sind eineinHALB Stunden. Die Hälfte von 60 ist 30, also 1,5 h = 1 h 30 min = 90 min — nicht 1 h 50 min."]],
      g: ["Base-60 vs base-10: the same 'jump' idea as Frog Pond, but crossing :60 starts a new hour. Level 5 targets the common decimal-hours misconception.", "Basis 60 statt Basis 10: dieselbe Sprung-Idee wie am Froschteich, aber bei :60 beginnt eine neue Stunde. Stufe 5 zielt auf den typischen Dezimalstunden-Fehler."] },
    seesaw: { t: ["Levers: weight × distance", "Hebel: Gewicht × Abstand"], p: [
      ["Each side tries to turn the seesaw. Its turning power = weight × distance from the middle. Equal power on both sides = balance.", "Jede Seite will die Wippe drehen. Ihre Drehkraft = Gewicht × Abstand zur Mitte. Gleich viel Kraft auf beiden Seiten = Gleichgewicht."],
      ["That's how a small kid sitting far out can balance a grown-up sitting near the middle.", "Darum kann ein kleines Kind ganz außen einen Erwachsenen nahe der Mitte ausbalancieren."],
      ["Try it: push a door near its hinges — hard! Push near the handle — easy. Scissors, bottle openers and wheelbarrows are levers too. Archimedes said: give me a lever long enough and I'll move the world.", "Probier's aus: Drück eine Tür nahe an den Scharnieren — schwer! Nahe an der Klinke — leicht. Scheren, Flaschenöffner und Schubkarren sind auch Hebel. Archimedes sagte: Gebt mir einen langen Hebel, und ich bewege die Welt."]],
      g: ["The law of the lever (moments): w₁ × d₁ = w₂ × d₂. The plank tilts live, so children see 'too heavy / too light' instead of being marked wrong.", "Das Hebelgesetz (Drehmomente): G₁ × a₁ = G₂ × a₂. Die Wippe kippt live — Kinder sehen 'zu schwer / zu leicht', statt eine Fehlermeldung zu bekommen."] },
  };
  // 👩‍🏫 for teachers: which shortcut fits which numbers — "look at the numbers BEFORE you calculate" (shown in the grown-ups part)
  const ADDSUB = [
    [["Adding a …8 or …9 (48 + 29)", "Plus …8 oder …9 (48 + 29)"], ["round up & give back: + 30 − 1", "aufrunden & zurückgeben: + 30 − 1"]],
    [["Numbers close together (83 − 78)", "Zahlen nah beieinander (83 − 78)"], ["count up like a shopkeeper: 78 → 80 → 83", "ergänzen wie im Laden: 78 → 80 → 83"]],
    [["Taking away a …8 or …9 (83 − 29)", "Minus …8 oder …9 (83 − 29)"], ["move both: 84 − 30", "beide verschieben: 84 − 30"]],
    [["From 100 or 1000 (1000 − 364)", "Von 100 oder 1000 (1000 − 364)"], ["all from 9: 999 − 363", "alle von 9: 999 − 363"]],
    [["Anything else (47 + 36)", "Alles andere (47 + 36)"], ["left to right: tens, then ones", "von links nach rechts: Zehner, dann Einer"]]];
  const MUL = [
    [["Near a ten (7 × 19)", "Nah an einem Zehner (7 · 19)"], ["round up & take away: 7 × 20 − 7", "aufrunden & abziehen: 7 · 20 − 7"]],
    [["One even, one ends in 5 (14 × 5, 16 × 25)", "Eine gerade, eine mit 5 am Ende (14 · 5, 16 · 25)"], ["halve & double: 7 × 10", "halbieren & verdoppeln: 7 · 10"]],
    [["Anything else (6 × 14)", "Alles andere (6 · 14)"], ["split at 10: 6 × 10 + 6 × 4", "bei 10 zerlegen: 6 · 10 + 6 · 4"]]];
  const DIV = [
    [["÷ 2, 4 or 8 (96 ÷ 4)", ": 2, 4 oder 8 (96 : 4)"], ["halve, and halve again: 48 → 24", "halbieren, nochmal halbieren: 48 → 24"]],
    [["÷ 5 (85 ÷ 5)", ": 5 (85 : 5)"], ["double, then ÷ 10: 170 ÷ 10", "verdoppeln, dann : 10: 170 : 10"]],
    [["Both even (72 ÷ 6)", "Beide gerade (72 : 6)"], ["halve both: 36 ÷ 3", "beide halbieren: 36 : 3"]],
    [["Big number (156 ÷ 6)", "Große Zahl (156 : 6)"], ["big chunks first: 20 × 6 = 120, 36 left = 6 × 6 → 26", "große Portionen zuerst: 20 · 6 = 120, Rest 36 = 6 · 6 → 26"]]];
  const PICK = {
    frog: { rows: ADDSUB, ask: ["Don't calculate yet — just look. Is the gap small? Is one number close to a round ten?", "Noch nicht rechnen — nur schauen. Ist der Abstand klein? Ist eine Zahl nah an einem Zehner?"] },
    tiles: { rows: MUL, ask: ["Don't calculate yet — look at the two numbers. Which shortcut would you pick, and why?", "Noch nicht rechnen — schau dir die zwei Zahlen an. Welche Abkürzung nimmst du, und warum?"] },
    dock: { rows: DIV, ask: ["Can I halve? Is it a 5? What big chunk can I take first?", "Kann ich halbieren? Ist es eine 5? Welche große Portion kann ich zuerst nehmen?"] },
    dojo: { rows: [...ADDSUB, ...MUL, ...DIV], ask: ["Before anyone calculates: \"Which trick fits these numbers?\" Let two children explain different choices.", "Bevor jemand rechnet: „Welcher Trick passt zu diesen Zahlen?“ Lass zwei Kinder verschiedene Wege erklären."] },
  };
  function openExplain(id) {
    const x = X[id]; if (!x) return; const st = STATIONS[id], box = $("#explain"); box.innerHTML = "";
    const close = () => { sfx.click(); box.classList.add("hidden"); };
    box.append(el("div", { class: "ex-card" },
      el("h2", {}, `❓ ${st.emoji} ${L(...x.t)}`),
      ...x.p.map(p => el("p", {}, L(...p))),
      el("p", { class: "ex-grown" }, L("For grown-ups: ", "Für Erwachsene: "), L(...x.g)),
      PICK[id] ? el("div", { class: "ex-pick" }, el("b", {}, L("👩‍🏫 Look at the numbers before you calculate:", "👩‍🏫 Erst die Zahlen anschauen, dann rechnen:")),
        el("table", {}, ...PICK[id].rows.map(([w, t]) => el("tr", {}, el("td", {}, L(...w)), el("td", {}, "→ " + L(...t))))),
        el("div", { class: "ex-ask" }, L("Ask the class: ", "Frag die Klasse: "), L(...PICK[id].ask))) : null,
      el("button", { class: "big go", onclick: close }, L("Got it! 👍", "Verstanden! 👍"))));
    box.onclick = e => { if (e.target === box) close(); };
    box.classList.remove("hidden"); sfx.click();
  }
  window.EXPLAIN = { X, PICK, open: openExplain };
})();
