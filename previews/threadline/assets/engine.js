export function world(T,OrbitControls,el,raw,model,get,isSmall){
const scene=new T.Scene(),clock={value:0},audit=location.search.includes('audit')
const renderer=new T.WebGLRenderer({canvas:el('stage'),antialias:true,powerPreference:'high-performance',alpha:true})
renderer.setPixelRatio(Math.min(isSmall?1.45:1.65,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const cam=new T.PerspectiveCamera(39.47,1,.13,660),v=(x,y,z)=>new T.Vector3(x,z,-y),ctl=new OrbitControls(cam,renderer.domElement)
ctl.maxPolarAngle=Math.PI*.49;ctl.maxDistance=290;ctl.minDistance=1.8;ctl.enableDamping=true;ctl.dampingFactor=.097;ctl.zoomSpeed=.83;ctl.screenSpacePanning=false
scene.background=null
const sun=new T.DirectionalLight(0xfff7ed,2.8);sun.position.copy(v(-54,-72,95));scene.add(sun,sun.target)
sun.shadow.mapSize.setScalar(Math.min(renderer.capabilities.maxTextureSize,isSmall?2048:4096))
Object.assign(sun.shadow.camera,{left:-71,right:71,top:63,bottom:-63,near:30,far:230})
sun.shadow.normalBias=.019;sun.shadow.bias=-.000096;sun.shadow.radius=3.65;sun.castShadow=true
const hemi=new T.HemisphereLight(0xeaf0ff,0xe5d9cb,1.04);scene.add(hemi)
const floor=new T.Mesh(new T.PlaneGeometry(1500,1500),new T.ShadowMaterial({opacity:.26,color:0x4d4650}));floor.rotation.x=-Math.PI/2;floor.position.y=-.78;floor.receiveShadow=true;scene.add(floor)
// Accumulate the silhouettes of objects near the ground for short-range ambient contact.
const contact=(()=>{
 const mask=document.createElement('canvas'),soft=document.createElement('canvas')
 soft.width=soft.height=mask.width=mask.height=1536
 const ctx=mask.getContext('2d'),out=soft.getContext('2d')
 ctx.setTransform(15,0,0,15,768,768)
 for(const mesh of model.meshes){
  if(mesh.name.startsWith('Tram')||mesh.name.startsWith('01 City grid'))continue
  for(const part of mesh.primitives){
   const p=get(part.attributes.POSITION),idx=get(part.indices)
   for(let j=0;j<idx.length;j+=3){
    let a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3
    if(Math.min(p[a+1],p[b+1],p[c+1])>1.25||Math.max(p[a+1],p[b+1],p[c+1])<.06)continue
    ctx.beginPath();ctx.moveTo(p[a],p[a+2]);ctx.lineTo(p[b],p[b+2]);ctx.lineTo(p[c],p[c+2]);ctx.closePath();ctx.fill()
   }
  }
 }
 out.fillStyle='white';out.fillRect(0,0,1536,1536)
 for(const [r,op] of [[14,.31],[4,.35],[1.2,.28]]){out.globalAlpha=op;out.filter='blur('+r+'px)';out.drawImage(mask,0,0)}
 const map=new T.CanvasTexture(soft);map.flipY=false;return map
})()
// Directional area-light approximation. Compensate for the receiver plane's slope.
const shadow=T.ShaderChunk.shadowmap_pars_fragment,startPCF=shadow.indexOf('vec2 texelSize',shadow.indexOf('float getShadow(')),endPCF=shadow.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',startPCF)
if(!isSmall&&startPCF>0&&endPCF>0)T.ShaderChunk.shadowmap_pars_fragment=shadow.slice(0,startPCF)+`
 vec3 sx=dFdx(shadowCoord.xyz),sy=dFdy(shadowCoord.xyz);
 float det=sx.x*sy.y-sx.y*sy.x;
 vec2 slope=vec2(sy.y*sx.z-sx.y*sy.z,sx.x*sy.z-sy.x*sx.z)/(sign(det)*max(abs(det),1e-12)+1e-15);
 slope=clamp(slope,vec2(-2.0),vec2(2.0));
 float radius=1.65;
 float phase=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 direction=vec2(cos(phase),sin(phase));
 mat2 rot=mat2(-.737369,.67549,-.67549,-.737369);
 float blockDist=0.,hits=0.;
 for(int i=0;i<7;i++){
  direction=rot*direction;vec2 d=direction*(float(i)+.2)*1.35/shadowMapSize;
  float gap=shadowCoord.z+dot(slope,d)-unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+d));
  if(gap>.00012){blockDist+=gap;hits+=1.;}
 }
 radius+=min(13.,blockDist/max(1.,hits)*204.);
 shadow=0.;
 for(int i=0;i<22;i++){
   direction=rot*direction;vec2 d=direction*sqrt((float(i)+.5)/22.)*radius/shadowMapSize;
   shadow+=texture2DCompare(shadowMap,shadowCoord.xy+d,shadowCoord.z+dot(slope,d)-.000065);
 }
 shadow/=22.;
`+shadow.slice(endPCF)
const mats=model.materials.map(m=>{
const k=m.name,p=m.pbrMetallicRoughness, clear=k==='clear'
const mt=new T.MeshStandardMaterial({flatShading:true,vertexColors:true,side:T.DoubleSide,name:k,metalness:p.metallicFactor,roughness:p.roughnessFactor,transparent:clear,opacity:p.baseColorFactor[3],depthWrite:!clear})
if(k==='lit')mt.emissive.setRGB(.55,.36,.132)
if(clear){mt.opacity=.19;mt.forceSinglePass=true;mt.emissive.setRGB(.11,.14,.16)}
const noise={road:[7,.21],grass:[13,.29],tile:[4.3,.11],pave:[7,.049],stone:[8,.018]}[k]
mt.customProgramCacheKey=()=>k
mt.onBeforeCompile=sh=>{
sh.uniforms.uTime=clock
sh.uniforms.contactTex={value:contact}
sh.fragmentShader='uniform sampler2D contactTex;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','if(wp.y<.55)outgoingLight*=mix(texture2D(contactTex,wp.xz/102.4+.5).r,1.,smoothstep(.04,.55,wp.y));\n#include <opaque_fragment>')
sh.vertexShader='varying vec3 wp;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nwp = (modelMatrix * vec4(position,1.)).xyz;')
sh.fragmentShader='uniform float uTime; varying vec3 wp;\nfloat hashTL(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}\nfloat grain(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hashTL(q),hashTL(q+vec2(1,0)),f.x),mix(hashTL(q+vec2(0,1)),hashTL(q+vec2(1,1)),f.x),f.y);}\n'+sh.fragmentShader
if(noise)sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n vec2 u=(wp.xz+wp.y*.27)*'+noise[0].toFixed(2)+'; diffuseColor.rgb*=1.+(grain(u)+grain(u*3.7)+.6*grain(u*.1)-1.3)*'+noise[1].toFixed(3)+';')
if(k==='water')sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n vec2 wv=wp.xz*vec2(3.2,6.2); float g=grain(wv+uTime*.66)+.5*grain(wv.yx*2.1-uTime*.47);normal=normalize(normal+vec3(.19*(g-.77),.1*sin(g*9.),0.)); diffuseColor.rgb+=vec3(.12,.157,.19)*smoothstep(.6,1.4,g);')
if(clear||k==='glass'||k==='water')sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=vec3(.27,.32,.35)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);\n#include <opaque_fragment>')
}
return mt})
let count=0
const nodes=model.nodes.map(o=>{
 const g=new T.Group();g.name=o.name
 if(o.mesh!=null)for(const p of model.meshes[o.mesh].primitives){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(get(p.attributes.POSITION),3))
  geo.setAttribute('color',new T.BufferAttribute(get(p.attributes.COLOR_0),4,true))
  geo.setIndex(new T.BufferAttribute(get(p.indices),1));count+=geo.index.count/3
  geo.computeVertexNormals()
  const m=new T.Mesh(geo,mats[p.material]);m.castShadow=m.material.name!=='clear';m.receiveShadow=true;g.add(m)
 }
 return g})
