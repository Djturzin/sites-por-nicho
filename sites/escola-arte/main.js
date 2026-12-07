(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger);
const INK='#1B1537';

/* ---------- dados ---------- */
const S=`stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
const ART={
violao:`<svg viewBox="0 0 300 260"><g class="sway"><path d="M70 205l118-118" ${S} stroke-width="14" fill="none"/><path d="M178 77l30-30 20 20-30 30z" fill="#7442D6" ${S}/><path d="M70 150c-30 6-40 52-8 70 28 16 60 2 62-24 22-4 24-30 4-40-12-6-20-14-26-24-10-4-24 0-32 18z" fill="#FF5B3A" ${S}/><circle cx="100" cy="188" r="12" fill="${INK}"/></g><use href="#note" x="220" y="150" width="34" height="46" color="#fff"/><use href="#note" x="30" y="40" width="28" height="38" color="#7442D6"/></svg>`,
piano:`<svg viewBox="0 0 300 260"><rect x="30" y="60" width="240" height="140" rx="16" fill="#fff" ${S}/><path d="M90 60v140M150 60v140M210 60v140" ${S} stroke-width="4"/><g fill="${INK}"><rect x="68" y="60" width="44" height="86" rx="6"/><rect x="128" y="60" width="44" height="86" rx="6"/><rect x="188" y="60" width="44" height="86" rx="6"/></g><rect x="30" y="200" width="240" height="22" rx="8" fill="#7442D6" ${S}/><use class="sway" href="#note" x="228" y="14" width="34" height="46" color="#FF5B3A"/></svg>`,
canto:`<svg viewBox="0 0 300 260"><g class="sway"><rect x="110" y="30" width="80" height="110" rx="40" fill="#FFC22E" ${S}/><path d="M122 70h56M122 90h56M122 110h56" ${S} stroke-width="4"/><path d="M80 110c0 44 28 66 70 66s70-22 70-66" fill="none" ${S}/><path d="M150 176v48M110 226h80" ${S} fill="none"/></g><path d="M52 90c-12 14-12 38 0 52M26 72c-22 26-22 74 0 100" fill="none" ${S} stroke-width="4"/><path d="M248 90c12 14 12 38 0 52M274 72c22 26 22 74 0 100" fill="none" ${S} stroke-width="4"/></svg>`,
ballet:`<svg viewBox="0 0 300 260"><g class="sway"><circle cx="150" cy="52" r="24" fill="#FF8FB8" ${S}/><path d="M150 76v58" ${S} stroke-width="16" stroke="#7442D6"/><path d="M150 92c-30-24-52-44-70-60M150 92c28-18 50-26 74-26" fill="none" ${S} stroke-width="10"/><path d="M92 128h116l28 36H64z" fill="#fff" ${S}/><path d="M142 164l-18 62M158 164l44 38" fill="none" ${S} stroke-width="11"/><path d="M118 230l-14 4M204 206l14-8" ${S} stroke="#FF5B3A" stroke-width="9"/></g></svg>`,
hiphop:`<svg viewBox="0 0 300 260"><g class="sway"><circle cx="150" cy="60" r="24" fill="#FFC22E" ${S}/><path d="M124 52c4-26 48-26 52 0z" fill="#FF5B3A" ${S}/><path d="M178 50h26" ${S} stroke="#FF5B3A" stroke-width="9"/><path d="M150 84v62" ${S} stroke-width="22" stroke="#12B5A6"/><path d="M150 104l-52-30M150 104l58 38" fill="none" ${S} stroke-width="11"/><path d="M144 146l-46 40 30 34M156 146l26 52 40 4" fill="none" ${S} stroke-width="13" stroke="#7442D6"/><path d="M118 224h32M214 206h38" ${S} stroke-width="14" stroke="#fff"/></g><path d="M40 40l16 16M260 40l-16 16M30 120h20" ${S} stroke-width="5" fill="none"/></svg>`,
forro:`<svg viewBox="0 0 300 260"><g class="sway"><rect x="40" y="70" width="46" height="120" rx="10" fill="#7442D6" ${S}/><rect x="214" y="70" width="46" height="120" rx="10" fill="#7442D6" ${S}/><path d="M86 82h128v96H86z" fill="#FFC22E" ${S}/><path d="M110 82v96M134 82v96M158 82v96M182 82v96" ${S} stroke-width="4" fill="none"/><circle cx="63" cy="120" r="8" fill="#fff" ${S} stroke-width="3"/><circle cx="63" cy="150" r="8" fill="#fff" ${S} stroke-width="3"/></g><path d="M150 210l-26 40h52z" fill="none" ${S}/><use href="#note" x="130" y="22" width="30" height="40" color="#FF5B3A"/></svg>`
};
const COURSES=[
 {id:'violao',nome:'Violão',c:'#FFC22E',tag:'A partir dos 6 anos',desc:'Do primeiro acorde à música inteira. Cordas de nylon, repertório que você escolhe e muita roda de violão no final.',preco:220,
  turmas:[['Seg','18:30','Iniciante','Heitor Braga',3],['Qua','16:00','Kids (6-10)','Heitor Braga',5],['Qua','19:30','Intermediário','Heitor Braga',2],['Sáb','09:00','Iniciante','Heitor Braga',4]]},
 {id:'piano',nome:'Piano e teclado',c:'#FF8FB8',tag:'A partir dos 5 anos',desc:'Leitura de partitura ou de cifra, você decide. Pianos digitais com fone, então o estudo nunca incomoda ninguém.',preco:240,
  turmas:[['Ter','15:00','Kids (5-9)','Marina Teodoro',4],['Ter','19:00','Iniciante','Marina Teodoro',2],['Qui','18:00','Adultos','Marina Teodoro',5],['Sáb','10:30','Intermediário','Marina Teodoro',3]]},
 {id:'canto',nome:'Canto',c:'#12B5A6',tag:'A partir dos 8 anos',desc:'Respiração, afinação e confiança. A gente trabalha a voz que você tem e ajuda a perder o medo do microfone.',preco:230,
  turmas:[['Seg','20:00','Todos os níveis','Bia Lacerda',4],['Qui','19:30','Coral aberto','Bia Lacerda',8],['Sex','17:00','Teens (12-17)','Bia Lacerda',3],['Sáb','11:00','Iniciante','Bia Lacerda',0]]},
 {id:'ballet',nome:'Ballet',c:'#B9A2FF',tag:'A partir dos 4 anos',desc:'Postura, leveza e coordenação, sem cobrança de padrão. Das turmas de baby class ao ballet adulto para quem sempre sonhou.',preco:210,
  turmas:[['Ter','14:30','Baby class (4-6)','Luana Esteves',3],['Qua','17:30','Infantil (7-11)','Luana Esteves',5],['Qui','20:00','Adulto iniciante','Luana Esteves',2],['Sáb','09:30','Teens','Luana Esteves',4]]},
 {id:'hiphop',nome:'Hip-hop',c:'#FF5B3A',tag:'A partir dos 6 anos',desc:'Groove, freestyle e coreografia. Aula com energia lá em cima e playlist escolhida junto com a turma.',preco:190,
  turmas:[['Seg','17:00','Kids (6-11)','Dudu Ferrão',4],['Qua','18:30','Teens','Dudu Ferrão',1],['Sex','19:00','Adultos','Dudu Ferrão',6],['Sáb','15:00','Freestyle livre','Dudu Ferrão',5]]},
 {id:'forro',nome:'Forró',c:'#7DD87F',tag:'A partir dos 6 anos',desc:'Passo básico em uma aula, rodopio na segunda. Pé de serra, xote e baião com sanfona ao vivo na turma de sexta.',preco:180,
  turmas:[['Ter','20:30','Iniciante a dois','Zé Maceió',6],['Qui','20:30','Xote e baião','Zé Maceió',4],['Sex','20:00','Forró com sanfona ao vivo','Zé Maceió',3],['Sáb','16:30','Família (todas as idades)','Zé Maceió',7]]}
];
const TEACHERS=[
 ['Marina Teodoro','Piano e teclado','Estudou em conservatório e ainda treme antes de cada recital dos alunos. Diz que o dó central é o melhor lugar do mundo.','#FF8FB8'],
 ['Heitor Braga','Violão','Toca desde os 9, tem um violão de cada cor e uma paciência rara para ensinar o acorde de fá.','#FFC22E'],
 ['Bia Lacerda','Canto e coral','Regente de coral há 15 anos. Acredita que quem fala, canta, e que todo mundo só precisa de uma plateia gentil.','#12B5A6'],
 ['Luana Esteves','Ballet','Bailarina por 20 anos, professora por vocação. Corrige a postura com um sorriso e nunca com pressa.','#B9A2FF'],
 ['Dudu Ferrão','Hip-hop','Cresceu em roda de break e hoje transforma timidez em groove. Sempre chega 20 minutos antes para montar a playlist.','#FF5B3A'],
 ['Zé Maceió','Forró','Sanfoneiro e dançarino de salão. Ensina o passo básico em cinco minutos e jura que não cobra por isso.','#7DD87F']
];
const DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb'];
const DAYNAME={Seg:'Segunda',Ter:'Terça',Qua:'Quarta',Qui:'Quinta',Sex:'Sexta','Sáb':'Sábado'};

/* ---------- header ---------- */
const burger=$('#burger'),nav=$('#nav');
function closeNav(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu')}
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
$$('a',nav).forEach(a=>a.addEventListener('click',closeNav));

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&hasG&&!reduce){
  lenis=new Lenis({lerp:.1,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
function goTo(sel){const el=typeof sel==='string'?$(sel):sel;if(!el)return;
  lenis?lenis.scrollTo(el,{offset:-84,duration:1.4}):el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h.length>1&&$(h)){e.preventDefault();goTo(h);history.replaceState(null,'',h)}}));

/* ---------- cursos (cards empilhados) ---------- */
const stack=$('#stack');
stack.innerHTML=COURSES.map((c,i)=>`
<article class="ccard" style="--i:${i};--c:${c.c}" data-course="${c.id}">
  <div class="ccard-art" aria-hidden="true">${ART[c.id]}</div>
  <div><span class="tag">${c.tag}</span><h3>${c.nome}</h3><p>${c.desc}</p>
  <ul class="meta"><li>${c.turmas.length} turmas</li><li>45 min por aula</li><li>R$ ${c.preco}/mês</li></ul>
  <button class="btn btn-sm" type="button" data-pick="${c.id}">Ver turmas de ${c.nome.toLowerCase()}</button></div>
