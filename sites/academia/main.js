(()=>{
const root=document.documentElement;
root.classList.add('js');
history.scrollRestoration='manual';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)root.classList.add('reduce');
const WA='5500000000000';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const hasG=!!(window.gsap&&window.ScrollTrigger);
if(hasG)gsap.registerPlugin(ScrollTrigger);
const pad=n=>String(n).padStart(2,'0');

/* ---------- Lenis ---------- */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
}
const goTo=(target,off=-68)=>{
  const el=typeof target==='string'?$(target):target;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.3});else el.scrollIntoView({behavior:reduce?'auto':'smooth'});
};

/* ---------- WhatsApp links ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
$('#waFab').href=wa('Oi! Vim pelo site da FORJA Cross e quero saber mais.');

/* ---------- Header / menu ---------- */
const hdr=$('#hdr'),burger=$('#burger'),nav=$('#nav');
const onScroll=()=>hdr.classList.toggle('is-on',scrollY>20);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const setMenu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href');if(h.length<2||a.dataset.wa)return;
  const t=$(h);if(!t)return;e.preventDefault();setMenu(false);goTo(t,h==='#topo'?0:-60);
}));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* ---------- Grade de aulas ---------- */
const MODS={cross:'Cross Training',func:'Funcional',hiit:'HIIT',forca:'Força',mob:'Mobilidade',base:'Base Iniciante'};
const DESC={cross:'WOD do dia com levantamento e ginástica',func:'Kettlebell, elástico e peso do corpo',hiit:'Intervalos fortes e música alta',forca:'Agachamento, supino e terra com progressão',mob:'Alongamento ativo e respiração',base:'Turma pequena, técnica do zero'};
const COACH={R:'Rafa',L:'Lia',B:'Bia',T:'Téo'};
const LV={base:'Iniciante',mob:'Todos os níveis',func:'Todos os níveis',hiit:'Intermediário',cross:'Todos os níveis',forca:'Intermediário'};
const DUR={cross:60,func:50,hiit:45,forca:60,mob:45,base:50};
const A=[['06:00','cross','R'],['07:15','func','L'],['09:00','base','L'],['12:15','hiit','B'],['17:30','forca','R'],['18:30','cross','B'],['19:45','func','T']];
const B=[['06:00','hiit','T'],['07:15','cross','R'],['09:00','mob','L'],['12:15','func','B'],['17:30','base','T'],['18:30','forca','R'],['19:45','mob','L']];
const S=[['08:00','cross','R'],['09:15','base','L'],['10:30','mob','L']];
const WEEK=[A,B,A,B,A,S,[]]; // seg..dom
const DAYN=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const rnd=(i)=>{const x=Math.sin(i*97.13)*10000;return x-Math.floor(x)};
const CL=[];
WEEK.forEach((d,di)=>d.forEach((c,ci)=>{
  const id=di*10+ci;
  CL.push({day:di,time:c[0],mod:c[1],coach:COACH[c[2]],dur:DUR[c[1]],lv:LV[c[1]],spots:2+Math.floor(rnd(id+3)*14),max:c[1]==='base'?8:16});
}));
const hourOf=t=>+t.split(':')[0];
const per=t=>{const h=hourOf(t);return h<12?'manha':h<18?'tarde':'noite'};
const todayIdx=(new Date().getDay()+6)%7;
const st={day:todayIdx===6?0:todayIdx,mod:'all',per:'all'};
const daysEl=$('#days'),listEl=$('#list'),cntEl=$('#gradeCount');
daysEl.innerHTML=DAYN.map((n,i)=>`<button type="button" role="tab" class="day${i===todayIdx?' is-today':''}" data-d="${i}" aria-selected="false">${n}<small>${['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'][i]}</small></button>`).join('');
const chipSet=(el,items,key)=>{
  el.innerHTML=items.map(([v,l])=>`<button type="button" class="fchip" data-v="${v}" aria-pressed="false">${l}</button>`).join('');
  el.addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;st[key]=b.dataset.v;renderGrade(true)});
};
chipSet($('#fMod'),[['all','Todas'],...Object.entries(MODS)],'mod');
chipSet($('#fPer'),[['all','Qualquer'],['manha','Manhã'],['tarde','Tarde'],['noite','Noite']],'per');
daysEl.addEventListener('click',e=>{const b=e.target.closest('.day');if(!b)return;st.day=+b.dataset.d;renderGrade(true)});
function renderGrade(anim){
  $$('.day',daysEl).forEach(b=>b.setAttribute('aria-selected',+b.dataset.d===st.day));
  $$('#fMod .fchip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.mod));
  $$('#fPer .fchip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.per));
  const items=CL.filter(c=>c.day===st.day&&(st.mod==='all'||c.mod===st.mod)&&(st.per==='all'||per(c.time)===st.per));
  const dn=['segunda','terça','quarta','quinta','sexta','sábado','domingo'][st.day];
  if(st.day===6){cntEl.textContent='';listEl.innerHTML='<li class="empty">Domingo a gente descansa — e o descanso também treina. Volta segunda com tudo!</li>';return}
  cntEl.textContent=items.length?`${items.length} ${items.length>1?'aulas':'aula'} na ${dn==='sábado'?'':'' }${dn==='sábado'?'sábado':dn}`:'';
  if(!items.length){listEl.innerHTML='<li class="empty">Nenhuma aula com esses filtros neste dia. Tente outro horário ou modalidade — ou chame a gente no WhatsApp que a gente encaixa você.</li>';return}
  listEl.innerHTML=items.map(c=>{
    const lvc=c.lv==='Iniciante'?'':c.lv==='Intermediário'?' lv--adv':' lv--all';
    const msg=`Oi! Quero reservar a aula de ${MODS[c.mod]} de ${dn}, às ${c.time}, na FORJA Cross.`;
    return `<li class="row"><div class="row__t">${c.time}</div><div class="row__n">${MODS[c.mod]}<small>${DESC[c.mod]}</small></div><div class="row__c">com <b>${c.coach}</b><br><small>${c.dur} min</small></div><div class="lv-w"><span class="lv${lvc}">${c.lv}</span></div><span class="spots"><b>${c.spots}</b> de ${c.max} vagas</span><a class="btn" href="${wa(msg)}" target="_blank" rel="noopener" aria-label="Reservar ${MODS[c.mod]} às ${c.time}">Reservar</a></li>`;
  }).join('');
  if(anim&&hasG&&!reduce)gsap.from('#list .row',{y:24,opacity:0,duration:.5,stagger:.05,ease:'power3.out',clearProps:'all'});
}
renderGrade(false);

/* ---------- Próxima aula (hero) ---------- */
(function(){
  const el=$('#nextClass span');
  const now=new Date();let best=null;
  for(let add=0;add<8&&!best;add++){
    const d=new Date(now);d.setDate(now.getDate()+add);
    const di=(d.getDay()+6)%7;
    for(const c of CL.filter(x=>x.day===di)){
      const [h,m]=c.time.split(':').map(Number);const t=new Date(d);t.setHours(h,m,0,0);
      if(t>now){best={c,t};break}
    }
  }
  if(!best){el.textContent='Grade completa logo abaixo';return}
  const mins=Math.round((best.t-now)/60000);
  let when;
  if(mins<60)when=`começa em ${mins} min`;
  else if(mins<24*60&&best.t.getDate()===now.getDate())when=`hoje às ${best.c.time}`;
  else if(mins<48*60&&best.t.getDate()===new Date(now.getTime()+864e5).getDate())when=`amanhã às ${best.c.time}`;
  else when=`${DAYN[best.c.day].toLowerCase()} às ${best.c.time}`;
  el.textContent=`Próxima aula: ${MODS[best.c.mod]} — ${when}`;
})();

/* ---------- WOD timer ---------- */
const mv=(a,b)=>({rx:a,sc:b});
const PRE={
 amrap:{n:'AMRAP 12′',s:'12 min · máx. de rounds',desc:'Faça o máximo de rounds possível em 12 minutos. Cada volta completa conta um round — ritmo constante vence pressa.',mode:'down',segs:[{t:720,k:'work',l:'Vai!'}],tally:true,
  mv:[mv('10 Thrusters 30/20 kg','10 Thrusters com halter leve'),mv('10 Burpees sobre a barra','10 Burpees sem salto'),mv('15 Wall balls 9/6 kg','15 Wall balls 4 kg'),mv('200 m de corrida','200 m de caminhada rápida')]},
 emom:{n:'EMOM 10′',s:'1 min por round · 10 rounds',desc:'A cada minuto, no zero, faça os movimentos do round. O que sobrar do minuto é seu descanso.',mode:'down',segs:Array.from({length:10},(_,i)=>({t:60,k:'work',l:`Minuto ${i+1}`,r:i+1})),total:10,
  mv:[mv('Ímpares: 12 Kettlebell swings 24/16 kg','Ímpares: 12 swings com 8 kg'),mv('Pares: 10 Agachamentos com salto','Pares: 10 agachamentos livres'),mv('Sobrou tempo? Respire e hidrate','Sobrou tempo? Respire e hidrate')]},
 tabata:{n:'Tabata',s:'20 s ON · 10 s OFF · 8 rounds',desc:'Oito rounds de 20 segundos de esforço total e 10 de descanso. Curto, intenso e honesto.',mode:'down',segs:Array.from({length:16},(_,i)=>i%2===0?{t:20,k:'work',l:'Força!',r:i/2+1}:{t:10,k:'rest',l:'Descanso',r:(i-1)/2+1}),total:8,
  mv:[mv('Air squats rápidos','Agachamento até a caixa'),mv('Mountain climbers','Mountain climbers lentos'),mv('Polichinelos','Polichinelos sem salto')]},
 fortime:{n:'For Time',s:'cronômetro · limite de 15 min',desc:'Complete tudo o mais rápido que conseguir, sem passar de 15 minutos. Quando terminar, aperte “Concluí”.',mode:'up',segs:[{t:900,k:'work',l:'Tempo correndo'}],tally:false,
  mv:[mv('21 Remadas no ergômetro (cal)','15 cal no ergômetro'),mv('15 Kettlebell swings 24/16 kg','15 swings com 8 kg'),mv('9 Pull-ups','9 remadas com elástico')]}
};
let cur='amrap',run=false,t0=0,acc=0,iv=null,lastSec=-1,done=false,mute=false,actx=null,rounds=0;
const E={ring:$('#ringFg'),time:$('#tTime'),label:$('#tLabel'),round:$('#tRound'),bar:$('#bar'),go:$('#bGo'),reset:$('#bReset'),timer:$('#timer'),msg:$('#wodMsg'),tally:$('#tally'),count:$('#tCount')};
const CIRC=829.4;
const preEl=$('#presets');
preEl.innerHTML=Object.entries(PRE).map(([k,p])=>`<button type="button" role="radio" class="preset" data-k="${k}" aria-checked="false"><b>${p.n}</b><span>${p.s}</span></button>`).join('');
const total=p=>p.segs.reduce((a,s)=>a+s.t,0);
function renderMoves(){
  const p=PRE[cur],sc=$('#scaled').checked;
  $('#wodName').textContent=p.n;$('#wodDesc').textContent=p.desc;
  $('#moves').innerHTML=p.mv.map(m=>`<li>${sc?m.sc:m.rx}</li>`).join('');
  $$('.preset',preEl).forEach(b=>b.setAttribute('aria-checked',b.dataset.k===cur));
}
const fmt=s=>{s=Math.max(0,Math.ceil(s));return `${pad(Math.floor(s/60))}:${pad(s%60)}`};
function beep(f=880,d=.12,v=.18){
  if(mute)return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type='square';g.gain.value=v;
    o.connect(g);g.connect(actx.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+d);o.stop(actx.currentTime+d)}catch(e){}
}
function locate(el){ // el = segundos decorridos
  const p=PRE[cur];let a=0;
  for(let i=0;i<p.segs.length;i++){const s=p.segs[i];if(el<a+s.t)return{i,s,into:el-a,a};a+=s.t}
  return null;
}
function paint(el){
  const p=PRE[cur],tot=total(p),loc=locate(el);
  E.bar.style.width=Math.min(100,el/tot*100)+'%';
  if(!loc){return}
  const{s,into}=loc;
  const rem=s.t-into;
  E.timer.dataset.state=s.k==='rest'?'rest':'work';
  E.ring.style.strokeDashoffset=(CIRC*(p.mode==='up'?1-into/s.t:into/s.t)).toFixed(1);
  E.time.textContent=p.mode==='up'?fmt(Math.floor(into)):fmt(rem);
  E.label.textContent=s.l;
  E.round.textContent=p.total?`Round ${s.r} de ${p.total}`:(cur==='amrap'?`${rounds} ${rounds===1?'round':'rounds'} completos`:`Limite ${fmt(s.t)}`);
  const sec=Math.floor(el);
  if(sec!==lastSec){
    lastSec=sec;
    if(into<.5&&sec>0)beep(s.k==='rest'?520:1040,.25);
    else if(p.mode==='down'&&Math.ceil(rem)<=3&&Math.ceil(rem)>0&&s.t>=10)beep(740,.08,.12);
  }
}
function idle(){
  const p=PRE[cur];
  E.timer.dataset.state='idle';E.ring.style.strokeDashoffset=0;E.bar.style.width='0%';
  E.time.textContent=p.mode==='up'?'00:00':fmt(p.segs[0].t);
  E.label.textContent='Pronto?';
  E.round.textContent=p.total?`Round 1 de ${p.total}`:(p.mode==='up'?`Limite ${fmt(p.segs[0].t)}`:'Quando quiser');
  E.tally.hidden=!!p.total;
  $('#oFreq')&&0;
  E.go.textContent='Começar';E.msg.textContent='';
}
const elapsed=()=>acc+(run?(performance.now()-t0)/1000:0);
function tick(){
  const el=elapsed(),tot=total(PRE[cur]);
  if(el>=tot){finish(false);return}
  paint(el);
}
function finish(manual){
  acc=Math.min(elapsed(),total(PRE[cur]));clearInterval(iv);run=false;done=true;
  const p=PRE[cur];
  E.timer.dataset.state='done';E.label.textContent=manual?'Concluído!':'Acabou!';
  E.go.textContent='Treinar de novo';E.ring.style.strokeDashoffset=0;E.bar.style.width='100%';
  if(p.mode==='up'){E.time.textContent=fmt(Math.floor(elapsed()))}else E.time.textContent='00:00';
  beep(1320,.5,.2);
  let m;
  if(cur==='amrap')m=rounds>0?`${rounds} ${rounds===1?'round':'rounds'} em 12 minutos. Bom demais — anota no caderno e bebe água!`:'Treino feito! Mesmo sem contar rounds, você fez o que muita gente deixa pra “amanhã”.';
  else if(cur==='fortime'&&manual)m=`Você fechou em ${fmt(Math.floor(elapsed()))}. Compare na próxima vez: o seu rival é o você de ontem.`;
  else m='Treino concluído. Alongue, respire e comemore — apareceu, então já ganhou.';
  E.msg.textContent=m;
}
function start(){
  if(done){reset()}
  if(run){ // pausar (ou concluir no for time)
    acc=elapsed();run=false;clearInterval(iv);E.go.textContent='Continuar';E.label.textContent='Pausado';return;
  }
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume()}catch(e){}
  t0=performance.now();run=true;lastSec=-1;
  E.go.textContent=cur==='fortime'?'Concluí':'Pausar';
  iv=setInterval(tick,100);tick();
  if(acc===0)beep(1040,.25);
}
function reset(){clearInterval(iv);run=false;done=false;acc=0;rounds=0;lastSec=-1;E.count.textContent='0';idle()}
E.go.addEventListener('click',()=>{if(run&&cur==='fortime'){finish(true);return}start()});
E.reset.addEventListener('click',reset);
preEl.addEventListener('click',e=>{const b=e.target.closest('.preset');if(!b||b.dataset.k===cur)return;cur=b.dataset.k;reset();renderMoves()});
$('#scaled').addEventListener('change',renderMoves);
$('#tPlus').addEventListener('click',()=>{rounds++;E.count.textContent=rounds;beep(660,.1);if(run)tick();if(hasG&&!reduce)gsap.fromTo(E.count,{scale:1.5},{scale:1,duration:.4,ease:'back.out(3)'})});
$('#tMinus').addEventListener('click',()=>{rounds=Math.max(0,rounds-1);E.count.textContent=rounds;if(run)tick()});
const muteB=$('#mute');
muteB.addEventListener('click',()=>{mute=!mute;muteB.setAttribute('aria-pressed',mute);muteB.textContent=mute?'Som: desligado':'Som: ligado'});
// setas no radiogroup
preEl.addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key))return;
  const bs=$$('.preset',preEl);let i=bs.findIndex(b=>b.dataset.k===cur);
  i=(i+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs[i].focus();bs[i].click();e.preventDefault();
});
renderMoves();idle();

