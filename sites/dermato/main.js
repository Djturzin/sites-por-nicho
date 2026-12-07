(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const animate=hasG&&!reduce;
if(hasG)gsap.registerPlugin(ScrollTrigger);
if(animate)document.documentElement.classList.add('anim');
history.scrollRestoration='manual';
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- WhatsApp links ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* ---------- Lenis + header ---------- */
let lenis=null;
if(animate&&window.Lenis){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const menu=$('#menu'),burger=$('#burger');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;e.preventDefault();setMenu(false);
  const y=id==='#camadas'?t.offsetTop:t.getBoundingClientRect().top+scrollY-(id==='#inicio'?0:10);
  lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}));
// destaque do link ativo
const secs=['camadas','mapa','antes-depois','consulta','duvidas'].map(id=>$('#'+id));
const links=$$('.menu a');
function spy(){const m=innerHeight*.4;let cur=-1;secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<m&&r.bottom>m)cur=i});links.forEach((l,i)=>l.classList.toggle('on',i===cur))}
addEventListener('scroll',spy,{passive:true});spy();

/* ---------- textura de pele (hero) ---------- */
function skinTex(seed){
  const r=rng(seed);let s='';
  s+=`<svg viewBox="0 0 600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1c8b2"/><stop offset=".5" stop-color="#e8b49b"/><stop offset="1" stop-color="#dfa186"/></linearGradient></defs><rect width="600" height="760" fill="url(#sg${seed})"/>`;
  for(let i=0;i<9;i++)s+=`<ellipse cx="${r()*600|0}" cy="${r()*760|0}" rx="${80+r()*90|0}" ry="${60+r()*80|0}" fill="${r()>.5?'#f7d9c7':'#cf8e76'}" opacity=".22"/>`;
  // vermelhidão
  s+=`<ellipse cx="420" cy="300" rx="70" ry="52" fill="#d8665e" opacity=".22"/><ellipse cx="150" cy="560" rx="60" ry="42" fill="#d8665e" opacity=".16"/>`;
  // linhas finas
  for(let i=0;i<16;i++){const y=r()*760,x=r()*400;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q${(30+r()*40)|0} ${(r()*14-7)|0} ${(70+r()*90)|0} ${(r()*10-5)|0}" fill="none" stroke="#b97a63" stroke-width="1" opacity=".38" stroke-linecap="round"/>`}
  // poros
  for(let i=0;i<260;i++){const x=r()*600,y=r()*760,rr=.9+r()*1.9;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="#a8624d" opacity="${(.35+r()*.4).toFixed(2)}"/>`}
  // penugem
  for(let i=0;i<70;i++){const x=r()*600,y=r()*760,a=r()*6.28,l=6+r()*9;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="#7a4636" stroke-width=".9" opacity=".5" stroke-linecap="round"/>`}
  // sardas / manchas
  for(let i=0;i<26;i++){const x=r()*600,y=r()*760;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+r()*4).toFixed(1)}" fill="#8e5438" opacity="${(.3+r()*.3).toFixed(2)}"/>`}
  // uma pinta e um capilar para a lente "descobrir"
  s+=`<circle cx="300" cy="400" r="9" fill="#5a3226"/><circle cx="300" cy="400" r="14" fill="#8e5438" opacity=".35"/><path d="M60 120c40 20 70-10 110 10s60 40 100 20" fill="none" stroke="#c2423a" stroke-width="1.6" opacity=".7"/><path d="M430 560c20 30 60 20 90 50" fill="none" stroke="#c2423a" stroke-width="1.4" opacity=".6"/>`;
  return s+'</svg>';
}
(function lens(){
  const arch=$('#lens'),base=$('#texBase'),zoom=$('#texZoom'),zw=$('#zoomWrap'),ring=$('#ring');
  const svg=skinTex(7);base.innerHTML=svg;zoom.innerHTML=svg;
  const S=2.6;
  let w=0,h=0,R=88;
  const measure=()=>{w=arch.clientWidth;h=arch.clientHeight;R=ring.offsetWidth/2};
  measure();addEventListener('resize',measure);
  let x=w*.5,y=h*.55,tx=x,ty=y,last=-9999;
  const put=()=>{
    zw.style.clipPath=`circle(${R}px at ${x}px ${y}px)`;
    zoom.style.transformOrigin=`${x}px ${y}px`;zoom.style.transform=`scale(${S})`;
    ring.style.transform=`translate(${x}px,${y}px)`;
  };
  const move=e=>{const b=arch.getBoundingClientRect();tx=e.clientX-b.left;ty=e.clientY-b.top;last=performance.now()};
  arch.addEventListener('pointermove',move);arch.addEventListener('pointerdown',move);
  put();
  if(reduce)return;
  let vis=true;new IntersectionObserver(en=>vis=en[0].isIntersecting).observe(arch);
  (function loop(t){
    if(vis){
      if(t-last>2600){const k=t/1000;tx=w*(.5+.27*Math.cos(k*.55));ty=h*(.52+.24*Math.sin(k*.8))}
      x+=(tx-x)*.12;y+=(ty-y)*.12;put();
    }
    requestAnimationFrame(loop);
  })(0);
})();

