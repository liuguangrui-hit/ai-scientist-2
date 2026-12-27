import * as T from './three.js'
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), rad=Math.PI/180
const X=V(1),rot=(a)=>new T.Quaternion().setFromAxisAngle(X,a*rad),between=(a,b)=>new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize())
const matrix=(o,p,q)=>new T.Matrix4().makeTranslation(...p).multiply(new T.Matrix4().makeRotationFromQuaternion(q)).multiply(new T.Matrix4().makeTranslation(-o.x,-o.y,-o.z))
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),mix=(a,b,k)=>a.clone().lerp(b,k),delta=(a,b)=>a.clone().sub(b)
const smooth=(a,b,x)=>{let f=clamp((x-a)/(b-a),0,1);return f*f*(3-2*f)}
const side=(v,i)=>V(i*v.x,v.y,v.z)
export const ref={
hip:V(.095,.92,.0),knee:V(.095,.5,.005),ankle:V(.095,.08,.0),shoulder:V(.189,1.422,0),elbow:V(.223,1.131,.007),wrist:V(.242,.88,.027),palm:V(.245,.79,.033),sacrum:V(0,.987,-.026),l4:V(0,1.0155,-.016),neck:V(0,1.49,-.03),head:V(0,1.63,0)
}
const {hip,knee,ankle,shoulder,elbow,wrist,palm,sacrum,l4,neck,head}=ref
const axis=V(0,hip.y,hip.z)
export function pose(s){
 const seg={},points={},sp=[];let add=(id,o,p,q)=>seg[id]=matrix(o,p,q)
 let factor=s.height/175,k=s.knee,a=s.angle,tilt=a*.60
 for(const i of [-1,1]){
  let A=side(ankle,i),B=side(knee,i),C=side(hip,i)
  // Open stance: abduct each thigh about its hip; shift the lower leg as one rigid chain.
  const spread=.081+.131*Math.sin(Math.min(k,90)*rad)+.061*clamp((30-s.reach)/10,0,1),Q=rot(-.67*k).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),i*Math.asin(spread/(C.y-B.y))))
  let shifted=A.clone().add(V(i*spread)),K=delta(B,A).applyQuaternion(rot(.33*k)).add(shifted),H=delta(C,B).applyQuaternion(Q).add(K)
  add('foot'+i,A,shifted,rot(0));add('shank'+i,A,shifted,rot(.33*k));add('thigh'+i,B,K,Q)
  Object.assign(points,{['ankle'+i]:shifted,['knee'+i]:K,['hip'+i]:H})
 }
 let H=mix(points.hip1,points['hip-1'],.5)
 add('pelvis',axis,H,rot(tilt))
 let prev=sacrum.clone(),joint=prev.clone().applyMatrix4(seg.pelvis)
 for(let j=0;j<=24;j++){
  let f=j/24,source=mix(sacrum,neck,f),incl=tilt+(a-tilt)*(1.14*f**.56)
  joint.add(delta(source,prev).applyQuaternion(rot(incl)))
  add('v'+j,source,joint,rot(incl));sp.push(joint.clone());prev=source
 }
 const lumbar=l4.clone().applyMatrix4(seg.v2),C=neck.clone().applyMatrix4(seg.v24)
 add('head',neck,C,rot(a*.76));points.head=head.clone().applyMatrix4(seg.head);points.neck=C;points.hips=H;points.lumbar=lumbar;points.sacrum=sp[0]
 let box=V(s.pose==='asym'?-.18/factor:0,0,lumbar.z+s.reach*.01/factor)
 let Z=shoulder.clone().applyMatrix4(seg.v22),arm=elbow.distanceTo(shoulder)+wrist.distanceTo(elbow)+palm.distanceTo(wrist)
 let dz=Math.abs(box.z-Z.z)
 box.y=Math.max(.113,Z.y-Math.sqrt(Math.max(.02,(arm*.955)**2-dz*dz-(Math.abs(box.x)+.025)**2))-.175)
 for(const i of [-1,1]){
  let base=side(shoulder,i),E0=side(elbow,i),W0=side(wrist,i),P0=side(palm,i)
  let S=base.clone().applyMatrix4(seg.v22),B=box.clone().add(V(.123*i,.175,0))
  let upper=base.distanceTo(E0),lower=E0.distanceTo(P0),D=delta(B,S),d=clamp(D.length(),Math.abs(upper-lower)+.001,upper+lower-.0001)
  D.normalize()
  let p=(upper**2-lower**2+d**2)/(2*d),n=V(i*.42,0,-1)
  n.addScaledVector(D,-n.dot(D)).normalize()
  let E=S.clone().addScaledVector(D,p).addScaledVector(n,Math.sqrt(Math.max(0,upper**2-p*p)))
  let P=S.clone().addScaledVector(D,d),q=between(delta(P0,E0),delta(P,E))
  add('upper'+i,base,S,between(delta(E0,base),delta(E,S)));add('fore'+i,E0,E,q)
  let W=W0.clone().applyMatrix4(seg['fore'+i]);add('hand'+i,W0,W,q)
  Object.assign(points,{['shoulder'+i]:S,['elbow'+i]:E,['wrist'+i]:W,['palm'+i]:P})
 }
 points.box=box
 return {seg,points,sp}
}
export function skinID(x,y,z,{region,side:sign,layer},fixed=false){
 let i=sign||Math.sign(x)||1,r=region
 if(layer==='skin'&&r==='torso'){
  if(y>neck.y+.02)r='head'
 }
 const pair=(a,b,v)=>v<=.001?[a,a,0]:v>=.999?[b,b,0]:[a,b,v]
 let w=fixed?.0001:.055
 if(r==='foot')return ['foot'+i,'foot'+i,0]
 if(r==='leg'){
  if(y<ankle.y+w)return pair('foot'+i,'shank'+i,smooth(ankle.y-w,ankle.y+w,y))
  if(y<knee.y+2*w)return pair('shank'+i,'thigh'+i,smooth(knee.y-w,knee.y+w,y))
  return pair('thigh'+i,'pelvis',smooth(hip.y-w,hip.y+w,y))
 }
 if(r==='arm'||r==='hand'){
  if(y<wrist.y+w)return pair('hand'+i,'fore'+i,smooth(wrist.y-w,wrist.y+w,y))
  if(y<elbow.y+2*w)return pair('fore'+i,'upper'+i,smooth(elbow.y-w,elbow.y+w,y))
  return pair('upper'+i,'v22',smooth(shoulder.y-w*.3,shoulder.y+w,y))
 }
 if(r==='head'||y>neck.y+.045)return ['head','head',0]
 if(r==='pelvis'||y<=sacrum.y)return ['pelvis','pelvis',0]
 const u=clamp((y-sacrum.y)/(neck.y-sacrum.y)*24,0,24),j=Math.floor(u)
 if(fixed)return ['v'+Math.round(u),'v'+Math.round(u),0]
 return pair('v'+j,'v'+Math.min(24,j+1),u-j)
}
/** Sample the offset back curve by physical arclength, retaining both 480 mm strip ends. */
export function leafPath(sp,angle,i,clampMM=25){
 const c=clampMM*.001,src=sp.map((p,j)=>V(i*.095,0,-.15).applyQuaternion(rot(angle*(.6+.456*(j/24)**.56))).add(p)),arc=[0]
 for(let j=1;j<src.length;j++)arc.push(arc[j-1]+src[j].distanceTo(src[j-1]))
 const at=d=>{
  let j=1
  while(j<arc.length-1&&d>arc[j])j++
  return mix(src[j-1],src[j],(d-arc[j-1])/(arc[j]-arc[j-1]))
 }
 const span=.48-c
 return {back:Array.from({length:21},(_,j)=>at(j*span/20)),bottom:at(-c*.5),top:at(span+c*.5),angles:[0,span].map(d=>{let v=at(d+.002).sub(at(d-.002));return Math.atan2(v.z,v.y)/rad})}
}

