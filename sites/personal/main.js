(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasGsap=!!(window.gsap&&window.ScrollTrigger);
var lenis=null;
var isDesk=function(){return window.innerWidth>=900};

/* ---------- Lenis + GSAP ---------- */
if(hasGsap){gsap.registerPlugin(ScrollTrigger)}
if(window.Lenis&&!reduce){
  lenis=new Lenis({duration:1.1,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  window.__lenis=lenis;
  if(hasGsap){
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }else{
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0);
  }
}

/* ---------- Navegação (header, dock, menu) ---------- */
var burger=$('#burger'),mmenu=$('#mmenu');
function setMenu(open){
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  mmenu.hidden=!open;
  if(lenis){open?lenis.stop():lenis.start()}
  document.body.style.overflow=open?'hidden':'';
}
burger.addEventListener('click',function(){setMenu(mmenu.hidden)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mmenu.hidden)setMenu(false)});
window.addEventListener('resize',function(){if(isDesk()&&!mmenu.hidden)setMenu(false)});

$$('[data-nav]').forEach(function(a){
  a.addEventListener('click',function(e){
    var id=a.getAttribute('href');var t=$(id);if(!t)return;
    e.preventDefault();
    if(!mmenu.hidden)setMenu(false);
    var top=id==='#inicio'?0:t.getBoundingClientRect().top+window.scrollY-(isDesk()?0:0);
    if(lenis){lenis.scrollTo(top,{duration:1.3,immediate:false})}
    else{window.scrollTo({top:top,behavior:reduce?'auto':'smooth'})}
  });
});

/* scrollspy */
var ids=['inicio','plano','treino','macros','evolucao','contato'];
function spy(){
  var y=window.scrollY+window.innerHeight*.4,cur='inicio';
  ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top+window.scrollY<=y)cur=id});
  $$('[data-nav]').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
}

/* HUD: dia X de 90 conforme o scroll */
var hudDay=$('#hudDay'),hudWeek=$('#hudWeek'),hudBar=$('#hudBar'),tick=false;
function hud(){
  var max=document.documentElement.scrollHeight-window.innerHeight;
  var p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  var d=1+Math.round(p*89);
  hudDay.textContent=d;
  hudWeek.textContent=String(Math.ceil(d/7)).padStart(2,'0');
  hudBar.style.width=(p*100)+'%';
  spy();
}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;hud()})}},{passive:true});
window.addEventListener('resize',hud);hud();

/* ---------- Hero: contador ---------- */
var num=$('#num'),unit=$('#unit'),ringBig=$('#ringBig'),hint=$('#counterHint'),flash=$('#flash');
var GOAL=30,mode='reps',clicks=0,scrollReps=0,secs=0,timer=null,shown=-1,celebrated=false;
function setNum(v){
  if(v===shown)return;shown=v;
  num.textContent=String(v).padStart(2,'0');
  num.classList.add('bump');setTimeout(function(){num.classList.remove('bump')},110);
}
function render(){
  var v=mode==='reps'?Math.max(0,clicks+scrollReps):secs,goal=mode==='reps'?GOAL:45;
  setNum(v);
  ringBig.style.strokeDashoffset=100-Math.min(1,v/goal)*100;
  ringBig.style.stroke=v>=goal?'var(--org)':'var(--lime)';
  unit.textContent=(mode==='reps'?'reps':'segundos')+' · meta '+goal;
  if(v>=goal&&!celebrated){celebrated=true;flash.classList.remove('show');void flash.offsetWidth;flash.textContent=mode==='reps'?'Série completa':'Prancha batida';flash.classList.add('show')}
  if(v<goal)celebrated=false;
}
function stopTimer(){if(timer){clearInterval(timer);timer=null}$('#btnPlus').textContent=mode==='plank'?'Iniciar':'+1 rep'}
$('#btnPlus').addEventListener('click',function(){
  if(mode==='reps'){clicks++;render()}
  else if(timer){stopTimer()}
  else{timer=setInterval(function(){secs++;render()},1000);this.textContent='Pausar'}
});
$('#btnMinus').addEventListener('click',function(){if(mode==='reps'){clicks--;render()}else{secs=Math.max(0,secs-1);render()}});
$('#btnReset').addEventListener('click',function(){clicks=-scrollReps;secs=0;stopTimer();render()});
$$('.counter-mode button').forEach(function(b){
  b.addEventListener('click',function(){
    stopTimer();mode=b.dataset.mode;
    $$('.counter-mode button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
    hint.textContent=mode==='reps'?'Clique, aperte espaço ou role a página: cada rolada conta uma repetição.':'Toque em iniciar e segure. Meta: 45 segundos de prancha.';
    $('#btnPlus').textContent=mode==='plank'?'Iniciar':'+1 rep';
    celebrated=false;render();
  });
});
document.addEventListener('keydown',function(e){
  if(e.code==='Space'&&mode==='reps'&&window.scrollY<window.innerHeight*.6&&!/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName)){e.preventDefault();clicks++;render()}
});
render();

