import * as T from './three.module.js'
import {build} from './scene.js'
import {makeFinish} from './finish.js'
const $=id=>document.getElementById(id), V=(...p)=>new T.Vector3(...p), C=T.MathUtils.clamp
const dict={
 series:['三维建筑图鉴','Architecture in 3D'],help:['操作指南','Controls'],title:['诺坎普球场','Camp Nou'],sub:['SPOTIFY CAMP NOU','BARCELONA · SPAIN'],
 auto:['自动导览','Auto tour'],manual:['手动','Manual'],reset:['重置模型','Reset'],split:['分解视图','Explode'],join:['合拢模型','Assemble'],labels:['标注','Labels'],
 size:['草坪尺寸','Pitch size'],decks:['看台层数','Tiers'],count:['模型座位数','Model seats'],roof:['顶棚分片','Roof panels'],
 hint:['拖拽旋转 · 滚轮或双指缩放 · 双击恢复视角','Drag to orbit · Scroll or pinch to zoom · Double-click to reset'],keys:['← → 切换章节　 空格播放','← → Chapters   Space to play'],
 guide:['拖动球场可以从各个方向观察。用滚轮或双指缩放，双击回到当前章节的初始视角。点击标注可以直接跳到对应部位。','Drag the model to orbit. Use the wheel or pinch to zoom. Double-click to restore the current view. Select a label to explore that part.'],
 guide2:['数字键 1–6 切换章节，E 展开或收拢，R 重置，空格播放或暂停。导览中随时拖动即可接管。','Press 1–6 for chapters, E to explode, R to reset, or Space to play and pause. Drag any time to take control.'],
 fine:['本作品为独立三维重建，座位数来自模型。部分尺寸、隐蔽结构及光照根据演示画面推定，不能作为场馆测绘数据。','Independent reconstruction. Counts describe this model. Unseen structure, lighting and some dimensions are inferred from a visual reference.'],
 more:['放大','Zoom in'],less:['缩小','Zoom out'],center:['恢复视角','Restore view'],prev:['上一章','Previous'],next:['下一章','Next'],full:['全屏','Fullscreen'],language:['Switch to English','切换到中文']
}
const chapters=[
 [['球场总览','Overview'],['环形看台与开放式顶棚','The stadium bowl'],['沿着红蓝立面转一圈，或点击标注，看看顶棚下的三层看台。','Orbit the red and blue facade or choose a label to explore what lies beneath the roof.'],'OVERVIEW'],
 [['主入口','Entrance'],['折返楼梯与玻璃中庭','The corner atrium'],['平台连接三层门厅。沿着右侧的折返楼梯向上，就能透过入口望见草坪。','Three levels meet at the corner. Follow the switchback stairs up to the opening over the pitch.'],'ENTRANCE'],
 [['结构分解','Exploded'],['从顶棚到外立面','Three assemblies'],['顶棚、看台与外立面沿竖向分开。拖动模型，从侧面观察每一层的支撑关系。','Roof, seating and facade separate vertically. Orbit to see how the three structures fit together.'],'EXPLODED'],
 [['看台俯瞰','Seating'],['红蓝相间的座椅拼图','A mosaic of seats'],['移开顶棚，俯看三层座席。中层的黄色字母与队徽由不同颜色的椅背拼出。','With the roof removed, the middle tier reveals lettering and a crest formed by individual seats.'],'OPEN ROOF'],
 [['草坪视角','Pitch'],['站在看台转角','From the corner stand'],['朝球场中央望去，顶棚把阴影投在草坪上。拖动环顾，滚轮调整视野。','The roof casts a shadow over the pitch. Drag to look around and zoom in on the goals.'],'PITCH VIEW'],
 [['贵宾座椅','VIP seat'],['一张座椅的细节','A closer look'],['转到侧面查看头枕、扶手与杯托。球场连廊前的 20 张贵宾椅采用同一套模型。','Inspect the headrest, cup holders and mounts. The concourse uses 20 instances of this chair.'],'VIP DETAIL']
]
let lang=0,step=0,playing=false,show=true,returnStep=0,stamp=0,dirty=true,anim=null,previous=0
let scale=1,theta=0,phi=0,w=0,h=0,ax=0,ay=0,level=0,flat=false,gesture=false,desk=true
const stage=$('stage'),canvas=$('model'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const nodes=chapters.map((chapter,i)=>{
 let b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b><span></span><svg><use href="#right"/></svg>';b.onclick=()=>go(i);$('chapters').append(b);return b
})
function copy(){
 document.documentElement.lang=lang?'en':'zh-CN';$('language').textContent=lang?'中文':'EN'
 $('explode').querySelector('span').dataset.i=step===2?'join':'split'
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=dict[el.dataset.i][lang])
 for(const id of ['more','less','center','prev','next','language','full']){$(id).title=dict[id][lang];$(id).setAttribute('aria-label',dict[id][lang])}
 nodes.forEach((b,i)=>{b.querySelector('span').textContent=chapters[i][0][lang];b.classList.toggle('current',step===i);b.setAttribute('aria-pressed',step===i)})
 $('seq').textContent='0'+(step+1);$('subject').textContent=chapters[step][1][lang];$('description').textContent=chapters[step][2][lang]
 $('angle').textContent=chapters[step][3];$('explode').classList.toggle('on',step===2)
 $('tour').classList.toggle('active',playing);$('manual').classList.toggle('active',!playing)
 $('tour').querySelector('use').setAttribute('href',playing?'#pause':'#play')
 $('pins').classList.toggle('off',!show);$('pins').setAttribute('aria-pressed',show)
 document.querySelector('.progress div').style.width=playing?'0%':'0%'
}
copy()
let renderer
try{renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})}
catch(err){$('loading').lastElementChild.textContent='请在支持 WebGL 2 的浏览器中启用硬件加速，再刷新。';throw err}
const compact=matchMedia('(pointer:coarse)').matches||innerWidth<760
const {scene,stadium,land,groups,model,sun,skyLight,seats}=build(),sky=scene.background
const floorTint=new T.Color(0xf5f1e8)
scene.background=floorTint;scene.fog=null
land.material=new T.ShadowMaterial({color:0x44382e,opacity:.19})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
sun.shadow.mapSize.setScalar(compact?2048:4096);sun.position.set(-61,154,155)
const finish=makeFinish(renderer),camera=new T.PerspectiveCamera(24,1,.25,8700)
const detail=new T.Scene()
detail.background=floorTint
const rim=new T.DirectionalLight(0xcde1ff,2.3),key=new T.DirectionalLight(0xffebda,2.6)
rim.position.set(2,1,-3);key.position.set(-3,4,3)
detail.add(model,rim,key,new T.HemisphereLight(0xfffcf6,0xdbe5ee,1.69))
const sh=document.createElement('canvas');sh.width=sh.height=256
const cc=sh.getContext('2d'),rad=cc.createRadialGradient(128,128,0,128,128,128)
rad.addColorStop(0,'#342c23a4');rad.addColorStop(.5,'#342c233e');rad.addColorStop(1,'#342c2300');cc.fillStyle=rad;cc.fillRect(0,0,256,256)
const contact=new T.Mesh(new T.PlaneGeometry(1.9,1.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false}))
contact.rotation.x=-Math.PI*.5;detail.add(contact)
const base=[
 {a:.787,e:.489,r:776,t:[0,-4,0],v:433},
 {a:.91,e:.193,r:142,t:[83,22.5,102],v:126},
 {a:.72,e:.385,r:860,t:[0,58,0],v:477},
 {a:.38,e:1.14,r:710,t:[0,9,0],v:425},
 {a:.73,e:.121,r:89,t:[-5.7,6.9,5],v:148},
 {a:-.58,e:.183,r:3.74,t:[0,.59,0],v:2.1}
]
const annotations=[
 [[2,-56,45,97,-1,-1,'环形顶棚','Roof'],[1,85,17,103,1,1,'主入口','Entrance'],[3,4,22,-87,1,-1,'看台','Stands']],
 [[2,81,42,105,1,-1,'顶棚','Roof'],[4,80,26,97,-1,1,'场内','Pitch']],
 [[0,82,154,-55,1,-1,'顶棚','Roof'],[3,-43,71,89,-1,0,'看台','Bowl'],[1,85,18,104,1,1,'外立面','Facade']],
 [[4,0,.1,0,-1,-1,'草坪','Pitch'],[5,52,12,70,1,1,'贵宾席','VIP seats']],
 [[3,-73,23,0,-1,1,'二层看台','Middle tier']],
 [[5,0,1.08,.05,1,-1,'头枕','Headrest'],[5,-.31,.51,.232,-1,-1,'杯托','Cup holder'],[5,.265,.059,.1,1,0,'支座','Mount']]
]
let marks=[]
function labels(){
 $('marks').replaceChildren()
 marks=annotations[step].map(([id,x,y,z,l,k,cn,en])=>{
   let line=document.createElement('i'),b=document.createElement('button');line.className='leader';b.className='marker'
   b.innerHTML=(step<5?'<b>0'+(id+1)+'</b>':'')+(lang?en:cn)
   b.onclick=()=>{if(step!==id)go(id);else{pause();scale=1.5;phi=.18;theta=l*.83;dirty=true}}
   $('marks').append(line,b)
   return {b,line,p:V(x,y,z),l,k}
 })
}
function place(){
 const root=$('marks');root.hidden=!show||!!anim||gesture||scale>1.68||Math.abs(theta-base[step].a)>.67||Math.abs(phi-base[step].e)>.4
 if(root.hidden)return
 let used=[]
 for(let {p,b,line,l,k} of marks){
   const v=p.clone().project(camera),x=(v.x+1)*w*.5,y=(1-v.y)*h*.5
   const ww=b.offsetWidth||76,hh=b.offsetHeight||30,dx=Math.min(w*.116,129),dy=Math.min(h*.155,110)
   let a=C(x+l*dx-(l===1?0:ww),12,w-ww-15),m=C(y+k*dy-hh*.5,54,h-hh-51)
   if(w>620&&a+ww>w-68&&m+hh>h-140)a=w-ww-79
   if(used.some(([u,t])=>Math.abs(a-u)<ww+10&&Math.abs(t-m)<hh+8))m=C(m+hh+12,40,h-hh-54)
   let X=a+(l<0?ww:0)-x,Y=m+hh*.5-y,len=Math.hypot(X,Y)
   b.hidden=line.hidden=v.z>1||x<0||x>w||y<0||y>h||len<16
   if(!b.hidden){used.push([a,m]);b.style.transform='translate('+a+'px,'+m+'px)';line.style.width=len+'px';line.style.transform='translate('+x+'px,'+y+'px) rotate('+Math.atan2(Y,X)+'rad)'}
 }
}
function resize(){
 w=stage.clientWidth;h=stage.clientHeight;desk=w>640
 let pixel=Math.min(devicePixelRatio,compact?1.4:1.75,Math.sqrt(2170000/(w*h)))
 renderer.setPixelRatio(pixel);renderer.setSize(w,h,false);camera.aspect=w/h;dirty=true
}
function applyLighting(){
 const inside=step===4
 stage.classList.toggle('inside',inside)
 scene.background=inside?sky:floorTint
 sun.position.set(...(inside?[208,149,54]:[-61,154,155]))
 sun.intensity=inside?3.08:3.26;skyLight.intensity=inside?.95:1.25
 groups.Roof.visible=step!==3
 renderer.shadowMap.needsUpdate=true
}
function pause(){if(playing){playing=false;copy()}dirty=true}
function go(i,automatic=false,instant=false){
 if(!automatic)pause()
 i=(i+6)%6
 if(!automatic&&i===2&&step!==2)returnStep=step
 const old=step,from={a:theta,e:phi,r:base[step].r,t:base[step].t,v:base[step].v,z:scale,L:level}
 step=i;scale=1;theta=base[i].a;phi=base[i].e;stamp=performance.now()
 anim=!instant&&!reduced&&old!==i&&old!==5&&step!==5&&old!==4&&step!==4?{from,start:stamp,ms:i===2||old===2?1100:880}:null
 if(!anim)level=i===2?1:0
 applyLighting();copy();labels();dirty=true
}
function interrupt(){
 pause()
 if(anim){anim=null;level=step===2?1:0;renderer.shadowMap.needsUpdate=true}
}
function zoom(d){interrupt();scale=C(scale*d,step===4?.67:.6,step===4?2.5:step===5?2.3:4.8);dirty=true}
function toggle(){if(playing)pause();else{playing=true;stamp=performance.now();copy();dirty=true}}
function split(){go(step===2?returnStep:2)}
function restore(){go(step,false,true)}
function pose(now){
 const p=base[step];let a=theta,e=phi,r=p.r,t=V(...p.t),span=p.v,z=scale
 if(anim){
  let {start,ms,from:f}=anim,k=C((now-start)/ms,0,1),q=k*k*(3-2*k)
  a=T.MathUtils.lerp(f.a,a,q);e=T.MathUtils.lerp(f.e,e,q);r=T.MathUtils.lerp(f.r,r,q)
  t.lerp(V(...f.t),1-q);span=T.MathUtils.lerp(f.v,span,q);z=T.MathUtils.lerp(f.z,z,q)
  level=T.MathUtils.lerp(f.L,step===2?1:0,q)
  if(step===2||f.L>0)renderer.shadowMap.needsUpdate=true
  if(k>=1){anim=null;renderer.shadowMap.needsUpdate=true}
 }
 groups.Roof.position.y=level*109
 for(let g of ['Bowl','VIP','Pitch'])groups[g].position.y=level*39
 if(playing&&step!==4)a+=.18*Math.sin(Math.min(1,(now-stamp)/5500)*Math.PI)
 let vspan=span/Math.min(camera.aspect,[1.81,1.87,1.53,1.3,1.55,1.25][step])/z
 if(step===4){
   camera.position.set(55.1,17.26,72.86)
   t.copy(camera.position).add(V(-r*Math.sin(a)*Math.cos(e),-r*Math.sin(e),-r*Math.cos(a)*Math.cos(e)))
   vspan=103/z
 }else{
   camera.position.set(r*Math.sin(a)*Math.cos(e),r*Math.sin(e),r*Math.cos(a)*Math.cos(e)).add(t)
 }
 camera.near=step===5?.04:step===4?.08:1;camera.far=step===5?20:6500
 camera.fov=Math.atan(vspan*.5/r)*360/Math.PI;camera.lookAt(t);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 const ruler=$('ruler')
 ruler.hidden=step===4
 let length=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,25,50,100,200].reduce((a,b)=>Math.abs(a*h/vspan-63)<Math.abs(b*h/vspan-63)?a:b)
 ruler.firstChild.style.width=(length*h/vspan)+'px';ruler.lastChild.textContent=length<1?Math.round(length*100)+' cm':length+' m'
 place()
}

