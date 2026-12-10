"use strict";
// Number Island — core: helpers, save, sound, screens, keypad, Pip, results & adaptive levels.
// Read ai-notes/HANDOFF.md before changing things.

// ---------- language (English / Deutsch) ----------
// Every visible string is written inline in both languages: L("Hop!", "Spring!"). Plurals: pl(n, "hop", "hops", "Sprung", "Sprünge").
// loc() turns maths into German school notation when German is on: 3 × 4 → 3 · 4, 72 ÷ 8 → 72 : 8, 1.5 → 1,5.
// el(), svText(), say(), keypad labels and setText() all run loc() — use setText(node, s) instead of node.textContent = s.
const L = (en, de) => S.lang === "de" ? de : en;
const pl = (n, en1, enN, de1, deN) => `${n} ${S.lang === "de" ? (n === 1 ? de1 : deN) : (n === 1 ? en1 : enN)}`;
const loc = s => S.lang !== "de" || typeof s !== "string" ? s : s.replace(/(\d)\.(\d)/g, "$1,$2").replace(/×/g, "·").replace(/÷/g, ":");
const setText = (node, s) => { node.textContent = loc(String(s)); };

// ---------- tiny helpers ----------
const $ = (s, r = document) => r.querySelector(s);
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "class") e.className = v; else if (k === "style") e.style.cssText = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(loc(String(k))));
  return e;
}
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function svText(parent, x, y, txt, attrs = {}) { const t = sv("text", { x, y, "text-anchor": "middle", ...attrs }, parent); t.textContent = loc(String(txt)); return t; }
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
function shake(node) { node.classList.remove("shake"); void node.offsetWidth; node.classList.add("shake"); }

// ---------- game data ----------
const BANDS = { seed: { get label() { return L("🌱 Class 1–2", "🌱 Klasse 1–2"); }, start: 1 }, sprout: { get label() { return L("🌿 Class 3–4", "🌿 Klasse 3–4"); }, start: 2 }, tree: { get label() { return L("🌳 Class 5–6", "🌳 Klasse 5–6"); }, start: 3 } };
const STATIONS = {};                                   // filled by js/<station>.js: { id, get name(), emoji, x, y, get blurb(), start(stage, level, api) }
const STATION_ORDER = ["frog", "pizza", "tiles", "clock", "seesaw", "dock", "dojo", "pipes", "lake"];
// places open gradually by total stars — same rule for every age, so little ones move on too.
// Only the NEXT locked place is shown on the map (as a 🔒 teaser) to keep the island uncluttered.
// Order = how friendly each place is for the youngest; older bands get a head start (🌿 4 places open, 🌳 6).
const UNLOCK = { frog: 0, pizza: 0, tiles: 6, clock: 14, seesaw: 24, dock: 36, dojo: 50, pipes: 65, lake: 80 };
const HEAD_START = { seed: 0, sprout: 14, tree: 36 };
const needFor = id => Math.max(0, (UNLOCK[id] || 0) - (HEAD_START[S.band] || 0));   // stars needed to open a place for this player
const unlocked = id => S.teacher || S.stars >= needFor(id);   // 👩‍🏫 teacher mode opens everything
const MAX_LEVEL = 5;
// island surprises: unlocked at a star total, shown at x/y % on the island map
const decorName = d => L(d.en, d.de);
const DECOR = [
  { need: 3, icon: "🌴", en: "a palm tree", de: "eine Palme", x: 9, y: 50 }, { need: 8, icon: "🦀", en: "a crab", de: "eine Krabbe", x: 93, y: 72 },
  { need: 14, icon: "⛵", en: "a sailing boat", de: "ein Segelboot", x: 92, y: 20 }, { need: 20, icon: "🐢", en: "a sea turtle", de: "eine Meeresschildkröte", x: 7, y: 80 },
  { need: 28, icon: "🏮", en: "a lantern", de: "eine Laterne", x: 63, y: 50 }, { need: 36, icon: "🐳", en: "a whale", de: "ein Wal", x: 90, y: 86 },
  { need: 45, icon: "🌈", en: "a rainbow", de: "ein Regenbogen", x: 48, y: 7 }, { need: 55, icon: "🎈", en: "a balloon", de: "ein Luftballon", x: 95, y: 56 },
  { need: 66, icon: "🏰", en: "a sandcastle", de: "eine Sandburg", x: 66, y: 88 }, { need: 80, icon: "👑", en: "a golden crown", de: "eine goldene Krone", x: 6, y: 64 },
  { need: 100, icon: "🐉", en: "a friendly dragon", de: "ein freundlicher Drache", x: 10, y: 12 },
];

