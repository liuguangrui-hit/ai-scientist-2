import {T,M,PI,TAU,Z,V,v,mix,sum,polar,group,mesh,bar,ball,box,ring,washer,wire,screw} from './kit.js';
function shell(g,n,r,from,to,mat){
 const geom=new T.SphereGeometry(r,124,54,0,TAU,from,to-from);geom.rotateX(PI/2);
 const p=geom.attributes.position,idx=geom.index.array,out=[];
 const dir=[V(.79,.015,.613).normalize(),V(-.79,.015,.613).normalize()];
 const mask=Array.from({length:p.count},(_,i)=>dir.some(d=>V().fromBufferAttribute(p,i).dot(d)>.774));
 for(let i=0;i<idx.length;i+=3)if(!mask[idx[i]]||!mask[idx[i+1]]||!mask[idx[i+2]])out.push(idx[i],idx[i+1],idx[i+2]);
 geom.setIndex(out);
 const m=mat.clone();m.side=T.DoubleSide;
 return mesh(g,n,geom,m)
}
function aperture(g,label){
 const s=new T.Shape();s.moveTo(.081,-.021);s.quadraticCurveTo(.17,-.138,.305,-.064);s.lineTo(.31,.052);s.quadraticCurveTo(.183,-.012,.082,.048);s.closePath();
 const geo=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false,curveSegments:8});
 for(let i=0;i<10;i++){
  const a=i*TAU/10,t=group(g,'Iris_'+label+'_'+i,[0,0,.112+i*.00063],polar(.22,a,.54+i*.015));
  t.rotation.z=a;const o=mesh(t,'Shutter leaf',geo,i%2?M.iris:M.graphite);o.rotation.y=-.027;
  bar(t,'Blade pivot',[.26,0,.007],[.26,0,.015],.013,M.steel,.013,10)
 }
}
export function addHead(root){
 const h=group(root,'D01_Cranium',[0,.045,1.98],[0,0,1.58],'head');
 const rear=group(h,'Cranial_rear',[0,0,0],[0,0,-.27]);
 shell(rear,'Occipital shell',.883,1.46,PI,M.white);
 const front=group(h,'Face_plate',[0,0,0],[0,.14,.58]);shell(front,'Facial shell',.884,0,1.4,M.white);
 ball(h,'Dark subframe',[0,0,0],.693,M.frame,40);
 ring(h,'Circumferential seal',[0,0,.124],.852,.023,M.rub);
 for(const s of [-1,1]){
  const L=s<0?'L':'R',axis=V(s*.79,.015,.613).normalize();
  const e=group(h,'D02_Optic_'+L,axis.clone().multiplyScalar(.708),[s*.59,0,.52],'eye');
  e.quaternion.setFromUnitVectors(Z,axis);
  bar(e,'Socket cup',[0,0,-.107],[0,0,.024],.452,M.frame,.48,56);
  bar(e,'Blackened optical well',[0,0,.022],[0,0,.06],.375,M.black,.365,56);
  washer(e,'Pressure housing',[0,0,.104],.485,.387,.211,M.frame);
  ring(e,'Emerald bezel',[0,0,.213],.456,.025,M.green);
  for(let j=0;j<3;j++){
   const z=.062+j*.063,c=group(e,'Optic_'+L+'_Retainer_'+j,[0,0,z],[0,0,.082+j*.116]);
   washer(c,'Lens cell',[0,0,0],.388-j*.024,.317-j*.02,.04,j%2?M.graphite:M.rub);
   ring(c,'Inner lip',[0,0,.022],.325-j*.021,.007,M.steel)
  }
  aperture(e,L);
  const core=group(e,'Pupil_'+L,[0,0,.13],[0,0,1.04]);
  ball(core,'Convex objective',[0,0,0],[.145,.145,.112],M.black,36);
  const diode=group(core,'Reticle_'+L,[0,0,.114],[0,0,.24]);
  ring(diode,'Aiming ring',[0,0,0],.061,.012,M.rub);
  ball(diode,'Optical sensor',[0,0,.012],[.036,.036,.021],M.led);
  ring(diode,'Illuminated reticle',[0,0,.011],.04,.005,M.jade,[0,0,1],28);
  const dome=group(e,'Glass_'+L,[0,0,.159],[0,0,1.48]);
  ball(dome,'40 mm optical glass',[0,0,0],[.365,.365,.20],M.optic,56);
  ring(dome,'Optical seat',[0,0,.011],.363,.012,M.iris);
  ball(rear,'Link indicator',[s*.834,.253,-.096],.039,M.green);
  const mouth=group(front,'Mandible_'+L,[s*.137,-.641,.57],[s*.14,-.44,.12]);
  wire(mouth,'Signal feeler',[[0,0,0],[s*.01,-.098,.112],[s*-.02,-.218,.235],[s*-.103,-.321,.207]],.039,M.frame);
  box(front,'Vocal vent',[s*.445,-.48,.589],[.161,.05,.035],M.frame,[.52,s*.59,s*.21]);
  ball(front,'Vent pin',[s*.544,-.451,.534],.029,M.rub);
  const ant=group(h,'Antenna_'+L,[s*.189,.846,.02],[s*.16,.84,.07]);
  ball(ant,'Gimbal',[0,0,0],.088,M.frame);ring(ant,'Aerial boot',[0,.034,0],.088,.024,M.green,[0,1,0]);
  const pts=[[0,.024,0],[s*.051,.43,.052],[s*.123,.81,.183],[s*.244,1.149,.391],[s*.39,1.45,.652]];
  const curve=new T.CatmullRomCurve3(pts.map(v));
  wire(ant,'Carbon antenna',pts,.031,M.frame,32);
  for(const t of [.29,.52,.808])bar(ant,'Aerial coupler',curve.getPoint(t-.017),curve.getPoint(t+.017),.047,M.rub);
  const cap=group(ant,'Aerial_tip_'+L,[0,0,0],[s*.09,.36,.17]);
  bar(cap,'Receiver',curve.getPoint(.813),curve.getPoint(.971),.071,M.green,.066);
  bar(cap,'Terminator',curve.getPoint(.971),curve.getPoint(1),.069,M.frame,.061)
 }
 const chin=ball(front,'Chin plate',[0,-.628,.559],[.303,.175,.234],M.white,40);chin.rotation.x=-.535;
}
