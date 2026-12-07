(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const anim=hasG&&!reduce;
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
if(reduce)document.documentElement.classList.add('rm');
history.scrollRestoration='manual';
if(hasG)gsap.registerPlugin(ScrollTrigger);

/* ---------- formatadores ---------- */
const nf=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:0});
const nf1=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1});
const brl=v=>'R$ '+nf.format(Math.round(v));
const brlC=v=>{v=Math.round(v);if(v>=1e6)return 'R$ '+(v/1e6).toFixed(1).replace('.',',').replace(',0','')+' mi';if(v>=1e3)return 'R$ '+nf1.format(v/1e3)+' mil';return 'R$ '+v};
const prazo=m=>{m=Math.round(m);if(m<12)return m+(m===1?' mês':' meses');const y=Math.floor(m/12),r=m%12;return y+(y>1?' anos':' ano')+(r?' e '+r+(r>1?' meses':' mês'):'')};
const monthLbl=m=>m%12===0&&m>0?(m/12)+(m/12>1?' anos':' ano'):m+' m';

/* ---------- cofrinho (SVG) ---------- */
let jid=0;
function jar(color){
  const id='jc'+(++jid);
  let w='M-40 0';for(let i=0;i<6;i++)w+='q10 -7 20 0t20 0';
  return `<svg class="jar" viewBox="0 0 120 160" aria-hidden="true">
  <defs><clipPath id="${id}"><path d="M24 34h72v96a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z"/></clipPath></defs>
  <path d="M24 34h72v96a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" fill="#fff" fill-opacity=".6"/>
  <g clip-path="url(#${id})"><g class="lvl" transform="translate(0,146)"><rect x="-40" y="0" width="240" height="150" fill="${color}"/><path class="wave" d="${w}V22H-40z" fill="${color}" transform="translate(0,-6)"/><path class="wave" d="${w}V22H-40z" fill="#fff" fill-opacity=".22" transform="translate(-14,-9)"/></g></g>
  <path d="M24 34h72v96a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" fill="none" stroke="#14261f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M34 46v70" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>
  <rect x="16" y="14" width="88" height="20" rx="7" fill="#ffd66b" stroke="#14261f" stroke-width="4"/>
  <path d="M30 24h60" stroke="#14261f" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/></svg>`;
}
const setJar=(root,p)=>{const g=$('.lvl',root);if(g)g.setAttribute('transform',`translate(0,${146-clamp(p,0,1)*112})`)};

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({duration:1.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
const hh=68;
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||a.dataset.wa)return;
  const id=a.getAttribute('href');const t=id==='#top'?0:$(id);if(t==null)return;
  e.preventDefault();
  if(lenis)lenis.scrollTo(t,{offset:t===0?0:-hh+1,duration:1.4});
  else window.scrollTo({top:t===0?0:t.getBoundingClientRect().top+scrollY-hh+1,behavior:reduce?'auto':'smooth'});
});
const topEl=$('#top');
addEventListener('scroll',()=>topEl.classList.toggle('sc',scrollY>10),{passive:true});

/* ---------- WhatsApp ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* ---------- Simulador ---------- */
const PRESETS={
  reserva:{name:'Reserva de emergência',goal:30000,init:2000,months:24,aporte:1100,rate:6},
  viagem:{name:'Viagem dos sonhos',goal:12000,init:500,months:18,aporte:600,rate:5},
  apto:{name:'Entrada do apê',goal:80000,init:8000,months:60,aporte:1000,rate:6},
  carro:{name:'Trocar de carro',goal:45000,init:5000,months:36,aporte:900,rate:6}
};
const S={...PRESETS.reserva};          // alvo
const cur={goal:S.goal,init:S.init,months:S.months,aporte:S.aporte,rate:S.rate}; // valores animados
const fields={};
$$('.fld[data-f]').forEach(f=>{
  const k=f.dataset.f,r=$('[data-r]',f),n=$('input[type=number]',f);
  fields[k]={r,n,min:+f.dataset.min,max:+f.dataset.max,step:+f.dataset.step};
  r.min=f.dataset.min;r.max=f.dataset.max;r.step=f.dataset.step;
  r.addEventListener('input',()=>{S[k]=+r.value;syncField(k);changed()});
  n.addEventListener('input',()=>{if(n.value==='')return;const v=clamp(+n.value,fields[k].min,fields[k].max);S[k]=v;r.value=v;paintRange(k);changed()});
  n.addEventListener('change',()=>{syncField(k);});
});
function paintRange(k){const f=fields[k];f.r.style.setProperty('--p',((S[k]-f.min)/(f.max-f.min)*100)+'%')}
function syncField(k){const f=fields[k];f.r.value=S[k];f.n.value=S[k];paintRange(k)}
const nameEl=$('#f-name');
nameEl.addEventListener('input',()=>{S.name=nameEl.value;$$('.chip').forEach(c=>c.classList.remove('is-on'))});

