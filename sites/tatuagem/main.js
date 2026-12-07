(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
let lenis=null;

/* ---------- Flashes (SVG de traço, viewBox 100x100) ---------- */
const spiral=(cx,cy,rot,turns,k)=>{let d='';for(let i=0;i<=60;i++){const a=rot+i/60*turns*Math.PI*2,r=3+i/60*k;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d};
const rays=(n,r1,r2,w)=>{let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b1=a-w,b2=a+w,p=(r,t)=>(50+r*Math.cos(t)).toFixed(1)+' '+(50+r*Math.sin(t)).toFixed(1);s+=`<path class="f" d="M${p(r1,b1)}L${p(r2,a)}L${p(r1,b2)}Z"/>`}return s};
const band=()=>{let s='<path d="M6 34H94M6 66H94" stroke-width="2.4"/><path d="M6 40H94M6 60H94" stroke-width=".8"/>';for(let i=0;i<8;i++){const x=8+i*11;s+=`<path class="f" d="M${x} 58L${x+5.5} 42L${x+11} 58Z"/>`}for(let i=0;i<7;i++){s+=`<path d="M${13.5+i*11} 50l2.5-3.5 2.5 3.5-2.5 3.5z" class="f"/>`}return s};
const FLASH=[
{id:'lua',n:'Lua e ramo',s:'Fineline',c:1,tam:8,ok:1,d:'Meia-lua com um ramo de folhas que sobe pela lateral, traço contínuo de uma agulha só.',svg:'<path d="M60 12A38 38 0 1 0 88 64A30 30 0 0 1 60 12Z"/><path d="M18 92C26 72 36 60 52 48"/><path d="M27 78c-6-2-9-7-9-12 6 1 9 5 9 12zM36 66c-5-3-6-8-5-13 6 2 8 7 5 13zM45 57c2-5 7-7 12-6-1 5-5 8-12 6z"/><circle cx="78" cy="26" r="1.6"/><circle cx="86" cy="38" r="1.1"/><circle cx="70" cy="15" r="1"/>'},
{id:'mariposa',n:'Mariposa noturna',s:'Fineline',c:2,tam:9,ok:1,d:'Asas abertas com nervuras delicadas. Funciona muito bem na clavícula e na parte de trás do braço.',svg:'<path d="M50 40C40 14 12 14 14 36C15 50 30 54 50 52Z"/><path d="M50 52C32 56 20 70 30 84C40 92 48 74 50 60Z"/><path d="M50 40C60 14 88 14 86 36C85 50 70 54 50 52Z"/><path d="M50 52C68 56 80 70 70 84C60 92 52 74 50 60Z"/><path d="M50 34V76"/><path d="M50 34C46 24 42 20 38 18M50 34C54 24 58 20 62 18"/><circle cx="28" cy="34" r="5"/><circle cx="72" cy="34" r="5"/><path d="M22 44c8 2 16 2 24 0M78 44c-8 2-16 2-24 0"/>'},
{id:'flor',n:'Flor de campo',s:'Fineline',c:1,tam:7,ok:0,d:'Cinco pétalas e um caule fino com duas folhas. Pequena, discreta e que pede pele sem muito atrito.',svg:'<path d="M50 92V44"/><path d="M50 78C38 78 30 70 28 62C38 62 47 68 50 78M50 68C62 68 70 60 72 52C62 52 53 58 50 68"/><circle cx="50" cy="32" r="5"/><ellipse cx="50" cy="17" rx="7" ry="11"/><ellipse cx="50" cy="17" rx="7" ry="11" transform="rotate(72 50 32)"/><ellipse cx="50" cy="17" rx="7" ry="11" transform="rotate(144 50 32)"/><ellipse cx="50" cy="17" rx="7" ry="11" transform="rotate(216 50 32)"/><ellipse cx="50" cy="17" rx="7" ry="11" transform="rotate(288 50 32)"/>'},
{id:'cobra',n:'Serpente fina',s:'Fineline',c:2,tam:14,ok:1,d:'Uma cobra sinuosa que acompanha a linha do braço ou da perna. Linha única, sem sombra, só movimento.',svg:'<path d="M28 14C74 10 88 26 58 38C26 50 16 62 46 72C72 80 80 88 56 94"/><path d="M33 20C70 18 78 28 56 34M44 55C30 62 34 68 48 74"/><path d="M28 14c-7 2-9 9-4 13 5 3 10-1 9-7"/><path d="M24 27l-4 6M24 27l4 5"/><circle cx="29" cy="19" r="1" class="f"/>'},
{id:'sol',n:'Sol de lâminas',s:'Tribal',c:2,tam:12,ok:1,d:'Disco sólido cercado de lâminas em dois tamanhos. Simétrico, forte, bom para ombro e peito.',svg:()=>`<circle cx="50" cy="50" r="12" class="f"/><circle cx="50" cy="50" r="18"/><circle cx="50" cy="50" r="22" stroke-width="1"/>${rays(16,24,46,.11)}${rays(16,24,34,.07).replace(/<path class="f" d="M([^"]+)"\/>/g,'')}`},
{id:'espiral',n:'Espiral dupla',s:'Tribal',c:2,tam:12,ok:1,d:'Duas espirais em S que se abraçam, traço grosso e arredondado. Lembra samambaia nascendo.',svg:()=>`<path class="t" d="${spiral(34,50,0,2.1,23)}"/><path class="t" d="${spiral(66,50,Math.PI,2.1,23)}"/><circle cx="50" cy="50" r="2" class="f"/>`},
{id:'faixa',n:'Faixa de braço',s:'Tribal',c:3,tam:16,ok:1,d:'Bracelete contínuo, desenhado para dar a volta no braço ou na panturrilha sem emenda visível.',svg:()=>band()},
{id:'chama',n:'Chama negra',s:'Tribal',c:2,tam:15,ok:0,d:'Língua de fogo em preto sólido, com recorte interno. Sobe pelo antebraço ou pela panturrilha.',svg:'<path class="f" fill-rule="evenodd" d="M50 94C24 86 18 60 34 42C34 54 40 58 45 58C40 44 46 28 60 6C60 24 78 36 78 58C78 78 66 90 50 94ZM50 84C42 78 44 66 50 58C56 66 58 78 50 84Z"/><path d="M24 70C20 62 22 54 26 50" stroke-width="2"/>'},
{id:'adaga',n:'Adaga e rosa',s:'Old school',c:3,tam:16,ok:1,d:'Clássico absoluto: rosa aberta com folhas e adaga atravessando. Contorno grosso, cor chapada.',svg:'<path d="M44 56V84L50 98L56 84V56Z"/><path d="M50 62V90"/><path d="M32 50H68V57H32Z"/><path d="M47 50V44M53 50V44"/><path d="M50 12C64 10 72 22 66 34C61 43 46 44 39 36C32 28 38 14 50 17C58 19 61 28 54 31C49 33 45 28 49 24"/><path d="M32 28C22 28 17 20 19 12C28 14 33 20 32 28ZM68 28C78 28 83 20 81 12C72 14 67 20 68 28Z"/>'},
{id:'ancora',n:'Âncora e corda',s:'Old school',c:2,tam:14,ok:1,d:'Âncora de marinheiro com corda enrolada. Tem história e traço de quem já cruzou mar.',svg:'<circle cx="50" cy="15" r="6"/><path d="M50 21V88M36 34H64M18 62C20 80 34 90 50 90C66 90 80 80 82 62M18 62l-7 9M18 62l9 2M82 62l7 9M82 62l-9 2"/><path d="M50 42C68 40 68 54 50 54C32 54 32 68 50 68" stroke-width="3.2"/>'},
{id:'coracao',n:'Coração com faixa',s:'Old school',c:2,tam:11,ok:0,d:'Coração com faixa para escrever um nome. Pode ser a mãe, o filho, o cachorro. Texto à mão livre.',svg:'<path d="M50 88C18 64 8 44 21 27C32 14 46 20 50 33C54 20 68 14 79 27C92 44 82 64 50 88Z"/><path d="M26 33C29 28 35 27 40 30"/><path class="cut" d="M16 46H84V66H16Z" stroke="currentColor"/><path class="cut" d="M16 46L6 56L16 66M84 46L94 56L84 66" stroke="currentColor"/><text x="50" y="61" text-anchor="middle" font-size="13" fill="currentColor" stroke="none" font-family="Pirata One,serif">mãe</text>'},
{id:'andorinha',n:'Andorinha em voo',s:'Old school',c:2,tam:12,ok:1,d:'Símbolo de volta pra casa. Asas abertas, cauda bifurcada, estrelinhas de acompanhamento.',svg:'<path d="M47 45C37 30 20 25 4 30C18 35 22 44 33 50C39 53 43 52 47 50"/><path d="M53 45C63 30 80 25 96 30C82 35 78 44 67 50C61 53 57 52 53 50"/><path d="M47 44C47 38 53 38 53 44L55 66L50 76L45 66Z"/><path d="M46 66L36 94M54 66L64 94M50 76V88"/><path d="M50 36l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4z" class="f" transform="translate(0 -8) scale(1)"/>'}
];
FLASH.forEach(f=>{if(typeof f.svg==='function')f.svg=f.svg()});
const byId=id=>FLASH.find(f=>f.id===id);
const mk=(f,cls='',attrs='')=>`<svg viewBox="0 0 100 100" class="${cls}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${f.svg}</svg>`;
const hours=(f,sz)=>Math.max(.5,Math.round(Math.pow(sz,1.4)*f.c*.035*2)/2);
const price=(h)=>Math.round((h*250+120)/10)*10;
const fmtH=h=>{const m=Math.round(h*60),H=Math.floor(m/60),M=m%60;return H?`${H}h${M?String(M).padStart(2,'0'):''}`:`${M} min`};
const brl=n=>'R$ '+n.toLocaleString('pt-BR');

/* ---------- Parede ---------- */
const wall=$('#wall'),note=$('#wallNote');
FLASH.forEach((f,i)=>{
  const b=document.createElement('button');
  b.type='button';b.className='fcard'+(f.ok?'':' res');b.dataset.s=f.s;b.dataset.id=f.id;
  b.style.setProperty('--r',((i*37%7)-3)*.55+'deg');b.style.setProperty('--t',((i*53%9)-4)*1.2+'deg');
  b.setAttribute('aria-label',`Ver flash ${f.n}, estilo ${f.s}, ${f.ok?'disponível':'reservado'}`);
  b.innerHTML=`${mk(f)}<span class="tag">${f.ok?'Disponível':'Reservado'}</span><span class="cap"><b>${f.n}</b><small>${f.s}</small></span>`;
  wall.appendChild(b);
});
let curFilter='todos';
function applyFilter(f){
  curFilter=f;
  $$('.chip').forEach(c=>{const on=c.dataset.f===f;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
  let n=0;
  $$('.fcard').forEach(c=>{const show=f==='todos'||c.dataset.s===f;c.hidden=!show;if(show)n++});
  note.textContent=`${n} ${n===1?'flash na parede':'flashes na parede'}${f==='todos'?'':' · '+f}. Reservados já têm dono e aguardam a sessão.`;
  if(hasG&&!reduce){gsap.from('.fcard:not([hidden])',{y:30,opacity:0,duration:.55,stagger:.05,ease:'power3.out',clearProps:'all'});ScrollTrigger.refresh()}
}
$('#chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)applyFilter(c.dataset.f)});
applyFilter('todos');

/* modal */
const modal=$('#modal');let mCur=null;
function openFlash(id){
  const f=byId(id);mCur=f;
  $('#mArt').innerHTML=mk(f);$('#mStyle').textContent=f.s+' · '+(f.ok?'disponível':'reservado');
  $('#mTitle').textContent=f.n;$('#mDesc').textContent=f.d;
  const h=hours(f,f.tam);
  $('#mSpecs').innerHTML=`<dt>Tamanho</dt><dd>${f.tam} cm sugerido</dd><dt>Tempo</dt><dd>≈ ${fmtH(h)}</dd><dt>Valor</dt><dd>${brl(price(h))}, preço fechado</dd><dt>Cópias</dt><dd>${f.ok?'1 (única)':'0, já reservado'}</dd>`;
  $('#mBook').disabled=!f.ok;$('#mBook').style.opacity=f.ok?1:.45;
  lenis&&lenis.stop();
  modal.showModal();
}
function closeModal(){modal.close();lenis&&lenis.start()}
wall.addEventListener('click',e=>{const c=e.target.closest('.fcard');if(c)openFlash(c.dataset.id)});
$('#mClose').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
modal.addEventListener('cancel',()=>{lenis&&lenis.start()});
modal.addEventListener('close',()=>{lenis&&lenis.start()});
$('#mSim').addEventListener('click',()=>{S.flash=mCur.id;S.size=mCur.tam;syncSim();closeModal();goTo('#corpo')});
$('#mBook').addEventListener('click',()=>{if(!mCur.ok)return;S.flash=mCur.id;S.size=mCur.tam;syncSim();closeModal();toBrief()});

/* ---------- Simulador ---------- */
const REG={
 frente:[
  {id:'ombro',n:'Ombro',x:86,y:92,rot:0,max:12,dor:'leve'},
  {id:'braco',n:'Braço',x:75,y:128,rot:14,max:18,dor:'leve'},
  {id:'antebraco',n:'Antebraço',x:62,y:200,rot:6,max:22,dor:'leve a média'},
  {id:'peito',n:'Peito',x:120,y:108,rot:0,max:28,dor:'média'},
  {id:'costela',n:'Costela',x:100,y:156,rot:0,max:24,dor:'alta'},
  {id:'coxa',n:'Coxa',x:104,y:262,rot:4,max:32,dor:'média'},
  {id:'panturrilha',n:'Panturrilha',x:99,y:360,rot:2,max:26,dor:'média'}],
 costas:[
  {id:'nuca',n:'Nuca',x:120,y:62,rot:0,max:8,dor:'média'},
  {id:'escapula',n:'Escápula',x:98,y:112,rot:-8,max:26,dor:'média'},
  {id:'coluna',n:'Coluna',x:120,y:140,rot:0,max:40,dor:'alta'},
  {id:'lombar',n:'Lombar',x:120,y:180,rot:0,max:20,dor:'média'},
  {id:'panturrilha-b',n:'Panturrilha',x:99,y:360,rot:2,max:26,dor:'média'}]
};
const S={side:'frente',reg:'antebraco',flash:'lua',size:10};
const PX=2.44;
const sil=$('#silhouette');
(function drawBody(){
  const m=x=>240-x;
  let s='<circle class="sk" cx="120" cy="34" r="20"/><path class="skl" d="M120 52V72" stroke-width="18"/>';
  s+='<path class="sk" d="M80 80Q120 66 160 80L157 196Q120 208 83 196Z"/>';
  [[1,1]].forEach(()=>{});
  const limb=(x1,y1,x2,y2,w)=>`<path class="skl" d="M${x1} ${y1}L${x2} ${y2}" stroke-width="${w}"/><path class="skl" d="M${m(x1)} ${y1}L${m(x2)} ${y2}" stroke-width="${w}"/>`;
  s+=limb(84,92,66,160,26)+limb(66,160,56,236,20);
  s+=`<circle class="sk" cx="54" cy="249" r="9"/><circle class="sk" cx="186" cy="249" r="9"/>`;
  s+=limb(104,200,100,310,36)+limb(100,310,98,408,26);
  s+=`<ellipse class="sk" cx="97" cy="428" rx="14" ry="7"/><ellipse class="sk" cx="143" cy="428" rx="14" ry="7"/>`;
  s+='<g id="detail" stroke="rgba(13,12,11,.18)" fill="none" stroke-width="1.2"></g>';
  sil.innerHTML=s;
})();
function detail(){
  $('#detail').innerHTML=S.side==='costas'?'<path d="M120 76V196" stroke-dasharray="2 4"/><path d="M92 100Q104 120 114 112M148 100Q136 120 126 112"/>':'<path d="M120 90V150" stroke-dasharray="2 5"/><path d="M96 98Q120 112 144 98"/>';
}
const hot=$('#hot'),tat=$('#tat'),regsBox=$('#regs');
const curReg=()=>REG[S.side].find(r=>r.id===S.reg)||REG[S.side][0];
function buildRegs(){
  const list=REG[S.side];
  if(!list.find(r=>r.id===S.reg))S.reg=list[Math.min(2,list.length-1)].id;
  regsBox.innerHTML=list.map(r=>`<button type="button" data-r="${r.id}" aria-pressed="${r.id===S.reg}" class="${r.id===S.reg?'on':''}">${r.n}</button>`).join('');
  hot.innerHTML=list.map(r=>`<circle class="hs ${r.id===S.reg?'on':''}" data-r="${r.id}" cx="${r.x}" cy="${r.y}" r="${Math.max(11,r.max*.55)}" tabindex="0" role="button" aria-label="Selecionar região: ${r.n}"/>`).join('');
}
function renderTat(animate){
  const f=byId(S.flash),r=curReg(),sc=S.size*PX/100;
  tat.setAttribute('transform',`translate(${r.x} ${r.y}) rotate(${r.rot}) scale(${sc}) translate(-50 -50)`);
  tat.innerHTML=`<g fill="none" stroke="currentColor" stroke-width="${Math.max(1.2,1.7)}" stroke-linecap="round" stroke-linejoin="round" style="--cutc:#d9c4a6">${f.svg}</g>`;
  if(animate&&hasG&&!reduce){gsap.fromTo(tat.firstChild,{opacity:0,scale:.85,transformOrigin:'50px 50px'},{opacity:.92,scale:1,duration:.5,ease:'power3.out'})}
  else tat.firstChild.style.opacity=.92;
  const h=hours(f,S.size),sess=Math.ceil(h/5),over=S.size>r.max;
  $('#sizeOut').textContent=S.size+' cm';
  $('#stageTag').textContent=`${r.n} · ${S.size} cm`;
  $('#readout').innerHTML=`<div><b>≈ ${fmtH(h)}</b><span>Tempo</span></div><div><b>${brl(price(h))}</b><span>A partir de</span></div><div><b>${sess} ${sess>1?'sessões':'sessão'}</b><span>Estimativa</span></div><div class="wide ${over?'warn':''}">${over?`Esse tamanho passa do ideal para ${r.n.toLowerCase()} (até ${r.max} cm). Dá para fazer, mas o artista provavelmente vai propor ajuste ou divisão em etapas. `:`Cabe bem em ${r.n.toLowerCase()}. `}Sensibilidade na região: ${r.dor}.</div>`;
  $('#sumTxt').textContent=`${f.n} (${f.s}), ${S.size} cm, ${r.n.toLowerCase()}. ≈ ${fmtH(h)} e ${brl(price(h))}.`;
  if($('#fFlash').value!==S.flash&&briefTouched===false){}
}
let briefTouched=false;
function syncSim(animate=true){
  $$('#side button').forEach(b=>{const on=b.dataset.s===S.side;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  detail();buildRegs();$('#dsg').value=S.flash;$('#size').value=S.size;renderTat(animate);
}
$('#dsg').innerHTML=FLASH.map(f=>`<option value="${f.id}">${f.n} · ${f.s}</option>`).join('');
$('#fFlash').innerHTML+=FLASH.filter(f=>f.ok).map(f=>`<option value="${f.id}">${f.n} · ${f.s}</option>`).join('');
$('#side').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.side=b.dataset.s;syncSim()});
function pickReg(id){S.reg=id;buildRegs();renderTat(true)}
regsBox.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pickReg(b.dataset.r)});
hot.addEventListener('click',e=>{const c=e.target.closest('.hs');if(c)pickReg(c.dataset.r)});
hot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('.hs');if(c){e.preventDefault();pickReg(c.dataset.r)}}});
$('#dsg').addEventListener('change',e=>{S.flash=e.target.value;renderTat(true)});
$('#size').addEventListener('input',e=>{S.size=+e.target.value;renderTat(false)});
syncSim(false);

