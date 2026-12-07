(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const brl=n=>'R$ '+n.toLocaleString('pt-BR');
const WA='5500000000000';

/* ---------- dados do cardápio ---------- */
const MENU=[
 {id:'unhas',label:'Unhas',items:[
  ['gel','Esmaltação em gel','Cor que dura até 3 semanas, com cuidado de cutícula.',70,45],
  ['mani','Manicure + pedicure','Clássico, com esfoliação e hidratação.',95,90],
  ['fibra','Alongamento em fibra','Formato e comprimento à sua escolha.',220,150],
  ['art','Nail art autoral','Mão toda: francesinha, cromado, desenhos.',60,40],
  ['manut','Manutenção de alongamento','A cada 3 semanas para manter o brilho.',150,100],
  ['spa','Spa dos pés','Escalda-pés, esfoliação e massagem.',90,60]]},
 {id:'cabelo',label:'Cabelo',items:[
  ['corte','Corte feminino','Análise de rosto e textura antes da tesoura.',130,60],
  ['escova','Escova modelada','Lisa, ondas ou babyliss.',80,45],
  ['cor','Coloração de raiz','Tom a tom, com tratamento durante.',190,120],
  ['mechas','Mechas / morena iluminada','Técnica sob medida, mais toner.',480,240],
  ['hidra','Hidratação profunda','Reconstrução com máscara e vapor.',110,50],
  ['penteado','Penteado para festa','Preso, semipreso ou solto com textura.',180,70]]},
 {id:'barba',label:'Barba',items:[
  ['corteM','Corte masculino','Tesoura e máquina, finalização com pomada.',65,40],
  ['barba','Barba na toalha quente','Navalha, óleo e vapor. O clássico.',55,35],
  ['combo','Combo corte + barba','O mais pedido da casa.',110,70],
  ['pezinho','Pezinho e acabamento','Para manter entre um corte e outro.',25,15],
  ['pigm','Pigmentação de barba','Preenche falhas com naturalidade.',70,30],
  ['relax','Relaxamento facial','Esfoliação leve e massagem.',45,20]]},
 {id:'sobr',label:'Sobrancelha',items:[
  ['henna','Design com henna','Desenho, correção e cor por até 15 dias.',60,40],
  ['simples','Design simples','Pinça e linha, formato natural.',40,25],
  ['lami','Brow lamination','Fios alinhados e volume por semanas.',130,60],
  ['lash','Lash lifting','Cílios curvados, sem curvex todo dia.',140,60],
  ['buco','Buço com linha','Rápido e sem irritar.',20,10]]}
];
const BY={};MENU.forEach(c=>c.items.forEach(i=>BY[i[0]]={id:i[0],name:i[1],desc:i[2],price:i[3],min:i[4],cat:c.id}));
const PRESETS={noiva:['fibra','art','penteado','henna'],rei:['combo','relax','pezinho'],express:['gel','escova','simples']};

const state={sel:new Set(),slot:null};

/* ---------- render do cardápio ---------- */
const tabsEl=$('#tabs'),panelsEl=$('#panels'),ind=$('.tab-ind',tabsEl);
MENU.forEach((c,i)=>{
  const t=document.createElement('button');
  t.type='button';t.className='tab';t.id='t-'+c.id;t.setAttribute('role','tab');t.setAttribute('aria-controls','p-'+c.id);t.setAttribute('aria-selected',i===0);
  t.innerHTML=`<span>${c.label}</span><b data-c="${c.id}"></b>`;
  tabsEl.appendChild(t);
  const p=document.createElement('div');
  p.className='panel'+(i===0?' on':'');p.id='p-'+c.id;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',t.id);
  p.innerHTML=c.items.map(it=>`<button type="button" class="svc" data-id="${it[0]}" aria-pressed="false"><span class="ck" aria-hidden="true">✓</span><span class="svc-top"><span class="svc-name">${it[1]}</span><span class="dots"></span><span class="price">${brl(it[3])}</span></span><span class="svc-desc">${it[2]}<small>${it[4]>=60?Math.floor(it[4]/60)+'h'+(it[4]%60?String(it[4]%60).padStart(2,'0'):''):it[4]+' min'}</small></span></button>`).join('');
  panelsEl.appendChild(p);
});
function moveInd(){
  const a=$('.tab[aria-selected=true]',tabsEl);if(!a||!ind)return;
  ind.style.width=a.offsetWidth+'px';ind.style.transform=`translate(${a.offsetLeft-5}px,${a.offsetTop-5}px)`;
}
function openTab(id,animate=true){
  $$('.tab',tabsEl).forEach(t=>t.setAttribute('aria-selected',t.id==='t-'+id));
  $$('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+id));
  moveInd();
  if(animate&&hasG&&!reduce)gsap.from($$('#p-'+id+' .svc'),{y:18,opacity:0,duration:.5,stagger:.05,ease:'power3.out',clearProps:'all'});
}
tabsEl.addEventListener('click',e=>{const t=e.target.closest('.tab');if(t)openTab(t.id.slice(2))});
tabsEl.addEventListener('keydown',e=>{
  const tabs=$$('.tab',tabsEl);const i=tabs.indexOf(document.activeElement);
  if(i<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];n.focus();openTab(n.id.slice(2));}
});
addEventListener('resize',moveInd);
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(moveInd);
moveInd();

/* ---------- agenda ---------- */
const DAYS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const TIMES=[9,10,11,13,14,15,16,17,18];
const week=$('#week');
(function buildWeek(){
  const days=[];const d=new Date();d.setHours(12,0,0,0);
  while(days.length<5){d.setDate(d.getDate()+1);const w=d.getDay();if(w>=2&&w<=6)days.push(new Date(d));}
  let h='<div></div>'+days.map(x=>`<div class="wh">${DAYS[x.getDay()]}<b>${x.getDate()}</b></div>`).join('');
  TIMES.forEach((t,ti)=>{
    h+=`<div class="wt">${t}h</div>`;
    days.forEach((x,di)=>{
      const taken=((di*5+ti*3+x.getDate())%4===0)||(x.getDay()===6&&ti%2===0);
      const lbl=`${DAYS[x.getDay()]} ${String(x.getDate()).padStart(2,'0')}/${String(x.getMonth()+1).padStart(2,'0')} às ${t}h`;
      h+=`<button type="button" class="slot" aria-pressed="false" data-l="${lbl}" ${taken?'disabled aria-label="'+lbl+', ocupado"':'aria-label="'+lbl+'"'}>${t}h</button>`;
    });
  });
  week.innerHTML=h;
})();
week.addEventListener('click',e=>{
  const s=e.target.closest('.slot');if(!s||s.disabled)return;
  const same=s.getAttribute('aria-pressed')==='true';
  $$('.slot',week).forEach(b=>b.setAttribute('aria-pressed','false'));
  if(same)state.slot=null;else{s.setAttribute('aria-pressed','true');state.slot=s.dataset.l;burst(e.clientX,e.clientY);}
  update();
});

/* ---------- estado -> UI ---------- */
const totalObj={v:0};let shown=0;
function fmtTime(m){if(!m)return '—';const h=Math.floor(m/60),r=m%60;return (h?h+'h':'')+(r?(h?String(r).padStart(2,'0'):r+' min'):'');}
function waLink(){
  const items=[...state.sel].map(id=>BY[id]);
  let msg='Olá, Lumi Studio! ';
  if(items.length){
    msg+='Quero montar meu ritual:\n'+items.map(i=>`• ${i.name} (${brl(i.price)})`).join('\n')+`\nTotal estimado: ${brl(items.reduce((a,b)=>a+b.price,0))}`;
  }else msg+='Quero agendar um horário.';
  if(state.slot)msg+=`\nHorário de preferência: ${state.slot}`;
  msg+='\nPode confirmar?';
  return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}
function update(){
  const items=[...state.sel].map(id=>BY[id]);
  const total=items.reduce((a,b)=>a+b.price,0),mins=items.reduce((a,b)=>a+b.min,0);
  $$('.svc').forEach(b=>b.setAttribute('aria-pressed',state.sel.has(b.dataset.id)));
  $$('.tab b').forEach(b=>{const n=items.filter(i=>i.cat===b.dataset.c).length;b.textContent=n;b.classList.toggle('on',n>0)});
  $('#rcList').innerHTML=items.map(i=>`<li><span>${i.name}</span><span class="d"></span><b>${brl(i.price)}</b><button type="button" data-rm="${i.id}" aria-label="Remover ${i.name}">×</button></li>`).join('');
  $('#rcEmpty').classList.toggle('hide',items.length>0);
  $('#rcTime').textContent=fmtTime(mins);
  $('#rcSlot').textContent=state.slot||'a escolher';
  $('#asSlot').textContent=state.slot||'a escolher';
  $('#asCount').textContent=items.length?items.length+(items.length>1?' serviços':' serviço'):'nenhum serviço ainda';
  $('#navCount').textContent=items.length;$('#cartN').textContent=items.length;
  const href=waLink();$$('.js-wa').forEach(a=>a.href=href);
  const cart=$('#cart');cart.classList.toggle('on',items.length>0&&!sumVisible);
  cart.setAttribute('aria-hidden',!(items.length>0&&!sumVisible));
  $('.btn',cart).tabIndex=(items.length>0&&!sumVisible)?0:-1;
  lastCount=items.length;
  if(hasG&&!reduce){
    gsap.to(totalObj,{v:total,duration:.55,ease:'power2.out',onUpdate(){$$('.js-total').forEach(e=>e.textContent=brl(Math.round(totalObj.v)))}});
  }else{totalObj.v=total;$$('.js-total').forEach(e=>e.textContent=brl(total));}
}
let sumVisible=false,lastCount=0;
if('IntersectionObserver' in window){
  const vis=new Map();
  const io=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting));sumVisible=[...vis.values()].some(Boolean);update();},{threshold:.2});
  [$('#receipt'),$('#agendaSum'),$('.foot')].forEach(el=>el&&io.observe(el));
}

