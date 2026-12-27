import {Program, buffer, vao} from './pcb/gl.js';
import {PROJ, COLOR} from './pcb/glsl.js';
import {mm} from './pcb/pack.js';

// Engineering overlays share the board's depth buffer, coordinate frame and clipping plane.
const VS=PROJ+`
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 rgb;
out vec3 P,N,C;
void main(){ P=p;N=n;C=rgb;gl_Position=proj(p);}`;
const FS=COLOR+`
in vec3 P,N,C; out vec4 o;
uniform vec3 V; uniform vec4 ceCut; uniform float wide,ghost;
void main(){
 if(dot(ceCut,vec4(P,1.))>0.)discard;
 vec3 n=normalize(N),v=normalize(V);float fres=p5(1.-abs(dot(n,v)));
 vec3 L=normalize(vec3(-.4,.25,.95));
 float light=.38+.56*max(dot(n,L),0.)+.21*max(0.,dot(n,normalize(vec3(1.,0.,.4))));
 vec3 radiance=lin(C)*(light+.25*fres);
 vec3 refl=reflect(-v,n);
 radiance+=vec3(.56,.66,.72)*pow(max(dot(refl,normalize(vec3(.1,.5,.9))),0.),20.)*.32;
 o=vec4(wide>0.?radiance:enc(radiance),ghost);
}`;
const LAYER_VS=PROJ+`
layout(location=0) in vec2 q; uniform float level; out vec2 uv; out vec3 P;
void main(){ uv=.5+.5*q; P=wpos(uv*vec2(80.,100.),level); gl_Position=proj(P); }`;
const LAYER_FS=COLOR+`
in vec2 uv; in vec3 P; uniform sampler2D image; uniform vec4 ceCut; uniform float indexL,wide,trans;
out vec4 o;
void main(){
 if(dot(ceCut,vec4(P,1.))>0.)discard;
 vec4 rgba=texture(image,uv);
 float mask=indexL==2.?rgba.g:rgba.r;
 if(indexL==0.||indexL==3.)mask=max(mask,rgba.g);
 vec3 tone=indexL==0.?vec3(1.,.61,.27):indexL==1.?vec3(.18,.75,.66):indexL==2.?vec3(.83,.67,.38):vec3(.25,.61,.96);
 vec3 c=mix(vec3(.09,.15,.18),tone,clamp((mask-.5)*2.+.5,0.,1.));
 float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)); if(edge<.002)c=vec3(.55,.74,.72);
 o=vec4(wide>0.?lin(c):c,mix(1.,.22+.55*mask,trans));
}`;

