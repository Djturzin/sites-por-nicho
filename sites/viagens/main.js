(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
history.scrollRestoration='manual';
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MI='JFMAMJJASOND';
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ================= DADOS ================= */
const HOME={nome:'São Paulo',lon:-46.6,lat:-23.5};
const DEST=[
{id:'patagonia',nome:'Patagônia',pais:'Chile e Argentina',cod:'PAT',lon:-72.9,lat:-49.3,tag:'Trilha',dias:8,
 sub:'Glaciares, torres de granito e vento que despenteia a alma.',clima:'Fresco e ventoso; sol forte e noites frias',orc:'11.800',
 temp:[18,18,15,11,7,4,4,6,9,12,15,17],best:[10,11,0,1,2],cor:'#287a8a',forma:'oct',
 roteiro:[['Dias 1–2 · El Calafate','Chegada, jantar de cordeiro e caminhada leve pela laguna Nimez.'],['Dia 3 · Perito Moreno','Passarela diante da geleira e trekking no gelo com guia.'],['Dias 4–5 · El Chaltén','Laguna de los Tres ao nascer do sol e mirante do Fitz Roy.'],['Dias 6–7 · Torres del Paine','Travessia de barco até o Grey e refúgio com vista para as torres.'],['Dia 8 · Despedida','Café da manhã devagar e transfer ao aeroporto.']]},
{id:'cusco',nome:'Cusco & Machu Picchu',pais:'Peru',cod:'CUZ',lon:-72.0,lat:-13.5,tag:'Trilha',dias:9,
 sub:'Altitude, pedra inca e mercado com cheiro de milho assado.',clima:'Seco e ensolarado de dia, frio à noite',orc:'9.400',
 temp:[20,20,20,21,21,20,20,21,21,22,22,21],best:[4,5,6,7,8],cor:'#e4572e',forma:'circle',
 roteiro:[['Dias 1–2 · Cusco','Aclimatação tranquila, chá de coca e praça de armas.'],['Dia 3 · Vale Sagrado','Pisac, Ollantaytambo e almoço na casa de uma família local.'],['Dias 4–6 · Trilha Salkantay','Três dias de caminhada com cavalariço, cozinheiro e muito céu.'],['Dia 7 · Machu Picchu','Entrada cedo, antes da multidão, com guia historiador.'],['Dias 8–9 · Volta','Montanha Arco-Íris opcional e jantar de despedida.']]},
{id:'lisboa',nome:'Lisboa & Douro',pais:'Portugal',cod:'LIS',lon:-9.1,lat:38.7,tag:'Mesa',dias:7,
 sub:'Azulejo, pastel quente e rio com vinhedos em degraus.',clima:'Ameno e luminoso na maior parte do ano',orc:'8.900',
 temp:[15,16,18,20,23,27,29,29,27,22,18,15],best:[3,4,5,8,9],cor:'#10283a',forma:'rect',
 roteiro:[['Dias 1–2 · Lisboa','Bondes, miradouros e uma noite de fado em casa pequena.'],['Dia 3 · Sintra','Palácios coloridos e travesseiro de ovos na vila.'],['Dia 4 · Porto','Trem pela manhã e provas de vinho do Porto no cais.'],['Dias 5–6 · Douro','Barco antigo, quinta com colheita e almoço entre as vinhas.'],['Dia 7 · Volta','Última pastelaria e transfer.']]},
{id:'marrocos',nome:'Marrocos',pais:'Marrocos',cod:'RAK',lon:-8.0,lat:31.6,tag:'Cultura',dias:8,
 sub:'Médina labiríntica, dunas rosa e chá de hortelã sem pressa.',clima:'Quente e seco; noites frias no deserto',orc:'7.600',
 temp:[18,20,23,26,30,34,38,38,33,29,23,19],best:[2,3,4,9,10],cor:'#c4421d',forma:'arch',
 roteiro:[['Dias 1–2 · Marrakech','Souks com guia local e aula de tagine num riad.'],['Dia 3 · Alto Atlas','Vilarejos berberes, caminhada leve e almoço na casa de uma família.'],['Dias 4–5 · Deserto','Camelo ao pôr do sol e noite de estrelas em Merzouga.'],['Dia 6 · Fès','Curtumes, cerâmica e a médina mais antiga do país.'],['Dias 7–8 · Chefchaouen','Ruelas azuis, café calmo e volta por Casablanca.']]},
{id:'islandia',nome:'Islândia',pais:'Islândia',cod:'KEF',lon:-21.9,lat:64.1,tag:'Aurora',dias:8,
 sub:'Cachoeiras, lava, águas termais e céu que muda de ideia.',clima:'Frio e instável; dias longos no verão',orc:'15.900',
 temp:[2,3,4,7,11,14,15,14,11,7,4,2],best:[5,6,7,8],cor:'#4d6a3b',forma:'oct',
 roteiro:[['Dia 1 · Reykjavík','Chegada, Blue Lagoon e jantar de peixe fresco.'],['Dia 2 · Círculo Dourado','Þingvellir, gêiseres e cachoeira Gullfoss.'],['Dias 3–4 · Costa Sul','Skógafoss, praia de areia preta e trilha sobre a geleira.'],['Dias 5–6 · Leste','Fiordes, vilarejos pesqueiros e piscina termal ao ar livre.'],['Dias 7–8 · Volta','Caça à aurora (se a estação ajudar) e voo de volta.']]},
{id:'quioto',nome:'Quioto & Japão',pais:'Japão',cod:'KIX',lon:135.8,lat:35.0,tag:'Cultura',dias:12,
 sub:'Templos, ramen de balcão e silêncio que se ouve.',clima:'Quatro estações bem marcadas; verão úmido',orc:'16.800',
 temp:[10,11,15,21,25,28,32,33,29,23,18,12],best:[2,3,9,10],cor:'#c4421d',forma:'circle',
 roteiro:[['Dias 1–3 · Tóquio','Mercados, bairros e um izakaya sem cardápio em inglês.'],['Dia 4 · Monte Fuji','Onsen com vista e noite em pousada tradicional.'],['Dias 5–8 · Quioto','Fushimi Inari ao amanhecer, cerimônia do chá e bicicleta pelo rio.'],['Dias 9–10 · Nara e Osaka','Cervos no parque e noite de comida de rua em Dotonbori.'],['Dias 11–12 · Volta','Última compra de papelaria e embarque.']]},
{id:'serengeti',nome:'Serengeti',pais:'Tanzânia',cod:'SEO',lon:34.8,lat:-2.3,tag:'Safári',dias:9,
 sub:'Planície sem fim, migração e café servido na beira do fogo.',clima:'Quente de dia, fresco à noite; estação seca',orc:'24.500',
 temp:[30,30,29,27,26,26,26,27,29,30,29,29],best:[5,6,7,8,9],cor:'#4d6a3b',forma:'arch',
 roteiro:[['Dia 1 · Arusha','Chegada, briefing com o guia biólogo e jantar.'],['Dia 2 · Tarangire','Elefantes, baobás e almoço no mato.'],['Dia 3 · Ngorongoro','Descida à cratera: rinocerontes, hienas e flamingos.'],['Dias 4–7 · Serengeti','Safáris ao amanhecer, acampamento e, na temporada, a travessia dos gnus.'],['Dias 8–9 · Volta','Sobrevoo opcional de balão e retorno.']]},
{id:'nepal',nome:'Nepal',pais:'Nepal',cod:'KTM',lon:85.3,lat:27.7,tag:'Trilha',dias:12,
 sub:'Bandeiras de oração, vilarejos em degraus e Himalaia na janela.',clima:'Claro e fresco na primavera e no outono',orc:'9.800',
 temp:[19,21,25,28,29,29,28,28,27,26,23,20],best:[2,3,4,9,10],cor:'#287a8a',forma:'oct',
 roteiro:[['Dias 1–2 · Katmandu','Templos, praça Durbar e almoço de momo.'],['Dia 3 · Pokhara','Voo curto, lago e pôr do sol sobre as montanhas.'],['Dias 4–9 · Annapurna','Trilha por casas de chá, aldeias gurung e amanhecer em Poon Hill.'],['Dias 10–11 · Descanso','Massagem, café e escrever cartões na varanda.'],['Dia 12 · Volta','Voo de volta a Katmandu e despedida.']]},
{id:'novazelandia',nome:'Nova Zelândia',pais:'Nova Zelândia',cod:'ZQN',lon:168.7,lat:-45.0,tag:'Natureza',dias:14,
 sub:'Fiordes, vulcões e estradas que parecem trilha sonora.',clima:'Variável; verão ameno e longos dias',orc:'21.300',
 temp:[22,22,20,16,12,9,8,10,13,16,18,21],best:[11,0,1,2],cor:'#10283a',forma:'rect',
 roteiro:[['Dias 1–3 · Auckland e Rotorua','Ilha vulcânica, cultura maori e banho termal.'],['Dias 4–6 · Wellington e Picton','Café de rua, balsa para a Ilha Sul e kayak.'],['Dias 7–9 · Lago Tekapo','Céu mais estrelado do país e geleira Franz Josef.'],['Dias 10–12 · Queenstown','Caminhada, vinícolas e um dia no Milford Sound.'],['Dias 13–14 · Volta','Mercado local e voo de retorno.']]},
{id:'grecia',nome:'Grécia',pais:'Grécia',cod:'JTR',lon:25.4,lat:36.4,tag:'Mesa',dias:8,
 sub:'Mar azul-vivo, casinhas brancas e mesa farta no pôr do sol.',clima:'Seco, quente e muito ensolarado no verão',orc:'9.900',
 temp:[14,14,16,20,25,30,33,33,29,24,19,15],best:[4,5,8],cor:'#e4572e',forma:'circle',
 roteiro:[['Dias 1–2 · Atenas','Acrópole cedo, bairros de Plaka e jantar de meze.'],['Dias 3–4 · Santorini','Caminhada de Fira a Oia e vinícola sobre a caldeira.'],['Dias 5–6 · Creta','Gargantas, praia rosa e aula de culinária com azeite local.'],['Dia 7 · Mar','Dia de veleiro, mergulho e almoço a bordo.'],['Dia 8 · Volta','Último café grego e embarque.']]}
];
const byId=Object.fromEntries(DEST.map(d=>[d.id,d]));

/* ================= UTIL ================= */
let toastT;
function toast(html){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),4200)}
let lenis=null;
function goTo(target,off=-72){
  const el=typeof target==='string'?$(target):target;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.3});else el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}

