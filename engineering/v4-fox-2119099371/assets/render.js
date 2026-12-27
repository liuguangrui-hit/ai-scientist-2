import * as T from './studio.js'
const v=(...p)=>new T.Vector3(...p),deg=Math.PI/180,clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const vec=(p)=>v().fromArray(p),world=o=>o.getWorldPosition(v())
const ids=['FL','FR','HL','HR']
function mesh(parent,geometry,material,at=[0,0,0]){
  const m=new T.Mesh(geometry,material);parent.add(m);m.position.set(...at)
  m.castShadow=m.receiveShadow=true
  return m
}
function group(parent,xyz=[0,0,0]){
  const g=new T.Group();g.position.set(...xyz);parent.add(g);return g
}
function metal(color,metalness=.45,roughness=.43){
  return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
}
const cube=new T.BoxGeometry(1,1,1)
function box(p,material,size,at){
  const o=mesh(p,cube,material,at);o.scale.set(...size);return o
}
async function unpack(parent){
  // Header stores glTF rigid groups. Positions and indices use signed 16-bit deltas.
  const fetchModel=await fetch('./assets/v4.bin')
  const data=await new Response(fetchModel.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const bytes=new DataView(data),len=bytes.getUint32(0,true)
  const {nodes,materials,draw}=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,len)))
  const groups=[],parts={}
  for(const [name,up,xyz,d] of nodes){
    const o=group(up<0?parent:groups[up],xyz)
    o.name=name;o.userData.base=vec(xyz);o.userData.offset=vec(d)
    parts[name]=o;groups.push(o)
  }
  const mats=materials.map(({name,pbrMetallicRoughness:p,emissiveFactor:e})=>{
    const c=p.baseColorFactor,m=metal(new T.Color().fromArray(c),p.metallicFactor,p.roughnessFactor)
    m.name=name;m.vertexColors=true
    if(e)m.emissive.fromArray(e)
    if(c[3]<1){m.transparent=true;m.opacity=c[3];m.depthWrite=false}
    return m
  })
  let start=4+len
  for(const [g,k,n,m] of draw){
    const geom=new T.BufferGeometry(),pos=new Float32Array(n*3),norm=new Int8Array(n*3),ao=new Uint8Array(n*3),idx=new Uint16Array(m)
    for(let i=0;i<3;i++){
      let value=0
      for(let j=0;j<n;j++){
        value=((value+bytes.getInt16(start,true)+32768)&65535)-32768;start+=2
        pos[3*j+i]=value*.00001
      }
    }
    for(let i=0;i<3;i++)for(let j=0;j<n;j++)norm[3*j+i]=bytes.getInt8(start++)
    for(let j=0;j<n;j++)ao.fill(bytes.getUint8(start++),3*j,3*j+3)
    for(let j=0;j<m;j++){idx[j]=(j?idx[j-1]:0)+bytes.getInt16(start,true);start+=2}
    geom.setAttribute('position',new T.BufferAttribute(pos,3))
    geom.setAttribute('normal',new T.BufferAttribute(norm,3,true))
    geom.setAttribute('color',new T.BufferAttribute(ao,3,true));geom.setIndex(new T.BufferAttribute(idx,1))
    const part=mesh(groups[g],geom,mats[k]);part.castShadow=!mats[k].transparent
  }
  if(start!==data.byteLength)throw Error('三维资产校验失败')
  return {groups,parts}
}
// A nested rigid carrier stretches each old fairing along its own link, without
// introducing shear into the daughter joint frame. New pivots use the CAD dimensions.
function stretch(link,end,length){
  const axis=end.position.clone(),angle=Math.atan2(axis.x,-axis.y)
  const old=[...link.children].filter(o=>o!==end),carrier=group(link)
  carrier.rotation.z=angle;carrier.scale.y=length/axis.length()
  const back=group(carrier);back.rotation.z=-angle
  for(const o of old)back.add(o)
  end.userData.base.setLength(length);end.position.copy(end.userData.base)
  return angle
}
function makeLeg(id,parts){
  const front=id[0]==='F',side=id[1]==='L'?1:-1
  const up=parts[id+'_Upper'],lo=parts[id+'_Lower'],ankle=parts[id+(front?'_Foot':'_Ankle')]
  up.userData.base.set(front?-.14:.14,0,.095*side)
  const a=stretch(up,lo,.125),b=stretch(lo,ankle,.180)
  const pad=group(ankle)
  for(const o of [...ankle.children])if(o!==pad)pad.add(o)
  pad.scale.set(.76,.39,.35)
  const shoe=group(ankle,[0,-.025,0]),wings=[]
  const rim=metal(0xd7e7df,.38),grip=metal(0x142529,.09),hinge=metal(0xd08851,.78),base=metal(0x375d64)
  const fixed=Math.PI*.018**2/.06
  box(shoe,base,[.060,.004,fixed],[0,.003,0]);box(shoe,grip,[.060,.001,fixed],[0,.0005,0])
  for(const sign of [-1,1]){
    const wing=group(shoe,[0,.0073,.0124823*sign])
    const plate=group(wing,[0,-.0073,.004*sign])
    box(plate,rim,[.060,.004,1],[0,.003,.5*sign])
    box(plate,grip,[.060,.001,1],[0,.0005,.5*sign])
    for(let j=-2;j<=2;j++)box(plate,base,[.002,.00045,.8],[j*.011,.005,.5*sign])
    const pin=mesh(wing,new T.CylinderGeometry(.0022,.0022,.056,12),hinge);pin.rotation.z=Math.PI/2
    for(const x of [-.019,.019]){
      box(wing,base,[.011,.004,.007],[x,-.002,.004*sign])
      box(shoe,base,[.008,.005,.008],[x*.48,.005,.009*sign])
    }
    wings.push({wing,plate,sign})
  }
  const drum=mesh(up,new T.CylinderGeometry(.022,.022,.042,32),base,[0,0,-side*.029]);drum.rotation.x=Math.PI/2
  return {id,front,side,up,lo,ankle,a,b,wings,shoe}
}
function solve(leg,target,st){
  const {up,lo,ankle,front,a,b,wings}=leg
  const [dx,dy,dz]=target
  const x=-dx*.001,h=.26-dz*.001,z=dy*.001,y=Math.hypot(h,z)
  const d=clamp(Math.hypot(x,y),.056,.304999)
  const hip=Math.atan2(x,y)+(front?1:-1)*Math.acos(clamp((d*d+.125**2-.180**2)/(.25*d),-1,1))
  const knee=Math.atan2(x-.125*Math.sin(hip),y-.125*Math.cos(hip))
  const roll=-Math.atan2(z,h)
  up.rotation.set(roll,0,hip-a,'XYZ')
  lo.rotation.set(0,0,knee-b-(hip-a))
  ankle.rotation.set(-roll,0,-(knee-b),'ZYX')
  for(const {wing,plate,sign} of wings){
    const width=Math.PI*(st.radius**2-324)/120000
    plate.visible=width>0;plate.scale.z=Math.max(width,.00001)
    wing.rotation.x=-sign*75*deg*(1-st.snowshoe/100)
  }
}
function battery(assembly){
  assembly.userData.base.set(-.026,.047,0)
  const gel=metal(0x76d1cc,.06),alu=metal(0x98afba,.82,.29),core=metal(0x284652,.38),film=metal(0xc87830,.62)
  const layers=[]
  for(const mat of [gel,alu]){
    const side=[]
    for(let a=0;a<3;a++)for(let dir of [-1,1])side.push({o:box(assembly,mat,[1,1,1]),a,dir})
    layers.push(side)
  }
  for(let i=0;i<9;i++){
    box(assembly,core,[.0195,.0695,.0798],[(i-4)*.02,.0002,0])
    box(assembly,film,[.010,.0004,.062],[(i-4)*.02,.0348,0])
  }
  const heater=box(assembly,film,[.179,.0005,.079],[0,-.03475,0])
  const lines=metal(0xfcb14b,.18)
  for(let i=0;i<11;i++)box(assembly,lines,[.003,.00035,.074],[(i-5)*.015,-.03499,0])
  return st=>{
    const ext=[.18,.07,.08]
    for(let k=0;k<2;k++){
      const t=k?.001:st.mm*.001
      for(const {o,a,dir} of layers[k]){
        o.scale.set(...ext.map((x,i)=>a===i?t:i<a?x:x+2*t))
        o.position.setComponent(a,dir*(ext[a]+t)*.5)
        if(st.explode)o.position.setComponent(a,o.position.getComponent(a)+dir*(k+1)*.017*st.explode/100)
      }
      for(let i=0;i<3;i++)ext[i]+=2*t
    }
    heater.material.emissive.setHex(st.watt>0?0x682107:0)
  }
}
function studio(scene,renderer){
  const env=new T.RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer)
  scene.environment=pmrem.fromScene(env,.032).texture;scene.environmentIntensity=.84;env.dispose();pmrem.dispose()
  const key=new T.DirectionalLight(0xfff5e8,1.83)
  key.position.set(-1.27,2.23,1.45);key.target.position.set(0,.26,0)
  key.castShadow=true;key.shadow.mapSize.set(1536,1536)
  Object.assign(key.shadow.camera,{near:.3,far:6,left:-.83,right:.83,bottom:-.78,top:.78})
  key.shadow.normalBias=.00066;key.shadow.bias=-.000047;scene.add(key,key.target)
  const rim=new T.DirectionalLight(0xcaefff,2.15);rim.position.set(.94,1.15,-1.44);scene.add(rim)
  scene.add(new T.HemisphereLight(0xfffdf6,0xb6cfdc,.42))
  const floor=mesh(scene,new T.PlaneGeometry(8,8),new T.ShadowMaterial({color:0x000305,opacity:.43,transparent:true,depthWrite:false}))
  floor.castShadow=false;floor.rotation.x=-Math.PI/2;floor.position.y=-.0008
  const c=document.createElement('canvas');c.width=c.height=1536
  const g=c.getContext('2d');g.translate(768,768)
  g.strokeStyle='rgba(124,188,191,.16)';g.lineWidth=1.2;g.beginPath()
  for(let i=-15;i<=15;i++){
    g.moveTo(48*i,-760);g.lineTo(48*i,760);g.moveTo(-760,48*i);g.lineTo(760,48*i)
  }
  g.stroke();g.lineWidth=1.5;g.strokeStyle='rgba(124,188,191,.44)'
  for(const r of [570,576]){g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke()}
  g.beginPath()
  for(let i=0;i<180;i++){g.moveTo(576,0);g.lineTo(i%15===0?596:i%5===0?588:581,0);g.rotate(Math.PI/90)}
  g.stroke()
  const fade=g.createRadialGradient(0,0,420,0,0,735)
  fade.addColorStop(0,'#fff');fade.addColorStop(.5,'#ffffffce');fade.addColorStop(1,'#ffffff00')
  g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(-768,-768,1536,1536)
  const texture=new T.CanvasTexture(c);texture.anisotropy=4
  const grid=mesh(scene,new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false,color:0xb9e5e5}))
  grid.rotation.x=-Math.PI/2;grid.castShadow=grid.receiveShadow=false
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128
  const ctx=shadowCanvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'#000b');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
  const shadowTexture=new T.CanvasTexture(shadowCanvas)
  const shadow=(w,h,hue)=>{
    const o=mesh(scene,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,color:0x010506,opacity:hue}))
    o.rotation.x=-Math.PI/2;o.receiveShadow=o.castShadow=false;return o
  }
  const body=shadow(.98,.57,.75);body.position.y=.0002
  return ids.map(()=>shadow(.19,.19,.94))
}

