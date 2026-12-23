'use strict';
const $=s=>document.getElementById(s);
function boot(B,model) {
const c=$('screen3d'), g=c.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:false});
if(!g)throw Error('需要 WebGL 2，请启用浏览器硬件加速后重新打开。');
const {poses,hull}=model,S=B.shaders,parts=B.parts;let {vertices,indices}=model;
const names=['颅骨','冠甲','眼睛','上颌齿','下颌','下颌齿','鳃扇','躯干','背甲','背棘','腹甲','左胸鳍','右胸鳍','左腹鳍','右腹鳍','尾刃'];
let pose=0,mode=0,wireVAO,visible=parts.map(()=>true),panX=0,panY=0;
function link(v,f){
 const prog=g.createProgram();
 for(const [t,s] of [[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){
  const sh=g.createShader(t);g.shaderSource(sh,s);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
  g.attachShader(prog,sh)
 }
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
 return prog
}
const wire=link(S.wireV,S.wireF),mesh=link(S.vs,S.fs),depth=link(S.vs,'#version 300 es\nprecision highp float;\nvoid main(){}'),post=link(S.sv,S.sf);
const uniforms=new Map();function uniform(p,s){let map=uniforms.get(p);if(!map){map=new Map();uniforms.set(p,map)}if(!map.has(s))map.set(s,g.getUniformLocation(p,s));return map.get(s)}const U=uniform, mat=(p,s,d)=>g.uniformMatrix4fv(U(p,s),false,d);
const vao=g.createVertexArray(),vbo=g.createBuffer(),ibo=g.createBuffer();
let wireBuffer;
function upload(counts){
 let off=0;
 parts.forEach((part,j)=>{part.offset=off;part.count=counts[j];off+=part.count});
 if(off!==indices.length)throw Error('模型部件索引不完整');
 g.bindVertexArray(vao);
 g.bindBuffer(g.ARRAY_BUFFER,vbo);g.bufferData(g.ARRAY_BUFFER,vertices,g.STATIC_DRAW);
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ibo);g.bufferData(g.ELEMENT_ARRAY_BUFFER,indices,g.STATIC_DRAW)
}
upload(B.lite.counts);
for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i===2?4:3,g.FLOAT,false,40,12*i)}
function buildWire(){
 wireVAO=g.createVertexArray();g.bindVertexArray(wireVAO);
 const rows=new Float32Array(indices.length*10);
 for(let j=0;j<indices.length;j++)for(let k=0;k<10;k++)rows[10*j+k]=vertices[indices[j]*10+k];
 wireBuffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,wireBuffer);g.bufferData(g.ARRAY_BUFFER,rows,g.STATIC_DRAW);
 for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i===2?4:3,g.FLOAT,false,40,12*i)}
}
const T=g.TEXTURE_2D,F=g.FRAMEBUFFER;
function bind(k,t,v){g.activeTexture(g.TEXTURE0+k);g.bindTexture(t,v)}
const relief=g.createTexture();
function noiseLevel(size,data){
 bind(2,g.TEXTURE_3D,relief);
 g.texImage3D(g.TEXTURE_3D,0,g.RGB8,size,size,size,0,g.RGB,g.UNSIGNED_BYTE,data);
 g.generateMipmap(g.TEXTURE_3D)
}
noiseLevel(16,new Uint8Array(16*16*16*3).fill(128));
function swapFine(model){
 if(model.vertices.length!==B.fine.n*10||model.indices.length!==B.fine.counts.reduce((x,y)=>x+y,0)||model.noise.length!==64*64*64*3)throw Error('高精度数据不完整');
 vertices=model.vertices;indices=model.indices;
 if(wireVAO){g.deleteVertexArray(wireVAO);g.deleteBuffer(wireBuffer);wireVAO=null;wireBuffer=null}
 upload(B.fine.counts);noiseLevel(64,model.noise);
 if(mode===3)buildWire();
 shadowDirty=true
}
function image(k,w,h,isDepth,t=g.createTexture()){
 bind(k,T,t);
 g.texImage2D(T,0,isDepth?g.DEPTH_COMPONENT24:g.RGBA8,w,h,0,isDepth?g.DEPTH_COMPONENT:g.RGBA,isDepth?g.UNSIGNED_INT:g.UNSIGNED_BYTE,null);
 for(const x of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(T,x,g.NEAREST);
 for(const x of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(T,x,g.CLAMP_TO_EDGE);
 g.framebufferTexture2D(F,isDepth?g.DEPTH_ATTACHMENT:g.COLOR_ATTACHMENT0+k,T,t,0);return t
}
const check=()=>{if(g.checkFramebufferStatus(F)!==g.FRAMEBUFFER_COMPLETE)throw Error('WebGL 帧缓冲无法创建')};
const shadow=g.createFramebuffer(),buf=g.createFramebuffer();
g.bindFramebuffer(F,shadow);image(3,2048,2048,true);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);check();
g.useProgram(mesh);g.uniform1i(U(mesh,'bark'),2);g.uniform1i(U(mesh,'shadow'),3);mat(mesh,'sunproj',B.sun);
g.useProgram(post);g.uniform1i(U(post,'tex'),0);g.uniform1i(U(post,'params'),1);g.uniform1i(U(post,'depthMap'),4);g.uniform3fv(U(post,'lightDir'),B.light);
let w=0,h=0,nt,mt,zt;
function resize(){
 const scale=(motion||running||morph)?Math.min(1.5,1240/c.clientWidth):Math.min(Math.max(devicePixelRatio,1.55),2120/Math.max(1,c.clientWidth),1560/Math.max(1,c.clientHeight));
 const a=Math.max(1,Math.round(c.clientWidth*scale)),b=Math.max(1,Math.round(c.clientHeight*scale));
 if(w===a&&h===b)return;
 c.width=w=a;c.height=h=b;g.bindFramebuffer(F,buf);
 nt=image(0,w,h,false,nt);mt=image(1,w,h,false,mt);zt=image(4,w,h,true,zt);
 g.drawBuffers([g.COLOR_ATTACHMENT0,g.COLOR_ATTACHMENT1]);check()
}

function render(view,joints,span){
 const proj=[2/span,0,0,0,0,2*w/h/span,0,0,0,0,-1/28,0,0,0,0,1];
 g.enable(g.DEPTH_TEST);
 if(mode===3){
   if(!wireVAO)buildWire();
   g.bindVertexArray(wireVAO);g.bindFramebuffer(F,null);g.viewport(0,0,w,h);
   g.clearColor(0,0,0,0);g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);g.clearColor(0,0,0,0);
   g.useProgram(wire);mat(wire,'view',view);mat(wire,'joint[0]',joints);mat(wire,'proj',proj);
   parts.forEach((q,n)=>{if(visible[n]&&q.count){perPart(wire,n);g.drawArrays(g.TRIANGLES,q.offset,q.count)}});return
 }
 g.bindVertexArray(vao);
 for(let p of (shadowDirty?[depth,mesh]:[mesh])){
   g.bindFramebuffer(F,p===depth?shadow:buf);g.viewport(0,0,p===depth?2048:w,p===depth?2048:h);
   g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);g.useProgram(p);
   mat(p,'view',view);mat(p,'joint[0]',joints);mat(p,'proj',p===depth?B.sun:proj);
   if(p===mesh)g.uniform1i(U(p,'mode'),mode);
   parts.forEach((q,n)=>{if(visible[n]&&q.count){perPart(p,n);g.drawElements(g.TRIANGLES,q.count,g.UNSIGNED_INT,4*q.offset)}})
 }
 g.bindVertexArray(null);g.disable(g.DEPTH_TEST);g.bindFramebuffer(F,null);
 g.useProgram(post);g.uniform1i(U(post,"mode"),mode);g.uniform2f(U(post,'span'),span,span*h/w);g.drawArrays(g.TRIANGLES,0,3);

}
const steps=[
 ['整体形态','Overview',[],[0,0],'从头冠到尾刃，层叠的甲片沿脊线逐渐收窄。旋转模型，观察两侧胸鳍的弯曲方向。','M4 24Q6 14 18 14L17 9 25 14 34 12 32 7 41 12Q49 12 54 7L59 2 60 12 56 17 58 22 51 19Q38 25 23 26L12 35 14 26 7 28ZM5 23l7-1 6-5 3 6 7 4m-13-6 2 1m8-4 7 1 7-4m-5 6 8-3 4-3'],
 ['头冠','Crown',[0,1,2],[-.33,.17],'中央长棘从眉弓向后伸出。沿眼眶向两侧看，短棘逐层分开，遮住了颅骨与鳃扇的交界。','M31 36 21 30 12 29 6 19 15 23 9 9 23 18 21 6 28 13 32 1 36 13 43 6 42 18 55 9 50 23 59 19 51 29 43 30ZM32 32l-8-11 7 4 1-14 2 14 7-5-9 12M15 23l10 5m25-5-10 5'],
 ['颌与齿列','Jaws',[3,5],[.04,-.11],'上下颌的尖齿相互交错。侧转视角，可以看到靠近嘴角的牙齿更短，齿尖略向口腔内收。','M6 13Q32-4 58 13L44 10 41 27 38 11 34 20 31 12 27 21 23 11 19 26 16 11ZM5 20Q31 53 59 20L44 30 41 26 38 31 35 22 32 32 29 25 26 31 22 27 20 30Z'],
 ['背甲与棘','Armor',[9],[-.91,.21],'背棘沿着脊线排开，两侧甲片像瓦片一样相互覆盖。转到背面，可以比较两条侧缘的走向。','M3 28 11 20Q16 8 31 3L25 15Q35 7 46 5L39 16 57 12 50 20 62 18 45 31 25 35ZM8 27l11-5 12 3 12-4 11 1M17 31l12-2 12-4m-16-10-6 7m20-6-8 9'],
 ['胸鳍','Pectoral fins',[12],[-.42,-.21],'从鳍根延伸出的骨板逐渐分叉，形成弯曲的爪尖。切换到展开姿态，比较左右胸鳍的形状。','M5 5Q15 1 28 11L44 17 59 15Q48 22 32 18L56 27 36 24 50 33Q30 30 16 20L24 32Q7 25 5 5ZM9 8l11 8 12 2m-17-5 15 11 6 0'],
 ['尾刃','Tail blades',[15],[-.38,.24],'尾端分为两束向外翻卷的刃片。沿侧缘观察，每束刃片都由短到长排列，并与末端甲片衔接。','M5 31 18 21Q26 6 54 2L41 11 45 11 34 17 58 28 44 28 53 35 22 29 12 36ZM13 29l15-11 13-7M18 26l12-4 14 6M25 13l-5 8']
];
const pad=i=>('0'+(i+1)).slice(-2),buttons=[],dots=[],reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,angle=0,tilt=0,zoom=1,markers=true,motion=false,shadowDirty=true,tour=null,transition,queued=false,restTimer;

