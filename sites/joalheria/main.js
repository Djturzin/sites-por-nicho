/* Aurelle · interface, motion e ateliê 3D (Three.js procedural, carregado sob demanda) */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const root=document.documentElement;
if(hasG){root.classList.add('js');gsap.registerPlugin(ScrollTrigger)}
if(reduce)root.classList.add('rm');
history.scrollRestoration='manual';
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const PI2=Math.PI*2;

/* ============ dados do ateliê ============ */
const METALS={
  amarelo:{n:'ouro amarelo 18k',p:0,m1:'#f6d98a',m2:'#b98526',glow:'#e9b94e'},
  rose:{n:'ouro rosé 18k',p:300,m1:'#f2b9a4',m2:'#b66a54',glow:'#e3a08a'},
  branco:{n:'ouro branco 18k',p:600,m1:'#f3f1ec',m2:'#a7a7a8',glow:'#cfd6e6'}
};
const STONES={
  diamante:{n:'Diamante',ct:'0,40 ct',cut:'lapidação brilhante',p:7800,name:'Solitário Aurora',st:'#dfe8ff',st2:'#8ea3d6'},
  safira:{n:'Safira',ct:'0,80 ct',cut:'lapidação oval',p:3600,name:'Anel Meia-Noite',st:'#7f9dff',st2:'#1b3aa6'},
  esmeralda:{n:'Esmeralda',ct:'0,70 ct',cut:'lapidação esmeralda',p:4200,name:'Anel Jardim',st:'#6fe0a6',st2:'#0b7a48'},
  rubi:{n:'Rubi',ct:'0,60 ct',cut:'lapidação brilhante',p:3300,name:'Anel Brasa',st:'#ff7b92',st2:'#a3102b'}
};
const S={metal:'rose',stone:'diamante',aro:14,finish:'solitario',grav:''};
const subs=[];
const AUR=window.AUR={S,METALS,STONES,p:0,on:f=>subs.push(f),diam:a=>(a+40)/Math.PI};
const brl=n=>'R$ '+(Math.round(n/10)*10).toLocaleString('pt-BR');
const price=()=>3900+METALS[S.metal].p+STONES[S.stone].p+(S.finish==='pave'?1900:0)+(S.aro-14)*45;

/* ============ geometria 2D das lapidações (hero, guia, ofício) ============ */
const pt=(a,r)=>[Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r];
function brilliant2D(){
  const g=[],T=[],Sx=[],F=[];
  for(let k=0;k<16;k++)g.push(pt(-90+k*22.5,1));
  for(let i=0;i<8;i++){T.push(pt(-90+i*45,.57));Sx.push(pt(-90+(i+.5)*45,.79))}
  F.push({k:'table',p:T});
  for(let i=0;i<8;i++){
    const i1=(i+1)%8,im=(i+7)%8;
    F.push({k:'star',p:[T[i],T[i1],Sx[i]]});
    F.push({k:'bezel',p:[T[i],Sx[i],g[2*i],Sx[im]]});
    F.push({k:'girdle',p:[Sx[i],g[2*i],g[2*i+1]]});
    F.push({k:'girdle',p:[Sx[i],g[2*i+1],g[(2*i+2)%16]]});
  }
  return{F,outline:g};
}
function emerald2D(){
  const out=s=>[[-.72+.26,-1],[.72-.26,-1],[.72,-1+.26],[.72,1-.26],[.72-.26,1],[-.72+.26,1],[-.72,1-.26],[-.72,-1+.26]].map(p=>[p[0]*s,p[1]*s]);
  const rings=[1,.84,.68,.52,.36];
  const F=[];
  for(let r=0;r<rings.length-1;r++){const a=out(rings[r]),b=out(rings[r+1]);for(let i=0;i<8;i++){const j=(i+1)%8;F.push({k:'step',p:[a[i],a[j],b[j],b[i]]})}}
  F.push({k:'table',p:out(rings[rings.length-1])});
  return{F,outline:out(1)};
}
const poly=(p,cx,cy,rx,ry)=>p.map(v=>(cx+v[0]*rx).toFixed(1)+','+(cy+v[1]*ry).toFixed(1)).join(' ');

