import * as T from './three.js'
import {makePart,studio,deform,socketVertices} from './workbench-surface.js'
import {clamp,rad,f} from './workbench-force.js'
const V=T.Vector3,M=T.Matrix4
const el=id=>document.getElementById(id)
const origin=new V(),zAxis=new V(0,0,1)
const step=(x,y,z)=>new M().makeTranslation(x,y,z)
function addLines(base,col,depth=false,opacity=1){
 const mat=new T.LineBasicMaterial({color:col,depthTest:depth,depthWrite:false,transparent:true,opacity})
 const l=new T.LineSegments(new T.BufferGeometry(),mat)
 l.visible=false;l.frustumCulled=false;l.renderOrder=8;base.add(l)
 return l
}
function lines(l,pts){
 l.visible=pts.length>0
 if(!l.visible)return
 l.geometry.dispose();l.geometry=new T.BufferGeometry().setFromPoints(pts)
}
export class View{
 constructor(data,sim,cover){
  this.sim=sim;this.cover=cover
  this.canvas=el('view')
  this.r=new T.WebGLRenderer({canvas:this.canvas,antialias:true,alpha:true,powerPreference:'low-power'})
  this.r.setPixelRatio(Math.min(devicePixelRatio,2));this.r.toneMapping=T.ACESFilmicToneMapping;this.r.toneMappingExposure=1.05
  this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFShadowMap
  this.world=new T.Scene();this.world.environment=studio(this.r)
  this.camera=new T.OrthographicCamera(-100,100,100,-100,1,2400);this.camera.up.copy(zAxis)
  const key=new T.DirectionalLight(0xfff5e9,2.55)
  key.position.set(-135,160,330);key.castShadow=true
  Object.assign(key.shadow.camera,{left:-220,right:220,top:235,bottom:-235,near:5,far:780})
  key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.18;key.shadow.bias=-.00025
  const rim=new T.DirectionalLight(0x98e7ff,2.2);rim.position.set(120,-240,160)
  const fill=new T.HemisphereLight(0xe2f6ff,0x8daeaf,1.12)
  this.world.add(key,rim,fill)
  this.floor=new T.Mesh(new T.PlaneGeometry(950,950),new T.ShadowMaterial({opacity:.36,transparent:true,depthWrite:false}))
  this.floor.position.z=-2.05;this.floor.receiveShadow=true;this.world.add(this.floor)
  this.grid=new T.GridHelper(420,42,0x43666b,0x42666c)
  this.grid.rotation.x=Math.PI/2;this.grid.position.z=-2.1
  this.grid.material.transparent=true;this.grid.material.opacity=.125;this.grid.material.depthWrite=false
  this.world.add(this.grid)
  this.root=new T.Group();this.world.add(this.root)
  this.entries=Object.fromEntries(data.parts.map(p=>[p.id,makePart(p)]))
  socketVertices(this.entries)
  this.outline=addLines(this.root,0x62ffdc,true,.95)
  this.bones=addLines(this.root,0x41efd3)
  this.proxies=addLines(this.root,0xb0e4ff,false,.36)
  this.guides=addLines(this.root,0x79b8c2,false,.56)
  this.cut=addLines(this.root,0xffc380,true)
  this.ray=new T.Raycaster()
  this.targets=[]
  for(const part of Object.values(this.entries)){
   this.root.add(part.object);this.targets.push(part.object)
   if(part.p.id!=='body'){
    part.dot=new T.Mesh(new T.SphereGeometry(1.08,12,9),new T.MeshBasicMaterial({color:0xffc66f,depthTest:false,depthWrite:false,transparent:true}))
    part.dot.renderOrder=10
    part.second=part.dot.clone()
    this.root.add(part.dot,part.second)
   }
   const edges=new T.EdgesGeometry(part.g,29)
   const key=(x,y,z)=>[x,y,z].map(n=>Math.round(n*1000)).join(',')
   const dict=new Map()
   for(let i=0;i<part.position.count;i++)dict.set(key(...part.base.subarray(i*3,i*3+3)),i)
   part.edgeIDs=[]
   const a=edges.attributes.position
   for(let i=0;i<a.count;i++)part.edgeIDs.push(dict.get(key(a.getX(i),a.getY(i),a.getZ(i)))??0)
   edges.dispose()
  }
  this.requestFit=true;this.az=-.77;this.elev=.87;this.zoom=1;this.cx=0;this.cy=0
 }
 home(top=false){
  this.az=top?Math.PI:!this.cover&&innerWidth<700?-1.28:-.77;this.elev=top?1.57065:.87;this.zoom=1
  this.requestFit=true
 }
 size(){
  const w=this.canvas.clientWidth,h=this.canvas.clientHeight
  if(w===this.w&&h===this.h)return
  this.w=w;this.h=h
  this.r.setSize(Math.max(w,1),Math.max(h,1),false)
  this.requestFit=true
 }
 project(v){
  const q=v.clone().project(this.camera)
  return {x:(q.x+1)*this.w/2,y:(1-q.y)*this.h/2}
 }
 hit(x,y){
  this.ray.setFromCamera(new T.Vector2(2*x/this.w-1,1-2*y/this.h),this.camera)
  return this.ray.intersectObjects(this.targets,false).find(h=>h.object.visible&&this.r.clippingPlanes.every(p=>p.distanceToPoint(h.point)>=0))
 }
 pickPoint(id){
  const e=this.entries[id],t=e.object.matrixWorld
  for(const frac of [.66,.44,.25,.82,.13]){
   const i=e.wing?new V(...e.p.wing_outline[Math.floor(frac*(e.p.wing_outline.length-1))]).lerp(e.center,.5):e.center.clone()
   if(e.wing)i.z=12.45
   const p=this.project(i.applyMatrix4(t)),d=this.project(i.add(e.axis.clone().transformDirection(t).multiplyScalar(35)))
   if(this.hit(p.x,p.y)?.object.name===id)return {...p,dx:d.x-p.x,dy:d.y-p.y}
  }
  for(let i=0;i<e.position.count;i+=3){
   const q=new V().fromBufferAttribute(e.position,i).add(new V().fromBufferAttribute(e.position,i+1)).add(new V().fromBufferAttribute(e.position,i+2)).multiplyScalar(1/3).applyMatrix4(t)
   const p=this.project(q)
   if(this.hit(p.x,p.y)?.object.name!==id)continue
   const d=this.project(q.add(e.axis.clone().transformDirection(t).multiplyScalar(32)))
   return {...p,dx:d.x-p.x,dy:d.y-p.y}
  }
  return null
 }
 frame(s,fit){
  const camera=this.camera,w=this.w,h=this.h,clean=this.cover,small=w<610,Mob=innerWidth<=820
  const look=new V(Math.sin(this.az)*Math.cos(this.elev),Math.cos(this.az)*Math.cos(this.elev),Math.sin(this.elev))
  const right=new V().crossVectors(zAxis,look).normalize(),up=new V().crossVectors(look,right)
  this.right=right;this.up=up;this.look=look
  if(fit||this.requestFit){
   let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
   const add=v=>{let x=v.dot(right),y=v.dot(up);x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)}
   if(s.detail&&!s.plate){
    const e=this.entries[s.selected],v=e.o.clone().addScaledVector(e.axis,-3.4).applyMatrix4(e.object.matrixWorld)
    const l=17+s.offsets[s.selected]*.45
    x0=v.dot(right)-l;x1=x0+2*l;y0=v.dot(up)-13;y1=y0+26
   }else for(const e of Object.values(this.entries)){
    for(let i=0;i<e.position.count;i+=1)add(new V().fromBufferAttribute(e.position,i).applyMatrix4(e.object.matrixWorld))
   }
   const pad=clean?18:small?12:41,top=clean?16:h<455?86:Mob?126:130,btm=clean?18:h<455?16:Mob?155:150
   this.span=Math.max((x1-x0)*w/Math.max(1,w-2*pad),(y1-y0)*w/Math.max(85,h-top-btm))
   this.center=right.clone().multiplyScalar((x0+x1)/2).addScaledVector(up,(y0+y1)/2)
   if(!s.detail&&!s.plate)this.center.addScaledVector(look,look.dot(new V(0,-27,9)))
   this.requestFit=false
  }
  const top=clean?0:h<455?86:Mob?126:130,btm=clean?0:h<455?16:Mob?155:150
  this.ppm=w/this.span*this.zoom
  const r=w/this.ppm/2,b=h/this.ppm/2,dy=(top-btm)/2/this.ppm
  Object.assign(camera,{left:-r,right:r,top:b+dy,bottom:-b+dy})
  camera.position.copy(this.center).addScaledVector(look,900);camera.lookAt(this.center);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 draw(s,F,fit=false){
  this.size()
  const sel=this.entries[s.selected],plate=s.plate,detail=s.detail&&!plate
  const params=JSON.stringify(s.params),guides=[],bones=[],boxes=[],broadphase=[]
  this.contacts=0
  this.floor.visible=this.grid.visible=!detail&&!this.cover&&!s.section
  this.grid.scale.setScalar(plate?256/420:1);this.floor.position.z=plate?-.06:-2.05
  this.grid.position.set(plate?128:0,plate?128:0,plate?-.1:-2.1)
  const [x,y,z,a,b,c]=s.pose
  this.root.position.set(plate?0:x,plate?0:y,plate?0:z)
  this.root.rotation.set(plate?0:rad(a),plate?0:rad(b),plate?0:rad(c))
  const chains={body:new M()}
  for(const e of Object.values(this.entries)){
   const {p,o,axis,object,g}=e,id=p.id
   const d=s.offsets[id]||0
   const idx=id===s.selected?s.progress:F.nearest(d,s.removing)
   const def=plate||id==='body'||d>F.travel+.01||d===0?0:F.atOffset(d,s.removing)[2]
   const hot=s.cloud&&!plate&&id===s.selected?Math.max(1e-6,F.curve[idx][3]/F.strain):0
   object.visible=!detail||id===s.selected||id===sel.p.parent
   const ghost=detail&&id===sel.p.parent&&!s.section
   if(ghost!==e.ghost){
    object.material.transparent=ghost;object.material.opacity=ghost?.27:1;object.material.depthWrite=!ghost;object.material.needsUpdate=true
    e.ghost=ghost
   }
   const sig=[params,def,hot,plate,e.wing?s.flap:0,e.tail?s.tail:0].join(',')
   if(e.sig!==sig){
    if(plate){e.position.array.set(e.base);g.attributes.color.array.set(e.rgb);e.position.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}
    else deform(e,s,def,hot,this.sim)
    e.sig=sig
   }
   if(plate){
    object.matrix.makeRotationX(p.print.flip?Math.PI:0);object.matrix.setPosition(...p.print.offset)
   }else{
    object.matrix.copy(chains[p.parent]||chains.body).multiply(step(axis.x*d,axis.y*d,axis.z*d))
    if(e.tail){
     const pivot=o.y-6.5
     chains[id]=object.matrix.clone().multiply(step(0,pivot,0)).multiply(new M().makeRotationZ(rad(s.tail))).multiply(step(0,-pivot,0))
    }
   }
   object.matrixWorldNeedsUpdate=true
   if(!e.dot)continue
   e.second.visible=e.dot.visible=s.avatar&&object.visible&&!plate
   if(plate)continue
   const root=o.clone().applyMatrix4(object.matrix),mount=o.clone().applyMatrix4(chains[p.parent]||chains.body)
   if(d>.1&&object.visible)guides.push(root,mount)
   const force=o.clone().addScaledVector(axis,-s.params.L).applyMatrix4(object.matrix)
   const outer=4.25+s.params.y+s.params.c-def
   const tangent=new V(axis.y,-axis.x,0).transformDirection(object.matrix)
   e.dot.position.copy(force).addScaledVector(tangent,outer)
   e.second.position.copy(force).addScaledVector(tangent,-outer)
   const end=e.tail?e.center.clone().applyMatrix4(chains[id]):e.center.clone().applyMatrix4(object.matrix)
   if(e.wing)end.z+=(Math.abs(e.center.x)-36.5)*Math.sin(rad(s.flap))*(id[1]==='H'?-1:1)
   if(e.dot.visible)bones.push(e.dot.position,e.second.position,force,root,root,end,mount,root)
   const corners=[]
   for(const u of [0,s.params.L+2])for(const v of [-5,5])for(const dz of [-4.5,4.5])corners.push(new V(o.x-axis.x*u+axis.y*v,o.y-axis.y*u-axis.x*v,o.z+dz).applyMatrix4(object.matrix))
   const bounds=new T.Box3().setFromPoints(corners)
   for(const box of broadphase)if(box.intersectsBox(bounds))this.contacts++
   broadphase.push(bounds)
   if(e.dot.visible)for(let i=0;i<8;i++)for(let k of [1,2,4])if(!(i&k))boxes.push(corners[i],corners[i+k])
  }
  this.root.updateMatrixWorld(true);this.frame(s,fit)
  const outline=[]
  if(!this.cover&&sel&&!plate)for(const i of sel.edgeIDs)outline.push(new V().fromBufferAttribute(sel.position,i).applyMatrix4(sel.object.matrix))
  this.outline.matrixAutoUpdate=false;this.outline.matrix.identity()
  lines(this.outline,outline);lines(this.guides,guides);lines(this.bones,s.avatar?bones:[]);lines(this.proxies,boxes)
  const cut=[]
  if(s.section||plate){
   const i=plate?2:'XYZ'.indexOf(s.axis)
   const n=new V().setComponent(i,-1)
   const datum=detail?sel.o.clone().addScaledVector(sel.axis,-4).applyMatrix4(sel.object.matrix):new V(0,-42,12)
   const z=plate?(s.layer/100*this.maxLayer()):datum.getComponent(i)+(s.cut/100)*(detail?12:[156,140,16][i])
   const plane=new T.Plane(n,z)
   this.r.clippingPlanes=[plane.clone().applyMatrix4(this.root.matrixWorld)]
   for(const {position:p,object:m} of Object.values(this.entries)){
    if(!m.visible)continue
    const local=plane.clone().applyMatrix4(m.matrix.clone().invert())
    const tri=[new V(),new V(),new V()]
    for(let j=0;j<p.count;j+=3){
     const d=tri.map((v,k)=>local.distanceToPoint(v.fromBufferAttribute(p,j+k)))
     const pts=[]
     for(let k=0;k<3;k++){
      const h=(k+1)%3
      if((d[k]>=0)===(d[h]>=0))continue
      pts.push(tri[k].clone().lerp(tri[h],d[k]/(d[k]-d[h])).applyMatrix4(m.matrix).addScaledVector(n,.025))
     }
     if(pts.length===2)cut.push(...pts)
    }
   }
  }else this.r.clippingPlanes=[]
  lines(this.cut,cut)
  this.r.render(this.world,this.camera)
  this.labels(s,F,sel)
 }
 maxLayer(){return Math.max(...Object.values(this.entries).map(e=>(e.p.print.flip?-e.box.min.z:e.box.max.z)+e.p.print.offset[2]))}
 labels(s,F,e){
  if(this.cover)return
  const w=this.w,h=this.h
  const r=el('ruler'),mm=[.5,1,2,5,10,20,50,100].find(v=>v*this.ppm>=39)||100
  r.style.width=f(mm*this.ppm,0)+'px';r.textContent=mm+' mm'
  el('axis').innerHTML='<svg viewBox="-37 -37 74 74">'+['X','Y','Z'].map((a,i)=>{
   const u=new V().setComponent(i,1).transformDirection(this.root.matrixWorld)
   const x=this.right.dot(u),y=-this.up.dot(u),color=['#ed9e82','#6dd7bd','#8ebedb'][i]
   return '<path d="M0 0 L'+x*23+' '+y*23+'" stroke="'+color+'" stroke-width="1.6"/><text x="'+x*31+'" y="'+(y*31+3)+'" text-anchor="middle" fill="'+color+'" font-size="11">'+a+'</text>'
  }).join('')+'</svg>'
  const visible=!!e&&!s.plate&&!s.detail
  el('leader').hidden=el('tag').hidden=!visible
  el('leader').style.display=visible?'block':'none'
  if(visible){
   const p=this.project(e.center.clone().applyMatrix4(e.object.matrixWorld))
   const x=clamp(p.x+(p.x>w*.5?-151:40),8,w-132),y=clamp(p.y-65,93,h-118)
   el('pin').setAttribute('cx',p.x);el('pin').setAttribute('cy',p.y)
   el('callout').setAttribute('d','M'+p.x+' '+p.y+' L'+(x+43)+' '+(y+16))
   el('tag').style.left=x+'px';el('tag').style.top=y+'px'
   el('tag').textContent=e.p.name+(s.offsets[s.selected]>0?' · '+f(s.offsets[s.selected],1)+' mm':'')
  }
 }
}