const offsets=[[0,.3,1.8],[0,2.5,1.1],[0,.4,3.2],[0,-.4,4],[0,-1.85,2],[0,-1.4,4],[0,.3,-.4],[0,0,0],[0,1.6,-.9],[0,3.7,-1.3],[0,-2.25,-.2],[-2.8,-.7,.4],[2.8,-.7,.4],[-1.7,-2,-1],[1.6,-2,-1],[2.7,.8,-2.4]];
const groups=[[],[0,1,2],[3,4,5],[8,9],[11,12],[15]];
let high=false,separation=0,opening=false,spread=null,hover=-1,focused=-1;
function shifted(p,n){const r=offsets[n];return [p[0]+r[0]*separation,p[1]+r[1]*separation,p[2]+r[2]*separation]}
function perPart(prog,n){const d=offsets[n];g.uniform3f(U(prog,'partShift'),d[0]*separation,d[1]*separation,d[2]*separation);const which=hover>0?hover:current;const active=focused>=0?focused===n:groups[which].includes(n);
 const highlight=active?.92:(focused>=0||which>0?-.51:0);
 g.uniform1f(U(prog,'emphasis'),highlight);
 if(prog===mesh)g.uniform1i(U(prog,'section'),n);
 return true}
function explode(open){auto(false);if(open)restore();opening=open;select(0,false);$('split').setAttribute('aria-pressed',open);$('split').querySelector('span').textContent=open?'复原':'分解';spread={t:performance.now(),from:separation,to:open?1:0};request()}
function advance(now){if(!spread)return;let t=reduced.matches?1:clamp((now-spread.t)/820,0,1);separation=mix(spread.from,spread.to,t*t*(3-2*t));shadowDirty=true;motion=t<1;if(t<1)request();else spread=null}
function restore(){visible.fill(true);focused=-1;shadowDirty=true;if($('rows').children.length)sync();}
function sync(){const count=visible.filter(Boolean).length;[...$('rows').children].forEach((row,n)=>{const input=row.querySelector('input');input.checked=visible[n];input.disabled=visible[n]&&count===1;row.querySelector('button').textContent=input.disabled?'还原':'单独'});shadowDirty=true;request()}
function extras(){
 $('split').onclick=()=>explode(!opening);
 for(const set of [buttons,dots])set.forEach((el,i)=>{const k=set===dots?i+1:i;el.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=k;request()}};el.onpointerleave=()=>{hover=-1;request()}});
 $('parts').onclick=()=>{auto(false);sync();$('inspector').showModal()};$('done').onclick=()=>$('inspector').close();$('inspector').onclick=e=>{if(e.target===$('inspector'))$('inspector').close()};
 names.forEach((name,n)=>{const row=document.createElement('div');row.innerHTML='<label><input type="checkbox" checked>'+name+'</label><button>单独</button>';row.querySelector('input').onchange=e=>{visible[n]=e.target.checked;focused=-1;select(0,false);sync()};row.querySelector('button').onclick=()=>{const all=visible[n]&&visible.filter(Boolean).length===1;visible=parts.map((_,j)=>all||j===n);focused=-1;select(0,false);sync();$('inspector').close()};$('rows').append(row)});
 $('all').onclick=()=>{restore();select(0,false)};
 $('camera').onchange=e=>{const k=Number(e.target.value);select(0,false);if(k)[angle,tilt]=[[0,0],[0,0],[-Math.PI/2,0],[0,Math.PI/2],[Math.PI,0]][k];$('inspector').close();e.target.value='0';request()};
 document.body.dataset.level='lite';$('quality').hidden=false;$('quality').textContent='已可操作 · 正在载入精细网格';
 requestAnimationFrame(()=>requestAnimationFrame(()=>readLevel(false).then(m=>{swapFine(m);high=true;request();requestAnimationFrame(()=>{document.body.dataset.level='fine';$('quality').hidden=true})}).catch(()=>{$('quality').textContent='轻量网格 · 高清载入失败'})));
}

