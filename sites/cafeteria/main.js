(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const NS='http://www.w3.org/2000/svg';
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');

/* ---------- dados ---------- */
const FARMS=[
 {n:'Sítio Aurora',r:'Alto Sereno',alt:1420,proc:'Lavado',var:'Bourbon Amarelo',x:300,y:195,
  t:'Dona Aurora planta à sombra de ingás e colhe só no dia em que o grão fica cor de mel. O café nasce clarinho e perfumado.',
  s:{Doçura:80,Acidez:72,Corpo:40},nota:'mel, pêssego e flor de laranjeira'},
 {n:'Fazenda Pedra Alta',r:'Serra do Vento',alt:1350,proc:'Natural',var:'Catuaí Vermelho',x:520,y:165,
  t:'Secagem em terreiro suspenso, com vento frio da serra. Rende um café frutado que pede filtrado e calma.',
  s:{Doçura:70,Acidez:60,Corpo:62},nota:'jabuticaba, cacau e rapadura'},
 {n:'Fazenda Três Ventos',r:'Chapada Azul',alt:1180,proc:'Honey',var:'Mundo Novo',x:610,y:290,
  t:'Três irmãos que dividem o cafezal e as decisões. O processo honey deixa um café redondo, com acidez de tangerina.',
  s:{Doçura:85,Acidez:55,Corpo:58},nota:'caramelo, tangerina e castanha'},
 {n:'Cooperativa Cafezal Miúdo',r:'Mata Fria',alt:1050,proc:'Lavado',var:'Acaiá',x:400,y:365,
  t:'Quarenta famílias com lotes pequenos e rastreados. A base da nossa Fornada da Vó, cheia de corpo e chocolate.',
  s:{Doçura:75,Acidez:35,Corpo:88},nota:'chocolate ao leite, amêndoa e cana'},
 {n:'Sítio Dona Lúcia',r:'Vale do Brejo',alt:980,proc:'Fermentação longa',var:'Geisha',x:265,y:425,
  t:'Um lote experimental de 300 kg. Fermentação de 72 horas em tanque fechado, e um perfume que lembra vinho e hibisco.',
  s:{Doçura:60,Acidez:92,Corpo:50},nota:'hibisco, vinho tinto e chá preto'}
];
const METHODS={
 v60:{ratio:16,unit:'ml',temp:'93°C',time:'2:45',total:165,grind:'média-fina',demo:9,
  d:'Filtrado limpo e brilhante. Ótimo para os cafés claros, que mostram flor e fruta.',best:'Combina com Manhã de Domingo',
  steps:[[0,'Pré-infusão com {13%} ml e espere 30 segundos',.14],[30,'Despeje em círculos até {45%} ml',.42],[70,'Segundo despejo até {75%} ml',.7],[110,'Último despejo até {100%} ml',1],[165,'Fim do escorrimento. Gire e sirva',1]]},
 prensa:{ratio:15,unit:'ml',temp:'94°C',time:'4:00',total:240,grind:'grossa',demo:8,
  d:'Corpo cheio e sedoso. A infusão longa realça cacau, castanha e docinho.',best:'Combina com Fornada da Vó',
  steps:[[0,'Despeje toda a água ({100%} ml) de uma vez',1],[30,'Mexa leve para molhar tudo e tampe sem apertar',1],[210,'Quebre a crosta e retire a espuma',1],[240,'Pressione devagar e sirva já',1]]},
 espresso:{ratio:2,unit:'g',temp:'93°C',time:'0:28',total:28,grind:'fina',demo:5.5,
  d:'Curto, intenso e com creme. Um gole só, com todo o perfume concentrado.',best:'Combina com Fornada da Vó e Lote Maluco',
  steps:[[0,'Pré-infusão de 3 segundos a baixa pressão',.05],[3,'Extração a 9 bar, fio de mel descendo',.7],[24,'Corte quando chegar em {100%} g na xícara',1],[28,'Sirva e prove antes do açúcar',1]]}
};

/* ---------- mapa e fazendas ---------- */
const pinsG=$('#pins'),list=$('#origList');
FARMS.forEach((f,i)=>{
  const g=document.createElementNS(NS,'g');g.setAttribute('class','pin');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',`${f.n}, ${f.r}, ${f.alt} metros`);g.dataset.i=i;
  const right=f.x<560;
  g.innerHTML=`<circle class="halo" cx="${f.x}" cy="${f.y}" r="14"/><circle class="core" cx="${f.x}" cy="${f.y}" r="9"/><text class="lbl" x="${f.x+(right?18:-18)}" y="${f.y+5}" text-anchor="${right?'start':'end'}">${f.n.replace('Cooperativa ','Coop. ')}</text>`;
  pinsG.appendChild(g);
  const a=document.createElement('article');a.className='farm';a.dataset.i=i;
  a.innerHTML=`<span class="reg">${f.r}</span><h3>${f.n}</h3><div class="meta"><span>${f.alt} m</span><span>${f.proc}</span><span>${f.var}</span></div><p>${f.t} <em>Na xícara: ${f.nota}.</em></p><div class="notes">${Object.entries(f.s).map(([k,v])=>`<div><span>${k}</span><i style="--v:${v}%"></i></div>`).join('')}</div>`;
  list.appendChild(a);
});
let cur=-1;
function setFarm(i){
  if(i===cur)return;cur=i;
  $$('.pin').forEach(p=>p.classList.toggle('on',+p.dataset.i===i));
  $$('.farm').forEach(p=>p.classList.toggle('on',+p.dataset.i===i));
}
setFarm(0);
let lenis=null;
function goTo(el){
  const hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||64;
  const mob=innerWidth<=960;
  const y=el.getBoundingClientRect().top+scrollY-(mob?innerHeight*.5:innerHeight*.3)+hh*0;
  lenis?lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
$$('.pin').forEach(p=>{
  const act=()=>{const i=+p.dataset.i;setFarm(i);goTo($$('.farm')[i])};
  p.addEventListener('click',act);
  p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}});
});
$$('.farm').forEach(c=>c.addEventListener('click',()=>setFarm(+c.dataset.i)));