/* ---------- Calculadora de plano ---------- */
const FREQ=[{v:'2',l:'2x',s:'por semana',p:149},{v:'3',l:'3x',s:'por semana',p:189},{v:'5',l:'5x',s:'por semana',p:229},{v:'L',l:'Livre',s:'todos os dias',p:269}];
const PM=[{v:'core',l:'Cross + Funcional',s:'incluso',p:0},{v:'plus',l:'+ HIIT e Força',s:'+ R$ 30',p:30},{v:'all',l:'Todas as modalidades',s:'+ R$ 50',p:50}];
const TERM=[{v:1,l:'Mensal',s:'sem desconto',d:0},{v:3,l:'Trimestral',s:'10% off',d:.10},{v:6,l:'Semestral',s:'18% off',d:.18}];
const EXT=[{v:'aval',l:'Avaliação física completa',s:'+ R$ 49 na 1ª mensalidade',p:0,once:49},{v:'nutri',l:'Acompanhamento nutricional',s:'+ R$ 89/mês',p:89},{v:'pt',l:'1 sessão de personal por mês',s:'+ R$ 149/mês',p:149}];
const sel={f:'3',m:'core',t:3,e:new Set()};
const radio=(id,name,arr,key,num)=>{
  $(id).innerHTML=arr.map(o=>`<label class="opt"><input type="radio" name="${name}" value="${o.v}"${String(sel[key])===String(o.v)?' checked':''}><span>${o.l}<small>${o.s}</small></span></label>`).join('');
  $(id).addEventListener('change',e=>{sel[key]=num?+e.target.value:e.target.value;calc()});
};
radio('#oFreq','freq',FREQ,'f');radio('#oMod','mod',PM,'m');radio('#oTerm','term',TERM,'t',true);
$('#oExtra').innerHTML=EXT.map(o=>`<label class="opt"><input type="checkbox" value="${o.v}"><span>${o.l}<small>${o.s}</small></span></label>`).join('');
$('#oExtra').addEventListener('change',e=>{e.target.checked?sel.e.add(e.target.value):sel.e.delete(e.target.value);calc()});
let shown=0;
const brl=n=>n.toLocaleString('pt-BR');
function calc(){
  const f=FREQ.find(x=>x.v===sel.f),m=PM.find(x=>x.v===sel.m),t=TERM.find(x=>x.v===sel.t);
  const ex=EXT.filter(x=>sel.e.has(x.v));
  const base=f.p+m.p,extra=ex.reduce((a,x)=>a+x.p,0);
  const sub=base+extra,disc=Math.round(base*t.d),month=sub-disc;
  const once=ex.reduce((a,x)=>a+(x.once||0),0);
  const lines=[[`Plano ${f.l==='Livre'?'livre':f.l+' por semana'}`,`R$ ${brl(f.p)}`],[m.l,m.p?`+ R$ ${m.p}`:'incluso']];
  ex.forEach(x=>lines.push([x.l,x.once?`R$ ${x.once} (única)`:`+ R$ ${x.p}`]));
  if(disc)lines.push([`Desconto ${t.l.toLowerCase()}`,`− R$ ${disc}`]);
  $('#rName').textContent=`${t.l} · ${f.l==='Livre'?'Livre':f.l+' semana'}`;
  $('#rLines').innerHTML=lines.map(l=>`<li><span>${l[0]}</span><b>${l[1]}</b></li>`).join('');
  const totalAll=month*t.v+once;
  $('#rSub').textContent=t.v>1?`${t.v} meses: R$ ${brl(totalAll)} no total${disc?` · você economiza R$ ${brl(disc*t.v)}`:''}`:(once?`1ª mensalidade: R$ ${brl(month+once)} (com a avaliação)`:'Cancele quando quiser, sem multa.');
  const msg=`Oi! Montei meu plano na FORJA Cross: ${t.l}, ${f.l==='Livre'?'treino livre':f.l+' por semana'}, ${m.l}${ex.length?', extras: '+ex.map(x=>x.l).join(', '):''}. Total R$ ${month}/mês. Pode me ajudar?`;
  $('#rCta').href=wa(msg);
  if(hasG&&!reduce){const o={v:shown};gsap.to(o,{v:month,duration:.6,ease:'power3.out',onUpdate:()=>{$('#rMonth').textContent=brl(Math.round(o.v))}})}
  else $('#rMonth').textContent=brl(month);
  shown=month;
}
calc();

