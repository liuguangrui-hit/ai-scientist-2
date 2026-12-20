import * as T from 'three';
import {GLTFLoader} from './GLTFLoader.js';
import {OrbitControls} from './OrbitControls.js';

const $=id=>document.getElementById(id), V=T.Vector3;
const chapters=[
 ['总览','整机巡览','一杯浓缩是怎样做出来的？从锁紧手柄开始，沿着水路看热水穿过咖啡粉，落入杯中。', [.46,.46,.98],[0,.185,.036],.64,0],
 ['手柄','旋入冲煮头','把装好咖啡粉的粉碗推入冲煮头，再转动手柄。两侧卡耳扣紧，密封圈将粉碗边缘压住。',[-.30,.43,.79],[-.012,.175,.185],.45,2.1],
 ['水路','泵与加热块','水从后方水箱进入振动泵。泵推动水流穿过加热块，电磁阀再将热水引向冲煮头。',[.65,.48,.76],[0,.192,-.002],.61,0],
 ['萃取','两股浓缩咖啡','热水穿过粉饼，咖啡液经双份分流嘴落入杯里。注意左侧压力表的指针。想亲自控制出杯量，可以打开操作模拟器。',[-.04,.255,.75],[0,.172,.135],.39,0],
 ['蒸汽','蒸汽阀与喷嘴','转动右侧旋钮，阀针随之旋转。金属蒸汽杆向外摆出，喷嘴将蒸汽引向奶缸。',[.40,.253,.71],[.064,.177,.142],.395,5.6],
 ['拆解','看清装配层次','温杯盘向上抬起，面板、粉碗和接水盘向前分离。转到背面，还能看见水箱、泵、加热块和连接它们的管路。',[.60,.60,1.24],[.005,.21,.035],.91,10.2]
];
const points=[
 [[-.10,.23,.16],'压力表','左侧圆表显示冲煮压力，量程从 0 到 16 bar。'],
 [[0,.226,.183],'冲煮头','热水通过底部的分水网，分散到粉饼表面。'],
 [[.099,.233,.183],'蒸汽旋钮','旋钮控制阀针，调节送往蒸汽杆的蒸汽量。'],
 [[0,.178,.285],'粉碗','金属滤篮内装有压实的咖啡粉。'],
 [[0,.18,.135],'密封口','手柄旋入时，两侧卡耳将粉碗压向密封圈。'],
 [[0,.23,-.11],'储水箱','位于机身后部，将水供给振动泵。'],
 [[-.076,.105,-.05],'振动泵','通过管路将水送往加热块。'],
 [[.05,.223,-.022],'加热块','金属块包围水路，萃取模式的目标水温为 93 °C。'],
 [[.0,.143,.143],'双份分流嘴','下方两个出口将萃取液分成两股。'],
 [[.147,.087,.219],'蒸汽喷嘴','蒸汽从杆末端的小孔排出。'],
 [[.24,.34,-.002],'加热块','切换到水路视图可查看这组加热件的安装位置。'],
 [[0,.543,-.03],'温杯盘','平整的顶盘用于放置和预热咖啡杯。'],
 [[0,.202,.375],'滤篮组件','拆分后的滤篮和手柄可以分别检查。']
];
const pins=[[0,1,2],[3,4],[5,6,7],[0,8],[2,9],[10,11,12]];
const el=$('view'),stage=$('stage');
let scene,camera,renderer,controls,root,parts={},mixer,poses=[],active=0,tour=0,seq=0,move=null,drag=false,started=performance.now(),dots=[],ready=false,flow,coffee,leds=[],steam,ghosts=[],keyState=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const asset=s=>new URL(s,import.meta.url).href;
const steps=chapters.map((ch,i)=>{
 const b=document.createElement('button');b.innerHTML='<span class="num">0'+(i+1)+'</span>'+ch[0];b.onclick=()=>select(i);$('steps').append(b);return b;
});
function stop(){clearInterval(tour);tour=0;$('tour').querySelector('use').setAttribute('href','#play');$('tour').querySelector('span').textContent='自动导览'}
function play(){
 if(tour){stop();return}
 if(!ready)return;
 $('tour').querySelector('use').setAttribute('href','#pause');$('tour').querySelector('span').textContent='暂停导览';
 select((active+1)%6,true);tour=setInterval(()=>select((active+1)%6,true),7300)
}
function hide(){ $('caption').hidden=true;dots.forEach(([el])=>el.classList.remove('selected')) }
function tagList(){
 $('tags').replaceChildren();dots=[];
 for(const id of pins[active]){
  const [loc,title,note]=points[id],b=document.createElement('button');
  b.className='pin';b.setAttribute('aria-label',title);b.title=title;b.innerHTML='<svg><use href="#zoom"/></svg>';
  b.onclick=()=>{stop();const open=b.classList.contains('selected');hide();if(open)return;
   $('caption').querySelector('strong').textContent=title;$('caption').querySelector('p').textContent=note;$('caption').hidden=false;b.classList.add('selected')
  };$('tags').append(b);dots.push([b,new V(...loc)]);
 }
}
function distance(span){return span/(2*Math.tan(T.MathUtils.degToRad(camera.fov)/2))*Math.max(1,1.01/camera.aspect)}
function viewTo(i,instant=false){
 const c=chapters[i],to=new V(...c[4]),pos=new V(...c[3]).sub(to).normalize().multiplyScalar(distance(c[5])).add(to);
 move={beg:performance.now(),a:camera.position.clone(),b:controls.target.clone(),pos,to,span:instant||reduce?0:880};
}
function select(i,automatic=false){
 if(!automatic)stop();active=(i+6)%6;
 const c=chapters[active];steps.forEach((b,k)=>b.setAttribute('aria-current',String(k===active)));
 $('counter').textContent='0'+(active+1)+' / 06';$('viewName').textContent='0'+(active+1)+'　/　'+c[0];$('chapter').textContent=c[1];$('detail').textContent=c[2];$('explode').querySelector('span').textContent=active===5?'重新组装':'拆开看';
 if(!ready)return;
 hide();tagList();started=performance.now();viewTo(active);seq++;
 $('ground').style.opacity=[1,.35,.42,0,.05,.45][active];
 for(const ob of leds)ob.material.emissiveIntensity=0;
}
function reset(){stop();hide();if(ready)viewTo(active)}
function zoom(s){if(!ready)return;stop();move=null;camera.position.sub(controls.target).multiplyScalar(s).add(controls.target);controls.update()}
function expand(){const isBig=stage.classList.toggle('big');document.body.classList.toggle('expanded',isBig);
 $('full').querySelector('use').setAttribute('href',isBig?'#close':'#expand');$('full').setAttribute('aria-label',isBig?'关闭放大视窗':'放大视窗');$('full').title=$('full').getAttribute('aria-label'); if(ready){resize();viewTo(active,true)}}