/* ---------- preparo ---------- */
let method='v60',dose=18,tl=null,playing=false;
const el={g:{v60:$('#g-v60'),prensa:$('#g-prensa'),espresso:$('#g-espresso')},liq:$('#liq'),liq2:$('#liq2'),stream:$('#stream'),clock:$('#clock'),bar:$('#bar'),steps:$('#steps'),disc:$('.pl-disc'),rod:$('.pl-rod'),knob:$('.pl-knob'),bed:$('.bed')};
$('#drops').style.display='none';
const water=()=>Math.round(dose*METHODS[method].ratio);
const fmtStep=(s,w)=>s.replace(/\{(\d+)%\}/g,(_,p)=>Math.round(w*p/100));
function renderRecipe(){
  const m=METHODS[method],w=water();
  $('#recDesc').textContent=m.d;
  $('#kRatio').textContent='1:'+m.ratio;$('#kTemp').textContent=m.temp;$('#kTime').textContent=m.time;$('#kGrind').textContent=m.grind;
  $('#doseV').textContent=dose;$('#waterV').textContent=w+' '+m.unit;
  $('#bestFor').textContent=m.best;
  el.steps.innerHTML=m.steps.map((s,i)=>`<li data-i="${i}"><time>${mmss(s[0])}</time><span>${fmtStep(s[1],w)}</span></li>`).join('');
  $('#recipe').setAttribute('aria-labelledby','t-'+method);
}
const LIQTOP=344,LIQFULL=100;
function draw(p){
  const m=METHODS[method],sec=p*m.total;
  el.clock.textContent=mmss(sec);
  el.bar.style.transform=`scaleX(${p})`;
  let idx=-1;m.steps.forEach((s,i)=>{if(sec>=s[0])idx=i});
  $$('li',el.steps).forEach((li,i)=>li.classList.toggle('on',i===idx&&p>0&&p<1||(p>=1&&i===m.steps.length-1)));
  let lv=0,sx=212;
  if(method==='v60'){lv=Math.min(1,p*1.04)*.86;el.bed.setAttribute('opacity',.55+.2*Math.sin(p*20)*0)}
  else if(method==='espresso'){lv=Math.max(0,(p-.08)/.92)*.5;sx=160}
  else{lv=Math.max(0,(p-.86)/.14)*.86}
  const top=LIQTOP-lv*LIQFULL;
  el.liq.setAttribute('y',top);el.liq2.setAttribute('y',top);
  if(method==='prensa'){
    const d=p<.86?70+Math.min(1,p/.1)*0:70+((p-.86)/.14)*130;
    const dd=Math.min(200,p<.14?70+(p/.14)*20:p<.86?90:d+20);
    el.disc.setAttribute('y',dd);el.rod.setAttribute('y',14+dd-70);el.knob.setAttribute('y',4+dd-70);
    el.stream.setAttribute('height',0);
  }else{
    const on=p>.04&&p<.97;
    el.stream.setAttribute('y',sx);el.stream.setAttribute('height',on?Math.max(0,top-sx):0);
    el.stream.setAttribute('x',method==='espresso'?148:148);
  }
}
function showMethod(){
  Object.entries(el.g).forEach(([k,g])=>g.style.display=k===method?'':'none');
  $('#clockNote').textContent=reduce?'tempo real da receita':'demo acelerada';
  renderRecipe();draw(0);
}
function play(){
  if(tl)tl.kill();
  const m=METHODS[method];
  if(reduce||!hasG){draw(1);return}
  const o={p:0};
  playing=true;$('#play').textContent='↻ Ver de novo';
  tl=gsap.to(o,{p:1,duration:m.demo,ease:'none',onUpdate:()=>draw(o.p),onComplete:()=>{playing=false}});
}
$$('#tabs button').forEach(b=>{
  b.addEventListener('click',()=>{
    method=b.dataset.m;
    $$('#tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
    if(tl)tl.kill();
    showMethod();
    if(hasG&&!reduce)gsap.fromTo('.recipe, .stage',{y:14,opacity:.4},{y:0,opacity:1,duration:.5,ease:'power3.out',clearProps:'transform,opacity'});
    play();
  });
  b.addEventListener('keydown',e=>{
    const bs=$$('#tabs button'),i=bs.indexOf(b);
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();n.click()}
  });
});
$('#play').addEventListener('click',play);
$('#dose').addEventListener('input',e=>{
  dose=+e.target.value;const m=METHODS[method];
  $('#doseV').textContent=dose;$('#waterV').textContent=water()+' '+m.unit;
  $$('li span',el.steps).forEach((s,i)=>s.textContent=fmtStep(m.steps[i][1],water()));
});
showMethod();

