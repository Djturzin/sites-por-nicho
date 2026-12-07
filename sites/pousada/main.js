(()=>{
document.documentElement.classList.add('js');
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA='5500000000000';
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

/* ---------- Lenis + ScrollTrigger ---------- */
let lenis=null;
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}
function goTo(sel){
  const el=typeof sel==='string'?$(sel):sel;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:-56,duration:1.3});
  else el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h.length<2)return;
  const t=$(h);if(!t)return;e.preventDefault();closeMenu();goTo(h==='#topo'?document.body:t);
}));

/* ---------- header / menu ---------- */
const hd=$('#hd'),burger=$('#burger'),nav=$('#nav');
const onScroll=()=>hd.classList.toggle('sc',scrollY>30);
addEventListener('scroll',onScroll,{passive:true});onScroll();
function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');lenis&&lenis.start()}
burger.addEventListener('click',()=>{
  const o=!nav.classList.contains('open');
  nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
  if(lenis)o?lenis.stop():lenis.start();
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')));

/* ---------- HERO: cristas procedurais ---------- */
function ridgeSVG(seed,base,amp,color,pines){
  const r=rng(seed),W=1600,H=400,ph=[r()*6,r()*6,r()*6],f=[1.3,2.9,6.1];
  const y=x=>base-amp*(.55*Math.sin(x/W*Math.PI*f[0]*2+ph[0])+.3*Math.sin(x/W*Math.PI*f[1]*2+ph[1])+.15*Math.sin(x/W*Math.PI*f[2]*2+ph[2]));
  let d=`M0 ${H}L0 ${y(0).toFixed(1)}`;
  for(let x=20;x<=W;x+=20)d+=`L${x} ${y(x).toFixed(1)}`;
  d+=`L${W} ${H}z`;
  let t='';
  if(pines){for(let x=30;x<W;x+=24+r()*36){const yy=y(x)+6,h=26+r()*34,w=h*.3;t+=`<path d="M${x} ${yy-h}L${x+w} ${yy}H${x-w}z" fill="${color}"/>`}}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="${color}"/>${t}</svg>`;
}
const RG=[[3,170,90,'#cfd8dd'],[8,200,90,'#b3c3c7'],[14,230,80,'#8fa58b'],[21,270,70,'#5f7f6a'],[33,320,50,'#3d5c4c',true]];
$$('#ridges .ridge').forEach((el,i)=>{const c=RG[i];el.innerHTML=ridgeSVG(c[0],c[1],c[2],c[3],c[4])});
// pássaros
(()=>{const b=$('#birds'),r=rng(5);
  for(let i=0;i<5;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 30 14');
    s.innerHTML='<path d="M1 10C7 2 12 3 15 9 18 3 23 2 29 10"/>';s.style.left=(38+r()*40)+'%';s.style.top=(18+r()*16)+'%';s.style.width=(18+r()*14)+'px';b.appendChild(s);
    if(hasG&&!reduce)gsap.to(s,{x:'+=70',y:'-='+(8+r()*16),duration:6+r()*4,repeat:-1,yoyo:true,ease:'sine.inOut',delay:r()*2});}
})();
if(hasG&&!reduce){
  $$('#ridges .ridge').forEach(el=>{const sp=parseFloat(el.dataset.speed||0);
    gsap.to(el,{yPercent:sp*-120,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})});
  gsap.to('#heroSun',{yPercent:60,scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-in',{yPercent:-10,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'30% top',end:'bottom top',scrub:true}});
  addEventListener('pointermove',e=>{
    if(scrollY>innerHeight)return;const x=e.clientX/innerWidth-.5;
    gsap.to('#ridges',{x:x*-14,duration:1.4,ease:'power3.out',overwrite:true});gsap.to('#heroSun',{x:x*-26,duration:1.6,overwrite:'auto'});
  },{passive:true});
}

/* ---------- UM DIA AQUI ---------- */
(()=>{
  const st=$('#stars'),r=rng(11);
  for(let i=0;i<70;i++){const s=document.createElement('i');s.style.left=r()*100+'%';s.style.top=r()*100+'%';s.style.animationDelay=(r()*3)+'s';const z=1+r()*2;s.style.width=s.style.height=z+'px';st.appendChild(s)}
  if(!hasG||reduce)return;
  document.documentElement.classList.add('pin');
  const cards=$$('#dayCards .dc'),dots=$$('#dayDots li');
  gsap.set(cards,{autoAlpha:0,y:30});gsap.set(cards[0],{autoAlpha:1,y:0});
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#dia',start:'top top',end:'bottom bottom',scrub:.6,
    onUpdate:s=>{const i=Math.min(3,Math.floor(s.progress*4+.0001));dots.forEach((d,k)=>d.classList.toggle('on',k===i))}}});
  // 4 fases de 1 unidade cada (0-4)
  gsap.set('.sk2,.sk3,.sk4,.stars,.moonorb',{opacity:0});
  const fade=(sel,a,b)=>tl.to(sel,{opacity:1,duration:b-a},a);
  tl.to('.sk2',{opacity:1,duration:.7},.55).to('.sk3',{opacity:1,duration:.7},1.6).to('.sk4',{opacity:1,duration:.7},2.6)
    .to('.sk1',{opacity:0,duration:.7},.7).to('.sk2',{opacity:0,duration:.6},1.8).to('.sk3',{opacity:0,duration:.6},2.8)
    .to('.stars',{opacity:1,duration:.8},2.9)
    .fromTo('#sunorb',{left:'22%',top:'62%'},{left:'50%',top:'20%',duration:1.1},0)
    .to('#sunorb',{left:'78%',top:'60%',duration:1.1},1.2)
    .to('#sunorb',{top:'96%',duration:.7,opacity:0},2.3)
    .to('#moonorb',{opacity:1,duration:.5},3.05).fromTo('#moonorb',{left:'78%',top:'38%'},{left:'72%',top:'24%',duration:.9},3.05);
  // cartões
  cards.forEach((c,i)=>{
    if(i>0)tl.to(cards[i-1],{autoAlpha:0,y:-30,duration:.18},i-.14).to(c,{autoAlpha:1,y:0,duration:.22},i-.05);
  });
  tl.to({},{duration:.01},4);
})();

/* ================= TOUR 360° ================= */
const PW=2400,PH=600,TAU=Math.PI*2;
function hills(base,amps,ph,fill,op=1){
  let d=`M0 ${PH}`;const y=x=>base-amps.reduce((s,a,k)=>s+a*Math.sin(TAU*(k+2)*x/PW+ph[k]),0);
  d+=`L0 ${y(0).toFixed(1)}`;for(let x=30;x<=PW;x+=30)d+=`L${x} ${y(x).toFixed(1)}`;d+=`L${PW} ${PH}z`;
  return `<path d="${d}" fill="${fill}" opacity="${op}"/>`;
}
const hy=(base,amps,ph,x)=>base-amps.reduce((s,a,k)=>s+a*Math.sin(TAU*(k+2)*x/PW+ph[k]),0);
function pineT(x,y,h,c){const w=h*.3;return `<path d="M${x} ${y-h}L${x+w*.55} ${y-h*.58}H${x+w*.3}L${x+w*.8} ${y-h*.28}H${x+w*.45}L${x+w} ${y}H${x-w}L${x-w*.45} ${y-h*.28}H${x-w*.8}L${x-w*.3} ${y-h*.58}H${x-w*.55}z" fill="${c}"/><rect x="${x-2}" y="${y-2}" width="4" height="${h*.1}" fill="#5b4332"/>`}
const rtree=(x,y,r,c,c2)=>`<rect x="${x-3}" y="${y-r*.6}" width="6" height="${r*.9}" fill="#5b4332"/><circle cx="${x}" cy="${y-r*1.25}" r="${r}" fill="${c}"/><circle cx="${x-r*.5}" cy="${y-r*.95}" r="${r*.7}" fill="${c2||c}"/><circle cx="${x+r*.55}" cy="${y-r*1.05}" r="${r*.65}" fill="${c2||c}"/>`;
const cloud=(x,y,s,o=.8)=>`<g fill="#fff" opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${70*s}" ry="${16*s}"/><ellipse cx="${x-30*s}" cy="${y-9*s}" rx="${34*s}" ry="${15*s}"/><ellipse cx="${x+22*s}" cy="${y-12*s}" rx="${38*s}" ry="${18*s}"/></g>`;
const rect=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`;
const grad=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((s,i)=>`<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient>`;
const glow=(id,c,o=.9)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const planks=(y,h,c,n,line)=>{let s=rect(0,y,PW,h,c);for(let i=1;i<=n;i++){const yy=y+h*(i/n)**1.25;s+=`<rect x="0" y="${yy}" width="${PW}" height="2" fill="${line}"/>`}return s};

const SCENES=[
{ id:'varanda',name:'Varanda do café',mood:'Manhã',f:[.55,.8,.92,1],bg:'#bcd8e6',
  desc:'Onde o dia começa. Mesa posta, rede armada e a serra ainda coberta de neblina quando o primeiro bule chega.',
  hot:[{x:620,y:.8,l:3,t:'Rede da varanda',d:'Armada de frente para o vale. Cobertor de lã e uma almofada para quem resolver acordar mais tarde.'},{x:1520,y:.78,l:3,t:'Café da manhã',d:'Pães, bolo de fubá, queijo da serra, geleias da casa e café coado na hora. Servido das 7h30 às 10h.'},{x:2050,y:.56,l:1,t:'Horizonte da serra',d:'Em dias limpos dá para ver a crista da serra a mais de 20 km daqui.'}],
  draw(){const r=rng(2),ph=[1.2,.4,2.2];
    const sky=`<defs>${grad('a',[[0,'#aecfe3'],[.55,'#e8e6dc'],[1,'#fbe6cc']])}${glow('s','#fff3d0')}</defs>${rect(0,0,PW,PH,'url(#a)')}<circle cx="1500" cy="290" r="170" fill="url(#s)"/><circle cx="1500" cy="290" r="48" fill="#fff6dc"/>${cloud(300,120,1.3)}${cloud(900,80,1)}${cloud(1650,140,1.5,.7)}${cloud(2100,90,1.1)}`;
    const far=hills(350,[26,14,8],[0,1,2],'#b4c4cf',.95)+hills(385,[22,16,9],[2,.5,1.4],'#93aaae')+rect(0,360,PW,60,'#f7efe0',0,'opacity=".35"');
    let mid=hills(430,[18,9,5],ph,'#6a8c76');
    for(let x=40;x<PW;x+=34+r()*30)mid+=pineT(x,hy(430,[18,9,5],ph,x)+8,38+r()*40,r()<.5?'#3f6150':'#4a7058');
    [[430,'#c88a60'],[1320,'#d6a373'],[1930,'#c88a60']].forEach(([x,c])=>{const y=hy(430,[18,9,5],ph,x)+6;mid+=`<path d="M${x-44} ${y}l44 -46 44 46z" fill="#7d4e38"/>`+rect(x-34,y,68,34,c)+rect(x-8,y+10,16,24,'#5b3b2a')+rect(x+14,y+8,14,12,'#fff3c9')});
    const near=planks(470,130,'#b98a5e',5,'#8f6844')+rect(0,430,PW,12,'#e8dcc8')+Array.from({length:20},(_,i)=>rect(i*120+10,432,10,48,'#e8dcc8')).join('')+rect(0,470,PW,8,'#8a6240')
      +`<path d="M520 440Q620 560 720 440" fill="none" stroke="#7d4e38" stroke-width="5"/><path d="M520 444Q620 570 720 444L720 452Q620 580 520 452z" fill="#c4714f"/><path d="M530 452Q620 556 710 452" fill="none" stroke="#f2b98f" stroke-width="4" stroke-dasharray="14 8"/>`
      +rect(1400,500,240,10,'#7d4e38')+rect(1415,510,10,70,'#6b4230')+rect(1615-25,510,10,70,'#6b4230')+rect(1440,484,70,16,'#fffaf0',8)+`<path d="M1450 484h50l-6 -22h-38z" fill="#fff" stroke="#c4714f" stroke-width="3"/>`+`<circle cx="1565" cy="490" r="13" fill="#f2c36b"/><ellipse cx="1565" cy="477" rx="15" ry="6" fill="#a95a3b"/>`+rect(1535,470,10,18,'#fff')
      +[[250,'#4a7058'],[1100,'#6a8c76'],[1850,'#4a7058'],[2250,'#6a8c76']].map(([x,c])=>`<path d="M${x-24} 540h48l-6 40h-36z" fill="#b25f3f"/><ellipse cx="${x}" cy="520" rx="34" ry="28" fill="${c}"/><circle cx="${x-10}" cy="508" r="5" fill="#f2b98f"/><circle cx="${x+14}" cy="514" r="5" fill="#f2b98f"/>`).join('');
    return{sky,far,mid,near}}},
{ id:'lareira',name:'Sala da lareira',mood:'Noite',f:[.9,.95,.98,1],bg:'#c79f7e',
  desc:'Poltronas fundas, estante de livros, tabuleiros e uma lareira a lenha que costuma segurar a conversa até meia-noite.',
  hot:[{x:1200,y:.62,l:2,t:'Lareira a lenha',d:'Acesa todas as noites entre maio e setembro, com lenha de eucalipto da propriedade.'},{x:2020,y:.5,l:2,t:'Biblioteca de viagem',d:'Cerca de 300 livros, jogos de tabuleiro e um quebra-cabeça de mil peças que ninguém termina.'},{x:650,y:.8,l:3,t:'Sofá de linho',d:'O melhor lugar para ler com uma manta e um chocolate quente da casa.'}],
  draw(){const r=rng(4);
    const sky=`<defs>${grad('w',[[0,'#e3c6a6'],[1,'#c79f7e']])}</defs>${rect(0,0,PW,PH,'url(#w)')}`+Array.from({length:40},(_,i)=>rect(i*60,0,2,PH,'#7d4e38',0,'opacity=".07"')).join('')+rect(0,430,PW,60,'#a67a58')+rect(0,428,PW,4,'#f4efe6');
    let far=`<defs>${grad('n',[[0,'#f3b98e'],[.6,'#8c7bb0'],[1,'#4b4f86']])}<clipPath id="c0"><rect x="0" y="0" width="240" height="250"/></clipPath></defs>`;
    [260,1740].forEach(x=>{far+=`<g transform="translate(${x} 80)">${rect(-10,-10,280,270,'#f4efe6',8)}<g transform="translate(10 10)"><svg width="240" height="250" viewBox="0 0 240 250">${rect(0,0,240,250,'url(#n)')}<path d="M0 190q40 -50 80 -20t80 -30 80 20v90H0z" fill="#3d3f6a"/><path d="M0 220q60 -40 120 -10t120 -20v50H0z" fill="#2f3258"/></svg></g>${rect(128,-10,4,270,'#f4efe6')}${rect(-10,120,280,4,'#f4efe6')}</g>`;far+=`<path d="M${x-30} 60q14 120 -4 240h-30V60z" fill="#a95a3b"/><path d="M${x+300} 60q-14 120 4 240h30V60z" fill="#a95a3b"/>`});
    let mid='';
    // lareira
    mid+=rect(1010,210,380,250,'#a39a8e',6)+rect(1040,240,320,220,'#bdb3a5',4)+rect(1090,290,220,170,'#3a2418',14)+rect(1060,200,280,26,'#7d4e38',6)
      +`<defs>${glow('g','#ffb45a')}</defs><ellipse cx="1200" cy="440" rx="260" ry="110" fill="url(#g)" opacity=".7"/>`
      +`<path d="M1130 450q10-70 40-50 5-60 45 -30 20 30 -5 80z" fill="#f08a3a"/><path d="M1150 450q10-40 30-30 10-34 30 -10 10 20 -4 40z" fill="#ffd27a"/>`
      +rect(1110,445,180,14,'#5b3b2a',6)+rect(1060,170,50,26,'#6a8c76',4)+rect(1260,160,70,36,'#f2b98f',18)
      +rect(1120,110,160,80,'#fffaf0',3)+`<path d="M1130 175l30 -30 22 22 30 -34 36 40v6h-118z" fill="#8fa58b"/><circle cx="1240" cy="132" r="9" fill="#eeb064"/>`;
    // estante
    mid+=rect(1870,110,300,360,'#7d4e38',6);
    for(let s=0;s<4;s++){const y=130+s*86;mid+=rect(1885,y+66,270,8,'#5b3b2a');let x=1890;while(x<2145){const w=10+r()*12,h=34+r()*28;mid+=rect(x,y+66-h,w,h,['#a95a3b','#4a6350','#e0b36a','#6d69a4','#f4efe6','#8fa58b'][Math.floor(r()*6)],1);x+=w+1}}
    // lustres/luz quente
    mid+=`<defs>${glow('l','#ffcf86')}</defs>`+[[700,150],[1600,170]].map(([x,y])=>`<circle cx="${x}" cy="${y+30}" r="110" fill="url(#l)" opacity=".6"/><rect x="${x-1}" y="0" width="2" height="${y}" fill="#5b3b2a"/><path d="M${x-30} ${y+40}q30 -60 60 0z" fill="#f4efe6"/>`).join('');
    let near=planks(470,130,'#8c5f3f',5,'#6b4630')+`<ellipse cx="1200" cy="535" rx="470" ry="44" fill="#a95a3b"/><ellipse cx="1200" cy="535" rx="390" ry="34" fill="none" stroke="#f2b98f" stroke-width="3" stroke-dasharray="10 8"/>`
      +rect(500,420,300,120,'#6d8a79',26)+rect(470,450,60,100,'#5f7d6c',22)+rect(770,450,60,100,'#5f7d6c',22)+rect(530,400,110,70,'#f2e4c9',14)+rect(660,400,110,70,'#e8a77f',14)+rect(510,540,16,16,'#5b3b2a')+rect(770,540,16,16,'#5b3b2a')
      +rect(1560,440,170,100,'#c4714f',28)+rect(1540,470,40,80,'#b25f3f',18)+rect(1710,470,40,80,'#b25f3f',18)+rect(1590,540,12,18,'#5b3b2a')+rect(1690,540,12,18,'#5b3b2a')
      +rect(950,500,500,16,'#5b3b2a',6)+rect(980,516,14,40,'#5b3b2a')+rect(1410,516,14,40,'#5b3b2a')+rect(1050,480,90,20,'#fffaf0',4)+`<ellipse cx="1260" cy="490" rx="26" ry="9" fill="#f4efe6"/><rect x="1236" y="470" width="48" height="20" fill="#f4efe6" opacity="0"/>`
      +`<rect x="2290" y="300" width="6" height="250" fill="#3a2418"/><path d="M2250 300q45 -70 90 0z" fill="#f9e2b0"/><ellipse cx="2293" cy="552" rx="30" ry="8" fill="#3a2418"/>`;
    return{sky,far,mid,near}}},
{ id:'piscina',name:'Piscina e deck',mood:'Tarde',f:[.55,.8,.92,1],bg:'#8fc3dd',
  desc:'Água aquecida a 28°, deck de madeira e espreguiçadeiras de frente para a serra. Toalha e suco de limão entram por conta da casa.',
  hot:[{x:1000,y:.88,l:3,t:'Piscina aquecida',d:'Fica a 28° o ano todo. Aberta das 8h às 20h, com borda infinita e fundo raso para as crianças.'},{x:2030,y:.86,l:3,t:'Espreguiçadeiras',d:'Doze lugares, guarda-sol e uma geladeirinha de suco de limão com hortelã.'},{x:420,y:.68,l:3,t:'Pergolado',d:'Sombra para o almoço ao ar livre. A cozinha serve pratos leves ali mesmo.'}],
  draw(){const r=rng(7),ph=[.8,2.1,.3];
    const sky=`<defs>${grad('a',[[0,'#7fbfdf'],[.6,'#cfe8ee'],[1,'#f7f0dc']])}${glow('s','#fffbe8')}</defs>${rect(0,0,PW,PH,'url(#a)')}<circle cx="760" cy="150" r="130" fill="url(#s)"/><circle cx="760" cy="150" r="38" fill="#fffdf0"/>${cloud(240,150,1.4)}${cloud(1200,100,1.2)}${cloud(1800,170,1.7,.7)}${cloud(2250,110,.9)}`;
    const far=hills(345,[28,16,8],[1,0,2],'#a5bccb')+hills(385,[20,14,9],[2,1,.2],'#7fa3a3');
    let mid=hills(425,[16,8,6],ph,'#5f8a6c');
    for(let x=30;x<PW;x+=46+r()*40)mid+=rtree(x,hy(425,[16,8,6],ph,x)+10,22+r()*20,r()<.5?'#3f7050':'#4f8660','#6aa078');
    const near=rect(0,455,PW,145,'#e8dcc8')+Array.from({length:30},(_,i)=>rect(i*84,455,2,145,'#d2c3a8')).join('')
      +`<defs>${grad('p',[[0,'#8fd3d6'],[1,'#3a9fb4']])}</defs>`+rect(160,500,1500,100,'url(#p)',0)+rect(160,490,1500,16,'#fffaf0',0)+rect(150,486,16,114,'#d2c3a8')+rect(1650,486,16,114,'#d2c3a8')
      +Array.from({length:24},(_,i)=>`<path d="M${200+i*60} ${525+(i%3)*22}q14 -9 30 0t30 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".6"/>`).join('')
      +[1880,2160].map((x,i)=>`<g><path d="M${x} 560l130 -50 14 18 -128 50z" fill="#fffaf0"/><path d="M${x+100} 510l34 -48 14 10 -20 50z" fill="#fffaf0"/><path d="M${x+16} 556l-2 30M${x+120} 524l-2 40" stroke="#7d4e38" stroke-width="5"/><rect x="${x+30}" y="534" width="60" height="12" fill="${i?'#8fa58b':'#c4714f'}" transform="rotate(-21 ${x+30} 534)"/></g>`).join('')
      +`<rect x="2070" y="380" width="6" height="160" fill="#7d4e38"/><path d="M1990 400q82 -60 164 0z" fill="#e8a77f"/><path d="M1990 400q41 -30 82 -60 41 30 82 60z" fill="#c4714f" opacity=".0"/>`
      +rect(300,380,240,10,'#7d4e38')+rect(310,390,10,90,'#7d4e38')+rect(520,390,10,90,'#7d4e38')+Array.from({length:7},(_,i)=>rect(300+i*36,372,10,8,'#5b3b2a')).join('');
    return{sky,far,mid,near}}},
{ id:'jardim',name:'Jardim e horta',mood:'Fim de tarde',f:[.55,.8,.92,1],bg:'#f6c98d',
  desc:'Canteiros de ervas, alface e flores comestíveis. O que é colhido ali às cinco da tarde aparece no prato do jantar.',
  hot:[{x:1000,y:.88,l:3,t:'Horta da casa',d:'Alface, rúcula, manjericão, salsa, tomates e flores comestíveis. Hóspedes podem colher o que quiserem.'},{x:650,y:.66,l:2,t:'Estufa de mudas',d:'Onde nascem as mudas da horta. Às quartas, a Dona Lia mostra como plantar para quem quiser.'},{x:1760,y:.67,l:2,t:'Gazebo do chá',d:'O chá da tarde acontece aqui, das 16h às 18h, com bolo de fubá e broa de milho.'}],
  draw(){const r=rng(9),ph=[2,1,.1];
    const sky=`<defs>${grad('a',[[0,'#f2b07f'],[.5,'#f8d9a0'],[1,'#fbeacb']])}${glow('s','#fff1c4')}</defs>${rect(0,0,PW,PH,'url(#a)')}<circle cx="1950" cy="340" r="190" fill="url(#s)"/><circle cx="1950" cy="340" r="62" fill="#fff0c0"/>${cloud(350,130,1.5,.55)}${cloud(1100,200,1.3,.5)}${cloud(2150,110,1,.55)}`;
    const far=hills(350,[24,14,9],[.4,1.4,2],'#d2a98e',.95)+hills(390,[20,13,8],[1.6,.2,2.2],'#b88e7b');
    let mid=hills(428,[14,9,5],ph,'#8a9a68');
    for(let x=60;x<PW;x+=120+r()*90){const y=hy(428,[14,9,5],ph,x)+8,rr=30+r()*20;mid+=rtree(x,y,rr,'#6f8f52','#86a45f')+Array.from({length:6},()=>`<circle cx="${x+(r()-.5)*rr*2}" cy="${y-rr*1.25+(r()-.5)*rr*1.4}" r="4" fill="#e8913a"/>`).join('')}
    // estufa
    mid+=`<g transform="translate(560 330)">${rect(0,40,180,100,'rgba(255,255,255,.38)',0,'stroke="#f4efe6" stroke-width="3"')}<path d="M-8 44l98 -52 98 52z" fill="rgba(255,255,255,.42)" stroke="#f4efe6" stroke-width="3"/>${rect(88,-6,4,146,'#f4efe6')}${rect(44,40,3,100,'#f4efe6')}${rect(134,40,3,100,'#f4efe6')}<path d="M20 140v-28M60 140v-40M110 140v-32M150 140v-26" stroke="#4f8660" stroke-width="6"/></g>`;
    // gazebo
    mid+=`<g transform="translate(1670 320)"><path d="M-10 36l100 -50 100 50z" fill="#a95a3b"/><path d="M-10 36h200" stroke="#7d4e38" stroke-width="6"/>${[0,40,140,180].map(x=>rect(x,40,8,100,'#f4efe6')).join('')}<path d="M0 90q90 -30 180 0v14q-90 -30 -180 0z" fill="#f2b98f" opacity=".5"/>${rect(60,100,60,10,'#7d4e38')}${rect(70,110,6,30,'#7d4e38')}${rect(104,110,6,30,'#7d4e38')}</g>`;
    let near=rect(0,462,PW,138,'#7e9b5e')+`<path d="M0 470q300 -14 600 0t600 0 600 0 600 0V600H0z" fill="#89a766"/>`;
    for(let i=0;i<3;i++){const y=490+i*34;near+=`<path d="M${280-i*30} ${y}H${1500+i*40}l${20}${26}H${250-i*40}z" fill="#7d4e38"/>`;
      for(let x=300-i*20;x<1480+i*30;x+=32+(i%2)*6)near+=`<path d="M${x} ${y+4}q-8 -22 0 -26 8 4 0 26z" fill="${(x+i)%3?'#4f8660':'#6aa078'}"/>`+((x/32+i)%4<1?`<circle cx="${x}" cy="${y-24}" r="5" fill="${['#e8913a','#f4efe6','#c4714f'][i]}"/>`:'')}
    near+=Array.from({length:8},(_,i)=>`<ellipse cx="${1640+i*70+(i%2)*14}" cy="${520+(i%3)*22}" rx="${28}" ry="8" fill="#d2c3a8" opacity=".9"/>`).join('');
    near+=Array.from({length:14},(_,i)=>`<circle cx="${60+i*170+(i%3)*30}" cy="${540+(i%4)*14}" r="5" fill="${['#f4efe6','#e8913a','#c4714f','#d9b5e0'][i%4]}"/><path d="M${60+i*170+(i%3)*30} ${545+(i%4)*14}v20" stroke="#4f8660" stroke-width="3"/>`).join('');
    return{sky,far,mid,near}}},
{ id:'suite',name:'Suíte Ipê',mood:'Fim de noite',f:[.9,.95,.98,1],bg:'#454877',
  desc:'Cama king com lençol de algodão, edredom de plumas e uma janela grande que emoldura o céu mais estrelado que você vai ver.',
  hot:[{x:1200,y:.66,l:3,t:'Cama king',d:'Colchão firme com pillow top, lençóis de 300 fios e travesseiros de pluma e de fibra, à sua escolha.'},{x:1850,y:.35,l:1,t:'Janela das estrelas',d:'Vidro do chão ao teto, voltado para o leste. As cortinas abrem no controle ao lado da cama.'},{x:330,y:.7,l:1,t:'Banheira de imersão',d:'Banheira de ofurô a lenha ou elétrica, com sais de ervas da horta.'}],
  draw(){const r=rng(12);
    const sky=`<defs>${grad('w',[[0,'#4b4f86'],[1,'#383a6a']])}</defs>${rect(0,0,PW,PH,'url(#w)')}`+Array.from({length:30},(_,i)=>rect(i*84,0,2,PH,'#fff',0,'opacity=".04"')).join('')+rect(0,430,PW,60,'#2f3160');
    let far=`<defs>${grad('n',[[0,'#1e2252'],[1,'#4b4f86']])}</defs>`;
    far+=`<g transform="translate(1600 60)">${rect(-12,-12,524,332,'#f4efe6',6)}<svg x="0" y="0" width="500" height="308" viewBox="0 0 500 308">${rect(0,0,500,308,'url(#n)')}${Array.from({length:50},()=>`<circle cx="${r()*500}" cy="${r()*220}" r="${.8+r()*1.6}" fill="#fff6dc"/>`).join('')}<circle cx="380" cy="70" r="26" fill="#f1ecdc"/><circle cx="392" cy="62" r="24" fill="#1e2252" opacity=".0"/><path d="M0 240q80 -50 160 -20t160 -30 180 20v98H0z" fill="#262a5a"/><path d="M0 280q120 -34 250 -6t250 -14v48H0z" fill="#1d2150"/></svg>${rect(246,-12,8,332,'#f4efe6')}</g>`;
    far+=`<path d="M1560 40q30 140 -2 290h-50V40z" fill="#8c5f7e"/><path d="M2150 40q-30 140 2 290h50V40z" fill="#8c5f7e"/>`;
    // banheira
    far+=`<g transform="translate(150 360)">${rect(0,40,360,72,'#fffaf0',34)}<ellipse cx="180" cy="46" rx="170" ry="20" fill="#8fd3d6"/><path d="M60 40q20 -26 40 0M150 36q20 -28 40 0M240 40q20 -26 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>${rect(40,110,16,20,'#a67a58')}${rect(304,110,16,20,'#a67a58')}${rect(330,-40,10,86,'#c4a46a',4)}${rect(300,-44,50,10,'#c4a46a',4)}</g>`;
    let mid=`<defs>${glow('l','#ffc977')}</defs>`;
    mid+=rect(880,150,640,290,'#8c5f3f',10)+Array.from({length:6},(_,i)=>rect(900+i*104,170,92,250,'#7d4e38',6)).join('')
      +rect(1010,60,380,70,'#fffaf0',3)+`<path d="M1020 120l90 -40 70 22 80 -30 100 40 20 6z" fill="#8fa58b"/><circle cx="1330" cy="82" r="12" fill="#eeb064"/>`;
    [[780,'#a95a3b'],[1560,'#a95a3b']].forEach(([x])=>{mid+=`<circle cx="${x+10}" cy="360" r="150" fill="url(#l)" opacity=".65"/>`+rect(x-34,400,88,70,'#7d4e38',6)+rect(x-30,404,80,28,'#6b4230',3)+rect(x+8,350,4,52,'#c4a46a')+`<path d="M${x-14} 352q24 -46 48 0z" fill="#fff0c8"/>`});
    let near=planks(480,120,'#5a4332',5,'#3f2e22')+`<ellipse cx="1200" cy="560" rx="560" ry="38" fill="#8c5f7e"/><ellipse cx="1200" cy="560" rx="470" ry="28" fill="none" stroke="#f2b98f" stroke-width="3" stroke-dasharray="12 10"/>`
      +rect(840,330,720,170,'#fffaf0',22)+rect(840,470,720,40,'#a95a3b',8)+rect(960,290,210,70,'#f4efe6',30)+rect(1230,290,210,70,'#f4efe6',30)+rect(930,300,60,60,'#e8dcc8',24,'opacity="0"')
      +`<path d="M840 400h720v50q-360 30 -720 0z" fill="#e8a77f"/><path d="M840 400q360 26 720 0" fill="none" stroke="#f2c9a4" stroke-width="4"/>`
      +rect(860,510,12,28,'#5b3b2a')+rect(1528,510,12,28,'#5b3b2a')+rect(1700,500,200,52,'#c4a46a',10)+rect(1700,552,14,18,'#5b3b2a')+rect(1886,552,14,18,'#5b3b2a')+rect(1720,484,60,20,'#fffaf0',8)
      +`<path d="M300 520q-100 20 -200 0v36h200z" fill="#4b3a2b" opacity=".0"/>`;
    return{sky,far,mid,near}}}
];
const svgURI=inner=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${PW} ${PH}" width="${PW}" height="${PH}">${inner}</svg>`)}")`;
const cache={};
const getScene=i=>cache[i]||(cache[i]=(()=>{const L=SCENES[i].draw();return[L.sky,L.far,L.mid,L.near].map(svgURI)})());

(()=>{
  const stage=$('#stage'),layers=$$('.pl',stage),hots=$('#hots'),tabs=$('#tourTabs'),card=$('#hotCard');
  const state={i:0,yaw:0,vel:0,drag:false,auto:true,idle:0,visible:false,target:null};
  let s=1,sw=stage.clientWidth;
  SCENES.forEach((sc,i)=>{const b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');b.id='tab'+i;b.setAttribute('aria-selected',i===0);b.innerHTML=`${sc.name} <i>${sc.mood}</i>`;b.onclick=()=>setScene(i);tabs.appendChild(b)});
  tabs.setAttribute('role','tablist');
  function measure(){const h=stage.clientHeight;s=h/PH;sw=stage.clientWidth}
  const wrap=v=>((v%PW)+PW*1.5)%PW-PW/2;
  function build(){
    const sc=SCENES[state.i];hots.innerHTML='';
    sc.hot.forEach((h,k)=>{const d=document.createElement('div');d.className='hot';d.innerHTML=`<button type="button" aria-label="${h.t}: ver detalhe"><span class="pt">+</span><span class="lb">${h.t}</span></button>`;
      d.firstChild.onclick=e=>{e.stopPropagation();openHot(k)};hots.appendChild(d)});
    const uris=getScene(state.i);layers.forEach((l,k)=>l.style.backgroundImage=uris[k]);
    stage.style.background=sc.bg;
    $('#sceneName').textContent=sc.name;$('#sceneMood').textContent=sc.mood;$('#sceneDesc').textContent=sc.desc;
    card.hidden=true;
  }
  function openHot(k){const h=SCENES[state.i].hot[k];$('#hotT').textContent=h.t;$('#hotD').textContent=h.d;card.hidden=false;
    state.auto=false;state.target=state.yaw+wrap((h.x)-state.yaw*SCENES[state.i].f[h.l])/SCENES[state.i].f[h.l]*1;dragHintOff()}
  $('#hotX').onclick=()=>{card.hidden=true};
  function setScene(i){
    if(i===state.i&&layers[0].style.backgroundImage)return;
    stage.classList.add('swap');
    setTimeout(()=>{state.i=i;state.yaw=0;state.vel=0;build();stage.classList.remove('swap');stage.classList.add('fresh');setTimeout(()=>stage.classList.remove('fresh'),4200)},reduce?0:300);
    $$('.tab',tabs).forEach((t,k)=>t.setAttribute('aria-selected',k===i));
  }
  function dragHintOff(){$('#dragHint').classList.add('gone')}
  // arrastar
  let lastX=0,lastT=0;
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;state.drag=true;state.auto=false;state.target=null;lastX=e.clientX;lastT=performance.now();state.vel=0;stage.classList.add('drag');stage.setPointerCapture(e.pointerId);dragHintOff()});
  stage.addEventListener('pointermove',e=>{if(!state.drag)return;const dx=e.clientX-lastX,now=performance.now(),dt=Math.max(1,now-lastT);state.yaw-=dx/s;state.vel=-dx/s/dt*16;lastX=e.clientX;lastT=now});
  const end=()=>{state.drag=false;stage.classList.remove('drag')};
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();state.auto=false;state.vel+=e.key==='ArrowLeft'?-14:14;dragHintOff()}});
  $('#turnL').onclick=()=>{state.auto=false;state.vel-=22;dragHintOff()};
  $('#turnR').onclick=()=>{state.auto=false;state.vel+=22;dragHintOff()};
  new IntersectionObserver(es=>{state.visible=es[0].isIntersecting;if(state.visible)state.auto=!state.touched&&!reduce},{threshold:.2}).observe(stage);
  addEventListener('resize',measure);
  function frame(){
    requestAnimationFrame(frame);
    if(!state.visible)return;
    const sc=SCENES[state.i];
    if(!state.drag){
      if(state.target!==null){const d=state.target-state.yaw;state.yaw+=d*.08;if(Math.abs(d)<1)state.target=null}
      else{state.yaw+=state.vel;state.vel*=.92;if(Math.abs(state.vel)<.02)state.vel=0;
        if(state.auto&&!reduce)state.yaw+=.28;}
    }
    layers.forEach((l,k)=>{l.style.backgroundPositionX=(sw/2-state.yaw*sc.f[k]*s).toFixed(1)+"px"});
    $$('.hot',hots).forEach((el,k)=>{const h=sc.hot[k],f=sc.f[h.l],dx=wrap(h.x-state.yaw*f)*s,x=sw/2+dx,y=h.y*stage.clientHeight;
      el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;el.style.visibility=(x<-60||x>sw+60)?'hidden':'visible'});
    $('#compassG').setAttribute('transform',`rotate(${(state.yaw/PW*360).toFixed(1)} 30 30)`);
  }
  measure();build();frame();
})();

/* ================= QUARTOS ================= */
const ROOMS=[
 {id:'bemtevi',name:'Chalé Bem-te-vi',cap:2,base:520,m2:28,cama:'Cama queen',c:'#e1e8df',pal:['#8fa58b','#f4efe6','#c4714f'],d:'O mais aconchegante da pousada: varanda com rede, vista para o vale e uma cama que parece abraçar. Perfeito para quem quer dormir cedo e acordar com passarinho.',am:['Varanda com rede','Frigobar','Aquecedor','Wi-Fi']},
 {id:'ipe',name:'Suíte Ipê',cap:3,base:690,m2:38,cama:'Cama king + sofá-cama',c:'#f1dfcb',pal:['#e0a85f','#fffaf0','#7d4e38'],d:'Janela do chão ao teto para o céu estrelado, banheira de ofurô e lareira própria. A suíte dos aniversários de casamento e das escapadas longas.',am:['Banheira de ofurô','Lareira própria','Janelão','Cafeteira']},
 {id:'jabuticaba',name:'Chalé Jabuticaba',cap:5,base:890,m2:55,cama:'1 queen + 2 solteiros + sofá',c:'#e9dfeb',pal:['#8e7bb0','#fffaf0','#4a6350'],d:'Dois ambientes, cozinha compacta e varanda ampla. Feito para família grande ou grupo de amigos que quer ficar junto, mas cada um no seu canto.',am:['Cozinha compacta','Dois ambientes','Varanda ampla','Berço sem custo']},
 {id:'nascente',name:'Casinha da Nascente',cap:2,base:980,m2:42,cama:'Cama king',c:'#d8e6e4',pal:['#4f8a8c','#fffaf0','#c4714f'],d:'Isolada, ao lado do córrego, com hidromassagem na varanda e silêncio quase total. Escolhida por quem quer sumir do mundo por um fim de semana.',am:['Hidromassagem','Isolada no bosque','Deck privativo','Café na cama']}
];
function roomArt(R,i){
  const [a,b,c]=R.pal,r=rng(i*7+3);
  let s=`<svg viewBox="0 0 520 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="rw${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".35"/><stop offset="1" stop-color="${a}" stop-opacity=".7"/></linearGradient><linearGradient id="rs${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8e6"/><stop offset="1" stop-color="#fbe6cc"/></linearGradient></defs>`;
  s+=`<rect width="520" height="440" fill="url(#rw${i})"/><rect y="320" width="520" height="120" fill="#b98a5e"/><rect y="320" width="520" height="6" fill="#8f6844"/>`;
  s+=`<g transform="translate(${i%2?300:60} 60)"><rect x="-8" y="-8" width="176" height="176" rx="8" fill="${b}"/><svg x="0" y="0" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="url(#rs${i})"/><circle cx="${100+r()*30}" cy="46" r="18" fill="#fff3c9"/><path d="M0 120q40 -40 80 -10t80 -20v70H0z" fill="#6a8c76"/><path d="M0 140q60 -26 160 -6v26H0z" fill="#4a7058"/></svg><rect x="76" y="-8" width="4" height="176" fill="${b}"/><rect x="-8" y="76" width="176" height="4" fill="${b}"/></g>`;
  const bx=i%2?60:230;
  s+=`<rect x="${bx}" y="238" width="230" height="110" rx="14" fill="${b}"/><rect x="${bx-6}" y="196" width="22" height="160" rx="8" fill="#7d4e38"/><rect x="${bx}" y="270" width="230" height="30" fill="${c}" opacity=".9"/><rect x="${bx+30}" y="220" width="70" height="34" rx="14" fill="#fffdf6"/><rect x="${bx+120}" y="222" width="70" height="32" rx="14" fill="${a}"/><rect x="${bx+14}" y="348" width="10" height="26" fill="#5b3b2a"/><rect x="${bx+206}" y="348" width="10" height="26" fill="#5b3b2a"/>`;
  s+=`<ellipse cx="${i%2?170:350}" cy="396" rx="150" ry="16" fill="${c}" opacity=".35"/>`;
  const lx=i%2?20:480;
  s+=`<rect x="${lx-18}" y="300" width="40" height="46" rx="4" fill="#7d4e38"/><rect x="${lx+1}" y="262" width="3" height="40" fill="#c4a46a"/><path d="M${lx-14} 266q16 -34 32 0z" fill="#ffe9b8"/><circle cx="${lx+2}" cy="278" r="60" fill="#ffe3a1" opacity=".18"/>`;
  s+=`<path d="M${i%2?460:36} 376h40l-6 50h-28z" fill="${c}"/><path d="M${i%2?480:56} 376q-30 -30 -14 -70 M${i%2?480:56} 376q30 -24 18 -60" fill="none" stroke="#4f8660" stroke-width="6" stroke-linecap="round"/><ellipse cx="${i%2?464:42}" cy="312" rx="16" ry="9" fill="#4f8660"/><ellipse cx="${i%2?496:70}" cy="322" rx="14" ry="8" fill="#6aa078"/>`;
  return s+'</svg>';
}
const roomList=$('#roomList');
ROOMS.forEach((R,i)=>{
  const a=document.createElement('article');a.className='room';a.style.setProperty('--i',i);a.style.setProperty('--c',R.c);
  a.innerHTML=`<div class="room-art">${roomArt(R,i)}</div><div class="room-body"><span class="room-n">Quarto 0${i+1} · até ${R.cap} pessoas</span><h3>${R.name}</h3><p class="room-d">${R.d}</p><ul class="chips"><li>${R.m2} m²</li><li>${R.cama}</li>${R.am.slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul><div class="room-f"><div class="price"><span>a partir de</span><strong>${brl(R.base)}</strong> <small>/ noite</small></div><button class="btn btn-sm" type="button" data-room="${R.id}">Reservar este quarto</button></div></div>`;
  roomList.appendChild(a);
});
if(hasG&&!reduce){
  $$('.room').forEach((el,i,all)=>{if(i===all.length-1)return;
    gsap.to(el,{scale:.94,ease:'none',scrollTrigger:{trigger:all[i+1],start:'top 88%',end:'top 20%',scrub:true}})});
}

/* ================= RESERVA ================= */
const EXTRAS=[
 {id:'cafe',name:'Cesta de café no quarto',d:'R$ 65 por manhã',p:65,per:'night'},
 {id:'pet',name:'Levar meu cachorro',d:'Até 10 kg · R$ 90 na estadia',p:90,per:'stay'},
 {id:'late',name:'Saída tardia, até 16h',d:'R$ 120 na estadia',p:120,per:'stay'},
 {id:'transfer',name:'Buscar na rodoviária',d:'R$ 140 ida e volta',p:140,per:'stay'}
];
const B={room:ROOMS[0].id,ad:2,ch:0,inD:null,outD:null,ex:new Set(),view:null};
const D=(y,m,d)=>new Date(y,m,d,12);
const sameD=(a,b)=>a&&b&&a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
const addD=(d,n)=>D(d.getFullYear(),d.getMonth(),d.getDate()+n);
const today=(()=>{const t=new Date();return D(t.getFullYear(),t.getMonth(),t.getDate())})();
const fmtLong=d=>d.toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'short'}).replace('.','');
const room=()=>ROOMS.find(r=>r.id===B.room);
// padrão: próxima sexta daqui a ~3 semanas, 3 noites
(()=>{let d=addD(today,21);while(d.getDay()!==5)d=addD(d,1);B.inD=d;B.outD=addD(d,3);B.view=D(d.getFullYear(),d.getMonth(),1)})();

// seletores de quarto e extras
$('#roomPick').innerHTML=ROOMS.map((R,i)=>`<label class="rp"><input type="radio" name="room" value="${R.id}" ${i===0?'checked':''}><span><strong>${R.name}</strong><small>até ${R.cap} pessoas · ${brl(R.base)}/noite</small></span></label>`).join('');
$('#extras').innerHTML=EXTRAS.map(x=>`<label class="ex"><input type="checkbox" value="${x.id}"><span><strong>${x.name}</strong><small>${x.d}</small></span></label>`).join('');
$('#roomPick').addEventListener('change',e=>{B.room=e.target.value;fitGuests();calc()});
$('#extras').addEventListener('change',e=>{e.target.checked?B.ex.add(e.target.value):B.ex.delete(e.target.value);calc()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(!b)return;
  B.room=b.dataset.room;const inp=$(`#roomPick input[value="${B.room}"]`);if(inp)inp.checked=true;fitGuests();calc();goTo('#reserva')});

// hóspedes
function fitGuests(){const cap=room().cap;while(B.ad+B.ch>cap){B.ch>0?B.ch--:B.ad--}if(B.ad<1)B.ad=1;gUI()}
function gUI(){$('#gAd').textContent=B.ad;$('#gCh').textContent=B.ch;
  const cap=room().cap,h=$('#capHint');h.textContent=`${room().name} acomoda até ${cap} pessoas (crianças contam como hóspedes).`;h.classList.toggle('warn',B.ad+B.ch>=cap)}
$$('.stp button').forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.g,dlt=+b.dataset.d,cap=room().cap;
  if(dlt>0&&B.ad+B.ch>=cap){const h=$('#capHint');h.classList.add('warn');h.textContent=`Capacidade máxima do ${room().name}: ${cap} pessoas.`;return}
  if(k==='ad')B.ad=Math.max(1,B.ad+dlt);else B.ch=Math.max(0,B.ch+dlt);gUI();calc()}));

