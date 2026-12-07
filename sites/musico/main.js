(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var WA='5500000000000';
var tracks=$$('.track');
var TN=tracks.map(function(t){return t.dataset.title});

/* ---------- data ---------- */
var SONGS=[
 ['Sertanejo universitário','Refrão na ponta da língua','~25 min de set',9,['Pista','Festa','Bar'],'Aquele bloco em que o salão inteiro levanta o braço e canta junto. Funciona muito bem depois da valsa e na virada da noite.'],
 ['MPB de abraço','Caetano, Marisa, Djavan e companhia','~30 min de set',4,['Cerimônia','Jantar','Coquetel'],'Para a entrada, o jantar e aquele momento em que o casal olha para a família. Arranjo leve, voz em primeiro plano.'],
 ['Pop rock nacional','Anos 80, 90 e 2000','~35 min de set',8,['Pista','Festa','Corporativo'],'O que todo mundo sabe cantar, do tio ao primo adolescente. Guitarra alta, bateria cheia e coro do público.'],
 ['Pagode de roda','Samba na mesa e na pista','~25 min de set',7,['Jantar','Pista','Bar'],'Pandeiro, cavaquinho e vontade de sambar. Ótimo para esquentar o salão sem passar do ponto.'],
 ['Anos 80 e 90 internacional','Os clássicos que não envelhecem','~30 min de set',8,['Pista','Corporativo','Festa'],'Os hits que fazem trinta anos de idade e a pista inteira. Ideal para festas de 30 e 40 anos e confraternizações.'],
 ['Pop acústico & baladas','Para a cerimônia e o primeiro beijo','~20 min de set',3,['Cerimônia','Jantar','Coquetel'],'Versões intimistas das músicas que o casal escolher. A gente ensaia a sua música especial antes, se você pedir.'],
 ['Funk, eletrônico e remix','Quando a madrugada pede mais','~25 min de set',10,['Pista','Festa'],'O último bloco, com batida mais forte e transições sem pausa. Seguramos o clima lá em cima até a hora do bis.'],
 ['Forró e axé','Para ninguém ficar sentado','~20 min de set',9,['Festa','Pista','Bar'],'Pé de serra ou carnaval fora de época. Faz até o convidado mais tímido arriscar um passo.']
];
var FILTERS=['Todos','Cerimônia','Jantar','Coquetel','Pista','Festa','Corporativo','Bar'];
var STAGE=[
 ['Bateria',300,95,'Bateria & percussão','Kit completo com microfonação individual. Chega montado, afinado e sem barulho de passagem de som na hora errada.'],
 ['Baixo',420,125,'Baixo','Linha de baixo direta para a mesa, sem retorno estourando. É o que faz o peito vibrar na pista.'],
 ['Guitarra',175,125,'Guitarra & violão','Duas guitarras e um violão de aço, com amplificação baixa quando o ambiente pede delicadeza.'],
 ['Teclado',495,175,'Teclados','Piano, cordas e timbres para a cerimônia. Troca de repertório sem troca de cenário.'],
 ['Voz 1',230,205,'Vocal principal','Microfone sem fio de alto nível e leitura de público. Interage, conta história e puxa o coro.'],
 ['Voz 2',360,205,'Segunda voz','Harmonia vocal para os refrões e participações para quem quiser subir ao palco.'],
 ['Monitores',110,215,'Retornos de palco','Cada músico escuta o que precisa. Menos volume na plateia, mais precisão no show.'],
 ['Mesa & luz',300,282,'Técnico, som e luz','Um técnico dedicado opera mesa, PA e iluminação cênica. Chegamos 3 horas antes e testamos tudo com o cerimonial.']
];
var TICKETS=[
 ['14','MAR','Casamento · Campinas','Chácara Vale Dourado','few','Poucos horários'],
 ['28','MAR','Festa de 30 anos · SP','Casa de eventos Aurora','out','Data fechada'],
 ['11','ABR','Evento corporativo · Jundiaí','Espaço Pátio Central','open','Disponível'],
 ['25','ABR','Casamento · Atibaia','Sítio Ipê Roxo','few','Poucos horários'],
 ['09','MAI','Pocket show · Bar','Bar do Beco, Vinhedo','open','Disponível'],
 ['23','MAI','Aniversário de 15 anos','Salão Jardim das Artes','open','Disponível']
];
var QUOTES=[
 ['A pista não esvaziou um minuto! Todo mundo falando da banda até hoje.','Aline & Rodrigo','Casamento em Campinas'],
 ['Chegaram antes, testaram tudo e entregaram um show incrível. Zero dor de cabeça para a gente.','Marcos V.','Evento corporativo'],
 ['Meu aniversário virou festival. A energia deles contagiou até quem disse que não ia dançar.','Sofia B.','Festa de 30 anos']
];
var FAQ=[
 ['Vocês levam o som e a iluminação?','Sim. Som, luz e técnico dedicado já estão incluídos, adaptados ao tamanho do seu evento.'],
 ['Podemos escolher as músicas?','Claro. Você sugere e a gente monta o repertório junto, inclusive com pedidos especiais.'],
 ['Atendem outras cidades?','Sim. Viajamos pelo estado e pelo país, com logística combinada na proposta.'],
 ['Como funciona o pagamento?','Sinal para reservar a data e o saldo perto do evento. Contrato assinado digitalmente.'],
 ['E se der algum imprevisto?','Temos plano B de músicos e equipamento reserva. Em 12 anos, nunca deixamos um palco vazio.']
];
var EVTS=['Casamento','Aniversário','Corporativo','Bar / restaurante','Formatura','Outro'];
var MOMS=['Cerimônia','Entrada dos noivos','Jantar','Valsa','Pista aberta','Hora do bis'];
var STY=['Sertanejo','MPB','Pop rock','Pagode','Anos 80/90','Eletrônico/Funk','Forró/Axé'];

/* ---------- smooth scroll ---------- */
var lenis=null;
if(!RM&&typeof Lenis!=='undefined'){
  lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
  else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}
}else if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger)}
function goTo(el,imm){
  if(typeof el==='string')el=document.getElementById(el);if(!el)return;
  var y=el.getBoundingClientRect().top+window.pageYOffset+(el.classList.contains('hero')?0:1);
  if(lenis&&!imm)lenis.scrollTo(y,{duration:1.6});else window.scrollTo(0,y);
}
/* ---------- build lists ---------- */
function h(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
// menu
var menuList=$('#menuList');
tracks.forEach(function(t,i){var li=h('li');var a=h('a','', '<small>'+pad(i+1)+'</small>'+t.dataset.title);a.href='#'+t.id;a.dataset.go=t.id;li.appendChild(a);menuList.appendChild(li)});
function pad(n){return n<10?'0'+n:''+n}
// tracklist
var tl=$('#tracklist');
SONGS.forEach(function(s,i){
  var li=h('li','tr');li.dataset.tags=s[4].join(',');
  var bars='';for(var b=0;b<6;b++){bars+='<i style="--h:'+Math.max(5,Math.round((s[3]/10)*22*(0.5+((b*7+i*3)%5)/8)))+'px"></i>'}
  li.innerHTML='<button class="tr-h" aria-expanded="false"><span class="tr-n">'+pad(i+1)+'</span><span class="tr-t">'+s[0]+'<small>'+s[1]+'</small></span><span class="eq" aria-hidden="true">'+bars+'</span><span class="tr-d">'+s[2].replace('~','').replace(' de set','')+'</span><span class="tr-c" aria-hidden="true"></span></button>'+
  '<div class="tr-b"><div><div class="tr-bi"><div><p>'+s[5]+'</p><div class="tags">'+s[4].map(function(t,k){return '<span class="tg'+(k%2?' p':'')+'">'+t+'</span>'}).join('')+'</div></div><a class="btn sm ghost" href="#t06" data-go="t06" data-style="'+s[0]+'">Pedir este estilo</a></div></div></div>';
  tl.appendChild(li);
});
tl.addEventListener('click',function(e){
  var b=e.target.closest('.tr-h');if(!b)return;var li=b.parentNode,open=li.classList.contains('open');
  $$('.tr.open',tl).forEach(function(x){x.classList.remove('open');$('.tr-h',x).setAttribute('aria-expanded','false')});
  if(!open){li.classList.add('open');b.setAttribute('aria-expanded','true')}
  setTimeout(function(){window.ScrollTrigger&&ScrollTrigger.refresh()},450);
});
var fw=$('#repFilters');
FILTERS.forEach(function(f,i){var b=h('button','fchip',f);b.type='button';b.setAttribute('aria-pressed',i===0?'true':'false');b.onclick=function(){
  $$('.fchip',fw).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  $$('.tr',tl).forEach(function(r){r.classList.toggle('dim',i>0&&r.dataset.tags.split(',').indexOf(f)<0)})};fw.appendChild(b)});
// stage
var pts=$('#plotPts'),info=$('#plotInfo');var NS='http://www.w3.org/2000/svg';
STAGE.forEach(function(s,i){
  var g=document.createElementNS(NS,'g');g.setAttribute('class','pt');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',s[0]+': '+s[3]);
  g.innerHTML='<circle class="r" cx="'+s[1]+'" cy="'+s[2]+'" r="26"></circle><circle class="b" cx="'+s[1]+'" cy="'+s[2]+'" r="26"></circle><text x="'+s[1]+'" y="'+(s[2]+4)+'">'+s[0]+'</text>';
  g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showPt2(i)}});
  pts.appendChild(g);
});
function showPt2(i){var s=STAGE[i];info.innerHTML='<p class="k">Ponto '+pad(i+1)+' de '+pad(STAGE.length)+'</p><h3>'+s[3]+'</h3><p>'+s[4]+'</p>';$$('.pt',pts).forEach(function(g,k){g.classList.toggle('on',k===i)})}
$$('.pt',pts).forEach(function(g,i){['mouseenter','focus','click'].forEach(function(ev){g.addEventListener(ev,function(){showPt2(i)})})});
showPt2(0);
// tickets
var tk=$('#tickets');
TICKETS.forEach(function(t){
  var d=h('article','tk'+(t[4]==='out'?' sold':''));
  d.innerHTML='<div class="tk-m"><small>Noite Sonora · Entrada</small><h3>'+t[2]+'</h3><p>'+t[3]+'</p><span class="st '+t[4]+'">'+t[5]+'</span>'+(t[4]!=='out'?'<br><a class="lk" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Tenho interesse na data de '+t[0]+'/'+t[1]+' (parecida com a agenda). Podemos conversar?')+'">Quero esta data</a>':'')+'</div><div class="tk-s"><span>'+t[1]+'</span><b>'+t[0]+'</b><span>2027</span></div>';
  tk.appendChild(d);
});
// quotes
var qT=$('#qText'),qW=$('#qWho'),qD=$('#qDots'),qi=0,qTimer;
QUOTES.forEach(function(q,i){var b=h('button','', '<i></i>');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label','Depoimento '+(i+1));b.onclick=function(){setQ(i)};qD.appendChild(b)});
function setQ(i){qi=i;qT.style.opacity=0;qT.style.transform='translateY(10px)';setTimeout(function(){qT.textContent=QUOTES[i][0];qW.textContent=QUOTES[i][1]+' · '+QUOTES[i][2];qT.style.opacity=1;qT.style.transform='none'},250);
  $$('button',qD).forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');if(k===i){var n=b.cloneNode(true);b.parentNode.replaceChild(n,b);n.onclick=function(){setQ(k)}}});
  clearTimeout(qTimer);if(!RM)qTimer=setTimeout(function(){setQ((i+1)%QUOTES.length)},7000)}
qT.textContent=QUOTES[0][0];qW.textContent=QUOTES[0][1]+' · '+QUOTES[0][2];
setQ(0);
// faq
var fq=$('#faq');
FAQ.forEach(function(f){var d=h('div','fq','<button aria-expanded="false">'+f[0]+'</button><div><p>'+f[1]+'</p></div>');
  $('button',d).onclick=function(){var o=d.classList.toggle('open');$('button',d).setAttribute('aria-expanded',o)};fq.appendChild(d)});

/* ---------- setlist builder ---------- */
var sel={evt:'Casamento',moments:['Cerimônia','Pista aberta'],styles:['MPB','Pop rock']};
function chips(id,list,key,multi){var c=$(id);list.forEach(function(v){var b=h('button','chip',v);b.type='button';b.dataset.v=v;
  b.setAttribute('aria-pressed',(multi?sel[key].indexOf(v)>-1:sel[key]===v)?'true':'false');
  b.onclick=function(){if(multi){var ix=sel[key].indexOf(v);if(ix>-1)sel[key].splice(ix,1);else sel[key].push(v);b.setAttribute('aria-pressed',ix>-1?'false':'true')}else{sel[key]=v;$$('.chip',c).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})}render()};c.appendChild(b)})}
