(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var G=window.gsap,ST=window.ScrollTrigger;
if(G&&ST)G.registerPlugin(ST);
var root=document.documentElement;
if(!reduce)root.classList.add('js');

/* ---------- Lenis ---------- */
var lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.09,wheelMultiplier:1,smoothWheel:true});
  if(G&&ST){lenis.on('scroll',ST.update);G.ticker.add(function(t){lenis.raf(t*1000)});G.ticker.lagSmoothing(0)}
  else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}
}
function goTo(target){
  var el=typeof target==='string'?$(target):target;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:el.id==='topo'||el.id==='manifesto'?0:-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||56),duration:1.5,easing:function(t){return 1-Math.pow(1-t,4)}});
  else el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
$$('a[href^="#"]').forEach(function(a){
  a.addEventListener('click',function(e){
    var h=a.getAttribute('href');if(h.length<2)return;
    var el=$(h);if(!el)return;
    e.preventDefault();closeMenu();
    if(a.id==='csCta')closeCase(true);
    goTo(el);
  });
});

/* ---------- Header: menu, progresso, seção atual ---------- */
var burger=$('#burger'),menu=$('#menu');
function openMenu(){menu.classList.add('open');menu.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Fechar menu');if(lenis)lenis.stop();else root.classList.add('cs-lock')}
function closeMenu(){if(!menu.classList.contains('open'))return;menu.classList.remove('open');menu.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');if(lenis&&!csOpen)lenis.start();if(!lenis&&!csOpen)root.classList.remove('cs-lock')}
burger.addEventListener('click',function(){menu.classList.contains('open')?closeMenu():openMenu()});
addEventListener('resize',function(){if(innerWidth>820)closeMenu()});
var bar=$('#bar');
function prog(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?clamp(scrollY/h,0,1):0)+')'}
addEventListener('scroll',prog,{passive:true});prog();
var navL=$$('.nav a[data-nav]');
(function(){
  var ids=['manifesto','indice','servicos','metodo','faq'];
  function mark(){
    var cur='',line=innerHeight*.45;
    ids.forEach(function(id){var r=document.getElementById(id).getBoundingClientRect();if(r.top<=line&&r.bottom>line)cur=id});
    navL.forEach(function(a){a.classList.toggle('cur',a.dataset.nav===cur)});
  }
  addEventListener('scroll',mark,{passive:true});mark();
})();

/* ---------- Relógio / disponibilidade ---------- */
var clockEl=$('#clock');
(function(){
  var f=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  var d=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',hourCycle:'h23'});
  function tick(){
    var now=new Date(),parts=d.formatToParts(now),wd='',h=0;
    parts.forEach(function(p){if(p.type==='weekday')wd=p.value;if(p.type==='hour')h=+p.value});
    var on=wd!=='Sat'&&wd!=='Sun'&&h>=9&&h<18;
    clockEl.textContent='São Paulo '+f.format(now)+(on?' · online agora':' · respondo às 9h');
  }
  tick();setInterval(tick,1000);
})();

/* ---------- Reveals ---------- */
(function(){
  var items=$$('[data-r],[data-split]');
  $$('[data-split]').forEach(function(h){$$('.ln',h).forEach(function(l,i){l.firstElementChild.style.setProperty('--d',(i*.09)+'s')})});
  if(!('IntersectionObserver' in window)||reduce){items.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
  items.forEach(function(e){io.observe(e)});
})();

/* ---------- Hero ---------- */
(function(){
  var reg=$('#reg');
  if(fine&&!reduce){
    var qx=G?G.quickTo(reg,'x',{duration:.9,ease:'power3'}):null,qy=G?G.quickTo(reg,'y',{duration:.9,ease:'power3'}):null;
    addEventListener('pointermove',function(e){if(scrollY>innerHeight||!qx)return;qx((e.clientX/innerWidth-.5)*-40);qy((e.clientY/innerHeight-.5)*-40)},{passive:true});
  }
  if(G&&ST&&!reduce){
    G.to('.hero-in',{yPercent:-6,scale:.97,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top bottom',end:'top top',scrub:true}});
  }
})();

/* ---------- Manifesto ---------- */
(function(){
  var t=$('#maniT');if(!t)return;
  var acc=['decisão','trabalhar,','ideia,','verdade.','pergunta'];
  var words=t.textContent.trim().split(/\s+/);
  t.innerHTML=words.map(function(w){return '<span class="w'+(acc.indexOf(w.toLowerCase())>-1?' ac':'')+'">'+w+'</span>'}).join(' ');
  var ws=$$('.w',t),n=$('#maniN'),tot=ws.length;$('#maniTot').textContent=tot;
  function set(p){var k=Math.round(clamp(p/.86,0,1)*tot);ws.forEach(function(w,i){w.classList.toggle('on',i<k)});n.textContent=k}
  if(reduce||!G||!ST){ws.forEach(function(w){w.classList.add('on')});n.textContent=tot;return}
  ST.create({trigger:'#manifesto',start:'top top',end:'bottom bottom',onUpdate:function(s){set(s.progress)}});
  set(0);
})();

/* ---------- Projetos (dados + composições SVG) ---------- */
var P=[
{n:'Cerâmica Prado',cat:'Identidade + embalagem',yr:2026,kind:'pack',c:['#e9d6c3','#3a2418','#c4552b','#f6eddf'],cli:'Ateliê de cerâmica autoral',sco:'Estratégia, logo, embalagem, loja virtual',pra:'5 semanas',
 d:'Peças lindas, marca esquecível. A loja vendia em feira por causa do boca a boca, mas online parecia mais uma loja de utilidades. O cliente não percebia que cada peça é torneada à mão.',
 k:'A marca nasceu da digital do ceramista: a impressão que o dedo deixa na argila virou símbolo. Paleta de barro e esmalte, caixa que se abre como um forno e etiqueta numerada por peça.',
 r:'Ticket médio maior e muito menos perguntas do tipo “por que é caro?”. A embalagem virou conteúdo espontâneo dos clientes.',m:[['+38%','ticket médio'],['2x','pedidos recorrentes'],['5 sem','do briefing à entrega']]},
{n:'Rota Leve',cat:'Branding + UI',yr:2026,kind:'ui',c:['#14243b','#14243b','#ff6a3d','#f2f5fa'],cli:'Startup de logística de última milha',sco:'Marca, design system, app de entregas',pra:'8 semanas',
 d:'Uma plataforma boa com cara de planilha. Motoristas precisavam entender a rota em um segundo, e o comercial precisava parecer grande o bastante para fechar contrato com o varejo.',
 k:'Um sistema de setas e pontos: a marca é um trajeto que nunca volta. Interface de alto contraste, pensada para uso em cima da moto, com dedo grosso e sol no rosto.',
 r:'Menos toques por entrega, app elogiado pelos motoristas e uma identidade consistente do aplicativo ao baú das motos.',m:[['−22%','tempo para cadastrar rota'],['4,8','nota entre motoristas'],['3','contratos grandes no 1º tri']]},
{n:'Sal & Brasa',cat:'Identidade + cardápio',yr:2025,kind:'poster',c:['#161616','#f2e8d8','#e8452c','#f2e8d8'],cli:'Restaurante de cozinha de fogo',sco:'Identidade, cardápio, sinalização',pra:'4 semanas',
 d:'Cozinha de fogo e fumaça, comunicação de bistrô genérico. A chef queria um lugar que cheirasse a churrasco só de olhar o cardápio.',
 k:'Cartaz tipográfico: sal e brasa em corpos gigantes, com um sol laranja como queimador. O cardápio sai em papel kraft, carimbado à mão, e muda toda semana.',
 r:'Fila de espera nos sábados e cardápio fotografado e compartilhado pelos clientes. Casa cheia.',m:[['+60%','reservas no 1º mês'],['1','cardápio novo por semana'],['0','fotos de banco de imagem']]},
{n:'Órbita Clínica',cat:'Identidade visual',yr:2025,kind:'logo',c:['#dfe9e4','#0f3b2e','#2fa37a','#f6faf8'],cli:'Clínica de saúde integrada',sco:'Marca, sinalização, papelaria',pra:'6 semanas',
 d:'Fisioterapia, nutrição e psicologia sob o mesmo teto, mas com três marcas diferentes. O paciente não entendia que era um cuidado só.',
 k:'Um centro e três satélites: o paciente no meio, cada especialidade orbitando. O símbolo gira devagar no digital e vira sinalização calma na recepção.',
 r:'Uma marca, três portas de entrada e uma agenda com mais encaminhamentos entre especialidades.',m:[['3→1','marcas unificadas'],['+27%','pacientes em 2+ áreas'],['12','aplicações de sinalização']]},
{n:'Vento Sul',cat:'Cartaz + motion',yr:2025,kind:'wave',c:['#ffd84a','#111111','#1f4fff','#ffffff'],cli:'Festival de música independente',sco:'Identidade, cartazes, motion, ingressos',pra:'3 semanas',
 d:'Festival novo, orçamento curto e dez mil pessoas para convencer em três semanas de campanha.',
 k:'Ondas que desenham o vento. Um único gerador de padrão virou cartaz, stories, palco e ingresso, com uma onda diferente para cada dia de festival.',
 r:'Primeiro lote esgotado antes da data prevista e uma identidade que sobreviveu à segunda edição.',m:[['1º','lote esgotado antes do prazo'],['3 sem','campanha completa'],['48','peças do mesmo sistema']]},
{n:'Mapa Casa',cat:'Design de app',yr:2024,kind:'plan',c:['#f3efe6','#222222','#7a5cff','#ffffff'],cli:'App de organização de reformas',sco:'Pesquisa, UX, UI, protótipo',pra:'6 semanas',
 d:'Reformar é caótico: orçamentos, fotos e prazos espalhados no WhatsApp. O app precisava transformar bagunça em planta.',
 k:'A planta baixa como interface. Cada cômodo é um cartão tocável com custo, prazo e fotos. O app inteiro parece a prancheta de um arquiteto, sem perder a simplicidade.',
 r:'Mais gente concluindo o onboarding e avaliações que elogiam a clareza.',m:[['+41%','onboarding concluído'],['4,7','nota nas lojas'],['6 sem','de design a protótipo']]},
{n:'Tipo Nativa',cat:'Tipografia autoral',yr:2024,kind:'type',c:['#111111','#f1f1f1','#c6ff3d','#111111'],cli:'Marca de moda brasileira',sco:'Família tipográfica variável',pra:'10 semanas',
 d:'Uma marca de moda brasileira usando fonte gringa de catálogo. Faltava sotaque.',
 k:'Uma família variável desenhada a partir de letreiros de feiras do interior: cantos arredondados nos lugares certos, acentos generosos e um “ç” que merece palco.',
 r:'Fonte própria, licenciada para a marca e usada de etiquetas a outdoor.',m:[['3','pesos + itálico'],['420','glifos com acentuação'],['100%','licença da marca']]},
{n:'Lume Café',cat:'Embalagem',yr:2023,kind:'label',c:['#2b1a12','#f6e7cf','#ffb347','#f6e7cf'],cli:'Torrefação de café de altitude',sco:'Marca, linha de embalagens',pra:'5 semanas',
 d:'Café ótimo no balcão, sumido na prateleira do supermercado ao lado de vinte marcas parecidas.',
 k:'Uma luz só: o sol como símbolo, rótulo em cores que mudam por torra e um saco que fica de pé e se enxerga de longe, mesmo de lado.',
 r:'Mais giro na gôndola e pedidos de revendedores que antes nem respondiam.',m:[['2x','giro na prateleira'],['5','torras, 5 cores'],['12','novos pontos de venda']]}
];
function art(p){
  var c=p.c,bg=c[0],fg=c[1],a=c[2],b=c[3],s='<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Composição ilustrativa do projeto '+p.n+'"><rect width="400" height="500" fill="'+bg+'"/>';
  switch(p.kind){
  case 'pack':
    s+='<circle cx="200" cy="255" r="165" fill="'+b+'"/><ellipse cx="200" cy="430" rx="100" ry="14" fill="'+fg+'" opacity=".14"/>'+
    '<path d="M165 110H235V140C235 165 275 185 275 255C275 340 255 420 200 426C145 420 125 340 125 255C125 185 165 165 165 140Z" fill="'+a+'"/>'+
    '<rect x="160" y="98" width="80" height="14" fill="'+fg+'"/><rect x="146" y="240" width="108" height="80" fill="'+b+'"/>'+
    '<text class="t" x="200" y="274" text-anchor="middle" font-size="17" fill="'+fg+'">PRADO</text><text class="b" x="200" y="298" text-anchor="middle" font-size="9" letter-spacing="3" fill="'+fg+'">CERÂMICA · Nº 014</text>'+
    '<text class="b" x="28" y="472" font-size="10" letter-spacing="2" fill="'+fg+'">TORNEADO À MÃO</text>';break;
  case 'ui':
    s+='<rect x="104" y="52" width="192" height="396" rx="30" fill="'+b+'"/><rect x="176" y="64" width="48" height="8" rx="4" fill="'+fg+'" opacity=".25"/>'+
    '<path d="M124 150H190V220H250V300" fill="none" stroke="'+a+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="124" cy="150" r="9" fill="'+fg+'"/><circle cx="250" cy="300" r="13" fill="'+a+'"/><circle cx="250" cy="300" r="5" fill="'+b+'"/>'+
    '<path d="M124 180H160M200 250H224M130 120H150" stroke="'+fg+'" stroke-opacity=".15" stroke-width="3"/>'+
    '<rect x="120" y="332" width="160" height="100" rx="14" fill="'+fg+'"/><text class="t" x="136" y="362" font-size="11" fill="'+b+'">ROTA 214</text><rect x="136" y="374" width="100" height="6" rx="3" fill="'+b+'" opacity=".4"/><rect x="136" y="374" width="64" height="6" rx="3" fill="'+a+'"/><rect x="136" y="396" width="128" height="26" rx="8" fill="'+a+'"/><text class="b" x="200" y="413" text-anchor="middle" font-size="10" font-weight="600" fill="'+fg+'">CHEGUEI</text>'+
    '<text class="t" x="28" y="40" font-size="12" fill="'+b+'">ROTA LEVE →</text>';break;
  case 'poster':
    s+='<circle cx="270" cy="132" r="86" fill="'+a+'"/><text class="t" x="24" y="250" font-size="104" fill="'+b+'" letter-spacing="-6" font-weight="900">SAL</text><text class="t" x="24" y="334" font-size="74" fill="'+a+'" font-weight="900">&amp;</text>'+
    '<text class="t" x="20" y="418" font-size="76" fill="'+b+'" letter-spacing="-5" font-weight="900">BRASA</text><path d="M24 440H376" stroke="'+b+'" stroke-width="2"/><text class="b" x="24" y="466" font-size="10" letter-spacing="3" fill="'+b+'">COZINHA DE FOGO · DESDE 2019</text>';break;
  case 'logo':
    s+='<circle cx="200" cy="190" r="104" fill="none" stroke="'+fg+'" stroke-width="16"/><circle cx="200" cy="190" r="46" fill="'+a+'"/><circle cx="278" cy="116" r="15" fill="'+fg+'"/>'+
    '<path d="M96 190A104 104 0 0 1 200 86" fill="none" stroke="'+b+'" stroke-width="16"/><text class="t" x="200" y="372" text-anchor="middle" font-size="44" fill="'+fg+'" letter-spacing="-3">órbita</text><text class="b" x="200" y="404" text-anchor="middle" font-size="12" letter-spacing="6" fill="'+fg+'">CLÍNICA INTEGRADA</text>';break;
  case 'wave':
    for(var i=0;i<9;i++){var y=40+i*34;s+='<path d="M-10 '+y+'Q50 '+(y-30)+' 100 '+y+'T210 '+y+'T320 '+y+'T430 '+y+'" fill="none" stroke="'+(i%3===1?fg:a)+'" stroke-width="'+(i%3===1?5:12)+'"/>'}
    s+='<rect x="0" y="340" width="400" height="160" fill="'+fg+'"/><text class="t" x="24" y="408" font-size="62" fill="'+bg+'" letter-spacing="-4" font-weight="900">VENTO</text><text class="t" x="24" y="470" font-size="62" fill="'+b+'" letter-spacing="-4" font-weight="900">SUL<tspan fill="'+bg+'"> 25</tspan></text>';break;
  case 'plan':
    s+='<rect x="52" y="90" width="296" height="300" fill="'+b+'" stroke="'+fg+'" stroke-width="6"/><path d="M52 230H200V90M200 230V390M270 230H348M270 230V300" fill="none" stroke="'+fg+'" stroke-width="6"/>'+
    '<rect x="206" y="236" width="58" height="148" fill="'+a+'"/><rect x="58" y="96" width="136" height="128" fill="'+a+'" opacity=".22"/><circle cx="125" cy="160" r="18" fill="'+a+'"/><rect x="278" y="310" width="64" height="74" fill="'+fg+'" opacity=".1"/>'+
    '<text class="b" x="70" y="262" font-size="11" letter-spacing="2" fill="'+fg+'">SALA</text><text class="b" x="214" y="262" font-size="11" letter-spacing="2" fill="'+bg+'">COZ.</text>'+
    '<text class="t" x="52" y="440" font-size="30" fill="'+fg+'" letter-spacing="-2">MAPA CASA</text><text class="b" x="52" y="466" font-size="10" letter-spacing="3" fill="'+fg+'">R$ 18.400 · 21 DIAS</text>';break;
  case 'type':
    s+='<path d="M20 160H380M20 340H380M20 250H380" stroke="'+a+'" stroke-width="1.5" stroke-dasharray="4 5"/><text class="t" x="200" y="340" text-anchor="middle" font-size="210" fill="'+fg+'" letter-spacing="-12" font-weight="700">Aa</text>'+
    '<text class="t" x="200" y="408" text-anchor="middle" font-size="26" fill="'+a+'" letter-spacing="2">ÇÃÕ&amp;@?</text><text class="b" x="28" y="460" font-size="10" letter-spacing="3" fill="'+fg+'">NATIVA — VARIÁVEL · 3 PESOS</text><circle cx="360" cy="48" r="10" fill="'+a+'"/>';break;
  case 'label':
    s+='<path d="M110 70H290L310 120V430Q310 450 290 450H110Q90 450 90 430V120Z" fill="'+fg+'" opacity="1"/><path d="M110 70H290L310 120H90Z" fill="'+a+'"/>'+
    '<rect x="118" y="160" width="164" height="230" fill="'+bg+'"/><circle cx="200" cy="226" r="38" fill="'+a+'"/>';
    for(var j=0;j<12;j++){var an=j*Math.PI/6;s+='<line x1="'+(200+Math.cos(an)*48).toFixed(1)+'" y1="'+(226+Math.sin(an)*48).toFixed(1)+'" x2="'+(200+Math.cos(an)*60).toFixed(1)+'" y2="'+(226+Math.sin(an)*60).toFixed(1)+'" stroke="'+a+'" stroke-width="4"/>'}
    s+='<text class="t" x="200" y="334" text-anchor="middle" font-size="34" fill="'+fg+'" letter-spacing="-2" font-weight="900">LUME</text><text class="b" x="200" y="356" text-anchor="middle" font-size="9" letter-spacing="3" fill="'+fg+'">CAFÉ DE ALTITUDE</text><text class="b" x="200" y="376" text-anchor="middle" font-size="9" letter-spacing="2" fill="'+fg+'">TORRA MÉDIA · 250 g</text>';break;
  }
  return s+'</svg>';
}
P.forEach(function(p,i){p.i=i;p.svg=art(p)});

/* ---------- Lista + prévia ---------- */
var list=$('#list'),pv=$('#pv'),pvIn=$('#pvIn'),pvL=$('#pvL');
list.innerHTML=P.map(function(p,i){
  return '<button class="row" role="listitem" data-i="'+i+'" aria-label="Abrir caso: '+p.n+', '+p.cat+', '+p.yr+'">'+
  '<span class="n">'+String(i+1).padStart(2,'0')+'</span><span class="nm">'+p.n+'</span><span class="ct">'+p.cat+'</span><span class="yr">'+p.yr+'</span><span class="go" aria-hidden="true">↗</span><span class="th" aria-hidden="true">'+p.svg+'</span></button>';
}).join('');
pvIn.innerHTML=P.map(function(p){return '<div class="pv-i" style="background:'+p.c[0]+'">'+p.svg+'</div>'}).join('');
var pvs=$$('.pv-i',pvIn),pvOn=false,tx=0,ty=0,cx=0,cy=0,raf=0,lastI=-1,PW=260,PH=330;
function loop(){
  cx+=(tx-cx)*.15;cy+=(ty-cy)*.15;
  var rot=clamp((tx-cx)*.05,-9,9);
  pv.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0) rotate('+rot.toFixed(2)+'deg)';
  if(pvOn||Math.abs(tx-cx)>.5||Math.abs(ty-cy)>.5)raf=requestAnimationFrame(loop);else raf=0;
}
function place(e,snap){
  var flip=e.clientX>innerWidth-PW-90;
  tx=e.clientX+(flip?-PW-34:34);ty=clamp(e.clientY-PH/2,70,innerHeight-PH-30);
  if(snap){cx=tx;cy=ty}
  if(!raf)raf=requestAnimationFrame(loop);
}
function showPv(i,e){
  if(i!==lastI){pvs.forEach(function(x,k){x.classList.toggle('on',k===i)});lastI=i}
  if(!pvOn){pvOn=true;place(e,true);pv.classList.add('on')}
}
function hidePv(){pvOn=false;pv.classList.remove('on')}
if(fine){
  $$('.row',list).forEach(function(r){
    var i=+r.dataset.i;
    r.addEventListener('pointerenter',function(e){showPv(i,e)});
    r.addEventListener('pointermove',function(e){place(e,false)});
    r.addEventListener('pointerleave',hidePv);
  });
  list.addEventListener('pointerleave',hidePv);
  addEventListener('scroll',function(){if(pvOn){var r=list.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)hidePv()}},{passive:true});
}

/* ---------- Caso em tela cheia ---------- */
var cs=$('#cs'),csBody=$('#csBody'),csArt=$('#csArt'),csOpen=false,csCur=-1,lastBtn=null,page=$('#page');
var ease='cubic-bezier(.76,0,.24,1)',easeO='cubic-bezier(.22,1,.36,1)';
function fill(i){
  var p=P[i];csCur=i;
  csArt.style.background=p.c[0];csArt.innerHTML=p.svg;
  $('#csNo').textContent='Caso '+String(i+1).padStart(2,'0')+' / '+String(P.length).padStart(2,'0');
  $('#csCat').textContent=p.cat;$('#csTitle').textContent=p.n;
  $('#csCli').textContent=p.cli;$('#csSco').textContent=p.sco;$('#csAno').textContent=p.yr;$('#csPra').textContent=p.pra;
  $('#csDp').textContent=p.d;$('#csKp').textContent=p.k;$('#csRp').textContent=p.r;
  $('#csM').innerHTML=p.m.map(function(m){return '<li><b>'+m[0]+'</b><span>'+m[1]+'</span></li>'}).join('');
  $('#csPrevN').textContent=P[(i+P.length-1)%P.length].n;$('#csNextN').textContent=P[(i+1)%P.length].n;
  csBody.scrollTop=0;cs.scrollTop=0;
}
function intro(){
  if(reduce||!cs.animate)return;
  $$('[data-c]',csBody).forEach(function(el,k){el.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:800,delay:420+k*70,easing:easeO,fill:'backwards'})});
  csArt.firstElementChild.animate([{transform:'scale(1.18)'},{transform:'none'}],{duration:1200,delay:100,easing:easeO});
}
function openCase(i,x,y,btn){
  if(csOpen)return;
  csOpen=true;lastBtn=btn;fill(i);hidePv();
  cs.classList.add('open');cs.setAttribute('aria-hidden','false');
  document.body.classList.add('cs-on');
  if(lenis)lenis.stop();else root.classList.add('cs-lock');
  page.setAttribute('inert','');
  if(!reduce&&cs.animate){
    var o='circle(0px at '+x+'px '+y+'px)',f='circle('+Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*1.05+'px at '+x+'px '+y+'px)';
    var an=cs.animate([{clipPath:o},{clipPath:f}],{duration:900,easing:ease});
    an.onfinish=function(){cs.style.clipPath=''};cs.style.clipPath=f;
  }
  intro();
  setTimeout(function(){$('#csX').focus({preventScroll:true})},60);
}
function closeCase(quick){
  if(!csOpen)return;
  csOpen=false;
  var done=function(){cs.classList.remove('open');cs.setAttribute('aria-hidden','true');cs.style.clipPath='';document.body.classList.remove('cs-on');page.removeAttribute('inert');if(!menu.classList.contains('open')){if(lenis)lenis.start();else root.classList.remove('cs-lock')}if(lastBtn&&!quick)lastBtn.focus({preventScroll:true})};
  if(reduce||quick||!cs.animate){done();return}
  var b=$('#csX').getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  var f='circle('+Math.hypot(innerWidth,innerHeight)+'px at '+x+'px '+y+'px)',o='circle(0px at '+x+'px '+y+'px)';
  cs.style.clipPath=o;
  var an=cs.animate([{clipPath:f},{clipPath:o}],{duration:700,easing:ease});
  an.onfinish=done;
}
var swapping=false;
function swapCase(d){
  if(!csOpen||swapping)return;
  var ni=(csCur+d+P.length)%P.length;
  if(reduce||!cs.animate){fill(ni);return}
  swapping=true;
  csBody.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
  csArt.animate([{clipPath:'inset(0)'},{clipPath:d>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'}],{duration:350,easing:ease,fill:'forwards'}).onfinish=function(){
    fill(ni);
    csArt.getAnimations().forEach(function(a){a.cancel()});csBody.getAnimations().forEach(function(a){a.cancel()});
    csArt.animate([{clipPath:d>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:500,easing:easeO});
    intro();
    setTimeout(function(){swapping=false},500);
  };
}
$$('.row',list).forEach(function(r){
  r.addEventListener('click',function(e){
    var b=r.getBoundingClientRect();
    var x=e.clientX||b.left+b.width/2,y=e.clientY||b.top+b.height/2;
    if(!e.detail){x=b.left+b.width/2;y=b.top+b.height/2}
    openCase(+r.dataset.i,x,y,r);
  });
});
$('#csX').addEventListener('click',function(){closeCase()});
$('#csPrev').addEventListener('click',function(){swapCase(-1)});
$('#csNext').addEventListener('click',function(){swapCase(1)});
$$('[data-go]',cs).forEach(function(b){b.addEventListener('click',function(){
  var t=document.getElementById(b.dataset.go),isM=innerWidth<=820,sc=isM?cs:csBody;
  var top=t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-(isM?52:60);
  sc.scrollTo({top:top,behavior:reduce?'auto':'smooth'});
})});
addEventListener('keydown',function(e){
  if(!csOpen){if(e.key==='Escape')closeMenu();return}
  if(e.key==='Escape')closeCase();
  else if(e.key==='ArrowRight'&&document.activeElement.tagName!=='INPUT')swapCase(1);
  else if(e.key==='ArrowLeft')swapCase(-1);
  else if(e.key==='Tab'){
    var f=$$('button,a[href]',cs).filter(function(x){return x.offsetParent!==null});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});

/* ---------- Serviços ---------- */
(function(){
  var sv=$$('.sv'),shapes=$$('#shapes g'),nEl=$('#svcN'),tEl=$('#svcT');
  var names=['Estratégia','Identidade','Digital','Entrega'];
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var i=+e.target.dataset.i;
    shapes.forEach(function(s,k){s.classList.toggle('on',k===i)});
    nEl.textContent=String(i+1).padStart(2,'0');tEl.textContent=names[i];
  })},{rootMargin:'-45% 0px -45% 0px'});
  sv.forEach(function(s){io.observe(s)});
})();

