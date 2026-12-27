import * as T from './vendor/three.module.js'
import {studio} from './model/studio.js'
import {build,setPose,V,clamp,D} from './model/rig.js'
const $=q=>document.querySelector(q),palette=[0x2358c2,0x0db8be,0x8ae6ad,0xffb237,0xe44632].map(c=>new T.Color(c))

// Each centroid locates one solver triangle whose scalar is the peak Gauss-point stress.
function makeField(sim){
  const pos=[],colors=[],max=Math.max(...sim.field.map(row=>row[2]))
  sim.field_faces.forEach((face,i)=>{
    const t=4*clamp(sim.field[i][2]/max,0,1),k=Math.min(Math.floor(t),3)
    const color=palette[k].clone().lerp(palette[k+1],t-k)
    for(const index of face){
      const [x,y]=sim.field_vertices[index]
      pos.push(26*x-8,16*y-7,0)
      colors.push(...color.toArray())
    }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,toneMapped:false,depthTest:false,depthWrite:false,transparent:true}))
}

export function viewport(state,signal){
  const el=$('#view'),{renderer,scene,cam,ctr,d,aim,shadows}=studio(el)
  build(d)
  d.root.traverse(o=>{ if(o.isMesh&&!o.material.transparent){o.castShadow=o.receiveShadow=true} })
  const avatar=[],proxies=[],outlines=[],outlineCache=new Map(),field=[]
  const labels={arm0:'左前臂',arm1:'右前臂',arm2:'右后臂',arm3:'左后臂',gimbal:'三轴相机',lid:'机舱上盖',battery:'电池包',deck:'隔振板',board:'飞控与散热',keel:'中壳',face:'前视阵列'}
  const nodes={keel:d.keel,face:d.face,board:d.board,lid:d.lid,battery:d.battery,gimbal:d.mount,deck:d.deck}
  d.arms.forEach((a,i)=>{ nodes['arm'+i]=a.hinge })
  const selectable=[]
  for(const [key,o] of Object.entries(nodes)) o.traverse(m=>{if(m.isMesh){m.userData.part=key;selectable.push(m)}})
  const tips={lid:[d.lid,0,22,0],battery:[d.battery,0,20,-86],gimbal:[d.g.pitch,0,0,13],deck:[d.deck,0,-7,0],board:[d.board,0,18,39],keel:[d.keel,0,-10,5],face:[d.face,0,0,85]}
  d.arms.forEach(({engine},i)=>tips['arm'+i]=[engine,0,13,0])
  const ray=new T.Raycaster(),mouse=new T.Vector2(),plane=new T.Plane(),axes={X:V(1,0,0),Y:V(0,1,0),Z:V(0,0,1)}
  const sectionLines=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x5effd9,toneMapped:false,depthTest:false,transparent:true,opacity:.91,depthWrite:false}))
  sectionLines.frustumCulled=false;sectionLines.renderOrder=12;scene.add(sectionLines)
  let sectionStamp=''
  function sectionEdges(){
    const key=JSON.stringify([state,phase,gustRoll,plane.normal.toArray()])
    if(sectionStamp===key)return
    sectionStamp=key
    const points=[],p=new T.Plane(),a=V(),b=V(),c=V(),q=V(),inv=new T.Matrix4()
    for(const mesh of selectable){
      const geo=mesh.geometry,attr=geo.attributes.position,index=geo.index
      if(!geo.boundingBox)geo.computeBoundingBox()
      p.copy(plane).applyMatrix4(inv.copy(mesh.matrixWorld).invert())
      if(!geo.boundingBox.intersectsPlane(p))continue
      const read=(v,i)=>v.fromBufferAttribute(attr,index?index.getX(i):i)
      const cross=(u,v,x,y)=>{
        if((x<0)===(y<0))return
        q.copy(u).lerp(v,x/(x-y)).applyMatrix4(mesh.matrixWorld).addScaledVector(plane.normal,.000015)
        points.push(q.x,q.y,q.z)
      }
      for(let i=0,N=index?index.count:attr.count;i<N;i+=3){
        read(a,i);read(b,i+1);read(c,i+2)
        const x=p.distanceToPoint(a),y=p.distanceToPoint(b),z=p.distanceToPoint(c)
        cross(a,b,x,y);cross(b,c,y,z);cross(c,a,z,x)
      }
    }
    sectionLines.geometry.dispose()
    sectionLines.geometry=new T.BufferGeometry()
    sectionLines.geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  }
  let request=0,gustRoll=0,phase=0,zoom='main',selection='',drag=null,previousCut=false
  const outlineMat=new T.LineBasicMaterial({color:0x63efd9,transparent:true,opacity:.72,depthWrite:false,depthTest:false,toneMapped:false})
  function ring(parent,r,color,rot=[0,0,0],p=[0,0,0],proxy=false){
    const pts=Array.from({length:48},(_,i)=>V(r*Math.cos(i*Math.PI/24),r*Math.sin(i*Math.PI/24),0))
    const o=wire(parent,pts,color,proxy,true);o.rotation.set(...rot);o.position.set(...p)
    return o
  }
  function wire(parent,pts,color,proxy=false,loop=false){
    const cls=loop?T.LineLoop:T.Line
    const o=new cls(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,transparent:true,opacity:proxy?.42:.94,depthWrite:false,depthTest:false,toneMapped:false}))
    o.renderOrder=4;parent.add(o);(proxy?proxies:avatar).push(o);return o
  }
  function bounds(parent,size,center){
    const g=new T.BoxGeometry(...size)
    const o=new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:0x8cbdce,transparent:true,opacity:.54,depthWrite:false,depthTest:false,toneMapped:false}))
    g.dispose();o.position.set(...center);o.renderOrder=3;parent.add(o);proxies.push(o);return o
  }
  const green=0x57f5c9,blue=0x6dbcfb,amber=0xffbf62
  const links=d.arms.map(a=>{
    const link=wire(a.hinge,[V(-50,0,0),V(0,0,0),V(160,0,0)],green)
    ring(a.cam,13,amber)
    const disk=ring(a.engine,1,blue,[Math.PI/2,0,0],[0,29,0],true)
    const tube=bounds(a.hinge,[1,19,20],[80,0,0])
    const v=new T.ArrowHelper(V(0,1,0),V(0,33,0),48,green,9,5)
    v.traverse(o=>{if(o.material){o.material.toneMapped=false;o.material.depthTest=false;o.material.transparent=true;o.material.depthWrite=false;o.renderOrder=6}})
    a.engine.add(v);avatar.push(v)
    return {link,disk,tube,v}
  })
  for(const [dir,rot] of [[V(1,0,0),[0,Math.PI/2,0]],[V(-1,0,0),[0,Math.PI/2,0]],[V(0,0,1),[0,0,0]],[V(0,0,-1),[0,0,0]],[V(0,-1,0),[Math.PI/2,0,0]]]){
    const origin=dir.clone().multiplyScalar(dir.z?84:dir.x?36:24)
    const center=origin.clone().addScaledVector(dir,66)
    const r=ring(d.body,29,blue,rot,center.toArray())
    for(let i=0;i<4;i++){
      const p=V().fromBufferAttribute(r.geometry.attributes.position,i*12).applyEuler(r.rotation).add(center)
      wire(d.body,[origin,p],blue)
    }
  }
  bounds(d.battery,[55,41,57],[0,0,-68]); bounds(d.g.pitch,[34,27,27],[0,0,2]);bounds(d.body,[63,46,130],[0,0,20])
  const modal=[]
  for(const [axis,rot,c] of [[V(1,0,0),[0,Math.PI/2,0],amber],[V(0,1,0),[Math.PI/2,0,0],green],[V(0,0,1),[0,0,0],blue]]){
    const circle=ring(d.g.pitch,28,c,rot)
    const line=wire(d.g.pitch,[axis.clone().multiplyScalar(-36),axis.clone().multiplyScalar(36)],c)
    modal.push({circle,line})
  }
  for(const b of d.balls) wire(b,[V(0,-6,0),V(0,6,0)],amber)
  wire(d.g.pitch,[V(0,0,0),V(0,0,89)],green)
  let modeVectors=[]
  const ghost=bounds(d.g.pitch,[34,27,27],[0,0,2])
  ghost.material.color.setHex(0xffbf62)
  ghost.material.opacity=.98
  function setField(sim){
    modeVectors=sim.shapes
    if(!sim?.field_faces?.length||field.length)return
    const mesh=makeField(sim)
    for(const a of d.arms){
      const section=mesh.clone();section.position.z=11.1;section.renderOrder=5;section.visible=false;a.cam.add(section);field.push(section)
    }
  }
  function mark(key=''){
    if(selection===key)return
    selection=key
    for(const o of outlines)o.removeFromParent()
    outlines.length=0
    for(const m of selectable)if(m.userData.part===key){
      if(!outlineCache.has(m.geometry))outlineCache.set(m.geometry,new T.EdgesGeometry(m.geometry,36))
      const line=new T.LineSegments(outlineCache.get(m.geometry),outlineMat)
      line.renderOrder=7;m.add(line);outlines.push(line)
    }
    invalidate()
  }
  function screen(key){
    const b=el.getBoundingClientRect(),[o,...p]=tips[key],n=o.localToWorld(V(...p)).project(cam)
    return [Math.round((n.x+1)*b.width/2+b.left),Math.round((1-n.y)*b.height/2+b.top)]
  }
  function dragPoints(){return Object.fromEntries(Object.keys(tips).map(k=>[k,screen(k)]))}
  function pose(){
    setPose(d,state,phase,gustRoll)
    for(const {o,obj,x,z,a} of shadows){
      const p=obj.localToWorld(V(x*1000,0,z*1000))
      o.position.set(p.x+.014,-.098,p.z-.009);o.scale.setScalar(1+.38*state.explode/100);o.material.opacity=.46*a
    }
    const clip=state.mode==='section'
    if(previousCut!==clip){renderer.clippingPlanes=clip?[plane]:[];previousCut=clip}
    sectionLines.visible=clip
    if(clip){
      plane.set(axes[state.axis],-state.cut*.001).applyMatrix4(new T.Matrix4().compose(d.body.getWorldPosition(V()),d.body.getWorldQuaternion(new T.Quaternion()),V(1,1,1)))
      if(plane.distanceToPoint(cam.position)>0)plane.negate()
      sectionEdges()
    }
    for(const o of [...avatar])o.visible=state.avatar
    for(const o of proxies)o.visible=state.proxy
    for(const o of field)o.visible=state.cloud
    for(const {disk,link,tube,v} of links){
      disk.scale.setScalar(state.prop_in*12.7)
      link.geometry.attributes.position.setX(2,state.arm_mm);link.geometry.attributes.position.needsUpdate=true
      tube.scale.x=state.arm_mm;tube.position.x=state.arm_mm/2
      v.setLength(48*Math.sqrt(state.camera_g/180),9,5)
    }
    for(const {circle,line} of modal){circle.visible=line.visible=state.avatar||state.ois}
    // Simulation basis is Z-up. Rotate into Y-up; ±1 represents the modal extremum,
    // not a measured displacement. Scale rotations by a 25 mm reference radius.
    const mode=modeVectors[state.modal-1]
    ghost.visible=!!mode&&(state.avatar||state.ois)
    if(ghost.visible){
      const [x,y,z,rx,ry,rz]=mode
      const amp=(state.playing?Math.sin(phase):1)*8/Math.hypot(x,y,z,.025*rx,.025*ry,.025*rz)
      ghost.position.set(amp*x,amp*z,2-amp*y)
      ghost.rotation.set(amp*rx/1000,amp*rz/1000,-amp*ry/1000)
    }
    const leader=$('#leader')
    leader.hidden=!selection
    if(selection){
      const [x,y]=screen(selection),r=el.getBoundingClientRect()
      leader.style.left=Math.max(5,Math.min(r.width-112,x-r.left+34))+'px'
      leader.style.top=Math.max(6,Math.min(r.height-45,y-r.top-51))+'px'
      leader.textContent=labels[selection]
    }
    el.dataset.mode=state.mode
  }
  function render(){request=0;pose();renderer.render(scene,cam)}
  function invalidate(){request||=requestAnimationFrame(render)}
  function fit(name='main'){
    zoom=name
    const portrait=Math.max(1,1.27/cam.aspect)
    const cover=document.body.classList.contains('cover')
    const target=cover?[24,31,949*Math.max(1,1.58/cam.aspect),-12,-4,4]:
      name==='lock'?[-28,17,224*portrait,35,1,36]:
      name==='gimbal'?[23,0,300*portrait,0,-48,63]:
      name==='pack'?[136,27,765*portrait,0,15,-46]:
      name==='section'?[47,19,510*portrait,0,-19,22]:
      name==='stow'?[27,17,785*portrait,0,63,0]:
      name==='explode'?[36,25,1260*portrait,0,-23,10]:
      name==='top'?[0,87,1490*portrait,0,0,0]:
      cam.aspect<.82?[7,48,1380/cam.aspect,0,-23,0]:[23,25,Math.max(990,1490/cam.aspect),-10,-21,4]
    aim(...target);invalidate()
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=el
    if(!w||!h)return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))
    renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
    fit(zoom)
  }
  new ResizeObserver(resize).observe(el)
  ctr.addEventListener('change',invalidate)
  resize()
  function pick(e){
    const rect=el.getBoundingClientRect()
    mouse.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height)
    ray.setFromCamera(mouse,cam)
    return ray.intersectObjects(selectable,false).find(hit=>!previousCut||plane.distanceToPoint(hit.point)>=0)?.object.userData.part
  }
  el.addEventListener('pointerdown',e=>{
    if(drag||e.button>0)return
    let key=state.mode==='pose'?'body':pick(e)
    if(key!=='body')mark(key)
    if(key!=='body'&&(state.mode!=='part'||!key||!/(arm|gimbal|battery|lid|deck)/.test(key)))return
    ctr.enabled=false;e.stopImmediatePropagation();el.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,key,x:e.clientX,y:e.clientY,s:{...state,arms:[...state.arms]},roll:e.altKey||e.ctrlKey,shift:e.shiftKey}
    signal({playing:false})
  },true)
  el.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return
    const {x,y,key,s,shift,roll}=drag,dx=e.clientX-x,dy=e.clientY-y
    const delta=Math.abs(dy)>Math.abs(dx)?-dy:dx
    if(key.startsWith('arm')){
      const i=Number(key.slice(3))
      const k=s.arms[i]===0?Math.abs(delta):s.arms[i]===100?-Math.abs(delta):delta
      signal({[key]:s.arms[i]+k*.78})
    }else if(key==='gimbal'||key==='deck'){
      signal(roll||shift?{gRoll:s.gRoll+dx*.16}:{gYaw:s.gYaw+dx*.54,gPitch:s.gPitch+dy*.32})
    }else if(key==='body'){
      signal(roll?{roll:s.roll+dx*.57,tz:s.tz-dy*.7}:shift?{tx:s.tx+dx*.75,ty:s.ty-dy*.75}:{yaw:s.yaw+dx*.55,pitch:s.pitch+dy*.49})
    }else if(key==='lid'||key==='battery'){
      const v=key==='battery'?delta:-dy
      signal({[key]:s[key]+(s[key]===0?Math.abs(v):s[key]===100?-Math.abs(v):v)})
    }
  })
  function release(e){if(drag?.id===e.pointerId){drag=null;ctr.enabled=true}}
  for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,release,true)
  return {invalidate,mark,fit,setField,render,dragPoints,labels,resize,
    animate(turn,roll){phase=turn;gustRoll=roll;invalidate()},
    debug(){return {clip:renderer.clippingPlanes.length,cutEdges:sectionLines.visible?sectionLines.geometry.attributes.position?.count/2:0,fields:field.filter(o=>o.visible).length,skeleton:avatar.filter(o=>o.visible).length,selected:selection,
      gimbal_deg:[d.g.pitch.rotation.x/D,d.g.roll.rotation.z/D,d.g.yaw.rotation.y/D],draws:renderer.info.render.calls}}}
}



