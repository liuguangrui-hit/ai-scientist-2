import * as T from './three.module.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {build,ids,names} from './model.js';
import {clamp,surfaces} from './fields.js';
const $=id=>document.getElementById(id),V=T.Vector3,rad=Math.PI/180,camAxes=['X','Y','Z'];
export const travel=[-26,0,14,28,42,56,70,84,98],cover=new URLSearchParams(location.search).has('cover');
export function makeScene(data){
 const scene=new T.Scene(),pivot=new T.Group(),root=new T.Group(),canvas=$('scene'),camera=new T.OrthographicCamera(-1,1,1,-1,.1,2500);
 scene.add(pivot);pivot.add(root);camera.position.z=930;
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.72;
 const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=env.fromScene(room,.025).texture;room.dispose();env.dispose();scene.environmentIntensity=0.62;
 scene.add(new T.HemisphereLight(0xf7ffff,0x9ab5cb,.86));
 for(let [x,y,z,k,c] of [[-5,8,4,2.2,0xfff8ed],[4,2,-4,3.5,0xe3faff],[3,-4,2,1.12,0xdbe7fc]]){
 const light=new T.DirectionalLight(c,k);light.position.set(x,y,z);scene.add(light)
 }
 const M=build(root,data),L=M.L,chart=surfaces(M);
 let w=0,h=0,ppu=1,state,selected='',edgeGroup=new T.Group(),ray=new T.Raycaster(),plane=new T.Plane(),lastKey='';
 const bounds=[[-35.3,-73.3,-4.125,35.3,73.3,-2.925],[-35.3,-73.3,-2.925,35.3,73.3,3.325],[-14,65,-1.5,14,69,1.8],[-31,24,-2.3,6,62,5.8],[-27,-68,-2.2,-7,-54,2.6],[9,-27,-2.3,29,64,2.65],[-31,-51,-2.3,30,22,2.3],[-29,-27,2.65,30,63,3.25],[-35.3,-73.3,3.325,35.3,73.3,6.4]];
 const anchors=Array.from(bounds,a=>new V((a[0]+a[3])/2,(a[1]+a[4])/2,a[5]));
 anchors[2].set(17,-61,2.55);anchors[6].set(-12,-10,2.3);anchors[7].set(0,-4,3.25);anchors[1].set(34,22,3.31);
 const proxy=new T.Group(),rig=new T.Group();root.add(proxy,rig);
 function wire(parent,a,i){
 const g=new T.EdgesGeometry(new T.BoxGeometry(a[3]-a[0],a[4]-a[1],a[5]-a[2]));
 const e=new T.LineSegments(g,new T.LineBasicMaterial({color:'#8cecff',transparent:true,opacity:.47,depthTest:false}));
 e.renderOrder=11;e.position.set((a[3]+a[0])/2,(a[4]+a[1])/2,(a[5]+a[2])/2);parent.add(e);e.userData.layer=i;e.userData.z=e.position.z;
 }
 bounds.forEach((a,i)=>wire(proxy,a,i));wire(proxy,[7,-68,-2.2,27,-54,2.55],2);
 const skeleton=Array.from(anchors,(a,i)=>{
 const e=new T.Line(new T.BufferGeometry().setFromPoints([new V(),a]),new T.LineBasicMaterial({color:'#93f8e6',transparent:true,depthTest:false}));
 let o=new T.Mesh(new T.SphereGeometry(1.01,12,8),new T.MeshBasicMaterial({color:'#b1fff5',depthTest:false,transparent:true}));
 e.renderOrder=12;o.renderOrder=13;rig.add(e,o);return {e,o}
 });
 const sectionMesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.13,color:'#78fbe6',depthWrite:false}));
 root.add(sectionMesh);
 function highlight(i,s){
 let key=[i,s.ti,s.al,s.battery,s.graphite,s.field,s.graphOn,s.ois,s.oisZ,s.focus].join('|');if(key===lastKey)return;lastKey=key;
 edgeGroup.removeFromParent();edgeGroup.children.forEach(o=>{o.geometry.dispose();o.material.dispose()});edgeGroup.clear();
 if(i<0)return;
 const m=new T.LineBasicMaterial({color:'#6ffff0',transparent:true,opacity:.91,depthTest:false});
 L[i].updateWorldMatrix(true,true);
 L[i].traverseVisible(o=>{
 if(o.isMesh&&(o.userData.edge||['barrel','Glass','Ferrite','Midplane','VCM','Sensor frame','Sapphire trim'].includes(o.name))){
 let e=new T.LineSegments(new T.EdgesGeometry(o.geometry,28),m);
 e.applyMatrix4(new T.Matrix4().copy(L[i].matrixWorld).invert().multiply(o.matrixWorld));e.renderOrder=20;edgeGroup.add(e)
 }
 });
 L[i].add(edgeGroup)
 }
 function project(i,a){
 let p=L[i].localToWorld(a.clone()).project(camera),r=canvas.getBoundingClientRect();
 return {x:r.x+(p.x+1)*w/2,y:r.y+(1-p.y)*h/2}
 }
 function hit(x,y){
 let r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2(2*(x-r.x)/w-1,1-2*(y-r.y)/h),camera);
 for(let o of ray.intersectObjects(L,true)){
 if(!o.object.isMesh||renderer.clippingPlanes.length&&plane.distanceToPoint(o.point)<0)continue;
 let a=o.object,show=true,key=-1;
 while(a&&a!==root){if(!a.visible)show=false;if(a.name.startsWith('key'))key=+a.name.slice(3);if(a.parent===root)break;a=a.parent}
 if(show&&L.includes(a))return {id:ids[L.indexOf(a)],key,mesh:o.object.name}
 }
 return null
 }
 function pickPoint(id){
 if(id==='rear')id='back';let i=ids.indexOf(id);if(i<0)return null;
 const possibilities=[anchors[i],new V(12,-30,4.2),new V(22,34,4.2),new V(-22,-31,4.2),new V(0,52,4.2),new V(28,-22,4.2)];
 for(let a of possibilities){let p=project(i,a);if(hit(p.x,p.y)?.id===id)return p}
 return null
 }
 function draw(s,d){
 state=s;let mobile=innerWidth<=820;
 if(canvas.clientWidth!==w||canvas.clientHeight!==h){w=canvas.clientWidth;h=canvas.clientHeight;renderer.setSize(w,h,false)}
 const legend=chart(s,d),cameraMode=s.field==='optics',rf=s.field==='rf';
 $('legend').hidden=!legend;
 if(legend){$('legendTitle').textContent=legend[0];$('min').textContent=legend[1].toFixed(1);$('max').textContent=legend[2].toFixed(1)}
 M.dimensions(s);const focus=ids.indexOf(s.isolate?s.selected:'');
 let zMin=Infinity,zMax=-Infinity,i=ids.indexOf(s.selected);
 L.forEach((o,j)=>{
 o.position.z=travel[j]*s.explode/100+s.parts[ids[j]];
 o.visible=focus>=0?focus===j:cameraMode?j===3:s.field==='bend'||s.field==='drop'?j===1:true;
 if(o.visible){zMin=Math.min(zMin,o.position.z+bounds[j][2]);zMax=Math.max(zMax,o.position.z+bounds[j][5])}
 });
 M.keys.forEach((o,j)=>o.position.x=35.3-(s.pressed===j?.40:0));
 const pose=s.pose;
 pivot.rotation.set((s.pitch+pose.rx)*rad,(s.yaw+pose.ry)*rad,(s.roll+pose.rz)*rad,'ZYX');
 const dz=zMax-zMin,center=new V(0,0,(zMax+zMin)/2);
 let span=[72,147,dz];
 if(rf||s.avatar){span[0]=177;span[1]=213;span[2]=Math.max(dz,115);center.x=-49}
 if(cameraMode||focus>=0){
 let n=cameraMode?3:focus,a=bounds[n];center.set((a[0]+a[3])/2,(a[1]+a[4])/2,(a[2]+a[5])/2+L[n].position.z);span=[a[3]-a[0]+6,a[4]-a[1]+6,a[5]-a[2]+4];
 if(cameraMode){center.set(-12,34,1.7+L[3].position.z);span=[25,12,10]}
 if(n===2){center.y=0;span=[59,145,6]}
 }
 root.position.copy(center).multiplyScalar(-1);
 let q=new T.Matrix4().makeRotationFromEuler(pivot.rotation).elements,projected=n=>Math.abs(q[n])*span[0]+Math.abs(q[n+4])*span[1]+Math.abs(q[n+8])*span[2];
 let top=cover?0:mobile?85:28,bottom=cover?0:s.mode==='explode'||s.mode==='section'?158:112;
 let roomH=h-top-bottom;
 if(mobile&&!s.closed&&!cover){roomH=h-.55*innerHeight-top-8}
 let maxW=w*(cover?.92:mobile?.91:.87),maxH=roomH*(cover?.88:mobile?.92:.94);
 ppu=clamp(Math.min(maxW/projected(0),maxH/projected(1))*s.zoom*(1+pose.z/300),.25,120);
 camera.left=-w/2/ppu;camera.right=-camera.left;camera.top=h/2/ppu;camera.bottom=-camera.top;camera.updateProjectionMatrix();
 pivot.position.set(pose.x+s.panX,pose.y+s.panY+(h/2-top-roomH/2)/ppu,pose.z);
 rig.visible=s.avatar;proxy.visible=s.proxy;
 proxy.children.forEach(o=>{o.visible=L[o.userData.layer].visible;o.position.z=o.userData.z+L[o.userData.layer].position.z});
 skeleton.forEach(({o,e},j)=>{
 o.visible=e.visible=L[j].visible;
 let a=anchors[j].clone();a.z+=L[j].position.z;
 o.position.copy(a);let positions=e.geometry.attributes.position;
 positions.setXYZ(0,0,0,0);positions.setXYZ(1,a.x,a.y,a.z);positions.needsUpdate=true;e.frustumCulled=false
 });
 highlight(i,s);
 sectionMesh.visible=false;root.updateWorldMatrix(true,true);
 if(s.section){
 let a=camAxes.indexOf(s.axis),normal=new V().setComponent(a,s.reverse?1:-1),
 distance=a===2?mixZ(zMin,zMax,s.cut):[35.3,73.3][a]*s.cut/100;
 const pt=new V(0,0,(zMin+zMax)/2).setComponent(a,distance);
 sectionMesh.position.copy(pt).addScaledVector(normal,.012);sectionMesh.quaternion.setFromUnitVectors(new V(0,0,1),normal);
 sectionMesh.scale.set(a===0?dz+3:74,a===1?dz+3:150,1);sectionMesh.visible=true;
 plane.setFromNormalAndCoplanarPoint(normal,pt).applyMatrix4(root.matrixWorld);renderer.clippingPlanes=[plane]
 }else renderer.clippingPlanes=[];
 renderer.render(scene,camera);
 let show=i>=0&&L[i].visible&&!s.isolate&&!cameraMode;
 $('leader').hidden=$('partTag').hidden=!show;$('leader').style.display=show?'block':'none';
 if(show){
 let p=project(i,anchors[i]),r=canvas.getBoundingClientRect(),x=p.x-r.x,y=p.y-r.y;
 let tag=$('partTag');tag.textContent=names[i];let tw=tag.offsetWidth;
 const left=x>w/2,tx=clamp(x+(left?-tw-60:60),8,w-tw-8),ty=clamp(y-52,80,h-155);
 tag.style.left=tx+'px';tag.style.top=ty+'px';
 $('leaderPath').setAttribute('d','M'+x+' '+y+' L'+(tx+(left?tw:0))+' '+(ty+13));
 let circle=$('leader').querySelector('circle');circle.setAttribute('cx',x);circle.setAttribute('cy',y)
 }
 let svg='';camAxes.forEach((axis,j)=>{
 const p=new V().setComponent(j,1).applyQuaternion(pivot.quaternion),c=['#ed9485','#85d39e','#80bdee'][j];
 svg+='<path d="M0 0 L'+p.x*23+' '+(-p.y*23)+'" stroke="'+c+'" stroke-width="1.6"/><text x="'+p.x*29+'" y="'+(-p.y*29+3)+'" text-anchor="middle" font-size="10" fill="'+c+'">'+axis+'</text>'
 });$('gizmo').firstChild.innerHTML=svg+'<circle r="2" fill="#e0faf6"/>';
 }
 function mixZ(lo,hi,n){return (lo+hi)/2+n*(hi-lo)/200}
 function axisScale(){let u=new V(0,0,1).applyQuaternion(pivot.quaternion);return {x:u.x*ppu,y:-u.y*ppu,ppu}}
 return {draw,hit,pickPoint,axisScale,renderer}
}