/* ---------- Camadas da pele ---------- */
(function layers(){
  const svg=$('#skinSvg'),steps=$$('.stp'),dots=$$('#dots li'),sec=$('#camadas');
  const set=i=>{steps.forEach((s,k)=>s.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i));svg.dataset.active=i};
  if(!animate)return;
  ScrollTrigger.create({trigger:sec,start:'top top',end:'bottom bottom',onUpdate:s=>{
    const i=Math.min(3,Math.floor(s.progress*4.0));set(i);
  }});
  gsap.fromTo('.layers-art',{scale:.92,opacity:.4},{scale:1,opacity:1,ease:'none',scrollTrigger:{trigger:sec,start:'top 80%',end:'top 20%',scrub:true}});
})();

/* ---------- Mapa do rosto ---------- */
const REG={
 testa:{k:'Região superior',t:'Testa',d:'Linhas horizontais surgem com a expressão, mas também com perda de colágeno e dano solar acumulado. É também onde vale olhar pintas e sinais com atenção.',l:[['Toxina botulínica','Suaviza linhas de expressão; dose mínima para manter naturalidade.'],['Peeling superficial','Uniformiza o tom e melhora a textura.'],['Mapeamento de pintas','Dermatoscopia para acompanhar lesões pigmentadas.']],n:'Toxina não “apaga” linhas profundas já marcadas e o efeito é temporário (em geral alguns meses).'},
 olhos:{k:'Região periocular',t:'Olhos e olheiras',d:'A pele aqui é a mais fina do rosto. Olheira pode ser pigmento, vaso, sombra por volume ou tudo junto — e cada causa pede um caminho.',l:[['Diagnóstico da olheira','Separar pigmento, vasos e sulco muda todo o plano.'],['Peelings e ativos despigmentantes','Quando a causa é melanina.'],['Preenchimento com ácido hialurônico','Só quando há sulco; avaliação criteriosa e cuidadosa.']],n:'Nem toda olheira melhora com procedimento; algumas têm base anatômica ou genética.'},
 macas:{k:'Terço médio',t:'Maçãs do rosto',d:'Região de manchas, melasma, poros dilatados e perda de sustentação. É onde o sol deixa mais marcas e onde mais se exagera em volume.',l:[['Tratamento de manchas e melasma','Despigmentantes, peelings e tecnologias, com fotoproteção rigorosa.'],['Bioestimulador de colágeno','Estimula a pele a produzir sustentação ao longo de meses.'],['Microagulhamento','Melhora textura e cicatrizes leves.']],n:'Melasma tende a voltar com sol e calor; tratamos e controlamos, nem sempre “curamos”.'},
 nariz:{k:'Centro do rosto',t:'Nariz e poros',d:'Poros dilatados, cravos e vermelhidão (rosácea) concentram-se aqui. Muita coisa se resolve com rotina simples e limpeza bem feita.',l:[['Limpeza de pele clínica','Extração segura e orientação de rotina.'],['Controle de rosácea','Medicação, cuidados e, se indicado, luz pulsada.'],['Avaliação de lesões suspeitas','Pele clara e muito exposta ao sol pede checagem anual.']],n:'Poros não “fecham”: podem ficar menos visíveis com o tratamento certo.'},
 boca:{k:'Terço inferior',t:'Boca e sulcos',d:'O sulco do nariz à boca e as linhas ao redor dos lábios acompanham o envelhecimento da região, e quase nunca resolvem só com preenchimento no ponto que incomoda.',l:[['Ácido hialurônico','Reposição de volume em áreas indicadas, com técnica conservadora.'],['Bioestimulador','Melhora a qualidade da pele ao redor e a sustentação.'],['Laser fracionado','Textura e linhas finas periorais.']],n:'Mais produto raramente é melhor. Priorizamos proporção e movimento natural.'},
 mandibula:{k:'Contorno',t:'Mandíbula e contorno',d:'A acne adulta (muitas vezes hormonal) costuma morar aqui. O contorno também depende de sustentação, ossos e gordura — nem tudo é pele.',l:[['Tratamento da acne adulta','Avaliação hormonal quando preciso, tratamentos tópicos e orais.'],['Bioestimulador e preenchimento','Definir contorno com indicação individual.'],['Tecnologias para flacidez leve','Ultrassom e radiofrequência, em casos selecionados.']],n:'Flacidez avançada pode exigir avaliação cirúrgica — falamos isso com clareza quando for o caso.'},
 pescoco:{k:'Pescoço e colo',t:'Pescoço',d:'Tão exposto ao sol quanto o rosto e tão negligenciado quanto. Linhas, manchas e textura de “pele de crepe” aparecem com o tempo.',l:[['Fotoproteção estendida','Passar protetor até o colo é tratamento.'],['Peelings e despigmentantes','Para manchas e acantose.'],['Bioestimuladores','Melhora gradual da firmeza e da textura.']],n:'Os resultados nessa região costumam ser mais discretos e exigem paciência.'}
};
(function face(){
  const order=Object.keys(REG),chips=$('#chips'),panel=$('#panel');
  chips.innerHTML=order.map(k=>`<button type="button" class="chip" data-r="${k}" aria-pressed="false">${REG[k].t}</button>`).join('');
  const hs=$$('.hs'),regs=$$('#regions [data-r]');
  let cur=null,first=true;
  function sel(k,user){
    if(k===cur)return;cur=k;const d=REG[k];
    hs.forEach(h=>h.classList.toggle('on',h.dataset.r===k));
    $$('.chip').forEach(c=>{const on=c.dataset.r===k;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
    regs.forEach(g=>g.classList.toggle('act',g.dataset.r===k));
    $('#pK').textContent=d.k;$('#pT').textContent=d.t;$('#pD').textContent=d.d;
    $('#pL').innerHTML=d.l.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');
    $('#pN').textContent='Com honestidade: '+d.n;
    const b=$('#pBtn');b.href=wa(`Olá! Tenho interesse em avaliar a região: ${d.t.toLowerCase()}.`);b.target='_blank';b.rel='noopener';
    if(!first&&!reduce){panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap')}
    first=false;
  }
  hs.forEach(h=>h.addEventListener('click',()=>sel(h.dataset.r,true)));
  chips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)sel(c.dataset.r,true)});
  regs.forEach(g=>g.addEventListener('click',()=>sel(g.dataset.r,true)));
  sel('macas');
  if(animate){
    gsap.from('.hs',{scale:0,opacity:0,duration:.6,stagger:.09,ease:'back.out(2)',scrollTrigger:{trigger:'#face',start:'top 75%',once:true}});
  }
})();

