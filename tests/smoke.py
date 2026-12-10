#!/usr/bin/env python3
"""Number Island smoke test (headless Chrome via Playwright).

Plays every station at every level by calling NI.round.solve(), checks the results card appears
with stars, and fails on any page/console error. Screenshots go to tests/out/ (gitignored).

    python3 tests/smoke.py            # all stations, levels 1-5, 2 rounds each
    python3 tests/smoke.py frog 3     # one station / one level
"""
import os, sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "tests" / "out"; OUT.mkdir(exist_ok=True)
only = sys.argv[1] if len(sys.argv) > 1 else None
levels = [int(sys.argv[2])] if len(sys.argv) > 2 else [1, 2, 3, 4, 5]

errors, ok, fail = [], 0, 0
def challenges(pg, stations, levels, tag):
    """🏅 every place's challenge: solve it, expect the result card and (first time, 3 stars) a badge."""
    global ok, fail
    for st in stations:
        if only and st != only: continue
        for lv in levels:
            b0 = pg.evaluate(f"NI.S.badges['{st}'] || 0"); pg.evaluate(f"NI.S.levels['{st}'] = {lv}; NI.playChallenge('{st}')"); pg.wait_for_timeout(200)
            if lv == levels[-1]: pg.screenshot(path=str(OUT / f"{tag}chal-{st}-L{lv}.png"))
            n_err = len(errors); qs = pg.evaluate("NI.round.qs.map(q => [q.q, q.ans])"); pg.evaluate("NI.round.solve()")
            try:
                pg.wait_for_selector("#overlay:not(.hidden)", timeout=12000); b1 = pg.evaluate(f"NI.S.badges['{st}'] || 0")
                good = len(errors) == n_err and b1 == b0 + 1 and all(isinstance(a, int) and a >= 0 for _, a in qs)
            except Exception: good = False; b1 = None
            if good: ok += 1; print(f"TEST ok   {tag}challenge {st} L{lv} badges={b1} {qs}")
            else: fail += 1; print(f"TEST FAIL {tag}challenge {st} L{lv} qs={qs} errors={errors[n_err:]}"); pg.screenshot(path=str(OUT / f"FAIL-{tag}chal-{st}.png"))
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--use-angle=swiftshader", "--autoplay-policy=no-user-gesture-required"])
    pg = b.new_page(viewport={"width": 1280, "height": 860})
    pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    pg.on("console", lambda m: m.type == "error" and errors.append(f"console: {m.text}"))
    pg.goto((ROOT / "index.html").as_uri())
    pg.evaluate("localStorage.clear()"); pg.reload()
    pg.screenshot(path=str(OUT / "title.png"))
    pg.click("[data-band=sprout]")
    pg.screenshot(path=str(OUT / "map.png"))
    # gradual unlock with a head start by age: 🌱 2 open, 🌿 4, 🌳 6 — plus one locked teaser
    for band, want in (("seed", 2), ("tree", 6), ("sprout", 4)):
        pg.evaluate(f"NI.S.band = '{band}'; NI.showMap()"); pg.wait_for_timeout(100)
        open_, locked = pg.evaluate("[document.querySelectorAll('button.station').length, document.querySelectorAll('.station.locked').length]")
        if (open_, locked) == (want, 1): ok += 1; print(f"TEST ok   unlock {band}: {want} open + 1 teaser at start")
        else: fail += 1; print(f"TEST FAIL unlock {band} at start: open={open_} locked={locked}")
    stations = pg.evaluate("Object.keys(NI.STATIONS)")
    for st in stations:
        if only and st != only: continue
        for lv in levels:
            for rnd in range(2):
                pg.evaluate(f"NI.S.levels['{st}'] = {lv}; NI.playStation('{st}')")
                pg.wait_for_timeout(250)
                if rnd == 0: pg.screenshot(path=str(OUT / f"{st}-L{lv}.png"))
                n_err = len(errors)
                pg.evaluate("NI.round.solve()")
                try:
                    pg.wait_for_selector("#overlay:not(.hidden)", timeout=15000)
                    stars = pg.evaluate("document.querySelectorAll('#resStars .got').length")
                    if stars >= 1 and len(errors) == n_err: ok += 1; print(f"TEST ok   {st} L{lv} r{rnd} stars={stars}")
                    else: fail += 1; print(f"TEST FAIL {st} L{lv} r{rnd} stars={stars} errors={errors[n_err:]}")
                except Exception as e:
                    fail += 1; print(f"TEST FAIL {st} L{lv} r{rnd}: no result card ({e.__class__.__name__}) errors={errors[n_err:]}")
                    pg.screenshot(path=str(OUT / f"FAIL-{st}-L{lv}.png"))
    # forced variants that start() only picks at random
    forced = [("lake", 4, "ruler"), ("lake", 5, "ruler"), ("lake", 5, "ruler"), ("lake", 3, "darts"), ("clock", 4, "setClock"), ("clock", 4, "convert"), ("clock", 5, "convert"), ("clock", 5, "convert")]
    for st, lv, fn in forced:
        if only and st != only: continue
        pg.evaluate(f"(() => {{ const S = NI.STATIONS['{st}'], orig = S.start; S.start = (a, b, c) => {{ S.start = orig; return S['{fn}'](a, b, c); }}; NI.S.levels['{st}'] = {lv}; NI.playStation('{st}'); }})()")
        pg.wait_for_timeout(250); pg.screenshot(path=str(OUT / f"{st}-{fn}-L{lv}.png")); n_err = len(errors)
        pg.evaluate("NI.round.solve()")
        try: pg.wait_for_selector("#overlay:not(.hidden)", timeout=20000); ok += 1; print(f"TEST ok   {st} {fn} L{lv}")
        except Exception: fail += 1; print(f"TEST FAIL {st} {fn} L{lv} errors={errors[n_err:]}"); pg.screenshot(path=str(OUT / f"FAIL-{st}-{fn}-L{lv}.png"))
    # real mouse drags on Octopus Pipes (the core mechanic solve() skips)
    if not only or only == "pipes":
        pg.evaluate("NI.S.levels.pipes = 3; NI.playStation('pipes')"); pg.wait_for_timeout(200)
        box = pg.locator(".pipes-board").bounding_box(); info = pg.evaluate("({w: NI.round.walks, n: NI.round.n})"); cs = box["width"] / info["n"]
        for w in info["w"]:
            pts = [(box["x"] + (x + .5) * cs, box["y"] + (y + .5) * cs) for x, y in w]
            pg.mouse.move(*pts[0]); pg.mouse.down()
            for pt in pts[1:]: pg.mouse.move(*pt, steps=3)
            pg.mouse.up()
        try: pg.wait_for_selector("#overlay:not(.hidden)", timeout=5000); ok += 1; print("TEST ok   pipes mouse-drag")
        except Exception: fail += 1; print("TEST FAIL pipes mouse-drag"); pg.screenshot(path=str(OUT / "FAIL-pipes-drag.png"))
    # Tile Yard smart ways: force floors where each trick button appears, click them all, then solve
    for dims in ([5, 18], [8, 15], [7, 19], [15, 18]):
        if only and only != "tiles": continue
        pg.evaluate(f"(() => {{ const S = NI.STATIONS.tiles, orig = S.start; S.start = (a, b, c) => {{ S.start = orig; return S.area(a, b, c, {dims}); }}; NI.S.levels.tiles = 3; NI.playStation('tiles'); }})()")
        pg.wait_for_timeout(200); n_err = len(errors); tr = pg.evaluate("NI.round.tricks")
        for t in tr:
            pg.evaluate(f"NI.round.btns['{t}'].click()"); pg.wait_for_timeout(2100); pg.screenshot(path=str(OUT / f"tiles-trick-{t}-{dims[0]}x{dims[1]}.png"))
        pg.evaluate("NI.round.solve()")
        try: pg.wait_for_selector("#overlay:not(.hidden)", timeout=5000); good = len(errors) == n_err and len(tr) >= 2
        except Exception: good = False
        if good: ok += 1; print(f"TEST ok   tiles smart ways {dims} {tr}")
        else: fail += 1; print(f"TEST FAIL tiles smart ways {dims} {tr} errors={errors[n_err:]}")
    # Dojo Trick Book: open every card, practise one trick, solve the practise round, and the 🔁 button
    if not only or only == "dojo":
        pg.evaluate("NI.S.levels.dojo = 2; NI.playStation('dojo')"); pg.wait_for_timeout(200); n_err = len(errors)
        pg.click("text=📖 Trick Book"); pg.wait_for_timeout(200); cards = pg.locator(".tcard").count(); pg.screenshot(path=str(OUT / "dojo-book.png"))
        for n in range(11): pg.evaluate(f"NI.round.openCard({n})"); pg.wait_for_timeout(150)
        pg.evaluate("NI.round.openCard(10)"); pg.wait_for_timeout(5500); pg.screenshot(path=str(OUT / "dojo-card-lines.png"))
        pg.evaluate("NI.round.openCard(8)"); pg.wait_for_timeout(4500); pg.screenshot(path=str(OUT / "dojo-card-sq5.png"))
        pg.click("text=🥋 Practise this trick"); pg.wait_for_timeout(200)
        qs = pg.evaluate("NI.round.qs.map(q => q.q)")
        pg.evaluate("NI.round.solve()")
        try: pg.wait_for_selector("#overlay:not(.hidden)", timeout=10000); good = cards >= 3 and len(errors) == n_err and all(q.split(" × ")[0] == q.split(" × ")[1] for q in qs)
        except Exception: good = False
        if good: ok += 1; print(f"TEST ok   dojo trick book: {cards} cards, practise {qs}")
        else: fail += 1; print(f"TEST FAIL dojo trick book cards={cards} qs={qs} errors={errors[n_err:]}")
        # every Trick Book card (pictures animate), every tab, the "3 ways" buttons, and the first-time intro
        pg.evaluate("NI.S.seenTricks = {}; NI.S.levels.dojo = 4; NI.playStation('dojo')"); pg.wait_for_timeout(300); n_err = len(errors)
        intro = pg.evaluate("!!document.querySelector('.chalk .big.go')"); pg.screenshot(path=str(OUT / "dojo-intro.png"))
        pg.click("text=📖 Trick Book"); pg.wait_for_timeout(150); tabs = pg.locator(".book-tab").count()
        for t in range(tabs): pg.click(f".book-tab >> nth={t}"); pg.wait_for_timeout(100)
        pg.screenshot(path=str(OUT / "dojo-book-world.png")); nb = pg.evaluate("NI.round.book.length")
        for n in range(nb):
            k = pg.evaluate(f"NI.round.book[{n}].k"); pg.evaluate(f"NI.round.openCard({n})")
            if k in ("gauss", "egypt", "lattice", "vedic", "abacus", "oddSq", "fingers9", "from999", "pct"): pg.wait_for_timeout(5200); pg.screenshot(path=str(OUT / f"dojo-card-{k}.png"))
            else: pg.wait_for_timeout(120)
        pg.evaluate("NI.round.openCard(NI.round.book.findIndex(b => b.k === 'lattice'))"); pg.wait_for_timeout(200)
        pg.click(".ways button >> nth=0"); pg.wait_for_timeout(5500); pg.screenshot(path=str(OUT / "dojo-3ways-lines.png"))
        pg.click(".ways button >> nth=1"); pg.wait_for_timeout(5000); pg.screenshot(path=str(OUT / "dojo-3ways-lattice.png"))
        pg.click(".ways button >> nth=2"); pg.wait_for_timeout(300); tiles = pg.evaluate("NI.cur.id"); pg.screenshot(path=str(OUT / "dojo-3ways-tiles.png"))
        if intro and tabs == 6 and nb >= 30 and tiles == "tiles" and len(errors) == n_err: ok += 1; print(f"TEST ok   dojo intro + {tabs} tabs + {nb} cards + 3 ways")
        else: fail += 1; print(f"TEST FAIL dojo intro={intro} tabs={tabs} cards={nb} tiles={tiles} errors={errors[n_err:]}")
        # every new trick generator: whole answers ≥ 0, practise round solvable
        bad = pg.evaluate("""(() => { const out = []; for (const k of Object.keys(TRICKS.T)) for (let r = 0; r < 200; r++) { const Q = TRICKS.T[k]();
            if (!Number.isInteger(Q.ans) || Q.ans < 0 || Q.ans > 99999) { out.push(k + ' ' + Q.q + ' = ' + Q.ans); break; } } return out; })()""")
        if not bad: ok += 1; print("TEST ok   new trick generators give whole answers")
        else: fail += 1; print(f"TEST FAIL trick answers {bad}")
        pg.evaluate("NI.playStation('frog')"); pg.wait_for_timeout(150); t1 = pg.evaluate("NI.cur.token"); pg.click("#againBtn"); pg.wait_for_timeout(150)
        if pg.evaluate("NI.cur.token") == t1 + 1 and pg.evaluate("NI.cur.id") == "frog": ok += 1; print("TEST ok   🔁 new puzzle button")
        else: fail += 1; print("TEST FAIL 🔁 button")
    challenges(pg, stations, (1, 2, 4), "")
    # 📚 topics: every angle of every topic, with the level pinned to 1, 3 and 5 (clamped per angle), solved through solve()
    if not only:
        pg.evaluate("NI.showMap()"); pg.click("#topicsBtn"); pg.wait_for_timeout(150); pg.screenshot(path=str(OUT / "topics.png"))
        topics = pg.evaluate("NI.TOPICS.T.map(t => [t.id, t.items.length])")
        for lv in (1, 3, 5):
            pg.evaluate(f"NI.TOPICS.LV = {lv}")
            for tid, n in topics:
                for k in range(n):
                    pg.evaluate("NI.S.levels = {}"); pg.evaluate(f"NI.TOPICS.play('{tid}', {k})"); pg.wait_for_timeout(200); n_err = len(errors)
                    if lv == 3 and k == 0: pg.screenshot(path=str(OUT / f"topic-{tid}.png"))
                    info = pg.evaluate("[NI.cur.id, NI.cur.level]"); pg.evaluate("NI.round.solve()")
                    try:
                        pg.wait_for_selector("#overlay:not(.hidden)", timeout=20000); good = len(errors) == n_err
                        if info[1] != 2: good = good and pg.evaluate(f"NI.S.levels['{info[0]}'] || 2") == 2   # sprout's own level is 2: a pinned level must not move it
                    except Exception: good = False
                    if good: ok += 1; print(f"TEST ok   topic {tid}#{k} {info[0]} L{info[1]}")
                    else: fail += 1; print(f"TEST FAIL topic {tid}#{k} {info} errors={errors[n_err:]}"); pg.screenshot(path=str(OUT / f"FAIL-topic-{tid}-{k}.png"))
        pg.evaluate("NI.TOPICS.LV = 0; NI.TOPICS.show('div')"); pg.click(".angle:has-text('Octopus Pipes')"); pg.wait_for_timeout(200)
        twins = pg.evaluate("[...document.querySelectorAll('.pipes-board text')].map(t => t.textContent).join(' ')")
        pg.click("#backBtn"); pg.wait_for_timeout(150)
        if pg.evaluate("document.querySelector('#topics').classList.contains('on')") and "÷" in twins: ok += 1; print("TEST ok   topic angle → play → 🏝️ back to topics")
        else: fail += 1; print(f"TEST FAIL topic back navigation / ÷ twins: {twins}")
    # 👩‍🏫 teacher mode: switch on the title, everything open, level dots, ✏️ own numbers, ▶ next step, cheat-sheet
    if not only:
        n_err = len(errors); res = {}
        pg.evaluate("NI.showTitle()"); pg.click("#teacherBtn"); pg.wait_for_timeout(100); res["on"] = pg.evaluate("NI.S.teacher")
        st0 = pg.evaluate("NI.S.stars"); pg.evaluate("NI.S.stars = 0; NI.showMap()"); res["open"] = pg.evaluate("document.querySelectorAll('button.station').length"); pg.evaluate(f"NI.S.stars = {st0}")
        pg.evaluate("NI.playStation('frog')"); pg.wait_for_timeout(150); pg.click("#levelDots .dot >> nth=4"); pg.wait_for_timeout(150); res["dot5"] = pg.evaluate("NI.cur.level")
        def own(st, a, b, op=None):
            pg.evaluate(f"NI.playStation('{st}')"); pg.wait_for_timeout(150); pg.click("#ownBtn"); pg.wait_for_timeout(100)
            pg.fill(".own-in >> nth=0", str(a)); pg.fill(".own-in >> nth=1", str(b))
            if op is not None: pg.click(f".own-card .card-btn >> nth={op}")
            pg.click("text=▶ Show it"); pg.wait_for_timeout(300)
        own("frog", 48, 29); res["frog+"] = pg.inner_text(".question"); pg.screenshot(path=str(OUT / "teacher-frog.png")); pg.evaluate("NI.round.solve()"); pg.wait_for_selector("#overlay:not(.hidden)", timeout=10000)
        own("frog", 83, 78, 2); res["frog-up"] = pg.inner_text(".question"); pg.evaluate("NI.round.solve()"); pg.wait_for_selector("#overlay:not(.hidden)", timeout=10000)
        own("frog", 5, 9, 1); res["frog-err"] = pg.inner_text(".own-err"); pg.click("text=Cancel")
        own("tiles", 7, 19); res["tiles"] = pg.inner_text(".question"); pg.screenshot(path=str(OUT / "teacher-tiles.png")); pg.evaluate("NI.round.solve()"); pg.wait_for_selector("#overlay:not(.hidden)", timeout=10000)
        own("dojo", 23, 14); pg.wait_for_timeout(200); res["dojo"] = pg.inner_text(".bookwrap .dojo-q")
        for _ in range(4): pg.click(".next-step"); pg.wait_for_timeout(80)
        res["steps"] = pg.evaluate("document.querySelectorAll('.bookwrap .step').length"); res["ans"] = pg.inner_text(".bookwrap .dojo-q"); pg.screenshot(path=str(OUT / "teacher-dojo.png"))
        pg.click("#whyBtn"); pg.wait_for_timeout(100); res["pick"] = pg.evaluate("document.querySelectorAll('#explain .ex-pick tr').length"); pg.screenshot(path=str(OUT / "teacher-explain.png")); pg.click("#explain .ex-card > button")
        good = (res["on"] and res["open"] == 9 and res["dot5"] == 5 and "48 + 29" in res["frog+"] and "83 − 78" in res["frog-up"] and res["frog-err"] and "7 × 19" in res["tiles"]
                and "23 × 14" in res["dojo"] and res["steps"] == 4 and "322" in res["ans"] and res["pick"] >= 10 and len(errors) == n_err)
        if good: ok += 1; print(f"TEST ok   teacher mode {res}")
        else: fail += 1; print(f"TEST FAIL teacher mode {res} errors={errors[n_err:]}")
        pg.evaluate("NI.showTitle()"); pg.click("#teacherBtn"); pg.evaluate("NI.showMap()")
    # ❓ explanations: every place has one; it opens over a running round and closes again
    bad = []
    for st in stations:
        if only and st != only: continue
        pg.evaluate(f"NI.S.levels['{st}'] = 3; NI.playStation('{st}')"); pg.wait_for_timeout(150); pg.click("#whyBtn"); pg.wait_for_timeout(150)
        if st in ("dojo", "lake"): pg.screenshot(path=str(OUT / f"explain-{st}.png"))
        n = pg.evaluate("document.querySelectorAll('#explain:not(.hidden) .ex-card p').length"); pg.click("#explain .ex-card button"); pg.wait_for_timeout(100)
        if n < 3 or pg.evaluate("!document.querySelector('#explain').classList.contains('hidden')"): bad.append(st)
    if not bad: ok += 1; print("TEST ok   ❓ explanations for every place")
    else: fail += 1; print(f"TEST FAIL ❓ explanations {bad}")
    pg.evaluate("NI.showMap()"); pg.wait_for_timeout(200); pg.screenshot(path=str(OUT / "map-badges.png"))
    shelf = pg.evaluate("document.querySelectorAll('#badgeShelf .shelf-b').length")
    if only or shelf == len(stations): ok += 1; print(f"TEST ok   badge shelf shows {shelf}")
    else: fail += 1; print(f"TEST FAIL badge shelf {shelf}")
    # German pass: click the real language button, then play every station once at levels 1, 3, 5
    if not only:
        pg.evaluate("NI.showMap()"); pg.click("#map .langBtn"); pg.wait_for_timeout(200)
        if pg.evaluate("NI.S.lang") == "de" and "Deutsch" not in pg.inner_text("#map .langBtn"): ok += 1; print("TEST ok   language button → Deutsch")
        else: fail += 1; print("TEST FAIL language button")
        for st in stations:
            for lv in (1, 3, 5):
                pg.evaluate(f"NI.S.levels['{st}'] = {lv}; NI.playStation('{st}')"); pg.wait_for_timeout(200); n_err = len(errors)
                if lv == 3: pg.screenshot(path=str(OUT / f"de-{st}-L{lv}.png"))
                pg.evaluate("NI.round.solve()")
                try: pg.wait_for_selector("#overlay:not(.hidden)", timeout=20000); assert len(errors) == n_err; ok += 1; print(f"TEST ok   DE {st} L{lv}")
                except Exception: fail += 1; print(f"TEST FAIL DE {st} L{lv} errors={errors[n_err:]}")
        challenges(pg, stations, (1, 5), "DE ")
        pg.evaluate("NI.showMap()"); pg.click("#map .langBtn"); pg.wait_for_timeout(200)
    pg.evaluate("NI.showMap()"); pg.wait_for_timeout(200)
    if pg.evaluate("document.querySelectorAll('button.station').length") == 9: ok += 1; print("TEST ok   unlock: all 9 open after many stars")
    else: fail += 1; print("TEST FAIL unlock: not all open after many stars")
    pg.screenshot(path=str(OUT / "map-after.png"))
    b.close()
print(f"\n{ok} ok, {fail} failed, {len(errors)} JS errors")
for e in errors[:20]: print("  ", e)
sys.exit(1 if fail or errors else 0)
