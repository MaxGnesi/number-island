# Number Island — instructions for AI assistants

**Read `ai-notes/HANDOFF.md` first**, then `ai-notes/DESIGN.md` before changing gameplay.
When you finish a piece of work, add a dated entry to `ai-notes/CHANGELOG.md` and update HANDOFF.md if
anything there became untrue. Those notes are how the next AI picks up the project.

- Primary-school math game (ages 6–11), plain HTML/CSS/JS, no build step, no libraries. Open `index.html`.
- Test after every change: `python3 tests/smoke.py` (must end `0 failed, 0 JS errors`).
- No multiple-choice answers. Mistakes are shown visually (gap in the fence, frog splashes), never a red ✗.
- Storage is localStorage only (see DATA.md). Don't add a database or backend without asking the user.
- The user writes quick messages with typos and often pastes ideas from other AIs (Gemini). Treat those
  as suggestions: say what you'd keep or change, and confirm before big gameplay changes.