const FLORA = [{ need: 5, x: 342, y: 342, c: "#fff59d", r: 4.5 }, { need: 10, x: 354, y: 350, c: "#ffab91", r: 4 }, { need: 18, x: 330, y: 265, c: "#fff59d", r: 4.2 }, { need: 25, x: 605, y: 305, c: "#f48fb1", r: 4.5 },
  { need: 40, x: 585, y: 245, c: "#fff59d", r: 4.2 }, { need: 60, x: 485, y: 424, c: "#ce93d8", r: 4.5 }, { need: 75, x: 498, y: 416, c: "#fff59d", r: 4 }, { need: 90, x: 296, y: 452, c: "#ffab91", r: 4.5 }];   // flowers on the SVG island (viewBox 1000 × 625)

// ---------- save (localStorage only — see DATA.md) ----------
const SAVE_KEY = "numberIsland.v1";
let S = loadSave();
function freshSave() { return { v: 1, band: null, stars: 0, levels: {}, streak: {}, slump: {}, rounds: {}, visited: {}, badges: {}, seenTricks: {}, teacher: false, sound: true, lang: /^de/i.test(navigator.language || "") ? "de" : "en" }; }
function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.v === 1) return { ...freshSave(), ...s }; } catch (e) { } return freshSave(); }
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
const levelOf = id => S.levels[id] || BANDS[S.band || "seed"].start;

// ---------- sound (tiny WebAudio blips, no files) ----------
let AC = null;
function tone(f, t0, dur, type = "sine", vol = 0.12, slide = null) {
  if (!S.sound) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const t = AC.currentTime + t0, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.05);
}
const sfx = {
  click() { tone(660, 0, 0.06, "triangle", 0.07); },
  hop() { tone(280, 0, 0.2, "sine", 0.14, 720); },
  good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.22, "triangle", 0.1)); },
  soft() { tone(330, 0, 0.14, "sine", 0.09, 270); tone(262, 0.13, 0.2, "sine", 0.08); },
  coin() { tone(988, 0, 0.07, "square", 0.04); tone(1319, 0.06, 0.12, "square", 0.04); },
  splash() { tone(500, 0, 0.25, "sawtooth", 0.04, 90); },
  star() { tone(1175, 0, 0.12, "sine", 0.09); tone(1568, 0.08, 0.2, "sine", 0.09); },
  fanfare() { [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, "triangle", 0.1)); },
};

// ---------- screens ----------
function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id)); $("#pip").style.display = id === "title" ? "none" : ""; }
function say(text) { const b = $("#pipBubble"); b.textContent = loc(text); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); b.style.visibility = text ? "visible" : "hidden"; }

// ---------- keypad (big 0–9 pad; physical keyboard also works) ----------
let activeKeypad = null;
function keypad(parent, { label = "", onEnter, maxLen = 4 }) {
  let val = "", locked = false;
  const lab = el("div", { class: "kp-label" }, label), disp = el("div", { class: "kp-display" }, "?"), grid = el("div", { class: "kp-grid" });
  const root = el("div", { class: "keypad" }, lab, disp, grid);
  const set = v => { val = v; disp.textContent = val || "?"; };
  function press(k) {
    if (locked) return; sfx.click();
    if (k === "⌫") set(val.slice(0, -1));
    else if (k === "✓") { if (val !== "") onEnter(+val, kp); }
    else if (val.length < maxLen) set(val === "0" ? k : val + k);
  }
  for (const k of ["7", "8", "9", "4", "5", "6", "1", "2", "3", "⌫", "0", "✓"]) grid.append(el("button", { class: "kp-key" + (k === "✓" ? " ok" : k === "⌫" ? " del" : ""), onclick: () => press(k) }, k));
  const kp = {
    root, press, value: () => val, clear: () => set(""),
    shake() { shake(disp); set(""); }, lock() { locked = true; root.classList.add("locked"); }, unlock() { locked = false; root.classList.remove("locked"); },
    setLabel(t) { lab.textContent = loc(t); }, enter(n) { set(String(n)); press("✓"); },   // enter(): used by tests/solve()
  };
  parent.append(root); activeKeypad = kp; return kp;
}
document.addEventListener("keydown", e => {
  const ex = $("#explain"); if (ex && !ex.classList.contains("hidden")) { if (e.target.tagName === "INPUT") return; if (e.key === "Escape" || e.key === "Enter") ex.classList.add("hidden"); return; }
  if (!$("#overlay").classList.contains("hidden")) { if (e.key === "Enter") $("#resNext").click(); return; }
  const kp = activeKeypad; if (!kp || !document.body.contains(kp.root)) return;
  if (/^[0-9]$/.test(e.key)) kp.press(e.key); else if (e.key === "Backspace") kp.press("⌫"); else if (e.key === "Enter") kp.press("✓"); else return;
  e.preventDefault();
});