// calendário
const MON=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function monthHTML(base){
  const y=base.getFullYear(),m=base.getMonth(),first=D(y,m,1).getDay(),n=D(y,m+1,0).getDate();
  let h=`<div class="cm"><h4>${MON[m]} ${y}</h4><div class="cg">`+['D','S','T','Q','Q','S','S'].map(x=>`<span class="wd" aria-hidden="true">${x}</span>`).join('');
  for(let i=0;i<first;i++)h+='<span class="dy e"></span>';
  for(let d=1;d<=n;d++){
    const dt=D(y,m,d),past=dt<today,we=dt.getDay()===5||dt.getDay()===6;
    const isIn=sameD(dt,B.inD),isOut=sameD(dt,B.outD),rg=B.inD&&B.outD&&dt>B.inD&&dt<B.outD;
    h+=`<button type="button" class="dy${we?' we':''}${isIn||isOut?' s':''}${isIn?' a':''}${isOut?' b':''}${rg?' rg':''}" data-d="${y}-${m}-${d}" ${past?'disabled':''} aria-pressed="${isIn||isOut}" aria-label="${d} de ${MON[m]} de ${y}${we?', diária de fim de semana':''}">${d}</button>`;
  }
  return h+'</div></div>';
}
function renderCal(){
  const v=B.view,v2=D(v.getFullYear(),v.getMonth()+1,1);
  $('#calMonths').innerHTML=monthHTML(v)+monthHTML(v2);
  $('#calPrev').disabled=v<=D(today.getFullYear(),today.getMonth(),1);
  $('#calPrev').style.opacity=$('#calPrev').disabled?.35:1;
}
$('#calPrev').onclick=()=>{B.view=D(B.view.getFullYear(),B.view.getMonth()-1,1);renderCal()};
$('#calNext').onclick=()=>{B.view=D(B.view.getFullYear(),B.view.getMonth()+1,1);renderCal()};
$('#calMonths').addEventListener('click',e=>{
  const b=e.target.closest('.dy[data-d]');if(!b)return;
  const [y,m,d]=b.dataset.d.split('-').map(Number),dt=D(y,m,d);
  if(!B.inD||B.outD||dt<=B.inD){B.inD=dt;B.outD=null}else B.outD=dt;
  renderCal();calc();
  const nb=$(`.dy[data-d="${y}-${m}-${d}"]`);nb&&nb.focus({preventScroll:true});
});

