(()=>{
document.documentElement.classList.add('js');
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/* ---------- dados ---------- */
const L=[
 {c:'en',n:'Inglês',col:'#3d7bff',hero:'Welcome',stamp:'Hi',bub:'How are you?',tr:'We’re happy to welcome you to our home. Make yourself comfortable, the coffee is ready.',tag:'English'},
 {c:'es',n:'Espanhol',col:'#ff5a4e',hero:'Bienvenido',stamp:'Hola',bub:'¿Cómo estás?',tr:'Estamos felices de recibirte en nuestra casa. Ponte cómodo, el café ya está listo.',tag:'Español'},
 {c:'fr',n:'Francês',col:'#8a5cff',hero:'Bienvenue',stamp:'Salut',bub:'Ça va bien ?',tr:'Nous sommes heureux de vous accueillir chez nous. Faites comme chez vous, le café est prêt.',tag:'Français'},
 {c:'it',n:'Italiano',col:'#18b98a',hero:'Benvenuto',stamp:'Ciao',bub:'Come stai?',tr:'Siamo felici di accoglierti a casa nostra. Mettiti comodo, il caffè è pronto.',tag:'Italiano'},
 {c:'de',n:'Alemão',col:'#e8a100',hero:'Willkommen',stamp:'Hallo',bub:'Wie geht’s?',tr:'Wir freuen uns, dich bei uns zu Hause zu begrüßen. Fühl dich wohl, der Kaffee ist fertig.',tag:'Deutsch'},
 {c:'ja',n:'Japonês',col:'#e0407a',hero:'ようこそ',stamp:'やあ',bub:'元気ですか?',tr:'わが家へようこそ。どうぞ楽にしてください、コーヒーの用意ができています。',tag:'日本語'}
];
const W=[
 {pt:'Amizade',w:['Friendship','Amistad','Amitié','Amicizia','Freundschaft','友情'],p:['/ˈfrɛnd.ʃɪp/','/amisˈtad/','/a.mi.tje/','/ami.ˈtʃi.tsja/','/ˈfʁɔʏntʃaft/','yūjō'],tip:'Dica: em alemão, “Freund” é amigo. Quase todo substantivo termina em -schaft quando vira estado ou relação.'},
 {pt:'Viagem',w:['Journey','Viaje','Voyage','Viaggio','Reise','旅'],p:['/ˈdʒɜːr.ni/','/ˈbjaxe/','/vwa.jaʒ/','/ˈvjad.dʒo/','/ˈʁaɪzə/','tabi'],tip:'Dica: “journey” é a jornada em si; “trip” é o passeio curtinho. Em espanhol, o “v” soa quase como “b”.'},
 {pt:'Sorriso',w:['Smile','Sonrisa','Sourire','Sorriso','Lächeln','笑顔'],p:['/smaɪl/','/sonˈri.sa/','/su.ʁiʁ/','/sorˈri.zo/','/ˈlɛçl̩n/','egao'],tip:'Dica: em italiano é idêntico ao português, só que com “r” bem rolado e o “s” de “casa”.'},
 {pt:'Café',w:['Coffee','Café','Café','Caffè','Kaffee','コーヒー'],p:['/ˈkɔː.fi/','/kaˈfe/','/ka.fe/','/kafˈfɛ/','/ˈkafe/','kōhī'],tip:'Dica: em italiano o acento no final importa: caffè (a bebida) soa diferente de cafè (o lugar, em outros idiomas).'},
 {pt:'Esperança',w:['Hope','Esperanza','Espoir','Speranza','Hoffnung','希望'],p:['/hoʊp/','/espeˈɾan.θa/','/ɛs.pwaʁ/','/speˈran.tsa/','/ˈhɔfnʊŋ/','kibō'],tip:'Dica: no espanhol da Espanha, “z” soa como o “th” do inglês; na América Latina, como “s”.'},
 {pt:'Curiosidade',w:['Curiosity','Curiosidad','Curiosité','Curiosità','Neugier','好奇心'],p:['/ˌkjʊr.iˈɑː.sə.ti/','/ku.ɾjo.siˈðað/','/ky.ʁjo.zi.te/','/ku.rjo.siˈta/','/ˈnɔʏ̯ɡiːɐ̯/','kōkishin'],tip:'Dica: em alemão, “Neugier” é “nova + ganância”: a vontade de ver o que é novo. Bonito, né?'},
 {pt:'Conversa',w:['Conversation','Conversación','Conversation','Conversazione','Gespräch','会話'],p:['/ˌkɑːn.vɚˈseɪ.ʃən/','/kombeɾsaˈθjon/','/kɔ̃.vɛʁ.sa.sjɔ̃/','/konver.sat.ˈtsjo.ne/','/ɡəˈʃpʁɛːç/','kaiwa'],tip:'Dica: em francês, a terminação “-tion” é “siõ”, e o “n” só nasaliza a vogal antes dele.'},
 {pt:'Coragem',w:['Courage','Valentía','Courage','Coraggio','Mut','勇気'],p:['/ˈkɜːr.ɪdʒ/','/ba.lenˈti.a/','/ku.ʁaʒ/','/koˈrad.dʒo/','/muːt/','yūki'],tip:'Dica: “courage” vem do latim “cor” (coração). Em francês e inglês as palavras são quase gêmeas.'}
];
const today=new Date();
const dayIdx=Math.floor((Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()))/864e5);

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
const goTo=(h)=>{const el=$(h);if(!el)return;if(lenis)lenis.scrollTo(el,{offset:-60,duration:1.3});else el.scrollIntoView({behavior:reduce?'auto':'smooth'})};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const h=a.getAttribute('href');if(h.length<2)return;
  e.preventDefault();goTo(h);
  $('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
});

