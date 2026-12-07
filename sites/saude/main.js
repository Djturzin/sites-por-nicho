(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const anim=hasG&&!reduce;
if(hasG)gsap.registerPlugin(ScrollTrigger);
if(anim)document.documentElement.classList.add('anim');

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);}
}
const goTo=(sel)=>{
  const el=$(sel);if(!el)return;
  const off=sel==='#hero'?0:(sel==='#agendar'?-10:-70);
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.6,easing:t=>1-Math.pow(1-t,4)});
  else window.scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:reduce?'auto':'smooth'});
};

/* ---------- menu / anchors ---------- */
const body=document.body,burger=$('#burger');
const setMenu=o=>{body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');if(lenis){o?lenis.stop():lenis.start()}else body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(!body.classList.contains('menu-open')));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();const was=body.classList.contains('menu-open');
  if(was)setMenu(false);
  setTimeout(()=>goTo(a.dataset.go),was?60:0);
}));
addEventListener('resize',()=>{if(innerWidth>819&&body.classList.contains('menu-open'))setMenu(false)});

/* ---------- footer reveal ---------- */
const main=$('#main'),foot=$('#foot');
const setFoot=()=>{main.style.marginBottom=foot.offsetHeight+'px'};

/* ---------- hero headline ---------- */
(function(){
  const h=$('#h1');const frag=document.createDocumentFragment();
  const words=(txt,wrap)=>txt.split(/(\s+)/).forEach(t=>{
    if(!t)return;
    if(/^\s+$/.test(t)){wrap.appendChild(document.createTextNode(' '));return}
    const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.appendChild(s);wrap.appendChild(w);
  });
  h.childNodes.forEach(n=>{
    if(n.nodeType===3)words(n.textContent,frag);
    else{const c=n.cloneNode(false);words(n.textContent,c);frag.appendChild(c)}
  });
  h.innerHTML='';h.appendChild(frag);
  if(anim)gsap.from('#h1 .w>span',{yPercent:110,rotate:3,duration:1.1,ease:'power4.out',stagger:.07,delay:.15});
})();

