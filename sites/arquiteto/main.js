(()=>{
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG){gsap.registerPlugin(ScrollTrigger);document.documentElement.classList.add('js')}
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const shade=(c,f)=>mix(c,f<0?'#000000':'#ffffff',Math.abs(f));
const NS='http://www.w3.org/2000/svg';
const mk=(tag,at={},par)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e};

/* ---------- Lenis ---------- */
let lenis=null;
if(!reduce&&window.Lenis&&hasG){
  lenis=new Lenis({lerp:.09,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;
  e.preventDefault();closeMenu();
  if(lenis)lenis.scrollTo(t,{duration:1.4});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
}));

/* ---------- menu ---------- */
const burger=$('#burger'),nav=$('#nav');
function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu')}
burger.addEventListener('click',()=>{
  const o=nav.classList.toggle('open');
  burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* ---------- WhatsApp ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});

/* ---------- hero ---------- */
(()=>{
  const g=$('#ticks');
  for(let i=0;i<72;i++){const a=i/72*Math.PI*2,l=i%6?8:18;
    mk('line',{x1:300+Math.cos(a)*290,y1:300+Math.sin(a)*290,x2:300+Math.cos(a)*(290-l),y2:300+Math.sin(a)*(290-l),'stroke-width':1,'stroke-opacity':.7},g)}
  const pen=$('.pencil path');pen.setAttribute('pathLength',1);
  if(!hasG||reduce)return;
  gsap.set('.hero-t .ln>span',{yPercent:110});
  gsap.set(pen,{strokeDashoffset:1});
  gsap.set(['.hero-p','.hero-btns','.eyebrow.dot','.hero-scale'],{opacity:0,y:20});
  gsap.set('.hero .eyebrow',{opacity:0,y:14});
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('.hero .eyebrow',{opacity:1,y:0,duration:.8},.1)
    .to('.hero-t .ln>span',{yPercent:0,duration:1.2,stagger:.12},.2)
    .to(pen,{strokeDashoffset:0,duration:1.2,ease:'power2.inOut'},.9)
    .to(['.hero-p','.hero-btns','.hero-scale'],{opacity:1,y:0,duration:.9,stagger:.12},1.0);
  gsap.to('.hero-in',{opacity:.15,scale:.95,y:-40,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.compass',{x:-60,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
})();

/* ---------- barra de progresso ---------- */
if(hasG)gsap.to('.progress i',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});

/* =====================================================
   PLANTA → PROJETO
   ===================================================== */
(()=>{
  const gF=$('#gF'),gP=$('#gP'),gR=$('#gR'),gB=$('#gB'),gL=$('#gL');
  const INK='#17191d',PAPER='#f6f1e6';
  const proj=(x,y,z,t)=>{
    const px=400+(x-40)*8.4,py=300+(y-28)*8.4;
    const ix=400+((x-y)-12)*5.37,iy=338+((x+y)-68)*3.1-z*6.2;
    return[px+(ix-px)*t,py+(iy-py)*t];
  };
  const pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  /* cômodos: x0,y0,x1,y1,cor,nome,lx,ly */
  const rooms=[
    [2,2,47,54,'#dcbd92','Sala e jantar',24,29],
    [49,2,78,20,'#cdd6b8','Cozinha',66,12],
    [49,22,78,42,'#e6d0b6','Suíte',63,38.5],
    [49,44,78,54,'#bfd2cf','Banho',66.5,49.5]
  ];
  const rugs=[[7,21,27,33,'#dba790'],[52,30,76,41,'#b9c3a4']];
  const walls=[[0,0,80,2,'N'],[0,2,2,54,'W'],[0,54,80,56,'S'],[78,2,80,54,'E'],
    [47,2,49,26],[47,34,49,54],[49,20,55,22],[63,20,78,22],[49,42,70,44]];
  const furn=[
    [6,3.5,24,7.5,3,'#7a5638'],[4,34,26,42,5,'#8fa06b'],[11,24,19,30,2,'#6f4a30'],[6,42.5,12,48,3.5,'#c4472b'],
    [3,12,6,24,9,'#9b6b43'],[28,10,40,20,4,'#a8794d'],[27,7.5,29.5,9.5,2.4,'#2c3d36'],[38.5,7.5,41,9.5,2.4,'#2c3d36'],[27,20.5,29.5,22.5,2.4,'#2c3d36'],[38.5,20.5,41,22.5,2.4,'#2c3d36'],
    [30,37,38,45,4,'#c4472b'],[40.5,47,44.5,51,8,'#4f6a45'],
    [51,3,77,8,5,'#2c3d36'],[56,12,70,16,4.8,'#c99a64'],[50.5,9.5,53,11.5,2.6,'#4f6a45'],
    [56,24,72,36,4,'#f1ead9'],[56,24,72,26,8,'#b5654a'],[52,26,55,30,3,'#7a5638'],[73,26,76,30,3,'#7a5638'],[50.5,38,56,41,7,'#4f6a45'],
    [51,46,62,53,4,'#f6f1e6'],[72,46,77,52,4,'#7a5638']
  ];
  const items=[];
  const addBox=(r,h,c,type,i)=>{
    const g=mk('g',{},gB);
    const sx=mk('polygon',{'stroke-linejoin':'round'},g),sy=mk('polygon',{'stroke-linejoin':'round'},g);
    const top=mk('polygon',{pathLength:1,'stroke-linejoin':'round'},g);
    items.push({r,h,c,type,i,g,sx,sy,top,k:r[2]+r[3]});
  };
  walls.forEach(w=>addBox(w.slice(0,4),14,'#f1ece2','wall',w[4]||''));
  furn.forEach((f,i)=>addBox(f.slice(0,4),f[4],f[5],'furn',i));
  /* ordem de pintura: paredes do fundo, meio (por profundidade), paredes da frente */
  const order=it=>it.i==='N'||it.i==='W'?-1:(it.i==='S'||it.i==='E'?1e5:it.k);
  items.sort((a,b)=>order(a)-order(b));
  items.forEach(it=>gB.appendChild(it.g));

  const floors=rooms.map(r=>({r,p:mk('polygon',{},gF)}));
  const planks=[];
  for(let y=6;y<=50;y+=4)planks.push([2,y,47,y,mk('polyline',{fill:'none',stroke:'#8d6040','stroke-width':1},gF)]);
  const rugEls=rugs.map(r=>({r,p:mk('polygon',{},gR)}));
  const labels=rooms.map(r=>({r,t:mk('text',{'text-anchor':'middle',class:'rl'},gL)}));
  labels.forEach((l,i)=>l.t.textContent=rooms[i][5]);
  const dl=$$('.dl');

  const steps=$$('.step'),idx=$$('.idx li'),capNum=$('#capNum'),planFig=$('.stage-fig');
  const caps=['01 — planta baixa · 44,8 m²','02 — volumetria · pé-direito 2,80 m','03 — ambientes mobiliados'];
  let lastStage=-1;

  function render(p){
    const draw=clamp(p/.2),poche=clamp((p-.16)/.1),line=clamp((p-.2)/.12);
    const t=ease(clamp((p-.32)/.28)),hd=clamp((p-.72)/.18);
    const P=(x,y,z)=>proj(x,y,z,t);
    /* chão */
    floors.forEach(f=>{const[x0,y0,x1,y1,c]=f.r;
      f.p.setAttribute('points',pts([P(x0,y0,0),P(x1,y0,0),P(x1,y1,0),P(x0,y1,0)]));
      f.p.setAttribute('fill',mix('#f6f1e6',c,hd));f.p.setAttribute('opacity',Math.max(t,hd).toFixed(2));
    });
    planks.forEach(l=>{const a=P(l[0],l[1],0),b=P(l[2],l[3],0);
      l[4].setAttribute('points',pts([a,b]));l[4].setAttribute('opacity',(hd*.35).toFixed(2))});
    rugEls.forEach(f=>{const[x0,y0,x1,y1,c]=f.r;
      f.p.setAttribute('points',pts([P(x0,y0,.1),P(x1,y0,.1),P(x1,y1,.1),P(x0,y1,.1)]));
      f.p.setAttribute('fill',c);f.p.setAttribute('opacity',(hd*.9).toFixed(2))});
    /* caixas */
    let fi=0;
    items.forEach(it=>{
      const[x0,y0,x1,y1]=it.r;let hz,tp,fo,so,so2;
      if(it.type==='wall'){
        hz=t;tp=mix(INK,'#f6f1e6',t);
        it.top.setAttribute('fill',tp);it.top.setAttribute('fill-opacity',Math.max(poche,t).toFixed(2));
        it.top.setAttribute('stroke',INK);it.top.setAttribute('stroke-width',1.3);
        it.top.style.strokeDasharray='1';it.top.style.strokeDashoffset=(1-draw).toFixed(3);
        it.sy.setAttribute('fill','#d9cfbb');it.sx.setAttribute('fill','#c2b69e');
      }else{
        const k=it.i/furn.length;
        hz=ease(clamp((p-.55-k*.12)/.14));
        it.top.setAttribute('fill',it.c);it.top.setAttribute('fill-opacity',Math.max(hd,hz).toFixed(2));
        it.top.setAttribute('stroke',t>.9?shade(it.c,-.35):INK);it.top.setAttribute('stroke-width',1);
        it.top.style.strokeDasharray='1';it.top.style.strokeDashoffset=(1-line).toFixed(3);
        it.sy.setAttribute('fill',shade(it.c,-.16));it.sx.setAttribute('fill',shade(it.c,-.3));
      }
      const z=it.h*hz,show=hz>.012;
      const a=P(x0,y0,z),b=P(x1,y0,z),c=P(x1,y1,z),d=P(x0,y1,z);
      it.top.setAttribute('points',pts([a,b,c,d]));
      if(show){
        it.sy.setAttribute('points',pts([d,c,P(x1,y1,0),P(x0,y1,0)]));
        it.sx.setAttribute('points',pts([b,c,P(x1,y1,0),P(x1,y0,0)]));
        it.sy.setAttribute('stroke',INK);it.sx.setAttribute('stroke',INK);
        it.sy.setAttribute('stroke-width',.8);it.sx.setAttribute('stroke-width',.8);
        it.sy.style.display=it.sx.style.display='';
      }else it.sy.style.display=it.sx.style.display='none';
    });
    /* rótulos */
    const la=clamp((p-.1)/.1)*(1-clamp((p-.5)/.12));
    labels.forEach(l=>{const q=P(l.r[6],l.r[7],0);l.t.setAttribute('x',q[0].toFixed(1));l.t.setAttribute('y',q[1].toFixed(1));l.t.setAttribute('opacity',la.toFixed(2))});
    /* cotas */
    dl.forEach(d=>d.style.strokeDashoffset=(1-clamp(p/.12)).toFixed(3));
    const dm=$('#dims');dm.style.opacity=(clamp(p/.08)*(1-clamp((p-.3)/.1))).toFixed(2);
    /* legendas */
    const st=p<.3?0:p<.66?1:2;
    if(st!==lastStage){lastStage=st;
      steps.forEach((s,i)=>s.classList.toggle('on',i===st));
      idx.forEach((s,i)=>s.classList.toggle('on',i===st));
      capNum.textContent=caps[st];
    }
    const seg=[clamp(p/.3),clamp((p-.3)/.36),clamp((p-.66)/.3)];
    idx.forEach((s,i)=>s.firstChild.style.setProperty('--f',seg[i].toFixed(3)));
  }
  window.__plan=render;
  render(1);
  if(!hasG||reduce)return;
  const st={p:0};render(0);
  gsap.to(st,{p:1,ease:'none',onUpdate:()=>render(st.p),
    scrollTrigger:{trigger:'#projeto',start:'top top',end:'bottom bottom',scrub:.6}});
})();

/* =====================================================
   ANTES / DEPOIS
   ===================================================== */
(()=>{
  const SV=s=>`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  const lines=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const R={
  sala:{title:'Sala de estar',list:['Cortinas de linho filtram a luz e alongam a janela','Piso de madeira clara e paredes em tom de areia','Sofá de curvas, tapete e abajur criam um canto de leitura','Um quadro grande e uma planta ancoram a parede'],meta:'Obra: 6 semanas · 31 m²',
   draw:d=>{
    let s=`<rect width="800" height="500" fill="${d?'#ead9c0':'#c9c8c0'}"/><rect y="352" width="800" height="148" fill="${d?'#b4825a':'#a9a69d'}"/>`;
    if(d)s+=lines(7,i=>`<path d="M0 ${368+i*20}H800" stroke="#8d6040" stroke-opacity=".35"/>`)+lines(14,i=>`<path d="M${(i*97)%800} ${368+(i%7)*20}v20" stroke="#8d6040" stroke-opacity=".3"/>`);
    else s+=`<ellipse cx="300" cy="440" rx="120" ry="20" fill="#97948b" opacity=".6"/><path d="M40 352l-30 148" stroke="#8c897f"/><path d="M120 380q60 30 160 10t90 40" stroke="#222" stroke-width="3" fill="none"/>`;
    s+=`<rect y="338" width="800" height="14" fill="${d?'#f7f0e4':'#dcdad2'}"/>`;
    s+=`<rect x="70" y="60" width="230" height="240" fill="${d?'#f6e6c0':'#aebfc6'}" stroke="${d?'#fbf6ec':'#e9e8e2'}" stroke-width="10"/>`;
    if(d)s+=`<path d="M80 295V235q50-40 105-14t105-18v92z" fill="#c9d3a8"/><circle cx="240" cy="120" r="24" fill="#fbe3a0"/><path d="M185 60v240M70 180h230" stroke="#fbf6ec" stroke-width="6"/>`+
      `<path d="M38 36h62q8 140-6 286H38z" fill="#f5eee0"/><path d="M52 40q6 140-2 280M72 40q6 140-2 280" stroke="#e2d6c0" fill="none"/><path d="M270 36h62v286h-56q-12-140-6-286z" fill="#f5eee0"/><path d="M290 40q6 140-2 280M310 40q6 140-2 280" stroke="#e2d6c0" fill="none"/><path d="M300 352H70l-50 148h450z" fill="#ffe7b0" opacity=".2"/>`;
    else s+=lines(14,i=>`<path d="M74 ${70+i*16}H296" stroke="#8f9ea5" stroke-width="5"/>`)+`<path d="M74 262l222 22" stroke="#8f9ea5" stroke-width="5"/>`;
    if(d)s+=`<ellipse cx="570" cy="432" rx="250" ry="42" fill="#d8c09a"/><ellipse cx="570" cy="432" rx="205" ry="30" fill="none" stroke="#c4472b" stroke-width="3" stroke-dasharray="2 10"/>`;
    if(d){s+=`<rect x="412" y="262" width="320" height="66" rx="30" fill="#7f8f5f"/><rect x="412" y="300" width="320" height="58" rx="22" fill="#90a16c"/><rect x="396" y="288" width="40" height="70" rx="18" fill="#7f8f5f"/><rect x="708" y="288" width="40" height="70" rx="18" fill="#7f8f5f"/><rect x="450" y="270" width="62" height="58" rx="16" fill="#c4472b"/><rect x="620" y="274" width="60" height="54" rx="16" fill="#f3e4c6"/><rect x="430" y="358" width="8" height="10" fill="#5c4028"/><rect x="706" y="358" width="8" height="10" fill="#5c4028"/>`;
      s+=`<ellipse cx="570" cy="410" rx="82" ry="14" fill="#7c5436"/><rect x="564" y="410" width="12" height="28" fill="#5c4028"/>`;
      s+=`<path d="M360 360V150q0-60 52-60" stroke="#1d1f23" stroke-width="5" fill="none"/><path d="M392 98h52l-9 30h-34z" fill="#f2c36b"/><circle cx="418" cy="140" r="38" fill="#ffe7a0" opacity=".25"/>`;
      s+=`<rect x="470" y="96" width="118" height="150" fill="#fbf6ec" stroke="#17191d" stroke-width="4"/><path d="M490 226v-58a39 39 0 0 1 78 0v58z" fill="#c4472b"/><rect x="612" y="130" width="90" height="116" fill="#fbf6ec" stroke="#17191d" stroke-width="4"/><circle cx="657" cy="172" r="26" fill="#8fa06b"/><path d="M626 230q31-30 62 0z" fill="#2c3d36"/>`;
      s+=`<path d="M600 0v70" stroke="#17191d" stroke-width="2"/><path d="M560 70h80q-8 30-40 30t-40-30z" fill="#c4472b"/>`;
      s+=`<path d="M738 358h46l-6 -58h-34z" fill="#d9b48f"/><path d="M761 300q-52-60-22-136q42 52 22 136zM761 300q24-84 72-110q10 62-72 110zM761 300q-72-30-80-92q52 10 80 92z" fill="#4f6a45"/>`;
    }else{
      s+=`<rect x="450" y="292" width="250" height="68" rx="6" fill="#80838a"/><rect x="450" y="248" width="250" height="52" rx="6" fill="#8d9097"/><rect x="438" y="285" width="24" height="80" fill="#6f7279"/><rect x="688" y="285" width="24" height="80" fill="#6f7279"/><rect x="458" y="360" width="8" height="12" fill="#444"/><rect x="684" y="360" width="8" height="12" fill="#444"/>`;
      s+=`<rect x="500" y="110" width="150" height="100" fill="#b9b8b0" opacity=".6"/><path d="M520 110l20 40-14 30" stroke="#8c8b84" fill="none"/><rect x="690" y="130" width="40" height="52" fill="#d0cfc7" stroke="#8c8b84" transform="rotate(7 710 156)"/>`;
      s+=`<path d="M600 0v70" stroke="#222" stroke-width="2"/><circle cx="600" cy="82" r="11" fill="#fff6c0"/>`;
    }
    return SV(s)}},
  cozinha:{title:'Cozinha',list:['Marcenaria verde-musgo com puxadores em latão','Bancada de madeira maciça e revestimento artesanal','Prateleiras abertas no lugar dos armários altos: mais ar','Pendentes aquecem a luz sobre a bancada'],meta:'Obra: 8 semanas · 14 m²',
   draw:d=>{
    let s=`<rect width="800" height="500" fill="${d?'#efe3cf':'#d7d5cb'}"/>`;
    const tc=['#6f8a74','#82a086','#5f7b66'];
    for(let j=0;j<5;j++)for(let i=0;i<21;i++)s+=`<rect x="${58+i*33}" y="${196+j*22}" width="33" height="22" fill="${d?tc[(i*2+j)%3]:'#e9e8e2'}" stroke="${d?'#e8dcc4':'#bdbbb2'}" stroke-width="1.5"/>`;
    s+=`<rect y="420" width="800" height="80" fill="${d?'#c9b48c':'#a8a39a'}"/>`;
    if(d)s+=lines(9,i=>`<path d="M${i*100} 420l-${30+i*8} 80" stroke="#a8946c" stroke-opacity=".5"/>`);else s+=`<path d="M200 420l30 40-20 40" stroke="#807c73" fill="none"/>`;
    s+=`<rect x="56" y="304" width="688" height="118" fill="${d?'#3d5a4a':'#e6e4de'}" stroke="#17191d" stroke-opacity=".5"/>`;
    for(let i=0;i<5;i++){const x=56+i*137.6;s+=`<rect x="${x+6}" y="312" width="126" height="100" fill="none" stroke="${d?'#2c4236':'#c9c7bf'}" stroke-width="2"/>`+(d?`<rect x="${x+50}" y="324" width="38" height="5" rx="2" fill="#c9a24a"/>`:`<rect x="${x+56}" y="324" width="14" height="4" fill="#8a8a8a"/><circle cx="${x+30}" cy="380" r="9" fill="#d6cfb4" opacity=".6"/>`)}
    s+=`<rect x="50" y="288" width="700" height="18" fill="${d?'#c99a64':'#8f8c85'}"/>${d?'<rect x="50" y="288" width="700" height="4" fill="#e3b985"/>':''}`;
    if(d){
      s+=`<rect x="70" y="124" width="470" height="12" fill="#a8794d"/><rect x="70" y="214" width="1" height="1"/>`;
      s+=`<rect x="90" y="86" width="34" height="38" rx="6" fill="#f6f1e6"/><rect x="132" y="96" width="30" height="28" rx="5" fill="#c4472b"/><rect x="170" y="80" width="40" height="44" rx="8" fill="#f2e2c0"/><ellipse cx="260" cy="118" rx="38" ry="8" fill="#fbf6ec"/><ellipse cx="260" cy="110" rx="34" ry="7" fill="#f2e2c0"/><rect x="330" y="88" width="36" height="36" rx="5" fill="#8a9a74"/><rect x="380" y="100" width="60" height="24" rx="4" fill="#d9b48f"/>`;
      s+=`<rect x="70" y="170" width="470" height="12" fill="#a8794d"/><ellipse cx="130" cy="164" rx="34" ry="6" fill="#fbf6ec"/><ellipse cx="130" cy="158" rx="30" ry="5" fill="#f2e2c0"/><rect x="220" y="136" width="40" height="34" rx="5" fill="#f6f1e6"/><rect x="280" y="146" width="36" height="24" rx="5" fill="#2c3d36"/>`;
      s+=`<path d="M600 190V90a50 50 0 0 1 100 0v100z" fill="#f6e6c0" stroke="#fbf6ec" stroke-width="8"/><path d="M650 40v150" stroke="#fbf6ec" stroke-width="5"/>`;
      s+=`<path d="M250 0v70M450 0v90" stroke="#17191d" stroke-width="2"/><path d="M215 70h70q-6 34-35 34t-35-34zM410 90h80q-6 34-40 34t-40-34z" fill="#c4472b"/>`;
      s+=`<path d="M640 288h40l-4-44h-32z" fill="#d9b48f"/><path d="M660 244q-40-40-18-90q32 36 18 90zM660 244q18-60 56-70q6 44-56 70z" fill="#4f6a45"/>`;
      s+=`<path d="M410 288v-28q0-14 14-14h8" stroke="#c9a24a" stroke-width="6" fill="none"/>`;
    }else{
      s+=`<rect x="58" y="70" width="468" height="124" fill="#e0ded7" stroke="#17191d" stroke-opacity=".5"/>`+lines(3,i=>`<rect x="${64+i*156}" y="78" width="148" height="108" fill="none" stroke="#c4c1b8" stroke-width="2"/><rect x="${200+i*156}" y="150" width="4" height="26" fill="#8a8a8a"/>`)+`<rect x="64" y="76" width="460" height="6" fill="#d0cdc2"/>`;
      s+=`<path d="M590 70h130l-24 100h-82z" fill="#b5b3ac"/><rect x="630" y="170" width="50" height="22" fill="#a09e97"/>`;
      s+=`<rect x="150" y="0" width="360" height="10" fill="#fffbe0"/>`;
      s+=`<path d="M430 288v-28q0-14 14-14h8" stroke="#8a8a8a" stroke-width="6" fill="none"/><rect x="560" y="258" width="26" height="30" fill="#aeb4a6"/><rect x="600" y="266" width="34" height="22" fill="#c9bb98"/>`;
    }
    return SV(s)}},
  quarto:{title:'Quarto',list:['Cabeceira estofada vira o ponto focal do quarto','Roupa de cama em linho e manta em tom de sálvia','Criados-mudos com luminárias de leitura','Cortina até o teto alonga a janela e suaviza a manhã'],meta:'Obra: 3 semanas · 15 m²',
   draw:d=>{
    let s=`<rect width="800" height="500" fill="${d?'#e8d7c6':'#cdccc4'}"/><rect y="372" width="800" height="128" fill="${d?'#c0916a':'#aaa79e'}"/>`;
    if(d)s+=lines(6,i=>`<path d="M0 ${386+i*22}H800" stroke="#946a45" stroke-opacity=".35"/>`);else s+=`<path d="M0 372h800" stroke="#8c897f"/><ellipse cx="560" cy="450" rx="110" ry="14" fill="#97948b" opacity=".5"/>`;
    s+=`<rect y="358" width="800" height="14" fill="${d?'#f7f0e4':'#dcdad2'}"/>`;
    s+=`<rect x="590" y="70" width="170" height="200" fill="${d?'#f6e6c0':'#aebfc6'}" stroke="${d?'#fbf6ec':'#e9e8e2'}" stroke-width="9"/>`;
    if(d)s+=`<path d="M675 70v200" stroke="#fbf6ec" stroke-width="5"/><path d="M552 0h74q8 150-4 330h-70z" fill="#f5eee0"/><path d="M570 4q6 160-2 320M594 4q6 160-2 320" stroke="#e2d6c0" fill="none"/><path d="M730 0h70v330h-62q-14-150-8-330z" fill="#f5eee0"/>`;
    else s+=lines(11,i=>`<path d="M594 ${78+i*17}H756" stroke="#8f9ea5" stroke-width="4"/>`);
    if(d){
      s+=`<ellipse cx="400" cy="452" rx="320" ry="38" fill="#d8c09a"/><ellipse cx="400" cy="452" rx="270" ry="27" fill="none" stroke="#c4472b" stroke-width="3" stroke-dasharray="2 10"/>`;
      s+=`<rect x="190" y="130" width="420" height="170" rx="34" fill="#b5654a"/>`+lines(6,i=>`<path d="M${252+i*62} 140v150" stroke="#9d5640" stroke-width="3"/>`);
      s+=`<rect x="180" y="322" width="440" height="72" rx="6" fill="#7a5638"/><rect x="190" y="276" width="420" height="66" rx="14" fill="#f4eee0"/><rect x="206" y="236" width="150" height="54" rx="16" fill="#fbf6ec"/><rect x="444" y="236" width="150" height="54" rx="16" fill="#fbf6ec"/><rect x="340" y="250" width="120" height="46" rx="14" fill="#c4472b"/><rect x="190" y="320" width="420" height="58" rx="10" fill="#8a9a74"/>`+lines(5,i=>`<path d="M${230+i*85} 322v54" stroke="#778760" stroke-width="3"/>`);
      s+=`<rect x="100" y="330" width="62" height="68" fill="#7a5638"/><rect x="638" y="330" width="62" height="68" fill="#7a5638"/><path d="M118 278h26l-6 34h-14z" fill="#f2c36b"/><path d="M656 278h26l-6 34h-14z" fill="#f2c36b"/><rect x="129" y="312" width="4" height="18" fill="#17191d"/><rect x="667" y="312" width="4" height="18" fill="#17191d"/><circle cx="131" cy="290" r="46" fill="#ffe7a0" opacity=".2"/>`;
      s+=`<path d="M290 110v-30a40 40 0 0 1 80 0v30z" fill="#2c3d36"/><path d="M400 110V70a40 40 0 0 1 80 0v40z" fill="#c99a64"/><path d="M510 110V90a30 30 0 0 1 60 0v20z" fill="#8a9a74"/>`;
      s+=`<path d="M52 398h46l-6-56H58z" fill="#d9b48f"/><path d="M75 342q-52-60-22-138q42 52 22 138zM75 342q24-84 72-110q10 62-72 110z" fill="#4f6a45"/>`;
    }else{
      s+=`<rect x="190" y="130" width="420" height="140" fill="#b5b3a8" opacity=".35"/><path d="M200 70l60 60-20 50" stroke="#8c8b84" fill="none"/>`;
      s+=`<rect x="200" y="300" width="400" height="90" rx="4" fill="#6b6d72"/><rect x="190" y="284" width="420" height="56" rx="6" fill="#b8bbc2"/><rect x="210" y="262" width="110" height="34" rx="10" fill="#cfd2d8"/><path d="M200 326q100 20 210-6t190 10" stroke="#9fa2a9" stroke-width="3" fill="none"/>`;
      s+=`<rect x="640" y="350" width="50" height="44" fill="#d9d4c0" stroke="#8c8b84"/><path d="M660 350V310" stroke="#222" stroke-width="2"/><circle cx="660" cy="304" r="9" fill="#fff6c0"/><path d="M400 0v60" stroke="#222" stroke-width="2"/><circle cx="400" cy="70" r="11" fill="#fff6c0"/>`;
    }
    return SV(s)}}
  };
  const A=$('#baAfter'),B=$('#baBefore'),rng=$('#baRange'),ln=$('#baLine');
  const ttl=$('#baTitle'),lst=$('#baList'),meta=$('#baMeta');
  function setV(v){B.style.clipPath=`inset(0 ${100-v}% 0 0)`;ln.style.left=v+'%'}
  rng.addEventListener('input',()=>setV(+rng.value));
  function show(k,anim){
    const r=R[k];A.innerHTML=r.draw(true);B.innerHTML=r.draw(false);
    ttl.textContent=r.title;lst.innerHTML=r.list.map(x=>`<li>${x}</li>`).join('');meta.textContent=r.meta;
    if(anim&&hasG&&!reduce)gsap.fromTo('.ba-layer',{opacity:.2},{opacity:1,duration:.6});
  }
  $$('.ba-tabs button').forEach(b=>b.addEventListener('click',()=>{
    $$('.ba-tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
    show(b.dataset.r,true);
  }));
  show('sala');setV(50);
  if(hasG&&!reduce){
    const o={v:96};setV(96);rng.value=96;
    ScrollTrigger.create({trigger:'#ba',start:'top 75%',once:true,onEnter:()=>gsap.to(o,{v:50,duration:2.2,ease:'power3.inOut',onUpdate:()=>{setV(o.v);rng.value=o.v}})});
  }
})();

/* =====================================================
   OBRAS: volumes isométricos
   ===================================================== */
(()=>{
  const S=[
   {bg:['#f0e7d4','#d9e0c0'],b:[[-2,-2,17,13,.3,'#b9c49a'],[0,0,12,7,3,'#efe4d0'],[4,0,12,7,3,'#c4472b',3],[3,-1,13,8,.4,'#2c3d36',6],[0,7,12,9,.3,'#a98b66'],[14.6,9.6,15.4,10.4,2,'#6b4a35'],[13.5,8.5,16.5,11.5,3,'#5f7a4c',2],[-1.5,8.5,0.5,10.5,2.4,'#5f7a4c']]},
   {bg:['#e6dcc4','#cfc7b4'],b:[[-2,-2,16,12,.3,'#cfc7b4'],[0,0,14,8,5,'#9aa3a0'],[0,0,6,8,.4,'#c99a64',2.4],[0,0,6,8,.3,'#7b5a3c',2.4],[6,1,8,7,1.2,'#7b5a3c'],[9,2,13,4,1.4,'#c4472b'],[10,5,12,7,2,'#4f6a45']]},
   {bg:['#f4e8d4','#e7d3bd'],b:[[-1,-1,15,10,.3,'#e8dcc3'],[0,0,14,.6,3.2,'#f6f1e6'],[0,0,.6,9,3.2,'#f6f1e6'],[.6,2,1.6,7,3,'#c4472b'],[3,5,8,7,1.2,'#8a9a74'],[4,2.5,7,4.2,.9,'#c99a64'],[9,.6,13,2,1.3,'#2c3d36'],[10,4,12,6,.9,'#a8794d']]},
   {bg:['#d9e6e2','#bfd2cf'],b:[[-2,-2,15,12,.3,'#cfc7b4'],[0,0,12,8,3.2,'#4b7a82'],[2,1,9,2.4,1.2,'#f4cdb8',3.2],[3,4,4.4,5.4,1,'#f6f1e6',3.2],[6,4,7.4,5.4,1,'#f6f1e6',3.2],[9,4,10.4,5.4,1,'#f6f1e6',3.2],[-1,8,13,10,.3,'#c4472b',3],[13,9.5,14.5,11,2,'#5f7a4c']]},
   {bg:['#e4e6cf','#c8d1ae'],b:[[-2,-2,17,15,.3,'#b9c49a'],[4,5,10,7,.3,'#a9a59c'],[0,0,6,5,3,'#e7dccb'],[8,0,14,5,2.4,'#b98a5b'],[4,7,10,12,2.8,'#8a9a74'],[1,2,5,4,.4,'#2c3d36',3],[14.8,6.5,15.6,7.3,2,'#6b4a35'],[13.8,5.5,16.6,8.3,3,'#5f7a4c',2]]}
  ];
  const sc=1,pr=(x,y,z)=>[(x-y)*.866*sc,(x+y)*.5*sc-z*sc];
  const P=a=>a.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');
  $$('.obra-fig').forEach(f=>{
    const s=S[+f.dataset.s];let polys='',minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;
    const bs=s.b.map((b,i)=>({b,k:i?(b[0]+b[2]+b[1]+b[3])/2+(b[6]||0)*.5:-999})).sort((a,b)=>a.k-b.k);
    bs.forEach(({b})=>{
      const[x0,y0,x1,y1,h,c,z0=0]=b,z1=z0+h;
      const t=[pr(x0,y0,z1),pr(x1,y0,z1),pr(x1,y1,z1),pr(x0,y1,z1)];
      const l=[pr(x0,y1,z1),pr(x1,y1,z1),pr(x1,y1,z0),pr(x0,y1,z0)];
      const r=[pr(x1,y0,z1),pr(x1,y1,z1),pr(x1,y1,z0),pr(x1,y0,z0)];
      [...t,...l,...r].forEach(p=>{minx=Math.min(minx,p[0]);maxx=Math.max(maxx,p[0]);miny=Math.min(miny,p[1]);maxy=Math.max(maxy,p[1])});
      const st='stroke="#17191d" stroke-width=".12" stroke-linejoin="round"';
      polys+=`<g class="bx"><polygon points="${P(l)}" fill="${shade(c,-.16)}" ${st}/><polygon points="${P(r)}" fill="${shade(c,-.3)}" ${st}/><polygon points="${P(t)}" fill="${c}" ${st}/></g>`;
    });
    const w=maxx-minx+4,h=maxy-miny+4;
    f.style.background=`linear-gradient(160deg,${s.bg[0]},${s.bg[1]})`;
    f.innerHTML=`<svg viewBox="${(minx-2).toFixed(1)} ${(miny-2).toFixed(1)} ${w.toFixed(1)} ${Math.max(h,w*.75).toFixed(1)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${polys}</svg>`;
  });
  if(!hasG||reduce)return;
  $$('.obra-fig').forEach(f=>{
    gsap.from($$('.bx',f),{y:-14,opacity:0,duration:.8,stagger:.06,ease:'power3.out',
      scrollTrigger:{trigger:f,start:'top 90%',once:true}});
  });
})();

