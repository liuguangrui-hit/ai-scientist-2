import * as T from './three.module.js';
export const pi=Math.PI,D=pi/180, ink=0x222338, aluminum=0xcbd0d8, steel=0xe0e5ec, graphite=0x555864;
const materials=new Map(),geos=new Map();
const cached=(key,f)=>{if(!geos.has(key))geos.set(key,f());return geos.get(key)};
export function group(p,n,x=0,y=0,z=0){const g=new T.Group;g.name=n;g.position.set(x,y,z);p.add(g);return g}
export function mesh(p,n,geo,c,x=0,y=0,z=0){
 if(!materials.has(c)){const m=new T.MeshStandardMaterial({color:c,metalness:c===steel?.34:.09,roughness:.61,flatShading:true});m.name='Finish '+m.color.getHexString();materials.set(c,m)}
 const o=new T.Mesh(geo,materials.get(c));o.name=p.name+'.'+n;o.position.set(x,y,z);p.add(o);return o;
}
export function cyl(p,n,x,y,z,r,h,c,r2=r,sides=32){
 return mesh(p,n,cached(['c',r,h,r2,sides].join(),()=>new T.CylinderGeometry(r2,r,h,sides)),c,x,y,z)
}
export function washer(p,n,x,y,z,r,ri,h,c,N=48,arc=2*pi){
 let k=['w',r,ri,h,N,arc].join();
 let geo=cached(k,()=>{let a=new T.Shape();a.absarc(0,0,r,0,arc,false);
 if(arc<2*pi){a.absarc(0,0,ri,arc,0,true);a.closePath()}else{const hole=new T.Path;hole.absarc(0,0,ri,0,2*pi,true);a.holes.push(hole)}
 return new T.ExtrudeGeometry(a,{depth:h,bevelEnabled:false,curveSegments:Math.ceil(N/2)}).rotateX(-pi/2).translate(0,-h/2,0)});
 return mesh(p,n,geo,c,x,y,z)
}
// Ring rows follow a common winding. Caps use an ear-clipped planar polygon, including concave profiles.
export function loft(rows,axis=2){
 let v=rows.flat(),idx=[],N=rows[0].length,K=rows.length;
 for(let k=1;k<K;k++)for(let i=0;i<N;i++){
  const a=(k-1)*N+i,b=(k-1)*N+(i+1)%N;idx.push(a,b,b+N,b+N,a+N,a)
 }
 for(let k of [0,K-1]){
  let face=rows[k].map(q=>new T.Vector2(q[(axis+1)%3],q[(axis+2)%3]));
  const backwards=(T.ShapeUtils.area(face)<0)!==(k===0);
  for(let tri of T.ShapeUtils.triangulateShape(face,[]))idx.push(...(backwards?tri.reverse():tri).map(i=>i+k*N))
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));
 let vol=0;const vs=v.map(q=>new T.Vector3(...q)),t=new T.Vector3;
 for(let j=0;j<idx.length;j+=3)vol+=vs[idx[j]].dot(t.crossVectors(vs[idx[j+1]],vs[idx[j+2]]));
 if(vol<0)idx.reverse();g.setIndex(idx);g.computeVertexNormals();return g;
}
export function oct(a,b,c){return [[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]]}
export function box(p,n,x,y,z,w,h,l,c,b=0){
 const geo=cached(['b',w,h,l,b].join(),()=>{
 if(!b)return new T.BoxGeometry(w,h,l);
 let r=Math.min(w*.45,h*.45,l*.45,b);
 return loft([[-l/2,r],[-l/2+r,0],[l/2-r,0],[l/2,r]].map(([z,q])=>oct(w/2-q,h/2-q,Math.min((w/2-q)*.72,(h/2-q)*.72,r-q*.9)).map(([x,y])=>[x,y,z])))
 });return mesh(p,n,geo,c,x,y,z)
}
export function screw(p,x,y,z,s){
 cyl(p,'Pin',x,y,z,s,.24,steel, s,16);
 for(let v of [-1,1])box(p,'Drive',x,y+.14,z,1.43*s,.07,.24*s,0x676979).rotation.y=v*pi/4;
}
export function logo(p,x,y,z,size,c){
 const g=group(p,p.name+'.Mark',x,y,z);g.rotation.y=pi/2;g.scale.setScalar(size/100);
 const a=(u,w,zz,h)=>box(g,'Letter',u,.04,zz,w,.23,h,c);
 a(-10.5,13,-9.5,59);washer(g,'D',-22.5,.04,2,18,6.5,.23,c);
 for(let u of [8.5,33.5])cyl(g,'Dot',u,.04,-31,7.5,.23,c);
 a(8.5,13,5,42);a(33.5,13,2,36);a(-2,12,31.5,13);
 washer(g,'Hook',2,.04,25,13,.02,.23,c,18,pi/2).rotation.y=-pi/2;
 g.traverse(o=>o.userData.noInk=true);return g
}
export function chassis(r){
 const shell=group(r,'01 Canopy'),frame=group(r,'02 Chassis');
 // Each station is a real wall, swept around the cavity. The rear is open for the battery rails.
 const stations=[[-56,23,13,40,9,6],[-48,28,9,45,12,7],[-30,30,7,47,13,7],[18,30,7,47,13,7],[36,28,9,46,12,7],[48,24,13,43,10,6],[56,19,18,38,8,4]];
 const profile=([z,w,b,t,rt,rb],up,d)=>{
  let a=[],s=up?1:-1,R=(up?rt:rb)-d,Y=up?t-d:b+d,X=w-d;
  for(let i=0;i<=4;i++){const u=i*pi/8;a.push([X-R+R*Math.cos(u),Y+s*R*(Math.sin(u)-1),z])}
  if(!up&&a[0][1]>22.75)a[0][1]=22.75;
  a.unshift([X,23,z]);return [...a,...a.slice().reverse().map(([x,y,z])=>[-x,y,z])]
 };
 const walls=[];
 for(let up of [false,true]){
  const p=up?shell:frame;
  const skin=d=>{
   const rows=stations.map(st=>[...profile(st,up,0),...profile(st,up,d).reverse()]);
   const g=loft(rows),n=g.attributes.normal;
   // Follow the rounded shoulders while leaving the parting lines and nose independent.
   const point=(i,j)=>new T.Vector3(...rows[i][j]);
   for(let i=0;i<rows.length;i++)for(let j=0;j<24;j++){
    const a=j<12?0:12,b=a+11;
    const t=point(i,Math.min(b,j+1)).sub(point(i,Math.max(a,j-1))).normalize();
    const r=point(Math.min(rows.length-1,i+1),j).sub(point(Math.max(0,i-1),j)).normalize();
    const q=t.cross(r).normalize().multiplyScalar(up?1:-1);
    n.setXYZ(24*i+j,q.x,q.y,q.z);
   }
   return g;
  };
  const surface=mesh(p,up?'Crown':'Keel',skin(.85),up?0xe0e4e5:0xb9c0c5);
  surface.material=surface.material.clone();surface.material.flatShading=false;surface.material.roughness=.46;
  walls.push({surface,skin});
  const end=(st,zoff)=>profile(st,up,0).map(([x,y,z])=>[x,y,z+zoff]);
  mesh(p,'Nose',loft([end(stations.at(-1),-1),end(stations.at(-1),.05)]),up?0xc5cad4:0xbfc3ca);
  if(up)box(p,'Tail lip',0,35.9,-55.6,39,6,1.2,aluminum,.43)
 }
 logo(shell,0,47.08,-8,46,ink);
 for(let k of [-1,1]){
  if(k>0)box(shell,'Stereo window',0,29.2,56.25,28,7.9,.72,0x111528,.34);
  const x=k*8.6;
  cyl(shell,'Optical cell',x,29.2,56.7,2.9,.3,0x192039).rotation.x=pi/2;
  cyl(shell,'Glass',x,29.2,56.95,1.9,.25,0x222c4c).rotation.x=pi/2;
  cyl(shell,'Catchlight',x-.54,30.2,57.15,.6,.16,0xe1ebff).rotation.x=pi/2;
  for(let j=0;j<2;j++)box(frame,'Cooling slot',k*30.05,16.1,1-14*j,.34,2.3,10,0x353847,.12);
  cyl(frame,'Down sensor',k*9,6.85,10,3.5,.55,0x2b303c);
  cyl(frame,'IR port',k*9,6.48,10,2,.25,0x384161);
  box(frame,'Motor rail',k*23.2,17,-20,2,3.2,42,0x858d99,.6);
  for(let j=0;j<2;j++){
    let h=j?22.6:23.8,xx=k*(j?20:23.5),zz=j?43:-9;
    cyl(frame,'Standoff',xx,34-h/2,zz,1.52,h,steel);
    if(!j)box(frame,'Board seat',21.9*k,33.53,-9,6,.9,3.4,0xbec6ce,.28)
  }
  box(frame,'Base shoe',k*19,7.12,-20,4,1.1,11,0x888d96,.4)
 }
 return {shell,frame,walls}
}
export function camera(r){
 const g=group(r,'05 Camera carriage'),yaw=group(g,'Camera yaw',0,13.5,52);
 cyl(yaw,'Yaw motor',0,0,0,6.8,4.6,0x83858e);
 box(yaw,'Bracket',9,.2,5,18,3.5,12,0xc1c5cd,1.11);
 let roll=group(yaw,'Camera roll',15.8,-4.5,5.2);
 cyl(roll,'Roll motor',0,0,0,4.4,3,graphite).rotation.x=pi/2;
 box(roll,'Yoke',0,0,5.3,2.4,12,10,0xb4b9c3,.9);
 const head=group(roll,'Camera tilt',-15.8,1.5,8.8);
 for(let [i,rad,l,c] of [[12.8,5.2,3.6,graphite],[14.66,3.4,.19,0x737884],[14.84,1,.32,steel]])cyl(head,'Motor',i,0,0,rad,l,c).rotation.z=pi/2;
 box(head,'Camera',0,0,0,22,17,17,aluminum,3);
 box(head,'Lens board',0,0,8.45,16.25,11.65,.5,0x343744,.2);
 for(let [z,rad,c,h] of [[9.85,7.6,0x303342,2.7],[11.24,6.6,0x555c6b,.32],[11.5,6.05,0x0f1429,.25],[11.68,4.8,0x252e4d,.18],[11.8,3.3,0x19213c,.14]])cyl(head,'Optics',0,0,z,rad,h,c).rotation.x=pi/2;
 for(let [x,y,s] of [[-2,2.4,.95],[2.2,-1.9,.4]])cyl(head,'Reflection',x,y,12,s,.1,0xc8dfff).rotation.x=pi/2;
 return {g,head,yaw,roll}
}
