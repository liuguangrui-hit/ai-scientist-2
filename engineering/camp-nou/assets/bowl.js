'use strict';
const $=s=>document.getElementById(s), TAU=2*Math.PI,{sin,cos,hypot,max,min,abs}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)), fmt=(v,d=1)=>Number(v).toFixed(d), cover=new URLSearchParams(location.search).has('cover');
const modes=['轨道视角','整机 6-DoF','零件拖拽','爆炸拆解','实时剖切','骨架 Avatar'],tabs=['操控与骨架','参数化建模','多物理仿真','制造与下载'];
const parts=['草坪与球门','下层看台','中层看台','上层看台','张拉屋盖','外环坡道','VIP 环廊','视线探针','疏散出口','索网骨架','外压环','内拉环','屋面光伏'];
const defaults=()=>({mode:0,tab:0,wind:32,prestress:1,span:55,angle:30,blocked:0,occupancy:100,yaw:-.42,pitch:cover?1.09:1.015,roll:0,x:0,y:0,z:0,zoom:1,lift:0,upper:0,vip:0,explode:0,section:false,axis:'Z',clip:0,avatar:false,cloud:'none',probe:false,block:false,start:0,sector:13,row:89,selected:-1,sec:0,play:false,assembly:false,slice:100});
let s=defaults(),sim,mfg,roof,crowd,sight,dirty=true,timer,frame=0,ready=false;
const cv=$('stage'),gl=cv.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
if(!gl)throw Error('工作台需要 WebGL2');
function shader(type,src){
 const sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh
}
const prog=gl.createProgram();
gl.attachShader(prog,shader(gl.VERTEX_SHADER,`
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec3 rgb;
layout(location=3) in vec4 attr;
uniform mat3 turn;
uniform vec4 lens,offset;
uniform vec3 move;
uniform float wave;
out vec3 N,P,C,V;
out vec4 A;
void main(){
 P=p+move+vec3(0.,attr.y*wave,0.);
 V=turn*(P+offset.xyz);
 float w=lens.z-V.z;
 gl_Position=vec4(V.xy*lens.xy+vec2(0.,lens.w*w),-V.z,w);
 N=turn*n;
 C=rgb;
 A=attr;
}`));
gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,`
in vec3 N,P,C,V;
in vec4 A;
out vec4 color;
uniform vec4 clip;
uniform sampler2D silk;
uniform float id,cut,selected,elapsed,mode,phase;
uniform vec3 hit;
uniform vec2 rangeVal;
vec3 ramp(float x){
 x=clamp(x,0.,1.)*3.;
 return x<1.?mix(vec3(.2,.55,.81),vec3(.08,.81,.69),x):x<2.?mix(vec3(.08,.81,.69),vec3(.97,.74,.27),x-1.):mix(vec3(.97,.74,.27),vec3(.92,.37,.25),x-2.);
}
void main(){
 if(dot(P,clip.xyz)>clip.w||P.y>cut)discard;
 if(hit.x>0.){color=vec4((id+1.)/255.,(A.x+1.)/255.,(A.w+1.)/255.,1.);return;}
 bool fascia=id==5.&&A.z< -39000.;
 float ink=fascia?texture(silk,vec2(A.x,1.-A.w)).r:0.;
 vec3 albedo=mix(C,vec3(.70,.755,.77),ink);
 if(mode>0.&&A.z>-1.e4)albedo=ramp((A.z-rangeVal.x)/max(.0001,rangeVal.y-rangeVal.x));
 if(id==9.&&A.z< -2.e4&&(fract(A.y-phase)>.35||elapsed>A.x))discard;
 if(id==0.&&P.y<-.4){
  float r=length(P.xz/vec2(128.,113.));
  color=vec4(.01,.025,.035,.85*(1.-smoothstep(.93,1.16,r)));return;
 }
 vec3 normal=normalize(N),eye=normalize(vec3(0.,0.,520.)-V);
 if(dot(normal,eye)<0.)normal=-normal;
 vec3 light=normalize(vec3(-.45,.75,.65)),H=normalize(light+eye);
 float nl=max(dot(normal,light),0.),nv=max(dot(normal,eye),.001),nh=max(dot(normal,H),0.);
 float metal=(id==10.||id==11.||id==12.||id==9.)?.56:.035,rough=mix(.81,.28,metal);
 if(fascia){metal=mix(.52,.36,ink);rough=mix(.55,.68,ink);}
 float a2=pow(rough,4.),k=pow(rough+1.,2.)/8.;
 float D=a2/(3.141593*pow(nh*nh*(a2-1.)+1.,2.));
 float G=(nl/(nl*(1.-k)+k))*(nv/(nv*(1.-k)+k));
 vec3 col=pow(albedo,vec3(2.2)),F0=mix(vec3(.04),col,metal),F=F0+(1.-F0)*pow(1.-max(dot(eye,H),0.),5.);
 vec3 shaded=col*(.32+.12*normal.y+.16*max(dot(normal,vec3(.84,.42,-.36)),0.))+1.04*(col*(1.-F)*(1.-metal*.65)*nl+F*D*G/(4.*nv));
 if(id==4.){
  float edge=length(P.xz/vec2(125.,110.));
  shaded*=mix(vec3(.73,.81,.88),vec3(1.),smoothstep(.51,.91,edge));
 }
 if(id==0.&&P.y>=-.05){
  float lawn=length((P.xz-vec2(5.,-11.))/vec2(71.,54.));
  shaded*=mix(.98,.54,smoothstep(.68,1.03,lawn));
 }
 if(id==5.)shaded*=.66+.23*smoothstep(0.,62.,P.y);
 if(id==7.||id==9.||id==8.)shaded=max(shaded,col);
 shaded=shaded/(.96+.21*shaded);
 if(selected>.5&&nv<.2)shaded=vec3(.2,1.,.82);
 color=vec4(pow(min(shaded,vec3(1.)),vec3(1./2.2)),1.);
}`));
gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
const loc={},U=(nm,...a)=>gl['uniform'+a.length+'f'](loc[nm]??=gl.getUniformLocation(prog,nm),...a);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(hypot(...a)||1));
const pt=(a,b,h,t)=>[a*cos(t),h,b*sin(t)], rad=(t,r,h=0)=>pt(r,r,h,t),delta=TAU/48;
let chunks=[],id,buf,attr;
function group(i){
 id=i;attr=[0,0,-10001,0];buf=chunks[i]??={v:[],b:gl.createBuffer()};
 if(buf.v==null)buf.v=[];
}
function tri(a,b,c,color,n=unit(cross(sub(b,a),sub(c,a)))){
 const r=(color>>16)/255,g=((color>>8)&255)/255,l=(color&255)/255;
 for(let p of [a,b,c])buf.v.push(p[0],p[1],p[2],...n,r,g,l,p[5]??attr[0],p[3]??attr[1],p[4]??attr[2],p[6]??attr[3])
}
function quad(a,b,c,d,color){tri(a,b,c,color);tri(a,c,d,color)}
function tube(a,b,r,color,sides=5){
 const axis=unit(sub(b,a)),e=mul(unit(cross(axis,abs(axis[1])>.9?[1,0,0]:[0,1,0])),r),f=cross(axis,e);
 let u=e;
 for(let j=1;j<=sides;j++){const t=j*TAU/sides,v=add(mul(e,cos(t)),mul(f,sin(t)));quad([...add(a,u),a[3],a[4]],[...add(b,u),b[3],b[4]],[...add(b,v),b[3],b[4]],[...add(a,v),a[3],a[4]],color);u=v}
}
function upload(){
 for(let o of chunks)if(o?.v){gl.bindBuffer(gl.ARRAY_BUFFER,o.b);o.count=o.v.length/13;gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o.v),gl.STATIC_DRAW);o.v=null}
 dirty=true
}
function wipe(...ids){for(let i of ids)if(chunks[i])chunks[i].count=0}
function ring(a,b,h,r,c,n=144){
 for(let i=0;i<n;i++)tube(pt(a,b,h,i*TAU/n),pt(a,b,h,(i+1)*TAU/n),r,c)
}
function pitch(){
 group(0);
 quad([-155,-.6,-146],[155,-.6,-146],[155,-.6,146],[-155,-.6,146],0x111111);
 for(let i=0;i<144;i++){
 const a=i*TAU/144,b=(i+1)*TAU/144;
 tri([0,-.25,0],pt(132,117,-.25,a),pt(132,117,-.25,b),0x354750);
 tri([0,-.12,0],pt(73,54,-.12,a),pt(73,54,-.12,b),0x286450)
 }
 for(let j=0;j<20;j++){let x=-57+j*5.7;quad([x,0,-38],[x+5.7,0,-38],[x+5.7,0,38],[x,0,38],j%2?0x389164:0x318059)}
 const white=0xedf7df,line=(x,z,u,v)=>tube([x,.1,z],[u,.1,v],.105,white,4);
 line(0,-34,0,34);ring(9.15,9.15,.1,.105,white,48);
 for(let side of [-1,1]){let x=52.5*side;line(x,-34,x,34);line(-52.5,side*34,52.5,side*34);
 for(let [w,d] of [[20.16,16.5],[9.16,5.5]]){
 let y=x-side*d;line(y,-w,y,w);for(let z of [-w,w])line(x,z,y,z)
 }
 for(let z of [-3.66,3.66]){
 tube([x,0,z],[x,2.44,z],.12,white);tube([x,2.44,z],[x+side*2,0,z],.075,white)
 }
 tube([x,2.44,-3.66],[x,2.44,3.66],.115,white)
 }
 upload()
}
const seat=(r,t,f=0,h=0)=>{
 let a=52.5+sight.D[r]+f,b=34+sight.D[r]+f;
 let exp=2+3.2*max(0,1-(sight.D[r]+f-8)/31)**2,k=(abs(cos(t))**exp+abs(sin(t))**exp)**(-1/exp);
 return pt(a*k,b*k,sight.H[r]-1.16+h,t)
};
// Bay 16: opaque, continuous aluminium wall cassette between structural columns.
// The silkscreen is part of the wall's PBR material. No second polygon or pick target.
let maker;
function nativeFascia(){
 const t=15*delta;
 const A=pt(124.55,109.55,21,t+delta),B=pt(124.55,109.55,21,t);
 const w=hypot(...sub(B,A)),h=5.9,Y=[0,h,0],C=add(B,Y),D=add(A,Y);
 const inward=mul(unit(cross(sub(B,A),Y)),-.36);
 const tagged=(p,u,v)=>[...p,0,-40000,u,v];
 const steel=0x263c46;
 quad(tagged(A,0,0),tagged(B,1,0),tagged(C,1,1),tagged(D,0,1),steel);
 let q=[A,B,C,D];for(let j=0;j<4;j++){
  let a=q[j],b=q[(j+1)%4];quad(a,b,add(b,inward),add(a,inward),steel)
 }
 quad(add(A,inward),add(B,inward),add(C,inward),add(D,inward),steel);
 if(maker)return;
 const stamp=document.createElement('canvas');stamp.width=2048;stamp.height=Math.round(2048*h/w);
 const ctx=stamp.getContext('2d',{alpha:false});
 ctx.fillStyle='#000';ctx.fillRect(0,0,stamp.width,stamp.height);
 const label='CANTUS';ctx.font='700 300px Arial, sans-serif';
 const m=ctx.measureText(label),cw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,ch=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,d=.82*ch,g=.35*ch;
 const shrink=Math.min(.611*stamp.width/(cw+d+g),.56*stamp.height/ch);
 ctx.save();ctx.translate(stamp.width/2,stamp.height/2);ctx.scale(shrink,shrink);
 const left=-(cw+d+g)/2;
 ctx.fillStyle='#fff';ctx.fillText(label,left+d+g+m.actualBoundingBoxLeft,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 ctx.beginPath();ctx.moveTo(left,0);ctx.lineTo(left+d/2,-d/2);ctx.lineTo(left+d,0);ctx.lineTo(left+d/2,d/2);ctx.closePath();ctx.fill();ctx.restore();
 const bytes=ctx.getImageData(0,0,stamp.width,stamp.height).data;
 let l=stamp.width,r=0,bottom=0,top=stamp.height;
 for(let y=0;y<stamp.height;y++)for(let x=0;x<stamp.width;x++)if(bytes[4*(y*stamp.width+x)]>0){
 l=min(l,x);r=max(r,x+1);top=min(top,y);bottom=max(bottom,y+1)
 }
 let padding=[l/stamp.width,top/stamp.height,1-r/stamp.width,1-bottom/stamp.height];
 if(min(...padding)<.15||r<=l)throw Error('丝印边距不足');
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,stamp);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(gl.getUniformLocation(prog,'silk'),0);
 maker={part:5,bay:16,center:mul(add(A,C),.5),width:w,height:h,yaw:Math.atan2(-inward[0],-inward[2]),padding,inkPixels:[l,top,r,bottom],texture:[stamp.width,stamp.height]}
}
function stands(){
 wipe(1,2,3,5,6,8);
 for(let r=0;r<90;r++){
 let tier=Math.floor(r/30),vip=r>=30&&r<34;
 group(vip?6:1+tier);
 for(let k=0;k<48;k++){
 const t=k*delta,u=t+delta,margin=.008,seatColor=vip?0xe6bd79:((k+Math.floor(r/9))%6<2?0x963957:0x255585);
 attr[0]=r;attr[3]=k;
 const P=(a,d,h=0)=>seat(r,a,d,h),rise=r%30?sight.H[r]-sight.H[r-1]:.8;
 quad(P(t,-.38),P(u,-.38),P(u,.38),P(t,.38),0x91a1a6);
 quad(P(t,-.38),P(u,-.38),P(u,-.38,-rise),P(t,-.38,-rise),0x52646c);
 let l=t+margin,m=u-margin;
 quad(P(l,-.19,.26),P(m,-.19,.26),P(m,.21,.26),P(l,.21,.26),seatColor);
 quad(P(l,.21,.26),P(m,.21,.26),P(m,.26,.66),P(l,.26,.66),seatColor);
 if(r%30===29){
 quad(P(t,.38),P(u,.38),P(u,.38,-2),P(t,.38,-2),0xb9c4c6);
 tube(P(t,.38,.8),P(u,.38,.8),.08,0xd9dfdf);
 for(let q of [t,t+.5*delta])tube(seat(r-29,q,0,-.8),P(q,.36,-1.5),.37,0x91a0a4);
 tube(P(t,.36,-1.5),[P(t,.36)[0],-.2,P(t,.36)[2]],.65,0xc2cccf);
 }
 if(r===59){
 group(6);
 for(let j=0;j<2;j++){
 let h=3.45*j+sight.H[59]-8.4;
 let F=(a,r,z=0)=>pt(100+r,83+r,h+z,a);
 quad(F(t,-2.25),F(u,-2.25),F(u,2.25),F(t,2.25),0x88a3ac);
 quad(F(t,2),F(u,2),F(u,2,3.18),F(t,2,3.18),0x254951);
 tube(F(t,2,3.18),F(u,2,3.18),.18,0xf8d890)
 }
 group(1+tier)
 }
 }
 }
 upload();group(5);
 for(let j=0;j<144;j++){
 let t=j*TAU/144,u=(j+1)*TAU/144;
 const A=(q,h,r=0)=>pt(125+r,110+r,h,q);
 if(j%3===0){
 tube(A(t,0),A(t,84),.8,0xd3d8d7,6);
 tube(A(t,32),A(t+delta,67),.34,0xb5bfc1);
 tube(A(t,67),A(t+delta,32),.34,0xb5bfc1);
 }
 for(let k=0;k<7;k++){
 let h=7+k*7;
 quad(A(t,h,1),A(u,h,1),A(u,h,-6),A(t,h,-6),0x8f9fa3);
 quad(A(t,h,1),A(u,h,1),A(u,h-1.1,1),A(t,h-1.1,1),0xd3dad6);
 if(k===2&&j>=45&&j<48)continue;
 tube(A(t,h+1,1),A(u,h+1,1),.095,0xc4d5d5);
 if(j%3!==1)quad(A(t,h,-2),A(u,h,-2),A(u,h+4.4,-2),A(t,h+4.4,-2),k===4?0x804054:0x27454d);
 if(k<2){
 let y=(j/144+k)*20,r=y+20/144;
 quad(A(t,y,-4.4),A(u,r,-4.4),A(u,r,-1.6),A(t,y,-1.6),0x9cabb4);
 quad(A(t,y,-1.6),A(u,r,-1.6),A(u,r+1,-1.6),A(t,y+1,-1.6),0xd1dad9)
 }
 }
 }
 nativeFascia();upload();exits()
}
const turnGate=(i,k)=>48*Math.floor(i/48)+(i%48+k+48)%48,shownGate=i=>turnGate(i,s.start),sourceGate=i=>turnGate(i,-s.start);
const gateAngle=j=>delta*(j%48+(Math.floor(j/48)-1)/3);
function exits(){
 wipe(8);group(8);
 for(let j=0;j<144;j++){
 let t=gateAngle(j),idx=sourceGate(j),closed=crowd.closed.includes(idx),active=s.cloud==='flow';
 attr=[0,0,active&&!closed?crowd.times[idx]:-10001,j];
 let hw=1.075/hypot(131*sin(t),116*cos(t)),a=pt(131,116,.15,t-hw),b=pt(131,116,.15,t+hw),up=[0,closed?4:3,0];
 let c=closed?0xee453e:0x42bcab;
 quad(a,b,add(b,up),add(a,up),c);
 if(active||closed)quad(a,b,pt(139,124,.1,t+.012),pt(139,124,.1,t-.012),c)
 }
 upload()
}

