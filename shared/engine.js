(()=>{
history.scrollRestoration='manual';scrollTo(0,0);
const S=window.SITE,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const mobile=()=>innerWidth<=860;
if(!window.gsap){document.querySelector('.intro')?.remove();return}
gsap.registerPlugin(ScrollTrigger);

/* ---------- smooth scroll ---------- */
let lenis=null,vel=0;
if(!reduce&&window.Lenis){
  lenis=new Lenis({lerp:.085,smoothWheel:true});
  lenis.on('scroll',e=>{ScrollTrigger.update();vel=e.velocity});
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();
  lenis?lenis.scrollTo(t,{offset:-10,duration:1.6}):t.scrollIntoView({behavior:'smooth'});
}));

/* ---------- split words ---------- */
function wrapW(x){const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.className='wi';i.append(x);o.append(i);return o}
function split(el){
  const out=[];
  el.childNodes.forEach(n=>{
    if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(!w.trim())out.push(document.createTextNode(' '));else out.push(wrapW(document.createTextNode(w)))})}
    else out.push(wrapW(n.cloneNode(true)));
  });
  el.textContent='';out.forEach(o=>el.append(o));
  return $$('.wi',el);
}
const splits=$$('[data-split]').map(el=>({el,w:split(el)}));
gsap.set(splits.flatMap(s=>s.w),{yPercent:115});

/* ---------- progress / nav / cursor ---------- */
const prog=$('.progress'),nav=$('.nav');let lastY=0;
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform=`scaleX(${h>0?y/h:0})`;
  nav.classList.toggle('solid',y>60);
  nav.classList.toggle('hide',y>lastY&&y>500);lastY=y;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const cur=$('.cursor');
if(cur&&matchMedia('(hover:hover)').matches){
  const cx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'});
  addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY)});
  $$('a,button,.btn').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
}
/* magnetic buttons */
if(!reduce)$$('.btn,.wa').forEach(b=>{
  const mx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),my=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();mx((e.clientX-r.left-r.width/2)*.28);my((e.clientY-r.top-r.height/2)*.35)});
  b.addEventListener('mouseleave',()=>{mx(0);my(0)});
});

/* ---------- intro + hero ---------- */
function heroIn(){
  const hw=splits.filter(s=>s.el.closest('.hero'));
  const tl=gsap.timeline({defaults:{ease:'expo.out'}});
  hw.forEach((s,i)=>tl.to(s.w,{yPercent:0,duration:1.3,stagger:.06},i?'<.15':0));
  tl.from('.hero .eyebrow,.hero .sub,.hero .ctas',{y:30,opacity:0,duration:1,stagger:.12},'<.3')
    .from('.nav',{y:-60,opacity:0,duration:1},'<')
    .from('.chip',{scale:.4,opacity:0,duration:1,stagger:.15,ease:'back.out(2)'},'<.4')
    .from('.chat',{y:60,opacity:0,duration:1.1},'<.1');
  $$('.msg').forEach((m,i)=>tl.to(m,{opacity:1,y:0,duration:.6,ease:'back.out(1.6)'},1.8+i*1.15));
  $$('.msg').forEach(m=>gsap.set(m,{y:14}));
  $$('.chip').forEach((c,i)=>gsap.to(c,{y:i%2?-14:14,duration:2.6+i*.4,yoyo:true,repeat:-1,ease:'sine.inOut'}));
}
const intro=$('.intro');
if(intro&&!reduce){
  gsap.timeline({onComplete:()=>intro.remove()})
    .to('.intro b',{y:0,duration:.9,ease:'expo.out'})
    .to('.intro b',{y:'-110%',duration:.7,ease:'expo.in'},'+=.35')
    .to(intro,{yPercent:-100,duration:1,ease:'expo.inOut',onStart:heroIn},'-=.35');
}else{intro?.remove();gsap.set(splits.flatMap(s=>s.w),{yPercent:0});$$('.msg').forEach(m=>m.style.opacity=1)}

