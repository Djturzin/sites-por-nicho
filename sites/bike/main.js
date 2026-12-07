(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)};
var BRL=function(n){return n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})};
var WA='5500000000000';

/* ---------- dados ---------- */
var TYPES=[
 {id:'urbana',name:'Urbana',desc:'Cidade, trabalho, padaria',price:2490,r:68,tire:7},
 {id:'speed',name:'Speed',desc:'Asfalto e velocidade',price:4890,r:64,tire:5},
 {id:'mtb',name:'Trilha',desc:'Terra, barro, pedra',price:3990,r:72,tire:11},
 {id:'eletrica',name:'Elétrica',desc:'Ladeira? Que ladeira?',price:8990,r:68,tire:8}
];
var SIZES=[{id:'P',s:.93,label:'148–165 cm'},{id:'M',s:1,label:'166–175 cm'},{id:'G',s:1.05,label:'176–185 cm'},{id:'GG',s:1.09,label:'186+ cm'}];
var COLORS=[
 {id:'#CFFF2E',name:'Limão Elétrico',add:0},{id:'#FF4D1C',name:'Pimenta',add:0},{id:'#1E7F86',name:'Maré',add:0},
 {id:'#5BB8F0',name:'Céu de Domingo',add:0},{id:'#FF8FB1',name:'Goiabada',add:0},{id:'#2B2D2A',name:'Asfalto Fosco',add:150}
];
var GROUPS=[
 {id:'role',name:'Rolê',desc:'7 marchas, freio a V. Faz o básico muito bem.',add:0,gears:3,disc:false},
 {id:'treino',name:'Treino',desc:'9 marchas, freio a disco mecânico.',add:1200,gears:5,disc:true},
 {id:'pro',name:'Pro',desc:'12 marchas, disco hidráulico.',add:3400,gears:7,disc:true,pro:true}
];
var ACCS=[
 {id:'paralama',name:'Paralamas',add:140},{id:'bagageiro',name:'Bagageiro',add:160},
 {id:'luz',name:'Farol + lanterna',add:120},{id:'cesta',name:'Cestinha',add:110},
 {id:'garrafa',name:'Garrafa + suporte',add:70},{id:'sino',name:'Campainha',add:35}
];
var st={type:'urbana',size:'M',color:0,group:0,acc:{},height:172};

