(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const hasGsap = !!(window.gsap && window.ScrollTrigger);
if (hasGsap) gsap.registerPlugin(ScrollTrigger);

/* ---------- Lenis ---------- */
let lenis = null;
if (!reduce && window.Lenis && hasGsap) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = (target) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
};

/* ---------- Header ---------- */
const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const t = $(id);
  if (!t) return;
  e.preventDefault();
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  // Para a seção "obra" (pinada) vai ao início dela
  goTo(t);
}));
const bar = $('#bar');
const secs = $$('.menu a').map(a => ({ a, el: $(a.getAttribute('href')) }));
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  let cur = null;
  secs.forEach(s => { if (s.el && s.el.getBoundingClientRect().top < innerHeight * 0.4) cur = s; });
  secs.forEach(s => s.a.classList.toggle('on', s === cur));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- Hero ---------- */
const h1 = $('.split');
if (h1) {
  const words = h1.textContent.trim().split(/\s+/);
  h1.setAttribute('aria-label', h1.textContent.trim());
  h1.innerHTML = words.map(w => `<span class="w" aria-hidden="true"><i>${w}</i></span>`).join(' ');
}
$$('.dr').forEach(p => { p.style.strokeDasharray = 1; p.style.strokeDashoffset = reduce ? 0 : 1; });
$$('.plan-t').forEach(t => t.style.opacity = reduce ? 1 : 0);
function counters() {
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suf || '';
    if (reduce || !hasGsap) { el.textContent = end + suf; return; }
    const o = { v: 0 };
    el.textContent = '0' + suf;
    gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', delay: .6, onUpdate: () => el.textContent = Math.round(o.v) + suf });
  });
}
if (hasGsap && !reduce) {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.split .w i', { yPercent: 110, duration: 1.1, stagger: .08 })
    .from('.hero .eyebrow, .hero .lead, .cta-row', { y: 24, opacity: 0, duration: .8, stagger: .12 }, '-=.7')
    .from('.sheet', { y: 40, opacity: 0, duration: 1 }, '-=1.1')
    .to('.dr', { strokeDashoffset: 0, duration: 1.6, stagger: .1, ease: 'power2.inOut' }, '-=.8')
    .to('.plan-t', { opacity: 1, duration: .8, stagger: .08 }, '-=.6')
    .from('.stats > div', { y: 30, opacity: 0, duration: .8, stagger: .1 }, '-=1.2');
}
counters();

/* ---------- Prédio SVG ---------- */
const NS = 'http://www.w3.org/2000/svg';
const svg = $('#bld');
const mk = (tag, at = {}, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; };
const G = 470, FH = 60, FL = 6, X0 = 60, W = 200;