// 42 local joint rotations. Propagate rotations and transport fixed segment midpoints.
const rate=15,duration=56,total=rate*duration,stride=171;
const frames=new Float32Array(model.swim.length);
if(frames.length!==(total+2)*stride)throw Error('动作数据不全');
for(let i=0;i<frames.length;++i)frames[i]=model.swim[i]/(i%stride<3?1000:32760);
const frame=i=>frames.subarray(i*stride,(i+1)*stride);
const sequence=Array.from({length:total+2},(_,i)=>frame(i));
const live=new Float32Array(stride),target=new Float32Array(stride),J=new Float32Array(672);
const poseMatrices=new Float32Array(168);
function blendQ(dst,a,b,t){
 for(let i=0;i<3;i++)dst[i]=a[i]+t*(b[i]-a[i]);
 for(let i=3;i<stride;i+=4){
  const h=a[i]*b[i]+a[i+1]*b[i+1]+a[i+2]*b[i+2]+a[i+3]*b[i+3]<0?-t:t;
  const x=a[i]*(1-t)+h*b[i],y=a[i+1]*(1-t)+h*b[i+1],z=a[i+2]*(1-t)+h*b[i+2],w=a[i+3]*(1-t)+h*b[i+3],r=1/Math.hypot(x,y,z,w);
  dst[i]=x*r;dst[i+1]=y*r;dst[i+2]=z*r;dst[i+3]=w*r;
 }
}
function solve(a){
 const Q=poseMatrices;
 for(let k=0;k<42;k++){
  const i=k*4,j=k*16,p=4*(k===29||k===35?3:k===41?0:k-1);
  let x=a[3+i],y=a[4+i],z=a[5+i],w=a[6+i];
  if(k){
   let A=Q[p],B=Q[p+1],C=Q[p+2],D=Q[p+3];
   const tx=D*x+A*w+B*z-C*y,ty=D*y+B*w+C*x-A*z,tz=D*z+C*w+A*y-B*x;
   w=D*w-A*x-B*y-C*z;x=tx;y=ty;z=tz;
  }
  Q[i]=x;Q[i+1]=y;Q[i+2]=z;Q[i+3]=w;
  J[j]=1-2*(y*y+z*z);J[j+1]=2*(x*y+z*w);J[j+2]=2*(x*z-y*w);
  J[j+4]=2*(x*y-z*w);J[j+5]=1-2*(x*x+z*z);J[j+6]=2*(y*z+x*w);
  J[j+8]=2*(x*z+y*w);J[j+9]=2*(y*z-x*w);J[j+10]=1-2*(x*x+y*y);
  J[j+15]=1;
  for(let u=0;u<3;u++){
   const h=j+u,prev=h-16;
   let v;
   if(!k)v=a[u];
   else if(k<=28)v=J[prev+12]+(.5*k-.25)*(J[h+8]-J[prev+8]);
   else if(k===41)v=J[u+12]-.05*(J[u+4]-J[h+4])+.30*(J[u+8]-J[h+8]);
   else{
    const sign=k<35?-1:1,l=(k-29)%6,b=l?prev:u+48;
    v=J[b+12]+sign*(1.13+(l?l-.5:0)*.88)*(J[b]-J[h])-.13*(J[b+4]-J[h+4])-1.63*(J[b+8]-J[h+8]);
   }
   J[h+12]=v;
  }
 }
}
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),ease=x=>x*x*(3-2*x);
const points=new Float32Array(hull.length),centers=parts.map(()=>[0,0,0]);
function skin(){
 for(let n=0;n<parts.length;n++){
  const part=parts[n],ctr=centers[n];ctr.fill(0);
  for(let j=part.start;j<part.end;j+=4){
   const a=hull[j],b=hull[j+1],d=hull[j+2],k=hull[j+3],lo=(k|0)*16,hi=Math.min(656,lo+16),f=k%1;
   for(let u=0;u<3;u++){
    const p=lo+u,q=hi+u;
    const x=a*J[p]+b*J[p+4]+d*J[p+8]+J[p+12],y=a*J[q]+b*J[q+4]+d*J[q+8]+J[q+12];
    ctr[u]+=(points[j+u]=x+f*(y-x));
   }
  }
  for(let i=0;i<3;++i)ctr[i]*=4/(part.end-part.start);
 }
}
let running=true,clock=0,stamp=null,stance=-1,morph=null,fixed=1;
let drawn=-1;
function controls(){
 $('swim').setAttribute('aria-pressed',running);
 $('swim').querySelector('use').setAttribute('href',running?'#i-pause':'#i-play');
 $('swim').querySelector('span').textContent=running?'暂停游动':stance<0?'继续游动':'开始游动';
 [...$('pose').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===stance));
}
function changePose(next){
 const previous=stance;
 stance=next;running=next<0;stamp=null;
 if(stance!==previous){
  morph={pose:live.slice(),start:performance.now(),fixed,ms:1250};
  pose=next===1?1:0;
  select(current);
  if(transition)transition.ms=1250;
 }
 controls();request()
}
function play(on){
 if(on&&stance>=0){changePose(-1);return}
 if(stance>=0||running===on)return;
 if(!on&&morph)morph.pause=performance.now();
 if(on&&morph&&morph.pause){morph.start+=performance.now()-morph.pause;morph.pause=null}
 running=on;stamp=null;controls();request();
}
function tick(now){
 if(stamp!==null&&running)clock=(clock+clamp(now-stamp,0,140)/1000)%duration;
 stamp=now;
 const f=clock*rate,k=Math.floor(f);
 if(stance<0)blendQ(target,sequence[k%total],sequence[(k+1)%total],f-k);
 else target.set(sequence[total+stance]);
 if(morph){
  const t=clamp(((morph.pause||now)-morph.start)/morph.ms,0,1);
  blendQ(live,morph.pose,target,ease(t));fixed=mix(morph.fixed,stance<0?1:0,ease(t));
  if(t>=1)morph=null;
 }else{live.set(target);fixed=stance<0?1:0}
 solve(live);skin();
 if(running||morph&&!morph.pause)request();
 if(drawn!==clock||morph||stance>=0)shadowDirty=true;
 drawn=clock;
 const label=clock.toFixed(1);
 if($('time').textContent!==label+' s'){
  $('time').textContent=label+' s';$('timeline').value=label;
  $('timeline').style.setProperty('--value',(clock/duration*100)+'%')
 }
}
document.addEventListener('visibilitychange',()=>{stamp=null});
$('swim').onclick=()=>play(!running);
$('timeline').oninput=e=>{
 auto(false);morph=null;running=false;stance=-1;pose=0;stamp=null;clock=+e.target.value;
 controls();request()
};
controls();

