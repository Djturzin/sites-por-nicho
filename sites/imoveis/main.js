(() => {
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '5500000000000';
const wa = m => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hasG = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const NS = 'http://www.w3.org/2000/svg';

/* ---------- Lenis + GSAP ---------- */
let lenis = null;
if (hasG) gsap.registerPlugin(ScrollTrigger);
if (!RM && typeof Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  if (hasG) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const goTo = (target, off = 0) => {
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + off;
  if (lenis) lenis.scrollTo(y, { duration: 1.3 });
  else window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
};

/* ---------- WhatsApp links ---------- */
const hello = 'Olá, Rafael! Vim pelo site da Horizonte e gostaria de conversar sobre um imóvel.';
['topWa', 'waFloat', 'corWa', 'mWa'].forEach(id => { const a = $('#' + id); if (a) a.href = wa(hello); });
$('#heroSell').href = wa('Olá, Rafael! Quero vender o meu imóvel. Pode me ajudar com uma avaliação?');
$('#emptyWa').href = wa('Olá, Rafael! Não achei na vitrine o que procuro. Pode buscar sob medida para mim?');

/* ---------- Header + menu mobile ---------- */
const top = $('#top'), burger = $('#burger'), mnav = $('#mnav');
const setMenu = open => {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (open) { mnav.hidden = false; requestAnimationFrame(() => mnav.classList.add('open')); }
  else { mnav.classList.remove('open'); setTimeout(() => { if (!mnav.classList.contains('open')) mnav.hidden = true; }, 300); }
  if (lenis) open ? lenis.stop() : lenis.start();
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('resize', () => { if (innerWidth > 980) setMenu(false); });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  const el = id.length > 1 ? $(id) : null;
  if (!el) return;
  e.preventDefault();
  const wasOpen = burger.getAttribute('aria-expanded') === 'true';
  if (wasOpen) setMenu(false);
  const off = id === '#busca' ? 40 : id === '#hero' ? 0 : -(top.offsetHeight - 4);
  setTimeout(() => goTo(id === '#hero' ? 0 : el, off), wasOpen ? 50 : 0);
}));

/* ---------- Dados ---------- */
const BAIRROS = {
  aurora: { n: 'Vila Aurora', x: 175, y: 175 },
  acacias: { n: 'Jardim das Acácias', x: 190, y: 440 },
  colina: { n: 'Alto da Colina', x: 440, y: 135 },
  centro: { n: 'Centro Histórico', x: 300, y: 290 },
  beirario: { n: 'Beira-Rio', x: 470, y: 470 }
};
const TIPOS = { apto: 'Apartamento', casa: 'Casa', cob: 'Cobertura', studio: 'Studio' };
const L = [
  { id: 'a1', mode: 'buy', t: 'apto', nome: 'Apartamento com varanda gourmet', b: 'aurora', price: 890000, m2: 92, q: 3, v: 2, badge: 'Novo', tag: '4º andar, sol da manhã e varanda gourmet.' },
  { id: 'a2', mode: 'buy', t: 'casa', nome: 'Casa com quintal e churrasqueira', b: 'acacias', price: 1450000, m2: 210, q: 4, v: 3, badge: 'Exclusivo', tag: 'Rua tranquila, quintal arborizado.' },
  { id: 'a3', mode: 'rent', t: 'studio', nome: 'Studio mobiliado a pé do metrô', b: 'centro', price: 2400, m2: 34, q: 1, v: 0, badge: 'Mobiliado', tag: 'Pronto para morar, condomínio com coworking.' },
  { id: 'a4', mode: 'buy', t: 'cob', nome: 'Cobertura com vista para o rio', b: 'beirario', price: 2380000, m2: 168, q: 3, v: 3, badge: 'Destaque', tag: 'Terraço com piscina privativa.' },
  { id: 'a5', mode: 'rent', t: 'apto', nome: 'Apartamento claro que aceita pet', b: 'colina', price: 4200, m2: 78, q: 2, v: 1, badge: 'Aceita pet', tag: 'Condomínio com parque e pet place.' },
  { id: 'a6', mode: 'rent', t: 'casa', nome: 'Casa térrea com quintal', b: 'aurora', price: 6800, m2: 160, q: 3, v: 2, badge: 'Novo', tag: 'Ideal para quem trabalha de casa.' },
  { id: 'a7', mode: 'buy', t: 'apto', nome: 'Apartamento para investir no centro', b: 'centro', price: 420000, m2: 48, q: 1, v: 1, badge: 'Baixou o preço', tag: 'Alta procura para locação.' },
  { id: 'a8', mode: 'buy', t: 'apto', nome: 'Apartamento pronto para morar', b: 'acacias', price: 640000, m2: 68, q: 2, v: 1, badge: 'Pronto', tag: 'Reformado, com armários planejados.' },
  { id: 'a9', mode: 'buy', t: 'casa', nome: 'Casa em condomínio fechado', b: 'colina', price: 1190000, m2: 180, q: 3, v: 2, badge: 'Seguro', tag: 'Portaria 24h, área de lazer completa.' },
  { id: 'a10', mode: 'rent', t: 'apto', nome: 'Apartamento de frente para o parque', b: 'beirario', price: 3500, m2: 62, q: 2, v: 1, badge: 'Vista livre', tag: 'Varanda para o parque linear.' }
];
const short = l => l.mode === 'buy'
  ? (l.price >= 1e6 ? 'R$ ' + (l.price / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mi' : 'R$ ' + Math.round(l.price / 1000) + ' mil')
  : 'R$ ' + l.price.toLocaleString('pt-BR');
const priceTxt = l => l.mode === 'buy' ? `${brl(l.price)}` : `${brl(l.price)} <small>/mês</small>`;
const PRICE_OPTS = {
  buy: [['all', 'Qualquer valor'], ['0-600000', 'Até R$ 600 mil'], ['600000-1200000', 'R$ 600 mil a 1,2 mi'], ['1200000-1e9', 'Acima de R$ 1,2 mi']],
  rent: [['all', 'Qualquer valor'], ['0-3000', 'Até R$ 3 mil'], ['3000-6000', 'R$ 3 mil a 6 mil'], ['6000-1e9', 'Acima de R$ 6 mil']]
};

/* ---------- RNG ---------- */
const rng = seed => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

/* ---------- Hero: skyline em camadas ---------- */
const lerpHex = (a, b, t) => {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const sky = $('#heroSky'), city = $('#heroCity');
const el = (name, attrs, parent) => { const e = document.createElementNS(NS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const H = {};
(function buildHero() {
  const r = rng(7);
  // céu
  const defs = el('defs', {}, sky);
  const sg = el('radialGradient', { id: 'sunG' }, defs);
  el('stop', { offset: '0', 'stop-color': '#fff4cf', 'stop-opacity': '.95' }, sg);
  el('stop', { offset: '.4', 'stop-color': '#ffd98a', 'stop-opacity': '.35' }, sg);
  el('stop', { offset: '1', 'stop-color': '#ffd98a', 'stop-opacity': '0' }, sg);
  H.stars = el('g', {}, sky);
  for (let i = 0; i < 70; i++) {
    const c = el('circle', { cx: r() * 1440, cy: r() * 520, r: (0.6 + r() * 1.3).toFixed(2), fill: '#fff', class: 'star' }, H.stars);
    c.style.animationDelay = (r() * 3).toFixed(2) + 's';
  }
  H.stars.style.opacity = 0;
  H.sun = el('g', {}, sky);
  el('circle', { r: 150, fill: 'url(#sunG)' }, H.sun);
  el('circle', { r: 44, fill: '#fff1c4' }, H.sun);
  H.moon = el('g', {}, sky);
  el('circle', { r: 36, fill: '#f4ecd0' }, H.moon);
  el('circle', { cx: 14, cy: -8, r: 30, fill: '#0a1630' }, H.moon);
  H.clouds = el('g', { fill: '#fff' }, sky);
  [[220, 170, 1], [900, 120, .8], [1180, 260, 1.2], [560, 300, .7]].forEach(([x, y, s], i) => {
    const g = el('g', { transform: `translate(${x} ${y}) scale(${s})`, opacity: .22 }, H.clouds);
    const c = el('g', { class: 'cloud' }, g);
    c.style.animationDuration = (50 + i * 14) + 's';
    el('ellipse', { rx: 90, ry: 20 }, c); el('ellipse', { cx: -40, cy: 8, rx: 60, ry: 16 }, c); el('ellipse', { cx: 50, cy: 10, rx: 70, ry: 15 }, c);
  });

  // prédios
  const layer = (cfg) => {
    const g = el('g', {}, city);
    let x = cfg.start; let d = ''; let lit = '', dim = '';
    while (x < 1500) {
      const w = cfg.wmin + r() * (cfg.wmax - cfg.wmin);
      const h = cfg.hmin + r() * (cfg.hmax - cfg.hmin);
      const y = 700 - h;
      d += `M${x.toFixed(1)} 760V${y.toFixed(1)}h${w.toFixed(1)}V760z`;
      if (r() > .72) { const rh = 8 + r() * 18; d += `M${(x + w * .3).toFixed(1)} ${y.toFixed(1)}v-${rh.toFixed(0)}h${(w * .4).toFixed(1)}v${rh.toFixed(0)}z`; }
      if (cfg.win) {
        const cols = Math.max(2, Math.floor((w - 12) / 15)), rows = Math.floor((h - 20) / 22);
        const sx = x + (w - cols * 15 + 5) / 2;
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
          const wx = (sx + i * 15).toFixed(1), wy = (y + 14 + j * 22).toFixed(1);
          const sq = `M${wx} ${wy}h7v10h-7z`;
          if (r() > .55) lit += sq; else dim += sq;
        }
      }
      x += w + (cfg.gap ?? 0) + r() * (cfg.gapr ?? 4);
    }
    const p = el('path', { d, fill: cfg.fill }, g);
    let litP = null, dimP = null;
    if (cfg.win) {
      dimP = el('path', { d: dim, fill: '#fff', opacity: .08 }, g);
      litP = el('path', { d: lit, fill: '#f6dc9a', opacity: 0 }, g);
    }
    return { g, p, litP, dimP };
  };
  H.far = layer({ start: -30, wmin: 40, wmax: 90, hmin: 170, hmax: 340, fill: '#8fb0cc', gapr: 6 });
  H.mid = layer({ start: -40, wmin: 50, wmax: 110, hmin: 130, hmax: 300, fill: '#4f7ba3', gapr: 8, win: true });
  H.near = layer({ start: -20, wmin: 70, wmax: 140, hmin: 70, hmax: 250, fill: '#1c3a5c', gapr: 10, win: true });
  // torre Horizonte (marco)
  const tw = el('g', {}, H.near.g);
  H.tower = el('path', { d: 'M1010 760V270h54V760z', fill: '#1c3a5c' }, tw);
  el('path', { d: 'M1022 270l15-60 15 60z', fill: '#e6cf99' }, tw);
  el('circle', { cx: 1037, cy: 200, r: 5, fill: '#e6cf99', class: 'beacon' }, tw);
  // chão
  H.ground = el('rect', { x: -40, y: 690, width: 1520, height: 120, fill: '#1c3a5c' }, H.near.g);
})();

let mx = 0;
if (!RM) addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5); }, { passive: true });
const DAY = { far: '#8fb0cc', mid: '#4f7ba3', near: '#1c3a5c' };
const NIGHT = { far: '#1a2c4b', mid: '#12223f', near: '#0d1727' };
let curMx = 0;
function renderHero(p) {
  const n = smooth(.12, .85, p);
  $('#skyNight').style.opacity = n;
  const set = (o, k) => { const c = lerpHex(DAY[k], NIGHT[k], n); o.p.setAttribute('fill', c); };
  set(H.far, 'far'); set(H.mid, 'mid'); set(H.near, 'near');
  H.tower.setAttribute('fill', lerpHex(DAY.near, NIGHT.near, n));
  H.ground.setAttribute('fill', lerpHex(DAY.near, NIGHT.near, n));
  H.mid.litP.setAttribute('opacity', smooth(.35, .9, p) * .55);
  H.near.litP.setAttribute('opacity', smooth(.3, .8, p) * .95);
  H.near.dimP.setAttribute('opacity', .08 + n * .04);
  H.stars.style.opacity = smooth(.35, .85, p);
  H.clouds.style.opacity = 1 - smooth(.1, .6, p);
  const sunY = 520 + p * 420, sunO = 1 - smooth(.35, .65, p);
  H.sun.setAttribute('transform', `translate(820 ${sunY})`); H.sun.style.opacity = sunO;
  const moonY = 330 - smooth(.4, 1, p) * 130;
  H.moon.setAttribute('transform', `translate(600 ${moonY})`); H.moon.style.opacity = smooth(.45, .85, p);
  if (!RM) {
    H.far.g.setAttribute('transform', `translate(${curMx * -14} ${p * 120})`);
    H.mid.g.setAttribute('transform', `translate(${curMx * -28} ${p * 70})`);
    H.near.g.setAttribute('transform', `translate(${curMx * -46} ${p * 20})`);
  }
}

/* ---------- Scroll unificado ---------- */
const hero = $('#hero'), heroIn = $('#heroIn'), prog = $('#prog');
const spyEls = $$('[data-spy]'); const spyMap = spyEls.map(a => ({ a, s: $('#' + a.dataset.spy) }));
let ticking = false, lastP = -1;
function onScroll() {
  const y = scrollY, hh = hero.offsetHeight;
  const p = clamp(y / (hh * .8));
  if (p !== lastP) { renderHero(p); lastP = p; }
  if (!RM) heroIn.style.transform = `translate3d(0,${(-y * .18).toFixed(1)}px,0)`;
  heroIn.style.opacity = (1 - smooth(.35, .85, y / hh)).toFixed(3);
  top.classList.toggle('is-solid', y > 40);
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
  let cur = null;
  spyMap.forEach(o => { if (o.s && o.s.getBoundingClientRect().top < innerHeight * .45) cur = o.a; });
  spyEls.forEach(a => a.classList.toggle('on', a === cur));
  ticking = false;
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
addEventListener('scroll', req, { passive: true });
if (!RM) { const loop = () => { curMx += (mx - curMx) * .06; if (Math.abs(mx - curMx) > .001) { lastP = -1; req(); } requestAnimationFrame(loop); }; loop(); }
onScroll();

/* ---------- Search: estado + vitrine ---------- */
const st = { mode: 'buy', bairro: 'all', preco: 'all', q: 0, sort: 'rel', sel: null, favs: new Set() };
const cardsEl = $('#cards'), mapSvg = $('#mapSvg');
const fBairro = $('#fBairro'), fPreco = $('#fPreco'), fQ = $('#fQuartos'), fSort = $('#fSort');
fBairro.innerHTML = '<option value="all">Todos os bairros</option>' + Object.entries(BAIRROS).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join('');
const fillPreco = () => { fPreco.innerHTML = PRICE_OPTS[st.mode].map(([v, t]) => `<option value="${v}">${t}</option>`).join(''); st.preco = 'all'; };
fillPreco();

/* fachada */
function facade(l) {
  const r = rng(hash(l.id));
  const skies = [['#8fb9d6', '#f4dfb4'], ['#7fb0d3', '#eadfc6'], ['#a9c5e2', '#f7d8ae'], ['#6fa6c8', '#d8e8e2'], ['#93b8d8', '#f1d9b8']];
  const [s1, s2] = skies[Math.floor(r() * skies.length)];
  const walls = ['#ece4d2', '#d3dce8', '#dccdb4', '#c5ddd9', '#e3d3c6'];
  const wall = walls[Math.floor(r() * walls.length)];
  const acc = ['#c9764f', '#2f6f8f', '#8a6a3b', '#3f7a5e'][Math.floor(r() * 4)];
  const id = 'g' + l.id;
  let s = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/><circle cx="${40 + r() * 40}" cy="${34}" r="16" fill="#fff6d8" opacity=".85"/>`;
  s += `<rect x="0" y="164" width="320" height="36" fill="#2b4a42"/><rect x="0" y="164" width="320" height="6" fill="#5b7f68"/>`;
  const win = (x, y, w, h, litp = .3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${r() < litp ? '#f4d98c' : '#3b5f88'}"/><rect x="${x}" y="${y}" width="${w}" height="${h * .35}" rx="1.5" fill="#fff" opacity=".18"/>`;
  const tree = x => `<rect x="${x - 2}" y="140" width="4" height="26" fill="#5a4030"/><circle cx="${x}" cy="132" r="17" fill="#3f7a5e"/><circle cx="${x - 8}" cy="138" r="11" fill="#4c8f6f"/>`;
  if (l.t === 'apto' || l.t === 'cob') {
    s += `<rect x="22" y="${96}" width="62" height="70" fill="#9fb2c6"/><rect x="238" y="${84}" width="64" height="82" fill="#a9b8c8"/>`;
    const top = l.t === 'cob' ? 44 : 34;
    s += `<rect x="98" y="${top}" width="124" height="${166 - top}" fill="${wall}"/><rect x="94" y="${top - 4}" width="132" height="6" fill="${acc}"/>`;
    for (let row = 0; row < 7; row++) { const y = top + 12 + row * 17; if (y > 140) break; s += `<rect x="98" y="${y + 13}" width="124" height="2.5" fill="#00000018"/>`; for (let c = 0; c < 4; c++) s += win(108 + c * 28, y, 18, 12); }
    if (l.t === 'cob') s += `<rect x="108" y="${top - 18}" width="104" height="14" fill="#cfe4ee" opacity=".9"/><rect x="116" y="${top - 14}" width="50" height="6" rx="3" fill="#4fc3d9"/><circle cx="190" cy="${top - 19}" r="6" fill="#3f7a5e"/><circle cx="200" cy="${top - 17}" r="5" fill="#4c8f6f"/>`;
    s += `<rect x="146" y="146" width="28" height="20" rx="2" fill="${acc}"/><rect x="156" y="150" width="8" height="16" fill="#0d1727" opacity=".5"/>` + tree(70) + tree(268);
  } else if (l.t === 'casa') {
    s += `<rect x="64" y="104" width="190" height="62" fill="${wall}"/><path d="M52 106L158 54l106 52z" fill="${acc}"/><rect x="214" y="62" width="14" height="30" fill="#8a7a66"/>`;
    s += `<rect x="146" y="128" width="26" height="38" rx="2" fill="#3a2a22"/><circle cx="166" cy="148" r="1.8" fill="#e6cf99"/>`;
    s += win(80, 118, 22, 20) + win(108, 118, 22, 20) + win(184, 118, 18, 20);
    s += `<rect x="212" y="128" width="36" height="38" fill="#c9ccd1"/>` + [0, 1, 2, 3].map(i => `<rect x="212" y="${132 + i * 8}" width="36" height="1.5" fill="#8f949b"/>`).join('');
    s += `<rect x="30" y="152" width="14" height="14" fill="none"/>` + tree(36) + tree(288) + `<rect x="0" y="158" width="320" height="3" fill="#e9e4d6" opacity=".9"/>`;
  } else {
    s += `<rect x="40" y="120" width="240" height="46" fill="${wall}"/><rect x="70" y="84" width="180" height="40" fill="${acc}"/><rect x="60" y="80" width="200" height="6" fill="#222f40"/>`;
    s += `<rect x="82" y="94" width="156" height="22" fill="#3b5f88"/><rect x="82" y="94" width="156" height="8" fill="#fff" opacity=".18"/>` + [0, 1, 2, 3].map(i => `<rect x="${120 + i * 40 - 1}" y="94" width="2" height="22" fill="${acc}"/>`).join('');
    s += `<rect x="56" y="130" width="86" height="30" fill="#3b5f88"/><rect x="56" y="130" width="86" height="10" fill="#fff" opacity=".18"/><rect x="170" y="128" width="26" height="38" rx="2" fill="#3a2a22"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${212 + i * 7}" y="124" width="3" height="42" fill="#b88a5a"/>`;
    s += tree(24) + tree(298);
  }
  return s + '</svg>';
}
/* planta baixa */
function plan(l) {
  const q = l.q;
  let s = '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="320" height="200" fill="#0f2038"/><g stroke="#4fc3d9" stroke-width="1.6" fill="none" stroke-linejoin="round" opacity=".95">';
  s += '<rect x="26" y="18" width="268" height="150" fill="rgba(79,195,217,.05)" stroke-width="3"/>';
  const lx = 26, mid = 172;
  s += `<path d="M${mid} 18V168M${lx} 96H${mid}"/>`;
  const rooms = q + 1, rh = 150 / rooms;
  for (let i = 1; i < rooms; i++) s += `<path d="M${mid} ${18 + i * rh}H294"/>`;
  s += '</g><g font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#e6cf99" text-anchor="middle">';
  s += `<text x="${(lx + mid) / 2}" y="60">Sala</text><text x="${(lx + mid) / 2}" y="136">${l.t === 'studio' ? 'Cozinha' : 'Cozinha'}</text>`;
  for (let i = 0; i < q; i++) s += `<text x="${(mid + 294) / 2}" y="${18 + i * rh + rh / 2 + 4}">${l.t === 'studio' ? 'Dormitório' : 'Quarto ' + (i + 1)}</text>`;
  s += `<text x="${(mid + 294) / 2}" y="${18 + q * rh + rh / 2 + 4}">Banho</text></g>`;
  s += `<text x="26" y="188" font-family="Inter,sans-serif" font-size="11" fill="#a7b6cd">${l.m2} m² · planta ilustrativa</text></svg>`;
  return s;
}
const heartIcon = '<svg aria-hidden="true"><use href="#i-heart"/></svg>';
L.forEach((l, i) => {
  const c = document.createElement('article');
  c.className = 'card'; c.dataset.id = l.id; c.tabIndex = -1;
  const msg = `Olá, Rafael! Vi o imóvel "${l.nome}" (${BAIRROS[l.b].n}, ${short(l)}${l.mode === 'rent' ? '/mês' : ''}) no site e gostaria de agendar uma visita.`;
  c.innerHTML = `<div class="card__media"><div class="layer layer--fac">${facade(l)}<img class="ph" src="img/${l.id}.jpg" alt="${l.nome}" loading="lazy" width="900" height="600"></div><div class="layer layer--plan">${plan(l)}</div>
    <span class="badge">${l.badge}</span>
    <button class="fav" type="button" aria-pressed="false" aria-label="Favoritar ${l.nome}">${heartIcon}</button>
    <div class="view" role="group" aria-label="Visualização"><button type="button" class="on" data-v="fac">Foto</button><button type="button" data-v="plan">Planta</button></div></div>
    <div class="card__body"><p class="loc">${BAIRROS[l.b].n} · ${TIPOS[l.t]}</p><h3>${l.nome}</h3>
    <p class="price">${priceTxt(l)}</p>
    <ul class="spec"><li>${l.m2} m²</li><li>${l.q} ${l.q > 1 ? 'quartos' : 'quarto'}</li><li>${l.v ? l.v + (l.v > 1 ? ' vagas' : ' vaga') : 'Sem vaga'}</li></ul>
    <p class="card__tag">${l.tag}</p>
    <div class="card__act"><a class="btn btn--sand" target="_blank" rel="noopener" href="${wa(msg)}">Agendar visita</a>${l.mode === 'buy' ? '<button class="csim" type="button">Simular</button>' : ''}</div></div>`;
  cardsEl.appendChild(c);
  l.el = c; l.idx = i;
});

/* mapa */
(function buildMap() {
  const r = rng(11);
  let s = `<defs><pattern id="hill" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#ffffff" stroke-opacity=".05"/></pattern></defs><rect width="600" height="600" fill="#112038"/>`;
  // quadras
  for (let gx = 0; gx < 10; gx++) for (let gy = 0; gy < 10; gy++) { const w = 46 + r() * 8, h = 46 + r() * 8; s += `<rect x="${gx * 62 + 10}" y="${gy * 62 + 10}" width="${w}" height="${h}" rx="5" fill="#172a49"/>`; }
  // parques
  s += `<path d="M20 330C60 300 120 310 150 340S170 390 120 400 20 380 20 330z" fill="#1f4a45" stroke="#2e6b5a" stroke-width="2"/><rect x="250" y="40" width="110" height="64" rx="14" fill="#1f4a45" stroke="#2e6b5a" stroke-width="2"/><circle cx="545" cy="60" r="34" fill="#1f4a45" stroke="#2e6b5a" stroke-width="2"/>`;
  // colina
  s += `<g fill="url(#hill)" stroke="#ffffff" stroke-opacity=".07"><ellipse cx="445" cy="135" rx="110" ry="80"/><ellipse cx="445" cy="135" rx="70" ry="50"/><ellipse cx="445" cy="135" rx="30" ry="22"/></g>`;
  // avenidas
  s += `<g stroke="#2a4570" stroke-width="7" fill="none" stroke-linecap="round"><path d="M0 250H600"/><path d="M230 0V600"/><path d="M0 560L330 300 600 120" stroke-width="5"/></g><g stroke="#365a8a" stroke-width="1.5" stroke-dasharray="8 8" fill="none"><path d="M0 250H600"/><path d="M230 0V600"/></g>`;
  // rio
  s += `<path d="M610 270C530 280 470 340 410 400S300 540 340 610" fill="none" stroke="#1f5b7c" stroke-width="46" stroke-linecap="round"/><path d="M610 270C530 280 470 340 410 400S300 540 340 610" fill="none" stroke="#2f78a0" stroke-width="38" stroke-linecap="round"/><path d="M610 262C525 275 462 335 402 395S292 535 332 610" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>`;
  // rótulos
  s += `<g font-family="Inter,sans-serif" font-size="13" font-weight="600" letter-spacing="2" fill="#9fb0c8" opacity=".9" text-anchor="middle">`;
  Object.values(BAIRROS).forEach(b => { s += `<text x="${b.x}" y="${b.y + 62}">${b.n.toUpperCase()}</text>`; });
  s += '</g>';
  s += '<g id="pins"></g>';
  mapSvg.innerHTML = s;
  const offs = [[-34, -10], [34, 18], [-6, 40]];
  const used = {};
  L.forEach(l => {
    const b = BAIRROS[l.b]; used[l.b] = (used[l.b] || 0);
    const o = offs[used[l.b]++ % 3];
    const lab = short(l) + (l.mode === 'rent' ? '/mês' : '');
    const w = lab.length * 8.4 + 18;
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'pin'); g.setAttribute('transform', `translate(${b.x + o[0]} ${b.y + o[1]})`);
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `${l.nome}, ${lab}`);
    g.innerHTML = `<circle class="pin__r" r="4"/><g class="pin__in"><rect class="pin__b" x="${-w / 2}" y="-44" width="${w}" height="28" rx="9"/><path class="pin__b" d="M-6 -17L0 -9L6 -17z"/><text class="pin__t" y="-25">${lab}</text></g><circle class="pin__d" r="4.5"/>`;
    $('#pins', mapSvg).appendChild(g);
    l.pin = g;
  });
})();

/* sincronia card <-> pin */
const info = $('#mapInfo');
function hot(l, on) { l.el.classList.toggle('is-hot', on); l.pin.classList.toggle('is-hot', on); }
function select(l, scroll) {
  const prev = st.sel; st.sel = l && l !== prev ? l : (scroll ? l : null);
  L.forEach(x => { const on = x === st.sel; x.el.classList.toggle('is-sel', on); x.pin.classList.toggle('is-sel', on); });
  if (st.sel) {
    const s = st.sel;
    info.innerHTML = `<p class="mapinfo__h">${s.nome}</p><p>${BAIRROS[s.b].n} · ${s.m2} m² · ${s.q} ${s.q > 1 ? 'quartos' : 'quarto'} · <b>${short(s)}${s.mode === 'rent' ? '/mês' : ''}</b></p>`;
    s.pin.parentNode.appendChild(s.pin);
    if (scroll) { goTo(s.el, -(innerWidth <= 640 ? 150 : 190)); }
  } else info.innerHTML = '<p class="mapinfo__h">Explore pelo mapa</p><p>Passe o mouse ou toque nos pins: o imóvel correspondente se destaca na lista.</p>';
}
L.forEach(l => {
  l.pin.addEventListener('mouseenter', () => hot(l, true)); l.pin.addEventListener('mouseleave', () => hot(l, false));
  l.pin.addEventListener('focus', () => hot(l, true)); l.pin.addEventListener('blur', () => hot(l, false));
  l.pin.addEventListener('click', () => select(l, true));
  l.pin.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(l, true); } });
  l.el.addEventListener('mouseenter', () => hot(l, true)); l.el.addEventListener('mouseleave', () => hot(l, false));
  l.el.addEventListener('click', e => { if (!e.target.closest('a,button')) select(l, false); });
  $$('.view button', l.el).forEach(b => b.addEventListener('click', () => {
    l.el.classList.toggle('show-plan', b.dataset.v === 'plan');
    $$('.view button', l.el).forEach(x => x.classList.toggle('on', x === b));
  }));
  $('.fav', l.el).addEventListener('click', e => {
    const b = e.currentTarget, on = !st.favs.has(l.id);
    on ? st.favs.add(l.id) : st.favs.delete(l.id);
    b.setAttribute('aria-pressed', on); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    const fb = $('#favBtn'); $('#favCount').textContent = st.favs.size; fb.classList.toggle('has', st.favs.size > 0);
    fb.classList.remove('bump'); void fb.offsetWidth; fb.classList.add('bump');
  });
  const sim = $(".csim", l.el);
  if (sim) sim.addEventListener('click', () => { setSim({ price: Math.round(l.price / 10000) * 10000 }); goTo($('#simulador'), -(top.offsetHeight - 4)); });
});
$('#favBtn').addEventListener('click', () => {
  if (!st.favs.size) { goTo($('#busca'), 40); return; }
  const list = L.filter(l => st.favs.has(l.id)).map(l => `- ${l.nome} (${BAIRROS[l.b].n}, ${short(l)}${l.mode === 'rent' ? '/mês' : ''})`).join('\n');
  window.open(wa(`Olá, Rafael! Gostei destes imóveis e quero agendar visitas:\n${list}`), '_blank', 'noopener');
});
$('#spot').addEventListener('click', () => {
  const l = L.find(x => x.id === 'a4');
  if (st.mode !== 'buy') setMode('buy');
  st.bairro = 'all'; st.preco = 'all'; st.q = 0; fBairro.value = 'all'; fPreco.value = 'all'; fQ.value = '0'; render();
  goTo($('#busca'), 40); setTimeout(() => select(l, false), 900);
});

