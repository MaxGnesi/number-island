"use strict";
// Number Island — wiring: title screen, buttons, start-up. Debug/test handle: window.NI
(function () {
  function showTitle() {
    show("title"); const box = $("#continueBox"); box.innerHTML = "";
    if (S.band) box.append(el("button", { class: "big go", onclick: () => { sfx.click(); showMap(); } }, L(`▶ Continue (${BANDS[S.band].label}, ⭐ ${S.stars})`, `▶ Weiterspielen (${BANDS[S.band].label}, ⭐ ${S.stars})`)));
  }
  document.querySelectorAll(".band").forEach(b => b.addEventListener("click", () => {
    const band = b.dataset.band;
    if (S.band && S.band !== band && S.stars > 0 && !confirm(L("Start a new island for this age? Your stars stay, but every place restarts at the new level.", "Neue Insel für dieses Alter? Deine Sterne bleiben, aber jeder Ort beginnt auf der neuen Stufe."))) return;
    if (S.band !== band) { S.band = band; S.levels = {}; S.streak = {}; S.slump = {}; }
    save(); sfx.good(); showMap();
  }));
  $("#againBtn").addEventListener("click", () => { if (CUR && !CUR.ended) { sfx.click(); playStation(CUR.id, CUR.challenge); } });
  $("#chalBtn").addEventListener("click", () => { if (CUR && !CUR.ended) { sfx.click(); playStation(CUR.id, true); } });
  $("#whyBtn").addEventListener("click", () => { if (CUR) EXPLAIN.open(CUR.id); });
  $("#resWhy").addEventListener("click", () => { if (CUR) EXPLAIN.open(CUR.id); });
  $("#resChal").addEventListener("click", () => { if (CUR) { sfx.click(); playStation(CUR.id, true); } });   // 🔁 skip to a fresh puzzle (no stars, no penalty)
  $("#homeBtn").addEventListener("click", () => { sfx.click(); showTitle(); });
  $("#backBtn").addEventListener("click", () => { sfx.click(); showMap(); });
  $("#resNext").addEventListener("click", () => { if (CUR) playStation(CUR.id); });
  $("#resMap").addEventListener("click", () => { sfx.click(); showMap(); });
  $("#soundBtn").addEventListener("click", () => { S.sound = !S.sound; save(); $("#soundBtn").textContent = S.sound ? "🔊" : "🔇"; sfx.click(); });
  document.querySelectorAll(".langBtn").forEach(b => b.addEventListener("click", toggleLang));
  window.NI = { get S() { return S; }, set S(v) { S = v; }, STATIONS, playStation, playChallenge: id => playStation(id, true), showMap, showTitle, get round() { return CUR && CUR.round; }, get cur() { return CUR; } };
  applyLang(); showTitle();
})();