/* ---------- renderizador SVG da bike ---------- */
function arc(cx,cy,r,a0,a1){
  var p=function(a){a=a*Math.PI/180;return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy-r*Math.sin(a)).toFixed(1)};
  return 'M'+p(a0)+' A'+r+' '+r+' 0 0 '+(a1>a0?0:1)+' '+p(a1);
}
function bike(c,o){
  o=o||{};
  var T=TYPES.filter(function(t){return t.id===c.type})[0],G=GROUPS[c.group],col=COLORS[c.color].id;
  var sz=SIZES.filter(function(z){return z.id===c.size})[0].s;
  var r=T.r,cy=330-r-2,R={x:130,y:cy},F={x:470,y:cy};
  var road=c.type==='speed',mtb=c.type==='mtb',eb=c.type==='eletrica';
  var BB={x:298,y:cy+8};
  var S={x:BB.x-(road?24:30),y:BB.y-(road?124:116)};
  var H1={x:F.x-(road?50:46),y:BB.y-(road?120:mtb?136:eb?132:128)};
  var H2={x:H1.x+(mtb?10:7),y:H1.y+26};
  var tw=eb?11:9;
  var dark='#10140F',acc=o.acc!==undefined?o.acc:c.acc;
  var fw=function(p){return '<path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="'+tw+'" stroke-linecap="round" stroke-linejoin="round"/>'};
  var line=function(a,b,w,cc){return '<path d="M'+a.x+' '+a.y+' L'+b.x+' '+b.y+'" fill="none" stroke="'+(cc||dark)+'" stroke-width="'+w+'" stroke-linecap="round"/>'};
  var out='<svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">';
  out+='<ellipse cx="300" cy="334" rx="230" ry="7" fill="rgba(16,20,15,.18)"/>';
  out+='<g transform="translate(300 332) scale('+sz+') translate(-300 -332)">';
  [R,F].forEach(function(w){
    var tr=r-T.tire/2;
    out+='<circle cx="'+w.x+'" cy="'+w.y+'" r="'+tr+'" fill="none" stroke="'+dark+'" stroke-width="'+T.tire+'"/>';
    out+='<circle cx="'+w.x+'" cy="'+w.y+'" r="'+(r-T.tire-1)+'" fill="none" stroke="#9a978d" stroke-width="2"/>';
    out+='<g class="spin" style="transform-origin:'+w.x+'px '+w.y+'px">';
    for(var k=0;k<14;k++){var a=k*Math.PI/7;out+='<line x1="'+w.x+'" y1="'+w.y+'" x2="'+(w.x+(r-T.tire-1)*Math.cos(a)).toFixed(1)+'" y2="'+(w.y+(r-T.tire-1)*Math.sin(a)).toFixed(1)+'" stroke="#8b887e" stroke-width="1"/>'}
    if(G.disc)out+='<circle cx="'+w.x+'" cy="'+w.y+'" r="14" fill="none" stroke="#6d6a62" stroke-width="3" stroke-dasharray="3 3"/>';
    out+='<circle cx="'+w.x+'" cy="'+w.y+'" r="6" fill="'+dark+'"/></g>';
  });
  for(var g=0;g<G.gears;g++)out+='<circle cx="'+R.x+'" cy="'+R.y+'" r="'+(7+g*1.9)+'" fill="none" stroke="'+(G.pro?'#c8a64a':'#6d6a62')+'" stroke-width="1.4"/>';
  if(acc.paralama){
    out+='<path d="'+arc(R.x,R.y,r+7,172,36)+'" fill="none" stroke="'+dark+'" stroke-width="5" stroke-linecap="round"/>';
    out+='<path d="'+arc(F.x,F.y,r+7,150,12)+'" fill="none" stroke="'+dark+'" stroke-width="5" stroke-linecap="round"/>';
  }
  if(acc.bagageiro){
    var ry=R.y-r-12;
    out+='<path d="M'+(R.x-36)+' '+ry+' L'+(R.x+30)+' '+ry+' M'+(R.x-30)+' '+ry+' L'+R.x+' '+R.y+' M'+(R.x+22)+' '+ry+' L'+(S.x+2)+' '+(S.y+30)+'" fill="none" stroke="'+dark+'" stroke-width="4" stroke-linecap="round"/>';
    out+='<rect x="'+(R.x-40)+'" y="'+(ry-7)+'" width="76" height="7" rx="3" fill="'+dark+'"/>';
  }
  out+='<path d="M'+BB.x+' '+(BB.y-21)+' L'+R.x+' '+(R.y-9)+' M'+BB.x+' '+(BB.y+21)+' L'+R.x+' '+(R.y+10)+'" stroke="#55524a" stroke-width="2.5" fill="none"/>';
  var rs={x:S.x+3,y:S.y+26};
  out+=fw('M'+R.x+' '+R.y+' L'+BB.x+' '+BB.y)+fw('M'+R.x+' '+R.y+' L'+rs.x+' '+rs.y);
  out+=fw('M'+BB.x+' '+BB.y+' L'+S.x+' '+S.y+' L'+H1.x+' '+H1.y+' L'+H2.x+' '+H2.y+' L'+BB.x+' '+BB.y);
  if(mtb){
    out+='<path d="M'+H2.x+' '+H2.y+' L'+(H2.x+14)+' '+(H2.y+36)+'" stroke="'+col+'" stroke-width="12" stroke-linecap="round"/>';
    out+='<path d="M'+(H2.x+14)+' '+(H2.y+36)+' L'+F.x+' '+F.y+'" stroke="#6d6a62" stroke-width="8" stroke-linecap="round"/>';
  }else out+=fw('M'+H2.x+' '+H2.y+' L'+F.x+' '+F.y);
  if(eb){
    var bx=(BB.x+H2.x)/2,by=(BB.y+H2.y)/2,ang=Math.atan2(H2.y-BB.y,H2.x-BB.x)*180/Math.PI;
    out+='<g transform="translate('+bx+' '+by+') rotate('+ang+')"><rect x="-38" y="-9" width="76" height="18" rx="9" fill="'+dark+'"/><rect x="-30" y="-3" width="40" height="6" rx="3" fill="#CFFF2E"/></g>';
    out+='<circle cx="'+BB.x+'" cy="'+BB.y+'" r="17" fill="'+dark+'"/><circle cx="'+BB.x+'" cy="'+BB.y+'" r="6" fill="#CFFF2E"/>';
  }
  out+='<g class="spin" style="transform-origin:'+BB.x+'px '+BB.y+'px"><circle cx="'+BB.x+'" cy="'+BB.y+'" r="'+(G.pro?22:19)+'" fill="none" stroke="'+(G.pro?'#c8a64a':'#6d6a62')+'" stroke-width="4"/><path d="M'+BB.x+' '+BB.y+' L'+BB.x+' '+(BB.y+34)+'" stroke="'+dark+'" stroke-width="6" stroke-linecap="round"/><rect x="'+(BB.x-9)+'" y="'+(BB.y+32)+'" width="18" height="6" rx="2" fill="'+dark+'"/></g>';
  out+='<path d="M'+(R.x-3)+' '+(R.y+6)+' l-6 24 l12 4 l5 -20z" fill="'+(G.pro?'#c8a64a':G.disc?'#5b7f8c':'#6d6a62')+'"/><circle cx="'+(R.x-6)+'" cy="'+(R.y+34)+'" r="4" fill="'+dark+'"/>';
  var post=26*(sz>1?1.1:1);
  var P={x:S.x-5,y:S.y-post};
  out+=line(S,P,5,'#6d6a62')+'<path d="M'+(P.x-17)+' '+(P.y-1)+' Q'+P.x+' '+(P.y-8)+' '+(P.x+16)+' '+(P.y-3)+' L'+(P.x+17)+' '+(P.y+3)+' Q'+P.x+' '+(P.y+3)+' '+(P.x-17)+' '+(P.y+5)+'z" fill="'+dark+'"/>';
  var Tp={x:H1.x-3,y:H1.y-(mtb?14:road?12:18)};
  out+=line(H1,Tp,6,'#6d6a62');
  if(road){
    out+='<path d="M'+(Tp.x-4)+' '+Tp.y+' L'+(Tp.x+22)+' '+Tp.y+' Q'+(Tp.x+38)+' '+Tp.y+' '+(Tp.x+38)+' '+(Tp.y+16)+' Q'+(Tp.x+38)+' '+(Tp.y+32)+' '+(Tp.x+16)+' '+(Tp.y+34)+'" fill="none" stroke="'+dark+'" stroke-width="5" stroke-linecap="round"/>';
  }else if(mtb){
    out+='<path d="M'+(Tp.x-24)+' '+(Tp.y+2)+' L'+(Tp.x+26)+' '+(Tp.y-2)+'" stroke="'+dark+'" stroke-width="6" stroke-linecap="round"/><path d="M'+(Tp.x+8)+' '+(Tp.y)+' l22 6" stroke="#6d6a62" stroke-width="3" stroke-linecap="round"/>';
  }else{
    out+='<path d="M'+(Tp.x+22)+' '+(Tp.y-6)+' Q'+(Tp.x+2)+' '+(Tp.y-12)+' '+(Tp.x-16)+' '+(Tp.y+6)+'" fill="none" stroke="'+dark+'" stroke-width="6" stroke-linecap="round"/>';
  }
  if(acc.sino)out+='<circle cx="'+(Tp.x+(road?4:0))+'" cy="'+(Tp.y-9)+'" r="7" fill="#c8a64a" stroke="'+dark+'" stroke-width="2"/>';
  if(acc.cesta){
    var cx0=Tp.x+14,cy0=Tp.y-4;
    out+='<path d="M'+(cx0+2)+' '+(cy0-6)+' L'+(cx0+52)+' '+(cy0-6)+' L'+(cx0+44)+' '+(cy0+30)+' L'+(cx0+10)+' '+(cy0+30)+'z" fill="#d9b779" stroke="'+dark+'" stroke-width="3"/>';
    for(var q=1;q<4;q++)out+='<line x1="'+(cx0+2+q*12.5)+'" y1="'+(cy0-6)+'" x2="'+(cx0+10+q*8.5)+'" y2="'+(cy0+30)+'" stroke="'+dark+'" stroke-width="1.6" opacity=".6"/>';
  }
  if(acc.luz){
    out+='<rect x="'+(H1.x+8)+'" y="'+(H1.y+2)+'" width="14" height="10" rx="4" fill="#fff" stroke="'+dark+'" stroke-width="2.5"/><path d="M'+(H1.x+24)+' '+(H1.y+7)+' l16 -5 v10z" fill="rgba(255,236,120,.7)"/>';
    out+='<rect x="'+(R.x-6)+'" y="'+(R.y-r+6)+'" width="9" height="16" rx="3" fill="#ff2a2a" stroke="'+dark+'" stroke-width="2"/>';
  }
  if(acc.garrafa){
    var gx=BB.x+(H2.x-BB.x)*.34,gy=BB.y+(H2.y-BB.y)*.34;
    out+='<g transform="translate('+(gx-6)+' '+(gy-30)+')"><rect width="13" height="28" rx="5" fill="#CFFF2E" stroke="'+dark+'" stroke-width="2.5"/><rect x="3" y="-5" width="7" height="6" rx="2" fill="'+dark+'"/></g>';
  }
  out+='</g></svg>';
  return out;
}

