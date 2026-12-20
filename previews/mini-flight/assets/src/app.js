import * as T from '../vendor/three.module.js';
import {createDrone,starts,ends,duration} from './model.js';
import {studio} from './studio.js';
import {createSound} from './audio.js';
import {annotate} from './notes.js';
const $=s=>document.querySelector(s);
const labels=['展开机臂','打开机盖','拆解电机','起飞悬停','前进与转向','上秤称重','着陆收拢'];
const hints=[
 '两根前臂向前摆，后臂向后展开。每片桨叶都能绕根部的螺钉转动，便于折叠收纳。',
 '打开机盖，绿色的飞控板露出来了。它借助惯性传感器判断机身姿态，板后方是卫星定位模块。',
 '飞控、电池和云台分层移开。点选部件可单独查看，播放这一步可看清电机里的铜线圈和磁铁。',
 '两桨顺时针、两桨逆时针旋转。两组反扭矩相互抵消，机身就能稳定悬停。',
 '后桨加速，机头下倾，飞机向前飞。再让一对对角桨加速，反扭矩失去平衡，机身开始转向。',
 '无人机落上秤盘，机腹贴住秤面，支脚悬在两侧。这架模型示意的是 250 克以下的机型。',
 '机身返回起飞点。桨叶停转后向内收拢，接着后臂折入机腹两侧，前臂最后合上。'];
