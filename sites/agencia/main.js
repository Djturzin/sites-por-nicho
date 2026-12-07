(function(){
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const fmt=(el,v)=>{const d=+el.dataset.dec||0;const n=v.toFixed(d).replace('.',',');el.textContent=(el.dataset.pre||'')+(+el.dataset.count<0?'-':'')+n+(el.dataset.suf||'');};
// menu
const burger=$('#burger'),nav=$('#nav');let lenis=null;
function menu(open){burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open);document.body.style.overflow=open?'hidden':'';lenis&&(open?lenis.stop():lenis.start());}
burger.addEventListener('click',()=>menu(burger.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();menu(false);
  const y=t.getBoundingClientRect().top+scrollY-(id==='#topo'?0:60);
  lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}));
if(reduce||!window.gsap||!window.ScrollTrigger){return;}
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
// header hide on scroll down
let last=0;ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{const y=scrollY;$('#hdr').classList.toggle('hide',y>last&&y>400&&!nav.classList.contains('open'));last=y;}});

// counters
function counter(el,tl,at,dur){const end=+el.dataset.count;const o={v:0};
  fmt(el,0);tl.to(o,{v:Math.abs(end),duration:dur,ease:'power2.out',onUpdate:()=>fmt(el,o.v),onComplete:()=>fmt(el,Math.abs(end))},at);}

// hero intro
const intro=gsap.timeline({defaults:{ease:'power4.out'}});
intro.from('.ln>span',{yPercent:110,duration:1.1,stagger:.12})
 .from('.eyebrow',{opacity:0,y:14,duration:.6},.1)
 .from('.hero-foot>*',{opacity:0,y:30,duration:.8,stagger:.12},.6)
 .fromTo('.hl-path',{strokeDashoffset:1},{strokeDashoffset:0,duration:2.4,ease:'power2.inOut'},.2)
 .from('.hl-area',{opacity:0,duration:1.6},.8)
 .from('.hl-dot',{scale:0,transformOrigin:'center',duration:.5,ease:'back.out(3)'},2.2);
gsap.to('.hero-line',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

// panel
const mm=gsap.matchMedia();
function panelTL(){
  const tl=gsap.timeline({defaults:{ease:'power2.out'}});
  tl.from('.panel-head>*',{opacity:0,y:30,duration:.5,stagger:.1},0)
    .from('.dash',{opacity:0,y:60,scale:.96,duration:.7},.1)
    .from('.kpi',{opacity:0,y:30,duration:.5,stagger:.12},.4);
  $$('.kpi [data-count]').forEach((el,i)=>counter(el,tl,.5+i*.12,1.4));
  tl.fromTo('.lc-path',{strokeDashoffset:1},{strokeDashoffset:0,duration:2,ease:'power1.inOut'},.7)
    .fromTo('.lc-path2',{strokeDashoffset:1},{strokeDashoffset:0,duration:1.6,ease:'power1.inOut'},.7)
    .from('.lc-area',{opacity:0,duration:1.2},1.4)
    .from('.lc-dot',{scale:0,transformOrigin:'center',transformBox:'fill-box',duration:.4,ease:'back.out(3)'},2.5)
    .from('.chart-card',{opacity:0,y:30,duration:.5,stagger:.1},.6);
  $$('.bar').forEach((b,i)=>{tl.fromTo($('.fill',b),{scaleY:0},{scaleY:1,duration:1.1},1+i*.12);counter($('b',b),tl,1+i*.12,1.1);});
  tl.fromTo('.d-fg',{strokeDashoffset:100},{strokeDashoffset:73,duration:1.6},1.2);
  counter($('.donut [data-count]'),tl,1.2,1.6);
  return tl;
}
mm.add('(min-width:1001px) and (min-height:760px)',()=>{
  const tl=panelTL();
  ScrollTrigger.create({trigger:'.panel',start:'top top',end:'+=1400',pin:'.panel-pin',pinSpacing:true,scrub:.6,animation:tl,anticipatePin:1});
  return()=>{tl.scrollTrigger&&tl.scrollTrigger.kill();tl.kill();gsap.set('.panel *',{clearProps:'all'});};
});
mm.add('(max-width:1000px), (max-height:759px)',()=>{
  const tl=panelTL();
  ScrollTrigger.create({trigger:'.panel',start:'top 65%',animation:tl,toggleActions:'play none none none',once:true});
  return()=>{tl.kill();};
});

// cases
gsap.from('.cases-head>*',{opacity:0,y:40,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.cases-head',start:'top 85%'}});
$$('.case').forEach((c,i,all)=>{
  c.style.setProperty('--i',i);
  const tl=gsap.timeline({scrollTrigger:{trigger:c,start:'top 78%',once:true}});
  tl.from($('.case-l',c).children,{opacity:0,y:30,duration:.7,stagger:.1,ease:'power3.out'})
    .fromTo($('.mp',c),{strokeDashoffset:1},{strokeDashoffset:0,duration:1.5,ease:'power2.inOut'},.2)
    .from($$('.mets li',c),{opacity:0,y:20,duration:.5,stagger:.1},.5);
  $$('[data-count]',c).forEach((el,k)=>counter(el,tl,.2+k*.08,1.6));
  if(i<all.length-1){
    gsap.to(c,{scale:.94,opacity:.9,ease:'none',scrollTrigger:{trigger:all[i+1],start:'top 85%',end:'top 20%',scrub:true}});
  }
});

// método
gsap.from('.metodo-side>*',{opacity:0,y:40,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.metodo',start:'top 70%'}});
$$('.steps li').forEach(li=>gsap.from(li,{opacity:0,x:60,duration:.9,ease:'power3.out',scrollTrigger:{trigger:li,start:'top 88%'}}));
// serviços
gsap.from('.serv-head>*',{opacity:0,y:40,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.serv-head',start:'top 85%'}});
gsap.from('.sv',{opacity:0,y:50,duration:.8,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.serv-grid',start:'top 85%'}});
// depoimentos
gsap.from('.quotes blockquote',{opacity:0,y:60,rotate:2,duration:.9,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'.quotes',start:'top 85%'}});
// cta
gsap.from('.cta-in>*',{opacity:0,y:40,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.cta',start:'top 70%'}});
window.addEventListener('load',()=>ScrollTrigger.refresh());
})();
