import * as T from '../vendor/three.module.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {smooth} from './model.js';
const D=Math.PI/180;
const meshVS=`
 varying vec3 vWorld;
 void main(){vec4 world=modelMatrix*vec4(position,1.);vWorld=world.xyz;
 gl_Position=projectionMatrix*viewMatrix*world;}`;
const meshFS=`
 varying vec3 vWorld;
 uniform vec3 tint;
 uniform float tag;
 void main(){
  vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  float a=dot(n,normalize(vec3(-.64,1.2,.76)));
  float light=pow(clamp(a/.78,0.,1.),1.25);
  vec3 c=mix(tint*.685+vec3(.027,.028,.037),tint,light);
  c=mix(c,tint,.12);
  if(tag<1.5)c=tint;
  gl_FragColor=vec4(c,tag/255.);
 }`;
const post=`
 varying vec2 vUv;
 uniform sampler2D tex,depthTex,solid,solidDepth;uniform float blur;
 uniform vec2 pixel;
 uniform float threshold,board,bell;
 uniform int hot;
 const vec3 ink=vec3(.127,.137,.217),paper=vec3(.953,.933,.898);
 float which(sampler2D col,vec2 p){return floor(texture2D(col,p).a*255.+.5);}
 vec3 inked(sampler2D col,sampler2D dep){
  vec4 s=texture2D(col,vUv);float tag=floor(255.*s.a+.5);vec3 c=s.rgb;
  float z=texture2D(dep,vUv).x;
  float edge=0.,light=0.,halo=0.;
  for(int j=0;j<4;j++){
   vec2 dir=vec2(j==0?1.:j==1?-1.:0.,j==2?1.:j==3?-1.:0.)*pixel;
   float d=texture2D(dep,vUv+dir).x;
   float adj=which(col,vUv+dir);
   float slope=max(z-texture2D(dep,vUv-dir).x,0.0);
   if(tag>1.5 && tag<100.)edge=max(edge,smoothstep(threshold*.55,threshold*1.9,d-z-slope));
   if(tag>1.5&&tag<99. && adj<1.5 && d-z>.00068) edge=max(edge,.96);
   if(tag==float(hot) && adj!=tag)light=1.;
   if(hot>0&&tag!=float(hot)){
    if(adj==float(hot))halo=1.;
    else if(which(col,vUv+dir*3.)==float(hot))halo=max(halo,.54);
    else if(which(col,vUv+dir*6.)==float(hot))halo=max(halo,.2);
   }
  }
  c=mix(c,ink,edge*.97);
  if(tag>1.5&&tag<100.) c=mix(c,paper,.54*max(tag==3.?0.:board,tag==4.?0.:bell));
  if(hot>0)c=mix(c,vec3(1.,.56,.085),max(halo*.69,light*.79));
  return c;
 }
 void main(){
  vec3 c=inked(tex,depthTex);
  if(blur>0. && blur<1.)c=mix(inked(solid,solidDepth),c,blur);
  gl_FragColor=vec4(c,1.);
 }`;