/* ---------- scroll reveals ---------- */
if(!reduce){
  splits.filter(s=>!s.el.closest('.hero')).forEach(s=>gsap.to(s.w,{yPercent:0,duration:1.2,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:s.el,start:'top 88%'}}));
  $$('[data-fade]').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('[data-speed]').forEach(el=>gsap.to(el,{y:()=>-parseFloat(el.dataset.speed)*120,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('[data-count]').forEach(el=>{
    const end=parseFloat(el.dataset.count),o={v:0};
    ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:2.2,ease:'expo.out',onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString('pt-BR')+(el.dataset.suffix||'')})});
  });
  // marquee reacts to scroll velocity
  const mq=$('.marq');if(mq){const sk=gsap.quickTo(mq,'skewX',{duration:.5});gsap.ticker.add(()=>sk(Math.max(-8,Math.min(8,-vel*.35))))}
  // stacking cards: previous card scales back as next one overlaps
  const cards=$$('.scard');
  cards.forEach((c,i)=>{const n=cards[i+1];if(!n)return;
    gsap.to(c,{scale:.94,ease:'none',scrollTrigger:{trigger:n,start:'top 75%',end:'top 22%',scrub:true}})});
  // horizontal steps
  const mm=gsap.matchMedia();
  mm.add('(min-width:861px)',()=>{
    const track=$('.htrack'),pin=$('.hpin'),bar=$('.hprog i');if(!track)return;
    const dist=()=>track.scrollWidth-innerWidth+40;
    gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:pin,pin:true,start:'top top',end:()=>'+='+dist(),scrub:1,invalidateOnRefresh:true,anticipatePin:1,onUpdate:s=>gsap.set(bar,{scaleX:s.progress})}});
  });
}else{$$('[data-count]').forEach(el=>el.textContent=parseFloat(el.dataset.count).toLocaleString('pt-BR')+(el.dataset.suffix||''))}
/* FAQ */
$$('.fi button').forEach(b=>b.addEventListener('click',()=>{
  const it=b.parentElement,open=it.classList.contains('open');
  $$('.fi').forEach(x=>x.classList.remove('open'));if(!open)it.classList.add('open');
  setTimeout(()=>ScrollTrigger.refresh(),620);
}));

