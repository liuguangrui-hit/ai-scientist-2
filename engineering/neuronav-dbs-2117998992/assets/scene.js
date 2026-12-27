import {clamp,rad} from './physics.js'

const {sin,cos,hypot,min,max,PI}=Math
const TAU=PI*2
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const zero=[0,0,0]
const rot=([x,y,z],a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z]
const rgb=s=>[0,2,4].reduce((c,i)=>[...c,parseInt(s.slice(i,i+2),16)/255],[])
const vs=`
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
uniform mat3 basis;
uniform vec3 tr;
uniform vec3 resizeG;
uniform vec2 screen, center;
uniform float scale,angle;
out vec3 normalV;
out vec3 world;
out vec3 local;
out float depth;
void main() {
  float c=cos(angle),s=sin(angle);
  mat3 rotor=mat3(c,s,0.,-s,c,0.,0.,0.,1.);
  world=rotor*(p*resizeG)+tr;
  local=p*resizeG;
  vec3 v=basis*world;
  depth=v.z*scale/screen.y;
  normalV=basis*rotor*(n/max(resizeG,vec3(.0001)));
  gl_Position=vec4((v.xy*scale+center)*2./screen,clamp(-depth*.37,-.97,.97),1.);
}`
const fs=`
precision highp sampler3D;
in vec3 normalV;
in vec3 world;
in vec3 local;
in float depth;
uniform int kind;
uniform int cut;
uniform float limit;
uniform int side;
uniform int cut2;
uniform float limit2;
uniform int side2;
uniform vec3 tint;
uniform vec3 info;
uniform sampler3D atlas;
uniform sampler3D fem;
uniform float amp;
uniform int channel;
out vec4 col;
const float PI=3.141593;
void main(){
  if(cut>=0 && (world[cut]-limit)*float(side)>.001)discard;
  if(cut2>=0 && (world[cut2]-limit2)*float(side2)>.001)discard;
  float alpha=info.x;
  vec3 c=tint;
  vec3 N=normalize(normalV+vec3(.0000001));
  if(N.z<0.)N=-N;
  float rim=pow(1.-clamp(N.z,0.,1.),2.1);
  if(kind==1){
    // Frost surface lit from above left. Normals come from the atlas mesh.
    float k=max(dot(N,normalize(vec3(-.5,.82,.44))),0.);
    float l=max(dot(N,normalize(vec3(.79,-.2,.18))),0.);
    c=tint*(.21+.84*k+.47*l)+vec3(.36,.62,.7)*rim;
    c*=.92+clamp(depth,-.28,.31);
    alpha*=.45+.48*rim+.13*k;
  }else if(kind==2){
    vec3 t=normalize(abs(normalV)+.0001);
    float row=.5+.5*sin(dot(local,vec3(.28,.17,.21)));
    c=(tint*(.77+.32*t.y)+vec3(.07*t.x,.12*t.z,.13*t.y))*(.76+.29*row+.48*depth);
    alpha*=.56+.22*t.x+.20*t.y;
  }else if(kind==3){
    vec3 uv=(world-vec3(0.,16.,-7.)+vec3(98.5,134.5,72.5))/vec3(197.,233.,189.);
    if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))discard;
    float v=texture(atlas,uv).r;
    if(v<.02)discard;
    c=vec3(.83,.94,.98)*clamp((v-.26)*1.6,0.,1.);
  }else if(kind==4){
    c=mix(tint,vec3(1.,.95,.66),rim);
    alpha*=.44+.56*rim;
  }else if(kind==5){
    // Cook–Torrance / GGX direct light with two broad studio reflections.
    vec3 V=vec3(0.,0.,1.),L=normalize(vec3(-.62,.83,.55)),H=normalize(L+V);
    float m=info.y,r=info.z;
    float nv=max(.001,N.z),nl=max(.001,dot(N,L)),nh=max(.001,dot(N,H));
    float a=r*r,a2=a*a;
    float D=a2/(PI*pow(nh*nh*(a2-1.)+1.,2.));
    float k=pow(r+1.,2.)/8.;
    float G=nl/(nl*(1.-k)+k)*nv/(nv*(1.-k)+k);
    vec3 F0=mix(vec3(.04),tint,m);
    vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,H),0.),5.);
    vec3 direct=((1.-m)*(1.-F)*tint/PI + F*D*G/(4.*nv*nl))*nl*2.6;
    vec3 R=reflect(-V,N);
    float env=.22+.22*R.y+.61*exp(-pow(abs(R.x-.72)/.23,2.))+.9*exp(-pow(abs(R.x+.6)/.3,2.))+.34*rim;
    float fill=max(dot(N,normalize(vec3(.92,-.12,.4))),0.);
    c=sqrt(max(vec3(.0),direct+.15*tint+.14*tint*fill+F0*max(0.,env)*.85));
  }else if(kind==6){
    vec3 uv=local/10.25+.5;
    vec2 ev=texture(fem,uv).rg*amp;
    float value=channel==0?ev.x:ev.y;
    float k=clamp(sqrt(max(value,0.)/(channel==0?.8:2.)),0.,1.);
    c=vec3(.04+max(0.,k-.45)*1.74,.08+min(.6,k)*.93+.125*k,.1+sin(PI*k)*.43+.11*k);
    if(channel==0&&abs(value-.2)<.008)c=vec3(1.,.95,.81);
    alpha*=.34+.66*smoothstep(.0,.23,k);
  }else if(kind==7){
    alpha*=.16+.84*rim;
  }
  col=vec4(c,alpha);
}`

