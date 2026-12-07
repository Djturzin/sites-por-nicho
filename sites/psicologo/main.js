(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);

/* ---------- NAV / SCROLL ---------- */
const top=$('#top'),sheet=$('#sheet'),burger=$('#burger');
let lenis=null;
function toggleSheet(open){
  open=open??!sheet.classList.contains('open');
  sheet.classList.toggle('open',open);
  sheet.setAttribute('aria-hidden',String(!open));
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  top.classList.toggle('menu-open',open);
  document.body.style.overflow=open?'hidden':'';
  if(lenis)open?lenis.stop():lenis.start();
}
burger.addEventListener('click',()=>toggleSheet());
addEventListener('keydown',e=>{if(e.key==='Escape')toggleSheet(false)});
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');
  if(h==='#')return e.preventDefault();
  const t=$(h);if(!t)return;
  e.preventDefault();
  const was=sheet.classList.contains('open');
  if(was)toggleSheet(false);
  const go=()=>{
    const y=t.getBoundingClientRect().top+scrollY-(h==='#inicio'?0:10);
    lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  };
  was?setTimeout(go,60):go();
}));
function onScroll(){top.classList.toggle('solid',scrollY>40)}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- BREATHING WORD ---------- */
const bw=$('#breathWord');
if(bw&&!reduce){
  let inhale=true;
  const tick=()=>{bw.style.opacity=0;setTimeout(()=>{bw.textContent=inhale?'Inspire':'Expire';bw.style.opacity=1;inhale=!inhale},350)};
  setTimeout(()=>{tick();setInterval(tick,4000)},400);
}

