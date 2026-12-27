import * as T from './three.module.js'
import { OrbitControls } from './OrbitControls.js'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], {PI,sin,cos,min,max,abs,hypot,sqrt,round,atan}=Math,rad=180/PI,clamp=(n,l,h)=>max(l,min(h,n)),mod=(n,d)=>(n%d+d)%d,f=(n,d=2)=>Number(n).toFixed(d),nearest=(a,v,key=x=>x)=>a.reduce((p,n)=>abs(key(p)-v)<abs(key(n)-v)?p:n)
const def={R:80,h:100,v:32,n:4,span:28,phase:0,eco:false,run:false,mode:'orbit',explode:0,axis:'X',cut:0,avatar:false,cloud:false,focus:'all',selected:0,speed:1,fault:false,layer:100,assembly:100}
const U={...def},cover=new URLSearchParams(location.search).has('cover'),mobile=()=>innerWidth<=820
document.body.classList.toggle('cover',cover)
const fetchJson=url=>fetch('./data/'+url+'.json').then(r=>r.json())
const [sim,mfg,district]=await Promise.all([fetchJson('sim_bundle'),fetchJson('mfg_bundle'),fetch('./assets/district.bin').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())])
const gfx=new T.WebGLRenderer({canvas:$('#scene'),alpha:true,antialias:true,powerPreference:'high-performance'}),scene=new T.Scene,cam=new T.PerspectiveCamera(36,1,.05,4500),V=(...p)=>new T.Vector3(...p),root=new T.Group,ctl=new OrbitControls(cam,gfx.domElement)
scene.add(root)
ctl.minDistance=1;ctl.maxDistance=2300;ctl.maxPolarAngle=PI*.93;ctl.zoomToCursor=true
gfx.setPixelRatio(min(devicePixelRatio,1.6));gfx.shadowMap.enabled=true;gfx.shadowMap.type=T.PCFSoftShadowMap;gfx.shadowMap.autoUpdate=false
const sun=new T.DirectionalLight(0xffefd6,2.42);sun.position.set(-160,320,184);sun.castShadow=true;sun.shadow["mapSize"].set(2048,2048);sun.shadow.normalBias=.18;sun.shadow.bias=-.00032
scene.add(sun,new T.HemisphereLight(0xe5f8ff,0xded2cb,1.72))
const mesh=(g,m,par,shadow=true)=>{let obj=new T.Mesh(g,m);obj.castShadow=shadow;obj.receiveShadow=true;par.add(obj);return obj}
function group(par=root){const g=new T.Group;par.add(g);return g}
const city=group(),supports=group(),deck=group(),rail=group(),units=group(),wires=group(),yard=group(),shell=group(),stations=group()
const M=(rgb,metal=.04,rough=.65,extra={})=>new T.MeshStandardMaterial({color:rgb,metalness:metal,roughness:rough,side:T.DoubleSide,...extra})
const bin=new Uint8Array(district);let off=bin.indexOf(10)+1
const header=JSON.parse(new TextDecoder().decode(bin.subarray(0,off-1)))
function take(n,C){let a=new C(district.slice(off,off+n*C.BYTES_PER_ELEMENT));off+=n*C.BYTES_PER_ELEMENT;return a}
for(const [k,count] of Object.entries(header)){
 if(k==='trunks')continue
 const [n,l]=count,P=new Float32Array(3*n),C=new Float32Array(3*n),idx=new Uint32Array(l)
 for(let j=0;j<3;j++){let xyz=take(n,Int16Array);for(let i=0;i<n;i++)P[i*3+j]=xyz[i]/610}
 for(let j=0;j<3;j++){let col=take(n,Uint8Array);for(let i=0;i<n;i++)C[i*3+j]=(col[i]/255)**2.2}
 let delta=take(l,Uint16Array),vi=0;for(let i=0;i<l;i++){vi+=delta[i]<<16>>16;idx[i]=vi}
 let g=new T.BufferGeometry;g.setIndex(new T.BufferAttribute(idx,1));g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals()
 let clear=k==='clear',m=M(0xffffff,k==='metal'?.35:.01,['glass','water'].includes(k)?.21:.75,{vertexColors:true,flatShading:true,transparent:clear,opacity:clear?.23:1,depthWrite:!clear})
 if(k==='lit')m.emissive.set(0xffd9a1)
 mesh(g,m,city,!clear)
}
// Batch all repeated details by geometry and finish.
const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(.5,.5,1,20),stem=new T.CylinderGeometry(1.45,.65,1,12),ball=new T.IcosahedronGeometry(.5,1),mats=new Map,isa=new Map,tmp=new T.Object3D
function form(g,c,x,y,z,a,b,d,ang=0,roll=0,tilt=0,shape=cube){
 const key=[g.id,c,shape.id].join('_')
 if(!isa.has(key))isa.set(key,{g,c,shape,instances:[]})
 tmp.position.set(x,y,z);tmp.rotation.set(roll,ang,tilt,'YXZ');tmp.scale.set(a,b,d);tmp.updateMatrix();isa.get(key).instances.push(tmp.matrix.clone())
}
function finish(){
 for(const {g,c,shape,instances} of isa.values()){
 if(!mats.has(c))mats.set(c,M(c,c===steel?.48:.08,c===glass?.18:.54,c===light?{emissive:0xffb957,emissiveIntensity:.68}:c===screen?{transparent:true,opacity:.23,depthWrite:false}:{}))
 const m=new T.InstancedMesh(shape,mats.get(c),instances.length);instances.forEach((mx,i)=>m.setMatrixAt(i,mx));m.castShadow=c!==screen;m.receiveShadow=true;g.add(m)
 }isa.clear()
}
const steel=0x667b82,glass=0x193c4b,light=0xffebac,screen=0x7cadba,cement=0xc9c8bb,dark=0x334248,mint=0x059e8e,ivory=0xf3ede0,coral=0xe57640,black=0x1c272b
function crown(g,x,y,z,r,phase){
 const tones=[0x375c40,0x638146,0x587c3b,0x3e6a43,0x82a14e,0x758845]
 for(let i=0;i<16;i++){
 const h=(i+.5)/16,a=i*2.4+phase,l=r*sqrt(1-h*h)*.85,w=r*(.62+.36*sin(a*3)**2)
 form(g,tones[(Math.floor(i*.28)+Math.floor(abs(phase*2)%2))%6],x+sin(a)*l,y+(h-.5)*r*1.6,z+cos(a)*l,w,1.12*w,w*.95,a,a*.23,a*.35,ball)
 }}