/* ---------- menu ---------- */
$('#burger').addEventListener('click',e=>{
  const o=$('#nav').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded',o);
  e.currentTarget.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
});

/* ---------- util: troca de palavra com letras ---------- */
function split(el,text){
  el.textContent='';
  [...text].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch===' '?' ':ch;el.appendChild(s)});
  return $$('.ch',el);
}
function swapText(el,text,lang){
  if(!hasG||reduce){el.textContent=text;if(lang)el.lang=lang;return Promise.resolve()}
  return new Promise(res=>{
    const old=$$('.ch',el);
    const into=()=>{
      if(lang)el.lang=lang;
      const n=split(el,text);
      gsap.from(n,{yPercent:110,rotate:6,opacity:0,duration:.6,stagger:.03,ease:'back.out(1.6)',onComplete:res});
    };
    if(old.length)gsap.to(old,{yPercent:-110,opacity:0,duration:.3,stagger:.015,ease:'power2.in',onComplete:into});
    else into();
  });
}

/* ---------- HERO ---------- */
const hero=$('#inicio'),heroWord=$('#heroWord'),stampBig=$('#stampBig'),heroBubble=$('#heroBubble');
let hi=0,heroTimer=null;
split(heroWord,L[0].hero);
function setHero(i){
  hi=i;const l=L[i];
  hero.dataset.lang=l.c;hero.style.setProperty('--lc',l.col);
  swapText(heroWord,l.hero,l.c);
  stampBig.textContent=l.stamp;heroBubble.textContent=l.bub;
  $$('#langRail button').forEach((b,k)=>b.classList.toggle('on',k===i));
}
function heroLoop(){clearInterval(heroTimer);if(reduce)return;heroTimer=setInterval(()=>setHero((hi+1)%L.length),3200)}
$$('#langRail button').forEach(b=>b.addEventListener('click',()=>{setHero(+b.dataset.i);heroLoop()}));
heroLoop();
document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(heroTimer):heroLoop());