function draw(now){
 queued=false;if(running&&stamp!==null&&now-stamp<29&&!transition&&!spread){request();return}advance(now);tick(now);
 let interp=1;
 if(transition){
  let t=clamp((now-transition.time)/(transition.ms||630),0,1);
  interp=t*t*(3-2*t);
  angle=mix(transition.a,transition.b,interp);tilt=mix(transition.c,transition.d,interp);
  if(t>=1){transition=null;motion=false}else request()
 }
 resize();
 const co=Math.cos(angle),si=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt);
 const view=[co,si*st,-si*ct,0,0,ct,st,0,si,-co*st,co*ct,0,0,0,0,1];
 const project=([x,y,z])=>[x*co+z*si,y*ct+st*(x*si-z*co)];
 function fit(idx){
  let l=100,r=-100,bt=100,tp=-100;
  for(let j=0;j<parts.length;j++){
   if(!visible[j]||(idx&&!steps[idx][2].includes(j)))continue;
   const off=offsets[j];
   for(let k=parts[j].start;k<parts[j].end;k+=4){
    const a=points[k]+off[0]*separation,b=points[k+1]+off[1]*separation,d=points[k+2]+off[2]*separation;
    const x=a*co+d*si,y=b*ct+st*(a*si-d*co);
    l=Math.min(l,x);r=Math.max(r,x);bt=Math.min(bt,y);tp=Math.max(tp,y)
   }
  }
  if(r<l)return fit(0);
  const wide=w/h;
  const span=idx?Math.max((r-l)*[1,1.36,1.9,1.26,1.42,1.45][idx],(tp-bt)*wide*(idx===2?2.12:1.48)):Math.max((r-l)*1.13,(tp-bt)*wide*1.34);
  const locked=idx||!visible.every(Boolean)?0:fixed*(1-ease(clamp((Math.abs(Math.atan2(si,co))+Math.abs(tilt))*2.6+separation,0,1)));
  const steady=Math.max(15.6,10.85*wide);
  const glide=ease(clamp((clock-47.7)/4.5,0,1))*(1-ease(clamp((clock-52.2)/3.8,0,1)));
  
  return [mix((l+r)*.5,-2.15*glide,locked),mix((bt+tp)*.5+span/wide*(idx?0:.009),.45,locked),mix(span,steady,locked)];
 }



 let [x,y,sz]=fit(current);
 if(transition){let [u,v,s]=fit(transition.old);x=mix(u,x,interp);y=mix(v,y,interp);sz=mix(s,sz,interp)}
 let span=sz/zoom;
 view[12]=-x+panX*span;view[13]=-y-panY*span*h/w;
 render(view,J,span);
 if(mode!==3)shadowDirty=false;
 $('amount').textContent=Math.round(zoom*100)+'%';
 const tight=current!==0||!!transition||zoom>1.09||Math.abs(panX)+Math.abs(panY)>.04;
 c.parentElement.classList.toggle('tight',tight);
 $('pins').setAttribute('aria-pressed',markers&&!current);
 $('markers').hidden=!markers||current!==0||!!transition;
 $('shadow').hidden=current!==0||zoom>1.4||Math.abs(panX)+Math.abs(panY)>.04;
 let used=[];
 dots.forEach((pin,i)=>{
  const part=[1,5,9,12,15][i];
  let p=centers[part].slice();if(i===2)p=[J[16*12+12]-6*J[16*12+8]+J[16*12+4],J[16*12+13]-6*J[16*12+9]+J[16*12+5],J[16*12+14]-6*J[16*12+10]+J[16*12+6]];
  const [u,v]=project(shifted(p,part)),px=(.5+(u+view[12])/span)*c.clientWidth,py=(.5-(v+view[13])/span*w/h)*c.clientHeight;
  pin.hidden=!visible[part]||px<17||px>c.clientWidth-17||py<57||py>c.clientHeight-60||used.some(([a,b])=>Math.hypot(a-px,b-py)<32);
  if(!pin.hidden)used.push([px,py]);
  pin.style.left=px+'px';pin.style.top=py+'px'
 });
}
function request(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function move(){motion=true;clearTimeout(restTimer);restTimer=setTimeout(()=>{if(!transition){motion=false;request()}},150);request()}
function select(i,animate=true){
 i=(i+steps.length)%steps.length;
 const entry=steps[i],old=current;
 const [a,t]=stance===0?[[ -.27,.15],...steps.slice(1).map(e=>e[3])][i]:pose?[[-.98,.21],[-.48,.37],[0,-.08],[-1.27,.48],[-.51,-.29],[-1.13,.18]][i]:entry[3];
 transition=null;motion=false;
 if(animate&&!reduced.matches){
  motion=true;transition={time:performance.now(),old,a:angle,b:angle+Math.atan2(Math.sin(a-angle),Math.cos(a-angle)),c:tilt,d:t}
 }else{angle=a;tilt=t}
 current=i;zoom=1;panX=panY=0;
 $('counter').textContent=pad(i);$('chapter').textContent=entry[0];$('reading').textContent=entry[4];
 buttons.forEach((btn,j)=>btn.setAttribute('aria-current',i===j));
 request()
}
function auto(run){
 clearInterval(tour);tour=null;
 $('tour').setAttribute('aria-pressed',run);$('tour').querySelector('span').textContent=run?'暂停巡览':'自动巡览';
 $('tour').querySelector('use').setAttribute('href',run?'#i-pause':'#i-play');
 if(run){hover=-1;restore();play(true);select(current+1);tour=setInterval(()=>{if(!document.hidden&&!$('details').open&&!$('inspector').open)select(current+1)},4800)}
}
function visit(idx){auto(false);restore();hover=-1;select(idx)}
function stop(){if(tour)auto(false);transition=null;motion=false}
steps.forEach(([cn,en,_,__,desc,path],i)=>{
 const el=document.createElement('button');el.className='step';
 el.innerHTML='<span class="no">'+pad(i)+'</span><svg class="icon" viewBox="0 0 64 38" aria-hidden="true"><path d="'+path+'"/></svg><div><strong>'+cn+'</strong><small>'+en.toUpperCase()+'</small></div><svg><use href="#i-next"/></svg>';
 el.onclick=()=>visit(i);buttons.push(el);$('steps').append(el);
 if(!i)return;
 const dot=document.createElement('button');dot.className='pin';dot.setAttribute('aria-label','查看'+cn);
 dot.innerHTML='<b></b><span>'+cn+'</span>';dot.onclick=el.onclick;$('markers').append(dot);dots.push(dot)
});
$('tour').onclick=()=>auto(!tour);
$('prev').onclick=()=>visit(current-1);$('next').onclick=()=>visit(current+1);
$('reset').onclick=c.ondblclick=()=>{restore();hover=-1;explode(false)};
$('pins').onclick=()=>{markers=current?true:!markers;if(current)visit(0);request()};
function option(id,fn){
 const items=[...$(id).children];
 items.forEach((btn,j)=>btn.onclick=()=>{
  items.forEach(x=>x.setAttribute('aria-pressed',x===btn));fn(btn,j);
 })
}
option('pose',(_,i)=>{auto(false);changePose(i)});
option('modes',b=>{mode=Number(b.dataset.mode);c.parentElement.classList.toggle('abyss',mode===5);request()});
function scaleBy(f){stop();zoom=clamp(zoom*f,.45,10);move()}
$('minus').onclick=()=>scaleBy(.8);$('plus').onclick=()=>scaleBy(1.25);
$('amount').onclick=()=>{panX=panY=0;scaleBy(1/zoom)};
const enlarged=()=>document.documentElement.classList.contains('enlarged');
function fullLabel(){
 const active=!!document.fullscreenElement||enlarged();
 $('full').title=active?'退出全屏':'全屏浏览';
 $('full').setAttribute('aria-label',$('full').title);
 $('full').setAttribute('aria-pressed',active);
 request()
}
function inPage(on){
 document.documentElement.classList.toggle('enlarged',on);
 fullLabel()
}
$('full').onclick=async()=>{
 if(enlarged()){inPage(false);return}
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(document.fullscreenEnabled){
  try{await document.documentElement.requestFullscreen();return}catch(e){}
 }
 inPage(true)
};
document.onfullscreenchange=fullLabel;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&enlarged())inPage(false)});
fullLabel();