/* ---------- hero ---------- */
var heroBike=$('#heroBike');
heroBike.innerHTML=bike({type:'urbana',size:'M',color:1,group:1,acc:{}},{acc:{luz:1,sino:1}});

/* ---------- cards empilhados ---------- */
var CARDS=[
 {t:'urbana',n:'01',h:'Urbana',d:'Postura confortável, pneu que perdoa buraco e espaço pra cesta, bagageiro e paralama. A bike que vira rotina.',chips:['Ótima p/ 5 a 20 km','Quadro leve','Pronta pra acessórios']},
 {t:'speed',n:'02',h:'Speed',d:'Guidão curvo, pneu fino, pedalada que quer ir. Para quem acorda cedo pra ver o sol nascer no asfalto vazio.',chips:['Pneu 700c fino','Posição aerodinâmica','Até 12 marchas']},
 {t:'mtb',n:'03',h:'Trilha',d:'Garfo com suspensão, pneu gordo e freio a disco. Lama é só um detalhe do caminho.',chips:['Suspensão dianteira','Pneu 2.2"','Freio a disco']},
 {t:'eletrica',n:'04',h:'Elétrica',d:'Motor no pedivela e bateria no quadro. Você pedala, ela ajuda: subida, vento contra e camisa social seca.',chips:['Autonomia ~60 km','Motor de 250 W','Recarga em 4 h (fictício)']}
];
var stack=$('#stack');
stack.innerHTML=CARDS.map(function(c,i){
  var T=TYPES.filter(function(t){return t.id===c.t})[0];
  var col=[2,0,4,1][i];
  return '<article class="card c'+i+'" style="--i:'+i+'"><div><div class="num" aria-hidden="true">'+c.n+'</div><h3>'+c.h+'</h3><p class="desc">'+c.d+'</p><ul class="chips">'+c.chips.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><p class="from">A partir de '+BRL(T.price)+'</p><button type="button" class="btn" data-pick="'+c.t+'">Montar essa</button></div><div class="art">'+bike({type:c.t,size:'M',color:col,group:1,acc:{}},{acc:{}})+'</div></article>';
}).join('');

