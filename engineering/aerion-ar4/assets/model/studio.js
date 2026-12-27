import * as T from '../vendor/three.module.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {createDrone} from './drone.js';
export function studio(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.84;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(27,16/9,.009,6);
 const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
 scene.environment=pm.fromScene(env,.035).texture;scene.environmentIntensity=.75;env.dispose();pm.dispose();
 scene.add(new T.HemisphereLight(0xfffcf8,0xf4dece,1.28));
 function area(x,y,z,c,n){let a=new T.DirectionalLight(c,n);a.position.set(x,y,z);scene.add(a);return a}
 const sun=area(-3,6,3,0xfff7e9,1.92);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-.34,right:.34,top:.34,bottom:-.34,near:6.85,far:7.85});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00008;sun.shadow.normalBias=.00032;area(4,2,3,0xfffdff,1.04);area(1,2,-4,0xbadcff,1.80);
 const d=createDrone();scene.add(d.root);d.root.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}});
 // Soft floor occlusion follows the hinge centres, camera and removable battery.
 let tex=document.createElement('canvas');tex.width=tex.height=256;
 let ctx=tex.getContext('2d'),rad=ctx.createRadialGradient(128,128,0,128,128,128);
 for(let [x,a] of [[0,.96],[.32,.74],[.63,.31],[1,0]])rad.addColorStop(x,'rgba(255,255,255,'+a+')');
 ctx.fillStyle=rad;ctx.fillRect(0,0,256,256);
 let map=new T.CanvasTexture(tex),shadows=[];
 function shade(obj,w,h,a,x=0,z=0){
 let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,color:0x050c0f,transparent:true,opacity:a,depthWrite:false,toneMapped:false}));
 o.rotation.x=-Math.PI/2;scene.add(o);shadows.push({o,obj,a,x,z})}
 shade(d.body,.245,.34,.24);shade(d.body,.165,.244,.17);shade(d.battery,.132,.132,.14,0,-.068);shade(d.mount,.084,.069,.28,0,.01);
 for(let a of d.arms){shade(a.engine,.17,.106,.155);shade(a.frame,.13,.11,.12,.044,0)}
 const ctr=new OrbitControls(cam,canvas);ctr.minDistance=.12;ctr.maxDistance=3.35;ctr.enableDamping=false;ctr.zoomSpeed=.9;ctr.screenSpacePanning=true;
 function aim(az,el,r,x=0,y=0,z=0){
  let a=az*Math.PI/180,b=el*Math.PI/180;
  ctr.target.set(x*.001,y*.001,z*.001);
  cam.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(r*.001).add(ctr.target);ctr.update()
 }
 return {shadows,d,aim,cam,ctr,renderer,scene}
}


