(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const NS='http://www.w3.org/2000/svg';
const el=(tag,attrs={},parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e};
if(hasG){document.documentElement.classList.add('js');gsap.registerPlugin(ScrollTrigger)}
history.scrollRestoration='manual';

/* ---------- forma de dente (origem no centro; borda incisal embaixo) ---------- */
function toothPath(w,h,flip){
  const a=w*.3,b=w*.3,s=h/2,x=w/2;
  const d=`M${-x} ${-s+a}Q${-x} ${-s} ${-x+a} ${-s}L${x-a} ${-s}Q${x} ${-s} ${x} ${-s+a}L${x-w*.07} ${s-b}Q${x-w*.1} ${s} ${x-w*.1-b} ${s}L${-x+w*.1+b} ${s}Q${-x+w*.1} ${s} ${-x+w*.07} ${s-b}Z`;
  return d;
}

/* ---------- links de WhatsApp ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const msg=`Oi! Me chamo ${f.get('nome')}. Quero agendar uma avaliação ${String(f.get('quem')).toLowerCase()}. O que mais me incomoda: ${String(f.get('foco')).toLowerCase()}.`;
  window.open(wa(msg),'_blank','noopener');
});

/* ---------- menu ---------- */
const burger=$('#burger'),nav=$('#nav');
const setMenu=o=>{burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');nav.classList.toggle('open',o)};
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({duration:1.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;
  e.preventDefault();setMenu(false);
  if(lenis)lenis.scrollTo(t,{offset:id==='#jornada'?0:-10,duration:1.4});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
}));

/* ---------- HERO: fileira de dentes se alinhando ---------- */
(()=>{
  const host=$('#heroRow');
  const svg=el('svg',{viewBox:'0 0 1200 200',preserveAspectRatio:'xMidYMax slice'},host);
  const n=13,teeth=[];
  const rnd=(a,b)=>a+Math.random()*(b-a);
  for(let i=0;i<n;i++){
    const x=62+i*92.2,w=i%2?80:90,h=i%2?150:164,cy=170;
    const wrap=el('g',{},svg);
    const g=el('g',{transform:`translate(${x} ${cy})`},wrap);
    el('path',{d:toothPath(w,h),fill:i%3===0?'#d6f4ea':i%3===1?'#ffffff':'#fff6d4',stroke:'#0c2a3b','stroke-opacity':.18,'stroke-width':2,transform:'rotate(180)'},g);
    el('ellipse',{cx:-w*.18,cy:h*.18,rx:w*.07,ry:h*.14,fill:'#fff',opacity:.8},g);
    teeth.push({w:wrap,x,cy,wob:{x:rnd(-26,26),y:rnd(-8,46),r:rnd(-28,28)}});
  }
  if(!hasG||reduce)return;
  teeth.forEach(t=>gsap.set(t.w,{x:t.wob.x,y:t.wob.y,rotation:t.wob.r,svgOrigin:`${t.x} ${t.cy}`}));
  gsap.to(teeth.map(t=>t.w),{x:0,y:0,rotation:0,duration:1.6,ease:'elastic.out(1,.55)',stagger:.07,delay:.9});
  // reforço: ao rolar a hero, os dentes sobem levemente
  gsap.to(host,{yPercent:30,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
})();

/* ---------- HERO: entrada de texto ---------- */
if(hasG&&!reduce){
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.from('.hero .eyebrow',{y:20,opacity:0,duration:.7})
    .from('.hero .ln>span',{yPercent:115,duration:1.1,stagger:.12},'-=.4')
    .from('.hero .lead,.hero-cta,.hero-badges',{y:26,opacity:0,duration:.8,stagger:.12},'-=.6')
    .fromTo('.lvl .bubble',{x:-72},{x:0,duration:2.2,ease:'elastic.out(1,.35)'},'-=.2');
}

/* ================= SIMULADOR ================= */
(()=>{
  const k=.0004,CX=400,BASE=217,S=1.1;
  const W=[62,50,54,48,46],H=[88,74,82,66,62];
  const mouth=$('#mouth'),gTeeth=$('#teeth'),gLower=$('#lower'),gum=$('#gum'),wire=$('#wire');
  // posições alvo
  const idx=[];for(let i=0;i<10;i++){const kk=i<5?4-i:i-5;idx.push(kk)}
  const T=[];
  let cursorR=CX+2,cursorL=CX-2;
  const xs=new Array(10);
  for(let j=0;j<5;j++){ // direita: j=0 central direita (i=5)
    const w=W[j]*S;xs[5+j]=cursorR+w/2;cursorR+=w+3;
    xs[4-j]=cursorL-w/2;cursorL-=w+3;
  }
  const by=dx=>BASE-k*dx*dx;
  // dentes inferiores (fixos, atrás)
  for(let i=0;i<10;i++){
    const kk=idx[i],w=W[kk]*S*.82,h=58*S,dx=(xs[i]-CX)*.96;
    const g=el('g',{},gLower);
    const cy=BASE-12-k*dx*dx+h/2-10+0;
    const ang=Math.atan(-2*k*dx)*180/Math.PI;
    g.setAttribute('transform',`translate(${CX+dx} ${cy+12}) rotate(${ang})`);
    el('path',{d:toothPath(w,h),fill:'#ece3d4',stroke:'#cdbfa8','stroke-width':2},g);
  }
  // dentes superiores
  for(let i=0;i<10;i++){
    const kk=idx[i],w=W[kk]*S,h=H[kk]*S,dx=xs[i]-CX;
    const cy=by(dx)-h/2,ang=Math.atan(-2*k*dx)*180/Math.PI;
    const g=el('g',{},gTeeth);
    el('path',{d:toothPath(w*1.1,h*1.06),fill:'rgba(190,230,255,.38)',stroke:'#ffffff','stroke-width':3,'stroke-opacity':.9,class:'al',display:'none'},g);
    el('path',{d:toothPath(w,h),fill:'url(#tg)',stroke:'#d9ccb6','stroke-width':2},g);
    el('ellipse',{cx:-w*.2,cy:-h*.1,rx:w*.09,ry:h*.2,fill:'#fff',opacity:.85},g);
    const br=el('g',{class:'br',transform:`translate(0 ${-h*.04})`},g);
    el('rect',{x:-9,y:-8,width:18,height:16,rx:4,fill:'url(#mg)',stroke:'#7d8c97','stroke-width':1.500,class:'brr'},br);
    el('rect',{x:-9,y:-1.500,width:18,height:3,fill:'#53606a',opacity:.55},br);
    T.push({g,x:CX+dx,y:cy,a:ang,h,w,br,al:$('.al',g),brr:$('.brr',g)});
  }
  // gengiva
  (()=>{
    let d='M-20 -20L820 -20',pts=[];
    for(let x=780;x>=20;x-=20){const dx=x-CX;pts.push([x,BASE-k*dx*dx-96*S*.94+12])}
    d+=`L820 ${pts[0][1]}`+pts.map(p=>`L${p[0]} ${p[1]}`).join('')+'L-20 '+pts[pts.length-1][1]+'Z';
    gum.setAttribute('d',d);
  })();

  // casos de partida (esq→dir)
  const CASES=[
    {ox:[12,-8,16,-10,20,-24,8,-16,10,-8],oy:[8,-4,-34,16,10,-14,20,-38,4,8],or:[14,-12,-20,26,-16,18,-30,22,-10,12],d:[.0,.1,.25,.05,.3,.15,.3,.1,.2,.05]},
    {ox:[-40,-30,-24,-16,-9,9,16,24,30,40],oy:[0,2,-2,0,3,3,0,-2,2,0],or:[-5,4,-4,5,-3,3,-5,4,-4,5],d:[.3,.2,.15,.1,0,0,.1,.15,.2,.3]},
    {ox:[0,6,-8,10,-16,18,-10,8,-4,0],oy:[0,8,-12,20,-6,10,-8,16,-10,2],or:[6,-8,12,-20,10,-10,18,-12,8,-6],d:[.1,.0,.2,.1,.3,.05,.25,.0,.15,.1]},
  ];
  let ci=0,mode='metal',cur=0,target=0,raf=0,playing=false;

  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const PH=[[0,'Ponto de partida: é daqui que a gente começa.'],[.12,'Primeiros meses: os fios mais finos começam a destravar os dentes.'],[.35,'O apinhamento vai cedendo: surge espaço e os giros diminuem.'],[.62,'Meio do caminho: a arcada ganha forma e a linha do sorriso aparece.'],[.9,'Fase de acabamento: ajustes finos de altura e de mordida.'],[1,'Sorriso alinhado! Agora entra a contenção para manter o resultado.']];

  function render(p){
    const C=CASES[ci],pts=[];
    T.forEach((t,i)=>{
      const e=ease(Math.min(1,Math.max(0,(p-C.d[i]*.55)/(1-.55*.3))));
      const f=1-e;
      const x=t.x+C.ox[i]*f,y=t.y+C.oy[i]*f,a=t.a+C.or[i]*f;
      t.g.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(2)})`);
      pts.push([x,y-t.h*.04]);
    });
    // fio
    let d=`M${pts[0][0]-30} ${pts[0][1]+4}L${pts[0][0]} ${pts[0][1]}`;
    for(let i=1;i<pts.length;i++){const mx=(pts[i-1][0]+pts[i][0])/2,my=(pts[i-1][1]+pts[i][1])/2;d+=`Q${pts[i-1][0]} ${pts[i-1][1]} ${mx} ${my}`}
    const L=pts[pts.length-1];d+=`T${L[0]} ${L[1]}L${L[0]+30} ${L[1]+4}`;
    wire.setAttribute('d',d);
    const months=Math.round(p*18),pct=Math.round(p*100);
    $('#monthBig').textContent=months;
    $('#pct').textContent=pct+'%';
    $('#barfill').style.width=pct+'%';
    let ph=PH[0][1];PH.forEach(([th,tx])=>{if(p>=th)ph=tx});
    $('#phase').textContent=ph;
  }
  function loop(){
    const diff=target-cur;
    if(Math.abs(diff)<.0008){cur=target;render(cur);raf=0;return}
    cur+=diff*(reduce?1:.14);render(cur);raf=requestAnimationFrame(loop);
  }
  const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
  const tr=$('#tr');
  const setTr=v=>{tr.value=v;tr.style.setProperty('--p',v+'%');tr.setAttribute('aria-valuetext',`Mês ${Math.round(v/100*18)} de 18`);target=v/100;kick()};
  tr.addEventListener('input',()=>{stop();setTr(+tr.value)});
  // modos
  function applyMode(){
    const al=mode==='aligner';
    T.forEach(t=>{t.al.setAttribute('display',al?'inline':'none');t.br.setAttribute('display',al?'none':'inline');
      t.brr.setAttribute('fill',mode==='ceramic'?'url(#cg)':'url(#mg)');t.brr.setAttribute('stroke',mode==='ceramic'?'#c3d3dc':'#7d8c97')});
    wire.setAttribute('display',al?'none':'inline');
    wire.setAttribute('stroke',mode==='ceramic'?'#e3ebef':'#bcc7cf');
    wire.setAttribute('stroke-width',mode==='ceramic'?'2.5':'3.5');
  }
  $$('input[name=caso]').forEach(r=>r.addEventListener('change',()=>{ci=+r.value;render(cur)}));
  $$('input[name=app]').forEach(r=>r.addEventListener('change',()=>{mode=r.value;applyMode()}));
  // reproduzir
  const play=$('#play');let t0=0,from=0;
  function stop(){playing=false;play.textContent='▶ Reproduzir';play.setAttribute('aria-label','Reproduzir a animação do tratamento')}
  function step(ts){
    if(!playing)return;
    if(!t0)t0=ts;
    const q=Math.min(1,(ts-t0)/6500);
    setTr(Math.round((from+(100-from)*q)*10)/10);
    if(q<1)requestAnimationFrame(step);else stop();
  }
  play.addEventListener('click',()=>{
    if(playing){stop();return}
    if(reduce){setTr(+tr.value>=100?0:100);return}
    from=+tr.value>=100?0:+tr.value;if(from===0)setTr(0);
    playing=true;t0=0;play.textContent='❚❚ Pausar';play.setAttribute('aria-label','Pausar a animação');requestAnimationFrame(step);
  });
  applyMode();render(0);tr.style.setProperty('--p','0%');
  // demonstração ao entrar na tela
  if(hasG&&!reduce){
    ScrollTrigger.create({trigger:'#simulador',start:'top 55%',once:true,onEnter:()=>{
      const o={v:0};gsap.to(o,{v:34,duration:2.2,ease:'power2.inOut',onUpdate:()=>{if(!playing&&+tr.value===0||o.v<34&&!playing&&+tr.value<=o.v+1)setTr(Math.round(o.v))},delay:.3,onComplete:()=>{}});
    }});
  }
})();

/* ================= ILUSTRAÇÕES DOS CARDS ================= */
(()=>{
  function row(g,n,o){
    const cx=160,w=o.w||34,gap=o.gap||3,tot=n*(w+gap);
    const pts=[];
    for(let i=0;i<n;i++){
      const x=cx-tot/2+i*(w+gap)+w/2,dx=x-cx,y=104-.0017*dx*dx*(o.curve||1),a=Math.atan(-2*.0017*dx*(o.curve||1))*180/Math.PI;
      const t=el('g',{transform:`translate(${x} ${y}) rotate(${a})`},g);
      if(o.tray)el('path',{d:toothPath(w*1.14,(o.h||62)*1.1),fill:'rgba(160,215,255,.4)',stroke:'#fff','stroke-width':2.5},t);
      el('path',{d:toothPath(w,o.h||62),fill:'#fff',stroke:'#0c2a3b','stroke-width':2,'stroke-opacity':.55},t);
      if(o.br)el('rect',{x:-6,y:-5,width:12,height:10,rx:3,fill:o.br,stroke:'#0c2a3b','stroke-width':1.500,'stroke-opacity':.6},t);
      pts.push([x,y-2]);
    }
    if(o.wire)el('path',{d:'M'+pts.map(p=>p.join(' ')).join('L'),fill:'none',stroke:o.wire,'stroke-width':o.ww||2.500,'stroke-linecap':'round'},g);
  }
  const a=$('#ill1'),b=$('#ill2'),c=$('#ill3'),d=$('#ill4');
  if(a)row(a,8,{br:'#aab6c0',wire:'#7d8c97'});
  if(b)row(b,8,{br:'rgba(255,255,255,.9)',wire:'rgba(120,140,150,.55)',ww:1.800});
  if(c){row(c,8,{tray:true});el('path',{d:'M50 160c40 26 180 26 220 0',fill:'none',stroke:'#ff6a55','stroke-width':3,'stroke-linecap':'round','stroke-dasharray':'2 9'},c);}
  if(d){row(d,6,{w:36,h:50,curve:1.100});
    el('path',{d:'M104 125q56 18 112 0',fill:'none',stroke:'#0c2a3b','stroke-width':3,'stroke-linecap':'round'},d);
    el('circle',{cx:160,cy:134,r:8,fill:'#ff6a55',stroke:'#0c2a3b','stroke-width':2.500},d);
  }
})();

/* ================= SCROLL ================= */
if(hasG){
  const mm=gsap.matchMedia();
  mm.add('(min-width: 641px)',()=>{
    // jornada: pin + trilho horizontal
    const track=$('#jtrack'),prog=$('#jprog');
    const dist=()=>Math.max(0,track.scrollWidth-window.innerWidth+Math.max(20,(window.innerWidth-1200)/2));
    const steps=$$('.step');
    const tw=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.jor-pin',start:'top top',end:()=>'+='+(dist()+window.innerHeight*.3),pin:true,scrub:reduce?true:.7,invalidateOnRefresh:true,anticipatePin:1,
      onUpdate:s=>{gsap.set(prog,{scaleX:Math.max(.06,s.progress)})}}});
    steps.forEach((s,i)=>{
      gsap.fromTo(s,{rotate:i%2?2.2:-2.2,y:i%2?24:-10},{rotate:0,y:0,ease:'none',scrollTrigger:{trigger:'.jor-pin',start:'top top',end:()=>'+='+dist(),scrub:true}});
    });
    // pilha de cartas
    const cards=$$('.card');
    cards.forEach((c,i)=>{
      const nx=cards[i+1];if(!nx)return;
      gsap.to(c,{scale:.94,y:-10,ease:'none',scrollTrigger:{trigger:nx,start:'top 85%',end:'top 22%',scrub:true}});
    });
    return()=>{};
  });
  // reveals
  const rv=['.sim-copy>*','.apar-head>*','.nums .h-lg','.num','.eq-head>*','.pro','.dep .h-lg','.faq-g>div:first-child>*','details','.cta-in>div>*','.form'];
  $$(rv.join(',')).forEach(e=>e.classList.add('rv'));
  ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.1,overwrite:true})});
  // números
  $$('[data-count]').forEach(n=>{
    const end=+n.dataset.count,suf=n.dataset.suf||'';
    n.textContent='0'+suf;
    ScrollTrigger.create({trigger:n,start:'top 92%',once:true,onEnter:()=>{
      if(reduce){n.textContent=end.toLocaleString('pt-BR')+suf;return}
      const o={v:0};gsap.to(o,{v:end,duration:2,ease:'power2.out',onUpdate:()=>{n.textContent=Math.round(o.v).toLocaleString('pt-BR')+suf}});
    }});
  });
  // dentes dos profissionais: leve parallax
  $$('.pro svg').forEach(s=>gsap.fromTo(s,{yPercent:6},{yPercent:-4,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:true}}));
  window.addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('[data-count]').forEach(n=>{n.textContent=(+n.dataset.count).toLocaleString('pt-BR')+(n.dataset.suf||'')});
}
})();