chips('#evtChips',EVTS,'evt',false);chips('#momChips',MOMS,'moments',true);chips('#styChips',STY,'styles',true);
var fDate=$('#fDate'),fG=$('#fGuests');fDate.oninput=fG.oninput=render;
function render(){
  $('#pEvt').textContent=sel.evt.toLowerCase();
  var ol=$('#pList');ol.innerHTML='';
  if(!sel.moments.length)ol.appendChild(h('li','empty','Escolha ao menos um momento…'));
  MOMS.filter(function(m){return sel.moments.indexOf(m)>-1}).forEach(function(m){ol.appendChild(h('li','',m+(sel.styles.length?' <i>· '+sel.styles.slice(0,2).join(' + ')+'</i>':'')))});
  var meta=[];if(fDate.value)meta.push('Data: '+fDate.value);if(fG.value)meta.push(fG.value+' convidados');
  $('#pMeta').textContent=meta.join(' · ');
  var msg='Olá, Noite Sonora! Quero um show para: '+sel.evt+'.\nMomentos: '+(sel.moments.join(', ')||'a definir')+'.\nEstilos: '+(sel.styles.join(', ')||'a definir')+'.'+(fDate.value?'\nData: '+fDate.value+'.':'')+(fG.value?'\nConvidados: '+fG.value+'.':'')+'\nPodem me enviar uma proposta?';
  $('#sendWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
}
render();
document.addEventListener('click',function(e){var a=e.target.closest('[data-style]');if(a){var s=a.dataset.style,m={'Sertanejo universitário':'Sertanejo','MPB de abraço':'MPB','Pop rock nacional':'Pop rock','Pagode de roda':'Pagode','Anos 80 e 90 internacional':'Anos 80/90','Funk, eletrônico e remix':'Eletrônico/Funk','Forró e axé':'Forró/Axé'}[s];
  if(m&&sel.styles.indexOf(m)<0){var b=$('#styChips [data-v="'+m+'"]');b&&b.click()}}});

/* ---------- nav / menu ---------- */
var menu=$('#menu'),mb=$('#menuBtn');
function setMenu(o){menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o);$('span',mb).textContent=o?'Fechar':'Faixas';lenis&&(o?lenis.stop():lenis.start());document.documentElement.style.overflow=(!lenis&&o)?'hidden':''}
mb.onclick=function(){setMenu(!menu.classList.contains('open'))};
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',function(e){var a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();var open=menu.classList.contains('open');setMenu(false);setTimeout(function(){goTo(a.dataset.go,open&&!lenis)},open?60:0)});

