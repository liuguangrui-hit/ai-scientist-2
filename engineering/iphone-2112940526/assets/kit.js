import * as T from './three.module.js';
const mats=new Map(),shapes=new Map(),wire=new Map();
const cache=(key,fn)=>{if(!shapes.has(key))shapes.set(key,fn());return shapes.get(key)};
function mat(name,hex,metal=0,rough=.65){
 let k=[name,hex,metal,rough].join('|');
 if(!mats.has(k)){let m=new T.MeshStandardMaterial({name,color:hex,metalness:metal,roughness:rough});
 m.emissive.copy(m.color).multiplyScalar(.04);mats.set(k,m)}
 return mats.get(k)
}
function add(p,o,n,x=0,y=0,z=0){o.name=n;o.position.set(x,y,z);p.add(o);return o}
const group=(p,n,...a)=>add(p,new T.Group(),n,...a);
const ink=new T.LineBasicMaterial({color:'#222035',transparent:true,opacity:.92});
function edge(o,alpha=1){
 let g=o.geometry;if(!wire.has(g))wire.set(g,new T.EdgesGeometry(g,30));
 o.material.polygonOffset=true;o.material.polygonOffsetFactor=.12;o.material.polygonOffsetUnits=2;
 const e=new T.LineSegments(wire.get(g),ink); e.name='Outline';e.renderOrder=2;o.add(e);return o
}
function mesh(p,n,g,m,x,y,z,e=false){
 const o=add(p,new T.Mesh(g,m?.isMaterial?m:mat(String(m),m)),n,x,y,z);
 if(e)o.userData.edge=true;return o
}
function path(w,h,r){
 const a=w/2,b=h/2,s=new T.Shape();r=Math.max(.00001,Math.min(r,a-.0001,b-.0001));
 s.moveTo(a-r,b);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);
 s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,Math.PI*1.5);
 s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,Math.PI*1.5,Math.PI*2);
 s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.closePath();return s
}
function solid(s,d,bevel=0,res=6){
 const g=new T.ExtrudeGeometry(s,{depth:d-2*bevel,curveSegments:res,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3});
 return g.translate(0,0,bevel-d/2)
}
function box(p,n,w,h,d,r,m,x=0,y=0,z=0,e=false){
 let g=cache(['b',w,h,d,r].join(),()=>r>0?solid(path(w,h,r),d,0,r>4?12:r>1?6:3):new T.BoxGeometry(w,h,d));
 return mesh(p,n,g,m,x,y,z,e)
}
function rim(p,n,w,h,d,r,b,m,x=0,y=0,z=0,e=true){
 const g=cache(['r',w,h,d,r,b].join(),()=>{const s=path(w,h,r); s.holes.push(path(w-b*2,h-b*2,r-b));return solid(s,d,0,12)});
 return mesh(p,n,g,m,x,y,z,e)
}
function cyl(p,n,r,d,m,x=0,y=0,z=0,e=false){
 return mesh(p,n,cache('c'+r+'/'+d,()=>new T.CylinderGeometry(r,r,d,r>3?64:r>.5?32:16).rotateX(Math.PI/2)),m,x,y,z,e)
}
function ring(p,n,r,a,m,x=0,y=0,z=0){
 return mesh(p,n,cache('t'+r+'/'+a,()=>new T.TorusGeometry(r,a,8,r>4?80:40)),m,x,y,z)
}
function line(p,n,pts,r,m){
 let path=new T.CurvePath();for(let i=1;i<pts.length;i++)path.add(new T.LineCurve3(new T.Vector3(...pts[i-1]),new T.Vector3(...pts[i])));
 if(pts.length==2){
 let a=new T.Vector3(...pts[0]),b=new T.Vector3(...pts[1]),v=b.clone().sub(a);
 let o=cyl(p,n,r,v.length(),m,...a.lerp(b,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),v.normalize());return o}
 return mesh(p,n,new T.TubeGeometry(path,Math.max(12,pts.length*2),r,6,false),m,0,0,0)
}
function paint(p,n,w,h,r,x,y,z,pixels,draw,alpha=false){
 const c=document.createElement('canvas');c.width=pixels;c.height=Math.max(8,Math.round(pixels*h/w));let ctx=c.getContext('2d');draw(ctx,c.width,c.height);
 const tex=new T.CanvasTexture(c);tex.name=n;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 let g=r?new T.ShapeGeometry(path(w,h,r),14):new T.PlaneGeometry(w,h);
 if(r){let a=g.attributes.position,b=g.attributes.uv;for(let i=0;i<a.count;i++)b.setXY(i,a.getX(i)/w+.5,a.getY(i)/h+.5)}
 let m=new T.MeshBasicMaterial({map:tex,name:n,transparent:alpha,alphaTest:alpha?.07:0,depthWrite:!alpha});
 return mesh(p,n,g,m,x,y,z)
}
function text(p,n,str,w,h,color,x,y,z,font='bold 56px Arial'){
 return paint(p,n,w,h,0,x,y,z,Math.min(1024,Math.max(160,Math.ceil(w*36))),(c,W,H)=>{
 c.font=font;c.fillStyle=color;c.textBaseline='middle';c.textAlign='center';let m=c.measureText(str);c.scale(W/(m.width+3),H/(parseFloat(font.match(/[0-9.]+(?=px)/)?.[0])||56));c.fillText(str,(m.width+3)/2,(parseFloat(font.match(/[0-9.]+(?=px)/)?.[0])||56)/2)},true)
}
export const K={mat,group,mesh,box,cyl,ring,line,rim,text,paint,solid,path,edge};
