import {T,canvas,render,scene,cam,controls,root,pose,parts,ground,contact,radian,V} from './studio.js';
const $=q=>document.querySelector(q),id=n=>document.getElementById(n),clamp=T.MathUtils.clamp;
const steps=[
 ['整机',0,0,'热量如何从芯片传到机箱外？','散热路径','冷却液沿弯管流动，经散热器的金属鳍片将热量传给空气。转动机身，看看左侧储液罐、三根主管和右侧散热器如何相连。',[32,21,78,0,0,1]],
 ['顶盖',3.12,4.425,'顶盖为什么留出两个八边形开口？','进风口','顶盖与风扇各自固定。抬起银色顶盖，两个风扇仍留在机架上。试着从正上方观察，比较开口和叶轮的轮廓。',[12,29,128,0,0,1.18]],
 ['风扇',5.57,6.86,'两枚叶轮如何带动空气？','双轴风扇','每个转子有 13 片弯曲叶片。叶片绕轴转动，外侧的圆形护罩保持静止。点击叶片可以单独查看整枚风扇。',[29,26,146,0,0,1.28]],
 ['储液罐',8.02,9.425,'绿色液体从哪里进入循环？','储液与回流','透明筒体是储液罐。两处接口分别连接上方回流管和下方供液管。抽出罐体后，可以看到它后面的三只蓄压筒。',[-31,21,118,-35,5,1.02]],
 ['散热器',10.64,11.78,'一排细密的金属薄片有什么用？','液冷回路','右侧散热器有 23 片平行鳍片，用来增大与空气接触的表面积。沿三根镀铬管向右看，每根管都接到不同高度的接口。',[28,21,113,22,5,1.04]],
 ['芯片',13.18,14.425,'绿色标志的金属盖下藏着什么？','芯片与盖板','抬起热扩散盖，主板中央露出两列计算单元。盖板将小面积热源的热量分散到更大的接触面。这是概念模型中的示意布局。',[13,36,108,-12,0,.91]],
 ['排线',15.52,16.96,'七根导线怎样绕过冷却管？','排线走向','绿色排线从主板弯向右侧接线座。移开管路和散热器，七根导线依次展开，露出不同的弯曲半径和两端的金属接头。',[-25,25,112,29,0,.99]],
 ['全拆解',18.32,19.08,'各部件在机箱里怎样叠放？','分层装配','底座、侧板、主板、风扇和顶盖沿不同方向分离。拖动模型绕到背面，观察主板斜角和散热器的位置。点「复装」让所有组件归位。',[27,24,192,0,0,1.88]],
 ['复装',21.18,22.425,'重新装配后，哪些结构仍然可见？','观察窗口','玻璃后的储液罐、芯片盖板和散热鳍片构成一条横向观察路径。从侧面放大，可以看到带有厚度的蜂窝网孔。',[33,21,77,0,0,1]]
];
const names={base:'底座',front:'前窗',left:'左端盖',right:'右端盖',rear:'底盘与背板',lid:'顶盖',fanL:'左风扇',fanR:'右风扇',pipes:'冷却管',tank:'储液模块',rad:'散热器',board:'主板',chip:'芯片盖板',cables:'排线',panel:'接线座'};
const view=id('view'),clock=id('seek'),isReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon=k=>'<svg><use href="#'+k+'"/></svg>';
let idx=0,at=0,playing=false,speed=1,live=2.38,wire=false,isolated=null,hit=null,dirty=true,base=1600,tween=null,from=null,force=false,last=performance.now(),lastRender=0,onScreen=true,panMode=false;
const buttons=steps.slice(0,8).map(([label,start],i)=>{
 const el=document.createElement('button');el.innerHTML='<b>'+(i+1)+'</b>'+label+icon('next');el.onclick=()=>visit(i);id('chapters').append(el);
 if(i){let dot=document.createElement('i');dot.style.left=start/24*100+'%';id('dots').append(dot)}
 return el;
});

