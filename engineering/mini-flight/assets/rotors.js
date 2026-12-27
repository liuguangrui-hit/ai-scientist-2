import * as T from './three.module.js';
import {group,cyl,box,washer,mesh,oct,loft,screw,pi,D,steel,aluminum,graphite} from './parts.js';
const specs=[['FL',-1,true,1,-14],['FR',1,true,-1,-32],['RL',-1,false,-1,8],['RR',1,false,1,-30]];
function blade(cw){
 // Stations carry their own chord and incidence. Mirror pitch and sweep together.
 return loft([[0,2.45],[5,4.3],[14,6.15],[28,6.85],[42,6.4],[56,4.8],[65,3.2],[69,2],[70,.9]].map(([z,r])=>{
 const a=(cw?-1:1)*(13.5-7*z/70)*D,h=.64-.22*z/70;
 return oct(r,h,h*.72).map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a)+(cw?1:-1)*.66*Math.sin(z/27),y*Math.cos(a)+x*Math.sin(a),z])
 }))
}
export function rotors(aircraft){
 const cwGeo=blade(true),ccwGeo=blade(false);
 return specs.map(([id,side,F,spin,twist])=>{
  const length=F?80.5:75.2, mount=F?35:18.3;
  const arm=group(aircraft,id+' Hinge',side*(F?34.8:33.4),0,F?34:-40);
  const boom=group(arm,id+' Arm');
  const h=F?41.5:20.4;
  cyl(boom,'Pivot',0,h-(F?4:6),0,F?6.5:6,F?8:12,aluminum);
  washer(boom,'Collar',0,h+.04,0,3.5,3,.09,0x9ca1ae,28);
  screw(boom,0,h+.09,0,1.55);
  const stations=[[3,6,4.6,F?38.15:14.2],[length*.47,5.35,4,F?35.4:15.4],[length-8,4.45,3.4,F?32:15.2]];
  const points=(z,w,b,c,t)=>oct(w-t,b-t,1.8-.51*t).map(([x,y])=>[x+side*(F?-1:1)*Math.max(0,1.96-.076*z),c+y,z]);
  function tube(t){
   const pos=[],ix=[];
   for(let [z,w,b,c] of stations)pos.push(...points(z,w,b,c,0).flat(),...points(z,w,b,c,t).flat());
   function quad(a,b,c,d){ix.push(a,b,c,a,c,d)}
   for(let i=0;i<8;i++){
    const j=(i+1)%8;
    for(let r=0;r<32;r+=16){
     quad(r+i,r+j,r+j+16,r+i+16);quad(r+i+8,r+i+24,r+j+24,r+j+8);
    }
    quad(i,i+8,j+8,j);quad(32+i,32+j,40+j,40+i);
   }
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g;
  }
  const spar=mesh(boom,'Taper spar',tube(.85),aluminum);
  const braces=[];
  for(let j=0;j<6;j++){
   const z=9+8*j,top=j%2===0,frac=(z-3)/(length-11),h=F?38.15-6.15*frac:14.2+frac;
   const brace=box(boom,'Internal rib',side*(F?-1:1)*Math.max(0,1.96-.076*z),h,z,.54,1,10.65,0x479985);
   brace.rotation.y=(top?1:-1)*.72;
   braces.push({brace,h,base:4.6-1.2*frac,top});
  }
  const mountNode=group(arm,id+' Nacelle',0,mount,length);
  cyl(mountNode,'Flange',0,-3,0,11.3,6,aluminum);
  cyl(mountNode,'Fairing',0,-7.8,0,7,3.6,aluminum,11.3);
  if(F){
   const leg=loft([[0,3.3,6.4,.5],[-15,2.3,4.2,3.1],[-23.4,1.9,3.3,4.4]].map(([y,a,b,z])=>oct(a,b,1.25).map(([x,s])=>[x,y,s+z])),1);
   mesh(mountNode,'Skid',leg,aluminum,0,-9.3,0);
   box(mountNode,'Rubber',0,-33.8,4.5,3.8,2.4,6.7,graphite,.57);
  }else{
   cyl(mountNode,'Skid',0,-12.7,0,3.1,7.6,aluminum,4.6,18);
   cyl(mountNode,'Rubber',0,-17.3,0,2.98,2,graphite,3.23,18);
  }
  const stator=group(mountNode,id+' Stator');
  cyl(stator,'Carrier',0,.52,0,9,1.04,0x5e6673);
  cyl(stator,'Bearing',0,4.6,0,3.22,7.2,steel);
  cyl(stator,'Core',0,8.25,0,1.6,.18,0x9298a2);
  for(let j=0;j<12;j++){
    const a=2*pi*j/12,x=Math.sin(a),z=Math.cos(a);
    const tooth=box(stator,'Lamination',x*5.79,4.76,z*5.79,1.76,6.98,4.8,0xc0c5d1,.23);
    tooth.rotation.y=a;
    const coil=box(stator,'Winding',x*5.94,4.82,z*5.94,2.44,7.25,3.13,j%2?0xe79659:0xe08a4a,.33);
    coil.rotation.y=a;
    box(stator,'Shoe',x*8.1,4.7,z*8.1,3.47,7.15,.84,steel,.2).rotation.y=a;
  }
  const bell=group(mountNode,id+' Rotor bell',0,4.9,0);
  const drum=group(bell,id+' Outrunner');
  washer(drum,'Wall',0,.3,0,10.6,9.96,8.1,0x676975);
  cyl(drum,'Crown',0,4.37,0,10.6,1.06,0x8a8d99);
  cyl(drum,'Back iron',0,3.76,0,9.6,.17,0x353b50);
  cyl(drum,'Bushing',0,3.63,0,2.2,.38,steel);
  for(let j=0;j<14;j++){
   const a=j*pi/7;
   washer(drum,j%2?'Pole N':'Pole S',0,.04,0,9.95,8.99,7.32,j%2?0xd8634a:0x4479c3,8,.419).rotation.y=a
  }
  for(let j=0;j<6;j++)washer(drum,'Vent',0,4.94,0,9.17,6.86,.12,0x4d505e,8,.53).rotation.y=j*pi/3;
  const hub=group(mountNode,id+' Propeller',0,9.8,0);
  cyl(hub,'Boss',0,2.22,0,6.38,4.44,0x797c88);
  washer(hub,'Hub ring',0,4.49,0,2.29,2.09,.1,0x969aa8,24);
  const blades=[];
  for(let j=0;j<2;j++){
   const pivot=group(hub,id+' Blade '+(j+1),0,2.22,j?-5:5);
   mesh(pivot,'Airfoil',spin<0?cwGeo:ccwGeo,0x515c65);blades.push(pivot);
   screw(hub,0,4.56,j?-5:5,1.12)
  }
  return {id,arm,boom,bell,drum,hub,blades,side,F,spin,twist,stator,mountNode,spar,tube,braces,length,open:side*(F?61.8:115.2),closed:side*(F?174.8:11.2)}
 })
}
