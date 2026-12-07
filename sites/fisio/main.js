(()=>{
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const desk=matchMedia('(min-width:901px)');
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);

/* ================= dados: regiões ================= */
const REG=[
 {id:'cervical',n:'Cervical',sub:'pescoço e nuca',time:'6 a 10 sessões',
  sym:'Rigidez ao acordar, dor que sobe para a cabeça, formigamento no braço, tensão depois de horas no computador ou no celular.',
  how:['Terapia manual suave para soltar a musculatura profunda do pescoço','Reeducação do apoio das escápulas e da postura da cabeça','Ajuste ergonômico da sua mesa, tela e travesseiro'],
  ex:[['Queixo para dentro','3 × 10','Deitado, deslize a cabeça para trás sem levantar a nuca.'],['Rotação lenta','2 × 8 cada lado','Gire até onde é confortável e volte respirando.'],['Alongar trapézio','3 × 30 s','Mão na lateral da cabeça, sem puxar.']]},
 {id:'ombro',n:'Ombro',sub:'manguito e escápula',time:'8 a 12 sessões',
  sym:'Dor ao levantar o braço, ao dormir de lado ou ao pentear o cabelo. Estalos, perda de força, travamentos depois de esforço repetido.',
  how:['Mobilização articular para devolver amplitude sem forçar','Fortalecimento do manguito rotador e do serrátil','Treino do gesto do dia a dia: alcançar, carregar, empurrar'],
  ex:[['Rotação com faixa','3 × 12','Cotovelo colado ao corpo, gire para fora devagar.'],['Parede com anjo','2 × 10','Costas na parede, deslize os braços para cima.'],['Remada baixa','3 × 12','Puxe com as escápulas antes dos braços.']]},
 {id:'lombar',n:'Coluna lombar',sub:'a clássica dor nas costas',time:'8 a 14 sessões',
  sym:'Dor ao levantar da cadeira, ao calçar o sapato ou depois de ficar sentado. Rigidez matinal, dor que irradia para a perna.',
  how:['Educação em dor: entender o que pode e o que não pode, sem medo','Controle do core com pilates clínico e respiração','Progressão de carga para voltar a levantar peso com segurança'],
  ex:[['Gato e vaca','2 × 10','Mobilize a coluna vértebra por vértebra, no ritmo da respiração.'],['Ponte de glúteo','3 × 12','Suba pressionando os pés, sem arquear a lombar.'],['Quatro apoios alternado','3 × 8','Braço e perna opostos, tronco parado.']]},
 {id:'quadril',n:'Quadril',sub:'glúteos e virilha',time:'8 a 12 sessões',
  sym:'Dor na virilha ou na lateral, incômodo ao sentar cruzando as pernas, claudicação depois de caminhar, bursite e impacto femoroacetabular.',
  how:['Mobilidade controlada da articulação e do tecido mole ao redor','Fortalecimento de glúteo médio e rotadores','Treino de marcha e de transferência: sentar, levantar, subir degrau'],
  ex:[['Concha com faixa','3 × 15','Quadril empilhado, abra o joelho sem girar a pelve.'],['Elevação lateral','3 × 12','Perna alinhada ao tronco, subida curta.'],['Agachamento na cadeira','3 × 10','Sente e levante com controle.']]},
 {id:'joelho',n:'Joelho',sub:'patela, menisco, ligamentos',time:'10 a 14 sessões',
  sym:'Dor ao descer escada, ao agachar ou depois de correr. Sensação de falseio, inchaço, estalos, pós-operatório de ligamento.',
  how:['Controle de inchaço e dor nas primeiras semanas','Fortalecimento progressivo de quadríceps e posterior','Retorno ao esporte com testes de salto e de força antes da alta'],
  ex:[['Extensão com isometria','4 × 30 s','Sentado, estenda o joelho e segure a contração.'],['Agachamento na caixa','3 × 12','Joelho acompanha a linha do segundo dedo.'],['Degrau lateral','3 × 10','Desça devagar, sem deixar o joelho cair para dentro.']]},
 {id:'tornozelo',n:'Tornozelo e pé',sub:'entorse, fascite, equilíbrio',time:'6 a 10 sessões',
  sym:'Entorses que repetem, dor no calcanhar ao dar os primeiros passos, tendão de Aquiles dolorido, instabilidade ao caminhar em terreno irregular.',
  how:['Mobilização da articulação e do tecido da planta do pé','Treino proprioceptivo em superfícies instáveis','Fortalecimento de panturrilha e músculos intrínsecos do pé'],
  ex:[['Elevação de calcanhares','3 × 15','Suba em dois apoios e desça em três segundos.'],['Equilíbrio unipodal','3 × 40 s','Olhos abertos, depois fechados.'],['Toalha com os dedos','2 × 12','Puxe a toalha sob o pé usando os dedos.']]}
];
const regId=id=>REG.findIndex(r=>r.id===id);

/* ================= coluna do hero ================= */
const spineSvg=$('#spine');
const vert=[];
if(spineSvg){
  const N=24,cx=180;let html='<path id="cordPath" d="" fill="none" stroke="#10302f" stroke-opacity=".18" stroke-width="2" stroke-dasharray="3 6"/>';
  for(let i=0;i<N;i++){
    const t=i/(N-1);
    const sec=i<7?'c':i<19?'t':'l';
    const w=i<7?26+i*1.5:i<19?36+(i-7)*1.2:56+(i-19)*3;
    const h=i<7?16:i<19?19:24;
    const col=sec==='c'?'#1c6a66':sec==='t'?'#10302f':'#ee6a4b';
    html+=`<g class="vb" data-i="${i}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2.4}" fill="${col}"/><rect x="${-w/2+4}" y="${-h/2+3}" width="${w-8}" height="3" rx="1.5" fill="#efe9dd" opacity=".35"/>${i%2===0?`<path d="M${w/2-2} 0h${14+(i<19?6:0)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`:''}</g>`;
    vert.push({t,sec});
  }
  html+='<g id="sacr"><path d="M-26 0h52l-10 44h-32z" fill="#1c6a66"/><path d="M-6 44l6 22 6-22z" fill="#1c6a66"/></g>';
  spineSvg.innerHTML=html;
}
const vbs=$$('.vb',spineSvg||document.createElement('div'));
function spineFrame(time,mx){
  const N=vbs.length;
  vbs.forEach((g,i)=>{
    const t=i/(N-1);
    const y=40+t*410;
    const curve=Math.sin(t*Math.PI*2.2+.4)*34+Math.sin(time*1.1+t*5)*9*(reduce?0:1)+mx*18*(t-.3);
    const rot=Math.cos(t*Math.PI*2.2+.4)*10+Math.cos(time*1.1+t*5)*4*(reduce?0:1);
    g.setAttribute('transform',`translate(${180+curve} ${y}) rotate(${rot})`);
  });
  const sac=$('#sacr');
  if(sac){const t=1,curve=Math.sin(t*Math.PI*2.2+.4)*34+Math.sin(time*1.1+5)*9*(reduce?0:1)+mx*18*(.7);sac.setAttribute('transform',`translate(${180+curve} ${470})`)}
}
if(vbs.length){spineFrame(0,0)}
let mxT=0,mx=0;
if(vbs.length&&!reduce){
  addEventListener('pointermove',e=>{mxT=(e.clientX/innerWidth-.5)*2},{passive:true});
  const tick=t=>{mx+=(mxT-mx)*.05;if(heroVisible)spineFrame(t/1000,mx);requestAnimationFrame(tick)};
  var heroVisible=true;
  requestAnimationFrame(tick);
}

/* ================= Lenis + GSAP ================= */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({duration:1.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
const go=(target,off=0)=>{
  const el=typeof target==='string'?$(target):target;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.3});else{window.scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:reduce?'auto':'smooth'})}
};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const el=$(id);if(!el)return;e.preventDefault();closeSheet();
  if(id==='#mapa'){go(el,desk.matches?4:-20)}
  else if(id==='#agendar'||id==='#inicio'){go(el,0)}
  else go(el,-10);
  history.replaceState(null,'',id);
}));

