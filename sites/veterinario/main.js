(()=>{
document.documentElement.classList.add('js');
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
const INK='#12302d';

/* ============ rostos SVG ============ */
const PAL={dog:{fur:'#e8b36a',patch:'#a8632d',ear:'#a8632d'},cat:{fur:'#c9ccd6',patch:'#8d92a3',ear:'#ffb8c6'}};
function face(kind,o={}){
  const p=Object.assign({},PAL[kind],o),s=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const eyes=(c)=>`<g class="pupils"><circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#fff" ${s} stroke-width="3"/><circle class="pu" cx="${c[0]}" cy="${c[1]}" r="5.5" fill="${INK}"/><circle cx="${c[2]}" cy="${c[1]}" r="11" fill="#fff" ${s} stroke-width="3"/><circle class="pu" cx="${c[2]}" cy="${c[1]}" r="5.5" fill="${INK}"/></g>`;
  if(kind==='dog')return `<svg class="face" viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="42" cy="86" rx="22" ry="40" transform="rotate(14 42 86)" fill="${p.ear}" ${s}/><ellipse cx="158" cy="86" rx="22" ry="40" transform="rotate(-14 158 86)" fill="${p.ear}" ${s}/>
    <ellipse cx="100" cy="100" rx="58" ry="54" fill="${p.fur}" ${s}/>
    <ellipse cx="74" cy="84" rx="22" ry="20" fill="${p.patch}" opacity=".9"/>
    <ellipse cx="100" cy="126" rx="32" ry="26" fill="#fff7e8" ${s} stroke-width="3"/>
    ${eyes([76,88,124])}
    <ellipse cx="100" cy="112" rx="12" ry="8.5" fill="${INK}"/><ellipse cx="96" cy="109.5" rx="3.5" ry="2" fill="#fff" opacity=".7"/>
    <path d="M100 120v8M100 128q-10 9-20 2M100 128q10 9 20 2" fill="none" ${s} stroke-width="3.5"/>
    <path d="M92 132q8 18 16 0z" fill="#ff6b57" ${s} stroke-width="3"/></svg>`;
  return `<svg class="face" viewBox="0 0 200 200" aria-hidden="true">
    <path d="M44 84L48 22L96 52z" fill="${p.fur}" ${s}/><path d="M156 84L152 22L104 52z" fill="${p.fur}" ${s}/>
    <path d="M56 70L58 40L82 55z" fill="${p.ear}"/><path d="M144 70L142 40L118 55z" fill="${p.ear}"/>
    <ellipse cx="100" cy="106" rx="64" ry="54" fill="${p.fur}" ${s}/>
    <path d="M100 56v16M86 58l3 14M114 58l-3 14" stroke="${p.patch}" stroke-width="5" stroke-linecap="round"/>
    <g class="pupils"><ellipse cx="72" cy="96" rx="13" ry="14" fill="#f3e66a" ${s} stroke-width="3"/><ellipse class="pu" cx="72" cy="96" rx="4" ry="10" fill="${INK}"/><ellipse cx="128" cy="96" rx="13" ry="14" fill="#f3e66a" ${s} stroke-width="3"/><ellipse class="pu" cx="128" cy="96" rx="4" ry="10" fill="${INK}"/></g>
    <path d="M93 116h14l-7 8z" fill="#ff8aa0" ${s} stroke-width="3"/>
    <path d="M100 124q-4 10-16 8M100 124q4 10 16 8" fill="none" ${s} stroke-width="3.5"/>
    <path d="M52 112l-30-6M52 122l-30 6M148 112l30-6M148 122l30 6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`;
}
const fill=(root=document)=>$$('[data-face]',root).forEach(e=>{if(!e.firstChild)e.innerHTML=face(e.dataset.face)});
fill();

/* equipe: avatares ilustrados */
const AV=[{s:'#f1c9a5',h:'#3b2417',c:'#ffffff',bg:'#ffc531',hs:'long'},{s:'#9b6b4a',h:'#1b1210',c:'#ffffff',bg:'#ffb8c6',hs:'short'},{s:'#e6b98e',h:'#c4552d',c:'#cdeedd',bg:'#cdeedd',hs:'bun'},{s:'#d89c72',h:'#12302d',c:'#ff6b57',bg:'#ffd9a0',hs:'cap'}];
$$('[data-av]').forEach(e=>{
  const a=AV[+e.dataset.av-1],k=`stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const hair={long:`<path d="M30 74c0-34 20-46 40-46s40 12 40 46v34H92V70H48v38H30z" fill="${a.h}" ${k}/>`,short:`<path d="M32 62c4-26 20-32 38-32s34 6 38 32c-14-10-30-14-38-14s-24 4-38 14z" fill="${a.h}" ${k}/>`,bun:`<circle cx="70" cy="22" r="14" fill="${a.h}" ${k}/><path d="M32 66c2-26 18-34 38-34s36 8 38 34c-14-10-24-14-38-14s-24 4-38 14z" fill="${a.h}" ${k}/>`,cap:`<path d="M34 62c0-22 14-32 36-32s36 10 36 32z" fill="${a.c}" ${k}/><path d="M28 62h58" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}[a.hs];
  e.style.background=a.bg;
  e.innerHTML=`<svg viewBox="0 0 140 140" aria-hidden="true"><path d="M14 140c0-30 24-44 56-44s56 14 56 44z" fill="${a.c}" ${k}/><path d="M56 98l14 20 14-20" fill="none" ${k} stroke-width="3"/><rect x="60" y="82" width="20" height="18" fill="${a.s}" ${k}/><ellipse cx="70" cy="62" rx="32" ry="34" fill="${a.s}" ${k}/>${hair}<circle cx="58" cy="66" r="3.6" fill="${INK}"/><circle cx="82" cy="66" r="3.6" fill="${INK}"/><path d="M60 80q10 8 20 0" fill="none" ${k} stroke-width="3.5"/><circle cx="52" cy="76" r="5" fill="#ff8aa0" opacity=".5"/><circle cx="88" cy="76" r="5" fill="#ff8aa0" opacity=".5"/></svg>`;
});

/* ============ estado compartilhado ============ */
const S={sp:'dog',name:'Thor',porte:'M',serv:'tosa',day:0,slot:null};
const nm=()=>S.name.trim()||(S.sp==='dog'?'Seu cão':'Seu gato');

/* ============ CARTEIRINHA ============ */
const VAC={
dog:[
 {w:'45 dias',n:'V10 · 1ª dose',t:'Vacina múltipla',d:'Protege contra cinomose, parvovirose, hepatite infecciosa, leptospirose e outras doenças graves da fase de filhote.'},
 {w:'2 meses',n:'Giárdia',t:'Intestinal',d:'Ajuda a evitar a giardíase, aquela diarreia teimosa que adora aparecer em filhote. Entra junto do vermífugo.'},
 {w:'66 dias',n:'V10 · 2ª dose',t:'Reforço',d:'Reforça a imunidade. O intervalo entre doses fica entre 21 e 30 dias, conforme o veterinário indicar.'},
 {w:'3 meses',n:'Gripe canina',t:'Tosse dos canis',d:'Recomendada para quem vai a creche, hotel, banho e tosa ou parquinho. Tem reforço depois de 3 semanas.'},
 {w:'3 meses e meio',n:'Antirrábica',t:'Raiva',d:'Obrigatória e protege a família inteira. Depois da primeira dose, reforço todo ano. Participamos da campanha municipal.'},
 {w:'4 meses',n:'Leishmaniose',t:'Prevenção',d:'Indicada para regiões de risco, com teste prévio. Combinada com coleira repelente e orientação do veterinário.'}],
cat:[
 {w:'60 dias',n:'V4 · 1ª dose',t:'Vacina múltipla',d:'Protege contra rinotraqueíte, calicivirose, clamidiose e panleucopenia. A base da imunização do gatinho.'},
 {w:'2 meses',n:'Teste FIV/FeLV',t:'Exame rápido',d:'Uma gotinha de sangue e em 15 minutos a gente sabe se ele pode receber a vacina de leucemia felina.'},
 {w:'80 dias',n:'V4 · 2ª dose',t:'Reforço',d:'Reforço da múltipla, 3 a 4 semanas depois da primeira, para completar a proteção.'},
 {w:'3 meses',n:'FeLV',t:'Leucemia felina',d:'Essencial para gatos que veem a rua, a janela ou conhecem outros gatos. Reforço em 3 a 4 semanas.'},
 {w:'3 meses e meio',n:'Antirrábica',t:'Raiva',d:'Obrigatória, mesmo para gato de apartamento. Reforço anual.'},
 {w:'1 ano',n:'Reforço anual',t:'Check-up',d:'Todo ano, a gente revisa vacinas, peso, dentes e vermifugação em uma consulta só.'}]};
const stampSVG=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#ff6b57" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="24" r="17" fill="none" stroke="#fff7e8" stroke-width="1.5" stroke-dasharray="3 3"/><g fill="#fff7e8"><ellipse cx="24" cy="28" rx="6" ry="5"/><circle cx="15.5" cy="22" r="2.6"/><circle cx="20.5" cy="16.5" r="2.7"/><circle cx="27.5" cy="16.5" r="2.7"/><circle cx="32.5" cy="22" r="2.6"/></g></svg>`;
const list=$('#vacList');let scrollN=0,manual=new Set(),sel=0;
function renderVac(){
  const V=VAC[S.sp];
  list.innerHTML=V.map((v,i)=>`<li data-i="${i}"><button type="button" aria-pressed="false"><span class="st">${i+1}${stampSVG}</span><span><em>${v.w}</em><strong>${v.n}</strong></span></button></li>`).join('');
  $('#bkT').textContent=V.length;
  paint();
}
function paint(){
  const V=VAC[S.sp];let c=0;
  $$('li',list).forEach((li,i)=>{const d=i<scrollN||manual.has(i);li.classList.toggle('done',d);li.classList.toggle('sel',i===sel);$('button',li).setAttribute('aria-pressed',d);if(d)c++});
  $('#bkN').textContent=c;
  const v=V[sel];
  $('#vacDetail').innerHTML=`<small>${v.t} · ${v.w}</small><b>${v.n}</b><span>${v.d}</span>`;
}
function setHead(){
  $('#bkName').textContent=nm();
  $('#bkSub').textContent=(S.sp==='dog'?'Cachorro':'Gato')+' · filhote';
  $('#bkPhoto').innerHTML=face(S.sp);
}
list.addEventListener('click',e=>{
  const li=e.target.closest('li');if(!li)return;const i=+li.dataset.i;
  sel=i;manual.has(i)?manual.delete(i):manual.add(i);paint();
});
$('#petName').addEventListener('input',e=>{S.name=e.target.value;setHead();bookRender()});
$$('.seg button').forEach(b=>b.addEventListener('click',()=>{
  S.sp=b.dataset.sp;$$('.seg button').forEach(x=>x.setAttribute('aria-checked',x===b));
  manual.clear();sel=Math.min(sel,VAC[S.sp].length-1);setHead();renderVac();bookRender();
  if(hasG&&!reduce)gsap.fromTo('#booklet',{rotate:-3,y:14},{rotate:1.2,y:0,duration:.7,ease:'elastic.out(1,.5)'});
}));
setHead();renderVac();

/* ============ BANHO E TOSA ============ */
const PRICE={banho:{P:50,M:70,G:95},tosa:{P:80,M:105,G:140},spa:{P:95,M:125,G:165}};
const SERVN={banho:'Banho',tosa:'Banho + tosa',spa:'Spa completo'};
const DUR={P:1,M:1.5,G:2},PN={P:'pequeno',M:'médio',G:'grande'};
const DW=['dom','seg','ter','qua','qui','sex','sáb'],DWF=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const HOURS=[8,9,10,11,13,14,15,16,17];
const days=[];{const d=new Date();d.setHours(12,0,0,0);for(let i=1;days.length<8;i++){const x=new Date(d);x.setDate(d.getDate()+i);days.push(x)}}
const busy=(d,h)=>((d.getDate()*31+h*17+d.getMonth()*7+h*h)%100)<36;
const dEl=$('#days'),sEl=$('#slots');
const R=(el,on)=>el.setAttribute('aria-checked',on);
function renderDays(){
  dEl.innerHTML=days.map((d,i)=>`<button type="button" role="radio" aria-checked="${i===S.day}" data-i="${i}" ${d.getDay()===0?'disabled aria-label="'+DWF[0]+', fechado"':''}><small>${DW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('');
  if(days[S.day].getDay()===0){S.day=days.findIndex(d=>d.getDay()!==0);R($(`[data-i="${S.day}"]`,dEl),true)}
}
function renderSlots(){
  const d=days[S.day];
  sEl.innerHTML=HOURS.map(h=>{const b=busy(d,h);return`<button type="button" role="radio" ${b?'disabled':''} aria-checked="${S.slot===h}" data-h="${h}">${String(h).padStart(2,'0')}:00</button>`}).join('');
  if(S.slot!=null&&busy(d,S.slot))S.slot=null;
  if(S.slot==null){const f=HOURS.find(h=>!busy(d,h));if(f!=null){S.slot=f;R($(`[data-h="${f}"]`,sEl),true)}}
}
dEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;S.day=+b.dataset.i;$$('button',dEl).forEach(x=>R(x,x===b));renderSlots();bookRender()});
sEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;S.slot=+b.dataset.h;$$('button',sEl).forEach(x=>R(x,x===b));bookRender()});
function opt(root,key){root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S[key]=b.dataset.v;$$('button',root).forEach(x=>R(x,x===b));bookRender();if(key==='porte')tubSize(true)})}
opt($('#optPorte'),'porte');opt($('#optServ'),'serv');

/* banheira ilustrada */
const tubEl=$('#tub');
function tub(){
  tubEl.innerHTML=`<svg viewBox="0 0 300 230" aria-hidden="true">
   <g id="tubPet">${face(S.sp).replace('<svg class="face"','<svg class="face" width="200" height="200" style="width:200px;height:200px"')}</g>
   <g id="foam" fill="#fff" stroke="${INK}" stroke-width="3"><circle cx="124" cy="44" r="12"/><circle cx="146" cy="34" r="14"/><circle cx="170" cy="44" r="11"/><circle cx="152" cy="52" r="9"/></g>
   <g fill="#fff" fill-opacity=".85" stroke="${INK}" stroke-width="2.5">${[[62,150,7],[236,140,9],[84,120,5],[214,112,6],[40,110,4],[262,170,6]].map((b,i)=>`<circle class="bub" style="animation-delay:${i*.5}s" cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`).join('')}</g>
   <path d="M30 140h240l-14 54a24 24 0 0 1-23 18H67a24 24 0 0 1-23-18z" fill="#fff7e8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
   <path d="M44 152h212" stroke="#bfe3ff" stroke-width="10" stroke-linecap="round"/>
   <rect x="24" y="130" width="252" height="18" rx="9" fill="#ff6b57" stroke="${INK}" stroke-width="5"/>
   <path d="M60 212v10M240 212v10" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></svg>`;
  tubSize(false);
}
function tubSize(anim){
  const k={P:.64,M:.84,G:1.04}[S.porte],g=$('#tubPet',tubEl);if(!g)return;
  const cy=100,ht=cy-54*k;
  g.setAttribute('transform',`translate(${150-100*k} ${cy-100*k}) scale(${k})`);
  const f=$('#foam',tubEl);if(f)f.setAttribute('transform',`translate(${0} ${ht-46})`);
  if(anim&&hasG&&!reduce)gsap.fromTo(tubEl.firstChild,{rotate:-2.5},{rotate:0,duration:.6,ease:'elastic.out(1,.4)'});
}
function bookRender(){
  const d=days[S.day],pr=PRICE[S.serv][S.porte];
  $$('#optServ [data-price]').forEach((e,i)=>e.textContent='R$ '+PRICE[['banho','tosa','spa'][i]][S.porte]);
  $('#tkTitle').textContent=`${nm()}, porte ${PN[S.porte]}`;
  $('#tkServ').textContent=SERVN[S.serv];
  const when=S.slot!=null?`${DWF[d.getDay()]}, ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')} às ${String(S.slot).padStart(2,'0')}h`:'Sem horário livre nesse dia';
  $('#tkWhen').textContent=when;
  const h=DUR[S.porte]+(S.serv==='spa'?.5:0);
  $('#tkDur').textContent='cerca de '+(h%1?Math.floor(h)+'h30':h+'h');
  $('#tkPrice').textContent='R$ '+pr;
  const sp=S.sp==='dog'?'cachorro':'gato';
  $('#tkGo').href=wa(`Oi, Casa Pipoca! Quero agendar ${SERVN[S.serv].toLowerCase()} para ${nm()} (${sp}, porte ${PN[S.porte]}) em ${when}. Valor estimado R$ ${pr}.`);
  if(tubEl.dataset.sp!==S.sp){tubEl.dataset.sp=S.sp;tub()}
}
renderDays();renderSlots();bookRender();
$('#waMain').href=wa('Oi, Casa Pipoca! Vim pelo site.');

/* ============ HEADER / MENU / ROLAGEM ============ */
const top=$('#top'),sheet=$('#sheet'),burger=$('#burger');let lenis=null;
function toggleSheet(open){
  open=open??!sheet.classList.contains('open');
  sheet.classList.toggle('open',open);sheet.setAttribute('aria-hidden',!open);
  burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  document.body.style.overflow=open?'hidden':'';
  open?lenis&&lenis.stop():lenis&&lenis.start();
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
    let y=h==='#inicio'?0:t.getBoundingClientRect().top+scrollY;
    if(h==='#carteirinha')y+=2;
    lenis?lenis.scrollTo(y,{duration:1.5}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  };
  was?setTimeout(go,60):go();
}));
const secs=$$('.pill a').map(a=>({a,el:$('#'+a.dataset.sec)}));
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  top.classList.toggle('solid',y>30);
  $('#bar').style.transform=`scaleX(${h>0?y/h:0})`;
  let cur=null;secs.forEach(s=>{if(s.el.getBoundingClientRect().top<innerHeight*.45)cur=s});
  secs.forEach(s=>s.a.classList.toggle('on',s===cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* olhos que seguem o ponteiro */
if(!reduce&&matchMedia('(pointer:fine)').matches){
  addEventListener('pointermove',e=>{
    $$('.peek .face').forEach(f=>{
      const r=f.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/innerWidth,dy=(e.clientY-(r.top+r.height/2))/innerHeight;
      $$('.pu',f).forEach(p=>p.style.transform=`translate(${Math.max(-1,Math.min(1,dx*3))*4}px,${Math.max(-1,Math.min(1,dy*3))*4}px)`);
    });
  },{passive:true});
}

/* patinhas decorativas no hero */
{const box=$('.paws');for(let i=0;i<14;i++){const p=document.createElement('i');p.style.left=(4+i*7%92)+'%';p.style.top=(8+(i*37)%80)+'%';p.style.transform=`rotate(${(i*47)%90-45}deg) scale(${.7+(i%4)*.25})`;box.appendChild(p)}}

/* títulos em palavras */
$$('.split').forEach(h=>{
  const t=h.textContent.trim().split(/\s+/);
  h.setAttribute('aria-label',t.join(' '));
  h.innerHTML=t.map(w=>`<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
});

/* ============ ANIMAÇÕES ============ */
if(hasG&&!reduce){
  /* hero */
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hero .split .w>span',{yPercent:110,duration:.9,stagger:.06})
    .from('.hero .eyebrow',{y:20,opacity:0,duration:.6},'<')
    .from('.hero [data-r]',{y:26,opacity:0,duration:.7,stagger:.12},'-=.5')
    .from('.sun',{scale:.4,opacity:0,duration:.9,ease:'back.out(1.6)'},.2)
    .from('.peek-dog',{yPercent:70,duration:.9,ease:'back.out(1.5)'},.7)
    .from('.peek-cat',{yPercent:70,duration:.9,ease:'back.out(1.5)'},.9)
    .from('.bone,.badge',{scale:0,rotate:-90,duration:.7,stagger:.12,ease:'back.out(2)'},1);
  gsap.to('.peek-dog',{yPercent:-6,duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});
  gsap.to('.peek-cat',{yPercent:-5,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.4});
  /* hero afunda enquanto o resto sobe */
  gsap.to('.hero-in',{yPercent:-6,scale:.96,opacity:.35,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.paws i',{yPercent:-120,ease:'none',stagger:{amount:.5},scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  /* títulos de seção */
  $$('.flow .split').forEach(h=>gsap.from($$('.w>span',h),{yPercent:110,duration:.8,stagger:.05,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}}));
  /* cards empilhados */
  const cards=$$('.scard');
  cards.forEach((c,i)=>{
    c.style.setProperty('--i',i);
    gsap.from(c,{y:60,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 92%',once:true}});
    if(i<cards.length-1)gsap.to(c,{scale:.94,filter:'brightness(.93)',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 75%',end:'top 18%',scrub:true}});
    const art=$('.sc-art svg',c);
    if(art)gsap.from(art,{rotate:-12,scale:.7,duration:1,ease:'back.out(1.6)',scrollTrigger:{trigger:c,start:'top 75%',once:true}});
  });
  /* grids */
  [['.tiles .t',{y:50,rotate:3}],['.people .p',{y:50}],['.sticky',{y:60,rotate:6}],['.steps .step',{y:40}],['.faq details',{y:20}]].forEach(([s,v])=>{
    $$(s).forEach((e,i)=>gsap.from(e,Object.assign({opacity:0,duration:.7,delay:(i%4)*.07,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%',once:true}},v)));
  });
  gsap.from('.ticket',{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.ticket',start:'top 90%',once:true}});
  gsap.from('.info,.ct-card .btn',{y:30,opacity:0,duration:.7,stagger:.12,scrollTrigger:{trigger:'.ct-card',start:'top 80%',once:true}});

  /* carteirinha: pin + carimbos por rolagem (desktop) / por entrada (mobile) */
  const mm=gsap.matchMedia();
  mm.add('(min-width:961px) and (min-height:620px)',()=>{
    const N=VAC.dog.length;
    ScrollTrigger.create({trigger:'.cart-pin',start:'top top',end:()=>'+='+(innerHeight*1.1),pin:true,scrub:true,anticipatePin:1,
      onUpdate:s=>{const n=Math.min(N,Math.floor(s.progress*(N+.6)));if(n!==scrollN){scrollN=n;sel=Math.max(0,n-1);paint()}}});
    return()=>{scrollN=0;paint()};
  });
  mm.add('(max-width:960px),(max-height:619px)',()=>{
    ScrollTrigger.create({trigger:'#vacList',start:'top 78%',once:true,onEnter:()=>{
      const o={n:0};gsap.to(o,{n:VAC[S.sp].length,duration:2.4,ease:'none',onUpdate:()=>{const n=Math.floor(o.n);if(n!==scrollN){scrollN=n;sel=Math.max(0,n-1);paint()}}});
    }});
  });
  gsap.from('.booklet',{y:70,rotate:-4,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.cart',start:'top 70%',once:true}});
}else{
  scrollN=VAC.dog.length;paint();
}
addEventListener('load',()=>hasG&&ScrollTrigger.refresh());
})();