/* ---------- PALAVRA DO DIA ---------- */
const wodCard=$('#wodCard'),wodWord=$('#wodWord');
let wi=dayIdx%W.length,wl=0,paused=reduce,wTimer=null;
$('#wodDate').textContent=today.toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
let progTween=null;
function wodShow(anim=true){
  const w=W[wi],l=L[wl];
  $('#wodPt').textContent=w.pt;
  $('#wodTip').textContent=w.tip;
  wodCard.dataset.lang=l.c;wodCard.style.setProperty('--lc',l.col);
  $('#wodPron').textContent=w.p[wl];
  $('#wodLang').textContent=l.n;
  $$('#wodTabs button').forEach((b,k)=>b.setAttribute('aria-selected',k===wl));
  if(anim)swapText(wodWord,w.w[wl],l.c);else{wodWord.textContent=w.w[wl];wodWord.lang=l.c}
  progress();
}
function progress(){
  const bar=$('#wodProg');
  if(progTween)progTween.kill();
  if(!hasG||paused){bar.style.width=paused?'100%':'0';return}
  gsap.set(bar,{width:'0%'});
  progTween=gsap.to(bar,{width:'100%',duration:4.2,ease:'none',onComplete:()=>{wl=(wl+1)%L.length;wodShow()}});
}
$$('#wodTabs button').forEach(b=>b.addEventListener('click',()=>{wl=+b.dataset.i;paused=true;setPause();wodShow()}));
function setPause(){const p=$('#wodPause');p.setAttribute('aria-pressed',paused);p.textContent=paused?'Retomar troca':'Pausar troca'}
$('#wodPause').addEventListener('click',()=>{paused=!paused;setPause();if(progTween&&paused)progTween.kill();progress()});
$('#wodNext').addEventListener('click',()=>{wi=(wi+1)%W.length;wodShow()});
setPause();wodShow(false);split(wodWord,W[wi].w[wl]);
if(hasG)ScrollTrigger.create({trigger:'#palavra',start:'top bottom',end:'bottom top',onToggle:s=>{if(!progTween)return;(s.isActive&&!paused)?progTween.resume():progTween.pause()}});

/* ---------- ACORDEÃO ---------- */
$$('#acc .row').forEach(r=>{
  const b=$('.row-h',r);
  const open=()=>{$$('#acc .row').forEach(o=>{const on=o===r;o.classList.toggle('on',on);$('.row-h',o).setAttribute('aria-expanded',on)})};
  b.addEventListener('click',open);
  if(matchMedia('(hover:hover)').matches)r.addEventListener('mouseenter',open);
});