/* menu móvel */
const burger=$('#burger'),sheet=$('#sheet');
function closeSheet(){burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');sheet.classList.remove('open');sheet.setAttribute('aria-hidden','true');lenis&&lenis.start()}
burger.addEventListener('click',()=>{
  const o=burger.getAttribute('aria-expanded')==='true';
  if(o)return closeSheet();
  burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Fechar menu');sheet.classList.add('open');sheet.setAttribute('aria-hidden','false');lenis&&lenis.stop();
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

/* ================= mapa do corpo ================= */
const chips=$('#chips'),panel=$('#panel'),body=$('#body'),fig=$('#bodyFig');
chips.innerHTML=REG.map((r,i)=>`<button type="button" class="chip" data-r="${r.id}" aria-pressed="false"><i>0${i+1}</i>${r.n}</button>`).join('');
let cur=-1,fromScroll=true;
function render(i,anim=true){
  const r=REG[i];
  panel.innerHTML=`
   <div class="p-top"><span class="p-num">REGIÃO 0${i+1} / 0${REG.length}</span><span class="p-time">≈ ${r.time}</span></div>
   <h3>${r.n}<em>${r.sub}</em></h3>
   <div><h4>Quando procurar</h4><p class="sym">${r.sym}</p></div>
   <div><h4>Como tratamos</h4><ul class="how">${r.how.map(h=>`<li>${h}</li>`).join('')}</ul></div>
   <div><h4>Exercícios de casa</h4><div class="exs">${r.ex.map(e=>`<div class="ex"><b>${e[0]}</b><span>${e[1]}</span><small>${e[2]}</small></div>`).join('')}</div></div>
   <div class="p-cta"><a class="btn btn-coral btn-sm" href="#agendar" data-pick="${r.id}">Agendar avaliação · ${r.n}</a></div>`;
  $('.p-cta a',panel).addEventListener('click',()=>{const s=$('#fReg');if(s)s.value=r.id});
  if(anim&&hasG&&!reduce){
    gsap.from(panel.children,{y:18,opacity:0,duration:.55,stagger:.06,ease:'power3.out',clearProps:'all'});
  }
}
function setReg(i,fromS){
  if(i===cur)return;cur=i;
  $$('.chip',chips).forEach((c,k)=>c.setAttribute('aria-pressed',k===i));
  $$('.reg',body).forEach(g=>g.classList.toggle('on',g.dataset.r===REG[i].id));
  render(i,true);
  const f=$('#railFill'),n=$('#railNum');
  if(f)f.style.width=((i+1)/REG.length*100)+'%';
  if(n)n.textContent=`0${i+1} / 0${REG.length}`;
}
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)setReg(regId(b.dataset.r))});
$$('.reg',body).forEach(g=>g.addEventListener('click',()=>setReg(regId(g.dataset.r))));
$$('.layer-sw button').forEach(b=>b.addEventListener('click',()=>{
  fig.dataset.layer=b.dataset.layer;$$('.layer-sw button').forEach(x=>x.setAttribute('aria-pressed',x===b));
}));
setReg(2);cur=2;
/* passos controlados pelo scroll (só desktop) */
if(hasG&&!reduce){
  let last=-1;
  ScrollTrigger.create({trigger:'#mapa',start:'top top',end:'bottom bottom',onUpdate:self=>{
    if(!desk.matches)return;
    const idx=Math.min(REG.length-1,Math.max(0,Math.floor(self.progress*REG.length*.999)));
    if(idx!==last){last=idx;setReg(idx)}
  },onLeaveBack:()=>{last=-1}});
}