panelsEl.addEventListener('click',e=>{
  const b=e.target.closest('.svc');if(!b)return;
  const id=b.dataset.id;
  if(state.sel.has(id))state.sel.delete(id);else{state.sel.add(id);const r=b.querySelector('.ck').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);}
  update();
  if(hasG&&!reduce){gsap.fromTo(b.querySelector('.ck'),{scale:.6},{scale:1.08,duration:.5,ease:'back.out(3)'});bump();}
});
$('#rcList').addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){state.sel.delete(r.dataset.rm);update();}});
$('#rcClear').addEventListener('click',()=>{state.sel.clear();state.slot=null;$$('.slot').forEach(b=>b.setAttribute('aria-pressed','false'));update();});
$$('[data-preset]').forEach(b=>b.addEventListener('click',e=>{
  state.sel=new Set(PRESETS[b.dataset.preset]);
  openTab(BY[PRESETS[b.dataset.preset][0]].cat,false);
  update();burst(e.clientX,e.clientY);bump();
}));
function bump(){if(!hasG||reduce)return;gsap.fromTo('.rp-n,.cart-n',{scale:1.5},{scale:1,duration:.5,ease:'back.out(3)'});gsap.fromTo('.rc-total b',{y:-6},{y:0,duration:.5,ease:'back.out(3)'});}
function burst(x,y){
  if(!hasG||reduce)return;
  const cols=['#c8307e','#ffb3d1','#c9993a','#f1cdb8'];
  for(let i=0;i<9;i++){
    const s=document.createElement('i');s.className='spark';s.style.left=x+'px';s.style.top=y+'px';s.style.background=cols[i%4];document.body.appendChild(s);
    const a=Math.PI*2*i/9+Math.random()*.5,d=30+Math.random()*34;
    gsap.fromTo(s,{x:0,y:0,scale:1,opacity:1},{x:Math.cos(a)*d,y:Math.sin(a)*d,scale:0,opacity:0,duration:.7+Math.random()*.3,ease:'power2.out',onComplete:()=>s.remove()});
  }
}
$$('.heart').forEach(h=>h.addEventListener('click',e=>{
  const on=h.getAttribute('aria-pressed')==='true';const b=$('b',h);
  h.setAttribute('aria-pressed',!on);b.textContent=+b.textContent+(on?-1:1);
  if(!on)burst(e.clientX,e.clientY);
}));