/* filtro */
const sSum = $('#sSum');
function visible() {
  const [mn, mx2] = st.preco === 'all' ? [0, 1e12] : st.preco.split('-').map(Number);
  return L.filter(l => l.mode === st.mode && (st.bairro === 'all' || l.b === st.bairro) && l.price >= mn && l.price <= mx2 && l.q >= st.q);
}
function render(animate = true) {
  const vis = visible(); const set = new Set(vis);
  const first = new Map(); L.forEach(l => { if (!l.el.hidden) first.set(l.el, l.el.getBoundingClientRect()); });
  const order = [...L].sort((a, b) => st.sort === 'asc' ? a.price - b.price : st.sort === 'desc' ? b.price - a.price : st.sort === 'area' ? b.m2 - a.m2 : a.idx - b.idx);
  order.forEach(l => { cardsEl.appendChild(l.el); l.el.hidden = !set.has(l); l.pin.classList.toggle('is-off', !set.has(l)); l.pin.classList.toggle('is-gone', l.mode !== st.mode); });
  if (st.sel && !set.has(st.sel)) select(null);
  const n = vis.length;
  $('#cnt'); $('#sCnt').textContent = n; $('#sCnt2').textContent = n;
  $('#status').textContent = n ? `${n} ${n > 1 ? 'imóveis encontrados' : 'imóvel encontrado'} · ${st.mode === 'buy' ? 'à venda' : 'para alugar'}` : 'Nenhum imóvel encontrado com esses filtros.';
  $('#empty').hidden = n > 0;
  sSum.textContent = `${st.mode === 'buy' ? 'Comprar' : 'Alugar'} · ${st.bairro === 'all' ? 'Todos os bairros' : BAIRROS[st.bairro].n}`;
  if (animate && !RM && hasG) {
    L.forEach(l => {
      if (l.el.hidden) return;
      const f = first.get(l.el);
      if (f) { const b = l.el.getBoundingClientRect(); const dx = f.left - b.left, dy = f.top - b.top; if (Math.abs(dx) + Math.abs(dy) > 2) gsap.fromTo(l.el, { x: dx, y: dy }, { x: 0, y: 0, duration: .6, ease: 'power3.out', clearProps: 'transform' }); }
      else gsap.fromTo(l.el, { opacity: 0, y: 24, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .55, ease: 'power3.out', clearProps: 'all', delay: .08 });
    });
    ScrollTrigger.refresh();
  }
}
const segEl = $('.seg');
function setMode(m) {
  st.mode = m; segEl.dataset.mode = m;
  $$('.seg button').forEach(b => b.setAttribute('aria-checked', b.dataset.mode === m));
  fillPreco(); render();
}
$$('.seg button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
fBairro.addEventListener('change', () => { st.bairro = fBairro.value; render(); });
fPreco.addEventListener('change', () => { st.preco = fPreco.value; render(); });
fQ.addEventListener('change', () => { st.q = +fQ.value; render(); });
fSort.addEventListener('change', () => { st.sort = fSort.value; render(); });
$('#fGo').addEventListener('click', () => { $('#search').classList.remove('open'); $('#sToggle').setAttribute('aria-expanded', 'false'); goTo($('#resultados'), -170); });
$('#resetF').addEventListener('click', () => { st.bairro = 'all'; st.q = 0; fBairro.value = 'all'; fQ.value = '0'; fillPreco(); render(); });
render(false);

/* barra de busca: estado fixo (stuck) + toggle mobile */
const search = $('#search'), tg = $('#sToggle');
tg.addEventListener('click', () => { const o = search.classList.toggle('open'); tg.setAttribute('aria-expanded', o); });
const sent = $('#sentinel');
let baseH = search.offsetHeight;
function fixMargin() {
  if (!search.classList.contains('is-stuck')) { search.style.marginBottom = ''; baseH = search.offsetHeight; return; }
  search.style.marginBottom = Math.max(0, baseH - search.offsetHeight) + 'px';
}
function checkStuck() {
  const stuck = sent.getBoundingClientRect().top < top.offsetHeight + 8;
  if (stuck !== search.classList.contains('is-stuck')) {
    search.classList.toggle('is-stuck', stuck);
    if (!stuck) { search.classList.remove('open'); tg.setAttribute('aria-expanded', 'false'); }
    fixMargin();
  }
}
tg.addEventListener('click', () => requestAnimationFrame(fixMargin));
addEventListener('scroll', checkStuck, { passive: true });
addEventListener('resize', () => { search.classList.remove('is-stuck'); search.style.marginBottom = ''; baseH = search.offsetHeight; checkStuck(); });
checkStuck();

/* ---------- Simulador ---------- */
const R = { price: $('#rPrice'), entry: $('#rEntry'), years: $('#rYears'), income: $('#rIncome') };
const sim = { pmt: 0 };
function setSim(o) { Object.entries(o).forEach(([k, v]) => { R[k].value = v; }); calc(true); }
function calc(jump) {
  const price = +R.price.value, e = +R.entry.value, yrs = +R.years.value, inc = +R.income.value;
  Object.values(R).forEach(r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'));
  const entry = price * e / 100, fin = price - entry, n = yrs * 12, i = Math.pow(1.108, 1 / 12) - 1;
  const pmt = fin * i / (1 - Math.pow(1 + i, -n)), total = pmt * n, juros = total - fin;
  $('#oPrice').textContent = brl(price); $('#oEntry').innerHTML = `${e}% <small>${brl(entry)}</small>`;
  $('#oYears').innerHTML = `${yrs} anos <small>${n} parcelas</small>`; $('#oIncome').textContent = brl(inc);
  const sum = entry + fin + juros;
  $('#barE').style.width = entry / sum * 100 + '%'; $('#barP').style.width = fin / sum * 100 + '%'; $('#barJ').style.width = juros / sum * 100 + '%';
  $('#lE').textContent = brl(entry); $('#lP').textContent = brl(fin); $('#lJ').textContent = brl(juros);
  const pct = pmt / inc * 100;
  $('#gPct').textContent = pct.toFixed(0) + '%';
  const f = $('#gFill'); f.style.width = clamp(pct / 50) * 100 + '%';
  f.style.background = pct <= 30 ? '#4be0a0' : pct <= 35 ? '#f4c95d' : '#ff7a6a';
  $('#gMsg').textContent = pct <= 30 ? 'Parcela confortável para a renda informada (até 30%).' : pct <= 35 ? 'No limite: vale aumentar a entrada ou alongar o prazo.' : 'Acima do que os bancos costumam aprovar. Vamos ajustar valor, entrada ou prazo juntos.';
  const out = $('#oPmt');
  if (!RM && hasG) { gsap.to(sim, { pmt, duration: jump ? .8 : .35, ease: 'power2.out', overwrite: true, onUpdate: () => { out.textContent = brl(sim.pmt); } }); }
  else out.textContent = brl(pmt);
  $('#simWa').href = wa(`Olá, Rafael! Fiz uma simulação no site: imóvel de ${brl(price)}, entrada de ${brl(entry)} (${e}%), ${yrs} anos, renda ${brl(inc)}. Parcela estimada ~${brl(pmt)}. Pode simular com os bancos?`);
}
Object.values(R).forEach(r => r.addEventListener('input', () => { $$('.pre').forEach(p => p.classList.remove('on')); calc(false); }));
const PRE = { first: { price: 520000, entry: 20, years: 35, income: 9000 }, family: { price: 1190000, entry: 30, years: 30, income: 24000 }, invest: { price: 420000, entry: 40, years: 20, income: 15000 } };
$$('.pre').forEach(b => b.addEventListener('click', () => { $$('.pre').forEach(p => p.classList.toggle('on', p === b)); setSim(PRE[b.dataset.pre]); }));
calc(true);

/* ---------- Jornada ---------- */
const steps = $$('.stp'), jList = $('#jList');
steps.forEach((s, i) => { const li = document.createElement('li'); li.innerHTML = `<span class="bx"><svg aria-hidden="true"><use href="#i-check"/></svg></span><span>${s.dataset.t}</span>`; jList.appendChild(li); });
const lis = $$('li', jList);
let jState = { n: 0, cur: -1 };
function jUpdate() {
  const mid = innerHeight * .55; let done = 0, cur = -1;
  steps.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < mid) done = i + 1; if (r.top < mid && r.bottom > mid) cur = i; });
  if (cur === -1 && done > 0 && done < steps.length) cur = done - 1;
  const jr = $('#jSteps').getBoundingClientRect();
  if (jr.top > mid) { done = 0; cur = -1; }
  if (jr.bottom < mid) { done = steps.length; cur = steps.length - 1; }
  if (done === jState.n && cur === jState.cur) return;
  jState = { n: done, cur };
  const finished = done === steps.length && jr.bottom < mid;
  lis.forEach((li, i) => { li.classList.toggle('done', i < done - (cur === i && !finished ? 1 : 0) || finished); li.classList.toggle('cur', i === cur && !finished); });
  steps.forEach((s, i) => s.classList.toggle('cur', i === cur));
  const checked = lis.filter(l => l.classList.contains('done')).length;
  $('#jN').textContent = `${checked}/6`; $('#jBar').style.width = checked / 6 * 100 + '%';
  $('#jNow').textContent = finished ? 'Chaves na mão. Bem-vindo(a) ao novo lar!' : cur >= 0 ? `Etapa ${cur + 1} de 6 · ${steps[cur].dataset.t}` : 'Role para começar';
}
addEventListener('scroll', jUpdate, { passive: true }); jUpdate();

