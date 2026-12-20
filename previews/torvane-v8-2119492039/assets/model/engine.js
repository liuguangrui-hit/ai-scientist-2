import * as T from '../vendor/three.module.js';
import {buildHead} from './head.js';
import {buildCrank} from './crank.js';
export const PI=Math.PI, TAU=2*PI, cycle=4*PI, rad=PI/180;
export const order=[1,8,4,3,6,5,7,2];
export const wrap=(x,p=cycle)=>((x%p)+p)%p;
export const travel=a=>189.5-44.5*Math.cos(a)-Math.sqrt(145**2-(44.5*Math.sin(a))**2);
export function state(a) {
  const p=wrap(a), k=Math.floor(p/PI), s=travel(p), v=1+9.2*s/89;
  const pressure=[50/(1+9.2*travel(Math.max(0,p-.05))/89)**1.25,1.1+.11*Math.sin(p)**2,.94-.065*Math.sin(p)**2,.94*(10.2/v)**1.32][k];
  return {p,k,s,v,pressure,ex:k===1?Math.sin(p)**2:0,inlet:k===2?Math.sin(p)**2:0};
}
const mat=(name,color,metalness=.6,roughness=.32,extra={})=>new T.MeshStandardMaterial({name,color,roughness,metalness,...extra});
const add=(parent,obj,name,x=0,y=0,z=0)=>{obj.name=name; obj.position.set(x,y,z); parent.add(obj);return obj};
const part=(p,n,g,m,...xyz)=>add(p,new T.Mesh(g,m),n,...xyz);
const group=(p,...a)=>add(p,new T.Group(),...a);
const box=(p,n,x,y,z,w,h,d,m)=>part(p,n,new T.BoxGeometry(w,h,d),m,x,y,z);
function disk(p,n,r,t,z,m,segments=80) {
  return part(p,n,new T.CylinderGeometry(r,r,t,segments).rotateX(PI/2),m,0,0,z);
}
function rim(p,n,r,t,z,m,seg=80) {
  return part(p,n,new T.TorusGeometry(r,t,8,seg),m,0,0,z);
}
// Successive axial stations on a helical pitch cylinder. Teeth taper from root to land.
function gear(N,m,t,bore,hand) {
  const R=N*m/2, ring=[], vertices=[], idx=[];
  const stations=[[-.50,-1.16],[-.343,-1.16],[-.294,-.86],[-.25,0],[-.154,1],[.154,1],[.25,0],[.294,-.86],[.343,-1.16]];
  for(let k=0;k<N;k++)for(const [u,y] of stations)ring.push([(k+u)*TAU/N,R+m*y]);
  const n=ring.length;
  for(const [z,depth,b] of [[-t/2,0,true],[-t/2,.48,false],[-t/2+.58,0,false],[t/2-.58,0,false],[t/2,.48,false],[t/2,0,true]]) {
    for(const [a,r] of ring) {
      const w=a+(b?0:hand*z*.235/R),radius=b?bore/Math.cos(w-Math.round(3*w/PI)*PI/3):r-depth;
      vertices.push(radius*Math.cos(w),radius*Math.sin(w),z);
    }
  }
  for(let i=0;i<6;i++) for(let j=0;j<n;j++) {
    const a=i*n+j,b=i*n+(j+1)%n,c=((i+1)%6)*n+j,d=((i+1)%6)*n+(j+1)%n;
    idx.push(a,c,b,b,c,d);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);
  const flat=g.toNonIndexed();flat.computeVertexNormals();return flat;
}
function sleeve(ri,ro,len,arc=TAU,start=0) {
  const s=new T.Shape();s.absarc(0,0,ro,start,start+arc,false);
  if(arc<TAU-.00001) {s.absarc(0,0,ri,start+arc,start,true);s.closePath()}
  else {const h=new T.Path();h.absarc(0,0,ri,0,TAU,true);s.holes.push(h)}
  return new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:false,curveSegments:48}).translate(0,0,-len/2).rotateX(-PI/2);
}
function timing(parent,M){
  const train=group(parent,'01 • Timing drive'), crank=group(train,'Crank gear · 24 T');
  const m=2.6,dx=97,dy=Math.sqrt((48*m)**2-dx**2);
  const main=gear(72,m,22,10,1),pinion=gear(24,m,22,18,-1);
  const wheels=[];
  part(crank,'Helical pinion • m 2.6',pinion,M.iron,0,0,276);
  disk(crank,'Extension',18,60,286,M.iron);
  disk(crank,'Damper • back',71,9,298,M.iron);
  disk(crank,'Elastomer',68,5,304,M.rubber);
  disk(crank,'Damper • face',70,8,310,M.black);
  rim(crank,'Machined lip',69.5,.6,314,M.iron);
  disk(crank,'Shaft collar',21,9,317,M.chrome);
  part(crank,'Splined nose',gear(20,1.92,28,4,0),M.silver,0,0,333);
  disk(crank,'Tapped centre',3.8,2,343,M.black);
  for(let k=0;k<6;k++) {
    const a=TAU*k/6,b=group(crank,'Damper bolt '+(1+k),43*Math.cos(a),43*Math.sin(a),314);
    disk(b,'Washer',6,1,0,M.iron,24);
    disk(b,'Hex head',5.1,4,1.8,M.steel,6);
  }
  for(const sign of [1,-1]) {
    const x=-sign*dx,y=dy, high=304/Math.SQRT2;
    const idler=group(train,'Intermediate · 72 / 36 '+sign,x,y,0);
    const top=group(train,'Cam sprocket · 24 '+sign,-sign*high,high,0);
    const base=Math.atan2(y,x);
    const offset=base+PI+(PI-(-base*24))/72;
    part(idler,'Helical driven wheel · 72 T',main,M.black,0,0,276);
    disk(idler,'Jackshaft',9.8,39,256,M.iron,36);
    disk(idler,'Inset cap',7,2,276,M.black,6);
    const a1=26.7,a2=17.8;
    for(const [g,r,N] of [[idler,a1,36],[top,a2,24]]) {
      part(g,'Synchronous pulley '+N,gear(N,r*2/N,10,6,0),M.iron,0,0,256);
      disk(g,'Retaining flange',r+1.9,1.4,262,M.black,96);
      disk(g,'Key',7,9,262,M.steel,6);
    }
    disk(top,'Cam nose',6,10,253,M.iron,36);
    // Common external tangents at the pitch radii, plus the pulley arcs.
    const belt=group(train,'Secondary drive • 36 to 24',x,y,256);
    const u=-sign*high-x,v=high-y,d=Math.hypot(u,v),alpha=Math.acos((a1-a2)/d);
    belt.rotation.z=Math.atan2(v,u);
    const shape=new T.Shape();
    function trace(path,inset){
      path.absarc(0,0,a1+inset,alpha,TAU-alpha,false);
      path.absarc(d,0,a2+inset,-alpha,alpha,false);
      path.closePath();
    }
    trace(shape,3.6);const h=new T.Path();trace(h,1.3);shape.holes.push(h);
    part(belt,'Timing belt',new T.ExtrudeGeometry(shape,{depth:9,bevelEnabled:false,curveSegments:36}),M.rubber,0,0,-4.5);
    wheels.push({idler,top,belt,offset});
  }
  return (angle,e,solo)=>{
    train.visible=!solo;
    crank.rotation.z=angle;
    crank.position.z=e*155;
    for(const {idler,top,belt,offset} of wheels) {
      idler.rotation.z=offset-angle/3; top.rotation.z=-angle/2;
      idler.position.z=e*93; belt.position.z=256+e*45; top.position.z=e*45;
    }
  };
}
function sump(parent,M) {
  const frame=group(parent,'02 • Sump & main girdle');
  box(frame,'Oil reservoir',0,-109,0,182,35,452,M.black);
  box(frame,'Pan seam',0,-91,0,191,5,462,M.rubber);
  box(frame,'Deck flange',0,-86,0,195,6,464,M.iron);
  for(const s of [1,-1]){
    box(frame,'Longitudinal rail',s*86,-59,0,13,48,450,M.black);
    for(let j=0;j<9;j++)part(frame,'M8 pan fastener',new T.CylinderGeometry(4,4,5,6),M.steel,s*91,-95,54*(j-4));
  }
  for(const z of [-226,-113,0,113,226]){
    const support=group(frame,'Main bearing saddle',0,0,z);
    const shape=new T.Shape();shape.moveTo(-90,-82);shape.lineTo(90,-82);shape.lineTo(90,-38);shape.lineTo(35,0);shape.absarc(0,0,35,0,PI,false);shape.lineTo(-90,-38);shape.closePath();
    const hole=new T.Path();hole.absarc(0,0,24,0,TAU,true);shape.holes.push(hole);
    part(support,'Bearing web',new T.ExtrudeGeometry(shape,{depth:14,bevelEnabled:true,bevelSize:1.1,bevelThickness:1.1,bevelSegments:2}),M.iron,0,0,-7);
    part(support,'Main bearing shell',sleeve(22.67,23.97,15.8).rotateX(PI/2),M.steel);
    for(const b of [-1,1]){
      box(support,'Rib',b*49,-54,0,7,60,19,M.black);
      // Outboard crankcase uprights carry the bottom rails of each inclined bank.
      box(support,'Crankcase upright',b*88,-7,0,16,65,12,M.iron);
      box(support,'Saddle flange',b*92,19,0,24,9,18,M.black);
      part(support,'Cap screw',new T.CylinderGeometry(4.2,4.2,6,6),M.steel,b*101,26,0);
    }
  }
  for(const b of [-1,1]){
    box(frame,'Crankcase rim',b*92,20,0,16,8,465,M.black);
    const mount=group(frame,'Timing spindle bracket',b*97,Math.sqrt((48*2.6)**2-97**2),226);
    box(mount,'Front support',0,-30,0,13,62,14,M.iron);
    part(mount,'Jackshaft housing',sleeve(10,17,20).rotateX(PI/2),M.iron,0,0,1);
    disk(mount,'Spindle boss',9.9,19,1,M.steel,36);
  }
  for(let j=-3;j<=3;j++)box(frame,'Longitudinal fin',19*j,-128,0,6,4,415,M.iron);
  return frame;
}
export function buildEngine(){
  const M={
    black:mat('Black oxide',0x15151e,.81,.37),iron:mat('Gunmetal',0x262730,.76,.31),steel:mat('Lathed stainless',0x92929f,.72,.29),
    silver:mat('Satin aluminium',0xc7c7d6,.42,.46),chrome:mat('Polished nickel',0xdedee5,.81,.20),white:mat('Porcelain',0xfffcf4,.07,.25),
    gold:mat('Bronze',0xb88c52,.72,.33),rubber:mat('Graphite rubber',0x17171d,.15,.66),green:mat('Jade',0x1fcd8b,.15,.33),
    glass:new T.MeshPhysicalMaterial({name:'Bore glass',color:0xdce4ff,metalness:.04,roughness:.12,transparent:true,opacity:.135,depthWrite:false,side:T.DoubleSide,transmission:.38,ior:1.47,thickness:2.2}),
    accent:new T.MeshBasicMaterial({name:'Direction • jade',color:0x11cd86,transparent:true,opacity:.78,depthWrite:true}),
    shell:mat('Cast liner',0x50515c,.57,.43)
  };
  const engine=new T.Group();engine.name='Torvane T8 • 90° cross-plane V8';
  const timingUpdate=timing(engine,M),frame=sump(engine,M);
  const cylinders=[],heads=[],blocks=[];
  const shell=sleeve(51,55.5,130), glass=sleeve(51,53,130),fill=new T.CylinderGeometry(50.8,50.8,1,56);
  const arrow=group(engine,'Presentation • angular direction',0,0,320);
  for(const start of [0,PI]) {
    part(arrow,'Arc',new T.TorusGeometry(85,3.2,8,56,2.13),M.accent).rotation.z=start;
    const a=start+2.17;
    part(arrow,'Head',new T.ConeGeometry(10,20,16),M.accent,85*Math.cos(a),85*Math.sin(a),0).rotation.z=a;
  }
  for(const sign of [1,-1]) {
    const bank=group(engine,sign===1?'03 • Odd bank':'04 • Even bank');bank.rotation.z=sign*PI/4;
    const list=[],block=group(bank,'Block • upper rails');
    blocks.push(block);
    // Web plates stop at the bore radius, leaving the liner inspection windows open.
    for(let i=0;i<5;i++){
      const z=226-i*113+12*sign;
      box(block,'Deck web '+i,0,205,z,116,12,9,M.black);
      for(const dir of [-1,1]){
        box(block,'Water jacket rib',dir*49,145,z,13,125,9,M.iron);
        box(block,'Gusset',dir*41,85,z,16,26,9,M.black).rotation.z=-dir*.41;
        if(dir===sign)box(block,'Valley stiffener',dir*40,146,z,27,123,8,M.black);
      }
    }
    for(const dir of [-1,1]){
      box(block,'Upper stringer',dir*55,205,sign*12,7.2,12,459,M.black);
      box(block,'Lower stringer',dir*54,84,sign*12,7,7,459,M.black);
    }
    const cut=sleeve(51,55.5,130,1.03*PI,sign===1?-PI*.52:PI*.485);
    for(let i=0;i<4;i++){
      const id=2*i+(sign===1?1:2),z=-169.5+113*i+12*sign,fire=order.indexOf(id)*PI/2;
      const root=group(bank,'Cylinder '+id,0,0,z);root.userData.cylinder=id;
      const liner=part(root,'Crystal liner',glass,M.glass,0,145.5,0);
      const jacket=part(root,'Barrel • solid',shell,M.shell,0,145.5,0);
      const window=part(root,'Barrel • section',cut,M.iron,0,145.5,0);
      for(const [h,t] of [[82,2.4],[208,2.4]])rim(root,'Liner seat',53.6,t,0,M.black,60).rotateX(PI/2).position.y=h;
      const gas=part(root,'Working fluid',fill,mat('Charge '+id,0x99baff,.03,.5,{transparent:true,depthWrite:false,opacity:.25}),0,180,0);
      const vector=group(root,'Presentation • stroke',-sign*72,145,8);
      part(vector,'Stem',new T.CylinderGeometry(3.3,3.3,34,12),M.accent);
      part(vector,'Tip',new T.ConeGeometry(8.4,17,16),M.accent,0,24,0);
      const c={id,sign,fire,z,root,liner,jacket,window,vector,gas};cylinders.push(c);list.push(c);
    }
    heads.push({bank,run:buildHead(bank,list,M,sign),sign});
  }
  cylinders.sort((a,b)=>a.id-b.id);
  const crank=buildCrank(engine,cylinders,M);
  engine.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=!o.material.transparent}});
  function update(angle,{solo=0,e=0,section='glass',arrows=true,charge=true,refract=true}={}){
    frame.position.y=-110*e;frame.visible=!solo;arrow.visible=arrows&&!solo;arrow.position.z=320+155*e;
    arrow.rotation.z=angle;
    M.glass.opacity=refract?.135:.038;M.glass.roughness=refract?.12:.5;
    if(Boolean(M.glass.transmission)!==refract){M.glass.transmission=refract?.38:0;M.glass.needsUpdate=true}
    for(const block of blocks){block.visible=!solo;block.position.y=e*42}
    for(const c of cylinders){
      const {root,id,fire,sign,z,vector,gas,liner,jacket,window}=c;
      root.visible=!solo||id===solo;
      root.position.set(0,42*e,z+(z-sign*12)*e*.85);
      const {p,k,s}=state(angle-fire);
      vector.visible=arrows;vector.rotation.z=Math.sin(p)<0?0:PI; vector.position.y=153-s*.32;
      liner.visible=section==='glass';jacket.visible=section==='solid';window.visible=section==='section';
      for(const shell of [liner,jacket,window])shell.position.y=145.5+e*25;
      gas.visible=charge&&e<.03&&section!=='solid';
      gas.scale.y=7+s;gas.position.y=211-(7+s)*.5;
      gas.material.color.setHex([0xff8036,0x85858d,0x639ff9,0x7885a5][k]);
      gas.material.opacity=[.15+.64*Math.exp(-p*3),.065,.25,.21][k];
    }
    for(const h of heads){h.bank.visible=!solo||h.sign===cylinders[solo-1].sign;h.run(angle,e)}
    timingUpdate(angle,e,solo);crank(angle,e,solo);
    engine.updateMatrixWorld(true);
  }
  update(0);
  return {engine,cylinders,M,update};
}