// ---------- confetti ----------
function confetti(n = 50) {
  const cols = ["#ff7043", "#ffca28", "#66bb6a", "#42a5f5", "#ab47bc", "#ec407a"];
  for (let i = 0; i < n; i++) {
    const c = el("div", { class: "confetti", style: `left:${Math.random() * 100}vw;background:${pick(cols)};animation-delay:${Math.random() * 0.3}s;animation-duration:${1.2 + Math.random()}s;transform:rotate(${rand(0, 360)}deg)` });
    document.body.append(c); setTimeout(() => c.remove(), 2600);
  }
}

// ---------- playing a station ----------
let CUR = null, TOKEN = 0;           // CUR = { id, level, token, round }; round = whatever start() returned (has solve() for tests)
function makeApi(token) {
  const live = () => CUR && CUR.token === token;
  return {
    live, sfx, keypad, confetti,
    say: t => { if (live()) say(t); },
    finish: (stars, note) => { if (live()) finish(stars, note); },
    later: (ms, fn) => setTimeout(() => { if (live()) fn(); }, ms),   // timers that die when the player leaves the round
  };
}
// act (from the 📚 topic view) = { tid, level, run?, chal?, label } — plays one "angle" of a topic at a chosen level
function playStation(id, challenge = false, act = null) {
  const st = STATIONS[id], token = ++TOKEN; if (act && act.chal) challenge = true;
  const level = act ? act.level : levelOf(id);
  CUR = { id, level, token, ended: false, challenge, act }; S.visited[id] = true; save();
  $("#overlay").classList.add("hidden"); show("play");
  $("#playTitle").textContent = (act ? act.label + " · " : "") + `${st.emoji} ${st.name}` + (challenge ? " 🏅" : ""); $("#playStars").textContent = S.stars;
  // 👩‍🏫 teacher mode: the level dots are buttons (jump straight to any level); ✏️ = type your own numbers
  $("#levelDots").innerHTML = ""; for (let i = 1; i <= MAX_LEVEL; i++) $("#levelDots").append(el("span", { class: "dot" + (i <= level ? " on" : "") + (S.teacher ? " pick" : ""), title: L(`Level ${i}`, `Stufe ${i}`),
    onclick: () => { if (!S.teacher) return; sfx.click(); if (CUR.act) CUR.act = { ...CUR.act, level: i }; else { S.levels[id] = i; save(); } replay(); } }));
  $("#ownBtn").style.display = S.teacher && st.own ? "" : "none";
  $("#levelDots").title = L(`Level ${level}`, `Stufe ${level}`);
  const stage = $("#stage"); stage.innerHTML = ""; stage.className = "st-" + id; activeKeypad = null;
  const api = makeApi(token);
  CUR.round = (challenge ? CHALLENGE.start(stage, id, level, api) : act && act.run ? act.run(stage, level, api) : st.start(stage, level, api)) || {};
}
// ✏️ "your own numbers" (teacher mode): st.own = { fields: [[label, min, max]…], ops?: [[id, label]…], check?(vals, op) → error text, run(stage, api, vals, op) }
function openOwn(id) {
  const st = STATIONS[id], o = st.own, box = $("#explain"); if (!o) return; box.innerHTML = "";
  const ins = o.fields.map(([lab, lo, hi]) => el("input", { type: "number", min: lo, max: hi, class: "own-in", "aria-label": lab, placeholder: lab }));
  let op = o.ops ? o.ops[0][0] : null; const err = el("div", { class: "own-err" });
  const opRow = o.ops ? el("div", { class: "cards" }, ...o.ops.map(([k, lab]) => el("button", { class: "card-btn" + (k === op ? " on" : ""), onclick: e => { op = k; opRow.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === e.currentTarget)); } }, lab))) : null;
  const go = () => { const v = ins.map(i => Math.round(+i.value)), bad = o.fields.findIndex(([, lo, hi], n) => !(ins[n].value !== "" && v[n] >= lo && v[n] <= hi));
    const msg = bad >= 0 ? L(`${o.fields[bad][0]}: a number from ${o.fields[bad][1]} to ${o.fields[bad][2]}`, `${o.fields[bad][0]}: eine Zahl von ${o.fields[bad][1]} bis ${o.fields[bad][2]}`) : o.check && o.check(v, op);
    if (msg) { setText(err, msg); return; } box.classList.add("hidden"); sfx.click();
    playStation(id, false, { level: CUR ? CUR.level : levelOf(id), label: "✏️", run: (stage, lv, api) => o.run(stage, api, v, op) }); };
  box.append(el("div", { class: "ex-card own-card" }, el("h2", {}, L(`✏️ Your own numbers — ${st.emoji} ${st.name}`, `✏️ Eigene Zahlen — ${st.emoji} ${st.name}`)),
    el("p", {}, L("Type today's problem from your lesson and show it on the board.", "Tipp die Aufgabe aus deiner Stunde ein und zeig sie an der Tafel.")),
    el("div", { class: "own-row" }, ins[0], o.sep || "", ins[1] || null), opRow, err,
    el("div", { class: "btns" }, el("button", { class: "big go", onclick: go }, L("▶ Show it", "▶ Zeigen")), el("button", { class: "big", onclick: () => box.classList.add("hidden") }, L("Cancel", "Abbrechen")))));
  box.onclick = e => { if (e.target === box) box.classList.add("hidden"); };
  box.classList.remove("hidden"); ins[0].focus();
  ins.forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") go(); e.stopPropagation(); }));
}
const replay = (challenge = CUR.challenge) => playStation(CUR.id, challenge, CUR.act);   // same place (and same topic angle)
const leaveRound = () => CUR && CUR.act && CUR.act.tid ? TOPICS.show(CUR.act.tid) : showMap();                                            // back to where the round was started from
function finish(stars, note) {
  if (!CUR || CUR.ended) return; CUR.ended = true;
  const id = CUR.id; stars = Math.max(1, Math.min(3, stars | 0));
  const before = S.stars; S.stars += stars; S.rounds[id] = (S.rounds[id] || 0) + 1;
  let lv = levelOf(id); const msgs = []; let badge = null;
  if (CUR.challenge) {                         // challenges don't move the level; ≥ 2 stars counts towards the place's badge
    if (stars >= 2) { const t0 = CHALLENGE.badgeTier(S.badges[id] || 0); S.badges[id] = (S.badges[id] || 0) + 1; const t1 = CHALLENGE.badgeTier(S.badges[id]); if (t1 > t0) badge = { id, tier: t1 }; }
    else msgs.push(L("So close! Win a challenge with 2 or 3 stars to earn the badge.", "Knapp! Schaff eine Herausforderung mit 2 oder 3 Sternen für das Abzeichen."));
  } else if (CUR.level !== lv) { /* 📚 topic round at a level other than the child's own: don't move the level */ }
  else if (stars === 3) { S.streak[id] = (S.streak[id] || 0) + 1; S.slump[id] = 0; if (S.streak[id] >= 2 && lv < MAX_LEVEL) { lv++; S.streak[id] = 0; msgs.push(L(`⬆️ Level ${lv} unlocked!`, `⬆️ Stufe ${lv} freigeschaltet!`)); } }
  else if (stars === 1) { S.slump[id] = (S.slump[id] || 0) + 1; S.streak[id] = 0; if (S.slump[id] >= 2 && lv > 1) { lv--; S.slump[id] = 0; msgs.push(L("Next one is a bit easier — you've got this!", "Die nächste ist etwas leichter — du schaffst das!")); } }
  else { S.streak[id] = 0; S.slump[id] = 0; }
  if (!CUR.challenge) S.levels[id] = lv;
  const gifts = DECOR.filter(d => d.need > before && d.need <= S.stars);
  for (const sid of STATION_ORDER) if (needFor(sid) > before && needFor(sid) <= S.stars) msgs.push(L(`🗺️ New place on the island: ${STATIONS[sid].emoji} ${STATIONS[sid].name}!`, `🗺️ Neuer Ort auf der Insel: ${STATIONS[sid].emoji} ${STATIONS[sid].name}!`));
  save();
  if (stars >= 2) confetti(stars === 3 ? 60 : 25);
  if (badge) setTimeout(() => confetti(120), 1400);
  setTimeout(() => showResult(stars, note, msgs, gifts, badge), 600);
}
function showResult(stars, note, msgs, gifts, badge) {
  const rs = $("#resStars"); rs.innerHTML = "";
  for (let i = 0; i < 3; i++) { const s = el("span", { class: "rstar" + (i < stars ? " got" : "") }, "⭐"); s.style.animationDelay = i * 0.25 + "s"; rs.append(s); if (i < stars) setTimeout(sfx.star, 250 * i + 200); }
  setText($("#resNote"), note || "");
  const ex = $("#resExtra"); ex.innerHTML = "";
  for (const m of msgs) ex.append(el("div", { class: "msg" }, m));
  for (const g of gifts) { ex.append(el("div", { class: "gift" }, L(`🎁 New on your island: ${g.icon} ${decorName(g)}!`, `🎁 Neu auf deiner Insel: ${g.icon} ${decorName(g)}!`))); setTimeout(sfx.fanfare, 900); }
  if (badge) { const st = STATIONS[badge.id], next = CHALLENGE.BADGE_AT[badge.tier];
    ex.prepend(el("div", { class: "badge-win" }, el("div", { class: "badge-big" }, el("span", {}, st.emoji), el("b", {}, CHALLENGE.MEDAL[badge.tier])),
      el("div", { class: "badge-txt" }, L(`${["", "Bronze", "Silver", "GOLD"][badge.tier]} badge: ${st.name}!`, `${["", "Bronze", "Silber", "GOLD"][badge.tier]}-Abzeichen: ${st.name}!`)),
      next ? el("div", { class: "badge-next" }, L(`Win ${next - S.badges[badge.id]} more challenge${next - S.badges[badge.id] > 1 ? "s" : ""} here for ${CHALLENGE.MEDAL[badge.tier + 1]}`, `Noch ${next - S.badges[badge.id]} Herausforderung${next - S.badges[badge.id] > 1 ? "en" : ""} hier für ${CHALLENGE.MEDAL[badge.tier + 1]}`)) : null));
    setTimeout(sfx.fanfare, 700); setTimeout(sfx.fanfare, 1500); }
  $("#resChal").textContent = loc(CUR && CUR.challenge ? L("🏅 Another challenge", "🏅 Noch eine Herausforderung") : L("🏅 Challenge!", "🏅 Herausforderung!"));
  $("#overlay").classList.remove("hidden"); $("#playStars").textContent = S.stars;
}