const alu=[.67,.73,.76],edge=[.34,.43,.49],black=[.12,.17,.19],gold=[.83,.52,.24],cyan=[.08,.72,.62],silver=[.84,.87,.85];
class Batch{
 constructor(){this.tris=[]}
 face(a,b,c,d,n,color){ for(const p of [a,b,c,a,c,d]) this.tris.push(...p,...n,...color) }
 box(x,y,z,w,h,d,color){
  if(Math.min(w,h,d)<=0)return;
  const a=x-w/2,b=x+w/2,c=y-h/2,e=y+h/2,f=z-d/2,g=z+d/2;
  this.face([a,c,g],[b,c,g],[b,e,g],[a,e,g],[0,0,1],color);
  this.face([a,c,f],[b,c,f],[b,e,f],[a,e,f],[0,0,-1],color);
  for(const i of [-1,1]){
   const X=x+i*w/2,Y=y+i*h/2;
   this.face([X,c,g],[X,e,g],[X,e,f],[X,c,f],[i,0,0],color);
   this.face([a,Y,g],[b,Y,g],[b,Y,f],[a,Y,f],[0,i,0],color);
  }
 }
 tube(x,y,z0,z1,r,color,axis=2,N=16){
  const p=(a,z,r0=r)=>axis===2?[x+Math.cos(a)*r0,y+Math.sin(a)*r0,z]:[z,x+Math.cos(a)*r0,y+Math.sin(a)*r0];
  for(let i=0;i<N;i++){
   const a=i*Math.PI*2/N,b=(i+1)*Math.PI*2/N,t=(a+b)*.5;
   this.face(p(a,z0),p(a,z1),p(b,z1),p(b,z0),axis===2?[Math.cos(t),Math.sin(t),0]:[0,Math.cos(t),Math.sin(t)],color);
   for(const j of [-1,1]){
    const z=j<0?z0:z1;this.face(p(a,z),p(b,z),p(a,z,0),p(a,z,0),axis===2?[0,0,j]:[j,0,0],color);
   }
  }
 }
}
function build(s,v,m,rig){
 const B=new Batch(),i=v.i,g=i?1:-1,up=s.lid[i]*.45,down=s.shield[i]*.4;
 const box=B.box.bind(B),cyl=B.tube.bind(B);
 const handles=[];
 const add=id=>{
   const j=rig[id],center=j.zero['map']((x,k)=>x+j.axis[k]*j.travel*s[id][i]/100);
   handles.push({id,board:i,center,axis:j.axis,proxy:j.proxy});
   return center;
 };
 if(s.housing){
  const top=14+up, bottom=-7-down;
  add('lid'); add('shield');
  box(0,0,top,88,108,2,alu);box(0,0,bottom,88,108,2,edge);
  for(const x of [-36,36])for(const y of [-46,46]){
   cyl(x,y,0,13,2.4,edge);cyl(x,y,-6,-1.6,2.4,edge);
   for(const z of [top+1.04,bottom-1.04]){
    cyl(x,y,z-.03,z+.03,1.65,black); box(x,y,z,1.7,.35,.16,alu);
   }
  }
  for(const [side,t,k] of [['left',-43,true],['right',43,true],['top',53,false],['bottom',-53,false]]){
   const a=k?-2:-4,b=k?102:84;
   const wall=(a,b,l,h)=>k?box(t,50-(a+b)/2,(l+h)/2,2,b-a,h-l,alu):box((a+b)/2-40,t,(l+h)/2,b-a,2,h-l,alu);
   let q=a;
   for(const c of m.openings.filter(o=>o.side===side).sort((a,b)=>a.center-b.center)){
    let u=c.center-c.width/2,w=u+c.width;wall(q,u,-6,13);wall(u,w,-6,c.z0);wall(u,w,c.z1,13);q=w;
   }
   wall(q,b,-6,13);
  }
  for(const p of m.posts){
   let z=p.z0+up-1,x=p.x-40,y=50-p.y;
   cyl(x,y,z+s.pad,13+up,p.diameter/2,alu);cyl(x,y,z,z+s.pad,p.diameter/2,cyan);
  }
 }
 if(s.cable){
  const [x,y,z]=add('plug'),u=x-8*g;
  box(x,y,z,16,12,7,black);box(x-g*7.3,y,z,1.5,12.05,7.03,edge);
  box(u-2.8*g,y,z,5.6,8.2,2.4,silver);box(u-5.62*g,y,z,.05,7.34,1.75,black);
  box(u-5.66*g,y,z,.05,6.1,.47,gold);
  box(x,y,z+3.55,6.5,1.1,.12,cyan);
  cyl(y,z,x+g*8,x+g*14,2.7,edge,0);cyl(y,z,x+g*14,x+g*22,2,black,0);
  for(let n=0;n<3;n++)cyl(y,z,x+g*(9+n*1.5),x+g*(9.6+n*1.5),2.83,black,0);
  if(s.hdmiBench){
   const [xx,yy,zz]=add('hdmi');
   // Independent mating gauge only, with a through aperture for the Type A plug.
   for(const k of [-1,1]){
    box(g*53,yy,zz+k*3.9,10,18,1.5,edge);box(g*53,yy+k*8.25,zz,10,1.5,6.3,edge);
   }
   box(xx,yy,zz,16,18,8,black);box(xx-g*12,yy,zz,8,13.9,4.45,silver);
   box(xx-g*16.1,yy,zz,.22,12,2.35,black);box(xx-g*16.25,yy,zz,.1,10,.45,gold);
   box(xx,yy,zz+4.05,6.5,1.1,.1,gold);cyl(yy,zz,xx+g*8,xx+g*18,2.9,black,0);
  }
 }
 if(s.jig>0){
  const depth=s.jig*.09,z=-7.6,h=Math.min(3,depth);
  for(const k of [-1,1]){
   box(k*41,0,z-h/2,12,114,h,cyan);box(0,k*51,z-h/2,70,12,h,cyan);
  }
  for(const x of [-36,36])for(const y of [-46,46])if(depth>3)cyl(x,y,z,z+depth-3,2.5,cyan);
  for(let h=.2;h<Math.min(3,depth);h+=.4)for(let s of [-1,1])box(0,s*57.02,z-h,94,.07,.07,edge);
 }
 if(s.mode==='section'&&s.axis!=='Z'){
  const a=s.axis==='X',pos=(s.cut-50)*(a?.8:1);
  const layer=(z,t,c)=>a?box(pos+.002,0,z,.004,100,t,c):box(0,pos+.002,z,80,.004,t,c);
  layer(-.8,1.6,[.49,.51,.37]);
  for(const [z,t] of [[-.0175*s.copper,.035*s.copper],[-.26,.0152],[-1.34,.0152],[-1.6+.0175*s.copper,.035*s.copper]])layer(z,t,gold);
  const p=v.board.p;
  for(let j=0;j<p.viaS.length;j++){
   let x=mm(p.viaP[2*j])-40,y=50-mm(p.viaP[2*j+1]),r=p.meta.via[p.viaS[j]][1]/2;
   if(Math.abs((a?x:y)-pos)>r+.025)continue;
   const section=(d,c)=>a?box(pos,y,-.8,.005,d,1.6,c):box(x,pos,-.8,d,.005,1.6,c);
   section(r*2+.05,gold);section(r*2,black);
  }
 }
 return {handles,tris:new Float32Array(B.tris)};
}
export function mechanical(scene,mfg,rig,s){
 const gl=scene.gl, p=new Program(gl,VS,FS),layer=new Program(gl,LAYER_VS,LAYER_FS);
 const vb=buffer(gl,4,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW);
 const va=vao(gl,[0,1,2]['map'](loc=>({buf:vb,loc,n:3,stride:36,off:loc*12})));
 scene.extra=v=>{
  const b=v.board,u={...scene.common(v),wide:gl.wide};
  if(s.view==='stack'||s.mode==='section'){
    const state=s.view==='stack',g=s.explode/100;
    const levels=state?[0,-.26-15*g,-1.34-30*g,-1.6-45*g]:[-.01,-.26,-1.34,-1.59];
    const layers=[b.art.top,b.art.inner,b.art.inner,b.art.bottom];
    gl.bindVertexArray(gl.quadVAO);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    if(state){gl.depthMask(false);gl.disable(gl.DEPTH_TEST)}
    for(const k of v.V[2]>=0?[3,2,1,0]:[0,1,2,3]){
      if(!s.layers[k]||(!state&&(k===0||k===3)))continue;
      layer.use({...u,level:levels[k],image:layers[k],indexL:k,trans:state&&s.layers.filter(Boolean).length>1?1:0});
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
    gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
    if(state)return;
  }
  const k=[s.housing,s.cable,s.hdmiBench,s.lid[v.i],s.shield[v.i],s.plug[v.i],s.hdmi[v.i],s.jig,s.pad,s.mode,s.cut,s.axis,s.copper].join('|');
  if(v.board.batchKey!==k){b.batchKey=k;b.batch=build(s,v,mfg.boards['AB'[v.i]],rig.boards['AB'[v.i]])}
  const {tris,handles}=b.batch;v.handles=handles;
  if(!tris.length)return;
  const ghost=s.housing&&s.ghost;
  if(ghost){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
  gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,tris,gl.DYNAMIC_DRAW);
  p.use({...u,ghost:ghost?.35:1});gl.drawArrays(gl.TRIANGLES,0,tris.length/9);
  gl.disable(gl.BLEND);
 };
 const board=scene.board.bind(scene),parts=scene.parts.bind(scene);
 scene.board=(v,...args)=>{if(s.view!=='stack')board(v,...args)};
 scene.parts=(v,...args)=>{if(s.view!=='stack')parts(v,...args)};
}

