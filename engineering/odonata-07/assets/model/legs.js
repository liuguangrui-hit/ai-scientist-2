import {T,M,PI,TAU,Z,V,v,mix,sum,polar,group,mesh,bar,ball,box,ring,washer,wire,screw} from './kit.js';
export function addLegs(root){
 for(const s of [-1,1])for(let k=0;k<3;k++){
  const L=(s<0?'L':'R')+(k+1),sign=1-k;
  const leg=group(root,'D03_Leg_'+L,[0,0,0],[s*1.15,-1.1,sign*.88],'leg');
  const hip=[[s*.38,-.69,.89],[s*.56,-.676,-.15],[s*.456,-.569,-1.029]][k],
    knee=[[s*.59,-.95,1.457],[s*.95,-1.438,.18],[s*.898,-1.384,-1.51]][k],
    ankle=[[s*.802,-2.695,1.93],[s*1.239,-2.632,-1.288],[s*1.229,-2.44,-2.764]][k];
  const dir=v(ankle).sub(v(knee)).normalize(),foot=v(ankle).addScaledVector(dir,.416).toArray();
  const j=(p,c,r,tag,isServo=true)=>{
   const x=(t)=>sum(c,[s*t,0,0]);ball(p,tag+' knuckle',c,r,M.frame,20);
   bar(p,tag,x(-r*.69),x(r*.77),r*.872,M.graphite,r*.872,28);
   bar(p,'Bearing inset',x(r*.76),x(r*.893),r*.743,M.frame);
   ring(p,'Hub seal',x(r*.88),r*.638,.0178*(r/.138),isServo?M.green:M.rub,[s,0,0],26);
   const pin=group(p,'Axle_'+L+'_'+tag,x(r*.89),[s*(.365+.072*k),-.09*k,.12*sign]);
   screw(pin,tag,[0,0,0],[s,0,0],r*.244);
   bar(pin,'Axle pin',[-s*r*.95,0,0],[0,0,0],r*.129,M.silver,r*.129,12)
  };
  const upper=group(leg,'Femur_'+L,[0,0,0],[0,.16,.07*sign]);
  j(upper,hip,.153,'Servo A');
  bar(upper,'Actuator',hip,knee,.099,M.frame,.09);
  for(const t of [.3,.65])bar(upper,'Lock band',mix(hip,knee,t-.04),mix(hip,knee,t+.04),.113,M.rub);
  bar(upper,'Servo can',mix(hip,knee,.34),mix(hip,knee,.63),.115,M.graphite);
  bar(upper,'Auxiliary piston',sum(mix(hip,knee,.23),[s*.091,0,0]),sum(mix(hip,knee,.75),[s*.091,0,0]),.023,M.silver);
  const hub=group(leg,'Knee_'+L,[0,0,0],[s*.26,-.112,0]);j(hub,knee,.157,'Servo B');
  const shin=group(leg,'Shin_'+L,[0,0,0],[s*.31,-.6,-.17]);
  bar(shin,'Tibia core',knee,ankle,.055,M.frame,.046);
  bar(shin,'Shoulder ferrule',mix(knee,ankle,.078),mix(knee,ankle,.17),.081,M.graphite,.063);
  bar(shin,'Ceramic spar',mix(knee,ankle,.12),mix(knee,ankle,.88),.082,M.white,.065);
  bar(shin,'Spar tip',mix(knee,ankle,.88),mix(knee,ankle,.928),.065,M.white,.044);
  const tangent=V(1,0,0).cross(dir).normalize();
  for(const f of [1,-1]){
   const o=tangent.clone().multiplyScalar(f*.077);o.x=s*.038;
   bar(shin,'Service line',v(mix(knee,ankle,f===1?.16:.26)).add(o),v(mix(knee,ankle,f===1?.83:.76)).add(o),.013,M.frame,.013,10)
  }
  const tarsus=group(leg,'Ankle_'+L,[0,0,0],[s*.32,-1.05,-.17]);j(tarsus,ankle,.114,'Ankle');
  bar(tarsus,'Roller fork',ankle,foot,.042,M.frame);
  bar(tarsus,'Yoke',mix(ankle,foot,.33),mix(ankle,foot,.68),.063,M.graphite,.057);
  const roller=group(leg,'Grip_'+L,[0,0,0],[s*.34,-1.49,-.17]);j(roller,foot,.112,'Grip roller',false);
  ring(roller,'Traction tyre',foot,.086,.039,M.rub,[1,0,0],24);
  const toe=v(foot).addScaledVector(dir,.097);
  wire(roller,'Claw',[toe,sum(toe,[0,-.072,.014]),sum(toe,[0,-.12,.073])],.02,M.frame,10);
 }
}