/* ---------- Antes / Depois ---------- */
const CASES=[
 {id:'manchas',t:'Manchas',h:'Manchas e tom irregular',p:'Despigmentantes, peelings e fotoproteção rigorosa.',s:'Costuma levar de 8 a 12 semanas para uma melhora visível; manutenção é parte do tratamento.'},
 {id:'acne',t:'Textura e acne',h:'Textura, poros e marcas de acne',p:'Controle da acne ativa e estímulo de renovação com microagulhamento ou peelings.',s:'Cicatrizes profundas melhoram, mas raramente somem por completo.'},
 {id:'linhas',t:'Linhas finas',h:'Linhas finas e viço',p:'Retinoides, bioestimulação e, quando indicado, toxina botulínica.',s:'Linhas profundas respondem menos; o objetivo é suavizar, não apagar.'}
];
function baSvg(type,after,seed){
  const r=rng(seed);let s=`<svg viewBox="0 0 640 528" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bg${type}${after}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${after?'#f4d3c0':'#eec2aa'}"/><stop offset="1" stop-color="${after?'#ebbca4':'#dc9a80'}"/></linearGradient></defs><rect width="640" height="528" fill="url(#bg${type}${after})"/>`;
  // base de luz
  s+=`<ellipse cx="200" cy="150" rx="260" ry="160" fill="#fbe5d6" opacity="${after?.5:.3}"/>`;
  // irregularidade de tom
  const blots=after?.08:.22;
  for(let i=0;i<10;i++)s+=`<ellipse cx="${r()*640|0}" cy="${r()*528|0}" rx="${50+r()*80|0}" ry="${40+r()*60|0}" fill="#c47a62" opacity="${blots}"/>`;
  if(type==='manchas'){
    for(let i=0;i<22;i++){const x=r()*640,y=r()*528,rr=8+r()*22;s+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rr.toFixed(0)}" ry="${(rr*.75).toFixed(0)}" fill="#8a4f33" opacity="${after?.1+r()*.08:.5+r()*.25}" transform="rotate(${r()*180|0} ${x.toFixed(0)} ${y.toFixed(0)})"/>`}
    for(let i=0;i<60;i++){s+=`<circle cx="${r()*640|0}" cy="${r()*528|0}" r="${1+r()*2.4}" fill="#8a4f33" opacity="${after?.12:.45}"/>`}
  }else if(type==='acne'){
    for(let i=0;i<150;i++){const x=r()*640,y=r()*528,rr=(after?1.2:2.2)+r()*(after?1.6:3.6);s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="#a15a45" opacity="${after?.38:.6}"/>`}
    for(let i=0;i<16;i++){const x=r()*640,y=r()*528,rr=5+r()*8;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(0)}" fill="#d6564f" opacity="${after?.06:.5}"/>`+(after?'':`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(rr*.35).toFixed(1)}" fill="#f6e7d2" opacity=".8"/>`)}
    for(let i=0;i<12;i++){const x=r()*640,y=r()*528;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(4+r()*6).toFixed(0)}" fill="#7d3f31" opacity="${after?.08:.35}"/>`}
  }else{
    for(let i=0;i<9;i++){const y=60+i*52+r()*16,x=-10;let d=`M${x} ${y.toFixed(0)}`;for(let k=0;k<6;k++)d+=`q${(50+r()*40)|0} ${(-14-r()*18)|0} ${(100+r()*20)|0} ${(r()*14-7)|0}`;
      s+=`<path d="${d}" fill="none" stroke="#9a5a45" stroke-width="${after?1.4:3.6}" opacity="${after?.22:.6}" stroke-linecap="round"/>`+`<path d="${d}" transform="translate(0 3)" fill="none" stroke="#fff3ea" stroke-width="${after?1:2.4}" opacity="${after?.2:.5}" stroke-linecap="round"/>`}
    for(let i=0;i<70;i++){s+=`<circle cx="${r()*640|0}" cy="${r()*528|0}" r="${1+r()*1.6}" fill="#a8624d" opacity=".3"/>`}
  }
  // poros comuns
  for(let i=0;i<130;i++){s+=`<circle cx="${r()*640|0}" cy="${r()*528|0}" r="${(.8+r()*1.3).toFixed(1)}" fill="#a8624d" opacity="${(after?.18:.3)+r()*.2}"/>`}
  return s+'</svg>';
}
(function ba(){
  const tabs=$('#baTabs'),info=$('#baInfo'),box=$('#baBox'),rg=$('#baRange'),bf=$('#baBefore'),af=$('#baAfter');
  tabs.innerHTML=CASES.map((c,i)=>`<button type="button" class="tab" role="tab" aria-selected="false" data-i="${i}">${c.t}</button>`).join('');
  const setP=v=>{box.style.setProperty('--p',v+'%');rg.value=v;rg.setAttribute('aria-valuetext',Math.round(v)+'% antes')};
  function show(i,anim){
    const c=CASES[i];
    $$('.tab',tabs).forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
    bf.innerHTML=baSvg(c.id,0,11+i);af.innerHTML=baSvg(c.id,1,11+i);
    info.innerHTML=`<b>${c.h}</b>${c.p}<small>${c.s}</small>`;
    if(anim&&animate){const o={v:12};gsap.to(o,{v:50,duration:1.1,ease:'power3.out',onUpdate:()=>setP(o.v)})}
  }
  tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)show(+b.dataset.i,true)});
  rg.addEventListener('input',()=>setP(+rg.value));
  show(0);setP(50);
  if(animate){ScrollTrigger.create({trigger:box,start:'top 70%',once:true,onEnter:()=>{const o={v:96};gsap.timeline().to(o,{v:6,duration:1.6,ease:'power2.inOut',onUpdate:()=>setP(o.v)}).to(o,{v:50,duration:1.1,ease:'power3.out',onUpdate:()=>setP(o.v)})}})}
})();