const palette=['#f5c651','#f28567','#85cdb1','#83bdec','#eea6c4'];
const canvas=$('#canvas'),overlay=$('#notes'),viewer=$('#viewer'),stage=$('#stage'),dialog=$('dialog');
let rig,S;
try{rig=createDrone();S=studio(rig,canvas)}catch(err){
 $('#load span').textContent='无法启动三维视图。请在支持 WebGL 2 的浏览器中开启硬件加速，再刷新此页。';throw err
}
const sound=createSound();
let manual=false,muted=true,playing=false,isolated=null,t=13.08,prev=0,target=null,dirty=true,pad=true,v,first=true;
const groups=[rig.shell,rig.frame,rig.fc,rig.gps,rig.bat,rig.cam.g,rig.wiring,...rig.motors.map(m=>m.arm)];
const names=['上机盖','机身与底壳','飞控板','卫星定位模块','电池组','三轴云台相机','机内线束',...rig.motors.map((_,i)=>'机臂与电机 0'+(i+1))];
const buttons=labels.map((name,i)=>{
 const b=document.createElement('button');b.innerHTML='<i>0'+(i+1)+'</i>'+name+'<small>'+starts[i].toFixed(1)+' s</small>';
 b.onclick=()=>go(i);$('#steps').append(b);return b
});
for(const [i,c] of palette.entries()){
 const b=document.createElement('button');b.title=['蜂蜜黄','珊瑚橙','薄荷绿','晴空蓝','樱花粉'][i];b.style.background=c;
 b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(i===0));
 b.onclick=()=>{
  if(isolated)restore();
  $('#colors [aria-pressed=true]').setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');
  S.paint(['#fae9c6','#f6d4c6','#d5e9d9','#d2e5f5','#f9dce5'][i]);showPad(true);dirty=true
 };$('#colors').append(b)
}
function showPad(flag){
 pad=flag;rig.stage.mat.parent.visible=pad;$('#pad').setAttribute('aria-pressed',String(pad));
 $('#pad').textContent=pad?'隐藏桌面':'显示桌面';dirty=true
}
function write(id,text){const el=$(id);if(el.textContent!==text)el.textContent=text}
function ui(){
 const idx=Math.max(0,v.index);
 write('#hint',hints[idx]);
 buttons.forEach((b,i)=>{if(b.getAttribute('aria-pressed')!==String(i===idx))b.setAttribute('aria-pressed',String(i===idx))});
 const armCount=v.arms.filter(x=>x>.995).length;
 write('#arms',armCount+' / 4');
 write('#pieces',isolated?'局部观察':v.exploded>.95?'已拆解':v.exploded>.03?'分解中':v.y>1?'开盖':armCount===4?'整机':armCount===0?'收拢':'折展中');
 write('#pitch',Math.round(v.pitch*180/Math.PI)+'°');
 write('#yaw',v.bias>.02?'逆时针转向':v.rate>.03?'平衡':'静止');
 for(const [id,on] of [['#pitch',v.pitch>.01],['#yaw',v.bias>.02],['#pieces',isolated||v.y>1],['#arms',idx===0||idx===6]])$(id).parentElement.classList.toggle('hot',!!on);
 $('#scrub').value=t;$('#scrub').style.setProperty('--progress',100*t/duration+'%');
 write('#time',t.toFixed(1));write('#mode',isolated?'单独观察':manual?'自由视角':playing?(target===null?'自动演示':'分步演示'):v.exploded>.03?'拆解视图':'手动观察');
 $('#part').hidden=!isolated;$('#gesture').hidden=!!isolated||playing;
 $('#play').setAttribute('aria-label',playing?'暂停':first?'从头播放全程':'继续播放');
 $('#play').title=$('#play').getAttribute('aria-label')+' · 空格';
 $('.corner').classList.toggle('playing',playing);
 $('#play path').setAttribute('d',playing?'M6 5h3v14H6zM15 5h3v14h-3z':'M7 4v16l13-8z')
}
function draw(){
 v=rig.seek(t);S.render(v,manual);
 annotate(overlay,rig,S.cam,v,manual);
 ui();sound.update(v,playing);dirty=false
}
function play(on){playing=on;prev=performance.now();dirty=true}
function restore(){
 if(isolated){groups.forEach(o=>o.visible=true);showPad(isolated.pad);isolated=null}
 manual=false;dirty=true
}
function jump(n){restore();target=null;t=Math.max(0,Math.min(duration,n));first=false;play(false)}
function go(i){jump(starts[i]);target=i===2?14.56:ends[i];play(true)}
function toggle(){
 if(first||t>=duration)jump(0);
 if(!playing)restore();
 target=null;play(!playing)
}
function inspect(o){
 if(isolated)return;
 const box=new T.Box3().setFromObject(o,true),p=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()).length();
 isolated={o,pad};showPad(false);play(false);manual=true;target=null;
 groups.forEach(n=>n.visible=n===o);
 const {cam,controls}=S;
 cam.position.sub(controls.target).normalize().multiplyScalar(990).add(p);
 controls.target.copy(p);cam.zoom=T.MathUtils.clamp(Math.min(cam.top-cam.bottom,cam.right-cam.left)/size*.88,.33,10);
 write('#partname',names[groups.indexOf(o)]);dirty=true
}
function pick(e){
 const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster;
 ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),S.cam);
 const hit=ray.intersectObject(rig.body).find(h=>{if(!h.object.isMesh)return false;for(let p=h.object;p;p=p.parent)if(!p.visible)return false;return true});
 if(!hit)return;let p=hit.object;while(p&&!groups.includes(p))p=p.parent;return p
}
let down=null;
canvas.addEventListener('pointerdown',e=>{down=e.isPrimary&&e.button===0?{x:e.clientX,y:e.clientY}:null});
canvas.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)down=null});
canvas.addEventListener('pointercancel',()=>down=null);
canvas.addEventListener('click',e=>{
 if(!down||isolated||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;
 down=null;const obj=pick(e);if(obj)inspect(obj)
});
function orbit(){manual=true;target=null;first=false;play(false)}
S.controls.addEventListener('start',orbit);
S.controls.addEventListener('change',()=>dirty=true);
function zoom(k){orbit();S.cam.zoom=T.MathUtils.clamp(S.cam.zoom*k,S.controls.minZoom,S.controls.maxZoom);S.cam.updateProjectionMatrix()}
$('#zoomIn').onclick=()=>zoom(1.25);$('#zoomOut').onclick=()=>zoom(.8);
$('#back').onclick=$('#home').onclick=restore;
$('#play').onclick=toggle;
$('#restart').onclick=()=>{jump(0);showPad(true);play(true)};
$('#scrub').oninput=e=>jump(+e.target.value);
$('#explode').onclick=()=>jump(13.08);
$('#reset').onclick=()=>{jump(4.3);showPad(true)};
$('#pad').onclick=()=>{if(isolated){restore();showPad(true)}else showPad(!pad)};
$('#audio').onclick=()=>{
 muted=!muted;if(sound.enable(!muted)===false&&!muted)muted=true;
 $('#audio').setAttribute('aria-pressed',String(!muted));write('#audio span',muted?'静音':'有声');
 $('#audio path').setAttribute('d',muted?'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6':'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14');dirty=true
};
$('#fullscreen').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(viewer.classList.contains('expanded'))viewer.classList.remove('expanded');
  else await viewer.requestFullscreen()
 }catch{viewer.classList.toggle('expanded')}
};
$('#help').onclick=()=>{play(false);dialog.showModal()};$('#close').onclick=()=>dialog.close();
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||dialog.open)return;
 const k=e.key.toLowerCase();
 if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
 if(/^[1-7]$/.test(k))go(+k-1);
 if(k==='arrowright'||k==='arrowleft'){e.preventDefault();jump(t+(k==='arrowleft'?-.1:.1))}
 if(k==='escape'){viewer.classList.remove('expanded');restore()}
 const id=({s:'audio',r:'restart',e:'explode',c:'home',b:'pad',f:'fullscreen','+':'zoomIn','-':'zoomOut'})[k];if(id)$('#'+id).click()
});
new ResizeObserver(()=>dirty=true).observe(stage);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();play(false);$('#load span').textContent='三维视图暂时中断，正在恢复…';$('#load').hidden=false});
canvas.addEventListener('webglcontextrestored',()=>{dirty=true;$('#load').hidden=true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false)});
function tick(now){
 const dt=Math.min(.25,Math.max(0,(now-prev)/1000));prev=now;
 if(playing){
  t+=dt;
  if(target!==null&&t>=target){t=target;play(false);target=null}
  if(t>=duration){t=duration;play(false)}
  dirty=true
 }
 if(dirty)draw();requestAnimationFrame(tick)
}
draw();$('#load').hidden=true;requestAnimationFrame(tick);