/* ---------- QUIZ ---------- */
const QS=[
  {t:'Qual destas frases se parece mais com o seu momento?',o:[
    ['🌀','Minha cabeça não desliga. Vivo em alerta ou preocupada(o).',{ans:2}],
    ['🌧️','Perdi alguém ou algo importante e está difícil seguir.',{luto:2}],
    ['🤝','Uma relação (casal, família) está pesando em mim.',{rel:2}],
    ['🌱','Estou razoavelmente bem, mas quero me entender melhor.',{auto:2}]]},
  {t:'O quanto isso tem pesado no seu dia a dia?',o:[
    ['🍃','Quase nada. Dá para levar.',{int:0}],
    ['🌤️','Um pouco. Atrapalha em alguns momentos.',{int:1}],
    ['🌥️','Bastante. Já afeta trabalho, estudo ou relações.',{int:2}],
    ['⛈️','Muito. Está difícil fazer o básico.',{int:3}]]},
  {t:'E o corpo? Como andam sono, energia e apetite?',o:[
    ['😴','Estão bem, no geral.',{int:0}],
    ['🌗','Oscilam: alguns dias bons, outros nem tanto.',{int:1}],
    ['🥱','Estão bem alterados há algumas semanas.',{int:2}]]},
  {t:'Que formato de encontro seria mais confortável?',o:[
    ['🛋️','Presencial, no consultório.',{mod:'pres'}],
    ['💻','Online, de onde eu estiver.',{mod:'online'}],
    ['🙂','Tanto faz. Quero começar.',{mod:'any'}]]},
  {t:'Nos últimos dias, você pensou em se machucar ou que seria melhor não estar aqui?',s:1,o:[
    ['🕊️','Não.',{risk:0}],
    ['🌫️','Passou pela minha cabeça, mas foi rápido.',{risk:1}],
    ['🆘','Sim, tem sido frequente.',{risk:2}]]}
];
const PROFILES={
  individual:{tag:'Psicoterapia individual',title:'Um processo semanal pode ser um bom começo',p:'Pelo que você contou, um espaço regular e contínuo para organizar pensamentos e aprender a lidar com a ansiedade e o estresse parece fazer sentido.',li:['Encontros semanais de 50 minutos','Ferramentas práticas para a rotina','Ritmo ajustado conforme você avança']},
  acolhimento:{tag:'Acolhimento em momentos difíceis',title:'Talvez você precise de um apoio mais próximo agora',p:'Quando algo pesa muito, ajuda ter encontros mais frequentes no início, para você não carregar tudo sozinha(o). Depois, espaçamos conforme fizer sentido.',li:['Começo com encontros mais próximos','Foco em estabilizar e ser ouvida(o)','Se necessário, articulamos com psiquiatria ou médico']},
  casal:{tag:'Terapia de casal ou individual',title:'Conversar sobre a relação pode aliviar bastante',p:'Parece que uma relação é o centro do que pesa. Podemos começar sozinha(o) para você se organizar, ou chamar a outra pessoa para um espaço a dois.',li:['Casal: 60 minutos, quinzenal','Individual: para entender o seu lugar na relação','Sem decidir nada antes da hora']},
  autoconhecimento:{tag:'Processo breve de autoconhecimento',title:'Um percurso curto, com começo, meio e fim',p:'Você parece estar num momento de curiosidade e escolha, não de urgência. Um processo breve pode te ajudar a ganhar clareza e direção.',li:['8 a 12 encontros combinados','Foco em decisões, valores e metas','Pode virar contínuo, se você quiser']}
};
const stage=$('#qStage'),bar=$('#qBar'),count=$('#qCount'),back=$('#qBack');
let qi=0,ans=[];
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function animIn(node){if(hasG&&!reduce)gsap.from(node.children,{y:18,opacity:0,duration:.55,stagger:.07,ease:'power3.out',clearProps:'all'})}
function renderQ(){
  const q=QS[qi];
  stage.replaceChildren();
  const wrap=el('div');
  wrap.append(el('h3','q-title',q.t));
  if(q.s)wrap.append(el('p','tiny','Perguntamos por cuidado. Pode responder com sinceridade: nada disso fica registrado.'));
  const ul=el('ul','opts');
  q.o.forEach((o,i)=>{
    const li=el('li'),b=el('button','opt');b.type='button';
    b.append(el('span','em',o[0]),el('span','',o[1]));
    b.addEventListener('click',()=>{ans[qi]=o[2];qi++;qi<QS.length?renderQ():renderResult()});
    li.append(b);ul.append(li);
  });
  wrap.append(ul);stage.append(wrap);
  count.textContent='Pergunta '+(qi+1)+' de '+QS.length;
  bar.style.width=((qi+1)/QS.length*100)+'%';
  back.disabled=qi===0;
  animIn(ul);
}
function renderResult(){
  const t={ans:0,luto:0,rel:0,auto:0,int:0,risk:0,mod:'any'};
  ans.forEach(a=>{for(const k in a){if(k==='mod'||k==='risk')t[k]=a[k];else t[k]+=a[k]}});
  let key=[['individual',t.ans],['acolhimento',t.luto],['casal',t.rel],['autoconhecimento',t.auto]].sort((a,b)=>b[1]-a[1])[0][0];
  if(t.int>=4&&key!=='casal')key='acolhimento';
  if(t.int>=3&&key==='autoconhecimento')key='individual';
  const P=PROFILES[key];
  stage.replaceChildren();
  const r=el('div','res');
  if(t.risk>0){
    const u=el('div','res-urg');
    const strong=t.risk===2;
    u.innerHTML=(strong?'<b>Você não precisa esperar por uma sessão.</b> ':'<b>Obrigada por contar.</b> ')+'Se esses pensamentos estiverem presentes, fale agora com o <a href="tel:188"><b>CVV: 188</b></a> (24h, gratuito, também por chat) ou ligue <a href="tel:192"><b>192 (SAMU)</b></a>. Se estiver em risco imediato, vá à UPA ou pronto-socorro mais próximo e avise alguém de confiança.';
    r.append(u);
  }
  r.append(el('span','res-tag','Sugestão para começar'),el('h3','',P.title),el('p','',P.p));
  const ul=el('ul');P.li.forEach(x=>ul.append(el('li','',x)));r.append(ul);
  const modTxt={pres:'Você prefere presencial: vamos ver horários no consultório.',online:'Você prefere online: o formato funciona muito bem para esse tipo de processo.',any:'Presencial ou online: escolhemos juntos o que for melhor.'}[t.mod];
  r.append(el('p','',modTxt));
  const a1=el('a','btn','Conversar com a Helena');a1.href='https://wa.me/5500000000000';a1.target='_blank';a1.rel='noopener';
  const a2=el('a','btn btn-ghost','Ver este atendimento');a2.href='#atendimentos';a2.addEventListener('click',()=>{openServ(key)});
  r.append(a1,a2);
  const again=el('button','link-btn','↺ Refazer o quiz');again.type='button';again.addEventListener('click',()=>{qi=0;ans=[];renderQ()});
  r.append(el('br'),again);
  r.append(el('p','res-disc','Este resultado é apenas uma sugestão de por onde começar. Não é diagnóstico nem substitui consulta ou avaliação com profissional de saúde. Em urgência: 188 (CVV) ou 192 (SAMU).'));
  stage.append(r);
  count.textContent='Sua sugestão';bar.style.width='100%';back.disabled=false;
  animIn(r);
  if(window.ScrollTrigger)setTimeout(()=>ScrollTrigger.refresh(),100);
}
back.addEventListener('click',()=>{if(qi===0)return;if(qi>=QS.length)qi=QS.length-1;else qi--;ans.length=qi;renderQ()});
renderQ();