/* ---------- Consulta: cards empilhados ---------- */
if(animate&&innerWidth>0){
  const cards=$$('.card');
  cards.forEach((c,i)=>{
    const nx=cards[i+1];if(!nx)return;
    gsap.to(c,{scale:.95,ease:'none',scrollTrigger:{trigger:nx,start:'top 85%',end:'top '+(innerHeight*.28)+'px',scrub:true}});
  });
}

/* ---------- Números ---------- */
$$('.nums strong').forEach(el=>{
  const n=+el.dataset.n;
  if(!animate||n===0){el.textContent=n;return}
  const o={v:0};
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})});
});

/* ---------- Revelações e hero ---------- */
if(animate){
  const lines=$$('#h1 .ln');
  lines.forEach(l=>{l.innerHTML=`<span>${l.innerHTML}</span>`});
  gsap.from('#h1 .ln>span',{yPercent:110,rotate:3,duration:1.2,stagger:.14,ease:'power4.out',delay:.2});
  gsap.from(['.hero .eyebrow','.lead','.cta','.ticks'],{y:24,opacity:0,duration:.9,stagger:.12,delay:.7,ease:'power3.out'});
  gsap.from('.arch',{clipPath:'inset(100% 0 0 0 round 999px 999px 28px 28px)',duration:1.5,ease:'power3.inOut',delay:.15});
  gsap.from('.chip-float',{x:-30,opacity:0,duration:.9,delay:1.5,ease:'power3.out'});
  gsap.to('.chip-float',{y:-12,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
  gsap.to('.hero-lens',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  $$('.rv').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  gsap.from('.acc details',{y:24,opacity:0,stagger:.08,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.acc',start:'top 85%',once:true}});
  gsap.from('.pact li',{x:-24,opacity:0,stagger:.1,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.pact',start:'top 85%',once:true}});
}

/* ---------- Formulário ---------- */
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('#fNome');
  if(!n.value.trim()){n.classList.add('bad');n.focus();n.placeholder='Por favor, diga seu nome';return}
  n.classList.remove('bad');
  const msg=`Olá! Meu nome é ${n.value.trim()}. Gostaria de agendar uma avaliação. Motivo: ${$('#fMot').value}. Melhor período: ${$('#fPer').value}.`;
  window.open(wa(msg),'_blank','noopener');
});
$('#fNome').addEventListener('input',e=>e.target.classList.remove('bad'));

addEventListener('load',()=>hasG&&ScrollTrigger.refresh());
})();