/* ============ HERO: gema girando + raios ============ */
function buildHero(){
  const svg=$('#heroGem');if(!svg)return;
  const {F,outline}=brilliant2D();
  const pal=['#ffffff','#e4ecff','#bccbf0','#f7ead3','#a4b6e4','#f0f4ff','#d3def6'];
  let h=`<defs><clipPath id="gClip"><polygon points="${poly(outline,200,200,172,172)}"/></clipPath><linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="hg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cfdcff" stop-opacity=".35"/><stop offset="1" stop-color="#cfdcff" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="200" fill="url(#hg)"/><g id="gemSpin">`;
  F.forEach((f,i)=>{
    const c=pal[(i*5+(f.k==='table'?0:3))%pal.length],o=f.k==='table'?.7:.45+((i*37)%50)/100;
    h+=`<polygon class="fc" points="${poly(f.p,200,200,172,172)}" fill="${c}" fill-opacity="${o.toFixed(2)}" stroke="#fff" stroke-opacity=".55" stroke-width=".8" stroke-linejoin="round"/>`;
  });
  h+=`</g><g clip-path="url(#gClip)"><rect id="sweepR" x="-160" y="0" width="120" height="400" fill="url(#sweep)" transform="skewX(-18)" opacity=".8"/></g>`;
  svg.innerHTML=h;
  const rays=$('#rays');
  if(rays){let r='<g stroke="#d8b26a" stroke-width=".6" fill="none">';for(let i=0;i<36;i++){const a=pt(i*10,200);r+=`<line x1="200" y1="200" x2="${(200+a[0]).toFixed(1)}" y2="${(200+a[1]).toFixed(1)}" opacity="${i%3?'.18':'.4'}"/>`}rays.innerHTML=r+'</g>'}
  if(hasG&&!reduce){
    gsap.to('#gemSpin',{rotation:360,svgOrigin:'200 200',duration:110,ease:'none',repeat:-1});
    $$('.fc',svg).forEach(p=>gsap.to(p,{attr:{'fill-opacity':Math.min(1,.25+Math.random()*.75)},duration:.8+Math.random()*1.8,repeat:-1,yoyo:true,ease:'sine.inOut',delay:Math.random()*2}));
    gsap.fromTo('#sweepR',{x:0},{x:620,duration:2.2,ease:'power2.inOut',repeat:-1,repeatDelay:2.6});
    if(rays)gsap.to(rays,{rotation:360,duration:240,ease:'none',repeat:-1});
  }
}
function gemIcon(kind,c1,c2){
  const {F,outline}=kind==='emerald'?emerald2D():brilliant2D();
  const sx=kind==='oval'?.82:1,sy=kind==='oval'?1:1;
  const id='gi'+Math.random().toString(36).slice(2,7);
  let s=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
  const rx=kind==='emerald'?36:46*sx,ry=kind==='emerald'?44:46*(kind==='oval'?1.0:1);
  F.forEach((f,i)=>{s+=`<polygon points="${poly(f.p,50,50,rx,ry)}" fill="url(#${id})" fill-opacity="${(.55+((i*29)%40)/100).toFixed(2)}" stroke="#fff" stroke-opacity=".5" stroke-width=".6" stroke-linejoin="round"/>`});
  return s+'</svg>';
}
function buildCut(){
  const svg=$('#cutArt');if(!svg)return;
  const {F,outline}=brilliant2D();
  let s='<g fill="none" stroke="#a4b6e4" stroke-width="1.2" stroke-linejoin="round">';
  F.forEach(f=>{s+=`<polygon class="dr" points="${poly(f.p,200,150,128,128)}"/>`});
  s+=`<polygon class="dr" points="${poly(outline,200,150,128,128)}" stroke="#fff"/><circle class="dr" cx="200" cy="150" r="146" stroke-dasharray="2 7" opacity=".5"/>`;
  s+='</g><text x="200" y="298" text-anchor="middle" fill="#a4b6e4" font-size="11" font-family="Hanken Grotesk, sans-serif" letter-spacing="2">57 FACETAS · LAPIDAÇÃO BRILHANTE</text>';
  svg.innerHTML=s;
}

/* ============ cabeçalho, menu, âncoras ============ */
let lenis=null;
const top=$('#top'),burger=$('#burger'),sheet=$('#sheet'),bar=$('#bar');
function setMenu(o){
  burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
  sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',!o);
  if(lenis)o?lenis.stop():lenis.start();
}
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
function goTo(sel){
  const el=$(sel);if(!el)return;
  let y=el.getBoundingClientRect().top+scrollY;
  if(sel==='#atelie')y+=2;
  lenis?lenis.scrollTo(y,{duration:1.5}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const h=a.getAttribute('href');if(h.length<2)return;
  e.preventDefault();setMenu(false);
  if(a.dataset.pick){set('stone','diamante');set('metal','rose');set('finish','solitario');syncInputs()}
  setTimeout(()=>goTo(h),sheet.classList.contains('open')?10:0);
});
function onScroll(){
  top.classList.toggle('sc',scrollY>24);
  const m=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const links=$$('.menu a');
function buildNav(){
  const ids=['atelie','oficio','colecao','pedras','recados','visita'].map(id=>document.getElementById(id)).filter(Boolean);
  const upd=()=>{
    let cur=null;
    ids.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.3)cur=el.id});
    links.forEach(a=>a.classList.toggle('on',a.dataset.sec===cur));
  };
  addEventListener('scroll',upd,{passive:true});upd();
}

