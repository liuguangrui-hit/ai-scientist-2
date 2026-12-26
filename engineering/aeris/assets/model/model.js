import * as T from '../vendor/three.module.js?v=1.1.0';
import {V,PI,rad,group} from './parts.js?v=1.1.0';
import {buildFrame} from './airframe.js?v=1.1.0';
import {buildGimbal} from './gimbal.js?v=1.1.0';
import {buildArms} from './arms.js?v=2.0.0';
export const mix=(a,b,t)=>a+(b-a)*t;
export const sat=x=>Math.min(1,Math.max(0,x));
export const smooth=x=>sat(x)**2*(3-2*sat(x));
const ease=(a,b,t)=>smooth((t-a)/(b-a));
const integral=(a,b,t)=>{const x=sat((t-a)/(b-a));return (b-a)*(x**3-.5*x**4)+Math.max(0,t-b)};
export const duration=20, turnRate=154/((15.91+16.64-2.89-3.69)*.5);
export function pose(t){
 const op=(a,b)=>ease(a,a+.55,t)*(1-ease(b,b+.56,t));
 const open=[op(1.12,17.77),op(.5,18.35),op(2.29,16.68),op(1.75,17.24)];
 const speed=ease(2.89,3.69,t)-ease(15.91,16.64,t);
 const angle=2*PI*turnRate*(integral(2.89,3.69,t)-integral(15.91,16.64,t));
 const lift=ease(3.51,4.83,t)*(1-ease(15.28,16.11,t));
 const close=ease(5.77,6.78,t)*(1-ease(9.65,10.79,t));
 const explode=ease(9.58,10.98,t)*(1-ease(14.32,15.54,t));
 const spread=ease(9.93,11.13,t)*(1-ease(14.25,15.48,t));
 const button=t<.51?-1:t<5.79?0:t<9.57?1:t<14.31?2:t<19.64?3:-1;
 return {open,speed,angle,lift,close,explode,spread,button};
}
export function interpolate(a,b,s){
 const r={};for(const key of Object.keys(b)){
  if(key==='open')r.open=b.open.map((v,i)=>mix(a.open[i],v,s));
  else r[key]=mix(a[key],b[key],s);
 }return r
}
export function build(){
 const root=new T.Group();root.name='AERIS • Airframe attitude';
 const parts=[];
 function part(parent,label,...xyz){
  const p=group(parent,String(parts.length+1).padStart(2,'0')+' • '+label,...xyz);
  p.userData.part=label;parts.push(p);return p;
 }
 const body=buildFrame(root,part),stabilizer=buildGimbal(root,part),arms=buildArms(root,part);
 function update(t,s=pose(t),render=true){
  const {open,speed,angle,lift,close,explode:e}=s;
  const k=lift*(1-e),rock=k*(.21+.79*close);
  root.position.set(0,49+lift*110+e*30+k*2.3*Math.sin(t*2.3),0);
  root.rotation.set(rad*(rock*1.48*Math.sin((t-6.1)*2.36)+k*.33),rad*rock*2.65*Math.sin(2.22*(t-8.1)),rad*rock*(2.03+7.34*Math.cos(2.096*(t-7.46))),'YXZ');
  body.update(e);stabilizer.update(e);arms.update(open,e,angle,render?speed:0);
  root.updateMatrixWorld(true);
  return s;
 }
 update(0);return {root,update,body,parts,stabilizer,arms}
}
export function shot(t,s=pose(t),loose=false){
 const {open,lift,close:c,spread:e}=s;
 const w=smooth((open[0]+open[1]+open[2]+open[3])*.25);
 const cruise=34.65+.56*lift;
 const fov=mix(mix(23.45+9.25*w,20.3,c),27.8,e);
 const yaw=rad*mix(mix(mix(33.1,cruise,w),2.84,c),25.4,e),elev=rad*mix(mix(24.0,-.72,c),22.15,e);
 const dir=V(Math.sin(yaw)*Math.cos(elev),Math.sin(elev),Math.cos(yaw)*Math.cos(elev));
 const side=V(Math.cos(yaw),0,-Math.sin(yaw)),up=V().crossVectors(dir,side);
 const target=V(0,49+lift*110+s.explode*30,0);
 target.addScaledVector(side,mix(mix(3.1,1.03,w),0,Math.max(c,e)));
 target.addScaledVector(up,mix(mix(mix(-5.15,5.6,w)-lift*23.9,-34.95,c),loose?6:20,e));
 const dist=mix(mix((651+105*w+51*lift)*Math.tan(rad*10.15)/Math.tan(rad*(23.45+9.25*w)/2),523,c),loose?1140:878,e);
 const eye=target.clone().addScaledVector(dir,dist);
 return {t,eye:eye.toArray(),target:target.toArray(),fov};
}

