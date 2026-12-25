import * as T from '../vendor/three.module.js?v=1.1.0';
import {PI,box,cyl,axial,wire,rim,mat,mesh,group} from './parts.js?v=1.1.0';

export function buildGimbal(root,part){
 const cam=part(root,'Gimbal camera',0,-12.7,84);
 const casing=mat('Gimbal • satin graphite',0x44484a,.24,.52),
 plate=mat('Gimbal • upper plate',0x686b6e,.28,.43),
 rubber=mat('Vibration isolation',0x2d2c30,.01,.82),
 silver=mat('Bearing race',0x9d9fa2,.6,.32),
 bezel=mat('Anodised lens barrel',0x28292b,.52,.36),
 ring=mat('Optical ring',0x636469,.73,.22),
 blue=mat('Coated glass',0x111821,.42,.115),
 iris=mat('Aperture stop',0x090c10,.22,.3),
 highlight=mat('Optical coating • crescent',0x6c7b8c,.58,.24);
 box(cam,'Vibration plate',28.6,3.25,15,1.61,plate,0,0,0);
 for(const x of [-10.7,10.7])for(const z of [-4.95,4.95]){
  mesh(cam,'Damper',new T.SphereGeometry(2.5,24,16),rubber,x,1.42,z);
  cyl(cam,'Isolation stud',1.52,1.5,3,rubber,x,-1.8,z);
 }
 const yaw=group(cam,'Yaw servo',0,-1.6,1);
 cyl(yaw,'Yaw bearing',7.9,7.85,3.8,bezel,0,-1.96,-1);
 cyl(yaw,'Race',7.6,7.6,.72,ring,0,-3.12,-1);
 const roll=group(yaw,'Roll servo',0,-4.2,.3);
 box(roll,'Roll bracket',12,13,9,2.45,bezel,0,-5.5,1.2);
 axial(roll,'Roll bearing',6.35,5,bezel,0,-10,2);
 const pitch=group(roll,'Stabilized lens',0,-10,17.4);
 box(pitch,'Camera housing',34.1,26.8,28,4.65,casing);
 box(pitch,'Faceplate',28.85,19.1,2.18,.92,bezel,0,.12,13.85);
 box(pitch,'Front lip',27.9,18.62,.6,.29,casing,0,0,14.82);
 const motor=group(pitch,'Pitch motor',-16.2,0,1.6);
 motor.rotation.z=Math.PI/2;
 cyl(motor,'Drive bell',5.72,5.83,3.96,bezel,0,1,0,64);
 cyl(motor,'Servo cap',4.86,5.2,.6,ring,0,3.1,0,64);
 cyl(motor,'Pitch axle',2.2,2.2,.46,bezel,0,3.6,0,48);
 axial(pitch,'Objective base',11.49,5.69,bezel,0,0,16.55,84);
 axial(pitch,'Focus collar',10.84,3.18,bezel,0,0,20.05,84);
 for(let i=0;i<3;i++)rim(pitch,'Focus ridge',10.82,.21,i===2?ring:bezel,0,0,18.97+i*1.03);
 axial(pitch,'Lens seat',10.29,.95,iris,0,0,21.53,80);
 rim(pitch,'Retaining ring',9.59,.4,ring,0,0,22);
 axial(pitch,'Inner optical element',9.1,.77,blue,0,0,21.93,96);
 rim(pitch,'Inner ring',8.59,.179,ring,0,0,22.34);
 axial(pitch,'Iris • bevel',4.67,.21,iris,0,0,22.32,80);
 axial(pitch,'Aperture',4.34,.125,mat('Lens • aperture centre',0x303239,.32,.28),0,0,22.48,80);
 const arc=new T.RingGeometry(6.85,7.66,48,1,PI*.245,PI*.51);
 mesh(pitch,'Lens reflection',arc,highlight,0,0,22.37);
 // Solve intrinsic YZX gimbal angles against the parent attitude. The pivots
 // rotate in yaw / roll / pitch order, with translations following their mounts.
 const q=new T.Quaternion(),angles=new T.Euler(0,0,0,'YZX');
 function update(e){
  cam.position.set(0,-12.7-60*e,84+76*e);
  angles.setFromQuaternion(q.copy(root.quaternion).invert(),'YZX');
  yaw.rotation.y=angles.y;roll.rotation.z=angles.z;pitch.rotation.x=angles.x;
 }
 return {cam,yaw,roll,pitch,update};
}