/* ============ configurador: estado, resumo, WhatsApp ============ */
const panel=$('#panel'),viewer=$('#ringStage');
function set(k,v){
  if(S[k]===v)return;
  S[k]=v;refresh();subs.forEach(f=>f(k));
}
function syncInputs(){
  $$('input[type=radio]',panel).forEach(r=>{r.checked=S[r.name]===r.value});
  $('#aro').value=S.aro;
}
function refresh(){
  const M=METALS[S.metal],St=STONES[S.stone];
  viewer.style.setProperty('--m1',M.m1);viewer.style.setProperty('--m2',M.m2);
  viewer.style.setProperty('--st',St.st);viewer.style.setProperty('--st2',St.st2);
  const d=AUR.diam(S.aro);
  $('#aroOut').textContent=S.aro;
  $('#aroMm').textContent=' · Ø '+d.toFixed(1).replace('.',',')+' mm';
  const nm=St.name+(S.finish==='pave'?' Pavê':'');
  $('#sumName').textContent=nm;
  $('#sumDesc').textContent=`${M.n[0].toUpperCase()+M.n.slice(1)} · ${St.n.toLowerCase()} de ${St.ct} (${St.cut}) · aro ${S.aro}`+(S.finish==='pave'?' · pavê de diamantes nas laterais':'');
  $('#sumPrice').textContent=brl(price());
  const msg=['Olá, Aurelle! Montei esta joia no site e queria conversar:',
    `• Peça: ${nm}`,`• Metal: ${M.n}`,`• Pedra: ${St.n} de ${St.ct}, ${St.cut}`,
    `• Aro ${S.aro} (Ø ${d.toFixed(1).replace('.',',')} mm)`,`• Acabamento: ${S.finish==='pave'?'com pavê':'solitário'}`,
    S.grav?`• Gravação interna: "${S.grav}"`:null,`• Estimativa do simulador: ${brl(price())}`].filter(Boolean).join('\n');
  $('#sumWA').href=wa(msg);
}
panel.addEventListener('change',e=>{
  const t=e.target;
  if(t.type==='radio')set(t.name,t.value);
});
$('#aro').addEventListener('input',e=>set('aro',+e.target.value));
$('#grav').addEventListener('input',e=>{S.grav=e.target.value.trim();refresh()});
panel.addEventListener('submit',e=>e.preventDefault());
refresh();

/* ============ guia de pedras ============ */
function buildStones(){
  const kinds={diamante:['round','#ffffff','#b9c7e6'],safira:['oval','#7fa0ff','#1b3aa6'],esmeralda:['emerald','#6fe0a6','#0b7a48'],rubi:['round','#ff7b92','#a3102b']};
  const all=$$('.st');
  all.forEach(el=>{
    const k=kinds[el.dataset.k];$('.gm',el).innerHTML=gemIcon(k[0],k[1],k[2]);
    const btn=$('.st-h',el);
    const open=()=>all.forEach(o=>{const on=o===el;o.classList.toggle('on',on);$('.st-h',o).setAttribute('aria-expanded',on)});
    btn.addEventListener('click',open);
    if(matchMedia('(hover:hover) and (min-width:900px)').matches)el.addEventListener('mouseenter',open);
  });
}

/* ============ recados ============ */
function buildQuotes(){
  const qs=$$('.q'),cnt=$('#qCount');let i=0,t=null,hover=false;
  const go=n=>{i=(n+qs.length)%qs.length;qs.forEach((q,k)=>q.classList.toggle('on',k===i));cnt.textContent=`${i+1} / ${qs.length}`};
  $('#qPrev').addEventListener('click',()=>go(i-1));$('#qNext').addEventListener('click',()=>go(i+1));
  const box=$('#quotes');
  box.addEventListener('mouseenter',()=>hover=true);box.addEventListener('mouseleave',()=>hover=false);
  if(!reduce)t=setInterval(()=>{if(!hover&&!document.hidden)go(i+1)},7000);
}