$('tour').onclick=play;$('prev').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);
$('explode').onclick=()=>select(active===5?0:5);$('reset').onclick=reset;$('full').onclick=expand;
$('zoomIn').onclick=()=>zoom(.82);$('zoomOut').onclick=()=>zoom(1.22);$('hide').onclick=hide;el.ondblclick=reset;stage.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(Math.max(-.38,Math.min(.38,e.deltaY*.0015))))},{capture:true,passive:false});
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(e.code==='Escape'){hide();if(stage.classList.contains('big'))expand();return}
 if(e.code==='ArrowRight')select(active+1);else if(e.code==='ArrowLeft')select(active-1);
 else if(e.code==='KeyR')reset();else if(e.code==='KeyE')$('explode').click();else if(e.code==='KeyT')play();
 else if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();select(active+1)}
 else if(/^[1-6]$/.test(e.key))select(+e.key-1)
});
let tap=0;el.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){let t=performance.now();if(t-tap<300)reset();tap=t}});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
async function env(){
 const resp=await fetch(asset('studio.rgb'));if(!resp.ok)throw Error('environment');
 const raw=new Uint8Array(await resp.arrayBuffer()),p=new Uint16Array(raw.length);
 for(let i=0;i<p.length;i+=4){const k=2**(raw[i+3]-128)/255;for(let j=0;j<3;j++)p[i+j]=T.DataUtils.toHalfFloat(k*raw[i+j]);p[i+3]=15360}
 const map=new T.DataTexture(p,768,384,T.RGBAFormat,T.HalfFloatType);
 map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;map.minFilter=map.magFilter=T.LinearFilter;return map
}
function effects(){
 const material=new T.MeshStandardMaterial({color:0x3d1b0c,roughness:.21});
 flow=[184,185].map(i=>{const m=new T.Mesh(new T.CylinderGeometry(.001,.00072,1,14),material);scene.add(m);m.position.copy(parts[i].getWorldPosition(new V()));return m});
 coffee=new T.Mesh(new T.CylinderGeometry(1,1,1,80),new T.MeshStandardMaterial({color:0x683316,roughness:.24}));scene.add(coffee);
 leds=[219,221,223].map((k,i)=>{let o=parts[k];o.material=o.material.clone();o.material.emissive=new T.Color([0x338cff,0x43df90,0xff8036][i]);o.material.emissiveIntensity=0;return o});
 const cv=document.createElement('canvas');cv.width=cv.height=96;const ctx=cv.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#f8f8f8');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
 const map=new T.CanvasTexture(cv);
 steam=Array.from({length:18},()=>{const o=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));scene.add(o);return o})
}
function animateEffects(t){
 const brew=active===3&&t>1.05,hot=active===4&&t>1;
 const progress=Math.min(1,Math.max(0,(t-1.05)/6));
 const height=.054+.041*progress;
 parts[199].rotation.z=2.35619449-(brew?2.48*Math.min(1,progress*7)+.012*Math.sin(t*16):0);
 for(const [i,o] of leds.entries()){o.material.emissiveIntensity=(brew||hot)?(i===2&&!hot?0:1.45):0}
 coffee.visible=brew;coffee.position.set(0,height,.135);coffee.scale.set(.014+.011*progress,.001,.014+.011*progress);
 flow.forEach((m,i)=>{m.visible=brew&&progress<1;m.position.y=(.139+height)/2;m.scale.y=.139-height;m.scale.x=m.scale.z=.87+Math.sin(9*t+i)*.08});
 steam.forEach((m,i)=>{m.visible=hot;if(!hot)return;
  const p=(t*.7+i/steam.length)%1;
  m.position.copy(parts[167].getWorldPosition(new V()));m.position.x+=.032*p+.012*Math.sin(4*p+i)*p;m.position.z+=p*.034;m.position.y+=.118*p*p-.032*p;
  m.scale.setScalar(.012+p*.069);m.material.opacity=.28*Math.sin(p*Math.PI);
 });
}
let last=0,animating=true;
const observer=new IntersectionObserver(([e])=>{animating=e.isIntersecting});observer.observe(stage);
function tick(now){
 requestAnimationFrame(tick);if(!animating||document.hidden||!ready)return;
 const dt=Math.min(.07,(now-last)/1000);if(dt<.015&&!drag)return;last=now;
 const t=(now-started)/1000,k=reduce?1:1-Math.exp(-dt*7.8);
 if(move){let a=move.span?Math.min(1,Math.max(0,(now-move.beg)/move.span)):1;
  a=a*a*(3-2*a);camera.position.lerpVectors(move.a,move.pos,a);controls.target.lerpVectors(move.b,move.to,a);if(a===1)move=null}
 for(const [ob,p] of poses){ob.position.lerp(p[active][0],k);ob.quaternion.slerp(p[active][1],k)}
 for(const [m,min] of ghosts){const value=active===2?min:active===5?Math.max(min,.13):1;m.opacity+=k*(value-m.opacity);
  const alpha=m.opacity<.998;if(m.transparent!==alpha){m.transparent=alpha;m.depthWrite=!alpha;m.needsUpdate=true}
 }
 controls.autoRotate=!!tour&&!move&&active===0;controls.update();camera.updateMatrixWorld();
 animateEffects(t);renderer.render(scene,camera);
 for(const [b,point] of dots){
  let v=point.clone().project(camera);
  b.style.visibility=t<.62||Math.abs(v.x)>.97||Math.abs(v.y)>.95||v.z>1||v.z<0?'hidden':'visible';
  b.style.transform='translate(-50%,-50%) translate('+((v.x+1)*stage.clientWidth/2)+'px,'+((1-v.y)*stage.clientHeight/2)+'px)';
 }
}
select(0);
async function init(){
 renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
 scene=new T.Scene();camera=new T.PerspectiveCamera(30,1,.01,12);
 controls=new OrbitControls(camera,el);controls.enableDamping=true;controls.dampingFactor=.09;controls.enablePan=false;controls.maxDistance=3.5;controls.minDistance=.29;controls.autoRotateSpeed=1.8;controls.maxPolarAngle=Math.PI*.96;
 controls.addEventListener('start',()=>{move=null;drag=true;stop();hide()});controls.addEventListener('end',()=>drag=false);
 new ResizeObserver(()=>{const old=camera.aspect;resize();if(ready&&Math.abs(old-camera.aspect)>.05)viewTo(active,true)}).observe(stage);resize();
 const [glb,environment]=await Promise.all([new GLTFLoader().loadAsync(asset('brew-x.glb'),e=>{if(e.lengthComputable)$('loadtext').textContent='正在载入 3D 模型　'+Math.round(100*e.loaded/e.total)+'%'}),env()]);
 scene.environment=environment;scene.environmentIntensity=.89;root=glb.scene;scene.add(root);
 root.traverse(o=>{const i=o.userData.sourceIndex;if(i!=null)parts[i]=o});
 if(Object.keys(parts).length!==255)throw Error('Invalid assembly');
 const key=new T.DirectionalLight(0xfff7e9,1.25);key.position.set(-.55,1,.72);scene.add(key);
 const fill=new T.DirectionalLight(0xe2ecff,.75);fill.position.set(.8,.42,.54);scene.add(fill);
 scene.add(new T.HemisphereLight(0xfff9ec,0xe3e0de,.41));
 for(const [index,o] of Object.entries(parts)){
  if(!o.isMesh)continue;
  const i=+index;
  if(!o.material.transparent&&((i>=78&&i<=80)||(i>=83&&i<=137&&i!==119))){o.material=o.material.clone();ghosts.push([o.material,i<=81?.075:i<90?.18:.24])}
 }
 mixer=new T.AnimationMixer(root);mixer.clipAction(glb.animations[0]).play();
 const state=new Map(Object.values(parts).map(o=>[o,[]]));
 for(const ch of chapters){mixer.setTime(ch[6]);for(const [o,p] of state)p.push([o.position.clone(),o.quaternion.clone()])}
 mixer.setTime(0);poses=[...state].filter(([o,p])=>p.some(([x,q])=>x.distanceTo(o.position)>.00001||Math.abs(q.dot(o.quaternion))<.99999));
 root.updateMatrixWorld(true);effects();ready=true;select(active);viewTo(active,true);tick(performance.now());
 $('loading').classList.add('done');document.documentElement.dataset.model='loaded';
}
init().catch(err=>{console.error(err);$('loadtext').textContent='3D 载入失败，请启用 WebGL 2 后刷新';$('tags').replaceChildren()});

