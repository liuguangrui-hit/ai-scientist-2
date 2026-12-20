import * as T from '../vendor/three.module.js';
import {group,chassis,camera,logo,pi,D,box,cyl} from './parts.js';
import {rotors} from './rotors.js';
import {electronics} from './electronics.js';
import {createStage} from './stage.js';
export const starts=[.9,5,9.7,17.8,22.9,29,33.5],ends=[4.3,9,17.1,22.2,28.3,32.8,38.1],duration=39.1;
export const sat=v=>Math.max(0,Math.min(1,v));
const fade=v=>v*v*v*(10+v*(-15+6*v));
const lerp=(a,b,u)=>a+u*(b-a);
export const smooth=(t,a,b)=>fade(sat((t-a)/(b-a)));
const band=(u,a,b,c,d)=>smooth(u,a,b)*(1-smooth(u,c,d));
function timing(t){
 const [u,l,q,h,f,s,r]=starts.map((a,i)=>sat((t-a)/(ends[i]-a)));
 const forward=band(f,.04,.17,.33,.46),bias=band(f,.5,.61,.83,.94);
 const rate=smooth(h,.02,.3)*(1-.4*smooth(s,0,.42))*(1-smooth(s,.45,.62))+.62*band(r,0,.1,.50,.64);
 return {u,l,q,h,f,s,r,forward,bias,rate}
}
function power(z,i){return z.rate*(1+z.forward*(i>=2?.3:-.15)+z.bias*((i===1||i===2)?.3:-.15))}
// Absolute integrals keep the propellers stable when the user scrubs backwards.
const HZ=120, N=Math.round(duration*HZ),turns=[];
const base=new Float64Array(N+1),fore=new Float64Array(N+1),turn=new Float64Array(N+1);
for(let j=1;j<=N;j++){
 const z=timing((j-.5)/HZ);
 base[j]=base[j-1]+power(z,0)*1.8/HZ;
 fore[j]=fore[j-1]+.45*z.forward*1.8/HZ;
 turn[j]=turn[j-1]+.45*z.bias*1.8/HZ;
}
const pivot=32*HZ,b=base[pivot],end=base[N]-b;
for(let i=0;i<4;i++){
 const a=new Float64Array(N+1);
 for(let j=0;j<=N;j++){
  const common=j<=pivot?base[j]*Math.round(b)/b:Math.round(b)+(base[j]-b)*Math.round(end)/end;
  a[j]=2*pi*(common+(i>=2?fore[j]*Math.round(fore[N])/fore[N]:0)+((i===1||i===2)?turn[j]*Math.round(turn[N])/turn[N]:0));
 }
 turns.push(a)
}
export function stateAt(t){
 t=Math.min(duration,Math.max(0,t)); const v=timing(t),{u,l,q,h,f,s,r,forward,bias}=v;
 const unfold=[[.04,.34],[.10,.40],[.38,.66],[.44,.72]],fold=[[.78,.92],[.82,.96],[.66,.80],[.70,.84]];
 const arms=unfold.map(([a,b],i)=>smooth(u,a,b)*(1-smooth(r,...fold[i])));
 const blades=smooth(u,.7,.9)*(1-smooth(r,.64,.74));
 const lid=smooth(l,.06,.42),raise=smooth(q,.01,.28);
 const y=(92*lid+36*raise)*(1-smooth(q,.89,.985));
 const fc=band(q,.14,.36,.87,.95),gps=band(q,.10,.32,.88,.96),bat=band(q,.18,.4,.85,.93),gim=band(q,.22,.42,.84,.91);
 const exploded=band(q,.26,.44,.82,.9),tip=band(q,.52,.62,.72,.8);
 const altitude=58*smooth(h,.28,.66)-47.955*smooth(s,.04,.45)+23.955*smooth(r,.06,.20)-34*smooth(r,.38,.52);
 const travel=140*smooth(f,.06,.48)*(1-smooth(r,.16,.42)),yaw=2*pi*(smooth(f,.54,.92)),pitch=12*D*forward;
 const arrows=smooth(h,.3,.46)*(1-smooth(s,0,.22));
 const torque=smooth(h,.58,.74)*(1-smooth(f,0,.1))+band(f,.5,.58,.92,1);
 const phase=t*HZ,ii=Math.min(N-1,Math.floor(phase));
 const spin=turns.map(a=>lerp(a[ii],a[ii+1],phase-ii)),speed=spin.map((_,i)=>power(v,i));
 const index=starts.reduce((b,a,i)=>t>=a?i:b,-1);
 const lcd=s>.52&&r<.1;
 return {...v,t,index,arms,blades,y,off:-10*lid*(1-raise),fc,gps,bat,gim,exploded,tip,altitude,travel,yaw,pitch,arrows,torque,spin,speed,lcd,
  boardFocus:smooth(l,.40,.56)*(1-smooth(q,0,.08)),bellFocus:band(q,.54,.62,.72,.78),
  labels:band(q,.4,.45,.47,.5),poleLabels:band(q,.60,.64,.68,.71)}
}
export function createDrone(){
 const root=new T.Group;root.name='Mini | Exploded study';
 const stage=createStage(root,logo);
 const rig=group(root,'Flight'),att=group(rig,'Pitch',0,27,0),body=group(att,'Airframe',0,-27,0);
 const {shell,frame}=chassis(body);
 const fc=group(body,'03 Flight controller',0,34,17),gps=group(body,'04 GNSS',0,40,-34),bat=group(body,'06 Battery',0,23,-30);
 electronics(fc,gps,bat);
 const cam=camera(body),motors=rotors(body);
 for(let side of [-1,1]){
  box(frame,'Arm shoulder',side*30.6,22,32,8.8,3,8,0xb7bbc3,.85);
  cyl(frame,'Hinge knuckle',side*32.1,27.9,31.8,2.88,11.25,0xb7bbc3);
  box(frame,'Aft hinge anchor',side*29,14,-40,9.4,7,9.6,0xb7bbc3,1.4);
 }
 const wiring=group(body,'Wire harness');
 for(const sign of [-1,1]){
  for(const front of [true,false]){
   const z=front?42:-8;
   for(let i=-1;i<=1;i++){
    const g=new T.CatmullRomCurve3([[14,37.48,z+i*.86],[20,37.5,z+i*.86],[24,35,z+i*.9],[26,31,z-(front?5:13)+i],[27,front?30:20,front?34+i:-36+i]].map(([x,y,z])=>new T.Vector3(x*sign,y,z)));
    const m=new T.Mesh(new T.TubeGeometry(g,14,.39,6,false),new T.MeshStandardMaterial({color:[0xb47748,0xe1a553,0x363744][i+1]}));
    m.name='ESC lead';wiring.add(m);
   }
  }
 }
 // The same dependency graph drives the desktop viewer, GLB and Blender file.
 const names=new Map;root.traverse(o=>{let n=o.name||'Panel',v=names.get(n)||0;names.set(n,v+1);if(v)o.name=n+'.'+String(v).padStart(3,'0')});
 function seek(t){
  const v=stateAt(t);rig.position.set(0,v.altitude,v.travel);rig.rotation.y=v.yaw;att.rotation.x=v.pitch;
  shell.position.set(0,v.y,v.off);fc.position.y=34+58*v.fc;gps.position.set(0,40+64*v.gps,-34-96*v.gps);
  bat.position.z=-30-100*v.bat;cam.g.position.z=51*v.gim;
  // Clear the forward edge of the scale before crossing its weighing plate.
  cam.g.position.y=16.8*smooth(v.gim,.098,.226);cam.head.rotation.x=-v.pitch;
  wiring.position.y=0;wiring.scale.y=1-.48*v.fc;
  motors.forEach((m,i)=>{
   const a=v.arms[i],e=v.exploded;
   m.arm.rotation.y=D*lerp(m.closed,m.open,a);
   const phi=m.spin*v.spin[i],theta=-D*(90+m.twist*e),park=D*(m.F?m.side*180-m.closed:-m.closed)*(1-a);
   m.hub.rotation.y=theta+phi;m.drum.rotation.y=phi;
   m.hub.position.y=9.8+40*e;
   const flip=i===1?v.tip:0;
   m.bell.position.set(30*flip,4.9+20*e+8*Math.sin(pi*flip)+2*flip,4*flip);
   m.bell.rotation.z=-pi*flip;
   m.blades[0].rotation.y=park+lerp(-86*D,0,v.blades);
   m.blades[1].rotation.y=park+lerp(266*D,pi,v.blades);
  });
  stage.setScale(v.lcd);
  return v
 }
 seek(0);return {root,seek,rig,body,motors,shell,frame,cam,fc,gps,bat,wiring,stage}
}
