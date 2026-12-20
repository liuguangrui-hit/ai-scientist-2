import * as T from '../vendor/three.module.js';
const pi=Math.PI;
function mat(name,color,metalness=.75,roughness=.28,emissive=0,intensity=.35){
 return new T.MeshStandardMaterial({name,color,metalness,roughness,emissive,emissiveIntensity:intensity});
}
const shell=mat('Titanium • satin',0xb8becb,.73,.285), edge=mat('Diamond cut',0xe0e4ed,.86,.175),
 shadow=mat('Anodised shadow',0x41434b,.58,.34), rim=mat('Nickel',0x818793,.83,.26),
 rubber=mat('Carbon elastomer',0x2a272b,.11,.74),black=mat('Blind bore',0x07080a,.17,.56),
 grate=mat('Graphite mesh',0x3b3b3b,.46,.48,0x444240,.57),acid=mat('Perimeter • light guide',0x96e800,.13,.26,0x95ec00,.48),
 verde=mat('Diffuser',0x44601a,.31,.62,0x4d6820,.48);
function group(o,n,x=0,y=0,z=0){const g=new T.Group();g.name=n;g.position.set(x,y,z);o.add(g);return g}
function mesh(g,n,geo,m,x=0,y=0,z=0){let obj=new T.Mesh(geo,m);obj.name=n;g.add(obj);obj.position.set(x,y,z);return obj}
const Geo=new Map();
function memo(k,cb){if(!Geo.has(k))Geo.set(k,cb());return Geo.get(k)}
function box(g,n,m,x,y,z,w,h,d){return mesh(g,n,memo('b'+[w,h,d],()=>new T.BoxGeometry(w,h,d)),m,x,y,z)}
function path(pts,Shape=T.Shape){const sh=new Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();return sh}
function oct(w,h,c,cx=0,cy=0){const a=w/2,b=h/2;return [[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]].map(([x,y])=>[x+cx,y+cy])}
function solid(g,n,m,pts,thick,z,bev=0,holes=[]){
 const sh=path(pts);sh.holes=holes.map(h=>path(h,T.Path));
 const geo=new T.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:1,curveSegments:4});
 return mesh(g,n,geo,m,0,0,z-thick/2)
}
function bolt(g,x,y,z,r=2.35){
 let geo=(r,h,seg)=>memo('c'+[r,h,seg],()=>new T.CylinderGeometry(r,r,h,seg).rotateX(pi/2));
 mesh(g,'Seat',geo(r+.44,.28,18),shadow,x,y,z);
 mesh(g,'Socket head',geo(r,1.03,18),edge,x,y,z+.47);
 mesh(g,'Allen recess',geo(r*.44,.14,6),black,x,y,z+1.02)
}
function line(g,n,m,pts,z,r){
 const p=new T.CurvePath();
 for(let i=1;i<pts.length;i++)p.add(new T.LineCurve3(new T.Vector3(...pts[i-1],z),new T.Vector3(...pts[i],z)));
 // Sample every hard corner independently so the inlay meets the step.
 const v=[],ind=[];const b=8;
 for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i],q=pts[i-1]||pts[i],s=pts[i+1]||pts[i],a=new T.Vector2(x-q[0],y-q[1]).normalize(),c=new T.Vector2(s[0]-x,s[1]-y).normalize();
   const t=a.clone().add(c).normalize(),f=1/Math.max(.5,t.dot(i? a:c));
   for(let j=0;j<b;j++){const u=2*pi*j/b;v.push(x-t.y*r*Math.cos(u)*f,y+t.x*r*Math.cos(u)*f,z+r*Math.sin(u));if(i){let k=i*b+j,k2=i*b+(j+1)%b;ind.push(k-b,k2-b,k2,k-b,k2,k)}}
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ind);geo.computeVertexNormals();mesh(g,n,geo,m)
}
function face(g){
 // Open top at the service latch. The stepped metal lip and gasket follow the same contour.
 const inner=[[-72,117],[-206,117],[-215,108],[-215,51],[-206,42],[-98,42],[-89,34],[203,34],[215,46],[215,108],[206,117],[72,117]];
 const profile=[[-80,127],...inner,[80,127],[228,127],[228,23],[-228,23],[-228,127]];
 solid(g,'Front • milled U frame',shell,profile,5,101,1.42);
 const inset=[[-68,117],[-74,112],[-205,112],[-210,107],[-210,53],[-204,47],[-98,47],[-89,39],[201,39],[210,48],[210,106],[204,112],[74,112],[68,117]];
 solid(g,'Recess • inner chamfer',shadow,[[-77,123],[-222,123],[-222,30],[222,30],[222,123],[77,123],...inset.slice().reverse()],3,98,.4);
 line(g,'Polished inner perimeter',edge,inset,100.1,1.2);
 const seal=[[-68,116],[-74,110],[-204,110],[-208.5,106],[-208.5,54],[-203,48.5],[-98,48.5],[-89,40.5],[201,40.5],[208.5,49],[208.5,105],[203,110],[74,110],[68,116]];
 line(g,'Window gasket • lime',acid,seal,98.4,1.19);
 solid(g,'Skirt • lower step',rim,[[-228,22],[-228,28],[-96,28],[-88,22],[228,22],[228,19],[-228,19]],7,100,.62);
 
 for(let s of [-1,1]){
  let grip=group(g,s<0?'Port grip':'Starboard grip',s*153,139,96.3);
  grip.rotation.x=-Math.PI/4;
  const profile=oct(146,23.5,1.2),opening=oct(42,13.5,5.7,s*-17,0);
  solid(grip,'Handle • through cut',shell,profile,4,0,1.56,[opening]);
  solid(grip,'Handle • cavity',shadow,oct(56,19,3,-17*s),2,-6,.38);
  solid(grip,'Handle • oblong insert',black,oct(39,10,4,-17*s),1,-4.82,.38);
  box(grip,'Release',rim,-17*s+4,1.5,-3.34,12,3,2);
  box(grip,'Grip chamfer',edge,0,-12.35,.8,147,1.5,4);
  box(g,'Front crosspiece',rim,153*s,127,96,148,2.6,14);
  box(g,'Port sill',edge,152*s,127,104,148,1.3,2);
  for(const y of [54,84,112])bolt(g,223*s,y,105.04,2.05);
  bolt(g,s*146,122.7,105);bolt(g,s*169,34.9*(s<0)+28.2*(s>0),105,2);
 }
 bolt(g,-120,34.9,105,2.1);
 box(g,'Status comb • inset',black,-54,22,105,89,4.4,1);
 for(let i=0;i<13;i++)box(g,'Status comb • rib',rim,-97+i*7.05,22,106,1.86,5.6,2.6);
 const glass=new T.MeshPhysicalMaterial({name:'Optical window',color:0xe6f4ee,metalness:.02,roughness:.19,transparent:true,opacity:.056,depthWrite:false});
 solid(g,'Glass • service door',glass,oct(427,80,8,0,78),1,96.7,.15);
 box(g,'Glass • edge glint',edge,0,118,96.7,153,.56,1.3);
}
function end(g){
 const ring=(n,m,w,h,c,w2,h2,c2,th,z,b)=>solid(g,n,m,oct(w,h,c),th,z,b,[oct(w2,h2,c2)]);
 ring('Flange • black reveal',black,208,129,12,177,107,10,2,-4,.35);
 ring('Endplate • forged',shell,207,127,11,177,105,11,6,0,1.74);
 ring('Chamfer • machined',edge,179,107,12,173,101,10,1.6,1.3,.5);
 ring('Perimeter • optical',acid,173.5,101.4,10,169.2,97,9,1,.1,.2);
 const holes=[];
 for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){
   const x=i*12.25,y=j*14.16+(Math.abs(i)%2)*7.08;
   if(Math.abs(y)>42.6||Math.abs(x)*.72+Math.abs(y)>94)continue;
   holes.push(Array.from({length:6},(_,k)=>[x+5.98*Math.cos(pi*k/3),y+6.08*Math.sin(pi*k/3)]))
 }
 solid(g,'Perforated grille • '+holes.length+' cells',grate,oct(174,102,10),3.6,-2.7,.27,holes);
 solid(g,'Mesh • internal light baffle',verde,oct(173,101,10),1,-7,.1);
 for(let k=-36;k<=36;k++)box(g,'Mesh • wire',black,2.25*k,0,-6,.46,94,.55);
 for(let x of [-96,96])for(let y of [-50,0,50])bolt(g,x,y,4.85,2.1);
}
function back(g){
 solid(g,'Rear panel • exterior',shell,oct(457,116,5,0,79.55),4,-101,1.2);
 box(g,'Rear panel • liner',rubber,0,81,-96.4,458,115,4);
 box(g,'Rail • upper',rim,0,135.2,-93,450,6,3);
 for(const y of [62,99])box(g,'Rail • bus',shadow,0,y,-88,446,4,14);
 for(let i=0;i<19;i++){
   let x=-214+i*23.8;box(g,'Stamped rib',black,x,94,-92,4.7,87,5);bolt(g,x,130,-89,1.88);
 }
 for(let i=0;i<13;i++){
  let x=(i-6)*23.8+11.9;
  solid(g,'Rear bus • socket '+(i+1),i%3===0?rim:grate,oct(16,10,1,x,109),10,-86,.7);
  box(g,'Recessed connector',black,x,109,-80.22,13,5,.6);
 }
 const pipe=memo('manifold',()=>new T.CylinderGeometry(2.5,2.5,345,16).rotateZ(pi/2));
 mesh(g,'Rear coolant manifold',pipe,edge,-1,76,-80);
 for(let s of [-1,1])box(g,'Side liner',rubber,s*224.4,81,-1,4,115,190);
}
export function buildCase(root){
 let front=group(root,'02 • Service window'),rear=group(root,'03 • Chassis'),base=group(root,'01 • Plinth'),ends=[];
 face(front);back(rear);
 for(let s of [-1,1]){
   const p=group(root,s<0?'04L • Inlet':'04R • Exhaust',235*s,85,0);p.rotation.y=s*pi/2;end(p);ends.push(p);
 }
 box(rear,'Floor • chassis',rubber,0,23,0,454,6,202);
 box(base,'Lower housing',rubber,0,11,0,429,16.5,183);
 box(base,'Elastomer sole',black,0,2,0,419,4,174);
 for(let s of [-1,1]){
  const x=s*146;
  solid(base,'Foot • moulded',rubber,[[-56+x,18],[56+x,18],[49+x,1],[-49+x,1]],7,91,.72);
  box(base,'Foot • recess',black,x,10,95,74,7,.6);
  box(base,'Foot • light',acid,x,10,95.7,69,4.65,1.35);
 }
 return {front,base,rear,ends}
}

