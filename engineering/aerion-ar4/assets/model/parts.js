import * as T from '../vendor/three.module.js';
const pi=Math.PI;
export const X=pi/2;
const geometries=new Map();
function reuse(k,f){if(!geometries.has(k))geometries.set(k,f());return geometries.get(k)}
export function paint(name,color,metalness=.15,roughness=.42,extra={}){return new T.MeshStandardMaterial({name,color,metalness,roughness,...extra})}
export const m={
 white:paint('Ceramic / pearl',0xfffdf6,.09,.31),warm:paint('Pearl / lower',0xe5e3dd,.14,.46),black:paint('Graphite / chassis',0x222329,.26,.46),
 seam:paint('Neoprene',0x101114,.07,.54),grey:paint('Hard anodised',0x484b52,.56,.4),alu:paint('Machined aluminium',0xb7bbc0,.72,.31),steel:paint('Tumbled steel',0x848990,.63,.37),
 orange:paint('Vermilion',0xff3210,.12,.29),light:paint('Running light',0xfff1bf,.05,.22,{emissive:0xfff3cb,emissiveIntensity:1.32}),
 glass:paint('Smoked polycarbonate',0x9fb0bd,.12,.18,{transparent:true,depthWrite:false,opacity:.053,side:T.DoubleSide}),
 rim:paint('Polished glass edge',0xb6c9cd,.43,.16,{transparent:true,opacity:.74}),
 wire:paint('Braided red',0x821925,.15,.47),board:paint('Solder mask',0x192b29,.22,.59),gold:paint('ENIG',0xb68c48,.65,.4),chip:paint('Silicon',0x282931,.25,.46)};
function put(p,o,n,x,y,z){o.name=n;o.position.set(x,y,z);p.add(o);return o}
export function group(p,n,x=0,y=0,z=0){return put(p,new T.Group(),n,x,y,z)}
export function mesh(p,n,g,mat,x=0,y=0,z=0){return put(p,new T.Mesh(g,mat),n,x,y,z)}
export function section(p,n,a,d,mat,x=0,y=0,z=0,b=.35){
 const k=JSON.stringify([a,d,b]);let geo=reuse(k,()=>{let s=new T.Shape(a.map(v=>new T.Vector2(...v)));s.closePath();let q=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:3});q.translate(0,0,-d/2+b);return q});
 return mesh(p,n,geo,mat,x,y,z)
}
export function box(p,n,x,y,z,w,h,d,mat,b=.3){
 b=Math.min(b,w*.23,h*.23,d*.23);let a=w/2-b,c=h/2-b;
 if(b<=.04)return mesh(p,n,reuse('b'+[w,h,d],()=>new T.BoxGeometry(w,h,d)),mat,x,y,z);
 return section(p,n,[[-a,-c],[a,-c],[a,c],[-a,c]],d,mat,x,y,z,b)
}
export function cyl(p,n,x,y,z,r,h,mat,axis='y',s=24){
 let o=mesh(p,n,reuse('c'+[r,h,s],()=>new T.CylinderGeometry(r,r,h,s)),mat,x,y,z);
 if(axis==='x')o.rotation.z=-X;if(axis==='z')o.rotation.x=X;return o
}
export function screw(p,x,y,z,axis='y',sign=1,r=1.05){
 let a=group(p,'Socket bolt',x,y,z);if(axis==='x')a.rotation.z=-sign*X;if(axis==='z')a.rotation.x=sign*X;if(axis==='y'&&sign<0)a.rotation.x=2*X;
 cyl(a,'Countersink',0,.12,0,r,.34,m.steel,'y',14);cyl(a,'Hex recess',0,.30,0,r*.48,.06,m.seam,'y',6);return a
}
export function line(p,n,points,r,mat,segments=14){
 let curve=new T.CatmullRomCurve3(points.map(pt=>new T.Vector3(...pt)));
 return mesh(p,n,new T.TubeGeometry(curve,segments,r,7,false),mat)
}
export function gear(p,x,y,z,r,teeth,axis,sign=1,mat=m.alu){
 let g=group(p,'Reduction wheel · '+teeth+'T',x,y,z);
 if(axis==='x')g.rotation.y=sign*X;else if(axis==='y')g.rotation.x=-sign*X;
 const sh=reuse('gear'+[teeth,r],()=>{let s=new T.Shape();for(let i=0;i<teeth;i++)for(let j=0;j<4;j++){
 let a=2*pi*(i+[0,.12,.5,.64][j])/teeth,rad=j===0||j===3?r*.84:r;
 s[i+j?'lineTo':'moveTo'](rad*Math.cos(a),rad*Math.sin(a))}
 s.closePath();for(let j=0;j<=(r>4?6:0);j++){let h=new T.Path(),a=j*pi/3;h.absarc(j?r*.53*Math.cos(a):0,j?r*.53*Math.sin(a):0,r*(j?.105:.17),0,2*pi,false);s.holes.push(h)}
 return new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false,curveSegments:4}).translate(0,0,-.85)});
 mesh(g,'Cut teeth',sh,mat);cyl(g,'Hub',0,0,0,r*.15,2.24,m.steel,'z',12);return g
}
