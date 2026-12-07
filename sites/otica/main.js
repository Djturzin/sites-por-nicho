(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const WA='5500000000000';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
if(hasG)gsap.registerPlugin(ScrollTrigger);
const animate=hasG&&!reduce;

/* ---------- Lenis + âncoras + menu ---------- */
let lenis=null;
if(animate&&window.Lenis){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const sheet=$('#sheet'),burger=$('#burger');
function toggleSheet(open){
  open=open??!sheet.classList.contains('open');
  sheet.classList.toggle('open',open);sheet.setAttribute('aria-hidden',!open);
  burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  document.body.style.overflow=open?'hidden':'';
  if(lenis)open?lenis.stop():lenis.start();
}
burger.addEventListener('click',()=>toggleSheet());
addEventListener('keydown',e=>{if(e.key==='Escape')toggleSheet(false)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h==='#')return e.preventDefault();
  const t=$(h);if(!t)return;e.preventDefault();
  const was=sheet.classList.contains('open');if(was)toggleSheet(false);
  const go=()=>{
    const y=h==='#inicio'?0:t.getBoundingClientRect().top+scrollY+2;
    lenis?lenis.scrollTo(y,{duration:1.5}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  };
  was?setTimeout(go,60):go();
}));
const bar=$('#bar'),navLinks=$$('.pill a'),secs=navLinks.map(a=>$('#'+a.dataset.sec));
function onScroll(){
  const h=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${h>0?clamp(scrollY/h,0,1):0})`;
  let cur=null;
  secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.45&&r.bottom>innerHeight*.45)cur=i});
  navLinks.forEach((a,i)=>a.classList.toggle('on',i===cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- Hero: lente de foco ---------- */
(()=>{
  const hero=$('#inicio'),focus=$('#focus'),ring=$('#lensRing');
  if(reduce)return;
  let w=0,h=0,R=90,tx=0,ty=0,cx=0,cy=0,grow=0,lastMove=-9999,pointer=false;
  const measure=()=>{const r=focus.getBoundingClientRect();w=r.width;h=r.height;R=clamp(w*.17,64,150);ring.style.width=ring.style.height=(R*2*1.04)+'px'};
  let fr=0;
  measure();addEventListener('resize',measure);if(document.fonts)document.fonts.ready.then(measure);
  cx=w*.1;cy=h*.5;
  hero.addEventListener('pointermove',e=>{
    const r=focus.getBoundingClientRect();
    tx=clamp(e.clientX-r.left,0,r.width);ty=clamp(e.clientY-r.top,0,r.height);lastMove=performance.now();pointer=true;
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{lastMove=performance.now()-1500});
  ring.style.opacity=1;
  (function loop(now){
    requestAnimationFrame(loop);
    if(scrollY>innerHeight*1.1)return;
    if(++fr%45===0)measure();
    if(now-lastMove>2600){const t=now;tx=w*(.5+.42*Math.sin(t*.00055));ty=h*(.5+.34*Math.sin(t*.0009+1.2))}
    cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;grow+=(1-grow)*.045;
    const rr=R*grow;
    focus.style.setProperty('--x',cx+'px');focus.style.setProperty('--y',cy+'px');focus.style.setProperty('--rad',rr+'px');
    const s=rr*2*1.04;
    ring.style.width=ring.style.height=s+'px';
    ring.style.transform=`translate(${cx-s/2}px,${cy-s/2}px)`;
  })(performance.now());
})();
if(animate){
  gsap.from('.eyebrow,.hero-sub,.hero-cta,.hint',{y:26,opacity:0,duration:.9,stagger:.12,ease:'power3.out',delay:.25});
  gsap.from('.optos b',{scale:.6,opacity:0,duration:1.4,stagger:.1,ease:'power3.out'});
}

/* ---------- Manifesto: palavras entram em foco ---------- */
(()=>{
  const el=$('#manText'),txt=el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label',txt.join(' '));
  el.innerHTML=txt.map(w=>`<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  const ws=$$('.w',el),mp=$('.bar-mini');
  const set=p=>{const n=Math.round(clamp((p-.06)/.78,0,1)*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n));mp.style.setProperty('--mp',clamp(p,0,1))};
  if(!hasG||reduce){ws.forEach(w=>w.classList.add('on'));return}
  ScrollTrigger.create({trigger:'#manifesto',start:'top top',end:'bottom bottom',onUpdate:s=>set(s.progress)});
  set(0);
})();

