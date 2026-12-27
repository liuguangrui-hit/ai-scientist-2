// Close the cut on actual solid triangles, including cross-bores and the 19 cells.
// All nominal dimensions below are millimetres from the R1 drawing set.
import * as T from './three.js';
const V=T.Vector3,pi=Math.PI;
const material=(color,metalness=.65,roughness=.28)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});
export function sectionKit(scene,base,paw,opaque){
 const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);opaque.add(m);return o};
 const group=(p,x=0,y=0,z=0)=>{const o=new T.Group();p.add(o);o.position.set(x,y,z);return o};
 const box=(p,m,w,h,d,...a)=>add(p,new T.BoxGeometry(w,h,d),m,...a);
 const cyl=(p,m,r,h,x,y,z,axis='',n=48)=>{const o=add(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z);if(axis==='x')o.rotation.z=pi/2;if(axis==='z')o.rotation.x=pi/2;return o};
 function round(p,m,r,t,x,y,z,axis='z'){
  const ring=add(p,new T.TorusGeometry(r,t,8,48),m,x,y,z);if(axis==='x')ring.rotation.y=pi/2;if(axis==='y')ring.rotation.x=pi/2;return ring;
 }
 const extrusion=(shape,d,b)=>new T.ExtrudeGeometry(shape,{depth:d-2*b,curveSegments:16,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2});
 const bore=(shape,x,y,r)=>{const p=new T.Path();p.absarc(x,y,r,0,pi*2,true);shape.holes.push(p)};
 const satin=material(0xc4d1d3,.78,.25),steel=material(0x858f99,.82,.23),alu=material(0xe4e9e7,.76,.29),brass=material(0xe19a49,.77,.27),hex=material(0x131d22,.39,.36),black=material(0x34434b,.6,.36),green=material(0x116552,.12,.41),trace=material(0x42bb89,.24,.36),silica=material(0xe7e5d1,.17,.42),orange=material(0xdb603d,.045,.57),skin=material(0xf28e5b,.02,.48);
 const hub=group(base),pad=group(paw);hub.scale.setScalar(.001);pad.scale.setScalar(.001);
 box(hub,steel,18,18,18);
 const outline=new T.Shape();outline.moveTo(0,-7.88);outline.lineTo(27.88,-7.88);outline.lineTo(27.88,7.88);outline.lineTo(0,7.88);outline.absarc(0,0,7.88,pi/2,3*pi/2,false);outline.closePath();
 bore(outline,0,0,5.14);bore(outline,22,-4,1.82);bore(outline,22,4,1.82);
 const cheek=extrusion(outline,8,.12);
 for(const side of [-1,1]){
  for(const upper of [true,false]){
   const holder=group(hub);
   if(upper)holder.rotation.x=-side*pi/2;
   else holder.rotation.y=side===1?0:pi;
   if(!upper&&side===1)holder.rotation.z=pi;
   cyl(holder,satin,5,10,0,0,14,'z');
   add(holder,cheek,upper?alu:satin,0,0,10.12);
   round(holder,brass,6.28,.38,0,0,18.05);
   round(holder,black,5.44,.14,0,0,18.11);
   round(holder,steel,3.94,.14,0,0,19.02);
   cyl(holder,black,1.73,.1,0,0,19.06,'z',6);
   for(const v of [-4,4]){
    cyl(holder,steel,1.47,8.63,22,v,14,'z');
    cyl(holder,black,2.64,.48,22,v,18.25,'z');
    cyl(holder,satin,2.08,.68,22,v,18.75,'z');
    cyl(holder,hex,1.17,.1,22,v,19.12,'z',6);
   }
  }
  const mount=group(hub);if(side<0)mount.rotation.y=pi;
  box(mount,black,6,side>0?36:16,side>0?16:36,31,0,0);
  box(mount,steel,1.6,side>0?34:15,side>0?15:34,34.8,0,0);
  for(const [x,r,length,body] of [[37,9,2.8,steel],[39,8.3,1.3,brass],[41.5,7.3,4,black],[44,6.5,1.3,satin]]){
   cyl(mount,body,r,length,x,0,0,'x');
  }
  cyl(mount,black,4.9,.15,44.72,0,0,'x');
  for(let i=0;i<8;i++)round(mount,steel,7.35,.12,40+i*.4,0,0,'x');
 }
 const imu=group(hub,-30,15.2,0);
 box(imu,black,6.1,6.3,18,-.6,-4.1,0);
 box(imu,satin,16,1.2,20,0,-1.45,0);
 box(imu,green,20,1.35,24);
 for(const side of [-1,1]){
  for(const q of [-1,1]){
   const x=side*8,z=q*9.8;
   cyl(imu,brass,1.08,1.4,x,.16,z);cyl(imu,black,.55,.1,x,.91,z);
  }
  for(let i=-3;i<=3;i++){
   box(imu,brass,.98,.22,1.74,i*1.88,.78,side*10.72);
   box(imu,trace,.21,.12,3.2,i*1.88,.75,side*8.29);
  }
  for(let i=0;i<8;i++){
   const z=-6.4+i*1.83;
   box(imu,silica,1.62,.62,.87,side*7.71,.99,z);
   for(const k of [-1,1])box(imu,satin,.44,.76,.91,side*7.71+k*.65,1.03,z);
  }
 }
 box(imu,hex,8.7,1.9,8.7,0,1.66,-2.23);
 box(imu,black,7.9,.31,7.9,0,2.69,-2.23);
 for(let i=-3;i<=3;i++)for(const side of [-1,1]){
  box(imu,brass,.57,.28,1.35,i*1.08,.88,-2.23+side*4.48);
  box(imu,brass,1.35,.28,.57,side*4.48,.88,-2.23+i*1.08);
 }
 cyl(imu,silica,.34,.12,-3.08,2.91,-5.14);
 for(let j=0;j<4;j++)box(imu,steel,4-j*.3,.08,.2,-.72,2.91,-3.7+j*.8);
 const cross=new T.Shape();cross.absarc(0,0,15,0,2*pi,false);
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i+j)<=2){
  const path=new T.Path();for(let k=0;k<6;k++){
   const a=pi/6-k*pi/3;path[k?'lineTo':'moveTo'](5*(i+j/2)+4/Math.sqrt(3)*Math.cos(a),5*j*Math.sqrt(3)/2+4/Math.sqrt(3)*Math.sin(a));
  }
  path.closePath();cross.holes.push(path);
 }
 const wall=add(pad,extrusion(cross,9,0),orange,0,-1.5,0);wall.rotation.x=pi/2;
 for(const y of [-.75,-11.25])cyl(pad,skin,15,1.5,0,y,0,'',80);
 for(const y of [-1.49,-10.51])round(pad,skin,14.96,.09,0,y,0,'y');
 const palette=new Map([[steel,0x99b8c2],[satin,0xe1ede7],[alu,0x88bdd0],[green,0x26b48c],[brass,0xf0bc7e],[orange,0xfcac7d],[skin,0xfdd6ab],[black,0x566c75],[hex,0x3a4954]]);
 const c=document.createElement('canvas');c.width=c.height=1024;
 const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,1024);ctx.lineWidth=1.3;ctx.strokeStyle='#a1b2b8';
 for(let i=-1024;i<1024;i+=14){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+1024,1024);ctx.stroke()}
 const surface=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide,map:new T.CanvasTexture(c),vertexColors:true,toneMapped:false}));
 const edges=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x203539,transparent:true,opacity:.95,toneMapped:false}));
 scene.add(surface,edges);let prev='';
 function slice(kind,plane,origin){
  hub.visible=kind==='spine';pad.visible=kind==='pad';surface.visible=edges.visible=hub.visible||pad.visible;
  if(!surface.visible){prev='';return}
  const item=hub.visible?hub:pad;item.updateWorldMatrix(true,true);
  const signature=kind+plane.normal.toArray()+'|'+plane.constant+'|'+item.matrixWorld.elements;
  if(signature===prev)return;prev=signature;
  const n=plane.normal,dir=new V(0,1,0);if(Math.abs(n.y)>.8)dir.set(0,0,1);
  const u=dir.cross(n).normalize(),v=new V().crossVectors(n,u),o=plane.projectPoint(origin,new V());
  const vertices=[],colors=[],uv=[],lines=[],span=pad.visible?.046:.113;
  function pos(out,a,b,eps){out.push(o.x+u.x*a+v.x*b-n.x*eps,o.y+u.y*a+v.y*b-n.y*eps,o.z+u.z*a+v.z*b-n.z*eps)}
  item.traverse(obj=>{
   if(!obj.isMesh)return;
   const g=obj.geometry,indices=g.index?.array,P=g.attributes.position,segments=[],levels=new Set();
   const color=new T.Color(palette.get(obj.material)??0xd2e1da);
   const vec=Array.from({length:P.count},(_,i)=>{const p=new V().fromBufferAttribute(P,i).applyMatrix4(obj.matrixWorld).sub(o);return [p.dot(u),p.dot(v),p.dot(n)+1e-9]});
   for(let i=0;i<(indices?.length??P.count);i+=3){
    const points=[];for(let j=0;j<3;j++){
     const k=i+j,l=i+(j+1)%3,a=vec[indices?indices[k]:k],b=vec[indices?indices[l]:l];
     if((a[2]<0)===(b[2]<0))continue;
     const t=a[2]/(a[2]-b[2]);points.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);
    }
    if(points.length!==2)continue;
    const [a,b]=points;pos(lines,...a,.000012);pos(lines,...b,.000012);
    if(Math.abs(a[1]-b[1])<1e-10)continue;
    levels.add(a[1]);levels.add(b[1]);
    segments.push({lo:Math.min(a[1],b[1]),hi:Math.max(a[1],b[1]),x:y=>a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1])});
   }
   // Sweep even-odd intervals. Interior bores remain open at every plane position.
   const ys=Array.from(levels).sort((a,b)=>a-b);
   function emit(x,y){pos(vertices,x,y,.000004);colors.push(color.r,color.g,color.b);uv.push(.5+x/span,.5+y/span)}
   for(let i=1;i<ys.length;i++){
    const a=ys[i-1],b=ys[i],mid=(a+b)/2;if(b-a<1e-10)continue;
    const spans=segments.filter(q=>q.lo<mid&&mid<q.hi).sort((l,r)=>l.x(mid)-r.x(mid));
    for(let j=1;j<spans.length;j+=2){
     const L=spans[j-1],R=spans[j];
     emit(L.x(a),a);emit(R.x(a),a);emit(R.x(b),b);emit(L.x(a),a);emit(R.x(b),b);emit(L.x(b),b);
    }
   }
  });
  for(const obj of [edges,surface]){obj.geometry.dispose();obj.geometry=new T.BufferGeometry()}
  surface.geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  surface.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  surface.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  edges.geometry.setAttribute('position',new T.Float32BufferAttribute(lines,3));
 }
 return slice;
}