/* ---------- player ---------- */
var pfill=$('#pfill'),pName=$('#pName'),pNum=$('#pNum'),cur=0,playing=false,playTimer;
var ticks=$('#pticks');
function layoutTicks(){ticks.innerHTML='';var H=document.documentElement.scrollHeight-innerHeight;tracks.forEach(function(t,i){if(!i)return;var u=document.createElement('u');u.style.left=(t.offsetTop/H*100)+'%';ticks.appendChild(u)})}
function curIdx(){var y=window.pageYOffset+innerHeight*.45,c=0;tracks.forEach(function(t,i){if(t.getBoundingClientRect().top+window.pageYOffset-1<=y)c=i});return c}
function upd(){
  var H=document.documentElement.scrollHeight-innerHeight,p=H>0?Math.min(1,window.pageYOffset/H):0;
  pfill.style.transform='scaleX('+p+')';
  var i=curIdx();if(i!==cur||!pName.textContent||pName.dataset.i!=i){cur=i;pName.dataset.i=i;pName.textContent=TN[i];pNum.textContent=pad(i+1)+' / '+pad(tracks.length);
    $$('.menu li a').forEach(function(a,k){a.classList.toggle('on',k===i)});$$('.tnav a').forEach(function(a){a.classList.toggle('on',a.dataset.go===tracks[i].id)})}
}
window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',function(){layoutTicks();upd()});
$('#prev').onclick=function(){stopPlay();var y=window.pageYOffset,i=curIdx();var t=tracks[i].getBoundingClientRect().top;goTo(tracks[(t<-80?i:Math.max(0,i-1))])};
$('#next').onclick=function(){stopPlay();goTo(tracks[Math.min(tracks.length-1,curIdx()+1)])};
function stopPlay(){playing=false;clearTimeout(playTimer);$('#play').classList.remove('on');$('#play').setAttribute('aria-pressed','false')}
function step(){if(!playing)return;var i=curIdx();if(i>=tracks.length-1){stopPlay();return}goTo(tracks[i+1]);playTimer=setTimeout(step,5200)}
$('#play').onclick=function(){if(playing){stopPlay();return}playing=true;this.classList.add('on');this.setAttribute('aria-pressed','true');step()};
['wheel','touchstart','keydown'].forEach(function(ev){window.addEventListener(ev,function(e){if(playing&&(ev!=='keydown'||['ArrowDown','ArrowUp','PageDown','PageUp',' '].indexOf(e.key)>-1))stopPlay()},{passive:true})});