</article>`).join('');

/* ---------- matrícula ---------- */
const st={course:null,turma:null,done:false};
const pick=$('#pickCourse'),grade=$('#grade'),form=$('#enrollForm'),msg=$('#formMsg'),ticket=$('#ticket');
pick.innerHTML=COURSES.map(c=>`<button type="button" class="pk" style="--c:${c.c}" data-id="${c.id}" aria-pressed="false"><i></i>${c.nome}</button>`).join('');
const PLANO={exp:'Aula experimental grátis',mensal:'Mensal',semestral:'Semestral (-10%)'};
function preco(){const c=COURSES.find(x=>x.id===st.course);if(!c)return '—';const p=$('#fPlano').value;
  if(p==='exp')return 'R$ 0 na 1ª aula';if(p==='semestral')return 'R$ '+Math.round(c.preco*.9)+'/mês';return 'R$ '+c.preco+'/mês'}
function renderGrade(){
  const c=COURSES.find(x=>x.id===st.course);
  if(!c){grade.innerHTML='<p class="empty">Escolha um curso acima para ver as turmas.</p>';return}
  grade.innerHTML=DAYS.map(d=>{
    const ts=c.turmas.map((t,i)=>({t,i})).filter(o=>o.t[0]===d);
    if(!ts.length)return '';
    return `<div class="day"><span class="dn">${DAYNAME[d]}</span><div class="slots">${ts.map(({t,i})=>`<button type="button" class="slot" data-i="${i}" aria-pressed="${st.turma===i}" ${t[4]===0?'disabled':''}>${t[1]} · ${t[2]}<small>${t[4]===0?'Turma lotada':t[4]+(t[4]>1?' vagas':' vaga')}</small></button>`).join('')}</div></div>`}).join('');
}
function renderTicket(){
  const c=COURSES.find(x=>x.id===st.course),t=c&&st.turma!=null?c.turmas[st.turma]:null;
  $('#tkCourse').textContent=c?c.nome:'Escolha um curso';
  $('#tkTurma').textContent=t?`${DAYNAME[t[0]]}, ${t[1]} · ${t[2]}`:'—';
  $('#tkProf').textContent=t?t[3]:(c?c.turmas[0][3]:'—');
  $('#tkNome').textContent=$('#fNome').value.trim()||'—';
  $('#tkPlano').textContent=c?PLANO[$('#fPlano').value]:'—';
  $('#tkPreco').textContent=preco();
  ticket.style.background=c?c.c:'';
  $('#tkCode').classList.toggle('show',st.done);
  ticket.classList.toggle('done',st.done);
  $('#tkZap').hidden=!st.done;
}
function selectCourse(id,scroll){
  st.course=id;st.turma=null;st.done=false;msg.textContent='';
  $$('.pk',pick).forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
  renderGrade();renderTicket();
  if(scroll)goTo('#matricula');
}
pick.addEventListener('click',e=>{const b=e.target.closest('.pk');if(b)selectCourse(b.dataset.id)});
stack.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)selectCourse(b.dataset.pick,true)});
grade.addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b||b.disabled)return;
  st.turma=+b.dataset.i;st.done=false;msg.textContent='';
  $$('.slot',grade).forEach(s=>s.setAttribute('aria-pressed',s===b));renderTicket()});
['fNome','fPlano'].forEach(id=>$('#'+id).addEventListener('input',()=>{st.done=false;renderTicket()}));
form.addEventListener('submit',e=>{
  e.preventDefault();msg.className='form-msg';
  if(!st.course){msg.textContent='Escolha um curso no passo 1.';return}
  if(st.turma==null){msg.textContent='Escolha uma turma no passo 2.';return}
  const nome=$('#fNome').value.trim();
  if(!nome){msg.textContent='Diga o nome do aluno no passo 3.';$('#fNome').focus();return}
  const c=COURSES.find(x=>x.id===st.course),t=c.turmas[st.turma];
  st.done=true;
  const code='CAD-'+Math.random().toString(36).slice(2,6).toUpperCase()+'-'+(100+Math.floor(Math.random()*900));
  $('#tkCode').textContent=code;renderTicket();
  msg.className='form-msg ok';
  msg.textContent=`Pronto, ${nome.split(' ')[0]}! Sua vaga simulada em ${c.nome} está reservada. Código ${code}.`;
  const txt=`Olá! Quero a turma de ${c.nome} (${DAYNAME[t[0]]} ${t[1]}) para ${nome}. Código ${code}.`;
  $('#tkZap').href='https://wa.me/5500000000000?text='+encodeURIComponent(txt);
  if(window.innerWidth<=980)ticket.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
});
renderGrade();renderTicket();

/* ---------- professores ---------- */
$('#tGrid').innerHTML=TEACHERS.map(([n,r,d,c])=>`
<article class="tcard"><div class="av" style="--c:${c}" aria-hidden="true"><svg viewBox="0 0 120 110"><circle cx="60" cy="40" r="22" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="52" cy="38" r="2.6" fill="${INK}"/><circle cx="68" cy="38" r="2.6" fill="${INK}"/><path d="M50 49q10 9 20 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M14 112c0-30 20-44 46-44s46 14 46 44z" fill="#fff" stroke="${INK}" stroke-width="4"/></svg></div>
<h3>${n}</h3><p class="role">${r}</p><p>${d}</p></article>`).join('');

/* ---------- áudio ---------- */
let ctx=null,master,analyser,noiseBuf,enabled=false,vol=.6,voice='piano',mode='keys';
const stage=$('#rigStage'),powerBtn=$('#powerBtn');
function initAudio(){
  if(ctx)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  ctx=new AC();master=ctx.createGain();master.gain.value=vol*vol;
  const comp=ctx.createDynamicsCompressor();analyser=ctx.createAnalyser();analyser.fftSize=64;
  master.connect(comp);comp.connect(analyser);analyser.connect(ctx.destination);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);
  const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function env(g,t,peak,dur,att=.005){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+att);g.gain.exponentialRampToValueAtTime(0.0001,t+dur)}
function osc(type,f,t,dur,peak,att,dest){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;env(g,t,peak,dur,att);o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+dur+.05);return o}
const VOICES={
  piano(f){const t=ctx.currentTime;osc('triangle',f,t,1.6,.5);osc('sine',f*2,t,.9,.18);osc('sine',f*3,t,.4,.06)},
  marimba(f){const t=ctx.currentTime;osc('sine',f,t,.55,.6,.003);osc('sine',f*4,t,.12,.25,.002)},
  synth(f){const t=ctx.currentTime,lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.7);lp.connect(master);
    osc('sawtooth',f,t,.8,.22,.01,lp).detune.value=-7;osc('sawtooth',f,t,.8,.22,.01,lp).detune.value=7}
};
function noise(t,dur,peak,type,freq,q=1){const s=ctx.createBufferSource();s.buffer=noiseBuf;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=freq;fl.Q.value=q;const g=ctx.createGain();env(g,t,peak,dur,.002);s.connect(fl);fl.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02)}
function sweep(f0,f1,t,dur,peak){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);env(g,t,peak,dur,.002);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
const PADS=[
  {n:'Bumbo',k:'1',c:'#FF5B3A',f(){sweep(160,42,ctx.currentTime,.4,1)}},
  {n:'Caixa',k:'2',c:'#FFC22E',f(){const t=ctx.currentTime;noise(t,.2,.7,'highpass',1400);sweep(220,120,t,.12,.5)}},
  {n:'Chimbal',k:'3',c:'#12B5A6',f(){noise(ctx.currentTime,.07,.5,'highpass',7500)}},
  {n:'Palma',k:'4',c:'#FF8FB8',f(){const t=ctx.currentTime;[0,.014,.03].forEach(d=>noise(t+d,.08,.6,'bandpass',1500,2))}},
  {n:'Zabumba',k:'5',c:'#B9A2FF',f(){sweep(120,62,ctx.currentTime,.35,.95)}},
  {n:'Triângulo',k:'6',c:'#7DD87F',f(){const t=ctx.currentTime;osc('sine',4400,t,1.3,.22,.002);osc('sine',6620,t,1,.14,.002)}},
  {n:'Agogô',k:'7',c:'#FFC22E',f(){const t=ctx.currentTime;osc('square',820,t,.35,.12,.002);osc('square',1230,t,.3,.1,.002)}},
  {n:'Tom',k:'8',c:'#FF5B3A',f(){sweep(240,110,ctx.currentTime,.3,.8)}}
];
const NOTES_PT=['Dó','Ré','Mi','Fá','Sol','Lá','Si','Dó','Ré','Mi'];
const WHITE=[60,62,64,65,67,69,71,72,74,76],BLACK={0:61,1:63,3:66,4:68,5:70,7:73,8:75};
const WK='asdfghjkl;',BK={0:'w',1:'e',3:'t',4:'y',5:'u',7:'o',8:'p'};
const hz=m=>440*Math.pow(2,(m-69)/12);

const keysEl=$('#keys');
let khtml='';
WHITE.forEach((m,i)=>{khtml+=`<button type="button" class="key" data-midi="${m}" data-k="${WK[i]}" aria-label="${NOTES_PT[i]} ${m>=72?5:4}"><span>${WK[i].toUpperCase()}</span></button>`});
Object.keys(BLACK).forEach(i=>{i=+i;khtml+=`<button type="button" class="bkey" style="left:${((i+1)/10*100).toFixed(2)}%" data-midi="${BLACK[i]}" data-k="${BK[i]}" aria-label="${NOTES_PT[i]} sustenido"></button>`});
keysEl.innerHTML=khtml;
$('#pads').innerHTML=PADS.map((p,i)=>`<button type="button" class="pad" data-i="${i}" data-k="${p.k}" style="background:${p.c}">${p.n}<small>tecla ${p.k}</small></button>`).join('');

function burst(el){
  if(reduce)return;const r=el.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 32');s.setAttribute('class','fx');
  s.style.left=(r.left-sr.left+r.width/2-11)+'px';s.style.top=(r.top-sr.top+r.height*.3)+'px';s.style.color=['#FF5B3A','#7442D6','#12B5A6'][Math.random()*3|0];
  s.innerHTML='<use href="#note"/>';stage.appendChild(s);setTimeout(()=>s.remove(),1100);
}
const chMsg=$('#chMsg');
function flash(el){el.classList.add('down');setTimeout(()=>el.classList.remove('down'),140)}
function nudge(){if(!reduce&&powerBtn.animate)powerBtn.animate([{transform:'scale(1)'},{transform:'scale(1.12) rotate(-3deg)'},{transform:'scale(1)'}],{duration:380})}
function playKey(el){
  if(!enabled)return nudge();
  VOICES[voice](hz(+el.dataset.midi));flash(el);burst(el);challengeCheck(el);
}
function playPad(el){
  if(!enabled)return nudge();
  PADS[+el.dataset.i].f();flash(el);burst(el);
}
keysEl.addEventListener('pointerdown',e=>{const k=e.target.closest('.key,.bkey');if(k){e.preventDefault();playKey(k)}});
$('#pads').addEventListener('pointerdown',e=>{const k=e.target.closest('.pad');if(k){e.preventDefault();playPad(k)}});
[keysEl,$('#pads')].forEach(c=>c.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('button')){e.preventDefault();e.target.classList.contains('pad')?playPad(e.target):playKey(e.target)}}));
document.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||!enabled)return;
  const tg=e.target;if(tg.matches&&tg.matches('input,select,textarea'))return;
  const k=e.key.toLowerCase();
  if(mode==='keys'){const el=$(`.key[data-k="${CSS.escape(k)}"],.bkey[data-k="${CSS.escape(k)}"]`,keysEl);if(el)playKey(el)}
  else{const el=$(`.pad[data-k="${CSS.escape(k)}"]`);if(el)playPad(el)}
});

powerBtn.addEventListener('click',()=>{
  if(!enabled){initAudio();if(!ctx)return;ctx.resume();enabled=true;vizLoop()}
  else{enabled=false;stopBeat();ctx&&ctx.suspend()}
  powerBtn.setAttribute('aria-pressed',enabled);$('#powerTxt').textContent=enabled?'Som ligado · desligar':'Ligar o som';
  stage.classList.toggle('on',enabled);
  if(enabled){const t=ctx.currentTime;osc('sine',hz(72),t,.4,.3);osc('sine',hz(79),t+.08,.5,.3)}
});
$('#vol').addEventListener('input',e=>{vol=e.target.value/100;$('#volOut').textContent=e.target.value+'%';if(master)master.gain.setTargetAtTime(vol*vol,ctx.currentTime,.02)});
function setMode(m){mode=m;stopBeat();endChallenge();
  $$('.seg-b').forEach(b=>{const on=b.dataset.mode===m;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on)});
  $('#panelKeys').hidden=m!=='keys';$('#panelPads').hidden=m!=='pads'}
$$('.seg-b').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$$('.chip[data-voice]').forEach(b=>b.addEventListener('click',()=>{voice=b.dataset.voice;$$('.chip[data-voice]').forEach(x=>{const on=x===b;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on)})}));

/* desafio: Ode à Alegria */
const ODE=[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1];
let ch=-1;
const whites=()=>$$('.key',keysEl);
function showHint(){$$('.hint',keysEl).forEach(x=>x.classList.remove('hint'));if(ch>=0&&ch<ODE.length)whites()[ODE[ch]].classList.add('hint')}
function endChallenge(){ch=-1;showHint();$('#chBtn').textContent='Desafio: Ode à Alegria';chMsg.textContent='Toque as teclas A S D F G H J K L ; ou clique nelas.'}
$('#chBtn').addEventListener('click',()=>{
  if(!enabled){nudge();chMsg.textContent='Ligue o som primeiro.';return}
  if(ch>=0){endChallenge();return}
  ch=0;showHint();$('#chBtn').textContent='Parar desafio';chMsg.textContent='Siga a tecla rosa. Nota 1 de '+ODE.length+'.';
});
function challengeCheck(el){
  if(ch<0)return;const i=whites().indexOf(el);
  if(i===ODE[ch]){ch++;
    if(ch>=ODE.length){ch=-1;showHint();$('#chBtn').textContent='Jogar de novo';chMsg.textContent='Você tocou a Ode à Alegria inteira! É assim que a gente começa a primeira aula.';return}
    showHint();chMsg.textContent=`Isso! Nota ${ch+1} de ${ODE.length}.`}
  else if(i>=0)chMsg.textContent='Quase! Procure a tecla rosa.';
}
/* batida */
let beatT=null,step=0;
const PAT=[[0,4],[2],[1],[2,5],[0,4],[2],[1,3],[2,5]];
function stopBeat(){if(beatT){clearInterval(beatT);beatT=null}const b=$('#beatBtn');b.setAttribute('aria-pressed','false');b.textContent='Tocar batida de forró';$('#beatMsg').textContent='Teclas 1 a 8 também tocam os pads.'}
$('#beatBtn').addEventListener('click',()=>{
  if(beatT){stopBeat();return}
  if(!enabled){nudge();$('#beatMsg').textContent='Ligue o som primeiro.';return}
  const b=$('#beatBtn');b.setAttribute('aria-pressed','true');b.textContent='Parar batida';$('#beatMsg').textContent='Toque junto nos outros pads por cima!';step=0;
  const pads=$$('.pad');
  beatT=setInterval(()=>{PAT[step%PAT.length].forEach(i=>{PADS[i].f();flash(pads[i])});step++},230);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopBeat()});
/* visualizador */
const cv=$('#viz'),cx=cv.getContext('2d');let vraf=0;
function vizLoop(){
  cancelAnimationFrame(vraf);
  const data=new Uint8Array(analyser.frequencyBinCount),W=cv.width,H=cv.height,n=data.length,bw=W/n;
  const cols=['#FF5B3A','#FFC22E','#12B5A6','#FF8FB8'];
  (function d(){
    if(!enabled){cx.clearRect(0,0,W,H);return}
    analyser.getByteFrequencyData(data);cx.clearRect(0,0,W,H);
    for(let i=0;i<n;i++){const h=Math.max(3,data[i]/255*H);cx.fillStyle=cols[i%4];cx.fillRect(i*bw+2,(H-h)/2,bw-4,h)}
    vraf=requestAnimationFrame(d)})();
}

/* ---------- animações ---------- */
if(hasG){
  gsap.registerPlugin(ScrollTrigger);
  $$('[data-count]').forEach(el=>{
    const to=+el.dataset.count,suf=el.dataset.suffix||'';
    if(reduce){el.textContent=to+suf;return}
    const o={v:0};ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:to,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)+suf})});
  });
  const mf=$('#manifesto');
  mf.innerHTML=mf.textContent.split(' ').map(w=>`<span class="mw">${w}</span>`).join(' ');
  if(!reduce){
    gsap.set('.mw',{opacity:.18});
    gsap.to('.mw',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:mf,start:'top 78%',end:'bottom 55%',scrub:true}});
    gsap.from('.hero-title .w',{yPercent:110,opacity:0,rotate:4,duration:.9,ease:'back.out(1.6)',stagger:.07,delay:.15});
    gsap.from('.hero-copy > *:not(.hero-title)',{y:30,opacity:0,duration:.8,stagger:.12,delay:.7,ease:'power3.out'});
    gsap.from('.h-sun',{scale:.4,opacity:0,duration:1,transformOrigin:'50% 50%',ease:'elastic.out(1,.6)'});
    gsap.to('.h-dancer',{rotation:5,yoyo:true,repeat:-1,duration:1.1,ease:'sine.inOut',transformOrigin:'50% 100%'});
    gsap.to('.h-note',{y:-16,rotation:8,yoyo:true,repeat:-1,duration:1.6,ease:'sine.inOut',stagger:.3});
    gsap.to('.h-star',{rotation:360,repeat:-1,duration:9,ease:'none'});
    gsap.to('.hero-art',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    $$('.play-head,.courses-head,.enroll-head,.teachers-head,.faq-head').forEach(h=>gsap.from(h.children,{y:36,opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
    gsap.from('.rig',{y:60,opacity:0,scale:.96,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.rig',start:'top 90%'}});
    const cards=$$('.ccard');
    cards.forEach((c,i)=>{
      if(i===cards.length-1)return;
      gsap.to(c,{scale:.94,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 62%',end:'top 22%',scrub:true}});
    });
    $$('.sway').forEach((s,i)=>gsap.to(s,{rotation:i%2?-4:4,yoyo:true,repeat:-1,duration:1.4+i*.05,ease:'sine.inOut'}));
    gsap.to('#disc',{rotation:540,ease:'none',transformOrigin:'50% 50%',scrollTrigger:{trigger:'.journey-wrap',start:'top bottom',end:'bottom top',scrub:.6}});
    gsap.fromTo(['#curL','#curR'],{scaleX:1},{scaleX:.14,ease:'power1.inOut',scrollTrigger:{trigger:'.stage-sec',start:'top top',end:'+=55%',scrub:.5}});
    gsap.from('.stage-in',{opacity:0,y:40,scrollTrigger:{trigger:'.stage-sec',start:'top top',end:'+=40%',scrub:true}});
    gsap.from('.tcard',{y:50,opacity:0,duration:.7,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#tGrid',start:'top 90%'}});
    gsap.from('.q',{y:50,opacity:0,duration:.7,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.quotes',start:'top 90%'}});
    gsap.from('.final-card',{scale:.92,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.final-card',start:'top 92%'}});
  }
  const steps=$$('.step');
  steps.forEach(s=>ScrollTrigger.create({trigger:s,start:'top 60%',end:'bottom 40%',onToggle:self=>{if(self.isActive){steps.forEach(x=>x.classList.toggle('act',x===s));$('#stepNum').textContent=s.dataset.n}}}));
  steps[0]&&steps[0].classList.add('act');
  addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('[data-count]').forEach(el=>el.textContent=el.dataset.count+(el.dataset.suffix||''));
  $$('.step').forEach(s=>s.classList.add('act'));
}
})();