model.nodes.forEach((o,i)=>o.children?.forEach(j=>nodes[i].add(nodes[j])))
model.scenes[0].nodes.forEach(i=>scene.add(nodes[i]))
const ani=model.animations?.[0],tracks=ani?.channels.map(c=>{const s=ani.samplers[c.sampler];return {g:nodes[c.target.node],a:get(s.output),q:c.target.path==='rotation'}})||[]
const qq=new T.Quaternion(),vv=new T.Vector3()
function update(t){
 clock.value=t;const s=(t%64)*15,j=Math.floor(s),f=s-j
 for(const m of tracks){
  if(m.q)m.g.quaternion.fromArray(m.a,4*j).slerp(qq.fromArray(m.a,4*j+4),f)
  else m.g.position.fromArray(m.a,3*j).lerp(vv.fromArray(m.a,3*j+3),f)
 }
}
const views=[
 [[73,-102,52],[6.1,-10,0],39.45],
 [[24,-46,17.5],[9.1,-20.75,.7],38],
 [[-18,-33,11.1],[-33,-13.5,1.35],41],
 [[-20,-2.15,14.4],[20,-.2,10.2],39],
 [[51.9,-23.5,18.5],[34.15,2.05,9.9],36],
 [[48.3,-54,17.7],[33.6,-32.8,5.3],37],
 [[0,-1.03,157],[0,-1,0],36.6],
 [[60.295,-84.472,43],[9.607,-14.89,0],39.47],
 [[-38,-32,9],[-34,-11,2.3],35],
 [[32,-38,13],[10.3,-21.2,.9],33],
 [[-62,91,55],[0,0,1],40],
 [[41,-25,15],[28,1,10.6],32]]
