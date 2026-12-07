(function(){
'use strict';
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var MOB=function(){return window.innerWidth<700};
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* ============ FOTOGRAFIAS GERADAS (SVG) ============ */
var UID=0;
var PHOTOS={window:1,bokeh:1,sunset:1,profile:1,rings:1,veil:1,door:1,rain:1,field:1,dance:1,portrait:1,shoulders:1};
function RND(seed){var a=seed*2654435761>>>0;return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lg(id,st,x1,y1,x2,y2){return '<linearGradient id="'+id+'" x1="'+(x1||0)+'" y1="'+(y1||0)+'" x2="'+(x2||0)+'" y2="'+(y2==null?1:y2)+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null?' stop-opacity="'+s[2]+'"':'')+'/>'}).join('')+'</linearGradient>'}
function rg(id,st,cx,cy,r){return '<radialGradient id="'+id+'" cx="'+(cx==null?.5:cx)+'" cy="'+(cy==null?.5:cy)+'" r="'+(r==null?.5:r)+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null?' stop-opacity="'+s[2]+'"':'')+'/>'}).join('')+'</radialGradient>'}
function person(x,y,h,c,extra){var bw=h*.16,hr=h*.095;return '<g fill="'+c+'" '+(extra||'')+'><circle cx="'+x+'" cy="'+(y-h+hr)+'" r="'+hr+'"/><rect x="'+(x-hr*.45)+'" y="'+(y-h+hr*1.6)+'" width="'+(hr*.9)+'" height="'+(hr*1.2)+'"/><path d="M'+(x-bw*.8)+','+y+' L'+(x-bw)+','+(y-h*.55)+' Q'+(x-bw*1.05)+','+(y-h*.78)+' '+(x-bw*.3)+','+(y-h*.8)+' L'+(x+bw*.3)+','+(y-h*.8)+' Q'+(x+bw*1.05)+','+(y-h*.78)+' '+(x+bw)+','+(y-h*.55)+' L'+(x+bw*.8)+','+y+'Z"/></g>'}