/* ---------- movimento ---------- */
const hdr=$('#hdr');
addEventListener('scroll',()=>hdr.classList.toggle('up',scrollY>20),{passive:true});

// manifesto: palavras
const mt=$('#maniT');
mt.innerHTML=mt.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');

if(hasG&&!reduce){
  mt.classList.add('fade');
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  }
  // anchors
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const id=a.getAttribute('href');if(id.length<2)return;
    const t=$(id);if(!t)return;e.preventDefault();
    lenis?lenis.scrollTo(t,{offset:id==='#topo'?0:-10,duration:1.3}):t.scrollIntoView({behavior:'smooth'});
  }));
  // hero intro
  gsap.set('.ln>span',{yPercent:115});gsap.set(['.hero .eyebrow','.hero-p','.hero-cta','.cup'],{opacity:0,y:30});
  gsap.timeline({defaults:{ease:'power4.out'}})
    .to('.hero .eyebrow',{opacity:1,y:0,duration:.8})
    .to('.ln>span',{yPercent:0,duration:1.1,stagger:.14},'-=.5')
    .to(['.hero-p','.hero-cta'],{opacity:1,y:0,duration:.9,stagger:.12},'-=.6')
    .to('.cup',{opacity:innerWidth<=560?.28:innerWidth<=960?.5:1,y:0,duration:1.1},'-=.9');
  gsap.to('.rings',{rotation:40,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.b1',{y:-120,rotation:90,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.b2',{y:-200,rotation:-120,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.b3',{y:-80,rotation:160,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-in',{y:-60,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'30% top',end:'bottom top',scrub:true}});
  // manifesto
  gsap.to('.mani-t .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.mani',start:'top 25%',end:'bottom 90%',scrub:true}});
  $$('.stats b').forEach(b=>{
    const n=+b.dataset.n,o={v:0};
    ScrollTrigger.create({trigger:b,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>b.textContent=Math.round(o.v)})});
  });
  // origem
  gsap.from('.orig-head > *',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.orig-head',start:'top 85%'}});
  gsap.from('.pin',{scale:0,transformOrigin:'center',opacity:0,stagger:.15,duration:.6,ease:'back.out(2)',svgOrigin:undefined,scrollTrigger:{trigger:'.map-card',start:'top 75%'}});
  gsap.from('.river',{strokeDasharray:'900',strokeDashoffset:900,duration:2.4,ease:'power2.inOut',scrollTrigger:{trigger:'.map-card',start:'top 75%'}});
  $$('.farm').forEach((c,i)=>ScrollTrigger.create({trigger:c,start:'top 62%',end:'bottom 62%',onToggle:s=>{if(s.isActive)setFarm(i)}}));
  // preparo
  gsap.from('.met-head > *, .tabs',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.met-head',start:'top 85%'}});
  ScrollTrigger.create({trigger:'.met-grid',start:'top 65%',once:true,onEnter:play});
  // assinatura
  gsap.from('.asn-head > *',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.asn-head',start:'top 85%'}});
  const cards=$$('.sc');
  cards.forEach((c,i)=>{
    gsap.fromTo($$('.prof i',c),{'--s':0},{'--s':1,duration:1.2,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 80%'}});
    if(cards[i+1])gsap.to(c,{scale:.94,transformOrigin:'center top',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 85%',end:'top 20%',scrub:true}});
  });
  gsap.from('.bag',{y:60,rotation:8,opacity:0,stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.cards',start:'top 80%'}});
  // casa
  gsap.from('.casa-t > *, .info div',{y:34,opacity:0,stagger:.08,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.casa',start:'top 75%'}});
  gsap.from('.quotes figure',{y:50,opacity:0,stagger:.15,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.quotes',start:'top 85%'}});
  gsap.from('.fin > *',{y:40,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.fin',start:'top 80%'}});
  addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('.stats b').forEach(b=>b.textContent=b.dataset.n);
  $$('.farm').forEach(c=>c.addEventListener('focusin',()=>setFarm(+c.dataset.i)));
  draw(1);
}
})();