/* ---------- FAQ ---------- */
$$('.q button').forEach(b => b.addEventListener('click', () => {
  const q = b.parentElement, o = !q.classList.contains('open');
  $$('.q').forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
  q.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
}));
$('.q button').click();

/* ---------- CTA form ---------- */
$('#ctaForm').addEventListener('submit', e => {
  e.preventDefault();
  const intent = $('input[name=intent]:checked').value, name = $('#cName').value.trim(), msg = $('#cMsg').value.trim();
  window.open(wa(`Olá, Rafael! ${name ? 'Sou ' + name + '. ' : ''}Quero ${intent} um imóvel. ${msg}`.trim()), '_blank', 'noopener');
});

/* ---------- Rodapé revelado ---------- */
const wm = $('#wrapmain'), foot = $('#footer'), mainEl = $('#main');
function footLayout() {
  wm.classList.remove('reveal'); mainEl.style.marginBottom = '';
  if (innerWidth > 980 && foot.offsetHeight < innerHeight * .96) { mainEl.style.marginBottom = foot.offsetHeight + 'px'; wm.classList.add('reveal'); }
}
addEventListener('resize', footLayout); addEventListener('load', footLayout); footLayout();

/* ---------- WhatsApp tip ---------- */
setTimeout(() => { const t = $('#waTip'); t.hidden = false; setTimeout(() => { t.hidden = true; }, 8000); }, 9000);
$('#waTipX').addEventListener('click', () => { $('#waTip').hidden = true; });