/* ---------- Teste de visão ---------- */
(()=>{
  const chart=$('#chart'),rows=$$('.row',chart),score=$('#rScore'),title=$('#rTitle'),text=$('#rText');
  const lbl=$('#focusLbl'),fbar=$('#focusBar');
  const msgs=[
    ['Hoje a gente começa devagar','Muita gente começa por aqui. Vale um exame de verdade para entender o que está acontecendo, sem susto.'],
    ['Letras grandes, vida difícil','Você leu o mais grandão. Um exame pode mostrar se um óculos deixaria o dia mais leve.'],
    ['Quase lá, mas apertando','Meio caminho andado. Se você aperta os olhos no dia a dia, vale conversar com a gente.'],
    ['Dá para o gasto, com esforço','Você lê bem de perto, mas parece que o mundo de longe pede um empurrãozinho.'],
    ['Olhar bem treinado','Resultado bem decente. Só confirmando com exame de verdade para ter certeza.'],
    ['Quase visão de águia','Você leu quase tudo. Ótimo sinal, mas exame de rotina nunca é demais.'],
    ['Visão de águia (de brinquedo)','Leu até a última linha! Parabéns. Mesmo assim, faça seu exame anualmente, tá?']
  ];
  const sel=r=>{
    rows.forEach(b=>{const on=b===r;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});
    const i=+r.dataset.row-1;score.textContent=r.dataset.acu;title.textContent=msgs[i][0];text.textContent=msgs[i][1];
  };
  rows.forEach((r,i)=>{
    r.tabIndex=i===0?0:-1;
    r.addEventListener('click',()=>sel(r));
    r.addEventListener('keydown',e=>{
      let n=null;
      if(e.key==='ArrowDown'||e.key==='ArrowRight')n=rows[(i+1)%rows.length];
      if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=rows[(i-1+rows.length)%rows.length];
      if(n){e.preventDefault();n.focus();sel(n)}
    });
  });
  const apply=p=>{chart.style.setProperty('--bl',(14*(1-p)).toFixed(2)+'px');const f=Math.round(p*100);lbl.textContent='foco '+f+'%';fbar.style.width=f+'%'};
  if(!animate){apply(1);return}
  apply(0);
  ScrollTrigger.create({trigger:chart,start:'top 88%',end:'top 22%',scrub:true,onUpdate:s=>apply(s.progress),onRefresh:s=>apply(s.progress)});
})();