/* ---------- WebGL ---------- */
const cv=$('#gl');
if(!window.THREE||!cv)return;
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){cv.remove();return}
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);cam.position.z=8;
const AC=new THREE.Color(S.ac),AC2=new THREE.Color(S.ac2),FG=new THREE.Color(S.fg);
scene.add(new THREE.AmbientLight(0xffffff,.55));
const dl=new THREE.DirectionalLight(AC2,2.4);dl.position.set(4,5,6);scene.add(dl);
const pl=new THREE.PointLight(AC,60,30);pl.position.set(-5,-2,4);scene.add(pl);
const G=new THREE.Group();scene.add(G);
const T={}; // per-frame updaters
const std=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:.45,roughness:.3},o));
const blobMat=(amp,freq,speed)=>new THREE.ShaderMaterial({
  uniforms:{uT:{value:0},uA:{value:AC},uB:{value:AC2},uAmp:{value:amp},uF:{value:freq},uS:{value:speed},uBeat:{value:0}},
  vertexShader:`uniform float uT,uAmp,uF,uS,uBeat;varying vec3 vN;varying vec3 vV;
  void main(){vec3 p=position;float d=sin(p.x*uF+uT*uS)*sin(p.y*uF*1.3+uT*uS*1.2)*sin(p.z*uF*.9+uT*uS*.8);
  p+=normal*(d*uAmp+uBeat*.12);vec4 mv=modelViewMatrix*vec4(p,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform vec3 uA,uB;varying vec3 vN;varying vec3 vV;
  void main(){float f=pow(1.-max(dot(normalize(vN),normalize(vV)),0.),2.2);vec3 c=mix(uA,uB,f);c+=f*.35;float l=.55+.45*dot(normalize(vN),normalize(vec3(.4,.8,.6)));gl_FragColor=vec4(c*l+f*uB*.6,1.);}`
});
const rnd=(a,b)=>a+Math.random()*(b-a);
const inst=(geo,mat,n)=>new THREE.InstancedMesh(geo,mat,n);
const dummy=new THREE.Object3D();let K=1;
const B={
knot(){
  const g=new THREE.TorusKnotGeometry(1.7,.42,320,28,2,3);
  G.add(new THREE.Points(g,new THREE.PointsMaterial({color:AC,size:.028,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false})));
  G.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:AC2,wireframe:true,transparent:true,opacity:.07})));
  T.f=t=>{G.rotation.x=t*.12}
},
blob(){
  const m=blobMat(.22,1.7,.9);const s=new THREE.Mesh(new THREE.IcosahedronGeometry(1.9,48),m);G.add(s);
  const h=new THREE.Mesh(new THREE.TorusGeometry(2.7,.012,8,160),new THREE.MeshBasicMaterial({color:AC,transparent:true,opacity:.5}));h.rotation.x=1.2;G.add(h);
  T.f=t=>{m.uniforms.uT.value=t;const b=Math.pow(Math.max(0,Math.sin(t*2.6)),6);m.uniforms.uBeat.value=b;s.scale.setScalar(1+b*.05);h.scale.setScalar(1+b*.1);h.rotation.z=t*.2}
},
crystal(){
  const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.7,0),std(AC,{flatShading:true,metalness:.7,roughness:.15}));G.add(c);
  const sat=[];for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(rnd(.15,.38),0),std(i%2?AC2:FG,{flatShading:true,metalness:.8,roughness:.12}));m.userData={a:rnd(0,6.28),r:rnd(2.5,3.6),s:rnd(.3,.8),y:rnd(-1.4,1.4)};G.add(m);sat.push(m)}
  T.f=t=>{c.rotation.y=t*.35;c.rotation.x=t*.2;sat.forEach(m=>{const u=m.userData;m.position.set(Math.cos(u.a+t*u.s)*u.r,u.y+Math.sin(t*u.s*2)*.3,Math.sin(u.a+t*u.s)*u.r);m.rotation.x=t;m.rotation.y=t*.7})}
},
grid(){
  K=.6;const N=17,mesh=inst(new THREE.BoxGeometry(.34,1,.34),std(AC,{metalness:.2,roughness:.45}),N*N);G.add(mesh);G.rotation.x=.9;G.position.y=-.2;
  T.f=t=>{let k=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i-N/2)*.46,z=(j-N/2)*.46,d=Math.hypot(x,z),h=.25+Math.abs(Math.sin(d*1.4-t*1.6))*1.8*Math.exp(-d*.2);dummy.position.set(x,h/2,z);dummy.scale.set(1,h,1);dummy.updateMatrix();mesh.setMatrixAt(k++,dummy.matrix)}mesh.instanceMatrix.needsUpdate=true;G.rotation.y=t*.15}
},
rings(){K=.8;
  const rs=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.5+i*.2,.014+i*.0015,8,140),new THREE.MeshBasicMaterial({color:i%3?AC:AC2,transparent:true,opacity:.9-i*.035}));G.add(m);rs.push(m)}
  T.f=t=>{rs.forEach((m,i)=>{m.position.z=Math.sin(t*1.8-i*.45)*.9;m.scale.setScalar(1+Math.sin(t*1.8-i*.45)*.07);m.rotation.x=Math.sin(t*.4+i*.05)*.25;m.rotation.y=Math.cos(t*.3)*.3})}
},
lens(){K=.72;
  const rings=[];[[2.3,.07],[1.8,.03],[1.2,.05]].forEach(([r,t],i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,24,120),std(i?AC:FG,{metalness:.9,roughness:.2}));G.add(m);rings.push(m)});
  const bl=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,.04),std(AC2,{metalness:.6,roughness:.35}));m.userData.a=i/8*Math.PI*2;G.add(m);bl.push(m)}
  const core=new THREE.Mesh(new THREE.SphereGeometry(.5,32,32),new THREE.MeshBasicMaterial({color:AC}));G.add(core);
  T.f=t=>{const o=.55+Math.sin(t*.9)*.18;bl.forEach(m=>{const a=m.userData.a+t*.15;m.position.set(Math.cos(a)*o*1.45,Math.sin(a)*o*1.45,0);m.rotation.z=a+Math.PI/2+.55});rings[0].rotation.x=Math.sin(t*.4)*.35;rings[1].rotation.y=t*.5;rings[2].rotation.x=t*.4;core.scale.setScalar(.8+Math.sin(t*2)*.1)}
},
helix(){
  const N=90,a=[],b=[];const mk=c=>inst(new THREE.SphereGeometry(.09,12,12),new THREE.MeshStandardMaterial({color:c,metalness:.3,roughness:.3,emissive:c,emissiveIntensity:.5}),N);
  const A=mk(AC),Bm=mk(AC2);G.add(A,Bm);
  const lg=new THREE.BufferGeometry();const lp=new Float32Array(N/3*6);lg.setAttribute('position',new THREE.BufferAttribute(lp,3));G.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:FG,transparent:true,opacity:.25})));
  G.rotation.z=.5;
  T.f=t=>{let L=0;for(let i=0;i<N;i++){const y=(i-N/2)*.055,ang=i*.32+t*.8,r=1.05;
    dummy.position.set(Math.cos(ang)*r,y,Math.sin(ang)*r);dummy.scale.setScalar(1);dummy.updateMatrix();A.setMatrixAt(i,dummy.matrix);
    const x2=Math.cos(ang+Math.PI)*r,z2=Math.sin(ang+Math.PI)*r;dummy.position.set(x2,y,z2);dummy.updateMatrix();Bm.setMatrixAt(i,dummy.matrix);
    if(i%3===0){lp.set([Math.cos(ang)*r,y,Math.sin(ang)*r,x2,y,z2],L);L+=6}}
    A.instanceMatrix.needsUpdate=Bm.instanceMatrix.needsUpdate=true;lg.attributes.position.needsUpdate=true}
},
blob2(){
  const m=blobMat(.3,1.2,.6);const s=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,48),m);G.add(s);
  const sp=inst(new THREE.CapsuleGeometry(.04,.16,4,8),std(FG,{metalness:.1,roughness:.5}),60);G.add(sp);const d=[];for(let i=0;i<60;i++)d.push([rnd(0,6.28),rnd(-1,1),rnd(2.4,3.8),rnd(.2,.7),rnd(0,6)]);
  T.f=t=>{m.uniforms.uT.value=t;s.rotation.y=t*.1;d.forEach((u,i)=>{const a=u[0]+t*u[3];dummy.position.set(Math.cos(a)*u[2],u[1]*1.8+Math.sin(t+u[4])*.2,Math.sin(a)*u[2]);dummy.rotation.set(t+u[4],t*.7,u[4]);dummy.scale.setScalar(1);dummy.updateMatrix();sp.setMatrixAt(i,dummy.matrix)});sp.instanceMatrix.needsUpdate=true}
},
city(){
  K=.4;const N=11,mesh=inst(new THREE.BoxGeometry(.5,1,.5),std(AC2,{metalness:.2,roughness:.5}),N*N);G.add(mesh);G.rotation.x=.75;
  const hs=[];for(let i=0;i<N*N;i++)hs.push(rnd(.4,2.8));
  const col=new THREE.Color();for(let i=0;i<N*N;i++){mesh.setColorAt(i,col.set(Math.random()>.82?S.ac:S.fg).multiplyScalar(Math.random()>.5?1:.55))}
  T.f=t=>{const g=Math.min(1,t/3);let k=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const h=hs[k]*(.85+Math.sin(t*.8+k)*.05)*(1-Math.pow(1-g,3));dummy.position.set((i-N/2)*.72,h/2,(j-N/2)*.72);dummy.scale.set(1,Math.max(.01,h),1);dummy.updateMatrix();mesh.setMatrixAt(k++,dummy.matrix)}mesh.instanceMatrix.needsUpdate=true;G.rotation.y=t*.12}
},
bars(){K=.7;
  const N=8,bs=[];for(let i=0;i<N;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,1,.5),std(i%2?AC:AC2,{metalness:.2,roughness:.4}));m.position.x=(i-N/2+.5)*.8;G.add(m);bs.push(m)}
  const pts=[];const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));
  const line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:FG}));G.add(line);G.rotation.x=.25;
  T.f=t=>{const g=Math.min(1,t/2.5),p=lg.attributes.position;bs.forEach((m,i)=>{const h=(.5+i*.38+Math.sin(t*1.1+i)*.12)*(1-Math.pow(1-g,3));m.scale.y=Math.max(.01,h);m.position.y=h/2-1.2;p.setXYZ(i,m.position.x,h+.25-1.2,.3)});p.needsUpdate=true;G.rotation.y=Math.sin(t*.3)*.5-.2}
},
galaxy(){
  K=.85;const N=9000,p=new Float32Array(N*3),c=new Float32Array(N*3),col=new THREE.Color();
  for(let i=0;i<N;i++){const r=Math.pow(Math.random(),.6)*4.2,a=r*1.6+(i%3)*2.094,s=rnd(-1,1)*(.3+r*.06);p[i*3]=Math.cos(a)*r+s*.4;p[i*3+1]=rnd(-.5,.5)*Math.exp(-r*.3);p[i*3+2]=Math.sin(a)*r+s*.4;col.copy(AC).lerp(AC2,r/4.2).lerp(FG,Math.random()*.15);c.set([col.r,col.g,col.b],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));
  G.add(new THREE.Points(g,new THREE.PointsMaterial({size:.03,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));G.rotation.x=.9;
  T.f=t=>{G.rotation.y=t*.12}
},
boxes(){K=.65;
  K=.65;const arr=[];for(let i=0;i<16;i++){const s=rnd(.5,1.1),m=new THREE.Mesh(new THREE.BoxGeometry(s,s*rnd(.7,1.1),s),std([AC,AC2,FG][i%3],{metalness:.15,roughness:.4}));
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0x000000,transparent:true,opacity:.35})));
    m.userData={a:rnd(0,6.28),r:rnd(1.2,3.6),y:rnd(-1.8,1.8),s:rnd(.15,.45),p:rnd(0,6)};G.add(m);arr.push(m)}
  T.f=t=>arr.forEach(m=>{const u=m.userData,a=u.a+t*u.s;m.position.set(Math.cos(a)*u.r,u.y+Math.sin(t*.8+u.p)*.35,Math.sin(a)*u.r*.7);m.rotation.set(t*u.s,t*u.s*1.3,u.p)})
}};
(B[S.shape]||B.blob)();

