# Number Island — design notes

## 1. Principles (keep these)
- **The mechanic is the math.** Kids hop, slice, deal, cut and connect. Typed answers use a big 0–9 keypad.
  Never use multiple choice: kids guess 1-in-4 and it feels like a school quiz.
- **Visual self-correction instead of ✗.**
  - The frog splashes "2 too far".
  - A short fence leaves a blinking gap; a long one leaves spare pieces.
  - The pizza shows "wanted" and "your plate" bars side by side.
  - Dealing too many gems shakes the pile: "needs 20, only 13 left".
- **Efficiency earns stars, so shortcuts are discovered, not lectured.** Fewer hops or deals, or a smart cut at
  10, earns ⚡. Any correct method still passes.
- **No timers and no lives.** A round always ends in success (1–3 stars). The Dojo has a 🔥 streak, never a clock.
- **Short text, big type, Pip speaks in one line.** Ages 6–7 can't read paragraphs.

## 2. Stations and levels (v0.1)
| station | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| 🐸 Frog Pond | ±, totals ≤ 20; cards ±1, +2, +5 | to 50, ±10 | near-tens (x7/x8/x9) to 100, +20 card | count-up subtraction (shopkeeper) | 3-digit, +50, +100 |
| 🧱 Tile Yard | count tiles, tap rows to skip-count | tables ≤ 10×10; 40% fence (perimeter) | 3–9 × 11–19 split at 10; fence + area | ×12–29 | 2-digit × 2-digit (two cuts); L-shapes with 2 notches |
| ⚓ Treasure Dock | ≤ 12 into 2–3, deal 1/2 | ≤ 30, deal 5 | remainders, deal 10 | ≤ 100, deal 20 | ≤ 200 into up to 9 chests, deal 50 |
| 🍕 Pizza Shack | 1/2, 1/3, 1/4 | 2/3, 3/4, 5/6, 3/8 | equivalent only (that knife is missing) | two orders on one plate (1/4 + 1/2) | sums needing 12ths |
| 🥋 Shortcut Dojo | make-ten, doubles, tens+ones | +9/−9, ×5 = half ×10, ×10 | compensation, shift-both, ×4, ×9 | double & halve, split multiply | +98/+199, ×11, ×25 |
| 🐙 Octopus Pipes | 4×4, a+b ↔ n, n ↔ dots | 5×5, +, ×2/5/10 | shortcut twins (48+29 ↔ 47+30, 9×n ↔ 10n−n) | ×, ÷, fraction twins | ×25 ↔ ×100, double/halve, shift-both |

Pipes puzzles are generated from random non-crossing walks, so they are always solvable. Twins are not
colour-coded, so the child has to do the math to know which bubbles pair up.

## 2b. Places added in v0.2 (unlock at 50 / 65 / 80 ⭐)
| place | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| 🎯 Paintball Lake | 10×10 field (100 m²), so % = m² | field 100 or 200 m² | work out the field area first, then % × area | + 40% ruler-walk perimeter rounds (4/2/1 m sticks, then tiny ones automatically) | + jagged coastline: the measurement keeps growing (coastline paradox) |
| 🕰️ Clock Tower | o'clock / half past | quarter past / to | 5-minute times | durations ("the film lasts 1 h 40") or min → h+min with 60-bars | 1.5 h = ? min (the decimal trap), seconds → min+s, h+min → min |
| ⚖️ Seesaw Park | same animal, same spot | two light ones = one heavy | lever: a lighter animal further out | two animals on the left | mystery box: balance, then ? × d = torque |

Lake star rule: from L2 a ⚡ 3-star result needs ≥ 1000 paintballs, which rewards collecting more data.

## 3. Curriculum still missing (ideas from the user's Gemini chats)
- Time: analog clock (drag the hands).
- Money: make change at a shop. This fits the "shopkeeper count-up" in Frog Pond.
- Measurement: cm/m, g/kg.
- Symmetry: paint tiles mirrored across a line.
- Angles: rotate a lighthouse beam to 90°, acute or obtuse.
- 3D solids: faces, edges and vertices; volume from unit cubes.
- Division as "flip to multiply" (4 × ? = 72) using the area grid.

