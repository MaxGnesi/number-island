# Changelog (newest first) — add an entry for every working session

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
