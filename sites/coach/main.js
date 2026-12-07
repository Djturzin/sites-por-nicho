(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let lenis=null;

/* ================= DADOS ================= */
const QUESTIONS=[
 {q:'Quando você pensa no próximo ano de vida profissional, o que mais pesa?',o:[
  ['b','Não sei bem qual direção tomar, e isso me trava.'],
  ['c','Sei o que quero, mas me falta organização e consistência.'],
  ['r','Algo precisa mudar: área, rotina ou fase de vida.'],
  ['l','Quero conduzir melhor pessoas, projetos ou um negócio.']]},
 {q:'Em um dia difícil, o que costuma passar pela sua cabeça?',o:[
  ['b','"Será que estou no caminho certo?"'],
  ['c','"Começo muita coisa e termino pouca."'],
  ['r','"Não me reconheço mais nesta rotina."'],
  ['l','"Preciso me comunicar e decidir melhor."']]},
 {q:'Se pudesse pedir uma coisa a um mentor, seria...',o:[
  ['b','Perguntas boas que me ajudem a enxergar o que importa.'],
  ['c','Um plano com prazos e alguém para acompanhar comigo.'],
  ['r','Coragem prática para sair do lugar sem me perder.'],
  ['l','Um espaço seguro para treinar conversas e decisões difíceis.']]},
 {q:'O que você já tentou antes?',o:[
  ['b','Ler, assistir vídeos e conversar com amigos, mas sigo na dúvida.'],
  ['c','Agendas, métodos e aplicativos que duram duas semanas.'],
  ['r','Pensar muito em mudar, sem dar o primeiro passo.'],
  ['l','Cursos de liderança que não encaixaram na minha realidade.']]},
 {q:'Daqui a seis meses, o que seria um bom sinal?',o:[
  ['b','Ter clareza do que quero e do que deixar para trás.'],
  ['c','Uma rotina que sustenta minhas metas sem me esgotar.'],
  ['r','Já estar vivendo a mudança, mesmo que aos poucos.'],
  ['l','Ser mais confiante e ser percebido como alguém que guia.']]}
];
const PROFILES={
 b:{name:'Bússola',color:'#DE5B33',desc:'Você está num momento de buscar direção. Tem repertório e vontade, mas o excesso de caminhos possíveis embaralha a escolha. O que mais ajuda agora é clareza de valores e pequenos testes de realidade.',tags:['Clareza','Valores','Experimentos curtos'],
  note:'Para quem precisa enxergar a direção antes de acelerar.',
  stops:[
   ['Semanas 1-2','Escutar o que está barulhento','Mapeamos valores, energia e o que vem dos outros. Você separa o que é desejo seu do que é "deveria".','Prática: diário de energia de 7 dias.'],
   ['Semanas 3-4','Nomear três direções','Em vez de uma resposta única, escolhemos três hipóteses honestas para explorar, cada uma em uma frase.','Prática: conversar com 2 pessoas de cada direção.'],
   ['Semanas 5-6','Testar em pequeno','Montamos experimentos de baixo risco: um projeto curto, uma aula, um dia de observação.','Prática: um experimento por hipótese.'],
   ['Semanas 7-9','Ler os sinais','Olhamos o que deu energia, o que cansou e o que surpreendeu. Os dados trazem mais clareza que a ansiedade.','Prática: registro semanal de 10 minutos.'],
   ['Semanas 10-12','Escolher a rota','Você decide a direção para os próximos 90 dias, com critérios claros para revisar a escolha.','Entrega: plano de 90 dias em uma página.']]},
 c:{name:'Construção',color:'#2F5A55',desc:'Você sabe para onde quer ir e tem ideias de sobra. O que falta é estrutura para sustentar o ritmo. Seu caminho passa por foco, rotina realista e acompanhamento sem culpa.',tags:['Foco','Rotina realista','Constância'],
  note:'Para quem tem destino e precisa de estrutura para chegar.',
  stops:[
   ['Semanas 1-2','Escolher o que importa','Fazemos um inventário de projetos e metas. Você escolhe poucas prioridades e deixa o resto descansar.','Prática: lista de "agora, depois, não".'],
   ['Semanas 3-4','Desenhar a semana possível','Mapeamos sua energia, seus horários e suas interrupções para criar uma rotina que caiba de verdade.','Prática: semana-modelo testada por 7 dias.'],
   ['Semanas 5-6','Quebrar em passos','Transformamos cada meta em ações de 25 minutos, com critério claro de "feito".','Prática: três entregas pequenas por semana.'],
   ['Semanas 7-9','Ajustar sem culpa','Quando algo falha, olhamos para o desenho, não para o seu caráter. Ajustamos e seguimos.','Prática: revisão de domingo, 15 minutos.'],
   ['Semanas 10-12','Manter o ritmo','Fechamos um sistema que você mantém sozinho, com sinais de alerta e plano para semanas ruins.','Entrega: seu painel de metas em uma página.']]},
 r:{name:'Recomeço',color:'#7B4B8A',desc:'Você está entre duas fases: algo ficou para trás e a próxima ainda não tem forma. Seu caminho pede acolhimento, ponte entre o que você já sabe e o novo, e passos pequenos de transição.',tags:['Transição','Ponte de competências','Passos pequenos'],
  note:'Para quem está atravessando uma mudança de fase ou de área.',
  stops:[
   ['Semanas 1-2','Honrar o que ficou','Olhamos sua história sem pressa: conquistas, perdas e aprendizados que você leva consigo.','Prática: linha do tempo da carreira.'],
   ['Semanas 3-4','Inventariar a bagagem','Listamos competências, relações e vivências que servem para onde você quer ir, inclusive as que você nem contava.','Prática: lista de 10 "forças transferíveis".'],
   ['Semanas 5-6','Construir a ponte','Escolhemos uma ponte concreta entre o antes e o depois: curso curto, projeto paralelo, nova rede de contatos.','Prática: três conversas exploratórias.'],
   ['Semanas 7-9','Dar o primeiro passo visível','Você se apresenta de um jeito novo: perfil, currículo, história pessoal alinhados com a próxima fase.','Prática: ensaiar sua nova apresentação.'],
   ['Semanas 10-12','Atravessar com apoio','Planejamos a transição propriamente dita, com margem de segurança, prazos e rede de apoio.','Entrega: plano de transição de 6 meses.']]},
 l:{name:'Liderança',color:'#B07A12',desc:'Você já influencia pessoas, projetos ou um negócio e quer fazer isso com mais presença. O caminho combina autoconhecimento, comunicação e coragem para decisões difíceis.',tags:['Comunicação','Decisão','Presença'],
  note:'Para quem está assumindo ou ampliando responsabilidade sobre outras pessoas.',
  stops:[
   ['Semanas 1-2','Ver seu estilo','Mapeamos como você lidera hoje: o que funciona, o que cansa e o que o time percebe de você.','Prática: pedir feedback a três pessoas.'],
   ['Semanas 3-4','Treinar conversas difíceis','Ensaiamos feedbacks, negociações e limites. Falar com clareza é uma habilidade treinável.','Prática: roteiro de 1 conversa real por semana.'],
   ['Semanas 5-6','Decidir com critério','Criamos um jeito simples de decidir sob incerteza e de comunicar a decisão sem culpa nem pressa.','Prática: registro de decisões e motivos.'],
   ['Semanas 7-9','Desenvolver o time','Passamos do "eu resolvo" para o "nós conseguimos": delegar, acompanhar e reconhecer.','Prática: um acordo de acompanhamento por pessoa.'],
   ['Semanas 10-12','Sustentar a presença','Cuidamos da sua energia e dos seus limites para liderar sem se esgotar, a longo prazo.','Entrega: seu plano de liderança para 6 meses.']]}
};

/* ================= NAV / SCROLL BASE ================= */
const top=$('#top'),sheet=$('#sheet'),burger=$('#burger');
function toggleSheet(open){
  open=open??!sheet.classList.contains('open');
  sheet.classList.toggle('open',open);sheet.setAttribute('aria-hidden',String(!open));
  burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  document.body.style.overflow=open?'hidden':'';
  if(lenis){open?lenis.stop():lenis.start()}
}
burger.addEventListener('click',()=>toggleSheet());
addEventListener('keydown',e=>{if(e.key==='Escape')toggleSheet(false)});
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h==='#')return e.preventDefault();
  const t=$(h);if(!t)return;e.preventDefault();
  const was=sheet.classList.contains('open');if(was)toggleSheet(false);
  const go=()=>{
    const y=t.getBoundingClientRect().top+scrollY-(h==='#inicio'?0:60);
    lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  };
  was?setTimeout(go,80):go();
}));

