import * as T from '../vendor/three.module.js';
import {m,paint,box,cyl,group,screw,mesh,line} from './parts.js';

import {createDrone} from './drone.js';
export const PI=Math.PI,D=PI/180,V=(...args)=>new T.Vector3(...args),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,x)=>a+(b-a)*x;
export const spec={arm_mm:160,prop_in:9.4,shore_a:35,pin_mm:6,camera_g:180};
export const base={...spec,arms:[0,0,0,0],roll:0,yaw:0,pitch:0,tx:0,ty:0,tz:0,gPitch:0,gRoll:0,gYaw:0,battery:0,lid:0,explode:0,ois:false,wind:12,hz:125,velocity:0,axis:'X',cut:0,avatar:false,cloud:false,mode:'orbit',playing:false,slice:0};
const carbon=paint('CF tubular sleeve',0x363d42,.35,.32),sleeve=paint('7075 · hard coat',0x768389,.68,.23),stripe=paint('AR4 · signal orange',0xff591b,.28,.29),rubber=paint('VMQ',0x33b7af,.07,.58);
export function build(d=createDrone()){
  const {body,g,arms,mount}=d;
  let keel=body.children.find(x=>x.name.startsWith('01')),board=body.children.find(x=>x.name.startsWith('03'));
  d.keel=keel;d.board=board;
  for(const c of [keel,d.face,board,d.lid,d.battery]) c.scale.x=.78;
  const sight=group(keel,'Stereo network');
  for(const s of [-1,1]) for(const k of [-1,1]){
    let z=s>0?88:-43;
    if(s>0){cyl(d.face,'Stereo lens',k*17,-7,z,3.45,3,m.black,'z');cyl(d.face,'Optical window',k*17,-7,z+1.62,2.64,.4,m.rim,'z')}
    cyl(sight,'Side aperture',39*s,1,k*12,3.9,5.4,m.black,'x');cyl(sight,'Side window',42*s,1,k*12,3,.9,m.rim,'x');
    cyl(sight,'Lower window',k*13,-22,16*s,4,2,m.black,'y');
  }
  d.deck=group(body,'VMQ / 52 × 36 isolator stack',0,-23,65);
  d.balls=[];
  for(const y of [0,-13]) box(d.deck,'Carbon plate',0,y,0,66,1.8,50,carbon,.42);
  for(const x of [-26,26])for(const z of [-18,18]){
    let o=mesh(d.deck,'VMQ ball',new T.SphereGeometry(6,24,16),rubber,x,-6.5,z);d.balls.push(o);
    for(const y of [.9,-13.9])cyl(d.deck,'Retainer',x,y,z,3.4,1.6,m.steel)
  }
  for(const [i,a] of arms.entries()){
    let {hinge,frame,sx,sz,engine}=a;
    
    a.alpha=Math.atan2(-sz,sx);a.axis=V(0,.055*sx*sz,1).normalize();
    let cam=a.cam=group(frame,'AR4 / Cam collar');
    cam.rotation.x=-Math.atan2(a.axis.y,a.axis.z);
    cyl(cam,'7075-T6 hinge',0,0,0,9,18,sleeve,'z',44);
    a.pin=cyl(cam,'Pin',0,0,0,3,24,m.black,'z',28);
    for(let z of [-10,10]){
      cyl(cam,'Bearing lip',0,0,z,7.5,2,m.white,'z',30);
      cyl(cam,'Snap ring',0,0,z*1.14,4.5,1,stripe,'z',34);
      screw(cam,0,0,z*1.2,'z',Math.sign(z),2.7)
    }
    a.lever=group(cam,'Cam lever',12,-12,0);
    box(a.lever,'Lobe',7,0,0,14,3,11,stripe,.72);
    box(a.lever,'Tab',15,.7,0,5,4,11,m.black,.66);
    cyl(cam,'Lever trunnion',12,-11,0,2.4,13,sleeve,'z',28);
    box(frame,'Lug',16,0,0,15,12,11,m.white,1);
    a.tube=group(frame,'Carbon tube',24,0,0);
    let skin=cyl(a.tube,'Carbon Ø16',.5,0,0,8,1,carbon,'x',32);
    for(const z of [-7.9,7.9])box(a.tube,'Tracer',.5,0,z,1,1.5,.46,m.grey,0)
    a.end=group(frame,'Tip socket');
    for(let [p,x,dir] of [[frame,24,1],[a.end,-17,-1]]){
      cyl(p,'Aluminium cuff',x,0,0,9.6,18,m.white,'x',36);
      cyl(p,'Grip',x+dir*7.2,0,0,9.75,2.4,stripe,'x',36);
      for(let dx of [-4,1])screw(p,x+dir*dx,9.5,0,'y',1,1.4);
    }
    box(a.end,'Motor shoe',-10,0,0,15,15,18,m.white,1);
    for(let x of [-6,6])line(a.end,'Motor cable',[[-25,-3,x],[-18,-9,x],[-9,-8,x]],1,m.wire,7);
    let block=group(frame,'7075 reaction seat');
    box(block,'Cam stop',12,-7.45,0,16,3.6,17,sleeve,.5);
    a.engine.position.y=1;
  }
  setPose(d,base);
  return d
}
export function setPose(d,s,phase=0,dr=0){
  const {body,g,arms,mount}=d,e=s.explode/100;
  const stage=(first,last)=>clamp((e-first)/(last-first),0,1);
  let take=Math.max(s.battery/100,stage(.08,.48)),lift=Math.max(s.lid/100,stage(0,.36));
  let lower=stage(.22,.84);
  body.rotation.set(s.pitch*D,s.yaw*D,(s.roll+dr)*D,'YZX');
  body.position.set(s.tx,s.ty,s.tz);
  d.battery.position.z=-112*take;d.latch.position.y=22+4*take;
  d.lid.position.y=89*lift;
  d.board.position.y=37*stage(.45,1);
  d.face.position.z=68*stage(.28,.71);
  d.deck.position.y=-23-36*lower;mount.position.set(0,-37-91*lower,65+26*lower);
  for(const ball of d.balls)ball.scale.set(1+(35-s.shore_a)*.005,.94,1+(35-s.shore_a)*.005);
  let q=new T.Quaternion().setFromEuler(new T.Euler(s.gPitch*D,s.gYaw*D,s.gRoll*D,'YZX'));
  if(s.ois)q.premultiply(body.quaternion.clone().invert());
  const rot=new T.Euler().setFromQuaternion(q,'YZX');
  g.yaw.rotation.y=clamp(rot.y,-55*D,55*D);
  g.roll.rotation.z=clamp(rot.z,-7*D,7*D);
  g.pitch.rotation.x=clamp(rot.x,-20*D,20*D);
  g.pitch.scale.z=Math.cbrt(s.camera_g/180);
  for(const [i,a] of arms.entries()){
    const {sx,sz,hand,hinge,prop,bell,blades,engine}=a;
    const fraction=s.arms[i]/100,stow=clamp(fraction/.24,0,1),fold=clamp((fraction-.24)/.76,0,1);
    const r=(50+stage(.35,.88)*67)/Math.SQRT2;
    hinge.position.set(sx*r,-1,sz*r);
    hinge.quaternion.setFromAxisAngle(V(0,1,0),a.alpha).multiply(new T.Quaternion().setFromAxisAngle(a.axis,fold*61*D));
    a.lever.rotation.z=clamp(fraction/.12,0,1)*(-.86);
    a.tube.scale.x=s.arm_mm-40;
    a.end.position.x=engine.position.x=s.arm_mm;
    a.pin.scale.set(s.pin_mm/6,1,s.pin_mm/6);
    bell.position.y=stage(.45,.9)*29;prop.position.y=bell.position.y+stage(.64,1)*43;
    let phase0=[-.47,.19,-.30,.57][i];
    prop.rotation.y=bell.rotation.y=mix(phase0+phase*hand,PI/2,stow);
    for(const [j,blade] of blades.entries()){
      blade.rotation.y=(j?-1:1)*1.32*stow;
      blade.scale.x=(s.prop_in*12.7-4.85)/66.92;
      blade.scale.z=1.13*s.prop_in/9.4
    }
  }
  d.root.updateMatrixWorld(true);
}



