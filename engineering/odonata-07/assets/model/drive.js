import {T,M,PI,TAU,Z,V,v,mix,sum,polar,group,mesh,bar,ball,box,ring,washer,wire,screw,spur} from './kit.js';
export function addDrive(root){
 const p=group(root,'D04_Thorax',[0,0,0],null,'drive');
 bar(p,'Aft spine',[0,0,-1.6],[0,0,-.549],.224,M.frame,.198,40);
 bar(p,'Forward spine',[0,0,-.307],[0,0,1.25],.198,M.frame,.216,40);
 for(const [i,z] of [-1.25,-.915,.515,.838,.995].entries()){
  const r=[.74,.794,.828,.862,.737][i],s=group(p,'Bulkhead_'+i,[0,0,z],[0,0,[-.41,-.13,.15,.42,.73][i]]);
  washer(s,'Isolator',[0,0,0],r,r-.164,.118,M.frame);
  ring(s,'Lip',[0,0,.053],r-.036,.025,i===2?M.green:M.graphite);
  for(let a=0;a<6;a++){
   const u=a*TAU/6;bar(s,'Radial truss',polar(.174,u,0),polar(r-.09,u,0),.062,M.graphite,.047,12);
   const bolt=group(s,'Flange_bolt_'+i+'_'+a,polar(r-.085,u,.063),polar(1.1+.22*((i+3*a)%5),u+.13*i,.35*(i-1.5)+.18*a));
   screw(bolt,'Hex socket',[0,0,.012],[0,0,1],.041);
   bar(bolt,'Thread',[0,0,-.079],[0,0,.011],.019,M.steel,.019,10);
   const pad=group(s,'Shim_'+i+'_'+a,polar(r-.085,u,.063),polar(.68+.148*((i+a)%4),u,.165*(a-1)));
   ring(pad,'Spring washer',[0,0,.004],.039,.009,M.graphite,[0,0,1],20);
   if(i===3){
    const tab=group(s,'Index_'+a,[0,0,0],polar(1.3+.258*(a%3),u,.3));
    washer(tab,'Index strip',[0,0,0],r+.029,r-.023,.183,M.green,[0,0,1],u-.141,.282)
   }
  }
 }
 bar(p,'Neck bellows',[0,0,.57],[0,0,1.289],.694,M.rub,.708,48);
 for(let i=0;i<5;i++)ring(p,'Bellows rib',[0,0,.678+i*.102],.7,.036,M.graphite);
 for(let i=0;i<28;i++){
  const a=i*TAU/28;box(p,'Tooth lock',polar(.749,a,1.034),[.07,.078,.076],i%2?M.steel:M.graphite,[0,0,a])
 }
 const gears=[[24,0,0],[16,.54,0],[14,-.513,0]];
 for(const [i,[count,x,y]] of gears.entries()){
  const g=group(p,'Gear_carrier_'+i,[x,y,-.432],[Math.sign(x)*1.05,i===0?1.56:-.89,i*.36-.49]);
  const r=count*.0135;const o=spur(g,'Spur gear '+count+'T',[0,0,0],count,.027,.084);
  if(i)o.rotation.z=PI/count;o.userData.gear=count;
  bar(g,'Arbor',[0,0,-.42],[0,0,.51],r*.183,M.silver);
  for(const s of [-1,1]){
   washer(g,'Hub',[0,0,s*.064],r*.32,r*.175,.045,M.green);
   screw(g,'Stop',[0,0,s*.086],[0,0,s],.037)
  }
 }
 for(let i=0;i<11;i++){
  const a=(i+.5)*TAU/11,r=.557,phase=a*2;
  const pod=group(p,'Piston_'+String(i+1).padStart(2,'0'),polar(r,a,0),polar(.62+(i%3)*.25,a,(i%2?-.18:.19)));
  bar(pod,'Barrel',[0,0,-.273],[0,0,.064],.091,M.graphite,.091,20);
  for(const z of [-.25,-.04,.041])ring(pod,'Seal',[0,0,z],.091,.012,M.rub,[0,0,1],22);
  const ram=group(pod,'Ram_'+i,[0,0,0],[0,0,.46]);ram.userData.phase=phase;
  bar(ram,'Piston rod',[0,0,-.082],[0,0,.354],.041,M.silver,.041,16);
  bar(ram,'Cylinder head',[0,0,.293],[0,0,.393],.078,M.frame,.076,20);
  ring(ram,'Collar',[0,0,.335],.076,.01,M.steel,[0,0,1],20);
  bar(pod,'Guide',[0,0,-.892],[0,0,-.28],.028,M.steel,.028,12);
  if(Math.abs(Math.sin(a))<.49){pod.position.x*=1.43;pod.position.y*=1.43}
 }
 for(const s of [-1,1]){
  for(let i=0;i<3;i++){
   const top=s>0,n='Plate_'+(top?'deck':'keel')+i,z=[.631,-.246,-1.027][i],r=[.969,.906,.825][i];
   const cover=group(p,n,[0,0,z],[.18*(1-i),s*(1.38+i*.48),.28*(1-i)]);
   const arc=[1.886,1.49,1.96][i],a=s*PI/2-arc/2,th=[.49,.464,.331][i];
   washer(cover,'Enamel cowl',[0,0,0],r,r-.067,th,M.white,[0,0,1],a,arc);
   washer(cover,'Overlapping lip',[0,0,-.025],r-.075,r-.109,th*.76,M.edge,[0,0,1],a-.085,arc+.17);
   if(i===0)washer(cover,'Jade inlay',[0,0,.136],r+.012,r-.025,.057,M.green,[0,0,1],a+.18,arc-.36);
   if(i===1)for(let j=0;j<2;j++)washer(cover,'Trim band',[0,0,-.095+j*.174],r+.008,r-.014,.018,M.frame,[0,0,1],a,arc);
   if(i!==1)for(let j=-2;j<=2;j++)box(cover,'Vent',polar(r+.016,s*PI/2+j*.23,-.116),[.041,.049,.166],M.frame,[0,0,s*PI/2+j*.23]);
  }
  const L=s<0?'L':'R';
  const spar=group(p,'Truss_'+L,[0,0,0],[s*.46,-.07,0]);
  for(const y of [-.41,.365]){
   bar(spar,'Tie rod',[s*.598,y,-1.35],[s*.618,y,.655],.031,M.silver,.031,16);
   for(const z of [-.86,.12,.49])bar(spar,'Crimp',[s*.611,y,z],[s*.611,y,z+.063],.052,M.frame)
  }
  for(let j=0;j<5;j++){
   const y=j*.124-.244,c=j%2?1:-1;
   wire(spar,'Flexible conduit',[[s*.598,y,.82],[s*.836,y-.093,.365],[s*(.884+.016*j),y+.165*c,-.065],[s*.759,y-.166*c,-.741],[s*.64,y*.76,-1.27]],j===0?.042:.025,j===1?M.graphite:M.frame,36);
  }
  const shield=group(p,'Cheek_'+L,[s*.678,-.522,.309],[s*1.53,-.92,.06]);
  ball(shield,'Actuator fairing',[0,0,0],[.221,.26,.374],M.white,32);
  box(shield,'Service tab',[s*.215,.03,.014],[.058,.139,.065],M.green,[.26,0,0]);
  for(let i=0;i<4;i++){
   const pin=group(p,'Locking_bolt_'+L+i,[s*.545,.558,.55-i*.486],[s*(.88+.24*i),1.537-.22*i,.52*(2-i)]);
   bar(pin,'Threaded stud',[0,-.22,0],[0,.02,0],.026,M.silver,.026,12);screw(pin,'Flange',[0,.01,0],[0,1,0],.068);
   ring(pin,'Washer',[0,-.011,0],.067,.016,M.graphite,[0,1,0],20)
  }
 }
}
export function addTail(root){
 const t=group(root,'D05_Abdomen',[0,0,0],[0,0,-1.05],'tail');
 bar(t,'Tail tube',[0,0,-2.81],[0,0,-1.29],.19,M.graphite,.304,36);
 const collar=group(t,'Conical_fairing',[0,0,-1.783],[0,0,-.46]);
 bar(collar,'Abdominal collar',[0,0,-.212],[0,0,.202],.744,M.white,.613,72);
 ring(collar,'Nephrite gasket',[0,0,-.204],.728,.029,M.green);
 for(const [j,r] of [.568,.477,.384].entries())ring(collar,'Reducer',[0,0,.202+j*.078],r,.052,[M.frame,M.green,M.steel][j]);
 const clutch=group(t,'Tail_clutch',[0,0,-2.129],[0,0,-1.29]);
 washer(clutch,'Ratchet plate',[0,0,0],.654,.206,.073,M.frame);
 for(let i=0;i<32;i++){
  const a=i*TAU/32;box(clutch,'Spline',polar(.649,a,0),[.059,.06,.082],M.graphite,[0,0,a])
 }
 for(let i=0;i<3;i++){
  const r=.721-i*.083,c=group(t,'Retainer_'+i,[0,0,-2.219-i*.084],[0,1.038+i*.157,-2.04-i*.51]);
  washer(c,'Thrust washer',[0,0,0],r,r-(i===1?.05:.144),i===1?.024:.056,i===1?M.rub:M.white)
 }
 const core=group(t,'Accumulator',[0,0,-2.864],[0,0,-2.36]);
 for(let i=0;i<5;i++){
  const z=.41-i*.186,r=.543-.042*i,disc=group(core,'Cell_'+i,[0,0,z],[0,0,-.12*i]);
  washer(disc,'Backing plate',[0,0,0],r,.135,.065,i===0?M.green:M.graphite);
  ring(disc,'Retaining cable',[0,0,-.049],r-.042,.014,M.steel)
 }
 for(let i=0;i<8;i++){
  const a=i*TAU/8;bar(core,'Capacitor',polar(.288,a,-.368),polar(.288,a,.436),.041,M.steel,.041,12);
  const pin=group(core,'Cell_bolt_'+i,polar(.302,a,.446),polar(.677,a,.176*i));
  screw(pin,'Retainer',[0,0,0],[0,0,1],.041);
  bar(pin,'Stud',[0,0,-.132],[0,0,.012],.025,M.steel,.025,12)
 }
 ring(core,'Sensor loop',[0,0,.042],.631,.015,M.frame,[.37,.08,1],64);
 const cap=group(t,'Stinger',[0,0,-3.369],[0,0,-3.91]);
 const pts=[[.008,-.551],[.152,-.495],[.279,-.423],[.433,-.289],[.511,-.136],[.54,-.066],[.54,.048],[.006,.048]];
 const lathe=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),64);lathe.rotateX(PI/2);mesh(cap,'Tail cap',lathe,M.white);
 ring(cap,'Cap trim',[0,0,-.184],.494,.026,M.green);bar(cap,'Sting',[0,0,-.49],[0,0,-.759],.112,M.frame,.004,32);
}