/* ---------- QUIZ ---------- */
const Q=[
 {l:'A1',t:'She ___ a teacher at my school.',o:['am','is','are'],a:1},
 {l:'A2',t:'Yesterday I ___ pizza with my friends.',o:['eat','ate','eaten'],a:1},
 {l:'B1',t:'If it rains tomorrow, we ___ at home.',o:['stay','stayed','will stay'],a:2},
 {l:'B2',t:'I wish I ___ more time to travel.',o:['have','had','would have'],a:1},
 {l:'C1',t:'Rarely ___ such dedication in a beginner.',o:['I have seen','have I seen','did I saw'],a:1}
];
const RES={
 A1:['Primeiros passos','Você está no ponto certo para começar do jeito divertido: vocabulário do dia a dia e frases curtinhas desde a primeira aula.'],
 A2:['Já dá pra se virar','Você entende o básico e fala o essencial. Agora é hora de ganhar fluidez e perder o medo do passado e do futuro.'],
 B1:['Conversa de verdade','Você já conversa sobre planos e opiniões. Falta polir as estruturas para soar mais natural e com mais segurança.'],
 B2:['Fluência à vista','Seu inglês trabalha por você. Vale a pena focar em nuances, sotaque e vocabulário profissional.'],
 C1:['Quase nativo(a)','Impressionante! Podemos trabalhar redação, apresentações e preparação para certificados como IELTS e Cambridge.']
};
let qi=0,score=0;
const qBody=$('#qBody');
function setLadder(l){$$('#ladder li').forEach(li=>li.classList.toggle('on',li.dataset.l===l))}
function renderQ(){
  const q=Q[qi];
  $('#qStep').textContent=`Pergunta ${qi+1} de ${Q.length}`;$('#qLevel').textContent=q.l;
  $('#qBar').style.width=(qi/Q.length*100)+'%';setLadder(q.l);
  qBody.innerHTML=`<p class="q-text">${q.t.replace('___','<u>&nbsp;</u>')}</p><div class="q-opts"></div>`;
  const box=$('.q-opts',qBody);
  q.o.forEach((o,k)=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('click',()=>{
    $$('button',box).forEach(x=>x.disabled=true);b.classList.add('sel');if(k===q.a)score++;
    setTimeout(()=>{qi++;qi<Q.length?animQ(renderQ):animQ(renderR)},350);
  });box.appendChild(b)});
}
function animQ(fn){if(!hasG||reduce){fn();return}gsap.to(qBody,{opacity:0,y:-12,duration:.2,onComplete:()=>{fn();gsap.fromTo(qBody,{opacity:0,y:14},{opacity:1,y:0,duration:.35})}})}
function renderR(){
  const lv=['A1','A1','A2','B1','B2','C1'][score];
  $('#qStep').textContent='Resultado';$('#qLevel').textContent=lv;$('#qBar').style.width='100%';setLadder(lv);
  const [h,p]=RES[lv];
  qBody.innerHTML=`<div class="q-res"><div class="big">${lv}</div><h3>${h}</h3><p>${p} (${score} de ${Q.length} acertos. É uma amostra de inglês, a avaliação completa acontece na aula.)</p><div class="row-b2"><a class="btn btn-main" href="#aula" data-lv="${lv}">Marcar aula experimental</a><button type="button" class="btn btn-ghost" id="qAgain">Refazer teste</button></div></div>`;
  $('#qAgain').addEventListener('click',()=>{qi=0;score=0;animQ(renderQ)});
}
renderQ();

/* ---------- TRADUÇÃO ---------- */
const tOut=$('#tradOut'),tPane=$('#tradOutPane');
$$('#tradPick button').forEach(b=>b.addEventListener('click',()=>{
  const l=L[+b.dataset.i];
  $$('#tradPick button').forEach(x=>x.classList.toggle('on',x===b));
  tPane.dataset.lang=l.c;tPane.style.setProperty('--lc',l.col);
  $('#tradTag').textContent=l.tag;tOut.lang=l.c;
  if(hasG&&!reduce){
    const o={n:0},txt=l.tr;
    gsap.to(o,{n:txt.length,duration:Math.min(1.4,txt.length*.018),ease:'none',onUpdate:()=>{tOut.textContent=txt.slice(0,Math.round(o.n))},onComplete:()=>{tOut.textContent=txt}});
  }else tOut.textContent=l.tr;
}));
tPane.style.setProperty('--lc',L[0].col);

