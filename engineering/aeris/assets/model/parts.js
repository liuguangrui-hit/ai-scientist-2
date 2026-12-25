import * as T from '../vendor/three.module.js?v=1.1.0';
export const V=(...a)=>new T.Vector3(...a), PI=Math.PI, rad=PI/180;
export function mat(name,color,metalness=.15,roughness=.5){
 return new T.MeshStandardMaterial({name,color,metalness,roughness});
}
function add(parent,o,name,x=0,y=0,z=0){o.name=name;o.position.set(x,y,z);parent.add(o);return o;}
export function mesh(parent,name,g,m,...xyz){return add(parent,new T.Mesh(g,m),name,...xyz)}
export function group(parent,name,...xyz){return add(parent,new T.Group(),name,...xyz)}
const cache=new Map();
function reuse(key,fn){if(!cache.has(key))cache.set(key,fn());return cache.get(key)}
export function cyl(parent,name,rt,rb,h,m,x=0,y=0,z=0,n=48){
 return mesh(parent,name,reuse(['c',rt,rb,h,n].join(),()=>new T.CylinderGeometry(rt,rb,h,n)),m,x,y,z)
}
// Construct six independent patches tangent along the face, fillet and corner seams.
// Parametrizing each edge on a cube before projection keeps the centre of every face flat.
export function fillet(w,h,d,r,n){
 r=Math.min(r,.4999*Math.min(w,h,d));if(!r)return new T.BoxGeometry(w,h,d);
 n=n??(r>=6?10:r>=2?5:r>=1?3:2);
 const p=[],norm=[],idx=[],b=[w/2-r,h/2-r,d/2-r],sg=[-1,1];
 const ticks=b.map((l)=>[...Array.from({length:n+1},(_,i)=>-l-r*(1-i/n)),...Array.from({length:n+1},(_,i)=>l+r*i/n)]);
 for(let k=0;k<3;k++)for(const s of sg){
  const u=(k+1)%3,v=(k+2)%3,off=p.length/3,L=ticks[u].length;
  for(let j=0;j<L;j++)for(let i=0;i<L;i++){
   const q=[0,0,0];q[k]=(b[k]+r)*s;q[u]=ticks[u][i];q[v]=ticks[v][j];
   const c=q.map((x,a)=>Math.max(-b[a],Math.min(b[a],x))),a=q.map((x,i)=>x-c[i]),ll=Math.hypot(...a);
   for(let e=0;e<3;e++){p.push(c[e]+a[e]*r/ll);norm.push(a[e]/ll)}
   if(i&&j){const t=off+j*L+i;if(s>0)idx.push(t-L-1,t-L,t,t-L-1,t,t-1);else idx.push(t-L-1,t,t-L,t-L-1,t-1,t)}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setIndex(idx);return g;
}
export function box(parent,name,w,h,d,r,m,x=0,y=0,z=0){
 return mesh(parent,name,reuse(['b',w,h,d,r].join(),()=>fillet(w,h,d,r)),m,x,y,z)
}
export function axial(parent,name,r,h,m,x,y,z,n=64){
 const o=cyl(parent,name,r,r,h,m,x,y,z,n);o.rotation.x=PI/2;return o
}
export function rim(parent,name,r,t,m,x,y,z){
 return mesh(parent,name,reuse(['r',r,t].join(),()=>new T.TorusGeometry(r,t,10,72)),m,x,y,z)
}
export function wire(parent,name,pts,t,m){
 const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
 return mesh(parent,name,new T.TubeGeometry(c,Math.max(8,pts.length*3),t,8,false),m)
}