const views={fold:[219,238,2.59],out:[260.08,225.59,1.198],open:[260,235,1.185],apart:[261,242,1.138],motor:[183,83,2.82],hover:[258,306,1.277],fly:[301,252,.955],scale:[474,128,1.82]};
const mix=(a,b,k)=>a.map((n,i)=>n+(b[i]-n)*k);
function framing(v){
 const {u,l,q,h,f,s,r}=v;
 const ease=(n,a,b)=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,(n-a)/(b-a)))))/2;
 let w=views.fold;
 for(let [time,a,b,to] of [[u,.02,.8,'out'],[l,0,.5,'open'],[q,.04,.38,'apart'],[q,.50,.64,'motor'],[q,.70,.84,'apart'],[q,.84,1,'out'],[h,.04,.66,'hover'],[f,0,.36,'fly'],[s,0,.5,'scale'],[r,.04,.45,'out'],[r,.6,1,'fold']])
  if(time>a)w=mix(w,views[to],ease(time,a,b));
 return w
}
export function studio(a,canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setClearColor(new T.Color().setRGB(.953,.933,.898),1);
 const scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,1,2101);
 const controls=new OrbitControls(cam,canvas);
 controls.enableDamping=false;controls.minZoom=.33;controls.maxZoom=10;controls.zoomSpeed=.9;
 scene.add(a.root);
 const rt=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
 const clearTarget=rt.clone();clearTarget.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
 const uniforms={solid:{value:clearTarget.texture},solidDepth:{value:clearTarget.depthTexture},blur:{value:0},tex:{value:rt.texture},depthTex:{value:rt.depthTexture},pixel:{value:new T.Vector2},threshold:{value:0},hot:{value:0},board:{value:0},bell:{value:0}};
 const pass=new T.Scene,quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:post,uniforms,depthTest:false,depthWrite:false}));
 quad.frustumCulled=false;pass.add(quad);
 function mark(g,n){g.traverse(o=>{if(o.isMesh)o.userData.tag=n})}
 mark(a.root,2);mark(a.fc,3);mark(a.motors[1].bell,4);mark(a.motors[1].stator,4);mark(a.stage.mat,1);
 a.motors.forEach((m,i)=>mark(m.boom,5+i));
 mark(a.root.getObjectByName('Scale control panel'),9);
 const strokes=[],inks=new Map,shadows=[],shadowPass=new T.Group();scene.add(shadowPass);
 const flat=new T.ShaderMaterial({vertexShader:meshVS,side:T.DoubleSide,fragmentShader:'uniform vec3 shade;void main(){gl_FragColor=vec4(shade,1./255.);}',uniforms:{shade:{value:new T.Color().setRGB(.837,.755,.577)}}});
 const projection=new T.Matrix4().set(1,-.06,0,0, 0,0,0,.045, 0,.17,1,0, 0,0,0,1);
 a.root.traverse(o=>{
  if(!o.isMesh)return;
  let tag=o.userData.tag;
  if(!o.userData.noInk && /Crown|Keel|Nose|Flange|Wall|Airfoil|Boss|Skid|Pivot|Camera tilt.Camera|Flight board|Main casing|Scale base|Scale control panel|Weighing plate|Radio case|Taper spar/.test(o.name))strokes.push(o);
  if(o.userData.noInk)tag=1;
  const m=o.material,key=m.uuid+':'+tag;
  if(!inks.has(key))inks.set(key,new T.ShaderMaterial({uniforms:{tint:{value:m.color.clone().convertLinearToSRGB()},tag:{value:tag}},vertexShader:meshVS,fragmentShader:meshFS,side:m.side}));
  o.material=inks.get(key)
 });
 const contour=new T.LineBasicMaterial({color:new T.Color().setRGB(.22,.226,.317)}),drawn=new Map();
 for(const o of strokes){
  if(!drawn.has(o.geometry))drawn.set(o.geometry,new T.EdgesGeometry(o.geometry,48));
  const line=new T.LineSegments(drawn.get(o.geometry),contour);
  o.material.polygonOffset=true;o.material.polygonOffsetFactor=.45;o.material.polygonOffsetUnits=1;line.renderOrder=1;
  o.add(line)
 }
 const aircraftParts=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
 // Project only the outer solids. Each shadow follows the actual world-space hierarchy.
 a.body.traverse(o=>{
  if(!o.isMesh||!(/Crown|Keel|Camera tilt.Camera|Fairing|Taper spar|Boss|Airfoil|Flange|Rubber|Pivot|Cartridge|Battery.Main casing|Battery.Bottom moulding|Camera tilt.Optics/.test(o.name)))return;
  const plane=new T.Mesh(o.geometry,flat);
  plane.frustumCulled=false;plane.matrixAutoUpdate=false;shadowPass.add(plane);shadows.push([o,plane])
 });
 let w=0,h=0,pr=1;
 function resize(){
  const W=Math.round(canvas.clientWidth),H=Math.round(canvas.clientHeight);
  if(!W||!H||w===W&&h===H)return;
  w=W;h=H;pr=Math.min(2,Math.max(1,1850/w));
  renderer.setSize(Math.round(w*pr),Math.round(h*pr),false);rt.setSize(canvas.width,canvas.height);clearTarget.setSize(canvas.width,canvas.height);
  uniforms.pixel.value.set(1.65/canvas.width,1.65/canvas.height);
 }
 function camera(v,custom){
  resize(); const [x,y,k]=framing(v),ratio=w/h;
  const width=Math.max(518,370*ratio)/k, height=width/ratio;
  const az=50*D,el=36*D,vw=new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  const cx=(259-x)/k,cy=(y-185)/k;
  const aim=new T.Vector3(Math.cos(az),0,-Math.sin(az)).multiplyScalar(cx).addScaledVector(new T.Vector3(-Math.sin(az)*Math.sin(el),Math.cos(el),-Math.cos(az)*Math.sin(el)),cy);
  cam.left=-width/2;cam.right=width/2;cam.top=height/2;cam.bottom=-height/2;
  if(!custom){
   controls.target.copy(aim);cam.position.copy(aim).addScaledVector(vw,990);cam.zoom=1;
  }
  controls.update();cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 function render(v,manual=false){
  camera(v,manual);a.root.updateMatrixWorld(true);
  const blur=manual?0:Math.min(1,v.rate/.62);uniforms.blur.value=blur;
  const showBlades=visible=>a.motors.forEach(m=>m.blades.forEach(b=>b.visible=visible));
  showBlades(blur<1);
  shadowPass.visible=a.stage.mat.parent.visible && cam.position.y>0;
  for(const [o,plane] of shadows){
   plane.visible=aircraftParts(o);plane.matrix.multiplyMatrices(projection,o.matrixWorld);plane.matrixWorldNeedsUpdate=true
  }
  uniforms.threshold.value=(cam.right-cam.left)/cam.zoom/canvas.width*3.4/2100;
  uniforms.board.value=manual?0:v.boardFocus;uniforms.bell.value=manual?0:v.bellFocus;
  const active=v.arms.findIndex(z=>z>.04&&z<.96);
  uniforms.hot.value=manual?0:v.boardFocus>.4?3:v.bellFocus>.4?4:active>=0?5+active:v.lcd?9:0;
  if(blur>0&&blur<1){
   renderer.setRenderTarget(clearTarget);renderer.render(scene,cam);
   showBlades(false);for(const [o,plane] of shadows)plane.visible=aircraftParts(o)
  }
  renderer.setRenderTarget(rt);renderer.render(scene,cam);
  renderer.setRenderTarget(null);renderer.render(pass,cam)
 }
 return {render,controls,cam,renderer,resize,paint(hex){
  const tint=new T.Color(hex).convertLinearToSRGB();
  a.stage.mat.material.uniforms.tint.value.copy(tint);flat.uniforms.shade.value.copy(tint).multiplyScalar(.84)
 }}
}