/* gráfico */
const SVGNS='http://www.w3.org/2000/svg';
let L=64;const R=700,T=24,B=300,SAMP=90;
const el=id=>document.getElementById(id);
const gridG=el('grid'),lineA=el('lineA'),lineB=el('lineB'),areaA=el('areaA'),areaB=el('areaB'),goalLine=el('goalLine'),goalTxt=el('goalTxt'),mark=el('mark'),markTxt=el('markTxt');
const revealRect=el('revealRect');
const rate=p=>Math.pow(1+p.rate/100,1/12)-1;
const balAt=(p,m)=>{const r=rate(p);const g=Math.pow(1+r,m);return p.init*g+p.aporte*(r>1e-9?(g-1)/r:m)};
const conAt=(p,m)=>p.init+p.aporte*m;
const niceStep=v=>{const e=Math.pow(10,Math.floor(Math.log10(v)));const f=v/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e};
let geo={n:1,yMax:1,p:cur};
const mapX=m=>L+(R-L)*m/geo.n,mapY=v=>B-(B-T)*v/geo.yMax;

function monthsToGoal(p){const r=rate(p);let b=p.init,m=0;while(b<p.goal&&m<721){b=b*(1+r)+p.aporte;m++}return m}
function neededAporte(p){const r=rate(p),n=Math.round(p.months),g=Math.pow(1+r,n);const need=p.goal-p.init*g;if(need<=0)return 0;return r>1e-9?need*r/(g-1):need/n}

function renderChart(p){
  const fs=clamp(720/((document.getElementById('chart').clientWidth)||720)*11.5,12,24);L=Math.round(fs*5.4);
  goalTxt.setAttribute('font-size',fs);markTxt.setAttribute('font-size',fs);
  const n=Math.max(1,p.months),fin=balAt(p,n);
  const top=Math.max(p.goal,fin)*1.06,ystep=niceStep(top/4),ndiv=Math.ceil(top/ystep),yMax=ystep*ndiv;
  geo={n,yMax,p};
  let a='',b='';
  for(let i=0;i<=SAMP;i++){const m=n*i/SAMP;const x=mapX(m).toFixed(1);a+=(i?'L':'M')+x+' '+mapY(conAt(p,m)).toFixed(1);b+=(i?'L':'M')+x+' '+mapY(balAt(p,m)).toFixed(1)}
  lineA.setAttribute('d',a);lineB.setAttribute('d',b);
  areaA.setAttribute('d',a+`L${R} ${B}L${L} ${B}z`);
  areaB.setAttribute('d',b+`L${R} ${B}L${L} ${B}z`);
  // grade
  let g='';
  for(let i=0;i<=ndiv;i++){const v=ystep*i,y=mapY(v);g+=`<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#14261f" stroke-opacity="${i?.12:.5}" stroke-width="${i?1:1.5}"/><text x="${L-10}" y="${y+fs*.34}" text-anchor="end" font-size="${fs}" fill="#51615a">${brlC(v)}</text>`}
  const steps=[1,2,3,6,12,24,36,60,120],st=steps.find(s=>n/s<=6)||120;
  for(let m=0;m<=n+.01;m+=st){const x=mapX(m);g+=`<text x="${x}" y="${B+24}" text-anchor="${m===0?'start':'middle'}" font-size="${fs}" fill="#51615a">${m===0?'hoje':monthLbl(Math.round(m))}</text>`}
  gridG.innerHTML=g;
  const gy=mapY(p.goal);
  goalLine.setAttribute('x1',L);goalLine.setAttribute('x2',R);goalLine.setAttribute('y1',gy);goalLine.setAttribute('y2',gy);
  goalTxt.setAttribute('x',L+8);goalTxt.setAttribute('text-anchor','start');goalTxt.setAttribute('y',gy-8);goalTxt.textContent='Meta · '+brlC(p.goal);
  // marcador
  if(fin>=p.goal&&p.init<p.goal){let lo=0,hi=n;for(let i=0;i<30;i++){const mid=(lo+hi)/2;balAt(p,mid)>=p.goal?hi=mid:lo=mid}
    const x=clamp(mapX(hi),L+30,R-30);mark.setAttribute('transform',`translate(${mapX(hi)} ${gy})`);markTxt.setAttribute('y',30);markTxt.setAttribute('x',x-mapX(hi));markTxt.textContent='chegou: '+(hi<1?'já':monthLbl(Math.ceil(hi)));mark.setAttribute('opacity',1)}
  else mark.setAttribute('opacity',0);
  // textos
  const final=fin;
  el('resLab').textContent='Em '+prazo(n)+' você junta';
  el('resBig').textContent=brl(final);
  const ok=final>=p.goal-.5,bd=el('badge');
  bd.className='badge '+(ok?'ok':'no');
  bd.textContent=ok?(final-p.goal>=1?'Meta alcançada · sobram '+brl(final-p.goal):'Meta alcançada'):'Faltam '+brl(p.goal-final)+' para a meta';
  const bolso=conAt(p,n);
  el('sBolso').textContent=brl(bolso);
  el('sRend').textContent=brl(Math.max(0,final-bolso));
  const need=neededAporte(p);
  el('sNeed').textContent=need<=0?'Já está no caminho':brl(need)+'/mês';
  const mt=monthsToGoal(p);
  el('sWhen').textContent=p.init>=p.goal?'Você já tem esse valor':mt>720?'Mais de 60 anos':prazo(mt);
  setJar(el('jarMain'),final/p.goal);
}