const defs = mk('defs');
const sky = mk('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
mk('stop', { offset: 0, 'stop-color': '#27323a' }, sky); mk('stop', { offset: 1, 'stop-color': '#3b4a53' }, sky);
const glow = mk('radialGradient', { id: 'glow' }, defs);
mk('stop', { offset: 0, 'stop-color': '#ffb000', 'stop-opacity': .55 }, glow); mk('stop', { offset: 1, 'stop-color': '#ffb000', 'stop-opacity': 0 }, glow);

mk('rect', { x: 0, y: 0, width: 340, height: 540, fill: 'url(#sky)' });
const glowC = mk('ellipse', { cx: 160, cy: 300, rx: 190, ry: 230, fill: 'url(#glow)', opacity: 0 });
// subsolo
mk('rect', { x: 0, y: G, width: 340, height: 70, fill: '#4b4036' });
mk('path', { d: 'M0 ' + (G + 22) + 'H340M0 ' + (G + 44) + 'H340', stroke: '#3a3029', 'stroke-width': 1, opacity: .6 });
const piles = [75, 125, 175, 227].map(x => mk('rect', { x, y: G, width: 12, height: 56, fill: '#bdb6aa', stroke: '#15181b', 'stroke-width': 1.5 }));
const baldrame = mk('rect', { x: 50, y: G - 8, width: 220, height: 10, fill: '#d6d0c4', stroke: '#15181b', 'stroke-width': 1.5 });
const fundTag = mk('text', { x: 16, y: G + 40, fill: '#ffb000', 'font-family': 'Martian Mono, monospace', 'font-size': 9 }); fundTag.textContent = 'ESTACAS · 12 m';
// chão
mk('rect', { x: 0, y: G - 2, width: 340, height: 3, fill: '#15181b' });

// andares
const floors = [];
for (let i = 0; i < FL; i++) {
  const yb = G - 8 - FH * i, yt = yb - FH;
  const s = mk('g'); s.dataset.b = yb;
  mk('rect', { x: X0, y: yt, width: W, height: 6, fill: '#cfc9bd', stroke: '#15181b', 'stroke-width': 1.5 }, s);
  [60, 123, 187, 254].forEach(x => mk('rect', { x, y: yt + 6, width: 6, height: FH - 6, fill: '#e2ddd2', stroke: '#15181b', 'stroke-width': 1 }, s));
  mk('path', { d: `M66 ${yt + 6}l57 ${FH - 6}M187 ${yt + 6}l-64 ${FH - 6}`, stroke: '#ffb000', 'stroke-width': .8, opacity: .35 }, s);
  const f = mk('g'); f.dataset.b = yb;
  const panel = mk('rect', { x: 66, y: yt + 6, width: 188, height: FH - 6, fill: i % 2 ? '#e8e2d5' : '#f1ece0' }, f);
  const wins = [];
  [78, 136, 194].forEach((x, k) => {
    if (i === 0 && k === 1) mk('rect', { x: x + 6, y: yt + 20, width: 28, height: FH - 20, fill: '#8a5a32', stroke: '#15181b', 'stroke-width': 1.5 }, f);
    else wins.push(mk('rect', { x, y: yt + 16, width: 42, height: 28, fill: '#8fb4c6', stroke: '#15181b', 'stroke-width': 1.5 }, f));
  });
  if (i > 0) mk('rect', { x: 72, y: yt + 46, width: 176, height: 3, fill: '#2d4455' }, f);
  floors.push({ s, f, panel, wins, yb });
}
// platibanda + placa
const roofY = G - 8 - FH * FL;
const roof = mk('g', { opacity: 0 });
mk('rect', { x: 54, y: roofY - 10, width: 212, height: 10, fill: '#15181b' }, roof);
mk('rect', { x: 100, y: roofY - 46, width: 120, height: 32, fill: '#ffb000', stroke: '#15181b', 'stroke-width': 2 }, roof);
const sg = mk('text', { x: 160, y: roofY - 24, 'text-anchor': 'middle', 'font-family': 'Big Shoulders Display, Impact, sans-serif', 'font-weight': 900, 'font-size': 22, fill: '#15181b', 'letter-spacing': 2 }, roof); sg.textContent = 'ENTREGUE';
mk('path', { d: `M236 ${roofY - 10}V${roofY - 62}`, stroke: '#15181b', 'stroke-width': 2 }, roof);
mk('path', { d: `M236 ${roofY - 62}h24l-6 8 6 8h-24z`, fill: '#ffb000', stroke: '#15181b', 'stroke-width': 1.5 }, roof);

// guindaste
const crane = mk('g', { opacity: 0 });
mk('rect', { x: 286, y: 62, width: 8, height: G - 62, fill: '#ffb000', stroke: '#15181b', 'stroke-width': 1.5 }, crane);
for (let y = 70; y < G - 10; y += 22) mk('path', { d: `M286 ${y}l8 22M294 ${y}l-8 22`, stroke: '#15181b', 'stroke-width': 1 }, crane);
const arm = mk('g', { class: 'crane-arm' }, crane);
mk('rect', { x: 70, y: 56, width: 240, height: 8, fill: '#ffb000', stroke: '#15181b', 'stroke-width': 1.5 }, arm);
mk('path', { d: 'M292 40L70 56M292 40l20 16', stroke: '#15181b', 'stroke-width': 1.2 }, arm);
mk('rect', { x: 284, y: 34, width: 12, height: 8, fill: '#15181b' }, arm);
mk('path', { d: 'M120 64V120', stroke: '#15181b', 'stroke-width': 1.5 }, arm);
mk('rect', { x: 110, y: 120, width: 20, height: 12, fill: '#ffb000', stroke: '#15181b', 'stroke-width': 1.5 }, arm);

/* ---------- Progresso do prédio ---------- */
const bounds = [0, .2, .54, .9, 1];
const panels = $$('.panel'), railLis = $$('.rail li'), railFill = $('#railFill'), pctEl = $('#pct'), wkEl = $('#wk');
let lastPhase = -1;
const winOrder = floors.flatMap(fl => fl.wins).map((w, i) => ({ w, k: (i * 7919 % 97) / 97 })).sort((a, b) => a.k - b.k);

function render(p) {
  // fundação 0–.2
  const fu = clamp(p / .2);
  piles.forEach((e, i) => e.setAttribute('height', 56 * clamp(fu * 1.6 - i * .22)));
  baldrame.setAttribute('opacity', clamp((fu - .5) * 2));
  baldrame.style.transformOrigin = '160px ' + G + 'px';
  baldrame.style.transform = `scaleX(${clamp((fu - .5) * 2)})`;
  fundTag.setAttribute('opacity', fu > .1 && p < .55 ? 1 : 0);
  // estrutura .2–.54
  const st = clamp((p - .2) / .34);
  floors.forEach((fl, i) => {
    const a = clamp(st * FL - i);
    fl.s.style.transformOrigin = `160px ${fl.yb}px`;
    fl.s.style.transform = `scaleY(${a})`;
    fl.s.style.opacity = a > 0 ? 1 : 0;
    // acabamento .54–.9
    const fi = clamp(((p - .54) / .36) * FL - i * .9, 0, 1);
    fl.f.style.transformOrigin = `160px ${fl.yb}px`;
    fl.f.style.transform = `scaleY(${fi})`;
    fl.f.style.opacity = fi > 0 ? 1 : 0;
  });
  // entrega .9–1
  const de = clamp((p - .9) / .1);
  roof.setAttribute('opacity', clamp(de * 3));
  roof.style.transformOrigin = `160px ${roofY}px`;
  roof.style.transform = `translateY(${(1 - clamp(de * 3)) * -12}px)`;
  winOrder.forEach(o => o.w.setAttribute('fill', de > o.k * .85 ? '#ffd36b' : '#8fb4c6'));
  glowC.setAttribute('opacity', clamp(de * 1.4));
  // guindaste
  crane.setAttribute('opacity', clamp((p - .17) / .03) * (1 - clamp((p - .56) / .08)));
  // UI
  const ph = p >= bounds[3] ? 3 : p >= bounds[2] ? 2 : p >= bounds[1] ? 1 : 0;
  if (ph !== lastPhase) {
    lastPhase = ph;
    panels.forEach((el, i) => el.classList.toggle('on', i === ph));
    railLis.forEach((li, i) => { li.classList.toggle('on', i === ph); li.classList.toggle('done', i < ph); });
  }
  railFill.style.transform = `scaleY(${clamp((ph + clamp((p - bounds[ph]) / (bounds[ph + 1] - bounds[ph]))) / 3.0 * 1)})`;
  pctEl.textContent = Math.round(p * 100) + '%';
  wkEl.textContent = `semana ${Math.round(p * 52)} de 52`;
}
render(0);
const obra = $('#obra');
if (hasGsap) {
  ScrollTrigger.create({ trigger: obra, start: 'top top', end: 'bottom bottom', onUpdate: s => render(s.progress), onRefresh: s => render(s.progress) });
} else {
  addEventListener('scroll', () => { const r = obra.getBoundingClientRect(); render(clamp(-r.top / (r.height - innerHeight))); }, { passive: true });
}

/* ---------- Calculadora ---------- */
const form = $('#calc'), area = $('#area');
const BASE = { eco: 2800, med: 3900, alto: 5600 };
const MULT = { terrea: 1, sobrado: .94, comercial: 1.1, reforma: .7 };
const PHASES = [['Fundação', .14, '#ffb000'], ['Estrutura', .36, '#c9d3d9'], ['Instalações e acabamento', .42, '#6f93a8'], ['Entrega e taxas', .08, '#f4f1ea']];
const st = { min: 0, max: 0, m2: 0 };
const vmin = $('#vmin'), vmax = $('#vmax'), vm2 = $('#vm2');
const sbar = $('#sbar'), legend = $('#legend');
sbar.innerHTML = PHASES.map(p => `<i style="background:${p[2]};flex-grow:${p[1] * 100}"></i>`).join('');
legend.innerHTML = PHASES.map(p => `<li><i style="background:${p[2]}"></i>${p[0]}<b></b></li>`).join('');
let tw;
function calc() {
  const v = n => form.elements[n].value;
  const a = +area.value, padrao = v('padrao'), tipo = v('tipo');
  const extras = $$('input[name=ex]:checked', form).reduce((s, i) => s + +i.value, 0);
  const m2 = BASE[padrao] * MULT[tipo];
  const base = a * m2 + extras;
  const min = base * .93, max = base * 1.08;
  const meses = clamp(Math.round((4 + a / 40) * (tipo === 'reforma' ? .7 : 1)), 3, 30);
  area.style.setProperty('--p', ((a - 40) / 560 * 100) + '%');
  $('#area-v').innerHTML = `<b>${a}</b> m²`;
  $('#varea').textContent = a + ' m²';
  $('#vprazo').textContent = `${meses}–${meses + 2} meses`;
  $$('li b', legend).forEach((b, i) => b.textContent = brl(Math.round(base * PHASES[i][1] / 1000) * 1000));
  const apply = () => { vmin.textContent = brl(Math.round(st.min / 1000) * 1000); vmax.textContent = brl(Math.round(st.max / 1000) * 1000); vm2.textContent = brl(Math.round(st.m2)); };
  if (tw) tw.kill();
  if (hasGsap && !reduce) tw = gsap.to(st, { min, max, m2, duration: .7, ease: 'power3.out', onUpdate: apply });
  else { Object.assign(st, { min, max, m2 }); apply(); }
  const labels = { eco: 'econômico', med: 'médio', alto: 'alto padrão' };
  const txt = `Olá, Prumo! Fiz uma simulação: ${v('tipo') === 'terrea' ? 'casa térrea' : v('tipo') === 'sobrado' ? 'sobrado' : v('tipo') === 'comercial' ? 'sala/galpão' : 'reforma geral'}, ${a} m², padrão ${labels[padrao]}. Estimativa de ${brl(Math.round(min / 1000) * 1000)} a ${brl(Math.round(max / 1000) * 1000)}. Podemos conversar?`;
  $('#wa-est').href = 'https://wa.me/5500000000000?text=' + encodeURIComponent(txt);
}
form.addEventListener('input', calc);
calc();

/* ---------- Formulário ---------- */
const f = $('#form'), status = $('#status');
f.addEventListener('submit', e => {
  e.preventDefault();
  const nome = f.nome.value.trim(), zap = f.zap.value.trim();
  if (!nome || zap.replace(/\D/g, '').length < 10) { status.textContent = 'Preencha seu nome e um WhatsApp com DDD.'; (nome ? f.zap : f.nome).focus(); return; }
  const msg = `Olá, Prumo! Sou ${nome} (${zap}). ${f.msg.value.trim() || 'Gostaria de conversar sobre uma obra.'}`;
  status.textContent = 'Pronto! Abrindo o WhatsApp com sua mensagem…';
  window.open('https://wa.me/5500000000000?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});

/* ---------- Reveals e cards empilhados ---------- */
if (hasGsap && !reduce) {
  $$('[data-rv]').forEach(el => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  // cards: o anterior encolhe levemente ao ser coberto
  const cards = $$('.card');
  cards.forEach((c, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(c, { scale: .94, filter: 'brightness(.82)', ease: 'none', scrollTrigger: { trigger: next, start: 'top 75%', end: 'top 25%', scrub: true } });
  });
  gsap.to('.tape-in', { x: 0, duration: 0 });
}
addEventListener('load', () => { hasGsap && ScrollTrigger.refresh(); });
})();