function scene(type,seed,o){
  o=o||{};seed=seed||1;var u='s'+(++UID),r=RND(seed*977+13),d='',b='',i,x,y,k;
  switch(type){
  case 'window':{
    var px=o.px||205,fy=196;
    d+=lg(u+'a',[[0,'#2c1e12'],[1,'#0d0906']])+lg(u+'b',[[0,'#ffe6b0',.62],[1,'#ffcf80',0]],0,0,.6,1)+lg(u+'c',[[0,'#fff6e0'],[1,'#e6c690']])+lg(u+'d',[[0,'#f1e3cb'],[1,'#a68b66']],0,0,1,0);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/>';
    b+='<polygon points="22,18 96,18 '+(px+60)+',200 '+(px-70)+',200" fill="url(#'+u+'b)"/>';
    b+='<rect x="22" y="18" width="74" height="112" fill="url(#'+u+'c)"/><path d="M59 18V130M22 74H96" stroke="#2a1b0e" stroke-width="3"/><rect x="22" y="18" width="74" height="112" fill="none" stroke="#1a1109" stroke-width="4"/>';
    b+='<rect y="168" width="300" height="32" fill="#120c07" opacity=".7"/><polygon points="'+(px-70)+',200 '+(px+60)+',200 '+(px+120)+',200 '+(px-30)+',184" fill="#ffd9a0" opacity=".16"/>';
    b+='<path d="M'+(px-11)+','+(fy-62)+' Q'+(px-30)+','+(fy-10)+' '+(px-38)+','+fy+' L'+(px+38)+','+fy+' Q'+(px+30)+','+(fy-10)+' '+(px+11)+','+(fy-62)+'Z" fill="url(#'+u+'d)"/>';
    b+=person(px,fy-30,82,'#3a2515')+'<path d="M'+(px-14)+','+(fy-98)+' Q'+(px-16)+','+(fy-112)+' '+(px-4)+','+(fy-114)+'" stroke="#ffdfa0" stroke-width="1.6" fill="none" opacity=".9"/><path d="M'+(px-12)+','+(fy-70)+' L'+(px-14)+','+(fy-40)+'" stroke="#ffdfa0" stroke-width="1.6" opacity=".6"/>'+'<path d="M'+(px-10)+','+(fy-108)+' Q'+(px-30)+','+(fy-70)+' '+(px-24)+','+(fy-12)+' Q'+(px-10)+','+(fy-50)+' '+px+','+(fy-100)+'Z" fill="#f4e8d4" opacity=".4"/>';
    b+='<circle cx="'+(px-6)+'" cy="'+(fy-108)+'" r="10" fill="#e8b878" opacity=".22"/>';
    break}
  case 'bokeh':{
    d+=rg(u+'a',[[0,'#3a2418'],[1,'#0b0705']],.4,.5,.8)+rg(u+'b',[[0,'#fff',.9],[.7,'#fff',.35],[1,'#fff',0]]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/>';
    var cols=['#f2b84b','#ffd59a','#ff9a6a','#fff0cf','#ffb36b'];
    for(i=0;i<26;i++){k=cols[i%5];x=r()*300;y=r()*150;var rr=6+r()*20;b+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'" fill="'+k+'" opacity="'+(.14+r()*.4).toFixed(2)+'"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'" fill="none" stroke="'+k+'" stroke-width=".8" opacity=".5"/>'}
    b+='<path d="M60 200 Q70 150 112 144 L190 144 Q232 150 242 200Z" fill="#0b0705"/>';
    b+='<circle cx="138" cy="112" r="24" fill="#0d0805"/><circle cx="170" cy="108" r="24" fill="#120a06"/><path d="M158 94 Q176 86 186 104" stroke="#ffd59a" stroke-width="1.6" fill="none" opacity=".7"/><path d="M114 108 Q122 90 140 88" stroke="#f2b84b" stroke-width="1.4" fill="none" opacity=".6"/>';
    break}
  case 'sunset':{
    d+=lg(u+'a',[[0,'#2f2038'],[.45,'#c9643f'],[.75,'#f8b56a'],[1,'#ffd9a0']])+rg(u+'b',[[0,'#fff6e0'],[.4,'#ffd48a'],[1,'#ffb35c',0]]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><circle cx="200" cy="124" r="64" fill="url(#'+u+'b)" opacity=".8"/><circle cx="200" cy="124" r="19" fill="#fff3d2"/>';
    b+='<path d="M0 150 Q60 128 120 146 T300 140 V200 H0Z" fill="#2a1612"/><path d="M0 176 Q100 160 300 174 V200 H0Z" fill="#150b0a"/>';
    b+=person(112,172,58,'#0f0706')+person(134,173,64,'#0f0706')+person(123,174,32,'#0f0706')+'<path d="M117 150 L125 150 M130 150 L125 150" stroke="#0f0706" stroke-width="3"/>';
    break}
  case 'profile':{
    d+=lg(u+'a',[[0,'#f3d9ae'],[1,'#b87b49']])+lg(u+'b',[[0,'#fff3d8',.8],[1,'#fff3d8',0]],0,0,1,0);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><polygon points="0,0 70,0 150,200 0,200" fill="url(#'+u+'b)"/><path d="M0 0H300" stroke="none"/>';
    b+='<g fill="#1c100b"><circle cx="146" cy="52" r="15"/><circle cx="136" cy="40" r="9"/><rect x="140" y="62" width="11" height="16"/><path d="M122 200 Q112 140 124 88 Q136 74 154 78 Q172 84 172 108 Q214 112 210 150 Q206 184 190 200Z"/></g>';
    b+='<path d="M170 108 Q212 112 208 150" fill="none" stroke="#ffd9a0" stroke-width="1.6" opacity=".7"/><path d="M158 49 Q164 55 160 64" stroke="#ffd9a0" stroke-width="1.2" fill="none" opacity=".7"/>';
    b+='<path d="M170 132 Q190 128 194 146" fill="none" stroke="#e7c398" stroke-width="3" opacity=".5"/>';
    break}
  case 'rings':{
    d+=rg(u+'a',[[0,'#3a2a1a'],[1,'#0a0705']],.5,.45,.75)+rg(u+'b',[[0,'#fff'],[1,'#fff',0]]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/>';
    for(i=0;i<9;i++){x=r()*300;y=r()*90;b+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(8+r()*16).toFixed(0)+'" fill="#f2b84b" opacity="'+(.1+r()*.2).toFixed(2)+'"/>'}
    b+='<ellipse cx="150" cy="152" rx="96" ry="9" fill="#000" opacity=".5"/>';
    b+='<circle cx="128" cy="100" r="32" fill="none" stroke="#c9922d" stroke-width="8"/><circle cx="128" cy="100" r="32" fill="none" stroke="#ffe3a6" stroke-width="2" stroke-dasharray="40 160" transform="rotate(-70 128 100)"/>';
    b+='<circle cx="170" cy="104" r="28" fill="none" stroke="#e6b45a" stroke-width="7"/><circle cx="170" cy="104" r="28" fill="none" stroke="#fff3d2" stroke-width="2" stroke-dasharray="30 150" transform="rotate(-90 170 104)"/>';
    b+='<circle cx="150" cy="66" r="3" fill="url(#'+u+'b)"/><circle cx="118" cy="72" r="2" fill="url(#'+u+'b)"/>';
    break}
  case 'veil':{
    d+=lg(u+'a',[[0,'#f8ecd9'],[1,'#c9a478']])+rg(u+'b',[[0,'#fff'],[1,'#fff',0]],.3,.2,.6);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><rect width="300" height="200" fill="url(#'+u+'b)" opacity=".9"/>';
    b+=person(214,200,120,'#3a281c','opacity=".55"');
    for(i=0;i<7;i++){var yy=20+i*24;b+='<path d="M-10 '+yy+' C60 '+(yy-40+r()*30)+' 140 '+(yy+50-r()*30)+' 210 '+(yy-10)+' S300 '+(yy+30)+' 320 '+(yy-20)+'" fill="none" stroke="#fffaf0" stroke-width="'+(8+r()*18).toFixed(0)+'" opacity="'+(.18+r()*.2).toFixed(2)+'" stroke-linecap="round"/>'}
    break}
  case 'door':{
    d+=lg(u+'a',[[0,'#fff3d4'],[1,'#f2b84b']])+lg(u+'b',[[0,'#ffd88a',.55],[1,'#ffd88a',0]]);
    b+='<rect width="300" height="200" fill="#0b0806"/><rect x="0" y="0" width="300" height="200" fill="#16100b" opacity=".6"/>';
    b+='<polygon points="112,200 188,200 250,200 50,200" fill="none"/><polygon points="110,170 190,170 260,200 40,200" fill="url(#'+u+'b)"/>';
    b+='<path d="M108 170 V66 Q108 26 150 26 Q192 26 192 66 V170Z" fill="url(#'+u+'a)"/>'+person(150,170,84,'#0c0705')+'<path d="M120 168 Q150 160 180 168" stroke="#fff" stroke-width="0" fill="none"/>';
    b+='<path d="M108 170 V66 Q108 26 150 26 Q192 26 192 66 V170" fill="none" stroke="#2a1d12" stroke-width="5"/>';
    break}
  case 'rain':{
    d+=lg(u+'a',[[0,'#243040'],[1,'#0c1016']])+rg(u+'b',[[0,'#fff',.9],[1,'#fff',0]]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/>';
    for(i=0;i<14;i++){x=r()*300;y=20+r()*130;var q=10+r()*24;b+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+q.toFixed(0)+'" fill="'+(i%3?'#f2b84b':'#ff9a6a')+'" opacity="'+(.15+r()*.3).toFixed(2)+'"/>'}
    b+='<rect x="120" y="84" width="48" height="120" rx="22" fill="#0b0d12" opacity=".55"/><rect x="170" y="94" width="40" height="110" rx="18" fill="#0b0d12" opacity=".45"/>';
    for(i=0;i<46;i++){x=r()*300;y=r()*200;var s=1.4+r()*4.2;b+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+s.toFixed(1)+'" ry="'+(s*1.3).toFixed(1)+'" fill="#cfe0ff" opacity=".16"/><circle cx="'+(x-s*.3).toFixed(1)+'" cy="'+(y-s*.5).toFixed(1)+'" r="'+(s*.28).toFixed(1)+'" fill="#fff" opacity=".7"/>'}
    break}
  case 'field':{
    d+=lg(u+'a',[[0,'#f6c98a'],[1,'#e9885a']])+lg(u+'b',[[0,'#c8902f'],[1,'#3d2a10']])+rg(u+'c',[[0,'#fff3d2'],[1,'#ffd48a',0]]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><circle cx="70" cy="118" r="60" fill="url(#'+u+'c)" opacity=".9"/><rect y="124" width="300" height="76" fill="url(#'+u+'b)"/>';
    for(i=0;i<110;i++){x=r()*300;y=124+r()*76;var hh=8+(y-124)*.35;b+='<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+' q'+((r()-.5)*5).toFixed(1)+' '+(-hh*.6).toFixed(1)+' '+((r()-.3)*6).toFixed(1)+' '+(-hh).toFixed(1)+'" stroke="#f7cd6a" stroke-width="'+(.5+(y-124)/60).toFixed(2)+'" fill="none" opacity=".7"/>'}
    b+=person(176,172,46,'#1a0f08','transform="rotate(-8 176 172)"')+'<path d="M166 142 L150 134 M186 142 L202 134" stroke="#1a0f08" stroke-width="3" stroke-linecap="round"/>';
    break}
  case 'dance':{
    d+=lg(u+'a',[[0,'#ffe2a8',.55],[1,'#ffe2a8',0]])+rg(u+'b',[[0,'#d99a3e',.5],[1,'#d99a3e',0]]);
    b+='<rect width="300" height="200" fill="#0a0705"/><polygon points="140,0 160,0 250,200 50,200" fill="url(#'+u+'a)"/><ellipse cx="150" cy="190" rx="100" ry="16" fill="url(#'+u+'b)"/>';
    for(i=0;i<10;i++){b+='<circle cx="'+(r()*300).toFixed(0)+'" cy="'+(r()*70).toFixed(0)+'" r="'+(3+r()*6).toFixed(0)+'" fill="#f2b84b" opacity="'+(.2+r()*.3).toFixed(2)+'"/>'}
    b+=person(136,190,100,'#0a0604','transform="rotate(7 136 190)"')+person(166,190,92,'#120a06','transform="rotate(-8 166 190)"')+'<path d="M146 112 Q156 104 164 112" stroke="#ffd59a" stroke-width="2" fill="none" opacity=".7"/>';
    break}
  case 'portrait':{
    d+=rg(u+'a',[[0,'#3c2a1a'],[1,'#080504']],.25,.4,.9)+lg(u+'b',[[0,'#ffd88a'],[1,'#f2b84b',0]],0,0,0,1);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><circle cx="215" cy="70" r="56" fill="#f2b84b" opacity=".08"/>';
    b+='<path d="M92 200 Q96 150 150 142 Q204 150 208 200Z" fill="#0b0705"/><rect x="141" y="112" width="18" height="34" fill="#0b0705"/><ellipse cx="150" cy="84" rx="29" ry="35" fill="#0c0705"/><path d="M118 70 Q124 42 156 46 Q180 52 180 80" fill="#0a0604"/>';
    b+='<path d="M178 64 Q184 90 168 114" stroke="url(#'+u+'b)" stroke-width="3" fill="none"/><path d="M196 164 Q204 156 208 200" stroke="#ffd88a" stroke-width="2" fill="none" opacity=".6"/>';
    break}
  case 'shoulders':{
    d+=lg(u+'a',[[0,'#25424f'],[.6,'#d28d5f'],[1,'#f7c88a']]);
    b+='<rect width="300" height="200" fill="url(#'+u+'a)"/><circle cx="60" cy="138" r="26" fill="#ffe3a6" opacity=".7"/><path d="M0 170 Q120 150 300 168 V200 H0Z" fill="#1d120e"/>';
    b+=person(150,192,118,'#0d0706')+person(150,92,50,'#0d0706')+'<path d="M137 100 L128 150 M163 100 L172 150" stroke="#0d0706" stroke-width="4" stroke-linecap="round"/>';
    break}
  }
  var grain='<filter id="'+u+'n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="'+seed+'"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .45  0 0 0 1.1 -.2"/></filter>'+rg(u+'v',[[.55,'#000',0],[1,'#000',.5]],.5,.5,.75);
  if(PHOTOS[type]){b='<rect width="300" height="200" fill="#1a110a"/><image href="img/'+type+'.jpg" width="300" height="200" preserveAspectRatio="'+(o.pa||'xMidYMid slice')+'" decoding="async"/>'}
  return '<svg viewBox="0 0 300 200" preserveAspectRatio="'+(o.pa||'xMidYMid slice')+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(o.alt||'Fotografia ilustrativa')+'"><defs>'+d+grain+'</defs>'+b+'<rect width="300" height="200" fill="url(#'+u+'v)"/><rect width="300" height="200" filter="url(#'+u+'n)" opacity=".2"/></svg>';
}

/* ============ DADOS ============ */
var FR=[
 {t:'window',s:1,n:'A calma antes do sim',c:'Casamento',e:'f/1.8 · 1/250 · ISO 400',h:'Faltavam quarenta minutos para a cerimônia. A Marina pediu silêncio e ficou olhando a janela. Fiz um único clique e guardei o resto da conversa comigo.',fav:1},
 {t:'bokeh',s:2,n:'Beijo entre luzes',c:'Casamento',e:'f/1.4 · 1/160 · ISO 800',h:'O varal de luzes do quintal virou uma constelação. Eles nem perceberam que eu estava ali, e foi exatamente por isso que deu certo.'},
 {t:'sunset',s:3,n:'A hora dourada dos Andrade',c:'Família',e:'f/2.8 · 1/500 · ISO 100',h:'O Davi, de quatro anos, só topou posar se pudesse segurar a mão do pai e a da mãe ao mesmo tempo. A gente ficou assim por exatos nove segundos.',fav:1},
 {t:'profile',s:4,n:'Trinta e oito semanas',c:'Ensaio',e:'f/2.0 · 1/200 · ISO 200',h:'A Aline estava com medo de não se achar bonita. Pedi que ela só encostasse na janela e respirasse. A foto veio na terceira respiração.'},
 {t:'rings',s:5,n:'As alianças, antes do cartório',c:'Casamento',e:'f/4 · 1/125 · ISO 400',h:'O noivo escondeu as alianças no bolso do paletó e depois as procurou por dois minutos. Esse nervosismo virou o meu detalhe favorito do dia.',crop:1},
 {t:'veil',s:6,n:'O véu e o vento',c:'Casamento',e:'f/2.2 · 1/800 · ISO 100',h:'Uma rajada inesperada levantou o véu bem na hora da saída. A noiva riu alto, e é essa risada que eu ouço quando olho a imagem.'},
 {t:'door',s:7,n:'Porta aberta',c:'Ensaio',e:'f/2.8 · 1/100 · ISO 640',h:'Um corredor escuro, uma porta aberta no fim. Pedi à Lívia que andasse devagar até a luz. Ela disse que parecia um recomeço. Eu concordei.'},
 {t:'rain',s:8,n:'Chuva no dia do pedido',c:'Ensaio',e:'f/1.8 · 1/60 · ISO 1600',h:'Choveu forte e o plano de fotografar na praça foi para o brejo. Ficamos dentro do carro, e o vidro molhado deu a melhor imagem do ensaio.'},
 {t:'field',s:9,n:'Corrida no trigal',c:'Família',e:'f/3.2 · 1/1000 · ISO 160',h:'Eu disse “corre até aquela árvore”. A Alice correu para o lado oposto, rindo. Segui a Alice. Foi a melhor decisão da tarde.',crop:1},
 {t:'dance',s:10,n:'Primeira dança',c:'Casamento',e:'f/1.4 · 1/125 · ISO 3200',h:'A música acabou e eles continuaram dançando em silêncio por mais um minuto. Baixei a câmera, olhei, e depois levantei de novo. Essa é a foto.',fav:1},
 {t:'portrait',s:11,n:'Retrato sem pose',c:'Ensaio',e:'f/1.8 · 1/320 · ISO 250',h:'O Henrique odeia tirar foto. Perguntei do cachorro dele. Ele sorriu, olhou para o lado, e a luz da tarde fez o resto.'},
 {t:'shoulders',s:12,n:'Nos ombros do pai',c:'Família',e:'f/2.5 · 1/640 · ISO 100',h:'Depois de uma hora de caminhada, a Bia cansou. O pai a levantou nos ombros sem dizer nada. Eu só precisei estar no lugar certo.'}
];
var ENS=[
 {t:'sunset',s:21,n:'Entardecer em Santa Teresa',c:'Casamento ao ar livre',e:'f/2.8 · 1/500',p:'Cerimônia ao pôr do sol, 80 convidados e um cachorro que roubou a cena.'},
 {t:'profile',s:22,n:'Luz de janela, 38 semanas',c:'Ensaio gestante',e:'f/2.0 · 1/200',p:'Manhã calma em casa. Sem cenário, só luz, silêncio e muita ansiedade boa.'},
 {t:'field',s:23,n:'Domingo no trigal',c:'Ensaio de família',e:'f/3.2 · 1/1000',p:'Três gerações, uma criança que não parava quieta e a melhor luz do ano.'},
 {t:'door',s:24,n:'A porta da fazenda',c:'Noivos na serra',e:'f/2.8 · 1/100',p:'Elopement para quatro pessoas. Votos lidos em voz baixa, no corredor de pedra.'},
 {t:'portrait',s:25,n:'Retrato sem pose',c:'Ensaio autoral',e:'f/1.8 · 1/320',p:'Para quem odeia tirar foto. Uma hora de conversa, três cliques que valem.'}
];
var QUOTES=[
 {q:'Ele fotografou nosso casamento como quem faz parte da família. Choramos revendo cada foto.',n:'Gabriela & Pedro',k:'Casamento',t:'window',s:31},
 {q:'Minhas fotos de gestante ficaram lindas e naturais. Me senti confiante o tempo todo.',n:'Aline C.',k:'Ensaio gestante',t:'profile',s:32},
 {q:'Ele fez nossos filhos sorrirem de verdade. Impossível não amar o resultado.',n:'Família Andrade',k:'Ensaio de família',t:'sunset',s:33}
];

/* ============ HERO / PRINCÍPIOS / GRADE / TIRA / CARTAS ============ */
$('#heropic').innerHTML=scene('window',7,{px:MOB()?150:222,alt:'Noiva diante de uma janela com luz entrando'});
var pz=$('#prframe');
function setPr(t,label,num){var old=pz.querySelector('svg');var n=document.createElement('div');n.innerHTML=scene(t,{window:1,door:7,veil:6,rings:5}[t]||2,{alt:label});var sv=n.firstChild;sv.classList.add('out');pz.appendChild(sv);requestAnimationFrame(function(){requestAnimationFrame(function(){sv.classList.remove('out');if(old){old.classList.add('out');setTimeout(function(){old.remove()},800)}})});$('#prlab').innerHTML='<span>'+num+'</span> '+label}
pz.innerHTML=scene('window',1,{alt:'Noiva na janela'});

var grid=$('#grid');
FR.forEach(function(f,i){
  var no=('0'+(i+1)).slice(-2);
  var mk='';
  if(f.fav)mk='<span class="mk"><svg viewBox="0 0 100 70" preserveAspectRatio="none"><ellipse pathLength="1" cx="50" cy="35" rx="48" ry="32" transform="rotate(-3 50 35)"/></svg><span class="star">★ ÁLBUM</span></span>';
  if(f.crop)mk='<span class="mk"><svg viewBox="0 0 100 70" preserveAspectRatio="none"><path pathLength="1" d="M8 22 V6 H24 M76 6 H92 V22 M92 48 V64 H76 M24 64 H8 V48"/></svg></span>';
  var b=document.createElement('button');b.type='button';b.className='frame';b.dataset.i=i;b.dataset.c=f.c;b.setAttribute('aria-label','Abrir quadro '+no+': '+f.n);
  b.innerHTML='<span class="pic">'+scene(f.t,f.s,{alt:f.n})+'</span>'+mk+'<span class="edge"><b>▸ '+no+'</b><span>'+no+'A</span><span>'+f.e.split(' · ')[0]+'</span></span>';
  grid.appendChild(b);
});

var track=$('#track');
ENS.forEach(function(f,i){
  var d=document.createElement('div');d.className='sp sh';
  d.innerHTML='<div class="sh-pic"><span class="sh-n">N.º 0'+(i+1)+' ▸</span>'+scene(f.t,f.s,{alt:f.n})+'</div><div class="sh-info"><div><h3>'+f.n+'</h3><p>'+f.c+'. '+f.p+'</p></div><small>'+f.e+'</small></div>';
  track.appendChild(d);
});
var endp=document.createElement('div');endp.className='sp sp-intro';endp.innerHTML='<h2 class="h2">O próximo quadro <em>é o seu.</em></h2><a class="btn" href="#reservar" data-go="#reservar">Reservar minha data</a>';track.appendChild(endp);

var qsel=$('#cqsel'),qi=0,qtimer;
QUOTES.forEach(function(q,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<span class="pic">'+scene(q.t,q.s,{alt:q.n})+'</span><small>'+q.n+'</small>';b.addEventListener('click',function(){setQ(i,true)});qsel.appendChild(b)});
function setQ(i,user){
  qi=i;var m=$('#cqmain');
  var apply=function(){$('#cqt').textContent=QUOTES[i].q;$('#cqn').textContent=QUOTES[i].n;$('#cqk').textContent=QUOTES[i].k;$$('button',qsel).forEach(function(b,j){b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});m.classList.remove('sw')};
  if(!$('#cqt').textContent){apply();return}
  m.classList.add('sw');setTimeout(apply,350);
  if(user){clearInterval(qtimer);qtimer=setInterval(function(){setQ((qi+1)%QUOTES.length)},9000)}
}
setQ(0);qtimer=setInterval(function(){if(!document.hidden)setQ((qi+1)%QUOTES.length)},8000);

/* ============ NAVEGAÇÃO (funciona mesmo sem GSAP) ============ */
var lenis=null,hdr=$('#hdr'),menu=$('#menu'),burger=$('#burger'),pinsY={};
function goTo(sel){
  var el=$(sel);if(!el)return;
  var y=sel==='#topo'?0:(pinsY[sel]!=null?pinsY[sel]:el.getBoundingClientRect().top+window.scrollY);
  if(sel==='#folha'||sel==='#processo'||sel==='#cartas'||sel==='#duvidas'||sel==='#reservar'||sel==='#manifesto')y+=0;
  if(lenis)lenis.scrollTo(y,{duration:1.6,easing:function(t){return 1-Math.pow(1-t,4)},force:true});
  else window.scrollTo({top:y,behavior:RM?'auto':'smooth'});
}
function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');menu.setAttribute('aria-hidden',!o);if(lenis){o?lenis.stop():lenis.start()}document.documentElement.style.overflow=(!lenis&&o)?'hidden':''}
burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-go]');if(!a)return;
  e.preventDefault();var wasOpen=menu.classList.contains('open');if(wasOpen)setMenu(false);
  var sel=a.getAttribute('data-go');setTimeout(function(){goTo(sel)},wasOpen?60:0);
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open'))setMenu(false)});

/* ============ LIGHTBOX ============ */
var lb=$('#lb'),lbOn=false,lbList=[],lbPos=0,lbFrom=null;
function lbVisible(){return $$('.frame').filter(function(f){return !f.classList.contains('dim')}).map(function(f){return +f.dataset.i})}
function lbFill(i){
  var f=FR[i];$('#lbpic').innerHTML=scene(f.t,f.s,{alt:f.n,pa:'xMidYMid slice'});$('#lbno').textContent='Quadro '+('0'+(i+1)).slice(-2);$('#lbcat').textContent=f.c;$('#lbt').textContent=f.n;$('#lbh').textContent=f.h;$('#lbe').textContent=f.e+' · OLHAR 400';
}
function lbOpen(i,btn){
  lbList=lbVisible();lbPos=Math.max(0,lbList.indexOf(i));lbFrom=btn;lbFill(lbList[lbPos]);
  var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  lb.classList.add('open');lb.setAttribute('aria-hidden','false');lbOn=true;if(lenis)lenis.stop();else document.documentElement.style.overflow='hidden';
  if(window.gsap&&!RM)gsap.fromTo(lb,{clipPath:'circle(0px at '+cx+'px '+cy+'px)'},{clipPath:'circle(150% at '+cx+'px '+cy+'px)',duration:.9,ease:'power3.inOut'});else lb.style.clipPath='none';
  setTimeout(function(){$('#lbx').focus()},50);
}
function lbClose(){
  if(!lbOn)return;lbOn=false;var done=function(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');lb.style.clipPath='circle(0% at 50% 50%)';if(lenis)lenis.start();else document.documentElement.style.overflow='';if(lbFrom)lbFrom.focus({preventScroll:true})};
  if(window.gsap&&!RM){var r=lbFrom?lbFrom.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};gsap.to(lb,{clipPath:'circle(0px at '+(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px)',duration:.7,ease:'power3.inOut',onComplete:done})}else done();
}
function lbGo(d){
  lbPos=(lbPos+d+lbList.length)%lbList.length;var pic=$('#lbpic'),cap=$('.lb-cap');
  if(window.gsap&&!RM){gsap.to([pic,cap],{opacity:0,x:-30*d,duration:.22,onComplete:function(){lbFill(lbList[lbPos]);gsap.fromTo([pic,cap],{opacity:0,x:30*d},{opacity:1,x:0,duration:.45,ease:'power3.out'})}})}else lbFill(lbList[lbPos]);
}
grid.addEventListener('click',function(e){var b=e.target.closest('.frame');if(b)lbOpen(+b.dataset.i,b)});
$('#lbx').addEventListener('click',lbClose);$('#lbp').addEventListener('click',function(){lbGo(-1)});$('#lbn').addEventListener('click',function(){lbGo(1)});
document.addEventListener('keydown',function(e){if(!lbOn)return;if(e.key==='Escape')lbClose();else if(e.key==='ArrowRight')lbGo(1);else if(e.key==='ArrowLeft')lbGo(-1);else if(e.key==='Tab'){var f=$$('button',lb);var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60)lbGo(dx<0?1:-1)},{passive:true});

/* filtros */
$$('.fl').forEach(function(b){b.addEventListener('click',function(){$$('.fl').forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;$$('.frame').forEach(function(fr){fr.classList.toggle('dim',f!=='all'&&fr.dataset.c!==f)})})});

/* FAQ: um aberto por vez */
$$('#faq details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)$$('#faq details').forEach(function(o){if(o!==d)o.open=false})})});

/* formulário -> WhatsApp */
$('#form').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,n=f.n.value.trim();
  if(!n){$('#fnote').textContent='Diga seu nome para eu saber com quem estou falando.';$('#fnote').style.color='#ffb199';f.n.focus();return}
  var msg='Olá! Sou '+n+'. Quero fotografar: '+f.t.value+(f.d.value.trim()?'. Data/período: '+f.d.value.trim():'')+'.';
  var url='https://wa.me/5500000000000?text='+encodeURIComponent(msg);
  var fl=document.createElement('div');fl.className='flash';document.body.appendChild(fl);
  if(window.gsap&&!RM)gsap.fromTo(fl,{opacity:.95},{opacity:0,duration:.6,ease:'power2.out',onComplete:function(){fl.remove()}});else fl.remove();
  $('#fnote').style.color='';$('#fnote').textContent='Clique feito. Abrindo o WhatsApp com a sua mensagem…';
  window.open(url,'_blank','noopener');
});

/* ============ FALLBACK SEM GSAP ============ */
if(!window.gsap||!window.ScrollTrigger){var it=$('#intro');if(it)it.remove();return}

/* ============ MOTOR ============ */
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!RM){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95,smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
}
var hero=$('#hero'),ring=$('#ring');

/* EXIF decorativo por seção */
function scramble(el,txt){
  if(RM){el.textContent=txt;return}
  var o={p:0},ch='0123456789/.';gsap.killTweensOf(o);
  gsap.to(o,{p:1,duration:.5,ease:'none',onUpdate:function(){var n=Math.floor(o.p*txt.length),s='';for(var i=0;i<txt.length;i++)s+=(i<n||!/[0-9]/.test(txt[i]))?txt[i]:ch[Math.floor(Math.random()*10)];el.textContent=o.p>=1?txt:s}});
}
function setExif(v,n){var p=v.split('|');scramble($('#ex-f'),p[0]);scramble($('#ex-s'),p[1]);scramble($('#ex-i'),p[2]);$('#railn').textContent=n}
var navMap={manifesto:'#manifesto',folha:'#folha',ensaios:'#ensaios',processo:'#processo',cartas:'#cartas'};
var curSec=null;
function pickSec(){var vh=innerHeight*.55,f=null;$$('[data-exif]').forEach(function(s){var el=s.parentElement.classList.contains('pin-spacer')?s.parentElement:s,r=el.getBoundingClientRect();if(r.top<=vh&&r.bottom>vh)f=s});
  if(f&&f!==curSec){curSec=f;setExif(f.dataset.exif,f.dataset.n);$$('.nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-go')==='#'+f.id)})}}
ScrollTrigger.create({start:0,end:'max',onUpdate:function(self){$('#railfill').style.height=(self.progress*100)+'%';pickSec()},onRefresh:pickSec});

/* íris entre seções */
var ringOwner=null;
function irisUpdate(sec){return function(self){
  var p=self.progress,vh=window.innerHeight,vw=window.innerWidth,maxR=Math.hypot(vw,vh)*.62;
  if(p>=1){sec.style.clipPath='';if(ringOwner===sec){ring.style.opacity=0;ringOwner=null}return}
  var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,r=e*maxR,top=sec.getBoundingClientRect().top,cy=vh/2-top;
  sec.style.clipPath='circle('+r.toFixed(1)+'px at 50% '+cy.toFixed(1)+'px)';
  if(p>0){ringOwner=sec;ring.style.width=ring.style.height=(r*2)+'px';ring.style.margin=(-r)+'px 0 0 '+(-r)+'px';ring.style.opacity=.55*Math.min(1,(1-p)*3)}else if(ringOwner===sec){ring.style.opacity=0;ringOwner=null}
}}
if(!RM){
  $$('.iris').forEach(function(sec){
    var fn=irisUpdate(sec);
    ScrollTrigger.create({trigger:sec,start:'top bottom',end:'top 8%',onUpdate:fn,onRefresh:fn});
    sec.style.clipPath='circle(0px at 50% 50%)';
  });
  ScrollTrigger.create({trigger:hero,start:'top top',end:'bottom top',pin:true,pinSpacing:false,refreshPriority:2});
  gsap.to('#heropic',{yPercent:8,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
}

/* intro: íris hexagonal abrindo */
(function(){
  var it=$('#intro'),hole=$('#ihole'),txt=$('#introtxt'),fl=$('#introf');
  function finish(){if(it&&it.parentNode)it.remove();ScrollTrigger.refresh()}
  if(RM){finish();return}
  var o={r:0,rot:0},stops=['f/16','f/11','f/8','f/5.6','f/4','f/2.8','f/1.8'];
  function draw(){var cx=innerWidth/2,cy=innerHeight/2,pts=[];for(var i=0;i<6;i++){var a=(o.rot+i*60)*Math.PI/180;pts.push((cx+o.r*Math.cos(a)).toFixed(1)+','+(cy+o.r*Math.sin(a)).toFixed(1))}hole.setAttribute('points',pts.join(' '))}
  draw();
  var big=Math.hypot(innerWidth,innerHeight)*.75,tl=gsap.timeline({onComplete:finish});
  tl.from(txt,{opacity:0,duration:.5},0)
    .to(o,{r:big,rot:60,duration:1.9,ease:'power3.inOut',onUpdate:draw},.55)
    .to({v:0},{v:6,duration:1.6,ease:'none',onUpdate:function(){fl.textContent=stops[Math.min(6,Math.round(this.targets()[0].v))]}},.4)
    .to(txt,{opacity:0,scale:1.15,duration:.7,ease:'power2.in'},.9)
    .from('.hero-in > *',{y:44,opacity:0,duration:1.1,stagger:.09,ease:'power3.out'},1.5)
    .from('.vf',{opacity:0,duration:1},1.5)
    .from('.hero-cap',{opacity:0,y:20,duration:1},2);
  setTimeout(finish,6500);
})();

/* relógio do visor */
var t0=Date.now();setInterval(function(){var s=Math.floor((Date.now()-t0)/1000);$('#hero-t').textContent='00:'+('0'+Math.floor(s/60)%60).slice(-2)+':'+('0'+s%60).slice(-2)},1000);

/* bokeh canvas 2D */
(function(){
  var cv=$('#bokeh'),cx=cv.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,1.5),dots=[],mx=0,my=0,vis=true,r=RND(5);
  function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  size();window.addEventListener('resize',size);
  var n=MOB()?12:22;for(var i=0;i<n;i++)dots.push({x:r(),y:r(),r:10+r()*38,a:.05+r()*.14,vx:(r()-.5)*.00005,vy:-.00003-r()*.00004,z:.3+r()*1.2,c:r()>.5?'255,196,96':'255,224,170'});
  function draw(){
    cx.clearRect(0,0,W,H);
    dots.forEach(function(d){d.x+=d.vx*16;d.y+=d.vy*16;if(d.y<-.1)d.y=1.1;if(d.x<-.1)d.x=1.1;if(d.x>1.1)d.x=-.1;
      var x=d.x*W+mx*d.z*30,y=d.y*H+my*d.z*20,g=cx.createRadialGradient(x,y,d.r*.2,x,y,d.r);
      g.addColorStop(0,'rgba('+d.c+','+d.a*.6+')');g.addColorStop(.85,'rgba('+d.c+','+d.a+')');g.addColorStop(1,'rgba('+d.c+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,d.r,0,6.283);cx.fill()});
  }
  if(RM){draw();return}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
  gsap.ticker.add(function(){if(vis)draw()});
  window.addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
})();

/* manifesto: palavras acendem + princípios */
(function(){
  var h=$('#mtext'),words=h.textContent.trim().split(/\s+/);h.innerHTML=words.map(function(w){return '<span class="w">'+w+'</span> '}).join('');h.classList.add('rw');
  var ws=$$('.w',h);
  if(RM)return;
  ScrollTrigger.create({trigger:h,start:'top 82%',end:'bottom 50%',onUpdate:function(s){var n=ws.length;ws.forEach(function(w,i){w.style.opacity=(.2+.8*clamp(s.progress*(n+6)-i,0,1)).toFixed(2)})}});
})();
var prCur=0;
function prSet(i){if(i===prCur)return;prCur=i;var li=$$('#prlist li');li.forEach(function(l,j){l.classList.toggle('on',j===i)});var h=li[i].querySelector('h3').textContent,num=('0'+(i+1)).slice(-2);setPr(li[i].dataset.t,h,num)}
$$('#prlist li').forEach(function(li,i){
  li.querySelector('button').addEventListener('click',function(){prSet(i)});li.addEventListener('mouseenter',function(){if(FINE)prSet(i)});
  ScrollTrigger.create({trigger:li,start:'top 58%',end:'bottom 58%',onToggle:function(s){if(s.isActive&&window.innerWidth>980)prSet(i)}});
});

/* folha de contato: revelação + lápis vermelho */
if(!RM){
  gsap.set('.frame .pic',{clipPath:'inset(0 0 100% 0)'});
  ScrollTrigger.batch('.frame',{start:'top 92%',once:true,onEnter:function(b){
    gsap.to(b.map(function(f){return $('.pic',f)}),{clipPath:'inset(0 0 0% 0)',duration:.9,stagger:.07,ease:'power3.out'});
    b.forEach(function(f,i){var m=$$('.mk path,.mk ellipse',f);if(m.length)gsap.to(m,{strokeDashoffset:0,duration:1,delay:.7+i*.07,ease:'power2.inOut'})});
  }});
}else{$$('.mk path,.mk ellipse').forEach(function(p){p.style.strokeDashoffset=0})}

/* tira de filme pinada */
var strip=$('#ensaios'),stn=$('#stn'),stbar=$('#stbar'),stTween=null,stST=null;
(function(){
  function dist(){return Math.max(0,track.scrollWidth-window.innerWidth)}
  if(RM){strip.style.height='auto';strip.style.overflowX='auto';return}
  stTween=gsap.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:strip,start:'top top',end:function(){return '+='+dist()},pin:true,refreshPriority:1,scrub:.7,anticipatePin:1,invalidateOnRefresh:true,
    onUpdate:function(s){stbar.style.width=(s.progress*100)+'%';stn.textContent=('0'+clamp(Math.round(s.progress*4)+1,1,5)).slice(-2)}}});
  stST=stTween.scrollTrigger;
})();

/* processo: diafragma */
(function(){
  var g=$('#apg'),R=100,v=[],i,html='';
  for(i=0;i<6;i++){var a=(i*60-90)*Math.PI/180;v.push([R*Math.cos(a),R*Math.sin(a)])}
  html+='<polygon points="'+v.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')+'" fill="url(#aphole)"/>';
  for(i=0;i<6;i++){var p0=v[(i+5)%6],p1=v[i],dx=p1[0]-p0[0],dy=p1[1]-p0[1];html+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+(p1[0]+dx*3).toFixed(1)+'" y2="'+(p1[1]+dy*3).toFixed(1)+'" stroke="#6b5640" stroke-width="1.6"/>'}
  g.innerHTML=html;gsap.set(g,{scale:.22,rotation:0,svgOrigin:'0 0'});
  var steps=$$('#steps li'),fEl=$('#apf');
  steps.forEach(function(li,idx){
    ScrollTrigger.create({trigger:li,start:'top 60%',end:'bottom 60%',onToggle:function(s){if(!s.isActive)return;steps.forEach(function(l){l.classList.toggle('on',l===li)});
      gsap.to(g,{scale:+li.dataset.s,rotation:idx*14,duration:RM?0:1.2,ease:'power3.out',svgOrigin:'0 0'});scramble(fEl,li.dataset.f)}});
  });
  steps[0].classList.add('on');
  $$('.tech b').forEach(function(b){var n=+b.dataset.n;ScrollTrigger.create({trigger:b,start:'top 90%',once:true,onEnter:function(){var o={v:0};gsap.to(o,{v:n,duration:RM?0:1.8,ease:'power2.out',onUpdate:function(){b.textContent=Math.round(o.v)}})}})});
})();

/* cursor mira de foco */
if(FINE){
  var cur=$('#cur'),lab=$('#curl'),qx=gsap.quickTo(cur,'x',{duration:.25,ease:'power3'}),qy=gsap.quickTo(cur,'y',{duration:.25,ease:'power3'}),idle;
  document.documentElement.classList.add('hascur');
  window.addEventListener('mousemove',function(e){cur.classList.add('show');qx(e.clientX);qy(e.clientY);cur.classList.remove('lock');clearTimeout(idle);idle=setTimeout(function(){cur.classList.add('lock')},650)},{passive:true});
  document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('a,button,summary,.frame,input,select,label');cur.classList.toggle('af',!!t);if(t)lab.textContent=t.classList&&t.classList.contains('frame')?'ABRIR':(t.matches('input,select,label')?'ESCREVER':'AF')});
  document.addEventListener('mouseleave',function(){cur.classList.remove('show')});
}

/* posições para âncoras (strip pinada) */
function calcPins(){pinsY={};if(stST)pinsY['#ensaios']=stST.start}
ScrollTrigger.addEventListener('refresh',calcPins);calcPins();
window.addEventListener('load',function(){ScrollTrigger.refresh()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
})();
