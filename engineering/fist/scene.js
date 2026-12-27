import * as T from './assets/three.module.js'
const V=(...a)=>new T.Vector3(...a),mm=Math.PI/180
export function hand(host,s,rig,data,metrics,poseAngles){
 const canvas=host.querySelector('canvas'),scene=new T.Scene(),camera=new T.OrthographicCamera(-140,140,140,-140,1,1800)
 const render=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 render.setPixelRatio(Math.min(2,devicePixelRatio));render.localClippingEnabled=true;render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.02
 camera.position.set(0,0,650)
 const bg=document.createElement('canvas');bg.width=bg.height=512
 const paint=bg.getContext('2d'),gradient=paint.createRadialGradient(255,215,2,255,215,330)
 gradient.addColorStop(0,'#233a3e');gradient.addColorStop(.69,'#0e191e');gradient.addColorStop(1,'#090f12')
 paint.fillStyle=gradient;paint.fillRect(0,0,512,512)
 const studio=new T.CanvasTexture(bg);studio.colorSpace=T.SRGBColorSpace;scene.background=studio
 let orbit=new T.Group(),root=new T.Group();orbit.add(root);scene.add(orbit)
 const hemi=new T.HemisphereLight(0xf4ffff,0x723f3a,1.21);scene.add(hemi)
 for(let [x,y,z,col,w] of [[-130,270,280,0xffefda,2.27],[200,80,-95,0xa0f8fd,4.1],[220,-110,150,0xfaac7e,.82]]){
 let l=new T.DirectionalLight(col,w);l.position.set(x,y,z);scene.add(l)}
 const styles={bone:[0xf4d9ab,.48,.03],skin:[0xb97350,.57,.01],FDP:[0xce3227,.42,.03],FDS:[0xffbb74,.39,.03],ext:[0xf2ebce,.32,.03],A:[0xf2ddb6,.52,.02],C:[0xb79c78,.54,.02],exo:[0x0e706d,.34,.45],rope:[0xf8bc4b,.42,.15],point:[0x59eacf,.32,.07],line:[0xc7f4f2,.4,.1],proxy:[0x54cecf,.34,0],handle:[0x61838c,.37,.2]}
 const mat={},skinPlane=new T.Plane(V(1,0,0),0),clip=new T.Plane(V(1,0,0),0)
 for(const [k,[color,roughness,metalness]] of Object.entries(styles)){
 let m=new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,wireframe:k==='proxy'})
 if(['skin','handle','proxy'].includes(k)){m.transparent=true;m.depthWrite=false;m.opacity=k==='proxy'?.42:.22}
 mat[k]=m}
 const ball=new T.SphereGeometry(1,26,18),rod=new T.CylinderGeometry(1,1,1,20),cube=new T.BoxGeometry(1,1,1)
 const meshes=[],axis=V(0,1,0),lists=[],parts=[]
 function mesh(geo,role,name=''){
  let m=new T.Mesh(geo,mat[role]);m.userData={role,name};root.add(m);meshes.push(m)
  if(name)parts.push(m);return m
 }
 function ell(role,center,radii,name=''){let m=mesh(ball,role,name);m.position.set(...center);m.scale.set(...radii);return m}
 const cortical=new T.LatheGeometry([[.1,-.5],[.9,-.48],[1.19,-.43],[1.15,-.35],[.95,-.26],[.81,-.15],[.75,.08],[.8,.18],[.95,.29],[1.13,.36],[1.18,.41],[.91,.49],[.08,.5]]['map'](([r,y])=>new T.Vector2(r,y)),24)
 function bar(role,name=''){return mesh(role==='bone'?cortical:rod,role,name)}
 function at(m,a,b,r){
 m.position.copy(a).lerp(b,.5);m.scale.set(r,Math.max(.01,a.distanceTo(b)),r)
 m.quaternion.setFromUnitVectors(axis,b.clone().sub(a).normalize());return m}
 const palm=ell('skin',[0,47,-2],[46,47,14],'掌部软组织')
 ell('skin',[-23,32,5],[24,34,14],'大鱼际').rotation.z=-.46
 ell('skin',[27,36,2],[16,35,11],'小鱼际').rotation.z=.24
 const wrist=['舟骨','月骨','三角骨','豌豆骨','大多角骨','小多角骨','头状骨','钩骨']
 wrist.forEach((n,i)=>{let a=ell('bone',[(i%4-1.5)*13,6+Math.floor(i/4)*14,0],[7.2,7.6,7.2],n);a.rotation.z=Math.sin(i)*.45})
 ell('A',[0,15,9],[28,6,3.4],'屈肌支持带')
 ell('handle',[0,8,6],[21,15,4],'腕管')
 const support=mesh(cube,'exo','手背导向座');support.scale.set(76,21,4);support.position.set(0,45,-16)
 const box=mesh(cube,'exo','驱动盒');box.scale.set(96,56,28);box.position.set(0,-35,-8)
 const P=data.params
 const torus=new T.LatheGeometry([[P.bore/2+.5,-6.5],[P.bore/2+P.wall-.5,-6.5],[P.bore/2+P.wall,-6],[P.bore/2+P.wall,6],[P.bore/2+P.wall-.5,6.5],[P.bore/2+.5,6.5],[P.bore/2,6],[P.bore/2,-6],[P.bore/2+.5,-6.5]]['map'](([r,y])=>new T.Vector2(r,y)),54)
 const tendonBand=new T.CylinderGeometry(1,1,1,36,1,true,-Math.PI*.58,Math.PI*1.16)
 const pressureBand=new T.CylinderGeometry(1,1,1,64,1,true,-Math.PI/2,Math.PI)
 for(let [x,y,k,w,h,r] of [[-23,46,-.26,14,29,9],[29,41,.15,11,30,8],[-21,53,-.18,7,27,6],[1,54,0,8,28,6],[20,49,.13,7,25,5]]){
   const m=ell('FDP',[x,y,x===-23||x===29?1:-1],[w,h,r],x===-23?'大鱼际肌群':x===29?'小鱼际肌群':'骨间肌')
   m.rotation.z=k;m.material=mat.FDP.clone();m.material.color.setHex(0xa83d32);m.userData.muscle=true
 }
 for(let k=0;k<5;k++){
   at(bar('FDP'),V((k-2)*5,-42,7),V((k-2)*4,9,9),1.5)
   if(k)at(bar('FDS'),V((k-2)*5+2,-42,10),V((k-2)*4+2,9,11),1.3)
 }
 at(bar('bone','桡骨'),V(-12,-47,-3),V(-11,1,-4),10)
 at(bar('bone','尺骨'),V(13,-47,-3),V(12,1,-4),8.5)
 const forearm=ell('skin',[0,-25,0],[27,53,15],'前臂软组织')
 const sheath=new T.MeshStandardMaterial({color:0x91b5c5,side:T.DoubleSide,transparent:true,opacity:.58,depthWrite:false,roughness:.44})
 const arrow=(color)=>{let a=new T.ArrowHelper(V(0,-1,0),V(),10,color,3,1.8);root.add(a);return a}
 const heat=data.fields.a2,heatGeo=new T.BufferGeometry()
 const pos=[],colors=[]
 const top=Math.max(...heat.mpa),low=Math.min(...heat.mpa)
 heat.tri.forEach((tri,k)=>{let z=(heat.mpa[k]-low)/(top-low||1),tone=new T.Color().setHSL(.48*(1-z),.83,.53)
 for(let j of tri){pos.push(...heat.xy[j],0);colors.push(tone.r,tone.g,tone.b)}})
 heatGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));heatGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 heatGeo.computeVertexNormals()
 const gray=new T.Color(0x279092),hot=new T.Color(0xe54740),mid=new T.Color(0xffd45d)
 function heatBand(){
 let geo=heatGeo.clone(),m=mesh(geo,'A');m.material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.98,depthTest:false,depthWrite:false,toneMapped:false});m.renderOrder=9;return m}
 const group=rig.rig['map']((d,k)=>{
 let name=d.name
 if(k){let p=V(...d.base);at(bar('bone',name+'掌骨'),V(p.x*.57,23,0),p,5.55);ell('bone',d.base,[7.1,7.1,7],name+'掌骨头')}
 const seg=d.lengths['map']((l,j)=>({
 bone:bar('bone',name+(['掌骨','近节指骨','远节指骨'][j])),
 knuckle:mesh(ball,'bone'),head:mesh(ball,'bone'),soft:mesh(ball,'skin'),proxy:mesh(ball,'proxy'),link:bar('line'),point:mesh(ball,'point'),
 fdp:bar('FDP',name+(k?' FDP':' FPL')),fds:[bar('FDS',k?name+' FDS':''),bar('FDS')],ed:bar('ext',name+(k?' 伸肌腱帽':' EPL'))}))
 if(k)seg.forEach((a,i)=>a.bone.userData.name=name+['近节指骨','中节指骨','远节指骨'][i])
 const band=(k?[[0,.04],[0,.48],[1,.01],[1,.54],[2,.03],[0,.82],[1,.25],[1,.88]]:[[1,.05],[1,.68],[2,.04]])['map'](([j,t],i)=>({j,t,m:bar(i<5?'A':'C',name+' '+(k?i<5?'A'+(i+1):'C'+(i-4):['A1','斜滑轮','A2'][i]))}))
 band.forEach(({m},i)=>{m.geometry=tendonBand;m.material=i>=5?mat.C:sheath;if(i===1&&k){m.material=sheath.clone();m.material.color.setHex(0x5ea797);m.material.opacity=.68}})
 return {d,seg,band,wire:bar('rope'),lug:mesh(cube,'exo'),ring:mesh(torus,'exo',name+'指环'),tend:bar('FDP'),shallow:bar('FDS'),tip:mesh(ball,'skin',name+'指腹'),force:arrow(0xffb942),heat:k?heatBand():null,flow:mesh(ball,'rope'),baseLine:bar('line'),dorsal:bar('ext'),mark:mesh(ball,'point')}
 })
 const handle=bar('handle','握持圆柱')
 const outline=new T.Mesh(ball,new T.MeshBasicMaterial({color:0x44fde2,side:T.BackSide}))
 root.add(outline)
 const label=host.querySelector('#label')
 let scale=1
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return
 if(canvas.width!==Math.floor(w*render.getPixelRatio())||canvas.height!==Math.floor(h*render.getPixelRatio()))render.setSize(w,h,false)
 const clean=document.body.classList.contains('cover'),small=innerWidth<=820&&!document.body.classList.contains('off')
 const reserve=clean||small?0:105
 scale=Math.max((s.exo?277:clean?200:221)/(h-reserve),(s.mode==='explode'?230:164)/w)*s.zoom
 camera.position.y=-reserve*scale*.5
 camera.left=-w*scale/2;camera.right=w*scale/2;camera.top=h*scale/2;camera.bottom=-h*scale/2;camera.updateProjectionMatrix()}
 function points(k,amount){
  const d=group[k].d,Q=poseAngles(k,amount)
  let p=V(),rot=new T.Quaternion(),paths=[]
  d.joints.forEach((joint,i)=>{
   p.add(V(...joint.offset).applyQuaternion(rot))
   let angle=Q[i]
   rot.multiply(new T.Quaternion().setFromAxisAngle(V(...joint.axis),mm*angle))
   if(joint.axis[0])paths.push([p.clone(),rot.clone()])
  })
  paths.push([p.clone().add(V(0,d.lengths[2],0).applyQuaternion(rot)),rot])
  return paths
 }
 function project(p){let v=p.clone().applyMatrix4(root.matrixWorld).project(camera),r=canvas.getBoundingClientRect()
 return [r.left+(v.x+1)*r.width/2,r.top+(1-v.y)*r.height/2]}
 function draw(){
  resize()
  root.position.set(10,s.exo?-62:-85,-9)
  orbit.rotation.set(...s.rot);orbit.position.set(...s.xyz);orbit.scale.setScalar(1+s.xyz[2]/300)
  let explode=s.mode==='explode'?s.explosion/100:0,avatar=s.avatar,section=s.mode==='section'
  const idx='XYZ'.indexOf(s.axis),nv=V().setComponent(idx,-1)
  if(avatar){
   for(let m of meshes)if(!['line','point','proxy','FDP','FDS','ext'].includes(m.userData.role))m.visible=false
   for(let g of group)for(let seg of g.seg){seg.link.scale.x=seg.link.scale.z=1.2;seg.link.material.depthTest=false;seg.link.renderOrder=14;seg.point.renderOrder=15;seg.point.material.depthTest=false}
  }
  root.updateWorldMatrix(true,true);clip.set(nv,s.cut+(idx===1?70:0)).applyMatrix4(root.matrixWorld);skinPlane.set(V(-1,0,0),-9).applyMatrix4(root.matrixWorld);render.clippingPlanes=section?[clip]:[]
  const avg=s.flex.reduce((a,v)=>a+v,0)/5;palm.scale.z=14+4*avg
  mat.skin.opacity=s.skin===2?.94:s.skin===1?.13:.33
  mat.skin.depthWrite=s.skin===2
  for(let [role,m] of Object.entries(mat))m.clippingPlanes=role==='skin'&&s.skin===3?[skinPlane]:[]
  for(let m of meshes){
   const role=m.userData.role
   m.visible=role==='line'||role==='point'?avatar:role==='skin'?s.skin!==0&&!avatar:role==='proxy'?s.proxy:role==='exo'||role==='rope'?s.exo:role==='bone'?s.bones&&!avatar:role==='handle'?!avatar:!!s.tendon
  }
  box.visible=s.exo&&s.assembly>=80;support.visible=s.exo&&s.assembly>=50
  box.position.z=-8-explode*43;support.position.z=-16-explode*30
  at(handle,V(-63,81,38),V(63,81,38),s.diameter/2);handle.visible=s.pose==='cylinder'&&!avatar&&!explode
  let metr=metrics(),peak=Math.max(1,...metr['map'](f=>f.stress)),all=[]
  group.forEach((g,k)=>{
   const ps=points(k,s.flex[k]),f=metr[k]
   all.push(ps)
   const local=(j,x,y,z)=>V(x,y,z).applyQuaternion(ps[j][1]).add(ps[j][0])
   const off=explode*25
   for(let j=0;j<3;j++){
    let [a,rot]=ps[j],b=ps[j+1][0],r=g.d.radius[j],l=g.d.lengths[j],o=g.seg[j],rr=r+3
    at(o.bone,local(j,0,r*.56,0),local(j,0,l-r*.56,0),r*.81)
    for(let [m,t] of [[o.knuckle,r*.58],[o.head,l-r*.65]]){m.position.copy(local(j,0,t,0));m.scale.set(r*1.12,r*.8,r)}
    for(let [m,rad,ext,z] of [[o.soft,rr,l*.5+5,off*2],[o.proxy,r,l*.5,0]]){
       m.position.copy(local(j,0,l*.5,0)).add(V(0,0,z));m.scale.set(rad,ext,rad);m.quaternion.copy(rot)}
    at(o.link,a,b,.82);o.point.position.copy(a);o.point.scale.setScalar(2.15)
    let nxt=(x,z)=>local(j+1,x,0,z).add(V(0,0,off))
    at(o.fdp,local(j,0,0,r+1.7).add(V(0,0,off)),nxt(0,j===2?1:r+1),1.55)
    o.fds.forEach((m,i)=>{m.visible=s.tendon&&k>0&&j<2;let sg=i?1:-1
     at(m,local(j,sg*(j?2.9:.85),0,r+3.3).add(V(0,0,off)),nxt(sg*(j?4:2.9),j?1:r+2.4),1.02)})
    at(o.ed,local(j,0,0,-r-1).add(V(0,0,-off)),local(j+1,0,0,-r).add(V(0,0,-off)),1.38)
   }
   let palmBase=V((k-2)*4,8,9+off)
   at(g.tend,palmBase,local(0,0,0,7.7).add(V(0,0,off)),1.5)
   at(g.shallow,palmBase.clone().add(V(2,0,2)),local(0,2,0,10).add(V(0,0,off)),1.35);g.shallow.visible=s.tendon&&k>0
   at(g.dorsal,V((k-2)*6,8,-8-off),local(0,0,0,-7).add(V(0,0,-off)),1.35)
   at(g.baseLine,V(0,12,0),ps[0][0],.72);g.mark.position.copy(ps[3][0]);g.mark.scale.setScalar(1.6)
   g.flow.visible=s.tendon&&(s.skin===3||avatar);g.flow.position.copy(local(0,0,3+f.slide[0]*.62,8)).add(V(0,0,off));g.flow.scale.set(2,2,2)
   g.band.forEach(({j,t,m},i)=>{
     let center=g.d.lengths[j]*t,wide=i===1&&k?s.width:i<5?4:2
     const z=V(0,0,off*1.27),r=g.d.radius[j]+3.7+s.thickness
     at(m,local(j,0,center-wide/2,1).add(z),local(j,0,center+wide/2,1).add(z),r);m.quaternion.copy(ps[j][1]);if(i===1&&k&&s.cloud&&f.a2>0)m.visible=false
     if(i>=5)m.rotateZ((i%2?1:-1)*.58)
   })
   if(g.heat){
     g.heat.visible=s.cloud&&f.a2>0;g.heat.position.copy(local(0,0,g.d.lengths[0]*.48,1)).add(V(0,0,off*1.27))
     g.heat.quaternion.copy(ps[0][1]);g.heat.rotateX(Math.PI/2);g.heat.scale.setScalar((g.d.radius[0]+3.7+s.thickness)/(P.lumen+P.thickness))
     let shell=g.band[1].m
     if(!g.surface){g.surface=mesh(pressureBand,'A');g.surface.material=new T.MeshBasicMaterial({transparent:true,opacity:.83,depthWrite:false,depthTest:false,side:T.DoubleSide,toneMapped:false});g.surface.renderOrder=8}
     g.surface.position.copy(shell.position);g.surface.quaternion.copy(shell.quaternion);g.surface.scale.copy(shell.scale)
     g.surface.visible=g.heat.visible
     const z=f.stress/peak
     g.surface.material.color.copy(z<.5?gray.clone().lerp(mid,z*2):mid.clone().lerp(hot,z*2-1))
     const col=g.heat.geometry.attributes.color
     for(let i=0;i<heat.tri.length;i++){
       const t=heat.mpa[i]/top*f.stress/peak,c=t<.5?gray.clone().lerp(mid,t*2):mid.clone().lerp(hot,t*2-1)
       for(let j=0;j<3;j++)col.setXYZ(i*3+j,c.r,c.g,c.b)
     }col.needsUpdate=true
   }
   let x=k?0:1,depth=[15,11,39,10,27][k]
   const center=local(x,0,depth,0).add(V(0,0,off*2.9))
   g.ring.position.copy(center);g.ring.quaternion.copy(ps[x][1])
   let guide=local(x,0,depth,-s.arm).add(V(0,0,off*2.9))
   g.lug.position.copy(local(x,0,depth,-(s.arm+13.5)/2)).add(V(0,0,off*2.9));g.lug.quaternion.copy(ps[x][1]);g.lug.scale.set(10,13,s.arm-7.5)
   g.wire.visible=s.exo&&s.assembly>=60
   g.ring.visible=g.lug.visible=s.exo&&s.assembly>k*8
   at(g.wire,V((k-2)*14,45,-20-explode*30),guide,.7)
   const tip=ps[3][0];g.tip.position.copy(tip).add(V(0,0,off*2));g.tip.scale.set(6.3,6,6.6)
   g.force.visible=(s.force||avatar)&&f.total>0
   g.force.position.copy(tip);g.force.setDirection(V(0,0,-1).applyQuaternion(ps[2][1]));g.force.setLength(8+f.total*.15,5,3)
  })
  mat.exo.clippingPlanes=s.slice<100?[new T.Plane(V(0,-1,0),-67+2.4*s.slice).applyMatrix4(root.matrixWorld)]:[]
  if(avatar){
   for(let m of meshes)if(!['line','point','proxy','FDP','FDS','ext'].includes(m.userData.role))m.visible=false
   for(let g of group)for(let seg of g.seg){seg.link.scale.x=seg.link.scale.z=1.2;seg.link.material.depthTest=false;seg.link.renderOrder=14;seg.point.renderOrder=15;seg.point.material.depthTest=false}
  }
  root.updateWorldMatrix(true,true);camera.updateMatrixWorld()
  s.tips=all['map'](p=>project(p[3][0]))
  let chosen=parts[s.selected];outline.visible=!!chosen&&chosen.visible;label.hidden=!outline.visible
  if(outline.visible){outline.geometry=chosen.geometry;outline.position.copy(chosen.position);outline.quaternion.copy(chosen.quaternion);outline.scale.copy(chosen.scale).addScalar(.72);let [x,y]=project(chosen.position);label.style.left=Math.min(host.clientWidth-141,Math.max(0,x-host.getBoundingClientRect().left))+'px';label.style.top=y-host.getBoundingClientRect().top-24+'px';label.textContent=chosen.userData.name}
  
  const markup=[]
  if(!document.body.classList.contains('cover')){
   const rect=canvas.getBoundingClientRect()
   if(s.mode==='part')for(let [x,y] of s.tips)markup.push('<circle fill="#0fb59b22" stroke="#74ebcb" cx="'+(x-rect.left)+'" cy="'+(y-rect.top)+'" r="9"/>')
   if(host.clientWidth>670&&!avatar&&!section&&!explode&&!outline.visible&&s.mode==='orbit'&&!s.exo&&s.tendon&&Math.abs(s.rot[1])<.85){
    const leader=(p,dir,dy,title,value)=>{
     const [xx,yy]=project(p),x=xx-rect.left,y=yy-rect.top,u=x+dir*119,z=y+dy,align=dir>0?'start':'end'
     if(z<45||z>host.clientHeight-110||u<115||u>host.clientWidth-115)return
     markup.push('<g><path d="M'+x+' '+y+'L'+(u-45*dir)+' '+z+'H'+u+'" fill="none" stroke="#8ccfc2" opacity=".68"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#122523" stroke="#9ef8dc"/><text x="'+(u+7*dir)+'" y="'+(z-4)+'" text-anchor="'+align+'">'+title+'</text><text x="'+(u+7*dir)+'" y="'+(z+12)+'" text-anchor="'+align+'">'+value+'</text></g>')
    }
    leader(group[1].band[1].m.position,-1,-16,'A2 环形滑轮',metr[1].stress.toFixed(2)+' MPa')
    leader(group[4].seg[0].fds[1].position,1,-22,'指浅屈肌腱','FDS · '+metr[4].slide[1].toFixed(1)+' mm')
    leader(V(12,15,12),1,-18,'屈肌支持带','CARPAL TUNNEL')
   }
  }
  document.getElementById('markers').innerHTML=markup.join('')
  render.render(scene,camera)
 }
 function inverse(i,x,y,dx=0){
  const spread=s.splay[i],old=s.flex[i]
  if(i)s.splay[i]=T.MathUtils.clamp(spread+dx*.056,-5,5)
  
  let score=Infinity,best=s.flex[i],orig=s.flex[i]
  for(let j=0;j<=100;j++){
   let [a,b]=project(points(i,j/100)[3][0]),v=(x-a)**2+(y-b)**2+10*Math.abs(orig-j/100)
   if(v<score){best=j/100;score=v}
  }
  // Prevent a new interdigit shaft collision, with the same capsule endpoints as the audit.
  const rest=group['map']((g,k)=>points(k,s.flex[k]))
  function capsules(paths,k){return group[k].d.radius['map']((r,j)=>{
    const a=paths[j][0],z=paths[j+1][0],u=z.clone().sub(a).normalize().multiplyScalar(r)
    return [a.clone().add(u),z.clone().sub(u),r]
  })}
  const others=rest.flatMap((p,k)=>k===i?[]:capsules(p,k))
  const valid=q=>{
    for(let [a,b,r] of capsules(points(i,q),i))for(let [c,d,t] of others){
     const u=b.clone().sub(a),v=d.clone().sub(c),w=a.clone().sub(c)
     const A=u.dot(u),B=u.dot(v),C=v.dot(v),E=u.dot(w),F=v.dot(w),det=A*C-B*B
     const clamp=x=>T.MathUtils.clamp(x,0,1)
     let h=det>1e-8?clamp((B*F-C*E)/det):0,g=clamp((B*h+F)/C)
     h=clamp((B*g-E)/A)
     if(w.addScaledVector(u,h).addScaledVector(v,-g).lengthSq()<(r+t)**2)return false
    }
    return true
  }
  const end=s.splay[i],n=Math.ceil(Math.abs(best-old)*60)+1
  for(let step=1;step<=n;step++){
   const q=T.MathUtils.lerp(old,best,step/n)
   s.splay[i]=T.MathUtils.lerp(spread,end,step/n)
   if(!valid(q)){s.splay[i]=T.MathUtils.lerp(spread,end,(step-1)/n);break}
   s.flex[i]=q
  }
 }
 return {draw,inverse,parts:parts['map'](p=>p.userData.name)}
}