/* mini ilustrações nos artistas */
$$('[data-mini]').forEach(s=>{const f=byId(s.dataset.mini);s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.6');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.innerHTML=f.svg});

/* hero art */
const hf=byId('adaga');
$('#heroFlash').innerHTML=`<g transform="translate(14 12) scale(.72)" stroke-width="1.4">${hf.svg}</g><g transform="translate(0 0)"><path d="M14 80c10 8 20 12 30 12M86 80c-10 8-20 12-30 12" opacity=".6"/><circle cx="20" cy="26" r="1" class="f"/><circle cx="82" cy="30" r="1.4" class="f"/><circle cx="86" cy="62" r="1" class="f"/></g>`;

/* ---------- Navegação / Lenis ---------- */
const top=$('#top'),burger=$('#burger'),nav=$('#nav');
function menu(open){open=open??!nav.classList.contains('open');nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');document.body.style.overflow=open?'hidden':'';open?lenis&&lenis.stop():lenis&&lenis.start()}
burger.addEventListener('click',()=>menu());
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))menu(false)});
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
function goTo(h){
  const t=$(h);if(!t)return;
  const y=t.getBoundingClientRect().top+scrollY-(h==='#hero'?0:0);
  lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h==='#'||!$(h))return;e.preventDefault();
  const was=nav.classList.contains('open');if(was)menu(false);
  was?setTimeout(()=>goTo(h),80):goTo(h);
}));
function onScroll(){
  top.classList.toggle('solid',scrollY>30);
  const h=document.documentElement.scrollHeight-innerHeight;
  $('#bar').style.transform=`scaleX(${h>0?scrollY/h:0})`;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- Manifesto: palavras ---------- */
const mani=$('#mani');
mani.innerHTML=mani.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');

/* ---------- Accordion artistas ---------- */
$$('#rows .row').forEach(row=>{
  const btn=$('button',row),body=$('.rb',row);
  btn.addEventListener('click',()=>{
    const open=!row.classList.contains('open');
    $$('#rows .row.open').forEach(r=>{if(r!==row){r.classList.remove('open');$('button',r).setAttribute('aria-expanded','false');if(hasG&&!reduce)gsap.to($('.rb',r),{height:0,opacity:0,duration:.4,ease:'power2.inOut'});else{$('.rb',r).style.height='0px'}}});
    row.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);
    if(hasG&&!reduce){
      if(open){gsap.set(body,{height:'auto',opacity:1,paddingBottom:38});gsap.from(body,{height:0,opacity:0,paddingBottom:0,duration:.5,ease:'power2.out',onComplete:()=>ScrollTrigger.refresh()})}
      else gsap.to(body,{height:0,opacity:0,paddingBottom:0,duration:.4,ease:'power2.inOut',onComplete:()=>ScrollTrigger.refresh()});
    }else{body.style.height=open?'auto':'0px';body.style.opacity=open?1:0;body.style.paddingBottom=open?'38px':'0'}
  });
});