function scaleColor(t){
  const stops=[0x2859df,0x16cbdb,0xebd45a,0xfa4931],u=clamp(t,0,.99999)*3,i=Math.floor(u)
  return new T.Color(stops[i]).lerp(new T.Color(stops[i+1]),u-i)
}
function overlays(root,parts,legs,sim){
  const group3d=group(root),mat=new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,opacity:.83})
  function inst(parent,count,geometry=cube,material=mat){
    const o=new T.InstancedMesh(geometry,material,count);o.frustumCulled=false;o.renderOrder=9;parent.add(o);return o
  }
  const field=inst(parts.Battery,sim.thermal.xyz_mm.length),stamp=new T.Object3D()
  sim.thermal.xyz_mm.forEach(([x,y,z],i)=>{
    stamp.position.set(-x*.001,z*.001,y*.001);stamp.scale.set(.035,.0125,.025)
    stamp.updateMatrix();field.setMatrixAt(i,stamp.matrix)
  })
  const stress=legs.map(l=>inst(l.lo,sim.leg.x_mm.length,new T.CylinderGeometry(.012,.012,1,18)))
  stress.forEach((o,index)=>{
    const axis=legs[index].ankle.userData.base.clone().normalize()
    stamp.quaternion.setFromUnitVectors(v(0,1,0),axis)
    for(let i=0;i<o.count;i++){
      stamp.position.copy(axis).multiplyScalar(sim.leg.x_mm[i]*.001)
      stamp.scale.set(1,.179/o.count,1)
      stamp.updateMatrix();o.setMatrixAt(i,stamp.matrix)
      o.setColorAt(i,scaleColor(sim.leg.envelope_MPa[i]/sim.leg.stress_MPa))
    }
  })
  const boneMat=new T.MeshBasicMaterial({color:0x76fae5,depthTest:false,depthWrite:false,transparent:true,opacity:.96,toneMapped:false})
  const boneMesh=inst(group3d,32,new T.CylinderGeometry(.0017,.0017,1,8),boneMat)
  const dotMesh=inst(group3d,32,new T.SphereGeometry(.005,12,8),boneMat)
  const proxies=inst(group3d,12,new T.CylinderGeometry(1,1,1,8,1,true),new T.MeshBasicMaterial({color:0x6be2cd,transparent:true,opacity:.28,wireframe:true,depthTest:false,depthWrite:false}))
  const feet=inst(group3d,4,new T.CylinderGeometry(1,1,1,24),new T.MeshBasicMaterial({color:0x3dbafa,transparent:true,opacity:.33,depthTest:false,depthWrite:false,wireframe:true}))
  const yAxis=v(0,1,0)
  return (st,m)=>{
    field.visible=st.field==='thermal'||st.avatar
    if(field.visible){
      const low=Math.min(...m.field),high=Math.max(...m.field)
      m.field.forEach((x,i)=>field.setColorAt(i,scaleColor((x-low)/Math.max(high-low,.01))))
      field.instanceColor.needsUpdate=true
    }
    stress.forEach(o=>o.visible=st.field==='stress')
    feet.visible=st.avatar||st.field==='snow'
    boneMesh.visible=dotMesh.visible=proxies.visible=st.avatar
    if(!st.avatar&&!feet.visible)return
    let line=0,dot=0,proxy=0
    const local=o=>root.worldToLocal(world(o))
    function chain(nodes,radius){
      let prev
      for(const o of nodes){
        const p=local(o)
        stamp.position.copy(p);stamp.quaternion.identity();stamp.scale.setScalar(1)
        stamp.updateMatrix();dotMesh.setMatrixAt(dot++,stamp.matrix)
        if(prev){
          const axis=p.clone().sub(prev)
          stamp.position.copy(prev).lerp(p,.5);stamp.scale.y=axis.length()
          stamp.quaternion.setFromUnitVectors(yAxis,axis.normalize())
          stamp.updateMatrix();boneMesh.setMatrixAt(line++,stamp.matrix)
          if(radius){
            stamp.scale.x=stamp.scale.z=radius;stamp.updateMatrix();proxies.setMatrixAt(proxy++,stamp.matrix)
          }
        }
        prev=p
      }
    }
    chain([parts.Head,parts.Body,parts.Tail_1,parts.Tail_2,parts.Tail_3,parts.Tail_4,parts.Tail_5,parts.Tail_6])
    for(const [i,leg] of legs.entries()){
      chain([leg.up,leg.lo,leg.ankle,leg.shoe],.018)
      const r=m.radius*.001,h=.001*m.depth
      stamp.position.copy(local(leg.shoe));stamp.position.y-=h/2;stamp.quaternion.identity();stamp.scale.set(r,h,r)
      stamp.updateMatrix();feet.setMatrixAt(i,stamp.matrix)
    }
    boneMesh.count=line;dotMesh.count=dot;proxies.count=proxy
    for(const o of [boneMesh,dotMesh,proxies,feet])o.instanceMatrix.needsUpdate=true
  }
}
export async function createScene(canvas,st,sim,onEdit,cover){
  const scene=new T.Scene(),root=group(scene),camera=new T.PerspectiveCamera(23,1,.008,16)
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:cover})
  renderer.setPixelRatio(cover?2:Math.min(window.devicePixelRatio||1,1.7))
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=.99
  const controls=new T.OrbitControls(camera,canvas)
  controls.zoomToCursor=true;controls.enableDamping=false;controls.minDistance=.12;controls.maxDistance=5.2
  const shadows=studio(scene,renderer)
  const {parts,groups}=await unpack(root)
  parts.Body.userData.base.y=.285
  const legs=ids.map(id=>makeLeg(id,parts))
  const batt=battery(parts.Battery)
  const updateOverlays=overlays(root,parts,legs,sim)
  const cutPlane=new T.Plane(),clips=[cutPlane]
  const ray=new T.Raycaster(),mouse=new T.Vector2()
  let dirty=true,view='hero',lastSelection='',drag=null,highlights=[]
  let phase=0,prev=performance.now(),lastM=null,lastUpdate=0
  let w=0,h=0,closest=0
  const outlineMat=new T.MeshBasicMaterial({color:0x48f5d3,side:T.BackSide,toneMapped:false})
  outlineMat.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','vec3 transformed = position + normal * (0.0016 / max(length(modelMatrix[0].xyz), 0.1));')
  }
  const controlsMap={Head:parts.Head,EarL:parts.EarL,EarR:parts.EarR,Tail:parts.Tail_4,Battery:parts.Battery,Hatch:parts.Hatch,Body:parts.Body}
  for(const leg of legs)controlsMap[leg.id]=leg.ankle
  const names={Head:'头部云台',EarL:'左耳',EarR:'右耳',Tail:'平衡尾',FL:'左前足',FR:'右前足',HL:'左后足',HR:'右后足',Battery:'保温舱',Hatch:'侧舱盖',Body:'窄体机身'}
  function anchor(key){
    const o=controlsMap[key]
    if(ids.includes(key))return o.localToWorld(v(0,-.017,0))
    if(key==='Head')return o.localToWorld(v(-.091,.02,.016))
    if(key.startsWith('Ear'))return o.localToWorld(v(0,.048,0))
    return world(o)
  }
  function project(p){
    p.project(camera)
    return [(1+p.x)*w/2,(1-p.y)*h/2]
  }
  function handles(){
    const rect=canvas.getBoundingClientRect(),obj={}
    for(const key in controlsMap){const [x,y]=project(anchor(key));obj[key]=[x+rect.left,y+rect.top]}
    return obj
  }
  function highlight(){
    if(st.selected===lastSelection)return
    for(const o of highlights)o.removeFromParent()
    highlights=[];lastSelection=st.selected
    const selected=controlsMap[st.selected]
    if(!selected)return
    const objs=[]
    selected.traverse(o=>{
      if(o.isMesh&&!o.isInstancedMesh&&o.geometry!==cube&&o.material?.vertexColors)objs.push(o)
    })
    for(const target of objs.slice(0,120)){
      const line=new T.Mesh(target.geometry,outlineMat);line.raycast=()=>{};line.userData.highlight=true
      target.add(line);highlights.push(line)
    }
  }
  function hud(){
    const overlays=document.getElementById('hud')
    if(cover)return
    let svg=''
    const keys=st.mode==='part'?[...ids,'Head','EarL','EarR','Tail']:st.selected?[st.selected]:[]
    if(st.selected&&!keys.includes(st.selected))keys.push(st.selected)
    for(const key of keys){
      const [x,y]=project(anchor(key)),chosen=key===st.selected
      if(x<0||x>w||y<0||y>h)continue
      const r=chosen?8:5
      svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#09191aad" stroke="#56edce" stroke-width="1.5"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="#c6fff3"/>'
      if(chosen){
        const side=x>w*.62?-1:1,tx=clamp(x+side*61,51,w-51),ty=clamp(y-53,25,h-27)
        svg+='<path d="M'+x+' '+y+'L'+tx+' '+ty+'" fill="none" stroke="#6cf3da"/><rect x="'+(tx-39)+'" y="'+(ty-12)+'" width="78" height="24" rx="5" fill="#09292c" stroke="#3dcab3"/><text x="'+tx+'" y="'+(ty+4)+'" font-size="12" text-anchor="middle" fill="#b5ffef">'+names[key]+'</text>'
      }
    }
    overlays.innerHTML=svg
  }
  function setView(name){
    view=name
    const [x,y,z,az,el,vSpan,hSpan]=({
      hero:[.008,.282,0,-.67,.244,cover?.76:.91,1.23],
      top:[.065,.27,0,0,1.5706,.71,1.36],
      side:[.077,.28,0,0,.087,.755,1.33],
      battery:[-.026,.33,0,-.28,.25,.32,.54],
      shoe:[-.14,.065,.095,-.48,.57,.27,.39],
      split:[.044,.31,0,-.67,.39,.97,1.55]
    })[name]
    let span=Math.max(vSpan,hSpan/camera.aspect)
    if(cover)span*=.95
    const distance=span*.5/Math.tan(camera.fov*deg*.5)
    controls.target.set(x-(cover?.018:0),y-span*(cover?.056:(h<450?.01:w>800?.078:.044)),z)
    camera.position.copy(controls.target).add(v(Math.cos(el)*Math.sin(az),Math.sin(el),Math.cos(el)*Math.cos(az)).multiplyScalar(distance))
    camera.lookAt(controls.target);controls.update();dirty=true
    document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===name))
  }
  function fit(){
    w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);setView(view)
  }
  const resizeObserver=new ResizeObserver(fit);resizeObserver.observe(canvas);fit()
  controls.addEventListener('change',()=>{dirty=true})
  function animate(t){
    const dt=Math.min(.09,(t-prev)/1000);prev=t
    if(st.gait){phase=(phase+dt*2)%1;dirty=true}
    if(st.gait||st.play||st.assemble)onEdit('tick',dt)
    if(dirty&&lastM&&t-lastUpdate>12){
      draw(lastM);lastUpdate=t
    }
    requestAnimationFrame(animate)
  }
  function draw(m){
    dirty=false
    root.position.set(-st.pose[0]*.001,st.pose[2]*.001,st.pose[1]*.001)
    root.rotation.set(-st.pose[3]*deg,st.pose[5]*deg,st.pose[4]*deg,'YXZ')
    const split=st.explode*.01
    for(const o of groups){
      const f=o.name.startsWith('Service')?clamp((split-.46)/.54,0,1):o.name.startsWith('Float')?clamp((split-.20)/.80,0,1):o.name.startsWith('Dorsal')?clamp(split*1.9,0,1):split
      o.position.copy(o.userData.base).addScaledVector(o.userData.offset,f)
    }
    parts.Head.rotation.set(0,st.head*deg,-st.pitch*deg,'YXZ')
    parts.EarL.rotation.y=st.earL*deg;parts.EarR.rotation.y=st.earR*deg
    parts.Hatch.rotation.x=st.hatch*deg+.68*split
    parts.Hatch.position.z+=st.hatch/105*.021
    for(let i=1;i<=6;i++)parts['Tail_'+i].rotation.y=st.tail*deg/6
    batt(st)
    parts.Body.position.y-=st.crouch*.001
    for(const [i,leg] of legs.entries()){
      const a=(phase+([0,3].includes(i)?0:.5))%1
      const [dx,dy,dz]=st.legs[leg.id]
      // Same Hermite turnaround and smooth vertical command as the solver.
      const u=(a-.6)/.4
      const forward=st.gait?(a<.6?45-90*a/.6:90*(-.5+5/3*u*u*(3-2*u)-2/3*u)):dx
      const lift=st.gait?(a>.6?60*Math.sin(Math.PI*u)**2:0):dz
      solve(leg,[forward,dy,Math.min(60,lift+st.crouch)],st)
      leg.up.position.z+=leg.side*.12*split
    }
    root.updateMatrixWorld(true)
    closest=Infinity
    for(const [i,leg] of legs.entries()){
      const p=world(leg.shoe)
      shadows[i].position.set(p.x,.0001,p.z);shadows[i].material.opacity=clamp(.9-p.y*10,0,.9)
      for(let j=0;j<i;j++){
        const other=legs[j]
        closest=Math.min(closest,world(leg.lo).distanceTo(world(other.lo))-.043,p.distanceTo(world(other.shoe))-2*m.radius*.001)
      }
    }
    if(st.section){
      const normal=({X:v(1,0,0),Y:v(0,0,-1),Z:v(0,-1,0)})[st.axis]
      const size={X:.55,Y:.18,Z:.29}[st.axis]
      const p=parts.Battery.position.clone().add(parts.Body.position).addScaledVector(normal,-st.cut*.01*size)
      cutPlane.setFromNormalAndCoplanarPoint(normal,p).applyMatrix4(root.matrixWorld)
      renderer.clippingPlanes=clips
    }else renderer.clippingPlanes=[]
    updateOverlays(st,m);highlight();camera.updateMatrixWorld();hud()
    renderer.render(scene,camera)
  }

  function pick(e){
    const r=canvas.getBoundingClientRect(),pts=handles()
    let best=e.pointerType==='touch'?27:19,hit=''
    for(const key of [...ids,'EarL','EarR','Head','Tail']){
      const d=Math.hypot(pts[key][0]-e.clientX,pts[key][1]-e.clientY)
      if(d<best){best=d;hit=key}
    }
    if(hit&&st.mode==='part')return hit
    mouse.set((e.clientX-r.left)*2/w-1,1-(e.clientY-r.top)*2/h)
    ray.setFromCamera(mouse,camera)
    const result=ray.intersectObject(root,true).find(x=>!x.object.isInstancedMesh&&(!st.section||cutPlane.distanceToPoint(x.point)>=0))
    for(let o=result?.object;o;o=o.parent){
      if(ids.includes(o.name.slice(0,2)))return o.name.slice(0,2)
      if(o.name.startsWith('Tail_'))return 'Tail'
      if(controlsMap[o.name])return o.name
    }
    return ''
  }
  canvas.addEventListener('pointerdown',e=>{
    const body=st.mode==='body'
    if(!body&&st.mode!=='part')return
    let key=body?'Body':pick(e)
    if(!key){st.selected='';onEdit('select');return}
    if(key==='Body'&&!body)key='Hatch'
    controls.enabled=false;canvas.setPointerCapture(e.pointerId)
    st.selected=body?'':key
    st.gait=false
    drag={key,id:e.pointerId,x:e.clientX,y:e.clientY,modifier:e.shiftKey||e.button===2}
    onEdit('select')
  },true)
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const x=e.clientX-drag.x,y=drag.y-e.clientY
    drag.x=e.clientX;drag.y=e.clientY
    const key=drag.key,alt=drag.modifier||e.shiftKey
    const scale=2*camera.position.distanceTo(controls.target)*Math.tan(camera.fov*deg*.5)*1000/h
    if(ids.includes(key)){
      const [a,b,c]=st.legs[key]
      const lateral=alt||st.sideDrag
      st.legs[key]=[clamp(a-(lateral?0:x*scale),-45,45),clamp(b+(lateral?x*scale:0),-18,18),clamp(c+y*scale,0,60-st.crouch)]
    }else if(key==='Head'){
      st.head=clamp(st.head+x*.37,-30,30);st.pitch=clamp(st.pitch+y*.32,-15,20)
    }else if(key==='EarL'||key==='EarR'){
      const k='ear'+key.slice(-1);st[k]=clamp(st[k]+(x+y)*.55,-38,38)
    }else if(key==='Tail')st.tail=clamp(st.tail+(x+y)*.46,-50,50)
    else if(key==='Hatch'||key==='Battery')st.hatch=clamp(st.hatch+(x+y)*.6,0,105)
    else{
      const rotate=st.rotate!==alt,axes=st.plane==='XZ'?[0,2]:st.plane==='XY'?[0,1]:[1,2]
      const update=(axis,delta)=>{
        const i=axis+(rotate?3:0)
        st.pose[i]=clamp(st.pose[i]+delta*(rotate?.32:scale),rotate?-180:-230,rotate?180:230)
      }
      update(axes[0],rotate?x:-x);update(axes[1],y)
    }
    onEdit('drag')
  })
  function end(e){
    if(!drag||e.pointerId!==drag.id)return
    drag=null;controls.enabled=true
    if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
    onEdit('release')
  }
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end)
  canvas.addEventListener('lostpointercapture',end)
  canvas.addEventListener('dblclick',()=>setView('hero'))
  requestAnimationFrame(animate)
  return {handles,setView,fit,names,refresh(m,immediate=false){
    lastM=m;dirty=true
    if(immediate)draw(lastM)
  },proxy(){return closest*1000}}
}

