# Changelog (newest first) — add an entry for every working session

## 2026-12-12 — v0.9 🧠 mental-math classics in the Dojo
The user pointed to Benjamin & Shermer's *Secrets of Mental Math* and asked for a few of its methods: up to class 6 and chosen for real use. The book's ×11, squares ending in 5, left-to-right adding and complements were already in the Dojo. Added (js/tricks.js; 35 Trick Book cards now):
- **Times left to right** (✖️ tab): the Book card and an area picture for dojo.js's existing `split` generator (47 × 6 = 240 + 42). It now also comes up at level 3.
- **Divide in chunks** `divLtr` (➗, levels 4–5): 156 ÷ 4 = 120 ÷ 4 + 36 ÷ 4, shown as a bar cut into two pieces.
- **Digit-sum leftovers** `digitSum` (➗, level 5): the remainder of n ÷ 9 or ÷ 3 from the digit sum. It is the basis of checking answers ("casting out nines").
- **Round & estimate** `estimate` (➕, levels 3–5): round to tens, or prices to whole euros, then add. It uses the new optional `Q.eq = "≈"` (and `Q.unit`) in dojo.js.
- New Topics angles: 🛒 Round & estimate (➕), and Divide in chunks · digit sums (➗).
- Deliberately left out (too hard or rarely useful up to class 6): 2-digit × 2-digit "close-together", general 2-digit squaring, 3 × 3 digits, the memory/phonetic code, and "same tens, ones make 10" (a nice party trick; it could be added later next to sq5).

## 2026-12-10 — v0.8.1 fixes from play-testing
- 🐙 Octopus Pipes: while dragging, only the start bubble's ring lights up. Before, the twin's ring lit up too, which gave the answer away.
- ⚓ Dock story problems: the picture shows the real number of gems on the dock beside empty chests (`G(n)` in challenge.js: up to 15 drawn as 💎, more as 💎×n). Before, a single 💎 stood for any number.
- 🐸 Frog: mixed hops (an overshoot, then a fix) are explained.
  - The hop line shows where the frog lands after each hop: `98 −20 → 78 −10 → 68 +1 → 69 +1 → 70`.
  - The result adds `story()`: "You jumped back 30 — that's 2 too far — then forward 2: 98 − 30 + 2 = 70".
  - Bug fix: in subtraction the splash message said "hop back", but the fix is a hop forward (+). It now names the right direction and sign.
- The age bands are shown as classes ("Class 1–2 / 3–4 / 5–6", DE "Klasse …"), with "about age …" as a small hint, because school starts at different ages in different countries. The band ids (seed/sprout/tree) and the save are unchanged.

## 2026-12-10 — v0.8 👩‍🏫 teacher mode, SVG island, teacher guide
- Teacher mode (`S.teacher`): turn it on with the switch on the title screen or `?teacher=1` (`?teacher=0` turns it off). It gives:
  - every place unlocked;
  - clickable level dots;
  - ▶ Next step in Dojo demos and hints, instead of auto-play;
  - ✏️ own numbers via `openOwn(id)`, driven by `st.own = { fields, ops?, check?, run }`. Frog: + / − back / − count up. Tiles: r × c. Dojo: a × b shown on the 🇮🇳 crosswise card, with "other ways" buttons.