/* ---------- Provador ---------- */
(()=>{
  const SHAPES=[
    {id:'redondo',name:'Redondo',price:249,sw:5,p:{tx:0,ty:-44,rx:44,ry:0,bx:0,by:44,lx:-44,ly:0,kt:.5523,kb:.5523,kv:.5523}},
    {id:'retangular',name:'Retangular',price:229,sw:7,p:{tx:0,ty:-33,rx:52,ry:0,bx:0,by:33,lx:-52,ly:0,kt:.9,kb:.9,kv:.82}},
    {id:'gatinho',name:'Gatinho',price:279,sw:5,p:{tx:-6,ty:-34,rx:48,ry:4,bx:2,by:34,lx:-56,ly:-18,kt:.9,kb:.62,kv:.5}},
    {id:'aviador',name:'Aviador',price:299,sw:4,p:{tx:0,ty:-36,rx:52,ry:-6,bx:-8,by:46,lx:-52,ly:-6,kt:.78,kb:.45,kv:.72}},
    {id:'panto',name:'Panto',price:259,sw:6,p:{tx:0,ty:-32,rx:48,ry:2,bx:0,by:42,lx:-48,ly:2,kt:.95,kb:.52,kv:.74}}
  ];
  const COLORS=[
    {id:'preto',name:'Preto',c:'#14161f',add:0},{id:'tartaruga',name:'Tartaruga',c:'#7b4a2a',add:0},
    {id:'cobalto',name:'Cobalto',c:'#2a3bff',add:10},{id:'rose',name:'Rosé',c:'#e8949a',add:10},
    {id:'dourado',name:'Dourado',c:'#c9a227',add:30},{id:'verde',name:'Verde-garrafa',c:'#1f5a46',add:10}
  ];
  const LENSES=[
    {id:'clear',name:'Transparente',d:'Visão limpa',add:0},{id:'blue',name:'Filtro azul',d:'Para telas',add:60},
    {id:'photo',name:'Fotocromática',d:'Escurece no sol',add:120},{id:'grad',name:'Degradê',d:'Estilo e sombra',add:40},
    {id:'mirror',name:'Espelhada',d:'Efeito colorido',add:90}
  ];
  const SKINS=[['Pele clara','#f6d7bd','#d2a07c'],['Pele morena clara','#e9b98f','#bd8359'],['Pele morena','#b9794f','#8f5733'],['Pele negra','#7a4a30','#573220']];
  const HAIRS=[['Cabelo castanho','#2b1d17'],['Cabelo preto','#0e0e12'],['Cabelo ruivo','#b5551d'],['Cabelo loiro','#d9b44a'],['Cabelo grisalho','#9aa0ab']];
  const st={shape:0,color:0,lens:0,skin:1,hair:0};
  const S={...SHAPES[0].p,sw:SHAPES[0].sw};
  const f=n=>n.toFixed(1);
  const lensPath=(p,m,cx,cy)=>{
    const X=x=>f(cx+m*x),Y=y=>f(cy+y);
    return `M${X(p.tx)} ${Y(p.ty)}C${X(p.tx+p.kt*(p.rx-p.tx))} ${Y(p.ty)} ${X(p.rx)} ${Y(p.ry-p.kv*(p.ry-p.ty))} ${X(p.rx)} ${Y(p.ry)}`
      +`C${X(p.rx)} ${Y(p.ry+p.kv*(p.by-p.ry))} ${X(p.bx+p.kb*(p.rx-p.bx))} ${Y(p.by)} ${X(p.bx)} ${Y(p.by)}`
      +`C${X(p.bx-p.kb*(p.bx-p.lx))} ${Y(p.by)} ${X(p.lx)} ${Y(p.ly+p.kv*(p.by-p.ly))} ${X(p.lx)} ${Y(p.ly)}`
      +`C${X(p.lx)} ${Y(p.ly-p.kv*(p.ly-p.ty))} ${X(p.tx-p.kt*(p.tx-p.lx))} ${Y(p.ty)} ${X(p.tx)} ${Y(p.ty)}Z`;
  };
  const el=id=>document.getElementById(id);
  const gl=el('glasses'),face=el('face');
  const CY=225,LX=160,RX=280;
  function render(){
    const dL=lensPath(S,1,LX,CY),dR=lensPath(S,-1,RX,CY);
    ['lensL','frameL','clipLp'].forEach(i=>el(i).setAttribute('d',dL));
    ['lensR','frameR','clipRp'].forEach(i=>el(i).setAttribute('d',dR));
    el('frameL').setAttribute('stroke-width',f(S.sw));el('frameR').setAttribute('stroke-width',f(S.sw));
    el('bridge').setAttribute('stroke-width',f(S.sw*.8));el('tL').setAttribute('stroke-width',f(S.sw*.8));el('tR').setAttribute('stroke-width',f(S.sw*.8));
    const by=CY+S.ry-8;
    el('bridge').setAttribute('d',`M${f(LX+S.rx)} ${f(by)}Q220 ${f(by-14)} ${f(RX-S.rx)} ${f(by)}`);
    el('tL').setAttribute('d',`M${f(LX+S.lx)} ${f(CY+S.ly-4)}L102 ${f(CY+S.ly*.2-2)}`);
    el('tR').setAttribute('d',`M${f(RX-S.lx)} ${f(CY+S.ly-4)}L338 ${f(CY+S.ly*.2-2)}`);
  }
  function thumb(p){
    const d=lensPath(p,1,0,0);
    return `<svg viewBox="-62 -52 124 104" aria-hidden="true"><path d="${d}"/></svg>`;
  }
  const mk=(box,items,fn,labelFn)=>{
    box.innerHTML=items.map((it,i)=>fn(it,i)).join('');
    return $$('[role=radio]',box);
  };
  function wire(btns,get,set){
    btns.forEach((b,i)=>{
      b.tabIndex=i===get()?0:-1;
      b.addEventListener('click',()=>set(i,true));
      b.addEventListener('keydown',e=>{
        let n=null;
        if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%btns.length;
        if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i-1+btns.length)%btns.length;
        if(n!==null){e.preventDefault();btns[n].focus();set(n,true)}
      });
    });
    return ()=>btns.forEach((b,i)=>{b.setAttribute('aria-checked',i===get());b.tabIndex=i===get()?0:-1});
  }
  const bShape=mk(el('optShape'),SHAPES,s=>`<button class="chip" role="radio" aria-checked="false" aria-label="Formato ${s.name}" type="button">${thumb(s.p)}<span>${s.name}</span></button>`);
  const bColor=mk(el('optColor'),COLORS,c=>`<button class="chip" role="radio" aria-checked="false" aria-label="Cor ${c.name}" type="button"><i class="sw" style="background:${c.c}"></i>${c.name}</button>`);
  const bLens=mk(el('optLens'),LENSES,l=>`<button class="chip" role="radio" aria-checked="false" aria-label="Lente ${l.name}" type="button"><b>${l.name}</b><small>${l.d}${l.add?` · +R$ ${l.add}`:''}</small></button>`);
  const bSkin=mk(el('optSkin'),SKINS,s=>`<button class="dotc" role="radio" aria-checked="false" aria-label="${s[0]}" title="${s[0]}" style="background:${s[1]}" type="button"></button>`);
  const bHair=mk(el('optHair'),HAIRS,h=>`<button class="dotc" role="radio" aria-checked="false" aria-label="${h[0]}" title="${h[0]}" style="background:${h[1]}" type="button"></button>`);

  const tag=el('stageTag'),sumName=el('sumName'),sumLens=el('sumLens'),sumPrice=el('sumPrice'),sumInst=el('sumInst'),wa=el('wa');
  let tw=null,first=true;
  function update(kind,pulse){
    const sh=SHAPES[st.shape],co=COLORS[st.color],le=LENSES[st.lens],sk=SKINS[st.skin],ha=HAIRS[st.hair];
    const price=sh.price+co.add+le.add;
    gl.style.setProperty('--frame',co.c);
    face.style.setProperty('--frame',co.c);face.style.setProperty('--skin',sk[1]);face.style.setProperty('--skin-d',sk[2]);face.style.setProperty('--hair',ha[1]);
    ['lensL','lensR'].forEach(i=>el(i).setAttribute('fill',`url(#g-${le.id})`));
    el('shine').style.opacity=le.id==='photo'?.25:le.id==='mirror'?.8:1;
    const target={...sh.p,sw:sh.sw};
    if(tw)tw.kill();
    if(animate&&!first){tw=gsap.to(S,{...target,duration:.7,ease:'elastic.out(1,.7)',onUpdate:render})}else{Object.assign(S,target);render()}
    tag.textContent=`${sh.name} · ${co.name} · ${le.name}`;
    sumName.textContent=`${sh.name} ${co.name}`;sumLens.textContent=`Lente ${le.name.toLowerCase()}`;
    sumPrice.textContent=`R$ ${price}`;sumInst.textContent=`ou 6x de R$ ${Math.round(price/6)}`;
    wa.href=waLink(`Oi! Montei um look no provador da Bem-Vista: armação ${sh.name} ${co.name} com lente ${le.name.toLowerCase()} (R$ ${price}). Posso provar na loja?`);
    paint.forEach(f=>f());
    if(animate&&pulse&&!first){
      gsap.fromTo(gl,{scale:.94,svgOrigin:'220 225'},{scale:1,svgOrigin:'220 225',duration:.6,ease:'back.out(3)'});
      gsap.fromTo('#brows',{y:0},{y:-6,duration:.18,yoyo:true,repeat:1,ease:'power2.out'});
    }
    first=false;
  }
  const paint=[
    wire(bShape,()=>st.shape,(i,p)=>{st.shape=i;update('shape',p)}),
    wire(bColor,()=>st.color,(i,p)=>{st.color=i;update('color',p)}),
    wire(bLens,()=>st.lens,(i,p)=>{st.lens=i;update('lens',p)}),
    wire(bSkin,()=>st.skin,(i,p)=>{st.skin=i;update('skin',p)}),
    wire(bHair,()=>st.hair,(i,p)=>{st.hair=i;update('hair',p)})
  ];
  el('shuffle').addEventListener('click',()=>{
    const r=n=>Math.floor(Math.random()*n);
    st.shape=r(SHAPES.length);st.color=r(COLORS.length);st.lens=r(LENSES.length);update('all',true);
  });
  update('init');

  if(animate){
    // pupilas seguem o ponteiro, piscar e flutuar
    const iris=$$('.iris',face);
    const qx=iris.map(i=>gsap.quickTo(i,'x',{duration:.35,ease:'power3.out'})),qy=iris.map(i=>gsap.quickTo(i,'y',{duration:.35,ease:'power3.out'}));
    addEventListener('pointermove',e=>{
      const r=face.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      const dx=clamp((e.clientX-(r.left+r.width/2))/(innerWidth*.35),-1,1),dy=clamp((e.clientY-(r.top+r.height*.47))/(innerHeight*.35),-1,1);
      qx.forEach(q=>q(dx*7));qy.forEach(q=>q(dy*4));
    },{passive:true});
    gsap.timeline({repeat:-1,repeatDelay:3.2}).to('#eyes',{scaleY:.08,svgOrigin:'220 225',duration:.09,yoyo:true,repeat:1,ease:'power1.inOut'});
    gsap.to(face,{y:-5,duration:2.8,ease:'sine.inOut',yoyo:true,repeat:-1});
    gsap.from(gl,{y:-60,opacity:0,duration:1,ease:'bounce.out',scrollTrigger:{trigger:'#stage',start:'top 80%',once:true}});
  }
})();