/* ---------- navegação / menu mobile ---------- */
const burger=$('#burger'),mnav=$('#mnav');
function setMenu(o){mnav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');}
burger.addEventListener('click',()=>setMenu(!mnav.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1000)setMenu(false)});
let lenis=null;
function goTo(sel){
  const el=$(sel);if(!el)return;
  const off=sel==='#topo'?0:-10;
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.3,easing:t=>1-Math.pow(1-t,4)});
  else el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go]');if(!a)return;
  e.preventDefault();setMenu(false);goTo(a.dataset.go);
});
$('#navRitual').addEventListener('click',()=>goTo('#receipt'));
$('#cartSum').addEventListener('click',()=>goTo('#receipt'));

/* ---------- movimento ---------- */
function splitWords(el){
  const walk=n=>{
    [...n.childNodes].forEach(c=>{
      if(c.nodeType===3){
        const f=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t=>{
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return;}
          const w=document.createElement('span');w.className='w';w.innerHTML='<span>'+t+'</span>';f.appendChild(w);
        });
        c.replaceWith(f);
      }else if(c.nodeType===1)walk(c);
    });
  };
  walk(el);return $$('.w>span',el);
}

if(reduce||!hasG){
  document.documentElement.classList.add('rm');
}
if(!reduce&&hasG){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    lenis=new Lenis({lerp:.1,wheelMultiplier:1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* hero */
  const h1w=splitWords($('.hero h1'));
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hero .eyebrow',{y:16,opacity:0,duration:.6})
    .from(h1w,{yPercent:110,duration:.9,stagger:.06},.05)
    .from('.hero .lead,.hero .cta-row,.hero .chips',{y:20,opacity:0,duration:.7,stagger:.1},.5)
    .from('.pw .pol, .pw .sticker',{scale:.55,opacity:0,rotation:()=>gsap.utils.random(-18,18),duration:.9,stagger:.12,ease:'back.out(1.6)',clearProps:'scale,opacity,rotation'},.2);

  const mm=gsap.matchMedia();
  mm.add('(min-width:1001px)',()=>{
    /* paralaxe por mouse (wrapper interno) + por scroll (wrapper externo) */
    const hero=$('.hero');
    const q=$$('.pol').map(p=>({x:gsap.quickTo(p,'x',{duration:.9,ease:'power3'}),y:gsap.quickTo(p,'y',{duration:.9,ease:'power3'}),m:+p.dataset.m||16}));
    const mv=e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;q.forEach(o=>{o.x(nx*o.m*-2);o.y(ny*o.m*-2)})};
    hero.addEventListener('pointermove',mv);
    $$('.pw').forEach(w=>gsap.to(w,{y:()=>(+w.dataset.s)*-500,ease:'none',scrollTrigger:{trigger:'.mood',start:'top bottom',end:'top top',scrub:true}}));
    gsap.to('.hero-in',{y:-60,scale:.94,opacity:.25,ease:'none',scrollTrigger:{trigger:'.mood',start:'top bottom',end:'top 10%',scrub:true}});

    /* moodboard: bagunça -> alinhado */
    const cards=$$('.mc');
    const off=[[-330,-40,-16],[-120,160,12],[110,-30,-12],[300,150,15],[-340,80,13],[-80,-120,-10],[200,70,-14],[380,-60,11]];
    const m=gsap.timeline({scrollTrigger:{trigger:'.mood',start:'top top',end:'bottom bottom',scrub:.6}});
    cards.forEach((c,i)=>m.fromTo(c,{x:off[i][0],y:off[i][1],rotation:off[i][2],scale:.9},{x:0,y:0,rotation:i%2?1.2:-1.2,scale:1,ease:'power2.inOut',duration:.5},0));
    m.to('.h-a',{opacity:0,y:-24,duration:.12},.22).fromTo('.h-b',{opacity:0,y:24},{opacity:1,y:0,duration:.12},.3).to({},{duration:.4},.5);
  });
  mm.add('(max-width:1000px)',()=>{
    $$('.mc').forEach((c,i)=>gsap.from(c,{y:60,rotation:i%2?8:-8,opacity:0,scale:.9,duration:.9,ease:'back.out(1.3)',scrollTrigger:{trigger:c,start:'top 92%',once:true}}));
  });

  /* títulos por palavra */
  $$('[data-split]').forEach(h=>{
    if(h.closest('.hero'))return;
    const w=splitWords(h);
    gsap.from(w,{yPercent:110,duration:.9,stagger:.05,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });
  /* entradas */
  gsap.from('.presets,.tabs',{y:24,opacity:0,duration:.7,stagger:.1,scrollTrigger:{trigger:'.presets',start:'top 90%',once:true}});
  gsap.from('.receipt',{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.receipt',start:'top 92%',once:true}});
  gsap.from('.slot',{opacity:0,scale:.8,duration:.4,stagger:{amount:.8,from:'start'},scrollTrigger:{trigger:'#week',start:'top 85%',once:true},clearProps:'all'});
  gsap.from('.agenda-sum',{y:40,opacity:0,duration:.8,scrollTrigger:{trigger:'.agenda-sum',start:'top 92%',once:true}});
  $$('.note').forEach((n,i)=>gsap.from(n,{y:-80,opacity:0,rotation:'+=' +(i%2?9:-9),duration:.9,ease:'bounce.out',scrollTrigger:{trigger:n,start:'top 92%',once:true},clearProps:'opacity'}));
  $$('.stamp').forEach((s,i)=>gsap.from(s,{scale:1.6,opacity:0,duration:.6,delay:i*.12,ease:'power4.in',scrollTrigger:{trigger:'.stamps',start:'top 88%',once:true}}));
  gsap.from('.fin-main .lead,.fin-main .btn,.info,.faq',{y:30,opacity:0,duration:.8,stagger:.12,scrollTrigger:{trigger:'.finale',start:'top 60%',once:true}});
  $$('.stamp b[data-count]').forEach(b=>{
    const end=+b.dataset.count,dec=+b.dataset.dec||0,plus=b.dataset.plus,o={v:0};
    ScrollTrigger.create({trigger:'.stamps',start:'top 88%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.6,ease:'power2.out',onUpdate(){
      const t=dec?o.v.toFixed(1).replace('.',','):Math.round(o.v).toLocaleString('pt-BR');
      b.textContent=t+(plus?'+':'')+(dec?'★':'');}})});
  });
  /* magnéticos */
  if(matchMedia('(hover:hover)').matches)$$('.btn:not(.sm)').forEach(b=>{
    const x=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.18);y((e.clientY-r.top-r.height/2)*.28)});
    b.addEventListener('pointerleave',()=>{x(0);y(0)});
  });
  addEventListener('load',()=>ScrollTrigger.refresh());
}
update();
})();
