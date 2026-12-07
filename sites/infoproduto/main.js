(function(){
'use strict';
var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s,c){return (c||document).querySelector(s)};
var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var hasGS = !!(window.gsap && window.ScrollTrigger);
var lenis = null;

/* ---------- Lenis + GSAP ---------- */
if(hasGS){ gsap.registerPlugin(ScrollTrigger); }
if(window.Lenis && !RM){
  lenis = new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  if(hasGS){
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }else{ (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0); }
}

/* ---------- Header: âncoras, hambúrguer, auto-esconder ---------- */
var nav=$('#nav'), burger=$('#burger'), mmenu=$('#mmenu');
function offsetTop(){return (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--bar'))||42)+64-8}
function goTo(hash){
  var el = hash==='#topo' ? null : $(hash);
  var y = el ? el.getBoundingClientRect().top + window.scrollY - (hash==='#historia'||hash==='#virada'||hash==='#metodo'?0:0) : 0;
  if(el){ y += 2; }
  if(lenis){ lenis.scrollTo(y,{duration:1.4}); } else { window.scrollTo({top:y,behavior:RM?'auto':'smooth'}); }
}
function setMenu(open){
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  mmenu.classList.toggle('open',open);
  mmenu.setAttribute('aria-hidden',!open);
  if(open) nav.classList.remove('is-hidden');
}
burger.addEventListener('click',function(){setMenu(burger.getAttribute('aria-expanded')!=='true')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);closeModal()}});
$$('a[href^="#"]').forEach(function(a){
  var h=a.getAttribute('href');
  if(h==='#'){ if(a.hasAttribute('data-buy')) a.addEventListener('click',function(e){e.preventDefault()}); return; }
  a.addEventListener('click',function(e){
    if(!$(h)) return;
    e.preventDefault(); setMenu(false); goTo(h);
  });
});
var lastY=window.scrollY;
window.addEventListener('scroll',function(){
  var y=window.scrollY, d=y-lastY;
  if(y<120 || d<-4 || mmenu.classList.contains('open')) nav.classList.remove('is-hidden');
  else if(d>6 && y>400) nav.classList.add('is-hidden');
  lastY=y;
},{passive:true});
// fecha o menu ao ampliar a tela
window.matchMedia('(min-width:901px)').addEventListener('change',function(e){if(e.matches)setMenu(false)});

/* ---------- Contagem regressiva + vagas ---------- */
var target=new Date('2026-12-31T23:59:59-03:00').getTime();
function pad(n){return String(n).padStart(2,'0')}
function tick(){
  var d=Math.max(0,target-Date.now()), s=Math.floor(d/1000);
  $('#cdD').textContent=pad(Math.floor(s/86400));
  $('#cdH').textContent=pad(Math.floor(s%86400/3600));
  $('#cdM').textContent=pad(Math.floor(s%3600/60));
  $('#cdS').textContent=pad(s%60);
}
tick(); setInterval(tick,1000);
var vagas=23;
function setVagas(v){vagas=v;$('#vagas').textContent=v;$('#vagas2').textContent=v}
(function dec(){
  setTimeout(function(){ if(vagas>7){setVagas(vagas-1);} dec(); }, 35000+Math.random()*35000);
})();

/* ---------- Partículas sutis (canvas 2D) ---------- */
(function(){
  var c=$('#parts'); if(!c||RM) return;
  var x=c.getContext('2d'),W,H,P=[],dpr=Math.min(2,window.devicePixelRatio||1),vis=true;
  function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(70,W*H/16000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.5,v:Math.random()*.25+.08,o:Math.random()*.5+.2,h:Math.random()<.5?24:262})}
  size(); window.addEventListener('resize',size);
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
  (function loop(){
    if(vis){x.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.v;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
      x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='hsla('+p.h+',95%,65%,'+p.o+')';x.fill()})}
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Trilho de capítulos ativo ---------- */
(function(){
  var links=$$('#rail a');
  var secs=['topo','historia','virada','metodo','modulos','oferta','comparativo','faq'].map(function(id){return {id:id,el:id==='topo'?$('.hero'):$('#'+id)}});
  function upd(){
    var mid=window.innerHeight*.45,cur='topo';
    secs.forEach(function(s){if(s.el.getBoundingClientRect().top<=mid)cur=s.id});
    links.forEach(function(a){a.classList.toggle('on',a.dataset.ch===cur)});
  }
  window.addEventListener('scroll',upd,{passive:true});upd();
})();

/* ---------- Módulos (acordeão em pilha) ---------- */
(function(){
  var mods=$$('.mod'), n=mods.length;
  mods.forEach(function(m,i){m.style.setProperty('--s',(1-(n-1-i)*0.0)+'')
    m.style.zIndex=i+1;
    var h=$('.mod__h',m);
    h.addEventListener('click',function(){
      var open=m.dataset.open!=='true';
      mods.forEach(function(o){o.dataset.open='false';$('.mod__h',o).setAttribute('aria-expanded','false')});
      m.dataset.open=open;h.setAttribute('aria-expanded',open);
      if(hasGS) setTimeout(function(){ScrollTrigger.refresh()},520);
    });
  });
  mods[0].dataset.open='true';$('.mod__h',mods[0]).setAttribute('aria-expanded','true');
  var boxes=$$('.ck input'),tot=boxes.length,C=326.7;
  $('#progT').textContent='0 de '+tot;
  function upd(){
    var c=boxes.filter(function(b){return b.checked}).length,p=Math.round(c/tot*100);
    $('#ring').style.strokeDashoffset=C*(1-c/tot);
    $('#progN').textContent=p+'%';$('#progT').textContent=c+' de '+tot;
  }
  boxes.forEach(function(b){b.addEventListener('change',upd)});
})();

/* ---------- Oferta: empilhamento ---------- */
(function(){
  var items=$$('.si'),tot=$('#sumTot'),fin=$('#sumFinal'),sum=0;
  function fmt(v){return 'R$ '+v.toLocaleString('pt-BR')}
  var total=items.reduce(function(a,li){return a+ +$('s',li).dataset.v},0);
  if(!hasGS||RM){ tot.textContent=fmt(total); tot.style.setProperty('--k',1); items.forEach(function(li){$('s',li).style.setProperty('--k',1)}); return; }
  tot.textContent=fmt(0);
  gsap.set(items,{autoAlpha:0,y:26});
  gsap.set(fin,{autoAlpha:0,y:16});
  var tl=gsap.timeline({paused:true});
  var obj={v:0};
  items.forEach(function(li,i){
    var v=+$('s',li).dataset.v;
    tl.to(li,{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},i*.45);
    tl.to(obj,{v:obj.v+v,duration:.5,ease:'power1.out',onUpdate:function(){tot.textContent=fmt(Math.round(obj.v))}},i*.45);
    obj={v:obj.v};
    sum+=v;
  });
  // contador acumulado correto
  tl.clear();
  var acc={v:0},run=0;
  items.forEach(function(li,i){
    var v=+$('s',li).dataset.v,start=i*.45;
    tl.to(li,{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},start);
    tl.to(acc,{v:run+v,duration:.5,ease:'power1.out',onUpdate:function(){tot.textContent=fmt(Math.round(acc.v))}},start);
    run+=v;
  });
  var end=items.length*.45+.5;
  items.forEach(function(li,i){ tl.to($('s',li),{'--k':1,duration:.35,ease:'power2.out'},end+i*.12); });
  tl.to(tot,{'--k':1,duration:.5,ease:'power2.out'},end+items.length*.12);
  tl.to(fin,{autoAlpha:1,y:0,duration:.7,ease:'power3.out'},end+items.length*.12+.2);
  ScrollTrigger.create({trigger:'#stack',start:'top 70%',once:true,onEnter:function(){tl.play()}});
})();

/* ---------- Animações de scroll ---------- */
if(hasGS && !RM){
  // hero
  gsap.from('.hero .rv',{y:40,opacity:0,duration:1,ease:'power3.out',stagger:.12,delay:.15,clearProps:'transform,opacity'});
  // reveal geral
  $$('.rv').forEach(function(el){
    if(el.closest('.hero')) return;
    gsap.from(el,{y:36,opacity:0,duration:.9,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  // sobreposição: capítulo anterior desliza mais devagar enquanto o próximo o cobre
  [['.hero','#historia'],['#historia','#virada'],['#virada','#metodo'],['#metodo','#modulos']].forEach(function(p){
    var prev=$(p[0]+' > .wrap, '+p[0]+' > .chap__in'),next=$(p[1]);
    if(!prev) return;
    gsap.to(prev,{y:function(){return Math.min(120,window.innerHeight*.14)},ease:'none',
      scrollTrigger:{trigger:next,start:'top bottom',end:'top 20%',scrub:true}});
  });
  // linha do método
  gsap.to('#daysLine',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#days',start:'top 70%',end:'bottom 70%',scrub:true}});
  $$('.day').forEach(function(d){ScrollTrigger.create({trigger:d,start:'top 68%',onEnter:function(){d.classList.add('on')},onLeaveBack:function(){d.classList.remove('on')}})});
  // flip antes/depois
  gsap.from('.flip__row--new li',{x:-24,opacity:0,stagger:.12,duration:.7,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#flip',start:'top 75%',once:true}});
  // comparativo: colunas deslizam até se encontrarem
  var mm=gsap.matchMedia();
  mm.add('(min-width:901px)',function(){
    gsap.fromTo('.col--bad',{x:-180,opacity:.2},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:'#cmp',start:'top 90%',end:'top 35%',scrub:true}});
    gsap.fromTo('.col--good',{x:180,opacity:.2},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:'#cmp',start:'top 90%',end:'top 35%',scrub:true}});
  });
  mm.add('(max-width:900px)',function(){
    gsap.from('.col--bad',{x:-60,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.col--bad',start:'top 88%',once:true}});
    gsap.from('.col--good',{x:60,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.col--good',start:'top 88%',once:true}});
  });
  // lista do comparativo: itens entram em sequência
  gsap.from('.col--good li',{opacity:0,x:20,stagger:.08,duration:.5,scrollTrigger:{trigger:'#cmp',start:'top 55%',once:true},clearProps:'all'});
  // selo
  gsap.from('.seal',{scale:.6,rotate:-40,opacity:0,duration:1.1,ease:'back.out(1.6)',clearProps:'all',scrollTrigger:{trigger:'.guar',start:'top 80%',once:true}});
  // botão magnético
  $$('.btn:not(.btn--sm)').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.3,duration:.3,overwrite:'auto'})});
    b.addEventListener('mouseleave',function(){gsap.to(b,{x:0,y:0,duration:.5,ease:'elastic.out(1,.5)'})});
  });
  window.addEventListener('load',function(){ScrollTrigger.refresh()});
}

/* ---------- Prova social ao vivo ---------- */
(function(){
  var box=$('#toasts');
  var people=[['Camila','São Paulo'],['Rafael','Curitiba'],['Daniela','Belo Horizonte'],['Bruno','Recife'],['Juliana','Porto Alegre'],['Thiago','Goiânia'],['Marina','Salvador'],['Felipe','Florianópolis'],['Aline','Fortaleza'],['Gustavo','Campinas']];
  var acts=['acabou de entrar na mentoria','garantiu a vaga','entrou na turma de dezembro'];
  var i=Math.floor(Math.random()*people.length);
  function show(){
    var p=people[i++%people.length],t=document.createElement('div');
    t.className='toast';
    t.innerHTML='<span class="toast__av">'+p[0][0]+'</span><span><b>'+p[0]+'</b> '+acts[Math.floor(Math.random()*acts.length)]+'<small>'+p[1]+' · há '+(1+Math.floor(Math.random()*8))+' min</small></span>';
    box.appendChild(t);
    while(box.children.length>1) box.removeChild(box.firstChild);
    setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove()},450)},4800);
  }
  setTimeout(function(){show();setInterval(show,13000+Math.random()*4000)},7000);
})();

