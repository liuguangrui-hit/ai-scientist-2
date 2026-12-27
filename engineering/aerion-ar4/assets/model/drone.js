import * as T from '../vendor/three.module.js';
import {group} from './parts.js';
import {fuselage} from './fuselage.js';
import {motor} from './power.js';
import {cameraRig} from './gimbal.js';
export function ease(a,b,t){let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)}
function arm(p,i,sx,sz,hand){
 const hinge=group(p,'Arm '+i+' / swing pivot',sx*47,-1,sz*35);
 const frame=group(hinge,'Harness and truss');
 let engine=group(hinge,'M'+i+' / outrunner',78,2,0);
 return {hinge,engine,frame,sx,sz,hand,...motor(engine,i,hand)}
}
export function createDrone(){
 const root=new T.Group();root.name='Aerion AR-4';root.scale.setScalar(.001);
 const body=group(root,'Airframe • mm'), shell=fuselage(body), mount=group(body,'06 — Camera rail',0,-22,66),g=cameraRig(mount);
 const arms=[[-1,1,1],[1,1,-1],[1,-1,1],[-1,-1,-1]].map(([x,z,s],i)=>arm(body,i+1,x,z,s));
 const {face,lid,battery,latch}=shell;
 return {root,body,arms,mount,g,...shell}
}

