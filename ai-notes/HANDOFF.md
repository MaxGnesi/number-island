# Number Island — handoff notes (start here)

_Last updated: 2026-12-10 (v0.5: 📚 Topics view)._

## What it is
A browser math game for primary school (ages 6–11). The child picks an age band and then plays on an island hub
with 9 stations ("places"). Each station is one math topic, played with hands-on mechanics: hop, slice, deal, cut and drag
pipes, plus a big keypad for typed answers. **There is no multiple choice anywhere.** Each round gives 1–3 stars.
Stars unlock decorations on the island (🌴 ⛵ 🐢 … 🐉).
- **Places unlock gradually by total stars.** The rule is the same for every age, so little ones move on too
  (`UNLOCK` in core.js): frog 0, pizza 0, tiles 6, clock 14, seesaw 24, dock 36, dojo 50, pipes 65, lake 80. Older bands get a head start (`HEAD_START`, use `needFor(id)`): 🌿 opens 4 places at once, 🌳 6.
- Only the next locked place shows on the map, as a 🔒 teaser.
- A newly opened place glows with a "NEW!" tag until it's visited (`S.visited`).
- This was the user's explicit wish: the game had "too much stuff, confusing" when everything was open at once. Pip the parrot 🦜 gives hints in a speech bubble.

## Run / test
- Play: open `index.html` in a browser. It works from `file://` with no server and no build.
- Test: `python3 tests/smoke.py` (Playwright + system Chrome, `channel="chrome"`).
  - It plays every station at levels 1–5 twice, using each round's `solve()`.
  - It also does a real mouse-drag check on Octopus Pipes.
  - It fails on any JS error. Screenshots go to `tests/out/` (gitignored).
  - Single station: `python3 tests/smoke.py frog 3`.
  - It also runs forced variants of the lake (darts and ruler) and the clock (set and convert).
  - It checks the unlock rule.
  - Status at v0.2: 101 ok, 0 failed.

## Files
| file | what |
|---|---|
| `index.html` | screens: `#title`, `#map`, `#play` (+ `#stage`), `#pip`, `#overlay` (results) |
| `css/style.css` | all styling; chunky touch targets (≥ 48px) |
| `js/core.js` | helpers (`el`, `sv`, `svText`, `rand`, `pick`), save, `sfx`, `keypad()`, `confetti()`, `playStation()`, `finish()` (stars + adaptive level + gifts), `showMap()`, `DECOR` list |
| `js/frog.js` | 🐸 Frog Pond — add/subtract on an empty number line with jump cards; BFS finds the fewest hops |
| `js/tiles.js` | 🧱 Tile Yard — multiplication as area with cut lines; fence (perimeter) and tiles (area) |
| `js/dock.js` | ⚓ Treasure Dock — division by dealing gems into chests (chunking), remainder; base-10 rods |
| `js/pizza.js` | 🍕 Pizza Shack — fractions: choose cuts, tap slices, serve; equivalence and sums of 2 orders |
| `js/dojo.js` | 🥋 Shortcut Dojo — 5 mental-math questions per round, keypad, a "💡 trick" that plays step by step; 📖 Trick Book with tabs; first-time intro per trick |
| `js/tricks.js` | more Dojo tricks + 🌍 world tricks: generators `T`, book cards `BOOK`, chalk pictures `DRAW`, `LEVELS` (merged into dojo.js) |
| `js/pipes.js` | 🐙 Octopus Pipes — Flow/Numberlink-style: drag non-crossing pipes between "math twins" |
| `js/lake.js` | 🎯 Paintball Lake — Monte Carlo area (random paintballs, % in lake × field area, a convergence chart). The ruler walk around the shore: a smooth lake settles, a jagged coast keeps growing (coastline paradox) |
| `js/clock.js` | 🕰️ Clock Tower — move the hands with ±1 h/±15/±5 min jump buttons (base 60); durations; min → h+min; the decimal trap 1.5 h = 90 min; seconds |
| `js/seesaw.js` | ⚖️ Seesaw Park — the simplest physics: balance with weight × distance; the plank tilts live; L5 mystery box (find the weight) |
| `js/challenge.js` | 🏅 harder 2-step story questions for every place + badge tiers |
| `js/explain.js` | ❓ "how it works" cards per place (kids + grown-ups) |
| `js/topics.js` | 📚 Topics view: one topic, many places (`TOPICS.T` = topics → items `{ st, how, run?, chal?, lv? }`); all places open, optional pinned level |
| `js/main.js` | title screen and button wiring; `window.NI` debug/test handle |
| `tests/smoke.py` | the automated test |

## How a station works (contract)
`STATIONS.<id> = { id, name, emoji, blurb, x, y, start(stage, level, api) }`
- `x` and `y` are percentages for its button on the island map. Add the id to `STATION_ORDER` in core.js and
  add a `<script>` tag in index.html.
- `start` builds its UI into `stage` (a DOM element) for `level` 1–5. It must return an object with
  `async solve()`, which plays the round correctly through the same code paths a child uses. The test depends on this.
- `api`:
  - `say(text)`: Pip's bubble.
  - `finish(stars, note)`: ends the round and shows the results card.
  - `later(ms, fn)`: a timer that is cancelled when the child leaves. Use it instead of setTimeout.
  - `live()`: whether this round is still the current one.
  - `keypad`, `sfx`, `confetti`.
- Adaptive difficulty is in `finish()` in core.js:
  - Two 3-star rounds in a row → level +1.
  - Two 1-star rounds in a row → level −1.
  - The band sets the starting level: seed 1, sprout 2, tree 3. The UI labels the bands as classes (Class 1–2, 3–4, 5–6), with the age as a hint.
