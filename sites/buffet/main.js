(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ink = "#2B1B4E";

  /* ---------- dados ---------- */
  var THEMES = {
    safari: { name: "Safári Selvagem", accent: "#f59e2b", cloth: "#E5533D", flags: ["#E5533D", "#FFC83D", "#2E9E6B", "#FFF3D6"] },
    espaco: { name: "Missão Espacial", accent: "#a58bff", cloth: "#FF5A8A", flags: ["#FFC83D", "#5CC6FF", "#FF5A8A", "#B79CFF"] },
    mar: { name: "Fundo do Mar", accent: "#2fc9b8", cloth: "#FF7A59", flags: ["#FF7A59", "#FFE29A", "#FFFFFF", "#2A8FD6"] },
    jardim: { name: "Jardim Encantado", accent: "#ff86bd", cloth: "#8E6BFF", flags: ["#FF6FB0", "#FFD84D", "#6CD4FF", "#9BE08F"] }
  };
  var PACKS = {
    pipoca: { name: "Pipoca", price: 59, items: ["salgado", "brigadeiro"], txt: "salgadinhos, brigadeiro e suco" },
    festanca: { name: "Festança", price: 79, items: ["salgado", "brigadeiro", "hamb", "pipoca"], txt: "salgadinhos, brigadeiro, mini-hambúrguer, pipoca e refri" },
    banquete: { name: "Banquete", price: 109, items: ["salgado", "brigadeiro", "hamb", "pizza", "frutas"], txt: "salgadinhos, brigadeiro, mini-hambúrguer, mini-pizzas, frutas e sobremesa" }
  };
  var EXTRAS = {
    algodao: { name: "algodão-doce", per: 6, glyph: "algodao" },
    fonte: { name: "fonte de chocolate", per: 10, glyph: "fonte" },
    frutas: { name: "mesa de frutinhas", per: 5, glyph: "frutas" },
    restr: { name: "opção sem glúten/lactose", flat: 180, glyph: "restr" }
  };
  var ATTRS = {
    pula: { name: "Pula-pula", price: 450 },
    pintura: { name: "Pintura facial", price: 380 },
    recre: { name: "Recreadores", price: 520 },
    magico: { name: "Mágico", price: 780 },
    cama: { name: "Cama elástica", price: 480 },
    slime: { name: "Oficina de slime", price: 420 }
  };
  var ADULT = 49;
  var state = { tema: "safari", nome: "Helena", idade: 6, data: "", hora: "14h às 18h", kids: 30, adultos: 20, pack: "festanca", extras: [], attrs: ["pula"] };
  var prev = { kids: 0 };

  function brl(n) { return "R$ " + Math.round(n).toLocaleString("pt-BR"); }
  function el(tag, attrs, html) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html) e.innerHTML = html;
    return e;
  }

  /* ---------- bandeirinhas ---------- */
  function drawBunting(svg, colors, w, h) {
    var n = 22, out = "";
    var p = "M0 8Q" + (w / 2) + " " + (h * 1.15) + " " + w + " 8";
    out += '<path d="' + p + '" fill="none" stroke="' + ink + '" stroke-width="3"/>';
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, x = t * w, y = 8 * (1 - t) * (1 - t) + 2 * t * (1 - t) * h * 1.15 + 8 * t * t;
      var half = (w / n) * 0.42;
      out += '<path d="M' + (x - half) + " " + (y - 1) + "L" + (x + half) + " " + (y - 1) + "L" + x + " " + (y + half * 1.8) + 'Z" fill="' + colors[i % colors.length] + '" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    svg.innerHTML = out;
  }
  var heroColors = ["#FF5A4E", "#FFC83D", "#17B3A3", "#FF8FC1", "#5CC6FF"];
  drawBunting($("#heroBunting"), heroColors, 1200, 80);
  drawBunting($("#ctaBunting"), heroColors, 1200, 80);

  /* ---------- glifos do cardápio (base no centro-baixo) ---------- */
  var G = {
    salgado: '<path d="M-8 0Q-10-12 0-19Q10-12 8 0Z" fill="#E8A33D" stroke="' + ink + '" stroke-width="2"/><path d="M-3-6Q-3-11 0-13" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>',
    brigadeiro: '<circle cx="0" cy="-7" r="7" fill="#5A3425" stroke="' + ink + '" stroke-width="2"/><circle cx="-3" cy="-9" r="1.1" fill="#FF8FC1"/><circle cx="2" cy="-4" r="1.1" fill="#FFC83D"/><circle cx="3" cy="-10" r="1.1" fill="#5CC6FF"/>',
    hamb: '<path d="M-10-8a10 9 0 0 1 20 0z" fill="#E8A33D" stroke="' + ink + '" stroke-width="2"/><rect x="-10" y="-8" width="20" height="4" rx="2" fill="#5A3425" stroke="' + ink + '" stroke-width="1.5"/><rect x="-10" y="-4" width="20" height="4" rx="2" fill="#E8A33D" stroke="' + ink + '" stroke-width="2"/>',
    pizza: '<path d="M-11-16H11L0 0z" fill="#FFC83D" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><circle cx="-3" cy="-11" r="2.2" fill="#FF5A4E"/><circle cx="4" cy="-10" r="2.2" fill="#FF5A4E"/><circle cx="0" cy="-5" r="2" fill="#FF5A4E"/>',
    frutas: '<path d="M-11-9h22a11 11 0 0 1-22 0z" fill="#fff" stroke="' + ink + '" stroke-width="2"/><circle cx="-5" cy="-12" r="4.5" fill="#FF5A4E" stroke="' + ink + '" stroke-width="1.8"/><circle cx="3" cy="-13" r="4.5" fill="#9BE08F" stroke="' + ink + '" stroke-width="1.8"/><circle cx="7" cy="-10" r="3.5" fill="#FFC83D" stroke="' + ink + '" stroke-width="1.8"/>',
    pipoca: '<path d="M-8-12H8L6 0H-6z" fill="#FF5A4E" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><path d="M-3-12L-2 0M3-12L2 0" stroke="#fff" stroke-width="2"/><circle cx="-5" cy="-15" r="4" fill="#fff" stroke="' + ink + '" stroke-width="1.8"/><circle cx="1" cy="-17" r="4" fill="#fff" stroke="' + ink + '" stroke-width="1.8"/><circle cx="6" cy="-14" r="3.6" fill="#fff" stroke="' + ink + '" stroke-width="1.8"/>',
    algodao: '<path d="M0 0V-10" stroke="' + ink + '" stroke-width="2.5" stroke-linecap="round"/><circle cx="0" cy="-17" r="8" fill="#FF8FC1" stroke="' + ink + '" stroke-width="2"/><circle cx="-6" cy="-14" r="4.5" fill="#FF8FC1" stroke="' + ink + '" stroke-width="2"/><circle cx="6" cy="-14" r="4.5" fill="#FF8FC1" stroke="' + ink + '" stroke-width="2"/>',
    fonte: '<path d="M-10 0h20l-3-6h-14z" fill="#5A3425" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><path d="M-7-6h14l-2-6h-10z" fill="#7A4630" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><path d="M-4-12h8l-1-6h-6z" fill="#5A3425" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>',
    restr: '<circle cx="0" cy="-9" r="9" fill="#9BE08F" stroke="' + ink + '" stroke-width="2"/><path d="M-4-9l3 3 6-6" stroke="' + ink + '" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  /* ---------- atrações (base no chão, ~46px de largura) ---------- */
  var A = {
    pula: '<g class="bob"><rect x="-21" y="-28" width="42" height="28" rx="4" fill="#FF5A4E" stroke="' + ink + '" stroke-width="2.5"/><rect x="-25" y="-42" width="12" height="42" rx="4" fill="#FFC83D" stroke="' + ink + '" stroke-width="2.5"/><rect x="13" y="-42" width="12" height="42" rx="4" fill="#FFC83D" stroke="' + ink + '" stroke-width="2.5"/><path d="M-7 0V-12a7 7 0 0 1 14 0V0z" fill="#fff" stroke="' + ink + '" stroke-width="2"/><path d="M-19-42v-9l9 3-9 3M19-42v-9l9 3-9 3" fill="#17B3A3" stroke="' + ink + '" stroke-width="1.8"/></g>',
    pintura: '<path d="M-14 0L-6-40M14 0L6-40M0 0V-30" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/><rect x="-20" y="-52" width="40" height="30" rx="3" fill="#fff" stroke="' + ink + '" stroke-width="2.5"/><path d="M-12-32a12 12 0 0 1 24 0" stroke="#FF5A4E" stroke-width="3" fill="none"/><path d="M-8-32a8 8 0 0 1 16 0" stroke="#FFC83D" stroke-width="3" fill="none"/><path d="M-4-32a4 4 0 0 1 8 0" stroke="#17B3A3" stroke-width="3" fill="none"/>',
    recre: '<g class="bob"><circle cx="0" cy="-34" r="8" fill="#FFD9A8" stroke="' + ink + '" stroke-width="2.5"/><path d="M-7-39L0-54l7 15z" fill="#B79CFF" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round"/><rect x="-9" y="-26" width="18" height="26" rx="7" fill="#17B3A3" stroke="' + ink + '" stroke-width="2.5"/><path d="M9-18l13-12" stroke="' + ink + '" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="24" cy="-40" rx="7" ry="9" fill="#FF5A4E" stroke="' + ink + '" stroke-width="2.2"/></g>',
    magico: '<path d="M-17 0V-24h34V0z" fill="' + ink + '"/><rect x="-23" y="-6" width="46" height="6" rx="3" fill="' + ink + '"/><rect x="-17" y="-12" width="34" height="5" fill="#FF5A4E"/><path d="M0-40l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#FFC83D" stroke="' + ink + '" stroke-width="1.6" stroke-linejoin="round" transform="translate(0 4)"/><path d="M20-22l12-14" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="-37" r="3" fill="#FFC83D"/>',
    cama: '<g class="bob"><ellipse cx="0" cy="-14" rx="22" ry="6" fill="#17B3A3" stroke="' + ink + '" stroke-width="2.5"/><path d="M-18-12L-20 0M18-12L20 0M0-8V0" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-40" r="6" fill="#FFD9A8" stroke="' + ink + '" stroke-width="2.2"/><rect x="-5" y="-34" width="10" height="14" rx="4" fill="#FF8FC1" stroke="' + ink + '" stroke-width="2.2"/><path d="M-5-30l-9-6M5-30l9-6" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round"/></g>',
    slime: '<path d="M-14-30h28l3 8v22H-17V-22z" fill="#CFF6D6" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-17-14q8-8 17 0t17 0V0H-17z" fill="#6CD87A" stroke="' + ink + '" stroke-width="2"/><rect x="-11" y="-36" width="22" height="7" rx="3" fill="#FF5A8A" stroke="' + ink + '" stroke-width="2.2"/><circle cx="-4" cy="-6" r="2" fill="#fff" opacity=".8"/>'
  };
  var SLOTS = [[-1, 130], [1, 470], [-1, 80], [1, 520], [-1, 30], [1, 570]];
  // x centers: left 130/80/30, right 470/520/570
  var ATTR_X = [130, 470, 80, 520, 32, 568];

  /* ---------- crianças ---------- */
  var SKIN = ["#FFD9A8", "#E9B98A", "#C98B5E", "#8A5A3C", "#F7C9A0"];
  var SHIRT = ["#FF5A4E", "#17B3A3", "#FFC83D", "#5CC6FF", "#FF8FC1", "#B79CFF", "#7FD98C"];
  function kidSvg(i, flags) {
    var skin = SKIN[(i * 3) % SKIN.length], shirt = SHIRT[(i * 2 + 1) % SHIRT.length], hat = flags[i % flags.length];
    return '<g class="kid" style="animation-delay:' + ((i % 5) * -0.28) + 's">' +
      '<rect x="-7" y="-17" width="14" height="17" rx="6" fill="' + shirt + '" stroke="' + ink + '" stroke-width="2.4"/>' +
      '<circle cx="0" cy="-24" r="8" fill="' + skin + '" stroke="' + ink + '" stroke-width="2.4"/>' +
      '<circle cx="-3" cy="-25" r="1.3" fill="' + ink + '"/><circle cx="3" cy="-25" r="1.3" fill="' + ink + '"/>' +
      '<path d="M-3-21q3 3 6 0" stroke="' + ink + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M-6-30L0-43l6 13z" fill="' + hat + '" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0" cy="-44" r="2.2" fill="#fff" stroke="' + ink + '" stroke-width="1.4"/></g>';
  }
  function kidPositions(n) {
    var pos = [], front = Math.min(n, 12), k;
    for (k = 0; k < front; k++) pos.push([34 + k * (532 / Math.max(front - 1, 1)), 412]);
    var left = n - front, bx = [26, 62, 98, 136, 464, 502, 538, 574];
    for (k = 0; k < left && k < bx.length; k++) pos.push([bx[k], 372]);
    return pos;
  }

  /* ---------- render da cena ---------- */
  var gB = $("#sBunting"), gBan = $("#sBanner"), gT = $("#sTable"), gK = $("#sKids"), gA = $("#sAttr");

  function themeEls() { return $$(".th", $("#scene")); }
  function renderTheme(burst) {
    var t = THEMES[state.tema];
    themeEls().forEach(function (g) { g.classList.toggle("on", g.getAttribute("data-th") === state.tema); });
    $("#monte").setAttribute("data-theme", state.tema);
    $("#monte").style.setProperty("--accent", t.accent);
    $("#stageTitle").textContent = t.name;
    // bandeirinhas
    var tmp = document.createElementNS(NS, "svg");
    drawBunting(tmp, t.flags, 600, 34);
    gB.innerHTML = tmp.innerHTML;
    renderBanner(); renderTable(); renderKids(true);
    if (burst) confettiBurst($("#stage"), t.flags);
  }
  function renderBanner() {
    var nome = state.nome.trim() || "você";
    var txt = "Parabéns, " + nome + "!";
    var fs = Math.max(13, Math.min(22, 330 / txt.length * 1.65));
    gBan.innerHTML = '<g><path d="M130 66h340l-14 17 14 17H130l14-17z" fill="#fff" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="300" y="89" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="' + fs + '" fill="' + ink + '">' + txt.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</text></g>';
  }
  function menuList() {
    var base = PACKS[state.pack].items.slice();
    state.extras.forEach(function (k) { var g = EXTRAS[k].glyph; if (base.indexOf(g) < 0) base.push(g); });
    return base;
  }
  function renderTable() {
    var t = THEMES[state.tema];
    var o = '<rect x="170" y="272" width="260" height="62" rx="8" fill="' + t.cloth + '" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M170 290h260" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".8"/>' +
      '<rect x="164" y="266" width="272" height="10" rx="5" fill="#fff" stroke="' + ink + '" stroke-width="3"/>';
    // bolo
    var age = state.idade, candles = Math.min(age, 5), cx = 300;
    o += '<rect x="262" y="238" width="76" height="28" rx="6" fill="#FF8FC1" stroke="' + ink + '" stroke-width="3"/><path d="M262 248q9 9 19 0t19 0 19 0 19 0" fill="none" stroke="#fff" stroke-width="3"/>' +
      '<rect x="278" y="214" width="44" height="24" rx="6" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
      '<text x="300" y="233" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="' + (age > 9 ? 15 : 18) + '" fill="' + t.cloth + '" stroke="' + ink + '" stroke-width=".6">' + age + '</text>';
    for (var c = 0; c < candles; c++) {
      var x = cx - (candles - 1) * 4.5 + c * 9;
      o += '<rect x="' + (x - 1.6) + '" y="203" width="3.2" height="11" fill="#5CC6FF" stroke="' + ink + '" stroke-width="1.4"/><path class="flame" style="animation-delay:' + (c * .12) + 's" d="M' + x + ' 193c3 4 3 6 0 9-3-3-3-5 0-9z" fill="#FFC83D" stroke="' + ink + '" stroke-width="1.2"/>';
    }
    // itens
    var items = menuList().slice(0, 6), xs = [194, 218, 242, 358, 382, 406];
    items.forEach(function (g, i) { o += '<g class="mi" transform="translate(' + xs[i] + ' 266)">' + G[g] + '</g>'; });
    gT.innerHTML = o;
  }
  function renderAttr() {
    var list = state.attrs, o = "";
    list.slice(0, 6).forEach(function (k, i) { o += '<g class="ai" transform="translate(' + ATTR_X[i] + ' 322)">' + A[k] + '</g>'; });
    gA.innerHTML = o;
    return $$(".ai", gA);
  }
  function renderKids(silent) {
    var n = Math.max(2, Math.min(20, Math.round(state.kids / 4))), t = THEMES[state.tema], pos = kidPositions(n), o = "";
    pos.forEach(function (p, i) { o += '<g class="kg" transform="translate(' + p[0] + ' ' + p[1] + ')">' + kidSvg(i, t.flags) + '</g>'; });
    gK.innerHTML = o;
    if (!silent && hasGsap && !reduce && n > prev.kids) {
      gsap.from($$(".kg > g", gK).slice(prev.kids), { scale: 0, duration: .45, ease: "back.out(2.4)", stagger: .03, transformOrigin: "50% 100%" });
    }
    prev.kids = n;
  }

  /* ---------- totais e resumo ---------- */
  function totals() {
    var pk = PACKS[state.pack], t = state.kids * pk.price + state.adultos * ADULT;
    state.extras.forEach(function (k) { var e = EXTRAS[k]; t += e.flat ? e.flat : e.per * state.kids; });
    state.attrs.forEach(function (k) { t += ATTRS[k].price; });
    return t;
  }
  var shownTotal = 0;
  function renderSummary() {
    var tot = totals(), pk = PACKS[state.pack], th = THEMES[state.tema];
    var dataTxt = "a combinar";
    if (state.data) { var d = new Date(state.data + "T12:00:00"); if (!isNaN(d)) dataTxt = d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" }); }
    var ex = state.extras.map(function (k) { return EXTRAS[k].name; }), at = state.attrs.map(function (k) { return ATTRS[k].name; });
    var rows = [
      ["Aniversariante", (state.nome.trim() || "—") + ", " + state.idade + (state.idade === 1 ? " ano" : " anos")],
      ["Tema", th.name],
      ["Data", dataTxt + " · " + state.hora],
      ["Convidados", state.kids + " crianças + " + state.adultos + " adultos"],
      ["Cardápio", "Pacote " + pk.name + (ex.length ? " + " + ex.join(", ") : "")],
      ["Atrações", at.length ? at.join(", ") : "nenhuma por enquanto"]
    ];
    $("#sumList").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1].replace(/</g, "&lt;") + "</dd>"; }).join("");
    $("#stageCap").textContent = state.kids + " crianças · pacote " + pk.name + " · " + at.length + (at.length === 1 ? " atração" : " atrações");
    // contagem animada
    var targets = [$("#sumTotal"), $("#chipTotal")];
    if (hasGsap && !reduce) {
      var o = { v: shownTotal };
      gsap.to(o, { v: tot, duration: .6, ease: "power2.out", overwrite: true, onUpdate: function () { targets.forEach(function (e) { e.textContent = brl(o.v); }); } });
    } else targets.forEach(function (e) { e.textContent = brl(tot); });
    shownTotal = tot;
    // mensagem whatsapp
    var msg = waText(rows, tot);
    $("#waBtn").href = "https://wa.me/5500000000000?text=" + encodeURIComponent(msg);
    $("#waBtn").dataset.msg = msg;
  }
  function waText(rows, tot) {
    var l = ["Olá, Bambolê! Montei uma festa no site e queria conversar sobre ela:", ""];
    rows.forEach(function (r) { l.push("*" + r[0] + ":* " + r[1]); });
    l.push("", "*Valor estimado:* " + brl(tot), "", "Vocês têm essa data disponível? Obrigado(a)!");
    return l.join("\n");
  }

  /* ---------- eventos do montador ---------- */
  function refreshAll(opts) {
    opts = opts || {};
    if (opts.theme) renderTheme(opts.burst);
    if (opts.banner) renderBanner();
    if (opts.table) renderTable();
    if (opts.kids) renderKids();
    if (opts.attr) {
      var nodes = renderAttr();
      if (hasGsap && !reduce && opts.newAttr != null) {
        var idx = state.attrs.indexOf(opts.newAttr);
        if (idx > -1 && nodes[idx]) gsap.from(nodes[idx].firstElementChild || nodes[idx], { scale: 0, y: -30, duration: .5, ease: "back.out(2.2)", transformOrigin: "50% 100%" });
      }
    }
    renderSummary();
  }
  function readChecks() {
    state.extras = $$('input[name=extra]:checked').map(function (i) { return i.value; });
    state.attrs = $$('input[name=attr]:checked').map(function (i) { return i.value; });
  }
  $$('input[name=tema]').forEach(function (i) { i.addEventListener("change", function () { state.tema = i.value; refreshAll({ theme: true, burst: true }); }); });
  $$('input[name=pack]').forEach(function (i) { i.addEventListener("change", function () { state.pack = i.value; refreshAll({ table: true }); }); });
  $$('input[name=extra]').forEach(function (i) { i.addEventListener("change", function () { readChecks(); refreshAll({ table: true }); }); });
  $$('input[name=attr]').forEach(function (i) { i.addEventListener("change", function () { readChecks(); refreshAll({ attr: true, newAttr: i.checked ? i.value : null }); }); });
  $("#fNome").addEventListener("input", function (e) { state.nome = e.target.value; refreshAll({ banner: true }); });
  $("#fData").addEventListener("change", function (e) { state.data = e.target.value; renderSummary(); });
  $("#fHora").addEventListener("change", function (e) { state.hora = e.target.value; renderSummary(); });
  $("#fKids").addEventListener("input", function (e) { state.kids = +e.target.value; $("#oKids").textContent = state.kids; refreshAll({ kids: true }); });
  $$('[data-step]').forEach(function (b) {
    b.addEventListener("click", function () {
      var d = +b.dataset.d;
      if (b.dataset.step === "idade") { state.idade = Math.max(1, Math.min(15, state.idade + d)); $("#oIdade").textContent = state.idade; refreshAll({ table: true }); }
      else { state.adultos = Math.max(0, Math.min(80, state.adultos + d)); $("#oAdultos").textContent = state.adultos; renderSummary(); }
    });
  });
  $("#copyBtn").addEventListener("click", function () {
    var m = $("#waBtn").dataset.msg || "", out = $("#copied");
    function ok() { out.textContent = "Resumo copiado! É só colar na conversa."; confettiBurst($("#summary"), THEMES[state.tema].flags); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(ok, function () { out.textContent = "Não consegui copiar. Use o botão do WhatsApp."; });
    else out.textContent = "Seu navegador não permite copiar. Use o botão do WhatsApp.";
  });
  $("#waBtn").addEventListener("click", function () { confettiBurst($("#summary"), THEMES[state.tema].flags); });

  /* ---------- confete ---------- */
  function confettiBurst(host, colors) {
    if (!hasGsap || reduce || !host) return;
    var box = host.getBoundingClientRect(), layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:150;overflow:hidden";
    document.body.appendChild(layer);
    var cx = box.left + box.width / 2, cy = Math.min(Math.max(box.top + 60, 80), window.innerHeight - 60);
    var palette = colors.concat(["#FFC83D", "#FF5A4E"]);
    for (var i = 0; i < 26; i++) {
      var p = document.createElement("i");
      p.style.cssText = "position:absolute;left:" + cx + "px;top:" + cy + "px;width:9px;height:13px;border-radius:3px;background:" + palette[i % palette.length] + ";border:2px solid #2B1B4E";
      layer.appendChild(p);
      gsap.to(p, { x: (Math.random() - .5) * 460, y: (Math.random() - .7) * 340 + 120, rotation: Math.random() * 720 - 360, opacity: 0, duration: 1.1 + Math.random() * .6, ease: "power2.out" });
    }
    setTimeout(function () { layer.remove(); }, 1900);
  }

  /* ---------- confete do herói ---------- */
  (function () {
    var host = $("#heroConfetti"), cols = ["#FF5A4E", "#FFC83D", "#17B3A3", "#FF8FC1", "#5CC6FF", "#B79CFF"];
    for (var i = 0; i < 26; i++) {
      var s = document.createElement("i");
      s.className = "cf";
      s.style.left = (Math.random() * 100) + "%"; s.style.top = (8 + Math.random() * 84) + "%";
      s.style.background = cols[i % cols.length]; s.style.transform = "rotate(" + (Math.random() * 180) + "deg)";
      if (i % 3 === 0) { s.style.borderRadius = "50%"; s.style.width = s.style.height = "10px"; }
      host.appendChild(s);
    }
    if (hasGsap && !reduce) $$(".cf", host).forEach(function (c) { gsap.to(c, { y: "+=" + (20 + Math.random() * 40), x: "+=" + (Math.random() * 30 - 15), rotation: "+=" + (Math.random() * 180 - 90), duration: 3 + Math.random() * 3, repeat: -1, yoyo: true, ease: "sine.inOut" }); });
  })();

  /* ---------- cabeçalho / menu ---------- */
  var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Abrir menu"); }); });

  /* ---------- FAQ ---------- */
  $$(".ac button").forEach(function (b) {
    b.addEventListener("click", function () {
      var ac = b.closest(".ac"), open = !ac.classList.contains("open");
      $$(".ac").forEach(function (o) { o.classList.remove("open"); $("button", o).setAttribute("aria-expanded", "false"); });
      if (open) { ac.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
      if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 400);
    });
  });

  /* ---------- inicializa a cena ---------- */
  readChecks();
  renderTheme(false);
  renderAttr();
  renderSummary();

  /* ---------- scroll: Lenis + GSAP ---------- */
  var lenis = null;
  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (!reduce && typeof Lenis !== "undefined") {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault();
      var y = id === "#topo" ? 0 : t.getBoundingClientRect().top + window.scrollY - (id === "#monte" ? 20 : 10);
      if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    });
  });

  // contadores (valor final visível mesmo sem animação)
  function setCount(b, v) { var d = +(b.dataset.dec || 0); b.textContent = (d ? (v / 10).toFixed(1).replace(".", ",") : Math.round(v).toLocaleString("pt-BR")); }
  $$("[data-count]").forEach(function (b) { setCount(b, +b.dataset.count); });

  if (!hasGsap || !window.ScrollTrigger || reduce) return;

  /* intro do hero */
  gsap.set(".hero-h .w", { yPercent: 110, opacity: 0 });
  gsap.set([".eyebrow", ".hero-p", ".hero-cta", ".hero-stats li"], { y: 24, opacity: 0 });
  gsap.set(".ticket", { y: 60, opacity: 0, rotation: 14 });
  gsap.set(".bl", { y: 120, opacity: 0 });
  gsap.set("#heroBunting", { yPercent: -100 });
  var tl = gsap.timeline({ defaults: { ease: "back.out(1.6)" } });
  tl.to("#heroBunting", { yPercent: 0, duration: .8, ease: "power3.out" })
    .to(".eyebrow", { y: 0, opacity: 1, duration: .5 }, .2)
    .to(".hero-h .w", { yPercent: 0, opacity: 1, duration: .8, stagger: .06 }, .3)
    .to(".hero-p", { y: 0, opacity: 1, duration: .6, ease: "power2.out" }, 1)
    .to(".hero-cta", { y: 0, opacity: 1, duration: .6 }, 1.1)
    .to(".hero-stats li", { y: 0, opacity: 1, duration: .5, stagger: .1 }, 1.2)
    .to(".bl", { y: 0, opacity: 1, duration: 1.1, stagger: .12, ease: "power3.out" }, .5)
    .to(".ticket", { y: 0, opacity: 1, rotation: 6, duration: .8 }, 1.4)
    .add(function () {
      $$(".hero-stats b").forEach(function (b) {
        var o = { v: 0 }, end = +b.dataset.count;
        gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: function () { setCount(b, o.v); } });
      });
    }, 1.2);
  $$(".bl").forEach(function (b, i) {
    gsap.to(b, { y: "-=" + (14 + i * 4), rotation: i % 2 ? 5 : -5, duration: 2.4 + i * .4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.8 });
  });
  gsap.to(".hero-in", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".balloons", { yPercent: -30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* títulos de seção */
  $$(".how-head,.build-head,.pais-head,.faq-in>div:first-child,.road-head").forEach(function (h) {
    gsap.from(h.children, { y: 36, opacity: 0, duration: .7, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 82%" } });
  });

  /* cards empilhados: o anterior encolhe quando o próximo sobe */
  var cards = $$(".scard");
  cards.forEach(function (c, i) {
    gsap.from(c, { y: 70, opacity: 0, duration: .7, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } });
    if (i < cards.length - 1) {
      gsap.to(c, { scale: .93, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top 75%", end: "top 25%", scrub: true } });
    }
  });
  gsap.utils.toArray(".scard-i").forEach(function (s) { gsap.from(s, { rotation: -8, scale: .8, duration: .9, ease: "back.out(2)", scrollTrigger: { trigger: s, start: "top 85%" } }); });

  /* montador: blocos entram */
  $$(".blk,.summary").forEach(function (b) {
    gsap.from(b, { y: 50, opacity: 0, duration: .6, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 90%" } });
  });

  /* roteiro: horizontal pinado no desktop */
  ScrollTrigger.matchMedia({
    "(min-width: 981px)": function () {
      var track = $("#roadTrack"), pin = $(".road-pin"), fill = $("#roadFill"), ball = $("#roadBall"), bar = $(".road-bar");
      function dist() { return Math.max(0, track.scrollWidth - window.innerWidth + 24); }
      var t = gsap.to(track, { x: function () { return -dist(); }, ease: "none" });
      ScrollTrigger.create({
        animation: t, trigger: pin, start: "top top", end: function () { return "+=" + dist(); },
        pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (s) {
          fill.style.transform = "scaleX(" + Math.max(.04, s.progress) + ")";
          ball.style.transform = "translateX(" + (s.progress * (bar.clientWidth - 30)) + "px) rotate(" + (s.progress * 360) + "deg)";
        }
      });
    },
    "(max-width: 980px)": function () {
      $$(".rp").forEach(function (c) { gsap.from(c, { y: 50, opacity: 0, duration: .6, scrollTrigger: { trigger: c, start: "top 88%" } }); });
    }
  });

  /* pais */
  $$(".pc").forEach(function (c, i) {
    gsap.from(c, { y: 50, opacity: 0, rotation: i % 2 ? 2 : -2, duration: .6, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 90%" } });
    var p = $(".ck-p", c);
    gsap.fromTo(p, { strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: .6, delay: .25, ease: "power2.out", scrollTrigger: { trigger: c, start: "top 90%" } });
  });
  $$(".talk").forEach(function (c, i) { gsap.from(c, { y: 80, opacity: 0, duration: .8, delay: i * .08, ease: "back.out(1.4)", scrollTrigger: { trigger: ".talks", start: "top 85%" } }); });

  /* CTA */
  gsap.from(".cta-in > *", { y: 40, opacity: 0, duration: .7, stagger: .12, ease: "power3.out", scrollTrigger: { trigger: ".cta", start: "top 70%" } });
  gsap.to("#ctaBunting", { y: 8, rotation: .4, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
