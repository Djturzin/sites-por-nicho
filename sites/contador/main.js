(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var HAS=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
if(HAS)gsap.registerPlugin(ScrollTrigger);
var BRL=function(n,d){return 'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:d||0,maximumFractionDigits:d||0})};
var TOP=46;

/* ---------- scroll (Lenis) ---------- */
var lenis=null;
if(!rm&&typeof Lenis!=='undefined'){
  lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  if(HAS){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
  else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}
}
function goTo(id){
  var el=document.getElementById(id);if(!el)return;
  var y;
  if(id==='balanco'&&window.__dcST)y=window.__dcST.start;
  else y=el.getBoundingClientRect().top+window.scrollY+(el.classList.contains('lift')?28:0)-TOP+1;
  if(id==='inicio')y=0;
  if(lenis)lenis.scrollTo(y,{duration:1.4});else window.scrollTo({top:y,behavior:rm?'auto':'smooth'});
}
/* ---------- header / menu ---------- */
var burger=$('#burger'),nav=$('#nav');
function menu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')}
burger.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;
  var id=a.getAttribute('href').slice(1);if(!id||!document.getElementById(id))return;
  e.preventDefault();menu(false);goTo(id);
  if(history.replaceState)history.replaceState(null,'','#'+id);
});

/* ---------- hero ledger ---------- */
var rows=[['02/03','Pix · Ateliê Flor de Lis','+',1850],['04/03','Nota fiscal #0147 emitida','+',2400],['07/03','Material de consumo','-',380],['10/03','Pix · Cliente recorrente','+',1200],['12/03','Tarifa e despesas fixas','-',215]];
var hl=$('#hl'),sum=0,hrows=[];
rows.forEach(function(r){
  var tr=document.createElement('tr');
  tr.innerHTML='<td class="mono" style="color:var(--mut);font-size:12px">'+r[0]+'</td><td>'+r[1]+'</td><td class="'+(r[2]==='+'?'pos':'neg')+'">'+(r[2]==='+'?'+ ':'− ')+BRL(r[3],2)+'</td>';
  hl.appendChild(tr);hrows.push(tr);
});
var total=rows.reduce(function(a,r){return a+(r[2]==='+'?r[3]:-r[3])},0);
var hs=$('#hsum');
var hv=[3.2,4.1,3.6,5.2,4.8,6.1,5.5,6.9,6.4,7.8,7.2,8.6];
var hc=$('#herochart'),hbars=[];
hv.forEach(function(v,i){
  var h=v*9.2,r=document.createElementNS('http://www.w3.org/2000/svg','rect');
  r.setAttribute('x',6+i*29.5);r.setAttribute('width',20);r.setAttribute('rx',3);r.setAttribute('fill',i===11?'#0f5132':'#7ee0a4');
  r.setAttribute('y',84-h);r.setAttribute('height',h);hc.appendChild(r);hbars.push([r,h]);
});
function setHeroBars(p){hbars.forEach(function(b,i){var q=Math.max(0,Math.min(1,p*1.6-i*.06)),h=b[1]*q;b[0].setAttribute('y',84-h);b[0].setAttribute('height',h)})}
if(HAS&&!rm){
  hrows.forEach(function(r){r.style.opacity=0});
  var o={p:0,s:0};
  var tl=gsap.timeline({delay:.35});
  tl.from('h1 .ln>span',{yPercent:110,duration:1,stagger:.1,ease:'power4.out'},0)
    .to(hrows,{opacity:1,duration:.3,stagger:.35},.5)
    .to(o,{s:total,duration:1.8,ease:'power2.out',onUpdate:function(){hs.textContent=BRL(Math.round(o.s),2)}},.5)
    .to(o,{p:1,duration:1.6,ease:'power3.out',onUpdate:function(){setHeroBars(o.p)}},.5);
  setHeroBars(0);
}else{hs.textContent=BRL(total,2)}

