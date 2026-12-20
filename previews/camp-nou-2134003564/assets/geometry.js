import * as T from './three.module.js'
const tau=Math.PI*2
export const mat=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.84,side:T.DoubleSide,...opts})
export function tex(canvas){
 const m=new T.CanvasTexture(canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m
}
export function canvas(w,h,fn){
 const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c
}
let seed=1899
export function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
export function ring(w,l,r,t){
 const a=w-r,b=l-r,k=Math.PI*r/2,P=4*(a+b+k)
 let s=((t%1+1)%1)*P,side=1
 if(s>P*.5){s-=P*.5;side=-1}
 let x,z,angle
 if(s<a){x=s;z=l;angle=0}
 else if((s-=a)<k){angle=s/r;x=a+r*Math.sin(angle);z=b+r*Math.cos(angle)}
 else if((s-=k)<2*b){x=w;z=b-s;angle=Math.PI/2}
 else if((s-=2*b)<k){angle=Math.PI/2+s/r;x=a+r*Math.sin(angle);z=-b+r*Math.cos(angle)}
 else{x=a-(s-k);z=-l;angle=Math.PI}
 if(side<0)angle-=Math.PI
 return {x:side*x,z:side*z,angle,nx:Math.sin(angle),nz:Math.cos(angle)}
}
// Static batches retain material, UV and per-vertex tint. Flush in chunks to cap transient memory.
export function kit(parent,crest){
 const batches=new Map(),colorTmp=new T.Color(),base=new T.BoxGeometry()
 function add(obj){parent.add(obj)}
 function flush(m){
   const b=batches.get(m);if(!b||!b.p.length)return
   let g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
   g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3))
   if(m.map||m.alphaMap||m.bumpMap||m.normalMap)g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2))
   if(b.cols){g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));m.vertexColors=true}
   g.setIndex(b.i);g.computeBoundingSphere()
   let obj=new T.Mesh(g,m);obj.name=m.name||parent.name+' · '+parent.children.length
   obj.castShadow=!m.transparent;obj.receiveShadow=true;add(obj);batches.delete(m)
 }
 const UV=[0,0,1,0,1,1,0,1],v=new T.Vector3(),v1=v.clone(),v2=v.clone()
 function quad(m,a,b,c,d,color=null,uv=UV){
   if(!batches.has(m)){m.side=T.DoubleSide;batches.set(m,{p:[],n:[],i:[],c:[],u:[],cols:false})}
   const g=batches.get(m),i=g.p.length/3
   v.fromArray(a);v1.fromArray(b).sub(v);v2.fromArray(c).sub(v);v1.cross(v2).normalize()
   if(color!=null){if(!g.cols){g.c=new Array(i*3).fill(1);g.cols=true}colorTmp.set(color)}
   else colorTmp.set(0xffffff)
   for(const p of [a,b,c,d]){
     g.p.push(p[0],p[1],p[2]);g.n.push(v1.x,v1.y,v1.z)
     if(g.cols)g.c.push(colorTmp.r,colorTmp.g,colorTmp.b)
   }
   if(m.map||m.alphaMap||m.bumpMap||m.normalMap)g.u.push(...uv)
   g.i.push(i,i+1,i+2,i,i+2,i+3)
   if(i>=131068)flush(m)
 }
 function cuboid(m,p,x,y,z,color){
   const pts=[]
   for(let i=0;i<8;i++){
     let A=i&1?.5:-.5,B=i&2?.5:-.5,C=i&4?.5:-.5
     pts.push(p.map((k,j)=>k+A*x[j]+B*y[j]+C*z[j]))
   }
   for(const [a,b,c,d] of [[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[2,6,7,3],[0,1,5,4]])quad(m,pts[a],pts[b],pts[c],pts[d],color)
 }
 function box(m,p,[w,h,d],angle=0,color=null){
   let a=Math.sin(angle),b=Math.cos(angle)
   cuboid(m,p,[b*w,0,-a*w],[0,h,0],[a*d,0,b*d],color)
 }
 function beam(m,a,b,w,d=w,color=null){
   const y=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)),p=b.map((u,i)=>(u+a[i])*.5)
   if(y.lengthSq()<1e-10)return
   const x=new T.Vector3().crossVectors(y,Math.abs(y.y)<.999*y.length()?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize()
   const z=x.clone().cross(y).normalize()
   cuboid(m,p,x.multiplyScalar(w).toArray(),y.toArray(),z.multiplyScalar(d).toArray(),color)
 }
 return {add,mat,tex,rand,ring,box,beam,quad,crest,finish(){for(const m of batches.keys())flush(m);base.dispose()}}
}
export function crestTexture(){
 return tex(canvas(512,532,(c)=>{
 c.scale(5,5);c.translate(1,1)
 const shape=new Path2D('M4 6 Q21 10 34 3 Q50 12 66 3 Q79 10 96 6 Q88 25 99 40 L94 48 Q98 90 60 96 L50 102 40 96 Q2 90 6 48 L1 40 Q12 25 4 6 Z')
 c.fillStyle='#efbe44';c.fill(shape);c.lineWidth=2;c.strokeStyle='#261c17';c.stroke(shape)
 c.save();c.clip(shape);c.fillStyle='#fff8dc';c.fillRect(10,10,40,31);c.fillStyle='#efbc39';c.fillRect(50,10,40,31)
 c.fillStyle='#c72331';c.fillRect(24,9,9,32);c.fillRect(8,21,42,9)
 for(let j=0;j<4;j++)c.fillRect(54+9*j,9,4.6,32)
 c.fillStyle='#143f89';c.beginPath();c.moveTo(11,54);c.bezierCurveTo(11,108,89,108,89,54);c.fill()
 c.save();c.clip();c.fillStyle='#a51f42';for(let j=0;j<3;j++)c.fillRect(22+22*j,53,12,40);c.restore()
 c.fillStyle='#efb641';c.beginPath();c.arc(50,74,14,0,tau);c.fill();c.lineWidth=1;c.stroke()
 for(let i=0;i<3;i++){c.save();c.translate(50,74);c.rotate(i*tau/3);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(0,-10,10,-10);c.stroke();c.restore()}
 c.fillStyle='#151d29';c.font='bold 14px Arial';c.textAlign='center';c.fillText('F C B',50,52);c.restore()
 c.lineWidth=1;c.strokeStyle='#472d18';c.strokeRect(10,10,80,31)
 }))
}

