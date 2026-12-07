(()=>{
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const $=s=>document.querySelector(s);
const WA='5500000000000';
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:0});

/* ---------- cores ---------- */
const mix=(h,t,a)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(h),B=p(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join('')};
const lt=(h,a)=>mix(h,'#ffffff',a), dk=(h,a)=>mix(h,'#1a0f14',a);

/* ---------- dados ---------- */
const FLOWERS=[
  {id:'rosa',nome:'Rosa',preco:9,fixed:false},
  {id:'peonia',nome:'Peônia',preco:14,fixed:false},
  {id:'tulipa',nome:'Tulipa',preco:8,fixed:false},
  {id:'girassol',nome:'Girassol',preco:8,fixed:true},
  {id:'margarida',nome:'Margarida',preco:5,fixed:true},
  {id:'lavanda',nome:'Lavanda',preco:6,fixed:false}
];
const PALETTES=[
  {id:'rose',nome:'Rosé',c:'#e59aab'},
  {id:'cereja',nome:'Cereja',c:'#b52a45'},
  {id:'pessego',nome:'Pêssego',c:'#f2a27c'},
  {id:'lilas',nome:'Lilás',c:'#a98bd3'},
  {id:'neve',nome:'Neve',c:'#f6efe6'}
];
const PAPERS=[
  {id:'kraft',nome:'Kraft',c:'#c9a579',preco:10},
  {id:'creme',nome:'Creme',c:'#f1e6d0',preco:12},
  {id:'rosa',nome:'Rosa-chá',c:'#efb9bd',preco:12},
  {id:'salvia',nome:'Verde-sálvia',c:'#a9bfa6',preco:12}
];
const RIBBONS=[
  {id:'bordo',nome:'Bordô',c:'#7a1f3a'},
  {id:'ouro',nome:'Dourado',c:'#c9a24b'},
  {id:'branco',nome:'Branco',c:'#fbf7f0'},
  {id:'lilas',nome:'Lilás',c:'#8d73bd'}
];
const SIZES=[{id:7,nome:'Pequeno',sub:'7 hastes'},{id:11,nome:'Médio',sub:'11 hastes'},{id:15,nome:'Grande',sub:'15 hastes'}];
const GREENS=[{id:'euca',nome:'Eucalipto',preco:8},{id:'fern',nome:'Samambaia',preco:8},{id:'none',nome:'Sem folhagem',preco:0}];
const IDEAS=['Obrigada por existir na minha vida.','Feliz aniversário! Que o ano chegue florido.','Desculpa. Eu te amo mais que meu orgulho.','Parabéns pela conquista, você merece tudo!','Pensei em você e a flor veio junto.'];

const S={fl:['rosa','peonia','lavanda'],pal:'rose',size:11,paper:'creme',ribbon:'bordo',green:'euca',to:'',from:'',msg:'',date:''};