/* ---------- Animações de scroll ---------- */
if(hasG&&!reduce){
  // hero
  gsap.set('.ln>span',{yPercent:110});
  gsap.timeline({defaults:{ease:'power4.out'}})
    .from('#nextClass',{y:-20,opacity:0,duration:.6})
    .to('.ln>span',{yPercent:0,duration:1.1,stagger:.12},'-=.3')
    .from('.hero__p,.hero__cta,.hero__stats',{y:30,opacity:0,duration:.8,stagger:.1},'-=.6')
    .from('.sticker',{scale:0,rotate:40,duration:.9,ease:'back.out(2)'},'-=.5');
  // ticks da anilha + giro
  const tk=$('#plateTicks');let tsvg='';
  for(let i=0;i<24;i++){const a=i*15*Math.PI/180;tsvg+=`<line x1="${200+Math.cos(a)*74}" y1="${200+Math.sin(a)*74}" x2="${200+Math.cos(a)*96}" y2="${200+Math.sin(a)*96}"/>`}
  tk.innerHTML=tsvg;
  gsap.to('#plate',{rotate:260,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
  gsap.to('.sticker',{y:-60,rotate:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // contadores
  $$('[data-count]').forEach(el=>{const o={v:0},n=+el.dataset.count;gsap.to(o,{v:n,duration:2,delay:.6,ease:'power2.out',onUpdate:()=>el.textContent=brl(Math.round(o.v))})});
  // manifesto: palavra por palavra
  const mt=$('#manifT');
  mt.innerHTML=mt.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
  const ws=$$('.w',mt);
  ScrollTrigger.create({trigger:'#manifesto',start:'top 15%',end:'bottom bottom',scrub:true,onUpdate:s=>{const n=Math.round(s.progress*ws.length*1.08);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}});
  // cards empilhados: encolhe os que ficam para trás
  const cards=$$('.card');
  cards.forEach((c,i)=>{
    const nx=cards[i+1];if(!nx)return;
    gsap.to(c,{scale:.95,filter:'brightness(.93)',ease:'none',scrollTrigger:{trigger:nx,start:'top 85%',end:'top 20%',scrub:true}});
  });
  // títulos e blocos
  $$('.sec-head,.mods__head,.wod__left>*,.plan__form>p,.plan__form>h2,.faq__grid>div:first-child,.week__pin>*').forEach(el=>el.classList.add('rv'));
  $$('.coach,.qrow figure,.steps li,.acc details').forEach(el=>el.classList.add('rv'));
  ScrollTrigger.batch('.rv',{start:'top 88%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.8,stagger:.09,ease:'power3.out',overwrite:true})});
  // número da semana
  $$('.steps li').forEach((li,i)=>ScrollTrigger.create({trigger:li,start:'top 55%',end:'bottom 55%',onToggle:s=>{if(s.isActive){$('#weekNum').textContent=i+1;gsap.fromTo('#weekNum',{y:30,opacity:.2},{y:0,opacity:1,duration:.4,ease:'power3.out'})}}}));
  // marquee acelera com scroll
  ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{gsap.to('.marquee__t',{timeScale:1,duration:0})}});
  addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $$('[data-count]').forEach(el=>el.textContent=brl(+el.dataset.count));
  $$('.steps li').forEach((li,i)=>{if('IntersectionObserver'in window){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('#weekNum').textContent=i+1}),{rootMargin:'-45% 0px -45% 0px'}).observe(li)}});
}
})();