/* ================= HEADER / MENU ================= */
const menuBtn=$('#menuBtn'),nav=$('#nav');
function setMenu(o){menuBtn.setAttribute('aria-expanded',o);menuBtn.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');nav.classList.toggle('open',o)}
menuBtn.addEventListener('click',()=>setMenu(menuBtn.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const h=a.getAttribute('href');if(h.length<2)return;
  const el=$(h);if(!el)return;
  e.preventDefault();setMenu(false);goTo(el,h==='#topo'?0:-60);
});

/* ================= HERO: topografia + bússola ================= */
(function topo(){
  const svg=$('#topoSvg'),r=rng(7);let out='';
  const cxs=[[320,330],[900,520]];
  cxs.forEach(([cx,cy],k)=>{
    const ph=[r()*6,r()*6,r()*6];
    for(let i=1;i<=15;i++){
      const base=i*(k?34:40);let d='';
      for(let a=0;a<=64;a++){
        const t=a/64*Math.PI*2;
        const w=1+.16*Math.sin(t*2+ph[0]+i*.08)+.1*Math.sin(t*3+ph[1])+.06*Math.sin(t*5+ph[2]+i*.1);
        const x=cx+Math.cos(t)*base*w*1.25,y=cy+Math.sin(t)*base*w*.85;
        d+=(a?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
      }
      out+=`<path d="${d}Z"/>`;
    }
  });
  svg.innerHTML=out;
  const g=$('#ticks');let s='';
  for(let i=0;i<72;i++){const a=i*5*Math.PI/180,l=i%6===0?14:7,x1=200+Math.sin(a)*190,y1=200-Math.cos(a)*190,x2=200+Math.sin(a)*(190-l),y2=200-Math.cos(a)*(190-l);s+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#10283a" stroke-width="${i%6===0?2.4:1.2}"/>`}
  g.innerHTML=s;
})();

/* ================= CARIMBOS ================= */
let stamps=[];
try{stamps=JSON.parse(localStorage.getItem('dsc-stamps')||'null')}catch(e){}
if(!Array.isArray(stamps))stamps=['lisboa','cusco'];
const saveSt=()=>{try{localStorage.setItem('dsc-stamps',JSON.stringify(stamps))}catch(e){}};
const MON=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
function stampSVG(d,i){
  const c=d.cor,dt=`${String(3+i*2).padStart(2,'0')} ${MON[(i*3+2)%12]}`;
  let shape;
  if(d.forma==='circle')shape=`<circle cx="60" cy="60" r="52" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="60" cy="60" r="45" fill="none" stroke="${c}" stroke-width="1.2"/>`;
  else if(d.forma==='rect')shape=`<rect x="8" y="22" width="104" height="76" rx="6" fill="none" stroke="${c}" stroke-width="3.5"/><rect x="14" y="28" width="92" height="64" rx="3" fill="none" stroke="${c}" stroke-width="1.2"/>`;
  else if(d.forma==='oct')shape=`<path d="M38 8h44l30 30v44L82 112H38L8 82V38z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M40 16h40l24 24v40L80 104H40L16 80V40z" fill="none" stroke="${c}" stroke-width="1.2"/>`;
  else shape=`<path d="M12 108V52a48 48 0 0 1 96 0v56z" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M19 102V52a41 41 0 0 1 82 0v50z" fill="none" stroke="${c}" stroke-width="1.2"/>`;
  const y0=d.forma==='rect'?40:d.forma==='arch'?46:38;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${shape}<g fill="${c}" font-family="Special Elite, monospace" text-anchor="middle"><text x="60" y="${y0}" font-size="8">DESCAMINHO · ENTRADA</text><text x="60" y="${y0+24}" font-size="19" textLength="${Math.min(84,d.nome.split(' ')[0].length*13)}" lengthAdjust="spacingAndGlyphs">${d.nome.split(' ')[0].toUpperCase()}</text><text x="60" y="${y0+38}" font-size="9">${d.pais.toUpperCase().slice(0,18)}</text><text x="60" y="${y0+51}" font-size="10" font-weight="700">${d.cod} · ${dt}</text></g></svg>`;
}
const slotsEl=$('#slots');
DEST.forEach((d,i)=>{
  const li=document.createElement('li');li.className='slot';li.dataset.id=d.id;
  li.style.setProperty('--r',((i*37%13)-6)+'deg');
  li.innerHTML=`<button type="button" aria-label="Abrir roteiro de ${d.nome}"><span class="ghost">${d.nome.split(' ')[0]}<br>${d.pais.split(' ')[0]==='Chile'?'Patagônia':''}</span><span class="stp">${stampSVG(d,i)}</span></button>`;
  const g=$('.ghost',li);g.innerHTML=d.nome;
  $('.stp',li).style.cssText='position:absolute;inset:0;transition:none';
  slotsEl.appendChild(li);
  $('button',li).addEventListener('click',()=>{select(d.id,{user:true});goTo('#mundo',-70)});
});
function paintStamps(newId){
  $$('.slot').forEach(s=>{
    const on=stamps.includes(s.dataset.id);
    s.classList.toggle('on',on);
    if(newId===s.dataset.id){s.classList.remove('pop');void s.offsetWidth;s.classList.add('pop')}
    $('button',s).setAttribute('aria-label',`Abrir roteiro de ${byId[s.dataset.id].nome}${on?' (carimbado)':''}`);
  });
  $('#stCount').textContent=stamps.length;
  const bar=$('#stBar');bar.setAttribute('aria-valuenow',stamps.length);$('i',bar).style.width=stamps.length*10+'%';
  $('#stMsg').textContent=stamps.length>=10?'Volta ao mundo completa! Falta só você ir de verdade.':stamps.length?`Faltam ${10-stamps.length} para fechar a volta ao mundo.`:'Toque em um espaço para abrir o roteiro.';
  chips&&$$('.chip',chips).forEach(c=>{const k=$('.ck',c);if(k)k.hidden=!stamps.includes(c.dataset.id)});
}
function addStamp(id){
  if(stamps.includes(id))return;
  stamps.push(id);saveSt();paintStamps(id);
  const b=$('#book');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  toast(`Carimbo de <b>${byId[id].nome}</b> no passaporte! <a href="#passaporte">Ver passaporte</a>`);
}
const holder=$('#holder');
try{holder.value=localStorage.getItem('dsc-name')||''}catch(e){}
holder.addEventListener('input',()=>{try{localStorage.setItem('dsc-name',holder.value)}catch(e){}});

/* ================= ROTEIRO (cartão) ================= */
const card=$('#roteiro'),chips=$('#chips');
let activeId=null;
function renderCard(d,animate){
  const stamped=stamps.includes(d.id);
  const best=d.best.map(i=>MES[i].slice(0,3)).join(', ');
  const mx=Math.max(...d.temp);
  card.innerHTML=`
  <div class="c-top"><span class="tag hot">${d.tag}</span><span class="tag">${d.pais}</span><span class="tag">saída de ${HOME.nome}</span></div>
  <h3>${d.nome}</h3>
  <p class="c-sub">${d.sub}</p>
  <dl class="facts">
    <div><dt>Duração</dt><dd>${d.dias} dias<small>${d.dias-1} noites</small></dd></div>
    <div><dt>Clima</dt><dd>${d.clima}</dd></div>
    <div><dt>Orçamento</dt><dd>R$ ${d.orc}<small>por pessoa, sem aéreo</small></dd></div>
  </dl>
  <h4 class="c-h">Dia a dia</h4>
  <ol class="days">${d.roteiro.map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol>
  <div class="climate">
    <h4 class="c-h">Temperatura máxima média</h4>
    <div class="cl-bars">${d.temp.map((t,i)=>`<span class="${d.best.includes(i)?'best':''}" style="--h:${Math.max(10,Math.round(t/(mx+2)*100))}%" title="${MES[i]}: ${t} °C"></span>`).join('')}</div>
    <div class="cl-lbl">${MI.split('').map(m=>`<span>${m}</span>`).join('')}</div>
    <p class="cl-note"><i></i>Melhores meses: ${best}. Dados aproximados.</p>
  </div>
  <div class="c-act">
    <button class="btn btn-sun" type="button" id="btnStamp" ${stamped?'disabled':''}>${stamped?'Já carimbado ✓':'Carimbar no passaporte'}</button>
    <a class="btn btn-ink" id="btnWa" target="_blank" rel="noopener" href="${wa(`Oi! Vi o roteiro de ${d.nome} (${d.dias} dias) no site da Descaminho e quero saber mais.`)}">Quero esse roteiro</a>
  </div>`;
  $('#btnStamp').addEventListener('click',e=>{addStamp(d.id);e.currentTarget.disabled=true;e.currentTarget.textContent='Já carimbado ✓'});
  if(animate&&hasG&&!reduce){
    gsap.from(card.children,{y:18,opacity:0,duration:.5,stagger:.05,ease:'power3.out',clearProps:'all'});
    gsap.from('.cl-bars span',{scaleY:0,duration:.7,stagger:.025,ease:'back.out(1.4)',delay:.25,clearProps:'transform'});
  }
}
DEST.forEach(d=>{
  const b=document.createElement('button');b.type='button';b.className='chip';b.dataset.id=d.id;b.setAttribute('aria-pressed','false');
  b.innerHTML=`${d.nome}<span class="ck" hidden aria-label="carimbado">✓</span>`;
  b.addEventListener('click',()=>select(d.id,{user:true}));
  chips.appendChild(b);
});
function select(id,opt={}){
  const d=byId[id];if(!d)return;
  const changed=activeId!==id;activeId=id;
  $$('.chip',chips).forEach(c=>c.setAttribute('aria-pressed',c.dataset.id===id));
  renderCard(d,changed&&!opt.init);
  globe.focus(d,opt);
  const sel=$('#selDest');if(sel&&opt.user)sel.value=id;
  if(opt.user&&matchMedia('(max-width:899px)').matches&&changed)setTimeout(()=>goTo(card,-80),150);
}

/* ================= GLOBO (canvas 2D procedural) ================= */
const LAND=[
 [[-168,66],[-157,71],[-141,70],[-128,70],[-110,73],[-95,72],[-85,70],[-82,63],[-93,58],[-80,52],[-78,58],[-70,60],[-62,56],[-56,52],[-66,45],[-70,42],[-76,37],[-81,31],[-80,26],[-83,29],[-90,29],[-97,26],[-97,21],[-91,19],[-87,21],[-88,16],[-83,15],[-83,9],[-78,8],[-80,7],[-86,11],[-92,14],[-97,16],[-105,20],[-110,23],[-114,30],[-117,32],[-121,35],[-124,40],[-124,47],[-130,54],[-140,60],[-150,60],[-158,57],[-165,60],[-166,62]],
 [[-55,60],[-45,60],[-20,70],[-20,80],[-40,83],[-60,82],[-70,77],[-58,70]],
 [[-77,8],[-72,12],[-62,10],[-52,5],[-50,0],[-40,-3],[-35,-6],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-63,-41],[-66,-47],[-69,-52],[-68,-55],[-73,-52],[-75,-45],[-73,-38],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-1],[-77,4]],
 [[-9,37],[-9,43],[-1,46],[-4,48],[2,51],[8,54],[10,57],[8,58],[5,59],[5,62],[12,66],[16,69],[25,71],[33,70],[41,67],[44,68],[60,69],[70,73],[80,73],[100,77],[113,74],[130,72],[140,72],[160,70],[170,70],[180,68],[180,65],[170,60],[163,60],[160,54],[156,51],[155,58],[143,59],[137,54],[141,48],[135,43],[130,42],[129,35],[126,35],[126,38],[122,40],[122,37],[119,35],[121,31],[122,29],[118,24],[110,21],[108,21],[106,18],[109,12],[105,9],[100,13],[100,8],[104,1],[101,3],[98,8],[98,16],[94,17],[91,22],[87,21],[80,15],[78,8],[75,12],[73,20],[70,22],[66,25],[57,25],[56,27],[50,30],[48,29],[51,25],[56,26],[59,22],[52,16],[43,13],[35,28],[34,31],[36,36],[28,37],[26,40],[23,37],[20,40],[19,42],[13,45],[16,41],[18,40],[15,38],[8,44],[3,43],[-1,38],[-6,36]],
 [[-17,21],[-13,28],[-9,32],[-6,36],[10,37],[11,33],[20,31],[30,31],[32,31],[35,28],[38,20],[43,12],[51,12],[48,5],[41,-2],[40,-10],[35,-20],[33,-26],[30,-31],[20,-35],[18,-32],[12,-18],[13,-10],[9,-1],[9,4],[5,5],[-4,5],[-8,4],[-13,8],[-17,14]],
 [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
 [[114,-22],[122,-18],[130,-12],[137,-12],[141,-12],[146,-19],[153,-26],[151,-34],[146,-39],[138,-35],[131,-31],[115,-34]],
 [[-5,50],[2,51],[0,54],[-3,58],[-6,56]],
 [[-24,64],[-14,64],[-15,66],[-22,66]],
 [[130,31],[135,34],[141,38],[142,43],[140,41],[136,36],[131,34]],
 [[95,5],[106,-6],[104,-6],[95,3]],
 [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
 [[172,-35],[178,-38],[174,-41],[167,-46],[171,-44],[172,-41]],
 [[-85,22],[-75,20],[-74,19],[-85,22]]
];
function pip(lon,lat,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>lat)!==(b[1]>lat)&&lon<(b[0]-a[0])*(lat-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
const D2R=Math.PI/180;
const vec=(lon,lat)=>{const l=lon*D2R,p=lat*D2R;return[Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)]};

const globe=(()=>{
  const cv=$('#globe'),ctx=cv.getContext('2d');
  let W=0,R=0,cx=0,cy=0,dpr=1;
  let yaw=-40,pitch=-12,tYaw=null,tPitch=null,idleT=0,dragging=false,moved=0,lx=0,ly=0,vYaw=0,hover=null;
  let arcP=1,visible=true,act=null;
  // pontos de terra
  const pts=[];
  for(let lat=-78;lat<=84;lat+=2.7){
    const n=Math.max(1,Math.round(360*Math.cos(lat*D2R)/2.7));
    for(let k=0;k<n;k++){
      const lon=-180+(k+.5)*360/n;
      for(const poly of LAND){if(pip(lon,lat,poly)){pts.push(vec(lon,lat));break}}
    }
  }
  const px=new Float32Array(pts.map(p=>p[0])),py=new Float32Array(pts.map(p=>p[1])),pz=new Float32Array(pts.map(p=>p[2]));
  const home=vec(HOME.lon,HOME.lat);
  const dv=DEST.map(d=>vec(d.lon,d.lat));
  function rot(v){
    const a=yaw*D2R,b=pitch*D2R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const x=v[0]*ca-v[2]*sa,z0=v[0]*sa+v[2]*ca;
    return[x,v[1]*cb-z0*sb,v[1]*sb+z0*cb];
  }
  function proj(v,sc=1){const r=rot(v);return{x:cx+r[0]*R*sc,y:cy-r[1]*R*sc,z:r[2]}}
  function arc(a,b,t){
    const dot=Math.min(1,Math.max(-1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),om=Math.acos(dot),s=Math.sin(om)||1;
    const k1=Math.sin((1-t)*om)/s,k2=Math.sin(t*om)/s;
    const h=1+Math.sin(Math.PI*t)*.16*(om/Math.PI+.3);
    return[(a[0]*k1+b[0]*k2)*h,(a[1]*k1+b[1]*k2)*h,(a[2]*k1+b[2]*k2)*h];
  }
  function size(){
    const w=cv.clientWidth||300;dpr=Math.min(2,devicePixelRatio||1);
    if(w===W&&cv.width===Math.round(w*dpr))return;
    W=w;cv.width=Math.round(w*dpr);cv.height=Math.round(w*dpr);
    cx=cy=W/2;R=W/2*.86;
  }
  function draw(t){
    size();
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,W);
    // esfera
    const g=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R*1.05);
    g.addColorStop(0,'#1c5368');g.addColorStop(.6,'#103a4d');g.addColorStop(1,'#08202f');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='rgba(243,233,210,.35)';ctx.stroke();
    ctx.lineWidth=10;ctx.strokeStyle='rgba(124,242,255,.05)';ctx.beginPath();ctx.arc(cx,cy,R+6,0,7);ctx.stroke();
    // grade
    ctx.lineWidth=1;ctx.strokeStyle='rgba(243,233,210,.1)';
    for(let lo=-180;lo<180;lo+=30){ctx.beginPath();let pen=false;for(let la=-90;la<=90;la+=6){const p=proj(vec(lo,la));if(p.z>0){pen?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);pen=true}else pen=false}ctx.stroke()}
    for(let la=-60;la<=60;la+=30){ctx.beginPath();let pen=false;for(let lo=-180;lo<=180;lo+=6){const p=proj(vec(lo,la));if(p.z>0){pen?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);pen=true}else pen=false}ctx.stroke()}
    // terra
    const a=yaw*D2R,b=pitch*D2R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const s=Math.max(1.4,W/230);
    for(let i=0;i<px.length;i++){
      const x=px[i]*ca-pz[i]*sa,z0=px[i]*sa+pz[i]*ca,z=py[i]*sb+z0*cb;
      if(z<=0.02)continue;
      const y=py[i]*cb-z0*sb;
      ctx.fillStyle=`rgba(243,233,210,${(.22+.7*z).toFixed(2)})`;
      const sz=s*(.55+.55*z);
      ctx.fillRect(cx+x*R-sz/2,cy-y*R-sz/2,sz,sz);
    }
    // arcos
    const ai=act?DEST.indexOf(act):-1;
    DEST.forEach((d,i)=>{
      if(i===ai)return;
      ctx.beginPath();ctx.lineWidth=1.2;ctx.strokeStyle='rgba(228,87,46,.38)';let pen=false;
      for(let k=0;k<=36;k++){const p=proj(arc(home,dv[i],k/36));if(p.z>0.02){pen?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);pen=true}else pen=false}
      ctx.stroke();
    });
    let plane=null;
    if(ai>=0){
      const N=48,lim=Math.max(1,Math.round(N*arcP));
      ctx.beginPath();ctx.lineWidth=3;ctx.strokeStyle='#f4b63f';ctx.lineCap='round';let pen=false;
      for(let k=0;k<=lim;k++){const p=proj(arc(home,dv[ai],k/N));if(p.z>0.02){pen?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);pen=true}else pen=false}
      ctx.stroke();
      const pt=reduce?1:(arcP<1?arcP:((t*.00022)%1));
      const p0=proj(arc(home,dv[ai],Math.max(0,pt-.015))),p1=proj(arc(home,dv[ai],pt));
      if(p1.z>0.02)plane={x:p1.x,y:p1.y,ang:Math.atan2(p1.y-p0.y,p1.x-p0.x)};
    }
    if(plane){
      ctx.save();ctx.translate(plane.x,plane.y);ctx.rotate(plane.ang);
      ctx.fillStyle='#f3e9d2';ctx.strokeStyle='#10283a';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-6);ctx.lineTo(-3,0);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    }
    // casa
    const hp=proj(home);
    if(hp.z>0.02){
      ctx.fillStyle='#f4b63f';ctx.beginPath();ctx.arc(hp.x,hp.y,5.5,0,7);ctx.fill();
      ctx.strokeStyle='#10283a';ctx.lineWidth=2;ctx.stroke();
      label(hp.x,hp.y-14,'Você · SP','#f4b63f');
    }
    // destinos
    hits=[];
    DEST.forEach((d,i)=>{
      const p=proj(dv[i]);if(p.z<=0.05)return;
      const on=d===act,hv=hover===d;
      const pulse=reduce?0:(Math.sin(t*.004+i)*.5+.5);
      if(on||hv){ctx.strokeStyle='rgba(228,87,46,'+(.6-pulse*.4)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,10+pulse*10,0,7);ctx.stroke()}
      ctx.fillStyle=on?'#f4b63f':'#e4572e';ctx.beginPath();ctx.arc(p.x,p.y,on?7:5.2,0,7);ctx.fill();
      ctx.strokeStyle='#f3e9d2';ctx.lineWidth=2;ctx.stroke();
      if(on||hv)label(p.x,p.y-16,d.nome.split(' ')[0],on?'#f4b63f':'#f3e9d2');
      hits.push({d,x:p.x,y:p.y});
    });
  }
  function label(x,y,txt,col){
    ctx.font='700 '+Math.round(Math.max(12,W/34))+'px Figtree,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='bottom';
    const w=ctx.measureText(txt).width+14,h=Math.max(12,W/34)+8,xx=Math.min(W-w/2-2,Math.max(w/2+2,x));
    ctx.fillStyle='rgba(10,28,41,.88)';ctx.beginPath();ctx.roundRect?ctx.roundRect(xx-w/2,y-h+4,w,h,8):ctx.rect(xx-w/2,y-h+4,w,h);ctx.fill();
    ctx.fillStyle=col;ctx.fillText(txt,xx,y);
  }
  let hits=[];
  function wrap(a){return((a+540)%360)-180}
  let last=0;
  function frame(t){
    requestAnimationFrame(frame);
    if(!visible)return;
    const dt=Math.min(40,t-last||16);last=t;
    if(dragging){}
    else if(tYaw!==null){
      const dy=wrap(tYaw-yaw),dp=tPitch-pitch;
      yaw+=dy*Math.min(1,dt*.006);pitch+=dp*Math.min(1,dt*.006);
      if(Math.abs(dy)<.15&&Math.abs(dp)<.15){tYaw=null;idleT=t}
    }else{
      if(Math.abs(vYaw)>.01){yaw+=vYaw;vYaw*=.94}
      else if(!reduce&&t-idleT>3500)yaw+=.045*dt/16;
    }
    if(arcP<1)arcP=Math.min(1,arcP+dt/1100);
    yaw=wrap(yaw);
    draw(t);
  }
  function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(W/r.width),(e.clientY-r.top)*(W/r.height)]}
  function hit(x,y){let best=null,bd=26*Math.max(1,W/420);for(const h of hits){const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h.d}}return best}
  cv.addEventListener('pointerdown',e=>{dragging=true;moved=0;[lx,ly]=[e.clientX,e.clientY];vYaw=0;tYaw=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{
    if(dragging){
      const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
      const k=150/Math.max(220,W);yaw-=dx*k;vYaw=-dx*k*.6;
      if(e.pointerType==='mouse')pitch=Math.max(-65,Math.min(65,pitch+dy*k));
    }else{const [x,y]=pos(e);const h=hit(x,y);hover=h;cv.style.cursor=h?'pointer':''}
  });
  const up=e=>{
    if(!dragging)return;dragging=false;idleT=performance.now();
    if(moved<6){const[x,y]=pos(e);const h=hit(x,y);if(h)select(h.id,{user:true})}
  };
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',()=>{dragging=false;idleT=performance.now()});
  cv.addEventListener('pointerleave',()=>{hover=null});
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting},{rootMargin:'100px'}).observe(cv);
  requestAnimationFrame(frame);
  return{
    focus(d,opt={}){
      act=d;arcP=reduce||opt.init?1:0;
      tYaw=d.lon;tPitch=Math.max(-40,Math.min(50,d.lat*.55));
      if(reduce||opt.init){yaw=tYaw;pitch=tPitch;tYaw=null}
    }
  };
})();
// corrige referência a id no hit (hits guardam d)
(function(){const _s=select;})();

/* ================= SELECT BASE: patch para usar d.id ================= */
// (globe.hit retorna um destino; select aceita id)

/* ================= FORM ================= */
const selD=$('#selDest'),selM=$('#selMes');
selD.innerHTML='<option value="">Ainda não sei, me surpreendam</option>'+DEST.map(d=>`<option value="${d.id}">${d.nome}</option>`).join('');
selM.innerHTML='<option value="">Flexível</option>'+MES.map(m=>`<option>${m}</option>`).join('');
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.currentTarget,nome=f.nome.value.trim(),note=$('#formNote');
  if(!nome){f.nome.classList.add('touched');f.nome.focus();note.textContent='Conte pelo menos o seu nome para a gente saber com quem fala.';return}
  note.textContent='';
  const d=byId[f.destino.value];
  const msg=`Oi! Aqui é ${nome}. Quero viajar${d?' para '+d.nome:''}${f.mes.value?' em '+f.mes.value:''}, em ${f.pessoas.value||1} pessoa(s).${f.msg.value.trim()?' '+f.msg.value.trim():''}`;
  window.open(wa(msg),'_blank','noopener');
  note.textContent='Abrimos o WhatsApp em outra aba. Se não abriu, permita pop-ups e tente de novo.';
});
$('#hdrWa').addEventListener('click',()=>{});

/* ================= INIT ================= */
paintStamps();
select('patagonia',{init:true});

/* ================= MOTION ================= */
if(hasG&&!reduce){
  document.documentElement.classList.add('anim');
  if(window.Lenis){
    lenis=new Lenis({duration:1.15,smoothWheel:true});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
  }
  // intro
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.to('.hero .eyebrow',{opacity:1,duration:.6})
    .to('.hero h1 .ln>span',{y:0,duration:1.1,stagger:.12},'-=.3')
    .fromTo('.hero h1 em',{'--u':0},{'--u':1,duration:.9,ease:'power2.out'},'-=.4')
    .to('.hero .lead,.hero .cta-row,.hero .hero-meta',{opacity:1,y:0,duration:.8,stagger:.1},'-=.8')
    .fromTo('.hero-art',{opacity:0,scale:.88,rotate:-8},{opacity:1,scale:1,rotate:0,duration:1.2},'-=1.1');
  gsap.set('.hero .lead,.hero .cta-row,.hero .hero-meta',{y:20});
  // bússola gira com a rolagem
  gsap.to('#ring',{rotation:140,ease:'none',scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:.6}});
  gsap.fromTo('#needle',{rotation:-30},{rotation:330,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.5}});
  if(!reduce)gsap.to('#needle',{rotation:'+=6',duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut',transformOrigin:'200px 200px'});
  gsap.to('.topo',{y:-90,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // hero some atrás da cortina do globo
  gsap.to('#heroIn',{scale:.93,opacity:.25,y:-30,ease:'none',scrollTrigger:{trigger:'.ticker',start:'top bottom',end:'top top',scrub:true}});
  // revelações
  $$('[data-r]').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  // livro do passaporte
  gsap.fromTo('.book',{rotateX:14,y:70,opacity:.2},{rotateX:0,y:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.book',start:'top 105%',end:'top 55%',scrub:true}});
  // cards empilhados
  const ways=$$('.way');
  ways.forEach((w,i)=>{
    const nx=ways[i+1];if(!nx)return;
    gsap.to($('.way-in',w),{scale:.93,'--dim':.22,ease:'none',scrollTrigger:{trigger:nx,start:'top 75%',end:'top 22%',scrub:true}});
  });
  $$('.way svg').forEach(s=>gsap.from(s,{rotate:3,y:20,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 85%',once:true}}));
  gsap.to('.trail',{strokeDashoffset:-240,duration:8,ease:'none',repeat:-1});
  // como funciona
  ScrollTrigger.create({trigger:'#steps',start:'top 70%',end:'bottom 60%',scrub:true,onUpdate:s=>$('#steps').style.setProperty('--p',s.progress)});
  $$('#steps li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 70%',onEnter:()=>li.classList.add('on'),onLeaveBack:()=>li.classList.remove('on')}));
  // números
  $$('[data-n]').forEach(el=>{
    const end=+el.dataset.n,suf=el.dataset.suf||'',o={v:0};
    ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString('pt-BR')+suf})});
  });
  gsap.from('.quotes figure',{y:50,opacity:0,duration:.8,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'.quotes',start:'top 85%',once:true}});
  window.addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('[data-n]').forEach(el=>el.textContent=(+el.dataset.n).toLocaleString('pt-BR')+(el.dataset.suf||''));
  $$('#steps li').forEach(li=>li.classList.add('on'));
  $('#steps').style.setProperty('--p',1);
}
})();
