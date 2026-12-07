(()=>{
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const hasGSAP = !!window.gsap;
if(hasGSAP){ gsap.registerPlugin(...[window.ScrollTrigger,window.Flip].filter(Boolean)); }
let lenis=null;

/* ---------- Dados ---------- */
const FREE=199, SHIP=19.9;
const P=[
 {id:'caneca',name:'Caneca Bom Dia Torto',cat:['casa','presentes'],price:59.9,old:79.9,tag:'Mais vendido',bg:'#ffeab8',
  pal:[['#ff3d71','#ffd23f','#3a2418'],['#4b2bff','#ff3d71','#3a2418'],['#ffd23f','#4b2bff','#3a2418']],
  desc:'Cerâmica esmaltada de 350 ml, alça larga e um coração torto de propósito. Vai ao micro-ondas e à lava-louças sem drama.',
  list:['350 ml, cerâmica esmaltada','Pode ir ao micro-ondas','Vem em caixa para presente']},
 {id:'bolsa',name:'Bolsa Tote Domingo',cat:['moda'],price:189.9,tag:'Novo',bg:'#ffd9e3',
  pal:[['#4b2bff','#ffd23f','#fff6e0'],['#ff3d71','#ffeab8','#fff6e0'],['#ffd23f','#ff3d71','#fff6e0']],
  desc:'Lona grossa, forro interno e bolso com zíper. Cabe notebook, marmita e aquela blusa de reserva que você sempre leva.',
  list:['Lona encerada resistente','Bolso interno com zíper','Cabe notebook de 14"']},
 {id:'vela',name:'Vela Tarde de Chuva',cat:['casa','presentes'],price:69.9,old:84.9,tag:'-18%',tagPink:1,bg:'#e2dcff',
  pal:[['#ffd23f','#ff3d71','#fff6e0'],['#ff3d71','#ffd23f','#fff6e0'],['#4b2bff','#ffd23f','#fff6e0']],
  desc:'Cera vegetal com aroma de café, cedro e um toque de baunilha. Queima por cerca de 40 horas no pote de vidro reutilizável.',
  list:['Cera vegetal, 220 g','Cerca de 40 h de duração','Pote reutilizável']},
 {id:'tenis',name:'Tênis Calçada Boa',cat:['moda'],price:279.9,tag:'Novo',bg:'#d8f3ff',
  pal:[['#ff3d71','#4b2bff','#fff'],['#4b2bff','#ffd23f','#fff'],['#ffd23f','#ff3d71','#fff']],
  desc:'Entressola macia, cabedal respirável e cara de quem sabe aonde vai. Do trabalho ao passeio no sábado.',
  list:['Solado de borracha antiderrapante','Palmilha macia removível','Do 34 ao 44']},
 {id:'luminaria',name:'Luminária Abajur Pop',cat:['casa'],price:149.9,old:189.9,tag:'-21%',tagPink:1,bg:'#fff0a8',
  pal:[['#4b2bff','#ffd23f','#fff6e0'],['#ff3d71','#ffd23f','#fff6e0'],['#ffd23f','#ff3d71','#fff6e0']],
  desc:'Cúpula de tecido, base de metal pintada e luz quente. Fica linda no criado-mudo e no cantinho de leitura.',
  list:['Bivolt, soquete E27','Cabo de 1,5 m com interruptor','Base de metal pintada']},
 {id:'vaso',name:'Vaso Respiro',cat:['casa','presentes'],price:89.9,tag:'',bg:'#ffd9e3',
  pal:[['#ffd23f','#4b2bff','#fff6e0'],['#ff3d71','#ffd23f','#fff6e0'],['#4b2bff','#ff3d71','#fff6e0']],
  desc:'Cerâmica fosca com furo escondido para drenagem e bandeja combinando. Para a plantinha que merece morar bem.',
  list:['Cerâmica fosca, 22 cm','Bandeja de drenagem inclusa','Cada peça é única']},
 {id:'camiseta',name:'Camiseta Algodão Fofo',cat:['moda'],price:99.9,tag:'Mais vendido',bg:'#e2dcff',
  pal:[['#ff3d71','#fff6e0','#1b1030'],['#4b2bff','#ffd23f','#1b1030'],['#ffd23f','#4b2bff','#1b1030']],
  desc:'100% algodão penteado, caimento solto e costura reforçada. Lava, seca e continua macia, a gente testou.',
  list:['100% algodão penteado','Modelagem solta','Do P ao GG']},
 {id:'almofada',name:'Almofada Nuvem',cat:['casa','presentes'],price:79.9,old:99.9,tag:'-20%',tagPink:1,bg:'#d8f3ff',
  pal:[['#ffd23f','#ff3d71','#4b2bff'],['#ff3d71','#ffd23f','#4b2bff'],['#4b2bff','#ffd23f','#ff3d71']],
  desc:'Capa em veludo com zíper escondido e enchimento de fibra siliconada. Afunda na medida certa.',
  list:['45 x 45 cm','Capa removível e lavável','Veludo macio']},
 {id:'carteira',name:'Carteira Bolso Cheio',cat:['moda','presentes'],price:119.9,tag:'',bg:'#fff0a8',
  pal:[['#4b2bff','#ffd23f','#fff6e0'],['#ff3d71','#ffd23f','#fff6e0'],['#ffd23f','#4b2bff','#fff6e0']],
  desc:'Couro ecológico, 8 espaços para cartão, divisória para notas e fecho com botão de pressão.',
  list:['Couro ecológico','8 slots para cartão','Fecho de pressão']},
 {id:'garrafa',name:'Garrafa Térmica Dia Longo',cat:['casa','presentes'],price:94.9,tag:'Novo',bg:'#ffd9e3',
  pal:[['#ff3d71','#ffd23f','#4b2bff'],['#4b2bff','#ffd23f','#ff3d71'],['#ffd23f','#ff3d71','#4b2bff']],
  desc:'Aço inox de parede dupla: gelada por 24 h ou quente por 12 h. Tampa à prova de vazamento, cabe no porta-copo.',
  list:['500 ml, aço inox','Gelada 24 h, quente 12 h','Tampa anti-vazamento']}
];
const byId=Object.fromEntries(P.map(p=>[p.id,p]));

/* ---------- Arte SVG dos produtos ---------- */
const ART={
caneca:`<path class="fn" d="M128 88h16a17 17 0 0 1 0 38h-16"/><path class="f1" d="M48 66h84l-6 84a14 14 0 0 1-14 13H68a14 14 0 0 1-14-13z"/><ellipse class="f3" cx="90" cy="66" rx="42" ry="9"/><path class="f2" d="M90 142c-18-12-26-22-26-32a13 13 0 0 1 26-2 13 13 0 0 1 26 2c0 10-8 20-26 32z" transform="translate(0 -14) rotate(-6 90 120)"/><path class="fn" d="M74 40c-8-8 8-12 0-22M96 40c-8-8 8-12 0-22M118 40c-8-8 8-12 0-22" opacity=".5"/>`,
bolsa:`<path class="fn" d="M74 82V64a26 26 0 0 1 52 0v18"/><path class="f1" d="M42 84h116l-8 86H50z"/><path class="f3" d="M42 84h116l-1.4 14H43.4z"/><circle class="f2" cx="100" cy="132" r="22"/><path class="f1" d="m100 118 4.5 9.5 10.5 1.4-7.6 7.2 1.9 10.4-9.3-5-9.3 5 1.9-10.4-7.6-7.2 10.5-1.4z" style="stroke-width:3"/>`,
vela:`<path class="f2" d="M100 24c14 16 15 30 0 36-15-6-14-20 0-36z"/><path class="fn" d="M100 60v18"/><path class="f1" d="M58 90h84v70a12 12 0 0 1-12 12H70a12 12 0 0 1-12-12z"/><ellipse class="f3" cx="100" cy="90" rx="42" ry="9"/><rect class="f2" x="72" y="114" width="56" height="34" rx="7"/><path class="fn" d="M84 131h32" style="stroke-width:4"/>`,
tenis:`<path class="f1" d="M26 126c0-26 28-30 44-46l16 14c14 10 38 6 62 18 14 7 26 18 26 36H26z"/><path class="f2" d="M62 118c18 0 30-4 44-2s30 8 46 22H62z" style="stroke-width:0"/><path class="fn" d="M82 90l8 12M96 98l8 12M110 104l8 10"/><rect class="fw" x="22" y="146" width="164" height="20" rx="10"/><path class="fn" d="M40 156h130" stroke-dasharray="2 10" style="stroke-width:3"/>`,
luminaria:`<path class="fn" d="M100 112v44"/><path class="f1" d="M62 42h76l22 62H40z"/><path class="f3" d="M72 104l10-62M128 104 118 42" style="stroke-width:3" fill="none" opacity=".9"/><rect class="f2" x="64" y="154" width="72" height="16" rx="8"/><path class="fn" d="M170 38l10-8M174 56h12M26 38 16 30M26 56H14" style="stroke:#1b1030;stroke-width:4"/>`,
vaso:`<path class="fn" d="M100 70C96 40 70 30 56 36M100 70c2-34 24-44 42-42M100 68c-4-20 6-34 18-40"/><path class="f2" d="M56 36c-8 14 4 26 20 24 4-14-6-26-20-24zM142 28c8 14-4 26-20 24-4-14 6-26 20-24zM118 28c8 8 4 20-6 26-8-8-6-20 6-26z"/><path class="f1" d="M78 72h44l-4 18c28 16 30 66-18 76-48-10-46-60-18-76z"/><path class="f3" d="M68 124h64" style="stroke-width:5" fill="none"/>`,
camiseta:`<path class="f1" d="M70 36 36 58l20 34 16-8v78h56V84l16 8 20-34-34-22c-6 18-56 18-60 0z"/><rect class="f2" x="116" y="100" width="22" height="26" rx="4"/><path class="fn" d="M82 36c4 12 32 12 36 0" opacity=".0"/><path class="f3" d="M72 146h56" style="stroke-width:0"/>`,
almofada:`<path class="f1" d="M36 56Q100 40 164 56Q152 100 164 144Q100 160 36 144Q48 100 36 56Z"/><circle class="f2" cx="100" cy="100" r="11"/><path class="fn" d="M100 100 58 62M100 100l42-38M100 100 58 138M100 100l42 38" style="stroke:#1b1030;stroke-width:3" opacity=".55"/><path class="f3" d="M62 150q38 6 76 0" style="stroke-width:0"/>`,
carteira:`<rect class="f1" x="30" y="60" width="140" height="94" rx="16"/><path class="fn" d="M30 92h140" opacity=".5"/><path class="f3" d="M44 72h112" style="stroke-width:3" stroke-dasharray="3 9" fill="none"/><path class="f2" d="M122 86h48a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-48a14 14 0 0 1 0-38z"/><circle class="f1" cx="132" cy="105" r="6"/>`,
garrafa:`<rect class="f2" x="76" y="26" width="48" height="30" rx="10"/><path class="f1" d="M70 56h60v100a16 16 0 0 1-16 16H86a16 16 0 0 1-16-16z"/><rect class="f3" x="70" y="96" width="60" height="26" rx="2"/><path class="fn" d="M86 76v12" style="stroke:#fff;stroke-width:5" opacity=".7"/>`
};
const svgArt=(id,cls='pa')=>`<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><g stroke="#1b1030" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${ART[id]}</g></svg>`;
const nestedArt=(id,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 200 200"><g stroke="#1b1030" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" style="${pv(byId[id].pal[0])}">${ART[id]}</g></svg>`;
const pv=pal=>`--p1:${pal[0]};--p2:${pal[1]};--p3:${pal[2]}`;
// classes de cor de preenchimento
const st=document.createElement('style');
st.textContent='.f1{fill:var(--p1)}.f2{fill:var(--p2)}.f3{fill:var(--p3)}.fw{fill:#fff}.fn{fill:none}';
document.head.appendChild(st);

/* ---------- Ticker e fita ---------- */
const TICK=['Frete grátis acima de R$ 199','Pix com 8% off','Troca em 30 dias','Cupom ABRE10: 10% na primeira compra','Embalagem de presente grátis','Envio em até 24h úteis'];
const mk=(a,tag='span')=>a.concat(a).map(t=>`<${tag}>${t}</${tag}>`).join('');
$('#tickerTrack').innerHTML=mk(TICK).repeat(1)+mk(TICK);
$('#tapeTrack').innerHTML=mk(['Lançamentos','Mais vendidos','Presentes','Ofertas','Casa & Decor','Moda']);

/* ---------- Hero: caixa aberta ---------- */
(()=>{
  const g=$('#hbItems');
  g.innerHTML=`<g class="hi" data-d="14">${nestedArt('luminaria',190,-10,190)}</g><g class="hi" data-d="-10">${nestedArt('caneca',72,70,150)}</g><g class="hi" data-d="12">${nestedArt('bolsa',330,66,160)}</g>`;
})();

/* ---------- Vitrine ---------- */
const grid=$('#grid');
const cardHTML=p=>`<article class="card" data-id="${p.id}" data-cat="${p.cat.join(' ')}" data-name="${p.name.toLowerCase()}" style="${pv(p.pal[0])};--bgc:${p.bg}">
 <div class="card-art">${p.tag?`<span class="badge ${p.tagPink?'b-pink':''}">${p.tag}</span>`:''}${svgArt(p.id)}<button class="peek" type="button" data-peek="${p.id}" aria-label="Espiar ${p.name}">Espiar</button></div>
 <div class="card-body"><h3>${p.name}</h3><div class="price"><b>${brl(p.price)}</b>${p.old?`<s>${brl(p.old)}</s>`:''}</div><p class="pix">${brl(p.price*.92)} no Pix</p><button class="add" type="button" data-add="${p.id}">+ Adicionar</button></div></article>`;
grid.innerHTML=P.map(cardHTML).join('');
['moda','casa','presentes'].forEach(c=>$('#n-'+c).textContent=P.filter(p=>p.cat.includes(c)).length);
const fs={cat:'todos',q:''};
let rt;
function applyFilter(){
  const cards=$$('.card',grid);
  const state=(hasGSAP&&window.Flip&&!RM)?Flip.getState(cards):null;
  let n=0;
  cards.forEach(c=>{
    const ok=(fs.cat==='todos'||c.dataset.cat.split(' ').includes(fs.cat))&&(!fs.q||c.dataset.name.includes(fs.q));
    c.classList.toggle('hide',!ok); if(ok)n++;
  });
  $('#empty').hidden=n>0;
  $('#found').textContent=n+(n===1?' achado':' achados');
  if(state){
    Flip.from(state,{duration:.6,ease:'power3.inOut',absolute:true,stagger:.025,
      onEnter:els=>gsap.fromTo(els,{opacity:0,scale:.7},{opacity:1,scale:1,duration:.5,ease:'back.out(1.6)',clearProps:'opacity,transform'}),
      onLeave:els=>gsap.to(els,{opacity:0,scale:.7,duration:.3})});
  }
  clearTimeout(rt); rt=setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),700);
}
$$('.tab').forEach(b=>b.addEventListener('click',()=>{
  $$('.tab').forEach(t=>{t.classList.toggle('is-on',t===b);t.setAttribute('aria-selected',t===b)});
  fs.cat=b.dataset.cat;applyFilter();
}));
$('#q').addEventListener('input',e=>{
  fs.q=e.target.value.trim().toLowerCase();applyFilter();
  if(fs.q&&scrollY<innerHeight*0.6) goTo('#vitrine');
});
$('#clearQ').addEventListener('click',()=>{$('#q').value='';fs.q='';applyFilter()});

/* ---------- Toasts ---------- */
function toast(t){
  const el=document.createElement('div');el.className='toast';el.textContent=t;$('#toasts').appendChild(el);
  setTimeout(()=>{el.style.transition='opacity .3s';el.style.opacity=0;setTimeout(()=>el.remove(),320)},2600);
  if($('#toasts').children.length>3)$('#toasts').firstChild.remove();
}

/* ---------- Sacola ---------- */
const cart=[]; let coupon=null;
const COUPONS={ABRE10:{p:.10,l:'Cupom ABRE10 (10%)'},PIX8:{p:.08,l:'Cupom PIX8 (8%)'}};
const drawer=$('#drawer'),scrim=$('#scrim');
let lastFocus=null;
function lockScroll(on){ if(lenis){on?lenis.stop():lenis.start()} document.documentElement.style.overflow=on?'hidden':''; }
function openDrawer(){
  lastFocus=document.activeElement; closeQV(true);
  scrim.hidden=false;requestAnimationFrame(()=>{scrim.classList.add('on');drawer.classList.add('on')});
  drawer.setAttribute('aria-hidden','false');lockScroll(true);
  setTimeout(()=>$('#dClose').focus(),60);
}
function closeDrawer(){
  scrim.classList.remove('on');drawer.classList.remove('on');drawer.setAttribute('aria-hidden','true');
  setTimeout(()=>{ if(!drawer.classList.contains('on')) scrim.hidden=true },320);
  lockScroll(false); if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
$('#cartBtn').addEventListener('click',openDrawer);
$('#dClose').addEventListener('click',closeDrawer);
scrim.addEventListener('click',()=>{closeDrawer();closeQV()});
$('#dGo').addEventListener('click',()=>{closeDrawer();setTimeout(()=>goTo('#vitrine'),350)});

function addToCart(it,qty=1){
  const f=cart.find(c=>c.key===it.key);
  if(f)f.qty+=qty;else cart.push({...it,qty});
  renderCart();
}
function totals(){
  const sub=cart.reduce((s,c)=>s+c.price*c.qty,0);
  const disc=coupon?+(sub*COUPONS[coupon].p).toFixed(2):0;
  const after=sub-disc;
  const ship=cart.length?(after>=FREE?0:SHIP):0;
  return {sub,disc,ship,total:after+ship,after};
}
function renderCart(){
  const n=cart.reduce((s,c)=>s+c.qty,0), t=totals();
  $('#cartCount').textContent=n;$('#dN').textContent=`(${n})`;
  $('#dEmpty').hidden=n>0;$('#dFoot').hidden=n===0;
  $('#lines').innerHTML=cart.map((c,i)=>`<li class="ln" style="${c.style||''}">
    <div class="la">${c.art}</div>
    <div><h3>${c.name}</h3>${c.note?`<span class="note">${c.note}</span>`:''}
    <div class="ln-r"><div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="Diminuir">−</button><span>${c.qty}</span><button type="button" data-q="1" data-i="${i}" aria-label="Aumentar">+</button></div><b class="ln-p">${brl(c.price*c.qty)}</b></div>
    <button class="rm" type="button" data-rm="${i}">Remover</button></div></li>`).join('');
  const missing=Math.max(0,FREE-t.after);
  $('#shipTxt').innerHTML=!n?`Frete grátis a partir de <b>${brl(FREE)}</b>.`:missing>0?`Faltam <b>${brl(missing)}</b> para o frete grátis.`:`<b>Frete grátis desbloqueado!</b> Você está no time dos que economizam.`;
  const pct=Math.min(1,t.after/FREE)*100;
  $('#shipFill').style.width=pct+'%';$('#shipTruck').style.left=Math.max(4,Math.min(96,pct))+'%';
  $('#sSub').textContent=brl(t.sub);
  $('#rowDisc').hidden=!coupon;if(coupon){$('#dLabel').textContent=COUPONS[coupon].l;$('#sDisc').textContent='-'+brl(t.disc)}
  $('#sShip').textContent=!n?'—':t.ship===0?'Grátis':brl(t.ship);
  $('#sTot').textContent=brl(t.total);
  const lines=cart.map(c=>`• ${c.qty}x ${c.name}${c.note?` (${c.note})`:''} - ${brl(c.price*c.qty)}`);
  const msg=`Olá, Caixa Aberta! Quero finalizar este pedido (site demonstrativo):\n${lines.join('\n')}\n\nSubtotal: ${brl(t.sub)}${coupon?`\nCupom ${coupon}: -${brl(t.disc)}`:''}\nFrete: ${t.ship===0?'grátis':brl(t.ship)}\nTotal: ${brl(t.total)}`;
  const fin=$('#finish');fin.href='https://wa.me/5500000000000?text='+encodeURIComponent(msg);fin.classList.toggle('is-off',!n);
}
$('#lines').addEventListener('click',e=>{
  const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');
  if(q){const c=cart[+q.dataset.i];c.qty+=+q.dataset.q;if(c.qty<=0)cart.splice(+q.dataset.i,1);renderCart()}
  if(r){cart.splice(+r.dataset.rm,1);renderCart()}
});
$('#coupon').addEventListener('submit',e=>{
  e.preventDefault();const v=$('#cpn').value.trim().toUpperCase(),m=$('#cmsg');
  if(COUPONS[v]){coupon=v;m.textContent='Cupom aplicado. Boa compra!';m.className='cmsg ok'}
  else{coupon=null;m.textContent=v?'Esse cupom não existe. Tente ABRE10.':'Digite um cupom.';m.className='cmsg bad'}
  renderCart();
});
renderCart();

/* voo até a sacola */
function fly(srcEl,html,style){
  const btn=$('#cartBtn');
  const bump=()=>{btn.classList.remove('bump');void btn.offsetWidth;btn.classList.add('bump')};
  if(RM||!hasGSAP||!srcEl){bump();return}
  const a=srcEl.getBoundingClientRect(),b=btn.getBoundingClientRect();
  const el=document.createElement('div');el.className='fly';el.setAttribute('style',style||'');
  el.innerHTML=html;document.body.appendChild(el);
  const s=Math.min(110,Math.max(70,a.width));
  gsap.set(el,{width:s,height:s,x:a.left+a.width/2-s/2,y:a.top+a.height/2-s/2,rotation:0});
  const tx=b.left+b.width/2-s/2,ty=b.top+b.height/2-s/2;
  gsap.timeline({onComplete:()=>{el.remove();bump()}})
    .to(el,{x:tx,duration:.85,ease:'power1.inOut'},0)
    .to(el,{y:Math.min(a.top,ty)-90,duration:.38,ease:'power2.out'},0)
    .to(el,{y:ty,duration:.47,ease:'power2.in'},.38)
    .to(el,{scale:.25,rotation:200,duration:.85,ease:'power1.in'},0);
}
function addProduct(id,srcEl,opt={}){
  const p=byId[id],pal=opt.pal||p.pal[0],price=opt.price??p.price;
  const key=id+'|'+pal[0]+'|'+price;
  const cn=p.pal.findIndex(x=>x[0]===pal[0]);
  addToCart({key,id,name:p.name,price,note:['Cor '+(['principal','alternativa 1','alternativa 2'][cn]||'')].join('')&&(opt.flash?'Oferta relâmpago':cn>0?'Cor alternativa':''),art:svgArt(id),style:pv(pal)+';--bgc:'+p.bg});
  fly(srcEl,svgArt(id),pv(pal)+';--bgc:'+p.bg);
  toast(`${p.name} foi para a sacola`);
}
grid.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),pk=e.target.closest('[data-peek]');
  if(a){const card=a.closest('.card');addProduct(a.dataset.add,card.querySelector('svg.pa'))}
  if(pk)openQV(pk.dataset.peek);
});
grid.addEventListener('dblclick',e=>{});