## 4. Proposed v0.3 — the Strategy Toolbar (the user pasted this 2026-12-09; not built yet)
Idea: every problem can be solved with any of 3 "tools". Each tool physically transforms the numbers in its own
way, and the smartest tool for those particular numbers finishes in the fewest moves and earns ⚡.
- **+ (48 + 29):**
  - 🐸 Jumper (number line). Built already.
  - 🧲 Magnet (compensation): drag 1 cube from 48 to 29 → 47 + 30.
  - 🧱 Stacker (place value): tens with tens, and 10 ones fuse into a rod.
- **− (83 − 58):**
  - 🏪 Shopkeeper count-up. Built as Frog L4.
  - ⚖️ Balance slider: shift both numbers together, +2 → 85 − 60.
  - 🔨 Breaker: smash a 10-rod into ones (borrowing).
- **× (14 × 6, 16 × 25):**
  - ✂️ Area slicer. Built in Tile Yard.
  - ⚙️ Halve & double gear: 16×25 → 8×50 → 4×100.
  - 🎯 Near-ten stamp: 9×7 = 10×7 − one row.
- **÷ (72 ÷ 4):**
  - 💰 Chunk cannon. Built in Treasure Dock.
  - ⚖️ Halve both: 72÷4 → 36÷2.
  - 🪞 Flip to multiply: 4 × ? = 72.
- **Extras:**
  - Race a goofy "Slow Robot" that grinds through borrowing (102 − 97) while the kid uses count-up (+3, +2) and wins.
  - Unlock 1 tool per world, each with a 5-second guided first move. No walls of text.

**Assessment and suggested plan:** this is the best of the pasted ideas, and it fits our architecture.
- Several tools already exist as separate stations. v0.3 can add a toolbar inside Frog Pond (+/−) and inside Tile Yard (×).
- Do it in this order:
  1. 🧲 Magnet + ⚖️ Balance slider. These are cheap: one problem panel with draggable cubes.
  2. ⚙️ Gear.
  3. Slow Robot race.
- Score ⚡ by comparing the child's move count with the best tool's move count, the same as the hop BFS in frog.js.
- Risk: three tools per problem can overwhelm ages 6–7. Show the toolbar only from Level 3 or from age band 🌿.

## 5. Rejected / parked
- Plain flash-card quizzes and 4-button multiple choice (see §1).
- Countdown timers (stress for young kids). Possible later as an opt-in "challenge mode" for older kids.

## 6. Primary geometry curriculum (pasted by the user 2026-12-09) → candidate unlockable places
Already covered:
- perimeter vs area (Tile Yard fence and tiles);
- L-shapes (Tile Yard L4–5);
- area by rows × columns;
- Flow-connect (Octopus Pipes).

Candidates, best first (all visual, little text):
1. **🪞 Mirror Pond — symmetry**: paint tiles to mirror a pattern across a vertical, horizontal, then diagonal line. Ages 6–10.
2. **🗺️ Treasure Map — coordinates (x, y)**: plot points to dig, then translate or reflect a shape. Ages 9–11.
3. **🔦 Lighthouse — angles**: rotate a beam to 90° / acute / obtuse / 180°, then use a protractor in degrees; the angles of a triangle add up to 180°. Ages 8–11.
4. **🤖 Robot Path — turns & directions**: program a robot with forward, quarter-turn and half-turn on a grid. Ages 6–8. A good early unlock.
5. **📦 Box Factory — 3D**: fold nets into cubes or pyramids; count faces, edges and vertices; volume = l × w × h with unit cubes. Ages 8–11.
6. **🔺 Shape families**: sort triangles and quadrilaterals by dragging them into hoops (equilateral/isosceles/right; square/rhombus/parallelogram/trapezoid). Ages 8–10.
7. Circles intro (radius, diameter = 2 × r). This could fit inside Pizza Shack at a high level.

Keep the unlock order gentle: younger topics (robot turns, mirror) should unlock before older ones (protractor, coordinates).