- Star rule of thumb:
  - 3 = right first time, or with the efficient strategy (fewest hops or deals, a smart split).
  - 2 = one slip, or used the hint.
  - 1 = got there in the end.
  - You can never get 0. Every round ends in success.

## Translation (EN/DE)
- Every string is inline `L(en, de)`; plurals `pl(n, en1, enN, de1, deN)`. Never name a variable `L` (use `lv` for levels).
- `loc()` turns × → ·, ÷ → :, 1.5 → 1,5 in German; it runs inside `el`, `svText`, `say`, `setText`, keypad `setLabel`.
- Static HTML: `data-de="…"`; `applyLang()` swaps it. `.langBtn` buttons (title, map, play bar) call `toggleLang()`.

## Extras added after v0.2
- 🔁 button in the play bar = a fresh puzzle at the same place (no stars, no penalty). 🏝️ leaves the round.
- Tile Yard "Smart ways" toolbar (level 3+), only shown when the trick fits the numbers; `STATIONS.tiles.area(stage, lv, api, [r, c])` forces a floor (tests).
- Shortcut Dojo 📖 Trick Book: 35 tricks (`BOOK` in dojo.js + js/tricks.js, incl. 🧠 mental-math classics: times left to right, divide in chunks, digit sums, round & estimate) with rule, animated examples and "Practise this trick" (5 questions of that trick via `start(stage, lv, api, key)`).

- 🏅 Challenges: `CHALLENGE.C[id].easy/hard` = arrays of generators `() => ({ q, ans, steps, pic })`; every answer must be a whole number ≥ 0 (keypad). `playStation(id, true)` plays one; `finish()` skips level changes and counts `S.badges[id]`.
- ❓ `EXPLAIN.X[id]` = `{ t, p: [[en, de]…], g: [en, de] }`; keep it short and kid-readable.

## Teacher mode
`S.teacher` (title switch or `?teacher=1`) turns on: all places open, clickable level dots, ▶ Next step in Dojo demos, and ✏️ own numbers (`st.own`, see core.js `openOwn`). Classroom guide: TEACHERS.md.

## Save
`localStorage["numberIsland.v1"]` = `{ v, band, stars, levels{}, streak{}, slump{}, rounds{}, visited{}, badges{}, seenTricks{}, teacher, sound, lang }` (new keys get defaults from `freshSave()`, so no version bump is needed).
If you change its shape, bump `v` and migrate in `loadSave()`.

## Known gaps / next steps (in rough priority)
1. **Strategy toolbar** ("one problem, three tools"), DESIGN.md §4. A first slice exists: Tile Yard's
   "Smart ways" buttons (split at 10 / round up & take away / halve & double). Extend the idea to Frog Pond and Pizza.
2. Station tutorials: a 5-second "ghost hand" demo the first time a station opens (currently only Pip's text).
3. Tile Yard: show a ✂️ cursor or hint on the cut lines for first-timers; the cut zones are invisible until hovered.
4. More unlockable places from the geometry curriculum (DESIGN.md §3 and §6). Unlocks make adding places cheap: each new one just goes at the end of `UNLOCK`.
5. An "Ages 11–13" band and Tile Yard level 6 (plans with side lengths only, a missing side, L-shape area, triangle = half a rectangle). This was agreed in principle and then paused when the user said it was getting too much.
6. Languages: English + German done (see "Translation" below). Italian would mean extending `L()` to a 3rd argument.
7. Parent/teacher view: the 📚 Topics view exists (v0.5); still missing is *progress per topic*.
8. Open suggestions from the user's Gemini pastes (2026-12-10): see DESIGN.md §7.
9. **The user's agreed queue (2026-12-10), in order:**
   1. ✅ layout + balance fixes (v0.6).
   2. ✅ (v0.7) Dojo: more mental shortcuts (÷4, ÷5, halve both, ÷25, left-to-right, friendly pairs, 1000−n via 999, ×8, ×15, ×19, percentages) and world tricks (Gauss rainbow, Egyptian doubling, odd numbers make squares, ×9 fingers, digit-sum test, lattice). Plus a one-time animated example the first time a non-obvious trick appears, saved in `S.seenTricks`. The user calls this "a must".
   3. ✅ (v0.8) 👩‍🏫 Teacher mode: everything unlocked, clickable level dots, a ▶ next-step button in demos, ✏️ "try your own numbers". Also a "look at the numbers before you calculate" cheat-sheet in the ❓ grown-ups notes (which shortcut fits which numbers, plus one class question).
   4. ✅ (v0.8) SVG island map (the Gemini code / island-preview.html).
   5. Area & perimeter of more shapes; physics places (gears, sink/float, boat race); strategy toolbar.
   6. At the end: push to the public GitHub with a short teacher guide and publish it (GitHub Pages).
8. Sound: only blips; there is no music yet.
9. Repo: github.com/MaxGnesi/number-island (public). Not yet published as a playable page (GitHub Pages would be easy).

## Who the user is
The user also builds "Red Canyon Dust" (~/Games/Red Canyon Dust). They type fast with typos, paste ideas from Gemini,
and like hearing an honest opinion of those ideas before building. Audience: their kids/primary-school children.

## Icon & launcher
- `icons/icon.svg` is the source (a cross-eyed frog in a graduation cap catching a "+"). PNGs are rendered from it with headless Chrome (512/192/180/64).
- Desktop launchers: `~/Desktop/NumberIsland.desktop` and `~/.local/share/applications/number-island.desktop` (Chrome `--app` window, same as Red Canyon Dust).
