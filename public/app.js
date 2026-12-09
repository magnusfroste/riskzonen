/* Riskzonen – spel. Sårbara platser och naturhändelser, geografi åk 7–9. */
(function () {
  "use strict";
  var D = window.TS;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  var sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  /* tal som "1 000" bryts aldrig mitt i */
  function hel(t) { return String(t).replace(/(\d) (\d{3})(?!\d)/g, "$1\u00a0$2"); }

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var K = "#22303a", GUL = "#e8b53a", RED = "#b5493f", BLUE = "#4a7fa5",
    PAPER = "#fdf8ec", SAND = "#f1e4c8", GRON = "#5f8a5b", TERR = "#a0522d";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  /* platsens namn på en egen lapp längst ner – namnet, inte svaret */
  function etikett(s) {
    var w = s.length * 13 + 28;
    return '<rect x="' + (200 - w / 2) + '" y="262" width="' + w + '" height="32" rx="10" fill="' + PAPER + '" opacity="0.92"/>' +
      txt(200, 286, s, 22, K, 700);
  }
  function grund() { return '<rect x="0" y="0" width="400" height="300" fill="' + SAND + '"/>'; }

  /* ---------- jordbävning: lager i marken, spricka, hus som lutar ---------- */
  function jordskalv() {
    var o = grund();
    o += '<rect x="0" y="150" width="400" height="150" fill="#cbb489"/>';
    o += '<rect x="0" y="196" width="400" height="26" fill="#b9a077"/>';
    o += '<rect x="0" y="240" width="400" height="26" fill="#a58d63"/>';
    o += '<path d="M0 150 L400 150" stroke="#8a744c" stroke-width="4"/>';
    /* spricka */
    o += '<path d="M150 150 L172 176 L156 200 L182 228 L168 258 L180 270" fill="none" stroke="' + K + '" stroke-width="7" stroke-linejoin="round"/>';
    o += '<path d="M182 228 L226 244" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/>';
    /* hus som lutar */
    o += '<g transform="rotate(-9 268 150)">';
    o += '<rect x="232" y="96" width="74" height="58" fill="' + PAPER + '" stroke="' + TERR + '" stroke-width="4"/>';
    o += '<path d="M226 96 L269 62 L312 96 Z" fill="' + RED + '"/>';
    o += '<rect x="246" y="118" width="20" height="36" fill="' + BLUE + '"/>';
    o += '<rect x="276" y="112" width="18" height="16" fill="' + GUL + '"/>';
    o += '</g>';
    /* skakbågar */
    o += '<path d="M96 118 q-16 22 0 44" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>';
    o += '<path d="M74 106 q-24 34 0 68" fill="none" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>';
    o += etikett("Japan");
    return svg(o);
  }

  /* ---------- vulkan ---------- */
  function vulkan() {
    var o = grund();
    o += '<rect x="0" y="248" width="400" height="52" fill="#b9a077"/>';
    o += '<path d="M40 250 L160 96 L240 96 L360 250 Z" fill="#6d6259"/>';
    o += '<path d="M160 96 L240 96 L206 142 L194 142 Z" fill="' + RED + '"/>';
    o += '<path d="M194 142 q-8 46 -34 66 M206 142 q10 40 30 60" fill="none" stroke="' + GUL + '" stroke-width="8" stroke-linecap="round"/>';
    /* rök */
    o += '<path d="M200 90 q-14 -26 4 -44 q16 -18 2 -38" fill="none" stroke="#9a9a9a" stroke-width="6" stroke-linecap="round" opacity="0.75"/>';
    o += etikett("Island");
    return svg(o);
  }

  /* ---------- flod som svämmar över ---------- */
  function flod() {
    var o = grund();
    o += '<rect x="0" y="0" width="400" height="300" fill="#dfe9e2"/>';
    o += '<path d="M0 190 Q100 168 200 190 T400 182 L400 300 L0 300 Z" fill="' + BLUE + '"/>';
    o += '<path d="M0 214 Q100 196 200 216 T400 208" fill="none" stroke="#2f5f80" stroke-width="3" opacity="0.5"/>';
    o += '<path d="M0 244 Q100 226 200 246 T400 238" fill="none" stroke="#2f5f80" stroke-width="3" opacity="0.4"/>';
    /* hus på styltor */
    o += '<rect x="272" y="132" width="70" height="46" fill="' + PAPER + '" stroke="' + TERR + '" stroke-width="4"/>';
    o += '<path d="M266 132 L307 102 L348 132 Z" fill="' + RED + '"/>';
    o += '<rect x="282" y="146" width="16" height="18" fill="' + BLUE + '"/>';
    o += '<line x1="280" y1="178" x2="280" y2="206" stroke="#6b5b45" stroke-width="5"/>';
    o += '<line x1="334" y1="178" x2="334" y2="206" stroke="#6b5b45" stroke-width="5"/>';
    o += '<path d="M40 250 q22 -14 44 0 q22 14 44 0" fill="none" stroke="' + PAPER + '" stroke-width="4"/>';
    o += etikett("Bangladesh");
    return svg(o);
  }

  /* ---------- tropisk cyklon ---------- */
  function cyklon() {
    var o = grund();
    o += '<rect x="0" y="0" width="400" height="300" fill="#cfe0e8"/>';
    o += '<rect x="0" y="196" width="400" height="104" fill="' + BLUE + '"/>';
    o += '<path d="M0 210 q30 -12 60 0 q30 12 60 0 q30 -12 60 0 q30 12 60 0 q30 -12 60 0 q30 12 60 0" fill="none" stroke="#2f5f80" stroke-width="4" opacity="0.6"/>';
    /* spiral */
    o += '<g transform="translate(200 150)">';
    o += '<path d="M0 -78 q62 0 62 56 q0 46 -50 46 q-38 0 -38 -34 q0 -26 28 -26 q20 0 20 18" fill="none" stroke="' + K + '" stroke-width="7" stroke-linecap="round"/>';
    o += '<path d="M0 62 q-54 0 -54 -48" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round" opacity="0.55"/>';
    o += '<circle cx="0" cy="0" r="9" fill="' + K + '"/>';
    o += '</g>';
    o += etikett("Filippinerna");
    return svg(o);
  }

  /* ---------- torka ---------- */
  function torka() {
    var o = grund();
    o += '<rect x="0" y="150" width="400" height="150" fill="#d9c49a"/>';
    o += '<circle cx="312" cy="72" r="34" fill="' + GUL + '"/>';
    o += '<g stroke="' + GUL + '" stroke-width="5" stroke-linecap="round">' +
      '<line x1="312" y1="20" x2="312" y2="6"/><line x1="356" y1="42" x2="368" y2="32"/>' +
      '<line x1="364" y1="86" x2="380" y2="86"/><line x1="268" y1="42" x2="256" y2="32"/></g>';
    /* sprucken mark */
    o += '<path d="M24 176 L68 206 L52 240 L96 268 L84 300" fill="none" stroke="#8a744c" stroke-width="4"/>';
    o += '<path d="M150 168 L176 200 L156 232 L188 262" fill="none" stroke="#8a744c" stroke-width="4"/>';
    o += '<path d="M262 172 L296 204 L278 238 L310 272" fill="none" stroke="#8a744c" stroke-width="4"/>';
    /* torrt träd */
    o += '<line x1="214" y1="238" x2="214" y2="168" stroke="#6b5b45" stroke-width="7" stroke-linecap="round"/>';
    o += '<path d="M214 192 L188 168 M214 182 L240 158" stroke="#6b5b45" stroke-width="5" stroke-linecap="round"/>';
    o += etikett("Sahel");
    return svg(o);
  }

  var PLATS = { jordskalv: jordskalv, vulkan: vulkan, flod: flod, cyklon: cyklon, torka: torka };

  function rita(u) {
    var sc = u.scen || {};
    scen.innerHTML = (PLATS[sc.namn] || jordskalv)();
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = hel(u.fraga);
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    $("spela").scrollTop = 0;
    sparr();
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = hel(u.alt[i]);
      b.setAttribute("aria-label", "Svar " + u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = hel(u.forklaring); forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      $("nastarad").hidden = false;
      sparr();
      var nb = $("nasta");
      if (nb.scrollIntoView) nb.scrollIntoView({ block: "nearest" });
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  function nasta() {
    if (!S.svarad) return;
    $("nastarad").hidden = true;
    S.svarad = false;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    if (S.niva >= 3) { slut(); return; }
    var nivans = S.stjarnor - S.nivaStart;
    $("niva-titel").textContent = "Nivån är klar!";
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + nivans + " av 5 stjärnor";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = "Nästa nivå";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      S.niva++; S.idx = 0; S.nivaStart = S.stjarnor; $("spela").hidden = false; visa();
      skicka("level", S.niva);
      prata(D.NIVAER[S.niva - 1].intro);
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    sparr();
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  $("nasta").addEventListener("click", nasta);
  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, rita: rita };
})();