/* ================= TRILHA ================= */
const road=$('#road'),stopsEl=$('#stops'),svg=$('#roadSvg');
const pathG=$('#roadGhost'),pathD=$('#roadDrawn'),trav=$('#traveler'),flag=$('#flag');
let current='b',pathLen=0,markers=[];
function renderTrail(id){
  const P=PROFILES[id];current=id;
  document.documentElement.style.setProperty('--pc',P.color);
  $('#trName').textContent=P.name;
  stopsEl.innerHTML=P.stops.map((s,i)=>`<li class="stop"><span class="mk" aria-hidden="true">${i+1}</span><div class="card"><p class="wk">${s[0]}</p><h3>${s[1]}</h3><p>${s[2]}</p><p class="pr">${s[3].replace(/^(Prática|Entrega):/,'<b>$1:</b>')}</p></div></li>`).join('');
  layoutRoad();updateRoad();
}
function layoutRoad(){
  const W=road.clientWidth,H=road.clientHeight,mob=W<=640;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
  const st=$$('.stop',stopsEl);
  markers=st.map((s,i)=>{
    const x=mob?(i%2?40:26):(i%2?W*.3:W*.7);
    const mk=$('.mk',s);mk.style.left=x+'px';
    return {x,y:s.offsetTop+34,el:s};
  });
  const pts=[{x:markers[0].x,y:0},...markers,{x:mob?32:W/2,y:H-34}];
  let d=`M${pts[0].x} ${pts[0].y}`;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a.y+b.y)/2;d+=` C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`}
  pathG.setAttribute('d',d);pathD.setAttribute('d',d);
  pathLen=pathD.getTotalLength();
  pathD.style.strokeDasharray=pathLen;
  flag.style.justifyContent=mob?'flex-start':'center';flag.style.paddingLeft=mob?'66px':'0';
}
function pointAtY(target){
  let lo=0,hi=pathLen;
  for(let i=0;i<22;i++){const m=(lo+hi)/2;pathG.getPointAtLength(m).y<target?lo=m:hi=m}
  return lo;
}
function updateRoad(){
  if(!pathLen)return;
  const rect=road.getBoundingClientRect();
  let ty=innerHeight*.6-rect.top;
  ty=clamp(ty,0,rect.height-34);
  const len=reduce?pathLen:pointAtY(ty);
  const pt=pathG.getPointAtLength(len);
  pathD.style.strokeDashoffset=pathLen-len;
  trav.setAttribute('transform',`translate(${pt.x} ${pt.y})`);
  markers.forEach(m=>m.el.classList.toggle('lit',reduce||pt.y>=m.y-6));
}
$('#trNote').addEventListener('click',()=>{});

