import * as T from './three.module.js'
// Static scene relighting stays in the shadow map. This small, depth-only
// horizon pass shades the tight contacts beneath the benches and balconies.
export function makeFinish(renderer){
 const src=new T.WebGLRenderTarget(1,1,{samples:4,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 src.texture.colorSpace=T.SRGBColorSpace
 const size=new T.Vector2()
 const uniform={
   buffer:{value:src.texture},depth:{value:src.depthTexture},invSize:{value:new T.Vector2()},
   proj:{value:new T.Vector2()},near:{value:1},far:{value:4800},amount:{value:1}
 }
 const stage=new T.Scene(),screenCam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const shader=new T.ShaderMaterial({uniforms:uniform,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 vUv;
 uniform sampler2D buffer,depth;
 uniform vec2 invSize,proj;
 uniform float near,far,amount;
 float zd(vec2 q){float d=texture2D(depth,q).r;return near*far/(far-d*(far-near));}
 vec3 point(vec2 q){return vec3((q*2.-1.)*proj,-1.)*zd(q);}
 void main(){
   vec3 p=point(vUv), color=texture2D(buffer,vUv).rgb;
   if(p.z > -1550.){
     vec3 n=normalize(cross(dFdx(p),dFdy(p)));
     float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     float h=(rnd-.5)*2.55;
     vec2 axis=vec2(cos(h),sin(h));
     float span=clamp(1.95/(proj.y*invSize.y*(-p.z)),9.,78.);
     float occ=0.;
     for(int i=0;i<20;i++){
       float t=(float(i)+.8)/20.;
       vec3 d=point(vUv+axis*invSize*(1.65+t*t*span))-p;
       float l=length(d);
       float f=max(dot(n,d)/(l+.0001)-.09,0.);
       occ+=f*(1.-smoothstep(0.,min(7.,.72-p.z*.044),l));
       axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
     }
     color*=max(.36,1.-amount*occ*.118);
   }
   float y=dot(color,vec3(.2126,.7152,.0722));
   color=mix(color,vec3(y),.09);
   color=color*1.036+vec3(.0016,.0014,.0012);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`})
 const q=new T.Mesh(new T.PlaneGeometry(2,2),shader);q.frustumCulled=false;stage.add(q)
 return (scene,cam)=>{
   if(cam.isOrthographicCamera){renderer.render(scene,cam);return}
   renderer.getDrawingBufferSize(size)
   src.setSize(size.x,size.y);uniform.invSize.value.set(1/size.x,1/size.y)
   uniform.proj.value.set(1/cam.projectionMatrix.elements[0],1/cam.projectionMatrix.elements[5])
   uniform.near.value=cam.near;uniform.far.value=cam.far
   renderer.setRenderTarget(src);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(stage,screenCam)
 }
}