/* ---------- reveals ---------- */
if(anim){
  $$('.rv').forEach(el=>{
    gsap.fromTo(el,{y:34,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
  });
  // sheets: overlap entrance
  $$('.sheet').forEach(s=>{
    gsap.fromTo(s,{scaleX:.9,borderTopLeftRadius:120,borderTopRightRadius:120},{scaleX:1,borderTopLeftRadius:56,borderTopRightRadius:56,ease:'none',scrollTrigger:{trigger:s.parentElement,start:'top 100%',end:'top 35%',scrub:true}});
  });
  // scene line-art drawing
  $$('.scene').forEach(sc=>{
    const els=$$('.dr > *',sc);
    els.forEach(e=>{let l=1;try{l=e.getTotalLength()}catch(_){}e.style.strokeDasharray=l;e.style.strokeDashoffset=l;e.style.fillOpacity=0});
    gsap.to(els,{strokeDashoffset:0,fillOpacity:1,duration:1.5,ease:'power2.inOut',stagger:.09,scrollTrigger:{trigger:sc,start:'top 75%',once:true},onComplete:()=>els.forEach(e=>{e.style.strokeDasharray='none'})});
  });
  // hero parallax
  const art=$('#heroArt');
  if(art&&matchMedia('(pointer:fine)').matches){
    const xt=gsap.quickTo('.hero-blob','x',{duration:1.2,ease:'power3'}),yt=gsap.quickTo('.hero-blob','y',{duration:1.2,ease:'power3'});
    $('#hero').addEventListener('mousemove',e=>{xt((e.clientX/innerWidth-.5)*24);yt((e.clientY/innerHeight-.5)*18)});
  }
  // magnetic buttons
  if(matchMedia('(pointer:fine)').matches)$$('[data-mag]').forEach(b=>{
    const qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.25);qy((e.clientY-r.top-r.height/2)*.35)});
    b.addEventListener('mouseleave',()=>{qx(0);qy(0)});
  });
  // cartas: slight settle as they stack
  $$('.carta').forEach((c,i)=>{
    gsap.fromTo(c,{scale:.96},{scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top 100%',end:'top 40%',scrub:true}});
  });
}

/* ---------- tabs / bento ---------- */
const T=[
 {k:'Clínica geral e check-up',h:'Uma consulta que começa pela sua história, não pelo prontuário.',p:'Dor de cabeça que não passa, exames que você não entendeu, check-up anual ou aquele cansaço sem nome. A gente investiga com calma, explica em português claro e combina o que fazer a seguir.',l:['Check-up e prevenção','Acompanhamento de condições crônicas','Leitura de exames, explicada com calma','Encaminhamento quando precisa de outro olhar'],n:'Quando faz sentido, conversamos com o dentista e a psicóloga da clínica, sempre com a sua autorização.',b:'Marcar com a médica',a:'Escuta ativa, exame cuidadoso e um plano escrito para você levar para casa.',bh:'Tempo',bs:'50′',bt:'de consulta, em média'},
 {k:'Odontologia para quem tem receio',h:'Dentista que pergunta antes de encostar.',p:'Limpeza, restauração, avaliação ou aquele canal adiado há anos. Você combina um sinal de pausa, entende cada passo antes de ele acontecer e escolhe o ritmo.',l:['Avaliação e limpeza','Tratamentos restauradores','Atendimento acolhedor para quem sente ansiedade','Orientação de higiene feita para a sua rotina'],n:'Na primeira visita podemos só conversar e conhecer a sala, sem nenhum procedimento.',b:'Marcar com o dentista',a:'Cada passo é explicado antes. Levantou a mão, a gente para.',bh:'Combinado',bs:'Pausa',bt:'sempre que você pedir'},
 {k:'Psicoterapia',h:'Terapia no seu tempo, com sigilo e sem julgamento.',p:'Ansiedade, luto, transições, cansaço de tudo. A primeira conversa serve para você sentir se faz sentido, sem compromisso de continuar. Você não precisa chegar com a história pronta.',l:['Psicoterapia individual','Presencial ou por vídeo','Sigilo protegido pelo código de ética','Diálogo com o médico, só se você quiser'],n:'Psicologia não substitui atendimento de urgência. Em crise, ligue 188 (CVV) ou 192 (SAMU).',b:'Marcar com a psicóloga',a:'Um espaço seguro para falar, com a frequência que fizer sentido para você.',bh:'Sigilo',bs:'100%',bt:'como determina o código de ética'}
];
const bento=$('#bento'),tabs=$$('#tabs button'),ind=$('#ind');
const place=()=>{const b=tabs.find(x=>x.getAttribute('aria-selected')==='true');ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`};
const fill=d=>{
  $('#bK').textContent=d.k;$('#bH').textContent=d.h;$('#bP').textContent=d.p;
  $('#bL').innerHTML=d.l.map(x=>`<li>${x}</li>`).join('');$('#bN').textContent=d.n;$('#bBtn').textContent=d.b;
  $('#bA').textContent=d.a;$('#bBh').textContent=d.bh;$('#bBs').textContent=d.bs;$('#bBt').textContent=d.bt;
};
let cur=0;
const pick=i=>{
  if(i===cur)return;cur=i;
  tabs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
  bento.setAttribute('aria-labelledby','tab'+i);place();bento.dataset.t=i;
  const sw=$$('.swap');
  if(anim){
    gsap.to(sw,{opacity:0,y:-10,duration:.22,stagger:.015,ease:'power2.in',onComplete:()=>{fill(T[i]);gsap.fromTo(sw,{opacity:0,y:16},{opacity:1,y:0,duration:.6,stagger:.05,ease:'power3.out'})}});
  }else fill(T[i]);
};
tabs.forEach((b,i)=>{
  b.addEventListener('click',()=>pick(i));
  b.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(i+(e.key==='ArrowRight'?1:2))%3;pick(n);tabs[n].focus()}
  });
});

/* ---------- checklist / faq ---------- */
$$('#plan button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
$$('#faq .q').forEach(q=>q.querySelector('button').addEventListener('click',()=>{
  const o=!q.classList.contains('open');
  $$('#faq .q.open').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
  if(o){q.classList.add('open');q.querySelector('button').setAttribute('aria-expanded','true')}
}));

/* ---------- 50 min clock ---------- */
const items=$$('#tlList li'),ring=$('#ring'),minEl=$('#min');
const C=565.5;
function clockUpdate(){
  const sec=$('#tlList'),r=sec.getBoundingClientRect();
  const start=innerHeight*.55,total=r.height-(items[items.length-1].offsetHeight*.3);
  let p=(start-r.top)/Math.max(total,1);p=Math.min(1,Math.max(0,p));
  if(reduce)p=1;
  const m=Math.round(p*50);minEl.textContent=m;ring.style.strokeDashoffset=C*(1-p);
  let act=0;items.forEach((li,i)=>{if(m>=+li.dataset.m)act=i});
  items.forEach((li,i)=>li.classList.toggle('on',i===act&&(p>0||i===0)));
}

/* ---------- the journey path ---------- */
const svg=$('#path'),pD=$('#pDraw'),pU=$('#pUnder'),pen=$('#pPen');
let samples=[],total=0,dotInfo=[],mainTop=0,curLen=0,built=false;
const offPos=(el,root)=>{let x=0,y=0,e=el;while(e&&e!==root){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y}};
function build(){
  const W=main.clientWidth,H=main.scrollHeight;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
  const mob=W<820;
  const dots=$$('.dot[data-stop]').filter(d=>getComputedStyle(d).display!=='none');
  const pts=dots.map(d=>{const o=offPos(d,main);return{x:o.x+d.offsetWidth/2,y:o.y+d.offsetHeight/2,el:d}});
  const gl=mob?17:Math.max(26,W*.035),gr=mob?17:W-Math.max(26,W*.035);
  const all=[];let side=0;
  pts.forEach((p,i)=>{
    if(i>0){
      const a=pts[i-1],dy=p.y-a.y,n=Math.max(1,Math.round(dy/760));
      for(let k=1;k<=n;k++){
        side^=1;
        const wob=mob?(side?24:10):0;
        all.push({x:mob?17+wob*.5:(side?gr:gl),y:a.y+dy*k/(n+1)});
      }
    }
    all.push(p);
  });
  // start line a bit above first dot
  let d=`M${all[0].x} ${all[0].y}`;
  for(let i=1;i<all.length;i++){const a=all[i-1],b=all[i],k=(b.y-a.y)*.5;d+=`C${a.x} ${a.y+k} ${b.x} ${b.y-k} ${b.x} ${b.y}`}
  pD.setAttribute('d',d);pU.setAttribute('d',d);
  total=pD.getTotalLength();
  pD.style.strokeDasharray=total;
  // samples
  samples=[];const step=6;for(let l=0;l<=total;l+=step){const q=pD.getPointAtLength(l);samples.push({l,x:q.x,y:q.y})}
  // dot lengths
  const tmp=document.createElementNS('http://www.w3.org/2000/svg','path');
  dotInfo=pts.map(p=>{let best=0,bd=1e9;for(const s of samples){const dd=Math.abs(s.y-p.y)+Math.abs(s.x-p.x)*.2;if(dd<bd){bd=dd;best=s.l}}return{el:p.el,l:best}});
  built=true;update(true);
}
function lenAtY(y){
  let lo=0,hi=samples.length-1;
  while(lo<hi){const m=(lo+hi)>>1;if(samples[m].y<y)lo=m+1;else hi=m}
  return samples[lo].l;
}
function update(snap){
  if(!built)return;
  if(reduce){curLen=total}
  else{
    const target=lenAtY(scrollY+innerHeight*.62-mainTop);
    curLen=snap?target:curLen+(target-curLen)*.16;
    if(Math.abs(target-curLen)<.5)curLen=target;
  }
  pD.style.strokeDashoffset=total-curLen;
  const i=Math.min(samples.length-1,Math.max(0,Math.round(curLen/6)));const s=samples[i];
  pen.setAttribute('cx',s.x);pen.setAttribute('cy',s.y);pen.style.opacity=(curLen<2||curLen>=total-2)&&!reduce?0:1;
  if(reduce)pen.style.opacity=0;
  dotInfo.forEach(o=>o.el.classList.toggle('on',curLen>=o.l-4));
}
const tick=()=>{update();clockUpdate();requestAnimationFrame(tick)};

/* ---------- rail ---------- */
if(hasG){
  const rail=$$('#rail li');
  $$('.stop[data-stop-i]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 60%',end:'bottom 60%',onToggle:t=>{if(t.isActive)rail.forEach(li=>li.classList.toggle('on',+li.dataset.i===+s.dataset.stopI))}}));
  ScrollTrigger.create({trigger:'#hero',start:'top top',end:'bottom 50%',onToggle:t=>{if(t.isActive)rail.forEach(li=>li.classList.remove('on'))}});
}

/* ---------- init ---------- */
let rt;
const init=()=>{setFoot();place();build();if(hasG)ScrollTrigger.refresh()};
const debounced=()=>{clearTimeout(rt);rt=setTimeout(init,180)};
addEventListener('resize',debounced);
if('ResizeObserver' in window){let lastH=0;new ResizeObserver(()=>{const h=main.scrollHeight;if(Math.abs(h-lastH)>2){lastH=h;debounced()}}).observe(main)}
addEventListener('load',init);
(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>setTimeout(init,50));
init();
requestAnimationFrame(tick);
})();