/* ---------- AGENDA ---------- */
const TIMES=['09:00','10:30','14:00','15:30','18:30','19:30','20:30'];
let bLang='Inglês',bDay=null,bTime=null;
const daysEl=$('#bkDays'),slotsEl=$('#bkSlots');
const base=new Date();base.setHours(0,0,0,0);
const D=[];for(let i=1;D.length<7;i++){const d=new Date(base);d.setDate(base.getDate()+i);D.push(d)}
D.forEach((d,i)=>{
  const b=document.createElement('button');b.type='button';
  const wd=d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
  b.innerHTML=`<small>${wd}</small><b>${d.getDate()}</b>`;
  b.setAttribute('aria-label',d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}));
  if(d.getDay()===0){b.disabled=true;b.title='Fechado aos domingos'}
  b.addEventListener('click',()=>{bDay=i;bTime=null;$$('button',daysEl).forEach((x,k)=>x.classList.toggle('on',k===i));renderSlots();sum()});
  daysEl.appendChild(b);
});
function taken(i,t){let s=(D[i].getDate()*31+t*17+bLang.length*7)%11;return s<3}
function renderSlots(){
  slotsEl.innerHTML='';
  if(bDay===null){slotsEl.innerHTML='<p style="font-weight:500;opacity:.7">Escolha um dia primeiro.</p>';return}
  const sat=D[bDay].getDay()===6;
  TIMES.forEach((t,k)=>{
    if(sat&&k>3)return;
    const b=document.createElement('button');b.type='button';b.textContent=t;
    if(taken(bDay,k)){b.disabled=true;b.setAttribute('aria-label',t+', indisponível')}
    b.addEventListener('click',()=>{bTime=t;$$('button',slotsEl).forEach(x=>x.classList.toggle('on',x===b));sum()});
    slotsEl.appendChild(b);
  });
}
function sum(msg){
  const s=$('#bkSum');
  if(msg){s.textContent=msg;return}
  if(bDay===null)s.textContent='Escolha um dia e um horário para continuar.';
  else if(!bTime)s.textContent='Agora escolha um horário.';
  else s.textContent=`${bLang} · ${D[bDay].toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})} às ${bTime}`;
}
$$('#bkLang button').forEach(b=>b.addEventListener('click',()=>{bLang=b.dataset.v;$$('#bkLang button').forEach(x=>x.classList.toggle('on',x===b));bTime=null;renderSlots();sum()}));
renderSlots();
document.addEventListener('click',e=>{const a=e.target.closest('[data-lv]');if(a)window._lv=a.dataset.lv});
$('#book').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#bkName').value.trim();
  if(bDay===null||!bTime){sum('Falta escolher dia e horário.');return}
  if(!name){sum('Conta pra gente seu nome :)');$('#bkName').focus();return}
  const when=D[bDay].toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  const lv=window._lv?` Meu nível no teste de inglês deu ${window._lv}.`:'';
  window.open(wa(`Oi, aqui é ${name}! Quero marcar a aula experimental de ${bLang} em ${when}, às ${bTime}.${lv}`),'_blank','noopener');
});
$('#waFoot').href=wa('Oi! Vim pelo site da Papo Aberto e queria saber mais.');

/* ---------- ANIMAÇÕES DE SCROLL ---------- */
if(hasG&&!reduce){
  const rvSel='.h2,.lead,.wod-card,.row,.v,.svc li,.book,.quiz,.pane,.ladder,.faq details,.wod-tip,.ticks';
  const els=$$(rvSel);
  els.forEach(el=>el.setAttribute('data-rv',''));
  ScrollTrigger.batch(els,{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.8,stagger:.08,ease:'power3.out',clearProps:'transform'})});
  setTimeout(()=>els.forEach(el=>{if(getComputedStyle(el).opacity==='0'&&el.getBoundingClientRect().top<innerHeight)gsap.to(el,{opacity:1,y:0,duration:.5})}),1800);

  // entrada do hero
  gsap.from(['.hero .eyebrow','.hero .h1-line','.swap-wrap','.hero .lead','.hero-actions','.lang-rail'],{y:36,opacity:0,duration:.9,stagger:.09,ease:'power3.out',delay:.1});
  gsap.from('.stamp',{scale:.6,rotate:-40,opacity:0,duration:1.2,ease:'back.out(1.4)',delay:.3});
  gsap.from('.bubble',{scale:0,duration:.6,stagger:.15,ease:'back.out(2)',delay:.9});
  // blob parallax
  gsap.to('.hero-blob',{yPercent:25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // cartas empilhadas
  const cards=$$('.card');
  cards.forEach((c,i)=>{
    if(i===cards.length-1)return;
    gsap.to(c,{scale:.94,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 75%',end:'top '+(88+(i+1)*20+30)+'px',scrub:true}});
  });
}
window.addEventListener('load',()=>hasG&&ScrollTrigger.refresh());
})();
