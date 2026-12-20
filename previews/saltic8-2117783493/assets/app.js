import * as T from './three.module.js'
import {GLTFLoader} from './GLTFLoader.js'
import {OrbitControls} from './OrbitControls.js'
import {RoomEnvironment} from './RoomEnvironment.js'
import {loadMotion} from './motion.js'

const $=s=>document.getElementById(s), canvas=$('model'), scene=new T.Scene()
const camera=new T.PerspectiveCamera(25,1,.002,20)
const steps=[
 ['八足着地','八条腿围绕头胸部展开。拖动模型换个角度，看看脚垫下方的弯爪。',34,17,1.27,-.012,.083,[[11,'主眼',1,-1],[205,'足垫',-1,-1]]],
 ['主眼追踪','镜片保持固定，视网膜在镜筒里移动。打开透视，观察这对主眼的内部结构。',9,8,.365,.085,.151,[[11,'主眼镜片',1,1],[17,'侧眼',-1,-1]]],
 ['失压收腿','蓝色管路沿腿延伸。拖动压力滑杆，观察腿部如何随压力降低向内折叠。',57,30,1.32,-.009,.08,[[70,'液压腔',-1,-1],[194,'膝关节',1,-1]]],
 ['交替迈步','两组足交替支撑身体。看一看哪四只脚先抬起，哪四只还停在地面上。',89,14,1.31,-.026,.105,[[203,'膝部齿轮',1,-1]]],
 ['起跳牵引','起跳前先固定一根丝，后足随即蹬伸。镜头跟随机身，锚点向后移出画面。',80,12,1.62,-.013,.185,[]],
 ['分解装配','416 个零件按装配层级分开。转到背面，可以看到驱动齿轮、内脏和纺丝机构。',48,24,1.97,-.034,.134,[[79,'神经中枢',1,-1],[1,'头胸甲',-1,-1]]]
]
const v=new T.Vector3(),point=new T.Vector3(),parts=[],items=[],dim=[],pads=[],layers=new Map()
let renderer,controls,seek,rig,frame=1,step=0,age=0,idle=0,tour=false,see=false,manualP=null,flight=null,stitch,shadow,
    width=1,height=1,lastTime=0,moving=false,loading=true,raf=0,focusUntil=0,lastTouch=0
