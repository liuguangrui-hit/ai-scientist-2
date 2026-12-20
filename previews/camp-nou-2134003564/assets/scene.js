import * as T from './three.module.js'
import {canvas,kit,crestTexture,tex} from './geometry.js'
import {roof,pitch} from './field.js'
import {exterior} from './exterior.js'
import {bowl} from './bowl.js'
import {vip} from './vip.js'
export function build(){
 const scene=new T.Scene(),stadium=new T.Group();stadium.name='Spotify Camp Nou';scene.add(stadium)
 const crest=crestTexture(),groups={}
 function draw(name,build){
   let g=new T.Group();g.name=name;groups[name]=g;stadium.add(g)
   let k=kit(g,crest),v=build(k);k.finish()
   g.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=!o.material.transparent}})
   return v
 }
 draw('Bowl',bowl);draw('Pitch',pitch);draw('Exterior',exterior);draw('Roof',roof)
 const {seats,model}=draw('VIP',vip)
 const sun=new T.DirectionalLight(0xffebce,3.02);sun.position.set(-65,146,205)
 const skyLight=new T.HemisphereLight(0xcfe3ff,0xb6a69d,1.21)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{near:15,far:450,left:-215,right:215,top:205,bottom:-205});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.035;sun.shadow.bias=-.000013;sun.shadow.radius=2
 scene.add(sun,skyLight)
 const land=new T.Mesh(new T.PlaneGeometry(19000,19000),new T.MeshStandardMaterial({color:0xede9e3,roughness:1}))
 land.rotation.x=-Math.PI/2;land.position.y=-.23;land.receiveShadow=true;scene.add(land)
 const sky=tex(canvas(2048,1024,(c,w,h)=>{
   let g=c.createLinearGradient(0,30,0,540)
   g.addColorStop(0,'#6696b9');g.addColorStop(.74,'#b8d5e5');g.addColorStop(1,'#f1e6d7')
   c.fillStyle=g;c.fillRect(0,0,w,h)
   let seed=24680
   const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
   for(let i=0;i<160;i++){
     let x=rnd()*w,y=260+rnd()*260
     for(let j=0;j<30;j++){
       let u=x+rnd()*190-95,v=y+rnd()*28-14,r=9+rnd()*27
       let a=c.createRadialGradient(u,v,0,u,v,r);a.addColorStop(0,'#fffaf215');a.addColorStop(1,'#fffffa00');c.fillStyle=a;c.fillRect(u-r,v-r,2*r,2*r)
     }
   }
 }))
 sky.mapping=T.EquirectangularReflectionMapping;scene.background=sky
 scene.fog=new T.FogExp2(0xe7dfd7,.0014)
 return {scene,stadium,groups,crest,seats,model,sun,skyLight,land}
}