/* ---------- Checklist ---------- */
const checks=$$('#checks input');
function updRing(){const n=checks.filter(c=>c.checked).length;$('#ringT').textContent=`${n} de ${checks.length}`;$('#ringP').style.strokeDashoffset=213.6*(1-n/checks.length)}
checks.forEach(c=>c.addEventListener('change',updRing));

/* ---------- Briefing ---------- */
const form=$('#form');
const fReg=$('#fReg');
fReg.innerHTML+=[...REG.frente,...REG.costas].map(r=>`<option>${r.n}</option>`).filter((v,i,a)=>a.indexOf(v)===i).join('');
function toBrief(){
  const f=byId(S.flash),r=curReg();
  $('#fFlash').value=f.ok?f.id:'';
  [...fReg.options].forEach(o=>{if(o.text===r.n)fReg.value=o.value||o.text});
  $('#fTam').value=S.size;
  const st=$(`input[name=estilo][value="${f.s}"]`);if(st)st.checked=true;
  goTo('#briefing');
}
$('#toBrief').addEventListener('click',toBrief);
form.addEventListener('submit',e=>{
  e.preventDefault();
  const fd=new FormData(form);let bad=[];
  $$('input,textarea',form).forEach(i=>i.classList.remove('invalid'));
  ['nome','zap','ideia'].forEach(n=>{const el=form.elements[n];if(!String(fd.get(n)||'').trim()){bad.push(el)}});
  if(!fd.get('maior'))bad.push(form.elements.maior);
  $('#ok').hidden=true;
  if(bad.length){bad.forEach(b=>b.classList.add('invalid'));$('#err').textContent='Faltam alguns campos: preencha nome, WhatsApp, a ideia e confirme que tem 18 anos ou mais.';bad[0].focus();return}
  $('#err').textContent='';
  const fl=fd.get('flash')?byId(fd.get('flash')):null;
  const msg=`Oi, Corvina! Sou ${fd.get('nome')}. Ideia: ${fd.get('ideia')}. Estilo: ${fd.get('estilo')}. Região: ${fd.get('regiao')}${fd.get('tam')?', ~'+fd.get('tam')+' cm':''}.${fl?' Flash: '+fl.n+'.':''}${fd.get('saude')?' Saúde: '+fd.get('saude')+'.':''}`;
  $('#okTxt').textContent=`Obrigado, ${String(fd.get('nome')).split(' ')[0]}. Em um estúdio de verdade, o artista responderia em até dois dias úteis. Se quiser adiantar, abra a conversa com o resumo já escrito.`;
  $('#okLink').href='https://wa.me/5500000000000?text='+encodeURIComponent(msg);
  $('#ok').hidden=false;
  if(hasG&&!reduce)gsap.from('#ok',{y:20,opacity:0,duration:.5});
  $('#ok').scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});
});
$$('input,textarea',form).forEach(i=>i.addEventListener('input',()=>i.classList.remove('invalid')));

