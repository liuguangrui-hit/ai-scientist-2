import * as T from './three.js'
import {support,pelvicFinish} from './brace.js'
import {leafPath,pose,skinID,V,rad} from './motion.js'
import {anatomy} from './anatomy.js'
const $=q=>document.querySelector(q),clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),mat=(color,metalness=.18)=>new T.MeshStandardMaterial({color,metalness,roughness:.51,side:T.DoubleSide}),X=V(1),Y=V(0,1),Z=V(0,0,1),rot=a=>new T.Quaternion().setFromAxisAngle(X,a*rad)
export async function stage(s,sim,send){
 const canvas=$('#stage'),r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene(),world=new T.Group(),cam=new T.PerspectiveCamera(30,1,.01,100)
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.ACESFilmicToneMapping;r.localClippingEnabled=true
 scene.add(world,new T.HemisphereLight(0xe3f5ff,0xc3a285,1.44))
 for(let [x,y,z,c] of [[3,4,2,0xffefd5],[-4,2,-1,0xb7dbff],[1,1,-4,0x70dcd6]]){let l=new T.DirectionalLight(c,2.1);l.position.set(x,y,z);scene.add(l)}
 const bodies=await anatomy(T),parts=[...bodies],anim=[],plane=new T.Plane(),aux=new T.Group(),crate=new T.Group(),detail=new T.Scene()
 world.add(aux,crate)
 const unit=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,12,8),cyl=new T.CylinderGeometry(1,1,1,10),dark=mat(0x283a40,.46),gold=mat(0xc48647),green=mat(0x52d8bd,.54),silver=mat(0xbfcac3,.75),aqua=new T.MeshBasicMaterial({color:0x3ddaba}),yellow=new T.MeshBasicMaterial({color:0xffc364}),cap=new T.MeshBasicMaterial({color:0xa0ffeb,transparent:true,opacity:.14,wireframe:true})
 function shape(g,m,p,w,h,d,parent=aux){let o=new T.Mesh(g,m);o.position.copy(p);o.scale.set(w,h,d);parent.add(o);return o}
 const link=(p,t,w,m,d=0)=>{let o=shape(d?unit:cyl,m,p.clone().lerp(t,.5),w,p.distanceTo(t),d||w);o.quaternion.setFromUnitVectors(Y,t.clone().sub(p).normalize());return o}
 const ball=(p,m,size=.013)=>shape(sphere,m,p,size,size,size)
 const line=(pts,color,parent=aux)=>{let o=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,transparent:true,opacity:.73}));parent.add(o);return o}
 let floor=shape(new T.CylinderGeometry(.71,.72,.022,96),mat(0x142627,.57),V(0,-.018),1,1,1,world)
 for(let rr of [.345,.57,.704])line(Array.from({length:97},(_,i)=>V(rr*Math.cos(i*Math.PI/48),.012,rr*Math.sin(i*Math.PI/48))),rr>.7?0x4e9289:0x355456,floor)
 for(let i=0;i<72;i++)line([.696,i%6?.681:.659].map(t=>V(t*Math.cos(i*Math.PI/36),.012,t*Math.sin(i*Math.PI/36))),0x54766c,floor)
 const body=shape(unit,gold,V(),.22,.184,.12,crate)
 body.userData={id:'load',name:'提举箱',region:'hand'};parts.push(body)
 for(let i of [-1,1]){
  shape(unit,dark,V(i*.072,0,0),.011,.188,.124,crate)
  for(let j of [-1,1]){
   shape(unit,dark,V(i*.114,.122,j*.036),.017,.12,.014,crate)
   shape(unit,dark,V(0,.085*i,.061*j),.224,.009,.005,crate)
  }
  shape(unit,silver,V(i*.123,.175,0),.025,.021,.087,crate)
 }
 for(let o of bodies){
  world.add(o);o.frustumCulled=false
  const g=o.geometry,u=o.userData
  o.material=o.material.clone();o.material.side=T.DoubleSide
  if(!g.attributes.normal)g.computeVertexNormals()
  g.computeBoundingBox()
  const pos=g.attributes.position,nor=g.attributes.normal,orig=pos.array.slice(),norm=nor.array.slice(),groups=new Map(),fixed=u.layer==='bone'?skinID(...g.boundingBox.getCenter(V()),u,true):null
  for(let j=0;j<orig.length;j+=3){
   let [a,b,w]=fixed||skinID(orig[j],orig[j+1],orig[j+2],u),id=a+':'+b
   if(!groups.has(id))groups.set(id,{a,b,I:[],W:[]})
   let batch=groups.get(id);batch.I.push(j);batch.W.push(w)
  }
  anim.push((seg,f)=>{
   for(let {a,b,I,W} of groups.values()){
    let A=seg[a].elements,B=seg[b].elements
    for(let l=0;l<I.length;l++){
     let j=I[l],w=W[l]
     for(let k=0;k<3;k++){
      let x=A[k]+(B[k]-A[k])*w,y=A[k+4]+(B[k+4]-A[k+4])*w,z=A[k+8]+(B[k+8]-A[k+8])*w
      pos.array[j+k]=x*orig[j]*f+y*orig[j+1]+z*orig[j+2]+A[k+12]+(B[k+12]-A[k+12])*w
      nor.array[j+k]=x*norm[j]+y*norm[j+1]+z*norm[j+2]
     }
    }
   }
   pos.needsUpdate=nor.needsUpdate=true;g.boundingSphere=g.boundingBox=null
  })
 }
 let discs=[]
 for(let i=0;i<2;i++){
  let o=shape(new T.CylinderGeometry(.025,.025,.011,48,1,true),green,V(),1,1,.69,world)
  o.userData={id:'disc'+i,name:i?'L5–S1 椎间盘':'L4–L5 椎间盘',region:'spine',layer:'bone'}
  for(let side of [-1,1]){
   let m=shape(new T.RingGeometry(.013,.025,48),green,V(0,.0055*side),1,1,1,o);m.rotation.x=-Math.PI/2
   for(let j=0;j<18;j++){let a=j*Math.PI/9;line([V(.0251*Math.cos(a),-.0055,.0251*Math.sin(a)),V(.0251*Math.cos(a+.33*side),.0055,.0251*Math.sin(a+.33*side))],0xcde7dd,o)}
  }
  shape(new T.CylinderGeometry(.013,.013,.011,36),mat(0x9dd8ea),V(),1,1,1,o)
  discs.push(o);parts.push(o)
 }
 let data,outline,sel,field,cloud,overlay,geometryKey,cloudKey
 const printed=pelvicFinish(green)
 let anchor=null,macro=false
 function mechanics(){
  anchor=null
  for(let o of aux.children){if(o.isLine){o.geometry.dispose();o.material.dispose()}else if(o.isArrowHelper)o.dispose()}
  aux.clear()
  let {sp,points:p}=data
  crate.position.copy(p.box);crate.visible=!s.spineOnly&&!s.avatar;floor.visible=!s.spineOnly
  discs.forEach((o,i)=>{o.position.copy(i?p.sacrum:p.lumbar);o.quaternion.copy(rot(s.angle*(i?.6:.7)));o.visible=s.layers.includes('bone')&&!s.avatar})
  if(s.avatar){
   let stick=(a,b,w)=>{link(a,b,.005,aqua);ball(a,aqua);ball(b,aqua);if(s.proxies)link(a,b,w,cap)}
   for(let i of [-1,1]){
    let [a,b,c,d,e,f,g]=['ankle','knee','hip','shoulder','elbow','wrist','palm'].map(j=>p[j+i])
    stick(a,b,.037);stick(b,c,.058);stick(c,p.hips,.052);stick(d,sp[22],.036);stick(d,e,.032);stick(e,f,.027);stick(f,g,.021);stick(a,a.clone().add(V(0,-.042,.142)),.033)
   }
   stick(p.hips,p.sacrum,.052);stick(p.neck,p.head,.061)
   for(let j=1;j<sp.length;j++){link(sp[j-1],sp[j],.006,yellow);ball(sp[j],yellow,j===2?.018:.008)}
  }
  if(s.vectors||s.avatar){
   line([p.lumbar,V(p.box.x,p.lumbar.y,p.box.z),p.box],0xeec57b)
   let arrow=(a,d,len,c)=>{let o=new T.ArrowHelper(d.normalize(),a,len,c,.041,.022);o.isArrowHelper=true;aux.add(o)}
   arrow(p.box,V(0,-1),.11+s.load*.005,0xe6bb7c)
   arrow(p.lumbar.clone().add(V(.16,.16,0).applyQuaternion(rot(s.angle*.6))),V(0,-1,0).applyQuaternion(rot(s.angle*.6)),.18+s.c4/33000,s.c4>=3400?0xff634e:0x42d4b8)
   arrow(p.lumbar.clone().add(V(.16,0)),V(0,0,1).applyQuaternion(rot(s.angle*.6)),.12+s.s4/7000,0x64c5ff)
  }
  if(s.brace&&s.assembly>0)for(let i of [-1,1]){
   const c=s.reference==='brace425'?27.5:25,{back,top,bottom,angles}=leafPath(sp,s.angle,i,c),last=20
   const width=.04,depth=.0028*Math.cbrt(s.stiffness/(2*123000*40*2.8**3/(12000*(480-2*c))))
   if(s.assembly>20){
    link(bottom,back[0],width,dark,depth)
    for(let j=0;j<last*Math.min(1,(s.assembly-20)/50);j++)link(back[j],back[j+1],width,dark,depth)
    if(s.assembly>=70)link(back[last],top,width,dark,depth)
   }
   for(let j of [0,last]){if(j&&s.assembly<70)continue
    const R=rot(angles[j?1:0]),at=(x,y,z)=>V(x,y,z).applyQuaternion(R).add(back[j])
    const branded=j===0&&i===-1
    const plate=shape(branded?printed.g:support(j?'chest':'pelvis'),branded?printed.finish:green,at(0,0,depth*.5+(j?.004:.0045)),1,1,1)
    plate.quaternion.copy(R)
    if(branded)anchor=plate
    if(s.assembly>=75){
     shape(support('cap',c),silver,at(0,0,-depth*.5-.0047),1,1,1).quaternion.copy(R)
     for(let t of [-1,1]){
      shape(unit,silver,at(t*.0255,0,0),.0106,.001*c-.006,.0026).quaternion.copy(R)
      ball(at(t*.0255,0,-depth*.5-.0095),dark,.004)
     }
    }
    // Woven thoracic/pelvic straps link each rounded anchor to the anterior buckle.
    if(s.assembly>=90){
     let prev=at(i*(j?.056:.076),0,.007)
     for(let k=0;k<=18;k++){
      let u=Math.PI*k/18,b=at(i*((j?.186:.179)*Math.sin(u)+.105*(1-k/18)-.095),0,.016+.148*(1-Math.cos(u)))
      if(k<9)b=at(i*((j?.186:.179)-.095),0,.015+.016*k)
      if(k===9)b=at(i*((j?.186:.179)-.095),0,.152)
      if(k>9)b=at(i*((j?.186:.179)*Math.sin(u)-.095),0,.015+.14*(1-Math.cos(u)))
      let strip=link(prev,b,.031,dark,.0028)
      let axis=b.clone().sub(prev).normalize(),up=Y.clone().applyQuaternion(R)
      strip.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(up,axis,up.clone().cross(axis)))
      prev=b
     }
     shape(unit,silver,prev,.044,.033,.009).quaternion.copy(R)
    }
   }
   if(s.assembly<85)continue;let t=p['hip'+i].clone().lerp(p['knee'+i],.44),u=new T.Quaternion().setFromRotationMatrix(data.seg['thigh'+i]),prev
   for(let j=0;j<=24;j++){let a=j*Math.PI/12,b=V(.111*Math.cos(a)*i,0,.133*Math.sin(a)).applyQuaternion(u).add(t);if(prev)link(prev,b,.014,dark);prev=b}
   let pin=back[0].clone().add(V(.08*i,0,0))
   link(pin,t.clone().add(V(.106*i,0,-.045).applyQuaternion(u)),.03,dark,.006);ball(pin,silver,.016)
  }
 }
 function fields(){
  let name=s.brace?s.reference:s.pose,kind=s.field||'strain',base=sim.field[name],cross=s.mode==='section'&&s.axis==='Y'&&base.mid&&Math.abs(s.cut)<3,F=cross?base.mid:base
  $('#scale').hidden=!s.field
  if(!s.field){if(overlay)overlay.visible=false;return}
  if(cloudKey!==name+kind+Boolean(cross)){
   cloudKey=name+kind+Boolean(cross)
   if(cloud){for(const child of cloud.children){child.geometry.dispose();child.material.dispose()}cloud.removeFromParent();overlay.removeFromParent();cloud.geometry.dispose();cloud.material.dispose();overlay.material.dispose()}
   let g=new T.BufferGeometry(),pos=[],colors=[],faces=[],v=F[kind],lo=Infinity,hi=-Infinity,ramp=[0x2841aa,0x18badd,0x38d3a5,0xf8db51,0xf05a34].map(c=>new T.Color(c))
   for(let a of v){lo=Math.min(a,lo);hi=Math.max(a,hi)}
   F.xyz.forEach(([x,y,z],j)=>{pos.push(x*.001,z*.001,y*.001);let u=4*(v[j]-lo)/(hi-lo||1),t=clamp(Math.floor(u),0,3);colors.push(...ramp[t].clone().lerp(ramp[t+1],u-t))})
   for(let [a,b,c] of F.tri)faces.push(a,c,b)
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(faces);g.center()
   cloud=shape(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),V(),1,1,1,detail)
   if(cross){
    // Show the NP/AF interface and the transverse projection of the reported 3-D focus.
    const boundary=[],vtx=k=>V().fromBufferAttribute(g.attributes.position,k)
    for(const t of F.tri){
     const q=t.filter(k=>F.np[k])
     if(q.length===2)boundary.push(vtx(q[0]),vtx(q[1]))
    }
    if(boundary.length){
     const seam=new T.LineSegments(new T.BufferGeometry().setFromPoints(boundary),new T.LineBasicMaterial({color:0xf0fff6,depthTest:false,transparent:true,opacity:.86}))
     seam.renderOrder=4;cloud.add(seam)
    }
    const [px,py]=sim.summary[name].plXyz
    let nearest=Infinity,match
    F.xyz.forEach(([x,y],i)=>{if(!F.np[i]&&(x-px)**2+(y-py)**2<nearest){nearest=(x-px)**2+(y-py)**2;match=i}})
    if(match!==undefined)cloud.userData.focus=vtx(match)
    cloud.userData.pressure=base.pressure
   }
   overlay=shape(g,cloud.material.clone(),V(),1.5,1.5,1.5,world);overlay.material.depthTest=false;overlay.renderOrder=9
   let stress=kind==='stress',f=a=>(a*(stress?1:100)).toFixed(2)
   $('#scaleTitle').textContent='L4–L5 · '+(stress?'等效应力':'纤维应变')+(cross?' · 近中面':'')
   const ref=sim.cases.find(c=>c.id===name)
   const labels={stoop:'直腿',squat:'屈膝',asym:'偏心',brace:'助力 430',brace425:'助力 425'}
   $('#scaleUnit').textContent=f(lo)+' – '+f(hi)+(stress?' MPa':' %')+'\n参考场 · '+labels[name]+'\n'+ref.angle+'° / '+ref.load+' kg / '+ref.reach+' cm'
  }
  overlay.visible=true;overlay.position.copy(data.points.lumbar);overlay.quaternion.copy(discs[0].quaternion)
 }
 let yaw=1.02,pitch=.13,zoom=1,pan=V(),width,height,dist,drag=null
 const pixel=p=>{let ndc=world.localToWorld(p.clone()).project(cam);return [(.5+.5*ndc.x)*width,(.5-.5*ndc.y)*height]}
 function draw(){
  width=canvas.clientWidth;height=canvas.clientHeight
  if(!width||!height||!data)return
  let p=data.points,aspect=width/height,body=s.spineOnly?.92:Math.max(1.32,p.head.y+.23)*s.height/175
  let size=Math.max(body/(s.cover?.92:width<580?.62:.71),(.98+s.explode*.017)/aspect)/zoom
  dist=size*.5/Math.tan(cam.fov*rad*.5)
  let center=(s.spineOnly?data.sp[10].clone():V(0,body*.45/s.height*175,p.head.z*.38)).multiplyScalar(s.height/175).add(pan)
  center.y-=size*(s.cover?0:.055)
  if(macro&&anchor){
   center=anchor.localToWorld(V(.0445,.0225,-.0045)).add(pan)
   size=Math.max(.063,.083/aspect)/zoom
   dist=size*.5/Math.tan(cam.fov*rad*.5)
  }
  cam.aspect=aspect;cam.position.copy(center).addScaledVector(V(Math.cos(pitch)*Math.sin(yaw),Math.sin(pitch),Math.cos(pitch)*Math.cos(yaw)),dist)
  cam.lookAt(center);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  if(canvas.width!==Math.floor(width*r.getPixelRatio())||canvas.height!==Math.floor(height*r.getPixelRatio()))r.setSize(width,height,false);r.setScissorTest(false);r.setViewport(0,0,width,height);r.autoClear=true;r.render(scene,cam)
  if(macro&&anchor){$('#lines').innerHTML='';return}
  let annotations=""
  if(s.field){
   let d=Math.round(Math.min(width*.34,height*.30,300)),a=width-d-10,b=height-(width<590?140:146)-d
   r.autoClear=false;r.clearDepth();r.setScissorTest(true);r.setScissor(a,b,d,d);r.setViewport(a,b,d,d)
   const eye=new T.OrthographicCamera(-.03,.03,.03,-.03,.001,3)
   eye.position.set(s.mode==='section'&&s.axis==='Y'?0:.13,s.mode==='section'?.36:.19,-.32);eye.lookAt(0,0,0)
   cloud.rotation.y=yaw-1.02;cloud.rotation.x=pitch-.13
   r.render(detail,eye);r.setScissorTest(false);r.setViewport(0,0,width,height)
   if(cloud.userData.focus){
    let p=cloud.localToWorld(cloud.userData.focus.clone()).project(eye)
    let x=a+(p.x+1)*d/2,y=height-b-(p.y+1)*d/2,c=a+d*.5,h=height-b-d+8
    let label=width<590?'后外侧投影':'后外侧拉应变峰值 · 投影'
    annotations='<circle cx="'+x+'" cy="'+y+'" r="5" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M'+x+' '+y+' L'+(x-7)+' '+(h+9)+' H'+c+'" stroke="#d1f0e7" fill="none"/><text x="'+c+'" y="'+h+'" text-anchor="middle" fill="#d6ede6">'+label+'</text><text x="'+c+'" y="'+(h+d-9)+'" text-anchor="middle" fill="#e5f7f4">髓核 '+Number(cloud.userData.pressure).toFixed(2)+' MPa</text>'
   }

  }
  let out=annotations,mobile=width<590
  const mark=(pt,name,dx,dy,col='#9bded0')=>{
   let [x,y]=pixel(pt),end=clamp(x+dx,15,width-15),h=clamp(y+dy,64,height-112),side=dx>0?1:-1,d=Math.min(31,Math.abs(end-x)*.5)*side,tx=end+side*5
   if(x<0||x>width||y<55||y>height-95||tx<90&&side<0||tx>width-90&&side>0)return
   let title=String(name).replace(/[&<>]/g,'').slice(0,mobile?18:28)
   out+='<path d="M'+x+' '+y+' L'+(x+d)+' '+h+' H'+end+'" fill="none" stroke="'+col+'" stroke-opacity=".7"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+col+'"/><text x="'+tx+'" y="'+(h+4)+'" text-anchor="'+(side>0?'start':'end')+'" fill="'+col+'">'+title+'</text>'
  }
  if(sel&&sel.visible){let b=new T.Box3().setFromObject(sel),pt=world.worldToLocal(b.getCenter(V()));mark(pt,sel.userData.name,pixel(pt)[0]>width/2?-65:65,-37,'#58eecf')}
  else if(!s.spineOnly){
   mark(p.lumbar,'L4–L5  '+Math.round(s.c4)+' N',mobile?45:112,-28,s.c4>=3400?'#ff8b75':'#78dacc')
   if(!mobile){mark(p.hips,s.angle+'° 前屈',108,24,'#c6dedc');mark(p.box,s.load+' kg  ·  '+s.reach+' cm',-90,26,'#efcb95')}
   if(s.brace&&!mobile)mark(data.sp[17],'T300   '+s.torque.toFixed(1)+' N·m',88,-52,'#58eecf')
  }else{mark(p.lumbar,'L4–L5',70,-25);mark(p.sacrum,'L5–S1',70,27);mark(p.neck,'C7',-65,-18)}
  $('#lines').innerHTML=out
 }
 function update(){
  let key=[s.angle,s.knee,s.height,s.mass,s.reach,s.pose].join()
  if(geometryKey!==key){geometryKey=key;data=pose(s);for(let fn of anim)fn(data.seg,clamp(Math.sqrt(s.mass/77.3)*175/s.height,.86,1.14))}
  world.scale.setScalar(s.height/175);world.position.set(...s.offset);world.rotation.set(...s.rotation.map(x=>rad*x))
  for(let o of bodies){
   let u=o.userData,l=u.layer,m=o.material
   o.visible=s.layers.includes(l)&&(!s.spineOnly||['spine','pelvis'].includes(u.region))&&(!s.avatar||!s.proxies&&l==='bone')
   if(!o.visible)continue
   let fade=s.cutaway&&(l==='skin'||l==='muscle'&&u.side!==1)
   let opacity=s.avatar?.14:fade?(l==='skin'?.1:.20):1
   if(s.explode>0)opacity=l==='skin'?.48:1
   if(m.transparent!==(opacity<1)){m.transparent=opacity<1;m.needsUpdate=true}
   m.opacity=opacity;m.depthWrite=opacity===1
   let d=(1.5-['skin','muscle','organ','bone'].indexOf(l))*s.explode*.0049
   o.position.set(d*Math.cos(yaw),0,-d*Math.sin(yaw))
   if(l==='muscle'&&m.emissive&&/竖脊|髂肋|最长肌|棘肌|erector|iliocost|longissim|spinalis/i.test(u.name)){m.emissive.set(0xff593f);m.emissiveIntensity=clamp(s.muscle/4700,.05,.94)}
  }
  mechanics();fields()
  if(macro&&(!anchor||s.field||s.mode!=='orbit'||s.assembly<100||s.selected||s.avatar))home()
  if(outline){outline.removeFromParent();outline.geometry.dispose();outline.material.dispose();outline=null}
  sel=parts.find(o=>o.userData.id==s.selected)
  if(sel){outline=new T.LineSegments(new T.EdgesGeometry(sel.geometry,39),new T.LineBasicMaterial({color:0x42f5d0,depthTest:false}));outline.renderOrder=18;sel.add(outline)}
  let n=s.axis==='X'?X:s.axis==='Y'?Y:Z,active=s.mode==='section'
  world.updateMatrixWorld(true)
  plane.setFromNormalAndCoplanarPoint(n.clone().negate(),data.points.lumbar.clone().addScaledVector(n,s.cut*.01)).applyMatrix4(world.matrixWorld)
  world.traverse(o=>{if(o.material&&o.parent!==floor)o.material.clippingPlanes=active?[plane]:[]})
  if(cloud)cloud.material.clippingPlanes=active&&!(s.axis==='Y'&&sim.field[s.brace?s.reference:s.pose].mid&&Math.abs(s.cut)<3)?[new T.Plane(n.clone().negate(),s.cut*.0003)]:[]
  draw()
 }
 let ray=new T.Raycaster(),ptr=new T.Vector2()
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  if(drag||s.cover)return
  canvas.setPointerCapture(e.pointerId)
  let b=canvas.getBoundingClientRect()
  ptr.set((e.clientX-b.x)/b.width*2-1,1-(e.clientY-b.y)/b.height*2)
  ray.setFromCamera(ptr,cam)
  let h=ray.intersectObjects(parts.filter(o=>o.visible&&o.parent.visible),false).find(h=>s.mode!=='section'||plane.distanceToPoint(h.point)>=0)
  let obj=h?.object,region=obj?.userData.region,kind='orbit'
  if(s.mode==='drag'||s.mode==='orbit'&&e.altKey){
   kind=/hand|arm/.test(region)?'reach':/leg|pelvis|foot/.test(region)?'knee':'angle'
   if(!obj){
    let d=p=>{let [x,y]=pixel(p);return Math.hypot(x-e.clientX,y-e.clientY)}
    if(d(data.points.box)<62)kind='reach';else if(d(data.points.knee1)<68)kind='knee'
   }
  }
  if(s.mode==='move')kind=e.shiftKey||e.button===2?'rotate':e.altKey?'depth':s.moveTool
  if(s.mode==='section'&&e.shiftKey)kind='cut'
  if(s.mode!=='move'&&e.button===2)kind='pan'
  drag={x:e.clientX,y:e.clientY,kind,obj,rot:[...s.rotation],off:[...s.offset],angle:s.angle,knee:s.knee,cut:s.cut,reach:s.reach,yaw,pitch,pan:pan.clone(),moved:false}
 }
 canvas.onpointermove=e=>{
  if(!drag)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=drag
  if(Math.abs(dx)+Math.abs(dy)<3&&!d.moved)return
  d.moved=true
  let delta=dist*.53/height,along=V(Math.cos(yaw)*dx*delta,-dy*delta,-Math.sin(yaw)*dx*delta)
  if(d.kind==='orbit'){yaw=d.yaw-dx*.009;pitch=clamp(d.pitch+dy*.008,-1.43,1.43);draw()}
  else if(d.kind==='pan'){pan.copy(d.pan).sub(along);draw()}
  else if(d.kind==='translate')send({offset:V(...d.off).add(along).toArray()})
  else if(d.kind==='depth')send({offset:[d.off[0],d.off[1],d.off[2]+dy*delta],rotation:[d.rot[0],d.rot[1],d.rot[2]+dx*.5]})
  else if(d.kind==='rotate')send({rotation:[d.rot[0]+dy*.45,d.rot[1]+dx*.45,d.rot[2]]})
  else{let k=d.kind,t=k==='reach'?-dx*.12+dy*.025:k==='knee'?dy*.49-dx*.15:dy*.36-dx*.19;send({[k]:Math.round(d[k]+t)})}
 }
 canvas.onpointerup=e=>{if(!drag)return;let d=drag;drag=null;if(!d.moved&&d.obj)send({selected:d.obj.userData.id});canvas.releasePointerCapture(e.pointerId)}
 canvas.onpointercancel=()=>{drag=null}
 canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0012),.42,9);draw()}
 canvas.ondblclick=()=>{home();draw()}
 const home=()=>{macro=false;zoom=1;pan.set(0,0,0);yaw=1.02;pitch=.13}
 const inspectPlate=()=>{
  if(macro||!anchor){home();draw();return}
  const dir=V(0,0,-1).applyQuaternion(anchor.getWorldQuaternion(new T.Quaternion()))
  home();macro=true;yaw=Math.atan2(dir.x,dir.z);pitch=Math.asin(dir.y);draw()
 }
 const grips=()=>Object.fromEntries(Object.entries(data.points).map(([k,v])=>[k,pixel(v)]))
 new ResizeObserver(draw).observe(canvas)
 return {update,home,inspectPlate,grips,parts:parts.map(o=>o.userData),context:r.getContext().constructor.name}
}