/* =====================================================
   Scroll: cartões, horizontal, revelações, contadores
   ===================================================== */
if(hasG&&!reduce){
  /* cartões empilhados escurecem/encolhem */
  const cards=$$('.card');
  cards.forEach((c,i)=>{
    if(i===cards.length-1)return;
    gsap.to(c,{scale:.95,ease:'none',
      scrollTrigger:{trigger:cards[i+1],start:'top bottom-=120',end:'top top+=140',scrub:true}});
  });
  /* horizontal das obras */
  const mm=gsap.matchMedia();
  mm.add('(min-width: 900px)',()=>{
    const tr=$('#track');
    const dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
    gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#obras',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});
  });
  /* revelações */
  $$('.ba-head>*,.ba-tabs,.ba-grid>*,.met-head,.obras-head>*,.nums li,.q,.ct-grid>*').forEach(el=>{
    el.classList.add('rv');
    gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onComplete:()=>el.classList.remove('rv')});
  });
  /* contadores */
  $$('[data-n]').forEach(el=>{
    const o={v:0},n=+el.dataset.n;
    ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})});
  });
}else{
  $$('[data-n]').forEach(el=>el.textContent=el.dataset.n);
  const p=$('.progress i');
  const up=()=>{const m=document.documentElement.scrollHeight-innerHeight;p.style.transform=`scaleX(${m>0?scrollY/m:0})`};
  addEventListener('scroll',up,{passive:true});up();
}

/* ---------- formulário ---------- */
(()=>{
  const m=$('#fM2'),o=$('#fOut');
  m.addEventListener('input',()=>o.textContent=m.value+' m²');
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    const n=$('#fNome').value.trim(),t=$('#fTipo').value,msg=$('#fMsg').value.trim();
    const txt=`Olá, Estúdio Aresta! ${n?'Meu nome é '+n+'. ':''}Quero conversar sobre um projeto: ${t.toLowerCase()} de cerca de ${m.value} m².${msg?' '+msg:''}`;
    window.open(wa(txt),'_blank','noopener');
  });
})();

if(hasG)addEventListener('load',()=>ScrollTrigger.refresh());
})();