/* ---------- Animações ---------- */
if(hasG&&!reduce){
  // hero
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  $$('.hero h1 .ln').forEach(l=>{l.innerHTML=`<span>${l.innerHTML}</span>`});
  tl.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,stagger:.12},.1)
    .from('.hero .label',{opacity:0,y:14,duration:.7},.2)
    .from('.lead,.hero .cta-row',{opacity:0,y:20,duration:.8,stagger:.12},.6)
    .from('.stamp',{scale:1.6,opacity:0,rotate:-24,duration:.7,ease:'back.out(2)'},1.3);
  const paths=$$('#heroArt path:not(.f),#heroArt circle:not(.f)');
  paths.forEach(p=>{try{p.setAttribute('pathLength','1');p.style.strokeDasharray=p.getAttribute('stroke-dasharray')?'':'1';}catch(e){}});
  const drawn=$$('#heroFlash path:not(.f)');
  drawn.forEach(p=>{p.style.strokeDasharray='1';p.style.strokeDashoffset='1'});
  tl.to(drawn,{strokeDashoffset:0,duration:1.6,stagger:.1,ease:'power2.inOut'},.5);
  gsap.to('#ghost',{yPercent:-12,scale:1.1,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-art',{rotate:8,y:-60,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-copy',{opacity:.2,scale:.96,ease:'none',scrollTrigger:{trigger:'.manifesto',start:'top 90%',end:'top 10%',scrub:true}});

  // manifesto
  gsap.to('.mani .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#mani',start:'top 80%',end:'bottom 55%',scrub:true}});
  $$('[data-count]').forEach(el=>{const to=+el.dataset.count,o={v:0};gsap.to(o,{v:to,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onUpdate:()=>el.textContent=Math.round(o.v)})});
  gsap.to('.mq',{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:true}});

  // headings
  $$('.sec-head,.sim-ctrl>.label,.sim-ctrl>h2,.care-side>h2,.brief-intro>h2,.faq h2').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  gsap.from('.stage-card',{opacity:0,scale:.94,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.sim',start:'top 70%',once:true}});
  gsap.from('.vgrid figure',{y:40,opacity:0,stagger:.15,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.vgrid',start:'top 85%',once:true}});
  $$('.row').forEach(r=>gsap.from(r,{y:30,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 92%',once:true}}));
  $$('details').forEach(r=>gsap.from(r,{x:30,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 94%',once:true}}));

  // cards empilhados
  const cards=$$('.pcard');
  const mm=gsap.matchMedia();
  mm.add('(min-width:821px)',()=>{
    cards.forEach((c,i)=>{
      if(i<cards.length-1)gsap.to(c,{scale:.95,filter:'brightness(.84)',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 82%',end:'top 22%',scrub:true}});
    });
  });
  cards.forEach(c=>gsap.from($('.pn',c),{xPercent:-40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 85%',once:true}}));
  $$('.pcard>svg g').forEach(g=>{g.querySelectorAll('path').forEach(p=>{p.setAttribute('pathLength','1');p.style.strokeDasharray='1'});gsap.from(g.querySelectorAll('path'),{strokeDashoffset:1,duration:1.4,stagger:.15,ease:'power2.inOut',scrollTrigger:{trigger:g.closest('.pcard'),start:'top 80%',once:true}})});

  // linha do cuidado
  gsap.to('#trackFill',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#careLine',start:'top 60%',end:'bottom 70%',scrub:true}});
  $$('.cstep').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 65%',onEnter:()=>s.classList.add('act'),onLeaveBack:()=>s.classList.remove('act')}));
  addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('.cstep').forEach(s=>s.classList.add('act'));
  $('#trackFill').style.transform='scaleY(1)';
}
})();
