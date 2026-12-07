(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ');

/* ---------- DADOS (fictícios) ---------- */
const FLOORS=[
  {id:'S1',name:'Subsolo',theme:'Diagnóstico',how:'Elevador B ou escada azul. Pedido médico em mãos agiliza a entrada.'},
  {id:'T',name:'Térreo',theme:'Chegada e urgência',how:'Entrada principal, a 20 passos da recepção. Pronto-atendimento com porta própria.'},
  {id:'1',name:'1º andar',theme:'Cuidado de base',how:'Elevador A, saindo à direita. Sala de espera com brinquedoteca.'},
  {id:'2',name:'2º andar',theme:'Coração e respiração',how:'Elevador A, saindo à esquerda. Banheiro adaptado ao lado da sala 204.'},
  {id:'3',name:'3º andar',theme:'Movimento',how:'Elevador A. Rampa de acesso direto às salas de fisioterapia.'},
  {id:'4',name:'4º andar',theme:'Mulher e pele',how:'Elevador A. Recepção reservada e sala de amamentação.'},
  {id:'5',name:'5º andar',theme:'Cérebro e visão',how:'Elevador A. Ambiente silencioso e luz suave.'}
];
const COL=['#7fe0c3','#ffd27a','#ffb4a2','#b9d8ff','#e3c8ff','#cdeab0'];
const SPECS=[
  {id:'pa',n:'Pronto-atendimento',f:'T',room:'T01',type:'urgencia',w:14,desc:'Atendimento 24 horas, todos os dias, com triagem por classificação de risco e equipe de plantão.',tags:'urgencia emergencia febre alta dor forte acidente corte queda pronto socorro pa',docs:['Equipe de plantão','Enfermagem de triagem','Clínico de urgência']},
  {id:'img',n:'Diagnóstico por imagem',f:'S1',room:'S12',type:'exame',w:22,desc:'Raio-X, ultrassom, tomografia e ressonância no mesmo prédio, com laudo digital no seu celular.',tags:'exame raio x radiografia ultrassom tomografia ressonancia imagem',docs:['Dra. Helena Prado (radiologia)','Dr. Caio Mendes (ultrassom)']},
  {id:'lab',n:'Laboratório',f:'S1',room:'S14',type:'exame',w:9,desc:'Coletas de sangue e urina sem agendamento em horários de pico reduzido. Resultados online.',tags:'exame sangue coleta hemograma urina colesterol glicemia laboratorio check up checkup',docs:['Equipe de biomedicina','Coleta pediátrica sob pedido']},
  {id:'cg',n:'Clínica geral',f:'1',room:'101',type:'consulta',w:18,desc:'A porta de entrada para quem não sabe por onde começar: avaliação completa e encaminhamento claro.',tags:'clinico geral checkup mal estar cansaço gripe resfriado rotina avaliacao',docs:['Dra. Marina Teixeira','Dr. Otávio Lacerda']},
  {id:'ped',n:'Pediatria',f:'1',room:'108',type:'consulta',w:16,desc:'Do recém-nascido ao adolescente, com consultório colorido e pediatras que sentam no chão se precisar.',tags:'crianca filho bebe febre tosse vacina crescimento adolescente pediatra infantil',docs:['Dra. Lívia Furtado','Dr. Renan Bastos']},
  {id:'car',n:'Cardiologia',f:'2',room:'204',type:'consulta',w:25,desc:'Prevenção e acompanhamento do coração: pressão, ritmo, exames de esforço e check-up cardiológico.',tags:'coracao pressao alta hipertensao palpitacao arritmia peito dor no peito colesterol cardio checkup',docs:['Dr. Bruno Albuquerque','Dra. Sônia Veloso']},
  {id:'pne',n:'Pneumologia',f:'2',room:'209',type:'consulta',w:20,desc:'Falta de ar, tosse que não passa, asma e rinite. Espirometria feita na própria sala.',tags:'pulmao respiracao falta de ar tosse asma bronquite rinite sono apneia',docs:['Dr. Felipe Cordeiro']},
  {id:'ort',n:'Ortopedia',f:'3',room:'303',type:'consulta',w:27,desc:'Joelho, ombro, coluna e esporte. Avaliação, infiltrações e acompanhamento pré e pós-cirúrgico.',tags:'joelho ombro coluna costas osso fratura dor muscular articulacao tendao entorse quadril esporte',docs:['Dr. Gustavo Neves','Dra. Paula Resende']},
  {id:'fis',n:'Fisioterapia',f:'3',room:'310',type:'reab',w:12,desc:'Reabilitação com plano individual, ginásio amplo e sessões com horário marcado para não esperar.',tags:'fisio reabilitacao recuperacao pos operatorio dor lombar postura pilates movimento',docs:['Equipe de fisioterapia','Ft. Rafael Moraes']},
  {id:'gin',n:'Ginecologia e obstetrícia',f:'4',room:'402',type:'consulta',w:23,desc:'Rotina ginecológica, pré-natal e planejamento familiar em um ambiente reservado e acolhedor.',tags:'mulher gravidez gestante pre natal gravida menstruacao ginecologista papanicolau mama obstetra',docs:['Dra. Beatriz Camargo','Dra. Elisa Duarte']},
  {id:'der',n:'Dermatologia',f:'4',room:'407',type:'consulta',w:30,desc:'Manchas, acne, queda de cabelo e mapeamento de pintas. Pequenos procedimentos no consultório.',tags:'pele mancha pinta acne alergia cabelo unha coceira dermato micose',docs:['Dra. Yasmin Aguiar','Dr. Davi Sampaio']},
  {id:'neu',n:'Neurologia',f:'5',room:'503',type:'consulta',w:28,desc:'Dor de cabeça frequente, tontura, formigamento e memória. Investigação com calma e exames integrados.',tags:'cabeca dor de cabeca enxaqueca tontura formigamento memoria cerebro nervo sono convulsao',docs:['Dr. Henrique Lobo']},
  {id:'oft',n:'Oftalmologia',f:'5',room:'508',type:'consulta',w:19,desc:'Exame de vista, óculos, glaucoma e retina. Dilatação e mapeamento no mesmo dia, quando possível.',tags:'olho vista visao oculos grau miopia glaucoma retina vermelho coceira olhos',docs:['Dra. Carolina Brito','Dr. Matheus Pires']}
];
const byId=Object.fromEntries(SPECS.map(s=>[s.id,s]));
const fl=id=>FLOORS.find(f=>f.id===id);
const fi=id=>FLOORS.findIndex(f=>f.id===id);
const hue=s=>COL[fi(s.f)%COL.length];
const floorLabel=f=>f.id==='S1'?'Subsolo':f.id==='T'?'Térreo':f.id+'º andar';

/* ---------- estado ---------- */
let selId=null, query='', filter='all', curFloor=2;
const gridEl=$('#grid'), detail=$('#detail');

/* ---------- grid de especialidades ---------- */
SPECS.forEach(s=>{
  const b=document.createElement('button');
  b.className='sp';b.type='button';b.dataset.id=s.id;b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="ic" style="background:${hue(s)}">${s.n.charAt(0)}</span><b>${s.n}</b><small><span>${floorLabel(fl(s.f))}</span><span>~${s.w} min</span></small>`;
  b.addEventListener('click',()=>select(s.id,true));
  gridEl.appendChild(b);
});
const help=document.createElement('a');
help.className='sp help';help.href='#agendar';help.innerHTML='<b>Não achou?</b><small><span>Fale com a recepção →</span></small>';
gridEl.appendChild(help);

function score(s,q){
  if(!q)return 1;
  const STOP=['no','na','de','do','da','dos','das','em','com','meu','minha','um','uma','e','o','a','para','por','que','tem','esta','estou','sinto'];
  const words=norm(q.replace(/check[\s-]*up/i,'checkup')).split(' ').filter(w=>w&&!STOP.includes(w));
  if(!words.length)return 1;
  const nm=norm(s.n).split(' '),tg=norm(s.tags).split(' '),ds=norm(s.desc).split(' ');
  const has=(arr,w)=>arr.some(x=>x===w||(w.length>=4&&(x.startsWith(w)||w.startsWith(x)&&x.length>=5)));
  let sc=0;
  for(const w of words){
    if(has(nm,w))sc+=3;else if(has(tg,w))sc+=2;else if(has(ds,w))sc+=.4;
  }
  return sc;
}
function applyFilter(){
  let n=0,best=null,bs=0;
  SPECS.forEach(s=>{
    const el=gridEl.querySelector(`[data-id="${s.id}"]`);
    const sc=score(s,query);
    const ok=sc>0&&(filter==='all'||s.type===filter);
    el.classList.toggle('hide',!ok);
    if(ok){n++;if(sc>bs){bs=sc;best=s}}
  });
  $('#empty').hidden=n>0;
  help.classList.toggle('hide',false);
  $('#count').textContent=query?`${n} resultado${n===1?'':'s'} para “${query}”`:`${n} especialidades e serviços`;
  $('#qClear').hidden=!query;
  return best;
}
function select(id,jump){
  selId=id;const s=byId[id];
  $$('.sp[data-id]',gridEl).forEach(el=>{const on=el.dataset.id===id;el.setAttribute('aria-pressed',on);});
  const f=fl(s.f);
  const hc=hue(s);
  detail.innerHTML=`<p class="d-tag">${floorLabel(f)} · sala ${s.room}</p><h3>${s.n}</h3><p>${s.desc}</p>
  <dl><div><dt>Espera média</dt><dd>~${s.w} min</dd></div><div><dt>Onde fica</dt><dd>${floorLabel(f)}</dd></div></dl>
  <ul class="docs">${s.docs.map(d=>`<li><i style="background:${hc}">${d.replace(/^(Dr\.|Dra\.|Ft\.)\s*/,'').charAt(0)}</i>${d}</li>`).join('')}</ul>
  <div class="d-act"><button class="btn btn-coral" type="button" id="dMap">Ver no prédio</button><button class="btn btn-ghost" type="button" id="dBook">Agendar</button></div>`;
  $('#dMap').onclick=()=>{goFloor(fi(s.f),id);scrollToEl('#predio')};
  $('#dBook').onclick=()=>{$('#fEsp').value=id;scrollToEl('#agendar')};
  if(hasG&&!reduce&&jump!==false)gsap.fromTo(detail.children,{y:14,opacity:0},{y:0,opacity:1,duration:.5,stagger:.05,ease:'power3.out',clearProps:'all'});
  const card=gridEl.querySelector(`[data-id="${id}"]`);
  if(card&&!reduce){card.classList.remove('hit');void card.offsetWidth;card.classList.add('hit')}
  syncBuildingSel();
  if(jump&&innerWidth<=900)detail.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});
}
function setQuery(q,scroll){
  query=q.trim();$('#q1').value=q;$('#q0').value=q;
  const best=applyFilter();
  if(best&&query)select(best.id,false);
  if(scroll)scrollToEl('#especialidades');
}
$('#q1').addEventListener('input',e=>{query=e.target.value.trim();const b=applyFilter();if(b&&query)select(b.id,false)});
$('#qClear').addEventListener('click',()=>{setQuery('');$('#q1').focus()});
$('#finder').addEventListener('submit',e=>{e.preventDefault();setQuery($('#q0').value,true)});
$$('#heroChips .chip').forEach(c=>c.addEventListener('click',()=>setQuery(c.dataset.q,true)));
$$('#filters .chip').forEach(c=>c.addEventListener('click',()=>{
  filter=c.dataset.f;$$('#filters .chip').forEach(x=>{const on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});applyFilter();
}));
applyFilter();

/* ---------- prédio em corte ---------- */
const NS='http://www.w3.org/2000/svg';
const svg=$('#bSvg');
const mk=(t,a={},p=svg)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const FH=64, TOP=80; // floors: index 0 = S1 (bottom) .. 6 = 5º
const yOf=i=>TOP+(6-i)*FH;
const order=['S1','T','1','2','3','4','5'];
// contorno e fundo
mk('rect',{x:0,y:0,width:440,height:560,fill:'none'});
const defs=mk('defs');
const hatch=mk('pattern',{id:'hatch',width:8,height:8,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs);
mk('rect',{width:8,height:8,fill:'#b9ccc7'},hatch);mk('rect',{width:2,height:8,fill:'#9fb8b2'},hatch);
// terra
mk('rect',{x:0,y:yOf(0)+FH-FH,width:440,height:FH+30,fill:'url(#hatch)',opacity:.9,class:'earth'});
const roof=mk('g',{class:'roof'});
mk('rect',{x:20,y:TOP-4,width:400,height:8,rx:3,fill:'#0c2b33'},roof);
mk('rect',{x:70,y:TOP-44,width:90,height:40,rx:6,fill:'#cfeee4',stroke:'#0c2b33','stroke-width':2.5},roof);
mk('path',{d:'M244 24h20v14h14v20h-14v14h-20V58h-14V38h14z',fill:'#ff6a4d',stroke:'#0c2b33','stroke-width':2.5,transform:'translate(-8 -4)'},roof);
mk('path',{d:'M340 76V30M330 38h20M334 30h12',stroke:'#0c2b33','stroke-width':2.5,'stroke-linecap':'round'},roof);
const gf=mk('g');
const floorG={},roomG={};
const people=[];
order.forEach((id,i)=>{
  const f=fl(id),y=yOf(i);
  const g=mk('g',{class:'fl','data-i':i},gf);floorG[i]=g;
  mk('rect',{x:20,y:y,width:400,height:FH,fill:'#fbfdfc',stroke:'#0c2b33','stroke-width':2.5,class:'slab'},g);
  // corredor
  mk('rect',{x:24,y:y+FH-14,width:392,height:10,fill:'#cfeee4',rx:3},g);
  // eixo elevador
  mk('rect',{x:202,y:y+2,width:36,height:FH-4,fill:'#dbe9e6'},g);
  const rooms=SPECS.filter(s=>s.f===id);
  const lab=['Recepção','Farmácia','Café','Banheiros'];
  [[28,170],[242,170]].forEach(([x,w],k)=>{
    const s=rooms[k];
    const rg=mk('g',{class:'room',tabindex:0,role:'button','aria-label':s?`${s.n}, ${floorLabel(f)}, sala ${s.room}`:`Área de apoio, ${floorLabel(f)}`},g);
    mk('rect',{class:'rm',x:x,y:y+6,width:w,height:FH-24,rx:8,fill:s?hue(s):'#e6efec',stroke:'#0c2b33','stroke-width':1.5},rg);
    const t=mk('text',{x:x+10,y:y+27,'font-size':14,'font-weight':700,fill:'#0c2b33','font-family':'Schibsted Grotesk,sans-serif'},rg);
    t.textContent=s?(s.n.length>20?s.n.replace(' e obstetrícia','/obst.').replace('Diagnóstico por imagem','Imagem'):s.n):(id==='T'?'Recepção e farmácia':'Apoio e espera');
    const t2=mk('text',{x:x+10,y:y+43,'font-size':11,fill:'#0c2b33','font-family':'DM Mono,monospace',opacity:.7},rg);
    t2.textContent=s?`sala ${s.room}`:(id==='T'?'hall principal':'copa · banheiros');
    if(s){const go=()=>{select(s.id,false);goFloor(i,s.id);};rg.addEventListener('click',go);rg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});roomG[s.id]=rg;}
  });
  mk('text',{x:5,y:y+FH/2+4,'font-size':11,'font-weight':700,'text-anchor':'middle',fill:'#0c2b33',transform:`rotate(-90 8 ${y+FH/2})`,'font-family':'DM Mono,monospace',style:'display:none'},g);
  // pessoas no corredor
  for(let p=0;p<2;p++){
    const pg=mk('g',{class:'person'},g);
    pg.style.setProperty('--w',(90+p*70)+'px');pg.style.animationDuration=(8+i+p*3)+'s';pg.style.animationDelay=(-p*4-i)+'s';
    const px=40+p*180+i*17;
    mk('circle',{cx:px,cy:y+FH-9,r:3.4,fill:p?'#ff6a4d':'#0f6b6e'},pg);
    mk('rect',{x:px-2.6,y:y+FH-6,width:5.2,height:3,rx:1.5,fill:p?'#ff6a4d':'#0f6b6e'},pg);
  }
});
// elevador
const cabin=mk('g',{class:'cabin'});
mk('rect',{x:206,y:0,width:28,height:FH-8,rx:5,fill:'#0c2b33'},cabin);
mk('rect',{x:211,y:6,width:18,height:FH-22,rx:3,fill:'#7fe0c3'},cabin);
mk('path',{d:'M220 2V-120',stroke:'#0c2b33','stroke-width':1.5,'stroke-dasharray':'3 3'},cabin);
cabin.setAttribute('transform',`translate(0 ${yOf(curFloor)+4})`);
// letreiro lateral dos andares
order.forEach((id,i)=>{const t=mk('text',{x:428,y:yOf(i)+FH/2+4,'font-size':11,'font-family':'DM Mono,monospace','font-weight':500,fill:'#4b6469'});t.textContent=id;});
// linha do solo
mk('path',{d:`M0 ${yOf(1)+FH} H440`,stroke:'#0c2b33','stroke-width':3,'stroke-linecap':'round'});
// corte
mk('path',{d:`M20 ${TOP-4}V${yOf(0)+FH}M420 ${TOP-4}V${yOf(0)+FH}`,stroke:'#ff6a4d','stroke-width':2,'stroke-dasharray':'6 6',fill:'none',opacity:.0});

const panel=$('#elevPanel');
order.forEach((id,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=id;b.setAttribute('aria-label',`Ir para ${floorLabel(fl(id))}`);b.setAttribute('aria-pressed','false');
  b.addEventListener('click',()=>goFloor(i));panel.appendChild(b);
});
const fcard=$('#floorCard');
let cabinTween=null,lastAuto=-1,cabY=yOf(curFloor)+4;
function renderFloor(i,hl){
  const f=FLOORS[i];const list=SPECS.filter(s=>s.f===f.id);
  fcard.innerHTML=`<div class="fc-top"><b>${f.id==='T'?'Térreo':f.id==='S1'?'Subsolo':f.id+'º'}</b><span>${f.theme}</span></div>
  <h3>${floorLabel(f)}</h3><p>${list.length?list.map(s=>s.n).join(' · '):'Apoio'}</p>
  <div class="rooms">${list.map(s=>`<button type="button" class="chip" data-s="${s.id}" ${hl===s.id?'aria-current="true"':''}><i style="background:${hue(s)}"></i>${s.n}</button>`).join('')}</div>
  <p class="how"><b>Como chegar:</b> ${f.how}</p>`;
  $$('.rooms .chip',fcard).forEach(c=>c.addEventListener('click',()=>{select(c.dataset.s,false);syncBuildingSel();}));
}
function syncBuildingSel(){
  Object.entries(roomG).forEach(([id,g])=>g.classList.toggle('sel',id===selId));
  if(selId){const s=byId[selId];$$('.rooms .chip',fcard).forEach(c=>c.toggleAttribute('aria-current',c.dataset.s===selId&&fi(s.f)===curFloor));}
}
function goFloor(i,hl,quiet){
  i=Math.max(0,Math.min(6,i));
  const y=yOf(i)+4;
  $$('button',panel).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  Object.entries(floorG).forEach(([k,g])=>{g.style.opacity=(+k===i)?1:.5});
  if(hasG&&!reduce){if(cabinTween)cabinTween.kill();const o={y:cabY};cabinTween=gsap.to(o,{y,duration:.9,ease:'power3.inOut',onUpdate:()=>{cabY=o.y;cabin.setAttribute('transform',`translate(0 ${o.y})`)}});}
  else{cabY=y;cabin.setAttribute('transform',`translate(0 ${y})`)}
  if(i!==curFloor||!fcard.innerHTML||hl){curFloor=i;renderFloor(i,hl)}
  curFloor=i;syncBuildingSel();
}
goFloor(curFloor);
select('cg',false);

/* ---------- fila ao vivo (simulada) ---------- */
const QS=[
  {k:'pa',l:'Pronto-atendimento',p:'P',room:['Sala 08 · Triagem','Consultório 3','Sala de sutura','Consultório 5'],avg:14,now:213,last:219,done:182,hist:[18,16,17,15,13,14,16,15,14,12,13,14]},
  {k:'co',l:'Consultas agendadas',p:'C',room:['Sala 204 · Cardiologia','Sala 303 · Ortopedia','Sala 101 · Clínica geral','Sala 407 · Dermatologia'],avg:9,now:96,last:101,done:74,hist:[11,10,9,12,10,9,8,9,10,9,8,9]},
  {k:'ex',l:'Exames e imagem',p:'E',room:['Coleta · S14','Ultrassom · S12','Raio-X · S10','Tomografia · S11'],avg:22,now:58,last:65,done:61,hist:[25,24,22,23,26,24,22,21,23,22,21,22]}
];
let qi=0,mine=null;
const qTabs=$('#qTabs');
QS.forEach((q,i)=>{
  const b=document.createElement('button');b.type='button';b.role='tab';b.id='qt'+i;b.textContent=q.l;b.setAttribute('aria-selected',i===0);
  b.addEventListener('click',()=>{qi=i;$$('button',qTabs).forEach((x,k)=>x.setAttribute('aria-selected',k===i));drawQ(true)});qTabs.appendChild(b);
});
const pad=n=>String(n).padStart(3,'0').slice(-3);
const tn=(q,n)=>q.p+'-'+pad(n);
function drawQ(flash){
  const q=QS[qi];
  const num=$('#qNum');num.textContent=tn(q,q.now);
  if(flash&&!reduce){num.classList.remove('flash');void num.offsetWidth;num.classList.add('flash')}
  $('#qRoom').textContent=q.room[q.now%q.room.length];
  $('#qWait').textContent=q.avg+' min';
  $('#qPeople').textContent=q.last-q.now;
  $('#qDone').textContent=q.done;
  const ul=$('#qList');ul.innerHTML='';
  const show=Math.min(5,q.last-q.now);
  for(let k=1;k<=show;k++){
    const n=q.now+k,li=document.createElement('li');
    const isMine=mine&&mine.qi===qi&&mine.n===n;
    if(isMine)li.className='mine';
    li.style.animationDelay=(k*40)+'ms';
    li.innerHTML=`<b>${tn(q,n)}${isMine?' · você':''}</b><span>~${Math.max(1,Math.round(k*q.avg/Math.max(2,show)))} min</span>`;
    ul.appendChild(li);
  }
  // sparkline
  const h=q.hist,mn=Math.min(...h)-2,mx=Math.max(...h)+2;
  const pts=h.map((v,i)=>`${(i/(h.length-1))*240},${52-((v-mn)/(mx-mn))*48}`).join(' ');
  $('#spark').innerHTML=`<polyline points="${pts}" fill="none" stroke="#7fe0c3" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="240" cy="${52-((h[h.length-1]-mn)/(mx-mn))*48}" r="4" fill="#ffd27a"/>`;
  document.querySelectorAll('[data-live-pa]').forEach(e=>e.textContent=QS[0].avg);
  document.querySelectorAll('[data-live-pa-people]').forEach(e=>e.textContent=QS[0].last-QS[0].now);
  drawMine();
}
function drawMine(){
  const box=$('#myTicket');if(!mine){box.hidden=true;return}
  const q=QS[mine.qi];const ahead=mine.n-q.now-1;
  box.hidden=false;
  if(mine.n<=q.now){
    box.classList.add('go');
    box.innerHTML=`<b>${tn(q,mine.n)}</b><p>Chegou a sua vez! Dirija-se à ${q.room[mine.n%q.room.length]}.</p>`;
  }else{
    box.classList.remove('go');
    box.innerHTML=`<b>${tn(q,mine.n)}</b><p>${ahead===0?'Você é a próxima pessoa.':ahead+' pessoa'+(ahead>1?'s':'')+' à frente'} · cerca de ${Math.max(1,Math.round((ahead+1)*q.avg/3))} min. Fique à vontade, a gente avisa.</p>`;
  }
}
function tick(){
  QS.forEach((q,i)=>{
    if(Math.random()<.65&&q.now<q.last){q.now++;q.done++}
    if(Math.random()<.55)q.last++;
    if(q.last-q.now<3)q.last+=2;
    if(q.last-q.now>11)q.now+=2;
    const drift=(Math.random()<.5?-1:1)*(Math.random()<.4?1:0);
    q.avg=Math.max(6,Math.min(36,q.avg+drift));
    if(Math.random()<.5){q.hist.push(q.avg);q.hist.shift()}
  });
  if(mine&&mine.n<=QS[mine.qi].now&&!mine.done){mine.done=true}
  drawQ(true);
}
$('#qTake').addEventListener('click',()=>{
  const q=QS[qi];q.last++;mine={qi,n:q.last};drawQ(false);
  if(hasG&&!reduce)gsap.fromTo('#myTicket',{y:20,rotate:-3,opacity:0},{y:0,rotate:0,opacity:1,duration:.6,ease:'back.out(1.6)'});
});
drawQ(false);
let qTimer=setInterval(tick,3800);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInterval(qTimer)}else{clearInterval(qTimer);qTimer=setInterval(tick,3800)}});

/* ---------- depoimentos ---------- */
const VOICES=[
  ['Chegamos com um bebê febril às duas da manhã. A moça da triagem sabia o nome dele antes de a gente terminar de contar.','Camila R.','mãe do Theo'],
  ['Fiz cardiologia no 2º andar e o exame no subsolo na mesma manhã. Nunca precisei repetir meu histórico.','Seu Antônio','72 anos'],
  ['Eu acompanhava a fila pelo celular e fui tomar um café. Voltei na hora exata. Parece pouco, mas muda o dia.','Letícia M.','professora'],
  ['O médico desenhou o meu joelho no papel para explicar. Saí entendendo o plano de tratamento inteiro.','Rodrigo P.','corredor amador'],
  ['O pré-natal aqui foi calmo do começo ao fim. A sala de amamentação no mesmo andar foi um carinho extra.','Aline S.','gestante'],
  ['A fisioterapia tem horário que é horário. Cheguei, comecei, terminei. Sem sala de espera cheia.','Dona Marlene','68 anos']
];
const track=$('#track');
const COLS2=['#7fe0c3','#ffd27a','#ffb4a2','#b9d8ff','#e3c8ff','#cdeab0'];
[0,1].forEach(r=>VOICES.forEach((v,i)=>{
  const a=document.createElement('article');a.className='vc'+(r?' dup':'');if(r)a.setAttribute('aria-hidden','true');
  a.innerHTML=`<p>“${v[0]}”</p><footer><i style="background:${COLS2[i%6]}">${v[1].charAt(0)}</i><span><b>${v[1]}</b>${v[2]}</span></footer>`;
  track.appendChild(a);
}));

/* ---------- formulário (demo) ---------- */
const sel=$('#fEsp');
sel.innerHTML='<option value="">Escolha a especialidade</option>'+SPECS.map(s=>`<option value="${s.id}">${s.n}</option>`).join('');
$('#bookForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('#fNome'),t=$('#fTel'),m=$('#formMsg');
  const bad=[];
  if(!sel.value)bad.push(sel);
  if(n.value.trim().length<2)bad.push(n);
  if(t.value.replace(/\D/g,'').length<10)bad.push(t);
  [sel,n,t].forEach(x=>x.setAttribute('aria-invalid',bad.includes(x)));
  if(bad.length){m.className='form-msg err';m.textContent='Faltou preencher: '+bad.map(x=>x.previousElementSibling.textContent.toLowerCase()).join(', ')+'.';bad[0].focus();return}
  m.className='form-msg';
  m.textContent=`Pronto, ${n.value.trim().split(' ')[0]}! (demonstração) Pediríamos retorno para ${byId[sel.value].n.toLowerCase()}, período da ${$('input[name=per]:checked').value}. Nenhum dado foi enviado.`;
  e.target.reset();
});

/* ---------- scroll, menu, animações ---------- */
let lenis=null;
function scrollToEl(sel){
  const el=$(sel);if(!el)return;
  let y=el.getBoundingClientRect().top+scrollY;
  if(sel==='#predio')y+=2;
  lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:reduce?'auto':'smooth'});
}
const sheet=$('#sheet'),burger=$('#burger');
function menu(open){
  sheet.classList.toggle('open',open);sheet.setAttribute('aria-hidden',!open);burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  open?lenis&&lenis.stop():lenis&&lenis.start();
}
burger.addEventListener('click',()=>menu(!sheet.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h.length<2)return;
  const el=$(h);if(!el)return;e.preventDefault();menu(false);
  setTimeout(()=>scrollToEl(h),sheet.classList.contains('open')?10:0);
}));

if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
// barra de progresso + nav ativa
const bar=$('#bar');
function onScroll(){
  const h=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const secs=['especialidades','predio','fila','jornada','agendar'].map(id=>$('#'+id));
const links=$$('.pill a');
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.dataset.sec===en.target.id));
}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));

if(hasG&&!reduce){
  // hero: entrada
  const tl=gsap.timeline({defaults:{ease:'power4.out'}});
  tl.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,stagger:.12})
    .from('.hero .eyebrow,.hero .lead',{y:20,opacity:0,duration:.8,stagger:.1},'-=.7')
    .from('.hero-stats li',{y:20,opacity:0,duration:.7,stagger:.08},'-=.5')
    .from('.finder',{y:50,opacity:0,duration:1},'-=1.1');
  gsap.from('.ecg path',{strokeDasharray:'2400',strokeDashoffset:2400,duration:3.2,ease:'power2.out'});
  // contadores
  $$('[data-count]').forEach(el=>{const to=+el.dataset.count,o={v:0};gsap.to(o,{v:to,duration:1.6,delay:.6,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})});
  // ECG parallax
  gsap.to('.ecg',{xPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // hero some conforme a próxima seção cobre
  gsap.to('.hero-in',{scale:.94,opacity:.4,ease:'none',scrollTrigger:{trigger:'.spec',start:'top bottom',end:'top 10%',scrub:true}});
  // cards aparecem
  gsap.from('.sp[data-id]',{y:30,opacity:0,duration:.7,stagger:.04,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:'#grid',start:'top 85%',once:true}});
  gsap.from('.sec-head h2',{y:30,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.spec .sec-head',start:'top 85%',once:true}});
  // prédio: monta andares + pin que sobe o elevador
  gsap.from('#bSvg .fl',{scaleY:0,transformOrigin:'50% 100%',opacity:0,duration:.7,stagger:.09,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#predio',start:'top 70%',once:true}});
  gsap.from('#bSvg .roof',{y:-30,opacity:0,duration:.8,delay:.5,ease:'back.out(1.6)',scrollTrigger:{trigger:'#predio',start:'top 70%',once:true}});
  const mm=gsap.matchMedia();
  mm.add('(min-width: 901px)',()=>{
    ScrollTrigger.create({trigger:'#predio',start:'top top',end:'bottom bottom',onUpdate:self=>{
      const p=Math.min(.999,Math.max(0,(self.progress-.06)/.88));
      const i=Math.floor(p*7);
      if(i!==lastAuto&&self.progress>0&&self.progress<1){lastAuto=i;goFloor(i)}
    }});
  });
  // fila: entrada
  gsap.from('.q-board',{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.q-board',start:'top 85%',once:true}});
  // jornada: cartas empilhando
  mm.add('(min-width: 901px)',()=>{
    $$('.card').forEach((c,i,arr)=>{
      if(i===arr.length-1)return;
      gsap.to(c,{scale:.94,ease:'none',scrollTrigger:{trigger:arr[i+1],start:'top 75%',end:'top 20%',scrub:true}});
    });
  });
  $$('.card').forEach(c=>gsap.from(c.querySelectorAll('.n,h3,p,svg'),{y:24,opacity:0,duration:.8,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 85%',once:true}}));
  gsap.from('.form',{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.form',start:'top 88%',once:true}});
  gsap.from('.book-l > *',{y:30,opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.book',start:'top 70%',once:true}});
}
})();