let lastTap=null,beginTap=null;let contacts=new Map(),gap=()=>{let [a,b]=contacts.values();return Math.hypot(a[0]-b[0],a[1]-b[1])};
c.oncontextmenu=e=>e.preventDefault();
c.onpointerdown=e=>{beginTap=contacts.size?null:[e.clientX,e.clientY];stop();c.setPointerCapture(e.pointerId);contacts.set(e.pointerId,[e.clientX,e.clientY]);request()};
c.onpointermove=e=>{
 let last=contacts.get(e.pointerId);if(!last)return;
 let prev=contacts.size===2?gap():0;
 let dx=e.clientX-last[0],dy=e.clientY-last[1];
 contacts.set(e.pointerId,[e.clientX,e.clientY]);
 if(contacts.size===2){if(prev>1)scaleBy(gap()/prev);panX+=dx/c.clientWidth/2;panY+=dy/c.clientHeight/2}
 else if(e.shiftKey||(e.buttons&6)){panX+=dx/c.clientWidth;panY+=dy/c.clientHeight}
 else{angle+=dx*.008;tilt+=dy*.008}
 move()
};
c.onpointerup=e=>{
 contacts.delete(e.pointerId);
 if(e.pointerType!=='touch'||!beginTap||Math.hypot(beginTap[0]-e.clientX,beginTap[1]-e.clientY)>8)return;
 const now=performance.now();
 if(lastTap&&now-lastTap[2]<330&&Math.hypot(lastTap[0]-e.clientX,lastTap[1]-e.clientY)<30){visit(0);lastTap=null}
 else lastTap=[e.clientX,e.clientY,now]
};
c.onpointercancel=c.onlostpointercapture=e=>contacts.delete(e.pointerId);
c.addEventListener('wheel',e=>{e.preventDefault();scaleBy(Math.exp(-.0013*e.deltaY*(e.deltaMode?16:1)))},{passive:false});
document.addEventListener('keydown',e=>{
 if(e.target===$('timeline')||$('details').open||$('inspector').open||e.ctrlKey||e.metaKey||e.altKey)return;
 const action={ArrowLeft:'prev',ArrowRight:'next',r:'reset',t:'tour',e:'split','+':'plus','=':'plus','-':'minus'}[e.key.length===1?e.key.toLowerCase():e.key];
 if(action){e.preventDefault();$(action).click()}else if(/^[1-6]$/.test(e.key))visit(+e.key-1)
});
new ResizeObserver(request).observe(c);
c.addEventListener('webglcontextlost',e=>{e.preventDefault();auto(false);showError(Error('图形设备断开'))});
c.addEventListener('webglcontextrestored',()=>location.reload());
select(0,false);tick(performance.now());stamp=null;
const err=g.getError();if(err)throw Error('WebGL '+err);
requestAnimationFrame(()=>{if(!g.getError()){$('busy').hidden=true;document.body.classList.add('ready');extras()}else showError(Error('渲染失败'))});
}