/* reps por scroll (so no modo reps) */
function setScrollReps(p){var n=Math.floor(p*20);if(n!==scrollReps){scrollReps=n;if(mode==='reps')render()}}
if(hasGsap&&!reduce){
  var wrap=$('#inicio');
  ScrollTrigger.create({trigger:wrap,start:'top top',end:function(){return '+='+Math.max(wrap.offsetHeight-window.innerHeight,window.innerHeight*.8)},onUpdate:function(s){setScrollReps(s.progress)}});
  /* sobreposicao: plano cobre o hero (sem filtro de brilho) */
  ScrollTrigger.matchMedia({
    '(min-width:900px)':function(){
      gsap.to('#hero',{scale:.94,opacity:.35,ease:'none',scrollTrigger:{trigger:'#plano',start:'top bottom',end:'top top',scrub:true}});
    }
  });
  /* entradas */
  gsap.from('.hero-copy > *',{y:30,opacity:0,duration:.8,stagger:.08,ease:'power3.out',delay:.1,clearProps:'all'});
  gsap.from('.counter',{scale:.92,opacity:0,duration:.9,ease:'power3.out',delay:.25,clearProps:'all'});
  $$('.head').forEach(function(h){
    gsap.from(h.children,{y:36,opacity:0,duration:.8,stagger:.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:h,start:'top 85%',once:true}});
  });
  gsap.from('.phases article,.msg',{y:30,opacity:0,duration:.7,stagger:.1,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'.phases',start:'top 85%',once:true}});
}