/* ---------- flores em SVG (centradas em 0,0, raio r) ---------- */
const ring=(n,d,rr,fill,extra='',off=0)=>{let s='';for(let k=0;k<n;k++){const a=(k/n)*Math.PI*2+off;s+=`<circle cx="${(Math.cos(a)*d).toFixed(1)}" cy="${(Math.sin(a)*d).toFixed(1)}" r="${rr.toFixed(1)}" fill="${fill}" ${extra}/>`}return s};
const petalsEl=(n,d,rx,ry,fill,stroke,off=0)=>{let s='';for(let k=0;k<n;k++){const a=(k/n)*360+off;s+=`<ellipse cx="0" cy="${-d}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="1" transform="rotate(${a.toFixed(1)})"/>`}return s};
const BLOOM={
  rosa(r,c){const d=dk(c,.3),l=lt(c,.22);return `<circle r="${r}" fill="${d}"/>`+ring(6,r*.55,r*.48,c,`stroke="${d}" stroke-width="1.2"`)+ring(4,r*.3,r*.4,l,`stroke="${c}" stroke-width="1.2"`,.5)+`<circle r="${r*.26}" fill="${c}" stroke="${d}" stroke-width="1.2"/><path d="M${-r*.16} 0a${r*.16} ${r*.16} 0 1 1 ${r*.2} ${r*.12}" fill="none" stroke="${d}" stroke-width="1.6" stroke-linecap="round"/>`},
  peonia(r,c){const d=dk(c,.2),l=lt(c,.35);return ring(9,r*.62,r*.42,l,`stroke="${c}" stroke-width="1"`)+ring(7,r*.4,r*.38,c,`stroke="${d}" stroke-width=".8"`,.3)+ring(5,r*.2,r*.3,lt(c,.12),`stroke="${d}" stroke-width=".8"`,.9)+`<circle r="${r*.14}" fill="${d}"/><circle r="${r*.07}" fill="#f4d58a"/>`},
  tulipa(r,c){const d=dk(c,.22),l=lt(c,.2);return `<path d="M${-r*.62} ${-r*.05}C${-r*.8} ${-r*.7} ${-r*.45} ${-r*1.0} ${-r*.2} ${-r*1.05}C${-r*.3} ${-r*.5} ${-r*.2} ${r*.1} ${0} ${r*.6}Z" fill="${d}"/><path d="M${r*.62} ${-r*.05}C${r*.8} ${-r*.7} ${r*.45} ${-r*1.0} ${r*.2} ${-r*1.05}C${r*.3} ${-r*.5} ${r*.2} ${r*.1} ${0} ${r*.6}Z" fill="${d}"/><path d="M${-r*.5} ${-r*.1}C${-r*.55} ${-r*.8} ${-r*.2} ${-r*1.05} ${0} ${-r*1.12}C${r*.2} ${-r*1.05} ${r*.55} ${-r*.8} ${r*.5} ${-r*.1}C${r*.42} ${r*.5} ${-r*.42} ${r*.5} ${-r*.5} ${-r*.1}Z" fill="${c}" stroke="${d}" stroke-width="1"/><path d="M0 ${-r*1.1}C${-r*.12} ${-r*.5} ${-r*.1} ${r*.1} 0 ${r*.4}" fill="none" stroke="${l}" stroke-width="2" opacity=".7"/>`},
  girassol(r){return petalsEl(16,r*.7,r*.15,r*.34,'#f0a90a','#d68c00')+petalsEl(16,r*.62,r*.14,r*.3,'#f8c92f','#e0a30c',11)+`<circle r="${r*.4}" fill="#5b3a1d"/><circle r="${r*.28}" fill="#3c2412"/>`+ring(8,r*.16,r*.04,'#8a5a2b')+`<circle r="${r*.05}" fill="#8a5a2b"/>`},
  margarida(r){return petalsEl(13,r*.68,r*.12,r*.34,'#fffaf0','#e4d8c3')+`<circle r="${r*.22}" fill="#f2b820" stroke="#d99a0a" stroke-width="1"/>`},
  lavanda(r,c){const d=dk(c,.2);let s=`<path d="M0 ${r*1.1}L0 ${-r*.8}" stroke="#5f8553" stroke-width="2.4" stroke-linecap="round"/>`;for(let k=0;k<8;k++){const y=r*.75-k*r*.24;const sz=r*(.17-k*.006);s+=`<ellipse cx="${-r*.12}" cy="${y.toFixed(1)}" rx="${sz*1.3}" ry="${sz*.8}" fill="${k%2?c:d}" transform="rotate(-30 ${-r*.12} ${y.toFixed(1)})"/><ellipse cx="${r*.12}" cy="${(y-r*.1).toFixed(1)}" rx="${sz*1.3}" ry="${sz*.8}" fill="${k%2?d:c}" transform="rotate(30 ${r*.12} ${(y-r*.1).toFixed(1)})"/>`}return s+`<ellipse cx="0" cy="${-r*.9}" rx="${r*.1}" ry="${r*.18}" fill="${c}"/>`}
};
const flColor=(f,palC)=>f.id==='girassol'?'#f5b81c':f.id==='margarida'?'#fffaf0':palC;