/* ================= QUIZ ================= */
const qbody=$('#qbody'),qtitle=$('#qtitle'),qopts=$('#qopts'),qdots=$$('#qdots i'),qcount=$('#qcount');
const qback=$('#qback'),qload=$('#qload'),qres=$('#qres'),needle=$('#needle');
let step=0,answers=[];
function setNeedle(){needle.style.transition=reduce?'none':'transform 1s cubic-bezier(.2,.7,.2,1)';needle.style.transform=`rotate(${answers.length*74+(step?18:0)}deg)`}
function drawQ(){
  const Q=QUESTIONS[step];
  qtitle.textContent=Q.q;
  qopts.innerHTML=Q.o.map((o,i)=>`<button type="button" class="opt${answers[step]===o[0]?' sel':''}" data-p="${o[0]}"><b aria-hidden="true">${'ABCD'[i]}</b><span>${o[1]}</span></button>`).join('');
  qcount.textContent=`Pergunta ${step+1} de 5`;
  qdots.forEach((d,i)=>d.classList.toggle('on',i<=step));
  qback.disabled=step===0;
}
function pick(p){
  answers[step]=p;
  $$('.opt',qopts).forEach(b=>b.classList.toggle('sel',b.dataset.p===p));
  setNeedle();
  const next=()=>{
    if(step<QUESTIONS.length-1){step++;drawQ();qbody.classList.remove('out')}
    else finish();
  };
  if(reduce){next();return}
  setTimeout(()=>{qbody.classList.add('out');setTimeout(next,260)},260);
}
function finish(){
  qbody.classList.remove('out');
  qload.hidden=false;
  setTimeout(()=>{
    const tally={b:0,c:0,r:0,l:0};answers.forEach(a=>tally[a]++);
    const max=Math.max(...Object.values(tally));
    const tied=Object.keys(tally).filter(k=>tally[k]===max);
    const res=tied.includes(answers[0])?answers[0]:tied[0];
    showResult(res);
    try{localStorage.setItem('travessia-perfil',res)}catch(e){}
  },reduce?0:1100);
}
function showResult(id,silent){
  const P=PROFILES[id];
  qload.hidden=true;
  $('#resName').textContent=P.name;$('#resDesc').textContent=P.desc;
  $('#resTags').innerHTML=P.tags.map(t=>`<span>${t}</span>`).join('');
  qres.hidden=false;
  renderTrail(id);
  $('#trNote').innerHTML=`${P.note} <a href="#teste" id="retake">Refazer o teste</a>`;
  const wa=`Olá, Helena! Fiz o teste da Travessia e meu perfil é "${P.name}". Gostaria de conversar sobre a minha trilha.`;
  $('#waBtn').href='https://wa.me/5500000000000?text='+encodeURIComponent(wa);
  $('#waHint').textContent=`Seu perfil (${P.name}) vai junto na mensagem. Resposta em até um dia útil.`;
  if(!silent){qres.focus({preventScroll:true})}
  setTimeout(()=>{layoutRoad();updateRoad();hasG&&ScrollTrigger.refresh()},50);
}
function restart(){
  step=0;answers=[];qres.hidden=true;qload.hidden=true;qbody.classList.remove('out');drawQ();setNeedle();
  qtitle.focus({preventScroll:true});
}
qopts.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b&&qload.hidden&&!qbody.classList.contains('out'))pick(b.dataset.p)});
qback.addEventListener('click',()=>{if(step>0){step--;answers.length=step;drawQ();setNeedle()}});
$('#qredo').addEventListener('click',restart);
document.addEventListener('click',e=>{if(e.target.id==='retake')restart()});
drawQ();setNeedle();
try{const s=localStorage.getItem('travessia-perfil');if(s&&PROFILES[s]){answers=['x'];showResult(s,true)}else renderTrail('b')}catch(e){renderTrail('b')}