/* ---------- ACCORDION ATENDIMENTOS ---------- */
const srvs=$$('.srv');
function setSrv(li,open){li.classList.toggle('open',open);$('.srv-btn',li).setAttribute('aria-expanded',String(open))}
srvs.forEach(li=>$('.srv-btn',li).addEventListener('click',()=>{const o=!li.classList.contains('open');srvs.forEach(x=>setSrv(x,false));setSrv(li,o)}));
function openServ(id){
  srvs.forEach(x=>{setSrv(x,x.dataset.id===id);x.classList.toggle('hl',x.dataset.id===id)});
  setTimeout(()=>srvs.forEach(x=>x.classList.remove('hl')),4000);
}
setSrv(srvs[0],true);

/* ---------- GSAP ---------- */
if(hasG){
  /* cores de fundo por seção */
  const setDark=d=>top.classList.toggle('dark',d&&!sheet.classList.contains('open'));
  $$('[data-bg]').forEach(s=>{
    const on=()=>{gsap.to(document.body,{backgroundColor:s.dataset.bg,duration:.9,ease:'power2.out',overwrite:'auto'});setDark(!!s.dataset.dark)};
    ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onEnter:on,onEnterBack:on});
  });
}
if(hasG&&!reduce){
  /* hero */
  gsap.set('.hero h1 .ln>span',{yPercent:110});
  gsap.timeline({delay:.15,defaults:{ease:'power4.out'}})
    .to('.hero h1 .ln>span',{yPercent:0,duration:1.2,stagger:.12})
    .from('.hero .eyebrow',{y:14,opacity:0,duration:.8},0.1)
    .from('.hero .lead,.hero .cta-row',{y:24,opacity:0,duration:.9,stagger:.12},.55)
    .from('#orb',{scale:.6,opacity:0,duration:1.6,ease:'power3.out'},0);
  gsap.to('#orb',{yPercent:-12,scale:.8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-copy',{y:-60,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'30% top',end:'bottom top',scrub:true}});

  /* frase por palavras */
  const pt=$('#pauseText');
  pt.innerHTML=pt.textContent.split(' ').map(w=>'<span class="w">'+w+'</span>').join(' ');
  gsap.to('#pauseText .w',{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:'.pause',start:'top 70%',end:'bottom 55%',scrub:true}});

  /* cards empilhados */
  if(innerWidth>0){
    const cards=$$('.card');
    cards.forEach((c,i)=>{
      const next=cards[i+1];
      if(next)gsap.to(c,{scale:.93,opacity:.82,ease:'none',scrollTrigger:{trigger:next,start:'top 85%',end:'top 20%',scrub:true}});
      gsap.from(c.querySelector('.art'),{rotate:-14,scale:.7,ease:'none',scrollTrigger:{trigger:c,start:'top 90%',end:'top 35%',scrub:true}});
    });
  }
  gsap.from('.stack-head > *',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.stack',start:'top 70%'}});

  /* quiz entrada */
  gsap.from('.quiz-intro > *',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.quiz',start:'top 70%'}});
  gsap.from('.quiz-box',{y:60,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.quiz',start:'top 65%'}});

  /* serv */
  gsap.from('.serv-head > *',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.serv',start:'top 70%'}});
  gsap.from('.srv',{y:30,opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.serv-list',start:'top 85%'}});

  /* about */
  gsap.from('.about-art svg',{clipPath:'inset(100% 0 0 0 round 180px)',duration:1.4,ease:'power3.inOut',scrollTrigger:{trigger:'.about',start:'top 65%'}});
  gsap.from('.about-copy > *',{y:30,opacity:0,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.about',start:'top 60%'}});
  $$('[data-count]').forEach(n=>{
    const end=+n.dataset.count,suf=n.dataset.suffix||'',o={v:0};
    ScrollTrigger.create({trigger:n,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.8,ease:'power2.out',onUpdate:()=>{n.textContent=Math.round(o.v)+suf}})});
  });

  /* primeira sessão: linha de progresso + passos */
  const items=$$('#stepsList li');
  gsap.to('#stepsFill',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#stepsList',start:'top 60%',end:'bottom 70%',scrub:true}});
  items.forEach(li=>ScrollTrigger.create({trigger:li,start:'top 70%',end:'bottom 30%',onToggle:s=>li.classList.toggle('on',s.isActive)}));

  /* depoimentos: deriva horizontal */
  const tr=$('#voices');
  const dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.voices',start:'top bottom',end:'bottom top',scrub:.6,invalidateOnRefresh:true}});

  /* faq / urg / contact */
  gsap.from('.faq-list details',{y:24,opacity:0,duration:.7,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.faq-list',start:'top 85%'}});
  gsap.from('.u',{y:40,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.urg-cards',start:'top 88%'}});
  gsap.from('.contact-in > *',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.contact',start:'top 65%'}});
}else{
  const vt=$('#voices');vt.parentElement.style.overflowX='auto';
  $$('[data-count]').forEach(n=>n.textContent=n.dataset.count+(n.dataset.suffix||''));
  $$('#stepsList li').forEach(l=>l.classList.add('on'));
}
addEventListener('load',()=>hasG&&ScrollTrigger.refresh());
})();
