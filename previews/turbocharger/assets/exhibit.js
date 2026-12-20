import * as THREE from './three.module.js';
import {OrbitControls} from './OrbitControls.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {GLTFLoader} from './GLTFLoader.js';
const $ = id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
const vec = (x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);

try{
 const response=await fetch(new URL('./turbo.glb',import.meta.url));
 if(!response.ok)throw Error('HTTP '+response.status);
 const glb=await response.arrayBuffer();
 const {scene}=await new GLTFLoader().parseAsync(glb,'');
 viewer(scene,glb,OrbitControls,RoomEnvironment);
}catch(err){
 console.error(err);
 document.body.dataset.failed=err.message;
 $('loading').innerHTML='模型载入失败，请启用 WebGL 2 后重试。 <a href="./assets/turbo.glb">下载 GLB</a>';
}
function viewer(assembly,glb,OrbitControls,RoomEnvironment){
 const canvas=$('view'), scene=new THREE.Scene();
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setClearColor(0x000000,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=.79;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,8);
 const home=vec(0,-.902,-.431).normalize(), up=vec(-.443,-.386,.81).normalize();
 camera.up.copy(up);camera.position.copy(home).multiplyScalar(2.3);camera.lookAt(0,0,0);
 const controls=new OrbitControls(camera,canvas);
 controls.enableDamping=false;controls.minZoom=.4;controls.maxZoom=24;controls.rotateSpeed=.74;
 controls.zoomSpeed=1.05;controls.screenSpacePanning=true;controls.zoomToCursor=true;
 const studio=new RoomEnvironment();
 studio.traverse(o=>{
  if(o.isPointLight){o.position.set(.4,6,1.3);o.intensity=320}
  if(o.isMesh&&o.material.side===THREE.BackSide){o.material.color.set(0x99a1ac);o.position.y=2}
  if(o.isInstancedMesh)o.position.y=-1;
 });
 function softbox(x,y,z,w,h,power,tint=0xffffff){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(tint).multiplyScalar(power),side:THREE.DoubleSide}));
  m.position.set(x,y,z); m.lookAt(0,0,0);studio.add(m);
 }
 softbox(-5,1,5,2,11,4);
 softbox(5,-5,2,2.1,9,4,0xf9fbff);
 softbox(0,4,-6,12,1.5,7,0xfff8f1);
 softbox(-2,-4,-5,1.2,9,2.3);
 softbox(-4,-3,5,5,7,2.6);
 softbox(3,-6,-2,2.2,9,.65,0xdee4ff);
 const pmrem=new THREE.PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(studio,.02).texture;
 scene.environmentIntensity=.92;studio.dispose();pmrem.dispose();
 const light=(x,y,z,color,strength)=>{
  const l=new THREE.DirectionalLight(color,strength);
  l.position.set(x,y,z);scene.add(l);return l;
 };
 const key=light(-.8,-1.1,1.6,0xfff9f2,2.2);
 key.castShadow=true; key.shadow.mapSize.set(innerWidth<640?1024:2048,innerWidth<640?1024:2048);
 Object.assign(key.shadow.camera,{left:-.56,right:.56,bottom:-.56,top:.56,near:.25,far:4.4});
 key.shadow.camera.updateProjectionMatrix();
 key.shadow.normalBias=.00042;key.shadow.bias=-.00011;key.shadow.radius=2;
 light(.35,.82,.45,0xe1edff,2.7);light(1,-.2,-.7,0xffffff,.9);
 scene.add(assembly);
 // Heat colours use object-space position, so disassembly never moves a part across the palette.
 const heat=new THREE.ShaderMaterial({
  side:THREE.DoubleSide,toneMapped:false,
  vertexShader:`
   varying vec3 n; varying vec3 p;
   void main(){
    n=normalize(normalMatrix*normal);p=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 n;varying vec3 p;
   void main(){
    vec3 a=normalize(n)*(gl_FrontFacing?1.:-1.);
    float k=dot(a,normalize(vec3(-.45,.7,.54)));
    float high=pow(max(0.,dot(a,normalize(vec3(-.36,.65,.92)))),9.);
    float rim=pow(1.-abs(a.z),2.);
    float temp=.54+.345*tanh(13.*(p.z-.006))+.126*k+.084*sin(p.x*54.+p.z*25.)+.043*sin(p.y*76.-p.x*29.);
    vec3 c=mix(vec3(.002,.006,.105),vec3(.028,.083,.96),smoothstep(-.04,.19,temp));
    c=mix(c,vec3(.44,.733,1.),smoothstep(.19,.35,temp));
    c=mix(c,vec3(.014,.002,.06),smoothstep(.35,.46,temp));
    c=mix(c,vec3(.84,.002,.016),smoothstep(.46,.72,temp));
    c=mix(c,vec3(1.,.072,.026),smoothstep(.72,.87,temp));
    c=mix(c,vec3(1.,.675,.259),smoothstep(.87,1.11,temp));
    c=(c*(.82+.18*max(k,0.))+.058*rim+high*.15);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 });
 const glass=new THREE.MeshPhysicalMaterial({color:0x95b1d0,metalness:.41,roughness:.09,ior:1.52,
    clearcoat:1,clearcoatRoughness:.075,transparent:true,opacity:.33,side:THREE.DoubleSide,depthWrite:false});
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float edge=pow(1.-abs(normal.z),2.);
    diffuseColor.a=clamp(.132+edge*.95,.0,.97);
    outgoingLight=mix(outgoingLight,outgoingLight*.34,edge);
    outgoingLight+=edge*mix(vec3(.004,.033,.081),vec3(.12,.048,.017),.5+.5*sin(22.*normal.x+normal.y*13.));
    #include <opaque_fragment>`);
 };
 const marked=new THREE.MeshStandardMaterial({color:0xff621a,roughness:.30,metalness:.54,emissive:0xc83301,emissiveIntensity:.37,side:THREE.DoubleSide});
 const parts=new Map(), meshes=[], solids=new Set();
 const extract=assembly.children.filter(p=>p.userData.id);
 if(extract.length!==44)throw Error('模型零件数不符');
 for(const node of extract){
  const {id,name_cn:name,explode,group}=node.userData;
  const part={id,node,name,group,travel:vec(...explode),samples:[],meshes:[],bounds:new THREE.Box3()};
  parts.set(id,part);
  node.traverse(m=>{
   if(!m.isMesh)return;
   const g=m.geometry;g.computeBoundingBox();part.bounds.union(g.boundingBox);
   m.castShadow=true;m.receiveShadow=true;m.material.side=THREE.DoubleSide;
   if(!solids.has(m.material)){
    solids.add(m.material);
    if(m.material.name==='Cast iron'){m.material.color.set(0x4e5157);m.material.metalness=.81;m.material.roughness=.43}
    if(m.material.name==='Satin aluminium'){m.material.color.set(0xb8b9b8);m.material.roughness=.302}
    if(m.material.name==='Black oxide'){m.material.color.set(0x41434a);m.material.roughness=.29}
    if(m.material.name==='Impeller'){m.material.color.set(0xc5c9cd);m.material.roughness=.246}
   }
   m.userData.finish=m.material; m.userData.part=id;
   meshes.push(m);part.meshes.push(m);
   const a=g.attributes.position, stride=Math.max(1,Math.floor(a.count/1300));
   for(let i=0;i<a.count;i+=stride)part.samples.push(vec().fromBufferAttribute(a,i));
  });
  part.anchor=part.bounds.getCenter(vec());
 }
 const state={mode:'metal',amount:0,isolate:null,selected:null,drawer:false};
 let width=1,height=1,drawPending=false,drag=null,contact=null;
 const ray=new THREE.Raycaster();
 function projectedBounds(){
  const right=vec(1,0,0).applyQuaternion(camera.quaternion), up=vec(0,1,0).applyQuaternion(camera.quaternion), front=vec(0,0,1).applyQuaternion(camera.quaternion);
  let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity,zmin=Infinity,zmax=-Infinity;
  for(const p of parts.values()){
   if(!p.node.visible)continue;
   const dx=right.dot(p.node.position),dy=up.dot(p.node.position),dz=front.dot(p.node.position);
   for(const v of p.samples){
    const x=v.dot(right)+dx, y=v.dot(up)+dy,z=v.dot(front)+dz;
    xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
    zmin=Math.min(zmin,z);zmax=Math.max(zmax,z);
   }
  }
  return {cx:right.multiplyScalar((xmin+xmax)*.5).addScaledVector(up,(ymin+ymax)*.5).addScaledVector(front,(zmin+zmax)*.5),dx:xmax-xmin,dy:ymax-ymin};
 }
 function fit(){
  const b=projectedBounds();
  
  const top=(innerWidth<=820?65:71)+(state.isolate?42:state.mode==='heat'?31:0);
  const bottom=height-(innerWidth<=820?32:47);
  const margin=width<630?28:Math.max(75,width*.09);
 const roomX=Math.max(100,width-2*margin);
  const roomY=Math.max(110,bottom-top);
  const units=Math.max(b.dy/(roomY*.928),b.dx/(roomX*.955));
  const shift=(top+bottom-height)/2;
  const dir=vec().subVectors(camera.position,controls.target).normalize();
  controls.target.copy(b.cx);camera.position.copy(b.cx).addScaledVector(dir,2.3);
  Object.assign(camera,{left:-width*units*.5,right:width*units*.5,top:(height*.5+shift)*units,bottom:(-height*.5+shift)*units,zoom:1});
  camera.updateProjectionMatrix();controls.update();camera.updateMatrixWorld();
  $('shadow').style.cssText='left:50%;top:'+((top+bottom+b.dy/units)/2+5)+'px;width:'+Math.min(width*.83,b.dx/units*.9)+'px;height:'+Math.max(28,b.dy/units*.10)+'px';
 }
 function resetDirection(wheel=false){
  controls.target.set(0,0,0);
  camera.position.copy(wheel?vec(-.18,-.38,-.915).normalize():home).multiplyScalar(2.3);
  controls.update();
 }
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
  renderer.setSize(width,height,false);
  fit();invalidate();
 }


 function render(){
  drawPending=false;
  renderer.render(scene,camera);drawAxes();positionSelection();
  $('shadow').style.opacity=(Math.abs(camera.zoom-1)<.05&&state.amount<40)?'1':'0';
  if(!document.body.dataset.ready){
   $('loading').hidden=true;document.body.dataset.ready='true';
  }
 }
 function invalidate(){
  if(drawPending)return;
  drawPending=true;requestAnimationFrame(render);
 }
 function appearance(){
  for(const p of parts.values()){
   p.node.visible=!state.isolate||p.id===state.isolate;
   p.node.position.copy(p.travel).multiplyScalar(state.isolate?0:state.amount/100);
   const seeThrough=state.mode==='glass'&&(state.isolate||[1,2,3,6,7,8,10,12,19,33].includes(p.id));
   for(const m of p.meshes){
    m.material=state.selected===p.id?marked:state.mode==='heat'?heat:seeThrough?glass:m.userData.finish;
    m.castShadow=m.material!==glass;
   }
  }
  renderer.shadowMap.needsUpdate=true;
  const pose=state.isolate===4?'wheel':state.isolate?'part':state.amount?'exploded':'assembled';
  for(const b of all('[data-pose]'))b.setAttribute('aria-pressed',b.dataset.pose===pose);
  for(const b of all('[data-mat]'))b.setAttribute('aria-pressed',b.dataset.mat===state.mode);
  for(const b of all('#parts button'))b.setAttribute('aria-pressed',Number(b.dataset.part)===(state.selected||state.isolate));
  $('heatLegend').hidden=state.mode!=='heat'||!!state.isolate;
  $('selection').hidden=!state.selected;
  $('pointer').toggleAttribute('hidden',!state.selected);
  if(state.selected){
   $('partNo').textContent=String(state.selected).padStart(2,'0');
   $('partName').textContent=parts.get(state.selected).name;
  }
  $('isolation').hidden=!state.isolate;
  if(state.isolate)$('isolatedName').textContent=parts.get(state.isolate).name;
  const amount=state.isolate?0:Math.round(state.amount);
  $('amount').value=amount;$('percent').textContent=amount+'%';
  $('amount').style.setProperty('--amount',amount+'%');
  invalidate();
 }
 function pose(amount,isolate=null,reset=false){
  const change=!!state.isolate!==!!isolate;
  state.isolate=isolate;state.selected=null;state.amount=amount;contact=null;
  if(reset||change||isolate)resetDirection(isolate===4);
  appearance();fit();
 }
 function select(id,local=null){
  if(state.isolate)return;
  state.selected=id;contact=local;
  appearance();
 }
 function positionSelection(){
  if(!state.selected)return;
  const p=parts.get(state.selected), focus=(contact||p.anchor).clone().add(p.node.position).project(camera);
  const x=(1+focus.x)*width/2, y=(1-focus.y)*height/2;
  const el=$('selection'),w=el.offsetWidth,h=el.offsetHeight;
  const side=x<width*.5?1:-1, pad=width<630?12:35;
  
  const safeTop=69;
  const safeBottom=height-h-28;
 const left=clamp(x+side*Math.min(width*.11,150)-(side<0?w:0),pad,width-pad-w);
  const cy=clamp(y-h-45,safeTop,Math.max(safeBottom,safeTop));
  el.style.left=left+'px';el.style.top=cy+'px';
  const line=$('pointer'),edge=left+(side<0?w:0);
  line.querySelector('path').setAttribute('d','M'+x+' '+y+' L'+(edge-20*side)+' '+(cy+h/2)+' H'+edge);
  const marker=line.querySelector('circle');
  marker.setAttribute('cx',x);marker.setAttribute('cy',y);
 }
 const axes=[['X',vec(1,0,0),'#cd5a4b'],['Y',vec(0,1,0),'#318968'],['Z',vec(0,0,1),'#346ee0']];
 const axisNS='http://www.w3.org/2000/svg';
 const axisNodes=axes.map(([name,dir,color])=>{
  const g=document.createElementNS(axisNS,'g');
  g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',name+' 轴视角');
  g.innerHTML='<line x1="46" y1="46" stroke="'+color+'" stroke-width="1.6"/><circle r="10.2" fill="'+color+'"/><text dy="3.6" text-anchor="middle">'+name+'</text>';
  $('axisMarks').append(g);
  const snap=()=>{
   const flip=vec().subVectors(camera.position,controls.target).normalize().dot(dir)>.999;
   camera.position.copy(controls.target).addScaledVector(dir,flip?-2.3:2.3);
   controls.update();fit();invalidate();
  };
  g.addEventListener('click',snap);
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();snap()}});
  return {g,dir};
 });
 function drawAxes(){
  const q=camera.quaternion.clone().invert();
  const projected=axisNodes.map(({g,dir})=>({g,v:dir.clone().applyQuaternion(q)})).sort((a,b)=>a.v.z-b.v.z);
  for(const {g,v} of projected){
   const k=Math.hypot(v.x,v.y), r=k<.02?0:Math.max(19,k*33)/k;
   const x=46+v.x*r,y=46-v.y*r;
   g.firstChild.setAttribute('x1',46+(k>.999?v.x*10.2:0));g.firstChild.setAttribute('y1',46-(k>.999?v.y*10.2:0));
   g.firstChild.setAttribute('x2',x);g.firstChild.setAttribute('y2',y);
   g.querySelector('circle').setAttribute('cx',x);g.querySelector('circle').setAttribute('cy',y);
   g.lastChild.setAttribute('x',x);g.lastChild.setAttribute('y',y);
   if(!g.matches(':focus'))$('axisMarks').appendChild(g);
  }
 }
 function pick(e){
  if(state.isolate)return null;
  const rect=canvas.getBoundingClientRect();
  ray.setFromCamera({x:2*(e.clientX-rect.left)/width-1,y:1-2*(e.clientY-rect.top)/height},camera);
  const hits=ray.intersectObjects(meshes.filter(m=>parts.get(m.userData.part).node.visible),false);
  const hit=hits.find(h=>h.object.material!==glass)||hits[0];
  if(!hit)return null;
  const id=hit.object.userData.part;
  return {id,point:hit.point.clone().sub(parts.get(id).node.position)};
 }
 controls.addEventListener('change',invalidate);
 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0){drag=null;return}
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};
 });
 canvas.addEventListener('pointercancel',()=>drag=null);
 canvas.addEventListener('pointerup',e=>{
  if(state.drawer){drawer(false);return}
  if(!drag||drag.id!==e.pointerId||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)return;
  drag=null;
  const h=pick(e);
  select(h?.id||null,h?.point);
 });
 canvas.addEventListener('dblclick',e=>{
  const h=pick(e);if(h)pose(state.amount,h.id);
 });
 $('deselect').onclick=()=>select(null);
 $('isolate').onclick=()=>pose(state.amount,state.selected);
 $('leave').onclick=()=>{label(state.amount?1:0);pose(state.amount)};
 for(const b of all('[data-pose]'))b.onclick=()=>{
  if(b.dataset.pose==='wheel')pose(state.amount,4);
  else go(b.dataset.pose==='exploded'?1:0);
 };
 for(const b of all('[data-mat]'))b.onclick=()=>{
  state.mode=b.dataset.mat;state.selected=null;appearance();fit();
 };
 $('amount').oninput=e=>{stop();const v=Number(e.target.value);label(v?1:0);pose(v)};
 function zoom(k){
  camera.zoom=clamp(camera.zoom*k,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();invalidate();
 }
 function reset(){stop();label(0);
  drawer(false);state.mode='metal';pose(0,null,true);
 }
 $('in').onclick=()=>zoom(1.22);$('out').onclick=()=>zoom(1/1.22);$('resetView').onclick=reset;
 $('fullscreen').hidden=!document.fullscreenEnabled;
 $('fullscreen').onclick=async()=>{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 };
 document.addEventListener('fullscreenchange',()=>{
  const label=document.fullscreenElement?'退出全屏':'进入全屏';
  const button=$('fullscreen');button.setAttribute('aria-label',label);button.title=label;
  button.querySelector('use').setAttribute('href',document.fullscreenElement?'#exit':'#full');
  resize();
 });
 function drawer(open){
  state.drawer=open;$('drawer').hidden=!open;
  $('catalog').setAttribute('aria-expanded',open);
  if(open){
   $('filter').value='';filterParts();
   const row=$('parts').querySelector('[aria-pressed=true]');
   if(row)row.scrollIntoView({block:'nearest'});
   else $('parts').scrollTop=0;
   if(!matchMedia('(pointer:coarse)').matches)$('filter').focus();
  }
 }
 function filterParts(){
  const query=$('filter').value.trim().toLowerCase();
  let count=0;
  for(const row of all('#parts button')){
   row.hidden=!row.dataset.search.includes(query);
   if(!row.hidden)count++;
  }
  $('empty').hidden=!!count;
 }
 for(const p of [...parts.values()].sort((a,b)=>a.id-b.id)){
  const row=document.createElement('button'),n=String(p.id).padStart(2,'0');
  row.dataset.part=p.id;row.dataset.search=n+' '+p.name.toLowerCase()+' '+p.node.name.toLowerCase();
  row.innerHTML='<span>'+n+'</span><svg><use href="#right"/></svg>';
  row.lastChild.before(document.createTextNode(p.name));
  row.onclick=()=>{
   drawer(false);
   if(state.isolate||state.amount<50)pose(100);
   else fit();
   label(1);select(p.id);
  };
  $('parts').append(row);
 }
 const empty=document.createElement('p');empty.id='empty';empty.textContent='没有匹配的零件';empty.hidden=true;$('parts').append(empty);
 $('filter').oninput=filterParts;
 $('catalog').onclick=()=>drawer(!state.drawer);
 $('closeDrawer').onclick=()=>drawer(false);
 $('save').onclick=()=>{
  const a=document.createElement('a');a.download='Turbo.glb';
  a.href=URL.createObjectURL(new Blob([glb],{type:'model/gltf-binary'}));a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='Escape'){
   if(state.drawer)drawer(false);else if(state.selected)select(null);else if(state.isolate)$('leave').click();
   return;
  }
  if(e.target.tagName==='INPUT')return;
  const key=e.key.toLowerCase();
  if(key==='r')reset();
  if(key==='1')go(0);
  if(key==='2')go(1);
  if(key==='3')go(2);
  if(key==='+'||key==='=')zoom(1.22);
  if(key==='-')zoom(1/1.22);
 });
 canvas.addEventListener('webglcontextrestored',()=>{renderer.shadowMap.needsUpdate=true;invalidate()});
 window.addEventListener('resize',resize);
 if(matchMedia('(pointer:coarse)').matches)$('hint').textContent='单指旋转　·　双指缩放　·　轻触零件';
 const lessons=[
  [$('question').textContent,$('answer').textContent],
  ['44 个零件如何配合？','拖动下方滑块，两端蜗壳会沿轴线分开。中间露出的细长转轴、轴承和密封圈把两端连接起来。'],
  ['空气从哪里进来？','空气沿轴向进入叶轮中心，旋转的曲面叶片把空气甩向外缘。空气在扩压通道中减速，静压随之升高。'],
  ['谁在带动叶轮？','废气流过涡轮叶片，带动涡轮和细长的轴一起转动。轴的另一端连着刚才看到的压气机叶轮。'],
  ['两股气流会混合吗？','透过外壳观察，进气和排气分居两端。传递动力的是共用的转轴，两股气流各走自己的通道。']
 ];
 let step=0,loop=0,progress=0;
 function label(i){
  step=i;
  $('question').textContent=lessons[i][0];$('answer').textContent=lessons[i][1];
  for(const b of all('[data-step]'))b.setAttribute('aria-pressed',Number(b.dataset.step)===i);
 }
 function stop(){
  clearInterval(loop);loop=0;cancelAnimationFrame(progress);
  $('auto').setAttribute('aria-pressed',false);
  $('auto').lastChild.textContent='自动导览';
  $('auto').querySelector('path').setAttribute('d','M6 4v16l14-8z');
 }
 function go(index){
  const i=(index+5)%5;cancelAnimationFrame(progress);drawer(false);label(i);
  state.mode=i===4?'glass':'metal';
  if(i===2||i===3){
   pose(100,i===2?4:5,true);
   if(i===3){camera.position.copy(controls.target).addScaledVector(vec(-.38,-.8,.48).normalize(),2.3);controls.update();fit();invalidate()}
   return;
  }
  const target=i===1?100:0;
  const initial=state.isolate?target:state.amount;
  pose(initial,null,true);
  if(initial===target||matchMedia('(prefers-reduced-motion:reduce)').matches){pose(target);return}
  const start=performance.now();
  function advance(t){
   const p=clamp((t-start)/820,0,1);
   pose(initial+(target-initial)*p*p*(3-2*p));
   if(p<1)progress=requestAnimationFrame(advance);
  }
  progress=requestAnimationFrame(advance);
 }
 for(const b of all('[data-step]'))b.onclick=()=>{stop();go(+b.dataset.step)};
 $('prev').onclick=()=>{stop();go(step-1)};
 $('next').onclick=()=>{stop();go(step+1)};
 $('auto').onclick=()=>{
  if(loop){stop();return}
  $('auto').setAttribute('aria-pressed',true);
  $('auto').lastChild.textContent='暂停导览';
  $('auto').querySelector('path').setAttribute('d','M5 4h4v16H5zM15 4h4v16h-4z');
  go(step+1);
  loop=setInterval(()=>go(step+1),6300);
 };
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#auto'))stop()},true);
 document.addEventListener('wheel',stop,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('keydown',e=>{
   if(e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey||e.altKey)return;
   if(['ArrowLeft','ArrowRight'].includes(e.key)||e.code==='Space'&&e.target.tagName!=='BUTTON'){
    e.preventDefault();stop();go(step+(e.key==='ArrowLeft'?-1:1))
   }
   if(e.key==='4'||e.key==='5'){stop();go(+e.key-1)}
 });

 appearance();resize();
}