/* ================= MANIFESTO (palavras) ================= */
const mt=$('#manifText');
mt.innerHTML=mt.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
const words=$$('.w',mt),manif=$('#manifesto'),topo=$('.topo');
function updateManif(){
  const r=manif.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight),0,1);
  const n=words.length,lit=reduce?n:Math.round(clamp(p*1.25,0,1)*n);
  words.forEach((w,i)=>w.classList.toggle('lit',i<lit));
  if(!reduce)topo.style.transform=`translate(-50%,-50%) rotate(${p*18}deg) scale(${1+p*.25})`;
}

/* ================= SCROLL HANDLER ================= */
const bar=$('#bar'),navLinks=$$('.nav a'),SECS=['metodo','teste','trilha','formatos','relatos'];
let ticking=false;
function onScroll(){
  ticking=false;
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  top.classList.toggle('solid',y>30);
  bar.style.transform=`scaleX(${h>0?y/h:0})`;
  updateManif();updateRoad();
  let cur='';const mid=innerHeight*.45;
  SECS.forEach(id=>{const r=document.getElementById(id).getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)cur=id});
  navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{layoutRoad();onScroll()},120)});
onScroll();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{layoutRoad();onScroll()});
addEventListener('load',()=>{layoutRoad();onScroll()});