/* ---------- Régua arrastável ---------- */
(function(){
  var ruler=$('#ruler'),rt=$('#rt'),lab=$('#rlab'),pg=$('#rprog');
  var x=0,target=0,min=0,vel=0,drag=false,sx=0,sx0=0,lastX=0,lastT=0,raf=0,moved=0;
  var stg=$$('.stg',rt),names=['Imersão','Conceito','Construção','Entrega'];
  function bounds(){min=Math.min(0,ruler.clientWidth-rt.scrollWidth)}
  function wk(){return parseFloat(getComputedStyle($('.proc')).getPropertyValue('--wk'))}
  function render(){
    rt.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
    pg.style.transform='scaleX('+(min?clamp(x/min,0,1):0)+')';
    var mk=ruler.clientWidth*(innerWidth<=820?.18:.26),pad=mk;
    var w=clamp((-x+mk-pad)/wk(),0,4.999),idx=w<1?0:w<2?1:w<4?2:3;
    var wn=Math.floor(w)+1;
    var t='Semana '+wn+' · '+names[idx];if(lab.textContent!==t)lab.textContent=t;
  }
  function loop(){
    x+=(target-x)*.14;
    if(Math.abs(target-x)<.3){x=target;raf=0;render();return}
    render();raf=requestAnimationFrame(loop);
  }
  function go(t){bounds();target=clamp(t,min,0);if(reduce){x=target;render();return}if(!raf)raf=requestAnimationFrame(loop)}
  ruler.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    bounds();drag=true;moved=0;sx=e.clientX;sx0=target;lastX=e.clientX;lastT=performance.now();vel=0;
    ruler.classList.add('drag');try{ruler.setPointerCapture(e.pointerId)}catch(_){}
  });
  ruler.addEventListener('pointermove',function(e){
    if(!drag)return;
    var now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT);
    vel=.8*vel+.2*(dx/dt);lastX=e.clientX;lastT=now;moved+=Math.abs(dx);
    var t=sx0+(e.clientX-sx);
    if(t>0)t*=.35;if(t<min)t=min+(t-min)*.35;
    target=t;x=t;render();
  });
  function up(){
    if(!drag)return;drag=false;ruler.classList.remove('drag');
    go(target+vel*260);
  }
  ruler.addEventListener('pointerup',up);ruler.addEventListener('pointercancel',up);
  ruler.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();go(target-wk()*.8)}
    if(e.key==='ArrowLeft'){e.preventDefault();go(target+wk()*.8)}
  });
  function stageX(i){return -(stg[i].offsetLeft-parseFloat(getComputedStyle(rt).paddingLeft))}
  function cur(){var best=0,d=1e9;stg.forEach(function(s,i){var v=Math.abs(stageX(i)-target);if(v<d){d=v;best=i}});return best}
  $('#rnext').addEventListener('click',function(){bounds();var i=Math.min(stg.length-1,cur()+1);go(stageX(i))});
  $('#rprev').addEventListener('click',function(){bounds();var i=Math.max(0,cur()-1);go(stageX(i))});
  addEventListener('resize',function(){bounds();target=clamp(target,min,0);x=target;render()});
  bounds();render();
  addEventListener('load',function(){bounds();render()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){bounds();render()});
})();

/* ---------- Contadores ---------- */
(function(){
  var els=$$('.cnt');
  function run(el){
    var to=+el.dataset.to,suf=el.dataset.suf||'';
    if(reduce){el.textContent=to+suf;return}
    var t0=performance.now(),d=1600;
    (function f(t){var p=clamp((t-t0)/d,0,1),v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=v+suf;if(p<1)requestAnimationFrame(f)})(t0);
  }
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.textContent=e.dataset.to+e.dataset.suf});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io.unobserve(e.target)}})},{threshold:.5});
  els.forEach(function(e){io.observe(e)});
})();

/* ---------- FAQ ---------- */
$$('.qa').forEach(function(q){
  var b=$('.q',q);
  b.addEventListener('click',function(){
    var open=!q.classList.contains('open');
    $$('.qa.open').forEach(function(o){if(o!==q){o.classList.remove('open');$('.q',o).setAttribute('aria-expanded','false')}});
    q.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false');
  });
});

/* ---------- Botões magnéticos ---------- */
if(fine&&!reduce){
  $$('[data-mag]').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)'});
    b.addEventListener('pointerleave',function(){b.style.transform=''});
  });
}
$('#yr').textContent=new Date().getFullYear();
})();