/* layout + scroll choreography */
const st={x:0,y:0,s:1,rx:0,ry:0,op:.75};
let mx=0,my=0,tx=0,ty=0,W=1,H=1;
function layout(){
  W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  const m=mobile();st.baseX=m?0:3.4;st.baseY=m?2.4:0;st.baseS=m?.55:1;
}
layout();addEventListener('resize',layout);
addEventListener('mousemove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5});
st.x=st.baseX;st.y=st.baseY;st.s=st.baseS;
if(!reduce){
  const m=()=>mobile();
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}})
    .to(st,{s:()=>st.baseS*.72,x:()=>m()?0:st.baseX*.55,y:()=>st.baseY+(m()?.6:.2),ry:2.4,op:.45,ease:'none'});
  gsap.timeline({scrollTrigger:{trigger:'.cta',start:'top bottom',end:'top 25%',scrub:1}})
    .to(st,{x:0,y:0,s:.9,ry:5.2,op:.28,ease:'none'});
}
let vis=true;
ScrollTrigger.create({trigger:'.hero',start:'top top',end:'bottom -30%',onToggle:s=>{vis=s.isActive||vis}});
const heroST=ScrollTrigger.create({trigger:'.story',start:'top 10%',onEnter:()=>vis=false,onLeaveBack:()=>vis=true});
ScrollTrigger.create({trigger:'.cta',start:'top 130%',onEnter:()=>vis=true,onLeaveBack:()=>vis=false});
const clock=new THREE.Clock();
gsap.ticker.add(()=>{
  if(!vis||document.hidden)return;
  const t=clock.getElapsedTime();
  mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  T.f&&T.f(t);
  G.position.set(st.x,st.y,0);G.scale.setScalar(st.s*K);
  G.rotation.y=st.ry+mx*.9+(S.shape==='grid'||S.shape==='city'||S.shape==='bars'?0:t*.18);
  if(S.shape==='grid'||S.shape==='city'||S.shape==='bars')G.rotation.y+=t*.12*(S.shape==='bars'?0:1);
  G.rotation.x+=((S.shape==='grid'?.9:S.shape==='city'?.75:S.shape==='galaxy'?.9:S.shape==='bars'?.25:0)+my*.5-G.rotation.x)*.05;
  cam.position.x=mx*.5;cam.position.y=-my*.4;cam.lookAt(0,0,0);
  cv.style.opacity=st.op*(mobile()?.45:1);
  R.render(scene,cam);
});
})();