addEventListener('resize',()=>renderChart(cur));
let tw=null;
function changed(){
  el('monthsHint').textContent='Equivale a '+prazo(S.months);
  if(!anim){Object.assign(cur,{goal:S.goal,init:S.init,months:S.months,aporte:S.aporte,rate:S.rate});renderChart(cur);return}
  if(tw)tw.kill();
  tw=gsap.to(cur,{goal:S.goal,init:S.init,months:S.months,aporte:S.aporte,rate:S.rate,duration:.55,ease:'power3.out',onUpdate:()=>renderChart(cur)});
}
function replay(){
  if(!anim){revealRect.setAttribute('width',720);return}
  gsap.fromTo(revealRect,{attr:{width:0}},{attr:{width:740},duration:1.5,ease:'power2.inOut'});
}
function loadPreset(key){
  const P=PRESETS[key];Object.assign(S,P);nameEl.value=P.name;
  Object.keys(fields).forEach(syncField);
  $$('.chip').forEach(c=>{const on=c.dataset.preset===key;c.classList.toggle('is-on',on);c.setAttribute('aria-pressed',on)});
  changed();replay();
}
$$('.chip').forEach(c=>c.addEventListener('click',()=>loadPreset(c.dataset.preset)));

/* jar do resultado */
el('jarMain').innerHTML=jar('#ff6b4a');
Object.keys(fields).forEach(syncField);
changed();
if(anim){
  revealRect.setAttribute('width',0);
  ScrollTrigger.create({trigger:'#chartBox',start:'top 80%',once:true,onEnter:replay});
}else revealRect.setAttribute('width',740);

