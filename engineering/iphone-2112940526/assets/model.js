import * as T from './three.module.js';
import {K} from './kit.js';
import {graphics,logo} from './design.js';
const {group,mat,box,rim,ring,cyl,line,mesh,path,solid,text,paint}=K;
export const ids=['display','frame','speaker','camera','taptic','board','battery','coil','back'],
names=['超瓷晶前盖与 OLED','钛铝中框与接口','听筒与扬声器','三摄与四反射棱镜','Taptic Engine','A17 Pro 双层主板','L 型锂电池','MagSafe 与石墨膜','雾面玻璃背板'],
colors=['#778998','#d0c2b0','#88969d','#7395b7','#c4bdb4','#56877e','#576368','#cb8748','#dbd5c8'];
const ti=mat('Ti-6Al-4V','#ccbfae',.78,.28),al=mat('6061-T6','#9eaab1',.63,.43),steel=mat('Nickel','#e6e6e1',.91,.16),iron=mat('Steel','#768089',.69,.37),black=mat('Rubber','#141820',.18,.46),ink=mat('Anodised','#272e33',.58,.29),gold=mat('Gold','#f7c364',.69,.25),cu=mat('Copper','#e39350',.77,.26),blue=mat('Sapphire','#0c1626',.38,.11),pcb=mat('HDI','#144e46',.44,.38),bat=mat('Cell','#151c23',.12,.73),mag=mat('Magnet','#bcc3cd',.73,.27),glass=mat('Rear','#aa9e90',.24,.52),carbon=mat('Graphite','#373f43',.45,.5);
const V=T.Vector3;
const traceMat=new T.MeshBasicMaterial({color:'#ffb760',depthTest:false,transparent:true});
function rect(w,h,r,x,y){const a=path(w,h,r).getPoints(12);return new T.Path(Array.from(a,p=>new T.Vector2(p.x+x,p.y+y)))}
function fastener(p,x,y,z,r=.8){cyl(p,'socket',r,.08,iron,x,y,z);cyl(p,'M1',r*.81,.08,al,x,y,z+.07);for(let j=0;j<2;j++)box(p,'slot',r*1.2,r*.18,.03,0,ink,x,y,z+.122).rotation.z=.45+j*Math.PI/2}
function lens(p,x,y,r,z){
 cyl(p,'barrel',r,2.4,ink,x,y,z-1.2);
 ring(p,'bevel',r-.32,.25,steel,x,y,z-.1);
 cyl(p,'ring',r-.5,.13,ti,x,y,z);
 cyl(p,'glass',r-.95,.15,blue,x,y,z+.075);
 for(let k=0;k<6;k++)ring(p,'baffle',r-1.25-k*.36,.08,k===4?iron:ink,x,y,z+.17);
 cyl(p,'aperture',3.85,.09,mat('Multicoat','#283556',.35,.15),x,y,z+.17);
 cyl(p,'pupil',2.64,.06,mat('Black','#050b12',.1,.15),x,y,z+.25);
 for(let [size,offset,tint] of [[3.18,1.78,'#8ab4d1'],[2.28,4.7,'#5778bf'],[3.42,5.8,'#c68b94']]){
 let o=mesh(p,'coating',new T.TorusGeometry(size,.085,5,30,1.08),tint,x,y,z+.3);o.rotation.z=offset}
 cyl(p,'glint',.55,.05,'#9bc3dc',x-1.62,y+1.52,z+.32)
}
export function build(root,sim){
 const L=Array.from(ids,id=>group(root,id)),[disp,f,sp,cam,mot,b,cell,coil,rear]=L;
 const tiRail=group(f,'ti'),alRail=group(f,'al'),graph=group(coil,'graphite'),pouch=group(cell,'pouch'),ois=group(cam,'sensor'),housing=group(cam,'housing');
 const keys=[],phases=[],Vcam=group(cam,'ray'),Vheat=group(coil,'spread'),Vrf=group(f,'beam');
 box(disp,'Front ceramic',70.55,146.55,.7,10.98,black,0,0,-3.775,true);
 box(disp,'OLED',69.6,145.6,.5,10.5,ink,0,0,-3.175,true);
 box(disp,'Heat shield',63,128,.045,5,iron,0,-2,-2.955);
 rim(disp,'Seal',68.1,144.5,.03,10,.4,cu,0,0,-2.94,false);
 for(let x of [-9,9]){box(disp,'Flex',8,17,.022,.65,cu,x,-51,-2.934);box(disp,'Connector',7,3,.015,.3,black,x,-45,-2.933)}
 const face=group(disp,'OLED face');face.rotation.y=Math.PI;
 paint(face,'Wallpaper',66.45,142.1,9,0,0,4.128,900,graphics(false));
 box(face,'Dynamic Island',21,5.55,.02,2.74,black,0,65,4.155);
 for(let x of [-7,7]){cyl(face,'IR',1.3,.022,blue,x,65,4.173);cyl(face,'Coating',.37,.025,'#535677',x,65,4.19)}
 const midplane=mesh(f,'Midplane',new T.BufferGeometry(),al,0,0,-2.725,true);
 for(let [x,y,w,h] of [[-12,43,37.4,38.6],[19,18.5,21,92],[0,-14.5,63,74],[-17,-61,21,15],[17,-61,21,15]])rim(f,'Seat',w,h,.03,1.6,.22,iron,x,y,-2.505,false);
 for(let [x,y] of [[-27,65],[28,65],[-28,-66],[28,-66],[-30,22.9],[6,63.8],[-30,-52.5],[30,-52.5],[7.95,20],[9,-28],[28,-28]])fastener(f,x,y,-2.48,.65);
 for(let side of [-1,1]){
 for(let y of [-53,54])box(f,'Antenna gap',6.22,.82,.04,0,iron,35.305*side,y,.2).rotation.y=side*Math.PI/2;
 for(let i=0;i<6;i++)cyl(f,'Vent',.66,.065,ink,side*(9+2.13*i),-73.312,0).rotation.x=Math.PI/2
 }
 for(let [i,y] of [45,28,13].entries()){
 let h=i?11:7,key=group(f,'key'+i,35.3,y,0);keys.push(key);key.rotation.y=Math.PI/2;
 box(key,'key seal',2.7,h+.45,.14,1.3,ink,0,0,.05);
 box(key,'key cap',2.3,h,.55,1.14,ti,0,0,.37);
 if(!i)box(key,'marker',.48,2,.03,.22,iron,0,0,.66)
 }
 const usb=group(f,'USB-C',0,-73.31,0);usb.rotation.x=Math.PI/2;
 box(usb,'Sleeve',9.7,3.3,.12,1.57,steel);box(usb,'Port',8.85,2.8,.1,1.38,ink,0,0,.09);
 box(usb,'Tongue',6.4,.6,.09,.28,al,0,0,.14);
 for(let j=-5;j<=5;j++)box(usb,'Lead',.23,.41,.08,0,gold,j*.48,0,.19);
 box(f,'Connector board',11,14,.7,.6,pcb,0,-64,-1.3);box(f,'Housing',10,9,3.1,1,iron,0,-66,.6);
 for(let j=-4;j<=4;j++)box(f,'Contact',.44,1.5,.2,0,gold,j,-59.8,-.82);
 const a=group(f,'mmWave',-32.2,-5,.3);a.rotation.y=-Math.PI/2;
 box(a,'Ceramic substrate',4.45,21,1.4,.4,pcb);
 for(let j=0;j<4;j++){
 const y=(j-1.5)*299.792458/56;
 box(a,'Patch',3.2,3.58,.1,.17,gold,0,y,.75);
 phases.push(box(a,'Phase',.52,2.7,.115,.13,cu,-1.35,y,-.74))
 }
 box(f,'RF window',4.7,21.5,.02,2.2,iron,-35.309,-5,.3).rotation.y=-Math.PI/2;
 for(let [x,y,w,h,d] of [[0,67,28,4,2.75],[17,-61,20,14,4.3]]){
 box(sp,'Receiver',w,h,d,1.4,ink,x,y,.02,true);
 box(sp,'Mesh',w*.69,h*.5,.24,h*.24,iron,x,y,d/2+.14);
 for(let u=-5;u<=5;u++)for(let v=-1;v<=1;v++)cyl(sp,'Perforation',h*.027,.08,black,x+u*w*.05,y+v*h*.12,d/2+.29);
 for(let v of [-1,1])fastener(sp,x+v*w*.43,y,d/2+.07,.59)
 }
 box(mot,'Taptic Engine',20,14,4.2,1.6,iron,-17,-61,.06,true);
 box(mot,'Shield',19.5,13.6,.18,1.3,al,-17,-61,2.2);
 box(mot,'Mass',15,8.5,.14,.72,ink,-17,-61,2.36);
 text(mot,'Etch','TAPTIC ENGINE',12,1.44,'#e4e8ed',-17,-61,2.445);
 for(let s of [-1,1])fastener(mot,-17+s*8.2,-61+s*5,2.35,.61);
 box(housing,'Carrier',37,38,4,3.2,ink,-12.5,43,-.3,true);
 for(let [x,y,r] of [[-21.3,52.5,8],[-4,43,8],[-21.3,34,7.8]]){
 let n=group(housing,'barrel',x,y,0);
 box(n,'VCM',r*2+.45,r*2+.45,2.15,2.7,iron,0,0,2.57);
 for(let i=0;i<4;i++){let phi=Math.PI*.25+Math.PI*.5*i;cyl(n,'Spring',.45,2.2,cu,Math.cos(phi)*(r+1.4),Math.sin(phi)*(r+1.4),2.6)}
 lens(n,0,0,r,5.47)
 }
 for(let [y,r,m] of [[56.2,2.9,'#fff4ce'],[30.4,3.2,blue]]){
 cyl(housing,'Trim',r+.44,3.2,iron,-4,y,3.25);cyl(housing,'LiDAR / flash',r,.28,m,-4,y,4.97);cyl(housing,'Core',r*.48,.11,y>40?'#ffddad':'#263449',-4,y,5.16)
 }
 cyl(housing,'Mic',.74,3.38,black,1.24,32,3.25);
 const rays=Array.from(sim.optics.path_mm,([s,z])=>[s-21.3,34,z]);
 for(let i=0;i<rays.length-1;i++){
 const r=rays[i],q=rays[i+1];let l=line(Vcam,'Optical axis',[r,q],.104,traceMat);l.renderOrder=9;
 if(i>0){
 let normal=new V(...r).sub(new V(...rays[i-1])).normalize().sub(new V(...q).sub(new V(...r)).normalize()).normalize();
 let t=box(Vcam,'TIR',.21,3.6,2.75,0,steel,...r);
 t.quaternion.setFromUnitVectors(new V(1,0,0),normal);
 cyl(Vcam,'Vertex',.23,.45,'#ffbd64',...r)
 }}
 const prism=new T.MeshStandardMaterial({color:'#86e5eb',transparent:true,opacity:.28,roughness:.18,depthWrite:false,side:T.DoubleSide});
 box(Vcam,'Tetraprism',20,4.5,4.38,.25,prism,-12,34,.92);
 ring(Vcam,'Coil',3.9,.32,cu,-21.3,34,4.32);
 for(let i=0;i<4;i++)ring(Vcam,'Voice coil',3.7,.12,cu,-21.3,34,3.2+i*.26);
 let end=rays.at(-1);ois.position.set(...end);ois.rotation.y=Math.PI/2;
 box(ois,'Sensor frame',3.44,4.7,.52,.1,cu,0,0,.35);
 box(ois,'CMOS',2.8,3.86,.16,.04,blue,0,0,.042,true);
 for(let sign of [-1,1])box(ois,'Actuator',.32,4.22,.2,0,gold,sign*1.56,0,.03);
 for(let z of [-1.975,.575]){
 box(b,'HDI',20,91,.65,1.51,pcb,19,18.5,z,true);
 rim(b,'Gold edge',19.22,90.3,.03,1.08,.155,gold,19,18.5,z+.34,false);
 for(let k=0;k<18;k++)for(let xx of [9.92,28.08])box(b,'Pad',.55,1.8,.085,.08,gold,xx,-24+4.96*k,z+.37);
 }
 for(let j=0;j<14;j++)for(let x of [10,28])box(b,'Interposer',1.2,4,1.9,.1,ink,x,-23+6.4*j,-.7);
 box(b,'A17 Pro',15,15,1.73,.84,ink,19,19,1.765,true);
 rim(b,'Chip edge',14.3,14.3,.035,.68,.15,al,19,19,2.631,false);
 text(b,'Silicon','A17 PRO',11.2,2.6,'#e5e7ea',19,19,2.649);
 for(let [x,y,w,h] of [[16.5,49.3,11,22],[24.8,53,4.32,14],[23.4,33,6.82,9.75],[14.94,32.4,7.85,7.89],[19,.78,15.8,17],[15.2,-17,8,14],[23.8,-19,6.5,11]]){
 box(b,'DSP',w,h,1.1,.4,black,x,y,1.46);box(b,'EMI shield',w-.45,h-.45,.16,.38,x>20?iron:al,x,y,2.08);
 for(let k=-1;k<=1;k++)box(b,'Trace',w*.56,.17,.03,0,iron,x,y+k*1.32,2.18)
 }
 for(let j=0;j<8;j++)box(b,'Capacitor',.84,1.6,.5,.1,cu,23.2+j%4,-10.5+1.9*Math.floor(j/4),1.21);
 const cellPath=new T.Shape();cellPath.moveTo(-29,-51);cellPath.lineTo(28,-51);cellPath.quadraticCurveTo(30,-51,30,-49);cellPath.lineTo(30,-31);cellPath.quadraticCurveTo(30,-29,28,-29);cellPath.lineTo(9,-29);cellPath.quadraticCurveTo(7,-29,7,-27);cellPath.lineTo(7,20);cellPath.quadraticCurveTo(7,22,5,22);cellPath.lineTo(-29,22);cellPath.quadraticCurveTo(-31,22,-31,20);cellPath.lineTo(-31,-49);cellPath.quadraticCurveTo(-31,-51,-29,-51);
 mesh(pouch,'Cell',solid(cellPath,4.55,.045),bat,0,0,2.275).userData.edge=true;
 pouch.position.z=-2.3;
 rim(pouch,'Seal',35.8,69.5,.055,2.4,.22,iron,-12,-14.5,4.56,false);
 paint(pouch,'Li-ion',31,60,0,-12,-14,4.595,500,(c,w,h)=>{
 c.scale(w/310,h/600);c.fillStyle='#d9dedf';c.textAlign='center';
 for(let [txt,y,fs] of [['Li-ion',90,48],['RECHARGEABLE CELL',125,14],['L  /  07',216,25],['CELL MODULE',253,15],['CAUTION',372,20],['DO NOT DISASSEMBLE',400,14],['OR PUNCTURE',425,14],['ENGINEERING MODEL',546,12]]){c.font='600 '+fs+'px Arial';c.fillText(txt,155,y)}
 for(let i=0;i<62;i++)c.fillRect(43+i*3.6,470,1.1+Math.sin(i*32),40);
 c.fillRect(34,158,242,1);c.fillRect(34,318,242,1)
 },true);
 for(let x of [13,23])box(pouch,'Adhesive tab',6.22,9,.05,.46,iron,x,-44,4.575);
 graph.position.z=2.65;
 box(graph,'Graphite',59,49,.1,.2,carbon,.5,-2.5,.05,true);
 box(graph,'Tail',21,41,.1,.2,carbon,19.5,42.5,.05,true);
 cyl(coil,'Ferrite',19.45,.083,black,0,-4,2.895);
 for(let j=0;j<22;j++){let t=j*Math.PI/11;let seg=mesh(coil,'MagSafe',new T.RingGeometry(19.5,24,10,1,t+.019,Math.PI/11-.038),mag,0,-4,3.21);seg.material.side=T.DoubleSide}
 for(let j=0;j<21;j++)ring(coil,'Winding',4.55+j*.711,.154,cu,0,-4,3.09);
 cyl(coil,'Core',4.27,.3,ink,0,-4,3.05);ring(coil,'Contact',3.4,.14,gold,0,-4,3.08);
 box(coil,'Alignment magnet',3.1,8,.36,1.2,mag,0,-34,3.05);
 const shell=path(70.6,146.6,11);shell.holes.push(rect(38,39,3.1,-12.5,43));mesh(rear,'Glass',solid(shell,.8,0,16),glass,0,0,3.725).userData.edge=true;
 rim(rear,'Trim',70.43,146.43,.14,10.91,.27,ti,0,0,4.036,true);
 rim(rear,'Window rim',39.5,40.5,.67,3.97,.72,ti,-12.5,43,4.45,true);
 logo(rear);
 for(let [x,y,r] of [[-21.3,52.5,8.28],[-4,43,8.28],[-21.3,34,8.08]])ring(rear,'Sapphire trim',r,.25,steel,x,y,6.29);
 const terrace=path(38,39,3.1);
 for(let [x,y,r] of [[-21.3,52.5,8.12],[-4,43,8.12],[-21.3,34,7.94],[-4,56.2,3],[-4,30.4,3.3],[1.24,32,.8]]){
 const hole=new T.Path();hole.absarc(x+12.5,y-43,r,0,Math.PI*2);terrace.holes.push(hole)
 }
 mesh(rear,'Camera cap',solid(terrace,.38,0,12),ti,-12.5,43,5.99);
 const lensGlass=new T.MeshStandardMaterial({color:'#b1c5e4',transparent:true,opacity:.14,roughness:.04,metalness:.62});
 for(let [x,y,r] of [[-21.3,52.5,7.99],[-4,43,7.99],[-21.3,34,7.8]])cyl(rear,'Sapphire',r,.12,lensGlass,x,y,6.26);
 for(let [pts,m] of [[[[19,19,2.92],[10,15,2.96],[-4,4,3.33],[-21,-12,3.38]],'#ffac56'],[[[19,19,2.92],[17,28,3.01],[15,51,3.04]],'#ffcf76']])line(Vheat,'Heat flow',pts,.28,new T.MeshBasicMaterial({color:m}));
 let frameKey='';
 function dimensions(s){
 let key=[s.ti,s.al].join('/');
 if(key!==frameKey){
 for(let [g,t,width,m] of [[tiRail,0,s.ti,ti],[alRail,s.ti,s.al,al]]){
 if(g.children.length){g.children[0].geometry.dispose();g.clear()}
 let shape=path(70.6-2*t,146.6-2*t,11-t);
 let d=t+width;shape.holes.push(path(70.6-2*d,146.6-2*d,11-d));
 mesh(g,'rail',solid(shape,6.25,0,16),m,0,0,.2).userData.edge=true
 }
 const inset=s.ti+s.al;
 midplane.geometry.dispose();
 midplane.geometry=solid(path(70.6-2*inset,146.6-2*inset,11-inset),.4,0,16);
 frameKey=key
 }
 graph.scale.z=s.graphite/.1;graph.visible=s.graphOn;
 pouch.scale.z=s.battery/4.6;
 ois.position.set(end[0]+s.focus,end[1]+s.ois,end[2]+s.oisZ);
 phases.forEach((o,i)=>o.position.y=(i-1.5)*299.792458/56+.55*Math.sin(Math.PI*i*Math.sin(s.angle*Math.PI/180)))
 }
 return {L,dimensions,keys,phases,Vcam,Vrf,Vheat,housing,ois,graph,tiRail,alRail}
}