/* ---------- Espiar (quick view) ---------- */
const qv=$('#qv');let qvId=null,qvPal=null,qvLast=null;
function openQV(id){
  const p=byId[id];qvId=id;qvPal=p.pal[0];qvLast=document.activeElement;
  $('#qvArt').innerHTML=svgArt(id);$('#qvArt').style.cssText=pv(qvPal)+';--bgc:'+p.bg;
  $('#qvCat').textContent=p.cat.map(c=>c[0].toUpperCase()+c.slice(1)).join(' · ');
  $('#qvName').textContent=p.name;
  $('#qvPrice').innerHTML=brl(p.price)+(p.old?`<s>${brl(p.old)}</s>`:'');
  $('#qvDesc').textContent=p.desc;
  $('#qvList').innerHTML=p.list.map(l=>`<li>${l}</li>`).join('');
  $('#qvSw').innerHTML=p.pal.map((c,i)=>`<button type="button" class="sw" data-i="${i}" style="--a:${c[0]};--b2:${c[1]}" aria-label="Cor ${i+1}" aria-pressed="${i===0}"></button>`).join('');
  qv.classList.add('on');qv.setAttribute('aria-hidden','false');lockScroll(true);
  setTimeout(()=>$('#qvClose').focus(),60);
}
function closeQV(silent){
  if(!qv.classList.contains('on'))return;
  qv.classList.remove('on');qv.setAttribute('aria-hidden','true');
  if(!silent){lockScroll(false);if(qvLast&&qvLast.focus)qvLast.focus()}
}
$('#qvClose').addEventListener('click',()=>closeQV());
qv.addEventListener('click',e=>{if(e.target===qv)closeQV()});
$('#qvSw').addEventListener('click',e=>{
  const b=e.target.closest('.sw');if(!b)return;
  const p=byId[qvId];qvPal=p.pal[+b.dataset.i];
  $$('.sw',$('#qvSw')).forEach(s=>s.setAttribute('aria-pressed',s===b));
  $('#qvArt').style.cssText=pv(qvPal)+';--bgc:'+p.bg;
  if(hasGSAP&&!RM)gsap.fromTo('#qvArt svg',{rotation:-8,scale:.92},{rotation:0,scale:1,duration:.6,ease:'back.out(2)'});
});
$('#qvAdd').addEventListener('click',()=>{
  const id=qvId,pal=qvPal;
  addProduct(id,$('#qvArt svg'),{pal});
  closeQV();setTimeout(openDrawer,RM?0:950);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(qv.classList.contains('on'))closeQV();
    else if(drawer.classList.contains('on'))closeDrawer();
    else closeMenu();
  }
  if(e.key==='Tab'){
    const box=qv.classList.contains('on')?$('#qvCard'):drawer.classList.contains('on')?drawer:null;
    if(!box)return;
    const f=$$('button:not([disabled]),a[href],input,textarea',box).filter(x=>x.offsetParent!==null);
    if(!f.length)return;const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

/* ---------- Oferta relâmpago ---------- */
const FL=[{id:'luminaria',price:104.9,off:'-30%',stock:12,max:40},{id:'tenis',price:195.9,off:'-30%',stock:7,max:30},{id:'vela',price:41.9,off:'-40%',stock:19,max:50}];
const fg=$('#flashGrid');
function renderFlash(){
  fg.innerHTML=FL.map((f,i)=>{const p=byId[f.id];return `<article class="fcard ${f.stock<=0?'sold':''}" data-f="${i}" style="${pv(p.pal[0])};--bgc:${p.bg}">
  <div class="fart"><span class="badge b-pink">${f.off}</span>${svgArt(f.id)}</div>
  <div class="fbody"><h3>${p.name}</h3><div class="price"><b>${brl(f.price)}</b><s>${brl(p.price)}</s></div>
  <p class="stock">${f.stock>0?`Restam <span>${f.stock}</span> unidades`:'Esgotado nesta oferta'}</p><div class="stock-bar"><i style="--w:${f.stock/f.max*100}%"></i></div>
  <button class="add" type="button" data-fadd="${i}">${f.stock>0?'Pegar a oferta':'Esgotado'}</button></div></article>`}).join('');
}
renderFlash();
fg.addEventListener('click',e=>{
  const b=e.target.closest('[data-fadd]');if(!b)return;
  const f=FL[+b.dataset.fadd];if(f.stock<=0)return;
  const card=b.closest('.fcard');
  addProduct(f.id,card.querySelector('svg.pa'),{price:f.price,flash:1});
  f.stock--;
  const sp=card.querySelector('.stock span');
  if(sp)sp.textContent=f.stock;card.querySelector('.stock-bar i').style.setProperty('--w',f.stock/f.max*100+'%');
  if(f.stock<=0){card.classList.add('sold');card.querySelector('.stock').textContent='Esgotado nesta oferta';b.textContent='Esgotado'}
});
let end=Date.now()+((2*60+47)*60+13)*1000;
const pad=n=>String(n).padStart(2,'0');
function tick(){
  let s=Math.max(0,Math.floor((end-Date.now())/1000));
  if(s===0&&end<Date.now()){end=Date.now()+3*3600*1000;s=3*3600}
  $('#cH').textContent=pad(Math.floor(s/3600));$('#cM').textContent=pad(Math.floor(s%3600/60));$('#cS').textContent=pad(s%60);
}
tick();setInterval(tick,1000);

/* ---------- Caixa de presente ---------- */
const GIFT=['caneca','vela','vaso','carteira','almofada','garrafa'];
const picks=[];let closed=false;
$('#gPicks').innerHTML=GIFT.map(id=>{const p=byId[id];return `<button type="button" class="gp" data-g="${id}" aria-pressed="false" style="${pv(p.pal[0])};--bgc:${p.bg}">${svgArt(id)}<b>${p.name}</b><small>${brl(p.price)}</small></button>`}).join('');
const SLOTX=[62,155,248];
$('#slotsBase').innerHTML=SLOTX.map(x=>`<g class="slot" transform="translate(${x} 60)"><circle cx="50" cy="60" r="38" fill="none" stroke="#1b1030" stroke-width="3" stroke-dasharray="6 8" opacity=".5"/><text x="50" y="72" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="#1b1030" opacity=".4">?</text></g>`).join('');
const lidAnim=()=>{
  const lid=$('#lid'),items=$('#boxItems'),tag=$('#tagG');
  if(hasGSAP&&!RM){
    gsap.to(lid,{y:closed?0:-150,rotation:closed?0:-6,svgOrigin:'210 150',duration:.7,ease:closed?'bounce.out':'power3.out'});
    gsap.to(items,{y:closed?120:0,duration:.6,ease:'power2.inOut'});
    gsap.to(tag,{opacity:closed?1:0,duration:.4,delay:closed?.5:0});
  }else{
    lid.setAttribute('transform',closed?'':'translate(0 -150)');items.setAttribute('transform',closed?'translate(0 120)':'');tag.setAttribute('opacity',closed?1:0);
  }
  $('#gToggle').textContent=closed?'Abrir caixa':'Fechar caixa';
  hint();
};
function hint(){
  $('#giftHint').textContent=closed?'Caixa fechada com laço e cartão. Pronta para presentear.':picks.length<3?`Caixa aberta. Faltam ${3-picks.length} ${3-picks.length===1?'item':'itens'} para encher.`:'Caixa cheia! Feche e adicione à sacola.';
}
function renderBox(){
  const g=$('#boxItems');
  g.innerHTML=picks.map((id,i)=>`<g class="gi">${nestedArt(id,SLOTX[i]-4,52,108)}</g>`).join('');
  $$('.slot').forEach((s,i)=>s.style.opacity=picks[i]?0:1);
  if(hasGSAP&&!RM&&!closed){const els=$$('.gi',g);const last=els[els.length-1];if(last&&lastAdded)gsap.from(last,{y:-80,opacity:0,duration:.55,ease:'back.out(1.8)'})}
  $$('.gp').forEach(b=>{const on=picks.includes(b.dataset.g);b.setAttribute('aria-pressed',on);b.classList.toggle('off',!on&&picks.length>=3)});
  $('#gCount').textContent=picks.length+'/3';
  const sum=picks.reduce((s,id)=>s+byId[id].price,0);
  $('#gOld').textContent=sum?brl(sum):'';$('#gNew').textContent=brl(sum*.9);
  $('#gAdd').disabled=picks.length<3;
  hint();
}
let lastAdded=false;
$('#gPicks').addEventListener('click',e=>{
  const b=e.target.closest('.gp');if(!b)return;const id=b.dataset.g,i=picks.indexOf(id);
  if(i>-1){picks.splice(i,1);lastAdded=false}
  else if(picks.length>=3){toast('A caixa já tem 3 itens. Tire um para trocar.');return}
  else{if(closed){closed=false;lidAnim()}picks.push(id);lastAdded=true}
  renderBox();
});
$('#gToggle').addEventListener('click',()=>{
  if(!closed&&picks.length<3){toast('Escolha 3 itens antes de fechar a caixa.');return}
  closed=!closed;lidAnim();
});
const gTo=$('#gTo'),gMsg=$('#gMsg');
function card(){
  const to=gTo.value.trim()||'você';
  $('#gcTo').textContent=to;$('#tagName').textContent=to.slice(0,14);
  $('#gcMsg').textContent=gMsg.value.trim()||'Sua mensagem aparece aqui, do jeitinho que vai no cartão.';
  $('#gLeft').textContent=90-gMsg.value.length;
}
gTo.addEventListener('input',card);gMsg.addEventListener('input',card);
$('#gAdd').addEventListener('click',()=>{
  if(picks.length<3)return;
  const sum=picks.reduce((s,id)=>s+byId[id].price,0),price=+(sum*.9).toFixed(2);
  const to=gTo.value.trim(),msg=gMsg.value.trim();
  if(!closed){closed=true;lidAnim()}
  const names=picks.map(id=>byId[id].name).join(' + ');
  const miniArt=`<svg viewBox="0 0 200 200" class="pa" aria-hidden="true"><g stroke="#1b1030" stroke-width="6" stroke-linejoin="round"><rect x="30" y="90" width="140" height="90" fill="#ff3d71"/><rect x="85" y="90" width="30" height="90" fill="#ffd23f"/><rect x="22" y="62" width="156" height="32" fill="#4b2bff"/><rect x="85" y="62" width="30" height="32" fill="#ffd23f"/></g></svg>`;
  setTimeout(()=>{
    addToCart({key:'box|'+Date.now(),id:'box',name:'Caixa de presente com 3 itens',price,note:names+(to?` · Para: ${to}`:'')+(msg?` · Cartão: “${msg}”`:''),art:miniArt,style:'--bgc:#ffeab8'});
    fly($('#giftBox'),miniArt,'--bgc:#ffeab8');toast('Caixa de presente na sacola, com cartão!');
    setTimeout(()=>{picks.length=0;gTo.value='';gMsg.value='';closed=false;lastAdded=false;card();renderBox();lidAnim()},RM?0:1400);
  },RM?0:900);
});
card();renderBox();
if(hasGSAP&&!RM)gsap.set('#lid',{y:-150,rotation:-6,svgOrigin:'210 150'});else $('#lid').setAttribute('transform','translate(0 -150)');

/* ---------- Avaliações ---------- */
const CM=[
 {n:'Camila A.',c:'#ffd23f',prod:'Caneca Bom Dia Torto',t:'Chegou antes do prazo e a embalagem estava linda. Comprei de novo na semana seguinte, agora de presente pra minha irmã.',s:5,w:'há 2 dias',l:48,rep:'Camila, que bom! A caneca torta agradece o carinho. Quando quiser outra cor, é só chamar por aqui. — Sofia, atendimento'},
 {n:'Rodrigo F.',c:'#ff3d71',prod:'Tênis Calçada Boa',t:'Troquei o tamanho sem nenhuma dor de cabeça. Mandaram o código de postagem em minutos. Atendimento nota 10.',s:5,w:'há 4 dias',l:31,rep:'Foi um prazer, Rodrigo! Troca boa é troca sem burocracia. — Léo, atendimento'},
 {n:'Beatriz L.',c:'#b9a8ff',prod:'Vaso Respiro',t:'Os produtos são exatamente como nas fotos. Qualidade acima do preço, e a plantinha já se mudou pra lá.',s:5,w:'há 1 semana',l:27},
 {n:'Thiago M.',c:'#9be7ff',prod:'Caixa de presente',t:'Montei a caixa pro aniversário da minha mãe. O cartão com a mensagem foi o que mais emocionou. Voltarei.',s:5,w:'há 1 semana',l:62,rep:'Que lindo, Thiago! Diz pra ela que a caixa foi montada com o mesmo carinho. — Sofia, atendimento'},
 {n:'Juliana P.',c:'#ffd9e3',prod:'Luminária Abajur Pop',t:'A luz é quentinha e a cor é mais bonita ao vivo. Só demorou um dia a mais que o previsto, mas avisaram direitinho.',s:4,w:'há 2 semanas',l:14}
];
let sortBy='recent';
function renderCM(){
  const arr=CM.map((c,i)=>({...c,i}));
  if(sortBy==='likes')arr.sort((a,b)=>b.l-a.l);
  $('#thread').innerHTML=arr.map(c=>`<li class="cm" data-i="${c.i}"><div class="cm-top"><span class="av" style="--c:${c.c}">${c.n[0]}</span><div class="cm-who"><b>${c.n}</b><small>comprou: ${c.prod} · ${c.w}</small></div><span class="cm-stars" aria-label="${c.s} de 5">${'★'.repeat(c.s)}${'☆'.repeat(5-c.s)}</span></div><p class="t">${c.t.replace(/</g,'&lt;')}</p><div class="cm-act"><button class="like" type="button" aria-pressed="${!!c.liked}" data-like="${c.i}">♥ <span>${c.l}</span></button></div>${c.rep?`<div class="reply"><b>Caixa Aberta <i>loja</i></b><p>${c.rep}</p></div>`:''}</li>`).join('');
}
renderCM();
$('#thread').addEventListener('click',e=>{
  const b=e.target.closest('[data-like]');if(!b)return;
  const c=CM[+b.dataset.like];c.liked=!c.liked;c.l+=c.liked?1:-1;
  b.setAttribute('aria-pressed',c.liked);b.querySelector('span').textContent=c.l;
  if(hasGSAP&&!RM)gsap.fromTo(b,{scale:1.25},{scale:1,duration:.4,ease:'back.out(3)'});
});
$$('.chip').forEach(b=>b.addEventListener('click',()=>{$$('.chip').forEach(x=>x.classList.toggle('is-on',x===b));sortBy=b.dataset.sort;renderCM()}));
$('#cform').addEventListener('submit',e=>{
  e.preventDefault();const n=$('#cName').value.trim()||'Visitante',t=$('#cText').value.trim();
  if(!t){toast('Escreva um comentário primeiro.');return}
  CM.unshift({n,c:'#ffd23f',prod:'sua compra',t,s:5,w:'agora',l:0});sortBy='recent';
  $$('.chip').forEach(x=>x.classList.toggle('is-on',x.dataset.sort==='recent'));
  renderCM();e.target.reset();toast('Comentário publicado (só nesta demonstração)');
  if(hasGSAP&&!RM)gsap.from('#thread .cm:first-child',{y:-30,opacity:0,duration:.6,ease:'back.out(1.6)',clearProps:'all'});
});

/* ---------- Rastreio ---------- */
const STEPS=[['Pedido confirmado','Pagamento aprovado e pedido recebido.'],['Separando e embalando','Nossa equipe está embalando com cuidado.'],['Saiu do centro de distribuição','Já está com a transportadora.'],['Em rota de entrega','O entregador está a caminho do seu endereço.'],['Entregue','Pedido entregue. Esperamos que você ame!']];
const WHEN=['Seg, 09:12','Seg, 14:40','Ter, 07:05','Qua, 08:30','Qua, 15:10'];
function track(code){
  code=code.trim().toUpperCase();const err=$('#terr');
  if(code.length<4){err.textContent='O código precisa ter pelo menos 4 caracteres.';return}
  err.textContent='';
  let h=0;for(const ch of code)h=(h*31+ch.charCodeAt(0))%97;
  const stage=code==='CX-48213'?3:(h%5)+1;
  $('#tout').innerHTML=`<div class="t-head"><div><h3>Pedido ${code.replace(/</g,'')}</h3><p>Previsão de entrega: quarta-feira · Transportadora Caixa Veloz (fictícia)</p></div><span class="t-pill">${stage===5?'Entregue':'Em andamento'}</span></div>
  <ol class="tl"><i class="tl-fill"></i>${STEPS.map((s,i)=>`<li class="ts ${i<stage-1?'done':i===stage-1?'now':'wait'}"><span class="dot">${i<stage-1||stage===5&&i===4?'✓':i+1}</span><div><b>${s[0]}</b><span>${i<stage?WHEN[i]+' · ':'Previsto · '}${s[1]}</span></div></li>`).join('')}</ol>`;
  const fill=$('.tl-fill'),tl=$('.tl'),dots=$$('.ts .dot');
  const hgt=()=>{const a=dots[0].getBoundingClientRect(),b=dots[stage-1].getBoundingClientRect();return b.top-a.top};
  if(hasGSAP&&!RM){
    gsap.from('.ts',{x:-20,opacity:0,stagger:.12,duration:.5,ease:'power2.out'});
    gsap.fromTo(fill,{height:0},{height:hgt(),duration:1.1,ease:'power3.inOut',delay:.2});
  }else fill.style.height=hgt()+'px';
}
$('#tform').addEventListener('submit',e=>{e.preventDefault();track($('#tcode').value)});
$('#tdemo').addEventListener('click',()=>{$('#tcode').value='CX-48213';track('CX-48213')});

/* ---------- Newsletter ---------- */
$('#news').addEventListener('submit',e=>{e.preventDefault();$('#nmsg').textContent='Pronto! Use ABRE10 na sacola (demonstração, nada foi enviado).';e.target.reset()});

/* ---------- Menu e âncoras ---------- */
const menuBtn=$('#menuBtn'),mnav=$('#mnav');
function closeMenu(){menuBtn.setAttribute('aria-expanded','false');mnav.classList.remove('on');menuBtn.setAttribute('aria-label','Abrir menu')}
menuBtn.addEventListener('click',()=>{const o=menuBtn.getAttribute('aria-expanded')!=='true';menuBtn.setAttribute('aria-expanded',o);mnav.classList.toggle('on',o);menuBtn.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
const hh=()=>$('#top').offsetHeight;
function goTo(sel){
  const el=$(sel);if(!el)return;
  // seções sticky ficam fixas: alvo calculado pela posição real em fluxo
  let y=el.getBoundingClientRect().top+scrollY;
  const off=sel==='#oferta'?0:-hh()+(el.classList.contains('sheet')?2:0);
  if(sel==='#oferta')y=el.getBoundingClientRect().top+scrollY;
  const target=y+off;
  if(lenis&&!RM)lenis.scrollTo(target,{duration:1.3,easing:t=>1-Math.pow(1-t,4),force:true});
  else window.scrollTo({top:target,behavior:RM?'auto':'smooth'});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const h=a.getAttribute('href');if(h.length<2)return;
  const el=$(h);if(!el)return;
  e.preventDefault();closeMenu();goTo(h);
});

/* ---------- Movimento ---------- */
if(window.Lenis&&!RM){
  lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});
  if(hasGSAP&&window.ScrollTrigger){
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  }else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
if(hasGSAP&&window.ScrollTrigger&&!RM){
  // entrada do hero
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hero .eyebrow',{y:20,opacity:0,duration:.6})
    .from('.hero h1',{y:50,opacity:0,duration:.9},'-=.4')
    .from('.hero .sub,.hero .cta-row,.hero .chips li',{y:24,opacity:0,duration:.6,stagger:.07},'-=.5')
    .from('#heroBox #hbFront,#heroBox #hbBack',{y:60,opacity:0,duration:.8},'-=1')
    .from('#heroBox .hi',{y:90,opacity:0,duration:.9,stagger:.12,ease:'back.out(1.5)'},'-=.6')
    .from('.seal',{scale:0,rotation:-90,duration:.8,ease:'back.out(2)'},'-=.5');
  // flutuar itens da caixa
  $$('#heroBox .hi').forEach((el,i)=>gsap.to(el,{y:'-=14',rotation:+el.dataset.d/3,svgOrigin:'280 250',duration:2.2+i*.4,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1.6+i*.2}));
  gsap.to('#flapL',{rotation:-5,svgOrigin:'90 270',duration:1.8,ease:'sine.inOut',yoyo:true,repeat:-1});
  gsap.to('#flapR',{rotation:5,svgOrigin:'470 270',duration:1.8,ease:'sine.inOut',yoyo:true,repeat:-1});
  // parallax do mouse
  if(matchMedia('(hover:hover)').matches){
    const art=$('.hero-art');
    art.closest('.hero').addEventListener('pointermove',e=>{
      const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      gsap.to('#heroBox',{x:x*16,y:y*10,rotation:x*2,duration:.8,ease:'power2.out',overwrite:'auto'});
    });
  }
  // revelações
  gsap.set('.vhead>*,.seals-h,.seal-grid li,.gift-form>*,.rev-side>*,.cm,.track-form>*',{willChange:'transform,opacity'});
  ScrollTrigger.batch('.vhead>*,.seals-h,.seal-grid li,.gift-form>*,.rev-side>*,.cm,.track-form>*,.flash-head>*',{
    start:'top 90%',once:true,
    onEnter:els=>gsap.from(els,{y:40,opacity:0,duration:.7,stagger:.08,ease:'power3.out',clearProps:'transform,opacity,willChange'})
  });
  ScrollTrigger.batch('.card,.fcard',{start:'top 92%',once:true,
    onEnter:els=>gsap.from(els,{y:50,opacity:0,rotation:()=>gsap.utils.random(-3,3),duration:.7,stagger:.07,ease:'back.out(1.4)',clearProps:'transform,opacity'})});
  // sobreposição: hero e oferta recuam quando a próxima folha cobre
  const mm=gsap.matchMedia();
  mm.add('(min-width:901px) and (min-height:700px)',()=>{
    gsap.to('.hero-in',{scale:.93,y:-30,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:'.vitrine',start:'top bottom',end:'top top',scrub:true}});
    gsap.to('.flash-in',{scale:.94,y:-20,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:'.gift',start:'top bottom',end:'top 20%',scrub:true}});
  });
  // relógio: pulso nos segundos
  gsap.to('#cS',{scale:1.06,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut',transformOrigin:'50% 60%'});
  addEventListener('load',()=>ScrollTrigger.refresh());
}
/* nav ativa */
const navs=$$('.nav a');
const secs=['vitrine','oferta','presente','avaliacoes','rastreio'].map(id=>document.getElementById(id));
function setActive(){
  const y=scrollY+hh()+innerHeight*.25;let cur=null;
  secs.forEach(s=>{if(s.getBoundingClientRect().top+scrollY<=y)cur=s.id});
  navs.forEach(a=>a.classList.toggle('is-on',a.dataset.nav===cur));
}
addEventListener('scroll',setActive,{passive:true});setActive();
})();
