(function(){
"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var hasG=!!(window.gsap&&window.ScrollTrigger);
var $=function(s,c){return(c||document).querySelector(s)};
var WA="https://wa.me/5500000000000?text=";

/* ---------- acervo fictício ---------- */
var BOOKS=[
{t:"O Cartógrafo de Marés",s:"O Cartógrafo de Marés",a:"Helena Vasconcelos Prado",g:"Romance",y:2011,pg:312,p:38,k:"Ótimo",c:"#1f4a5c",ac:"#e0b25f",w:40,h:158,st:1,syn:"Dom Abel desenha mapas de um litoral que muda de lugar a cada lua. Quando a filha desaparece numa maré alta, ele precisa aprender a ler o mar como se lê uma letra de família."},
{t:"Casa das Seis Janelas",s:"Casa das Seis Janelas",a:"Rubens Camargo Lins",g:"Romance",y:2004,pg:264,p:29,k:"Bom, miolo amarelado",c:"#7a2232",ac:"#f1e7d3",w:36,h:146,st:0,syn:"Seis irmãos herdam uma casa e uma janela para cada segredo. Em cada capítulo, alguém abre a sua e deixa o vento entrar."},
{t:"Poemas de Bolso e Chuva",s:"Poemas de Bolso e Chuva",a:"Ana Luísa Tavares Brandão",g:"Poesia",y:2017,pg:96,p:24,k:"Ótimo",c:"#d9b46a",ac:"#14231d",ink:"#14231d",w:30,h:128,st:2,syn:"Versos curtos feitos para caber no bolso do casaco e na espera do ônibus. Uma edição com orelhas largas e margens que pedem rabiscos."},
{t:"Mistério na Rua das Sombrinhas",s:"Mistério na Rua das Sombrinhas",a:"Otávio Ferraz Menezes",g:"Mistério",y:1998,pg:288,p:22,k:"Bom, capa com marcas",c:"#2b2b3d",ac:"#c99a4b",w:38,h:152,st:3,syn:"Toda sexta chovia na Rua das Sombrinhas e toda sexta sumia algo: um guarda-chuva, um cachorro, um segredo. A detetive Neide só tem um chapéu e muita teimosia."},
{t:"Dicionário de Saudades Inventadas",s:"Dicionário de Saudades Inventadas",a:"Matilde Aragão Neves",g:"Crônicas",y:2019,pg:148,p:34,k:"Ótimo",c:"#a4374b",ac:"#f1e7d3",w:34,h:140,st:4,syn:"Verbetes de saudades que ninguém tinha nomeado ainda: a do cheiro de chuva no concreto quente, a da rua que mudou de mão. Ótimo para ler em pedaços."},
{t:"O Último Trem de Ipê Roxo",s:"O Último Trem de Ipê Roxo",a:"Joaquim Estrela Dantas",g:"Romance",y:2008,pg:340,p:31,k:"Bom",c:"#3b5b3a",ac:"#e9dcc0",w:42,h:160,st:1,syn:"A estação vai fechar e o chefe Valdomiro decide contar a história de cada passageiro que já esperou ali. Um livro lento, de apito saudoso."},
{t:"Pequeno Tratado das Coisas Miúdas",s:"Pequeno Tratado das Coisas Miúdas",a:"Lúcia Maria Bocaiúva",g:"Ensaio",y:2015,pg:176,p:36,k:"Ótimo",c:"#e9dcc0",ac:"#7a2232",ink:"#7a2232",w:32,h:136,st:0,syn:"Um ensaio afetivo sobre botões, clipes, linhas e tudo que sustenta o mundo sem ser notado. Para quem acha que a vida está nos detalhes."},
{t:"Guia do Jardineiro Distraído",s:"Guia do Jardineiro Distraído",a:"Heitor Amaral Sobreira",g:"Crônicas",y:2013,pg:204,p:27,k:"Bom, com dedicatória a lápis",c:"#5d7b45",ac:"#f1e7d3",w:36,h:144,st:2,syn:"Crônicas de um homem que esquece de regar, mas lembra de conversar com as plantas. Dicas de jardinagem que são, no fundo, conselhos de vida."},
{t:"A Noite em que o Rio Parou",s:"A Noite em que o Rio Parou",a:"Dalva Pimentel Fontes",g:"Infantil",y:2020,pg:48,p:32,k:"Ótimo",c:"#2f6f9a",ac:"#f4d58d",w:34,h:132,st:3,syn:"Numa noite sem vento, o rio resolveu descansar e os peixes ficaram sem saber o que fazer. Ilustrado, para ler em voz alta antes de dormir."},
{t:"Cartas para o Inverno de Lá",s:"Cartas para o Inverno de Lá",a:"Eliane Quintanilha",g:"Romance",y:2001,pg:298,p:26,k:"Bom, orelhas dobradas",c:"#4b3a5e",ac:"#e0b25f",w:38,h:150,st:4,syn:"Duas irmãs separadas por um oceano escrevem uma à outra durante quarenta invernos. Quando as cartas param, resta descobrir quem esqueceu de postar."},
{t:"Manual de Voar para Quem Tem Medo",s:"Manual de Voar para Quem Tem Medo",a:"Paulo Cícero Andrade",g:"Ensaio",y:2016,pg:212,p:33,k:"Ótimo",c:"#c9742f",ac:"#14231d",ink:"#14231d",w:36,h:142,st:1,syn:"Ensaios sobre medo, altura e coragem miúda, escritos por um piloto aposentado que nunca confiou em avião. Engraçado, e sem pressa de consolar."},
{t:"Vermelho de Outono",s:"Vermelho de Outono",a:"Sofia Rangel Teixeira",g:"Poesia",y:2022,pg:84,p:28,k:"Novo, na embalagem",c:"#8e2a1f",ac:"#f1e7d3",w:28,h:134,st:0,syn:"Poemas para as folhas que caem sem pedir licença. Um livro fino, para ler numa tarde e voltar a cada estação."},
{t:"Memórias de uma Biblioteca Ambulante",s:"Memórias de uma Biblioteca Ambulante",a:"Zacarias Nogueira Leite",g:"Crônicas",y:2006,pg:256,p:30,k:"Bom",c:"#6b4a2a",ac:"#e9dcc0",w:40,h:156,st:2,syn:"A kombi de dona Gertrudes levou livros a quarenta povoados. Este é o diário de bordo, com as perguntas mais bonitas que ela ouviu."},
{t:"O Segredo do Farol Desligado",s:"O Segredo do Farol Desligado",a:"Beatriz Cordeiro Salles",g:"Mistério",y:2010,pg:276,p:25,k:"Bom, capa desbotada",c:"#1b3a4b",ac:"#c99a4b",w:38,h:150,st:3,syn:"O farol apagou numa noite de tempestade e só uma pessoa na vila sabe por quê. A aprendiz de faroleira vai precisar de coragem e de uma lanterna."},
{t:"Almanaque das Coisas Que Voltam",s:"Almanaque das Coisas Que Voltam",a:"Nelson Ramalho Cruz",g:"Ensaio",y:2012,pg:232,p:35,k:"Ótimo",c:"#9b7b2f",ac:"#14231d",ink:"#14231d",w:36,h:148,st:4,syn:"Marés, cometas, mudas de roupa, amigos: um almanaque sobre tudo que parte e retorna. Com calendário lunar de bolso na quarta capa."},
{t:"Bicho de Estimação de Nuvem",s:"Bicho de Estimação de Nuvem",a:"Dalva Pimentel Fontes",g:"Infantil",y:2018,pg:40,p:30,k:"Ótimo",c:"#f0b5a8",ac:"#7a2232",ink:"#7a2232",w:32,h:128,st:1,syn:"Lia encontrou uma nuvem pequena na janela e resolveu cuidar. Uma história sobre amizade com o que não dá para segurar."},
{t:"A Receita da Avó Zenaide",s:"A Receita da Avó Zenaide",a:"Mônica Siqueira Duarte",g:"Romance",y:2014,pg:228,p:28,k:"Bom, manchas de café",c:"#b4562f",ac:"#f1e7d3",w:36,h:142,st:0,syn:"Quatro netos, um caderno de receitas e uma página arrancada. Entre bolos e discussões, a família descobre que o ingrediente que faltava era a conversa."},
{t:"Estrada de Papel Crepom",s:"Estrada de Papel Crepom",a:"Wagner Moraes Lacerda",g:"Infantil",y:2021,pg:56,p:31,k:"Ótimo",c:"#3aa08b",ac:"#f1e7d3",w:32,h:130,st:2,syn:"Para chegar na casa da vovó, Caio precisa enfeitar o caminho todo. Um livro de recortes, cores e muito barulho de risada."},
{t:"Os Relojoeiros de Sabiá-Mirim",s:"Os Relojoeiros de Sabiá-Mirim",a:"Aurora Pessoa Lamarão",g:"Mistério",y:2009,pg:302,p:27,k:"Bom",c:"#3a3a2a",ac:"#e0b25f",w:40,h:154,st:1,syn:"Todos os relógios da cidade marcam a mesma hora há dez anos. O jovem relojoeiro Íris decide descobrir quem parou o tempo e por quê."},
{t:"Rascunhos de Quintal",s:"Rascunhos de Quintal",a:"Tereza Cristina Valente",g:"Poesia",y:2007,pg:112,p:23,k:"Bom, com dedicatória a lápis",c:"#7b9b6a",ac:"#14231d",ink:"#14231d",w:30,h:132,st:3,syn:"Poemas escritos no verso de contas, na borda de jornal, no pó do vidro. Um quintal inteiro cabe em cem páginas."}
];
var GENRES=["Todos","Romance","Crônicas","Mistério","Poesia","Ensaio","Infantil"];
var FILL=["#5a3a22","#7a2232","#264a3b","#2b3f66","#8c6a2f","#4e2b4a","#3c5a4a","#a4572f","#233b4a","#6c3a3a","#41533a","#8a7a52"];
var MOODS=[
{id:"chorar",t:"Quero chorar um pouco",s:"Com lenço por perto",pistas:["Começa numa estação de trem em dia de chuva","Tem uma carta que demora décadas para chegar","A última frase merece ser lida duas vezes"],p:29,k:"Bom, com dedicatória"},
{id:"rir",t:"Quero rir sozinho",s:"E explicar a graça depois",pistas:["Narrador fala mal da própria vizinhança com muito carinho","Cada capítulo cabe numa fila de banco","Tem uma receita de bolo que vira discussão"],p:24,k:"Ótimo"},
{id:"pensar",t:"Quero pensar na vida",s:"Sem pressa de concluir",pistas:["Pequeno, mas pesa nos bolsos da memória","Ensaios que começam em coisas miúdas","Tem margens largas, sinal de lápis e de dúvidas"],p:31,k:"Ótimo, margens largas"},
{id:"fugir",t:"Quero fugir daqui",s:"Para um litoral que não existe",pistas:["Mapa na primeira página, e ele muda","Um farol, um barco, uma pessoa que some","Dá para ler numa tarde de domingo"],p:27,k:"Bom, capa marcada"}
];

/* ---------- geradores SVG ---------- */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function ornament(st,x,y,w,ink){
  var o="";
  if(st===1)o="<path d='M"+x+" "+(y-9)+"l7 9-7 9-7-9z' fill='none' stroke='"+ink+"' stroke-width='1.2'/>";
  else if(st===2)o="<g stroke='"+ink+"' stroke-width='1'><path d='M"+(x-w/2+5)+" "+(y-4)+"H"+(x+w/2-5)+"M"+(x-w/2+5)+" "+y+"H"+(x+w/2-5)+"M"+(x-w/2+5)+" "+(y+4)+"H"+(x+w/2-5)+"'/></g>";
  else if(st===3)o="<circle cx='"+x+"' cy='"+y+"' r='6' fill='none' stroke='"+ink+"' stroke-width='1.2'/><circle cx='"+x+"' cy='"+y+"' r='2' fill='"+ink+"'/>";
  else if(st===4)o="<g fill='"+ink+"'><circle cx='"+x+"' cy='"+(y-8)+"' r='1.5'/><circle cx='"+x+"' cy='"+y+"' r='1.5'/><circle cx='"+x+"' cy='"+(y+8)+"' r='1.5'/></g>";
  return o;
}
function spineSVG(b,fill){
  var w=b.w,h=b.h,ink=b.ink||"#f3e6c9",ac=b.ac||ink,cx=w/2,o="";
  o+="<rect width='"+w+"' height='"+h+"' fill='"+b.c+"'/>";
  o+="<rect y='9' width='"+w+"' height='2.4' fill='"+ac+"' opacity='.9'/><rect y='14' width='"+w+"' height='.9' fill='"+ac+"' opacity='.8'/>";
  o+="<rect y='"+(h-15)+"' width='"+w+"' height='.9' fill='"+ac+"' opacity='.8'/><rect y='"+(h-12)+"' width='"+w+"' height='2.4' fill='"+ac+"' opacity='.9'/>";
  if(!fill){
    var L=h-86,n=b.s.length,fs=Math.min(w*.3,L/(n*.5));
    o+="<text transform='translate("+cx+" 24) rotate(90)' dominant-baseline='central' font-family='Fraunces,serif' font-weight='600' font-size='"+fs.toFixed(1)+"' fill='"+ink+"' textLength='"+Math.min(L,n*fs*.52).toFixed(0)+"' lengthAdjust='spacingAndGlyphs'>"+esc(b.s)+"</text>";
    o+=ornament(b.st,cx,h-30,w,ac);
  }else{
    var s=b.st;o+=ornament(s,cx,h*.45,w,ac);o+="<rect x='"+(cx-.5)+"' y='26' width='1' height='"+(h*.45-40)+"' fill='"+ac+"' opacity='.5'/>";
  }
  return "<svg viewBox='0 0 "+w+" "+h+"' preserveAspectRatio='none' aria-hidden='true' focusable='false'>"+o+"</svg>";
}
function wrapTitle(t,max){
  var words=t.split(" "),lines=[],cur="";
  words.forEach(function(w){if((cur+" "+w).trim().length>max&&cur){lines.push(cur);cur=w}else cur=(cur+" "+w).trim()});
  if(cur)lines.push(cur);return lines;
}
function coverSVG(b){
  var ink=b.ink||"#f3e6c9",ac=b.ac||ink,lines=wrapTitle(b.t,13),o="";
  o+="<rect width='300' height='430' rx='6' fill='"+b.c+"'/><rect x='14' y='14' width='272' height='402' rx='3' fill='none' stroke='"+ac+"' stroke-width='1.5' opacity='.8'/>";
  o+="<rect x='0' y='0' width='22' height='430' fill='rgba(0,0,0,.22)'/><rect x='22' y='0' width='3' height='430' fill='rgba(255,255,255,.12)'/>";
  o+="<g transform='translate(160 120)'>"+bigOrn(b.st,ac)+"</g>";
  lines.forEach(function(l,i){o+="<text x='160' y='"+(228+i*38)+"' text-anchor='middle' font-family='Fraunces,serif' font-weight='600' font-size='32' fill='"+ink+"'>"+esc(l)+"</text>"});
  o+="<path d='M110 "+(240+lines.length*38)+"h100' stroke='"+ac+"' stroke-width='1.5'/>";
  o+="<text x='160' y='392' text-anchor='middle' font-family='Libre Franklin,sans-serif' letter-spacing='3' font-size='12' fill='"+ink+"'>"+esc(b.a.toUpperCase())+"</text>";
  return "<svg viewBox='0 0 300 430' aria-hidden='true' focusable='false'>"+o+"</svg>";
}
function bigOrn(st,c){
  if(st===1)return "<path d='M0 -50 40 0 0 50 -40 0z' fill='none' stroke='"+c+"' stroke-width='2'/><path d='M0 -30 24 0 0 30 -24 0z' fill='"+c+"' opacity='.35'/>";
  if(st===2)return "<g stroke='"+c+"' stroke-width='2' fill='none'><circle r='46'/><circle r='34'/><path d='M-46 0H46M0 -46V46'/></g>";
  if(st===3)return "<g fill='"+c+"'><circle r='12'/><circle cy='-34' r='6'/><circle cy='34' r='6'/><circle cx='-34' r='6'/><circle cx='34' r='6'/></g>";
  if(st===4)return "<g stroke='"+c+"' stroke-width='2' fill='none'><path d='M-50 30Q0 -60 50 30'/><path d='M-36 30Q0 -36 36 30'/><path d='M-20 30Q0 -10 20 30'/></g>";
  return "<g stroke='"+c+"' stroke-width='2' fill='none'><rect x='-36' y='-36' width='72' height='72'/><rect x='-24' y='-24' width='48' height='48' transform='rotate(45)'/></g>";
}

/* ---------- hero: lombadas decorativas ---------- */
var hs=$("#heroSpines");
(function(){
  var cols=["#7a2232","#c99a4b","#264a3b","#a4374b","#e9dcc0","#2f6f9a","#5a3a22","#b4562f","#3b5b3a","#4b3a5e"],n=window.innerWidth<600?14:30,h="";
  for(var i=0;i<n;i++){
    var w=26+(i*7%22),ht=90+(i*37%110),c=cols[i%cols.length],ac=(c==="#e9dcc0")?"#7a2232":"#e9dcc0";
    h+="<svg class='hs' width='"+w+"' height='"+ht+"' viewBox='0 0 "+w+" "+ht+"'><rect width='"+w+"' height='"+ht+"' fill='"+c+"'/><rect y='8' width='"+w+"' height='2' fill='"+ac+"'/><rect y='"+(ht-10)+"' width='"+w+"' height='2' fill='"+ac+"'/>"+ornament(i%5,w/2,ht*.5,w,ac)+"</svg>";
  }
  hs.innerHTML=h;
})();

/* ---------- estante ---------- */
var rowA=$("#rowA"),rowB=$("#rowB"),stage=$("#stage");
function plant(){return "<svg class='deco' width='"+Math.round(60)+"' height='120' viewBox='0 0 60 120' aria-hidden='true'><path d='M12 120h36l-4-34H16z' fill='#a4574a'/><rect x='10' y='82' width='40' height='8' rx='2' fill='#b86a5a'/><g fill='#4f8a58'><path d='M30 82C20 60 6 56 4 40c14 2 24 16 26 42z'/><path d='M30 82C40 56 52 52 56 34c-16 4-26 20-26 48z'/><path d='M30 82c-4-22 0-40 2-60 8 20 6 42-2 60z' fill='#6aa86f'/></g></svg>"}
function bookend(){return "<svg class='deco' width='34' height='110' viewBox='0 0 34 110' aria-hidden='true'><path d='M0 110V0h10v96h24v14z' fill='#c99a4b'/><path d='M10 0v96' stroke='#8a6a2f'/></svg>"}
function lamp(){return "<svg class='deco' width='64' height='130' viewBox='0 0 64 130' aria-hidden='true'><path d='M16 56 32 18l16 38z' fill='#c99a4b'/><circle cx='32' cy='64' r='10' fill='#f4d58d' opacity='.6'/><rect x='30' y='58' width='4' height='56' fill='#c99a4b'/><ellipse cx='32' cy='116' rx='18' ry='5' fill='#c99a4b'/></svg>"}
function fillSpine(i){var c=FILL[i%FILL.length];return {c:c,ac:"#e9dcc0",st:i%5,w:24+(i*5%16),h:112+(i*29%46)}}
function buildRow(el,books,seed,decoStart,decoEnd){
  var html=decoStart,fi=seed,f;
  var total=books.length+11;
  var bi=0;
  for(var i=0;i<total;i++){
    if(bi<books.length&&(i%2===1||i>total-books.length-1)){
      var b=books[bi++];html+="<button class='bk live' type='button' data-id='"+b.id+"' data-g='"+b.g+"' aria-label='Abrir ficha: "+esc(b.t)+", de "+esc(b.a)+"' style='--w:"+b.w+";--h:"+b.h+"'>"+spineSVG(b)+"</button>";
    }else{
      f=fillSpine(fi++);f.s="";
      var lean=(i%7===3)?" lean":"";
      html+="<span class='bk fill"+lean+"' data-g='_' aria-hidden='true' style='--w:"+f.w+";--h:"+f.h+"'>"+spineSVG(f,true)+"</span>";
    }
  }
  html+=decoEnd;el.innerHTML=html;
}
BOOKS.forEach(function(b,i){b.id=i});
buildRow(rowA,BOOKS.slice(0,10),0,lamp(),plant()+bookend());
buildRow(rowB,BOOKS.slice(10),5,plant(),lamp()+bookend());

/* filtros */
var fWrap=$("#filters"),active="Todos";
GENRES.forEach(function(g){
  var b=document.createElement("button");b.type="button";b.textContent=g;b.setAttribute("aria-pressed",g==="Todos"?"true":"false");
  b.addEventListener("click",function(){
    active=g;[].forEach.call(fWrap.children,function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
    [].forEach.call(document.querySelectorAll(".bk.live"),function(k){k.classList.toggle("dim",g!=="Todos"&&k.dataset.g!==g)});
  });
  fWrap.appendChild(b);
});

/* ---------- modal / ficha ---------- */
var modal=$("#modal"),ficha=$("#ficha"),lastFocus=null,lenis=null,currentBtn=null;
function fillModal(b){
  $("#mCover").innerHTML=coverSVG(b);$("#mTitle").textContent=b.t;$("#mAuthor").textContent="de "+b.a;$("#mGenre").textContent=b.g;
  $("#mSyn").textContent=b.syn;$("#mYear").textContent=b.y;$("#mPages").textContent=b.pg;$("#mCond").textContent=b.k;
  $("#mPrice").textContent="R$ "+b.p+",00";
  $("#mWa").href=WA+encodeURIComponent("Oi! Quero reservar o livro \""+b.t+"\" ("+b.a+") que vi no site da Entrelinhas.");
  $("#mCover").setAttribute("aria-label","Capa de "+b.t);
}
function openBook(btn){
  var b=BOOKS[+btn.dataset.id];currentBtn=btn;lastFocus=btn;
  var go=function(){
    fillModal(b);modal.hidden=false;document.body.style.overflow="hidden";if(lenis)lenis.stop();
    if(hasG&&!reduce){
      gsap.fromTo(".modal-bg",{opacity:0},{opacity:1,duration:.4});
      gsap.fromTo(ficha,{y:50,opacity:0,scale:.94},{y:0,opacity:1,scale:1,duration:.55,ease:"power3.out"});
      gsap.fromTo("#mCover svg",{rotateY:-70,x:-30},{rotateY:0,x:0,duration:.9,ease:"back.out(1.4)",delay:.12});
      gsap.fromTo(".m-tx > *",{y:16,opacity:0},{y:0,opacity:1,stagger:.06,duration:.5,delay:.25});
    }
    $("#mClose").focus();
  };
  if(hasG&&!reduce){gsap.timeline({onComplete:go}).to(btn,{y:-46,rotate:-3,duration:.28,ease:"power2.out"}).to(btn,{y:-52,scale:1.06,duration:.18})}
  else go();
}
function closeBook(){
  var done=function(){modal.hidden=true;document.body.style.overflow="";if(lenis)lenis.start();
    if(currentBtn){if(hasG&&!reduce)gsap.to(currentBtn,{y:0,rotate:0,scale:1,duration:.5,ease:"back.out(2)"});}
    if(lastFocus)lastFocus.focus({preventScroll:true})};
  if(hasG&&!reduce)gsap.to([ficha,".modal-bg"],{opacity:0,duration:.25,onComplete:done});else done();
}
document.addEventListener("click",function(e){
  var bk=e.target.closest&&e.target.closest(".bk.live");if(bk)openBook(bk);
  if(e.target.closest&&(e.target.closest("[data-close]")||e.target.closest("#mClose")))closeBook();
});
document.addEventListener("keydown",function(e){
  if(modal.hidden)return;
  if(e.key==="Escape")closeBook();
  if(e.key==="Tab"){
    var f=[].filter.call(ficha.querySelectorAll("a[href],button"),function(x){return x.offsetParent!==null});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});

/* capa do clube */
$("#clubCover").innerHTML=coverSVG(BOOKS[4]);

/* ---------- livro-surpresa ---------- */
var mWrap=$("#moods"),mood=null,pw=$(".parcel-wrap");
MOODS.forEach(function(m){
  var b=document.createElement("button");b.type="button";b.className="mood";b.setAttribute("role","radio");b.setAttribute("aria-checked","false");
  b.innerHTML=m.t+"<small>"+m.s+"</small>";
  b.addEventListener("click",function(){
    mood=m;[].forEach.call(mWrap.children,function(x){x.setAttribute("aria-checked",x===b?"true":"false")});
    $("#surMsg").textContent="";$("#tagTx").textContent=m.id==="chorar"?"lenços":m.id==="rir"?"risadas":m.id==="pensar"?"pausa":"viagem";
    if(hasG&&!reduce)gsap.fromTo("#parcel",{rotate:-3},{rotate:0,duration:.6,ease:"elastic.out(1,.4)"});
  });
  mWrap.appendChild(b);
});
$("#wrapBtn").addEventListener("click",function(){
  if(!mood){$("#surMsg").textContent="Escolha um humor primeiro, pra gente acertar no embrulho.";return}
  var show=function(){
    var l=$("#clueList");l.innerHTML=mood.pistas.map(function(p){return "<li>"+p+"</li>"}).join("");
    $("#cluePrice").textContent="R$ "+mood.p+",00";$("#clueCond").textContent=mood.k;
    $("#clueWa").href=WA+encodeURIComponent("Oi! Quero um livro-surpresa no humor \""+mood.t+"\" (R$ "+mood.p+").");
    $("#clues").hidden=false;pw.classList.add("open");$("#surMsg").textContent="Pronto! Seu embrulho está separado.";
    if(hasG&&!reduce)gsap.fromTo("#clues",{y:40,opacity:0,rotate:-6},{y:0,opacity:1,rotate:1.5,duration:.7,ease:"back.out(1.5)"});
  };
  if(hasG&&!reduce){
    var tl=gsap.timeline({onComplete:show});
    tl.to("#pbox",{rotate:-5,duration:.08,repeat:7,yoyo:true,transformOrigin:"50% 100%"}).to("#bow",{scale:1.4,transformOrigin:"160px 152px",duration:.2}).to("#bow",{scale:0,duration:.25});
  }else show();
});
$("#again").addEventListener("click",function(){
  $("#clues").hidden=true;pw.classList.remove("open");
  if(hasG){gsap.set("#bow",{scale:1});gsap.set("#pbox",{rotate:0})}
  $("#surMsg").textContent="";
});

/* ---------- menu ---------- */
var nav=$("#nav"),burger=$("#burger");
burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Fechar menu":"Abrir menu")});
nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");burger.setAttribute("aria-expanded","false")}});
document.querySelectorAll("a[href^='#']").forEach(function(a){
  a.addEventListener("click",function(e){
    var id=a.getAttribute("href");if(id.length<2)return;var t=$(id);if(!t)return;e.preventDefault();
    var y=t.getBoundingClientRect().top+window.scrollY-(id==="#estante"?0:60);
    if(lenis)lenis.scrollTo(y,{duration:1.4});else window.scrollTo({top:y,behavior:reduce?"auto":"smooth"});
  });
});

/* ---------- animações ---------- */
if(hasG){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis&&!reduce){
    lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
    lenis.on("scroll",ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
  }
  if(!reduce){
    var heroTl=gsap.timeline({delay:.1});
    heroTl.from(".kicker",{y:14,opacity:0,duration:.6},0)
      .from(".h1 .ln>span",{yPercent:110,duration:1,stagger:.14,ease:"power4.out"},.1)
      .from(".lead,.hero-cta",{y:20,opacity:0,duration:.7,stagger:.12},.7)
      .from(".hs",{yPercent:110,duration:1,stagger:{each:.025,from:"random"},ease:"power3.out"},.2);
    gsap.to(".hero-in",{yPercent:-12,opacity:.15,ease:"none",scrollTrigger:{trigger:".estante",start:"top bottom",end:"top top",scrub:true}});
    gsap.to(".hero-spines",{yPercent:30,ease:"none",scrollTrigger:{trigger:".estante",start:"top bottom",end:"top top",scrub:true}});
    document.querySelectorAll(".stage-head,.clube-head,.sebo-head,.voz h2,.sur-tx,.visita-in>div:first-child").forEach(function(el){
      gsap.from(el,{y:40,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 85%"}});
    });
    gsap.from(".row .bk",{y:90,opacity:0,duration:.8,stagger:.02,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:".estante",start:"top 75%",once:true}});
    gsap.utils.toArray(".stp,.voz figure").forEach(function(el,i){
      gsap.from(el,{y:50,opacity:0,duration:.8,delay:(i%3)*.1,scrollTrigger:{trigger:el,start:"top 90%"}});
    });
    /* cartões empilhados: o anterior recua ao ser coberto */
    ["c1","c2"].forEach(function(c,i){
      gsap.to(".card."+c,{scale:.94,opacity:.55,ease:"none",scrollTrigger:{trigger:".card."+["c2","c3"][i],start:"top 80%",end:"top 25%",scrub:true}});
    });
    gsap.to(".parcel-wrap .parcel",{y:-14,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
  }
  /* estante: rolagem horizontal fixada no desktop */
  var mm=gsap.matchMedia();
  mm.add("(min-width:900px) and (prefers-reduced-motion: no-preference)",function(){
    stage.classList.add("pinned");
    var cA=$("#clipA"),cB=$("#clipB");
    var dA=function(){return Math.max(0,rowA.scrollWidth-cA.clientWidth)};
    var dB=function(){return Math.max(0,rowB.scrollWidth-cB.clientWidth)};
    $("#shelfHint").textContent="Role a página para deslizar as prateleiras · clique num livro para abrir a ficha";
    var tl=gsap.timeline({scrollTrigger:{trigger:stage,start:"top top",end:function(){return"+="+Math.max(dA(),dB())*1.1},pin:true,scrub:.7,invalidateOnRefresh:true,anticipatePin:1}});
    tl.fromTo(rowA,{x:0},{x:function(){return-dA()},ease:"none"},0).fromTo(rowB,{x:function(){return-dB()}},{x:0,ease:"none"},0);
    return function(){stage.classList.remove("pinned");gsap.set([rowA,rowB],{clearProps:"transform"})};
  });
  mm.add("(max-width:899px)",function(){$("#shelfHint").textContent="Deslize cada prateleira de lado · toque num livro para abrir a ficha"});
  window.addEventListener("load",function(){ScrollTrigger.refresh()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
}
})();