const keys=[
 [0,61,-86,43.8,9.6,-14.9,0],[1.5,52,-75,37,10,-15,0],[3,33,-55,24.5,10,-18,0],
 [4.5,19.2,-41.4,14.8,10.3,-20.3,.7],[5.45,12,-36.7,12.4,7,-19,.6],
 [6.06,-2,-30,9.7,-9,-16.7,2.1],[6.65,-13,-30,9.35,-26,-13,2.1],
 [7.6,-24.8,-26.2,8.54,-34,-12,1.57],[8.7,-32.4,-20.75,9.25,-34.4,-9.6,2.4],
 [9.7,-37,-12.5,10.9,-29,-3,5.32],[10.55,-35.6,-5.8,14.7,-16,.24,9.9],
 [11.6,-26,-2.8,14.44,-5.7,.54,10.23],[12.6,-11,-3.72,14.26,15,1.25,9.9],
 [13.6,5.5,-6.18,14.62,28,1.37,10.22],[14.48,19,-6.9,14.72,33.3,1.9,10.75],
 [15.51,32.9,-10.9,14.45,34.6,2,10.68],[16.64,43.6,-11.84,14.1,35.1,2,10.53],
 [17.5,51.2,-22.6,18.5,31.41,1.4,8.06],[18.5,65,-42,27.3,23.74,-6.9,4.77],
 [19.45,72,-65,38.4,15.33,-11.32,2.1],[20.8,70,-87.7,45.2,10,-14.7,0],[22,67.6,-96.9,48.6,9.6,-14.9,0]]
function guide(t){
 let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++
 const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)]
 const dt=c[0]-b[0],s=Math.max(0,Math.min(1,(t-b[0])/dt)),h=s*s*(3-2*s)
 const q=b.map((x,j)=>x*(1-h)+c[j]*h+(c[j]-a[j])/(c[0]-a[0])*dt*s*(s-1)**2+(d[j]-b[j])/(d[0]-b[0])*dt*s*s*(s-1))
 cam.position.copy(v(q[1],q[2],q[3]));ctl.target.copy(v(q[4],q[5],q[6]));cam.fov=2*Math.atan(Math.tan(39.45*Math.PI/360)*Math.max(1,1.68/cam.aspect))*180/Math.PI;cam.updateProjectionMatrix()
}

return {scene,renderer,cam,ctl,v,views,nodes,mats,tracks,update,guide,sun,hemi,count,floor}
}
