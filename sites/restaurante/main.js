(()=>{
document.documentElement.classList.add('js');
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ================= ícones simples (viewBox 64) ================= */
const K='#2b1a10',P='#fbf4e8';
const st=`stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const ICON={
 bowl:(a,b)=>`<path d="M10 30h44a22 22 0 0 1-44 0z" fill="${P}" ${st}/><path d="M13 30c4-7 9-7 13 0s10 7 14 0 8-5 11 0z" fill="${a}" ${st}/><ellipse cx="26" cy="21" rx="6" ry="2.6" fill="${b}" transform="rotate(-25 26 21)"/><ellipse cx="38" cy="19" rx="6" ry="2.6" fill="${b}" transform="rotate(25 38 19)"/>`,
 plate:(a,b)=>`<circle cx="32" cy="32" r="25" fill="${P}" ${st}/><circle cx="32" cy="32" r="18" fill="none" stroke="rgba(43,26,16,.25)"/><path d="M20 34c0-8 7-12 13-10s10 8 6 13-14 6-19-3z" fill="${a}" ${st}/><ellipse cx="38" cy="24" rx="6" ry="2.4" fill="${b}" transform="rotate(30 38 24)"/><ellipse cx="25" cy="39" rx="5" ry="2.2" fill="${b}" transform="rotate(-20 25 39)"/>`,
 fish:(a,b)=>`<circle cx="32" cy="32" r="25" fill="${P}" ${st}/><path d="M14 32c8-9 20-9 28 0-8 9-20 9-28 0zM42 32l8-7v14z" fill="${a}" ${st}/><circle cx="21" cy="30" r="1.6" fill="${K}"/><path d="M44 46a8 8 0 0 0 8-8z" fill="${b}" ${st}/>`,
 leg:(a,b)=>`<circle cx="32" cy="32" r="25" fill="${P}" ${st}/><path d="M18 36c-2-9 5-15 13-13 7 2 8 9 3 12l-3 3c-3 3-12 4-13-2z" fill="${a}" ${st}/><path d="M36 33l9 9" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="47" cy="44" r="3.5" fill="${P}" ${st}/><ellipse cx="42" cy="22" rx="5" ry="2.2" fill="${b}" transform="rotate(30 42 22)"/>`,
 greens:(a,b)=>`<circle cx="32" cy="32" r="25" fill="${P}" ${st}/><path d="M19 32c1-8 8-12 14-9 7 2 10 9 5 14-5 6-17 5-19-5z" fill="${a}" ${st}/><circle cx="29" cy="30" r="3.6" fill="${b}" ${st}/><circle cx="38" cy="35" r="3" fill="${b}" ${st}/><path d="M24 26c3-3 6-3 8-1" stroke="${K}" fill="none" stroke-width="1.6"/>`,
 slice:(a,b)=>`<path d="M10 46V30l44-9v25z" fill="${a}" ${st}/><path d="M10 38l44-9v6l-44 9z" fill="${b}" ${st}/><path d="M10 30l44-9" stroke="${K}" stroke-width="2"/><circle cx="26" cy="21" r="4" fill="#b5482a" ${st}/><path d="M26 17v-3" stroke="#4b5a28" stroke-width="2" stroke-linecap="round"/>`,
 tart:(a,b)=>`<circle cx="32" cy="32" r="25" fill="#d99a3d" ${st}/><circle cx="32" cy="32" r="19" fill="${a}" ${st}/><circle cx="25" cy="28" r="5.5" fill="${b}" ${st}/><circle cx="36" cy="26" r="5.5" fill="${b}" ${st}/><circle cx="31" cy="37" r="5.5" fill="${b}" ${st}/><circle cx="42" cy="36" r="4.5" fill="${b}" ${st}/>`,
 candy:(a,b)=>`<path d="M8 46h48l-4-8H12z" fill="${P}" ${st}/><circle cx="20" cy="32" r="9" fill="${a}" ${st}/><circle cx="35" cy="30" r="9" fill="${a}" ${st}/><circle cx="46" cy="35" r="7" fill="${a}" ${st}/><g fill="${b}"><circle cx="17" cy="29" r="1.4"/><circle cx="23" cy="34" r="1.4"/><circle cx="33" cy="27" r="1.4"/><circle cx="38" cy="33" r="1.4"/><circle cx="45" cy="33" r="1.2"/></g>`,
 cup:(a,b)=>`<ellipse cx="30" cy="50" rx="22" ry="5" fill="${P}" ${st}/><path d="M12 24h34v10a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15z" fill="${P}" ${st}/><path d="M46 28h4a6 6 0 0 1 0 12h-6" fill="none" ${st}/><ellipse cx="29" cy="25" rx="16" ry="3.2" fill="${a}" ${st}/><path d="M22 18c-3-3 3-5 0-9M31 18c-3-3 3-5 0-9" fill="none" stroke="${b}" stroke-width="2" stroke-linecap="round"/>`,
 croissant:(a,b)=>`<path d="M6 40c2-14 14-22 26-22s24 8 26 22c-4 4-8 2-10-2-3 6-8 6-11 2-3 4-8 4-11-2-2 4-6 6-10 2z" fill="${a}" ${st}/><path d="M22 22l4 15M32 18v20M42 22l-4 15" stroke="${K}" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="32" cy="12" r="2.4" fill="${b}"/>`,
 box:(a,b)=>`<rect x="10" y="26" width="44" height="26" rx="3" fill="${a}" ${st}/><rect x="7" y="19" width="50" height="10" rx="3" fill="${a}" ${st}/><path d="M32 19v33" stroke="${b}" stroke-width="6"/><path d="M32 19c-6-10-14-5-9 0zM32 19c6-10 14-5 9 0z" fill="${b}" ${st}/>`,
 basket:(a,b)=>`<ellipse cx="24" cy="26" rx="12" ry="7" fill="${b}" ${st} transform="rotate(-20 24 26)"/><ellipse cx="42" cy="24" rx="12" ry="7" fill="${b}" ${st} transform="rotate(20 42 24)"/><path d="M8 32h48l-5 20H13z" fill="${a}" ${st}/><path d="M12 40h40M14 46h36M24 32l-2 20M34 32v20M44 32l2 20" stroke="${K}" stroke-width="1.4" fill="none"/>`,
 cake3:(a,b)=>`<rect x="8" y="42" width="48" height="12" rx="3" fill="${a}" ${st}/><rect x="15" y="30" width="34" height="12" rx="3" fill="${b}" ${st}/><rect x="22" y="19" width="20" height="11" rx="3" fill="${a}" ${st}/><circle cx="32" cy="14" r="4" fill="#b5482a" ${st}/>`,
 bun:(a,b)=>`<path d="M8 40c0-16 11-24 24-24s24 8 24 24z" fill="${a}" ${st}/><path d="M8 40h48v6a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="${b}" ${st}/><path d="M18 26c3-5 8-7 13-7" stroke="rgba(255,255,255,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 lunch:(a,b)=>`<rect x="8" y="16" width="48" height="34" rx="6" fill="${P}" ${st}/><rect x="13" y="21" width="21" height="24" rx="3" fill="${a}" ${st}/><rect x="37" y="21" width="14" height="11" rx="3" fill="${b}" ${st}/><rect x="37" y="35" width="14" height="10" rx="3" fill="#d99a3d" ${st}/>`,
 loaf:(a,b)=>`<path d="M6 40c0-12 10-20 26-20s26 8 26 20c0 6-6 8-26 8S6 46 6 40z" fill="${a}" ${st}/><path d="M18 28l5 10M30 25l4 12M42 28l-1 10" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`,
 pot:(a,b)=>`<path d="M10 28h44v14a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z" fill="#b9bdc2" ${st}/><rect x="6" y="24" width="52" height="7" rx="3.5" fill="#c9cdd2" ${st}/><path d="M6 36H3M58 36h3" ${st}/><path d="M22 18c-3-3 3-5 0-9M32 18c-3-3 3-5 0-9M42 18c-3-3 3-5 0-9" fill="none" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="43" r="5" fill="${b}"/>`
};
const icon=(k,a,b)=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ICON[k](a,b)}</svg>`;

/* ================= HERO: mesa vista de cima ================= */
function sprig(len,n,col='#5d7030'){
  let s=`<path d="M0 0H${len}" stroke="#4b5a28" stroke-width="2.4" stroke-linecap="round"/>`;
  for(let i=1;i<=n;i++){const x=len*i/(n+.5);s+=`<ellipse cx="${x+8}" cy="0" rx="10" ry="2.7" fill="${col}" transform="rotate(-36 ${x} 0)"/><ellipse cx="${x+8}" cy="0" rx="10" ry="2.7" fill="${col}" transform="rotate(36 ${x} 0)"/>`}
  return s+`<ellipse cx="${len+6}" cy="0" rx="8" ry="2.4" fill="${col}"/>`;
}
function buildScene(){
  const r=rng(7);
  const L=(d,x,y,rot,inner)=>`<g class="sl" data-d="${d}"><g class="ml" data-d="${d}"><g transform="translate(${x} ${y}) rotate(${rot})">${inner}</g></g></g>`;
  const meringue=Array.from({length:9},(_,i)=>{const a=i/9*Math.PI*2;return`<circle cx="${Math.cos(a)*56}" cy="${Math.sin(a)*56}" r="17" fill="#fffaf0" stroke="#ead9b4" stroke-width="2"/><circle cx="${Math.cos(a)*56+4}" cy="${Math.sin(a)*56-3}" r="5" fill="#d9a05a" opacity=".6"/>`}).join('')+`<circle r="24" fill="#fffaf0" stroke="#ead9b4" stroke-width="2"/><circle cx="3" cy="-4" r="7" fill="#d9a05a" opacity=".6"/>`;
  const plate=`<circle cx="9" cy="16" r="214" fill="#2b1a10" opacity=".1"/><circle r="210" fill="#fbf4e8" stroke="#e0cdab" stroke-width="2"/><circle r="170" fill="none" stroke="#e8d9bd" stroke-width="2"/><circle r="158" fill="#f8eedb" stroke="#ead9bb"/><circle r="116" fill="#d99a3d"/><circle r="109" fill="none" stroke="#b9792a" stroke-width="3" stroke-dasharray="5 10"/><circle r="98" fill="#e8b552"/><circle r="86" fill="#f4dc7a"/>${meringue}<g fill="#b5482a" stroke="#8f3a22" stroke-width="2"><circle cx="-92" cy="-70" r="9"/><circle cx="-80" cy="-84" r="8"/><circle cx="-104" cy="-56" r="8"/></g><g transform="translate(-130 100) rotate(-35)">${sprig(110,6)}</g>`;
  const cup=`<circle cx="6" cy="10" r="76" fill="#2b1a10" opacity=".1"/><circle r="74" fill="#fbf4e8" stroke="#e0cdab" stroke-width="2"/><circle r="56" fill="none" stroke="#e8d9bd" stroke-width="2"/><path d="M44 -12H66a14 14 0 0 1 0 28H46" fill="none" stroke="#d9c6a3" stroke-width="12" stroke-linecap="round"/><path d="M44 -12H66a14 14 0 0 1 0 28H46" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/><circle r="46" fill="#fffaf0" stroke="#d9c6a3" stroke-width="2"/><circle r="36" fill="#5a3420"/><path d="M-22 -14a28 28 0 0 1 26-16" fill="none" stroke="#b98a5a" stroke-width="5" stroke-linecap="round" opacity=".8"/><ellipse cx="62" cy="52" rx="20" ry="7" fill="#c9ccd0" stroke="#aeb3b8" stroke-width="2" transform="rotate(28 62 52)"/>`;
  const fork=`<path d="M-3 -40H3L9 110Q9 120 0 120Q-9 120 -9 110Z" fill="#cfd2d6" stroke="#aeb3b8" stroke-width="2" transform="translate(0 0)"/><path d="M-17 -130h6v66q0 10 5 12l0 -78h6v78q5 -2 5 -12v-66h6v70q0 18 -14 24v24h-4v-24q-14 -6 -14 -24z" transform="translate(5 -10) scale(1 .96)" fill="#cfd2d6" stroke="#aeb3b8" stroke-width="2"/>`;
  const knife=`<path d="M-8 -140q18 10 16 90v30h-16z" fill="#d6d9dd" stroke="#aeb3b8" stroke-width="2"/><rect x="-8" y="-24" width="16" height="140" rx="8" fill="#cfd2d6" stroke="#aeb3b8" stroke-width="2"/>`;
  const napkin=`<rect x="-80" y="-110" width="160" height="220" rx="6" fill="#fbf4e8" stroke="#e0cdab" stroke-width="2"/><rect x="-80" y="-84" width="160" height="12" fill="#6a7d3a" opacity=".85"/><rect x="-80" y="-62" width="160" height="4" fill="#6a7d3a" opacity=".85"/><rect x="-80" y="70" width="160" height="12" fill="#6a7d3a" opacity=".85"/>`;
  const glass=`<circle cx="5" cy="9" r="44" fill="#2b1a10" opacity=".08"/><circle r="42" fill="#dcebe8" fill-opacity=".55" stroke="#9db8b4" stroke-width="2.5"/><circle r="32" fill="#eef7f4" fill-opacity=".5" stroke="#bad0cc"/><path d="M-22 -14a26 26 0 0 1 18-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="10" r="12" fill="#f2dc6a" stroke="#d9b93a" stroke-width="2"/><path d="M14 10l8-8M14 10v-11M14 10l-8-8" stroke="#d9b93a" stroke-width="1.4"/>`;
  const sliceP=`<circle cx="5" cy="9" r="74" fill="#2b1a10" opacity=".09"/><circle r="72" fill="#fbf4e8" stroke="#e0cdab" stroke-width="2"/><circle r="54" fill="none" stroke="#e8d9bd"/><path d="M-30 30L40 -4A44 44 0 0 1 22 38Z" fill="#6b3a1e" stroke="#4a2412" stroke-width="2"/><path d="M-30 30L40 -4" stroke="#f1b6bd" stroke-width="9" stroke-linecap="round"/><circle cx="18" cy="-4" r="8" fill="#b5482a" stroke="#8f3a22" stroke-width="2"/>`;
  const olives=`<circle cx="3" cy="7" r="40" fill="#2b1a10" opacity=".08"/><circle r="38" fill="#fbf4e8" stroke="#e0cdab" stroke-width="2"/><circle r="28" fill="#f3e6cc"/><g fill="#6a7d3a" stroke="#4b5a28" stroke-width="2"><ellipse cx="-8" cy="-6" rx="9" ry="7"/><ellipse cx="9" cy="-2" rx="9" ry="7"/><ellipse cx="-1" cy="10" rx="9" ry="7"/></g><g fill="#b5482a"><circle cx="-8" cy="-6" r="2.6"/><circle cx="9" cy="-2" r="2.6"/><circle cx="-1" cy="10" r="2.6"/></g>`;
  let flour='';for(let i=0;i<80;i++){const x=r()*640,y=r()*640,rr=.8+r()*2.4;flour+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="#fffaf0" opacity="${(.5+r()*.5).toFixed(2)}"/>`}
  flour+=`<circle cx="70" cy="610" r="40" fill="#fffaf0" opacity=".35"/><circle cx="110" cy="620" r="24" fill="#fffaf0" opacity=".4"/>`;
  $('#scene').innerHTML=`<svg viewBox="0 0 640 640">
    ${L(.25,150,430,-14,napkin)}
    ${L(.6,330,330,0,plate)}
    ${L(.9,64,330,-4,fork)}
    ${L(.9,606,420,5,knife)}
    ${L(1.3,566,104,0,cup)}
    ${L(1.1,572,574,0,glass)}
    ${L(1.2,86,570,0,sliceP)}
    ${L(1,108,96,0,olives)}
    ${L(1.9,380,610,-18,sprig(130,7))}
    ${L(2.2,0,0,0,flour)}
  </svg>`;
}
buildScene();

/* aberto agora / hoje */
(function(){
  const d=new Date(),w=d.getDay(),h=d.getHours()+d.getMinutes()/60;
  const close={0:17,1:0,2:18,3:18,4:18,5:22,6:22}[w];
  const open=close&&h>=11.5&&h<close;
  const dn=['domingo','segunda','terça','quarta','quinta','sexta','sábado'][w];
  $('#openNow').textContent=open?`Aberto agora, até ${String(close).padStart(2,'0')}h`:(w===1?'Hoje fechado, abrimos amanhã às 11h30':'Abrimos hoje às 11h30');
  if(!open)$('#liveDot').classList.add('off');
  $('#todayD').textContent=`Hoje na mesa · ${dn}`;
})();

/* hero sticky só se couber na tela */
const hero=$('#mesa');
function chkHero(){hero.classList.remove('free');if(hero.offsetHeight>innerHeight+4)hero.classList.add('free')}
addEventListener('resize',chkHero);chkHero();

/* ================= CARDÁPIO ================= */
const MENU={
 almoco:[
  ['bowl','#e8943a','#6a7d3a','Moqueca de banana-da-terra','58','Leite de coco, dendê, pimentão e coentro. Acompanha arroz de alecrim.',['veg','season']],
  ['leg','#c9772f','#6a7d3a','Frango caipira ao limão-siciliano','52','Coxa e sobrecoxa assadas devagar, molho de limão e batatas douradas.',['gf']],
  ['fish','#d98a6a','#e6c93a','Peixe do dia com purê de mandioquinha','68','O que chegou da feira hoje. Perguntamos qual antes de escrever na lousa.',['gf','season']],
  ['plate','#e0a13a','#6a7d3a','Risoto de abóbora com sálvia','56','Arroz arbóreo, caldo caseiro, manteiga dourada e queijo parmesão.',['veg','gf','season']],
  ['bowl','#8a4a2a','#d9a05a','Feijão tropeiro da Dona Lúcia','46','Receita da casa desde o primeiro dia, com couve, ovo e farofa crocante.',['casa']],
  ['greens','#7fa04a','#b5482a','Salada de folhas, pera e queijo de cabra','38','Folhas da horta, pera grelhada, nozes e vinagrete de mel.',['veg','gf','season']],
  ['plate','#e7c36a','#6a7d3a','Arroz de pato aos domingos','74','Pato confitado, laranja e alecrim. Só aos domingos, até acabar.',['casa']],
  ['lunch','#e8943a','#7fa04a','Prato do pequeno','34','Arroz, feijão, frango desfiado e legumes coloridos. Porção de criança.',[]]
 ],
 doces:[
  ['tart','#f4dc7a','#fffaf0','Torta de limão com merengue','24','Massa amanteigada, creme de limão-taiti e merengue maçaricado na hora.',['casa']],
  ['slice','#e08a3a','#3a1f12','Bolo de cenoura com ganache','18','Fatia alta, massa úmida e cobertura de chocolate meio amargo.',['casa']],
  ['candy','#4a2a1a','#fffaf0','Brigadeiro de panela (4 un.)','16','Chocolate belga, ponto de colher e granulado crocante.',['gf']],
  ['bun','#9a5a2a','#4a2a1a','Pão de mel de doce de leite','12','Massa com especiarias, recheio generoso e banho de chocolate.',[]],
  ['slice','#f3c3b0','#c23a58','Cheesecake de goiabada','26','Base de biscoito, creme leve e calda de goiaba com queijo minas.',['season']],
  ['loaf','#e6bd60','#c9942f','Bolo de fubá com erva-doce','14','Sem farinha de trigo, cheiro de tarde na casa da vó.',['gf']],
  ['croissant','#e0a44a','#fffaf0','Croissant de amêndoas','17','Folhado de manteiga assado de manhã, recheado e polvilhado de amêndoas.',[]],
  ['cup','#5a3420','#b9a58a','Café coado e fatia do dia','22','Café de grão da região e a fatia que a Dona Lúcia indicar.',['casa']]
 ],
 enc:[
  ['cake3','#f1d9a2','#fffaf0','Bolo de festa (a partir de 15 fatias)','189','Monte o seu aqui ao lado, de duas a três camadas e cobertura à escolha.',['casa']],
  ['candy','#c23a58','#fffaf0','Caixa com 25 doces finos','125','Brigadeiros, beijinhos e cajuzinhos em forminhas. Ótima para lembrancinhas.',[]],
  ['basket','#c9942f','#e0a44a','Cesta de café da manhã (2 pessoas)','138','Pães, geleia da casa, bolo, frutas e suco. Entrega com laço de linho.',['season']],
  ['lunch','#d99a3d','#7fa04a','Marmitas para eventos (mín. 10)','49','Prato do dia em embalagem térmica. Mesa posta no seu escritório ou casa.',[]],
  ['slice','#fff3da','#c9a56a','Linha sem glúten sob encomenda','+15%','Bolos e tortas com farinhas alternativas. Peça com 7 dias de antecedência.',['gf']],
  ['cake3','#fffaf0','#f1b6bd','Bolo de casamento','sob consulta','Degustação marcada com os noivos e desenho feito em conjunto.',['casa']]
 ]
};
const SEALS={season:'da estação',gf:'sem glúten',veg:'vegetariano',casa:'da casa'};
let curTab='almoco',filt=new Set();
const PHOTO={'Moqueca de banana-da-terra':'moqueca','Frango caipira ao limão-siciliano':'frango','Peixe do dia com purê de mandioquinha':'peixe','Risoto de abóbora com sálvia':'risoto','Feijão tropeiro da Dona Lúcia':'feijao','Salada de folhas, pera e queijo de cabra':'salada','Arroz de pato aos domingos':'pato','Prato do pequeno':'infantil','Torta de limão com merengue':'torta','Bolo de cenoura com ganache':'cenoura','Brigadeiro de panela (4 un.)':'brigadeiro','Pão de mel de doce de leite':'paomel','Cheesecake de goiabada':'cheesecake','Bolo de fubá com erva-doce':'fuba','Croissant de amêndoas':'croissant','Café coado e fatia do dia':'cafe_d'};
function menuHTML(t){return MENU[t].map(([k,a,b,n,p,d,s])=>`<article class="item" data-tags="${s.join(' ')}"><div class="ico${PHOTO[n]?' ph':''}">${PHOTO[n]?`<img src="img/${PHOTO[n]}.jpg" alt="${n}" loading="lazy" width="360" height="360">`:icon(k,a,b)}</div><div class="txt"><h3><span class="nm">${n}</span><i class="dots"></i><b class="pr">${/^\d/.test(p)?'R$ '+p:p}</b></h3><p>${d}</p><div class="seals">${s.map(x=>`<span class="seal ${x}">${SEALS[x]}</span>`).join('')}</div></div></article>`).join('')}
function applyFilter(){$$('.item').forEach(it=>{const tg=it.dataset.tags.split(' ');it.classList.toggle('dim',filt.size>0&&![...filt].every(f=>tg.includes(f)))})}
function setTab(t,anim=true){
  if(t===curTab&&anim)return;curTab=t;
  $$('.tab').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  const box=$('#menuCols');
  const put=()=>{box.innerHTML=menuHTML(t);applyFilter();if(hasG&&!reduce)gsap.from('#menuCols .item',{y:22,opacity:0,duration:.6,stagger:.05,ease:'power3.out',clearProps:'all'});hasG&&ScrollTrigger.refresh()};
  if(hasG&&!reduce&&anim)gsap.to('#menuCols .item',{opacity:0,y:-10,duration:.2,stagger:.015,onComplete:put});else put();
}
$('#menuCols').innerHTML=menuHTML('almoco');
$$('.tab').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
$$('.filters .chip').forEach(c=>c.addEventListener('click',()=>{const f=c.dataset.f;filt.has(f)?filt.delete(f):filt.add(f);c.setAttribute('aria-pressed',filt.has(f));applyFilter()}));

/* ================= MONTADOR DE BOLO ================= */
const SIZES=[{id:'p',n:1,t:'Pequeno',s:'até 15 fatias · 1 andar',p:189},{id:'m',n:2,t:'Médio',s:'até 25 fatias · 2 andares',p:289},{id:'g',n:3,t:'Grande',s:'até 40 fatias · 3 andares',p:429}];
const MASSAS=[{id:'baunilha',t:'Baunilha',c:'#f1d9a2',p:0},{id:'chocolate',t:'Chocolate',c:'#5b3420',p:0},{id:'redvelvet',t:'Red velvet',c:'#a3301f',p:20},{id:'cenoura',t:'Cenoura',c:'#d9893a',p:0}];
const RECH=[{id:'dl',t:'Doce de leite com coco',c:'#c78a48',p:0},{id:'br',t:'Brigadeiro belga',c:'#3d2214',p:15},{id:'fv',t:'Frutas vermelhas',c:'#c23a58',p:25},{id:'lm',t:'Mousse de limão',c:'#e6df72',p:0},{id:'nm',t:'Ninho com morango',c:'#f7dde0',p:25}];
const COBS=[{id:'ch',t:'Chantilly',c:'#fffaf0',side:1,p:0},{id:'ga',t:'Ganache de chocolate',c:'#3a1f12',side:1,p:15},{id:'rs',t:'Buttercream rosé',c:'#f1b6bd',side:1,p:15},{id:'nk',t:'Naked cake (massa à mostra)',c:'#fff3da',side:0,p:0}];
const sel={size:SIZES[0],massa:MASSAS[0],rech:RECH[0],cob:COBS[0]};
const money=v=>'R$ '+v;
function opts(id,list,key,sw){
  const box=$(id);
  box.innerHTML=list.map((o,i)=>`<label class="opt${i===0?' on':''}"><input type="radio" name="${key}" value="${o.id}"${i===0?' checked':''}>${sw(o)}<span class="ot"><b>${o.t}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.p?`<em>${key==='size'?money(o.p):'+'+money(o.p)}</em>`:''}</label>`).join('');
  $$('input',box).forEach((inp,i)=>inp.addEventListener('change',()=>{sel[key]=list[i];$$('.opt',box).forEach((l,j)=>l.classList.toggle('on',j===i));upCake()}));
}
opts('#o-size',SIZES,'size',o=>`<span class="sw tiers">${o.n}</span>`);
opts('#o-massa',MASSAS,'massa',o=>`<span class="sw" style="--c:${o.c}"></span>`);
opts('#o-rech',RECH,'rech',o=>`<span class="sw" style="--c:${o.c}"></span>`);
opts('#o-cob',COBS,'cob',o=>`<span class="sw" style="--c:${o.c}"></span>`);
['Feliz aniversário!','Parabéns!','Bem-vindo, bebê!','Felicidades!','Te amo, Mãe'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{$('#msg').value=t;upCake()};$('#quick').append(b)});

function buildCake(){
  const r=rng(11);
  const def=`<defs><linearGradient id="shade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>`;
  const tier=(i,w,h,y)=>{
    const x=200-w/2;let pearls='',drips='';
    for(let px=x+10;px<x+w-6;px+=15)pearls+=`<circle cx="${px}" cy="${y+h-8}" r="3.6" fill="#fff" opacity=".5"/>`;
    for(let dx=x+8;dx<x+w-14;dx+=18+r()*10)drips+=`<rect x="${dx.toFixed(0)}" y="${y+4}" width="10" height="${(14+r()*22).toFixed(0)}" rx="5" class="cb"/>`;
    return `<g class="tier t${i}"><rect class="sp" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/><rect class="fl" x="${x+1}" y="${y+h/3-4}" width="${w-2}" height="8" rx="4"/><rect class="fl" x="${x+1}" y="${y+2*h/3-4}" width="${w-2}" height="8" rx="4"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="url(#shade)"/><g class="frost-side"><rect class="cb" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${drips}${pearls}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="url(#shade)"/></g><rect class="cb" x="${x-3}" y="${y-5}" width="${w+6}" height="13" rx="6.5"/></g>`;
  };
  $('#cake').innerHTML=`${def}<g id="cakeG"><ellipse cx="200" cy="350" rx="176" ry="15" fill="#2b1a10" opacity=".12"/><ellipse cx="200" cy="344" rx="170" ry="14" fill="#fbf4e8" stroke="#d9c6a3" stroke-width="2"/><rect x="30" y="338" width="340" height="8" rx="4" fill="#efe0c8" stroke="#d9c6a3" stroke-width="1.5" opacity="0"/>${tier(1,260,78,262)}${tier(2,200,70,192)}${tier(3,140,62,130)}<g id="topper"><path d="M-70 0c14-14 30-16 46-6" stroke="#4b5a28" stroke-width="2.4" fill="none" stroke-linecap="round"/><g fill="#5d7030"><ellipse cx="-62" cy="-8" rx="9" ry="2.6" transform="rotate(-50 -62 -8)"/><ellipse cx="-50" cy="-15" rx="9" ry="2.6" transform="rotate(-20 -50 -15)"/><ellipse cx="-38" cy="-14" rx="9" ry="2.6" transform="rotate(10 -38 -14)"/><ellipse cx="-56" cy="-1" rx="9" ry="2.6" transform="rotate(20 -56 -1)"/></g><circle cx="-24" cy="-6" r="9" fill="#c23a58" stroke="#8f2a40" stroke-width="2"/><circle cx="-8" cy="-9" r="8" fill="#c23a58" stroke="#8f2a40" stroke-width="2"/><circle cx="30" cy="-6" r="9" fill="#c23a58" stroke="#8f2a40" stroke-width="2"/><path d="M0 -2V-46" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"/><g id="flag"><rect id="flagR" x="-60" y="-80" width="120" height="32" rx="5" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.8"/><text id="flagT" x="0" y="-59" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-size="17" fill="#2b1a10"></text></g></g></g>`;
}
buildCake();
const DEF_DATE=(()=>{const d=new Date();d.setDate(d.getDate()+10);return d.toISOString().slice(0,10)})();
$('#bdate').min=new Date().toISOString().slice(0,10);$('#bdate').value=DEF_DATE;
function upCake(){
  const c=$('#cake'),n=sel.size.n;
  c.style.setProperty('--massa',sel.massa.c);c.style.setProperty('--rech',sel.rech.c);c.style.setProperty('--cob',sel.cob.c);c.style.setProperty('--sideop',sel.cob.side);
  $$('.tier',c).forEach((t,i)=>t.classList.toggle('hide',i+1>n));
  const topY=[262,192,130][n-1];
  $('#cakeG').style.transform=`scale(${[1.38,1.2,1.04][n-1]})`;
  $('#topper').style.transform=`translate(200px,${topY-4}px)`;
  const msg=$('#msg').value.trim();
  const flag=$('#flag');flag.style.display=msg?'':'none';
  const T=$('#flagT');T.textContent=msg;
  const wd=Math.min(300,Math.max(60,msg.length*9.2+26));
  const R=$('#flagR');R.setAttribute('x',-wd/2);R.setAttribute('width',wd);
  T.setAttribute('font-size',msg.length>20?15:17);
  window.__cakeState={n,massa:sel.massa,rech:sel.rech,cob:sel.cob,msg:msg};document.dispatchEvent(new CustomEvent("cakeupd"));
  const price=sel.size.p+sel.massa.p+sel.rech.p+sel.cob.p;
  $('#price').textContent=money(price);$('#sumPrice').textContent=money(price);
  const cobTxt=sel.cob.side?`coberto de ${sel.cob.t.toLowerCase()}`:'estilo naked cake';
  $('#cakeCap').textContent=`Bolo ${sel.size.t.toLowerCase()}, massa de ${sel.massa.t.toLowerCase()}, recheio de ${sel.rech.t.toLowerCase()}, ${cobTxt}.`;
  const dt=$('#bdate').value?new Date($('#bdate').value+'T12:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'long'}):'a combinar';
  const rows=[['Tamanho',`${sel.size.t} (${sel.size.s})`],['Massa',sel.massa.t],['Recheio',sel.rech.t],['Cobertura',sel.cob.t],['Mensagem',msg||'sem mensagem'],['Data',dt],['Entrega',$('#bway').value]];
  $('#sumList').innerHTML=rows.map(r=>`<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('');
  $('#bakeWa').href=wa(`Olá, Casa Alecrim! Quero encomendar um bolo:\n${rows.map(r=>`• ${r[0]}: ${r[1]}`).join('\n')}\nEstimativa do site: ${money(price)}. Pode confirmar disponibilidade e valor final?`);
}
$('#msg').addEventListener('input',upCake);$('#bdate').addEventListener('change',upCake);$('#bway').addEventListener('change',upCake);
upCake();
if(hasG)$$('.step').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 60%',end:'bottom 60%',onToggle:e=>s.classList.toggle('act',e.isActive)}));

/* ================= COZINHA / RELÓGIO DO DIA ================= */
const CH=[
 {t:5.5,lbl:'05h30',name:'Padaria',part:'madrugada',ic:['loaf','#d99a3d','#a8691f'],bg:'#d7e0d4',h:'Antes do sol, a farinha.',p:'A primeira a chegar é a Dona Lúcia, com a massa que descansou a noite inteira. Às 6h o cheiro de pão com alecrim já passou da porta da rua.',tags:['Fermentação de 18 horas','Pão de azeite e alecrim','Croissants de manteiga']},
 {t:9,lbl:'09h',name:'Fogão aceso',part:'da manhã',ic:['pot','#e9e0cd','#c9772f'],bg:'#f3d9a0',h:'Panela grande, fogo baixo, ninguém com pressa.',p:'Caldos desde cedo, feijão pegando gosto, ervas colhidas na horta do quintal. O Tiago prova cada molho antes de ele sair da panela.',tags:['Horta do quintal','Fornecedores da região','Caldos caseiros']},
 {t:12,lbl:'12h',name:'Almoço',part:'meio-dia',ic:['plate','#e8a63a','#6a7d3a'],bg:'#d5deb0',h:'A mesa enche, a cozinha canta.',p:'Prato do dia saindo quente, conversa alta, criança pedindo o arroz de alecrim. Se atrasarmos cinco minutos, é porque o ponto ainda não chegou.',tags:['Prato do dia','Opções vegetarianas','Sem glúten sob pedido']},
 {t:16,lbl:'16h',name:'Café da tarde',part:'da tarde',ic:['cake3','#f1d9a2','#f1b6bd'],bg:'#f1c3a8',h:'A hora dos bolos e dos laços.',p:'Fornada de bolo saindo, café coado e as encomendas sendo fechadas uma a uma, com bilhete escrito à mão. Quer o seu? Monte ali em cima.',tags:['Bolos do dia','Café coado','Encomendas com laço'],link:true}
];
const HOURS=[[0,5],[.125,5.5],[.375,9],[.625,12],[.875,16],[1,17]];
function hourAt(p){for(let i=1;i<HOURS.length;i++){if(p<=HOURS[i][0]){const[a,b]=[HOURS[i-1],HOURS[i]];return a[1]+(b[1]-a[1])*(p-a[0])/(b[0]-a[0])}}return 17}
(function buildClock(){
  const cx=300,cy=300;let s=`<circle cx="306" cy="312" r="206" fill="#2b1a10" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="204" fill="#fbf4e8" stroke="#2b1a10" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="190" fill="none" stroke="rgba(43,26,16,.25)" stroke-width="2" stroke-dasharray="2 6"/>`;
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?8:18,r1=180,r2=r1-l;s+=`<path d="M${cx+Math.sin(a)*r1} ${cy-Math.cos(a)*r1}L${cx+Math.sin(a)*r2} ${cy-Math.cos(a)*r2}" stroke="#2b1a10" stroke-width="${i%5?1.5:3}" stroke-linecap="round"/>`}
  [['12',0],['3',90],['6',180],['9',270]].forEach(([t,d])=>{const a=d*Math.PI/180;s+=`<text x="${cx+Math.sin(a)*140}" y="${cy-Math.cos(a)*140}" text-anchor="middle" dominant-baseline="central" font-family="DM Serif Display,serif" font-size="34" fill="#2b1a10">${t}</text>`});
  s+=`<text x="${cx}" y="${cy-62}" text-anchor="middle" font-family="DM Serif Display,serif" font-size="22" fill="#4b5a28">Casa Alecrim</text><text x="${cx}" y="${cy+78}" text-anchor="middle" font-family="Karla,sans-serif" font-size="12" letter-spacing="3" fill="#6b5543">COZINHA · CONFEITARIA</text>`;
  CH.forEach((c,i)=>{const a=(c.t%12)*30*Math.PI/180,x=cx+Math.sin(a)*252,y=cy-Math.cos(a)*252;s+=`<g class="mk" id="mk${i}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="40" fill="#efe0c8" stroke="#2b1a10" stroke-width="3"/><svg x="${x-30}" y="${y-30}" width="60" height="60" viewBox="0 0 64 64">${ICON[c.ic[0]](c.ic[1],c.ic[2])}</svg></g>`});
  s+=`<g id="hHand" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy+18}V${cy-105}" stroke="#2b1a10" stroke-width="10" stroke-linecap="round"/></g><g id="mHand" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy+22}V${cy-150}" stroke="#b5482a" stroke-width="5" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="11" fill="#2b1a10"/><circle cx="${cx}" cy="${cy}" r="4" fill="#fbf4e8"/>`;
  $('#clock').innerHTML=s;
  $('#kChaps').innerHTML=CH.map((c,i)=>`<article class="chap${i?'':' on'}"><h2>${c.h}</h2><p>${c.p}</p><ul>${c.tags.map(t=>`<li>${t}</li>`).join('')}</ul>${c.link?'<a class="lnk" href="#bolo">Montar meu bolo</a>':''}</article>`).join('');
  $('#kDots').innerHTML=CH.map((c,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}">${c.lbl} · ${c.name}</button>`).join('');
})();
const kit=$('#cozinha');let kIdx=-1;
function setKitchen(p){
  const h=hourAt(p),hh=Math.floor(h),mm=Math.floor((h-hh)*60);
  $('#hHand').style.transform=`rotate(${(h%12)*30}deg)`;
  $('#mHand').style.transform=`rotate(${mm*6+((h*60)%1)*6}deg)`;
  $('#kTime').textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
  const idx=Math.min(3,Math.floor(p*4));
  const col=hasG?gsap.utils.interpolate(CH.map(c=>c.bg),Math.max(0,Math.min(1,(p-.125)/.75))):CH[idx].bg;
  kit.style.setProperty('--kbg',col);
  if(idx!==kIdx){kIdx=idx;$$('.chap').forEach((c,i)=>c.classList.toggle('on',i===idx));$$('#kDots button').forEach((c,i)=>c.classList.toggle('on',i===idx));CH.forEach((_,i)=>$('#mk'+i).classList.toggle('on',i===idx));$('#kPart').textContent=CH[idx].part}
}
setKitchen(0);
$$('#kDots button').forEach(b=>b.addEventListener('click',()=>{
  const i=+b.dataset.i,top=kit.getBoundingClientRect().top+scrollY,dist=kit.offsetHeight-innerHeight,y=top+dist*((i+.5)/4)*0.999;
  lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}));

/* ================= RECADOS ================= */
const NOTES=[
 ['O bolo do meu casamento foi o assunto da festa. Estava lindo e delicioso demais!','Mariana &amp; Lucas','bolo de casamento','#fff9ec',-2],
 ['Almoço de domingo na Casa Alecrim virou tradição. Meu filho já pede o arroz da Dona Lúcia.','Fernanda O.','cliente de almoço','#fdf0c4',1.5],
 ['Pedi sem glúten pro aniversário da minha irmã e ninguém percebeu a diferença. Ela chorou, de emoção.','Bianca R.','encomenda sem glúten','#f8dcd2',-1],
 ['As encomendas chegam sempre no horário e com o capricho de quem cozinha para a família.','Eduardo S.','cliente de confeitaria','#e3e8c8',2],
 ['Vim pelo café e fiquei pelo pão de mel. Voltei três dias seguidos.','Seu Jorge','vizinho de rua','#fff9ec',-1.6]
];
const nHTML=(t,n,s,bg,rot,isNew)=>`<figure class="note${isNew?' new':''}" style="--bg:${bg};--rot:${rot}deg"><p>“${t}”</p><footer><b>${n}</b>${s}</footer></figure>`;
$('#board').innerHTML=NOTES.map(n=>nHTML(...n)).join('');
$('#noteForm').addEventListener('submit',e=>{
  e.preventDefault();
  const t=$('#nText').value.trim();if(!t)return $('#nText').focus();
  const n=($('#nName').value.trim()||'Alguém da mesa 7').replace(/</g,'&lt;');
  const esc=t.replace(/</g,'&lt;');
  const cols=['#fdf0c4','#f8dcd2','#e3e8c8','#fff9ec'];
  $('#board').insertAdjacentHTML('afterbegin',nHTML(esc,n,'recado de hoje',cols[Math.floor(Math.random()*4)],(Math.random()*4-2).toFixed(1),true));
  $('#nText').value='';$('#nName').value='';
});

/* ================= RESERVAS ================= */
const TABLES=[
 {id:'J1',n:'Janela 1',seats:2,x:12,y:20,s:15},{id:'J2',n:'Janela 2',seats:2,x:12,y:50,s:15},{id:'J3',n:'Janela 3',seats:2,x:12,y:80,s:15},
 {id:'S1',n:'Salão 1',seats:4,x:39,y:27,s:17},{id:'S2',n:'Salão 2',seats:4,x:39,y:56,s:17},{id:'S3',n:'Salão 3',seats:4,x:63,y:27,s:17},{id:'S4',n:'Salão 4',seats:4,x:63,y:56,s:17},
 {id:'L1',n:'Mesa comprida',seats:10,x:51,y:87,s:40,ar:3.4,long:1},
 {id:'V1',n:'Varanda 1',seats:4,x:88,y:24,s:16},{id:'V2',n:'Varanda 2',seats:6,x:88,y:60,s:19}
];
function tableSVG(t){
  const chair=(x,y,a)=>`<rect class="ch" x="${x-9}" y="${y-5}" width="18" height="10" rx="5" transform="rotate(${a} ${x} ${y})"/>`;
  if(t.long){let s='';const n=t.seats/2;for(let i=0;i<n;i++){const x=40+i*(220/(n-1)||0)+0;const xx=20+(i+.5)*(260/n);s+=chair(xx,8,0)+chair(xx,72,0)}return `<svg viewBox="0 0 300 80">${s}<rect class="tp" x="4" y="18" width="292" height="44" rx="10"/><text class="tn" x="150" y="40">${t.id}</text></svg>`}
  let s='';for(let i=0;i<t.seats;i++){const a=i/t.seats*360+(t.seats===2?90:45);const rad=a*Math.PI/180;s+=chair(50+Math.sin(rad)*42,50-Math.cos(rad)*42,a)}
  return `<svg viewBox="0 0 100 100">${s}<circle class="tp" cx="50" cy="50" r="29"/><text class="tn" x="50" y="50">${t.id}</text></svg>`;
}
const plan=$('#plan');
TABLES.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='tbl';b.dataset.id=t.id;b.style.cssText=`left:${t.x}%;top:${t.y}%;--s:${t.s};--ar:${t.ar||1}`;b.innerHTML=tableSVG(t);b.setAttribute('aria-label',`${t.n}, ${t.seats} lugares`);b.onclick=()=>{if(b.classList.contains('busy')||b.classList.contains('small'))return;R.table=R.table===t.id?null:t.id;upBook()};plan.append(b)});
const R={day:null,time:null,ppl:2,table:null};
const today=new Date();today.setHours(12,0,0,0);
const DAYS=Array.from({length:8},(_,i)=>{const d=new Date(today);d.setDate(d.getDate()+i);return d});
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
$('#days').innerHTML=DAYS.map((d,i)=>`<button type="button" class="day" data-i="${i}" ${d.getDay()===1?'disabled title="Segunda fechado"':''}>${d.getDate()}<small>${i===0?'hoje':WD[d.getDay()]}</small></button>`).join('');
function slots(d){const w=d.getDay();if(w===1)return[];const g=[];g.push(['Almoço',w===0?['11:30','12:30','13:30','14:30']:['12:00','12:30','13:00','13:30','14:00','14:30']]);g.push(['Café da tarde',['16:00','16:30',...(w===0?[]:['17:00'])]]);if(w===5||w===6)g.push(['Jantar',['19:00','19:30','20:00','20:30','21:00']]);return g}
function drawTimes(){$('#times').innerHTML=R.day==null?'<span style="color:var(--mut)">Escolha um dia primeiro.</span>':slots(DAYS[R.day]).map(([g,ts])=>`<span class="tgrp">${g}</span>`+ts.map(t=>`<button type="button" class="tm${R.time===t?' on':''}" data-t="${t}">${t.replace(':','h')}</button>`).join('')).join('')}
function busy(id){if(R.day==null||!R.time)return false;let h=0;const k=`${R.day}|${R.time}|${id}`;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return h%100<30}
function upBook(){
  $$('.day').forEach(b=>b.classList.toggle('on',+b.dataset.i===R.day));
  $$('.tbl').forEach(b=>{const t=TABLES.find(x=>x.id===b.dataset.id);const bz=busy(t.id),sm=t.seats<R.ppl;b.classList.toggle('busy',bz);b.classList.toggle('small',!bz&&sm);b.classList.toggle('sel',R.table===t.id&&!bz&&!sm);b.disabled=false;b.setAttribute('aria-pressed',R.table===t.id)});
  const tb=TABLES.find(x=>x.id===R.table);
  if(tb&&(busy(tb.id)||tb.seats<R.ppl)){R.table=null;return upBook()}
  $('#pNum').textContent=R.ppl;$('#pLbl').textContent=R.ppl===1?'pessoa':'pessoas';
  const ok=R.day!=null&&R.time&&tb;
  const dtxt=R.day!=null?DAYS[R.day].toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'}):'';
  $('#bSum').innerHTML=ok?`<b>${tb.n}</b> para ${R.ppl} ${R.ppl===1?'pessoa':'pessoas'}, ${dtxt}, às ${R.time.replace(':','h')}.`:`Falta escolher: ${[R.day==null?'o dia':'',R.day!=null&&!R.time?'o horário':'',R.time&&!tb?'a mesa':''].filter(Boolean).join(', ')||'tudo certo'}.`;
  const a=$('#bookWa');a.classList.toggle('disabled',!ok);a.setAttribute('aria-disabled',!ok);
  a.href=ok?wa(`Olá, Casa Alecrim! Quero reservar ${tb.n} (${tb.seats} lugares) para ${R.ppl} ${R.ppl===1?'pessoa':'pessoas'}, ${dtxt}, às ${R.time.replace(':','h')}. Nome: ${$('#rName').value.trim()||'(a informar)'}.`):'#';
}
$('#days').addEventListener('click',e=>{const b=e.target.closest('.day');if(!b||b.disabled)return;R.day=+b.dataset.i;R.time=null;R.table=null;drawTimes();upBook()});
$('#times').addEventListener('click',e=>{const b=e.target.closest('.tm');if(!b)return;R.time=b.dataset.t;drawTimes();upBook()});
$('#pMinus').onclick=()=>{R.ppl=Math.max(1,R.ppl-1);upBook()};$('#pPlus').onclick=()=>{R.ppl=Math.min(10,R.ppl+1);upBook()};
$('#rName').addEventListener('input',upBook);
drawTimes();upBook();