const special=[['转子转速','RPM · 左侧模拟',240,300],['顶盖抬升','mm · 模型',103,120],['叶片数量','片 / 每枚',13,13],['储液罐抬升','mm · 模型',113,120],['散热鳍片','片',23,25],['计算单元','组 · 示意',20,20],['独立导线','根',7,7],['装配组','组',15,15],['装配组','组',15,15]];
const area=new ResizeObserver(()=>resize());area.observe(view);
const watch=new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;if(onScreen){last=performance.now();dirty=true}});watch.observe(view);
function resize(){
 const w=Math.max(1,view.clientWidth),h=Math.max(1,view.clientHeight);
 render.setPixelRatio(Math.min(devicePixelRatio,1.8,2180/Math.max(w,h)));
 render.setSize(w,h,false);cam.aspect=w/h;
 cam.fov=2*Math.atan(Math.tan(9.25*radian)*Math.max(1,1.62/cam.aspect))/radian;
 cam.updateProjectionMatrix();dirty=true
}
const pos=(a,b,r)=>V(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(r);
function look([yaw,pitch,y,x,z,m],snap=false,distance=1240){
 const target=V(x,y,z);base=distance*m;
 const v=pos(yaw*radian,pitch*radian,base);
 if(snap||isReduced){tween=null;controls.target.copy(target);cam.position.copy(target).add(v);controls.update()}
 else {let start=controls.target.clone(),s=new T.Spherical().setFromVector3(cam.position.clone().sub(start)),end=new T.Spherical().setFromVector3(v);
 end.theta=s.theta+Math.atan2(Math.sin(end.theta-s.theta),Math.cos(end.theta-s.theta));
 tween={start,s,target,end,stamp:performance.now()}}
 dirty=true
}
function updateView(now){
 if(!tween)return;const {start,s,target,end,stamp}=tween,k=clamp((now-stamp)/600,0,1),u=k*k*(3-2*k);
 const lerp=p=>T.MathUtils.lerp(s[p],end[p],u);controls.target.lerpVectors(start,target,u);
 cam.position.copy(controls.target).add(V().setFromSphericalCoords(lerp('radius'),lerp('phi'),lerp('theta')));controls.update();
 if(k===1)tween=null
}
function setPlayback(flag){
 playing=flag;last=performance.now();
 id('go').innerHTML=icon(flag?'pause':'play');id('go').setAttribute('aria-label',flag?'暂停':'播放');
 id('auto').setAttribute('aria-pressed',flag);id('manual').setAttribute('aria-pressed',!flag);dirty=true
}
function meter(){
 let [title,unit,v,max]=special[idx];
 if(idx===0&&force)v=Math.round(240*clamp((at-.56)/.56,0,1));
 if(idx===1)v=Math.max(0,Math.round(parts.lid.position.y-144.5));
 if(idx===3)v=Math.round(parts.tank.position.y-68.5);
 if(playing&&idx===7&&!panMode){const a=clamp((at-18.6)/2.38,0,1);look([27-305*a,24,192,0,0,1.88],true)}
 id('meterTitle').textContent=title;id('unit').textContent=unit;id('meterVal').textContent=v;
 id('ticks').style.setProperty('--level',clamp(v/max*100,0,100)+'%')
}
function detail(){
 const d=steps[idx];id('title').textContent=d[3];id('noteTitle').textContent=d[4];id('explain').textContent=d[5];
 id('num').textContent=String(idx+1).padStart(2,'0');id('total').textContent='09';
 buttons.forEach((b,i)=>b.setAttribute('aria-current',idx===i));id('explode').querySelector('span').textContent=idx===7?'复装':'整体拆解'
}
function updateTime(){
 clock.value=at;clock.style.setProperty('--played',at/24*100+'%');id('now').textContent='00:'+String(Math.floor(at)).padStart(2,'0')
}
function restore(){
 if(isolated){root.traverse(o=>{if(o.isMesh)o.visible=true});ground.visible=true;isolated=null}
 id('callout').hidden=true;hit=null;dirty=true
}
function visit(i,instant=false){
 setPlayback(false);restore();panMode=false;idx=(i+steps.length)%steps.length;
 at=steps[idx][2];force=idx!==0;from=null;
 look(steps[idx][6],instant);detail();updateTime();dirty=true
}
function seek(t,snap=false){
 at=clamp(t,0,24);force=true;
 const i=steps.findLastIndex(s=>s[1]<=at);
 if(i!==idx||snap){idx=i;detail();if(!panMode)look(steps[i][6],snap)}
 updateTime();dirty=true
}
function toggle(){
 if(playing){setPlayback(false);return}
 restore();if(at>=23.999||at===0||panMode){panMode=false;seek(at>=23.999?0:at,true)}
 setPlayback(true);
}
function select(k){
 if(!k){id('callout').hidden=true;hit=null;return}
 hit=k;id('callout').hidden=false;id('focus').textContent=names[k]+'　·　单独查看 ↗'
}
function isolate(k){
 if(isolated){restore();look(steps[idx][6]);return}
 if(!k)return;
 setPlayback(false);panMode=true;isolated=k;
 root.traverse(o=>{if(!o.isMesh)return;let p=o;while(p&&p.userData.key!==k)p=p.parent;o.visible=!!p});
 ground.visible=false;
 const box=new T.Box3().setFromObject(parts[k],true),mid=box.getCenter(V()),sz=box.getSize(V());
 const yaw=k==='left'?-72:k==='right'?72:25,ang=['board','chip','lid','fanL','fanR','cables'].includes(k)?53:20;
 look([yaw,ang,mid.y,mid.x,mid.z,1],false,Math.max(240,sz.x*2.8,sz.y*5.0,sz.z*4.25));
 id('focus').textContent='← 返回整机　/　'+names[k];dirty=true
}
function reset(){if(wire)id('wire').click();visit(0,true)}
function cameraReset(){restore();panMode=false;look(steps[idx][6])}
function zoom(f){
 takeOver();const dir=cam.position.clone().sub(controls.target);dir.setLength(clamp(dir.length()*f,controls.minDistance,controls.maxDistance));cam.position.copy(controls.target).add(dir);controls.update();dirty=true
}
function takeOver(){if(playing)setPlayback(false);tween=null;panMode=true}
controls.addEventListener('change',()=>dirty=true);
controls.addEventListener('start',takeOver);
canvas.addEventListener('pointerdown',e=>{from=[e.clientX,e.clientY];if(!isolated)select(null)});
const ray=new T.Raycaster();
canvas.addEventListener('pointerup',e=>{
 if(!from||isolated||e.button!==0||Math.hypot(e.clientX-from[0],e.clientY-from[1])>4)return;
 const rect=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},cam);
 let o=ray.intersectObject(root,true).find(h=>h.object.visible&&h.object.material.opacity>.20)?.object;
 while(o&&!o.userData.key)o=o.parent;
 select(o?.userData.key)
});
canvas.addEventListener('dblclick',cameraReset);
id('focus').onclick=()=>isolate(hit);
id('go').onclick=toggle;id('auto').onclick=()=>{if(!playing){panMode=false;look(steps[idx][6]);toggle()}};id('manual').onclick=()=>setPlayback(false);
id('nextStep').onclick=()=>visit(idx+1);id('prev').onclick=()=>visit(idx-1);
clock.oninput=()=>{setPlayback(false);restore();panMode=false;seek(+clock.value,true)};
id('rate').onclick=()=>{speed=({1:1.5,1.5:2,2:.5,.5:1})[speed];id('rate').textContent=speed+'×'};
id('less').onclick=()=>zoom(1.19);id('more').onclick=()=>zoom(1/1.19);
id('reset').onclick=reset;id('recenter').onclick=cameraReset;
id('explode').onclick=()=>visit(idx===7?8:7);
id('wire').onclick=()=>{wire=!wire;root.traverse(o=>{if(o.isMesh)o.material.wireframe=wire});id('wire').setAttribute('aria-pressed',wire);dirty=true};
id('full').onclick=()=>{
 let on=document.body.classList.toggle('maximized');id('full').setAttribute('aria-label',on?'退出大图':'放大视窗');id('full').title=on?'退出大图':'放大视窗';
 id('full').setAttribute('aria-pressed',on);resize()
};
document.querySelectorAll('[data-surface]').forEach((b,i)=>{
 b.style.backgroundColor=b.dataset.surface;
 b.onclick=()=>{for(let a of document.querySelectorAll('[data-surface]'))a.setAttribute('aria-pressed',a===b);
 view.style.setProperty('--target',b.dataset.surface);view.classList.toggle('dark',i===4)}
});
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.code==='Escape'){if(document.body.classList.contains('maximized'))id('full').click();else if(isolated||hit)cameraReset();else reset();return}
 if(e.target===clock&&e.code.startsWith('Arrow'))return;
 if(e.code==='Space'){e.preventDefault();toggle()}else if(e.code==='ArrowRight')visit(idx+1);else if(e.code==='ArrowLeft')visit(idx-1);else if(e.code==='KeyE')id('explode').click();else if(e.code==='KeyR')reset();else if(e.code==='KeyW')id('wire').click();else if(e.code==='KeyF')id('full').click();else if(/^[1-8]$/.test(e.key))visit(+e.key-1)
});
document.addEventListener('visibilitychange',()=>last=performance.now());
function tick(now){
 const dt=clamp((now-last)*.001,0,.12);last=now;
 if(!document.hidden&&onScreen){
  if(playing){seek(at+speed*dt);if(at>=24)setPlayback(false)}
  const idleMotion=!isReduced&&!force&&!playing;
  if(idleMotion)live+=dt;
  if(tween||dirty||playing||(idleMotion&&now-lastRender>=50)){
   lastRender=now;if(force)pose(at);else pose(live,{});contact.material.opacity=.48-.29*Math.min(1,root.position.y/45);
   meter();updateView(now);
   id('scale').textContent=Math.round(100*base/controls.getDistance())+'%';
   render.render(scene,cam);dirty=false;
  }
 }
 requestAnimationFrame(tick)
}
resize();visit(0,true);tick(performance.now());id('load').remove();document.body.dataset.ready='webgl';