/* ---------- waves (canvas 2D) ---------- */
var wave=$('#wave'),wx=wave.getContext('2d'),mini=$('#mini'),mx=mini.getContext('2d');
var mouse={x:.5,y:.5,tx:.5,ty:.5},vel=0,lastY=window.pageYOffset,heroVisible=true,T=0,dpr=Math.min(2,window.devicePixelRatio||1);
function sizeW(){var r=wave.getBoundingClientRect();wave.width=r.width*dpr;wave.height=r.height*dpr;mini.width=160*dpr;mini.height=40*dpr}
sizeW();window.addEventListener('resize',sizeW);
window.addEventListener('pointermove',function(e){mouse.tx=e.clientX/innerWidth;mouse.ty=e.clientY/innerHeight},{passive:true});
function drawWave(){
  var W=wave.width,Hh=wave.height;wx.clearRect(0,0,W,Hh);
  var lines=6,amp=Hh*(.07+Math.min(.1,vel*.004)+mouse.ty*.02);
  for(var l=0;l<lines;l++){
    wx.beginPath();
    for(var x=0;x<=W;x+=8*dpr){
      var nx=x/W,dm=Math.exp(-Math.pow(nx-mouse.x,2)*14);
      var y=Hh*.62+Math.sin(nx*(6+l*.8)+T*(.8+l*.12)+l)*amp*(.4+l*.14)*(1+dm*1.8)+Math.sin(nx*17-T*1.3+l*2)*amp*.18*dm;
      x?wx.lineTo(x,y):wx.moveTo(x,y)}
    var g=wx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(168,85,247,'+(.15+l*.1)+')');g.addColorStop(1,'rgba(34,211,238,'+(.15+l*.1)+')');
    wx.strokeStyle=g;wx.lineWidth=(1+l*.35)*dpr;wx.stroke();
  }
  // bars at the bottom
  var n=Math.floor(W/(14*dpr));for(var i=0;i<n;i++){var nx2=i/n,dm2=Math.exp(-Math.pow(nx2-mouse.x,2)*10);var hh=(8+(Math.sin(i*.6+T*2)+1)*12+(Math.sin(i*.17-T)+1)*18*(.4+dm2*1.6)+vel*2)*dpr;
    wx.fillStyle='rgba(168,85,247,'+(.1+dm2*.2)+')';wx.fillRect(i*14*dpr,Hh-hh*1.4,8*dpr,hh*1.4)}
}
function drawMini(){
  var W=mini.width,Hh=mini.height;mx.clearRect(0,0,W,Hh);var n=32,e=playing?1.5:1;
  var p=window.pageYOffset/Math.max(1,document.documentElement.scrollHeight-innerHeight);
  for(var i=0;i<n;i++){var a=(Math.sin(i*.7+T*3)+1)/2*(Math.sin(i*.23+T)+1.4)/2.4;var v=(.15+a*.6*e+Math.min(.4,vel*.02))*Hh;
    mx.fillStyle=i/n<p?'#22d3ee':'rgba(168,85,247,.7)';mx.fillRect(i*(W/n)+1,(Hh-v)/2,W/n-3*dpr,v)}
}
function loop(){
  mouse.x+=(mouse.tx-mouse.x)*.06;mouse.y+=(mouse.ty-mouse.y)*.06;
  var y=window.pageYOffset;vel+=(Math.abs(y-lastY)-vel)*.12;lastY=y;vel=Math.min(vel,25);T+=.012;
  heroVisible=y<innerHeight*1.1;
  if(heroVisible)drawWave();
  if(innerWidth>640)drawMini();
  requestAnimationFrame(loop)
}
if(RM){T=1;vel=0;drawWave();drawMini()}else loop();