/* ============ motion de rolagem ============ */
function buildMotion(){
  if(!hasG||reduce)return;
  /* intro do hero */
  const tl=gsap.timeline({delay:.15,defaults:{ease:'power3.out'}});
  gsap.set('.hero h1 [data-h]',{yPercent:110,opacity:1});
  tl.to('.hero h1 [data-h]',{yPercent:0,duration:1.2,stagger:.14})
    .fromTo('.hero [data-h]:not(h1 *)',{opacity:0,y:24},{opacity:1,y:0,duration:1,stagger:.1,clearProps:'transform'},.3)
    .fromTo('.hero-gem',{opacity:0,scale:.82},{opacity:1,scale:1,duration:1.8,ease:'power2.out'},.1);
  gsap.to('.hero-in',{scale:.92,opacity:.25,ease:'none',scrollTrigger:{trigger:'.manifesto',start:'top bottom',end:'top 10%',scrub:true}});

  /* manifesto: palavras acendem */
  const big=$('#big');
  big.innerHTML=big.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
  gsap.to('#big .w',{opacity:1,ease:'none',stagger:.12,scrollTrigger:{trigger:big,start:'top 78%',end:'bottom 52%',scrub:true}});
  $$('[data-n]').forEach(el=>{
    const n=+el.dataset.n,o={v:0},suf=el.dataset.suf||'';
    ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>{const v=Math.round(o.v);el.textContent=(el.dataset.sep?v.toLocaleString('pt-BR'):v)+suf}})});
  });

  /* reveals */
  ScrollTrigger.batch('[data-r]',{start:'top 90%',once:true,onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:1.1,stagger:.12,ease:'power3.out'})});

  /* ofício: cartões empilhados */
  const steps=$$('.step');
  steps.forEach((s,i)=>{
    $$('.dr',s).forEach(p=>{const L=Math.ceil(p.getTotalLength?p.getTotalLength():600);p.style.setProperty('--len',L);gsap.set(p,{strokeDashoffset:L})});
    ScrollTrigger.create({trigger:s,start:'top 78%',once:true,onEnter:()=>gsap.to($$('.dr',s),{strokeDashoffset:0,duration:2.2,ease:'power2.inOut',stagger:.08})});
    if(steps[i+1])gsap.to(s,{scale:.93,opacity:.5,ease:'none',scrollTrigger:{trigger:steps[i+1],start:'top 88%',end:'top 24%',scrub:true}});
  });

  /* coleção: rolagem horizontal fixa no desktop */
  gsap.matchMedia().add('(min-width:900px) and (min-height:600px)',()=>{
    const tr=$('#track'),sec=$('#colecao');
    const dist=()=>Math.max(0,tr.scrollWidth-innerWidth+Math.max(24,(innerWidth-1180)/2)*2);
    gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),pin:true,refreshPriority:10,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});
    $$('.piece',tr).forEach((p,i)=>gsap.from(p,{y:50,opacity:0,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:sec,start:'top 70%',once:true}}));
  });

  /* ateliê: câmera acompanha a rolagem (desktop) */
  const chapT=[[.0,'01','Visão geral. Gire e confira o aro.'],[.3,'02','A pedra de perto: cada faceta devolve a luz.'],[.62,'03','O aro por dentro: conforto para o dia todo.'],[.86,'04','Gostou? Mande o resumo ao ateliê.']];
  let ci=-1;
  gsap.matchMedia().add('(min-width:1000px) and (min-height:620px)',()=>{
    ScrollTrigger.create({trigger:'#atelie',start:'top top',end:'bottom bottom',onUpdate:s=>{
      AUR.p=s.progress;
      let k=0;chapT.forEach((c,j)=>{if(s.progress>=c[0])k=j});
      if(k!==ci){ci=k;$('#chapN').textContent=chapT[k][1];$('#chapT').textContent=chapT[k][2]}
    }});
    return()=>{AUR.p=0};
  });
  gsap.from('.stage-head > *',{y:30,opacity:0,duration:1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#atelie',start:'top 70%',once:true}});
}

buildHero();buildCut();buildStones();buildQuotes();buildMotion();buildNav();syncInputs();
if(hasG)addEventListener('load',()=>setTimeout(()=>ScrollTrigger.refresh(),400));

/* =================================================================
   ATELIÊ 3D — anel procedural em Three.js
   Metal: MeshStandardMaterial metálico. Pedra: MeshPhysicalMaterial
   com transmissão, ior, dispersão e reflexo de RoomEnvironment.
   ================================================================= */
const fail=()=>{viewer.classList.remove('is3d');root.classList.add('no3d')};
async function load3D(){
  let THREE,OrbitControls,RoomEnvironment;
  try{
    const m=await Promise.all([import('three'),import('three/addons/controls/OrbitControls.js'),import('three/addons/environments/RoomEnvironment.js')]);
    THREE=m[0];OrbitControls=m[1].OrbitControls;RoomEnvironment=m[2].RoomEnvironment;
  }catch(e){return fail()}
  try{init3D(THREE,OrbitControls,RoomEnvironment)}catch(e){console.warn('3D indisponível',e);fail()}
}
function init3D(THREE,OrbitControls,RoomEnvironment){
  const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  if(!renderer.getContext())throw new Error('sem WebGL');
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  const cv=renderer.domElement;cv.setAttribute('aria-hidden','true');
  viewer.insertBefore(cv,viewer.firstChild);

  const scene=new THREE.Scene();
  const bgc=document.createElement('canvas');bgc.width=bgc.height=256;
  const bgt=new THREE.CanvasTexture(bgc);bgt.colorSpace=THREE.SRGBColorSpace;scene.background=bgt;
  function drawBG(cx){
    const g=bgc.getContext('2d'),gr=g.createRadialGradient(cx*256,118,6,cx*256,128,200);
    gr.addColorStop(0,'#4a382a');gr.addColorStop(.5,'#1c1620');gr.addColorStop(1,'#0a090c');
    g.fillStyle=gr;g.fillRect(0,0,256,256);bgt.needsUpdate=true;
  }

  /* ambiente: RoomEnvironment + barras de luz extras para as facetas faiscarem */
  const pm=new THREE.PMREMGenerator(renderer);
  const envS=new RoomEnvironment();
  const strip=(w,h,x,y,z,k,c)=>{
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));
    m.position.set(x,y,z);m.lookAt(0,0,0);envS.add(m);
  };
  strip(9,2.2,-11,9,8,9,'#ffffff');strip(10,1.6,12,5,-8,7,'#ffe0b0');strip(12,3,0,13,-11,6,'#dfe9ff');strip(6,1.2,6,-2,13,6,'#ffffff');strip(3,3,-12,-2,-6,5,'#ffd7c4');
  scene.environment=pm.fromScene(envS,.03).texture;
  const key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(3,5,4);scene.add(key);

  const camera=new THREE.PerspectiveCamera(30,1,.1,60);
  camera.position.set(3.6,2.3,3.9);
  const controls=new OrbitControls(camera,cv);
  controls.enableDamping=true;controls.dampingFactor=.07;controls.enablePan=false;controls.enableZoom=false;
  controls.minPolarAngle=.45;controls.maxPolarAngle=2.35;
  controls.autoRotate=!reduce;controls.autoRotateSpeed=1.3;
  controls.target.set(0,.2,0);
  cv.style.touchAction='pan-y';

  /* ---------- geometrias de lapidação ---------- */
  function polyMesh(faces){
    const p=[];
    for(const f of faces){
      let cx=0,cy=0,cz=0;f.forEach(v=>{cx+=v[0];cy+=v[1];cz+=v[2]});cx/=f.length;cy/=f.length;cz/=f.length;
      const a=f[0],b=f[1],c=f[2];
      const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      const q=(nx*cx+ny*cy+nz*cz)<0?f.slice().reverse():f;
      for(let k=1;k<q.length-1;k++)p.push(...q[0],...q[k],...q[k+1]);
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;
  }
  function brilliantGeo(sx,sz){
    const P=(a,r,y)=>[Math.sin(a*Math.PI/180)*r*sx,y,Math.cos(a*Math.PI/180)*r*sz];
    const gT=[],gB=[],T=[],St=[],L=[],F=[],C=[0,-.9,0];
    for(let k=0;k<16;k++){gT.push(P(k*22.5,1,.03));gB.push(P(k*22.5,1,-.03))}
    for(let i=0;i<8;i++){T.push(P(i*45,.57,.34));St.push(P((i+.5)*45,.79,.2));L.push(P(i*45,.4,-.52))}
    F.push(T);
    for(let i=0;i<8;i++){
      const i1=(i+1)%8,im=(i+7)%8;
      F.push([T[i],T[i1],St[i]]);F.push([T[i],St[i],gT[2*i],St[im]]);
      F.push([St[i],gT[2*i],gT[2*i+1]]);F.push([St[i],gT[2*i+1],gT[(2*i+2)%16]]);
      F.push([gB[2*i],gB[2*i+1],L[i]]);F.push([gB[2*i+1],L[i1],L[i]]);F.push([gB[2*i+1],gB[(2*i+2)%16],L[i1]]);
      F.push([L[i],L[i1],C]);
    }
    for(let k=0;k<16;k++)F.push([gT[k],gT[(k+1)%16],gB[(k+1)%16],gB[k]]);
    return polyMesh(F);
  }
  function emeraldGeo(){
    const ring=(s,y)=>[[-.46,-1],[.46,-1],[.72,-.74],[.72,.74],[.46,1],[-.46,1],[-.72,.74],[-.72,-.74]].map(p=>[p[0]*s,y,p[1]*s]);
    const R=[ring(1,.03),ring(.88,.12),ring(.75,.21),ring(.62,.29)];
    const Lw=[ring(1,-.03),ring(.8,-.25),ring(.58,-.47),ring(.34,-.66),ring(.1,-.82)];
    const F=[];
    for(let r=0;r<R.length-1;r++)for(let i=0;i<8;i++){const j=(i+1)%8;F.push([R[r][i],R[r][j],R[r+1][j],R[r+1][i]])}
    F.push(R[R.length-1]);
    for(let r=0;r<Lw.length-1;r++)for(let i=0;i<8;i++){const j=(i+1)%8;F.push([Lw[r][i],Lw[r][j],Lw[r+1][j],Lw[r+1][i]])}
    F.push(Lw[Lw.length-1]);
    for(let i=0;i<8;i++){const j=(i+1)%8;F.push([R[0][i],R[0][j],Lw[0][j],Lw[0][i]])}
    return polyMesh(F);
  }

  /* ---------- pedras ---------- */
  const GEMS={
    diamante:{shape:'b',sx:1,sz:1,s:.33,pr:[.74,.74],color:'#ffffff',att:'#ffffff',ad:20,th:1.8,ior:2.4,disp:.9,env:2.6},
    safira:{shape:'b',sx:.86,sz:1.18,s:.32,pr:[.64,.88],color:'#6a86ff',att:'#1a38b8',ad:.5,th:1.6,ior:1.77,disp:.3,env:2.2},
    esmeralda:{shape:'e',sx:1,sz:1,s:.3,pr:[.6,.87],color:'#4fd9a0',att:'#0b8a52',ad:.55,th:1.5,ior:1.58,disp:.2,env:2.2},
    rubi:{shape:'b',sx:1,sz:1,s:.3,pr:[.74,.74],color:'#ff5873',att:'#b50d2c',ad:.5,th:1.6,ior:1.77,disp:.3,env:2.2}
  };
  const geoCache={};
  const geoFor=k=>{const d=GEMS[k],id=d.shape+d.sx+d.sz;return geoCache[id]||(geoCache[id]=d.shape==='e'?emeraldGeo():brilliantGeo(d.sx,d.sz))};

  const gemMat=new THREE.MeshPhysicalMaterial({color:'#fff',metalness:0,roughness:0,transmission:1,thickness:1.5,ior:2.4,dispersion:.9,attenuationColor:new THREE.Color('#fff'),attenuationDistance:20,envMapIntensity:2.4,specularIntensity:1,side:THREE.DoubleSide});
  const metalMat=new THREE.MeshStandardMaterial({color:'#eaa58f',metalness:1,roughness:.17,envMapIntensity:1.35});
  const accMat=new THREE.MeshStandardMaterial({color:'#ffffff',metalness:1,roughness:.02,envMapIntensity:2.4});

  /* ---------- aro (perfil superelíptico com ombros mais largos) ---------- */
  const U=220,V=36,BT=.17,BW=.22;
  const bandPos=new Float32Array(U*V*3),idx=[];
  const bandGeo=new THREE.BufferGeometry();
  for(let i=0;i<U;i++)for(let j=0;j<V;j++){
    const a=i*V+j,b=((i+1)%U)*V+j,c=((i+1)%U)*V+(j+1)%V,d=i*V+(j+1)%V;
    idx.push(a,b,c,a,c,d);
  }
  bandGeo.setIndex(idx);bandGeo.setAttribute('position',new THREE.BufferAttribute(bandPos,3));
  const spw=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
  function fillBand(R){
    for(let i=0;i<U;i++){
      const u=i/U*PI2,k=Math.max(0,Math.sin(u)),w=BW*(1+1.15*Math.pow(k,3.2));
      for(let j=0;j<V;j++){
        const v=j/V*PI2,cx=Math.cos(v),sz=Math.sin(v);
        const x=spw(cx,.5)*BT/2*(cx>0?1:.94),z=spw(sz,.42)*w/2;
        const r=R+x,o=(i*V+j)*3;
        bandPos[o]=r*Math.cos(u);bandPos[o+1]=r*Math.sin(u);bandPos[o+2]=z;
      }
    }
    bandGeo.attributes.position.needsUpdate=true;bandGeo.computeVertexNormals();bandGeo.computeBoundingSphere();
  }
  fillBand(.9);
  {const n=bandGeo.attributes.normal;const o=(0*V+0)*3;if(n.getX(0)<0){const ix=bandGeo.index.array;for(let t=0;t<ix.length;t+=3){const q=ix[t+1];ix[t+1]=ix[t+2];ix[t+2]=q}bandGeo.index.needsUpdate=true;bandGeo.computeVertexNormals()}}
  const band=new THREE.Mesh(bandGeo,metalMat);

  const ring=new THREE.Group();ring.add(band);
  const head=new THREE.Group();ring.add(head);
  const accG=new THREE.Group();ring.add(accG);
  scene.add(ring);

  const gem=new THREE.Mesh(geoFor('diamante'),gemMat);head.add(gem);
  const glintMat=new THREE.MeshPhysicalMaterial({color:'#ffffff',metalness:1,roughness:.03,transparent:true,opacity:.34,envMapIntensity:3.4,depthWrite:false});
  const glint=new THREE.Mesh(gem.geometry,glintMat);glint.scale.setScalar(1.004);gem.add(glint);
  const GY=.31;
  let basket=null,prongs=[];
  function buildHead(k){
    const d=GEMS[k];
    if(basket){head.remove(basket);basket.geometry.dispose()}
    prongs.forEach(p=>{head.remove(p);p.geometry.dispose()});prongs=[];
    const pts=[[.07,0],[.1,.05],[.16,.12],[.22,.2],[.27,.27]].map(p=>new THREE.Vector2(p[0]*d.s/.33*(1),p[1]));
    basket=new THREE.Mesh(new THREE.LatheGeometry(pts,28),metalMat);
    basket.scale.set(Math.max(.8,d.sx*(d.shape==='e'?.8:1)),1,Math.max(.8,d.sz*(d.shape==='e'?.9:1)));
    head.add(basket);
    const px=d.pr[0]*d.s*1.07,pz=d.pr[1]*d.s*1.07;
    for(const [sx,sz] of [[1,1],[-1,1],[1,-1],[-1,-1]]){
      const X=px*sx,Z=pz*sz;
      const cu=new THREE.CatmullRomCurve3([new THREE.Vector3(X*.45,.01,Z*.45),new THREE.Vector3(X*.72,.12,Z*.72),new THREE.Vector3(X*.98,GY-.06,Z*.98),new THREE.Vector3(X*1.0,GY+.01,Z*1.0),new THREE.Vector3(X*.86,GY+.075,Z*.86)]);
      const m=new THREE.Mesh(new THREE.TubeGeometry(cu,18,.03,10),metalMat);
      const tip=new THREE.Mesh(new THREE.SphereGeometry(.034,12,10),metalMat);tip.position.copy(cu.getPoint(1));m.add(tip);
      head.add(m);prongs.push(m);
    }
  }

  /* acabamento pavê: dez brilhantes nos ombros */
  const accGeo=brilliantGeo(1,1),acc=[];
  for(let side=-1;side<=1;side+=2)for(let k=0;k<5;k++){
    const m=new THREE.Mesh(accGeo,accMat);m.userData={u:Math.PI/2+side*(.34+k*.165),sc:.078-k*.006};accG.add(m);acc.push(m);
  }
  let paveS=1;
  function layout(R){
    const y0=R+BT/2;
    head.position.y=y0-.03;
    acc.forEach(m=>{
      const u=m.userData.u,r=R+BT/2-.012;
      m.position.set(Math.cos(u)*r,Math.sin(u)*r,0);m.rotation.set(0,0,u-Math.PI/2);
      m.scale.setScalar(m.userData.sc*paveS);m.visible=paveS>.02;
    });
  }

  /* poeira dourada e brilho de fundo */
  const spr=(a)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.4,`rgba(255,255,255,${a*.35})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)};
  const N=120,dp=new Float32Array(N*3);
  for(let i=0;i<N;i++){const a=Math.random()*PI2,r=1.2+Math.random()*1.6;dp[i*3]=Math.cos(a)*r;dp[i*3+1]=(Math.random()-.5)*3.6;dp[i*3+2]=Math.sin(a)*r}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
  const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.07,map:spr(1),color:'#ffe2b0',transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));
  scene.add(dust);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:spr(.9),color:'#e3a08a',transparent:true,opacity:.34,depthWrite:false,blending:THREE.AdditiveBlending}));
  glow.scale.set(6,6,1);glow.position.set(0,.2,-1.6);scene.add(glow);

  /* ---------- estado → cena ---------- */
  const sim={R:0,paveS:0,pop:1,cur:'diamante'};
  const ringR=a=>AUR.diam(a)/2/10+BT/2;
  const tw=(o,v,opts)=>hasG&&!reduce?gsap.to(o,{...v,...opts}):Object.assign(o,v);
  function applyMetal(anim){
    const M=METALS[S.metal],c=new THREE.Color(M.glow);
    const col={rose:'#eaa58f',amarelo:'#f0c05a',branco:'#ecebe7'}[S.metal],tc=new THREE.Color(col);
    if(anim&&hasG&&!reduce){gsap.to(metalMat.color,{r:tc.r,g:tc.g,b:tc.b,duration:.7,ease:'power2.out'});gsap.to(glow.material.color,{r:c.r,g:c.g,b:c.b,duration:.7})}
    else{metalMat.color.copy(tc);glow.material.color.copy(c)}
    metalMat.roughness=S.metal==='branco'?.14:.17;
  }
  function applyStone(anim){
    const k=S.stone,d=GEMS[k];
    gem.geometry=geoFor(k);glint.geometry=gem.geometry;glintMat.color.set(d.color);gem.scale.setScalar(d.s);gem.position.y=GY;
    gemMat.color.set(d.color);gemMat.attenuationColor.set(d.att);gemMat.attenuationDistance=d.ad;
    gemMat.thickness=d.th;gemMat.ior=d.ior;gemMat.dispersion=d.disp;gemMat.envMapIntensity=d.env;
    buildHead(k);
    if(anim&&hasG&&!reduce){gsap.fromTo(gem.scale,{x:d.s*.55,y:d.s*.55,z:d.s*.55},{x:d.s,y:d.s,z:d.s,duration:.9,ease:'elastic.out(1,.55)'});gsap.fromTo(gem.rotation,{y:-1.2},{y:0,duration:1,ease:'power3.out'})}
  }
  function applySize(anim){
    const R=ringR(S.aro);
    if(anim&&hasG&&!reduce)gsap.to(sim,{R,duration:.8,ease:'power3.out',onUpdate:()=>{fillBand(sim.R);layout(sim.R)}});
    else{sim.R=R;fillBand(R);layout(R)}
  }
  function applyFinish(anim){
    const v=S.finish==='pave'?1:0;
    if(anim&&hasG&&!reduce)gsap.to(sim,{paveS:v,duration:.7,ease:'back.out(1.6)',onUpdate:()=>{paveS=sim.paveS;layout(sim.R)}});
    else{sim.paveS=paveS=v;layout(sim.R)}
  }
  applyMetal(false);applyStone(false);applySize(false);applyFinish(false);
  AUR.on(k=>{if(k==='metal')applyMetal(true);else if(k==='stone')applyStone(true);else if(k==='aro')applySize(true);else if(k==='finish')applyFinish(true)});

  /* ---------- controles de zoom / giro ---------- */
  let zoom=1;
  const zr=$('#zRange'),spin=$('#spin');
  const setZ=v=>{zoom=Math.min(1.6,Math.max(.55,v));zr.value=zoom};
  $('#zIn').addEventListener('click',()=>setZ(zoom+.14));
  $('#zOut').addEventListener('click',()=>setZ(zoom-.14));
  zr.addEventListener('input',()=>setZ(+zr.value));
  cv.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();setZ(zoom-e.deltaY*.004)}},{passive:false});
  cv.addEventListener('dblclick',()=>setZ(zoom>1.2?1:1.55));
  spin.addEventListener('click',()=>{
    controls.autoRotate=!controls.autoRotate;
    spin.setAttribute('aria-pressed',controls.autoRotate);
    spin.setAttribute('aria-label',controls.autoRotate?'Pausar giro automático':'Retomar giro automático');
  });
  if(reduce){spin.setAttribute('aria-pressed','false');spin.setAttribute('aria-label','Retomar giro automático')}
  const hint=$('#hint');
  cv.addEventListener('pointerdown',()=>hint.classList.add('off'),{once:true});
  setTimeout(()=>hint.classList.add('off'),9000);

  /* ---------- câmera guiada pela rolagem ---------- */
  const KF=[[0,0,1],[.28,0,1],[.42,1,.52],[.6,1,.52],[.74,2,.8],[.86,2,.8],[1,0,1]];
  const POSES=[{ty:.42},{ty:0},{ty:-.35}];
  function cam(p){
    for(let i=0;i<KF.length-1;i++){
      const a=KF[i],b=KF[i+1];
      if(p<=b[0]){
        const t=Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0]||1))),e=t*t*(3-2*t);
        const ta=POSES[a[1]].ty,tb=POSES[b[1]].ty;
        return[ta+(tb-ta)*e,a[2]+(b[2]-a[2])*e,a[1],b[1],e];
      }
    }
    return[.2,1];
  }
  const stoneY=()=>head.position.y+GY-.03;
  let base=5.3,wide=false,shiftPx=0;
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);camera.aspect=w/h;
    wide=matchMedia('(min-width:1000px) and (min-height:620px)').matches;
    let cx=.5;
    if(wide){
      const pr=panel.getBoundingClientRect(),vr=viewer.getBoundingClientRect();
      const free=Math.max(300,pr.left-vr.left);cx=free/2/w;
      shiftPx=Math.round(w/2-free/2);
      camera.setViewOffset(w,h,shiftPx,0,w,h);
    }else{camera.clearViewOffset();shiftPx=0}
    drawBG(cx);
    base=Math.max(5.6,5.8/camera.aspect);if(wide)base=6.9;
    camera.updateProjectionMatrix();
  }
  const host=viewer;
  new ResizeObserver(resize).observe(host);addEventListener('resize',resize);
  resize();

  /* ---------- laço de render ---------- */
  let vis=true,last=performance.now();
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting},{rootMargin:'120px'}).observe(host);
  const tmp=new THREE.Vector3(),off=new THREE.Vector3();
  const dir=new THREE.Vector3();
  function frame(now){
    requestAnimationFrame(frame);
    if(!vis||document.hidden){last=now;return}
    const dt=Math.min(.05,(now-last)/1000);last=now;
    const [ty0,dm,ia,ib,e]=cam(reduce?0:AUR.p);
    let ty=ty0;
    if(ia===1||ib===1){const sy=stoneY()-.04;ty=ia===1&&ib===1?sy:(ia===1?sy+(POSES[ib].ty-sy)*e:POSES[ia].ty+(sy-POSES[ia].ty)*e)}
    const kk=1-Math.pow(.002,dt);
    off.copy(camera.position).sub(controls.target);
    controls.target.y+=(ty-controls.target.y)*kk;
    const want=base*dm/zoom,cur=off.length();
    off.setLength(cur+(want-cur)*kk);
    camera.position.copy(controls.target).add(off);
    controls.update();
    if(!reduce){
      const pa=dg.attributes.position;
      for(let i=0;i<N;i++){let y=pa.getY(i)+dt*.12*(1+(i%5)*.2);if(y>1.9)y=-1.9;pa.setY(i,y)}
      pa.needsUpdate=true;dust.rotation.y+=dt*.04;
      glow.material.opacity=.3+Math.sin(now/1400)*.05;
    }
    renderer.render(scene,camera);
  }
  requestAnimationFrame(frame);
  viewer.classList.add('is3d');
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
}
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();load3D()}},{rootMargin:'900px 0px'});
  io.observe(viewer);
}else load3D();
})();
