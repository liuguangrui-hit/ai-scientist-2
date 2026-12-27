import * as T from './three.js'
import {rad,clamp} from './workbench-force.js'
const V=T.Vector3
const makeCanvas=(w,h)=>{
 const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')
}
function texture(ctx){
 const t=new T.CanvasTexture(ctx.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
// Procedural studio with broad softboxes and a narrow backlight.
export function studio(renderer){
 const c=makeCanvas(512,256)
 const g=c.createLinearGradient(0,0,0,256)
 ;[[0,'#e1eafa'],[.36,'#50616a'],[.53,'#202d32'],[.65,'#112326'],[1,'#293e49']].forEach(([u,r])=>g.addColorStop(u,r))
 c.fillStyle=g;c.fillRect(0,0,512,256)
 for(const [x,y,w,h,col] of [[64,58,100,26,'#ffffff'],[216,95,13,65,'#b1e8ff'],[320,40,110,17,'#ffffff'],[438,90,30,50,'#7edde0']]){
  c.fillStyle=col;c.fillRect(x,y,w,h)
 }
 const input=texture(c)
 input.mapping=T.EquirectangularReflectionMapping
 const gtr=new T.PMREMGenerator(renderer)
 const env=gtr.fromEquirectangular(input).texture
 input.dispose();gtr.dispose()
 return env
}
// Coatings are screen materials only. Silhouette and ribs come from the CAD mesh.
function coating(p,b){
 const id=p.id,wing=!!p.wing_outline,w=b.max.x-b.min.x,h=b.max.y-b.min.y
 const c=makeCanvas(wing||id==='head'?1024:512,wing?384:512)
 const W=c.canvas.width,H=c.canvas.height
 c.scale(W/(w+2),-H/(h+2));c.translate(1-b.min.x,-b.max.y-1)
 function line(x,y,d,e,col,width=.4){
  c.beginPath();c.moveTo(x,y);c.lineTo(d,e);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function ring(x,y,r,col,width=.4,fill=false){
  c.beginPath();c.arc(x,y,r,0,2*Math.PI)
  if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 }
 function hex(x1,y1,x2,y2,r,col,width){
  c.strokeStyle=col;c.lineWidth=width;c.beginPath()
  const dy=Math.sqrt(3)*r
  for(let i=0;x1+i*1.5*r<x2;i++){
   for(let y=y1+(i%2)*dy/2;y<y2;y+=dy){
    const x=x1+1.5*r*i;c.moveTo(x+r,y)
    for(let v=1;v<=6;v++)c.lineTo(x+Math.cos(v*Math.PI/3)*r,y+Math.sin(v*Math.PI/3)*r)
   }
  }
  c.stroke()
 }
 const shade=c.createLinearGradient(b.min.x,b.max.y,b.max.x,b.min.y)
 ;(wing?['#61c9d4','#b0eef1','#69bccc']:['#a0afb6','#e0eef0','#a5bcc5']).forEach((col,i)=>shade.addColorStop(i/2,col))
 c.fillStyle=shade;c.fillRect(b.min.x-1,b.min.y-1,w+2,h+2)
 const dark='#1b303a',accent='#36ebd3',ice='#9ff7ed'
 if(wing){
  const pts=p.wing_outline
  c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.closePath()
  c.lineWidth=1.5;c.strokeStyle=dark;c.stroke()
  c.save();c.clip()
  hex(b.min.x-2,b.min.y-2,b.max.x+3,b.max.y+3,1.37,'#1760739c',.071)
  const sx=Math.sign(p.origin[0]),xb=sx*37,xe=sx*(Math.max(...pts.map(([x])=>Math.abs(x)))-2)
  const yo=p.origin[1],ye=pts.reduce((m,v)=>Math.abs(m[0])>Math.abs(v[0])?m:v)[1]
  for(let j=1;j<=11;j++){
   const t=j/13,x=xb+(xe-xb)*t,y=yo+(ye-yo)*t
   line(x,y,x+sx*10,y+14,'#2c6c7d',.23)
   line(x,y,x+sx*12,y-12,'#307487',.2)
  }
  line(xb,yo,xe,ye,'#40687a',.56)
  line(xb,yo+.5,xe,ye+.5,ice,.2)
  c.restore()
  const x=sx*27
  ring(x,yo,5,dark,.5,true);ring(x,yo,3.5,accent,.48);ring(x,yo,2.6,'#538593',.6);ring(x,yo,1.7,'#182e35',.5,true)
  for(let i=0;i<6;i++)ring(x+Math.sin(i*Math.PI/3)*4.38,yo+Math.cos(i*Math.PI/3)*4.38,.23,'#dce7ed',0,true)
 }else if(id==='head'){
  line(0,24,0,60,dark,6)
  for(const [x,y] of p.eyes){
   const z=c.createRadialGradient(x-2,y+1,1,x,y,9)
   z.addColorStop(0,'#86f8f8');z.addColorStop(.55,'#098e9e');z.addColorStop(.92,'#095366');z.addColorStop(1,'#172c3c')
   ring(x,y,9.6,dark,0,true);ring(x,y,9,z,0,true)
   c.save();c.clip();hex(x-11,y-11,x+11,y+11,.57,'#123a4f',.072);c.restore()
   ring(x,y,8.8,accent,.15)
  }
  for(let i=0;i<5;i++)line(-1.5,35+i*2,1.5,35+i*2,accent,.68)
 }else if(id==='body'){
  for(const x of [-17,17]){line(x,-27,x,27,dark,6);line(x,-27,x,27,'#527688',.35)}
  for(const y of [-19,19])line(-22,y,22,y,dark,1.1)
  line(0,-26,0,26,dark,18)
  for(let i=-6;i<=6;i++){if(Math.abs(i)>3){line(-5,i*3,5,i*3,'#5a7684',1.15);line(-2,i*3,2,i*3,accent,1)}}
  for(const [r,col,ww] of [[11,dark,1.3],[9.9,'#b0ced1',.7],[8.9,accent,.45],[7,'#587885',1.45],[5,dark,1],[3,'#45c8c2',.55]])ring(0,0,r,col,ww)
  for(let i=0;i<36;i++){const a=i*Math.PI/18;line(Math.sin(a)*6.7,Math.cos(a)*6.7,Math.sin(a)*7.6,Math.cos(a)*7.6,'#0f2937',.22)}
  c.save();c.scale(1,-1);c.font='bold 2.6px monospace';c.fillStyle='#dbeeed';c.textAlign='center';c.fillText('AX-4',0,1);c.restore()
 }else if(id==='legs'){
  c.fillStyle='#657f8d';c.fillRect(-80,-75,160,150)
  for(let s of [-1,1])for(let j=0;j<4;j++){line(s*(19+j*8),-70,s*(19+j*8),70,dark,3);line(s*(20+j*8),-70,s*(20+j*8),70,accent,.63)}
 }else{
  const y=p.origin[1]
  line(0,y+1,0,y-10,dark,33)
  for(let j=1;j<=3;j++)line(-15,y-2*j,15,y-2*j,accent,.68)
  line(-14,y-23,14,y-23,dark,1.35)
  line(0,y-10,0,y-23,'#8198a2',.25)
  for(const s of [-1,1])line(s*5,y-12,s*5,y-19,dark,.55)
  c.save();c.scale(1,-1);c.font='bold 2.8px monospace';c.textAlign='center';c.fillStyle=dark;c.fillText('0'+id.slice(1),0,-y+18);c.restore()
 }
 c.resetTransform();c.fillStyle='white';c.fillRect(0,0,12,12)
 return texture(c)
}
export function makePart(p){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p.vertices,3));geo.setIndex(p.indices);geo.computeBoundingBox()
 const box=geo.boundingBox
 const g=geo.toNonIndexed(),position=g.attributes.position,base=position.array.slice()
 g.computeVertexNormals();geo.dispose()
 const uv=[],rgb=[],colors=new T.Color(),o=new V(...p.origin),axis=new V(...p.axis)
 const wing=!!p.wing_outline,tail=p.id.startsWith('T')
 const coatingMap=coating(p,box)
 const arm=[],panel=[],special=[]
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const u=-axis.x*(x-o.x)-axis.y*(y-o.y),v=axis.y*(x-o.x)-axis.x*(y-o.y)
  const isArm=p.id!=='body'&&u>=-.001&&Math.abs(v)<=5.25&&Math.abs(z-o.z)<=4.55
  const nz=Math.abs(g.attributes.normal.getZ(i))
  let col=nz<.2?0x9aafba:0xf7fcff,blank=isArm
  if(isArm){
   col=0xffc776
   const t=clamp(u/10,0,1)
   arm.push({i,u,v,t,sg:Math.sign(v)})
  }
  else if(wing&&Math.abs(x)>=32){
   const j=3*Math.floor(i/3)
   const zm=(base[j*3+2]+base[j*3+5]+base[j*3+8])/3
   if(zm>12.61){col=nz>.5?0x355a6b:0x263c4d;blank=true}
   panel.push(i)
  }else if(tail&&y<o.y-2.95)panel.push(i)
  else if(p.id==='head'&&z>17){col=0xffffff}
  else if(nz<.1&&z<10){col=0x566a78;blank=true}
  if(blank)uv.push(5/coatingMap.image.width,1-5/coatingMap.image.height)
  else uv.push((x-box.min.x+1)/(box.max.x-box.min.x+2),(y-box.min.y+1)/(box.max.y-box.min.y+2))
  colors.setHex(col);rgb.push(colors.r,colors.g,colors.b)
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const material=new T.MeshStandardMaterial({map:coatingMap,vertexColors:true,metalness:wing?.3:.39,roughness:p.id==='head'?.21:.32,side:T.DoubleSide,envMapIntensity:1.22})
 const object=new T.Mesh(g,material);object.name=p.id;object.matrixAutoUpdate=false
 object.castShadow=object.receiveShadow=true
 const center=new V(...p.center)
 return {p,object,g,position,base,rgb,arm,panel,special,box,wing,tail,o,axis,center}
}
export function socketVertices(entries){
 for(const part of Object.values(entries)){
  if(part.p.id==='body')continue
  const parent=entries[part.p.parent]||entries.body,{axis:a,o}=part
  for(let i=0;i<parent.position.count;i++){
   const x=parent.base[i*3]-o.x,y=parent.base[i*3+1]-o.y,z=parent.base[i*3+2]-o.z
   const u=-a.x*x-a.y*y,v=a.y*x-a.x*y
   if(u<-.02||u>12.7||Math.abs(z)>12.01||Math.abs(v)>6.61)continue
   const window=(Math.abs(u-9.5974)<.005||Math.abs(u-12.55)<.005)&&Math.abs(z)>=2.99&&Math.abs(v)>=2.49
   const slot=Math.abs(z)<4.8&&Math.abs(v)<=5.48&&(Math.abs(Math.abs(v)-4.5)<.04||Math.abs(Math.abs(v)-5.43)<.04||Math.abs(Math.abs(z)-4.75)<.04)
   if(window||slot)parent.special.push({i,a,o,u,v,z})
  }
 }
}
const scale=[0x2d75d4,0x18cab6,0xf2c554,0xff655e].map(q=>new T.Color(q))
const shade=new T.Color()
export function deform(part,s,displacement,hot,sim){
 const {p,o,axis:a,position,g,base,arm,panel,wing,tail,rgb,special}=part,k=s.params
 const wingAngle=rad(s.flap)*(p.id[1]==='H'?-1:1),tailAngle=rad(s.tail),color=g.attributes.color
 const h=k.y+k.c,H=h-.93
 position.array.set(base)
 const end=k.L+.5+h/Math.tan(rad(k.alpha)),bevel=k.L-h/Math.tan(rad(60))
 for(const {i,u,v,t,sg} of arm){
  let U=t*k.L,V=Math.abs(v)
  if(u>10.51)U=end
  else if(u>10.01)U=k.L+.5
  else if(Math.abs(u-(10-.93/Math.tan(rad(60))))<.015)U=bevel
  if(V>4.27)V+=H
  else if(V<4.22)V-=(k.r-.55)*1.8*t
  const q=clamp(U/bevel,0,1)
  const Y=sg*(V-displacement*q*q*(3-2*q))
  position.setXYZ(i,o.x-a.x*U+a.y*Y,o.y-a.y*U-a.x*Y,base[3*i+2])
  if(hot){
   const bins=sim.cloud,idx=clamp(Math.round(t*(bins.length-1)),0,bins.length-1)
   const v0=clamp(bins[idx][1]*3*hot,0,2.999),b=Math.floor(v0)
   shade.copy(scale[b]).lerp(scale[b+1],v0-b);color.setXYZ(i,shade.r,shade.g,shade.b)
  }else color.setXYZ(i,rgb[i*3],rgb[i*3+1],rgb[i*3+2])
 }
 for(const {i,a,o,u,v,z} of special){
  const U=u+(u>12.5?end-(10.5+.93/Math.tan(rad(30))):u>9.3?k.L-10-(k.y-.68)/Math.tan(rad(60))-(k.c-.25):0)
  const Y=v+Math.sign(v)*(Math.abs(Math.abs(v)-5.43)<.04?H+k.c-.25:Math.abs(Math.abs(v)-4.5)<.04?k.c-.25:0)
  position.setXYZ(i,o.x-a.x*U+a.y*Y,o.y-a.y*U-a.x*Y,o.z+z+(Math.abs(Math.abs(z)-4.75)<.04?Math.sign(z)*(k.c-.25):0))
 }
 if(wing)for(const i of panel){
  const x=base[3*i],z=base[3*i+2]-12.3,r=Math.abs(x)-36.5,ang=wingAngle*clamp((r+4.5)/9,0,1)
  position.setXYZ(i,Math.sign(x)*(36.5+r*Math.cos(ang)-z*Math.sin(ang)),base[3*i+1],12.3+r*Math.sin(ang)+z*Math.cos(ang))
 }
 if(tail&&tailAngle)for(const i of panel){
  const x=position.getX(i),y=position.getY(i)-(o.y-6.5),angle=tailAngle*clamp((3.5-y)/7,0,1)
  position.setXYZ(i,x*Math.cos(angle)-y*Math.sin(angle),o.y-6.5+x*Math.sin(angle)+y*Math.cos(angle),position.getZ(i))
 }
 position.needsUpdate=color.needsUpdate=true
 g.computeVertexNormals();g.computeBoundingSphere()
}