const press=(id,on)=>$(id).setAttribute('aria-pressed',String(on))
const clamp=T.MathUtils.clamp,rad=T.MathUtils.degToRad,smooth=(n,a,b)=>T.MathUtils.smoothstep(n,a,b)
const palette=document.querySelectorAll('[data-paint]')
const buttons=document.querySelectorAll('[data-step]')
const mobile=()=>matchMedia('(max-width:760px)').matches
function updatePressure(value){
 const x=Math.round(value*10)/10
 $('pressure').value=Math.min(x,28)
 $('pressure').style.setProperty('--p',clamp(x/28*100,0,100)+'%')
 $('kpa').textContent=String(x)
}
function init3d(){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 renderer.setClearColor(0,0)
 renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.04
 const room=new RoomEnvironment(),generator=new T.PMREMGenerator(renderer)
 const env=generator.fromScene(room,.04)
 scene.environment=env.texture;scene.environmentIntensity=.83
 room.dispose();generator.dispose()
 const key=new T.DirectionalLight(0xfff9ed,2.45);key.position.set(1.3,2.8,1.7)
 const rim=new T.DirectionalLight(0xe5efff,1.75);rim.position.set(-1.7,1.3,-2)
 scene.add(key,rim,new T.HemisphereLight(0xffffff,0xc3b7a9,.91))
 controls=new OrbitControls(camera,canvas)
 controls.enableDamping=true;controls.dampingFactor=.09;controls.enablePan=false
 controls.minDistance=.14;controls.maxDistance=8.5;controls.rotateSpeed=.72;controls.zoomSpeed=.95
 controls.minPolarAngle=.035;controls.maxPolarAngle=Math.PI-.035
 controls.addEventListener('start',()=>{moving=true;flight=null;setTour(false);focusUntil=performance.now()+800;renderSoon()})
 controls.addEventListener('end',()=>{moving=false;focusUntil=performance.now()+700;renderSoon()})
 controls.addEventListener('change',renderSoon)
 canvas.addEventListener('dblclick',()=>resetCamera())
 canvas.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')return;let now=performance.now();if(now-lastTouch<280)resetCamera();lastTouch=now})
 new ResizeObserver(()=>{resize();if(!loading)aim(step,true)}).observe($('scene'))
 resize()
}
function resize(){
 width=Math.max(1,canvas.clientWidth);height=Math.max(1,canvas.clientHeight)
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile()?1.8:1.65))
 renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();renderSoon()
}
function shadowMesh(w,d,opacity){
 const g=document.createElement('canvas');g.width=g.height=128
 const c=g.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'rgba(0,0,0,1)');grad.addColorStop(.47,'rgba(0,0,0,.44)');grad.addColorStop(1,'rgba(0,0,0,0)')
 c.fillStyle=grad;c.fillRect(0,0,128,128)
 const obj=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color:0x34322e,map:new T.CanvasTexture(g),transparent:true,opacity,depthWrite:false,toneMapped:false}))
 obj.rotation.x=-Math.PI/2;scene.add(obj);return obj
}
function setupModel(gltf){
 rig=gltf.scene;scene.add(rig)
 rig.traverse(o=>{
   if(!o.isMesh)return
   const node=gltf.parser.json.nodes[gltf.parser.associations.get(o)?.nodes]
   if(node?.mesh===undefined)throw Error('Node mismatch')
   const id=node.mesh;parts[id]=o;const type=gltf.parser.json.materials[gltf.parser.json.meshes[id].primitives[0].material].name
   const isEye=(id>=8&&id<=33),inside=id>=79&&id<176,pipe=type==='Blood'
   const key=type+':'+(pipe?'pipe':inside?'inner':isEye?'mask':'outer')
   if(!layers.has(key)){
     const mat=o.material.clone()
     if(type==='Armour'){mat.roughness=.34;mat.metalness=.1;mat.clearcoat=.76;mat.clearcoatRoughness=.23}
     if(type==='Signal'){mat.toneMapped=false;mat.emissive.setHex(0xf51908);mat.emissiveIntensity=.95}
     if(pipe){mat.color.set(0x2375ef);mat.emissive.set(0x035afb);mat.emissiveIntensity=1.2}
     if(type==='Venom'){mat.emissive.set(0xff2a1d);mat.emissiveIntensity=1.5}
     layers.set(key,{mat,inside,isEye,pipe,type,opacity:mat.opacity})
   }
   o.material=layers.get(key).mat
   o.geometry.computeBoundingSphere()
   if(pipe)items.push(o)
   if(id>=176&&(id-176)%30===29)pads.push([o,shadowMesh(.071,.052,.5)])
 })
 if(parts.filter(Boolean).length!==416)throw Error('Expected 416 parts')
 shadow=shadowMesh(.74,.46,.24);shadow.position.x=-.056
 stitch=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0x695c50,transparent:true,opacity:.78}))
 stitch.frustumCulled=false;stitch.visible=false;scene.add(stitch)
}
function visibility(){
 for(const o of items)o.visible=see||step===5
 for(const entry of layers.values()){
   const {mat,type,inside,isEye,pipe,opacity}=entry
   const a=see&&!inside&&!pipe?(isEye?.13:type==='Armour'?.12:.18):step===5&&type==='Graphite'&&!inside?.7:1
   mat.opacity=opacity*a;mat.transparent=mat.opacity<.999;mat.depthWrite=!mat.transparent;mat.needsUpdate=true
 }
 press('xray',see)
}
function aim(n,now=false){
 let [,,az,el,d,x,y]=steps[n]
 const compact=mobile(),aspect=width/height
 const factor=compact?Math.max(1.02,1.42/aspect):Math.max(1.01,1.99/aspect)
 d*=Math.min(factor,3.7)
 const direction=new T.Vector3(Math.cos(rad(el))*Math.cos(rad(az)),Math.sin(rad(el)),Math.cos(rad(el))*Math.sin(rad(az)))
 const dst=new T.Vector3(x,y,0),position=direction.multiplyScalar(d).add(dst)
 if(now){flight=null;camera.position.copy(position);controls.target.copy(dst);controls.update();renderSoon();return}
 flight={start:performance.now(),from:camera.position.clone(),to:position,base:controls.target.clone(),dst}
 renderSoon()
}
function resetCamera(){setTour(false);aim(step)}
function rebuildPins(){
 $('labels').replaceChildren();dim.length=0
 for(const [id,name,dx,dy] of steps[step][7]){
  let pin=document.createElement('div'),label=document.createElement('span')
  pin.className='pin'+(dx<0?' left':'');label.textContent=name;pin.append(label);$('labels').append(pin);dim.push({pin,id,dx,dy})
 }
}
function drawPins(){
 for(const {pin,id,dx,dy} of dim){
   const obj=parts[id]
   obj.localToWorld(point.copy(obj.geometry.boundingSphere.center)).project(camera)
   const x=(1+point.x)*width/2,y=(1-point.y)*height/2
   const ax=dx*(mobile()?27:51),ay=dy*(mobile()?27:46)
   pin.hidden=(id<=33&&id>=8&&camera.position.x<.12)||moving||!!flight||point.z>1||x+ax<56||x+ax>width-56||y+ay<17||y+ay>height-21||(!mobile()&&x+ax<width*.22&&(y+ay>height*.62||y+ay<height*.32))
   if(pin.hidden)continue
   pin.style.transform='translate('+(x-4)+'px,'+(y-4)+'px)'
   pin.style.setProperty('--dx',ax+'px');pin.style.setProperty('--dy',ay+'px')
   pin.style.setProperty('--len',Math.hypot(ax,ay)+'px');pin.style.setProperty('--ang',Math.atan2(ay,ax)+'rad')
 }
}
function setTour(flag){
 tour=flag;idle=0;press('auto',tour);$('auto').querySelector('span').textContent=tour?'暂停巡览':'自动巡览'
 $('auto').setAttribute('aria-label',tour?'暂停巡览':'自动巡览');renderSoon()
}
function choose(i,user=true,immediate=false){
 if(user)setTour(false)
 step=(i+6)%6;document.body.classList.toggle('macro',step===1);age=0;idle=0;manualP=null;see=step===2
 $('title').textContent=steps[step][0];$('copy').textContent=steps[step][1];$('counter').textContent='0'+(step+1)+' / 06'
 $('repeat').hidden=step!==4
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===step)))
 press('tear',step===5);$('tear').querySelector('span').textContent=step===5?'重组':'拆解'
 rebuildPins();visibility();aim(step,immediate);renderSoon()
}
function wire(){
 buttons.forEach(b=>b.onclick=()=>choose(+b.dataset.step))
 $('auto').onclick=()=>{setTour(!tour);if(tour)choose(step,false)}
 $('repeat').onclick=()=>choose(4);$('next').onclick=()=>choose(step+1);$('prev').onclick=()=>choose(step-1)
 $('tear').onclick=()=>choose(step===5?0:5);$('reset').onclick=()=>choose(0)
 $('xray').onclick=()=>{setTour(false);see=!see;visibility();renderSoon()}
 $('pressure').oninput=e=>{const p=+e.target.value;setTour(false);if(step!==2)choose(2);manualP=p;updatePressure(p);renderSoon()}
 for(const b of palette)b.onclick=()=>{
    for(const opt of palette)opt.setAttribute('aria-pressed',String(opt===b))
    for(const {type,mat} of layers.values())if(type==='Armour')mat.color.set('#'+b.dataset.paint)
    renderSoon()
 }
 if(!document.fullscreenEnabled)$('expand').hidden=true
 $('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 window.onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='INPUT')return
  if([' ','Enter'].includes(e.key)&&e.target.tagName==='BUTTON')return
  const k=e.key.toLowerCase()
  if(k==='arrowright')choose(step+1)
  else if(k==='arrowleft')choose(step-1)
  else if(k===' '||k==='t')$('auto').click()
  else if(k==='r')$('reset').click()
  else if(k==='e')$('tear').click()
  else if(k==='x')$('xray').click()
  else if(/^[1-6]$/.test(k))choose(+k-1)
  else return
  e.preventDefault()
 }
}
function pose(){
 let pressure=28
 switch(step){
 case 0:frame=1;break
 case 1:frame=1;break
 case 2:{
   let t=age%5.1
   const ratio=manualP===null?smooth(t,.65,1.95)-smooth(t,2.75,4.15):1-manualP/28
   pressure=28*(1-ratio)
   let lo=0,hi=1
   for(let k=0;k<13;k++){const x=(lo+hi)/2;if(smooth(x,0,1)<ratio)lo=x;else hi=x}
   frame=1+30*(lo+hi)/2;break
 }
 case 3:frame=91+((age*30)%(30*3/1.7));break
 case 4:frame=clamp(166+(age-.4)*23,166,232);pressure+=32*(smooth(frame,168,181)-smooth(frame,186,199));break
 case 5:frame=256+30*smooth(age,.08,1.55);break
 }
 updatePressure(pressure)
 if(step===1){
   seek(1+age*30%359)
   const l=parts[102].position.clone(),r=parts[105].position.clone()
   seek(1);parts[102].position.copy(l);parts[105].position.copy(r)
 }else seek(frame)
 rig.updateMatrixWorld(true)
 const above=camera.position.y>.01
 shadow.visible=above&&!see
 shadow.material.opacity=.24*(1-clamp((rig.children[0].position.y-.15)*3.6,0,.88))
 for(const [o,s] of pads){
  o.getWorldPosition(v);s.visible=above&&!see&&v.y<.05;s.position.set(v.x,-.001,v.z);s.material.opacity=.51*(1-smooth(v.y,.003,.05))
 }
 stitch.visible=step===4&&frame>=184&&frame<232
 if(stitch.visible){
  const a=stitch.geometry.attributes.position
  parts[65].getWorldPosition(v)
  a.setXYZ(0,v.x,v.y,v.z);a.setXYZ(1,-.34-1.15*clamp((frame-184.6)/28.5,0,1),.004,0);a.needsUpdate=true
  stitch.material.opacity=.83*(1-smooth(frame,215,232))
 }
}
function renderSoon(){if(!loading&&!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
function draw(ms){
 raf=0
 const dt=lastTime?Math.min(.075,(ms-lastTime)/1000):0
 lastTime=ms;age+=dt;idle+=dt
 if(tour&&idle>6.4)choose(step+1,false)
 if(flight){
   const n=smooth(ms-flight.start,0,820)
   camera.position.lerpVectors(flight.from,flight.to,n);controls.target.lerpVectors(flight.base,flight.dst,n)
   if(n>=1)flight=null
 }
 controls.update();pose();drawPins();renderer.render(scene,camera)
 if(tour||moving||flight||ms<focusUntil||step===1||(step===2&&manualP===null)||step===3||(step===4&&age<3.45)||(step===5&&age<1.75))renderSoon()
}
async function boot(){
 try{
   init3d()
   const gltf=await new GLTFLoader().loadAsync(new URL('./saltic.glb',import.meta.url).href)
   setupModel(gltf);seek=await loadMotion(gltf)
   loading=false;wire();choose(0,false,true);document.body.classList.add('ready')
   document.addEventListener('visibilitychange',()=>{lastTime=0;renderSoon()})
 }catch(err){console.error(err);document.body.classList.add('error');$('loading').querySelector('b').textContent='模型加载失败 · 点击重试';$('loading').onclick=()=>location.reload()}
}
boot()
