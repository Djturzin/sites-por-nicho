/* Bolo 3D procedural (Three.js) — meio cortado, mostrando massa e recheio.
   Tudo é gerado em código: geometria, texturas de canvas, luz e sombras.
   Reage ao montador: tamanho (andares), massa, recheio, cobertura e mensagem. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const host=document.getElementById('cakeStage');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PI2=Math.PI*2;
const WEDGE=1.08;                       /* abertura do corte (rad) */
const TS=WEDGE/2, TL=PI2-WEDGE;         /* arco que sobra do bolo */

/* ---------- utilidades ---------- */
const mk=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hx=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const col=(c,a=1)=>`rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;
const lt=(c,k)=>(typeof c==='string'?hx(c):c).map(v=>v+(255-v)*k);
const dk=(c,k)=>(typeof c==='string'?hx(c):c).map(v=>v*(1-k));
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const blob=(g,x,y,rx,ry,rot,f)=>{g.beginPath();g.ellipse(x,y,Math.max(.3,rx),Math.max(.3,ry),rot,0,PI2);g.fillStyle=f;g.fill()};

let renderer,aniso=4;
function T(c,srgb=true,rx=1,ry=1){
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);
  t.anisotropy=aniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;
}

/* ---------- massa ---------- */
function sponge(g,b,x,y,w,h,m,r){
  const base=hx(m.c),area=w*h;
  g.fillStyle=col(base);g.fillRect(x,y,w,h);
  b.fillStyle='rgb(150,150,150)';b.fillRect(x,y,w,h);
  const gr=g.createLinearGradient(0,y,0,y+h);
  gr.addColorStop(0,col(dk(base,.3),.55));gr.addColorStop(.12,col(dk(base,.1),0));gr.addColorStop(.88,col(dk(base,.1),0));gr.addColorStop(1,col(dk(base,.32),.5));
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  for(let i=0;i<area/55;i++){
    const px=x+r()*w,py=y+r()*h,rd=.5+r()*r()*2.8,rx=rd*(1+r()*.9),ry=rd*(.6+r()*.4),rot=r()*3.14;
    blob(g,px,py,rx,ry,rot,col(dk(base,.22+r()*.25),.22+r()*.4));
    blob(b,px,py,rx,ry,rot,'rgba(50,50,50,.75)');
  }
  for(let i=0;i<area/120;i++){
    const px=x+r()*w,py=y+r()*h,rd=.5+r()*1.6;
    blob(g,px,py,rd*1.4,rd,r()*3.14,col(lt(base,.16+r()*.16),.3+r()*.3));
    blob(b,px,py,rd*1.4,rd,0,'rgba(215,215,215,.45)');
  }
  const id=m.id;
  if(id==='cenoura'){
    for(let i=0;i<area/650;i++)blob(g,x+r()*w,y+r()*h,3+r()*4,.9+r()*.8,r()*3.14,col(hx('#ee8f2c'),.75));
    for(let i=0;i<area/6500;i++){const px=x+r()*w,py=y+r()*h,rd=2+r()*2.2;blob(g,px,py,rd,rd*.85,r()*3,col(hx('#4a2c14'),.85));blob(b,px,py,rd,rd,0,'rgba(95,95,95,.8)')}
  }else if(id==='baunilha'){
    for(let i=0;i<area/800;i++)blob(g,x+r()*w,y+r()*h,.6+r()*.6,.5,r()*3,col(hx('#4b2f15'),.7));
  }else if(id==='chocolate'){
    for(let i=0;i<area/500;i++)blob(g,x+r()*w,y+r()*h,1+r()*1.4,.8+r(),r()*3,col(hx('#80502e'),.33));
  }else if(id==='redvelvet'){
    for(let i=0;i<area/360;i++)blob(g,x+r()*w,y+r()*h,1+r()*1.4,.8+r(),r()*3,col(hx('#d9645c'),.3));
  }
}

/* ---------- recheios ---------- */
function fillingArt(g,b,x,y,w,h,f,r){
  const base=hx(f.c),id=f.id,area=w*h;
  const gr=g.createLinearGradient(0,y,0,y+h);
  gr.addColorStop(0,col(lt(base,.12)));gr.addColorStop(1,col(dk(base,.12)));
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  b.fillStyle='rgb(175,175,175)';b.fillRect(x,y,w,h);
  if(id==='dl'){
    for(let i=0;i<area/180;i++)blob(g,x+r()*w,y+r()*h,2+r()*3.5,.9+r()*.7,r()*3.14,col([255,250,235],.55+r()*.4));
    for(let i=0;i<area/500;i++)blob(g,x+r()*w,y+r()*h,5+r()*7,1.2,r()*.4,col(dk(base,.22),.25));
  }else if(id==='br'){
    for(let i=0;i<area/320;i++)blob(g,x+r()*w,y+r()*h,3+r()*8,.8+r()*.8,r()*.5,col(lt(base,.22),.1+r()*.12));
    for(let i=0;i<area/900;i++)blob(g,x+r()*w,y+r()*h,1.6+r()*1.8,1.2,r()*3,col(dk(base,.4),.7));
  }else if(id==='fv'){
    const cs=['#a3203f','#7b1f45','#c23a58','#4b1a47','#d4486a'];
    for(let i=0;i<w/38;i++){const px=x+r()*w,py=y+h*(.25+r()*.5),rd=h*(.16+r()*.2);
      blob(g,px,py,rd*1.25,rd,r()*3,col(hx(cs[(r()*cs.length)|0]),.95));
      blob(g,px-rd*.3,py-rd*.35,rd*.45,rd*.25,0,'rgba(255,255,255,.35)');
      blob(b,px,py,rd*1.25,rd,0,'rgba(215,215,215,.7)')}
    for(let i=0;i<area/700;i++)blob(g,x+r()*w,y+r()*h,.9,.6,r()*3,col(hx('#f4dd8a'),.8));
  }else if(id==='lm'){
    for(let i=0;i<area/230;i++){const px=x+r()*w,py=y+r()*h,rd=1+r()*3.2;g.beginPath();g.arc(px,py,rd,0,PI2);g.strokeStyle=col(lt(base,.55),.55);g.lineWidth=1;g.stroke();blob(g,px-rd*.3,py-rd*.3,rd*.35,rd*.35,0,'rgba(255,255,255,.55)');blob(b,px,py,rd,rd,0,'rgba(120,120,120,.7)')}
    for(let i=0;i<area/1300;i++)blob(g,x+r()*w,y+r()*h,3+r()*3,.9,r()*3,col(hx('#a8bd2c'),.7));
  }else if(id==='nm'){
    for(let i=0;i<area/600;i++)blob(g,x+r()*w,y+r()*h,10+r()*14,1.5+r()*2,r()*.4,col(hx('#f1b3bf'),.4));
    for(let i=0;i<w/46;i++){const px=x+r()*w,py=y+h*(.28+r()*.44),rd=h*(.17+r()*.17);
      blob(g,px,py,rd*1.3,rd,r()*3,col(hx(r()>.4?'#d8344f':'#ef6b80'),.95));
      blob(g,px+rd*.1,py,rd*.55,rd*.4,r()*3,col(hx('#f9b8c3'),.55));
      blob(b,px,py,rd*1.3,rd,0,'rgba(210,210,210,.6)')}
    for(let i=0;i<area/900;i++)blob(g,x+r()*w,y+r()*h,.8,.6,r()*3,col(hx('#f6dc7c'),.7));
  }
}

/* ---------- cobertura ---------- */
function frostFill(g,b,x,y,w,h,cob,r){
  const base=hx(cob.c);
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,col(lt(base,.1)));gr.addColorStop(1,col(dk(base,.08)));
  g.fillStyle=gr;g.fillRect(x,y,w,h);b.fillStyle='rgb(150,150,150)';b.fillRect(x,y,w,h);
  for(let i=0;i<w*h/380;i++){
    const px=x+r()*w,py=y+r()*h,l=6+r()*26,up=r()>.5;
    g.fillStyle=up?col(lt(base,.5),.07+r()*.08):col(dk(base,.5),.05+r()*.07);g.fillRect(px,py,l,1+r()*1.3);
    b.fillStyle=up?'rgba(205,205,205,.5)':'rgba(95,95,95,.5)';b.fillRect(px,py,l,1.4);
  }
}

const LAY=[['T',.07],['S',.26],['F',.075],['S',.26],['F',.075],['S',.255]];
function bands(g,b,W,H,d,r,o){
  const ph=r()*6,edges=[0];let acc=0;LAY.forEach(l=>{acc+=l[1]*H;edges.push(acc)});edges[edges.length-1]=H;
  const wave=(x,k)=>k===0||k===LAY.length?0:Math.sin(x*.012+k*1.7+ph)*H*.004+Math.sin(x*.043+k*2+ph)*H*.0025;
  LAY.forEach((l,k)=>{
    const t0=edges[k],t1=edges[k+1];
    g.save();b.save();
    [g,b].forEach(c=>{c.beginPath();c.moveTo(0,t0+wave(0,k));for(let x=0;x<=W;x+=8)c.lineTo(x,t0+wave(x,k));for(let x=W;x>=0;x-=8)c.lineTo(x,t1+wave(x,k+1));c.closePath();c.clip()});
    const y=t0-8,h=t1-t0+16;
    if(l[0]==='S')sponge(g,b,0,y,W,h,d.massa,r);
    else if(l[0]==='F')fillingArt(g,b,0,y,W,h,d.rech,r);
    else frostFill(g,b,0,y,W,h,d.cob,r);
    g.restore();b.restore();
    if(l[0]==='F'){
      g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=8)g[x?'lineTo':'moveTo'](x,t0+wave(x,k)+1);g.stroke();
      g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=8)g[x?'lineTo':'moveTo'](x,t1+wave(x,k+1)-1);g.stroke();
    }
  });
  if(o.edge&&d.cob.side){
    const ew=W*.055;frostFill(g,b,W-ew,0,ew,H,d.cob,r);
    const sh=g.createLinearGradient(W-ew-10,0,W-ew,0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=sh;g.fillRect(W-ew-10,0,10,H);
  }
  if(o.smear){ /* naked cake: raspado fino de cobertura por cima */
    for(let i=0;i<W/6;i++){const x=r()*W,len=H*(.3+r()*.7),y=r()*(H-len);g.fillStyle=col(hx(d.cob.c),.05+r()*.1);g.fillRect(x,y,2+r()*5,len)}
  }
}

function frostSide(d,seed){
  const r=mk(seed),[c,g]=cnv(2048,512),[cb,b]=cnv(2048,512);
  if(d.cob.side){
    frostFill(g,b,0,0,2048,512,d.cob,r);
    const base=hx(d.cob.c);
    for(let i=0;i<620;i++){ /* espátula: tiras verticais */
      const x=r()*2048,y=r()*512,l=120+r()*392,wd=2+r()*7,up=r()>.5,wb=r()*6;
      g.fillStyle=up?col(lt(base,.6),.05+r()*.09):col(dk(base,.5),.04+r()*.07);
      b.fillStyle=up?'rgba(220,220,220,.35)':'rgba(90,90,90,.35)';
      for(let s=0;s<l;s+=10){const xx=x+Math.sin(s*.03+wb)*2;g.fillRect(xx,y+s,wd,11);b.fillRect(xx,y+s,wd,11)}
    }
    if(d.cob.id==='ga')for(let i=0;i<26;i++){const x=r()*2048;const gg=g.createLinearGradient(x,0,x+70+r()*60,0);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.5,'rgba(255,255,255,.1)');gg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gg;g.fillRect(x,0,140,512)}
    /* migalhas de massa na base (crumb coat) */
    const mb=hx(d.massa.c);
    for(let i=0;i<1500;i++){const x=r()*2048,y=512-Math.pow(r(),2.4)*512*.26,rd=1.6+r()*5;
      blob(g,x,y,rd*1.3,rd,r()*3,col(dk(mb,r()*.25),.55+r()*.4));blob(b,x,y,rd*1.3,rd,0,'rgba(215,215,215,.7)')}
  }else{
    bands(g,b,2048,512,d,r,{smear:true});
  }
  return{map:T(c),bump:T(cb,false)};
}
function frostTop(d,seed){
  const r=mk(seed),[c,g]=cnv(512,512),[cb,b]=cnv(512,512);
  frostFill(g,b,0,0,512,512,d.cob,r);
  for(let i=0;i<90;i++){const x=r()*512,y=r()*512,rd=10+r()*40;g.beginPath();g.arc(x,y,rd,r()*6,r()*6+2.4);g.strokeStyle=col(lt(d.cob.c,.5),.06);g.lineWidth=2+r()*3;g.stroke()}
  return{map:T(c),bump:T(cb,false)};
}
function sectionTex(d,seed){
  const r=mk(seed),[c,g]=cnv(1024,640),[cb,b]=cnv(1024,640);
  bands(g,b,1024,640,d,r,{edge:true});
  return{map:T(c),bump:T(cb,false)};
}

/* ---------- prato / suporte ---------- */
function plateTex(){
  const r=mk(5),[c,g]=cnv(512,512);g.fillStyle='#f6f1e6';g.fillRect(0,0,512,512);
  for(let i=0;i<1400;i++)blob(g,r()*512,r()*512,.5+r()*1.3,.5+r()*1.1,r()*3,col([120,86,52],.12+r()*.3));
  return T(c);
}

/* ---------- frutas e topper ---------- */
let seedTex,bloomTex;
function strawTex(){
  const r=mk(21),[c,g]=cnv(256,256);
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#e0243a');gr.addColorStop(1,'#a50f26');g.fillStyle=gr;g.fillRect(0,0,256,256);
  for(let j=0;j<12;j++)for(let i=0;i<16;i++){const x=i*16+(j%2?8:0)+r()*3,y=j*21+8;blob(g,x,y,2.2,3.2,0,'rgba(120,10,25,.55)');blob(g,x,y-.5,1.3,2.2,0,'#f5dc82')}
  return T(c);
}
function bloomT(){
  const r=mk(33),[c,g]=cnv(256,256);g.fillStyle='#2b3a85';g.fillRect(0,0,256,256);
  for(let i=0;i<900;i++)blob(g,r()*256,r()*256,1+r()*5,1+r()*5,0,`rgba(170,185,230,${.03+r()*.07})`);
  return T(c);
}
function strawberry(){
  seedTex=seedTex||strawTex();
  const pts=[[0,0],[.07,.005],[.13,.04],[.17,.1],[.18,.17],[.16,.23],[.11,.27],[.05,.30],[0,.31]].map(p=>new THREE.Vector2(p[0],p[1]));
  const body=new THREE.Mesh(new THREE.LatheGeometry(pts,32),new THREE.MeshPhysicalMaterial({map:seedTex,roughness:.32,clearcoat:.6,clearcoatRoughness:.2}));
  const gr=new THREE.Group();gr.add(body);
  const leafM=new THREE.MeshStandardMaterial({color:0x3f7d2c,roughness:.55});
  for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(.032,.15,6),leafM);l.scale.z=.35;l.position.y=.31;l.rotation.z=Math.PI/2.15;l.rotation.y=i/6*PI2;l.position.x=0;
    const pv=new THREE.Group();pv.position.y=.305;pv.rotation.y=i/6*PI2+Math.random()*.2;l.rotation.set(0,0,-Math.PI/2.2);l.position.set(.07,.012,0);pv.add(l);gr.add(pv)}
  const st=new THREE.Mesh(new THREE.CylinderGeometry(.008,.01,.1,6),leafM);st.position.y=.36;gr.add(st);
  return gr;
}
function blueberry(){
  bloomTex=bloomTex||bloomT();
  const gr=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(.1,28,20),new THREE.MeshPhysicalMaterial({map:bloomTex,roughness:.42,clearcoat:.25}));
  m.scale.y=.9;gr.add(m);
  const cr=new THREE.Mesh(new THREE.TorusGeometry(.03,.009,8,14),new THREE.MeshStandardMaterial({color:0x0d1233,roughness:.7}));cr.rotation.x=Math.PI/2;cr.position.y=.088;gr.add(cr);
  return gr;
}
function drupes(n,rad,dr,color,rough,seed){
  const r=mk(seed),im=new THREE.InstancedMesh(new THREE.SphereGeometry(dr,10,8),new THREE.MeshPhysicalMaterial({color,roughness:rough,clearcoat:.4}),n),mt=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3();
  for(let i=0;i<n;i++){const y=1-i/(n-1)*1.5,rr=Math.sqrt(Math.max(0,1-y*y)),ph=i*2.39996;
    mt.compose(new THREE.Vector3(Math.cos(ph)*rr*rad+(r()-.5)*.004,y*rad*1.08,Math.sin(ph)*rr*rad),q,s.setScalar(.85+r()*.3));im.setMatrixAt(i,mt)}
  im.castShadow=true;return im;
}
function rosemary(){
  const gr=new THREE.Group(),cv=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(.26,.08,.04),new THREE.Vector3(.52,.05,.1),new THREE.Vector3(.76,-.03,.14)]);
  gr.add(new THREE.Mesh(new THREE.TubeGeometry(cv,24,.009,5),new THREE.MeshStandardMaterial({color:0x6e5d36,roughness:.8})));
  const g=new THREE.ConeGeometry(.0085,.17,5);g.translate(0,.085,0);
  const n=54,im=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x5b7f38,roughness:.6}),n),r=mk(4),mt=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
  for(let i=0;i<n;i++){const t=.05+.95*(i>>1)/(n/2),p=cv.getPoint(t),tg=cv.getTangent(t),sd=(i%2?1:-1);
    const dir=tg.clone().multiplyScalar(.55).add(new THREE.Vector3(0,.35+r()*.3,sd*(.7+r()*.3))).normalize();
    q.setFromUnitVectors(up,dir);mt.compose(p,q,new THREE.Vector3(1,.7+.5*(1-t)+r()*.2,1));im.setMatrixAt(i,mt)}
  gr.add(im);return gr;
}

/* ---------- cena ---------- */
let scene,camera,controls,cake=null,flag=null,flagGroup=null,key='',cur=null,dist=6,pop=1,vis=false,ready=false,interacting=false,idleAt=0;
const owned=[];
const own=o=>(owned.push(o),o);
function disposeAll(root){
  root.traverse(o=>{if(o.geometry)o.geometry.dispose();const ms=o.material?[].concat(o.material):[];ms.forEach(m=>{['map','bumpMap'].forEach(k=>m[k]&&m[k].dispose());m.dispose()})});
}
const SIZES={1:{R:[1.55],H:[1.3]},2:{R:[1.6,1.05],H:[1.1,.95]},3:{R:[1.7,1.25,.85],H:[1.0,.9,.8]}};

function flagCanvas(msg){
  const [c,g]=cnv(64,160);const fs=84,font=`${fs}px "DM Serif Display",Georgia,serif`;
  g.font=font;const w=Math.max(280,Math.ceil(g.measureText(msg).width+110));
  c.width=w;c.height=160;
  g.fillStyle='#fffaf0';g.beginPath();g.roundRect(4,4,w-8,152,16);g.fill();
  g.lineWidth=5;g.strokeStyle='#2b1a10';g.stroke();
  g.fillStyle='#2b1a10';g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(msg,w/2,86);
  return c;
}
function setMsg(msg){
  if(!flagGroup)return;
  msg=(msg||'').trim();flagGroup.visible=!!msg;if(!msg)return;
  const c=flagCanvas(msg);if(flag.material.map)flag.material.map.dispose();
  flag.material.map=T(c);flag.material.needsUpdate=true;
  const ww=.3*c.width/160;flag.scale.set(ww,.3,1);
  flagGroup.scale.setScalar(Math.min(1,2.05/ww));
}

function build(d){
  if(cake){scene.remove(cake);disposeAll(cake)}
  owned.length=0;
  const g=new THREE.Group(),cfg=SIZES[d.n],R=cfg.R,H=cfg.H,seed=d.n*97+d.massa.id.length*13+d.rech.id.length*7;
  const sec=sectionTex(d,seed+1),side=frostSide(d,seed+2),top=frostTop(d,seed+3);
  const glossy=d.cob.id==='ga',frostC=new THREE.Color(d.cob.c);
  const secMat=new THREE.MeshStandardMaterial({map:sec.map,bumpMap:sec.bump,bumpScale:2.4,roughness:.8,side:THREE.DoubleSide});
  const sideMat=d.cob.side
    ?new THREE.MeshPhysicalMaterial({map:side.map,bumpMap:side.bump,bumpScale:1.7,roughness:glossy?.3:.62,clearcoat:glossy?.85:0,clearcoatRoughness:.22,sheen:glossy?0:.8,sheenRoughness:.5,sheenColor:frostC})
    :new THREE.MeshStandardMaterial({map:side.map,bumpMap:side.bump,bumpScale:2.4,roughness:.82});
  const topMat=new THREE.MeshPhysicalMaterial({map:top.map,bumpMap:top.bump,bumpScale:1.2,roughness:glossy?.28:.6,clearcoat:glossy?.85:0,sheen:glossy?0:.8,sheenRoughness:.5,sheenColor:frostC});

  /* prato / suporte */
  const Rp=R[0]+.38,plateMat=new THREE.MeshPhysicalMaterial({map:plateTex(),roughness:.32,clearcoat:.85,clearcoatRoughness:.15,side:THREE.DoubleSide});
  const prof=[[0,-.7],[.62,-.7],[.68,-.68],[.68,-.6],[.3,-.55],[.2,-.44],[.2,-.18],[.34,-.11],[Rp*.62,-.075],[Rp*.92,-.045],[Rp+.02,-.012],[Rp+.07,.03],[Rp+.03,.034],[Rp,.002],[0,0]].map(p=>new THREE.Vector2(p[0],p[1]));
  const plate=new THREE.Mesh(new THREE.LatheGeometry(prof,128),plateMat);plate.receiveShadow=true;plate.castShadow=true;g.add(plate);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(Rp+.05,.012,8,128),new THREE.MeshStandardMaterial({color:0xb98b4e,metalness:.7,roughness:.35}));rim.rotation.x=Math.PI/2;rim.position.y=.03;g.add(rim);

  /* andares */
  let y=0;const pearlM=new THREE.MeshPhysicalMaterial({color:frostC.clone().lerp(new THREE.Color(1,1,1),.25),roughness:.4,clearcoat:.3,sheen:.6,sheenColor:frostC});
  const dripM=new THREE.MeshPhysicalMaterial({color:d.cob.c,roughness:.25,clearcoat:.9});
  const r=mk(seed+9);
  R.forEach((rad,i)=>{
    const h=H[i];
    const cyl=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,h,128,1,false,TS,TL),[sideMat,topMat,topMat]);
    cyl.position.y=y+h/2;cyl.castShadow=cyl.receiveShadow=true;g.add(cyl);
    [TS,TS+TL].forEach(th=>{
      const dir=new THREE.Vector3(Math.sin(th),0,Math.cos(th)),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3().crossVectors(dir,Y);
      const pl=new THREE.Mesh(new THREE.PlaneGeometry(rad,h),secMat);
      pl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir,Y,Z));
      pl.position.copy(dir).multiplyScalar(rad/2);pl.position.y=y+h/2;pl.receiveShadow=true;g.add(pl);
    });
    if(d.cob.side){ /* pérolas no topo e na base de cada andar */
      const gap=.12,n=Math.floor(TL*rad/gap),pg=new THREE.SphereGeometry(.05,16,12);
      [[h-.03,rad-.025],[.045,rad+.006]].forEach(([yy,rr])=>{
        const im=new THREE.InstancedMesh(pg,pearlM,n),mt=new THREE.Matrix4();
        for(let k=0;k<n;k++){const th=TS+.08+(k+.5)/n*(TL-.16);mt.makeTranslation(Math.sin(th)*rr,y+yy,Math.cos(th)*rr);im.setMatrixAt(k,mt)}
        im.castShadow=true;g.add(im);
      });
    }
    if(glossy){ /* ganache escorrendo */
      const cnt=Math.round(rad*8);
      for(let k=0;k<cnt;k++){
        const th=TS+.12+r()*(TL-.24),len=.14+r()*r()*.55,w=.04+r()*.035;
        const dm=new THREE.Mesh(new THREE.CapsuleGeometry(.5,1,4,10),dripM);
        dm.scale.set(w,len/2,.03);dm.position.set(Math.sin(th)*(rad+.003),y+h-len/2-.015,Math.cos(th)*(rad+.003));dm.rotation.y=th;g.add(dm);
      }
    }
    y+=h;
  });
  const rt=R[R.length-1],topY=y;

  /* migalhas no prato, perto do corte */
  {const n=46,cm=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,5),new THREE.MeshStandardMaterial({color:d.massa.c,roughness:.9}),n),mt=new THREE.Matrix4(),q=new THREE.Quaternion();
   for(let i=0;i<n;i++){const th=(r()-.5)*(WEDGE*.95),rr=R[0]*(.35+r()*.9),s=.012+r()*.026;mt.compose(new THREE.Vector3(Math.sin(th)*rr,.014,Math.cos(th)*rr),q,new THREE.Vector3(s*1.2,s*.7,s));cm.setMatrixAt(i,mt)}
   g.add(cm)}

  /* topper de frutas */
  const top3=new THREE.Group();top3.position.y=topY;g.add(top3);
  const place=(o,ang,rho,lift,ry,tilt)=>{
    const w=new THREE.Group();w.position.set(Math.sin(ang)*rho*rt,lift,Math.cos(ang)*rho*rt);w.rotation.y=ry;o.rotation.z=tilt;w.add(o);
    w.traverse(m=>{if(m.isMesh)m.castShadow=true});top3.add(w);return w;
  };
  const A=Math.PI; /* costas do bolo (oposto ao corte) */
  place(strawberry(),A-.55,.52,.15,r()*6,-1.2);
  place(strawberry(),A+.45,.58,.14,r()*6,-1.3);
  place(strawberry(),A+1.35,.5,.13,r()*6,-1.25);
  place(strawberry(),A-1.45,.45,.14,r()*6,-1.1);
  place(blueberry(),A+.05,.62,.09,0,0);place(blueberry(),A-.95,.62,.09,0,0);place(blueberry(),A+.95,.66,.09,0,0);
  const rb=drupes(34,.1,.036,0xc7203f,.4,7);const rw=new THREE.Group();rw.add(rb);rw.position.set(Math.sin(A+.9)*rt*.28,.1,Math.cos(A+.9)*rt*.28);top3.add(rw);
  const bk=drupes(24,.1,.046,0x2a1230,.28,8);const bw=new THREE.Group();bw.add(bk);bw.position.set(Math.sin(A-.4)*rt*.3,.1,Math.cos(A-.4)*rt*.3);top3.add(bw);
  const ro=rosemary();ro.position.set(Math.sin(A-.2)*rt*.12-.1,.14,Math.cos(A-.2)*rt*.12);ro.rotation.set(0,A+.3,.15);ro.scale.setScalar(Math.min(1.2,rt*1.0));top3.add(ro);

  /* bandeirinha com a mensagem */
  flagGroup=new THREE.Group();flagGroup.position.set(0,.88,-rt*.18);
  const stick=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.95,8),new THREE.MeshStandardMaterial({color:0xc9a06a,roughness:.7}));stick.position.y=-.4;stick.castShadow=true;flagGroup.add(stick);
  flag=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.7,side:THREE.DoubleSide}));flag.castShadow=true;flagGroup.add(flag);
  top3.add(flagGroup);

  g.traverse(o=>{if(o.isMesh&&o!==plate)o.castShadow=o.castShadow||false});
  cake=g;scene.add(g);pop=.93;g.scale.setScalar(pop);
  setMsg(d.msg);

  /* enquadramento */
  const total=topY+1.25,fov=THREE.MathUtils.degToRad(camera.fov);
  dist=Math.max((total/2+.35)/Math.tan(fov/2)*1.16,(Rp+.2)/Math.tan(fov/2)/Math.max(camera.aspect,.8)*1.12);
  controls.target.set(0,total*.43-.2,0);
  controls.minDistance=dist*.62;controls.maxDistance=dist*1.5;
  if(!ready){camera.position.setFromSpherical(new THREE.Spherical(dist,1.28,.4)).add(controls.target);}
  cur=d;
}

function onUpd(){
  const d=window.__cakeState;if(!d||!scene)return;
  const k=[d.n,d.massa.id,d.rech.id,d.cob.id].join('|');
  if(k!==key){key=k;build(d)}else setMsg(d.msg);
}

/* ---------- init ---------- */
function init(){
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  }catch(e){document.dispatchEvent(new CustomEvent('cake3d:fail'));return}
  aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const cv=renderer.domElement;cv.className='cake-gl';cv.setAttribute('aria-label','Bolo em 3D, cortado ao meio; arraste para girar');cv.setAttribute('role','img');
  host.appendChild(cv);

  scene=new THREE.Scene();
  const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.75;
  camera=new THREE.PerspectiveCamera(30,1,.1,60);
  const sun=new THREE.DirectionalLight(0xfff0dd,2.3);sun.position.set(4.5,7,5.5);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:20});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=4;
  scene.add(sun);scene.add(new THREE.HemisphereLight(0xfff4e6,0xcfd6a8,.35));
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.ShadowMaterial({opacity:.22}));ground.rotation.x=-Math.PI/2;ground.position.y=-.7;ground.receiveShadow=true;scene.add(ground);

  controls=new OrbitControls(camera,cv);
  controls.enableDamping=true;controls.dampingFactor=.08;controls.enablePan=false;controls.enableZoom=false;
  controls.minPolarAngle=.35;controls.maxPolarAngle=1.62;controls.rotateSpeed=.8;
  cv.style.touchAction='pan-y';
  const hint=host.querySelector('.gl-hint');
  controls.addEventListener('start',()=>{interacting=true;if(hint)hint.classList.add('gone')});
  controls.addEventListener('end',()=>{interacting=false;idleAt=performance.now()+3500});

  const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(cur){const fov=THREE.MathUtils.degToRad(camera.fov);dist=Math.max(dist,(R0()+.2)/Math.tan(fov/2)/Math.max(camera.aspect,.8)*1.05)}};
  const R0=()=>cur?SIZES[cur.n].R[0]+.38:2;
  new ResizeObserver(size).observe(host);size();
  new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.01}).observe(host);

  onUpd();
  document.addEventListener('cakeupd',onUpd);
  document.fonts&&document.fonts.ready.then(()=>{if(cur)setMsg(cur.msg)});

  const t0=performance.now(),sph=new THREE.Spherical(),off=new THREE.Vector3();
  (function frame(now){
    requestAnimationFrame(frame);
    if(!vis||!host.classList.contains('is3d'))return;
    if(cake&&pop<1){pop=Math.min(1,pop+(1-pop)*.14+.002);cake.scale.setScalar(pop)}
    if(!interacting){
      off.copy(camera.position).sub(controls.target);sph.setFromVector3(off);let ch=false;
      if(Math.abs(sph.radius-dist)>.01){sph.radius+=(dist-sph.radius)*.08;ch=true}
      if(!reduce&&now>idleAt){let dl=.32+Math.sin((now-t0)/1000*.4)*.82-sph.theta;dl=Math.atan2(Math.sin(dl),Math.cos(dl));sph.theta+=dl*.025;ch=true}
      if(ch)camera.position.copy(controls.target).add(off.setFromSpherical(sph));
    }
    controls.update();renderer.render(scene,camera);
  })(performance.now());

  ready=true;
  window.cake3d={rebuild:()=>{key='';onUpd()}};
  document.dispatchEvent(new CustomEvent('cake3d:ready'));
}
init();
