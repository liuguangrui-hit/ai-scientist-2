import * as T from './three.js'
const cache=new Map()
function rounded(Path,x,y,w,h,d){
 let p=new Path(),r=d,l=x-w/2,t=y+h/2,b=y-h/2,e=x+w/2
 p.moveTo(l+r,b);p.lineTo(e-r,b);p.absarc(e-r,b+r,r,-Math.PI/2,0,false)
 p.lineTo(e,t-r);p.absarc(e-r,t-r,r,0,Math.PI/2,false)
 p.lineTo(l+r,t);p.absarc(l+r,t-r,r,Math.PI/2,Math.PI,false)
 p.lineTo(l,b+r);p.absarc(l+r,b+r,r,Math.PI,1.5*Math.PI,false);p.closePath()
 return p
}
export function support(type,c=25){
 const id=type+c;if(cache.has(id))return cache.get(id)
 let cap=type==='cap',chest=type==='chest',w=cap?62:chest?140:180,h=cap?c:chest?58:64,d=cap?12:chest?8:9
 let outline=rounded(T.Shape,0,0,w,h,cap?3:chest?10:12)
 for(let i of [-1,1]){
  let hole=new T.Path();hole.absarc(25.5*i,0,2.2,0,Math.PI*2,true);outline.holes.push(hole)
  if(!cap){
   outline.holes.push(rounded(T.Path,i*41,0,12,24,5))
   outline.holes.push(rounded(T.Path,i*(w/2-14),0,6,27,2))
  }
 }
 // Cap bridges the 40.4 mm central groove with a 9.4 mm web. Two contact lands are separate.
 let depth=cap?9.4:d
 let g=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false,curveSegments:6})
 g.translate(0,0,-depth*.5);g.scale(.001,.001,.001);cache.set(id,g);return g
}

// Right posterior pelvic shell, 180 × 64 mm. Ink is part of the PA12 shader.
// Keep the other face, slot walls, and the paired left shell unprinted.
export function pelvicFinish(base){
 const g=support('pelvis').clone(),{position:p,normal:n,uv}=g.attributes
 for(let k=0;k<p.count;k++){
  if(n.getZ(k)<-.999)uv.setXY(k,.5-p.getX(k)/.180,.5+p.getY(k)/.064)
  else uv.setXY(k,.01,.01)
 }
 const canvas=document.createElement('canvas')
 canvas.width=2160;canvas.height=768
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.scale(12,12);ctx.translate(90-44.5,32-22.5)
 ctx.fillStyle='#525d60'
 ctx.beginPath();ctx.moveTo(-15.5,0);ctx.lineTo(-12.9,-2.6);ctx.lineTo(-10.3,0);ctx.lineTo(-12.9,2.6);ctx.closePath();ctx.fill()
 ctx.font='bold 6px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText('CANTUS',3.4,.22,23.8)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const finish=base.clone();finish.map=map;finish.roughness=.57;finish.metalness=.16
 return {g,finish}
}
