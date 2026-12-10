"use strict";
// 🧱 Tile Yard — multiplication as AREA (slice a big floor into friendly pieces: 14 × 6 → 10 × 6 + 4 × 6)
// and PERIMETER vs AREA (guess the fence first; a short fence leaves a visible gap, a long one leaves spare pieces).
(function () {
  const AREA = { 1: () => [rand(2, 4), rand(2, 5)], 2: () => [rand(2, 6), rand(3, 10)], 3: () => [rand(3, 9), rand(11, 19)], 4: () => [rand(3, 9), rand(12, 29)], 5: () => [rand(11, 19), rand(12, 19)] };
  const COLORS = ["#ffb74d", "#81c784", "#64b5f6", "#f06292"];
  function start(stage, level, api, kind) {   // kind: "area" | "fence" (📚 topic view), otherwise 40% fence from level 2
    return (kind ? kind === "fence" : level >= 2 && Math.random() < 0.4) ? fence(stage, level, api) : area(stage, level, api); }

  // ---------- area: r rows × c columns ----------
  // From level 3 a toolbar shows SMART WAYS to see the floor (each one an animated picture, not a formula):
  //   ✂️ split at 10 (5 × 18 = 5 × 10 + 5 × 8) · ➕ round up & take away (5 × 18 = 5 × 20 − 5 × 2, ghost tiles)
  //   🔄 halve & double (cut the floor in half and stack it: 5 × 18 → 10 × 9). Buttons appear only when the trick helps.
  function area(stage, lv, api, dims) {
    const [r, c] = dims || AREA[lv](); let vcut = null, hcut = null, tries = 0, rowsCounted = 0, reveal = false, done = false, hintCol = null, view = null; const used = new Set();
    const cs = Math.floor(Math.min(560 / c, 340 / r, 46)), ox = 60, oy = 46, Wd = c * cs + ox + 80, Ht = r * cs + oy + 16, VB = `0 0 ${Wd} ${Ht}`;
    const svg = sv("svg", { class: "board", viewBox: VB });
    const up = Math.ceil(c / 10) * 10, ghost = up - c;
    const HV = c % 2 === 0 && r % 5 === 0 ? "c" : r % 2 === 0 && c % 5 === 0 && 2 * c <= 40 ? "r" : null;   // which side gets halved
    const ans = el("span", { class: "q-ans" }, " = ?"), q = el("div", { class: "question" }, lv === 1 ? L("How many tiles?", "Wie viele Fliesen?") : `${r} × ${c}`, ans), side = el("div", { class: "side" });
    const tb = el("div", { class: "tricks" }), btns = {};
    const addBtn = (k, txt, fn) => { btns[k] = el("button", { class: "small-btn", onclick: () => { if (done) return; sfx.click(); if (view === k) { view = null; draw(); return; } fn(); } }, txt); tb.append(btns[k]); };
    if (lv >= 3) {
      tb.append(el("span", { class: "tricks-lbl" }, L("Smart ways:", "Schlaue Wege:")));
      if (c > 10 || r > 10) addBtn("split", L("✂️ Split at 10", "✂️ Bei 10 teilen"), doSplit);
      if (ghost > 0 && ghost <= 3) addBtn("round", L(`➕ Round up to ${up}`, `➕ Aufrunden auf ${up}`), () => setView("round"));
      if (HV) addBtn("halve", L("🔄 Halve & double", "🔄 Halbieren & verdoppeln"), () => setView("halve"));
    }
    stage.append(q, el("div", { class: "row" }, el("div", { class: "board-wrap" }, svg, tb.children.length > 1 ? tb : null), side));
    const kp = keypad(side, { label: lv === 1 ? L("Tiles:", "Fliesen:") : `${r} × ${c} =`, onEnter: check });
    api.say(lv <= 2 ? L("Tap a row to count the tiles row by row!", "Tipp auf eine Reihe und zähl die Fliesen Reihe für Reihe!") : L("Big floor! Tap a line between two columns to split it into easy pieces.", "Großer Boden! Tipp auf eine Linie zwischen zwei Spalten und teil ihn in leichte Stücke."));

    function pieces() {
      const xs = [0, ...(vcut ? [vcut] : []), c], ys = [0, ...(hcut ? [hcut] : []), r], out = [];
      for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) out.push({ x0: xs[i], x1: xs[i + 1], y0: ys[j], y1: ys[j + 1], k: out.length });
      return out;
    }
    function setView(k) {
      view = k; used.add(k); vcut = hcut = null; draw();
      if (k === "round") api.say(L(`Pretend the floor is ${up} wide — ${r} × ${up} is easy! Then take away the ${r * ghost} pretend tiles.`, `Tu so, als wäre der Boden ${up} breit — ${r} × ${up} ist leicht! Dann nimm die ${r * ghost} Extra-Fliesen wieder weg.`));
      else { const [a, b] = HV === "c" ? [2 * r, c / 2] : [r / 2, 2 * c];
        api.say(L(`Watch: cut the floor in half and move the piece. ${r} × ${c} is the SAME as ${a} × ${b}!`, `Schau: Schneid den Boden in der Mitte durch und schieb das Stück. ${r} × ${c} ist GENAU SO VIEL wie ${a} × ${b}!`)); }
    }
    function doSplit() {
      view = null; used.add("split"); if (c > 10) vcut = 10; if (r > 10) hcut = 10; hintCol = null; draw();
      api.say(L(`Split at 10: now it's ${pieces().map(p => `${p.y1 - p.y0} × ${p.x1 - p.x0}`).join(" + ")}. Times 10 is easy!`, `Bei 10 geteilt: jetzt ist es ${pieces().map(p => `${p.y1 - p.y0} × ${p.x1 - p.x0}`).join(" + ")}. Mal 10 ist leicht!`));
    }
    const lbl = (x, y, t, fs, fill = "#37474f") => svText(svg, x, y, t, { "font-size": fs, "font-weight": 800, fill });
    function drawRound() {
      const s = Math.floor(Math.min(560 / up, 300 / r, 46)), W = up * s + ox + 30, H = r * s + oy + 56; svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      for (let y = 0; y < r; y++) for (let x = 0; x < up; x++) {
        if (x < c) sv("rect", { x: ox + x * s + 1, y: oy + y * s + 1, width: s - 2, height: s - 2, rx: Math.min(6, s / 5), fill: COLORS[0] }, svg);
        else sv("rect", { x: ox + x * s + 2, y: oy + y * s + 2, width: s - 4, height: s - 4, rx: Math.min(6, s / 5), fill: "#ffcdd2", stroke: "#c62828", "stroke-width": 2, "stroke-dasharray": "4 3", class: "ghostIn", style: `animation-delay:${(x - c) * 0.25 + y * 0.03}s` }, svg);
      }
      const fs = Math.min(22, Math.max(14, s * 0.6));
      lbl(ox + up * s / 2, oy - 24, L(`pretend ${up}`, `so tun als ob ${up}`), fs + 2, "#1565c0");
      lbl(ox + c * s / 2, oy - 6, c, fs); lbl(ox + (c + ghost / 2) * s, oy - 6, ghost, fs, "#c62828");
      lbl(ox - 18, oy + r * s / 2 + 7, r, fs + 2);
      lbl(ox + up * s / 2, oy + r * s + 34, `${r} × ${up}  −  ${r} × ${ghost}`, fs + 4, "#4e342e");
    }
    function drawHalve() {
      const byCol = HV === "c", a = byCol ? 2 * r : r / 2, b = byCol ? c / 2 : 2 * c;           // new floor: a rows × b columns
      const s = Math.floor(byCol ? Math.min(560 / c, 300 / (2 * r), 46) : Math.min(560 / (2 * c), 300 / r, 46));
      const W = (byCol ? c : 2 * c) * s + ox + 30, H = (byCol ? 2 * r : r) * s + oy + 56; svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const g1 = sv("g", {}, svg), g2 = sv("g", { class: "slide" }, svg);
      for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
        const second = byCol ? x >= c / 2 : y >= r / 2;
        sv("rect", { x: ox + x * s + 1, y: oy + y * s + 1, width: s - 2, height: s - 2, rx: Math.min(6, s / 5), fill: COLORS[second ? 1 : 0] }, second ? g2 : g1);
      }
      sv("line", byCol ? { x1: ox + c / 2 * s, y1: oy - 4, x2: ox + c / 2 * s, y2: oy + r * s + 4 } : { x1: ox - 4, y1: oy + r / 2 * s, x2: ox + c * s + 4, y2: oy + r / 2 * s }, svg).setAttribute("style", "stroke:#263238;stroke-width:4;stroke-dasharray:8 6");
      const fs = Math.min(22, Math.max(14, s * 0.6));
      lbl(ox + c * s / 2, oy - 8, `${r} × ${c}`, fs + 2);
      api.later(500, () => { if (view === "halve") g2.style.transform = byCol ? `translate(${-c / 2 * s}px, ${r * s}px)` : `translate(${c * s}px, ${-r / 2 * s}px)`; });
      api.later(1900, () => { if (view !== "halve") return;
        svg.querySelectorAll("text, line").forEach(n => n.remove());
        lbl(ox + b * s / 2, oy - 8, b, fs + 2); lbl(ox - 18, oy + a * s / 2 + 7, a, fs + 2);
        lbl(ox + b * s / 2, oy + a * s + 34, `${r} × ${c}  =  ${a} × ${b}`, fs + 4, "#4e342e"); sfx.coin(); });
    }
    function draw(lit = -1) {
      svg.innerHTML = ""; for (const k in btns) btns[k].classList.toggle("on", view === k);
      if (view === "round") return drawRound(); if (view === "halve") return drawHalve();
      svg.setAttribute("viewBox", VB); const P = pieces();
      let n = 0;
      for (const p of P) for (let y = p.y0; y < p.y1; y++) for (let x = p.x0; x < p.x1; x++) {
        const rc = sv("rect", { x: ox + x * cs + 1, y: oy + y * cs + 1, width: cs - 2, height: cs - 2, rx: Math.min(6, cs / 5), fill: COLORS[p.k], opacity: (y < rowsCounted || n < lit) ? 1 : 0.72 }, svg);
        rc.addEventListener("click", () => countRow(y)); n++;
      }
      for (let y = 0; y < rowsCounted; y++) svText(svg, ox + c * cs + 34, oy + y * cs + cs * 0.68, (y + 1) * c, { "font-size": Math.min(22, cs * 0.65), "font-weight": 800, fill: "#5d4037" });
      const fs = Math.min(22, Math.max(13, cs * 0.6));
      const xs = [...new Set(P.map(p => p.x0 + "," + p.x1))].map(s => s.split(",").map(Number)), ys = [...new Set(P.map(p => p.y0 + "," + p.y1))].map(s => s.split(",").map(Number));
      for (const [a, b] of xs) svText(svg, ox + (a + b) / 2 * cs, oy - 14, b - a, { "font-size": fs + 2, "font-weight": 800, fill: "#37474f" });
      for (const [a, b] of ys) svText(svg, ox - 18, oy + (a + b) / 2 * cs + 7, b - a, { "font-size": fs + 2, "font-weight": 800, fill: "#37474f" });
      if (P.length > 1) for (const p of P) {
        const w = p.x1 - p.x0, h = p.y1 - p.y0; if (w * cs < 44 || h * cs < 26) continue;
        svText(svg, ox + (p.x0 + p.x1) / 2 * cs, oy + (p.y0 + p.y1) / 2 * cs + 8, `${h} × ${w}` + (reveal ? ` = ${w * h}` : ""),
          { "font-size": Math.min(26, w * cs / 5.5, h * cs * 0.6), "font-weight": 800, fill: "#fff", stroke: "#0006", "stroke-width": 4, "paint-order": "stroke" });
      }
      if (vcut) sv("line", { x1: ox + vcut * cs, y1: oy - 4, x2: ox + vcut * cs, y2: oy + r * cs + 4, stroke: "#263238", "stroke-width": 4, "stroke-dasharray": "8 6" }, svg);
      if (hcut) sv("line", { x1: ox - 4, y1: oy + hcut * cs, x2: ox + c * cs + 4, y2: oy + hcut * cs, stroke: "#263238", "stroke-width": 4, "stroke-dasharray": "8 6" }, svg);
      if (lv >= 2 && !done) {
        for (let i = 1; i < c; i++) { const z = sv("rect", { x: ox + i * cs - 7, y: oy, width: 14, height: r * cs, class: "cutzone" + (hintCol === i ? " hint" : "") }, svg); z.addEventListener("click", e => { e.stopPropagation(); setCut("v", i); }); }
        if (r >= 6) for (let j = 1; j < r; j++) { const z = sv("rect", { x: ox, y: oy + j * cs - 7, width: c * cs, height: 14, class: "cutzone" }, svg); z.addEventListener("click", e => { e.stopPropagation(); setCut("h", j); }); }
      }
    }
    function countRow(y) { if (lv > 2 || done) return; sfx.click(); rowsCounted = y + 1; draw(); api.say(L(`${pl(y + 1, "row", "rows")} of ${c} = ${(y + 1) * c}`, `${pl(y + 1, "", "", "Reihe", "Reihen")} mit je ${c} = ${(y + 1) * c}`)); }
    function setCut(t, i) {
      sfx.click(); if (t === "v") vcut = vcut === i ? null : i; else hcut = hcut === i ? null : i; hintCol = null; draw();
      const P = pieces(); if (P.length > 1) api.say(L(`Now it's ${P.map(p => `${p.y1 - p.y0} × ${p.x1 - p.x0}`).join(" + ")}. Much easier!`, `Jetzt ist es ${P.map(p => `${p.y1 - p.y0} × ${p.x1 - p.x0}`).join(" + ")}. Viel leichter!`));
    }
    function check(v) {
      if (done) return; const P = pieces();
      if (v === r * c) {
        done = true; kp.lock(); setText(ans, ` = ${r * c}`); sfx.good(); reveal = true; view = null; tb.remove();
        let n = 0; const total = r * c, iv = setInterval(() => { n += Math.ceil(total / 25); draw(n); if (n >= total) clearInterval(iv); }, 30);
        const smart = used.size > 0 || (vcut && (vcut % 5 === 0 || (c - vcut) % 5 === 0)) || (hcut && (hcut % 5 === 0 || (r - hcut) % 5 === 0));
        const note = (smart ? L("⚡ Smart split! ", "⚡ Schlau geteilt! ") : "") + (P.length > 1 ? `${P.map(p => `${p.y1 - p.y0}×${p.x1 - p.x0}`).join(" + ")} = ${total}` : `${r} × ${c} = ${total}`);
        api.later(1000, () => api.finish(tries === 0 ? 3 : tries === 1 ? 2 : 1, note)); return;
      }
      tries++; kp.shake(); sfx.soft();
      if (view === "round") api.say(L(`First ${r} × ${up} = ${r * up}. Then take away ${r} × ${ghost}.`, `Erst ${r} × ${up} = ${r * up}. Dann ${r} × ${ghost} wegnehmen.`));
      else if (view === "halve") { const [a, b] = HV === "c" ? [2 * r, c / 2] : [r / 2, 2 * c]; api.say(L(`Now it's just ${a} × ${b}. Same number of tiles!`, `Jetzt ist es nur noch ${a} × ${b}. Gleich viele Fliesen!`)); }
      else if (P.length === 1 && c > 10) { hintCol = 10; draw(); api.say(L(`Try splitting after 10 columns — ${r} × 10 is easy!`, `Teil doch nach 10 Spalten — ${r} × 10 ist leicht!`)); }
      else if (P.length > 1 && !reveal) { reveal = true; draw(); api.say(L("Here's what each piece is worth — add them up!", "So viel ist jedes Stück wert — rechne sie zusammen!")); }
      else if (lv <= 2) api.say(L("Tap the rows to count them one by one.", "Tipp auf die Reihen und zähl sie nacheinander."));
      else api.say(L(`Not quite. There are ${r} rows with ${c} tiles in each.`, `Noch nicht ganz. Es sind ${r} Reihen mit je ${c} Fliesen.`));
    }
    draw();
    return { r, c, tricks: Object.keys(btns), btns, async solve() { if (c > 10) setCut("v", 10); await wait(100); kp.enter(r * c); } };
  }

  // ---------- fence: perimeter (and area from level 3) ----------
  function fence(stage, lv, api) {
    const cells = [];
    if (lv <= 3) { const w = rand(3, 8), h = rand(2, 6); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cells.push([x, y]); }
    else {
      const W = rand(5, 9), H = rand(4, 7), cw = rand(2, W - 2), ch = rand(1, H - 2), cw2 = lv === 5 ? rand(1, W - cw - 1) : 0, ch2 = lv === 5 ? rand(1, H - ch - 1) : 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!(x >= W - cw && y < ch) && !(x < cw2 && y >= H - ch2)) cells.push([x, y]);
    }
    const set = new Set(cells.map(([x, y]) => x + "," + y)), has = (x, y) => set.has(x + "," + y), edges = [];
    for (const [x, y] of cells) {
      if (!has(x, y - 1)) edges.push([x, y, x + 1, y]); if (!has(x, y + 1)) edges.push([x, y + 1, x + 1, y + 1]);
      if (!has(x - 1, y)) edges.push([x, y, x, y + 1]); if (!has(x + 1, y)) edges.push([x + 1, y, x + 1, y + 1]);
    }
    const cx = cells.reduce((s, c) => s + c[0] + 0.5, 0) / cells.length, cy = cells.reduce((s, c) => s + c[1] + 0.5, 0) / cells.length;
    edges.sort((a, b) => Math.atan2((a[1] + a[3]) / 2 - cy, (a[0] + a[2]) / 2 - cx) - Math.atan2((b[1] + b[3]) / 2 - cy, (b[0] + b[2]) / 2 - cx));
    const P = edges.length, A = cells.length, gw = Math.max(...cells.map(c => c[0])) + 1, gh = Math.max(...cells.map(c => c[1])) + 1;
    const cs = Math.floor(Math.min(56, 520 / gw, 330 / gh)), ox = 40, oy = 40;
    const svg = sv("svg", { class: "board", viewBox: `0 0 ${gw * cs + 80} ${gh * cs + 80}` });
    const q = el("div", { class: "question" }, L("🌻 Build a fence all around the garden!", "🌻 Bau einen Zaun rund um den Garten!")), side = el("div", { class: "side" });
    stage.append(q, el("div", { class: "row" }, el("div", { class: "board-wrap" }, svg), side));
    let placed = 0, gap = 0, spare = 0, tiles = 0, phase = "fence", tries = 0, busy = false;
    const kp = keypad(side, { label: L("Fence pieces needed:", "Zaunstücke nötig:"), onEnter: check });
    api.say(L("One fence piece fits along one side of a square. How many pieces go all the way around?", "Ein Zaunstück passt an eine Seite eines Quadrats. Wie viele Stücke braucht man rundherum?"));

    function draw() {
      svg.innerHTML = "";
      sv("rect", { x: 0, y: 0, width: gw * cs + 80, height: gh * cs + 80, rx: 20, fill: "#a5d6a7" }, svg);
      let n = 0;
      for (const [x, y] of cells) sv("rect", { x: ox + x * cs + 2, y: oy + y * cs + 2, width: cs - 4, height: cs - 4, rx: 5, fill: n++ < tiles ? "#ffb74d" : "#d7ccc8" }, svg);
      edges.forEach((e, i) => {
        const [x1, y1, x2, y2] = e.map((v, k) => (k % 2 ? oy : ox) + v * cs);
        if (i < placed) { sv("line", { x1, y1, x2, y2, stroke: "#6d4c41", "stroke-width": 8, "stroke-linecap": "round" }, svg); sv("circle", { cx: x1, cy: y1, r: 5, fill: "#4e342e" }, svg); sv("circle", { cx: x2, cy: y2, r: 5, fill: "#4e342e" }, svg); }
        else sv("line", { x1, y1, x2, y2, stroke: i < placed + gap ? "#e53935" : "#5d4037", "stroke-width": i < placed + gap ? 6 : 2, "stroke-dasharray": "5 6", class: i < placed + gap ? "blink" : "" }, svg);
      });
      if (placed) svText(svg, gw * cs + 60, 30, `🪵 ${placed}`, { "font-size": 22, "font-weight": 800, "text-anchor": "end" });
      if (spare) svText(svg, (gw * cs + 80) / 2, gh * cs + 72, L(`${pl(spare, "spare piece", "spare pieces")} left over! `, `${pl(spare, "", "", "Stück", "Stücke")} übrig! `) + "🪵".repeat(Math.min(spare, 6)), { "font-size": 20, "font-weight": 800, fill: "#b71c1c" });
      if (tiles) svText(svg, 60, 30, `🟧 ${tiles}`, { "font-size": 22, "font-weight": 800, "text-anchor": "start" });
    }
    function check(v) {
      if (busy) return; busy = true; kp.lock();
      if (phase === "fence") {
        const n = Math.min(v, P), dt = Math.min(80, 2200 / P); let i = 0;
        const iv = setInterval(() => { if (!api.live()) return clearInterval(iv); placed = ++i; sfx.coin(); draw(); if (i >= n) { clearInterval(iv); afterFence(v); } }, dt);
        if (n === 0) { clearInterval(iv); afterFence(v); }
      } else {
        if (v === A) { const dt = Math.min(60, 1500 / A); let i = 0; const iv = setInterval(() => { if (!api.live()) return clearInterval(iv); tiles = ++i; draw(); if (i >= A) { clearInterval(iv); win(); } }, dt); }
        else { tries++; busy = false; kp.unlock(); kp.shake(); sfx.soft(); api.say(v === P ? L("That's the fence! Now count the squares INSIDE.", "Das ist der Zaun! Zähl jetzt die Quadrate INNEN.") : L("Count the squares inside the fence — each one is a floor tile.", "Zähl die Quadrate innerhalb vom Zaun — jedes ist eine Fliese.")); }
      }
    }
    function afterFence(v) {
      if (v === P) {
        sfx.good();
        if (lv >= 3) { phase = "area"; busy = false; kp.unlock(); kp.clear(); kp.setLabel(L("Floor tiles inside:", "Fliesen innen:")); setText(q, L(`Fence: ${P} pieces ✔  Now — how many floor tiles inside?`, `Zaun: ${P} Stücke ✔  Und jetzt — wie viele Fliesen sind innen?`)); api.say(L("Perfect fence! The fence is the PERIMETER. Now the AREA: how many tiles inside?", "Perfekter Zaun! Der Zaun ist der UMFANG. Jetzt die FLÄCHE: Wie viele Fliesen sind innen?")); }
        else win();
        return;
      }
      tries++; sfx.soft();
      if (v < P) { gap = P - v; api.say(L(`Oh no, a gap! We're ${pl(P - v, "piece", "pieces")} short. Count again!`, `Oh nein, eine Lücke! Es fehlen ${pl(P - v, "", "", "Stück", "Stücke")}. Zähl nochmal!`)); }
      else { spare = v - P; api.say(L(`The fence is done but ${pl(v - P, "piece", "pieces")} are left over. Too many!`, `Der Zaun ist fertig, aber ${pl(v - P, "", "", "Stück ist", "Stücke sind")} übrig. Zu viele!`)); }
      draw();
      api.later(2200, () => { placed = gap = spare = 0; draw(); busy = false; kp.unlock(); kp.clear(); });
    }
    function win() {
      sfx.good(); const stars = tries === 0 ? 3 : tries === 1 ? 2 : 1;
      api.later(800, () => api.finish(stars, lv >= 3 ? L(`Perimeter (fence): ${P} · Area (tiles): ${A}`, `Umfang (Zaun): ${P} · Fläche (Fliesen): ${A}`) : L(`The fence needs ${P} pieces — that's the perimeter!`, `Der Zaun braucht ${P} Stücke — das ist der Umfang!`)));
    }
    draw();
    return { P, A, async solve() { kp.enter(P); await wait(2800); if (phase === "area") kp.enter(A); } };
  }
  const own = { get fields() { return [[L("rows", "Reihen"), 2, 30], [L("columns", "Spalten"), 2, 30]]; }, sep: "×",
    run: (stage, api, [r, c]) => area(stage, Math.max(r, c) <= 10 ? 2 : Math.min(r, c) <= 10 ? 3 : 5, api, [r, c]) };   // level picks the tools: smart ways from 3, two cuts at 5
  STATIONS.tiles = { own, id: "tiles", get name() { return L("Tile Yard", "Fliesenhof"); }, emoji: "🧱", get blurb() { return L("areas, fences & times", "Flächen, Zäune & Mal"); }, x: 42, y: 30, start, area };
})();