/* ---------- configurador ---------- */
function mkOpt(o){return '<button type="button" class="opt'+(o.cls?' '+o.cls:'')+'" aria-pressed="'+!!o.on+'" data-k="'+o.k+'" data-v="'+o.v+'">'+o.html+'</button>'}
function recSize(h){return h<=165?'P':h<=175?'M':h<=185?'G':'GG'}
function build(){
  $('#optType').innerHTML=TYPES.map(function(t){return mkOpt({k:'type',v:t.id,on:st.type===t.id,html:'<strong>'+t.name+'</strong><span>'+t.desc+'</span><span class="pr">'+BRL(t.price)+'</span>'})}).join('');
  $('#optSize').className='opts opts-4 sizes';
  $('#optSize').innerHTML=SIZES.map(function(z){return mkOpt({k:'size',v:z.id,cls:'sz'+(recSize(st.height)===z.id?' rec':''),on:st.size===z.id,html:'<strong>'+z.id+'</strong><span>'+z.label+'</span>'})}).join('');
  $('#optColor').innerHTML=COLORS.map(function(c,i){return '<button type="button" class="sw" style="background:'+c.id+'" aria-label="'+c.name+(c.add?' (+ '+BRL(c.add)+')':'')+'" aria-pressed="'+(st.color===i)+'" data-k="color" data-v="'+i+'"></button>'}).join('');
  $('#optGroup').innerHTML=GROUPS.map(function(g,i){return mkOpt({k:'group',v:i,on:st.group===i,html:'<strong>'+g.name+'</strong><span>'+g.desc+'</span><span class="pr">'+(g.add?'+ '+BRL(g.add):'incluso')+'</span>'})}).join('');
  $('#optAcc').innerHTML=ACCS.map(function(a){return '<div class="acc"><input type="checkbox" id="a-'+a.id+'" data-acc="'+a.id+'"'+(st.acc[a.id]?' checked':'')+'><label for="a-'+a.id+'">'+a.name+'<small>+ '+BRL(a.add)+'</small></label></div>'}).join('');
}
var totObj={v:0};
function total(){
  var T=TYPES.filter(function(t){return t.id===st.type})[0];
  var t=T.price+GROUPS[st.group].add+COLORS[st.color].add;
  ACCS.forEach(function(a){if(st.acc[a.id])t+=a.add});
  return t;
}
function update(anim){
  var T=TYPES.filter(function(t){return t.id===st.type})[0];
  var box=$('#stageBike');box.innerHTML=bike(st);
  $('#blob').style.background=COLORS[st.color].id;
  $('#stageLabel').textContent=T.name+' · Quadro '+st.size+' · '+GROUPS[st.group].name;
  $('#colorName').textContent='Cor: '+COLORS[st.color].name+(COLORS[st.color].add?' (+ '+BRL(COLORS[st.color].add)+')':'');
  var sel=ACCS.filter(function(a){return st.acc[a.id]});
  var tt=total();
  var li=[['Bike '+T.name,BRL(T.price)],['Grupo '+GROUPS[st.group].name,GROUPS[st.group].add?'+ '+BRL(GROUPS[st.group].add):'incluso']];
  if(COLORS[st.color].add)li.push(['Cor '+COLORS[st.color].name,'+ '+BRL(COLORS[st.color].add)]);
  sel.forEach(function(a){li.push([a.name,'+ '+BRL(a.add)])});
  $('#breakdown').innerHTML=li.map(function(x){return '<li><span>'+x[0]+'</span><span>'+x[1]+'</span></li>'}).join('');
  $('#parcel').textContent='ou 10x de '+BRL(Math.round(tt/10))+' sem juros';
  if(window.gsap&&!RM){gsap.killTweensOf(totObj);gsap.to(totObj,{v:tt,duration:.6,ease:'power2.out',onUpdate:function(){$('#total').textContent=BRL(Math.round(totObj.v))}})}
  else{$('#total').textContent=BRL(tt);totObj.v=tt}
  if(anim&&window.gsap&&!RM){
    gsap.fromTo(box,{x:-26,opacity:.2},{x:0,opacity:1,duration:.5,ease:'power3.out'});
    gsap.fromTo('#blob',{scale:.85},{scale:1,duration:.7,ease:'back.out(2)'});
  }
  var msg='Oi, Tranco! Quero montar uma bike:\n• Tipo: '+T.name+'\n• Quadro: '+st.size+' (altura '+st.height+' cm)\n• Cor: '+COLORS[st.color].name+'\n• Grupo: '+GROUPS[st.group].name+'\n• Acessórios: '+(sel.length?sel.map(function(a){return a.name}).join(', '):'nenhum')+'\n• Total estimado: '+BRL(tt)+'\nPodem me confirmar disponibilidade? (site demonstrativo)';
  $('#waCfg').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
}
function setSize(auto){
  var rec=recSize(st.height);
  $('#heightOut').textContent=st.height+' cm';
  var nm=SIZES.filter(function(z){return z.id===rec})[0];
  $('#sizeHint').textContent='Pela sua altura, o quadro '+rec+' ('+nm.label+') é o ideal. Em dúvida entre dois? A gente testa na loja.';
  if(auto)st.size=rec;
}
build();setSize(true);update(false);
$('#height').addEventListener('input',function(e){st.height=+e.target.value;setSize(true);build();update(false)});
$('.cfg-panel').addEventListener('click',function(e){
  var b=e.target.closest('[data-k]');if(!b)return;
  var k=b.dataset.k,v=b.dataset.v;
  st[k]=(k==='color'||k==='group')?+v:v;
  build();update(true);
  var f=$('[data-k="'+k+'"][aria-pressed="true"]');if(f)f.focus({preventScroll:true});
});
$('#optAcc').addEventListener('change',function(e){var id=e.target.dataset.acc;if(!id)return;st.acc[id]=e.target.checked;update(true)});
stack.addEventListener('click',function(e){
  var b=e.target.closest('[data-pick]');if(!b)return;
  st.type=b.dataset.pick;build();update(true);goTo('#montar');
});