/* ---------- buquê ---------- */
const leaf=(x,y,a,len,fill,vein)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C${len*.25} ${-len*.2} ${len*.7} ${-len*.17} ${len} 0C${len*.7} ${len*.17} ${len*.25} ${len*.2} 0 0Z" fill="${fill}"/>${vein?`<path d="M0 0L${len*.92} 0" stroke="${vein}" stroke-width="1.2" opacity=".6"/>`:''}</g>`;
let prevKeys=new Set();
function bouquet(cfg,animate){
  const fls=cfg.fl.map(id=>FLOWERS.find(f=>f.id===id));
  const pal=PALETTES.find(p=>p.id===cfg.pal).c;
  const paper=PAPERS.find(p=>p.id===cfg.paper).c;
  const rib=RIBBONS.find(p=>p.id===cfg.ribbon).c;
  const n=cfg.size,k=fls.length;
  const cx=200,cy=182,rx=128,ry=98,baseX=200,baseY=318;
  const r=Math.sqrt(13000/n)*1.05;
  const items=[];
  for(let i=0;i<n;i++){const rad=Math.sqrt((i+.5)/n),a=i*2.39996;items.push({i,x:cx+Math.cos(a)*rad*rx,y:cy+Math.sin(a)*rad*ry*.95,f:fls[i%k],rot:(i*57)%360})}
  let stems='',blooms='';const keys=new Set();
  items.forEach(o=>{stems+=`<path d="M${o.x.toFixed(1)} ${o.y.toFixed(1)}Q${((o.x+baseX)/2+(o.i%2?8:-8)).toFixed(1)} ${((o.y+baseY)/2).toFixed(1)} ${(baseX+(o.x-baseX)*.1).toFixed(1)} ${baseY}" fill="none" stroke="#4d7048" stroke-width="3.4" stroke-linecap="round"/>`});
  [...items].reverse().forEach(o=>{
    const col=flColor(o.f,pal);const key=o.i+o.f.id+col;keys.add(key);
    const isNew=animate&&!prevKeys.has(key);
    const rr=o.f.id==='lavanda'?r*1.05:o.f.id==='tulipa'?r*.82:r;
    blooms+=`<g transform="translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.f.id==='tulipa'?((o.rot%30)-15):o.rot})"><g class="${isNew?'pop':''}" style="animation-delay:${(o.i*0.035).toFixed(2)}s">${BLOOM[o.f.id](rr,col)}</g></g>`});
  prevKeys=keys;
  let green='';
  if(cfg.green==='euca'){[-165,-148,-130,-112,-92,-72,-52,-34,-16].forEach((a,i)=>{green+=leaf(baseX,baseY-6,a,150+(i%3)*18,i%2?'#8fb09c':'#a9c5b0','#5d7f6b')})}
  else if(cfg.green==='fern'){[-172,-155,-138,-118,-98,-80,-62,-44,-26,-8].forEach((a,i)=>{green+=leaf(baseX,baseY-6,a,170+(i%2)*22,i%2?'#3f6d47':'#58845a','#2a4d31')})}
  const pd=dk(paper,.12),pl=lt(paper,.35);
  const band=`<path d="M138 372Q200 392 262 372L258 389Q200 410 142 389Z" fill="${rib}"/>`;
  const rd=dk(rib,.25);
  const bow=`<path d="M200 392C160 358 134 396 166 408C184 414 197 400 200 392Z" fill="${rib}"/><path d="M200 392C240 358 266 396 234 408C216 414 203 400 200 392Z" fill="${rib}"/><path d="M200 392C176 392 168 402 172 404" fill="none" stroke="${rd}" stroke-width="1.5"/><path d="M200 392C224 392 232 402 228 404" fill="none" stroke="${rd}" stroke-width="1.5"/><path d="M196 396L172 450L190 440L200 458Z" fill="${rd}"/><path d="M204 396L228 450L210 440L200 458Z" fill="${rd}"/><circle cx="200" cy="394" r="8" fill="${rib}" stroke="${rd}" stroke-width="1.2"/>`;
  return `<ellipse cx="200" cy="488" rx="76" ry="8" fill="rgba(60,30,30,.16)"/>${green}${stems}
  <path d="M96 282Q200 246 304 282L294 304Q200 326 106 304Z" fill="${pd}"/>${blooms}
  <path d="M104 300Q200 324 296 300L230 478Q200 488 170 478Z" fill="${paper}"/>
  <path d="M296 300L236 404L204 332Q252 320 296 300Z" fill="${pl}"/>
  <path d="M104 300L168 410L196 336Q150 324 104 300Z" fill="${pd}" opacity=".55"/>
  <path d="M104 300Q200 324 296 300" fill="none" stroke="${pd}" stroke-width="1.4" opacity=".6"/>${band}${bow}`;
}