/* ================= NAV ================= */
const top=$('#top'),sheet=$('#sheet'),burger=$('#burger');
let lenis=null;
function toggleSheet(open){
  open=open??!sheet.classList.contains('open');
  sheet.classList.toggle('open',open);sheet.setAttribute('aria-hidden',!open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  document.body.style.overflow=open?'hidden':'';
  open?lenis&&lenis.stop():lenis&&lenis.start();
}
burger.addEventListener('click',()=>toggleSheet());
addEventListener('keydown',e=>{if(e.key==='Escape')toggleSheet(false)});
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h==='#')return e.preventDefault();
  const t=$(h);if(!t)return;e.preventDefault();
  const wasOpen=sheet.classList.contains('open');if(wasOpen)toggleSheet(false);
  const go=()=>{
    let y=t.getBoundingClientRect().top+scrollY;
    if(h==='#cozinha')y+=2;
    if(h!=='#mesa'&&h!=='#cozinha')y-=0;
    lenis?lenis.scrollTo(y,{duration:1.5,immediate:false}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  };
  wasOpen?setTimeout(go,60):go();
}));
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight,p=h>0?y/h:0;
  top.classList.toggle('solid',y>30);
  $('#bar').style.transform=`scaleX(${p})`;
  $('#ringP').style.strokeDashoffset=176*(1-p);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const SECS=[['mesa','Mesa posta'],['cardapio','Cardápio'],['bolo','Monte seu bolo'],['cozinha','A cozinha'],['recados','Recados'],['reservas','Reservas']];