/* ---------- Lentes: cartas sobrepostas ---------- */
$$('.lcard').forEach((c,i)=>c.style.setProperty('--i',i));

/* ---------- Atendimento ---------- */
if(animate){
  gsap.from('#steps li',{y:50,opacity:0,duration:.8,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'#steps',start:'top 85%',once:true}});
}
$$('.stats b').forEach(b=>{
  const n=+b.dataset.n,fix=b.dataset.fix;
  if(!animate){b.textContent=fix||n;return}
  const o={v:0};
  ScrollTrigger.create({trigger:b,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>{b.textContent=fix&&o.v<n?'0':(fix||Math.round(o.v))},onComplete:()=>{b.textContent=fix||n}})});
});

/* ---------- Títulos entram ---------- */
if(animate){
  $$('.kicker,.prov-head h2,.prov-head p,.lentes-head h2,.atend-head h2,.rec-head h2,.loja-copy h2,.teste-copy h2').forEach(e=>{
    gsap.from(e,{y:36,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%',once:true}});
  });
}

/* ---------- Recados: marquee ---------- */
(()=>{
  const tr=$('#mq');if(reduce)return;
  [...tr.children].forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');tr.appendChild(k)});
})();

/* ---------- Formulário -> WhatsApp ---------- */
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('#fNome').value.trim(),err=$('#formErr');
  if(!nome){err.hidden=false;$('#fNome').focus();return}
  err.hidden=true;
  const msg=$('#fMsg').value.trim();
  const t=`Oi! Sou ${nome}. Quero: ${$('#fTipo').value}. Melhor período: ${$('#fQuando').value}.${msg?' '+msg:''}`;
  window.open(waLink(t),'_blank','noopener');
});

if(hasG)addEventListener('load',()=>ScrollTrigger.refresh());
})();
