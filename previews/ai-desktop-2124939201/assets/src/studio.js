import * as T from '../vendor/three.module.js';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {build,cameraAt,radian} from './machine.js';
const $=q=>document.querySelector(q),canvas=$('canvas'),V=(...a)=>new T.Vector3(...a);
const render=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(18.5,16/9,2,16000);
const controls=new OrbitControls(cam,canvas);controls.enablePan=false;controls.rotateSpeed=.78;controls.minDistance=155;controls.maxDistance=5300;
const pm=new T.PMREMGenerator(render),room=new RoomEnvironment();
scene.environment=pm.fromScene(room,.017).texture;room.dispose();pm.dispose();scene.environmentIntensity=.64;
function studioMap(){
 const data=new Float32Array(512*256*4);
 for(let j=0;j<256;j++)for(let i=0;i<512;i++){
  const a=(i/512-.5)*Math.PI*2,b=(j/256-.5)*Math.PI;
  const x=Math.cos(a)*Math.cos(b),y=Math.sin(b),z=Math.sin(a)*Math.cos(b);
  let l=.014+.022*Math.max(0,y);
  if(y>.80&&y<.93)l=1.05;
  if(y>.985)l=5;
  if(z>.50&&y>.18&&y<.31)l=1.85;
  if(z>.36&&y<-.35&&y>-.48)l=1.52;
  if(Math.abs(x)>.8&&Math.abs(z)<.18)l=3.5;
  if(y<-.76)l=.45;
  if(z<-.57&&y>-.12&&y<.13)l=3.2;
  if(z<-.5&&y>.43&&y<.60)l=1.3;
  data.set([l,l*.995,l*.975,1],(j*512+i)*4);
 }
 const hdr=new T.DataTexture(data,512,256,T.RGBAFormat,T.FloatType);hdr.mapping=T.EquirectangularReflectionMapping;hdr.needsUpdate=true;
 const env=new T.PMREMGenerator(render);const filtered=env.fromEquirectangular(hdr).texture;env.dispose();hdr.dispose();return filtered;
}
function sun(c,k,...xyz){let light=new T.DirectionalLight(c,k);light.position.set(...xyz);scene.add(light);return light}
const key=sun(0xfffdf9,1.28,-340,840,360);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-390,right:390,top:390,bottom:-390,near:60,far:1750});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.29;key.shadow.bias=-.00012;
sun(0xe5ecff,.79,420,390,-360);sun(0xf6f7ff,.26,60,200,500);
const {root,pose,parts}=build();scene.add(root);
const studio=studioMap();root.traverse(o=>{
 if(!o.isMesh)return;const m=o.material;
 if(['Mirror chrome','Hose ferrule','Bright nickel','Nickel','Diamond cut'].includes(m.name)){m.envMap=studio;m.envMapIntensity=.68}
 if(m.name==='Mirror chrome')m.roughness=.102;
 if(/Graphite|carbon nylon|black satin|Carbon elastomer|shadow|Blind bore|Recess|Fin leading|Bead-blasted|seals/i.test(m.name)){m.envMap=studio;m.envMapIntensity=.31}
});
const floor=new T.Mesh(new T.PlaneGeometry(2300,1900),new T.ShadowMaterial({color:0x21392c,opacity:.013,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=-.18;floor.receiveShadow=true;
const ground=new T.Group();ground.add(floor);scene.add(ground);
function footprint(w,h,s,x,z,alpha,col){
 const tex=document.createElement('canvas');tex.width=768;tex.height=512;const ctx=tex.getContext('2d');
 ctx.filter='blur('+s+'px)';ctx.fillStyle=col;ctx.fillRect(100,106,568,300);
 const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace;
 const plane=new T.Mesh(new T.PlaneGeometry(w*768/568,h*512/300),new T.MeshBasicMaterial({map,transparent:true,opacity:alpha,depthWrite:false}));
 plane.rotation.x=-Math.PI/2;plane.position.set(x,-.06,z);ground.add(plane);return plane
}
const contact=footprint(431,180,20,0,0,.37,'#37493b'),ambient=footprint(471,201,54,0,-1,.21,'#162819');
for(let s of [-1,1])footprint(90,25,59,146*s,90,.27,'#a3ff21');
export {T,canvas,render,scene,cam,controls,root,pose,parts,ground,contact,radian,V};