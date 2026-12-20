import * as T from '../vendor/three.module.js';
import {smooth} from './model.js';
const pi=Math.PI;
export function annotate(c,a,cam,v,manual){
 const w=c.clientWidth,h=c.clientHeight,ratio=Math.min(2,1800/w);
 if(c.width!==Math.round(w*ratio)||c.height!==Math.round(h*ratio)){c.width=Math.round(w*ratio);c.height=Math.round(h*ratio)}
 const g=c.getContext('2d');g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w,h);
 if(manual)return;
 const k=Math.min(w/518,h/370),px=w/(cam.right-cam.left);
 function proj(o,x=0,y=0,z=0){
  const p=new T.Vector3(x,y,z).applyMatrix4(o.matrixWorld).project(cam);return [(1+p.x)*w/2,(1-p.y)*h/2]
 }
 function note(s,x,y,col,alpha,sz=17){
  if(alpha<=.001)return;
  g.save();g.globalAlpha=alpha;g.font='600 '+(sz*k)+'px "Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='rgba(255,249,233,.87)';g.lineWidth=3.2*k;
  const half=g.measureText(s).width/2+4*k; x=Math.max(half,Math.min(w-half,x));g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y);g.restore()
 }
 function call(o,txt,dx,dy,alpha){
  if(alpha<=0)return;const [x,y]=proj(o);
  g.save();g.globalAlpha=alpha;g.lineWidth=.92*k;g.setLineDash([1*k,2.2*k]);g.strokeStyle='#484151';
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx*k*.74,y+dy*k*.74);g.stroke();g.restore();
  note(txt,x+dx*k,y+dy*k,'#24243a',alpha,16.6)
 }
 call(a.fc,'飞控板',-164,-36,Math.max(v.labels,v.boardFocus*smooth(v.l,.47,.62)));
 call(a.gps,'GPS',50,-7,v.labels);call(a.bat,'电池',78,7,v.labels);
 const m1=a.motors[1];call(m1.stator,'铜线圈',-59,10,v.poleLabels);call(m1.bell,'磁铁',61,-42,v.poleLabels);
 function arc(x,y,r,start,end,col,lw,alpha){
  let sign=Math.sign(end-start);g.save();g.translate(x,y);g.scale(r,r*.588);g.globalAlpha=alpha;
  const ln=lw*k/r;
  for(let i=0;i<2;i++){
   g.lineWidth=ln*(i?.76:1.2);g.strokeStyle=i?col:'#242338';g.lineCap='round';g.beginPath();g.arc(0,0,1,start,end,sign<0);g.stroke();
  }
  g.rotate(end);g.beginPath();g.moveTo(1-ln*1.45,-sign*ln*.3);g.lineTo(1+ln*1.45,-sign*ln*.3);g.lineTo(1,sign*ln*3.22);g.closePath();g.fillStyle=col;g.lineWidth=ln*.24;g.fill();g.strokeStyle='#352830';g.stroke();g.restore()
 }
 const mid=proj(a.body,0,27,0);
 for(let [i,m] of a.motors.entries()){
  const alpha=Math.min(1,v.rate/.62);if(alpha<.001)continue;
  const [x,y]=proj(m.hub,0,2.2,0),r=75*px,red=m.spin<0,clr=red?'#e6573e':'#3d81d8';
  const boost=i>=2?v.forward+(red?v.bias:0):red?v.bias:0;
  g.save();g.translate(x,y);g.scale(r,r*.588);g.globalAlpha=alpha;g.fillStyle=red?'rgba(170,92,78,.22)':'rgba(79,116,156,.23)';
  g.lineWidth=.48*k/r;g.strokeStyle='rgba(45,47,67,.45)';g.beginPath();g.arc(0,0,1,0,2*pi);
  if(boost>.001){g.shadowColor='rgba(255,145,0,'+boost+')';g.shadowBlur=16*k;g.lineWidth=2*k/r;g.strokeStyle='rgba(250,148,28,'+boost+')'}
  g.fill();g.stroke();g.shadowBlur=0;
  g.fillStyle='rgba(45,48,67,.093)';
  for(let u of [.29,.44]){g.beginPath();g.arc(0,0,u,0,2*pi);g.fill()}
  g.rotate(-v.spin[i]*m.spin*.45);
  for(let j=0;j<2;j++){g.rotate(pi);g.beginPath();g.arc(0,0,.93,-.46,.52);g.arc(0,0,.59,.52,-.46,true);g.fill()}g.restore();
  const b=Math.atan2((y-mid[1])/.588,x-mid[0]),dr=-m.spin;
  arc(x,y,r*.86,b-dr*.88,b+dr*.88,clr,3.4,v.arrows);
  note(boost>.12?'加速':red?'顺':'逆',x+.48*r*Math.cos(b),y+.30*r*Math.sin(b),boost>.12?'#b55d17':red?'#bc392c':'#2365b7',v.arrows,boost>.12?13.8:15.5)
 }
 if(v.torque>.001){
  const [x,y]=proj(a.body,0,69,0);
  arc(x,y,62*px,3.08,5.94,'#e65c41',4.45+3*v.bias,v.torque);arc(x,y,62*px,0,2.84,'#488ee3',4.45-1.65*v.bias,v.torque);
  note('反扭矩抵消',x-168*k,y+29*k,'#56586a',v.torque*(1-smooth(v.f,0,.1))*smooth(v.h,.64,.78),16.6)
 }
}