for(const [x,z] of header.trunks){
 form(city,0x574739,x,2.3,z,.33,4.6,.33,0,0,0,tube)
 for(let i=0;i<6;i++)form(city,0x574739,x+.54*sin(i),4.45,z+.54*cos(i),.105,3.1,.105,i,.44,0,tube)
 crown(city,x,5.45,z,1.66+.2*sin(x),x)
}
finish()
function clearGroup(g){for(const o of [...g.children]){if(o.isInstancedMesh)o.dispose();else if(o.geometry){o.geometry.dispose();if(o.material)o.material.dispose()}g.remove(o)}}
const centerHeight=11.2,railY=11.57,halfStraight=117.16815
let q,L,E,samples=[],trains=[],profile,energy,fea,field,tab=0,kick=0
function layout(){
 const c=40+PI*U.R/2;q=c+2*halfStraight;L=4*q;samples=[]
 let x=0,z=0,ang=0,N=Math.ceil(q*2),ds=q/N
 function turn(u){return clamp(min(u-halfStraight,q-halfStraight-u)/40,0,1)/U.R}
 for(let i=0;i<=N;i++){
  samples.push({x,z,ang,k:turn(i*ds)});let da=ds*turn((i+.5)*ds);x+=ds*cos(ang+da/2);z-=ds*sin(ang+da/2);ang+=da
 }
 E=samples[N].x
 const reach=E+55;Object.assign(sun.shadow.camera,{left:-reach*1.4,right:reach*1.4,top:reach*1.4,bottom:-reach*1.4,near:1,far:reach*6});sun.position.set(-reach,reach*2,reach*1.25);sun.shadow.camera.updateProjectionMatrix()
}
function point(s,r=0){
 let p=mod(s,L)/q,i=Math.floor(p),u=(p-i)*(samples.length-1),j=min(Math.floor(u),samples.length-2),b=u-j,m=samples[j],n=samples[j+1],theta=i*PI/2,a=m.ang+(n.ang-m.ang)*b+theta,k=m.k+(n.k-m.k)*b,x=m.x+(n.x-m.x)*b,z=m.z+(n.z-m.z)*b+E
 return {x:x*cos(theta)+z*sin(theta)+r*sin(a),z:z*cos(theta)-x*sin(theta)+r*cos(a),a,k,bank:atan(U.h/1500*U.R*k)}
}
function place(g,c,s,r,y,l,h,w,bank=0,shape=cube){
 const p=point(s,r);form(g,c,p.x,y,p.z,l,h,w,p.a,-bank,0,shape)
}
function strip(g,c,r,y,w,h,bankCenter=null,from=0,to=L,n=Math.ceil((to-from)/2)){
 const pos=[],idx=[]
 for(let i=0;i<=n;i++){
 const u=from+(to-from)*i/n
 for(const [dr,dy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
 const p=point(u,r+dr*w/2);pos.push(p.x,y+dy*h/2+(bankCenter===null?0:(r+dr*w/2-bankCenter)*Math.tan(p.bank)),p.z)
 }
 if(i<n)for(let k=0;k<4;k++){const j=i*4+k,l=i*4+(k+1)%4;idx.push(j,j+4,l,l,j+4,l+4)}
 }
 idx.push(0,1,2,0,2,3,4*n,4*n+2,4*n+1,4*n,4*n+3,4*n+2)
 const geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 return mesh(geo,M(c,c===steel?.58:.04,.62,{flatShading:true,...(c===screen?{transparent:true,opacity:.21,depthWrite:false}:{})}),g)
}
function structure(){
 for(let g of [deck,rail,supports,stations,yard])clearGroup(g)
 let size=min((E-24)/50.5,(point(q/2).x-10)/50.3);city.scale.setScalar(size);city.position.y=.2*size
 form(yard,0x596764,0,-4,0,2*E+52,7.8,2*E+52)
 form(yard,0x819276,0,-.14,0,2*E+50,.2,2*E+50)
 for(let s=0;s<L;s+=15.5){
 const p=point(s,-10.8)
 if(max(abs(p.x),abs(p.z))<size*50+2)continue
 place(yard,0xc4c2b5,s,-10.8,.05,3,.19,3)
 place(yard,0x63543d,s,-10.8,2,.27,4,.27,0,tube);crown(yard,p.x,4.8,p.z,1.86,s)
 }
 for(const [r,y,w,h] of [[2,11.075,8.8,.25],[2,9.42,5.6,.24],[-.66,10.245,.28,1.41],[2,10.245,.28,1.41],[4.66,10.245,.28,1.41]])strip(deck,cement,r,y,w,h)
 for(let j=0;j<4;j++)for(let i=0;i<Math.ceil(q/31);i++){
 let s=j*q+q*(i+.25)/Math.ceil(q/31);place(rail,steel,s,2,14.52,.13,6.61,.13)
 place(rail,dark,s,2,17.67,.105,.095,5.45)
 for(let r of [0,4]){place(rail,steel,s,r,17.23,.06,.84,.06);place(rail,black,s,r,17.46,.135,.24,.135)}
 }
 for(const r of [0,4]){
 strip(rail,0x84512b,r,16.77,.035,.033);strip(rail,dark,r,17.46,.025,.025)
 strip(rail,0x7b7d79,r,11.28,2.86,.15,r)
 for(let j of [-1,1]){
 strip(rail,steel,r+j*.75,railY-.077,.065,.154,r)
 strip(rail,0xd9e1db,r+j*.75,railY-.021,.065,.041,r)
 }
 for(let s=0;s<L;s+=.75)place(rail,0xaeb0a6,s,r,11.36,.22,.11,2.34,point(s).bank)
 }
 for(let r of [-2.32,6.32]){
 for(let j=0;j<4;j++){let a=j*q+24,b=(j+1)*q-24
 strip(deck,screen,r,12.18,.06,1.8,null,a,b);strip(deck,steel,r,13.08,.08,.07,null,a,b)
 for(let s=a;s<b;s+=4)place(deck,steel,s,r,12.18,.085,1.8,.08)
 }}
 const count=Math.round((L+PI*4)/U.span)
 for(let i=0;i<count;i++){
 const s=i*L/count;place(supports,cement,s,2,3.55,1.95,7.1,1.95,0,tube);place(supports,cement,s,2,7.65,1.55,2.3,2,0,stem);place(supports,cement,s,2,8.65,2.2,.7,6.2)
 for(let r of [-.4,4.4]){place(supports,dark,s,r,9.15,.72,.3,.72,0,tube);place(supports,mint,s,r,9.15,.73,.06,.73,0,tube)}
 }
 for(let i=0;i<4;i++){
 let s=i*q
 for(let sign of [-1,1]){
 let r=2+sign*5.6;place(stations,ivory,s,r,11.69,48,.52,3.8);place(stations,0xd69848,s,r-sign*1.62,11.96,48,.02,.2)
 place(stations,mint,s,r,16.05,45,.22,4.6);place(stations,screen,s,r+1.85*sign,13.32,44,2.7,.08)
 for(let a=-20;a<=20;a+=5){
 place(stations,ivory,s+a,r+sign,14,.25,4,.25)
 place(stations,steel,s+a,r,15.82,.3,.23,4.2)
 place(stations,light,s+a,r-.8*sign,15.68,3,.04,.11)
 }
 for(let a of [-16,16])place(stations,0xbab7ac,s+a,r,5.8,2,11.6,2)
 for(let a=0;a<43;a++)place(stations,cement,s-24-a*.4,r,11.82-a*.277,.42,.29,2.4)
 }
 // Low-voltage cabinet, transformer bank and street trees
 place(stations,0xc7bda8,s+45,15,2.2,12,4.4,6);place(stations,dark,s+45,15,4.48,12.6,.3,6.5)
 for(let n=0;n<6;n++)place(stations,steel,s+40+n*1.7,18,2,1.38,3.4,.23)
 }
 for(let s=0;s<L;s+=7.8){let r=14+sin(s)*1.2;if(abs(mod(s+q/2,q)-q/2)<55)continue
 place(yard,0x796454,s,r,1.9,.39,3.8,.39,0,tube)
 const p=point(s,r);crown(yard,p.x,4.91,p.z,1.95+.2*sin(s),s)}
 strip(yard,0x536064,2,.04,13,.08)
 for(let s=0;s<L;s+=6)for(let r of [-1,5])place(yard,0xeadcbb,s,r,.11,2.7,.02,.12)
 finish();gfx.shadowMap.needsUpdate=true
}

const nose=new T.CylinderGeometry(.5,.5,1,32).scale(.98,1,1)
function model(i){
 let train=group(units),shells=[],bogies=[],links=[],color=i%2?coral:mint
 for(let j=-1;j<=1;j++){
 let car=group(train),bg=group(train);shells.push(car);bogies.push(bg)
 const outer=j*(i%2?-1:1),cab=abs(outer),cx=-outer*.39;form(car,dark,cx,.95,0,9.43-.78*cab,.27,2.55)
 form(car,ivory,cx,1.48,0,9.5-.78*cab,.93,2.65)
 form(car,glass,cx,2.43,0,9.49-.78*cab,1.1,2.61)
 form(car,color,cx,1.76,0,9.51-.78*cab,.3,2.669)
 form(car,ivory,cx,3.02,0,9.49-.78*cab,.18,2.64)
 form(car,color,cx,3.2,0,9.45-.78*cab,.2,2.5)
 form(car,ivory,cx,3.36,0,9.21-.78*cab,.15,2.32)
 form(car,steel,0,3.54,0,3.2,.28,1.58)
 for(let end of [-1,1]){
 form(car,0xd5d7cc,end*2.36,3.49,0,1.1,.19,1.32)
 for(let x=0;x<4;x++)form(car,steel,end*(2.08+x*.19),3.6,0,.1,.045,1.02)}
 if(j===0)for(let z of [-.41,.41]){
 form(car,dark,.4,4.06,z,1.45,.062,.06,0,0,.55)
 form(car,0xa34229,.4,4.79,z,1.45,.06,.06,0,0,-.55)
 form(car,steel,-.2,5.16,0,.13,.067,1.84)}
 
 for(let k=-6;k<=6;k++)form(car,dark,k*.21,3.69,0,.11,.04,1.26)
 for(let d of [-1,1]){
 for(let k=-4;k<5;k++)if(k*outer<4)form(car,ivory,k,2.47,d*1.312,.085,1.1,.036)
 for(let a of [-2.8,2.8]){
 form(car,color,a,2.03,d*1.34,1.31,1.91,.038)
 for(let x of [-.31,.31])form(car,glass,a+x,2.29,d*1.366,.51,1.15,.03)
 form(car,dark,a,2.05,d*1.37,.025,2,.018)}
 if(outer===d){
 const tip=(c,x,y,w,h,dz)=>form(car,c,d*x,y,0,w,h,dz,0,0,0,nose)
 tip(ivory,3.88,1.43,1.77,.94,2.65);tip(black,3.88,1.05,1.65,.32,2.47)
 tip(color,3.88,1.77,1.8,.3,2.67);tip(glass,3.88,2.44,1.74,1.14,2.64)
 tip(color,3.88,3.09,1.69,.31,2.65);tip(ivory,3.88,3.31,1.51,.23,2.41)
 for(let side of [-1,1]){
 form(car,black,d*4.52,1.44,side*.82,.09,.24,.47,d*side*.47)
 form(car,d*(i%2?-1:1)>0?light:0xe03726,d*4.56,1.44,side*.82,.08,.115,.39,d*side*.47)
 form(car,color,d*3.97,2.47,side*1.31,.13,1.12,.045)
 }
 form(car,light,d*4.73,2.81,0,.035,.06,.53)
 form(car,black,d*4.75,1.09,0,.145,.12,.39)
 }
 }
 if(j){const link=group(train);links.push(link)
 for(let k=-3;k<=3;k++)form(link,k%2?dark:black,.152*k,2.12,0,.156,k%2?2.17:2.35,k%2?2.18:2.29)}
 form(bg,dark,0,.41,0,.47,.23,2.13)
 for(let side of [-1,1]){
 form(bg,steel,0,.51,side*.99,2.94,.2,.28)
 form(bg,0x313234,0,.72,side*.87,.46,.35,.46,0,0,0,tube)
 for(let dy of [.565,.64,.755,.865])form(bg,dy===.64||dy===.755?black:steel,0,dy,side*.87,.48,.04,.48,0,0,0,tube)
 for(let x of [-.9,.9]){
 form(bg,0x8e9799,x,.33,side*.75,.66,.14,.66,0,PI/2,0,tube)
 form(bg,steel,x,.33,side*.665,.69,.032,.69,0,PI/2,0,tube)
 form(bg,dark,x,.33,side*.83,.47,.035,.47,0,PI/2,0,tube)
 form(bg,steel,x,.33,side*.99,.36,.27,.34)
 form(bg,coral,x,.33,side*1.135,.22,.05,.22,0,PI/2,0,tube)
 for(let j=0;j<5;j++)form(bg,j%2?steel:black,x,.51+j*.044,side*.995,.36,.043,.28)
 }
 }
 for(let x of [-.9,.9]){form(bg,dark,x,.33,0,.17,2.25,.17,0,PI/2,0,tube);if(j)form(bg,steel,x*.57,.37,0,.44,1,.44,0,PI/2,0,tube)}
 }
 return {i,train,shells,bogies,links,r:i%2?4:0,dir:i%2?-1:1,s:0,v:0,t:0,w:0,block:false}
}
const active=()=>trains[U.selected],brake=(v)=>v*v/2.2+1.5*v+8
function solve(v=U.v,h=U.h,R=U.R){
 const w=(v/3.6)**2/R,b=atan(h/1500),aq=w*cos(b)-9.81*sin(b),g=9.81*cos(b)+w*sin(b),yq=(3.4*abs(aq)/g+min(.3,9/R))/(.92+2*1.15*abs(aq)/(1.5*g)-.00018*h)
 return {aq,yq,warn:abs(aq)>.65||yq>=.8}
}
function data(){
 profile=nearest(sim.profiles,U.v,x=>x.v)
 energy=nearest(sim.energy.filter(x=>x.n===U.n),U.v,x=>x.v)
 fea=nearest(sim.fea,0,x=>abs(x.span-U.span)*100+abs(x.v-U.v))
 if(U.eco)U.phase=energy.best_s
}
function at(t){
 const p=profile,i=min(Math.floor(t*2),p.t_s.length-2),d=(t-p.t_s[i])/(p.t_s[i+1]-p.t_s[i]),inter=a=>a[i]+(a[i+1]-a[i])*d
 return {s:inter(p.s_m)*L/1600,v:inter(p.kmh)/3.6,p:inter(p.p_kw)}
}
function schedule(){
 data()
 if(trains.length!==U.n){
 for(let t of trains){t.train.traverse(obj=>obj.isInstancedMesh&&obj.dispose());units.remove(t.train)}
 trains=Array.from({length:U.n},(_,i)=>model(i));finish();U.selected=clamp(U.selected,0,U.n-1)
 }
 const total=profile.period_s,base=profile.t_s[profile.s_m.findIndex(x=>x>=200)]||20
 for(let t of trains){
 t.t=mod(base-(t.r?U.phase:0)-Math.floor(t.i/2)*total/(t.r?Math.floor(U.n/2):Math.ceil(U.n/2)),total)
 let p=at(t.t);t.s=mod(t.dir*p.s,L);t.v=p.v;t.w=p.p;t.block=t.manual=false
 }
}
function gap(t,dir=t.dir){let dist=L;for(let o of trains)if(t!==o&&t.dir===o.dir)dist=min(dist,mod((o.s-t.s)*dir,L));return dist-30}
function move(t,s){
 let delta=mod((s-t.s)*t.dir+L/2,L)-L/2
 delta=clamp(delta,-gap(t,-t.dir)+8,gap(t)-8)
 t.s=mod(t.s+t.dir*delta,L);t.manual=true;t.v=0;t.w=0
 for(let o of trains)o.block=gap(o)<brake(o.v)+.05
}
function run(dt){
 for(let t of trains){
 let d=gap(t),safe=max(0,sqrt(1.65**2+2.2*max(0,d-8))-1.65)
 t.block=d<=brake(t.v)+.1
 if(t.i===0&&U.fault||drag?.t===t){t.v=0;t.w=0;continue}
 if(t.block||t.manual){
 t.manual=true;let prev=t.v
 let curve=point(t.s).k>.00001,tgt=min(safe,(curve?U.v:max(45,U.v))/3.6)
 t.v=clamp(tgt,max(0,t.v-1.1*dt),t.v+dt)
 t.s=mod(t.s+t.dir*min(max(0,d-8),t.v*dt/(1+t.r*point(t.s).k)),L)
 t.w=60*t.v*((t.v-prev)/dt+.022)
 }else{
 let time=mod(t.t+dt*1600/L,profile.period_s),p=at(time),s=mod(t.dir*p.s,L)
 if(mod((s-t.s)*t.dir,L)>d-8&&abs(s-t.s)>.0001)t.manual=true
 else {t.v=p.v;t.w=p.p;t.s=s;t.t=time}
 }
 }
}
function pose(){
 const e=U.explode/100
 city.position.y=.2*city.scale.y-e*40;yard.position.y=-e*40;deck.position.y=e*17;rail.position.y=stations.position.y=e*32
 for(let t of trains){
 const iso=U.focus==='bogie';t.train.visible=!iso||t===active()
 const put=(obj,offset,dy,body=false)=>{
 const u=t.s+offset*t.dir,p=point(u,t.r),l=point(u-4.8,t.r),r=point(u+4.8,t.r)
 obj.position.set(body?(l.x+r.x)/2:p.x,railY+dy,body?(l.z+r.z)/2:p.z)
 obj.rotation.set(-p.bank,body?Math.atan2(l.z-r.z,r.x-l.x):p.a,0,'YXZ')
 }
 t.bogies.forEach((b,i)=>{put(b,(i-1)*10,e*43);b.visible=!iso||i===1;let c=t.shells[i];put(c,(i-1)*10,e*58,true);c.visible=!iso})
 t.links.forEach((b,i)=>{put(b,i*10-5,e*58);b.visible=!iso})
 }
 const iso=U.focus==='bogie'
 for(let g of [city,yard,deck,supports,stations,rail])g.visible=!iso
 field.visible=U.cloud&&!iso;field.position.y=deck.position.y
}
function heat(){
 if(field){root.remove(field);field.geometry.dispose();field.material.dispose()}
 const a=fea.shear_mpa,n=a.length,xyz=[],col=[],idx=[],peak=max(...a["map"](abs))
 for(let i=0;i<n;i++){
 const u=q/2+fea.x_m[i]-1.5*fea.span
 const p=point(u,4.81),b=point(u,-.81),color=new T.Color().setHSL(.59*(1-abs(a[i])/peak),.76,.5)
 for(let y of [9.54,10.95,11.204,11.204,10.95,9.54]){
 const h=xyz.length/3%6<3?p:b;xyz.push(h.x,y,h.z);col.push(...color.toArray())
 }
 if(i<n-1)for(let j=0;j<5;j++){let k=6*i+j;idx.push(k,k+6,k+1,k+1,k+6,k+7)}
 }
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx)
 field=mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),root,false)
}
let lines=[]
function skeleton(){
 wires.visible=U.avatar;if(!wires.visible)return
 clearGroup(wires)
 let a=[[],[],[],[]]
 for(const t of trains){
 let start=t.s+t.dir*15
 const v=(s,r=t.r,h=15.2)=>{let p=point(s,r);return [p.x,h+43*U.explode/100,p.z]}
 for(let k=-14;k<=14;k+=2)a[0].push(...v(t.s+k,t.r,12.1),...v(t.s+k+2,t.r,12.1),...v(t.s+k,t.r-1.32,12.1),...v(t.s+k,t.r+1.32,12.1))
 for(let r of [-1.4,1.4])for(let k=0;k<24;k++)a[t.block?1:0].push(...v(start+t.dir*k*brake(t.v)/24,t.r+r),...v(start+t.dir*(k+1)*brake(t.v)/24,t.r+r))
 a[t.block?1:0].push(...v(start+t.dir*brake(t.v),t.r-1.4),...v(start+t.dir*brake(t.v),t.r+1.4))
 const len=point(t.s).k*t.v*t.v*7
 if(len>0)a[1].push(...v(t.s),...v(t.s,t.r+len),...v(t.s,t.r+len),...v(t.s+1,t.r+len-1),...v(t.s,t.r+len),...v(t.s-1,t.r+len-1))
 let to=round(t.s/q)*q+45
 for(let k=0;k<24;k++)a[t.w<0?2:3].push(...v(t.s+(to-t.s)*k/24,t.r,17),...v(t.s+(to-t.s)*(k+1)/24,t.r,17))
 a[t.w<0?2:3].push(...v(to,t.r,17),...v(to,15,5))
 }
 for(let [i,arr] of a.entries()){if(!arr.length)continue;let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(arr,3));let l=new T.LineSegments(g,new T.LineBasicMaterial({color:[0x22ffe0,0xff834b,0x52ff7f,0xffd767][i],depthTest:false,transparent:true}));l.renderOrder=5;wires.add(l)}
}