const B={"shaders":{"vs":"#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nlayout(location=0) in vec3 xyz;\nlayout(location=1) in vec3 normal;\nlayout(location=2) in vec4 inks;\nuniform mat4 joint[42];\nuniform mat4 view;\nuniform vec3 partShift;\nuniform mat4 proj;\nout vec3 N,P,W,M;\nvoid main() {\n    int j=int(inks.w);\n    mat4 deform=joint[j]*(1.-fract(inks.w))+joint[min(j+1,41)]*fract(inks.w);\n    vec4 obj=view*(deform*vec4(xyz,1.)+vec4(partShift,0.));\n    N=normalize(mat3(view*deform)*normal);\n    W=obj.xyz; P=xyz; M=inks.xyz;\n    gl_Position=proj*obj;\n}\n","fs":"#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nin vec3 N,P,W,M;\nuniform sampler3D bark;\nuniform sampler2D shadow;\nuniform mat4 sunproj;\nlayout(location=0) out vec4 surface;\nlayout(location=1) out vec4 params;\nuniform int mode;\nuniform float emphasis;\nuniform int section;\nvoid main(){\n    vec3 n=normalize(N);\n    if(n.z<-.04)n=-n;\n    bool face=section==0||section==1||section==4||section==6;\n    bool tooth=section==3||section==5;\n    bool plate=section==8||section==9||section>=11;\n    vec3 coord=P*vec3(.72,.76,.50);\n    vec3 grain=texture(bark,coord*.79).xyz*4.-2.;\n    vec3 micro=texture(bark,coord*2.41).xyz*4.-2.;\n    float t=face?abs(P.x)*1.4-.51*P.y*P.y+.27*P.z:\n       (.60*abs(P.x)+.17*P.y+.22*P.z+.08*sin(7.3*P.z+P.y*3.));\n    float ph=t*(face?46.:80.)+.85*grain.x+.34*micro.z;\n    float ridge=pow(.5+.5*sin(ph),4.)*(1.-smoothstep(.9,3.65,fwidth(ph)));\n    float cut=clamp((face?.80:plate?.56:.21)*ridge,0.,1.);\n    vec3 dp=vec3(dFdx(cut),dFdy(cut),0.);\n    dp-=n*dot(n,dp);\n    vec3 d=.037*grain+.054*micro-.58*dp;\n    float useBump=(mode==0||mode==4||mode==5)?1.:0.;\n    vec3 b=normalize(n+d*useBump*(1.-M.z)*(tooth?.14:1.));\n    float bevel=smoothstep(.035,.33,length(fwidth(n)));\n    float spec=tooth?1.38:(plate?.89:face?.76:.66)+.39*bevel+.13*grain.g;\n    float albedo=(1.-.17*cut+.04*bevel+.023*micro.r);\n    if(mode!=0&&mode!=4){spec=1.;albedo=1.;}\n\n    vec3 light=(sunproj*vec4(W+b*.012,1.)).xyz*.5+.5;\n    float sh=0.;\n    for(int i=0;i<9;i++){\n        float a=float(i)*2.39996;\n        vec2 offset=vec2(cos(a),sin(a))*sqrt(float(i))*.00039;\n        sh+=smoothstep(-.0014,.0001,texture(shadow,light.xy+offset).x-light.z+.00049);\n    }\n    surface=vec4(.5+.5*b,.65-.33*clamp(emphasis,-1.,1.));\n    params=vec4(M.x*.45*albedo,M.y*.6*spec,M.z,sh/9.);\n}\n","sv":"#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nout vec2 uv;\nvoid main(){\n    uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);\n    gl_Position=vec4(uv*2.-1.,0.,1.);\n}\n","sf":"#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nin vec2 uv;\nuniform sampler2D tex,params;\nuniform vec2 span;\nuniform int mode;\nuniform vec3 lightDir;\nout vec4 outColor;\nconst vec3 eye=vec3(0,0,1);\nuniform sampler2D depthMap;\nvec4 readN(vec2 p){\n    vec4 s=texture(tex,p);\n    return vec4((s.xyz*2.-1.)*step(.1,s.a), (1.-2.*texture(depthMap,p).r)*28.);\n}\nvoid main(){\n    vec4 G=readN(uv);\n    float v=clamp(dot(uv-.5,uv-.5)*1.59,0.,1.);\n    vec3 bg=mix(vec3(50.,53.,54.),vec3(21.,22.,23.),v)/255.;\n    if(dot(G.xyz,G.xyz)<.26){outColor=vec4(0.);return;}\n    vec3 n=normalize(G.xyz);\n    if(mode==2){outColor=vec4(.5+.5*n,1.);return;}\n    vec4 mat=texture(params,uv)*vec4(2.22222,1.66667,1.,1.);\n    if(mode==1)mat.xyz=vec3(1.12,.64,0.);\n    float ao=0.,edge=0.;\n    float phi=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\n    vec2 V=vec2(cos(phi),sin(phi));\n    for(int i=0; i<16; i++){\n        float r=.009+.67*pow((float(i)+.15)/16.,2.);\n        vec2 d=V*r;\n        V=mat2(-.73737,.67549,-.67549,-.73737)*V;\n        vec4 X=readN(uv+d/span);\n        vec2 pixel=span/vec2(textureSize(tex,0));\n        d=round(d/pixel)*pixel;\n        vec3 L=vec3(d,X.a-G.a);\n        float q=length(L);\n        if(q<.0001)continue;\n        float f=dot(n,L)/q;\n        if(dot(X.xyz,X.xyz)>.25){\n            ao+=max(0.,f-.063)*(1.-smoothstep(.05,.92,q));\n            edge+=max(0.,-f-.14)*(1.-smoothstep(.035,.14,q));\n        }else edge+=.22*(1.-smoothstep(.008,.05,q));\n    }\n    ao*=2.;edge*=2.;float occ=exp(-ao*(mode==0?.176:.137));\n    float key=clamp(.86*dot(n,lightDir)+.14,0.,1.);\n    float sky=clamp(.5+n.y*.5,0.,1.);\n    float gloss=pow(max(dot(n,normalize(lightDir+eye)),0.),mix(21.,62.,clamp(mat.y-.32,0.,1.)));\n    float broad=pow(max(dot(n,normalize(vec3(.28,.79,.48))),0.),5.);\n    float edgeLight=pow(max(dot(n,normalize(vec3(.52,.7,-.27))),0.),2.7);\n    float fres=pow(max(0.,1.-max(n.z,0.)),3.4);\n    float lum=.065+.155*sky+.085*max(n.z,0.)+(.115+.292*mat.a)*key;\n    lum+=.13*pow(max(dot(n,normalize(vec3(.26,-.82,.26))),0.),2.);\n    lum=lum*mat.x + mat.y*(gloss*.365+.143*broad+.19*fres*sky+.35*edgeLight);\n    lum=lum*occ*.91 + (mode==0?.107:.093)*edge*sqrt(occ);\n    if(mat.y>1.57)lum=.71*lum+.134*mat.x*(.28+.72*n.z);\n    vec3 steel=mix(vec3(.61,.78,.89),vec3(.938,.982,1.052),smoothstep(.045,.71,lum));\n    vec3 rgb=pow(max(vec3(0.),lum*steel),vec3(.845))*vec3(.97,1.01,1.016)+vec3(.43,.84,.95)*mat.z;\n    if (mode==1)rgb=pow(vec3(lum),vec3(.72))*vec3(1.23,1.125,.99);\n    if (mode==4)rgb=pow(vec3(lum),vec3(.81))*vec3(1.65,.85,.56)+vec3(.11,.035,.01);\n    float mark=clamp((.651-texture(tex,uv).a)/.33,-1.,1.);\n    float hot=max(mark,0.),cold=min(mark,0.);\n    vec2 px=1./vec2(textureSize(tex,0));\n    float perimeter=0.,gutter=0.,normalBreak=0.,contour=0.;\n    if(mode==5||hot>.05){\n        for(int j=0;j<8;j++){\n            vec2 delta=vec2(cos(float(j)*.785398),sin(float(j)*.785398))*1.36*px;\n            vec4 h=readN(uv+delta);\n            float diff=1.-clamp(dot(n,h.xyz),0.,1.);\n            float jump=smoothstep(.019+px.x*span.x*2.,.11+px.x*span.x*6.,abs(h.w-G.a));\n            normalBreak+=smoothstep(.035,.57,diff);\n            contour+=jump;\n            gutter+=jump*step(G.a,h.w);\n            perimeter=max(perimeter,step(.59,texture(tex,uv+delta).a));\n        }\n    }\n    if(mode==5){\n        float line=clamp(.29*normalBreak+.235*contour+.05*gutter,0.,1.);\n        float pool=1.-exp(-.068*ao-.19*edge);\n        float glow=clamp(line*.86+.71*pool,0.,1.);\n        vec3 abyss=vec3(.017,.057,.084)+vec3(.009,.054,.073)*max(0.,n.z);\n        vec3 hue=mix(vec3(.016,.65,.76),vec3(.51,1.,.96),glow*glow);\n        outColor=vec4((abyss+hue*glow)*(1.+.08*hot+.32*cold),1.);\n        return;\n    }\n    rgb*=1.+.41*cold+.068*hot;\n    rgb+=vec3(.15,.185,.195)*hot*perimeter;\n\n    outColor=vec4(clamp(rgb,0.,1.),1);\n}","wireV":"#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nlayout(location=0) in vec3 xyz;\nlayout(location=1) in vec3 normal;\nlayout(location=2) in vec4 inks;\nuniform mat4 joint[42];\nuniform mat4 view;\nuniform vec3 partShift;\nuniform mat4 proj;\nout vec3 N,P,W,M;\nout vec3 bary;\nvoid main() {\n    bary=vec3(0); bary[gl_VertexID%3]=1.;\n    int j=int(inks.w);\n    mat4 deform=joint[j]*(1.-fract(inks.w))+joint[min(j+1,41)]*fract(inks.w);\n    vec4 obj=view*(deform*vec4(xyz,1.)+vec4(partShift,0.));\n    N=normalize(mat3(view*deform)*normal);\n    W=obj.xyz; P=xyz; M=inks.xyz;\n    gl_Position=proj*obj;\n}\n","wireF":"#version 300 es\nprecision highp float;\nin vec3 bary,N;\nout vec4 color;\nuniform float emphasis;\nvoid main(){\n   vec3 m=smoothstep(vec3(.1),vec3(1.2),bary/max(fwidth(bary),vec3(.00001)));\n   float edge=1.-min(m.x,min(m.y,m.z));\n   vec3 n=normalize(N);\n   float light=.50+.50*abs(dot(n,normalize(vec3(-.2,.7,.64))));\n   color=vec4(mix(vec3(.078,.125,.156),vec3(.63,.89,.95),.83*edge)*light,1.);\n   color.rgb*=1.+.15*max(emphasis,0.)+.44*min(0.,emphasis);\n}"},"parts":[{"name":"Skull","offset":0,"count":72468,"start":0,"end":104},{"name":"Crown","offset":72468,"count":88770,"start":104,"end":200},{"name":"Eyes","offset":161238,"count":38016,"start":200,"end":308},{"name":"Upper teeth","offset":199254,"count":35076,"start":308,"end":408},{"name":"Lower jaw","offset":234330,"count":65646,"start":408,"end":500},{"name":"Lower teeth","offset":299976,"count":35076,"start":500,"end":588},{"name":"Gill fans","offset":335052,"count":50364,"start":588,"end":860},{"name":"Core","offset":385416,"count":83556,"start":860,"end":2972},{"name":"Dorsal armour","offset":468972,"count":358668,"start":2972,"end":5216},{"name":"Dorsal spines","offset":827640,"count":50796,"start":5216,"end":7108},{"name":"Belly","offset":878436,"count":123264,"start":7108,"end":9152},{"name":"Pectoral L","offset":1001700,"count":62322,"start":9152,"end":9596},{"name":"Pectoral R","offset":1064022,"count":62322,"start":9596,"end":10076},{"name":"Pelvic L","offset":1126344,"count":8172,"start":10076,"end":10660},{"name":"Pelvic R","offset":1134516,"count":8172,"start":10660,"end":11196},{"name":"Caudal blades","offset":1142688,"count":44232,"start":11196,"end":11880}],"sun":[-0.06921832630756175,0.011426467418338646,0.018643335480424995,0.0,-0.03355567115248202,-0.023570410697828788,-0.03845729900264412,0.0,0.0,0.0723258691284587,-0.0154783041081668,0.0,0.0,0.2893034765138348,-0.0619132164326672,1.0],"light":[-0.4101533805693499,0.8460605780581707,0.3405226903796696],"lite":{"n":20674,"counts":[7200,13350,1920,4350,8598,4350,6570,9300,23634,7962,6612,6300,6546,2040,2040,6270],"len":810500},"fine":{"n":219490,"counts":[76878,102210,40506,35025,69393,35004,62055,83553,384309,57873,120630,73650,73737,8124,8097,47175],"len":8972168}};
async function readLevel(low){
 const info=low?B.lite:B.fine;
 const res=await fetch('./assets/'+(low?'shape':'detail')+'.bin?v=nacre-23-3',{priority:low?'high':'low'});
 if(!res.ok)throw Error('模型下载失败');
 const arr=await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
 if(arr.byteLength!==info.len)throw Error('网格不完整');
 const n=info.n,ni=info.counts.reduce((a,b)=>a+b),v=new Float32Array(n*10),ix=new Uint32Array(ni),a=new Uint8Array(arr),off=14*n;
 for(let i=0;i<n;i++){
  const j=10*i;
  for(let k=0;k<3;k++){
   let base=i+k*2*n;
   v[j+k]=(((a[base]|a[base+n]<<8)<<16)>>16)/2000;
   v[j+k+3]=(a[i+n*(8+k)]-128)/127;
   v[j+k+6]=a[i+n*(11+k)]/127
  }
  v[j+9]=(a[i+n*6]+256*a[i+n*7])/1500
 }
 for(let i=0,last=0;i<ni;i++){
  const p=off+i,x=a[p]|a[p+ni]<<8|a[p+2*ni]<<16|a[p+ni*3]<<24;
  ix[i]=last+=(x>>>1)^-(x&1)
 }
 const tail=a.slice(off+ni*4);
 return {vertices:v,indices:ix,poses:low?new Float32Array(tail.buffer,0,1344):null,hull:low?new Float32Array(tail.buffer,5376):null,noise:low?null:tail}
}
function showError(e){
 console.error(e);$('busy').hidden=false;
 $('busy').textContent='暂时无法打开模型。'+e.message+' ';
 const retry=document.createElement('button');retry.textContent='重新加载';retry.onclick=()=>location.reload();$('busy').append(retry)
}
$('about').onclick=()=>$('details').showModal();
$('close').onclick=()=>$('details').close();
$('details').onclick=e=>{if(e.target===$('details'))$('details').close()};
Promise.all([readLevel(true),fetch('./assets/swim.bin?v=nacre-23-3',{priority:'high'}).then(r=>{if(!r.ok)throw Error('动作下载失败');return r.arrayBuffer()})]).then(([model,data])=>{model.swim=new Int16Array(data);boot(B,model)}).catch(showError)
