/* Fyndlådan – spel. Arkeologiska fynd från Norden 800–1500. Historia åk 4–6. */
(function () {
  "use strict";
  var D = window.FYND;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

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

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var P = "#efe6d2", K = "#2f2a24", JORD = "#6b4a2f", JORD2 = "#8a6238",
      STEN = "#b9b2a4", STEN2 = "#d6cfc0", SILVER = "#cfd3d6", SILVER2 = "#9aa3a8",
      TRA = "#c49a62", TRA2 = "#a97b45", GRAS = "#8fa06a", VATTEN = "#a9c8d8",
      ROD = "#b5533f", BL = "#4a6b7a", GULD = "#e8b53a", CREME = "#fffdf7";

  /* ---------- ritverktyg ---------- */
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(cx, cy, rad, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="' + f + '"/>'; }
  function p(pts, f, op) { return '<polygon points="' + pts + '" fill="' + f + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function lin(x1, y1, x2, y2, col, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function txt(x, y, s, size, col, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 700) + '" fill="' + (col || K) + '">' + s + '</text>';
  }
  function svg(inner) { return '<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Bild till frågan">' + inner + '</svg>'; }

  function mark() {
    return r(0, 0, 600, 400, P) + c(500, 70, 44, "#e6dcc4") + r(0, 316, 600, 84, GRAS) +
      lin(0, 316, 600, 316, "#7a8a5a", 2);
  }
  /* runor ur den yngre futharken med raka streck */
  function runa(typ, x, y) {
    var R = "#5d442c", h = 30, s = lin(x, y, x, y + h, R, 3);
    if (typ === "f") s += lin(x, y + 8, x + 10, y) + lin(x, y + 16, x + 10, y + 8);
    else if (typ === "u") s = lin(x, y, x, y + h, R, 3) + lin(x, y, x + 11, y + 10, R, 3) + lin(x + 11, y + 10, x + 11, y + h, R, 3);
    else if (typ === "th") s += '<path d="M' + x + ' ' + (y + 8) + ' l9 7 l-9 7" fill="none" stroke="' + R + '" stroke-width="3"/>';
    else if (typ === "r") s += '<path d="M' + x + ' ' + y + ' l9 7 l-9 7 l10 16" fill="none" stroke="' + R + '" stroke-width="3"/>';
    else if (typ === "k") s += lin(x, y + 10, x + 10, y);
    else if (typ === "t") s += lin(x, y, x - 8, y + 9) + lin(x, y, x + 8, y + 9);
    else if (typ === "s") s = '<path d="M' + x + ' ' + y + ' v12 l8 -6 v24" fill="none" stroke="' + R + '" stroke-width="3"/>';
    else if (typ === "a") s += lin(x - 6, y + 18, x + 6, y + 10);
    else if (typ === "n") s += lin(x - 6, y + 10, x + 6, y + 18);
    return s.replace(/stroke-width="2"/g, 'stroke-width="3"').replace(/stroke="#2f2a24"/g, 'stroke="' + R + '"');
  }

  /* ---------- scenerna ---------- */
  var SCENER = {
    runsten: function () {
      var s = mark() + '<ellipse cx="300" cy="330" rx="118" ry="18" fill="#7a8a5a"/>';
      s += '<path d="M228 330 l6 -190 q0 -26 22 -40 q20 -13 44 -13 q24 0 44 13 q22 14 22 40 l6 190 z" fill="' + STEN + '"/>';
      s += '<path d="M228 330 l6 -190 q0 -26 22 -40 q20 -13 44 -13 v243 z" fill="' + STEN2 + '"/>';
      /* korset överst, sedan runorna i tre rader */
      s += r(294, 104, 12, 46, "#5d442c", 2) + r(279, 118, 42, 12, "#5d442c", 2);
      /* "raisti stain … kuþ" – reste stenen … Gud (hjälpe hans själ) */
      var rader = [["r", "a", "i", "s", "t", "i"], ["s", "t", "a", "i", "n"], ["k", "u", "th"]];
      rader.forEach(function (rad, j) {
        var x0 = 300 - (rad.length - 1) * 19 / 2 - 3;
        rad.forEach(function (t, i) { s += runa(t, x0 + i * 19, 168 + j * 46); });
      });
      return s;
    },
    silver: function () {
      var s = r(0, 0, 600, 400, "#5d442c") + r(60, 96, 480, 224, "#6b4a2f", 8);
      var pts = [[140, 170], [196, 214], [252, 156], [318, 206], [380, 160], [440, 210], [270, 250], [350, 262], [190, 262], [410, 128]];
      pts.forEach(function (q) {
        s += c(q[0], q[1], 17, SILVER) + lin(q[0] - 8, q[1] - 3, q[0] + 8, q[1] - 3, SILVER2, 2) + lin(q[0], q[1] - 8, q[0], q[1] + 8, SILVER2, 2);
      });
      s += '<ellipse cx="470" cy="268" rx="40" ry="30" fill="none" stroke="' + SILVER + '" stroke-width="9"/>';
      s += '<ellipse cx="470" cy="268" rx="40" ry="30" fill="none" stroke="' + SILVER2 + '" stroke-width="2"/>';
      s += txt(300, 366, "en skatt i jorden", 17, "#f3ecdc", 400);
      return s;
    },
    kogg: function () {
      var s = r(0, 0, 600, 400, "#cfe0e8") + r(0, 268, 600, 132, VATTEN);
      s += '<path d="M120 250 q40 62 180 62 t180 -62 z" fill="' + TRA2 + '"/>';
      s += '<path d="M120 250 q40 62 180 62 t180 -62" fill="none" stroke="' + TRA + '" stroke-width="4"/>';
      var i;
      for (i = 0; i < 4; i++) s += '<path d="M' + (150 + i * 18) + ' ' + (272 + i * 12) + ' q150 ' + (46 - i * 6) + ' 300 0" fill="none" stroke="#8d6136" stroke-width="2"/>';
      s += r(292, 88, 8, 164, JORD) + r(240, 112, 112, 74, CREME, 3) + r(240, 112, 112, 12, ROD);
      s += lin(200, 250, 200, 150, "#8d6136", 3) + p("200,150 240,140 240,160", CREME);
      s += lin(0, 340, 600, 340, "#8fb6c9", 2) + lin(0, 368, 600, 368, "#8fb6c9", 2);
      return s;
    },
    kloster: function () {
      var s = mark() + r(96, 200, 250, 116, STEN) + p("86,200 221,150 356,200", "#8d6136");
      s += r(196, 128, 52, 188, STEN) + p("186,128 222,96 258,128", ROD) + lin(222, 96, 222, 70, K, 3) + lin(212, 82, 232, 82, K, 3);
      var i;
      for (i = 0; i < 3; i++) s += '<path d="M' + (130 + i * 70) + ' 300 v-46 q0 -22 20 -22 q20 0 20 22 v46 z" fill="' + BL + '" opacity=".75"/>';
      s += r(206, 262, 32, 54, JORD, 14);
      s += r(370, 236, 150, 80, STEN2);
      for (i = 0; i < 4; i++) s += '<path d="M' + (380 + i * 36) + ' 316 v-46 q0 -18 14 -18 q14 0 14 18 v46 z" fill="#8d8474"/>';
      s += r(370, 226, 150, 12, "#8d6136");
      s += c(470, 196, 22, GRAS) + r(466, 210, 8, 26, JORD);
      return s;
    },
    vag: function () {
      var s = mark() + r(0, 316, 600, 84, "#e3d6bd");
      s += r(292, 130, 14, 190, JORD) + r(230, 318, 140, 14, JORD2, 4);
      s += lin(180, 140, 420, 140, JORD2, 10) + c(300, 130, 12, GULD);
      s += lin(180, 140, 180, 196, "#8d6136", 3) + lin(420, 140, 420, 196, "#8d6136", 3);
      s += '<path d="M132 196 h96 q-8 44 -48 44 q-40 0 -48 -44 z" fill="' + SILVER2 + '"/>';
      s += '<path d="M372 196 h96 q-8 44 -48 44 q-40 0 -48 -44 z" fill="' + SILVER2 + '"/>';
      s += c(166, 190, 12, SILVER) + c(196, 186, 10, SILVER) + c(388, 190, 16, "#8d8474") + c(424, 188, 12, "#8d8474");
      return s;
    },
    langskepp: function () {
      var s = r(0, 0, 600, 400, "#cfe0e8") + r(0, 272, 600, 128, VATTEN);
      s += '<path d="M90 258 q60 56 210 56 t210 -56 q-30 26 -210 26 t-210 -26 z" fill="' + TRA2 + '"/>';
      s += '<path d="M90 258 q210 -44 420 0" fill="none" stroke="' + TRA + '" stroke-width="5"/>';
      s += '<path d="M96 252 q-14 -20 6 -34 q18 -12 26 4" fill="none" stroke="' + JORD + '" stroke-width="10"/>';
      s += c(108, 220, 4, K);
      s += r(296, 92, 7, 160, JORD) + r(220, 118, 160, 88, CREME, 2) + r(220, 118, 160, 14, ROD) + r(220, 192, 160, 14, ROD);
      var i;
      for (i = 0; i < 8; i++) s += c(140 + i * 44, 268, 12, i % 2 ? GULD : ROD);
      for (i = 0; i < 5; i++) s += lin(160 + i * 56, 282, 130 + i * 56, 330, JORD, 4);
      return s;
    },
    hjalm: function () {
      var s = mark() + r(250, 300, 100, 16, JORD2, 4) + r(272, 250, 56, 56, "#8d8474");
      s += '<path d="M204 250 q0 -104 96 -104 q96 0 96 104 z" fill="' + SILVER2 + '"/>';
      s += '<path d="M300 146 q-56 0 -74 52 q30 -22 74 -22 z" fill="' + SILVER + '"/>';
      s += r(196, 236, 208, 22, SILVER2, 4) + lin(196, 247, 404, 247, "#7d868b", 2);
      /* glasögonskyddet: ringar runt ögonen och en kort list över näsan, som på Gjermundbuhjälmen */
      s += '<path d="M244 254 q0 34 30 34 q22 0 26 -24 q4 24 26 24 q30 0 30 -34 z" fill="' + SILVER2 + '"/>';
      s += '<ellipse cx="272" cy="266" rx="17" ry="11" fill="#5b6266"/><ellipse cx="328" cy="266" rx="17" ry="11" fill="#5b6266"/>';
      s += r(294, 254, 12, 40, SILVER2, 4) + c(300, 214, 5, "#7d868b");
      var i;
      for (i = 0; i < 7; i++) s += c(216 + i * 28, 232, 4, "#7d868b");
      s += lin(300, 142, 300, 118, "#7d868b", 4) + c(300, 114, 7, GULD);
      return s;
    },
    handskrift: function () {
      var s = r(0, 0, 600, 400, "#e6dcc4") + r(96, 150, 408, 190, JORD2, 6);
      s += '<path d="M110 168 q100 -22 190 0 v154 q-90 -20 -190 0 z" fill="' + CREME + '"/>';
      s += '<path d="M490 168 q-100 -22 -190 0 v154 q90 -20 190 0 z" fill="' + CREME + '"/>';
      s += lin(300, 168, 300, 322, "#c9bda4", 3);
      var i;
      for (i = 0; i < 6; i++) {
        s += lin(130, 196 + i * 20, 280, 196 + i * 20, "#a89c84", 2);
        s += lin(320, 196 + i * 20, 470, 196 + i * 20, "#a89c84", 2);
      }
      s += r(132, 182, 26, 28, ROD, 2) + r(322, 182, 26, 28, BL, 2);
      s += '<path d="M420 96 q40 26 34 66 q-30 -6 -50 -34 q-8 -16 16 -32 z" fill="' + CREME + '" stroke="#a89c84" stroke-width="2"/>';
      return s;
    },
    kalk: function () {
      var s = r(0, 0, 600, 400, "#e6dcc4") + r(0, 320, 600, 80, "#d8cdb4");
      s += '<ellipse cx="300" cy="330" rx="96" ry="18" fill="#c9bda4"/>';
      s += '<path d="M212 160 h176 q-10 74 -88 82 q-78 -8 -88 -82 z" fill="' + GULD + '"/>';
      s += '<ellipse cx="300" cy="160" rx="88" ry="18" fill="#f0cf74"/>';
      s += r(288, 238, 24, 66, GULD) + c(300, 244, 20, "#d9a52e");
      s += '<path d="M240 306 h120 q0 18 -60 18 q-60 0 -60 -18 z" fill="' + GULD + '"/>';
      s += '<ellipse cx="300" cy="306" rx="60" ry="12" fill="#f0cf74"/>';
      s += '<ellipse cx="300" cy="96" rx="52" ry="10" fill="' + SILVER2 + '"/>';
      return s;
    },
    borg: function () {
      var s = mark() + r(0, 330, 600, 70, VATTEN);
      s += r(120, 170, 90, 168, STEN) + r(390, 170, 90, 168, STEN);
      s += r(180, 220, 240, 118, STEN2);
      var i;
      for (i = 0; i < 4; i++) { s += r(120 + i * 24, 154, 16, 18, STEN); s += r(390 + i * 24, 154, 16, 18, STEN); }
      for (i = 0; i < 7; i++) s += r(184 + i * 34, 206, 18, 16, STEN);
      s += r(120, 162, 90, 12, "#8d8474") + r(390, 162, 90, 12, "#8d8474");
      s += '<path d="M270 338 v-58 q0 -30 30 -30 q30 0 30 30 v58 z" fill="' + JORD + '"/>';
      s += r(150, 208, 14, 30, BL, 7) + r(446, 208, 14, 30, BL, 7);
      s += lin(0, 352, 600, 352, "#8fb6c9", 2);
      return s;
    },
    mynt: function () {
      var s = r(0, 0, 600, 400, "#e6dcc4") + c(300, 210, 132, SILVER2) + c(300, 210, 120, SILVER);
      s += c(300, 176, 44, "#8d8474") + p("256,196 344,196 330,236 270,236", "#8d8474");
      s += '<path d="M268 150 q32 -22 64 0 l-8 14 h-48 z" fill="' + GULD + '"/>';
      s += c(284, 172, 4, "#6b6455") + c(316, 172, 4, "#6b6455");
      s += lin(300, 250, 300, 306, "#7d868b", 5) + lin(276, 250, 324, 250, "#7d868b", 5);
      s += '<circle cx="300" cy="210" r="120" fill="none" stroke="#b3b8bb" stroke-width="3"/>';
      s += c(120, 310, 42, SILVER2) + c(486, 130, 30, SILVER2);
      s += txt(300, 372, "kungens mynt", 17, "#5d4a33", 400);
      return s;
    },
    hansakontor: function () {
      var s = r(0, 0, 600, 400, "#dbe6ea") + r(0, 300, 600, 100, VATTEN);
      var xs = [70, 176, 282, 388, 494];
      xs.forEach(function (x, i) {
        var h = 150 + (i % 3) * 22;
        s += r(x, 300 - h, 86, h, i % 2 ? "#8d6136" : TRA2) + p((x - 10) + "," + (300 - h) + " " + (x + 43) + "," + (300 - h - 34) + " " + (x + 96) + "," + (300 - h), "#5d442c");
        s += r(x + 20, 300 - h + 26, 18, 24, "#5d442c") + r(x + 52, 300 - h + 26, 18, 24, "#5d442c");
        s += r(x + 32, 300 - 60, 22, 60, "#5d442c");
      });
      s += r(0, 296, 600, 10, TRA) + lin(0, 344, 600, 344, "#8fb6c9", 2);
      s += lin(520, 300, 520, 170, "#5d442c", 6) + lin(520, 170, 560, 200, "#5d442c", 5) + r(556, 200, 22, 18, "#5d442c");
      return s;
    },
    pilgrim: function () {
      var s = r(0, 0, 600, 400, "#e6dcc4") + r(0, 322, 600, 78, "#d8cdb4");
      s += '<path d="M300 120 q-96 20 -96 96 q0 58 96 96 q96 -38 96 -96 q0 -76 -96 -96 z" fill="' + CREME + '" stroke="#b9b2a4" stroke-width="4"/>';
      var i;
      for (i = 0; i < 5; i++) {
        var a = -Math.PI / 2 + (i - 2) * 0.34;
        s += lin(300, 306, 300 + Math.cos(a) * 86, 306 + Math.sin(a) * 86, "#b9b2a4", 4);
      }
      s += c(300, 200, 26, GULD) + c(300, 200, 10, "#d9a52e");
      s += lin(150, 96, 150, 340, JORD2, 10) + '<path d="M150 96 q-26 -18 -6 -34 q20 -14 26 8" fill="none" stroke="' + JORD + '" stroke-width="9"/>';
      s += '<path d="M396 170 q34 -8 46 22 q10 26 -18 34 q-26 8 -36 -16 q-8 -24 8 -40 z" fill="#8d6136"/>';
      return s;
    }
  };

  function rita(u) {
    scen.innerHTML = svg(SCENER[u.ritning] ? SCENER[u.ritning]() : "");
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
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nasta").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    sparr();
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
      forklaring.textContent = D.RATT + " " + u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) {
        forklaring.textContent = D.FEL1; forklaring.hidden = false;
        sparr();
        prata(D.FEL1);
      } else {
        markera(u.r, "puls");
        forklaring.textContent = D.FEL2 + " " + u.forklaring; forklaring.hidden = false;
        sparr();
        prata(D.FEL2);
        prata(u.forklaring);
        skicka("hint");
        S.svarad = true;
        visaNasta();
      }
    }
  }

  function visaNasta() {
    var b = $("nasta");
    b.hidden = false;
    b.textContent = (S.idx === items().length - 1) ? "Klar" : "Nästa";
    b.focus({ preventScroll: true });
    sparr();
    /* på en liten skärm kan Nästa hamna nedanför – rulla fram den i spelvyn (inte sidan:
       scrollIntoView skulle också flytta sidan, som har overflow:hidden, in i Kotten-hörnet) */
    var sp = $("spela"), rb = b.getBoundingClientRect(), rs = sp.getBoundingClientRect();
    if (rb.bottom > rs.bottom) sp.scrollTop += rb.bottom - rs.bottom + 10;
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    $("nasta").hidden = true;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    /* efter sista nivån direkt till slutskärmen */
    if (S.niva >= 3) { slut(); return; }
    var antal = items().length, nivans = S.stjarnor - S.nivaStart;
    $("niva-titel").textContent = D.NIVA_KLAR;
    $("niva-stjarnor").textContent = antal + " fynd undersökta · " + nivans + " av " + antal + " stjärnor";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = "Nästa nivå";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      S.niva++; S.idx = 0; S.nivaStart = S.stjarnor;
      $("spela").hidden = false; $("spela").scrollTop = 0; visa();
      skicka("level", S.niva);
      prata(D.NIVAER[S.niva - 1].intro);
    };
  }

  function slut() {
    $("spela").hidden = true;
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

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("nasta").addEventListener("click", nasta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
    else { var u = nu(); if (u) prata(u.fraga); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, nivaKlar: nivaKlar, slut: slut, items: items, nu: nu, rita: rita, SCENER: SCENER };
})();