/* ================= RELATOS ================= */
const track=$('#rlTrack');
const stepW=()=>($('.note',track).offsetWidth+22);
$('#rlPrev').addEventListener('click',()=>track.scrollBy({left:-stepW(),behavior:reduce?'auto':'smooth'}));
$('#rlNext').addEventListener('click',()=>track.scrollBy({left:stepW(),behavior:reduce?'auto':'smooth'}));

/* ================= CONTADORES ================= */
const nums=$$('.nums b');
function count(b){
  const n=+b.dataset.n,s=b.dataset.s||'';
  if(reduce){b.textContent=n+s;return}
  const t0=performance.now();
  (function f(t){const k=clamp((t-t0)/1500,0,1),e=1-Math.pow(1-k,3);b.textContent=Math.round(n*e)+s;if(k<1)requestAnimationFrame(f)})(t0);
}
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);io.unobserve(e.target)}}),{threshold:.6});
  nums.forEach(n=>io.observe(n));
}else nums.forEach(count);

/* ================= GSAP: ANIMAÇÕES ================= */
if(hasG&&!reduce){
  document.documentElement.classList.add('js');
  ['.metodo .h2','.metodo .eyebrow','.quiz-intro > *','.qcard','.trail-head > *','.trail-end','.fm','.fm-note','.sobre-art','.sobre-txt > *','.rl-head','.faq-grid > div:first-child','.faq-list details','.final-in > *'].forEach(sel=>$$(sel).forEach(el=>el.classList.add('rv')));
  ScrollTrigger.batch('.rv',{start:'top 88%',once:true,onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.09,overwrite:true})});

  // intro do hero
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.from('.h1 .ln > span, .h1 .ln em > span',{yPercent:115,duration:1.1,stagger:.12})
    .from('.hero-in .eyebrow,.lead,.cta-row,.fine',{opacity:0,y:24,duration:.9,stagger:.1},'-=.7')
    .from('#sunG',{y:90,duration:1.8,ease:'power2.out'},0);
  gsap.to('#cl1',{x:60,duration:30,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('#cl2',{x:-50,duration:24,repeat:-1,yoyo:true,ease:'sine.inOut'});

  // hero scrub (sol sobe, colinas deslizam, estrada se desenha)
  const st={trigger:'.hero',start:'top top',end:'bottom bottom',scrub:.6};
  gsap.to('#sunG',{y:-300,scrollTrigger:st});
  gsap.to('#h1',{y:50,scrollTrigger:st});
  gsap.to('#h2',{y:30,scrollTrigger:st});
  gsap.to('#h3',{y:-14,scrollTrigger:st});
  gsap.fromTo('#heroRoad',{strokeDashoffset:0},{strokeDashoffset:-160,ease:'none',scrollTrigger:st});
  gsap.to('.hero-in',{opacity:0,y:-70,ease:'none',scrollTrigger:{trigger:'.hero',start:'45% top',end:'bottom bottom',scrub:true}});
  gsap.to('.scrollcue',{opacity:0,scrollTrigger:{trigger:'.hero',start:'top top',end:'15% top',scrub:true}});

  // cartões empilhados
  const cs=$$('.pc');
  cs.forEach((c,i)=>{
    const nxt=cs[i+1];if(!nxt)return;
    gsap.to(c,{scale:.94,opacity:.82,ease:'none',scrollTrigger:{trigger:nxt,start:'top 75%',end:'top 140px',scrub:true}});
  });
  // arte dos cards
  gsap.from('.pc-art',{rotate:-18,scale:.85,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.stack',start:'top 70%'}});
  ScrollTrigger.refresh();
}
})();