- The ❓ cards for frog, tiles, dock and dojo have a "👩‍🏫 Look at the numbers before you calculate" cheat-sheet and an "Ask the class" question (`EXPLAIN.PICK`).
- Island map is an inline SVG (adapted from the user's Gemini preview, ids prefixed `isl-`):
  - reef, beach, mountains, waterfall and river, a pond under Frog Pond, the lake, a pier;
  - stepping-stone trails between the open places;
  - flowers that grow with the stars (`FLORA`);
  - island surprises are tappable toys.
  - The animations stop when the device asks for reduced motion.
- TEACHERS.md: a one-page classroom guide (EN + DE). README links it and the GitHub Pages address.

## 2026-12-10 — v0.7 Dojo: 20 new tricks, 🌍 tricks from around the world, first-time intro
- New `js/tricks.js` (merged by dojo.js), in two groups:
  - **Everyday shortcuts:** ÷4, ÷5, halve both, ÷25, left to right, friendly pairs, 1000 − n via 999, ×8, ×15, ×19/×99, percent in your head.
  - **🌍 World tricks:** 🇩🇪 Gauss's rainbow, 🇪🇬 Egyptian doubling, 🇮🇹 Italian lattice, 🇮🇳 vertically & crosswise, 🇯🇵 abacus fives, 🇬🇷 odd numbers build squares, 🖐️ ×9 fingers. Each has an animated chalk picture.
- Trick Book: 31 cards in tabs ➕ ➖ ✖️ ➗ % 🌍. On 🇯🇵 lines, 🇮🇹 lattice and 🇮🇳 crosswise cards, **"Same numbers, other ways"** shows the same multiplication with the other methods or as a 🧱 Tile Yard floor. The user called this key.
- **First-time intro:** the first time a non-obvious trick appears in a round, one animated example plays, then "▶ Got it, my turn!". It is saved in `S.seenTricks` (added to the save with a default; no version bump). Opening a card also counts as seen. Self-explanatory tricks (make 10, doubles, left to right, friends …) skip it.
- The new tricks join Dojo levels (`TRICKS.LEVELS`) and the 📚 topics: ÷ tricks under ➗, world methods under ✖️, percent under 🍕, and 🌍 under 🧠.
- Clock story problem: "1 h" instead of "1 h 0 min".

## 2026-12-10 — v0.6 layout fits one screen + balance fixes (from the Gemini review)
- Layout: Pip's corner never covers buttons. A checker script measured all places and levels at 1280×860 and 1366×768: 45 problems → 0.
  - Boards are capped by the window height and the island scales with the height.
  - Paintball Lake has 3 columns (board | stats, chart, 🎯 buttons | keypad).
  - The Lake ruler button sits in the side column.
  - Trick Book card buttons are above the chalkboard, and the line picture sits beside the steps.
  - Pip's bubble is narrower (max 400px).
  - The clock minute hand no longer covers the 12.
  - The Trick Book title says "the best shortcuts" instead of "top 10".
- Unlock order by age-friendliness: frog 0, pizza 0, tiles 6, clock 14, seesaw 24, dock 36, dojo 50, pipes 65, lake 80. Older bands get a head start (`HEAD_START`: 🌿 −14 ⭐ = 4 places open, 🌳 −36 ⭐ = 6 open).
- Paintball Lake fields stay friendly until L3: 100 m², then 100/200, then 200/50/100. Odd sizes only from L4.
- Seesaw L2: half the rounds are the first lever with doubles (2 kg on spot 4 = 4 kg on spot 2).
- 🏅 Challenges have 3 tiers: new `tiny` (L1, numbers within 20, one idea), `easy` (L2), `hard` (L3–5).

## 2026-12-10 — v0.5 📚 Topics view (teachers & parents)
- User asked for quests grouped by theme, "so a teacher can study a topic from different angles".
- 📚 Topics button on the map → js/topics.js. 9 topics, each listing its "angles" across the places: ➕ adding, ➖ taking away, ✖️ times, ➗ sharing & dividing, 🍕 fractions, 📐 area & perimeter, 🕰️ time, ⚖️ balance & equals, 🧠 smart tricks. Each angle = one place in one mode (e.g. ➖: frog hops back / frog shopkeeper count-up / Dojo −9 & shift tricks / Pipes − twins / story problems).
- Every place is open here (no star lock). A level row pins 1–5 or "👤 own" (the child's level). A round at a pinned level that differs from the child's own level never moves their level.
- Station variants added for this: frog `start(…, "add"|"back"|"up")`, tiles `start(…, "area"|"fence")`, dojo `start(…, [trick keys])`, pipes `start(…, "add"|"sub"|"mul"|"div"|"frac")`.
- core: `playStation(id, challenge, act)`, `replay()`, `leaveRound()` (🏝️ and "Island" go back to the topic when the round came from there).
- Tests: every angle of every topic at pinned levels 1/3/5 + back navigation + ÷ twins.
- The user also pasted Gemini reviews (unlock order, Lake too hard, Seesaw L2 too easy, 3 challenge tiers, player slots, layout overlaps, new places, physics ideas). Recorded in DESIGN.md §7; nothing built from them yet, waiting for the user to choose.

## 2026-12-09 — v0.4 challenges, badges, ❓ explanations
- 🏅 Challenge at every place (js/challenge.js): 2 story questions that need 1–2 extra steps; easy tier for levels 1–2, hard for 3–5; 💡 reveals one step at a time (never the last). ≥ 2 stars → the place's badge (🥉 1 / 🥈 3 / 🥇 6 wins) with a spinning badge, fanfare and confetti; "🏅 My badges" shelf on the map. Challenges don't change the place's level.
- ❓ "How it works" (js/explain.js) per place, from the play bar (any time) and the results card: plain-words idea, one everyday/nature example where it fits (Feynman-style, user's request), plus a grey "for grown-ups" note naming the method.
- Trick Book: 11th card, Japanese line multiplication with an animated drawing; every card has a "❓ Why it works" line.
- Repo: github.com/MaxGnesi/number-island (public).
- Generators are checked for whole, non-negative answers (the test caught a 66.67 lake answer and a negative frog distance).

## 2026-12-09 — v0.3 German, smart ways, Trick Book
- 🇩🇪/🇬🇧 language switch (all text bilingual, German notation · and : and decimal comma).
- 🔁 "new puzzle" button in the play bar (user asked how to get out of / repeat a game).
- Tile Yard "Smart ways" for multiplication as area: ✂️ split at 10, ➕ round up & take away (ghost tiles), 🔄 halve & double (the floor is cut and re-stacked, animated). Using one counts as a smart split.
- Shortcut Dojo 📖 Trick Book with the top-10 mental-math tricks (user asked for "25 × 25 = 625 kind of tricks"); new generators: × 11 digit trick, squares ending in 5, neighbours (19 × 21); they also join Dojo levels 4–5.

## 2026-12-09 — v0.2 gradual unlock + 3 new places
- Places unlock by stars, the same for every age (2 open at start; 🔒 teaser for the next; a NEW! glow). The user found 6 open places confusing.
- New: 🎯 Paintball Lake (Monte Carlo area, ruler-walk perimeter, coastline paradox), 🕰️ Clock Tower (time in 60s, the decimal trap), ⚖️ Seesaw Park (balance / levers).
- Geometry curriculum paste recorded in DESIGN.md §6 as future unlockable places.
- tests/smoke.py: 101 ok, 0 failed.

## 2026-12-09 — v0.1 first playable build (Claude Opus 5.5, from the Red Canyon Dust session)
- Built from the user's pasted Gemini proposals: multi-strategy mental math, tactile mechanics (no multiple choice), Flow puzzles.
- 6 stations: Frog Pond, Tile Yard, Treasure Dock, Pizza Shack, Shortcut Dojo, Octopus Pipes; 5 levels each, adaptive.
- Island hub with 11 star-unlocked decorations, Pip the parrot hints, results card, confetti, WebAudio blips, localStorage save.
- tests/smoke.py: 61 ok, 0 failed, 0 JS errors.
- Not done yet: Strategy Toolbar (DESIGN.md §4), first-time tutorials, translations, git repo/publishing.