## 7. Gemini review + ideas pasted 2026-12-10
The balance and layout items marked ✔ were done in v0.6 (except player slots, read-aloud, the Tile Yard ✂️ cue and the Clock L5 60-bars). The rest are open; see the queue in HANDOFF.md.
The ones Claude agrees with are marked ✔:
- **Balance:**
  - ✔ Paintball Lake is too hard for its band (% of a 117 m² field at L3). Keep fields at 100/200 m² until L4.
  - ✔ Seesaw L2 is too easy (use different pegs with doubles).
  - ✔ Challenges need 3 tiers (L1 / L2–3 / L4–5).
  - ✔ Unlock order: move clock and seesaw earlier and the lake to the end. Optionally the 🌳 band starts with more places open.
- **UX:**
  - ✔ Pip's bubble covers buttons (Trick Book card, badge shelf).
  - ✔ Lake's 1/10/100/1000 buttons are cut off at the bottom.
  - ✔ The Trick Book says "top 10" but has 11 cards.
  - ✔ Tile Yard cut lines are invisible on touch screens.
  - ✔ Clock L5: draw 1.5 h as 1 full + half a 60-bar.
  - Player slots for siblings (this needs a save-shape change, v2).
  - Read-aloud with speechSynthesis for ages 6–7.
- **Teaching style:** "play first, explain just-in-time". On a first visit pulse the control, don't explain the maths. One auto-demo only the first time an unguessable Dojo trick appears. This matches §1.
- **Area & perimeter of more shapes** (the user asked, 2026-12-10): triangles = half a rectangle, L-shapes, parallelograms by cut-and-slide, circles (approximated by tiles, then the paintballs). This fits Tile Yard L6 / the Paintball Lake ruler.
- **New places:**
  - Decimals (zoomable number line).
  - Negative numbers (a vertical frog: submarine or elevator).
  - Angles (lighthouse / laser).
  - Mirror Pond.
  - Treasure Map.
  - Island Shop (money).
  - Rectangle Factory (factors/primes, as a Tile Yard mode).
  - Spinner Lab (probability).
  - Growing patterns.
  - Estimation jar.
- **Physics with primary maths:**
  - Boat race (distance = speed × time).
  - Gears & pulleys (ratios).
  - Sink or float (density, compare weight to cubes).
  - Spring scale (proportional).
  - Laser mirrors (reflection).
  - Displacement tank (volume by subtraction).
  - Shadow theatre (scaling).
  - Best fits: gears, sink-or-float, boat race. Each would also join a 📚 topic.
- **Strategy toolbar** (§4: 🧲 magnet, ⚖️ balance slider, ⚙️ gear …) is still unbuilt. In the 📚 view each tool would become one more "angle" of ➕/➖/✖️/➗.

### 7b. More physics places pasted 2026-12-10 (candidates, not built)
- 🔦 **Light Lab / Lighthouse.** Claude's top pick, because it also fills the *angles* gap in the curriculum.
  - L1–2: turn a beam by 90° / 45° / 180° to spot a boat.
  - L3–4: place 1–2 mirrors (angle in = angle out) to reach a gem.
  - L5: a prism makes a rainbow; catch just the red beam, or put the white back together with a second prism.
  - Skip Snell's law and trigonometry.
  - Bonus: mixing red, green and blue lights (a Venn diagram without words).
- 🎵 **Guitar strings.** Fractions you can hear: a ½ string = an octave, ⅔ = a fifth, ¾ = a fourth. Slide the bridge on a 12-long string; it uses `tone()`. Very cheap, and lovely next to Pizza.
- ❄️ **Snowshoes.** Pressure = weight ÷ tiles: a 24 kg panda on snow that holds 4 kg per tile needs 6 tiles, or it sinks. Ties into Tile Yard and ÷.
- 🌡️ **Mixing hot & cold water.** An intro to the mean (20° + 60° → 40°). Better for ages 10–11.
- ⛈️ **Thunder.** The user loves this one. Lightning arrives at once; thunder travels one way at about 340 m/s, roughly 1 km every 3 s. Count from flash to boom: 6 s ÷ 3 = 2 km. An **echo** is the harder version, because the sound goes there and back, so you halve the time.
- 🌳 **Thales's shadow trick.** Measure a tall tree: your shadow is 2 steps and the tree's is 10 steps, 5× longer, so the tree is 5× taller than you. Ratios and ×. Kids can try it outside the same afternoon. Could be a level in Light Lab.

The user said the idea list is complete (2026-12-10). The next step is to pick from §7 and §7b.
