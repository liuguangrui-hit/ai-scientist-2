import * as T from './three.module.js'
import {chair} from './chair.js'
import {canvas} from './geometry.js'
const U=Math.SQRT1_2
export const loc=(x,y,r)=>[25+(r+x)*U,y,43+(r-x)*U]
export function vip({mat,tex,box,beam,quad,add,crest,rand}){
 const ceiling=mat(0x817d76),rail=mat(0x3f4446),inset=mat(0x313335)
 const porcelain=mat(0xd5cfc4,{map:tex(canvas(256,256,(c,w,h)=>{
   c.fillStyle='#ecebed';c.fillRect(0,0,w,h)
   for(let i=0;i<3200;i++){c.fillStyle=rand()<.5?'#f8ffff1a':'#28242a06';c.fillRect(rand()*256,rand()*256,rand()*6,rand()*6)}
   c.strokeStyle='#aca8a3';c.lineWidth=1;c.strokeRect(0,0,w,h)
 })),roughness:.63})
 const panel=mat(0xd8d1c5),lamp=mat(0xfff9ec,{emissive:0xfff8e8,emissiveIntensity:1.1})
 const window=mat(0xa4c1c8,{transparent:true,opacity:.16,depthWrite:false})
 const surround=(m,x,y,r,w,h,d)=>box(m,loc(x,y,r),[w,h,d],Math.PI/4)
 for(let x=-10;x<10;x++)for(let r=38;r<53;r++){
   if(Math.hypot(x,r)>52.9)continue
   quad(porcelain,loc(x,11.024,r+1),loc(x+1,11.024,r+1),loc(x+1,11.024,r),loc(x,11.024,r),new T.Color().setScalar(.93+rand()*.07))
 }
 surround(ceiling,0,14.02,46.8,21,.26,14.4)
 for(let j=0;j<5;j++){
   const r=39.85+j*3.34
   surround(panel,0,13.8,r,20.8,.31,.4)
   for(let i of [-1,1])surround(panel,i*3.95,12.46,r,.55,2.96,.68)
   for(let x of [-6.9,0,6.9]){surround(inset,x,13.84,r+1.49,3.8,.13,.35);surround(lamp,x,13.738,r+1.49,3.52,.082,.27)}
 }
 surround(panel,0,12.48,53.1,22,3,.25)
 for(let x of [-7,0,7]){
   surround(inset,x,12.16,52.94,2.8,2.31,.12)
   for(let s of [-1,1]){surround(rail,x+s*.68,12.11,52.85,1.29,2.14,.08);surround(panel,x+s*.57,12.03,52.78,.96,.046,.08)}
   surround(lamp,x,13.47,52.89,.65,.22,.08)
 }
 const seats=[],model=chair(crest)
 for(let s of [-1,1])for(let j=0;j<10;j++){
   const da=s*(1.37+j*.805)/37.61,angle=Math.PI/4+da
   const obj=model.clone();obj.name='VIP '+(s<0?'A':'B')+(j+1)
   obj.position.set(25+37.61*Math.sin(angle),11.035,43+37.61*Math.cos(angle))
   obj.rotation.y=angle+Math.PI;seats.push(obj);add(obj)
 }
 for(let i=-10;i<10;i++){
   let p=(n,y)=>[25+36.95*Math.sin(Math.PI/4+n*.027),y,43+36.95*Math.cos(Math.PI/4+n*.027)]
   if(i===-1||i===0)continue
   quad(window,p(i,11),p(i+1,11),p(i+1,11.79),p(i,11.79))
   beam(rail,p(i,11.81),p(i+1,11.81),.028)
   beam(rail,p(i,11),p(i,11.8),.024)
 }
 return {model,seats}
}
export function chairViewer(model,element){
 const r=new T.WebGLRenderer({canvas:element,alpha:true,antialias:true})
 r.setPixelRatio(Math.min(2,devicePixelRatio))
 const s=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.01,25)
 camera.position.set(-2.08,1.05,3.07);camera.lookAt(0,.58,0)
 const key=new T.DirectionalLight(0xffefd7,2.35);key.position.set(-2.8,4,3)
 const back=new T.DirectionalLight(0xd7e6ff,2.2);back.position.set(3,1.4,-2)
 s.add(model,new T.HemisphereLight(0xfffaff,0xe1e0e5,1.69),key,back)
 let sh=tex2()
 function tex2(){return new T.CanvasTexture(canvas(256,256,(c)=>{
   let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#100e09af');g.addColorStop(.6,'#20190c46');g.addColorStop(1,'#27272700');c.fillStyle=g;c.fillRect(0,0,256,256)
 }))}
 let floor=new T.Mesh(new T.PlaneGeometry(1.55,1.28),new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false}));floor.rotation.x=-Math.PI/2;s.add(floor)
 let last
 element.onpointerdown=e=>{last=e.clientX;element.setPointerCapture(e.pointerId)}
 element.onpointermove=e=>{if(last!=null){model.rotation.y+=(e.clientX-last)*.016;last=e.clientX;render()}}
 element.onlostpointercapture=()=>last=null
 function render(){let w=element.clientWidth,h=element.clientHeight;if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();r.setSize(w,h,false);r.render(s,camera)}}
 return render
}

