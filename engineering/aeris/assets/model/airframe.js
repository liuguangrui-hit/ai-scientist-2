import * as T from '../vendor/three.module.js?v=1.1.0';
import {PI,box,cyl,axial,wire,rim,mat,mesh,group,fillet} from './parts.js?v=1.1.0';

const shell=mat('Satin grey • magnesium',0x7d8084,.33,.56),
 door=mat('Pearl grey • battery hatch',0x868b8b,.26,.55),
 lower=mat('Graphite • lower hull',0x494c4f,.27,.5),
 seam=mat('Perimeter gasket',0x232528,.06,.66),
 black=mat('Graphite • anodised',0x303336,.49,.38),
 rubber=mat('Rubber • isolation',0x27282a,.03,.78),
 silver=mat('Brushed titanium',0x9b9fa4,.67,.31),
 nickel=mat('Polished nickel',0xb8bcbf,.8,.24),
 glass=mat('Smoke • optical window',0x1e272c,.42,.19),
 ink=mat('Ceramic white • inlay',0xfafafa,.04,.38),
 pcb=mat('Solder mask • pine',0x236347,.12,.52),
 trace=mat('Copper • under resist',0x337558,.29,.53),
 pin=mat('Gold • plated contacts',0xe8b355,.58,.33);
ink.emissive.setHex(0x282828);
// Continuous outer lid with an open underside. The flat bottom patch is replaced
// by four returns and a ceiling. The battery and boards sit in this recess.
function canopy(){
 const g=fillet(100,21,160,8.1,12),p=g.attributes.position,n=g.attributes.normal,i=g.index.array,I=[];
 for(let a=0;a<i.length;a+=3){
  if([i[a],i[a+1],i[a+2]].every(v=>p.getY(v)<-10.4999))continue;
  I.push(i[a],i[a+1],i[a+2]);
 }
 g.setIndex(I);
 const a=g.toNonIndexed(),ps=[...a.attributes.position.array],ns=[...a.attributes.normal.array];
 const ring=(x,y,z)=>[[-x,y,-z],[x,y,-z],[x,y,z],[-x,y,z]],A=ring(41.9,-10.5,71.9),B=ring(39,-10.5,69),C=ring(39,8.4,69);
 function quad(a,b,c,d){
  const n=new T.Triangle(...[a,b,c].map(q=>new T.Vector3(...q))).getNormal(new T.Vector3()).toArray();
  for(const v of [a,b,c,a,c,d]){ps.push(...v);ns.push(...n)}
 }
 for(let k=0;k<4;k++){const j=(k+1)%4;quad(A[k],A[j],B[j],B[k]);quad(B[k],B[j],C[j],C[k])}
 quad(...C);
 const out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(ps,3));out.setAttribute('normal',new T.Float32BufferAttribute(ns,3));return out;
}
function logo(parent){
 const shapes=[];
 const D=new T.Shape();D.moveTo(0,0);D.lineTo(11.4,0);D.bezierCurveTo(22.3,0,22.3,15,11.4,15);D.lineTo(0,15);D.closePath();
 const cut=new T.Path();cut.moveTo(6.9,3.7);cut.lineTo(6.9,11.3);cut.lineTo(10,11.3);cut.bezierCurveTo(15.3,11.3,15.3,3.7,10,3.7);cut.closePath();D.holes.push(cut);
 const J=new T.Shape();J.moveTo(32,15);J.lineTo(39,15);J.lineTo(39,5.9);J.bezierCurveTo(39,-2.5,20,-2.1,20,5.5);J.lineTo(26.9,5.5);J.bezierCurveTo(26.9,3,32,3.2,32,5.4);J.closePath();
 const I=new T.Shape();I.moveTo(42.5,0);I.lineTo(49.7,0);I.lineTo(49.7,15);I.lineTo(42.5,15);I.closePath();
 const geo=new T.ExtrudeGeometry([D,J,I],{depth:.15,bevelEnabled:false,curveSegments:15});
 geo.rotateX(-PI/2);geo.scale(1.09,1,1.02);mesh(parent,'DJI • raised lettering',geo,ink,-27.1,21.987,39.5);
}
function top(body){
 mesh(body,'Upper fairing • hollow',canopy(),shell,0,11.5,0);
 box(body,'Flush hatch',70.8,.98,83,.46,door,0,22.19,-26.3);
 box(body,'Latch • surround',18,1.32,5.6,.58,lower,0,23,-64.7);
 box(body,'Latch • recess',13,1.1,3,.39,black,0,23.51,-64.7);
 for(let i=-4;i<=4;i++)box(body,'Latch knurl',.35,.27,2.26,.08,lower,i*1.19,24.1,-64.7);
 logo(body);
 for(const s of [-1,1]){
  for(const z of [-65,60]){
   cyl(body,'Recessed cover screw',1.28,1.28,.16,shell,s*37.8,22.021,z,24);
   box(body,'Slotted head',2.18,.16,.54,.075,black,s*37.8,22.113,z)
  }
  const x=s*31.2;
  box(body,'Vision pod',19.3,11.8,9.6,3.2,lower,x,8.1,78.3);
  axial(body,'Stereo housing',6.48,2.55,black,x,8.1,82.9);
  const optic=axial(body,'IR window • recessed',5.38,.58,glass.clone(),x,8.1,84.29);optic.userData.sensor=s;
  rim(body,'Polished edge',5.97,.46,lower,x,8.1,84.08);
  rim(body,'Window gasket',5.29,.2,seam,x,8.1,84.6);
 }
}
function base(body){
 box(body,'Lower chassis',96.5,26,156,7.7,lower,0,-14,0);
 box(body,'Damping pad',86,.98,144,.48,seam,0,-.55,0);
 for(const s of [-1,1]){
  box(body,'Gasket • end return',81,1.4,3.6,.66,seam,0,.41,s*70.55);
  box(body,'Sealing strip',3.9,1.55,139,.7,seam,s*40.7,.29,0);
  const foot=group(body,'Aft skid',s*31,0,-57);
  box(foot,'Heel mount',12,3.4,13,1.6,lower,0,-26.4,0);
  box(foot,'Rear leg',6.5,19.5,7.8,1.6,lower,0,-37.05,0);
  box(foot,'Elastomer foot',9.3,2.8,11.3,1.21,rubber,0,-47.6,0);
  for(let i=0;i<6;i++){
   const z=-57+i*6.85;
   box(body,'Exhaust bezel',.78,6.1,3.8,.38,black,s*48.22,-13.1,z);
   box(body,'Louvre aperture',.37,5.4,2.76,.17,seam,s*48.55,-13.1,z)
  }
  for(const z of [60,-65]){
   cyl(body,'Assembly boss',2.2,2.2,.6,black,s*34,-27,z,32);
   box(body,'Slotted head',2.55,.37,.53,.16,seam,s*34,-27.28,z)
  }
 }
 box(body,'Rear I/O',27,8,1.75,.84,black,0,-13.4,-78);
 box(body,'Data port',10,3.7,.6,.29,silver,0,-13.4,-79);
 box(body,'Port insert',8.87,2.56,.55,.26,seam,0,-13.4,-79.23);
 box(body,'Keel • tracking insert',39,.86,27,.41,black,0,-27.02,25);
 for(const x of [-10,10]){cyl(body,'Downward optical sensor',5.5,5.5,.9,seam,x,-27.81,25);cyl(body,'Ground window',4.6,4.6,.5,glass,x,-28.45,25)}
}
function electronics(board,battery,gps){
 box(board,'Main PCB',61,1.56,58,.64,pcb);
 box(board,'RF shield • lip',27,1.65,27,.74,nickel,-10,1.63,-3);
 box(board,'Shield can',25.4,2.4,25.4,1.11,silver,-10,3.1,-3);
 for(let i=0;i<2;i++){
  const z=[13,-17][i],x=[18,14][i],r=i?10.7:13;
  box(board,i?'IMU':'Flight MCU',r,2.25,r,.6,black,x,2,z);
  cyl(board,'Pin 1',.44,.44,.14,lower,x-3.5,3.15,z-3.5,12);
  for(let k=0;k<7;k++)for(const s of [-1,1])box(board,'IC lead',1.6,.28,.55,.08,silver,x+s*(r/2+.52),1.05,z+(k-3)*1.16);
 }
 for(let i=0;i<6;i++){
  const x=-24+i*9.4;
  box(board,'Gold edge contact',2.55,1.4,4.05,.34,pin,x,1.48,24.8);
  wire(board,'Signal trace',[[x,.8,24],[x,.8,20],[x-4,.8,16],[x-4,.8,10]],.205,trace)
 }
 for(let i=0;i<3;i++)box(board,'Board connector',4.4,4.8,2.9,.36,silver,-25+8*i,3.2,-26);
 for(let i=0;i<4;i++){
  const x=27*(i%2?1:-1),z=26*(i<2?1:-1);
  cyl(board,'Mounting pad',1.46,1.46,.16,pin,x,.84,z,24);cyl(board,'Plated via',.79,.79,.18,black,x,.89,z,20);
 }
 for(let i=0;i<18;i++){
  const x=i<9?5:-26,z=-17+i%9*4;
  box(board,'MLCC',1.45,.63,.86,.16,i%2?pin:silver,x,1.09,z);
 }
 for(const [x,z,dx] of [[-24,-20,41],[-23,-18,35],[4,0,23],[4,-3,18],[-15,16,19],[-16,-22,36]])box(board,'Power bus',dx,.15,.44,.05,trace,x+dx*.5,.8,z);
 box(battery,'Li-ion pack',58,15.6,58,2.9,door);
 box(battery,'Cell cover',51,.69,51,.27,shell,0,7.94,0);
 for(const s of [-1,1]){box(battery,'Battery socket',.95,8.8,23,.39,black,s*28.9,0,0);box(battery,'Terminal well',.55,6.8,20,.21,seam,s*29.22,0,0)}
 box(battery,'Moulded handle',30,1.38,3,.57,lower,0,8.46,-22);
 box(gps,'Receiver PCB',30,1.35,18,.49,pcb);
 box(gps,'Ceramic patch antenna',20,2.01,14,.55,door,0,1.61,0);
 for(const s of [-1,1])cyl(gps,'Antenna pad',1.2,1.2,.18,pin,s*12,.75,0,20);
 wire(gps,'Coaxial pigtail',[[8,0,6],[9,-2,10],[7,-4,13],[-2,-5,14],[-4,-6,15]],.56,rubber);
}
export function buildFrame(root,part){
 const lid=part(root,'Upper shell'),pan=part(root,'Lower shell'),main=part(root,'Flight controller'),bat=part(root,'Battery'),gps=part(root,'GPS module');
 top(lid);base(pan);electronics(main,bat,gps);
 return {lid,pan,main,bat,gps,update(e){
  lid.position.y=103*e;
  pan.position.y=-49*e;
  main.position.set(-8*e,1.15-1*e,35+5*e);
  bat.position.set(25*e,8.9+53*e,-36-27*e);
  gps.position.set(19*e,14.8+70*e,6-52*e);
 }}
}

