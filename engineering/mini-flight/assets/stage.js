import * as T from './three.module.js'
import {OrbitControls} from './OrbitControls.js'
import {RoomEnvironment} from './RoomEnvironment.js'
import {V,createAircraft,boxes,bvh,pairs,names,clamp} from './mechanics.js'
const $=q=>document.querySelector(q)
const fixed=(v,d=1)=>v.toFixed(d)
const palette=[0x39bdf7,0x12bea4,0xf4bb46,0xf05e42].map(c=>new T.Color(c))
function shade(v){
 const t=clamp(v)*3,i=Math.min(2,Math.floor(t))
 return palette[i].clone().lerp(palette[i+1],t-i)
}
export function studio(sim,s,drag,pick,notify){
 const canvas=$('#stage'),frame=$('#view'),cover=document.body.classList.contains('cover')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.86
 const scene=new T.Scene,camera=new T.OrthographicCamera(-1,1,1,-1,1,2200)
 const controls=new OrbitControls(camera,canvas);controls.minZoom=.43;controls.maxZoom=7;controls.zoomSpeed=.9;controls.enableDamping=false
 const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer),texture=pm.fromScene(env,.055)
 scene.environment=texture.texture;scene.environmentIntensity=.51;env.dispose();pm.dispose()
 const A=createAircraft();scene.add(A.rig)
 scene.add(new T.HemisphereLight(0xe9f9ff,0x718897,.51))
 for(const [c,i,x,y,z] of [[0xfff5e7,1.73,-330,480,185],[0xb8eaeb,1.82,195,110,-320],[0xc3e7f7,.26,300,-75,200]]){
  const light=new T.DirectionalLight(c,i);light.position.set(x,y,z);scene.add(light)
 }
 // A soft contact ellipse is drawn on an independent transparent plane.
 const bitmap=document.createElement('canvas');bitmap.width=bitmap.height=192
 const ctx=bitmap.getContext('2d'),g=ctx.createRadialGradient(96,96,0,96,96,96)
 g.addColorStop(0,'rgba(1,6,8,.8)');g.addColorStop(.47,'rgba(1,6,8,.46)');g.addColorStop(1,'rgba(1,6,8,0)')
 ctx.fillStyle=g;ctx.fillRect(0,0,192,192)
 const shadow=new T.Mesh(new T.PlaneGeometry(310,220),new T.MeshBasicMaterial({map:new T.CanvasTexture(bitmap),transparent:true,depthWrite:false,side:T.DoubleSide}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-43;scene.add(shadow)
 const overlay=new T.Group;scene.add(overlay)
 const clip=new T.Plane(),probe=new T.Raycaster(),pointer=new T.Vector2()
 const white=0xd0fff7,teal=0x46dcbc,amber=0xffca6c
 const lineMats=new Map()
 function lineMat(c){
  if(!lineMats.has(c))lineMats.set(c,new T.LineBasicMaterial({color:c,transparent:true,opacity:.89,depthTest:false,depthWrite:false,toneMapped:false}))
  return lineMats.get(c)
 }
 function line(points,c=teal,segment=false){
  const geom=new T.BufferGeometry().setFromPoints(points)
  const o=segment?new T.LineSegments(geom,lineMat(c)):new T.Line(geom,lineMat(c))
  o.renderOrder=12;overlay.add(o);return o
 }
 const edges=new WeakMap()
 function outline(mesh){
  if(!edges.has(mesh.geometry))edges.set(mesh.geometry,new T.EdgesGeometry(mesh.geometry,46))
  const stroke=new T.LineSegments(edges.get(mesh.geometry),lineMat(teal))
  stroke.userData.reuse=true;stroke.matrix.copy(mesh.matrixWorld);stroke.matrixAutoUpdate=false;stroke.renderOrder=11;overlay.add(stroke)
 }
 const pointMat=new T.PointsMaterial({vertexColors:true,size:5.6,transparent:true,opacity:.93,sizeAttenuation:false,depthWrite:false,depthTest:false,toneMapped:false})
 function cloud(xyz,colors){
  const g=new T.BufferGeometry().setFromPoints(xyz)
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const o=new T.Points(g,pointMat);o.renderOrder=10;overlay.add(o)
 }
 function locator(id){
  const m=A.motors.find(m=>m.id===id)
  if(m)return m.mountNode.localToWorld(V(0,6,0))
  if(id==='camera')return A.cam.head.localToWorld(V(0,0,9))
  if(id==='battery')return A.parts.battery.localToWorld(V(12,8,-34))
  if(id==='shell')return A.parts.shell.localToWorld(V(0,47,4))
  return new T.Box3().setFromObject(A.parts[id]).getCenter(V())
 }
 function project(p){
  const q=p.clone().project(camera)
  return {x:(q.x+1)*frame.clientWidth/2,y:(1-q.y)*frame.clientHeight/2}
 }
 function projectPart(id){
  if(!A.parts[id])return null
  const {x,y}=project(locator(id)),bounds=canvas.getBoundingClientRect()
  return {x:x+bounds.left,y:y+bounds.top}
 }
 let chosen=null,current=null,scheduled=false
 function draw(){
  scheduled=false;renderer.render(scene,camera)
  if(!chosen){$('#lead').setAttribute('d','');$('#leadDot').style.display='none';$('#callout').hidden=true;return}
  const point=project(locator(chosen)),{x,y}=point
  const el=$('#callout'),circle=$('#leadDot')
  el.textContent=names[chosen];el.hidden=false
  const dir=x>frame.clientWidth*.69?-1:1,ty=clamp(y-42,18,frame.clientHeight-20),tx=clamp(x+dir*59,10,frame.clientWidth-10)
  circle.style.display='';circle.setAttribute('cx',x);circle.setAttribute('cy',y)
  el.style.left=clamp(tx-(dir<0?el.clientWidth:0),4,frame.clientWidth-4-el.clientWidth)+'px';el.style.top=(ty-14)+'px'
  $('#lead').setAttribute('d','M '+x+' '+y+' L '+(x+dir*22)+' '+ty+' H '+tx)
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
 function resize(){
  let w=frame.clientWidth,h=frame.clientHeight
  if(!w||!h)return
  const scale=Math.min(w/(cover?326:332),h/(cover?210:293))
  camera.left=-w/scale/2;camera.right=w/scale/2;camera.top=h/scale/2;camera.bottom=-h/scale/2
  camera.updateProjectionMatrix();renderer.setSize(w,h,false);schedule()
 }
 function view(id){
  const dirs={iso:[.61,.61,1],front:[0,.08,1],top:[0,1,.0001],rear:[-.53,.46,-1],pcb:[0,1,.0001]}
  const vec=V(...(dirs[id]||dirs.iso)).normalize().multiplyScalar(680)
  controls.target.set(0,cover?1:-9,id==='pcb'?17:0);camera.position.copy(vec).add(controls.target);camera.zoom=id==='pcb'?3.3:1;camera.updateProjectionMatrix()
  controls.update();camera.updateMatrixWorld(true);schedule()
 }
 controls.addEventListener('change',schedule);new ResizeObserver(resize).observe(frame);resize();view('iso')
 // Intersect the actual wall triangles with every sixth nominal 0.2 mm display layer.
 function layerLines(yMax){
  const points=[]
  for(const mesh of A.pick.filter(o=>/Canopy\.Crown|Chassis\.Keel/.test(o.name))){
   const attr=mesh.geometry.attributes.position,idx=mesh.geometry.index.array
   const xyz=Array.from({length:attr.count},(_,i)=>V().fromBufferAttribute(attr,i))
   for(let i=0;i<idx.length;i+=3){
    const tri=[xyz[idx[i]],xyz[idx[i+1]],xyz[idx[i+2]]]
    const y=tri.map(p=>p.y)
    for(let h=7.1;h<Math.min(yMax,Math.max(...y));h+=1.2){
     if(h<Math.min(...y))continue
     const segment=[]
     for(let k=0;k<3;k++){
      const a=tri[k],b=tri[(k+1)%3]
      if((a.y<h)!==(b.y<h))segment.push(a.clone().lerp(b,(h-a.y)/(b.y-a.y)).applyMatrix4(mesh.matrixWorld))
     }
     if(segment.length===2)points.push(...segment)
    }
   }
  }
  if(points.length)line(points,0x3da48d,true)
 }
 function update(values,id){
  current=values;chosen=id
  A.pose(s)
  controls.enabled=!['pose','part'].includes(s.mode)
  shadow.visible=!['pose','section'].includes(s.mode)&&!s.avatar&&s.explode<1&&!s.pcb&&s.layer===100
  shadow.position.x=s.x;shadow.position.z=s.z
  const section=s.mode==='section',layer=s.layer<100
  if(section||layer){
   const normal=layer?V(0,-1,0):V(...({X:[-1,0,0],Y:[0,-1,0],Z:[0,0,-1]}[s.axis]))
   clip.set(normal,layer?-16+40*s.layer/100:s.cut).applyMatrix4(A.rig.matrixWorld)
   renderer.clippingPlanes=[clip]
  }else renderer.clippingPlanes=[]
  for(const [key,obj] of Object.entries(A.parts)){
   obj.visible=layer?(key==='shell'||key==='frame'||key==='web'):s.pcb?key==='board':true
  }
  for(const o of overlay.children)if(!o.userData.reuse)o.geometry.dispose()
  overlay.clear()
  if(layer)layerLines(7+40*s.layer/100)
  if(chosen){
   for(const obj of A.pick)if(obj.userData.id===chosen&&/Taper spar|Airfoil|Nacelle\.Flange|Canopy\.Crown|Chassis\.Keel|\.Camera$|Main casing|substrate|Daughterboard|Longeron/.test(obj.name))outline(obj)
  }
  const list=boxes(A),tree=bvh([...list]);let broad=0
  pairs(tree,tree,(u,v)=>{if(u.id!==v.id)broad++})
  if(s.proxy)for(const {box} of list){
   const h=new T.Box3Helper(box,0x70b0d4);h.material.dispose();h.material=lineMat(0x70b0d4);overlay.add(h)
  }
  const center=A.body.localToWorld(V(...values.center))
  if(s.avatar){
   const verts=[],cols=[]
   for(const m of A.motors){
    const root=m.arm.getWorldPosition(V()),hub=m.hub.getWorldPosition(V())
    line([center,root,hub],teal)
    line([root.clone().addScaledVector(m.axis.clone().transformDirection(A.rig.matrixWorld),-14),root.clone().addScaledVector(m.axis.clone().transformDirection(A.rig.matrixWorld),14)],amber)
    const ring=Array.from({length:41},(_,i)=>m.hub.localToWorld(V(Math.sin(i*Math.PI/20)*s.prop*12.7,2.22,Math.cos(i*Math.PI/20)*s.prop*12.7)))
    if(Math.min(s.front,s.rear)>99)line(ring,0x65afbe)
    for(const b of m.blades)line([hub,b.localToWorld(V(0,0,s.prop*12.7-5))],white)
    verts.push(root,hub);cols.push(...new T.Color(amber).toArray(),...new T.Color(teal).toArray())
   }
   for(const id of ['camera','battery','shell'])line([center,locator(id)],white)
   for(const ax of [V(9,0,0),V(0,9,0),V(0,0,9)])line([center.clone().sub(ax),center.clone().add(ax)],amber)
   cloud(verts,cols)
  }
  const legend=$('#legend')
  legend.hidden=false
  if(s.field==='flow'){
   const pts=[]
   for(const m of A.motors)for(let k=0;k<8;k++){
    const phi=k*Math.PI/4,r=s.prop*8,dx=Math.sin(phi)*r,dz=Math.cos(phi)*r,len=values.a.downwash*6.2
    const root=m.hub.localToWorld(V(dx,0,dz)),tip=m.hub.localToWorld(V(dx,-len,dz-s.wind*1.15))
    const vec=tip.clone().sub(root),a=root.clone().addScaledVector(vec,(s.time/100)*.39)
    pts.push(a,tip,tip,tip.clone().addScaledVector(vec,-.14).add(V(2.8,0,0)),tip,tip.clone().addScaledVector(vec,-.14).add(V(-2.8,0,0)))
   }
   line(pts,0x61d7fb,true)
   legend.textContent='诱导下洗 '+fixed(values.a.downwash,2)+' m/s · 方向示意'
  }else if(s.field==='stress'){
   const xyz=[],colors=[],max=sim.stress.reduce((v,p)=>Math.max(v,p.mpa),0)
   for(const m of A.motors.filter(m=>m.F))for(const p of sim.stress){
    const f=p.x/80.5
    xyz.push(m.boom.localToWorld(V(p.z*(1-.25*f),38.15-6.15*f+p.y*(1-.2*f),p.x)))
    colors.push(...shade(p.mpa/max*s.time/100).toArray())
   }
   cloud(xyz,colors)
   legend.innerHTML='前臂 · 跌落线弹性外推<i></i>0 – '+fixed(values.armMPa)+' MPa · 载荷 '+fixed(s.time,0)+'%'
  }else if(s.field==='thermal'){
   const xyz=[],colors=[],t=sim.thermal
   for(const p of t.field){
    const esc=p.part==='ESC',peak=esc?t.escC:t.cellC,rise=esc?values.t.escC:values.t.cellC
    const coord=esc?A.parts.board.localToWorld(V(p.x,p.y-11,p.z)):A.parts.battery.localToWorld(V(p.x,p.y,p.z))
    xyz.push(coord);colors.push(...shade((p.c-t.ambientC)/(peak-t.ambientC)*(rise-t.ambientC)/(t.escC-t.ambientC)).toArray())
   }
   cloud(xyz,colors)
   legend.innerHTML='双芯与电调 · '+values.t.s+' s<i></i>'+fixed(t.ambientC,0)+' – '+fixed(t.escC)+' °C · 稳态场缩放'
  }else if(layer)legend.textContent='壳体截线间距 1.2 mm · 高度 '+fixed(s.layer,0)+'%'
  else if(s.pcb)legend.textContent='板件分离 · 装配走线示意'
  else if(s.avatar)legend.textContent='橙色十字 · 装配质心估算'
  else legend.hidden=true
  schedule()
  return broad
 }
 let move=null
 function hit(ev){
  const r=canvas.getBoundingClientRect()
  pointer.set((ev.clientX-r.left)/r.width*2-1,1-(ev.clientY-r.top)/r.height*2)
  probe.setFromCamera(pointer,camera)
  return probe.intersectObjects(A.pick,false).find(h=>h.object.visible&&A.parts[h.object.userData.id].visible&&(!renderer.clippingPlanes.length||clip.distanceToPoint(h.point)>=0))?.object.userData.id
 }
 canvas.addEventListener('pointerdown',ev=>{
  if(!['part','pose'].includes(s.mode)||move)return
  const id=s.mode==='part'?hit(ev):'pose'
  if(!id){notify('请按住机臂、机壳、云台或电池拖动');return}
  if(id!=='pose')pick(id)
  const start=project(A.parts.battery.localToWorld(V())),end=project(A.parts.battery.localToWorld(V(0,0,-105)))
  const rail={x:end.x-start.x,y:end.y-start.y}
  move={id,x:ev.clientX,y:ev.clientY,state:{...s},shift:ev.shiftKey||ev.button===2,alt:ev.altKey,token:ev.pointerId,rail}
  canvas.setPointerCapture(ev.pointerId)
 })
 canvas.addEventListener('contextmenu',e=>e.preventDefault())
 canvas.addEventListener('pointermove',ev=>{
  if(!move||ev.pointerId!==move.token)return
  drag(move,ev.clientX-move.x,ev.clientY-move.y)
 })
 const stop=ev=>{if(move?.token===ev.pointerId)move=null}
 for(const t of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(t,stop)
 return {update,projectPart,view,resize,draw,webgl2:renderer.capabilities.isWebGL2}
}
