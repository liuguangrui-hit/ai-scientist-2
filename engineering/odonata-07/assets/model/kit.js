import * as T from '../vendor/three.module.js';
export {T};
export const PI=Math.PI,TAU=2*PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),v=p=>p.isVector3?p.clone():V(...p),mix=(p,q,t)=>v(p).lerp(v(q),t).toArray(),sum=(p,q)=>v(p).add(v(q)).toArray(),polar=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z];
export const Y=V(0,1,0), Z=V(0,0,1);
const coat=(name,color,metalness,roughness,more={})=>new T.MeshStandardMaterial({name,color,metalness,roughness,...more});
export const M={
 white:coat('Ivory ceramic','#fff6e9',.12,.24), edge:coat('Pearl satin','#d9d2c9',.32,.33),
 frame:coat('Carbon chassis','#29292f',.58,.32), graphite:coat('Graphite enamel','#414147',.58,.29),rub:coat('Fluoroelastomer','#151519',.08,.54),
 steel:coat('Titanium','#93959b',.88,.24),silver:coat('Chrome rod','#d4d6d9',.94,.17),
 green:coat('Jade anodised','#08aa5a',.34,.28),jade:coat('Signal green','#16e990',.12,.17,{emissive:0x00ed85,emissiveIntensity:.47}),
 black:coat('Black glass','#060914',.56,.065), iris:coat('Aperture steel','#222532',.82,.31),
 optic:coat('Optical dome','#050812',.81,.035,{opacity:.64,transparent:true,depthWrite:false}),
 led:coat('Photodiode','#00a656',.08,.26,{emissive:0x00ff85,emissiveIntensity:1.4}),
};
const geos=new Map();
function cache(id,fn){if(!geos.has(id))geos.set(id,fn());return geos.get(id)}
export function group(p,n,pos=[0,0,0],delta=null,zone=null){
 const g=new T.Group();g.name=n;g.position.copy(v(pos));p?.add(g);
 if(delta)g.userData.delta=delta;if(zone)g.userData.zone=zone;return g
}
export function mesh(p,n,g,m,pos=[0,0,0]){
 const o=new T.Mesh(g,m);o.name=n;o.position.copy(v(pos));p.add(o);return o
}
export function ball(p,n,c,r,m,seg=24){
 const o=mesh(p,n,cache('s'+seg,()=>new T.SphereGeometry(1,seg,Math.max(8,seg*.625|0))),m,c);
 Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r);return o
}
export function bar(p,n,a,b,r,m,r2=r,seg=24){
 const d=v(b).sub(v(a)),o=mesh(p,n,cache('c'+[r2/r,seg],()=>new T.CylinderGeometry(r2/r,1,1,seg)),m,mix(a,b,.5));
 o.scale.set(r,d.length(),r);o.quaternion.setFromUnitVectors(Y,d.normalize());return o
}
export function box(p,n,c,d,m,rot=[0,0,0]){
 const o=mesh(p,n,cache('box',()=>new T.BoxGeometry(1,1,1)),m,c);o.scale.set(...d);o.rotation.set(...rot);return o
}
export function ring(p,n,c,r,t,m,ax=[0,0,1],res=48){
 const o=mesh(p,n,cache('r'+[r,t,res],()=>new T.TorusGeometry(r,t,10,res)),m,c);
 o.quaternion.setFromUnitVectors(Z,v(ax).normalize());return o
}
export function wire(p,n,points,r,m,seg=22,rad=8,loop=false){
 const curve=new T.CatmullRomCurve3(points.map(v),loop,'catmullrom',.52);
 return mesh(p,n,new T.TubeGeometry(curve,seg,r,rad,loop),m)
}
export function washer(p,n,c,r,h,w,m,axis=[0,0,1],start=0,arc=TAU,N=56){
 const geo=cache('w'+[r,h,w,start,arc,N],()=>{
  if(arc>=TAU-1e-6){
   const e=Math.min(.012,w*.21,(r-h)*.22),f=w*.5,j=e*.3;
   const profile=[[h+e,-f],[r-e,-f],[r-j,-f+j],[r,-f+e],[r,f-e],[r-j,f-j],[r-e,f],[h+e,f],[h+j,f-j],[h,f-e],[h,-f+e],[h+j,-f+j],[h+e,-f]];
   const geo=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),N);
   return geo.rotateX(PI/2);
  }
  const s=new T.Shape(),a=start,b=a+arc;
  s.absarc(0,0,r,a,b,false);
  if(arc>=TAU-1e-6){const hole=new T.Path();hole.absarc(0,0,h,0,TAU,true);s.holes.push(hole)}
  else{s.lineTo(h*Math.cos(b),h*Math.sin(b));s.absarc(0,0,h,b,a,true);s.closePath()}
  const bevel=Math.min(.012,(r-h)*.24,w*.23);
  return new T.ExtrudeGeometry(s,{depth:w-2*bevel,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:Math.ceil(N*arc/TAU*.5)}).translate(0,0,-w*.5+bevel)
 });
 const o=mesh(p,n,geo,m,c);o.quaternion.setFromUnitVectors(Z,v(axis).normalize());return o
}
export function screw(p,n,c,dir,r=.04){
 const u=v(dir).normalize(),end=t=>v(c).addScaledVector(u,r*t);
 bar(p,n+' cap',c,end(.68),r,M.steel,r,12);bar(p,n+' socket',end(.676),end(.71),r*.52,M.rub,r*.52,6)
}
export function spur(p,n,c,teeth,module,thick,mat=M.graphite){
 const R=teeth*module*.5,step=TAU/teeth;
 const geo=cache('g'+[teeth,module,thick],()=>{
  const s=new T.Shape();for(let i=0;i<teeth;i++)for(let [u,b] of [[-.49,-1.18],[-.34,-1.16],[-.25,0],[-.145,.93],[.145,.93],[.25,0],[.34,-1.16]]){
   const [x,y]=polar(R+b*module,(i+u)*step,0);if(!i&&u===-.49)s.moveTo(x,y);else s.lineTo(x,y)
  }s.closePath();
  for(let i=-1;i<6;i++){const h=new T.Path(),[x,y]=polar(i<0?0:R*.55,i*TAU/6,0);h.absarc(x,y,(i<0?.19:.135)*R,0,TAU,true);s.holes.push(h)}
  return new T.ExtrudeGeometry(s,{depth:thick-.007,bevelSegments:2,bevelThickness:.0035,bevelSize:.0028,curveSegments:10}).translate(0,0,-thick*.5+.0035)
 });return mesh(p,n,geo,mat,c)
}