function canopy(){
 wipe(4,9,10,11,12);
 for(let j=0;j<48;j++){
 let t=j*delta,u=t+delta;
 function A(f,a=t,b=0){
 let scale=1-f*s.span/125,ratio=(a-t)/delta;
 const mix=y=>y[j]*(1-ratio)+y[(j+1)%48]*ratio;
 return [...pt(125*scale,110*scale,b?68+7*f:84-7*f,a),mix(roof.u)*f*.001,s.cloud==='stress'?mix(roof.stress):s.cloud==='disp'?mix(roof.u):-10001]
 }
 group(4);attr[3]=j;
 for(let k=0;k<4;k++){
 let a=t+k*delta/4,b=a+delta/4;
 const fold=(r,q)=>{let p=A(r,q);p[1]-=(.45-.17*r)*sin((q-t)/delta*Math.PI);return p};
 quad(fold(0,a),fold(0,b),fold(1,b),fold(1,a),[0xa6c0cd,0xbcd2d9,0xc6d9df,0xb1c9d3][k])
 }
 group(12);attr[3]=j;
 for(let k=0;k<5;k++)for(let l=0;l<3;l++){
 let a=t+k*delta/5+.0011,b=a+delta/5-.0022,f=.056+l*.082;
 const pv=(r,q)=>{let p=A(r,q);p[1]+=.18;return p};
 quad(pv(f,a),pv(f,b),pv(f+.074,b),pv(f+.074,a),k%2?0x22445c:0x284f67)
 }
 group(10);attr[3]=j;
 for(let b=0;b<2;b++)tube(A(0,t,b),A(0,u,b),1.06,0xd2d6d0,8);
 tube(A(0),A(0,t,1),.5,0xb4c3c5);tube(A(0),A(0,u,1),.29,0xb9c6c8);
 group(11);attr[3]=j;
 for(let b=0;b<2;b++)tube(A(1,t,b),A(1,u,b),.49,0xe4c28c,8);
 tube(A(1),A(1,t,1),.27,0xb6c0c1);
 group(9);attr[3]=j;
 const c=s.avatar?0x45f6cb:0x889ca0;
 for(let b=0;b<2;b++){
 let a=A(0,t,b),v=A(1,t,b);a[1]+=.26;v[1]+=.26;
 let radius=Math.sqrt(sim.cases.materials.A_m2/Math.PI);
 tube(a,v,s.avatar||s.cloud==='stress'?max(.38,radius):radius,c,6)
 }
 for(let i=1;i<5;i++)tube(A(i/5),A(i/5,t,1),.12,s.avatar?0x91fce6:0x8c9fa6,4)
 }
 upload();paths()
}
function proxies(){
 wipe(14,15,16,17);
 if(!s.avatar)return;
 for(let k=0;k<3;k++){
 group(14+k);
 for(let i=0;i<48;i++){
 let a=i*delta,b=a+delta,r=k*30;
 const lo=t=>seat(r,t,0,.96),hi=t=>seat(r+29,t,0,.96);
 tube(lo(a),lo(b),.18,0x32f4d4,4);tube(hi(a),hi(b),.18,0x32f4d4,4);
 tube(lo(a),hi(a),.13,0x78bfe3,4)
 }
 }
 group(17);
 for(let i=0;i<48;i++){
 let a=i*delta,b=a+delta;
 tube(pt(125,110,84,a),pt(125,110,84,b),.38,0x98f9e5);
 tube(pt(125,110,68,a),pt(125,110,68,b),.38,0x98f9e5)
 }
 upload()
}
function metrics(){
 let weight=0,area=0,minGap=Infinity;
 const f=1-s.span/125;
 for(let k=0;k<48;k++){
 let t=k*delta,u=t+delta,a=pt(125,110,84,t),b=pt(125,110,84,u),c=pt(125*f,110*f,77,t),d=pt(125*f,110*f,77,u);
 area+=(hypot(...cross(sub(c,a),sub(b,a)))+hypot(...cross(sub(c,b),sub(d,b))))/2;
 weight+=2*hypot(...sub(c,a))*sim.cases.materials.A_m2*sim.cases.materials.density_kgm3;
 for(let r of [29,59,89]){
 let v=seat(r,t,0,1.16),rad=hypot(v[0]/125,v[2]/110);
 if(rad>=f)minGap=min(minGap,68+7*(1-rad)/(1-f)+lift(4)-v[1]-lift(Math.floor(r/30)+1))
 }
 }
 return {radial_t:weight/1000,area_m2:area,gap_m:minGap,intertier_m:2.45-4*(Math.tan(s.angle*Math.PI/180)-Math.tan(Math.PI/6))}
}
function paths(){
 proxies();
 wipe(13);if(!s.avatar&&s.cloud!=='flow')return;
 group(13);
 let streams=Array.from({length:144},(_,i)=>[i,i,0]).filter(a=>!crowd.closed.includes(a[0]));
 for(let row of crowd.routes||[])if(row[0]!==row[1]&&row[2]>0)streams.push(row);
 for(let [index,target,count] of streams){
 let j=shownGate(index),tier=Math.floor(index/48),spin=((target-index+72)%48)-24,t=gateAngle(j),un=t+spin*delta;
 let ht=8+16*tier;
 let a=pt(92+9*tier,74+10*tier,ht,t),b=pt(131,116,ht,t),e=pt(136,121,.5,un);
 const route=[a,b];for(let k=1;k<=abs(spin);k++)route.push(pt(131,116,ht,t+(un-t)*k/abs(spin)));route.push(e);
 for(let i=1;i<route.length;i++){
 const v=route[i-1],w=route[i],n=route.length-1;
 attr=[crowd.times[target],0,-20001,j];tube([...v,(i-1)/n],[...w,i/n],count?clamp(Math.sqrt(count)*.038,.3,.95):.45,spin?0xffaa38:0x46f6d0,4)
 }
 }
 upload()
}
function marker(){
 wipe(7);dirty=true;let i=s.selected;if(!s.probe&&i<0)return;
 group(7);
 let t=(s.sector+.5)*delta;
 if(s.probe){
 let a=seat(s.row,t,0,1.16),focus=[clamp(a[0],-52.5,52.5),.1,clamp(a[2],-34,34)];
 tube(a,focus,.13,0xffbe44);tube(a,seat(s.row,t),.22,0x40ffd8);tube(a,add(a,[0,.6,0]),.43,0xffda61,8)
 }else{
 let a=anchor(i,t),h=a[1],r=hypot(a[0],a[2]),b=(i===4||i===9||i===10||i===11||i===12)?110/125:i===5?110/125:0;
 if(i>0&&b)ring(r/hypot(cos(t),b*sin(t)),r*b/hypot(cos(t),b*sin(t)),h+.72,.21,0x7dffeb);
 else if([1,2,3,6].includes(i)){let k=i===6?33:i*30-1;ring(52.5+sight.D[k],34+sight.D[k],h+.55,.22,0x80ffe4)}
 else tube(a,add(a,[0,5,0]),.4,0x80ffe4)
 }
 upload()
}
function anchor(i,t){
 if(s.probe)return seat(s.row,t,0,1.16);
 if([1,2,3,6].includes(i))return seat(i===6?33:i*30-1,t,0,.5);
 if(i===0)return [0,0,0];if(i===5||i===8)return pt(131,116,i===8?3:43,t);
 let f=i===11?1:i===9?.6:i===12?.2:0;
 return pt(125-s.span*f,110-.88*s.span*f,84-7*f,t)
}
function lift(i){
 const v=max(s.vip,12*s.explode/100),b=v+max(s.upper,12*s.explode/100);
 if([4,9,10,11,12].includes(i))return b+max(s.lift,36*s.explode/100);
 if(i>=14&&i<=17)return lift(i-13);if(i===3)return b;if(i===2||i===6)return v;return 0
}
function selectGroup(){return s.probe?Math.floor(s.row/30)+1:s.selected}
let mat,off,scale,w,h,origin,extent;
function project(a,g=0){
 const p=add(add(a,[0,lift(g),0]),off),A=(j)=>p[0]*mat[j]+p[1]*mat[j+3]+p[2]*mat[j+6],z=520/(520-A(2));
 return [w/2+scale*A(0)*z,origin-scale*A(1)*z]
}
function draw(pick=false){
 let dpr=min(devicePixelRatio,2);w=cv.clientWidth;h=cv.clientHeight;
 let cw=Math.ceil(w*dpr),ch=Math.ceil(h*dpr);
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 gl.viewport(0,0,cw,ch);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const cy=cos(s.yaw),sy=sin(s.yaw),cx=cos(s.pitch),sx=sin(s.pitch),cz=cos(s.roll),sz=sin(s.roll);
 mat=[];for(let [x,y,z] of [[cy,-sy*sx,sy*cx],[0,cx,sx],[-sy,-cy*sx,cy*cx]])mat.push(cz*x-sz*y,sz*x+cz*y,z);
 gl.uniformMatrix3fv(gl.getUniformLocation(prog,'turn'),false,mat);
 let roofLift=lift(4);off=[s.x,s.y-42-roofLift*.45,s.z];
 scale=min(w/(cover?302:310),(h-(cover?8:145))/((cover?249:270)+.68*roofLift))*s.zoom;
 origin=h*.5-(cover?0:36);
 U('offset',...off,0);U('lens',1040*scale/w,1040*scale/h,520,1-origin*2/h);
 const cl=s.axis==='X'?[1,0,0]:s.axis==='Y'?[0,1,0]:[0,0,1];
 U('clip',...cl,s.section?s.clip:600);U('cut',s.slice===100?600:s.slice*.86+roofLift);
 U('hit',+pick,0,0);U('mode',+(s.cloud!=='none'));U('rangeVal',...extent);U('phase',s.sec*.35);U('elapsed',s.cloud==='flow'?s.sec:0);
 for(let i=0;i<chunks.length;i++){
 let o=chunks[i];if(!o?.count||(s.avatar&&[4,12,5].includes(i))||(s.cloud==='flow'&&[4,12].includes(i))||(s.probe&&[4,12].includes(i))||(pick&&i===7))continue;
 let g=i===7?selectGroup():i;U('move',0,lift(g),0);
 let wave=s.cloud==='disp'||s.cloud==='stress'?min(35,5/max(.002,abs(roof.disp_mm)/1000))*(s.play?.75+.25*sin(s.sec*TAU*roof.hz[0]):1):1;
 U('wave',i===13?0:wave);U('id',i===13?9:i>=14?i-13:i);U('selected',+(i===s.selected));
 gl.bindBuffer(gl.ARRAY_BUFFER,o.b);
 for(let j=0;j<4;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,j===3?4:3,gl.FLOAT,false,52,12*j)}
 gl.drawArrays(gl.TRIANGLES,0,o.count)
 }
 const label=$('label');
 if(s.selected>=0||s.probe){
 let pos=project(anchor(s.selected,(s.sector+.5)*delta),selectGroup());
 label.textContent=s.probe?'第 '+(s.row+1)+' 排 · C '+fmt(sight.C[s.row])+' mm':parts[s.selected];
 label.style.left=clamp(pos[0],12,w-label.offsetWidth-38)+'px';label.style.top=clamp(pos[1],68,h-140)+'px'
 }else label.textContent='';
 $('scale').style.width=20*scale+'px';$('scale').textContent='20 m';
 dirty=false
}
function pick(x,y){
 draw(true);
 let c=new Uint8Array(4);gl.readPixels(Math.floor(x*cv.width/w),cv.height-1-Math.floor(y*cv.height/h),1,1,gl.RGBA,gl.UNSIGNED_BYTE,c);
 dirty=true;return [c[0]-1,c[1]-1,c[2]-1]
}