/* ---------- VSL modal ---------- */
var modal=$('#modal'),capt=$('#capt'),timer=null,pos=0,playing=false,TOTAL=70;
var script=[
 [0,'Capítulo 1 · O problema','Você sabe muito. Mas sabe vender o que sabe?'],
 [9,'Capítulo 1 · O problema','Eu também tinha seguidores, ideias e nenhuma venda.'],
 [19,'Capítulo 2 · A virada','Parei de gravar primeiro. Passei a validar antes.'],
 [30,'Capítulo 2 · A virada','Oferta clara, conversa real e a turma vendida antes da primeira aula.'],
 [42,'Capítulo 3 · O método','Em sete dias de execução guiada: promessa, oferta, página e carrinho.'],
 [54,'Capítulo 3 · O método','Sem promessa de milagre. Com método, mentoria ao vivo e garantia de 7 dias.'],
 [63,'Convite','Se faz sentido para você, a próxima turma começa agora.']
];
var cur=-1,lastFocus=null;
function fmtT(s){return Math.floor(s/60)+':'+pad(Math.floor(s%60))}
function render(){
  var idx=0;script.forEach(function(l,i){if(pos>=l[0])idx=i});
  if(idx!==cur){
    cur=idx;$('#mLbl').textContent=script[idx][1];capt.innerHTML='';
    script[idx][2].split(' ').forEach(function(w,k){var s=document.createElement('span');s.className='w';s.style.animationDelay=(k*.12)+'s';s.textContent=w;capt.appendChild(s)});
  }
  $('#mFill').style.width=(pos/TOTAL*100)+'%';
  $('#mTime').textContent=fmtT(pos)+' / '+fmtT(TOTAL);
  $('.vsl__prog u').style.width=(pos/TOTAL*100)+'%';
}
function setPlaying(p){playing=p;$('#icPause').style.display=p?'':'none';$('#icPlay').style.display=p?'none':'';$('#mPlay').setAttribute('aria-label',p?'Pausar':'Reproduzir')}
function run(){
  clearInterval(timer);
  timer=setInterval(function(){
    if(!playing) return;
    pos+=.25;
    if(pos>=TOTAL){pos=TOTAL;setPlaying(false);modal.classList.add('ended');clearInterval(timer)}
    render();
  },250/ (RM?4:1));
}
function openModal(){
  lastFocus=document.activeElement;pos=0;cur=-1;modal.classList.remove('ended');
  modal.hidden=false;if(lenis)lenis.stop();document.body.style.overflow='hidden';
  setPlaying(true);render();run();$('#mPlay').focus();
}
function closeModal(){
  if(modal.hidden) return;
  modal.hidden=true;clearInterval(timer);setPlaying(false);
  if(lenis)lenis.start();document.body.style.overflow='';
  if(lastFocus)lastFocus.focus();
}
$('#vslOpen').addEventListener('click',openModal);
$$('[data-close]',modal).forEach(function(b){b.addEventListener('click',closeModal)});
$('#mPlay').addEventListener('click',function(){
  if(pos>=TOTAL){pos=0;cur=-1;modal.classList.remove('ended');setPlaying(true);render();run();return}
  setPlaying(!playing);
});
$('#mReplay').addEventListener('click',function(){pos=0;cur=-1;modal.classList.remove('ended');setPlaying(true);render();run()});
$('#mBar').addEventListener('click',function(e){var r=this.getBoundingClientRect();pos=Math.max(0,Math.min(TOTAL-.5,(e.clientX-r.left)/r.width*TOTAL));cur=-1;modal.classList.remove('ended');render();if(!playing){setPlaying(true);run()}});
$('#mEnd a').addEventListener('click',closeModal);
})();