/* ================= grade de pilates ================= */
const TYPES={
 mat:{n:'Mat clássico',c:'#1c6a66',d:'Exercícios no solo com o peso do corpo. Ótimo para começar e para ganhar consciência corporal.'},
 ref:{n:'Reformer',c:'#ee6a4b',d:'Aparelho com molas e carrinho deslizante, que apoia ou desafia o movimento conforme a carga.'},
 clin:{n:'Pilates clínico',c:'#f2b84b',d:'Turma com foco em reabilitação, conduzida por fisioterapeuta. Indicado para dor lombar, cervical e pós-operatório.'},
 ges:{n:'Gestantes',c:'#b98ad1',d:'Aula adaptada a cada trimestre: respiração, assoalho pélvico, mobilidade e conforto.'},
 mad:{n:'Maturidade 60+',c:'#6fa86a',d:'Equilíbrio, força e autonomia, com ritmo calmo e muito cuidado com as quedas.'}
};
const DAYS=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const CL=[
 [['07:00','ref',2],['09:00','clin',4],['12:15','mat',3],['18:30','ref',0],['19:30','mat',5]],
 [['08:00','mad',3],['10:00','ges',2],['17:30','clin',1],['18:30','mat',4],['19:30','ref',2]],
 [['07:00','mat',4],['09:00','ref',0],['12:15','clin',3],['18:30','ges',2],['19:30','ref',1]],
 [['08:00','clin',5],['10:00','mad',2],['17:30','ref',3],['18:30','mat',0],['19:30','clin',4]],
 [['07:00','ref',1],['09:00','mat',5],['12:15','mad',4],['18:00','clin',3]],
 [['08:30','mat',4],['09:30','ref',2],['10:30','ges',3],['11:00','clin',0]]
];
const filtersEl=$('#filters'),gridEl=$('#grid'),pickEl=$('#pick'),dayTabs=$('#dayTabs');
let flt='all',day=0,sel=null;
filtersEl.innerHTML=`<button type="button" class="f" data-t="all" aria-pressed="true">Todas</button>`+Object.entries(TYPES).map(([k,v])=>`<button type="button" class="f" data-t="${k}" aria-pressed="false" style="--c:${v.c}"><i></i>${v.n}</button>`).join('');
dayTabs.innerHTML=DAYS.map((d,i)=>`<button type="button" class="dt" data-d="${i}" aria-pressed="${i===0}">${d.slice(0,3)}</button>`).join('');
gridEl.innerHTML=DAYS.map((d,di)=>`<div class="col${di===0?' on':''}" data-d="${di}"><h4>${d}</h4>${CL[di].map((s,si)=>{const t=TYPES[s[1]];return`<button type="button" class="slot${s[2]===0?' full':''}" data-d="${di}" data-s="${si}" data-t="${s[1]}" style="--c:${t.c}"><span class="tm">${s[0]}</span><b>${t.n}</b><small>${s[2]===0?'turma cheia · lista de espera':s[2]+(s[2]===1?' vaga':' vagas')}</small></button>`}).join('')}</div>`).join('');
function applyFilter(){
  $$('.slot',gridEl).forEach(s=>s.classList.toggle('dim',flt!=='all'&&s.dataset.t!==flt));
}
function renderPick(){
  if(!sel){pickEl.innerHTML=`<div><b>Toque em um horário</b><p>Mostramos o tipo de aula e você pede sua aula experimental pelo WhatsApp.</p></div>`;return}
  const s=CL[sel[0]][sel[1]],t=TYPES[s[1]];
  const msg=`Olá! Quero reservar uma aula experimental de ${t.n} na ${DAYS[sel[0]].toLowerCase()}, às ${s[0]}.`;
  pickEl.innerHTML=`<div><b>${t.n} · ${DAYS[sel[0]]}, ${s[0]}</b><p>${t.d}</p></div><a class="btn btn-ink" target="_blank" rel="noopener" href="${wa(msg)}">${s[2]===0?'Entrar na lista de espera':'Reservar aula experimental'} <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
}
filtersEl.addEventListener('click',e=>{const b=e.target.closest('.f');if(!b)return;flt=b.dataset.t;$$('.f',filtersEl).forEach(x=>x.setAttribute('aria-pressed',x===b));applyFilter()});
dayTabs.addEventListener('click',e=>{const b=e.target.closest('.dt');if(!b)return;day=+b.dataset.d;$$('.dt',dayTabs).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.col',gridEl).forEach(c=>c.classList.toggle('on',+c.dataset.d===day))});
gridEl.addEventListener('click',e=>{
  const b=e.target.closest('.slot');if(!b)return;
  $$('.slot',gridEl).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
  sel=[+b.dataset.d,+b.dataset.s];renderPick();
  if(hasG&&!reduce)gsap.fromTo(pickEl,{scale:.98},{scale:1,duration:.5,ease:'back.out(2)'});
});
renderPick();

/* ================= depoimentos ================= */
const track=$('#track');
const step=()=>{const q=$('.quote',track);return q?q.getBoundingClientRect().width+18:360};
$('#prev').addEventListener('click',()=>track.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'}));
$('#next').addEventListener('click',()=>track.scrollBy({left:step(),behavior:reduce?'auto':'smooth'}));
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight')track.scrollBy({left:step()});if(e.key==='ArrowLeft')track.scrollBy({left:-step()})});
/* arrastar com o mouse */
(()=>{let d=false,x0=0,s0=0;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=true;x0=e.clientX;s0=track.scrollLeft;track.style.scrollSnapType='none'});
 addEventListener('pointermove',e=>{if(d)track.scrollLeft=s0-(e.clientX-x0)});
 addEventListener('pointerup',()=>{if(d){d=false;track.style.scrollSnapType=''}});
})();

/* ================= formulário ================= */
const fReg=$('#fReg');
fReg.innerHTML=REG.map(r=>`<option value="${r.id}">${r.n}</option>`).join('')+'<option value="outra">Outra região / não sei</option><option value="pilates">Quero começar no pilates</option>';
fReg.value='lombar';
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('#fNome').value.trim();const hint=$('#hint');
  if(!nome){hint.textContent='Diga seu nome para a gente saber com quem está falando.';$('#fNome').focus();return}
  const r=fReg.options[fReg.selectedIndex].text,p=$('#fPer').value,m=$('#fMsg').value.trim();
  const msg=`Olá! Sou ${nome}. Quero agendar uma avaliação. Região: ${r}. Melhor período: ${p}.${m?' '+m:''}`;
  hint.textContent='Abrindo o WhatsApp…';
  window.open(wa(msg),'_blank','noopener');
});
const fab=$('#waFab'),ft=$('#waFloat');if(fab)fab.href=wa('Olá! Vim pelo site e gostaria de saber mais.');if(ft)ft.href=wa('Olá! Vim pelo site e gostaria de saber mais.');

/* ================= animações de scroll ================= */
if(hasG&&!reduce){
  /* hero: entrada */
  gsap.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,ease:'power4.out',stagger:.12,delay:.15});
  gsap.from('.hero .eyebrow,.hero .lead,.hero .cta-row,.hero .facts',{y:24,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.5,clearProps:'all'});
  gsap.from('.blueprint',{scale:.9,opacity:0,duration:1.2,ease:'power3.out',delay:.3,clearProps:'all'});
  gsap.from('.tag',{scale:.6,opacity:0,duration:.6,stagger:.12,delay:1,ease:'back.out(2)',clearProps:'all'});
  /* contadores */
  $$('[data-count]').forEach(el=>{
    const end=+el.dataset.count,o={v:0};
    gsap.to(o,{v:end,duration:2,delay:.9,ease:'power2.out',onUpdate:()=>{el.textContent=Math.round(o.v).toLocaleString('pt-BR')}});
  });
  /* hero recua enquanto a próxima seção sobe */
  gsap.to('#heroIn',{scale:.92,opacity:.25,y:-30,ease:'none',scrollTrigger:{trigger:'#mapa',start:'top bottom',end:'top top',scrub:true}});
  ScrollTrigger.create({trigger:'#mapa',start:'top bottom',onToggle:s=>{}});
  /* barra de progresso */
  gsap.to('#bar',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
  /* nav ativa */
  $$('.nav a').forEach(a=>{
    const t=$('#'+a.dataset.sec);if(!t)return;
    ScrollTrigger.create({trigger:t,start:'top 55%',end:'bottom 55%',onToggle:s=>a.classList.toggle('on',s.isActive)});
  });
  /* cartas do método: afundam levemente ao serem cobertas */
  const cards=$$('.card');
  cards.forEach((c,i)=>{
    if(i===cards.length-1)return;
    gsap.to(c,{scale:.95,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 85%',end:'top 25%',scrub:true,invalidateOnRefresh:true,onLeave:()=>{},matchMedia:undefined}});
  });
  gsap.from('.method-intro > *',{y:40,opacity:0,duration:.9,stagger:.12,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'.method-intro',start:'top 85%',once:true}});
  /* respire: escala do orbe e palavra seguem o scroll */
  const orb=$('#orb'),word=$('#brWord');
  let lastW='';
  ScrollTrigger.create({trigger:'#respire',start:'top top',end:'bottom bottom',scrub:true,onUpdate:self=>{
    const p=self.progress*2.0;const f=p-Math.floor(p);
    let s,w;
    if(f<.4){s=.55+(f/.4)*.75;w='Inspire'}else if(f<.5){s=1.3;w='Segure'}else{s=1.3-((f-.5)/.5)*.75;w='Expire'}
    gsap.set(orb,{scale:s});
    if(w!==lastW){lastW=w;word.textContent=w}
  }});
  gsap.set(orb,{scale:.55});
  /* revelações genéricas */
  const rv=['.cl-head > *','.filters','.grid .col','.pick','.tm-head > *','.person','.st-top > *','.quote','.fq-wrap h2','details','.bk-txt > *','.form'];
  rv.forEach(sel=>{
    const els=$$(sel);if(!els.length)return;
    ScrollTrigger.batch(els,{start:'top 90%',once:true,onEnter:b=>gsap.fromTo(b,{y:36,opacity:0},{y:0,opacity:1,duration:.8,stagger:.08,ease:'power3.out',clearProps:'transform,opacity'})});
  });
  /* título do mapa */
  gsap.from('.map-head > *',{y:20,opacity:0,duration:.8,stagger:.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#mapa',start:'top 70%',once:true}});
  /* fab some no topo */
  gsap.set('#waFab',{autoAlpha:0});
  ScrollTrigger.create({start:300,end:'max',onToggle:s=>gsap.to('#waFab',{autoAlpha:s.isActive?1:0,duration:.3})});
}else{
  $$('.nav a').forEach(a=>{const t=$('#'+a.dataset.sec);if(t&&'IntersectionObserver' in window)new IntersectionObserver(en=>en.forEach(x=>a.classList.toggle('on',x.isIntersecting)),{rootMargin:'-45% 0px -50% 0px'}).observe(t)});
}
addEventListener('load',()=>{hasG&&ScrollTrigger.refresh();if(location.hash&&$(location.hash))setTimeout(()=>go(location.hash,0),200)});
})();