/* ---------- Animações GSAP ---------- */
const counted = new WeakSet();
function count(b) { if (counted.has(b)) return; counted.add(b); const to = +b.dataset.n; if (RM || !hasG) { b.textContent = to; return; } const o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => { b.textContent = Math.round(o.v); } }); }
if (hasG && !RM) {
  // entrada do hero
  gsap.from('.ln > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12, delay: .15 });
  gsap.from('.hero .eyebrow, .hero__sub, .hero__cta, .chips, .spot, .hero__live', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .1, delay: .5, clearProps: 'all' });
  gsap.utils.toArray('[data-rv]').forEach(e => gsap.from(e, { y: 36, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 90%', once: true } }));
  gsap.utils.toArray('.card').forEach((c, i) => gsap.from(c, { y: 40, opacity: 0, duration: .8, ease: 'power3.out', delay: (i % 2) * .08, clearProps: 'transform,opacity', scrollTrigger: { trigger: c, start: 'top 94%', once: true } }));
  gsap.utils.toArray('.stp').forEach(c => gsap.from(c, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 92%', once: true } }));
  // parallax leve em títulos de seção sobrepostos
  gsap.utils.toArray('.sim__head, .jor__head').forEach(h => gsap.to(h, { y: -30, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } }));
  ScrollTrigger.create({ trigger: '.card-cor', start: 'top 85%', once: true, onEnter: () => $$('.cor__nums b').forEach(count) });
  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $$('.cor__nums b').forEach(count);
}
})();