const modes={orbit:'轨道视角',free:'整机 6-DoF',drag:'零件拖拽',explode:'爆炸拆解',section:'实时剖切',avatar:'骨架 Avatar'}
const captions={all:'环线总览',train:'列车跟随',bogie:'铰接转向架',bridge:'连续箱梁',curve:'小半径弯道'}
const buttons=(items,key)=>Object.entries(items)["map"](([k,v])=>'<button data-'+key+'="'+k+'">'+v+'</button>').join('')
let drag=null,ref=V(),sel=false,toaster,auto=0,tick=0
function resize(){
 const rect=$('#view').getBoundingClientRect();gfx.setSize(rect.width,rect.height,false)
 const old=cam.aspect;cam.aspect=rect.width/rect.height;cam.updateProjectionMatrix()
 if(old!==cam.aspect&&trains.length)focus(U.focus)
}
function anchor(){
 if(U.focus==='all')return V(0,-E*.035,0)
 if(U.focus==='train'||U.focus==='bogie'){
 let o=active().bogies[1];return o.getWorldPosition(V()).add(V(0,U.focus==='bogie'?.45:1.45,0))
 }
 let p=point(q/2,2);return root.localToWorld(V(p.x,U.focus==='bridge'?10.22+deck.position.y:12.45+rail.position.y,p.z))
}
function focus(key){
 U.focus=key;pose()
 const portrait=cam.aspect<.8,n=anchor(),c=max(1,1.26/cam.aspect),v=({all:(portrait?[.4*E,3.19*E,1.53*E]:[1.05*E,2.36*E,3.37*E]),curve:[41,15,14],bridge:[18,6,6],train:[18,6.4,14],bogie:[4.2,2.5,5.5]})[key]
 if(key==='train'||key==='bogie'){const p=point(active().s);v[0]=cos(p.a)*v[0]+sin(p.a)*v[2];v[2]=cos(p.a)*v[2]-sin(p.a)*(key==='train'?18:4.2)}
 cam.position.copy(n).add(V(...v).multiplyScalar(key==='all'?max(1,1.25/cam.aspect):c));ctl.target.copy(n);ref=n.clone()
 const w=cvs.clientWidth,h=cvs.clientHeight
 cam.clearViewOffset()
 if(key==='all'&&w>0&&h>0&&!cover)cam.setViewOffset(w,h,-w*(portrait?.006:.045),h*(portrait?.066:.1),w,h)
 ctl.update();gfx.shadowMap.needsUpdate=true
}
function section(){
 const axes={X:V(1,0,0),Y:V(0,1,0),Z:V(0,0,1)},normal=axes[U.axis]
 let b=U.focus==='all'?(U.axis==='Y'?87:E+25):U.focus==='bogie'?2:10
 let d=normal.dot(anchor())+U.cut*b/100
 gfx.clippingPlanes=U.mode==='section'?[new T.Plane(normal,-d)]:[]
 if(tab===3&&U.layer<100){const h=U.focus==='bogie'?11.52+U.layer*.0096:9.15+U.layer*.022;gfx.clippingPlanes=[new T.Plane(V(0,-1,0),h)]}
}
function setMode(m){
 m=Object.keys(modes).find(k=>k===m||modes[k]===m)||'orbit'
 if(m==='avatar'){U.avatar=!U.avatar;m=U.avatar?'avatar':'orbit'}
 if(U.mode==='explode'&&m!=='explode')U.explode=0
 U.mode=m;ctl.enabled=m!=='free'
 if(m==='explode'){U.explode=50;focus('all')}
 if(m==='drag'&&U.focus==='bogie')focus('train')
 if(m==='section'&&U.focus==='all')focus('bridge')
 dock();renderPanel();pose();section();return state()
}
function dock(){
 $('.ce-mode-bar').innerHTML=Object.keys(modes)["map"](k=>'<button class="ce-mode-btn '+(U.mode===k||k==='avatar'&&U.avatar?'active':'')+'" data-mode="'+k+'">'+modes[k]+'</button>').join('')
 let el=$('#controls');el.hidden=!['explode','section','free'].includes(U.mode)
 el.innerHTML=U.mode==='explode'?'分解 <input type="range" min="0" max="100" value="'+U.explode+'" id="explode"><b>'+U.explode+'%</b>':U.mode==='section'?['X','Y','Z']["map"](a=>'<button data-axis="'+a+'" class="'+(a===U.axis?'hot':'')+'">'+a+'</button>').join('')+'<input id="cut" type="range" min="-100" max="100" value="'+U.cut+'"><b>'+U.cut+'%</b>':'拖移 · 右键旋转 · 滚轮纵移 · Q / E 滚转'
}
function projection(t){
 let p=t.bogies[1].getWorldPosition(V());p.y+=U.focus==='bogie'?.4:1.55;p.project(cam)
 let b=$('#scene').getBoundingClientRect();return [b.left+(1+p.x)*b.width/2,b.top+(1-p.y)*b.height/2]
}
function localPick(e){
 let ray=new T.Raycaster,b=$('#scene').getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),cam)
 const plane=new T.Plane(V(0,1,0),-13-43*U.explode/100).applyMatrix4(root.matrixWorld)
 let pt=ray.ray.intersectPlane(plane,V());return pt?root.worldToLocal(pt):null
}
function along(e,t){
 let v=localPick(e),s=t.s,d=Infinity
 if(!v)return s
 for(let i=0;i<L;i+=3){let p=point(i,t.r),dist=hypot(v.x-p.x,v.z-p.z);if(dist<d){s=i;d=dist}}
 const p=point(s,t.r);return mod(s+((v.x-p.x)*cos(p.a)-(v.z-p.z)*sin(p.a))/(1+t.r*p.k),L)
}
function label(){
 const el=$('#overlay');el.style.visibility=sel?'visible':'hidden'
 if(!sel)return
 const b=$('#scene').getBoundingClientRect(),t=active(),p=projection(t),x=p[0]-b.left,y=p[1]-b.top
 const sx=clamp(x+35,12,b.width-135),sy=clamp(y-43,17,b.height-17)
 const path=el.querySelector('path'),tex=el.querySelector('text')
 const groups=U.focus==='bogie'?[t.bogies[1]]:t.shells
 const poly=groups["map"](obj=>{
 const vertices=[]
 const bogie=U.focus==='bogie'
 for(let x of [-1,1])for(let y of [0,1])for(let z of [-1,1]){
 const v=obj.localToWorld(V(x*(bogie?1.5:4.77),bogie?y*.92:.9+y*2.8,z*(bogie?1.17:1.36))).project(cam)
 vertices.push([(1+v.x)*b.width/2,(1-v.y)*b.height/2])}
 vertices.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 const half=pts=>{let h=[];for(let v of pts){while(h.length>=2){const a=h[h.length-2],c=h[h.length-1];if((c[0]-a[0])*(v[1]-a[1])-(c[1]-a[1])*(v[0]-a[0])>0)break;h.pop()}h.push(v)}h.pop();return h}
 return 'M'+[...half(vertices),...half(vertices.reverse())]["map"](x=>x.join(',')).join(' L')+' Z '
 }).join('')
 path.setAttribute('d',poly+'M'+x+','+y+'l4,4 -4,4 -4,-4 4,-4 L'+sx+','+sy+' h109');tex.setAttribute('x',sx);tex.setAttribute('y',sy-5);tex.textContent='L0'+(t.i+1)+' · '+(U.focus==='bogie'?'铰接架':f(t.v*3.6,1)+' km/h')
}
const cvs=$('#scene')
cvs.addEventListener('pointerdown',e=>{
 if(U.mode==='free'){drag={free:true,x:e.clientX,y:e.clientY,b:e.button};cvs.setPointerCapture(e.pointerId);return}
 if(e.button!==0||!['drag','orbit','avatar'].includes(U.mode))return
 let nearestTrain=nearest(trains,0,t=>{let [x,y]=projection(t);return hypot(e.clientX-x,e.clientY-y)})
 let [x,y]=projection(nearestTrain),dist=hypot(x-e.clientX,y-e.clientY)
 if(dist>max(18,cam.aspect*5500/cam.position.distanceTo(ctl.target))&&U.mode!=='drag'){sel=false;return}
 if(U.mode==='drag'&&dist>45&&U.focus==='all'){
 const p=localPick(e);if(!p)return
 let first=nearest(trains,0,t=>{let q=point(t.s,t.r);return hypot(q.x-p.x,q.z-p.z)})
 if(first!==nearestTrain)return
 }
 e.stopImmediatePropagation();e.preventDefault()
 sel=true;U.selected=nearestTrain.i;drag={t:nearestTrain,off:nearestTrain.s-along(e,nearestTrain),x:e.clientX,y:e.clientY};cvs.setPointerCapture(e.pointerId)
},true)
cvs.addEventListener('pointermove',e=>{
 if(!drag)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.free){
 drag.x=e.clientX;drag.y=e.clientY
 if(drag.b===2||e.shiftKey){root.rotation.y+=dx*.005;root.rotation.x+=dy*.005}
 else root.position.add(V(dx,-dy,0).applyQuaternion(cam.quaternion).multiplyScalar(cam.position.distanceTo(ctl.target)/cvs.clientHeight*.65))
 gfx.shadowMap.needsUpdate=true
 }else if(hypot(dx,dy)>1){move(drag.t,along(e,drag.t)+drag.off);drag.moved=true}
},true)
function release(){if(!drag)return;if(drag.t)renderPanel();drag=null}
cvs.addEventListener('pointerup',release,true);cvs.addEventListener('pointercancel',release,true)
cvs.addEventListener('wheel',e=>{if(U.mode==='free'){e.preventDefault();root.position.add(cam.getWorldDirection(V()).multiplyScalar(e.deltaY*.2));gfx.shadowMap.needsUpdate=true}},{passive:false})
document.addEventListener('keydown',e=>{if(U.mode==='free'&&['q','e'].includes(e.key)){root.rotation.z+=e.key==='q'?.05:-.05;gfx.shadowMap.needsUpdate=true}})
function state(){const t=active();return {...U,...solve(),saving:energy.saving_pct[U.phase],sf:fea.sf,trainPixels:trains["map"](projection),trains:trains["map"](o=>({s:o.s,v:o.v*3.6,block:o.block,brake:brake(o.v),gap:gap(o),power:o.w})),position:root.position.toArray(),rotation:root.rotation.toArray().slice(0,3),tab,section:!!gfx.clippingPlanes.length,drawCalls:gfx.info.render.calls}}
const panel=$('.ce-drawer-body'),nav=$('.ce-tabs')
const num=(k,v,d,u)=>'<div class="metric"><span>'+k+'</span><b>'+f(v,d)+' '+u+'</b></div>',row=s=>'<div class="row">'+s+'</div>',card=(k,s)=>'<section class="ce-card"><div class="ce-card-title">'+k+'</div>'+s+'</section>'
let rows
const range=(k,n,lo,hi,unit,step=1)=>'<label for="'+k+'">'+n+'<b id="'+k+'Val">'+U[k]+' '+unit+'</b></label><input type="range" id="'+k+'" data-unit="'+unit+'" min="'+lo+'" max="'+hi+'" value="'+U[k]+'" step="'+step+'">'
const play=()=>row(buttons({play:U.run?'Ⅱ 暂停':'▶ 运行',speed:U.speed+'×',stop:U.fault?'解除故障':'L01 停车'},'act'))
const listBOM=()=>{let val=$('#query').value.toLowerCase();$('#items').innerHTML=mfg.bom.filter(v=>JSON.stringify(v).toLowerCase().includes(val))["map"](b=>'<p><strong>'+b.name+'</strong> × '+b.qty+' '+b.unit+'<br>'+b.group+' · '+b.material+' · '+f(b.mass_kg,2)+' kg</p>').join('')}
function renderPanel(){
 const old=panel.scrollTop;nav.innerHTML=['操控与骨架','参数化建模','多物理仿真','制造与下载']["map"]((v,i)=>'<button data-tab="'+i+'" class="ce-tab '+(i===tab?'active':'')+'">'+v+'</button>').join('')
 let vRange=range('v','弯道限速 · v',25,80,'km/h'),hRange=range('h','外轨超高 · cant_mm',0,120,'mm')
 if(tab===0){
 panel.innerHTML=card('01   环线调度   /   CBTC', '<canvas id="map" width="580" height="302"></canvas>'+play()+'<div id="fleet"></div>')+
 card('02   观察与选件',row(buttons(captions,'focus'))+row(buttons({drag:'拖动列车',avatar:U.avatar?'关闭骨架':'显示骨架',reset:'复位'},'act'))+'<p>拖动列车测试后车制动。空白处旋转，右键平移，滚轮缩放。</p><p id="live"></p>')+
 card('03   防护与牵引', '<p><strong>青绿</strong> 车体与制动包络　<span class="danger">橙色</span> 离心方向或间距告警</p><p>黄色为取流，绿色为制动回馈。安全距离以静止前车为界。</p><div id="dispatch"></div>')
 }else if(tab===1){
 panel.innerHTML=card('名义尺寸与运营参数',range('R','最小曲线半径 · radius_m',50,250,'m')+hRange+vRange+range('n','上线列车数 · n',2,6,'列')+range('span','名义墩距 · span_m',20,38,'m')+row(buttons({reset:'恢复默认尺寸',curve:'查看弯道'},'act')))+card('参数联算','<div id="metrics"></div><p>cad.py 使用 radius_m、cant_mm、span_m。超高随 40 m 缓和段线性过渡。墩数取整并均匀分跨。质量按满载每列 60 t 联算，详见制造清单。</p>')+
 card('数据适用范围','<p>车辆指标按当前参数求值。网耗与运能读自 R80 时刻表。桥梁与运行图选用最近离散工况，仿真页列出具体参数。</p>')
 }else if(tab===2){
 panel.innerHTML=card('联合工况控制',vRange+hRange+range('phase','外线发车相位',0,60,'s')+play()+row(buttons({cloud:U.cloud?'关闭云图':'剪应力云图',eco:'优化相位',bridge:'剖切箱梁'},'act'))+'<div id="metrics"></div>')+card('速度与横向动力学','<canvas width="580" height="360" id="chart"></canvas><p id="note"></p><div class="legend"></div><p id="peak"></p>')
 }else{
 panel.innerHTML=card('模型装配与分层',range('assembly','装配进度',0,100,'%')+range('layer','层面预览',0,100,'%')+row(buttons({animate:auto?'停止装配':'播放装配',bogie:'铰接架',bridge:'箱梁'},'act'))+'<p>按模型高度剖视，实际层厚及支撑设置以切片软件为准。</p>')+card('构架 · CNC 俯视刀路','<canvas id="mill" width="580" height="250"></canvas><p>LinuxCNC / UGS，上机前须人工复核坐标、装夹和进给。</p>')+card('交付文件',mfg.downloads["map"](x=>'<a class="dl" href="'+x.href+'" download id="'+x.id+'">'+x.label+'<small>'+x.badge+' · '+x.size_human+'</small></a>').join(''))+card('材料与质量分解','<input id="query" type="search" placeholder="检索构件 / 材料"><div id="items"></div>')
 $('#query').oninput=listBOM;listBOM();drawMill()
 }
 panel.scrollTop=old;refresh()
}