// ---------- island map ----------
function showMap() {
  CUR = null; activeKeypad = null; $("#overlay").classList.add("hidden"); show("map");
  $("#mapStars").textContent = S.stars; $("#soundBtn").textContent = S.sound ? "🔊" : "🔇";
  const isl = $("#island"); isl.querySelectorAll(".station,.decor").forEach(n => n.remove());
  // island surprises are little toys: tap one and it jumps (and makes a sound)
  for (const d of DECOR) if (S.stars >= d.need) { const b = el("button", { class: "decor", style: `left:${d.x}%;top:${d.y}%`, title: decorName(d), onclick: () => {
    b.classList.remove("poke"); void b.offsetWidth; b.classList.add("poke"); if (d.icon === "🐳" || d.icon === "🐢") sfx.splash(); else if (d.icon === "🐉") { sfx.fanfare(); confetti(18); } else sfx.hop(); } }, d.icon); isl.append(b); }
  // stepping-stone trails between the open places (in unlock order) and flowers that grow with the stars
  const trails = $("#islTrails"), flora = $("#islFlora"), open = STATION_ORDER.filter(unlocked); trails.innerHTML = ""; flora.innerHTML = "";
  for (let i = 1; i < open.length; i++) { const a = STATIONS[open[i - 1]], b = STATIONS[open[i]], ax = a.x * 10, ay = a.y * 6.25, bx = b.x * 10, by = b.y * 6.25;
    sv("path", { d: `M${ax},${ay} Q${(ax + bx) / 2},${(ay + by) / 2 - 22} ${bx},${by}` }, trails); }
  for (const f of FLORA) if (S.stars >= f.need) sv("circle", { cx: f.x, cy: f.y, r: f.r, fill: f.c }, flora);
  const fresh = STATION_ORDER.filter(id => unlocked(id) && !S.visited[id] && S.stars > 0), lockedNext = STATION_ORDER.find(id => !unlocked(id));
  for (const id of STATION_ORDER) {
    const st = STATIONS[id], lv = levelOf(id);
    if (!unlocked(id)) { if (id === lockedNext) isl.append(el("div", { class: "station locked", style: `left:${st.x}%;top:${st.y}%`, title: L("Earn stars to open", "Sammle Sterne zum Öffnen") },
      el("span", { class: "st-emoji" }, "🔒"), el("span", { class: "st-name" }, L("New place", "Neuer Ort")), el("span", { class: "st-lv" }, L(`opens at ${needFor(id)} ⭐`, `öffnet bei ${needFor(id)} ⭐`)))); continue; }
    isl.append(el("button", { class: "station" + (fresh.includes(id) ? " new" : ""), style: `left:${st.x}%;top:${st.y}%`, onclick: () => { sfx.click(); playStation(id); } },
      el("span", { class: "st-emoji" }, st.emoji), el("span", { class: "st-name" }, st.name), el("span", { class: "st-blurb" }, st.blurb),
      el("span", { class: "st-lv" }, "★".repeat(lv) + "☆".repeat(MAX_LEVEL - lv))));
  }
  const shelf = $("#badgeShelf"); shelf.innerHTML = ""; const got = STATION_ORDER.filter(id => S.badges[id] && CHALLENGE.badgeTier(S.badges[id]));
  shelf.append(el("span", { class: "shelf-lbl" }, L("🏅 My badges:", "🏅 Meine Abzeichen:")));
  if (!got.length) shelf.append(el("span", { class: "shelf-none" }, L("none yet — try a 🏅 Challenge in any place!", "noch keine — probier eine 🏅 Herausforderung an einem Ort!")));
  for (const id of got) shelf.append(el("span", { class: "shelf-b", title: STATIONS[id].name }, STATIONS[id].emoji, CHALLENGE.MEDAL[CHALLENGE.badgeTier(S.badges[id])]));
  const next = DECOR.find(d => d.need > S.stars);
  setText($("#nextGift"), next ? L(`🎁 next surprise at ${next.need} ⭐`, `🎁 nächste Überraschung bei ${next.need} ⭐`) : L("🏆 Island complete!", "🏆 Insel komplett!"));
  if (fresh.length) { say(L(`A new place opened: ${STATIONS[fresh[0]].emoji} ${STATIONS[fresh[0]].name}! Tap it!`, `Ein neuer Ort ist offen: ${STATIONS[fresh[0]].emoji} ${STATIONS[fresh[0]].name}! Tipp drauf!`)); return; }
  say(S.stars === 0 ? L("Hi, I'm Pip! Tap the frog or the pizza to start!", "Hallo, ich bin Pip! Tipp auf den Frosch oder die Pizza!") : pick([L("Where to next?", "Wohin als Nächstes?"), L("Every star makes the island grow!", "Jeder Stern lässt die Insel wachsen!"),
    lockedNext ? L(`${needFor(lockedNext) - S.stars} more stars to open a new place!`, `Noch ${needFor(lockedNext) - S.stars} Sterne bis zu einem neuen Ort!`) : L("You opened every place!", "Du hast alle Orte geöffnet!"),
    L("Try a place you haven't played yet!", "Probier einen Ort, den du noch nicht gespielt hast!"), next ? L(`${next.need - S.stars} more stars for a surprise!`, `Noch ${next.need - S.stars} Sterne bis zur Überraschung!`) : L("You found every surprise!", "Du hast alle Überraschungen gefunden!")]));
}