/* ---------- gsap scroll animations ---------- */
function anim(){
  if(!window.gsap||!window.ScrollTrigger||RM)return;
  // hero: scale/fade while next track slides over
  gsap.to('.hero-in',{scale:.93,y:-40,opacity:.25,ease:'none',scrollTrigger:{trigger:'#t02',start:'top bottom',end:'top 10%',scrub:true}});
  gsap.from('.hero h1',{y:60,opacity:0,duration:1.1,ease:'power3.out',delay:.1});
  gsap.from('.hero .k,.hero .lead,.hero .cta-row,.hero .spec',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out',delay:.3});
  // curtains
  $$('.curtain').forEach(function(c){
    var tr=c.parentNode;
    gsap.fromTo($('.cl',c),{scaleX:1},{scaleX:0,ease:'none',scrollTrigger:{trigger:tr,start:'top 92%',end:'top 38%',scrub:.4}});
    gsap.fromTo($('.cr',c),{scaleX:1},{scaleX:0,ease:'none',scrollTrigger:{trigger:tr,start:'top 92%',end:'top 38%',scrub:.4}});
  });
  // reveals
  $$('.th,.sub,.fmt,.tk,.plot,.plot-info,.bf fieldset,.paper,.quote-box,.fq,.bis-in .btn,.tr').forEach(function(el){
    gsap.from(el,{y:36,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}});
  });
}
anim();
window.addEventListener('load',function(){layoutTicks();upd();window.ScrollTrigger&&ScrollTrigger.refresh()});
layoutTicks();upd();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){layoutTicks();upd();window.ScrollTrigger&&ScrollTrigger.refresh()});
})();
