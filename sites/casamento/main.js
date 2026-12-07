(()=>{
'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const WA='5500000000000';
const brl=n=>n.toLocaleString('pt-BR');
const pad=(n,l=2)=>String(n).padStart(l,'0');
if(hasG){gsap.registerPlugin(ScrollTrigger);document.documentElement.classList.add('js')}
const animate=hasG&&!reduce;
if(!animate)document.documentElement.classList.remove('js');
history.scrollRestoration='manual';

/* ================= Lenis ================= */
let lenis=null;
if(animate&&window.Lenis){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const hdH=()=>$('#hd').offsetHeight;
function goTo(id){
  const el=id==='#convite'?null:$(id);
  const y=el?el.getBoundingClientRect().top+scrollY-hdH()+2:0;
  if(lenis)lenis.scrollTo(y,{duration:1.4});else scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2||id==='#manifesto')return;
  if(!$(id))return;e.preventDefault();goTo(id);closeMenu();
}));

/* ================= menu mobile ================= */
const burger=$('#burger'),nav=$('#nav');
function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu')}
burger.addEventListener('click',()=>{
  const o=!nav.classList.contains('open');
  nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* ================= contagens regressivas ================= */
function tickCd(root,target){
  const set=(k,v)=>{const el=$(`[data-u="${k}"]`,root);if(el&&el.textContent!==v)el.textContent=v};
  if(!target){['d','h','m','s'].forEach((k,i)=>set(k,i?'--':'---'));return}
  let ms=Math.max(0,target-Date.now());
  const s=Math.floor(ms/1000);
  set('d',pad(Math.floor(s/86400),3));set('h',pad(Math.floor(s%86400/3600)));set('m',pad(Math.floor(s%3600/60)));set('s',pad(s%60));
}
const SAMPLE=new Date(2027,3,17,16,0,0).getTime();
let userTarget=null;
const cdS=$('#cdSample'),cdU=$('#cdUser');
function tickAll(){tickCd(cdS,SAMPLE);tickCd(cdU,userTarget)}
tickAll();setInterval(tickAll,1000);

/* ================= seu grande dia ================= */
const inp=$('#dataCas'),msg=$('#diaMsg'),tl=$('#tl'),tlItems=$$('li',tl);
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
inp.min=iso(new Date());
function updTimeline(){
  if(!userTarget){tlItems.forEach(li=>li.classList.remove('past','next'));tl.style.setProperty('--p',0);return}
  const days=(userTarget-Date.now())/864e5,m=days/30.44;
  let past=0,nextSet=false;
  tlItems.forEach(li=>{
    const t=+li.dataset.m;li.classList.remove('past','next');
    if(m<=t&&t>0||(t===0&&days<=7)){li.classList.add('past');past++}
    else if(!nextSet){li.classList.add('next');nextSet=true}
  });
  tl.style.setProperty('--p',Math.min(1,past/tlItems.length));
  const w=Math.round(days/7),d=Math.ceil(days);
  let t;
  if(m>12)t='Sobra tempo, o que é ótimo: dá para escolher com calma e negociar melhor.';
  else if(m>8)t='Prazo confortável. O ideal agora é fechar local e data.';
  else if(m>4)t='Meio do caminho: hora de fechar os fornecedores principais.';
  else if(m>2)t='Dá para ficar lindo, mas as decisões precisam sair do papel já.';
  else t='Reta final! Ritmo express: poucas decisões, muito foco e a gente ao seu lado.';
  msg.textContent=`Faltam ${d} dia${d===1?'':'s'} (cerca de ${w} semana${w===1?'':'s'}). ${t}`;
}
function setDate(v){
  if(!v){userTarget=null;msg.textContent='Escolha uma data para começar.';tickAll();updTimeline();return}
  const [y,mo,d]=v.split('-').map(Number),t=new Date(y,mo-1,d,16,0,0).getTime();
  if(t<=Date.now()){userTarget=null;msg.textContent='Essa data já passou. Escolha uma data futura.';tickAll();updTimeline();return}
  userTarget=t;tickAll();updTimeline();
}
inp.addEventListener('change',()=>setDate(inp.value));
$('#dataIdeia').addEventListener('click',()=>{
  const d=new Date();d.setMonth(d.getMonth()+10);d.setDate(d.getDate()+((6-d.getDay()+7)%7));
  inp.value=iso(d);setDate(inp.value);
  msg.textContent+=' (Sugerimos um sábado daqui a 10 meses; você pode mudar.)';
});

/* ================= orçamento ================= */
const PK={dia:{n:'Dia D',base:2900,g:12},ess:{n:'Essencial',base:4200,g:18},comp:{n:'Completo',base:8900,g:32}};
const LC={salao:{n:'Salão ou espaço de eventos',m:1,add:0},jardim:{n:'Chácara ou jardim',m:1.12,add:0},praia:{n:'Praia ou destino',m:1.3,add:1800},casa:{n:'Em casa, íntimo',m:.92,add:0}};
const EX={site:['Site dos noivos e convite digital',1200],deco:['Conceito e desenho de decoração',2800],cer:['Roteiro autoral da cerimônia',900],wel:['Jantar de boas-vindas',1800],lem:['Lembrancinhas desenhadas',700]};
const f=$('#orcF'),guests=$('#guests'),gOut=$('#guestsOut'),sumT=$('#sumTotal'),sumL=$('#sumList'),sumR=$('#sumRange'),sumP=$('#sumPer'),sumWa=$('#sumWa');
const mini=document.createElement('div');mini.className='mini';mini.setAttribute('aria-hidden','true');mini.innerHTML='<span>Seu orçamento</span><b>R$ 0</b>';document.body.appendChild(mini);
const miniB=$('b',mini);
const shown={v:0};let lastTotal=-1;
function calc(){
  const pk=PK[f.pkg.value],lc=LC[f.loc.value],g=+guests.value;
  const extraGuests=Math.max(0,g-50),perG=extraGuests*pk.g;
  const core=pk.base+perG,locAdj=Math.round(core*(lc.m-1))+lc.add;
  const exs=$$('input[name=ex]:checked',f).map(i=>EX[i.value]);
  const exT=exs.reduce((a,e)=>a+e[1],0);
  const total=Math.round((core+locAdj+exT)/50)*50;
  return{pk,lc,g,extraGuests,perG,locAdj,exs,total};
}
function render(){
  const c=calc();
  gOut.innerHTML=`<b>${c.g}</b> convidados`;
  guests.style.setProperty('--v',((c.g-30)/370*100)+'%');
  const rows=[[`Pacote ${c.pk.n}`,`R$ ${brl(c.pk.base)}`]];
  if(c.perG)rows.push([`${c.extraGuests} convidados acima de 50`,`R$ ${brl(c.perG)}`]);
  if(c.locAdj)rows.push([`Local: ${c.lc.n}`,`${c.locAdj>0?'+':'−'} R$ ${brl(Math.abs(c.locAdj))}`]);
  else rows.push([`Local: ${c.lc.n}`,'incluso']);
  c.exs.forEach(e=>rows.push([e[0],`R$ ${brl(e[1])}`]));
  sumL.innerHTML=rows.map(r=>`<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('');
  sumR.textContent=`Faixa estimada: R$ ${brl(Math.round(c.total*.93/50)*50)} a R$ ${brl(Math.round(c.total*1.07/50)*50)}`;
  sumP.textContent=`Cerca de R$ ${brl(Math.round(c.total/c.g))} por convidado`;
  const ex=c.exs.length?` Extras: ${c.exs.map(e=>e[0]).join(', ')}.`:'';
  const txt=`Olá! Montei um orçamento no site: pacote ${c.pk.n}, ${c.g} convidados, ${c.lc.n}.${ex} Estimativa: R$ ${brl(c.total)}. Podemos conversar?`;
  sumWa.href=`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
  if(c.total!==lastTotal){
    lastTotal=c.total;
    if(animate){gsap.to(shown,{v:c.total,duration:.7,ease:'power2.out',overwrite:true,onUpdate:()=>{const t=brl(Math.round(shown.v/10)*10);sumT.textContent=t;miniB.textContent='R$ '+t}})}
    else{shown.v=c.total;sumT.textContent=brl(c.total);miniB.textContent='R$ '+brl(c.total)}
  }
}
f.addEventListener('input',render);f.addEventListener('change',render);
render();
if('IntersectionObserver' in window){
  new IntersectionObserver(es=>es.forEach(e=>mini.classList.toggle('on',e.isIntersecting)),{threshold:0,rootMargin:'0px 0px -20% 0px'}).observe($('#orcamento'));
}

/* ================= números do manifesto ================= */
/* ================= animações ================= */
if(!animate)return;

/* texto do manifesto palavra por palavra */
const mt=$('#maniT');
mt.innerHTML=mt.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w} </span>`).join('');
gsap.to($$('.w',mt),{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:mt,start:'top 82%',end:'bottom 58%',scrub:true}});

/* revelações */
$$('[data-r]').forEach(el=>{
  gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
});
$$('[data-count]').forEach(el=>{
  const n=+el.dataset.count;if(!n)return;const o={v:0};
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})});
  el.textContent='0';
});

/* cartas do método */
const cards=$$('.mc');
cards.forEach((c,i)=>{
  const nx=cards[i+1];if(!nx)return;
  gsap.to(c,{scale:.93,ease:'none',scrollTrigger:{trigger:nx,start:'top 85%',end:'top '+(hdH()+40+(i+1)*20)+'px',scrub:true}});
});

/* ================= ENVELOPE (pin) ================= */
const pin=$('#convite');
pin.classList.add('live');
const env=$('#env'),card=$('#card'),flap=$('#flap'),seal=$('#seal'),back=$('.env-back'),front=$('.front'),head=$('#pinHead'),hint=$('#hint');
gsap.set(card,{xPercent:-50,yPercent:-50,scale:.5});
const geo=()=>{
  const pr=pin.getBoundingClientRect(),er=env.getBoundingClientRect();
  const envC=er.top-pr.top+er.height/2;
  const target=(hdH()+innerHeight)/2;
  const ch=card.offsetHeight,cw=card.offsetWidth;
  const S=Math.min((innerHeight-hdH()-28)/ch,(innerWidth*.94)/cw,1.5);
  return{dy:target-envC,S,eh:er.height};
};
let G=geo();
const T=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:pin,start:'top top',end:'+=240%',pin:true,scrub:.8,anticipatePin:1,invalidateOnRefresh:true,onRefreshInit:()=>{G=geo()}}});
T.to(hint,{opacity:0,duration:.6},0)
 .to(seal,{scale:0,opacity:0,rotation:-40,duration:1,ease:'power2.in'},0)
 .to(flap,{rotationX:-180,duration:2.4,ease:'power2.inOut'},.7)
 .set(flap,{zIndex:1},1.9)
 .to(card,{y:()=>G.dy*.55,scale:.62,duration:2.2,ease:'power2.out'},2.6)
 .to(head,{opacity:0,y:-40,duration:1.6},3.2)
 .to(card,{y:()=>G.dy,scale:()=>G.S,duration:2.6,ease:'power2.inOut'},4.8)
 .to([back,front,flap],{y:()=>G.eh*.9,opacity:0,duration:2.4,ease:'power2.in'},5.2)
 .to({},{duration:1.6},7.4);
/* card interativo só quando terminou */
ScrollTrigger.addEventListener('refresh',()=>{});

/* fontes carregadas mudam alturas */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ScrollTrigger.refresh());
addEventListener('load',()=>ScrollTrigger.refresh());
})();
