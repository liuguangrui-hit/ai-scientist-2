import {openModel} from './load.js'
const $=id=>document.getElementById(id)
const places=[
 ['全景','一圈看遍小城','三节车厢沿高架环线行驶。从广场往上看，列车穿过玻璃拱顶，沿弯道驶向街区背面。'],
 ['广场','水从哪里落下？','看喷泉上层的石碗。四束水沿弧线落回池内，在水面上留下四组细小的波纹。',[10.3,-21.2,1.92],'喷泉广场'],
 ['水榭','湖边的八角亭','沿池岸转到亭子背面，可以看见木桥与步道相接。八根木柱围出观景台，屋顶由一圈圈收窄的金属板拼成。',[-35.65,-10.38,4.3],'湖心水榭'],
 ['轨道','沿着高架走','两段直轨由半径 19.5 米的弯道连接。顺着轨枕看向远处，可以找到列车上方的接触线。',[-3,-.5,9.1],'高架环线'],
 ['车站','弯道上的车站','列车靠站时，三节车厢各自朝向不同的方向。转到站台外侧，观察玻璃拱顶下的弧形站台和两段楼梯。',[34,2.9,14.6],'玻璃车站'],
 ['钟楼','屋顶上的四面钟','塔楼从低矮的街角建筑上升起。绕到背面，能看见另外两只表盘，时间都停在十点一刻。',[34.43,-31.66,12.8],'钟楼']
]
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,stage=$('stage'),canvas=$('canvas')
let grid,chosen=0,touring=false,active=!reduce,night=false,marks=true,split=false,amount=0,sim=0,anim=null,last=0
function button(text,cls,id,callback){
 const b=document.createElement('button');b.innerHTML=text;b.className=cls;b.onclick=callback;$(id).appendChild(b);return b
}
const stops=places.map((p,i)=>button('<i>0'+(i+1)+'</i>'+p[0],'stop','stops',()=>goto(i)))
const tags=places.map((p,i)=>i?button('<small>'+p[4]+'</small>','tag','labels',()=>goto(i)):null)
function state(){
 function btn(id,on,name,caption){
  $(id).setAttribute('aria-pressed',String(on))
  if(name)$(id).querySelector('use').setAttribute('href','#'+name)
  if(caption)$(id).querySelector('span').textContent=caption
 }
 btn('tour',touring,touring?'pause':'play',touring?'退出导览':'自动导览')
 btn('run',active,active?'pause':'play',active?'列车运行中':'继续运行')
 btn('layer',split);btn('hot',marks);btn('light',night,night?'moon':'sun',night?'暮色':'日光')
 document.body.classList.toggle('dark',night);if(!touring)$('progress').style.width='0'
 $('heading').textContent=places[chosen][1];$('copy').textContent=places[chosen][2];$('num').textContent='0'+(chosen+1)+' / 06'
 stops.forEach((b,j)=>{b.classList.toggle('on',j===chosen);if(chosen===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 document.body.classList.toggle('close',touring||chosen!==0)
}
state();$('labels').hidden=true
function fov(i){return 360/Math.PI*Math.atan(Math.tan(grid.views[i][2]*Math.PI/360)*Math.max(i===0?(split?1.085:.99):.96,(i===0?1.585:1.18)/grid.cam.aspect))}
function goto(i,instant=false){
 touring=false;chosen=i;if(i===3||i===4)split=false;state();if(!grid)return
 const {views,v,cam,ctl}=grid,a=views[i],pos=v(...a[0]),target=v(...a[1])
 if(split){pos.y+=13;target.y+=6}
 if(instant||reduce){anim=null;cam.position.copy(pos);ctl.target.copy(target);cam.fov=fov(i);cam.updateProjectionMatrix();ctl.update()}
 else anim={from:cam.position.clone(),dist:cam.position.distanceTo(pos),start:performance.now(),old:ctl.target.clone(),angle:cam.fov,pos,target,fov:fov(i)}
 dirty=true
}
function resize(){
 if(!grid)return
 const {cam,renderer}=grid,w=stage.clientWidth,h=stage.clientHeight
 cam.aspect=w/h;renderer.setSize(w,h,false);cam.fov=fov(chosen);if(anim)anim.fov=anim.angle=cam.fov;cam.updateProjectionMatrix();dirty=true
}
function takeOver(){if(touring){touring=false;state()}anim=null;dirty=true}
function lights(){
 if(!grid)return
 const {sun,hemi,mats,floor}=grid
 sun.intensity=night?.54:2.8;sun.color.set(night?0xabc6ff:0xfff7ed);hemi.intensity=night?.61:1.04
 hemi.color.set(night?0x8aa4fa:0xeaf0ff);hemi.groundColor.set(night?0x7c6489:0xe5d9cb)
 floor.material.opacity=night?.43:.26
 for(const m of mats){
   if(m.name==='lit')m.emissive.setRGB(...(night?[1,.59,.225]:[.55,.36,.132]))
   if(m.name==='clear')m.emissive.setRGB(...(night?[.22,.16,.105]:[.11,.14,.16]))
 }
 dirty=true
}
function locate(){
 const {cam,v}=grid
 const show=marks&&!touring&&!anim&&chosen===0
 $('labels').hidden=!show;if(!show)return
 cam.updateMatrixWorld()
 const W=stage.clientWidth,H=stage.clientHeight,busy=[],tiny=W<670
 for(const i of [4,2,5,1,3]){
  const pt=v(...places[i][3]);if(i===4||i===3)pt.y+=amount*10
  pt.project(cam)
  const x=(1+pt.x)*W/2,y=(1-pt.y)*H/2,el=tags[i]
  const hide=pt.z>1||pt.z< -1||x<49||x>W-50||y<66||y>H-42||(x<W*.28&&y<148)||(tiny&&i===3)||busy.some(([u,w])=>Math.abs(u-x)<(tiny?70:94)&&Math.abs(w-y)<55)
  el.hidden=hide
  if(!hide){el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';busy.push([x,y])}
 }
}
let dirty=true
function paint(now){
 if(!grid||document.hidden)return
 const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now
 const {cam,ctl,renderer,scene,update,guide,nodes}=grid
 if(active)sim+=dt
 if(touring){
  if(sim>=22)goto(0)
  else{
   guide(sim);$('progress').style.width=(sim/22*100)+'%'
   const i=sim<3?0:sim<6.45?1:sim<10?2:sim<14.3?3:sim<18.1?4:sim<20.2?5:0
   if(i!==chosen){chosen=i;state()}
  }
 }
 if(anim){
  const a=anim,t=Math.min(1,Math.max(0,(now-a.start)/1250)),k=t*t*(3-2*t)
  ctl.target.lerpVectors(a.old,a.target,k);cam.position.lerpVectors(a.from,a.pos,k);cam.position.y+=Math.sin(k*Math.PI)*a.dist*.157
  cam.fov=a.angle+(a.fov-a.angle)*k;cam.updateProjectionMatrix();if(t>=1)anim=null;dirty=true
 }
 if(Math.abs(amount-Number(split))>.001){amount=reduce?Number(split):amount+(Number(split)-amount)*(1-Math.exp(-6*dt));dirty=true}
 else amount=Number(split)
 const moved=ctl.update()
 if(!active&&!dirty&&!moved)return
 update(sim)
 for(const n of nodes){
  if(n.name==='Threadline viaduct'||n.name==='Threadline station')n.position.y=10*amount
  else if(n.name.startsWith('Tram '))n.position.y+=10*amount
 }
 locate();renderer.render(scene,cam);dirty=false
}
$('retry').onclick=()=>location.reload()
$('light').onclick=()=>{night=!night;state();lights()}
$('hot').onclick=()=>{marks=!marks;if(marks&&(chosen!==0||touring))goto(0);state();dirty=true}
$('layer').onclick=()=>{split=!split;goto(0)}
$('home').onclick=()=>{split=false;goto(0)}
$('run').onclick=()=>{active=!active;state();dirty=true}
$('tour').onclick=()=>{
 if(touring){takeOver();return}
 touring=true;split=false;sim=0;active=true;anim=null;last=performance.now();chosen=0;state();dirty=true
}
$('fullscreen').onclick=async()=>{
 const b=document.body
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(b.classList.contains('full')){b.classList.remove('full');return}
 try{await document.documentElement.requestFullscreen()}catch{b.classList.add('full')}
}
document.addEventListener('fullscreenchange',()=>document.body.classList.toggle('full',!!document.fullscreenElement))
function zoom(k){
 if(!grid)return
 takeOver();const {cam,ctl}=grid
 const dir=cam.position.clone().sub(ctl.target),d=Math.max(ctl.minDistance,Math.min(ctl.maxDistance,dir.length()*k))
 cam.position.copy(ctl.target).add(dir.setLength(d));ctl.update();dirty=true
}
$('near').onclick=()=>zoom(.78);$('far').onclick=()=>zoom(1/.78)
canvas.ondblclick=()=>$('home').click()
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true})
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape'&&!document.fullscreenElement)document.body.classList.remove('full')
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goto((chosen+(e.key==='ArrowRight'?1:5))%6)}
 if(/^[1-6]$/.test(e.key))goto(+e.key-1)
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('run').click()}
 if(e.key==='+'||e.key==='=')zoom(.8);if(e.key==='-')zoom(1.25)
 if(e.key==='Home'){e.preventDefault();$('home').click()}
})
async function start(){
 grid=await openModel($)
 const {ctl,renderer}=grid
 ctl.addEventListener('start',takeOver);ctl.addEventListener('change',()=>{dirty=true})
 ctl.enablePan=true;ctl.maxDistance=260;ctl.minDistance=3
 new ResizeObserver(resize).observe(stage);resize();lights();goto(chosen,true)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('loading').hidden=false;$('msg').textContent='三维视图已中断';$('retry').hidden=false})
 canvas.addEventListener('webglcontextrestored',()=>location.reload())
 if(location.search.includes('inspect'))window.threadlineInspect=()=>({eye:grid.cam.position.toArray(),target:grid.ctl.target.toArray(),nodes:grid.nodes.length,triangles:grid.count,time:sim,layer:amount,shot:chosen,auto:touring,night,active,draws:renderer.info.render.calls})
 last=performance.now();paint(last);document.body.classList.add('ready');$('loading').hidden=true;renderer.setAnimationLoop(paint)
}
start().catch(e=>{console.error(e);$('msg').textContent='无法载入三维模型，请检查网络和 WebGL 支持';$('retry').hidden=false;$('amount').hidden=true})
