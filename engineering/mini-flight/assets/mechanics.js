import * as T from './three.module.js'
import {chassis,camera,group,box,cyl,D} from './parts.js'
import {electronics} from './electronics.js'
import {rotors} from './rotors.js'
export const V=(...v)=>new T.Vector3(...v)
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const defaults={front:100,rear:100,battery:0,yaw:0,pitch:0,roll:0,explode:0,axis:'X',cut:0,wall:.85,rib:2.4,prop:4.7,capacity:2250,offset:0,alt:0,wind:0,x:0,y:0,z:0,rx:0,ry:0,rz:0,mode:'orbit',avatar:false,proxy:false,field:'none',time:100,layer:100,pcb:false}
export const names={shell:'上机壳',frame:'底壳与骨架',board:'飞控与图传',gps:'GNSS 天线',battery:'双芯电池包',camera:'三轴云台',FL:'左前机臂',FR:'右前机臂',RL:'左后机臂',RR:'右后机臂'}
export function createAircraft(){
 const rig=new T.Group,body=group(rig,'Airframe',0,-23,0)
 const {shell,frame,walls}=chassis(body),board=group(body,'Controller',0,34,17),gps=group(body,'GNSS',0,40,-34),battery=group(body,'Battery',0,23,-30)
 electronics(board,gps,battery)
 const packTop=group(battery,'Pack lid')
 for(const o of [...battery.children])if(/Main casing|Label|mark|Title|Battery type|Divider|Cell chemistry|Warning|Pictogram|LED|Button|Power key/.test(o.name))packTop.add(o)
 const cam=camera(body),motors=rotors(body),parts={shell,frame,board,gps,battery,camera:cam.g}
 const springs=battery.children.filter(o=>/Release|Grip/.test(o.name)).map(o=>[o,o.position.x])
 const frameWeb=group(body,'Honeycomb')
 for(const side of [-1,1]){
  box(frame,'Shoulder',side*30.6,22,32,8.8,3,8,0xb7bbc3,.85)
  cyl(frame,'Knuckle',side*32.1,27.9,31.8,2.88,11.25,0xb7bbc3)
  box(frame,'Aft pin',side*29,14,-40,9.4,7,9.6,0xb7bbc3,1.4)
  box(frameWeb,'Longeron',side*16,9.4,0,1.1,2.5,85,0x657780)
  for(let i=0;i<6;i++)box(frameWeb,'Truss',side*8,9.4,i*13-32,.8,2.5,20.6,0x657780).rotation.y=side*(i%2?1:-1)*.887
  for(let j=0;j<5;j++)box(shell,'Stiffener',side*12,45.05,14*j-32,11.8,2.24,.58,0x9daeb7,.2)
  for(let i=0;i<3;i++)box(shell,'Louvre',side*16,47.04,33-i*3,8,.22,1.1,0x52616e,.1)
  box(shell,'Latch datum',side*10,47.03,-26,5,.18,.8,0x7d878d,.07)
 }
 parts.web=frameWeb;names.web='镂空承力框'
 for(const m of motors){
  parts[m.id]=m.arm
  const h=m.F?37.5:14.4
  m.home=m.arm.position.clone();m.home.y=h;m.axis=V(0,Math.cos(m.F?0:3*D),Math.sin(m.F?0:3*D))
  m.arm.children.forEach(o=>o.position.y-=h)
  m.q0=new T.Quaternion().setFromAxisAngle(V(0,1,0),m.open*D)
  m.pos=m.mountNode.position.clone()
 }
 const pick=[]
 for(const [id,g] of Object.entries(parts))g.traverse(o=>{if(o.isMesh){o.userData.id=id;o.material.side=T.DoubleSide;pick.push(o)}})
 let prior=-1
 function pose(s){
  const e=s.explode/100,p=s.battery/100
  // Stagger fastener groups so the pack and lid clear their seats first.
  const travel=(start,end)=>{const t=clamp((e-start)/(end-start));return t*t*(3-2*t)}
  const lid=travel(0,.68),pack=travel(0,.58),boardOut=travel(.2,.85),keel=travel(.3,.9),motorOut=travel(.52,1)
  rig.position.set(s.x,s.y,s.z);rig.rotation.set(s.rx*D,s.ry*D,s.rz*D,'YXZ')
  shell.position.set(0,lid*96,-lid*8);board.position.y=34+boardOut*45;gps.position.set(0,40+boardOut*57,-34-boardOut*59)
  frame.position.y=-keel*43;frameWeb.position.y=-travel(.5,1)*14
  battery.position.z=-30-105*Math.max(pack,clamp((p-.08)/.92));packTop.position.y=36*travel(.38,.86)
  for(const [o,x] of springs)o.position.x=x-Math.sign(x)*clamp(p/.08)*.72
  cam.g.position.set(s.offset,-e*18,e*51);cam.yaw.rotation.y=s.yaw*D;cam.roll.rotation.z=s.roll*D;cam.head.rotation.x=s.pitch*D
  if(s.wall!==prior){
   for(const {surface,skin} of walls){surface.geometry.dispose();surface.geometry=skin(s.wall)}
   for(const m of motors){m.spar.geometry.dispose();m.spar.geometry=m.tube(s.wall)}
   prior=s.wall
  }
  const blade=clamp((Math.min(s.front,s.rear)-80)/20)
  for(const m of motors){
   const f=clamp((m.F?s.front:s.rear)/80)
   m.arm.position.copy(m.home).add(V(m.side*keel*25,0,(m.F?1:-1)*keel*14))
   m.arm.quaternion.setFromAxisAngle(m.axis,(m.closed-m.open)*(1-f)*D).multiply(m.q0)
   m.bell.position.y=4.9+12*motorOut;m.hub.position.y=9.8+28*motorOut
   // Aft propeller parking detent clears both hull and folded front spar.
   m.hub.rotation.y=(-90-(m.F?0:8*m.side)*(1-f))*D
   m.blades[0].rotation.y=-85.3*D*(1-blade);m.blades[1].rotation.y=(180+85.3*(1-blade))*D
   for(const b of m.blades){const a=b.children[0];a.scale.z=(s.prop*12.7-5)/70;a.scale.x=s.prop/5.6}
   for(const {brace,h,base,top} of m.braces){
    brace.visible=s.rib>0;brace.scale.y=Math.max(.01,s.rib)
    brace.position.y=h+(top?1:-1)*(base-s.wall-s.rib/2)
   }
  }
  rig.updateMatrixWorld(true)
 }
 pose(defaults)
 return {rig,body,pose,parts,cam,motors,pick}
}
// Front and rear share a sequential interlock. Propellers fan only after both pins seat.
export function fold(s,id,v){
 if(id==='front'){
  s.front=v
  if(v<80)s.rear=0
  else if(v>80)s.rear=v
 }else{
  s.rear=v
  if(v>0)s.front=v<80?80:v
  else s.front=Math.min(80,s.front)
 }
}
export function sequence(s,t){
 const v=clamp(t)*180
 s.front=v<80?v:v>160?v-80:80;s.rear=clamp(v-80,0,100)
}
export function boxes(aircraft){
 const out=[]
 for(const m of aircraft.motors){
  for(const obj of [m.spar,m.mountNode.children[0],m.drum.children[0],...m.blades.map(b=>b.children[0])]){
   const g=obj.geometry;if(!g.boundingBox)g.computeBoundingBox()
   out.push({id:m.id,box:g.boundingBox.clone().applyMatrix4(obj.matrixWorld),obj})
  }
 }
 return out
}
export function bvh(list){
 const box=new T.Box3;for(const n of list)box.union(n.box)
 if(list.length===1)return list[0]
 const size=box.getSize(V()),axis=size.x>size.y&&size.x>size.z?'x':size.y>size.z?'y':'z'
 list.sort((a,b)=>a.box.min[axis]+a.box.max[axis]-b.box.min[axis]-b.box.max[axis])
 const i=list.length>>1
 return {box,l:bvh(list.slice(0,i)),r:bvh(list.slice(i))}
}
export function pairs(a,b,hit){
 if(!a.box.intersectsBox(b.box))return
 if(a===b){
  if(a.l){pairs(a.l,a.l,hit);pairs(a.r,a.r,hit);pairs(a.l,a.r,hit)}
 }else if(a.l){pairs(a.l,b,hit);pairs(a.r,b,hit)}
 else if(b.l){pairs(a,b.l,hit);pairs(a,b.r,hit)}
 else hit(a,b)
}
