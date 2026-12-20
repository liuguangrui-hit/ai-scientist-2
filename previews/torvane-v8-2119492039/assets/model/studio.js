import * as T from '../vendor/three.module.js';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {buildEngine,PI,rad} from './engine.js';
const V=(...v)=>new T.Vector3(...v);
export function studio(canvas,onPick){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap; renderer.transmissionResolutionScale=.5;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(23,16/9,10,18000);
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
  scene.environment=pm.fromScene(room,.032).texture;room.dispose();pm.dispose();
  scene.environmentIntensity=.86;
  const controls=new OrbitControls(camera,canvas);
  controls.enableDamping=true;controls.dampingFactor=.14;
  controls.minDistance=465;controls.maxDistance=9000;controls.zoomSpeed=.86;controls.rotateSpeed=.72;
  controls.enablePan=false;
  const assembly=buildEngine(),{engine}=assembly;scene.add(engine);
  const key=new T.DirectionalLight(0xfffcfa,1.72);key.position.set(-545,1180,326);scene.add(key);
  key.castShadow=true;key.shadow.mapSize.set(1536,1536);
  Object.assign(key.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:20,far:2850});key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias=.62;key.shadow.bias=-.00012;key.shadow.radius=3;
  const bounce=new T.DirectionalLight(0xe1eaff,.74);bounce.position.set(650,446,-480);scene.add(bounce);
  const fill=new T.DirectionalLight(0xfffbfe,.38);fill.position.set(80,180,630);scene.add(fill);
  const floor=new T.Mesh(new T.PlaneGeometry(16000,16000),new T.ShadowMaterial({color:0x1c2326,opacity:.136,depthWrite:false}));
  floor.rotation.x=-PI/2;floor.position.y=-147;floor.receiveShadow=true;scene.add(floor);
  const live={target:V(0,66,0),dir:V(0,0,1),dist:1900};
  let last=0,tween=null,point,moved=false;
  const picker=new T.Raycaster();
  controls.addEventListener('start',()=>{tween=null});
  canvas.addEventListener('pointerdown',ev=>{moved=false;point=[ev.clientX,ev.clientY]});
  canvas.addEventListener('pointermove',ev=>{if(point&&Math.hypot(ev.clientX-point[0],ev.clientY-point[1])>5)moved=true});
  canvas.addEventListener('pointerup',ev=>{
    if(!moved&&point&&ev.button===0){
      const rect=canvas.getBoundingClientRect(); picker.setFromCamera({x:(ev.clientX-rect.left)/rect.width*2-1,y:1-(ev.clientY-rect.top)/rect.height*2},camera);
      const targets=[];engine.traverseVisible(o=>{if(o.isMesh)targets.push(o)});
      for(const {object} of picker.intersectObjects(targets,false)){
        for(let o=object;o;o=o.parent){let id=o.userData.cylinder||o.userData.cyl;if(id){onPick(id);return}}
        if(!object.material.transparent)break;
      }
    }point=null;
  });
  function resize(){
    const innerWidth=Math.max(1,canvas.clientWidth),innerHeight=Math.max(1,canvas.clientHeight); renderer.setSize(innerWidth,innerHeight,false);
    camera.aspect=innerWidth/innerHeight;camera.fov=2*Math.atan(Math.tan(11.5*rad)*Math.max(1,1.12/camera.aspect))/rad;
    camera.updateProjectionMatrix();
  }
  resize();
  function frame(name,id,e,immediate=false,custom=null){
    const c=assembly.cylinders[id-1];
    const views={hero:[55,25,2080,37,100,-41],front:[5,15,2208,34,105,0],side:[90,12,1900,0,61,28],valley:[39,64,2250,0,55,14],cyl:[180-21.4*c.sign*Math.sign(c.z),-8*Math.sign(c.z),1251,-78*c.sign,93,c.z*.873,3]};
    const [a,b,d,x,y,z,zoom=1]=custom||views[name];
    const yaw=a*rad,pitch=b*rad;
    const dest=V(x,y+e*35,z),dir=V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    const r=d*(1+e*.47)*zoom;
    if(camera.aspect<=1.25 && !custom){
      if(name==='hero')dest.set(3,85+e*35,6);
      if(name==='front')dest.x=0;
      if(name==='cyl')dest.x=-118*c.sign;
    }
    if(name==='cyl'&&e)dest.z+=c.z*.85*e;
    if(immediate){
      tween=null;camera.zoom=zoom;camera.updateProjectionMatrix();controls.target.copy(dest);camera.position.copy(dest).addScaledVector(dir,r);controls.update();
    }else {
      const old=camera.position.clone().sub(controls.target);
      const q=new T.Quaternion().setFromUnitVectors(old.clone().normalize(),dir);
      tween={start:performance.now(),a:controls.target.clone(),b:dest,old:old.clone().normalize(),q,r0:old.length(),r,zoom,z0:camera.zoom};
    }
  }
  function draw(t,angle,opts){
    if(tween){
      const a=Math.min(1,Math.max(0,(t-tween.start)/850)),k=a*a*(3-2*a);
      camera.zoom=tween.z0+(tween.zoom-tween.z0)*k;camera.updateProjectionMatrix();
      controls.target.lerpVectors(tween.a,tween.b,k);
      const dir=tween.old.clone().applyQuaternion(new T.Quaternion().slerp(tween.q,k));
      camera.position.copy(controls.target).addScaledVector(dir,tween.r0+(tween.r-tween.r0)*k);
      if(a>=1)tween=null;
    }
    controls.update();assembly.update(angle,opts);
    floor.position.y=-147-103*opts.e;renderer.render(scene,camera);
    last=t;
  }
  function screen(obj,x=0,y=0,z=0){
    const innerWidth=canvas.clientWidth,innerHeight=canvas.clientHeight; const p=V(x,y,z).applyMatrix4(obj.matrixWorld).project(camera);
    return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
  }
  return {resize,frame,draw,screen,assembly,renderer,scene,camera,controls};
}