/* ---------- reveal ---------- */
if(HAS&&!rm){
  $$('.rv').forEach(function(el){gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
  $$('.sheet:not(.hero) h2, .sheet:not(.hero) .kick').forEach(function(el){gsap.from(el,{y:34,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
  $$('.cell,.tw,.cal>div,.ext,.faq details,.dcg').forEach(function(el){if(el.closest('.hero'))return;gsap.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}})});
}

/* ---------- termometro ---------- */
(function(){
  var LIM=81000,fat=$('#fat'),fr=$('#fatr'),fill=$('#fill'),ticks=$('#ticks');
  var clip=$('#tc rect');clip.setAttribute('height',318);
  fill.setAttribute('clip-path','url(#tc)');fill.setAttribute('x',58);fill.setAttribute('width',34);fill.setAttribute('rx',0);
  [0,25,50,75,100].forEach(function(p){
    var y=330-p*3;
    var t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x',108);t.setAttribute('y',y+3);t.textContent=p===0?'0':(LIM*p/100/1000)+'k';ticks.appendChild(t);
    var l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',100);l.setAttribute('x2',106);l.setAttribute('y1',y);l.setAttribute('y2',y);l.setAttribute('stroke','#0b2a1d');ticks.appendChild(l);
  });
  var cur=0,tgt=0,raf=0;
  function paint(h){fill.setAttribute('y',330-h);fill.setAttribute('height',h+12)}
  function anim(){cur+=(tgt-cur)*(rm?1:.14);if(Math.abs(tgt-cur)<.3)cur=tgt;paint(cur);if(cur!==tgt)raf=requestAnimationFrame(anim)}
  function update(v){
    v=Math.max(0,Math.min(999999,v||0));
    var pct=v/LIM*100,months=11-new Date().getMonth()+(new Date().getDate()>25?0:1);months=Math.max(1,Math.min(12,months));
    var left=Math.max(0,LIM-v);
    tgt=Math.min(pct,118)*3;cancelAnimationFrame(raf);raf=requestAnimationFrame(anim);
    $('#s1').textContent=Math.round(pct)+'%';$('#s2').textContent=BRL(left);$('#s3').textContent=months;$('#s4').textContent=BRL(Math.round(left/months));
    var vd=$('#verdict'),t,p,c='';
    if(pct<60){t='Tranquilo, tem folga';p='Você usou menos de 60% do limite de referência. Continue registrando cada nota e mantenha o ritmo.'}
    else if(pct<85){t='Atenção ao ritmo';p='Já passou de 60%. Vale conferir o ritmo mensal e planejar o restante do ano com o contador.';c='warn'}
    else if(pct<=100){t='Perto do limite';p='Cuidado: você está na reta final do teto. Fale com a gente antes de emitir novas notas grandes.';c='warn'}
    else if(pct<=120){t='Passou até 20% do limite';p='Em geral, há pagamento de diferença do DAS e a necessidade de migrar de regime. Procure orientação para não ter surpresa.';c='bad'}
    else{t='Muito acima do limite';p='Acima da margem de tolerância, o desenquadramento pode ser retroativo. Chame um contador o quanto antes.';c='bad'}
    vd.className='verdict '+c;$('#vt').textContent=t;$('#vp').textContent=p;
  }
  function parse(s){return parseInt(String(s).replace(/\D/g,''),10)||0}
  fat.addEventListener('input',function(){var v=parse(fat.value);fat.value=v?v.toLocaleString('pt-BR'):'';fr.value=Math.min(v,110000);update(v)});
  fr.addEventListener('input',function(){var v=+fr.value;fat.value=v.toLocaleString('pt-BR');update(v)});
  update(46000);
})();

/* ---------- regimes ---------- */
(function(){
  var typ='serv',mr=$('#mr');
  var A3=[[180000,.06,0],[360000,.112,9360],[720000,.135,17640],[1800000,.16,35640]];
  var A1=[[180000,.04,0],[360000,.073,5940],[720000,.095,13860],[1800000,.107,22500]];
  function simples(rbt,tab){
    for(var i=0;i<tab.length;i++){if(rbt<=tab[i][0]){return rbt*tab[i][1]-tab[i][2]}}return rbt*.2}
  function calc(){
    var m=+mr.value,rbt=m*12;$('#mv').textContent=BRL(m);
    var mei=typ==='serv'?80.9:76.9,meiOk=rbt<=81000;
    var sim=simples(rbt,typ==='serv'?A3:A1)/12,eff=sim/m*100;
    $('#vMei').textContent=meiOk?BRL(mei,2):'Indisponível';
    $('#smMei').textContent=meiOk?'DAS fixo, independente do quanto fatura (até o teto).':'Faturamento anual acima do limite de referência (R$ 81 mil).';
    $('#vSim').textContent=BRL(sim,2);
    $('#smSim').textContent='Alíquota efetiva estimada de '+eff.toFixed(1).replace('.',',')+'% sobre o faturamento.';
    var mx=Math.max(meiOk?mei:0,sim,1);
    $('#bMei').style.width=(meiOk?mei/mx*100:0)+'%';$('#bSim').style.width=(sim/mx*100)+'%';
    var best=meiOk&&mei<sim?'mei':'sim';
    $('#oMei').className='opt'+(best==='mei'&&meiOk?' best':'')+(meiOk?'':' off');
    $('#oSim').className='opt'+(best==='sim'?' best':'');
    var msg;
    if(!meiOk)msg='Nesse patamar o MEI já não cabe. O Simples Nacional é o caminho natural, e a escolha do anexo e do pró-labore faz diferença.';
    else if(best==='mei')msg='Com esse faturamento o MEI custa cerca de '+BRL(sim-mei,0)+' a menos por mês. Vale também olhar benefícios, limites e crescimento.';
    else msg='O Simples ficaria mais barato na conta, mas o MEI não tem as mesmas obrigações. A decisão considera mais coisas que o imposto.';
    $('#cmpmsg').textContent=msg;
  }
  mr.addEventListener('input',calc);
  $$('.seg button').forEach(function(b){b.addEventListener('click',function(){typ=b.dataset.t;$$('.seg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});calc()})});
  calc();
})();

/* ---------- calendario ---------- */
(function(){
  var MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  var now=new Date(),y=now.getFullYear(),m=now.getMonth(),sel=20,rem={};
  function events(mo){
    var e={};
    function add(d,o){(e[d]=e[d]||[]).push(o)}
    add(7,{t:'FGTS e encargos de funcionário',k:'m',d:'Depósito do FGTS de quem tem empregado. Se você não tem funcionário, esta data não se aplica a você.',h:'Geramos a guia e avisamos 3 dias antes.'});
    add(20,{t:'DAS: imposto mensal',k:'m',d:'Vencimento do DAS (MEI e Simples), em geral no dia 20. Se cair em fim de semana, costuma ir para o próximo dia útil.',h:'Enviamos a guia pronta no WhatsApp e lembramos antes do prazo.'});
    add(20,{t:'Relatório mensal de receitas',k:'m',d:'O MEI registra o faturamento do mês anterior até o dia 20 do mês seguinte.',h:'Montamos o relatório com as suas notas, você só confere.'});
    if(mo===2)add(31,{t:'DEFIS: declaração anual do Simples',k:'a',d:'Declaração anual de informações socioeconômicas e fiscais das empresas do Simples Nacional.',h:'Fazemos a declaração e explicamos o resultado.'});
    if(mo===4)add(31,{t:'DASN-SIMEI: declaração anual do MEI',k:'a',d:'Declaração anual do faturamento do MEI referente ao ano anterior.',h:'Preenchemos com você em 15 minutos de vídeo.'});
    if(mo===11)add(15,{t:'Revisão de fim de ano',k:'a',d:'Momento de checar o teto, o regime e o planejamento do próximo ano.',h:'Reunião com o seu contador: onde você está e para onde vai.'});
    return e;
  }
  var cg=$('#cg'),cp=$('#cp');
  function render(){
    $('#cm').textContent=MONTHS[m]+' '+y;cg.innerHTML='';
    ['D','S','T','Q','Q','S','S'].forEach(function(n){var d=document.createElement('div');d.className='dn';d.textContent=n;cg.appendChild(d)});
    var first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),ev=events(m);
    for(var i=0;i<first;i++){var o=document.createElement('div');o.className='d out';cg.appendChild(o)}
    for(var d=1;d<=dim;d++){
      var has=ev[d],c=document.createElement(has?'button':'div');c.className='d'+(has?' has':'')+(d===sel&&has?' sel':'');
      if(y===now.getFullYear()&&m===now.getMonth()&&d===now.getDate())c.className+=' today';
      c.innerHTML=d+(has?'<u>'+has.map(function(x){return '<i class="'+(x.k==='a'?'y':'')+'"></i>'}).join('')+'</u>':'');
      if(has){c.setAttribute('aria-label','Dia '+d+': '+has.map(function(x){return x.t}).join(', '));(function(dd){c.addEventListener('click',function(){sel=dd;render();panel()})})(d)}
      cg.appendChild(c);
    }
    panel();
  }
  function panel(){
    var ev=events(m),it=ev[sel];
    if(!it){var ks=Object.keys(ev);sel=+(ev[20]?20:ks[0]);it=ev[sel];$$('.d',cg).forEach(function(){})}
    cp.innerHTML=it.map(function(x,i){var k=m+'-'+sel+'-'+i;return '<div style="'+(i?'margin-top:22px;padding-top:20px;border-top:1px solid #3d6552':'')+'"><small>'+sel+' de '+MONTHS[m]+' · '+(x.k==='a'?'obrigação anual':'obrigação mensal')+'</small><h4>'+x.t+'</h4><p>'+x.d+'</p><p class="how"><b style="color:#7ee0a4">Como a gente cuida:</b> '+x.h+'</p><button class="tog'+(rem[k]?' on':'')+'" data-k="'+k+'">'+(rem[k]?'✓ Lembrete ativado':'Ativar lembrete')+'</button></div>'}).join('');
    $$('.tog',cp).forEach(function(b){b.addEventListener('click',function(){rem[b.dataset.k]=!rem[b.dataset.k];b.classList.toggle('on',rem[b.dataset.k]);b.textContent=rem[b.dataset.k]?'✓ Lembrete ativado':'Ativar lembrete'})});
    // keep selected highlight in sync
    $$('.d.has',cg).forEach(function(b){b.classList.toggle('sel',parseInt(b.textContent,10)===sel)});
  }
  $('#prev').addEventListener('click',function(){m--;if(m<0){m=11;y--}sel=20;render();if(HAS)ScrollTrigger.refresh()});
  $('#next').addEventListener('click',function(){m++;if(m>11){m=0;y++}sel=20;render();if(HAS)ScrollTrigger.refresh()});
  render();
})();

/* ---------- planos ---------- */
$$('#plans tbody tr:not(.price)').forEach(function(r){r.addEventListener('click',function(){var on=r.classList.contains('pick');$$('#plans .pick').forEach(function(x){x.classList.remove('pick')});if(!on)r.classList.add('pick')})});

/* ---------- extrato ---------- */
(function(){
  var q=[['03/02','Larissa C. · Confeiteira (MEI)','Tranquilidade','+ paz','“Eu vivia com medo de errar no imposto. Hoje nem penso nisso. Eles cuidam de tudo.”'],
  ['18/03','Márcio T. · Empresa de serviços','Planejamento','+ 30% imposto','“Reduzi meus impostos em 30% só trocando de regime com a orientação deles.”'],
  ['09/04','Aline R. · Loja virtual','Clareza','+ clareza','“Atendimento rápido e sem linguagem difícil. Finalmente entendo minha contabilidade.”'],
  ['22/05','Paulo H. · Barbearia (MEI)','Prazo','+ 0 multas','“Mandaram a guia e o lembrete todo mês. Nunca mais perdi uma data.”'],
  ['11/06','Renata S. · Fotógrafa','Abertura','+ CNPJ em dias','“Abri meu CNPJ sem sair de casa. Me explicaram cada passo pelo WhatsApp.”']];
  var ext=$('#ext');
  q.forEach(function(r,i){
    var d=document.createElement('div');d.className='tr'+(i===0?' open':'');
    d.innerHTML='<button aria-expanded="'+(i===0)+'"><span class="dt">'+r[0]+'</span><span class="ds">'+r[1]+'</span><span class="ct">'+r[2]+'</span><span class="vl">'+r[3]+'</span></button><div class="more"><div><p>'+r[4]+'<small>Depoimento ilustrativo</small></p></div></div>';
    d.firstChild.addEventListener('click',function(){var o=d.classList.toggle('open');d.firstChild.setAttribute('aria-expanded',o)});
    ext.appendChild(d);
  });
  var s=document.createElement('div');s.className='sum';s.innerHTML='<span>Saldo de tranquilidade</span><b>positivo</b>';ext.appendChild(s);
})();

/* ---------- gutters ---------- */
function gutters(){$$('.gutter').forEach(function(g){var n=Math.ceil(g.parentNode.offsetHeight/40),c=g.children.length;if(n===c)return;g.innerHTML='';var base=+g.dataset.b||1;for(var i=1;i<=n;i++){var s=document.createElement('span');s.textContent=i;g.appendChild(s)}})}
gutters();addEventListener('resize',gutters);addEventListener('load',gutters);

/* ---------- year chart ---------- */
(function(){
  var fat=[4200,4800,5100,5900,6300,6100,6800,7200,7000,7600,8300,9100],imp=[252,288,306,354,378,366,408,432,420,456,498,546].map(function(v){return v*3});
  var svg=$('#yc'),NS='http://www.w3.org/2000/svg',W=640,H=300,pl=44,pb=26,pt=10,mx=10000,ms=['J','F','M','A','M','J','J','A','S','O','N','D'];
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  [0,2500,5000,7500,10000].forEach(function(v){var y=H-pb-(v/mx)*(H-pb-pt);el('line',{x1:pl,x2:W,y1:y,y2:y,stroke:'#d5e2d6'});var t=el('text',{x:pl-8,y:y+4,'text-anchor':'end',class:'axis'});t.textContent=v?(v/1000)+'k':'0'});
  var bw=(W-pl)/12,bars=[];
  fat.forEach(function(v,i){
    var x=pl+i*bw+bw*.14;
    var a=el('rect',{x:x,width:bw*.42,rx:3,fill:'#0f5132',y:H-pb,height:0}),b=el('rect',{x:x+bw*.46,width:bw*.26,rx:3,fill:'#7ee0a4',y:H-pb,height:0});
    var t=el('text',{x:x+bw*.36,y:H-8,'text-anchor':'middle',class:'axis'});t.textContent=ms[i];bars.push([a,b,v,imp[i]]);
  });
  var ly=H-pb-(6750/mx)*(H-pb-pt);el('line',{x1:pl,x2:W,y1:ly,y2:ly,stroke:'#b3261e','stroke-dasharray':'6 5','stroke-width':2});
  function set(p){bars.forEach(function(b,i){var q=Math.max(0,Math.min(1,p*1.5-i*.05));
    var h1=b[2]/mx*(H-pb-pt)*q,h2=b[3]/mx*(H-pb-pt)*q;
    b[0].setAttribute('y',H-pb-h1);b[0].setAttribute('height',h1);b[1].setAttribute('y',H-pb-h2);b[1].setAttribute('height',h2)})}
  var cn=$$('.cnt');
  function cnt(p){cn.forEach(function(c){c.textContent=Math.round(+c.dataset.n*p).toLocaleString('pt-BR')})}
  if(HAS&&!rm){set(0);cnt(0);
    ScrollTrigger.create({trigger:svg,start:'top 88%',end:'bottom 45%',scrub:.6,onUpdate:function(s){set(s.progress)}});
    var o={p:0};ScrollTrigger.create({trigger:'.kpis',start:'top 85%',once:true,onEnter:function(){gsap.to(o,{p:1,duration:1.8,ease:'power2.out',onUpdate:function(){cnt(o.p)}})}});
  }else{set(1);cnt(1)}
})();

/* ---------- debito x credito ---------- */
(function(){
  var db=$$('.db .row'),cr=$$('.cr .row'),all=[];
  db.forEach(function(r,i){all.push(r);if(cr[i])all.push(cr[i])});
  var L=$('#balL'),R=$('#balR'),T=$('#balT');
  function set(p){
    all.forEach(function(r,i){var on=p>=(i+.4)/all.length;r.style.opacity=on?1:.28;r.style.transform=on?'none':'translateX('+(i%2?14:-14)+'px)';r.style.transition='opacity .4s,transform .4s'});
    L.style.width=(p*50)+'%';R.style.width=(p*50)+'%';
    T.textContent=p>.97?'Saldo: R$ 0,00 · tudo em equilíbrio':'Lançando… '+Math.round(p*100)+'%';
  }
  if(!HAS||rm){set(1);return}
  set(0);
  var mm=gsap.matchMedia();
  mm.add('(min-width:981px) and (min-height:640px)',function(){
    var st=ScrollTrigger.create({trigger:'#balanco .pin',start:'top '+TOP+'px',end:'+=1100',pin:true,scrub:true,onUpdate:function(s){set(s.progress)}});
    window.__dcST=st;return function(){window.__dcST=null}
  });
  mm.add('(max-width:980px),(max-height:639px)',function(){
    ScrollTrigger.create({trigger:'.dcg',start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:function(s){set(s.progress)}});
  });
})();

/* ---------- sobreposicao: calendario fica preso ate o proximo painel cobrir ---------- */
(function(){
  var cal=$('#calendario');
  function st(){
    if(matchMedia('(max-width:640px)').matches&&false)return;
    var h=cal.offsetHeight,vh=innerHeight-TOP-42;
    cal.style.position='sticky';cal.style.top=Math.min(TOP,innerHeight-42-h)+'px';
  }
  st();addEventListener('resize',st);
  if(HAS)ScrollTrigger.addEventListener('refreshInit',st);
})();

/* ---------- cell ref + nav state ---------- */
(function(){
  var ref=$('#cellref'),fx=$('#fxtext'),secs=$$('main section[id]');
  var links=$$('#tabs a'),nl=$$('#nav a'),map={numeros:'balanco'};
  function on(s){
    ref.textContent=s.dataset.ref||'A1';fx.textContent=s.dataset.fx||'';
    var id=s.id;if(id==='numeros')id='balanco';
    links.concat(nl).forEach(function(a){var h=a.getAttribute('href').slice(1);a.classList.toggle('on',h===id)});
    var act=$('#tabs a.on');if(act){var t=$('#tabs');var l=act.offsetLeft-20;if(Math.abs(t.scrollLeft-l)>40)t.scrollTo({left:l,behavior:'smooth'})}
  }
  if(HAS){secs.forEach(function(s){ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:function(self){if(self.isActive)on(s)}})})}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on(e.target)})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){io.observe(s)})}
  var prog=$('#prog');
  function pg(){var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
  addEventListener('scroll',pg,{passive:true});pg();
})();
if(HAS)addEventListener('load',function(){ScrollTrigger.refresh()});
})();