/* ---------- Plano ---------- */
var GOALS={
  emagrecer:{n:'Emagrecer',w:[['Full body + HIIT','Circuito metabólico'],['Inferiores + core','Força com cadência'],['Cardio zona 2','Fôlego sem sofrimento'],['Superiores + core','Empurrar e puxar'],['Circuito total','Alta densidade'],['Full body leve','Técnica e mobilidade']],
    m:[['Pós-treino','Iogurte grego, banana e 1 scoop de whey'],['Almoço-base','Prato colorido: proteína magra, feijão, salada e arroz'],['Jantar leve','Omelete de 3 ovos com legumes e batata-doce'],['Lanche','Pasta de amendoim com fruta e queijo cottage']]},
  hipertrofia:{n:'Hipertrofia',w:[['Peito + tríceps','Empurrar pesado'],['Costas + bíceps','Puxar com controle'],['Pernas completas','Base de força'],['Ombros + abdômen','Volume e estabilidade'],['Glúteos + posterior','Cadeia posterior'],['Full body técnico','Revisão de pontos fracos']],
    m:[['Pós-treino','Arroz, frango desfiado e legumes: 40 g de proteína'],['Pré-treino','Pão integral, ovos e uma fruta'],['Refeição-chave','Macarrão com carne moída magra e salada'],['Antes de dormir','Iogurte natural com aveia e castanhas']]},
  saude:{n:'Saúde e disposição',w:[['Mobilidade + força base','Corpo todo, sem pressa'],['Caminhada ativa','Ritmo que dá pra conversar'],['Força funcional','Agachar, puxar, carregar'],['Core + postura','Coluna feliz'],['Treino leve ao ar livre','Sol e movimento'],['Alongamento guiado','Soltar a semana']],
    m:[['Café da manhã','Pão integral, ovo mexido e fruta'],['Almoço-base','Metade do prato de vegetais, proteína e carbo de verdade'],['Lanche','Fruta com castanhas ou iogurte'],['Jantar','Sopa de legumes com frango e torrada']]}
};
var DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
var SPLIT={2:[1,4],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]};
var EXC={30:4,45:5,60:6,90:8};
var sel={goal:'emagrecer',days:4,time:45};
var week=$('#week');
function buildPlan(first){
  var g=GOALS[sel.goal],days=SPLIT[sel.days],html='',k=0;
  for(var d=0;d<7;d++){
    var ti=days.indexOf(d),meal=g.m[d%g.m.length];
    if(ti>-1){var w=g.w[ti%g.w.length];
      html+='<article class="dcard" style="--i:'+d+'"><span class="dn">'+DIAS[d]+'</span><h4>'+w[0]+'</h4><p class="meta">'+w[1]+' · '+EXC[sel.time]+' exercícios · '+sel.time+' min</p><div class="meal"><b>Refeição-chave · '+meal[0]+'</b>'+meal[1]+'</div></article>';
    }else{
      html+='<article class="dcard rest" style="--i:'+d+'"><span class="dn">'+DIAS[d]+'</span><h4>Descanso</h4><p class="meta">Caminhada leve de 20 min ou alongamento.</p><div class="meal"><b>Refeição-chave · '+meal[0]+'</b>'+meal[1]+'</div></article>';
    }
  }
  week.innerHTML=html;
  var tot=sel.days*sel.time,h=Math.floor(tot/60),m=tot%60;
  $('#planSummary').innerHTML='<b>'+g.n+'</b> · '+sel.days+' treinos de '+sel.time+' min = cerca de <b>'+h+'h'+(m?String(m).padStart(2,'0'):'')+'</b> por semana.';
  $('#daysOut').textContent=sel.days;
  var msg='Oi! Montei meu plano no site da Forja: objetivo '+g.n+', '+sel.days+' dias por semana, '+sel.time+' min por treino. Podemos conversar?';
  $('#planWa').href='https://wa.me/5500000000000?text='+encodeURIComponent(msg);
}
$$('.seg[data-key]').forEach(function(seg){
  var key=seg.dataset.key;
  $$('button',seg).forEach(function(b){
    b.addEventListener('click',function(){
      $$('button',seg).forEach(function(x){x.classList.toggle('on',x===b)});
      if(key==='goal'||key==='days'||key==='time'){sel[key]=key==='goal'?b.dataset.v:+b.dataset.v;buildPlan()}
      if(key==='sex'||key==='cgoal'){cs[key]=b.dataset.v;calc()}
    });
  });
});

