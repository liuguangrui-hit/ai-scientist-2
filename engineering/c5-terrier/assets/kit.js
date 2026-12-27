import * as T from './three.module.min.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
export const V=(a)=>new T.Vector3(...a);
export const PI=Math.PI, TAU=2*PI, {sin,cos}=Math;
const colors={
  ivory:[0xe6ded1,.31,.31],pearl:[0xf4efe5,.20,.26],bone:[0xbdb6ad,.42,.38],
  steel:[0x938e88,.75,.28],chrome:[0xc6c3bf,.88,.19],graphite:[0x494443,.69,.35],
  black:[0x262124,.50,.32],rubber:[0x211d1c,.07,.63],red:[0xc15149,.37,.34],
  coral:[0xe3786c,.29,.30],copper:[0x975345,.7,.32],gold:[0xbd9264,.75,.3],
  lens:[0x160f12,.35,.11],glass:[0x5c5858,.18,.10],light:[0xff876a,.22,.3]};
export function toolkit(){
 const materials={},cache=new Map();
 for(const [name,[color,metalness,roughness]] of Object.entries(colors)){
  let m=materials[name]=new T.MeshStandardMaterial({name,color,metalness,roughness});
  if(name==='light'){m.emissive.setHex(0xff4030);m.emissiveIntensity=.75}
  if(name==='glass'){m.transparent=true;m.opacity=.26;m.depthWrite=false}
 }
 const memo=(key,fn)=>{if(!cache.has(key))cache.set(key,fn());return cache.get(key)};
 function link(p,o,n,pos,r){o.name=n;if(pos)o.position.fromArray(pos);if(r)o.rotation.set(...r);p.add(o);return o}
 function group(p,n,pos,r){return link(p,new T.Group(),n,pos,r)}
 function mesh(p,n,g,m,pos,r){
  if(typeof m==='string'&&!materials[m])throw Error('Unknown finish '+m);
  const obj=link(p,new T.Mesh(g,typeof m==='string'?materials[m]:m),n,pos,r);
  obj.receiveShadow=true;obj.castShadow=!obj.material.transparent;return obj
 }
 function ball(p,n,pos,size,m,r){
  let o=mesh(p,n,memo('s',()=>new T.SphereGeometry(1,24,16)),m,pos,r);
  if(typeof size==='number')o.scale.setScalar(size);else o.scale.fromArray(size);return o
 }
 function box(p,n,pos,s,m,b=.003,r){
  let g=memo('b'+[...s,b],()=>b?new RoundedBoxGeometry(...s,1,b):new T.BoxGeometry(...s));
  return mesh(p,n,g,m,pos,r)
 }
 function axisSet(o,ax,z=false){
  if(typeof ax==='string'){
   if(ax==='x'){if(z)o.rotation.y=PI/2;else o.rotation.z=-PI/2}
   else if(ax==='y'&&z)o.rotation.x=-PI/2;
   else if(ax==='z'&&!z)o.rotation.x=PI/2;
  }else o.quaternion.setFromUnitVectors(z?V([0,0,1]):V([0,1,0]),V(ax).normalize());
  return o
 }
 function cyl(p,n,pos,r,l,m,ax='z',r2=r,N=32){
  const g=memo('c'+[r,l,r2,N],()=>new T.CylinderGeometry(r2,r,l,N));
  return axisSet(mesh(p,n,g,m,pos),ax)
 }
 function rod(p,n,a,b,r,m){
  const d=V(b).sub(V(a));return cyl(p,n,V(a).lerp(V(b),.5).toArray(),r,d.length(),m,d.normalize().toArray(),r,12)
 }
 function ring(p,n,pos,r,d,m,ax='z'){
  return axisSet(mesh(p,n,memo('r'+[r,d],()=>new T.TorusGeometry(r,d,8,r<.02?24:48)),m,pos),ax,true)
 }
 function tube(p,n,points,r,m){
  return mesh(p,n,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(V)),Math.max(10,points.length*3),r,8,false),m)
 }
 function bolt(p,pos,r,normal=[0,0,1]){
  const o=cyl(p,'Torx collar',pos,r,r*.42,'steel',normal,r*.91,12);
  cyl(o,'Hex recess',[0,r*.22,0],r*.54,r*.025,'black','y',r*.52,6);return o
 }
 // Loft a solid patch with continuous front normals, a chamfer and a separate inner skin.
 function patch(p,n,fn,m,d=.005,nx=8,ny=6,flip=false){
  const verts=[],idx=[],uv=[],normal=[],border=[],pt=[],stride=nx+1,cnt=stride*(ny+1);
  const get=(i,j)=>pt[Math.max(0,Math.min(ny,j))*stride+Math.max(0,Math.min(nx,i))];
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)pt.push(V(fn(x/nx,y/ny)));
  const quad=(a,b,c,e)=>flip?idx.push(a,c,b,a,e,c):idx.push(a,b,c,a,c,e);
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   let k=j*stride+i;
   const du=get(i+1,j).clone().sub(get(i-1,j)),dv=get(i,j+1).clone().sub(get(i,j-1));
   let nm=du.clone().cross(dv).normalize().multiplyScalar(flip?-1:1);normal.push(nm);
   const a=get(i,j).clone();
   if(i===0||i===nx)a.addScaledVector(du.normalize(),(i===0?1:-1)*Math.min(d*.26,du.length()*.24,.0018));
   if(j===0||j===ny)a.addScaledVector(dv.normalize(),(j===0?1:-1)*Math.min(d*.26,dv.length()*.24,.0018));
   verts.push(...a.toArray());uv.push(i/nx,j/ny);
   if(i<nx&&j<ny){quad(k,k+1,k+stride+1,k+stride);let b=k+cnt;quad(b,b+stride,b+stride+1,b+1)}
  }
  for(let i=0;i<cnt;i++){verts.push(...pt[i].clone().addScaledVector(normal[i],-d).toArray());uv.push(uv[i*2],uv[i*2+1])}
  for(let i=0;i<nx;i++)border.push(i);
  for(let j=0;j<ny;j++)border.push(j*stride+nx);
  for(let i=nx;i>0;i--)border.push(ny*stride+i);
  for(let j=ny;j>0;j--)border.push(j*stride);
  let len=border.length,base=2*cnt;
  for(let k=0;k<len;k++){
   let i=border[k],j=border[(k+1)%len],a=base+k,b=base+(k+1)%len;
   verts.push(...pt[i].clone().addScaledVector(normal[i],-d*.27).toArray());uv.push(uv[i*2],uv[i*2+1]);
   quad(i,a,b,j);quad(a,i+cnt,j+cnt,b)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  // Avoid rounding the entire face on coarse patches.
  for(let i=0;i<cnt;i++){let nn=new T.Vector3().fromBufferAttribute(g.attributes.normal,i).lerp(normal[i],.82).normalize();g.attributes.normal.setXYZ(i,...nn.toArray())}
  let o=mesh(p,n,g,m);o.userData.plate=true;return o
 }
 return {T,materials,group,mesh,ball,box,cyl,rod,ring,tube,bolt,patch}
}
