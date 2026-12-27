import * as T from './three.js';
import {buildStudioEnv} from './studio-env.js';
import {parseF3B,decodeF3BMesh} from './f3b-loader.js';
import {createGlassMaterial} from './glass.js';
import {sectionKit} from './sections.js';
const V=T.Vector3, Q=T.Quaternion, PI=Math.PI,R=PI/180, clamp=T.MathUtils.clamp, $=id=>document.getElementById(id);
const legs=['FL','FR','HL','HR'],wp=o=>o.getWorldPosition(new V()),axis=(x,y,z)=>new V(x,y,z).normalize();
const origins={iso:[-.72,.32,.9],side:[0,.04,1],front:[-1,.04,0],top:[0,1,.0001]};
export async function build(s,sim,change,drag){
 const [rig,bytes]=await Promise.all([fetch('./assets/rig.json').then(r=>r.json()),fetch('./assets/assembly.bin').then(r=>r.arrayBuffer())]);
 const parsed=parseF3B(new Uint8Array(bytes)[0]===31?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():bytes);
 s.audit=rig.audit;
 const canvas=$('view'),gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 gl.setClearColor(0,0);gl.outputColorSpace=T.SRGBColorSpace;gl.toneMapping=T.NeutralToneMapping;gl.toneMappingExposure=.97;gl.localClippingEnabled=true;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(25,1,.002,12),orbit=new T.OrbitControls(cam,canvas);
 Object.assign(orbit,{minDistance:.055,maxDistance:4,rotateSpeed:.74,zoomSpeed:1.15,enableDamping:false});
 scene.environment=buildStudioEnv(T,gl);scene.environmentIntensity=.75;
 const sun=new T.DirectionalLight(0xfffbf5,1.93),rim=new T.DirectionalLight(0xc4efff,2.2),fill=new T.DirectionalLight(0xf9f6ff,.55);
 sun.position.set(-.55,1.3,.68);rim.position.set(.85,.73,-.83);fill.position.set(-.8,.12,-.75);
 scene.add(new T.HemisphereLight(0xfff9f1,0x99aebb,.47),sun,rim,fill);
 const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();o.position.set(x,y,z);p.add(o);return o};
 const mat=(color,metalness=.4,roughness=.3)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const mesh=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 const line=(p,points,color,opacity=1,overlay=false)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color,transparent:true,opacity,depthTest:!overlay,depthWrite:false,toneMapped:false}));p.add(l);l.renderOrder=overlay?10:-1;return l};
 const world=group(scene),base=group(world),front=group(base),rear=group(base),fskin=group(front,-.3003,-.1903),rskin=group(rear,-.3003,-.1903);
 const names={},bones=[],M={},entries=[],trunk=[],rest={},parts={},scope=[],pads=[],sensors=[],opaque=new Set();
 for(const [name,d] of Object.entries(rig.mats)){
  const m=d.glass?createGlassMaterial(d,name):new T.MeshStandardMaterial({color:d.c,metalness:d.m,roughness:d.r,emissive:d.e||0,emissiveIntensity:d.ei??1,transparent:d.tr,opacity:d.op??1,depthWrite:!d.tr});
  M[name]=m;m.name=name;
 }
 for(const b of rig.bones){
  const parent=b.p>0?bones[b.p]:/^(Head|Neck|F[LR])/.test(b.n)?fskin:rskin;
  const o=group(parent,...b.t);o.name=b.n;bones.push(o);names[b.n]=o;rest[b.n]=o.position.clone();
 }
 scene.updateMatrixWorld(true);
 const idOf=n=>/^[FH][LR]\./.test(n)?n.slice(0,2):/^Tail/.test(n)?'tail':/^(Head|Pinna|Gear|Lens|Neck)/.test(n)?'head':'spine';
 for(let i=0;i<rig.meshes.length;i++){
  const d=rig.meshes[i],b=bones[d.b],g=decodeF3BMesh(T,parsed,i),o=mesh(b,g,M[d.m]),id=idOf(b.name);
  o.name=b.name+' '+d.t;o.userData.id=id;
  if(o.material.transparent)o.renderOrder=3;
  const e={o,id,delta:new V(...d.e),delay:d.ad||(/^(ivory|white|smoke)$/.test(d.m)?0:.19),tag:d.t};
  entries.push(e);scope.push(o);opaque.add(o.material);
  if(id==='spine'){
   const off=wp(b),pos=g.attributes.position,nor=g.attributes.normal;
   trunk.push({g,off,pos,nor,xyz:pos.array.slice(),norm:nor.array.slice()});
   o.frustumCulled=false;
  }
 }
 const steel=mat(0xc5d6d5,.76),graphite=mat(0x303c45,.7),gold=mat(0xe8984f,.66),rubber=mat(0xe67355,.08,.67),sc=mat(0x176755,.2);
 const hub=group(base),cardan=group(hub),imu=group(hub,-.033,.014,0);
 const box=(p,x,y,z,m,...a)=>mesh(p,new T.BoxGeometry(x,y,z),m,...a);
 const cyl=(p,r,h,m,...a)=>mesh(p,new T.CylinderGeometry(r,r,h,36),m,...a);
 box(cardan,.018,.018,.018,graphite);
 for(const k of [-1,1]){
  cyl(cardan,.005,.010,steel,0,k*.014,0);
  cyl(cardan,.005,.010,steel,0,0,k*.014).rotation.x=PI/2;
  for(const along of [true,false]){
   const y=along?k*.014:0,z=along?0:k*.014,x=along?.011:-.011;
   const sleeve=cyl(cardan,.008,.008,gold,0,y,z);if(!along)sleeve.rotation.x=PI/2;
   box(cardan,.022,along?.008:.012,along?.012:.008,steel,x,y,z);
  }
  box(cardan,.007,.034,.034,graphite,k*.024,0,0);
  cyl(cardan,.009,.014,steel,k*.033,0,0).rotation.z=PI/2;
 }
 box(imu,.019,.0015,.024,sc);box(imu,.008,.003,.008,graphite,0,.002,0);
 for(let i=-2;i<3;i++)for(let j of [-1,1])box(imu,.0019,.0008,.0028,gold,i*.0032,.001,j*.009);
 const chains={};
 for(const id of legs){
  const a=names[id+'.1'],b=names[id+'.2'],c=names[id+'.3'],foot=names[id+'.4']||c;
  const tip=group(foot,-.017,-.013,0),paw=group(foot,-.016,-.009,0);
  const cell=(x,z)=>{for(let j=0;j<6;j++){const k=j*PI/3,u=box(paw,.0029,.009,.00084,rubber,x+.0023*Math.sin(k),-.006,z+.0023*Math.cos(k));u.rotation.y=k}};
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i+j)<=2)cell((i+.5*j)*.005,j*.00433);
  for(const y of [-.00075,-.01125])cyl(paw,.015,.0015,rubber,0,y,0);
  pads.push(paw);
  const A=b.position.clone(),B=c.position.clone();if(c!==foot)B.add(foot.position);
  chains[id]={a,b,c,foot,paw,tip,A,B,la:Math.hypot(A.x,A.y),lb:Math.hypot(B.x,B.y),a0:Math.atan2(A.x,-A.y),b0:Math.atan2(B.x,-B.y)};
  parts[id]=tip;
 }
 const tail=names.Tail,bob=mesh(names['Tail.link.06'],new T.SphereGeometry(.0095,24,16),graphite,.026,.007,0);
 const ring=mesh(bob,new T.TorusGeometry(.00947,.0007,8,22),gold);ring.rotation.y=PI/2;
 Object.assign(parts,{head:names.Head,tail:bob,front:group(front,-.078,.007,.033),rear:group(rear,.090,.01,.033),spine:hub,imu});
 for(const [id,o] of [['spine',hub],['tail',bob],...Array.from(legs,k=>[k,chains[k].paw])])o.traverse(x=>{if(x.isMesh){x.userData.id=id;scope.push(x);opaque.add(x.material)}});
 const padPlate=mat(0x475d64,.65,.29);for(const paw of pads)for(const o of paw.children)if(o.position.y>-.001)o.material=padPlate;
 opaque.add(padPlate);
 const originalPad=chains.FL.paw.children.slice(),cutaway=sectionKit(scene,base,chains.FL.paw,opaque);
 const stage=group(scene,0,-.191,0);
 const shadow=document.createElement('canvas');shadow.width=shadow.height=128;const ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);
 for(const [r,a] of [[0,1],[.25,.70],[.6,.27],[1,0]])grad.addColorStop(r,'rgba(255,255,255,'+a+')');
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const tx=new T.CanvasTexture(shadow);
 const blob=(w,h,a)=>{const o=mesh(stage,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0x03090e,map:tx,transparent:true,opacity:a,depthWrite:false,toneMapped:false}));o.rotation.x=-PI/2;o.position.y=.00045;o.renderOrder=-2;return o};
 blob(.76,.28,.88);for(const id of legs)chains[id].shade=blob(.106,.071,.9);
 const plate=group(stage);
 for(const r of [.328,.337,.404])line(plate,Array.from({length:181},(_,i)=>new V(r*Math.cos(i*PI/90),0,r*Math.sin(i*PI/90))),0x739da2,r===.328?.26:.12);
 const marks=[];for(let i=0;i<120;i++){let k=i*PI/60;for(const radius of [.337,i%10?.341:.350])marks.push(new V(Math.sin(k)*radius,0,Math.cos(k)*radius))}
 plate.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(marks),new T.LineBasicMaterial({color:0x659a9e,transparent:true,opacity:.34})));
 const bridge=box(stage,1.6,.032,.140,mat(0x293e43,.12,.71),0,-.016,0);for(let z of [-.063,.063])box(bridge,1.6,.001,.002,gold,0,.016,z);
 const wire=group(scene),points=[],proxies=[],links=[];
 const glow=new T.MeshBasicMaterial({color:0x6bfce5,transparent:true,opacity:.96,depthTest:false,toneMapped:false});
 const lineMat=new T.MeshBasicMaterial({color:0x29dfc1,transparent:true,opacity:.17,depthTest:false,depthWrite:false,wireframe:true});
 function joint(o){const s=mesh(wire,new T.SphereGeometry(.0042,10,8),glow);s.renderOrder=12;points.push([s,o]);}
 function link(...nodes){
  const l=line(wire,Array.from(nodes,wp),0x63ebdf,1,true);links.push([l,nodes]);
  for(const o of nodes)joint(o);
  for(let i=1;i<nodes.length;i++)proxies.push([mesh(wire,new T.CylinderGeometry(.011,.011,1,8,1,true),lineMat),nodes[i-1],nodes[i]]);
 }
 for(const id of legs){const {a,b,foot}=chains[id];link(id[0]==='F'?parts.front:parts.rear,a,b,foot)}
 link(parts.head,parts.front,hub,parts.rear,tail,bob);
 const ellipses=[];for(const [p,x,color] of [[front,-.083,0x51ead0],[rear,.089,0xf5b16c]]){
  const a=group(p,x,0,0);ellipses.push(a);
  for(let j=0;j<7;j++){const l=line(a,Array.from({length:49},(_,i)=>new V(Math.cos(i*PI/24),Math.sin(i*PI/24),0)),color,.54,true);if(j<6)l.rotation.x=j*PI/6;else l.rotation.y=PI/2}
 }
 const L=new T.ArrowHelper(axis(0,1,0),new V(),.12,0xffc560,.018,.010);
 L.traverse(o=>{if(o.material){o.material.depthTest=false;o.material.transparent=true;o.renderOrder=16}});scene.add(L);
 const fields={};
 for(const [k,target] of [['wrist',chains.FL.foot],['pin',cardan]]){
  const data=sim.fea[k],coords=[],colors=[],pin=k==='pin';
  for(const [x,y,z,m] of data.field){if(pin)coords.push((y-.5)*.010,(z-.5)*.010,.009+x*.010);else coords.push(.004-.018*x,.008*(y-.5),.012*(z-.5)+.012);
   colors.push(...new T.Color().setHSL(.67*(1-clamp(m/data.mpa,0,1)),.96,.56).toArray())}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const o=new T.Points(g,new T.PointsMaterial({size:.0028,vertexColors:true,transparent:true,opacity:.9,depthTest:false,depthWrite:false,toneMapped:false}));o.renderOrder=22;target.add(o);fields[pin?'spine':'wrist']=o;
 }
 const clip=new T.Plane(new V(0,0,-1),0),dirY=new V(0,1,0),ray=new T.Raycaster(),mouse=new T.Vector2();
 let w=0,h=0,active=null,outline,chosen,chosenId,lastCut=false,lastSkin='',lastMotion='',zoomBase=1;
 const worldPoint=id=>wp(parts[id]||hub);
 function project(p){const q=p.clone().project(cam),r=canvas.getBoundingClientRect();return {x:r.left+w*(1+q.x)/2,y:r.top+h*(1-q.y)/2}}
 function fit(key='iso'){
  const dir=axis(...origins[key]),right=new V().crossVectors(dirY,dir).normalize(),up=dir.clone().cross(right),aim=new V(0,-.02,0);
  const v=Math.tan(cam.fov*R/2),rX=v*cam.aspect*(s.cover?.925:.865),rY=v*(s.cover?.856:.689);
  const pts=[];let d=0;
  if(s.detail||s.field!=='none'){
   const pad=s.detail==='pad'||s.field==='wrist';aim.copy(wp(pad?chains.FL.paw:hub));
   d=(s.detail?(pad?.049:.126):(pad?.106:.16))/Math.min(1,cam.aspect);d/=2*v;
   dir.copy(s.detail?axis(-.42,pad?.48:.54,1):axis(-.34,.26,1));
   if(s.detail==='pad')aim.y-=.006;
  }else{
   for(const {o} of entries){const b=o.geometry.boundingSphere;pts.push([b.center.clone().applyMatrix4(o.matrixWorld),Math.min(b.radius,.052)])}
   for(let j=0;j<4;j++){
    d=0;let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(const [p,r] of pts){const q=p.clone().sub(aim),x=q.dot(right),y=q.dot(up),z=q.dot(dir);d=Math.max(d,z+Math.max((Math.abs(x)+r)/rX,(Math.abs(y)+r)/rY))}
    for(const [p,r] of pts){const q=p.clone().sub(aim),x=q.dot(right),y=q.dot(up),k=d/(d-q.dot(dir));x0=Math.min(x0,(x-r)*k);x1=Math.max(x1,(x+r)*k);y0=Math.min(y0,(y-r)*k);y1=Math.max(y1,(y+r)*k)}
    if(j<3)aim.addScaledVector(right,(x0+x1)*.49).addScaledVector(up,(y0+y1)*.49);
   }
   if(!s.cover)aim.addScaledVector(up,-Math.min(.048,d*v*.065));
   if(s.motion==='drop'){d=Math.max(d,1.73,1.51/cam.aspect);aim.y=.015}
  }
  orbit.target.copy(aim);cam.position.copy(aim).addScaledVector(dir,Math.min(4,d));cam.updateMatrixWorld();orbit.update();zoomBase=d;s.view=key;
 }
 function resize(){
  const r=canvas.getBoundingClientRect();w=r.width;h=r.height;if(!w||!h)return;
  gl.setPixelRatio(Math.min(window.devicePixelRatio||1,2));gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();update();fit(s.view||'iso');render();
 }
 function skin(){
  const key=s.pitch+' '+s.bend;if(key===lastSkin)return;lastSkin=key;
  const p=new V(),q=front.quaternion;
  for(const {g,off,pos,nor,xyz,norm} of trunk){
   for(let i=0;i<xyz.length;i+=3){
    const x=xyz[i]+off.x,u=clamp(.5-x/.106,0,1),f=u*u*(3-2*u);
    p.fromArray(xyz,i).add(off).applyQuaternion(q).sub(off);
    for(let j=0;j<3;j++)pos.array[i+j]=xyz[i+j]+(p.getComponent(j)-xyz[i+j])*f;
    p.fromArray(norm,i).applyQuaternion(q);for(let j=0;j<3;j++)nor.array[i+j]=norm[i+j]+(p.getComponent(j)-norm[i+j])*f;
   }
   pos.needsUpdate=nor.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();
  }
 }
 function update(){
  world.rotation.set(...s.rot);world.position.fromArray(s.pos);base.quaternion.fromArray(s.quat);base.position.y=s.lift;
  front.rotation.set(0,s.bend*R,s.pitch*R,'ZYX');cardan.rotation.z=s.pitch*R;skin();
  tail.rotation.set(0,s.tail*R,s.tailPitch*R,'ZYX');bob.scale.setScalar(Math.cbrt(s.tail_g/80));
  for(const id of legs){
   const {a,b,c,foot,paw}=chains[id],[abd,hip,knee]=s.legs[id];
   a.rotation.set(-abd,0,hip,'XYZ');b.rotation.z=knee;
   foot.rotation.z=-hip-knee;foot.rotation.x=abd;
   paw.scale.y=Math.max(.13,(s.pad-s.compression)/12);
  }
  bridge.visible=s.motion==='beam';plate.visible=!s.cover&&!bridge.visible;stage.visible=s.lift<.22&&s.field==='none'&&!s.detail;
  for(const e of entries){
   e.o.visible=!s.detail&&s.field==='none'||s.field==='wrist'&&e.id==='FL'&&!s.detail&&!/paw_palm/.test(e.tag);
   e.o.position.copy(e.delta).multiplyScalar(clamp((s.explode/100-e.delay)/(1-e.delay),0,1));
  }
  for(const [i,p] of pads.entries())p.visible=s.field==='none'&&!s.detail||i===0&&(s.detail==='pad'||s.field==='wrist');
  hub.visible=!s.detail&&s.field!=='wrist';bob.visible=!s.detail&&s.field==='none';
  for(const child of originalPad)child.visible=s.detail!=='pad';
  fields.spine.visible=s.field==='spine';fields.wrist.visible=s.field==='wrist';
  base.updateMatrixWorld(true);
  for(const id of legs){const {shade,paw}=chains[id],v=wp(paw);shade.position.set(v.x,.00055,v.z);shade.material.opacity=clamp(.93-14*Math.abs(v.y+.18),0,.94)}
  const cutting=s.mode==='section';if(cutting!==lastCut){for(const m of opaque){m.clippingPlanes=cutting?[clip]:null;m.needsUpdate=true}lastCut=cutting}
  if(cutting){
   const norm={X:new V(1,0,0),Y:new V(0,0,-1),Z:new V(0,-1,0)}[s.axis];
   const p=s.detail==='pad'?chains.FL.paw.localToWorld(new V(0,-.006,0)):wp(hub);
   clip.setFromNormalAndCoplanarPoint(norm,p);clip.constant+=s.slice/100*(s.detail==='pad'?.025:s.detail?.05:{X:.37,Y:.17,Z:.24}[s.axis]);
  }
  cutaway(cutting?s.detail:'',clip,s.detail==='pad'?chains.FL.paw.localToWorld(new V(0,-.006,0)):wp(hub));
  wire.visible=s.avatar;L.visible=s.avatar&&s.L>0;
  if(L.visible){L.position.copy(wp(hub));L.setDirection(axis(-s.lv[0],s.lv[2],s.lv[1]));L.setLength(.06+.1*clamp(s.L/1e-4,0,1),.013,.007)}
  for(const [i,el] of ellipses.entries()){el.visible=s.avatar;const radius=.063*Math.sqrt(s.inertia[i]/.014);el.scale.set(.13,radius,radius)}
  if(s.avatar){
   for(const [m,o] of points)m.position.copy(wp(o));
   for(const [l,nodes] of links){const attr=l.geometry.attributes.position;nodes.forEach((o,i)=>wp(o).toArray(attr.array,3*i));attr.needsUpdate=true;l.frustumCulled=false}
   for(const [m,a,b]of proxies){const A=wp(a),B=wp(b);m.visible=s.proxies;m.position.lerpVectors(A,B,.5);m.scale.y=A.distanceTo(B);m.quaternion.setFromUnitVectors(dirY,B.sub(A).normalize())}
  }
  if(!s.selected||s.detail||s.field!=='none'){if(outline)outline.visible=false;chosen=null}
  else if(!chosen||chosenId!==s.selected){
   const panel=s.selected==='front'?'back_plate_0':s.selected==='rear'?'back_plate_4':null;
   const item=(panel&&entries.find(e=>e.tag===panel&&e.o.material===M.ivory)?.o)||scope.find(o=>o.userData.id===s.selected&&o.material===M.ivory)||scope.find(o=>o.userData.id===s.selected);
   if(item)select(item);
  }
 }
 function select(o){
  if(outline){outline.removeFromParent();outline.geometry.dispose();outline.material.dispose()}
  outline=new T.LineSegments(new T.EdgesGeometry(o.geometry,42),new T.LineBasicMaterial({color:0x53ffdd,transparent:true,opacity:.9,depthTest:false,toneMapped:false}));
  outline.renderOrder=18;o.add(outline);chosen=o;chosenId=s.selected;
 }
 function render(){
  if(!w||!h)return;
  gl.render(scene,cam);
  const r=canvas.getBoundingClientRect(),box=$('tag'),show=chosen&&s.selected&&chosen.visible;
  $('leader').style.visibility=show?'visible':'hidden';box.textContent=show?s.labels[s.selected]:'';
  if(show){
   const xy=project(chosen.localToWorld(chosen.geometry.boundingSphere.center.clone())),x=xy.x-r.left,y=xy.y-r.top;
   const dx=x>w*.64?-1:1,tx=clamp(x+dx*90,58,w-58),ty=clamp(y-62,26,h-26);
   $('path').setAttribute('d','M'+x+' '+y+'L'+(tx-dx*45)+' '+ty+'H'+tx);$('pin').setAttribute('cx',x);$('pin').setAttribute('cy',y);
   box.style.left=tx-box.offsetWidth/2+'px';box.style.top=ty-box.offsetHeight/2+'px';
  }
  const c=$('axes').getContext('2d');c.clearRect(0,0,144,138);c.font='bold 19px monospace';c.textAlign='center';c.textBaseline='middle';c.lineWidth=2;
  for(const [k,v,color] of [['X',new V(-1,0,0),'#e39c82'],['Y',new V(0,0,1),'#59d7bb'],['Z',new V(0,1,0),'#87c9ec']]){
   v.applyQuaternion(cam.quaternion.clone().invert());c.strokeStyle=c.fillStyle=color;c.beginPath();c.moveTo(72,69);c.lineTo(72+v.x*39,69-v.y*39);c.stroke();c.fillText(k,72+v.x*54,69-v.y*54)
  }
  const px=h/(2*Math.tan(cam.fov*R/2)*cam.position.distanceTo(orbit.target)*1000),mm=[1,2,5,10,20,50,100,200,500].findLast(a=>px*a<86)||1;
  $('bar').style.width=px*mm+'px';$('bar').textContent=mm+' mm';
 }
 function cast(ev){
  const r=canvas.getBoundingClientRect();mouse.set((ev.clientX-r.left)/w*2-1,1-(ev.clientY-r.top)/h*2);ray.setFromCamera(mouse,cam);
 }
 function resolve(ev){
  cast(ev);return ray.intersectObjects(scope,false).find(h=>h.object.visible&&h.object.parent.visible&&(s.mode!=='section'||clip.distanceToPoint(h.point)>=0));
 }
 function solve(id,target){
  const {a,A,B,la,lb,a0,b0}=chains[id],u=a.parent.worldToLocal(target.clone()).sub(a.position);
  const abd=clamp(Math.atan2(u.z,-u.y)-Math.atan2(A.z+B.z,Math.hypot(u.y,u.z)),-.54,.54);
  u.applyAxisAngle(new V(1,0,0),abd);
  const x=clamp(u.x,-.12,.12),y=Math.min(-.047,u.y);
  const beta=(id[0]==='F'?-1:1)*Math.acos(clamp((x*x+y*y-la*la-lb*lb)/(2*la*lb),-.87,.9999));
  const alpha=Math.atan2(x,-y)-Math.atan2(lb*Math.sin(beta),la+lb*Math.cos(beta));
  s.legs[id]=[abd,clamp(alpha-a0,-1.46,1.46),clamp(beta-b0+a0,-2.79,2.79)];
 }
 function noCross(){
  base.updateMatrixWorld(true);
  for(let i=0;i<legs.length;i++)for(let j=i+1;j<legs.length;j++){
   const p=chains[legs[i]],q=chains[legs[j]];
   if(wp(p.tip).distanceTo(wp(q.tip))<.047)return false;
   for(const a of [p.a,p.b,p.foot])for(const b of [q.a,q.b,q.foot])if(wp(a).distanceTo(wp(b))<.030)return false;
  }
  return true;
 }
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('pointerdown',ev=>{
  if(!['body','part'].includes(s.mode))return;
  const hit=resolve(ev);if(!hit&&s.mode==='part')return;
  ev.stopImmediatePropagation();canvas.setPointerCapture(ev.pointerId);
  let id=hit?.object.userData.id;
  if(s.mode==='part'){
   if(id==='spine')id=base.worldToLocal(hit.point.clone()).x<0?'front':'rear';
   s.selected=id;s.motion='idle';s.playing=false;select(hit.object);
  }
  const p=legs.includes(id)?wp(chains[id].foot):wp(hub),plane=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new V()),p);
  active={id,x:ev.clientX,y:ev.clientY,p,plane,at:ray.ray.intersectPlane(plane,new V()),button:ev.button,body:s.mode==='body'};
  change();
 },true);
 canvas.addEventListener('pointermove',ev=>{
  if(!active)return;
  const a=active,dx=ev.clientX-a.x,dy=ev.clientY-a.y;cast(ev);
  if(a.body){
   if(a.button===2||ev.shiftKey){const v=new V(dx,-dy,0).applyQuaternion(cam.quaternion).multiplyScalar(cam.position.distanceTo(orbit.target)*.45/h);s.pos=Array.from(v.add(new V(...s.pos)).toArray(),x=>clamp(x,-.7,.7))}
   else if(ev.altKey||ev.ctrlKey||a.button===1)s.rot[2]+=dx*.012;
   else{s.rot[1]+=dx*.012;s.rot[0]+=dy*.012}
  }else if(legs.includes(a.id)){
   const prev=s.legs[a.id],q=ray.ray.intersectPlane(a.plane,new V());if(!q)return;
   const diff=q.sub(a.at);if(ev.shiftKey)diff.set(0,0,diff.x);solve(a.id,a.p.clone().add(diff));update();
   if(!noCross()){s.legs[a.id]=prev;s.clash=true}else s.clash=false;
  }else if(a.id==='tail'){s.tail=clamp(s.tail-dx*.5,-62,62);s.tailPitch=clamp(s.tailPitch-dy*.48,-60,60)}
  else{const sign=a.id==='rear'?-1:1;drag(sign*dy*.38,sign*dx*.38)}
  a.x=ev.clientX;a.y=ev.clientY;change();
 });
 for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,()=>{active=null});
 canvas.addEventListener('wheel',ev=>{
  if(s.mode!=='body')return;ev.stopImmediatePropagation();ev.preventDefault();const p=new V(...s.pos).addScaledVector(cam.getWorldDirection(new V()),ev.deltaY*.0003);s.pos=p.clampScalar(-.7,.7).toArray();change();
 },{capture:true,passive:false});
 orbit.addEventListener('change',()=>{if(!active)render()});
 return {resize,fit,render,update,projectPart:id=>project(worldPoint(id)),get tris(){return gl.info.render.triangles}};
}


