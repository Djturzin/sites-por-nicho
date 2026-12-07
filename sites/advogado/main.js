(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var hasG = window.gsap && window.ScrollTrigger;
  var lenis = null;

  /* ---------- header / menu mobile ---------- */
  var burger = $('.top__burger'), menu = $('#menu');
  function setMenu(open){
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function(){ setMenu(!menu.classList.contains('open')); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') setMenu(false); });

  /* ---------- âncoras com scroll suave ---------- */
  function offsetFor(id){
    if(id==='#topo') return 0;
    return window.innerWidth<1280 ? -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))+40+8) : -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))+8);
  }
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href'); var t = $(id);
      if(!t) return;
      e.preventDefault(); setMenu(false);
      if(lenis) lenis.scrollTo(t, {offset: offsetFor(id), duration: 1.4});
      else window.scrollTo({top: t.getBoundingClientRect().top + window.scrollY + offsetFor(id), behavior: reduce?'auto':'smooth'});
    });
  });

  /* ---------- WhatsApp com assunto ---------- */
  var wa = $('#waBtn');
  $$('.chip').forEach(function(c){
    c.addEventListener('click', function(){
      $$('.chip').forEach(function(x){x.classList.remove('on')});
      c.classList.add('on');
      wa.href = 'https://wa.me/5500000000000?text=' + encodeURIComponent('Olá, gostaria de uma conversa reservada sobre um caso de ' + c.dataset.s + '.');
    });
  });

  /* ---------- artigos (accordion) ---------- */
  $$('.art').forEach(function(art){
    var b = $('button', art);
    b.addEventListener('click', function(){
      var open = !art.classList.contains('open');
      $$('.art').forEach(function(o){ o.classList.remove('open'); $('button',o).setAttribute('aria-expanded','false'); });
      if(open){ art.classList.add('open'); b.setAttribute('aria-expanded','true'); }
      if(hasG) setTimeout(function(){ ScrollTrigger.refresh(); }, 550);
    });
  });
  $$('.faq details').forEach(function(d){ d.addEventListener('toggle', function(){ if(hasG) ScrollTrigger.refresh(); }); });

  var index = $('.index');
  if(!hasG || reduce){
    // sem animação: tudo visível, índice sempre ligado
    index.classList.add('on');
    $$('.sg').forEach(function(p){p.style.strokeDashoffset=0});
    var li = $('.tl__line i'); if(li) li.style.transform='none';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* Lenis */
  if(window.Lenis){
    lenis = new Lenis({duration:1.15, easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}, smoothWheel:true});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function(t){ lenis.raf(t*1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* intro do hero */
  var tl = gsap.timeline({defaults:{ease:'power4.out'}});
  tl.from('.hero__title .ln > span', {yPercent:110, duration:1.2, stagger:.14})
    .from('.hero__top .mono, .hero__stamp', {opacity:0, y:-14, duration:.9, stagger:.1}, .2)
    .from('.hero__sub, .hero__cta', {opacity:0, y:24, duration:.9, stagger:.12}, .7);

  /* brilho que segue o cursor */
  var glow = $('.hero__glow');
  var gx = gsap.quickTo(glow,'x',{duration:.8,ease:'power3'}), gy = gsap.quickTo(glow,'y',{duration:.8,ease:'power3'});
  gx(window.innerWidth*.7); gy(window.innerHeight*.3);
  $('.hero').addEventListener('pointermove', function(e){ gx(e.clientX); gy(e.clientY); });

  /* hero recua enquanto o documento o cobre */
  gsap.to('.hero__inner', {yPercent:-8, scale:.96, opacity:.25, ease:'none',
    scrollTrigger:{trigger:'.doc', start:'top bottom', end:'top top', scrub:true}});

  /* índice: aparece com o documento */
  ScrollTrigger.create({trigger:'.doc', start:'top 55%', end:'bottom top', onToggle:function(s){ index.classList.toggle('on', s.isActive); }});
  var romans = ['I','II','III','IV','V','VI','VII'];
  $$('.clause').forEach(function(sec, i){
    ScrollTrigger.create({trigger:sec, start:'top 45%', end:'bottom 45%',
      onToggle:function(s){
        if(!s.isActive) return;
        $$('.index a').forEach(function(a){ a.classList.toggle('act', a.dataset.clause===sec.id); });
        $('#folha').textContent = romans[i];
      }});
  });

  /* progresso de leitura */
  gsap.to('.progress i', {scaleX:1, ease:'none', scrollTrigger:{trigger:document.body, start:'top top', end:'bottom bottom', scrub:.2}});

  /* revelações */
  $$('.rv').forEach(function(el){
    gsap.from(el, {opacity:0, y:30, duration:.9, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 88%', once:true}});
  });
  $$('.chead__num').forEach(function(n){
    gsap.from(n, {yPercent:30, ease:'none', scrollTrigger:{trigger:n.parentNode, start:'top bottom', end:'bottom 40%', scrub:true}});
  });

  /* parágrafo único: recortes empilhados */
  $$('.pcut').forEach(function(p, i, all){
    if(i===all.length-1) return;
    gsap.to($('.pcut__in', p), {scale:.94, yPercent:-3, ease:'none',
      scrollTrigger:{trigger:all[i+1], start:'top 85%', end:'top 25%', scrub:true}});
  });

  /* linha do tempo */
  gsap.to('.tl__line i', {scaleY:1, ease:'none', scrollTrigger:{trigger:'.tl', start:'top 70%', end:'bottom 75%', scrub:true}});
  $$('.tl__item').forEach(function(it){
    gsap.from(it, {opacity:0, x:-24, duration:.8, ease:'power3.out', scrollTrigger:{trigger:it, start:'top 88%', once:true}});
  });

  /* assinatura se desenha, depois o selo carimba */
  var sign = gsap.timeline({paused:true});
  sign.to('.sg', {strokeDashoffset:0, duration:1.4, ease:'power1.inOut', stagger:.9})
      .fromTo('.seal', {scale:2.2, opacity:0, rotation:-30}, {scale:1, opacity:.85, rotation:-12, duration:.45, ease:'power4.in'}, '+=.1')
      .to('.paper', {x:3, duration:.05, yoyo:true, repeat:3}, '<.38');
  ScrollTrigger.create({trigger:'.sign', start:'top 80%', once:true, onEnter:function(){ sign.play(); }});

  /* botões magnéticos */
  if(window.matchMedia('(hover:hover)').matches){
    $$('.btn').forEach(function(b){
      var qx = gsap.quickTo(b,'x',{duration:.4,ease:'power3'}), qy = gsap.quickTo(b,'y',{duration:.4,ease:'power3'});
      b.addEventListener('pointermove', function(e){ var r=b.getBoundingClientRect(); qx((e.clientX-r.left-r.width/2)*.18); qy((e.clientY-r.top-r.height/2)*.28); });
      b.addEventListener('pointerleave', function(){ qx(0); qy(0); });
    });
  }

  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ ScrollTrigger.refresh(); });
  window.addEventListener('load', function(){ ScrollTrigger.refresh(); });
})();