/* ---------- oficina ---------- */
var SVCS=[
 {id:'basica',name:'Revisão básica',d:'Freios, câmbio, pressão e lubrificação',p:120},
 {id:'completa',name:'Revisão completa',d:'Desmonta, limpa, regula e testa na rua',p:290},
 {id:'regula',name:'Regulagem rápida',d:'Câmbio e freio, enquanto você toma um café',p:80},
 {id:'susp',name:'Suspensão ou freio hidráulico',d:'Sangria, retentores e óleo novo',p:190}
];
var DOW=['dom','seg','ter','qua','qui','sex','sáb'],MON=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var days=[],d0=new Date();
for(var i=1;days.length<7;i++){days.push(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+i))}
var HOURS=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
var sc={svc:0,day:days.findIndex(function(d){return d.getDay()!==0}),slot:null};
function taken(di,hi){return ((days[di].getDate()*7+hi*5+di*3)%5)===0}
function schedBuild(){
  $('#svcList').innerHTML=SVCS.map(function(s,i){return '<button type="button" class="opt" aria-pressed="'+(sc.svc===i)+'" data-sk="svc" data-v="'+i+'"><span class="t"><strong>'+s.name+'</strong><span>'+s.d+'</span></span><span class="pr">'+BRL(s.p)+'</span></button>'}).join('');
  $('#dayList').innerHTML=days.map(function(d,i){var closed=d.getDay()===0;return '<button type="button" class="day" aria-pressed="'+(sc.day===i)+'" '+(closed?'disabled aria-label="'+DOW[d.getDay()]+' '+d.getDate()+', fechado"':'aria-label="'+DOW[d.getDay()]+', '+d.getDate()+' de '+MON[d.getMonth()]+'"')+' data-sk="day" data-v="'+i+'"><small>'+DOW[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+MON[d.getMonth()]+'</small></button>'}).join('');
  var sat=days[sc.day].getDay()===6;
  $('#slotList').innerHTML=HOURS.map(function(h,i){var off=taken(sc.day,i)||(sat&&i>3);return '<button type="button" class="slot" aria-pressed="'+(sc.slot===i)+'" '+(off?'disabled':'')+' data-sk="slot" data-v="'+i+'">'+h+'</button>'}).join('');
}
function schedSum(){
  var s=SVCS[sc.svc],d=days[sc.day],nome=$('#nome').value.trim();
  var ok=sc.slot!==null;
  var dt=DOW[d.getDay()]+', '+d.getDate()+' de '+MON[d.getMonth()];
  $('#sSum').textContent=s.name+' · '+dt+(ok?' às '+HOURS[sc.slot]:' · escolha um horário')+' · '+BRL(s.p)+' (valor base, sem peças)';
  var msg='Oi, Tranco! Quero agendar na oficina'+(nome?' (sou '+nome+')':'')+':\n• Serviço: '+s.name+'\n• Dia: '+dt+'\n• Horário: '+(ok?HOURS[sc.slot]:'a combinar')+'\nPodem confirmar? (site demonstrativo)';
  $('#waSched').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
}
schedBuild();schedSum();
$('#sched').addEventListener('click',function(e){
  var b=e.target.closest('[data-sk]');if(!b||b.disabled)return;
  var k=b.dataset.sk;sc[k]=+b.dataset.v;
  if(k==='day')sc.slot=null;
  schedBuild();schedSum();
  var f=$('[data-sk="'+k+'"][aria-pressed="true"]');if(f)f.focus({preventScroll:true});
});
$('#nome').addEventListener('input',schedSum);

/* ---------- rotas ---------- */
var ROUTES=[
 {km:22,n:'Pedal da Ponte',d:'Plano, beira de rio e parada pro pão de queijo. Perfeito pra primeira saída.',tags:['Iniciante','Plano','Ritmo 20 km/h'],p:'M0 70 C40 66 70 74 110 68 S180 60 220 66 S300 72 340 64 S380 60 400 62'},
 {km:38,n:'Subida da Serra',d:'Quatro quilômetros de ladeira com mirante no topo. Quem sobe primeiro paga o café.',tags:['Intermediário','+620 m','Ritmo 17 km/h'],p:'M0 84 C40 82 70 78 110 66 S170 40 210 30 S280 22 320 12 S380 10 400 8'},
 {km:15,n:'Trilha do Eucalipto',d:'Terra batida, raiz e uma descida divertida. Traz a bike de trilha e um pouco de coragem.',tags:['Trilha','Terra','Ritmo livre'],p:'M0 60 C20 40 40 70 60 50 S100 30 120 56 S160 80 190 48 S230 26 260 52 S310 74 340 40 S380 36 400 46'}
];
$('#routes').innerHTML=ROUTES.map(function(r){return '<article class="route"><div class="km">'+r.km+'<small>km</small></div><div><h3>'+r.n+'</h3><p>'+r.d+'</p><ul class="tags">'+r.tags.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div><svg viewBox="0 0 400 100" role="img" aria-label="Perfil de elevação do percurso '+r.n+'"><path d="M0 99.5H400" stroke="#10140F" stroke-width="1" stroke-dasharray="4 5" fill="none"/><path class="prof" d="'+r.p+'" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"/></svg></article>'}).join('');

/* ---------- navegação ---------- */
var lenis=null;
function goTo(sel){var el=$(sel);if(!el)return;var y=el.getBoundingClientRect().top+scrollY-(sel==='#hero'?0:56);if(lenis)lenis.scrollTo(y,{duration:1.4});else scrollTo({top:y})}
document.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;
  var h=a.getAttribute('href');if(h.length<2||!$(h))return;
  e.preventDefault();$('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');goTo(h);
});
$('#burger').addEventListener('click',function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});