/* scrub no gráfico */
const hit=el('hit'),svg=el('chart'),tip=el('tip'),scrub=el('scrub'),box=el('chartBox');
function scrubAt(ev){
  const rc=svg.getBoundingClientRect();const sx=(ev.clientX-rc.left)/rc.width*720;
  const f=clamp((sx-L)/(R-L),0,1),m=Math.round(f*geo.n),p=geo.p;
  const x=mapX(m),yb=mapY(balAt(p,m)),ya=mapY(conAt(p,m));
  el('scrubL').setAttribute('x1',x);el('scrubL').setAttribute('x2',x);
  el('scrubA').setAttribute('cx',x);el('scrubA').setAttribute('cy',ya);
  el('scrubB').setAttribute('cx',x);el('scrubB').setAttribute('cy',yb);
  scrub.setAttribute('opacity',1);
  tip.hidden=false;
  tip.innerHTML=`<b>${m===0?'Hoje':prazo(m)}</b>Você guardou: ${brl(conAt(p,m))}<br>Com rendimento hipotético: ${brl(balAt(p,m))}`;
  const bw=rc.width,w=tip.offsetWidth;
  tip.style.left=clamp(x/720*bw,w/2+4,bw-w/2-4)+'px';
  tip.style.top=Math.max(yb/340*rc.height,tip.offsetHeight+10)+'px';
}
hit.addEventListener('pointermove',scrubAt);
hit.addEventListener('pointerdown',scrubAt);
const hideScrub=()=>{scrub.setAttribute('opacity',0);tip.hidden=true};
hit.addEventListener('pointerleave',hideScrub);hit.addEventListener('pointercancel',hideScrub);

/* meus cofrinhos */
let mine=[];
try{mine=JSON.parse(localStorage.getItem('cofreclaro.goals')||'[]')}catch(e){mine=[]}
const mineList=el('mineList');
function drawMine(newId){
  mineList.innerHTML=mine.map(g=>{const p=clamp(balAt(g,g.months)/g.goal,0,1);
    return `<li class="mi" data-id="${g.id}"><h4></h4><p>${brl(g.aporte)}/mês · alvo ${brl(g.goal)} · ${prazo(g.months)}</p><div class="bar" role="img" aria-label="${Math.round(p*100)}% da meta no prazo simulado"><i style="width:${p*100}%"></i></div><div class="pc"><span>${Math.round(p*100)}% da meta no prazo</span></div><button type="button" aria-label="Remover cofrinho">×</button></li>`}).join('');
  $$('.mi',mineList).forEach((li,i)=>{$('h4',li).textContent=mine[i].name||'Minha meta'});
  const tot=mine.reduce((s,g)=>s+g.aporte,0);
  el('mineTotal').textContent=mine.length?`Somando tudo: ${brl(tot)} por mês em ${mine.length} ${mine.length>1?'cofrinhos':'cofrinho'}.`:'Salve uma simulação para vê-la aqui.';
  try{localStorage.setItem('cofreclaro.goals',JSON.stringify(mine))}catch(e){}
  if(anim&&newId){const li=$(`.mi[data-id="${newId}"]`,mineList);if(li){gsap.from(li,{scale:.7,y:20,opacity:0,duration:.6,ease:'back.out(1.8)'});gsap.from($('.bar i',li),{scaleX:0,duration:1,delay:.2,ease:'power3.out'})}}
}
el('saveGoal').addEventListener('click',()=>{
  const id=Date.now();
  mine.push({id,name:(nameEl.value||'Minha meta').trim(),goal:S.goal,init:S.init,months:S.months,aporte:S.aporte,rate:S.rate});
  if(mine.length>8)mine.shift();
  drawMine(id);
  const b=el('saveGoal');b.textContent='Guardado! ✓';setTimeout(()=>b.textContent='Guardar no meu cofrinho',1600);
});
mineList.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=+b.closest('.mi').dataset.id;mine=mine.filter(g=>g.id!==id);drawMine()});
drawMine();
el('shareGoal').addEventListener('click',()=>{
  const t=`Oi, Helena! Simulei a meta "${(nameEl.value||'Minha meta').trim()}": ${brl(S.goal)} em ${prazo(S.months)}, guardando ${brl(S.aporte)}/mês (rendimento hipotético de ${String(S.rate).replace('.',',')}% ao ano). Já tenho ${brl(S.init)}. Podemos conversar?`;
  window.open(wa(t),'_blank','noopener');
});