function graph(ctx,ar,color,width=3){
 ctx.beginPath();for(let i=0;i<ar.length;i++)ctx.lineTo(...ar[i]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
}
function drawMill(){
 const ctx=$('#mill').getContext('2d');ctx.fillStyle='#0a181d';ctx.fillRect(0,0,580,250)
 const pts=mfg.cnc||[];let mx=1;for(let p of pts)mx=max(mx,abs(p[0]),abs(p[1]));graph(ctx,pts["map"](p=>[290+115*p[0]/mx,125-115*p[1]/mx]),'#4ed6bd',1.3)
}
function chart(){
 let ctx=$('#chart').getContext('2d');ctx.clearRect(0,0,580,360);ctx.font='20px sans-serif'
 const text=(str,x,y,c='#abc1be')=>{ctx.fillStyle=c;ctx.fillText(str,x,y)}
 const p=profile
 text('内线速度  /  km/h',9,27);text('0 – 1.6 km',452,27);let vmax=max(...p.kmh)
 graph(ctx,p.kmh["map"]((v,i)=>[10+p.s_m[i]*.35,146-102*v/vmax]),'#56dafa')
 graph(ctx,[[10,147],[570,147]],'#435762',1);text(f(vmax,1),10,57)
 const data=Array.from({length:56},(_,i)=>solve(25+i)),aq=max(.65,...data["map"](p=>abs(p.aq))),yq=max(.8,...data["map"](p=>p.yq))
 text('|aᵩ| 0–'+f(aq)+' m/s²',9,195,'#46e9bc');text('Y/Q 0–'+f(yq),376,195,'#ffab63')
 graph(ctx,data["map"]((v,i)=>[10+i*10,316-105*abs(v.aq)/aq]),'#46e9bc')
 graph(ctx,data["map"]((v,i)=>[10+i*10,316-105*v.yq/yq]),'#ffab63')
 graph(ctx,[[10,317],[570,317]],'#435762',1)
 graph(ctx,[[10+10*(U.v-25),210],[10+10*(U.v-25),316]],'#ccdfe0',2)
 text('25',10,350);text('弯道限速  /  km/h',210,350);text('80',536,350)
}
function refresh(){
 const z=solve(),p=profile
 $('.ce-kpi-bar').innerHTML=[['弯道',U.v+' km/h'],['aᵩ',f(z.aq,3)+' m/s²'],['Y/Q',f(z.yq,3)]]["map"](([k,v],i)=>'<div class="ce-kpi-pill">'+k+'<strong class="'+(i&&z.warn?'danger':'')+'">'+v+'</strong></div>').join('')
 if($('#metrics'))$('#metrics').innerHTML='<p class="'+(z.warn?'danger':'teal')+'">'+(z.warn?'超限 · '+(abs(z.aq)>.65?'横向加速度 ':'')+(z.yq>=.8?'Y/Q':''):abs(z.aq)>.4?'超过正线 0.40 参考值':'项目限值内')+'</p>'+
 num('横向加速度 · 限 0.65',z.aq,3,'m/s²')+num('轮轨比 · 限 0.80',z.yq,3,'')+num('超高角',atan(U.h/1500)*rad,2,'°')+num('满载车队质量',60*U.n,0,'t')+num('支座抗倾覆系数',fea.sf,3,'')+(fea.sf<2.5?'<p class="danger">小于 2.50 · 支座抗倾覆不足</p>':'')+num('R80 双向运能',energy.pph,0,'人/h')+num('R80 净取电',energy.net_kwh[U.phase],2,'kWh')+num('R80 对比同步节能',energy.saving_pct[U.phase],2,'%')+(energy.uniform_mean_kwh?num('对比均匀相位均值',100*(1-energy.net_kwh[U.phase]/energy.uniform_mean_kwh),2,'%'):'')+num('R80 回馈利用',energy.transfer_kwh[U.phase],2,'kWh')
 if(tab===2){chart();$('#note').textContent='R80 运行图 · '+p.v+' km/h。车辆曲线按当前 R'+U.R+'、h'+U.h+' 计算。';$('#peak').textContent='腹板剪应力  0 – '+f(max(...fea.shear_mpa["map"](abs)),3)+' MPa · '+fea.span+' m 跨，R80，'+fea.v+' km/h'}
 live()
}
function live(){
 let t=active(),bad=trains.some(o=>o.block),z=solve()
 $('#read').innerHTML='<em>●　'+(U.run?'运行':'暂停')+'</em>　'+captions[U.focus]+'　/　R'+U.R+' m<br>'+(bad?'<span class="danger">移动闭塞制动</span>':z.warn?'<span class="danger">超限 · aᵩ '+f(z.aq)+' m/s² · Y/Q '+f(z.yq)+'</span>':U.avatar?'CBTC　·　防护及馈电':U.cloud?'剪应力　0 – '+f(fea.peak_shear_mpa,3)+' MPa':f(L/1000,2)+' km　·　'+U.n+' 列双向')
 if(mobile()&&$('#phone'))$('#phone').innerHTML=U.focus==='all'&&document.body.classList.contains('fold')?'<div><b>'+U.v+' <small>km/h</small></b>曲线限速</div><div><b>'+f(z.aq)+' <small>m/s²</small></b>横向加速度</div><div><b>'+f(z.yq,3)+'</b>轮轨比 Y/Q</div>':''
 if(tab!==0)return
 const ctx=$('#map').getContext('2d'),pt=(u,r)=>{let p=point(u,r);return [290+222*p.x/E,151+112*p.z/E]}
 ctx.clearRect(0,0,580,302);ctx.font='20px sans-serif';ctx.textAlign='center'
 for(let r of [-9,13])graph(ctx,Array.from({length:121},(_,i)=>pt(L*i/120,r)),r<0?'#4bcdbd':'#cd895d',3)
 for(let i=0;i<4;i++){let [x,y]=pt(i*q,2);ctx.fillStyle='#f1f7f3';ctx.fillRect(x-6,y-6,12,12);ctx.fillText(['南站','东站','北站','西站'][i],x+(i===1?37:i===3?-37:0),y+(i===0?33:i===2?-17:7))}
 ctx.fillStyle='#98bdb4';ctx.fillText('L0'+(t.i+1)+'　'+f(t.v*3.6,1)+' km/h',290,145);ctx.fillText(f(t.w,0)+' kW　'+(t.w<0?'回馈':t.w>0?'牵引':'停留'),290,177)
 for(let o of trains){const [x,y]=pt(o.s,o.r?13:-9);ctx.fillStyle=o.block?'#ff6155':o.r?'#ffb374':'#6bf3cd';ctx.beginPath();ctx.arc(x,y,t===o?15:11,0,2*PI);ctx.fill();ctx.fillStyle='#10262d';ctx.fillText(o.i+1,x,y+7)}
 const fleet=$('#fleet')
 if(fleet.childElementCount!==trains.length){fleet.className='row';fleet.innerHTML=trains["map"](o=>'<button data-id="'+o.i+'">L0'+(o.i+1)+'</button>').join('')}
 for(let o of trains)fleet.children[o.i].className=o===t?'hot':''
 $('#live').innerHTML='L0'+(t.i+1)+' · '+(t.r?'外线':'内线')+' · 径向偏转 '+f(Math.atan(5*point(t.s).k/(1+t.r*point(t.s).k))*rad)+'°<br>前方净距 '+(gap(t)===L-30?'单车':f(gap(t),1)+' m')+' · 防护 '+f(brake(t.v),1)+' m'
 $('#dispatch').innerHTML=num('基准回放节能',energy.saving_pct[U.phase],1,'%')+num('发车相位',U.phase,0,'s')+num('故障试验最小净距',sim.fault.min_gap_m,2,'m')+(U.R===80&&U.h===100?'<p>基准 BVH · 12,800 姿态，0 新增互穿<br>屏障净空下界 447.7 mm · 车钩摆角 ≤ 4.65°</p>':'<p>几何已变更，须重新校核限界。</p>')
}
function dimension(k,val){
 U[k]=val
 if(['R','span','h'].includes(k)){layout();structure()}
 if(k==='phase')U.eco=false
 if(['R','v','phase','n'].includes(k))schedule();else data()
 if(['v','span','R'].includes(k))heat()
 if(k==='assembly'){U.explode=100-val;if(U.focus!=='all')focus('all')}
 if(k==='layer'&&U.focus==='all')focus('bridge')
 pose();if(k==='R')focus(U.focus)
 gfx.shadowMap.needsUpdate=true
}
function notify(text){
 const n=$('#toast');n.textContent=text;n.hidden=false;clearTimeout(toaster);toaster=setTimeout(()=>n.hidden=true,4200)
}
function toggle(force){
 const fold=force??!document.body.classList.contains('fold');document.body.classList.toggle('fold',fold);$('.ce-drawer').classList.toggle('collapsed',fold);resize()
}
function go(k){
 if(k==='play')U.run=!U.run
 else if(k==='speed')U.speed=U.speed===1?4:U.speed===4?10:1
 else if(k==='stop'){U.fault=!U.fault;U.run=true;if(!U.fault)schedule()}
 else if(k==='eco'){U.eco=true;schedule();U.run=true;U.avatar=true;notify('相位 '+U.phase+' s · 节能 '+f(energy.best_pct,2)+'%')}
 else if(k==='animate'){auto=auto?0:1;if(auto){U.mode='orbit';U.layer=100;dimension('assembly',0)}}
 else if(k==='cloud'){U.cloud=!U.cloud;if(U.cloud)focus('bridge')}
 else if(k==='bridge'){U.cloud=tab!==3;U.axis='X';U.cut=0;focus('bridge');setMode('section')}
 else if(k in captions){if(k==='bogie'&&U.mode==='section')setMode('orbit');focus(k);sel=k==='bogie'||k==='train'}
 else if(k in modes)setMode(k)
 else if(k==='reset')reset()
 dock();renderPanel()
}
function panelSwitch(i){
 if(i!==3){auto=0;U.layer=100;if(U.assembly!==100){U.explode=0;U.assembly=100}}
 tab=i;panel.scrollTop=0;renderPanel()
}
function reset(){
 Object.assign(U,def);auto=0;sel=false;root.position.set(0,0,0);root.rotation.set(0,0,0)
 layout();structure();schedule();heat();pose();focus('all');ctl.enabled=true;dock();renderPanel();section()
}
function applyControlSignal(cmd){
 if(cmd.reset)reset()
 for(const [k,[lo,hi]] of Object.entries({R:[50,250],v:[25,80],h:[0,120],n:[2,6],span:[20,38],phase:[0,60],explode:[0,100],cut:[-100,100],selected:[0,U.n-1]}))if(Number.isFinite(cmd[k]))dimension(k,clamp(round(cmd[k]),lo,hi))
 if(cmd.mode)setMode(cmd.mode);if(cmd.explode!=null)U.explode=clamp(cmd.explode,0,100)
 if(cmd.axis&&'XYZ'.includes(cmd.axis))U.axis=cmd.axis
 if(cmd.focus in captions)focus(cmd.focus)
 for(let k of ['run','avatar','cloud','fault'])if(k in cmd)U[k]=!!cmd[k]
 if(cmd.eco)go('eco')
 if(cmd.move)move(active(),active().s+active().dir*cmd.move)
 dock();renderPanel();section();return state()
}
function execNaturalLanguage(txt){
 let s=String(txt).trim(),cmd={},reply=''
 if(/恢复|重置|复位/.test(s))cmd.reset=true
 if(/启动|运行|继续|发车/.test(s))cmd.run=true
 if(/暂停/.test(s))cmd.run=false
 if(/故障|停车/.test(s))cmd.fault=true
 if(/骨架|防护|闭塞|回馈/.test(s))cmd.avatar=!/关闭/.test(s)
 const num=s.match(/([二三四五六2-6])列/);if(num)cmd.n=Number(num[1])||'〇一二三四五六'.indexOf(num[1])
 if(/节能|协同/.test(s)){cmd.eco=true;cmd.mode='orbit';cmd.focus='all';cmd.cloud=false}
 if(/转向架|弹簧|橡胶/.test(s)){cmd.focus='bogie';cmd.mode='orbit';cmd.cloud=false;cmd.avatar=false;sel=true}
 else if(/箱梁|扭矩|应力/.test(s)){cmd.focus='bridge';cmd.cloud=true;cmd.mode='section';cmd.axis='X';cmd.cut=0}
 else if(/弯道|弯速|曲线/.test(s)){cmd.focus='curve';cmd.mode='orbit';cmd.cloud=false}
 else if(/全城|全景|总览/.test(s))cmd.focus='all'
 if(/爆炸/.test(s)){cmd.mode='explode';cmd.explode=+(s.match(/(\d+)\s*%/)?.[1]||50)}
 if(/剖切/.test(s)){cmd.mode='section';cmd.axis=s.toUpperCase().match(/[XYZ]/)?.[0]||'X'}
 let v=s.match(/(\d+)\s*(km|公里|千米)/i)||s.match(/(?:提至|限速|速度|提速至)\s*(\d+)/)
 if(v)cmd.v=+v[1];if(/加速|提速|减速|降速/.test(s)&&!/至/.test(s)&&v)cmd.v=U.v+(/减速|降速/.test(s)?-1:1)*Number(v[1])
 let r=s.match(/(\d+)\s*米(?:小半径|弯|曲)/)||s.match(/(?:半径|R)\s*(\d+)/i);if(r)cmd.R=+r[1]
 let h=s.match(/超高\s*(\d+)/);if(h)cmd.h=+h[1]
 const m=s.match(/(前进|后退|向前|向后)\s*(\d+(?:\.\d+)?)/)
 if(m)cmd.move=(m[1].includes('后')?-1:1)*Number(m[2])
 if(!Object.keys(cmd).length){notify('请试试「转向架」「节能发车」或「向前 10 米」');return {ok:false}}
 let res=applyControlSignal(cmd);if(cmd.explode!=null)dimension('explode',cmd.explode)
 reply=cmd.eco?'协同相位 '+U.phase+' 秒 · 实算节能 '+f(energy.best_pct)+'%':cmd.cloud?'箱梁剖面 · 峰值剪应力 '+f(fea.peak_shear_mpa,3)+' MPa':cmd.v?'R'+U.R+' · '+U.v+' km/h · aᵩ '+f(res.aq)+' · Y/Q '+f(res.yq)+(res.warn?' · 超限':''):cmd.reset?'已恢复默认':cmd.move?'位置已同步 · '+f(active().s,1)+' m':U.n+' 列 · '+captions[U.focus]+' · '+modes[U.mode]
 dock();notify(reply);return {ok:true,reply,...state()}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let x=b.dataset
 if(b.id==='toggle')toggle()
 if(b.id==='reset')reset()
 if(x.mode)setMode(x.mode)
 if(x.tab!=null)panelSwitch(+x.tab)
 if(x.axis){U.axis=x.axis;U.cut=0;dock();section()}
 if(x.act)go(x.act)
 if(x.focus){go(x.focus);if(mobile())toggle(true)}
 if(x.id!=null){U.selected=Number(x.id);sel=true;focus('train');if(mobile())toggle(true)}
 if(b.closest('form')&&b.type==='button')execNaturalLanguage(b.textContent)
})
document.addEventListener('input',e=>{
 const b=e.target;if(b.type!=='range')return
 dimension(b.id,+b.value)
 if(b.closest('#controls'))$('#controls b').textContent=b.value+'%'
 else $('#'+b.id+'Val').textContent=b.value+' '+b.dataset.unit
 refresh()
})
$('.ce-nl-bar').onsubmit=e=>{e.preventDefault();let b=$('.ce-nl-bar input');execNaturalLanguage(b.value);b.value='';b.blur()}
let prior=0,redraw=0,lastShadow=0,dirty=true
ctl.addEventListener?.("change",()=>dirty=true)
for(const ev of ["input","click","pointermove","resize","keydown","pointerup","wheel"])addEventListener(ev,()=>dirty=true,{passive:true})
function frame(now){
 let dt=min(.1,(now-prior)/1000);prior=now
 if(!dirty&&!U.run&&!auto&&!drag&&now-redraw<450)return
 if(U.run&&now-lastShadow>550||drag||auto){gfx.shadowMap.needsUpdate=true;lastShadow=now}
 dirty=false
 if(auto){U.assembly=min(100,U.assembly+dt*18);U.explode=100-U.assembly;$('#assembly').value=U.assembly;$('#assemblyVal').textContent=round(U.assembly)+'%';if(U.assembly===100){auto=0;renderPanel()}}
 if(U.run&&dt>0){let left=dt*U.speed;while(left>1e-8){run(min(.05,left));left-=.05}}
 pose()
 if(!drag&&['train','bogie'].includes(U.focus)&&U.mode!=='free'){
 const a=anchor(),d=a.clone().sub(ref);cam.position.add(d);ctl.target.add(d);ref=a
 }
 if(ctl.enabled)ctl.update()
 let near=clamp(cam.position.distanceTo(ctl.target)*.032,.035,60)
 if(abs(near-cam.near)>near*.015){cam.near=near;cam.updateProjectionMatrix()}
 section()
 if(now-redraw>95||!U.run){skeleton();live();redraw=now}
 gfx.render(scene,cam);label()
}
toggle(cover||mobile());reset()
if(cover){focus('curve');cam.position.copy(ctl.target).add(V(55,24,25));ctl.update()}
addEventListener('resize',resize)
frame(performance.now());gfx.setAnimationLoop(frame)
function emit(fn){return (...args)=>{const value=fn(...args);dirty=true;return value}}
window.CANTUS_ENG={execNaturalLanguage:emit(execNaturalLanguage),applyControlSignal:emit(applyControlSignal),getLiveState:state,setMode:emit(setMode)}