function setActive(){
  let cur='mesa';const mid=innerHeight*.45;
  SECS.forEach(([id])=>{const r=document.getElementById(id).getBoundingClientRect();if(r.top<=mid)cur=id});
  $$('.pill a').forEach(a=>a.classList.toggle('on',a.dataset.sec===cur));
  $('#ringL').textContent=SECS.find(s=>s[0]===cur)[1];
  if(!hasG)return;
}
addEventListener('scroll',setActive,{passive:true});setActive();

/* reveal */
if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv').forEach(el=>io.observe(el));
}else $$('.rv').forEach(el=>el.classList.add('in'));

/* ================= GSAP: hero, cozinha, microinterações ================= */
if(hasG){
  ScrollTrigger.create({trigger:kit,start:'top top',end:'bottom bottom',onUpdate:s=>setKitchen(s.progress)});
  if(!reduce){
    const ml=$$('.ml');
    gsap.from('.hero-copy > *',{y:40,opacity:0,duration:1,stagger:.1,ease:'power3.out',delay:.1});
    gsap.from(ml,{scale:.78,opacity:0,rotation:()=>gsap.utils.random(-12,12),duration:1.3,stagger:.07,ease:'power3.out',transformOrigin:'50% 50%',delay:.15});
    // scroll: a mesa recua enquanto o cardápio sobe
    $$('.sl').forEach(el=>gsap.to(el,{y:-parseFloat(el.dataset.d)*70,ease:'none',scrollTrigger:{trigger:'#cardapio',start:'top bottom',end:'top top',scrub:.6}}));
    gsap.to('#cloth',{y:-90,ease:'none',scrollTrigger:{trigger:'#cardapio',start:'top bottom',end:'top top',scrub:true}});
    gsap.to('.hero-copy',{y:-50,ease:'none',scrollTrigger:{trigger:'#cardapio',start:'top bottom',end:'top top',scrub:true}});
    // mouse
    if(matchMedia('(pointer:fine)').matches){
      const qs=ml.map(el=>{const d=+el.dataset.d;return[gsap.quickTo(el,'x',{duration:1,ease:'power3'}),gsap.quickTo(el,'y',{duration:1,ease:'power3'}),d]});
      hero.addEventListener('pointermove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;qs.forEach(([qx,qy,d])=>{qx(-nx*d*26);qy(-ny*d*26)})});
    }
    // botões magnéticos
    if(matchMedia('(pointer:fine)').matches)$$('.btn-primary,.btn-ghost').forEach(b=>{
      const qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.18);qy((e.clientY-r.top-r.height/2)*.28)});
      b.addEventListener('pointerleave',()=>{qx(0);qy(0)});
    });
  }
  addEventListener('load',()=>{chkHero();ScrollTrigger.refresh()});
}
})();