function draw(now){
 if(playing){
  let progress=(now-stamp)/5500
  if(progress>=1){if(step===5){pause();go(0,false,true)}else go(step+1,true)}
  else document.querySelector('.progress div').style.width=progress*100+'%'
 }
 if(dirty||anim||playing){
  pose(now)
  if(gesture||playing||anim){renderer.render(step===5?detail:scene,camera)}
  else finish(step===5?detail:scene,camera)
  renderer.shadowMap.autoUpdate=false
  $('loading').hidden=true;dirty=false
 }
 requestAnimationFrame(draw)
}
const touches=new Map()
let gap=0
const spacing=()=>{let [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{
 interrupt();canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(touches.size===2)gap=spacing()
 gesture=true;dirty=true
}
canvas.onpointermove=e=>{
 let q=touches.get(e.pointerId);if(!q)return
 let dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY
 if(touches.size===2){let d=spacing();if(gap>0&&d>0)zoom(d/gap);gap=d}
 else{
   theta-=dx*(step===4?.004:.007)
   phi=C(phi+(step===4?1:-1)*dy*.006,step===4?-.95:step===5?-.3:.06,1.56)
 }
 dirty=true
}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{touches.delete(e.pointerId);gesture=!!touches.size;dirty=true}
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-C(e.deltaY*(e.deltaMode?20:1),-200,200)*.00156))}
canvas.ondblclick=restore
$('more').onclick=()=>zoom(1.22);$('less').onclick=()=>zoom(1/1.22);$('center').onclick=restore
$('pins').onclick=()=>{show=!show;copy();dirty=true}
$('tour').onclick=toggle;$('manual').onclick=pause;$('prev').onclick=()=>go(step-1);$('next').onclick=()=>go(step+1)
$('explode').onclick=split;$('reset').onclick=()=>{show=true;go(0,false,true)}
$('language').onclick=()=>{lang=1-lang;copy();labels();dirty=true}
$('guide').onclick=()=>{pause();$('dialog').showModal()};$('close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle('focus')}}
window.onkeydown=e=>{
 if($('dialog').open||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toLowerCase()
 if(k==='escape')document.body.classList.remove('focus')
 if(k===' '){if(e.target.tagName==='BUTTON')return;e.preventDefault();toggle()}
 if(/^[1-6]$/.test(k))go(+k-1)
 if(k==='arrowright')go(step+1)
 if(k==='arrowleft')go(step-1)
 if(k==='e')split()
 if(k==='r')$('reset').click()
 if(k==='+'||k==='=')zoom(1.2)
 if(k==='-')zoom(1/1.2)
}
window.addEventListener('resize',resize);new ResizeObserver(resize).observe(stage)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
resize();go(0,false,true);requestAnimationFrame(draw)
window.stadiumStatus=()=>({chapter:step,rotation:theta,tilt:phi,zoom:scale,roof:groups.Roof.position.y,deck:groups.Bowl.position.y,seats:seats.length,live:!$('loading').hidden?false:!renderer.getContext().isContextLost(),playing})