/* ---------- manifesto ---------- */
var mt=$('#maniText');
mt.innerHTML=mt.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
var words=[].slice.call(mt.querySelectorAll('.w'));

/* ---------- animações ---------- */
if(window.gsap&&window.ScrollTrigger&&!RM){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    lenis=new Lenis({lerp:.1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }
  gsap.from('.hero-title .line>span',{yPercent:110,duration:1.1,ease:'power4.out',stagger:.12,delay:.1});
  gsap.to('.hero .rv',{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.1,delay:.5});
  gsap.fromTo('#heroBike',{xPercent:-70},{xPercent:0,duration:1.8,ease:'power3.out',delay:.3});
  gsap.to('.hero-road',{x:function(){return innerWidth*.28},ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
  gsap.to('.word-bg',{xPercent:-14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  var cards=gsap.utils.toArray('.card');
  cards.forEach(function(c,i){
    if(i===cards.length-1)return;
    gsap.to(c,{scale:.94,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 70%',end:'top 20%',scrub:true}});
  });
  ScrollTrigger.create({trigger:'#manifesto',start:'top top',end:'bottom bottom',onUpdate:function(s){var n=Math.round(Math.min(1,s.progress*1.15)*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<n)})}});
  gsap.from('.step',{y:40,opacity:0,duration:.8,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'.cfg-panel',start:'top 85%'}});
  gsap.from('.cfg-stage',{scale:.94,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.cfg',start:'top 70%'}});
  gsap.from('.check li',{x:-30,opacity:0,duration:.7,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.check',start:'top 85%'}});
  gsap.from('.sched',{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.sched',start:'top 88%'}});
  document.querySelectorAll('.route').forEach(function(r){
    var p=r.querySelector('.prof');
    gsap.fromTo(p,{strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:r,start:'top 85%',end:'top 35%',scrub:true}});
    gsap.from(r.querySelector('.km'),{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 88%'}});
  });
  gsap.to('.quotes .rv',{opacity:1,y:0,duration:.9,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'.quotes',start:'top 85%'}});
  gsap.utils.toArray('.h2').forEach(function(h){gsap.from(h,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
}else{
  document.documentElement.classList.add('rm');
}
})();