const ranges={
 wind:['设计风速',15,42,1,'m/s'],prestress:['预张力比',.6,1.4,.01,''],span:['内挑跨度',42,68,1,'m'],angle:['看台坡角',25,35,1,'°'],blocked:['关闭出口',0,25,5,'%'],occupancy:['满座率',25,100,5,'%'],
 lift:['屋盖净抬升',0,36,.1,'m'],upper:['上层净抬升',0,12,.1,'m'],vip:['中层与 VIP',0,12,.1,'m'],row:['视线排次',0,89,1,'排'],slice:['切片进度',0,100,1,'%'],explode:['拆解进度',0,100,1,'%'],clip:['剖面',-130,148,1,'m'],sec:['回放时刻',0,900,1,'s']
};
let lastRoof,lastSight,lastCrowd,lastCloud,down,mx=0;
function lerp(a,b,t){return a+(b-a)*t}
function blend(a,b,k){
 const obj={...a};for(let key in a){
 let x=a[key],y=b[key];if(typeof x==='number')obj[key]=lerp(x,y,k);
 else if(Array.isArray(x)&&Array.isArray(y)&&x.length===y.length&&typeof x[0]==='number')obj[key]=Array.from(x,(v,i)=>lerp(v,y[i],k))
 }return obj
}
function interp(data,keys){
 if(!keys.length)return data[0];
 let [key,...rest]=keys,x=s[key],vals=Array.from(new Set(Array.from(data,o=>o[key]))).sort((a,b)=>a-b),lo=vals.filter(v=>v<=x).at(-1)??vals[0],hi=vals.find(v=>v>=x)??vals.at(-1);
 const at=v=>interp(data.filter(o=>o[key]===v),rest);
 return lo===hi?at(lo):blend(at(lo),at(hi),(x-lo)/(hi-lo))
}
function calc(force=false){
 let key=[s.prestress,s.span,s.wind].join(),q=[s.blocked,s.occupancy,s.start].join();
 let r=force||lastRoof!==key,c=force||lastCrowd!==q,a=force||lastSight!==s.angle,b=force||lastCloud!==s.cloud;
 if(r)roof=interp(sim.roof,['prestress','span','wind']);
 if(c){
 let list=sim.egress.filter(o=>o.blocked===s.blocked);
 let hi=list.find(o=>o.occupancy===s.occupancy);
 if(!hi){
 let occ=Array.from(list,o=>o.occupancy).sort((u,v)=>u-v),x=occ.filter(v=>v<s.occupancy).at(-1),y=occ.find(v=>v>s.occupancy);
 let low=list.find(o=>o.occupancy===x),high=list.find(o=>o.occupancy===y),t=(s.occupancy-x)/(y-x);
 hi=blend(low,high,t);hi.remaining=Array.from({length:max(low.remaining.length,high.remaining.length)},(_,i)=>lerp(low.remaining[i]||0,high.remaining[i]||0,t));hi.closed=low.closed;let pairs=new Map();for(let [i,j,count] of low.routes)pairs.set(i*144+j,(1-t)*count);for(let [i,j,count] of high.routes)pairs.set(i*144+j,(pairs.get(i*144+j)||0)+t*count);hi.routes=Array.from(pairs,([ij,n])=>[Math.floor(ij/144),ij%144,Math.round(n)])
 }
 crowd=hi
 }
 if(a)sight=interp(sim.sight,['angle']);
 let dat=s.cloud==='stress'?roof.stress:s.cloud==='disp'?roof.u:s.cloud==='flow'?crowd.times.filter(v=>v>0):[0,1];
 extent=[min(...dat),max(...dat)];
 if(a)stands();else if(c||b)exits();
 if(r||b)canopy();else if(c||a)paths();
 marker();lastRoof=key;lastSight=s.angle;lastCrowd=q;lastCloud=s.cloud;dirty=true;sync()
}
const div=(title,body,cap='')=>'<section class="ce-card"><div class="ce-card-title">'+title+'<small>'+cap+'</small></div>'+body+'</section>';
const note=t=>'<p class="note">'+t+'</p>',flex=t=>'<div class="flex">'+t+'</div>';
const btn=(act,label,on=false)=>'<button data-act="'+act+'" class="'+(on?'on':'')+'">'+label+'</button>';
const labels={none:'本色',disp:'竖向位移',stress:'拉索应力',flow:'疏散热力'};
const num=k=>(k==='row'?s.row+1:+fmt(s[k],2))+' '+ranges[k][4];
function slider(k,code=false){
 let [name,a,b,d]=ranges[k];return '<label class="ctrl"><span><span>'+name+(code?' <small>'+k+'</small>':'')+'</span><output data-out="'+k+'">'+num(k)+'</output></span><input aria-label="'+name+'" type="range" data-key="'+k+'" id="'+k+'" min="'+a+'" max="'+b+'" step="'+d+'" value="'+s[k]+'"></label>'
}
function panel(){
 const body=$('body'),scroll=body.scrollTop;
 $('tabs').innerHTML=Array.from(tabs,(t,i)=>'<button class="ce-tab '+(i===s.tab?'active':'')+'" data-tab="'+i+'">'+t+'</button>').join('');
 $('modes').innerHTML=Array.from(modes,(t,i)=>'<button class="ce-mode-btn" data-mode="'+i+'" aria-pressed="'+(i===s.mode||i===5&&s.avatar)+'">'+t+'</button>').join('');
 $('extra').innerHTML=s.mode===3?slider('explode'):s.mode===4?Array.from('XYZ',a=>btn('cut'+a,a,a===s.axis)).join('')+slider('clip'):'';
 const base='<div id="read"></div>';
 if(s.tab===0){
 body.innerHTML=div('分层控制',flex(btn('drag','零件拖拽',s.mode===2)+btn('avatar','索网与流线',s.avatar)+btn('flatten','归位')+btn('facade',s.zoom>3.2?'全景':'近看标识'))+slider('lift')+slider('upper')+slider('vip')+note('上层跟随中层，屋盖跟随上层。可直接拖动构件。'),'01 / 04')+
 div('看台视线',flex(btn('probe',s.probe?'退出探针':'拖动观众探针',s.probe)+btn('section','东西纵剖'))+slider('row')+base,'C · mm')+
 div('构件目录','<input id="filter" class="field" placeholder="按名称筛选" aria-label="筛选构件"><div class="grid" id="parts">'+Array.from(parts,(v,i)=>'<button data-part="'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+v+'</button>').join('')+'</div>','13')+
 div('指令示例',flex(['施加 32 m/s 强风','满座疏散','东西剖面查视线','预张力下调30%','分层抬升屋盖与上层'].reduce((a,t)=>a+'<button data-cmd="'+t+'">'+t+'</button>',''))+note('概念设计推演。详见学术报告中的建模边界。'))
 }else if(s.tab===1){
 body.innerHTML=div('设计参数',Array.from(['prestress','wind','span','angle','blocked'],k=>slider(k,true)).join('')+note('与求解工况同名。相邻工况采用多线性插值，跨度以长轴为准。')+flex(btn('default','恢复默认尺寸')),'02 / 04')+div('联动校核',base)+div('结构响应',flex(btn('disp','位移云图')+btn('stress','应力云图')+btn('section','看台纵剖')))
 }else if(s.tab===2){
 body.innerHTML=div('工况与回放',flex(Array.from(Object.keys(labels),k=>btn(k,labels[k],s.cloud===k)).join(''))+slider('wind')+slider('occupancy')+slider('blocked')+flex(btn('block','点选封堵区',s.block)+btn('play',s.play?'暂停':'运行')+btn('rewind','归零'))+slider('sec')+note('假设同层扇区同构，按每层 48 个出口同步转动封堵与绕行，不跨层。三层标记略错开。非网格满座率使用相邻曲线插值。'),'03 / 04')+div('计算结果',base)+note('8 分钟为情景比较线。动画放大位移并使用第一阶频率演示，疏散流线显示方向。')
 }else{
 body.innerHTML=div('制造预览',flex(btn('assemble',s.assembly?'暂停装配':'分步装配')+btn('slice','切片预览')+btn('flatten','复位'))+slider('slice')+note('展示模型切层与耳板刀心轨迹。机床参数须另行复核。')+'<div id="tool"></div>','04 / 04')+
 div('主要工程量','<input id="bomFilter" class="field" placeholder="检索材料或构件" aria-label="检索工程量"><div id="bom"></div>')+
 div('工程文件',Array.from(mfg.downloads,d=>'<a class="dl" href="'+d.href+'" download id="'+d.id+'"><span>'+d.label+'</span><small>'+d.format+' · '+d.size_human+' ↓</small></a>').join(''));
 bom('');toolpath()
 }
 body.scrollTop=scroll;sync()
}
function bom(q){
 $('bom').innerHTML=Array.from((mfg.bom||[]).filter(o=>JSON.stringify(o).toLowerCase().includes(q.toLowerCase())),o=>'<div class="row"><span>'+o.name+'</span><b>'+fmt((o.kg??o.mass_kg)/1000,2)+' t</b></div>').join('')
}
function toolpath(){
 const pts=mfg.toolpath||[];if(!pts.length)return;
 let path=Array.from(pts,([x,y,z])=>[x-.55*y,.39*y-z]),xs=Array.from(path,a=>a[0]),ys=Array.from(path,a=>a[1]),box=[min(...xs)-4,min(...ys)-4,max(...xs)-min(...xs)+8,max(...ys)-min(...ys)+8];
 $('tool').innerHTML='<svg style="height:118px" viewBox="'+box.join(' ')+'"><polyline points="'+path.join(' ')+'" fill="none" stroke="#60ddc4" stroke-width="1.6"/></svg>'
}
function kpi(title,v,bad=false){return '<div><small>'+title+'</small><strong class="'+(bad?'warn':'hot')+'">'+v+'</strong></div>'}
function curve(){
 let r=crowd.remaining,end=max(500,crowd.seconds),x=t=>12+255*t/end,y=n=>90-75*n/105000;
 let a=Array.from(r,(v,i)=>x(i*5)+','+y(v)).join(' '),t=clamp(s.sec,0,end),v=r[Math.floor(t/5)]||0;
 return '<svg viewBox="0 0 284 116"><g font-size="10" fill="#b2c8c2"><text x="12" y="10">105,000 人</text><text x="12" y="104">0</text><text x="'+x(480)+'" y="104" text-anchor="end">8 min</text></g><path d="M12 15V90H270" fill="none" stroke="#568075"/><polyline points="'+a+'" stroke="#52dfbf" fill="none" stroke-width="2"/><path stroke="#ff9b54" stroke-dasharray="4 3" d="M'+x(480)+' 12V90"/><circle cx="'+x(t)+'" cy="'+y(v)+'" r="3.5" fill="white"/></svg>'+note('剩余 '+Math.round(v).toLocaleString()+' 人 · 全场 '+fmt(crowd.seconds/60,2)+' min')
}
function sync(){
 if(!crowd)return;
 document.querySelectorAll('[data-act]').forEach(el=>{if(el.dataset.act in labels)el.classList.toggle('on',s.cloud===el.dataset.act)});
 document.querySelectorAll('[data-key]').forEach(el=>{el.value=s[el.dataset.key]});
 document.querySelectorAll('[data-out]').forEach(el=>{el.textContent=num(el.dataset.out)});
 $('kSF').textContent=fmt(roof.sf,2);$('kC').textContent=fmt(sight.min_mm)+' mm';$('kT').textContent=fmt(crowd.seconds/60,2)+' min';
 $('kSF').classList.toggle('warn',roof.sf<2.2);$('kC').classList.toggle('warn',sight.min_mm<90);$('kT').classList.toggle('warn',crowd.seconds>480);
 $('hint').textContent=s.probe?'拖动观众或点选排次，读取视线净高':s.block?'点击环道出口以移动封堵区':['拖动环绕 · 滚轮缩放 · 点选构件','拖动俯仰与偏航 · Shift 平移 · Alt 滚转和纵深','拖动屋盖或任一上层看台，沿竖向分离','拖动滑块展开分层结构','选择轴向 · 拖动剖面滑块','青绿索网与环道流线 · 橙色为绕行'][s.mode];
 $('legend').innerHTML=s.cloud==='none'?'':labels[s.cloud]+' · '+({disp:'mm',stress:'MPa',flow:'出口清空秒数'})[s.cloud]+(s.cloud==='flow'?'':' · 形变 ×'+fmt(min(35,5/max(.002,abs(roof.disp_mm)/1000)),1))+'<i></i>'+fmt(extent[0])+'<span style="float:right">'+fmt(extent[1])+'</span>';
 if(!$('read'))return;
 const rows=[29,59,89],top=Array.from(rows,i=>fmt(sight.C[i])).join(' / ');
 let q=metrics();let core='<div class="kpis">'+kpi('最小索安全系数',fmt(roof.sf,2),roof.sf<2.2)+kpi('一阶竖振',fmt(roof.hz[0],3)+' Hz')+kpi('最小 C',fmt(sight.min_mm)+' mm',sight.min_mm<90)+kpi('清空时间',fmt(crowd.seconds/60,2)+' min',crowd.seconds>480)+'</div>';
 let warning=roof.min_kN<=0?'出现松弛':s.prestress<=.71?'低预张力，需复核颤振及松弛风险。当前残余张力仍为正。':'';
 let limit=(roof.disp_mm>s.span*4?'总挠度超过 L/250。':'')+(roof.incremental_mm>s.span*4?'风增量超过 L/250。':'');
 const service='<div class="row">总挠度 / 风增量 <b>'+fmt(roof.disp_mm)+' / '+fmt(roof.incremental_mm)+' mm</b></div>'+note('风增量相对自重平衡态，两项均对照 L/250 = '+fmt(s.span*4,0)+' mm。');
 const design=note('单弦 4 × '+fmt(sim.cases.materials.A_m2*250000,0)+' mm² · 预张力 '+fmt(s.prestress*sim.cases.materials.H_N/1e6,2)+' MN · 等效阻尼 '+fmt(sim.cases.loads.zeta*100)+'% · 屋盖动力质量 '+fmt(roof.roof_t)+' t');
 let threshold=crowd.seconds>480?'超出 8 分钟情景线。':crowd.seconds>432?'超过 7.2 分钟设计目标。':'';
 const alert=warning||limit||threshold?'<p class="note warn">'+warning+limit+threshold+'</p>':'';
 if(s.tab===0)$('read').innerHTML=note('末排眼点至下弦净距估算 '+fmt(q.gap_m,2)+' m · '+(s.avatar?'轮廓代理已显示':'基于 48 个径向剖面'))+'<div class="row"><span>当前排 C 值</span><b class="hot">'+fmt(sight.C[s.row])+' mm</b></div>'+note('各层最高排 '+top+' mm · '+(rows.every(i=>sight.C[i]>90)?'均高于 90 mm':'有排次未高于 90 mm'))+note('C 按主轴剖面计算。角部等效排距最小约 0.285 m，实际布座待核，10.5 万人为仿真荷载。')+alert;
 if(s.tab===1){
 const notice='<p class="note '+(q.intertier_m<2.1?'warn':'')+'">层间净高代理 '+fmt(q.intertier_m,2)+' m · '+(q.intertier_m<2.1?'低于 2.10 m 模型提示线，需复核':'模型提示线 2.10 m')+'</p>';
 let m=(mfg.bom||[]).reduce((a,o)=>a+(+(o.kg??o.mass_kg)||0),0);
 $('read').innerHTML=core+notice+service+design+note('C ≥ 90 mm 比例 '+fmt(sight.pass_pct,2)+'% · VIP 最小 '+fmt(sight.vip_mm)+' mm')+note('主要构件基准 '+fmt(m/1000,0)+' t · 主膜几何面积 '+fmt(q.area_m2,0)+' m² · 48 组双弦 '+fmt(q.radial_t)+' t · 主膜净重 '+fmt(q.area_m2*1.5/1000)+' t。48,000 m² 为含余量的基准配额。')+alert
 }
 if(s.tab===2){
 let t=max(...crowd.times),rt=interp(sim.rt60,['occupancy']).seconds;
 $('read').innerHTML=core+alert+'<hr class="rule">'+service+design+'<div class="row">最小残余张力 <b>'+fmt(roof.min_kN)+' kN</b></div>'+note('六阶频率 Hz · '+Array.from(roof.hz,n=>fmt(n,3)).join(' / '))+'<hr class="rule"><b>疏散剩余人数</b>'+curve()+note('末清出口 E'+(1+shownGate(crowd.times.indexOf(t)))+' · '+fmt(t)+' s<br>各层峰值密度 '+Array.from(crowd.density,x=>fmt(x,2)).join(' / ')+' 人/m²<br>中频 RT60 估算 '+fmt(rt,2)+' s · 55 m 基准跨度')
 }
}

