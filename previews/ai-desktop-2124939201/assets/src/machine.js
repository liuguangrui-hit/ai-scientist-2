import * as T from '../vendor/three.module.js';
import {buildCase} from './case.js';
import {buildLid} from './lid.js';
import {buildCooling} from './cooling.js';
import {buildLogic} from './logic.js';
import {logo} from './badge.js';
export const radian=Math.PI/180;
export function smooth(a,b,x){const u=T.MathUtils.clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
export const shots=[
 [0,-40,8,1490,31,74,-10],[.5,-38,9,1510,31,74,-10],[1.15,-12,12,1720,10,82,0],[1.5,4,16.6,1680,16,88,0],[2.28,32,21,2025,30,108,-17],[3.0,32,21,2025,30,108,-17],
 [3.7,1,32,1740,40,207,0],[4.46,3,33,1690,46,211,0],[5.23,5,32,1660,45,201,0],[5.55,9,31,1640,0,119,0],
 [6.29,29,28,1575,40,249,-20],[7.4,30,28,1540,40,251,-20],[7.94,27,26,1460,0,129,0],[8.43,-13,24,1430,0,123,0],
 [8.96,-36,17,1140,-53,153,7],[9.75,-34,17,1080,-53,152,7],[10.27,-28,15,1110,-30,125,10],[10.73,-5,14,1160,0,123,10],
 [11.33,34,21,1390,72,187,-19],[12.47,38,21,1360,78,188,-20],[13.1,27,24,1280,12,121,5],[13.55,13,28,1030,-6,116,2],[14.29,12,31,913,23,151,-4],[15.22,14,31,903,23,150,-4],
 [15.75,5,25,1190,3,116,0],[16.33,-25,25,1130,104,171,43],[17.45,-26,25,1110,108,172,44],[17.92,-21,24,1150,30,113,0],
 [18.4,0,18,2310,0,179,0],[18.72,-15,18,2800,58,325,16],[19.3,-73,20,2830,8,334,59],[19.98,-171,21,2770,-64,333,10],[20.58,-249,20,2720,-23,331,-61],[21.03,-302,19,2470,32,251,-45],[21.53,-320,19,2170,44,100,-33],[22.8,-328,20,2030,35,101,-24],[24,-338,20,1910,29,103,-17]];
export function cameraAt(t){
 let i=0;while(i<shots.length-2&&t>shots[i+1][0])i++;
 let a=shots[i],b=shots[i+1],p=shots[i-1]||a,q=shots[i+2]||b;
 const span=b[0]-a[0],u=T.MathUtils.clamp((t-a[0])/span,0,1);
 return a.slice(1).map((x,k)=>{k++;let y=b[k],s=(y-x)/span;
  function slope(m){return m*s<=0?0:2*m*s/(s+m)}
  let l=p===a?0:slope((x-p[k])/(a[0]-p[0])),r=q===b?0:slope((q[k]-y)/(q[0]-b[0]));
  return x+(y-x)*u*u*(3-2*u)+span*u*(1-u)*((1-u)*l-u*r)
 })
}
export function build(){
 const root=new T.Group();root.name='NV • AI desktop';
 const cs=buildCase(root),top=buildLid(root,logo),water=buildCooling(root),logic=buildLogic(root,logo);
 const {front,base,rear,ends}=cs,{lid,fans,rotors}=top,{tank,pipes,rad}=water,{board,chip,cables,panel,wires=[]}=logic;
 const parts={base,rear,front,left:ends[0],right:ends[1],lid,fanL:fans[0],fanR:fans[1],tank,pipes,rad,board,chip,cables,panel};
 const home=new Map();
 for(let o of [...Object.values(parts),...wires]){
  if(!o)continue;
  home.set(o,[o.position.clone(),o.rotation.clone()]);
 }
 for(let [key,o] of Object.entries(parts))if(o)o.userData.key=key;
 const diodes=new Map();root.traverse(o=>{
  if(!o.isMesh)return;
  if(!o.material.transparent)o.castShadow=true;
  o.receiveShadow=true;
  const m=o.material;
  if(m.color.g>.3&&m.color.g>m.color.r*1.38&&m.color.b<.13&&m.opacity===1){if(!diodes.has(m)){
  m.emissive.r*=.65;
  diodes.set(m,[m.color.clone().multiply(new T.Color(.70,.89,1)),m.emissiveIntensity]);
  }}
 });
 function move(o,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(!o)return;
  const [v,a]=home.get(o);o.position.set(v.x+x,v.y+y,v.z+z);
  o.rotation.set(a.x+rx*radian,a.y+ry*radian,a.z+rz*radian);
 }
 function pose(t=2.5,manual=null){
  const S=(a,b)=>smooth(a,b,t),B=(a,b,c,d)=>S(a,b)*(1-S(c,d));
  const M=manual===null, f=(key,v)=>M?v:manual[key]||0;
  const e=f('explode',B(18.32,18.87,20.86,21.36)),skin=f('skin',B(7.91,8.4,18.19,18.8));
  const l=f('lid',B(3.14,3.93,5.05,5.46)),v=f('fans',B(5.66,6.23,7.6,7.98));
  const w=f('tank',B(8.6,9.1,10,10.47)),p=f('pipes',B(7.91,8.39,10.45,10.83)+B(10.91,11.4,12.65,13.14)+B(15.3,15.78,17.67,18.14));
  const r=f('rad',B(10.92,11.4,12.58,13.08)+B(15.31,15.78,17.66,18.1));
  const c=f('chip',B(13.37,13.88,15.03,15.4)),b=f('cables',B(15.82,16.28,17.42,17.8));
  const lift=e*46+(M?B(18.12,18.42,18.7,19.13)*45:0);root.position.y=lift;
  move(base,0,-46*e);move(rear);
  move(front,0,0,e*93+16*smooth(0,.12,Math.max(p,w,b)));
  for(let i=0;i<2;i++){
    const s=i*2-1;move(ends[i],s*83*e);
    const k=smooth(.38,1,v);
    move(fans[i],s*k*17,148*v+skin*575+(279-100*skin)*e,-8*k,15*k,0,-s*18*k);
    rotors[i].rotation.y=-(i?1.0625:1)*2*Math.PI*4*(t<1.12?(t<.56?0:(t-.56)**2/1.12):t-.84);
  }
  const tilt=smooth(.14,1,l);
  move(lid,0,l*103+skin*545+e*(200-100*skin),-6*l,-3*tilt,14*tilt,4*tilt);
  move(tank,-1.2*w,w*113,9*e-13*w);
  const away=M?B(15.31,15.78,17.66,18.1):0;
  move(pipes,0,p*120+27*e+away*326+(M?B(7.91,8.39,10.45,10.83)*209:0),61*e,0,0,0);
  move(rad,2.1*smooth(0,.04,Math.max(p,e,r)),r*98+85*e+away*326,-10*e);
  move(board,0,92*e**3,-7*e);move(panel,0,0,0);
  move(chip,-4*c,108*c+34*e,-42*c,8*c,-4*c,19*c);
  move(cables,-Math.min(2,b*60)-Math.min(.6,e*12),108*b+92*e**3,-13*b-7*e+Math.min(4,b*85)+Math.min(.6,e*12),31*b,0,0);
  wires.forEach((o,i)=>move(o,(i-3)*4.4*b,0,-(i-3)*4.4*b));
  water.update(t);
  const power=S(.55,1.12);for(const [m,[col,k]] of diodes){m.color.copy(col).multiplyScalar(.103+.897*power);m.emissiveIntensity=k*power}
  root.updateMatrixWorld(true);
 }
 pose();return {root,pose,parts,rotors,wires,home}
}