async function unpack(name){
  const res=await fetch('./data/'+name+'.bin')
  if(!res.ok)throw Error('模型载入失败 '+name)
  const b=await res.arrayBuffer()
  if(new Uint8Array(b)[0]!==31)return b
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

// Surface generators keep the teaching geometry independent of the imported T1.
function surface(rows,cols,f){
  const P=[],N=[],I=[]
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const [p,n]=f(i/rows,j/cols)
    P.push(...p);N.push(...n)
    if(i<rows&&j<cols){
      const a=i*(cols+1)+j,b=a+cols+1
      I.push(a,a+1,b,b,a+1,b+1)
    }
  }
  return {P,N,I}
}
function sleeve(r,R,z,Z,arc=TAU){
  const outline=[[R,z],[R,Z],[r,Z],[r,z],[R,z]],P=[],N=[],I=[]
  const join=t=>{
    const o=P.length/3
    P.push(...t.P);N.push(...t.N)
    for(const i of t.I)I.push(o+i)
  }
  for(let k=0;k<4;k++){
    const [a,b]=outline[k],[c,d]=outline[k+1]
    join(surface(1,48,(v,u)=>{
      const t=(u-.5)*arc,h=b+(d-b)*v,l=a+(c-a)*v
      return [[l*cos(t),l*sin(t),h],[(d-b)*cos(t),(d-b)*sin(t),a-c]]
    }))
  }
  if(arc<TAU)for(const s of [-1,1])join(surface(1,1,(v,u)=>{
    const l=r+(R-r)*u,t=s*arc/2
    return [[l*cos(t),l*sin(t),z+(Z-z)*v],[-s*sin(t),s*cos(t),0]]
  }))
  return {P,N,I}
}
function block(){
  const P=[],N=[],I=[]
  for(let d=0;d<3;d++)for(const a of [-1,1]){
    const p=P.length/3
    for(let i=0;i<4;i++){
      const v=[0,0,0],n=[0,0,0]
      n[d]=a;v[d]=a*.5;v[(d+1)%3]=(i&1)-.5;v[(d+2)%3]=(i>>1)-.5
      P.push(...v);N.push(...n)
    }
    I.push(p,p+1,p+2,p+2,p+1,p+3)
  }
  return {P,N,I}
}
function loop(axis=2){
  const P=[]
  for(let k=0;k<128;k++)for(const a of [k,k+1]){
    const v=[0,0,0]
    v[(axis+1)%3]=cos(a*TAU/128);v[(axis+2)%3]=sin(a*TAU/128)
    P.push(...v)
  }
  return {P,lines:true}
}
function frameArc(){
  const P=[],N=[],I=[],outline=[[7.25,-.33],[7.25,.33],[7.75,.33],[7.75,-.33],[7.25,-.33]]
  for(let i=0;i<4;i++){
    const [a,b]=outline[i],[c,d]=outline[i+1],offset=P.length/3
    const t=surface(1,112,(v,u)=>{
      const theta=rad(20+u*140),r=a+(c-a)*v,y=b+(d-b)*v
      return [[r*cos(theta),y,r*sin(theta)],[(b-d)*cos(theta),c-a,(b-d)*sin(theta)]]
    })
    P.push(...t.P);N.push(...t.N)
    for(const j of t.I)I.push(j+offset)
  }
  for(const deg of [20,160]){
    const h=rad(deg),offset=P.length/3
    const t=surface(1,1,(v,u)=>[[(7.25+.5*v)*cos(h),.66*(u-.5),(7.25+.5*v)*sin(h)],[-sin(h),0,cos(h)]])
    P.push(...t.P);N.push(...t.N)
    for(const j of t.I)I.push(j+offset)
  }
  return {P,N,I}
}
export class Studio{
  async init(canvas,overlay,fem,mfg){
    this.canvas=canvas;this.overlay=overlay
    const gl=this.gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true})
    if(!gl)throw Error('需要 WebGL 2 才能显示三维模型')
    this.fem=fem;this.mfg=mfg
    const program=this.program=gl.createProgram()
    for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const shader=gl.createShader(type)
      gl.shaderSource(shader,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+source)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(program,shader)
    }
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    this.l={}
    for(const k of 'basis tr resizeG center screen scale angle kind cut limit side cut2 limit2 side2 tint info amp atlas fem channel'.split(' '))this.l[k]=gl.getUniformLocation(program,k)
    gl.uniform1i(this.l.atlas,0);gl.uniform1i(this.l.fem,1)
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0,0,0,0);gl.depthFunc(gl.LEQUAL)
    const [brain,t1,tracks]=await Promise.all(['cortex','t1','tracks'].reduce((a,k)=>[...a,unpack(k)],[]))
    const dv=new DataView(brain)
    this.cortex=[]
    let offset=0
    for(let i=0;i<2;i++){
      const n=dv.getUint32(offset,true),q=dv.getUint32(offset+4,true)
      offset+=8
      const P=Float32Array.from(new Int16Array(brain,offset,3*n),v=>v/100);offset+=6*n
      const N=Float32Array.from(new Int8Array(brain,offset,3*n),v=>v/127);offset+=3*n
      offset=(offset+1)&~1
      const I=new Uint16Array(brain,offset,q);offset+=q*2
      this.cortex.push(this.mesh({P,N,I}))
      offset=(offset+3)&~3
    }
    this.tex(0,[197,233,189],gl.R8,gl.RED,gl.UNSIGNED_BYTE,new Uint8Array(t1))
    this.textures={}
    for(const name of ['sector','ring']){
      const mode=fem.modes[name],ev=new Float32Array(mode.E.length*2)
      for(let i=0;i<mode.E.length;i++){ev[2*i]=mode.E[i];ev[2*i+1]=mode.V[i]}
      this.textures[name]=this.tex(1,[fem.n,fem.n,fem.n],gl.RG32F,gl.RG,gl.FLOAT,ev)
    }
    const D=new Int16Array(tracks)
    let start=0
    this.fibers=[]
    for(const q of [760,800,760]){
      const P=new Float32Array(q*57*3),N=new Float32Array(q*57*3),I=new Uint32Array(q*56*2)
      let idx=0
      for(let j=0;j<q;j++){
        for(let t=0;t<57;t++){
          const p=j*57+t
          for(let k=0;k<3;k++)P[p*3+k]=(t?P[(p-1)*3+k]:0)+D[start++]/100
          if(t){I[idx++]=p-1;I[idx++]=p}
        }
        for(let t=0;t<57;t++){
          const i=j*57+t
          for(let k=0;k<3;k++)N[i*3+k]=P[(i+(t<56?1:0))*3+k]-P[(i-(t>0?1:0))*3+k]
        }
      }
      this.fibers.push(this.mesh({P,N,I,lines:true}))
    }
    this.sphere=this.mesh(surface(32,64,(v,u)=>{
      const r=sin(v*PI),p=[r*cos(TAU*u),r*sin(TAU*u),cos(v*PI)]
      return [p,p]
    }))
    this.disk=this.mesh(loop())
    this.arc=this.mesh(frameArc())
    this.block=this.mesh(block())
    this.ax=this.mesh({P:[0,0,-1,0,0,1],lines:true})
    this.rings=[0,1,2].reduce((a,i)=>[...a,this.mesh(loop(i))],[])
    this.sheet=[0,1,2].reduce((a,i)=>[...a,this.mesh(surface(1,1,(v,u)=>{
      const p=[0,0,0];p[(i+1)%3]=2*u-1;p[(i+2)%3]=2*v-1;return [p,[0,0,1]]
    }))],[])
    const scale=10,g=mfg.geometry,r=g.diameter/(2*scale),inner=g.core_d/(2*scale)
    this.electrode={rod:this.mesh(sleeve(0,.99*r,-2.8,7.2)),ring:this.mesh(sleeve(inner,r,-.75,.75)),
      sector:this.mesh(sleeve(inner,r,-.75,.75,rad(120-g.gap_deg))),core:this.mesh(sleeve(0,inner,-2.8,7.2)),
      shaft:this.mesh(sleeve(0,1,-.5,.5)),cap:this.mesh(sleeve(.8,1.48,0,.37))}
    const ticks=[]
    for(let i=20;i<=160;i+=2){
      const t=rad(i)
      for(const r of [7.26,i%10===0?7.69:7.45])ticks.push(r*cos(t),-.34,r*sin(t))
    }
    this.arcMarks=this.mesh({P:ticks,lines:true})
    const grid=[]
    for(let i=0;i<72;i++){
      const t=i*TAU/72
      for(const r of [3.64,i%6===0?4.12:3.87])grid.push(r*cos(t),r*sin(t),0)
    }
    this.ticks=this.mesh({P:grid,lines:true})
  }
  tex(unit,dims,internal,format,type,data){
    const gl=this.gl,t=gl.createTexture()
    gl.activeTexture(gl.TEXTURE0+unit)
    gl.bindTexture(gl.TEXTURE_3D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)
    gl.texImage3D(gl.TEXTURE_3D,0,internal,...dims,0,format,type,data)
    const f=type===gl.FLOAT&&!gl.getExtension('OES_texture_float_linear')?gl.NEAREST:gl.LINEAR
    for(const t of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,t,f)
    for(const t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,t,gl.CLAMP_TO_EDGE)
    return t
  }
  mesh({P,N,I,lines=false}){
    const gl=this.gl,v=gl.createVertexArray(),buffers=[]
    gl.bindVertexArray(v)
    function bind(target,data){
      const b=gl.createBuffer();buffers.push(b)
      gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW)
    }
    for(const [i,data] of [[0,P],[1,N]])if(data){
      bind(gl.ARRAY_BUFFER,data instanceof Float32Array?data:new Float32Array(data))
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)
    }
    const type=I instanceof Uint32Array?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT
    if(I)bind(gl.ELEMENT_ARRAY_BUFFER,Array.isArray(I)?new Uint16Array(I):I)
    const prim=lines?gl.LINES:gl.TRIANGLES
    return {draw:()=>{
      gl.bindVertexArray(v)
      if(I)gl.drawElements(prim,I.length,type,0)
      else gl.drawArrays(prim,0,P.length/3)
    },dispose:()=>{for(const b of buffers)gl.deleteBuffer(b);gl.deleteVertexArray(v)}}
  }
  place(x,y,scale){
    const {gl,l}=this
    this.cx=x;this.cy=y;this.scale=scale
    gl.uniform2f(l.center,x-this.w/2,this.h/2-y);gl.uniform1f(l.scale,scale)
  }
  clip(axis=-1,dist=0,axis2=-1,dist2=0){
    const {gl,l}=this
    gl.uniform1i(l.cut,axis);gl.uniform1i(l.side,axis<0?1:this.ray[axis]<0?-1:1);gl.uniform1f(l.limit,dist)
    gl.uniform1i(l.cut2,axis2);gl.uniform1i(l.side2,axis2<0?1:this.ray[axis2]<0?-1:1);gl.uniform1f(l.limit2,dist2)
  }
  draw(mesh,kind,color,alpha=1,xyz=zero,size=1,ang=0,metal=.46,rough=.36){
    const {gl,l}=this
    gl.uniform3fv(l.tr,xyz);gl.uniform3fv(l.resizeG,typeof size==='number'?[size,size,size]:size)
    gl.uniform1f(l.angle,ang);gl.uniform3fv(l.tint,rgb(color));gl.uniform1i(l.kind,kind)
    gl.uniform3f(l.info,alpha,metal,rough)
    mesh.draw()
  }
  project(p){
    return [this.cx+dot(this.r,p)*this.scale,this.cy-dot(this.u,p)*this.scale]
  }
  annotation(p,name,dir=1){
    if(this.cover)return
    const [x,y]=this.project(p),ctx=this.ctx
    if(x<0||x>this.w||y<0||y>this.h)return
    ctx.font='600 12px "Microsoft YaHei UI",sans-serif'
    const tw=ctx.measureText(name).width
    if(x+dir*(tw+56)>this.w-16||x+dir*(tw+56)<16)dir=-dir
    const h=y<this.h*.22?26:-26
    ctx.strokeStyle='#8cfce5';ctx.fillStyle='#dbfff7';ctx.lineWidth=1
    ctx.beginPath();ctx.arc(x,y,4,0,TAU);ctx.stroke()
    ctx.beginPath();ctx.moveTo(x+4*dir,y);ctx.lineTo(x+28*dir,y+h);ctx.lineTo(x+dir*(tw+44),y+h);ctx.stroke()
    ctx.shadowColor='#051719';ctx.shadowBlur=5
    ctx.textAlign=dir>0?'left':'right';ctx.fillText(name,x+34*dir,y+h-6);ctx.shadowBlur=0
  }
  atlas(s){
    const gl=this.gl,t=s.explode*.01
    const base=[0,16,-7],axis='XYZ'.indexOf(s.axis)
    const slicing=s.mode==='section'
    const second=s.orthogonal?1:-1
    if(slicing)this.clip(axis,s.section*.78+base[axis],second,base[1])
    const selected=s.selected==='cortex'
    if(s.layers.cortex&&!s.avatar){
      gl.enable(gl.DEPTH_TEST);gl.depthMask(true)
      const drawBoth=()=>{
        for(let i=0;i<2;i++){
          this.draw(this.cortex[i],1,'86b5cc',s.opacity/100,plus(base,[(i?1:-1)*44*t,0,0]))
        }
      }
      // Only the nearest surface contributes to the transparent shell.
      gl.colorMask(false,false,false,false);drawBoth()
      gl.colorMask(true,true,true,true);gl.depthMask(false);drawBoth();gl.disable(gl.DEPTH_TEST)
      if(selected)this.annotation(plus(base,[-51-44*t,-4,42]),'半球表面',-1)
    }
    this.clip()
    if(slicing){
      const pos=base.slice();pos[axis]+=.78*s.section
      if(s.orthogonal)this.clip(1,base[1])
      this.draw(this.sheet[axis],3,'ffffff',.9,pos,133)
      if(s.orthogonal){
        this.clip(axis,pos[axis])
        this.draw(this.sheet[1],3,'ffffff',.9,base,133)
      }
      this.clip(axis,pos[axis],second,base[1])
    }
    if(s.layers.fibers||s.avatar){
      // Source-over avoids bright clipping in densely overlapping bundles.
      // Per-sample depth retains the visible front strands of each fascicle.
      gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST)
      for(let i=0;i<3;i++){
        const position=plus(base,[0,(i-1)*39*t,(i-1)*24*t])
        this.draw(this.fibers[i],2,['ffad55','28daed','b6a1ff'][i],s.avatar?.58:slicing?.25:.53,position)
      }
      gl.disable(gl.DEPTH_TEST)
      if(s.selected==='fibers')this.annotation(plus(base,[25,-12,23]),'连接组示意')
    }
    if(s.avatar){
      for(let i=0;i<3;i++)this.draw(this.rings[i],0,'65c3be',.5,zero,[74,91,76])
      for(let j=0;j<2;j++)this.draw(this.ax,0,'ffe3af',.68,[(j?1:-1)*21,0,0],[1,1,69])
    }
    this.clip()
  }
  frame(s){
    const {gl,electrode:e}=this
    const q=s.explode*.01
    gl.enable(gl.DEPTH_TEST);gl.depthMask(true)
    this.draw(this.arc,5,'556d75',1,[0,0,-2.2+q*2])
    this.draw(this.arcMarks,0,'cef3ee',1,[0,0,-2.2+q*2])
    for(const side of [-1,1]){
      this.draw(this.block,5,'344d54',1,[side*7,0,.1+q*2],[1.65,1.56,1.32])
      this.draw(e.shaft,5,'263f4a',1,[side*7,0,-2.4],[.51,.51,4.76])
      this.draw(e.shaft,5,'999f9f',1,[side*7,0,-4.93],[1.1,1.1,.56])
      for(let j=0;j<2;j++)this.draw(e.shaft,5,'989fa0',1,[side*7,j*.82-.41,.78+q*2],[.16,.16,.15])
    }
    this.draw(this.block,5,'273c44',1,[0,.8,-4.93],[14,1.3,.54])
    this.draw(this.block,5,'08796e',1,[0,0,5.27+q*2],[2.52,2,1.02])
    this.draw(e.cap,5,'b7b9ae',1,[0,0,4.34+q])
    this.draw(e.shaft,5,'8b9a9a',1,[0,0,6.7+q*2],[.9,.9,1.2])
    for(let i=0;i<5;i++)this.draw(e.shaft,5,'273438',1,[0,0,6.27+.18*i+q*2],[.93,.93,.067])
    if(s.selected==='frame')this.annotation([-4.95,0,3.54+q*2],'弧形展示架',-1)
    if(s.selected==='cap')this.annotation([.98,0,4.53+q],'展示锁帽')
    gl.disable(gl.DEPTH_TEST)
  }
  local(s,metrics){
    const {gl,l,electrode:e}=this
    const t=s.explode*.01,a=rad(s.angle),frame=s.view==='frame'
    const pos=[-s.offset,0,s.depth],sh=frame?[0,0,s.depth-1.6]:pos
    const axis='XYZ'.indexOf(s.axis),slice=s.mode==='section'&&!frame
    if(frame&&s.layers.frame)this.frame(s)
    if(!frame&&s.layers.roi){
      for(const name of ['STN','IC']){
        const roi=this.fem.regions[name],C=roi.center.slice()
        C[0]+=t*(name==='STN'?2:-2)
        const c=name==='STN'?'36dabe':'ee8768'
        if(!s.avatar)this.draw(this.sphere,7,c,.59,C,roi.radii)
        for(const r of this.rings)this.draw(r,0,c,.68,C,roi.radii)
        if(s.selected==='roi')this.annotation(C,name+' 体模',name==='IC'?-1:1)
      }
    }
    if(!frame&&(s.field!=='vta'||slice)&&s.layers.field){
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_3D,this.textures[s.contact])
      gl.uniform1f(l.amp,s.current/3);gl.uniform1i(l.channel,s.field==='potential'?1:0)
      const c=[0,0,0],sa=slice?axis:2
      c[sa]=slice?s.section*.045:0
      // The texture plane rotates with the source; atlas slicing is independent.
      const sheet=this.sheet[sa]
      if(c[sa]===0)this.draw(sheet,6,'ffffff',.88,pos,5,a)
      else{
        const k=sa+'-'+c[sa]
        if(k!==this.cutKey){
          this.cutSheet?.dispose()
          this.cutSheet=this.mesh(surface(1,1,(v,u)=>{
            const p=c.slice();p[(sa+1)%3]=10*u-5;p[(sa+2)%3]=10*v-5;return [p,[0,0,1]]
          }))
          this.cutKey=k
        }
        this.draw(this.cutSheet,6,'ffffff',.88,pos,1,a)
      }
    }
    if(s.layers.rod){
      gl.enable(gl.DEPTH_TEST);gl.depthMask(true)
      const r=s.diameter/12.7
      this.draw(t>.04?e.core:e.rod,5,'d9e2d9',1,sh,[r,r,1],a,.14,.48)
      this.draw(this.sphere,5,'cbd7d4',1,plus(sh,[0,0,-2.8]),[.629*r,.629*r,.35],a,.17,.42)
      for(const i of [0,1,2,3]){
        const z=(i-1)*(s.pitchGap/10+.73*t)
        for(let j=0;j<(i===1||i===2?3:1);j++){
          const theta=a+j*TAU/3
          const center=plus(sh,rot([(i===1||i===2)?1.16*t:0,0,z],theta))
          const active=i===1&&(s.contact==='ring'||j===0)
          const shape=i===0||i===3?e.ring:e.sector
          this.draw(shape,5,active?'dc9226':'79878c',1,center,[r,r,s.contact_h/15],theta,.93,.27)
          if(active)for(const dz of [-s.contact_h/20,s.contact_h/20])this.draw(this.disk,0,'ffe19b',.87,plus(center,[0,0,dz]),.641*r)
        }
      }
      this.draw(e.shaft,5,'0d665a',1,plus(sh,[0,0,6.52]),[.64,.64,.27])
      gl.disable(gl.DEPTH_TEST)
      if(s.selected==='rod'||s.mode==='part')this.annotation(plus(sh,[.3,0,3.9]),s.mode==='part'?s.angle.toFixed(0)+'° · '+s.depth.toFixed(2):'1 · 3 · 3 · 1')
    }
    if(!frame&&s.layers.field){
      const shell=this.fem.envelope(s)
      if(shell!==this.lastShell){
        this.envelope?.dispose()
        this.envelope=this.mesh(shell);this.lastShell=shell
      }
      this.draw(this.envelope,4,'fa9d39',s.field==='vta'?.6:.26,pos,1,a)
      if(s.selected==='field')this.annotation(plus(pos,[1.6,0,1]),'VTA · '+metrics.volume.toFixed(1)+' mm³')
    }
    if(s.proxy){
      for(const z of [-2.8,-2,0,2,4,6,7.2])this.draw(this.disk,0,'65fae0',.95,plus(sh,[0,0,z]),s.diameter/20)
      for(let i=0;i<12;i++)this.draw(this.ax,0,'65fae0',.64,plus(sh,rot([s.diameter/20,0,2.2],i*TAU/12)),[1,1,5])
      this.draw(this.disk,0,'ffc579',.92,frame?[0,0,4.52]:sh,.8)
    }
    if(s.avatar||s.mode==='part'){
      this.draw(this.ticks,0,'b3e2dc',.8,sh,1,a)
      this.draw(this.disk,0,'66daba',.7,sh,3.65)
      this.draw(this.disk,0,'e6fcf9',.57,sh,.8)
      this.draw(this.ax,0,'8de6d5',.55,plus(sh,[0,0,1.5]),[1,1,6])
      if(!frame&&s.avatar){
        for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
          if(x===0&&y===0)continue
          const on=metrics.lines.has(x+','+y)
          this.draw(this.ax,0,on?'ffe089':'9ac9dc',on?.96:.18,[x,y,0],[1,1,3.4])
        }
        this.gradient(s,pos,a)
      }
    }
  }
  gradient(s,pos,a){
    const m=this.fem.modes[s.contact],n=this.fem.n,o=this.fem.o,h=this.fem.h
    if(this.gradKey!==s.contact){
      this.grad?.dispose()
      const P=[]
      for(let i=4;i<n-2;i+=4)for(let j=4;j<n-2;j+=4){
        const k=i+n*(j+n*o),x=(i-o)*h,y=(j-o)*h
        const dx=m.V[k-1]-m.V[k+1],dy=m.V[k-n]-m.V[k+n]
        const l=hypot(dx,dy)
        if(l<1e-5)continue
        const r=min(.68,.2+Math.sqrt(l)*.56),X=dx/l*r,Y=dy/l*r
        P.push(x,y,0,x+X,y+Y,0)
        for(const side of [-1,1])P.push(x+X,y+Y,0,x+.72*X+side*.15*Y,y+.72*Y-side*.15*X,0)
      }
      this.grad=this.mesh({P,lines:true});this.gradKey=s.contact
    }
    this.draw(this.grad,0,'a0f0e1',.75,pos,1,a)
  }
  render(s,metrics,cover){
    const {gl,l,canvas,overlay}=this
    this.cover=cover
    const w=this.w=canvas.clientWidth,h=this.h=canvas.clientHeight
    if(!w||!h)return
    const dpr=min(2,Math.max(window.devicePixelRatio,cover?1.5:1.15))
    for(const c of [canvas,overlay])if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){
      c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)
    }
    this.ctx=overlay.getContext('2d')
    const ctx=this.ctx;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
    gl.viewport(0,0,canvas.width,canvas.height);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform2f(l.screen,w,h)
    const a=rad(s.yaw),b=rad(s.pitch),roll=rad(s.roll)
    const x=[cos(a),sin(a),0],y=[-sin(a)*sin(b),cos(a)*sin(b),cos(b)]
    this.r=plus(mul(x,cos(roll)),mul(y,sin(roll)));this.u=sub(mul(y,cos(roll)),mul(x,sin(roll)))
    this.ray=[sin(a)*cos(b),-cos(a)*cos(b),sin(b)]
    gl.uniformMatrix3fv(l.basis,false,[this.r[0],this.u[0],this.ray[0],this.r[1],this.u[1],this.ray[1],this.r[2],this.u[2],this.ray[2]])
    this.clip()
    const narrow=w<620&&!cover,tall=w/h<.84&&!cover
    const y0=cover?0:narrow?72:64,h0=cover?h:h-y0-(narrow?136:149)
    const zoom=s.zoom*240/(240-s.z)
    const cx=w/2+s.x*w/100,cy=y0+h0*.5+s.y*h/100
    const exploded=s.explode/100
    if(s.view==='atlas'){
      const only=s.mode==='section'
      const scale=min(w*(only?.91:tall?.93:.68)/183,h0*(tall&&!only?.72:.98)/169)*zoom/(1+exploded*.36)
      this.place(cx-(only||tall?0:w*.125),cy-(tall&&!only?h0*.15:0),scale)
      this.atlas(s)
      if(!only){
        gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT)
        const q=tall?min(w/20,h0*.32/12):min(w*.285/10,h0*.87/12)
        this.place(cx+(tall?0:w*.318),cy+(tall?h0*.37:q*.99),q*zoom/(1+exploded*.24))
        this.local(s,metrics)
      }
    }else{
      const frame=s.view==='frame'
      const scale=min(w*.9/(frame?18:12),h0*.94/(frame?16:13))*zoom/(1+exploded*.25)
      this.place(cx,cy+scale*(frame?.9:1.7),scale);this.local(s,metrics)
    }
    if(!cover){
      const x=w-(narrow?31:50),y=narrow?47:53
      ctx.textAlign='center';ctx.font='10px Consolas'
      for(let i=0;i<3;i++){
        const c=['#ffc0a2','#71e3c7','#89c5fa'][i]
        ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=1.4
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+this.r[i]*19,y-this.u[i]*19);ctx.stroke()
        ctx.fillText('XYZ'[i],x+this.r[i]*26,y-this.u[i]*26+3)
      }
    }
  }
}