/* ---------- UI do montador ---------- */
function miniFlower(id){const col=id==='girassol'?'#f5b81c':id==='margarida'?'#fffaf0':PALETTES.find(p=>p.id===S.pal).c;return `<svg viewBox="-34 -34 68 68" aria-hidden="true">${BLOOM[id](26,col)}</svg>`}
function buildControls(){
  $('#flowers').innerHTML=FLOWERS.map(f=>`<label class="opt"><input type="checkbox" name="fl" value="${f.id}" ${S.fl.includes(f.id)?'checked':''}><span class="face">${miniFlower(f.id)}<span class="nm">${f.nome}</span><span class="pr">${brl(f.preco)} a haste</span></span></label>`).join('');
  const sw=(name,arr,sel)=>arr.map(o=>`<label class="opt sw"><input type="radio" name="${name}" value="${o.id}" ${o.id===sel?'checked':''}><span class="face"><span class="chip" style="--c:${o.c}"></span><span class="nm">${o.nome}</span></span></label>`).join('');
  $('#palette').innerHTML=sw('pal',PALETTES,S.pal);
  $('#paper').innerHTML=sw('paper',PAPERS,S.paper);
  $('#ribbon').innerHTML=sw('ribbon',RIBBONS,S.ribbon);
  $('#size').innerHTML=SIZES.map(o=>`<label class="opt"><input type="radio" name="size" value="${o.id}" ${o.id===S.size?'checked':''}><span class="face"><span class="nm">${o.nome}</span><span class="pr">${o.sub}</span></span></label>`).join('');
  $('#green').innerHTML=GREENS.map(o=>`<label class="opt"><input type="radio" name="green" value="${o.id}" ${o.id===S.green?'checked':''}><span class="face"><span class="nm">${o.nome}</span><span class="pr">${o.preco?'+ '+brl(o.preco):'sem custo'}</span></span></label>`).join('');
  $('#ideas').innerHTML=IDEAS.map((t,i)=>`<button type="button" class="idea" data-i="${i}">${t}</button>`).join('');
}
function syncInputs(){
  document.querySelectorAll('input[name=fl]').forEach(i=>i.checked=S.fl.includes(i.value));
  ['pal','paper','ribbon','size','green'].forEach(n=>document.querySelectorAll(`input[name=${n}]`).forEach(i=>i.checked=String(S[n==='pal'?'pal':n])===i.value));
  $('#fTo').value=S.to;$('#fFrom').value=S.from;$('#fMsg').value=S.msg;$('#fDate').value=S.date;
}
const lines=()=>{
  const n=S.size,k=S.fl.length;const cnt={};
  for(let i=0;i<n;i++){const id=S.fl[i%k];cnt[id]=(cnt[id]||0)+1}
  const paper=PAPERS.find(p=>p.id===S.paper),rib=RIBBONS.find(p=>p.id===S.ribbon),gr=GREENS.find(g=>g.id===S.green),pal=PALETTES.find(p=>p.id===S.pal);
  const L=[];let total=0;
  S.fl.forEach(id=>{const f=FLOWERS.find(x=>x.id===id);const sub=cnt[id]*f.preco;total+=sub;L.push([`${cnt[id]}× ${f.nome}${f.fixed?'':' ('+pal.nome.toLowerCase()+')'}`,sub])});
  total+=paper.preco;L.push([`Papel ${paper.nome.toLowerCase()}`,paper.preco]);
  L.push([`Laço ${rib.nome.toLowerCase()}`,0]);
  if(gr.preco){total+=gr.preco;L.push([gr.nome,gr.preco])}
  L.push(['Cartão de mensagem',0]);
  return {L,total};
};
function render(animate){
  if(!S.fl.length)S.fl=['rosa'];
  $('#bq').innerHTML=bouquet(S,animate);
  const {L,total}=lines();
  $('#priceTop').textContent=brl(total);$('#sumTot').textContent=brl(total);
  $('#sumList').innerHTML=L.map(([a,b])=>`<li><span>${a}</span><span>${b?brl(b):'incluso'}</span></li>`).join('');
  $('#tagTo').textContent=S.to?'Para '+S.to:'Para você';
  $('#tagMsg').textContent=S.msg||'Sua mensagem aparece aqui.';
  $('#tagFrom').textContent=S.from?'— '+S.from:'';
  $('#cnt').textContent=S.msg.length+'/120';
  $('#flHint').textContent=`${S.fl.length} de 3 escolhidas`;
  const txt=orderText(L,total);
  $('#waBtn').href=`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
}
function orderText(L,total){
  const sz=SIZES.find(s=>s.id===S.size);
  return ['Olá, Casa Malva! Montei um buquê no site e quero pedir:',`Tamanho: ${sz.nome} (${sz.sub})`,...L.map(([a,b])=>`- ${a}${b?' · '+brl(b):''}`),`Total estimado: ${brl(total)}`,S.to||S.from?`Cartão: para ${S.to||'—'}, de ${S.from||'—'}`:'',S.msg?`Mensagem: "${S.msg}"`:'',S.date?`Data desejada: ${S.date.split('-').reverse().join('/')}`:'','Podem confirmar disponibilidade e frete?'].filter(Boolean).join('\n');
}
function bind(){
  $('#bform').addEventListener('change',e=>{
    const t=e.target;if(!t.name)return;
    if(t.name==='fl'){
      const c=[...document.querySelectorAll('input[name=fl]:checked')].map(i=>i.value);
      if(c.length>3){t.checked=false;$('#flHint').textContent='Máximo de 3 flores. Desmarque uma antes.';return}
      if(!c.length){t.checked=true;return}
      S.fl=FLOWERS.map(f=>f.id).filter(id=>c.includes(id));
    }else S[t.name==='size'?'size':t.name]=t.name==='size'?+t.value:t.value;
    if(t.name==='pal')buildFlowerFaces();
    render(true);
  });
  $('#fTo').addEventListener('input',e=>{S.to=e.target.value;render(false)});
  $('#fFrom').addEventListener('input',e=>{S.from=e.target.value;render(false)});
  $('#fMsg').addEventListener('input',e=>{S.msg=e.target.value;render(false)});
  $('#fDate').addEventListener('change',e=>{S.date=e.target.value;render(false)});
  $('#ideas').addEventListener('click',e=>{const b=e.target.closest('.idea');if(!b)return;S.msg=IDEAS[+b.dataset.i];$('#fMsg').value=S.msg;render(false);if(hasG&&!reduce)gsap.fromTo('#tag',{rotation:-4},{rotation:5,duration:1.2,ease:'elastic.out(1,.35)'})});
  $('#copyBtn').addEventListener('click',async()=>{
    const {L,total}=lines();const t=orderText(L,total);
    try{await navigator.clipboard.writeText(t);$('#copyNote').textContent='Resumo copiado. É só colar na conversa.'}
    catch(_){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');$('#copyNote').textContent='Resumo copiado. É só colar na conversa.'}catch(__){$('#copyNote').textContent='Não consegui copiar. Use o botão do WhatsApp.'}ta.remove()}
  });
}
function buildFlowerFaces(){document.querySelectorAll('#flowers .opt').forEach((o,i)=>{o.querySelector('svg').outerHTML=miniFlower(FLOWERS[i].id)})}

/* ---------- datas ---------- */
const nthSunday=(y,m,n)=>{const d=new Date(y,m,1);const off=(7-d.getDay())%7;return new Date(y,m,1+off+7*(n-1))};
const DATES=[
  {n:'Dia Internacional da Mulher',d:y=>new Date(y,2,8),t:'Margarida e tulipa, para dizer “eu te vejo”.',p:{fl:['tulipa','margarida'],pal:'pessego',size:11,paper:'rosa',ribbon:'branco',green:'euca',msg:'Pela mulher que você é. Obrigada por tanto.'}},
  {n:'Dia das Mães',d:y=>nthSunday(y,4,2),t:'Rosa, peônia e lavanda: o clássico que nunca falha.',p:{fl:['rosa','peonia','lavanda'],pal:'rose',size:15,paper:'creme',ribbon:'bordo',green:'euca',msg:'Mãe, obrigada por cada cuidado. Te amo.'}},
  {n:'Dia dos Namorados',d:y=>new Date(y,5,12),t:'Rosas cereja com um toque de peônia.',p:{fl:['rosa','peonia'],pal:'cereja',size:11,paper:'rosa',ribbon:'bordo',green:'fern',msg:'Que a gente continue florescendo junto.'}},
  {n:'Dia dos Avós',d:y=>new Date(y,6,26),t:'Lavanda e margarida, perfume de casa de vó.',p:{fl:['lavanda','margarida'],pal:'lilas',size:11,paper:'kraft',ribbon:'lilas',green:'euca',msg:'Vó, seu colo é meu lugar favorito.'}},
  {n:'Dia da Secretária',d:y=>new Date(y,8,30),t:'Tulipas pêssego para quem organiza tudo.',p:{fl:['tulipa','margarida'],pal:'pessego',size:7,paper:'creme',ribbon:'ouro',green:'euca',msg:'Obrigada por manter tudo no lugar.'}},
  {n:'Dia do Professor',d:y=>new Date(y,9,15),t:'Girassóis, que seguem a luz que ele dá.',p:{fl:['girassol','margarida'],pal:'neve',size:11,paper:'kraft',ribbon:'ouro',green:'fern',msg:'Obrigada por ensinar com tanto carinho.'}},
  {n:'Finados',d:y=>new Date(y,10,2),t:'Margaridas e rosas brancas para homenagear com ternura.',p:{fl:['margarida','rosa'],pal:'neve',size:11,paper:'creme',ribbon:'branco',green:'euca',msg:'Saudade que floresce.'}},
  {n:'Dia da Gentileza',d:y=>new Date(y,10,13),t:'Um girassol sem motivo nenhum. O melhor motivo.',p:{fl:['girassol'],pal:'neve',size:7,paper:'kraft',ribbon:'ouro',green:'fern',msg:'Só porque você merece um dia mais leve.'}},
  {n:'Natal',d:y=>new Date(y,11,25),t:'Rosas cereja com folhagem verde-escura.',p:{fl:['rosa','peonia'],pal:'cereja',size:15,paper:'salvia',ribbon:'ouro',green:'fern',msg:'Que o Natal chegue cheio de flor e de gente.'}}
];
const MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
function buildCal(){
  const today=new Date();today.setHours(0,0,0,0);
  const list=DATES.map(x=>{let d=x.d(today.getFullYear());if(d<today)d=x.d(today.getFullYear()+1);return {...x,date:d,days:Math.round((d-today)/864e5)}}).sort((a,b)=>a.date-b.date);
  $('#cal').innerHTML=list.map((x,i)=>`<li class="${i===0?'nx':''}"><div class="dn"><b>${String(x.date.getDate()).padStart(2,'0')}</b><span>${MES[x.date.getMonth()]}</span></div><div><h3>${x.n}</h3><small>${x.t}${x.days===0?' · é hoje!':x.days<=30?` · faltam ${x.days} dias`:''}</small></div><button class="btn" type="button" data-i="${DATES.indexOf(DATES.find(d=>d.n===x.n))}" aria-label="Montar buquê para ${x.n}">Montar para esta data</button></li>`).join('');
  const f=list[0];
  $('#nextBox').innerHTML=`<b>${f.days}</b><span>${f.days===1?'dia':'dias'} para o ${f.n}.<br>${f.days<=3?'Corre! Ainda dá tempo, chame no WhatsApp.':'Dá tempo de escolher com calma.'}</span>`;
  $('#cal').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const x=DATES[+b.dataset.i];Object.assign(S,x.p);S.to='';S.from='';
    syncInputs();buildFlowerFaces();render(true);
    const y=$('#montador').offsetTop;
    if(lenis)lenis.scrollTo('#montador',{offset:-10,duration:1.4});else scrollTo({top:y,behavior:reduce?'auto':'smooth'});
  });
}

/* ---------- ilustrações dos cards ---------- */
function cardArt(){
  $('#art1').innerHTML=`<g>${BLOOM.margarida(46,'')}</g>`+`<g transform="translate(-40 46) scale(.6)">${BLOOM.margarida(30,'')}</g>`;
  $('#art2').innerHTML=BLOOM.peonia(62,'#e59aab');
  $('#art3').innerHTML=BLOOM.girassol(62);
}

/* ---------- pétalas e movimento ---------- */
let lenis=null;
function petals(){
  const box=$('#petals');if(!box||reduce||!hasG)return;
  const cols=['#e59aab','#f1d3cd','#f2a27c','#fff','#d98a95'];
  for(let i=0;i<16;i++){
    const p=document.createElement('i');p.className='petal';
    p.style.cssText=`--s:${8+Math.random()*12}px;--c:${cols[i%cols.length]};left:${Math.random()*100}%`;
    box.appendChild(p);
    const dur=9+Math.random()*9;
    gsap.fromTo(p,{y:-40,rotation:Math.random()*360},{y:()=>innerHeight+60,rotation:'+=360',duration:dur,repeat:-1,delay:-Math.random()*dur,ease:'none'});
    gsap.to(p,{x:'+='+(30+Math.random()*50),duration:2+Math.random()*2,yoyo:true,repeat:-1,ease:'sine.inOut'});
  }
}
function motion(){
  const hdr=$('#hdr');
  const m=$('#mani');m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
  if(!hasG||reduce)return;
  gsap.registerPlugin(ScrollTrigger);
  // hero
  gsap.from('.ln>span',{yPercent:110,duration:1.1,ease:'power4.out',stagger:.12,delay:.1});
  gsap.from('.hero-txt .eyebrow,.hero-txt .lead,.hero-cta,.hero-facts',{y:24,opacity:0,duration:.9,stagger:.12,delay:.5,ease:'power3.out'});
  gsap.from('.arch',{y:80,opacity:0,duration:1.3,ease:'power3.out',delay:.2});
  gsap.from('.sticker',{scale:0,rotation:-60,duration:.9,ease:'back.out(2)',stagger:.15,delay:1});
  gsap.to('.arch',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-txt',{yPercent:-6,opacity:.4,ease:'none',scrollTrigger:{trigger:'#hero',start:'60% top',end:'bottom top',scrub:true}});
  // manifesto
  gsap.to('.mani .w',{opacity:1,stagger:.5,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top 75%',end:'bottom 70%',scrub:true}});
  // builder entrance
  gsap.from('.step',{y:36,opacity:0,duration:.8,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'.b-ctrl',start:'top 82%'}});
  gsap.from('.stage',{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.stage',start:'top 90%'}});
  gsap.from('#tag',{y:40,rotation:-12,opacity:0,duration:1.2,ease:'elastic.out(1,.5)',scrollTrigger:{trigger:'.stage',start:'top 60%'}});
  // dates
  gsap.from('.cal li',{x:60,opacity:0,duration:.8,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'#cal',start:'top 85%'}});
  // stack cards
  const cards=gsap.utils.toArray('.card');
  cards.forEach((c,i)=>{
    if(i<cards.length-1){gsap.to(c,{scale:.95,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 85%',end:'top 25%',scrub:true}})}
  });
  gsap.from('.vcard',{y:70,opacity:0,duration:.9,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'.v-grid',start:'top 85%'}});
  gsap.from('.contact-in>*',{y:40,opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.contact',start:'top 70%'}});
  gsap.utils.toArray('.h2').forEach(h=>gsap.from(h,{y:40,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
}
function chrome(){
  const burger=$('#burger'),nav=$('#nav');
  burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const id=a.getAttribute('href');if(id.length<2)return;
    const t=document.querySelector(id);if(!t)return;e.preventDefault();
    nav.classList.remove('open');burger.setAttribute('aria-expanded','false');
    if(lenis)lenis.scrollTo(t,{offset:id==='#montador'?-10:0,duration:1.4});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
    if(id!=='#topo')t.setAttribute('tabindex','-1');
  }));
  const links=[...document.querySelectorAll('.nav a')];
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+en.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
  ['montador','datas','cuidado','vozes','contato'].forEach(id=>io.observe(document.getElementById(id)));
  const wb=$('#waBig');wb.href=`https://wa.me/${WA}?text=${encodeURIComponent('Olá, Casa Malva! Gostaria de ajuda para escolher um buquê.')}`;
}
function init(){
  buildControls();bind();buildCal();cardArt();
  $('#heroBq').innerHTML=bouquet({fl:['rosa','peonia','margarida'],pal:'rose',size:15,paper:'creme',ribbon:'bordo',green:'euca'},false);
  prevKeys=new Set();
  render(false);chrome();
  if(hasG&&window.Lenis&&!reduce){
    lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  }
  motion();petals();
}
init();
})();