// cálculo
function highSeason(d){const m=d.getMonth(),dd=d.getDate();return m===6||(m===11&&dd>=20)||(m===0&&dd<=10)}
function quote(){
  const R=room(),out={ok:false,lines:[],total:0,err:''};
  if(!B.inD||!B.outD)return out;
  const nights=[];for(let d=B.inD;d<B.outD;d=addD(d,1))nights.push(d);
  const n=nights.length;
  const weekend=nights.some(d=>d.getDay()===5||d.getDay()===6);
  if(weekend&&n<2){out.err='Fins de semana (sexta e sábado) têm estadia mínima de 2 noites.';}
  if(n>30)out.err='Para estadias acima de 30 noites, fale direto com a recepção.';
  const groups=new Map();
  nights.forEach(d=>{const we=d.getDay()===5||d.getDay()===6,hs=highSeason(d);let p=R.base*(we?1.18:1)*(hs?1.15:1);p=Math.round(p);
    const k=p;if(!groups.has(k))groups.set(k,{p,n:0,we,hs});groups.get(k).n++});
  [...groups.values()].sort((a,b)=>a.p-b.p).forEach(g=>{out.lines.push([`${g.n} ${g.n>1?'noites':'noite'} × ${brl(g.p)}${g.we?' (fim de semana)':''}${g.hs?' · alta temporada':''}`,g.n*g.p]);out.total+=g.n*g.p});
  const extraAd=Math.max(0,B.ad-2);
  if(extraAd){const v=extraAd*80*n;out.lines.push([`${extraAd} adulto${extraAd>1?'s':''} adicional${extraAd>1?'is':''} × ${n} ${n>1?'noites':'noite'} (R$ 80)`,v]);out.total+=v}
  if(B.ch){const v=B.ch*40*n;out.lines.push([`${B.ch} ${B.ch>1?'crianças':'criança'} × ${n} ${n>1?'noites':'noite'} (R$ 40)`,v]);out.total+=v}
  EXTRAS.filter(x=>B.ex.has(x.id)).forEach(x=>{const v=x.per==='night'?x.p*n:x.p;out.lines.push([x.name+(x.per==='night'?` × ${n}`:''),v]);out.total+=v});
  out.n=n;out.ok=!out.err;return out;
}
let shown=0;
function calc(){
  const R=room(),q=quote();
  $('#dIn').textContent=B.inD?fmtLong(B.inD)+' · 14h':'Escolha no calendário';
  $('#dOut').textContent=B.outD?fmtLong(B.outD)+' · 12h':'—';
  const dh=$('#dateHint');dh.classList.toggle('warn',!!q.err);
  dh.textContent=q.err||(B.inD&&!B.outD?'Agora escolha a data de saída.':'Clique na data de entrada e depois na de saída. Sexta e sábado têm diária de fim de semana (+18%).');
  $('#rcRoom').textContent=R.name;
  $('#rcWhen').textContent=B.inD&&B.outD?`${fmtLong(B.inD)} → ${fmtLong(B.outD)} · ${q.n} ${q.n>1?'noites':'noite'} · ${B.ad+B.ch} ${B.ad+B.ch>1?'hóspedes':'hóspede'}`:'Escolha as datas no calendário';
  $('#rcLines').innerHTML=q.lines.length?q.lines.map(l=>`<li><span>${l[0]}</span><span>${brl(l[1])}</span></li>`).join(''):'<li class="empty">Escolha a entrada e a saída para ver as diárias.</li>';
  const tot=$('#rcTotal');
  if(hasG&&!reduce){const o={v:shown};gsap.to(o,{v:q.total,duration:.6,ease:'power2.out',overwrite:true,onUpdate:()=>tot.textContent=brl(o.v)})}else tot.textContent=brl(q.total);
  shown=q.total;
  $('#rcSub').textContent=q.total?`Sinal de 30% para confirmar: ${brl(q.total*.3)}`:'';
  $('#rcErr').textContent=q.err;
  const btn=$('#rcBtn');btn.setAttribute('aria-disabled',q.ok?'false':'true');
  if(q.ok){
    const ex=EXTRAS.filter(x=>B.ex.has(x.id)).map(x=>x.name).join(', ');
    const msg=`Olá! Gostaria de fazer uma pré-reserva na Pousada Serra Mansa.\n\nQuarto: ${R.name}\nEntrada: ${B.inD.toLocaleDateString('pt-BR')} (14h)\nSaída: ${B.outD.toLocaleDateString('pt-BR')} (12h)\nNoites: ${q.n}\nHóspedes: ${B.ad} adulto(s)${B.ch?` e ${B.ch} criança(s)`:''}${ex?`\nExtras: ${ex}`:''}\nTotal estimado: ${brl(q.total)}\n\nPodem confirmar a disponibilidade?`;
    btn.href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;btn.removeAttribute('tabindex');
  }else{btn.href='#reserva';btn.setAttribute('tabindex','-1')}
}
$('#rcBtn').addEventListener('click',e=>{if($('#rcBtn').getAttribute('aria-disabled')==='true')e.preventDefault()});
renderCal();fitGuests();calc();

/* ---------- livro de hóspedes: colunas em parallax ---------- */
if(hasG&&!reduce&&innerWidth>900){
  $$('#noteCols .ncol').forEach(c=>gsap.fromTo(c,{y:+c.dataset.s},{y:-c.dataset.s*.8,ease:'none',scrollTrigger:{trigger:'#livro',start:'top bottom',end:'bottom top',scrub:true}}));
}
$$('.note').forEach(n=>{if(hasG&&!reduce)gsap.from(n,{opacity:0,y:40,rotate:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:n,start:'top 90%'}})});

/* ---------- FAQ: só um aberto ---------- */
$$('#faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('#faq details').forEach(o=>{if(o!==d)o.open=false})}));

/* WhatsApp rodapé */
$('#waFoot').href=`https://wa.me/${WA}?text=${encodeURIComponent('Olá! Vim pelo site da Pousada Serra Mansa e gostaria de saber mais.')}`;

addEventListener('load',()=>hasG&&ScrollTrigger.refresh());
})();