const closed=()=>innerWidth<=820;
function sidebar(v){$('drawer').classList.toggle('collapsed',!v);document.body.classList.toggle('open',v);$('drawerBtn').setAttribute('aria-expanded',v);dirty=true}
function notify(m){
 $('receipt').textContent=m;clearTimeout(timer);timer=setTimeout(()=>$('receipt').textContent='',4400)
}
function mode(m){
 let k=Number.isFinite(+m)?+m:modes.indexOf(m);if(k<0)k=['orbit','free','drag','explode','section','avatar'].indexOf(m);
 if(k<0||k>5)return false;
 s.mode=k;s.play=false;s.section=k===4;s.avatar=k===5?!s.avatar:false;
 if(!s.avatar&&k===5)s.mode=0;
 s.block=s.probe=false;s.selected=-1;s.slice=100;if(k===0&&s.cloud==='flow'){s.cloud='none';s.play=false;calc()}
 if(k===3&&!s.explode){s.explode=40;s.lift=s.vip=s.upper=0}
 if(k===4)s.clip=s.axis==='Y'?36:0;
 if(k===2){s.explode=0;s.cloud='none'}
 canopy();marker();panel();dirty=true;if(closed())sidebar(false);return true
}
function limitKey(k,v){let [,a,b,d]=ranges[k];return clamp(Math.round(v/d)*d,a,b)}
function set(k,v){
 if(k in ranges)s[k]=limitKey(k,+v);
 if(k==='row'){s.probe=true;s.block=false;s.selected=7}
 if(['lift','upper','vip'].includes(k))s.explode=0;
 if(k==='blocked'||k==='occupancy'){s.cloud='flow';if(!s.blocked)s.start=0}
 if(k==='wind'&&s.tab===2&&s.cloud==='none')s.cloud='disp';
 if(['wind','prestress','span','angle','blocked','occupancy'].includes(k))calc();
 else{if(k==='row')marker();dirty=true;sync()}
}
function action(a){
 if(a==='facade'){
  if(s.zoom>3.2)return reset();
  reset();if(closed())sidebar(false);
  let [x,y,z]=maker.center;
  Object.assign(s,{x:-x,y:42-y,z:-z,yaw:maker.yaw,pitch:.03,zoom:.77*cv.clientWidth/(min(cv.clientWidth/310,(cv.clientHeight-145)/270)*maker.width)});
 }
 if(a.startsWith('cut')){s.axis=a.at(-1);s.clip=s.axis==='Y'?40:0}
 if(a==='flatten')Object.assign(s,{lift:0,upper:0,vip:0,explode:0,slice:100,assembly:false});
 if(a==='default')for(let k of ['wind','span','prestress','angle','blocked'])s[k]=defaults()[k];
 if(a==='section')Object.assign(s,{mode:4,play:false,block:false,axis:'Z',section:true,avatar:false,cloud:'none',yaw:0,pitch:.09,roll:0,clip:0,row:89,probe:true,sector:35,selected:-1});
 if(a==='drag')return mode(2);
 if(a==='avatar')return mode(5);
 if(a==='probe'){s.probe=!s.probe;s.block=false;s.selected=-1}
 if(a==='play'){s.play=!s.play;if(s.cloud==='none')s.cloud='flow'}
 if(a==='rewind'){s.sec=0;s.play=false}
 if(a==='assemble'){
 s.assembly=!s.assembly;s.lift=s.vip=s.upper=0;if(!s.explode)s.explode=100;s.slice=100
 }
 if(a==='slice'){s.slice=s.slice===100?45:100;s.assembly=false}
 if(a==='block'){s.block=!s.block;s.probe=false;s.section=false;s.cloud='flow';if(!s.blocked)s.blocked=20}
 if(a in labels){s.cloud=a;s.probe=false;s.block=false;if(a!=='none')s.section=false}
 if(closed()&&['probe','section','block','drag','avatar'].includes(a))sidebar(false);
 calc();panel()
}
function reset(){
 s=defaults();calc(!ready);if(ready)canopy();panel();sidebar(!closed()&&!cover)
}
function command(txt){
 let t=String(txt).trim(),n=Number(t.match(/[-+]?\d+(?:\.\d+)?/)?.[0]||0),m='',relative=/(?:再(?:加|减|降|升|抬|提)|增加|提高|降低|减少|上调|下调|下降|上升|向上移动|向下移动|累加)/.test(t)&&!/(?:到|至)\s*\d/.test(t);
 if(/重置|恢复默认/.test(t)){reset();m='已恢复默认工况'}
 else if(/预张|预应力/.test(t)){
 let delta=(/降|减|下调/.test(t)?-1:1)*Number(t.match(/(\d+(?:\.\d+)?)\s*%/)?.[1]||n||30)/100;
 set('prestress',relative?s.prestress*(1+delta):n>2?n/100:n);Object.assign(s,{cloud:'stress',tab:2,mode:0,section:false,avatar:false,probe:false,block:false,selected:-1,play:true,sec:0});
 m='预张力比 '+fmt(s.prestress,2)+(s.prestress<=.71?' · 低张力，复核颤振及松弛风险':'')
 }
 else if(/视线|剖面|纵剖|剖切/.test(t)){
 action('section');if(/[XYZ]/i.test(t))s.axis=t.match(/[XYZ]/i)[0].toUpperCase();
 if(/第\s*\d+\s*排/.test(t))s.row=clamp(n-1,0,89);
 m='最高排 C '+Array.from([29,59,89],i=>fmt(sight.C[i])).join(' / ')+' mm'
 }
 else if(/疏散|出口|封堵/.test(t)){
 s.occupancy=100;s.blocked=/封堵|关闭/.test(t)?limitKey('blocked',Number(t.match(/(\d+)\s*%/)?.[1]||20)):0;
 Object.assign(s,{cloud:'flow',tab:2,play:true,sec:0,start:0,block:false,section:false,probe:false,avatar:false,mode:0});
 calc();m='满座疏散 · '+fmt(crowd.seconds/60,2)+' min · 末清出口 E'+(1+shownGate(crowd.times.indexOf(max(...crowd.times))))
 }
 else if(/风|应力|云图/.test(t)){
 let wind=Number(t.match(/(\d+(?:\.\d+)?)\s*(?:m|米)/i)?.[1]||n||32);
 Object.assign(s,{wind:limitKey('wind',relative?s.wind+(/下调|减/.test(t)?-wind:wind):wind),cloud:/应力|张力/.test(t)?'stress':'disp',tab:2,section:false,probe:false,avatar:false,mode:0,play:true,sec:0});
 calc();m=s.wind+' m/s · 总挠度 / 风增量 '+fmt(roof.disp_mm)+' / '+fmt(roof.incremental_mm)+' mm · 最小索力 '+fmt(roof.min_kN)+' kN'
 }
 else if(/爆炸|拆解/.test(t)){mode(3);set('explode',n||40);m='分层拆解 '+s.explode+'%'}
 else if(/屋盖|上层|抬升/.test(t)){
 mode(2);let k=/屋盖/.test(t)?'lift':'upper';set(k,(relative?s[k]:0)+(/降|减/.test(t)?-1:1)*(n||24));if(/上层/.test(t)&&k==='lift')s.upper=10;m='屋盖累计抬升 '+fmt(lift(4))+' m'
 }
 else if(/骨架|索网/.test(t)){mode(5);m=s.avatar?'骨架已开启':'骨架已收起'}
 else if(/旋转|转动|转向/.test(t)){s.yaw+=(n||15)*Math.PI/180*(/左/.test(t)?-1:1);m='偏航 '+fmt(s.yaw*180/Math.PI)+'°'}
 else{notify('试试「施加 32 m/s 强风」或「展开爆炸 40%」');return false}
 calc();panel();notify(m);return true
}
function signal(cmd){
 if(typeof cmd==='string')return command(cmd);
 if(cmd.mode!=null)mode(cmd.mode);
 if(cmd.key&&cmd.key in ranges)set(cmd.key,cmd.value);
 for(let [k,v] of Object.entries(cmd)){
 if(k in ranges&&Number.isFinite(+v))set(k,+v);
 else if(['x','y','z','yaw','pitch','roll','zoom'].includes(k)&&Number.isFinite(+v))s[k]=+v;
 else if(['avatar','probe','block','section','play'].includes(k))s[k]=!!v;
 else if(k==='cloud'&&v in labels)s.cloud=v;
 else if(k==='axis'&&['X','Y','Z'].includes(v))s.axis=v
 }
 calc();paths();panel();return true
}
function live(){
 return {...s,...metrics(),maker,ready,modeName:modes[s.mode],roofLift:lift(4),sf:roof.sf,min_kN:roof.min_kN,disp_mm:roof.disp_mm,incremental_mm:roof.incremental_mm,roof_t:roof.roof_t,hz:[...roof.hz],c_mm:sight.C[s.row],min_mm:sight.min_mm,seconds:crowd.seconds,closed:Array.from(crowd.closed,shownGate),remaining:crowd.remaining[Math.floor(s.sec/5)]||0}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||!ready)return;
 let d=b.dataset;
 if(d.tab!=null){s.tab=+d.tab;panel();$('body').scrollTop=0}
 if(d.mode!=null)mode(+d.mode);
 if(d.cmd)command(d.cmd);
 if(d.act)action(d.act);
 if(d.part!=null){s.selected=+d.part;s.sector=12;s.probe=s.selected===7;marker();if(closed())sidebar(false)}
 if(b.id==='drawerBtn')sidebar($('drawer').classList.contains('collapsed'));
 if(b.id==='reset')reset()
});
document.addEventListener('input',e=>{
 let el=e.target;if(el.dataset.key)set(el.dataset.key,+el.value);
 if(el.id==='filter')$('parts').querySelectorAll('button').forEach(b=>b.hidden=!b.textContent.includes(el.value));
 if(el.id==='bomFilter')bom(el.value)
});
$('nl').onsubmit=e=>{e.preventDefault();if(ready&&command($('words').value))$('words').value=''};
const coords=e=>[e.clientX-cv.getBoundingClientRect().left,e.clientY-cv.getBoundingClientRect().top];
function nearest(x,y){
 let d=1e10,r=0,k=0;
 for(let i=0;i<90;i++)for(let j=0;j<48;j++){
 let a=project(seat(i,(j+.5)*delta,0,1.16),Math.floor(i/30)+1),dist=hypot(x-a[0],y-a[1]);if(dist<d){d=dist;r=i;k=j}
 }
 s.sector=k;set('row',r)
}
cv.onpointerdown=e=>{
 if(!ready)return;if(closed())sidebar(false);
 cv.setPointerCapture(e.pointerId);let [x,y]=coords(e),[i,r,k]=pick(x,y);
 down={x,y,i,r,k,n:0};mx=0;
 if(s.block){
 let best=0,dist=Infinity;
 for(let j=0;j<144;j++){let a=project(pt(131,116,2,gateAngle(j))),d=hypot(a[0]-x,a[1]-y);if(d<dist){dist=d;best=j}}
 let ref=crowd.closed.find(i=>Math.floor(i/48)===Math.floor(best/48))??crowd.closed[0];
 if(ref===undefined){notify('当前未选择封堵比例');return}
 s.start=(best%48-ref%48+48)%48;calc();notify('封堵区起点 E'+(shownGate(ref)+1)+' · 同层扇区映射');return
 }
 if(s.probe){nearest(x,y);return}
 if(s.mode===2&&i>=0){s.selected=i;s.sector=k;marker()}
};
cv.onpointermove=e=>{
 if(!down||s.block)return;
 let [x,y]=coords(e),dx=x-down.x,dy=y-down.y;down.x=x;down.y=y;mx+=hypot(dx,dy);
 if(s.probe)return nearest(x,y);
 if(s.mode===2&&down.i>=0){
 let i=down.i,k=(i===2||i===6)?'vip':i===3?'upper':'lift';
 if([2,3,4,6,9,10,11,12].includes(i))set(k,s[k]-dy/scale*1.5);
 else if(i===1){s.probe=true;nearest(x,y)}
 else notify('固定构件 · 请拖动屋盖或中上层看台')
 }else if(s.mode===1&&(e.shiftKey||e.buttons===2)){s.x+=dx/scale;s.y-=dy/scale}
 else if(s.mode===1&&e.altKey){s.roll+=dx*.009;s.z=clamp(s.z-dy/scale,-150,120)}
 else{s.yaw-=dx*.007;s.pitch=clamp(s.pitch+dy*.007,s.mode===1?-Math.PI:.015,s.mode===1?Math.PI:1.55)}
 dirty=true
};
cv.onpointerup=()=>{
 if(down&&mx<3&&!s.block&&!s.probe&&s.mode!==2){s.selected=down.i;s.sector=clamp(down.k,0,47);marker()}
 down=null
};cv.onpointercancel=()=>down=null;cv.oncontextmenu=e=>e.preventDefault();
cv.onwheel=e=>{e.preventDefault();s.zoom=clamp(s.zoom*Math.exp(-e.deltaY*.001),.45,3.2);dirty=true};
window.addEventListener('resize',()=>{if(closed())sidebar(false);dirty=true});
function animate(now){
 let dt=min(.1,(now-frame)*.001);frame=now;
 if(s.assembly){s.explode=max(0,s.explode-dt*12);dirty=true;if(!s.explode){s.assembly=false;panel()}}
 if(s.play){
 s.sec+=dt*(s.cloud==='flow'?12:1);
 if(s.cloud==='flow'&&s.sec>=crowd.seconds){s.sec=crowd.seconds;s.play=false;panel()}
 dirty=true
 }
 if(dirty){if((s.play||s.assembly)&&now-animate.last>150){sync();animate.last=now}draw()}
 requestAnimationFrame(animate)
}
animate.last=0;
async function init(){
 if(cover)document.body.classList.add('cover');
 [sim,mfg]=await Promise.all(Array.from(['sim','mfg'],async n=>(await fetch('./data/'+n+'_bundle.json')).json()));
 pitch();reset();draw();ready=true;
 window.__CANTUS_NATIVE_BRAND = true;
 window.CANTUS_ENG={execNaturalLanguage:command,applyControlSignal:signal,getLiveState:live,setMode:mode};requestAnimationFrame(animate)
}
init().catch(e=>{notify('模型载入失败，请检查站点数据');console.error(e)})