/* ---------- 3 cofrinhos (scroll) ---------- */
const cj=el('cofJars');
const JARS=[['#ff6b4a','Hoje','o essencial'],['#1f5a46','Amanhã','o colchão'],['#14261f','Sonhos','as metas']];
cj.innerHTML=JARS.map(j=>`<div class="jar-col">${jar(j[0])}<b>${j[1]}</b><span>${j[2]}</span></div>`).join('');
const cols=$$('.jar-col',cj),caps=$$('#cofCap p');
function cofSet(p){
  const idx=Math.min(2,Math.floor(p*3));
  cols.forEach((c,i)=>{setJar(c,clamp(p*3-i,0,1));c.classList.toggle('on',i===idx)});
  caps.forEach((c,i)=>c.classList.toggle('on',i===idx));
}
if(anim){
  cofSet(0);
  ScrollTrigger.create({trigger:'.cof-track',start:'top top',end:'bottom bottom',scrub:.6,onUpdate:s=>cofSet(clamp(s.progress*1.15,0,.9999))});
}else{cols.forEach(c=>{setJar(c,.8);c.classList.add('on')});}

/* ---------- animações gerais ---------- */
function countUp(){
  $$('[data-count]').forEach(b=>{
    const end=+b.dataset.count,suf=b.dataset.suf||'';
    if(!anim){b.textContent=nf.format(end)+suf;return}
    const o={v:0};
    ScrollTrigger.create({trigger:b,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.6,ease:'power2.out',onUpdate:()=>b.textContent=nf.format(Math.round(o.v))+suf})});
  });
}
countUp();
if(anim){
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,stagger:.12})
    .from('.hero .eyebrow',{opacity:0,y:14,duration:.7},.1)
    .from('.hero .lead,.hero .cta-row,.hero .trust',{opacity:0,y:24,duration:.8,stagger:.1},.5)
    .from('.hero-art .piggy',{scale:.8,opacity:0,duration:1.1,ease:'back.out(1.6)'},.3)
    .from('.tag',{opacity:0,scale:.7,duration:.7,stagger:.15,ease:'back.out(1.8)'},.9);
  // moedas
  $$('.coin').forEach((c,i)=>{
    gsap.set(c,{x:205,y:-50,opacity:0,scaleY:1});
    gsap.timeline({repeat:-1,delay:1.2+i*.85,repeatDelay:.45})
      .to(c,{opacity:1,duration:.2},0).to(c,{y:60,duration:.9,ease:'power2.in'},0)
      .to(c,{scaleY:.12,opacity:0,duration:.18,transformOrigin:'50% 50%'},.82);
  });
  gsap.to('.hero-bg i',{yPercent:i=>[-18,22,-30][i],ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // cartas sobrepostas
  $$('.stack .card').forEach((c,i,arr)=>{
    const nx=arr[i+1];if(!nx)return;
    gsap.to(c,{scale:.93,ease:'none',scrollTrigger:{trigger:nx,start:'top 75%',end:'top 20%',scrub:true}});
  });
  $$('.how-head>*').forEach(e=>gsap.from(e,{opacity:0,y:30,duration:.8,scrollTrigger:{trigger:e,start:'top 90%',once:true}}));
  const rv=(sel,o={})=>$$(sel).forEach((e,i)=>gsap.from(e,{opacity:0,y:o.y??40,duration:.85,ease:'power3.out',delay:o.stagger?(i%3)*.1:0,scrollTrigger:{trigger:e,start:'top 90%',once:true}}));
  rv('.sim-head>*');rv('.chips');rv('.controls');rv('.result');rv('.chart-card');rv('.actions');rv('.mine');rv('.disc');
  rv('.serv-head>*');rv('.plan',{stagger:1});rv('.about-art');rv('.about-copy>*');rv('.nums div',{y:24,stagger:1});
  rv('.quotes h2');rv('.q',{stagger:1,y:50});rv('.faq-grid>div:first-child');rv('details',{y:20});rv('.contact-copy>*');rv('.cform');
  // sticker gira
  gsap.to('.stamp',{rotation:372,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});
  ScrollTrigger.refresh();
}

/* ---------- contato ---------- */
el('cform').addEventListener('submit',e=>{
  e.preventDefault();
  const n=el('c-name');if(!n.value.trim()){n.focus();n.style.borderColor='#e5513a';return}
  n.style.borderColor='';
  const m=el('c-msg').value.trim();
  window.open(wa(`Oi, Helena! Me chamo ${n.value.trim()}. Quero: ${el('c-goal').value}.${m?' '+m:''}`),'_blank','noopener');
});
})();