/* ---------- Treino do dia ---------- */
var EX=[['Agachamento livre','4 séries · 10 reps · descanso 90s',4],['Supino reto','4 séries · 8 reps · descanso 90s',4],['Remada curvada','3 séries · 10 reps · descanso 60s',3],['Desenvolvimento','3 séries · 12 reps · descanso 60s',3],['Prancha','3 séries · 40 s · descanso 45s',3]];
var state=EX.map(function(e){return new Array(e[2]).fill(false)});
var list=$('#exList'),C=2*Math.PI*29,dayRing=$('#dayRing');
function drawEx(){
  list.innerHTML=EX.map(function(e,i){
    var sets=state[i].map(function(_,j){return '<button type="button" class="set" data-i="'+i+'" data-j="'+j+'" aria-pressed="false" aria-label="Série '+(j+1)+' de '+e[0]+'">'+(j+1)+'</button>'}).join('');
    return '<article class="ex" id="ex'+i+'"><div class="ex-ring"><svg viewBox="0 0 70 70" aria-hidden="true"><circle class="trk" cx="35" cy="35" r="29"/><circle class="val" cx="35" cy="35" r="29" pathLength="100"/></svg><b>0/'+e[2]+'</b></div><div><h4>'+e[0]+'</h4><p>'+e[1]+'</p></div><div class="sets">'+sets+'</div></article>';
  }).join('');
}
function updEx(){
  var tot=0,done=0;
  EX.forEach(function(e,i){
    var n=state[i].filter(Boolean).length;tot+=e[2];done+=n;
    var el=$('#ex'+i);
    $('.val',el).style.strokeDashoffset=100-n/e[2]*100;
    $('b',el).textContent=n+'/'+e[2];
    el.classList.toggle('done',n===e[2]);
    $$('.set',el).forEach(function(s,j){s.classList.toggle('on',state[i][j]);s.setAttribute('aria-pressed',state[i][j])});
  });
  var p=Math.round(done/tot*100);
  dayRing.style.strokeDashoffset=100-p;
  $('#dayPct').textContent=p+'%';
  var all=p===100;$('#doneMsg').hidden=!all;
  if(all){var s=$('#hudStreak');if(!s.dataset.up){s.dataset.up=1;s.textContent=+s.textContent+1}}
  else{var s2=$('#hudStreak');if(s2.dataset.up){delete s2.dataset.up;s2.textContent=+s2.textContent-1}}
}
list.addEventListener('click',function(e){
  var b=e.target.closest('.set');if(!b)return;
  var i=+b.dataset.i,j=+b.dataset.j;state[i][j]=!state[i][j];updEx();
});
$('#dayReset').addEventListener('click',function(){state=EX.map(function(e){return new Array(e[2]).fill(false)});updEx()});
drawEx();updEx();

/* ---------- Calculadora ---------- */
var cs={sex:'m',cgoal:'keep'};
var shownC={k:0,p:0,c:0,f:0};
function tween(id,key,to){
  var el=$(id),from=shownC[key];shownC[key]=to;
  if(reduce||!hasGsap){el.textContent=Math.round(to).toLocaleString('pt-BR');return}
  var o={v:from};gsap.to(o,{v:to,duration:.6,ease:'power2.out',overwrite:true,onUpdate:function(){el.textContent=Math.round(o.v).toLocaleString('pt-BR')}});
}
function calc(){
  var age=+$('#cAge').value||0,w=+$('#cW').value||0,h=+$('#cH').value||0,act=+$('#cAct').value;
  if(age<10||w<30||h<100)return;
  var bmr=10*w+6.25*h-5*age+(cs.sex==='m'?5:-161);
  var tdee=bmr*act,adj={cut:.85,keep:1,bulk:1.1}[cs.cgoal];
  var kcal=Math.round(tdee*adj/10)*10;
  var pk={cut:2.0,keep:1.6,bulk:2.0}[cs.cgoal];
  var p=Math.round(w*pk),f=Math.round(w*.9),c=Math.max(0,Math.round((kcal-p*4-f*9)/4));
  tween('#rKcal','k',kcal);tween('#rP','p',p);tween('#rC','c',c);tween('#rF','f',f);
  $('#bP').style.width=Math.min(100,p*4/kcal*100*1.6)+'%';
  $('#bC').style.width=Math.min(100,c*4/kcal*100)+'%';
  $('#bF').style.width=Math.min(100,f*9/kcal*100*1.6)+'%';
}
['#cAge','#cW','#cH','#cAct'].forEach(function(s){$(s).addEventListener('input',calc);$(s).addEventListener('change',calc)});