// ---------- language switch ----------
// static HTML: elements with data-de="…" (German innerHTML); the English original is kept in data-en.
function applyLang() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-de]").forEach(n => { if (!n.dataset.en) n.dataset.en = n.innerHTML; n.innerHTML = S.lang === "de" ? n.dataset.de : n.dataset.en; });
  const ag = $("#againBtn"); if (ag) ag.title = L("New puzzle, same place", "Neue Aufgabe, gleicher Ort");
  const wb = $("#whyBtn"); if (wb) wb.title = L("How does this work?", "Wie funktioniert das?");
  const cb = $("#chalBtn"); if (cb) cb.title = L("🏅 Challenge: 2 harder questions, earn a badge", "🏅 Herausforderung: 2 schwerere Aufgaben, gewinn ein Abzeichen");
  document.querySelectorAll(".langBtn").forEach(b => { b.textContent = S.lang === "de" ? "🇬🇧 English" : "🇩🇪 Deutsch"; });
}
function toggleLang() {
  S.lang = S.lang === "de" ? "en" : "de"; save(); applyLang(); sfx.click();
  if ($("#title").classList.contains("on")) NI.showTitle(); else if ($("#map").classList.contains("on")) showMap(); else if ($("#topics").classList.contains("on")) TOPICS.show(); else if (CUR) replay();   // a round restarts in the new language
}
