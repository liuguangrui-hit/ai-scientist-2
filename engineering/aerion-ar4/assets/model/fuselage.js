import {X,m,box,group,cyl,line,section,screw,gear} from './parts.js';
const signs=[-1,1];
// A continuous bevelled frame, two removable cheeks and a tapered forward deck.
function shell(h){
 let cabin=group(h,'01 — Central keel');
 section(cabin,'Magnesium spine',[[-36,-12],[-26,-21],[26,-21],[36,-12],[36,10],[24,11],[-24,11],[-36,10]],123,m.seam,0,0,21,.54);
 box(cabin,'PCB well',0,11,8,51,4.5,89,m.black,.55);
 box(cabin,'Gimbal dock',0,-21.4,69,27,3.1,21,m.black,.7);
 box(cabin,'Lower skid',0,-21,20,50,2.4,118,m.warm,.7);
 for(let i of signs){
  let cheek=group(cabin,'Side cover '+i);
  for(let [z,d] of [[-28,26],[35,19],[54,16],[70,14]]){
   let y=z>60?-1:0;
   let mat=z<50?m.white:m.white;
   box(cheek,'Shoulder facet',i*31.4,y+16.22,z,15.1,2.1,d,mat,.55).rotation.z=-i*.66;
   box(cheek,'Lower facet',i*31.6,-16,z,15.2,2.5,d,m.warm,.5).rotation.z=i*.7;
   if(z>48)box(cheek,'Bumper',i*37.1,y,z,2.6,21.6,d,mat,.55);
   for(let dz of [-1,1])screw(cheek,i*32,16.7+y,z===35&&dz<0?36:z+dz*(d/2-2),'y',1,.9).rotation.z=-i*.66;
  }
  box(cheek,'Side wall',i*36,0,3,2,22,77,m.black,.3);
  box(cheek,'ESC housing',i*37.6,-.3,5,3.1,21,36,m.grey,.4);
  for(let j=0;j<17;j++)box(cheek,'Cooling vane',i*39.7,-.4,-11+2*j,2.7,19.7,.78,m.steel,.1);
  for(let k=0;k<2;k++)line(cheek,'Main bus',[[i*34,-11,-30],[i*38,-12.9-1.75*k,-12],[i*39,-13.5-1.75*k,12],[i*35,-11,34]],.94,k?m.seam:m.wire);
  for(let z of [-31,37]){gear(cheek,38*i,4,z,6.8,18,'x',i);gear(cheek,38*i,-5,z+3.5,3.8,12,'x',i,m.steel)}
  box(cheek,'Battery runner',i*26,-16,-58,2,3,38,m.alu);
  for(let z of [-25,7,50])screw(cheek,i*20,-22.2,z,'y',-1,1.4)
 }
 for(let i=0;i<12;i++)box(cabin,'Belly outlet',0,-22.32,-27+i*4.2,34,.5,1.45,m.seam,.15);
 box(cabin,'Fore deck',0,20.3,60.8,48.6,2.5,15.7,m.white,.58).rotation.x=.085;
 box(cabin,'Crown',0,16.7,75,48,2.55,13.2,m.white,.55).rotation.x=.41;
 box(cabin,'Nose underside',0,-19.8,74,49,3.9,16,m.warm,.65).rotation.x=-.23;
 for(let z of [62,74])screw(cabin,0,z===62?21.55:18.5,z,'y',1,1);
 section(cabin,'Face gasket',[[-32,-5],[-21,-13],[21,-13],[32,-5],[32,3],[22,11],[-22,11],[-32,3]],4.5,m.black,0,0,81,.45);
 for(let i of signs){
  const wing=[[24,12],[34.5,3],[34.5,-7],[25,-15],[37,-10],[37,8],[25,17]].map(([x,y])=>[i*x,y]);
  section(cabin,'Nose bevel',wing,6.8,m.white,0,0,80,.38);
  for(let y of [-5,4])screw(cabin,35*i,y,83.5,'z',1,.87);
 }
 section(cabin,'Chin fairing',[[-33,-13],[-25,-20],[25,-20],[33,-13]],5,m.warm,0,0,81,.55);
 for(let i of signs){
  box(cabin,'Lateral spar',i*27,11,10,9,4.1,84,m.black,.48);
  box(cabin,'Cell cradle',i*29,-3,-52,4.6,25,28,m.warm,.5);
  box(cabin,'Cell foot',i*16,-19.8,-52,25,3,28,m.white,.35);
  box(cabin,'Wing root',i*36.5,-1,35,6,15,14,m.grey,.52);
  box(cabin,'Wing root',i*36.5,-1,-35,6,15,14,m.grey,.52);
 }
 let face=group(h,'02 — Three-piece faceplate');
 for(let y of [-6,1])box(face,'Isolation channel',0,y,84.5,62,2.25,1.7,m.seam,.21);
 for(let side of signs){
  box(cabin,'Quarter fairing',side*30.5,-14.82,75.54,15,2.7,16,m.white,.57).rotation.z=side*.71;
  box(cabin,'Edge reveal',side*24,16.65,74.9,.6,1.8,12.8,m.grey,.13).rotation.x=.41;
  box(cabin,'Crown strip',side*24.6,19.7,60.5,.55,1.64,15.8,m.steel,.1).rotation.x=.08;
  for(let z of [52.9,68.1,77.6])box(cabin,'Shoulder reveal',side*31.3,15.9,z,15.15,1.35,.78,m.steel,.12).rotation.z=-side*.66;
  box(cabin,'Battery guide cheek',side*30.3,12.87,-52.5,7.8,3.4,26.6,m.white,.6).rotation.z=-side*.55;
  for(let z of [-62,-44])screw(cabin,side*31.2,12.8,z,'x',side,1.1);
 }
 box(cabin,'Crown lip',0,12,80.7,47.3,3.2,5.9,m.white,.6);
 for(let i of signs){
  box(cabin,'Shoulder seal',i*31.4,15,47,15.2,1.5,43,m.grey,.2).rotation.z=-i*.66;
  box(cabin,'Bumper seam',i*38.33,-.3,62, .54,20.5,.78,m.steel,.11);
  box(cabin,'Servo seat',i*38.8,-3,-35,7.1,22,12.7,m.grey,.4);
 }
 box(cabin,'Crown seam',0,19,68.1,48.5,1.26,1,m.steel,.11);
 for(let [name,a] of [['Upper shield',[[-33,2.4],[-23,12],[23,12],[33,2.4]]],['Centre bar',[[-33,-4.7],[33,-4.7],[33,-.3],[-33,-.3]]],['Chin',[[-32,-7],[32,-7],[23,-15],[-23,-15]]]])
  section(face,name,a,3.6,m.white,0,0,85.4,.43);
 for(let i of signs){
  let eye=group(face,'Diagonal beacon',i*25.8,6,87.5);eye.rotation.z=-i*.69;
  box(eye,'Seal',0,0,.52,15.8,4.2,2.4,m.black,.92);
  box(eye,'Amber diffuser',0,0,1.87,13,2.65,1.13,m.orange,.47);
  box(eye,'LED',0,0,2.48,11.45,.88,.34,m.light,.12);
  screw(face,i*7.6,9.3,87.3,'z',1,.95);
 }
 box(face,'Under-nose sensor',0,-12,87.3,21,3.1,1.7,m.black,.65);
 return face
}
function avionics(h){
 const b=group(h,'03 — Flight controller');
 box(b,'PCB',0,14.1,9,48.4,1.6,85,m.board,.47);
 for(let x of [-22,22])for(let i=0;i<24;i++){
  let z=-29+i*3.24;box(b,'Edge contact',x,14.94,z,1.7,.14,.8,m.gold,0);
 }
 for(let i=0;i<13;i++){
  let x=(i-6)*1.53;box(b,'Heat sink · fin '+(i+1),x,18,39,.77,4.95,16.4,m.steel,.11)
 }
 box(b,'Thermal spreader',0,15.66,39,20.5,1.4,17.5,m.alu,.24);
 for(let [x,z,w,d] of [[-6,12,9,12],[8,14,6,7],[-3,-4,6,5],[13,-8,5,9],[-13,25,5,4],[12,-24,4,7]]){
  box(b,'Processor',x,15.78,z,w,1.75,d,m.chip,.32);
  for(let i of signs)for(let j=0;j<6;j++)box(b,'Pin',x+i*(w/2+.52),15.3,z+d*(j-2.5)/7,1.3,.35,.36,m.alu,0)
 }
 for(let j=0;j<38;j++){
  let x=Math.sin(j*6.93)*18,z=-10+(j*17%40);
  if(Math.abs(x)>12||Math.abs(z-4)<3)box(b,'SMD',x,15.36,z,1.1,.92,1.7,j%3?m.alu:m.gold,.13)
 }
 for(let i of signs){
  for(let k=0;k<2;k++){
   let x=i*(18.7-2.2*k);
   line(b,'Signal loom',[[x,14,-32],[x,17.1,-25],[x*.55,18,-14],[x,17,0],[x*.77,18.2,15],[x,16,36],[x,14,48]],.81,k?m.black:m.wire,26);
   line(b,'Shunt',[[i*3,15,7+10*k],[i*11,17.9,6+10*k],[i*22,16.8,14+10*k],[i*27,10,17+10*k]],.63,k?m.wire:m.seam)
  }
  for(let z of [-30,47])screw(b,i*20,15,z)
 }
 cyl(b,'GPS post',0,16.2,-18,9,2.45,m.alu);cyl(b,'Ceramic GPS',0,18.5,-18,11.4,2.4,m.white,'y',48);
 cyl(b,'GPS trim',0,19.85,-18,11.58,.8,m.orange,'y',48);cyl(b,'Antenna',0,20.37,-18,10.35,.38,m.white,'y',48);
 cyl(b,'Feed',0,20.6,-18,.92,.2,m.seam);
 let lid=group(h,'04 — Three-face glass canopy');
 box(lid,'Glazing',0,22.1,8,49.4,1.12,87,m.glass,.16);
 for(let i of signs){
  box(lid,'Side window',i*31,16.6,10,16.7,1.05,48,m.glass,.17).rotation.z=-i*.67;
  for(let z of [-14,34])box(lid,'Ground edge',31*i,16.6,z,16.7,1.17,.58,m.rim,.11).rotation.z=-i*.67;
  box(lid,'Lower edge',37.6*i,11.43,10,.74,.8,48,m.rim,.14);
  box(lid,'Long edge',24.6*i,22.1,8,.69,1.2,87,m.rim,.14);
  box(lid,'End edge',0,22.1,8+i*43.5,49.4,1.2,.69,m.rim,.14);
  for(let z of [-32,48]){
   cyl(lid,'Spacer',i*22,20.86,z,.91,2.3,m.steel);
   screw(lid,i*22,22.72,z,'y',1,1.12)
  }
 }
 return lid
}
function pack(h){
 let b=group(h,'05 — Removable Li-ion pack');
 section(b,'Cartridge',[[-24,13],[-20,18],[20,18],[24,13],[24,-14],[20,-18],[-20,-18],[-24,-14]],46,m.black,0,0,-68,.63);
 for(let i of signs){
  box(b,'Steel guide',i*22,16,-66,2,1.8,49,m.alu);
  box(b,'Heel',i*20,-18.2,-67,5.4,2.8,53,m.warm);
  for(let j=0;j<12;j++)box(b,'Case rib',i*24.7,0,-87+j*3.83,1,25,1.42,m.grey,.25);
 }
 for(let z of [-93,-43]){section(b,'End frame',[[-27,13],[-21,20],[21,20],[27,13],[27,-13],[21,-20],[-21,-20],[-27,-13]],5,m.white,0,0,z,.7);
 for(let i of signs)for(let j of signs)screw(b,i*21,13*j,z+(z===-93?-2.56:2.56),'z',z===-93?-1:1)}
 box(b,'Access cover',0,0,-96.5,16.7,16.7,2.8,m.seam,1.3);
 box(b,'Track',0,18.85,-83,26,3,11,m.alu,.7);
 let latch=group(b,'Release lever',0,22,-84);
 box(latch,'Catch',0,0,0,22,4.2,12.3,m.orange,.86);
 for(let i of [-1,0,1])box(latch,'Grip',0,2.12,2.65*i,16,.33,1.1,m.seam,.1);
 return {battery:b,latch}
}
export function fuselage(p){return {face:shell(p),lid:avionics(p),...pack(p)}}