/* ---------- Grafico de 12 semanas ---------- */
var A=[48,56,63,60,71,52,68,76,81,79,88,92],F=[100,102,105,105,110,106,112,118,121,125,131,136];
var NOTES=['Primeira semana: treino leve, foco em criar rotina.','Já treinando 3x. Comida sem terror.','Mais energia ao acordar.','Semana corrida, mas manteve o mínimo.','Aumento de carga liberado.','Viagem e festa: adesão caiu, e tudo bem. Plano ajustado.','Voltou sem culpa. Retomada em um dia.','Novo recorde no agachamento.','Roupas começam a mudar.','Rotina já virou hábito.','Treino mais intenso, boa recuperação.','Fechamento: autonomia e novo ciclo.'];
var chartEl=$('#chart'),drawn=false;
function chart(){
  var W=chartEl.clientWidth||600,mob=W<560,H=mob?260:360;
  var L=mob?30:40,R=12,T=14,B=28,min=40,max=140;
  var x=function(i){return L+(W-L-R)*i/11},y=function(v){return T+(H-T-B)*(1-(v-min)/(max-min))};
  var pa=A.map(function(v,i){return (i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)}).join(' ');
  var pf=F.map(function(v,i){return (i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)}).join(' ');
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Gráfico ilustrativo de 12 semanas de adesão e carga"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ff3d" stop-opacity=".28"/><stop offset="1" stop-color="#c6ff3d" stop-opacity="0"/></linearGradient></defs>';
  for(var v=40;v<=140;v+=20){s+='<line class="gl" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>'}
  for(var i=0;i<12;i++){if(!mob||i%2===0)s+='<text x="'+x(i)+'" y="'+(H-6)+'" text-anchor="middle">S'+(i+1)+'</text>'}
  s+='<path class="area" id="cArea" d="'+pa+' L'+x(11)+' '+y(min)+' L'+x(0)+' '+y(min)+'Z"/>';
  s+='<path class="l2p" id="cL2" d="'+pf+'"/>';
  s+='<path class="l1p" id="cL1" pathLength="1" d="'+pa+'"/>';
  for(i=0;i<12;i++){s+='<circle class="pt" data-i="'+i+'" cx="'+x(i)+'" cy="'+y(A[i])+'" r="'+(mob?5:6)+'" tabindex="0" role="button" aria-label="Semana '+(i+1)+': adesão '+A[i]+'%"/><rect class="hit" data-i="'+i+'" x="'+(x(i)-(W-L-R)/22)+'" y="'+T+'" width="'+((W-L-R)/11)+'" height="'+(H-T-B)+'"/>'}
  s+='</svg>';
  chartEl.innerHTML=s;
  var l1=$('#cL1');l1.style.strokeDasharray=1;
  if(!drawn&&!reduce&&hasGsap){
    l1.style.strokeDashoffset=1;$('#cL2').style.opacity=0;$('#cArea').style.opacity=0;$$('.pt',chartEl).forEach(function(p){p.style.opacity=0});
  }else{l1.style.strokeDashoffset=0}
  function show(i){
    $$('.pt',chartEl).forEach(function(p){p.classList.toggle('on',+p.dataset.i===i)});
    $('#tip').innerHTML='<span><b style="color:var(--lime)">Semana '+(i+1)+'</b> · adesão '+A[i]+'% · carga '+F[i]+'. '+NOTES[i]+'</span>';
  }
  $$('.pt,.hit',chartEl).forEach(function(el){
    var i=+el.dataset.i;
    el.addEventListener('pointerenter',function(){show(i)});el.addEventListener('click',function(){show(i)});el.addEventListener('focus',function(){show(i)});
  });
}
function playChart(){
  if(drawn)return;drawn=true;
  if(reduce||!hasGsap)return;
  var tl=gsap.timeline();
  tl.to('#cL1',{strokeDashoffset:0,duration:2,ease:'power2.inOut'})
    .to('#cArea',{opacity:1,duration:.8},'-=.8')
    .to('#cL2',{opacity:1,duration:.8},'-=1.2')
    .to('.chart .pt',{opacity:1,duration:.4,stagger:.06},'-=1.8');
}
chart();
if(hasGsap&&!reduce){ScrollTrigger.create({trigger:'#chart',start:'top 80%',once:true,onEnter:playChart})}
else{drawn=true}
var lastW=chartEl.clientWidth;
window.addEventListener('resize',function(){if(chartEl.clientWidth!==lastW){lastW=chartEl.clientWidth;var d=drawn;chart();if(!d&&hasGsap&&!reduce){}else{drawn=true;var l=$('#cL1');if(l)l.style.strokeDashoffset=0}}});

/* init */
buildPlan();calc();
if(hasGsap)window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
