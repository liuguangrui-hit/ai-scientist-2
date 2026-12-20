import * as T from './three.module.js'
import {canvas} from './geometry.js'
export function pitch({add,mat,tex,box,quad,beam,rand}){
 const turf=canvas(2048,3072,(c,w,h)=>{
   let a=c.createImageData(w,h),p=a.data
   for(let k=0,i=0;i<h;i++)for(let j=0;j<w;j++,k+=4){
     const x=(j-w/2)/w*84,z=(i-h/2)/h*120
     let v=(rand()-.5)*20+Math.sin(x*4+z*.11)*.65+(Math.floor((x+34)/5.6667)%2?7:-3)+(Math.floor((z+52.5)/5.25)%2?6:-2)
     v+=Math.sin(i*.05)*.7+Math.cos(i*.015+j*.04)*1.2+Math.sin(z*.7+x*.6)
     if(Math.abs(x)>35.4||Math.abs(z)>54)v-=19
     p[k]=93+v;p[k+1]=122+v;p[k+2]=47+v*.64;p[k+3]=255
   }
   c.putImageData(a,0,0)
   c.translate(w/2,h/2);c.scale(w/84,h/120)
   c.strokeStyle='rgba(251,249,226,.92)';c.fillStyle=c.strokeStyle;c.lineWidth=.125
   c.strokeRect(-34,-52.5,68,105);c.beginPath();c.moveTo(-34,0);c.lineTo(34,0);c.stroke()
   const arc=(x,y,r,a=0,b=2*Math.PI)=>{c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
   arc(0,0,9.15);arc(0,0,.13)
   for(let e=0;e<2;e++){
     c.rotate(Math.PI);c.strokeRect(-20.16,-52.5,40.32,16.5);c.strokeRect(-9.16,-52.5,18.32,5.5)
     arc(0,-41.5,.14);arc(0,-41.5,9.15,.645,Math.PI-.645)
     arc(-34,-52.5,1,0,Math.PI/2);arc(34,-52.5,1,Math.PI/2,Math.PI)
   }
 })
 const grass=mat(0xffffff,{map:tex(turf),roughness:1,name:'Mowed turf • 105 × 68 m'})
 quad(grass,[-42,0,60],[42,0,60],[42,0,-60],[-42,0,-60])
 const paint=mat(0xf3f1da),dark=mat(0x17212a),flag=mat(0xffbf35),net=mat(0xe7e5d5,{transparent:true,opacity:.65})
 for(const s of [-1,1]){
   const P=(x,y,z)=>[x,y,s*(52.5+z)]
   for(let t of [-1,1]){
     beam(paint,P(t*3.66,0,0),P(t*3.66,2.44,0),.12)
     beam(paint,P(t*3.66,.04,2.05),P(t*3.66,.04,0),.055)
     beam(dark,P(t*3.9,0,2.4),P(t*3.9,2.5,2.4),.04)
     beam(paint,P(34*t,0,0),P(34*t,1.52,0),.038)
     quad(flag,P(34*t,1.52,0),P(34*t+.41,1.45,.12),P(34*t+.4,1.22,.1),P(34*t,1.26,0))
     for(let j=0;j<=14;j++){let z=j/14;beam(net,P(t*3.66,0,2*z),P(t*3.66,2.44,1.7*z),.012)}
   }
   beam(paint,P(-3.66,2.44,0),P(3.66,2.44,0),.12)
   for(let j=0;j<=50;j++){let x=-3.66+j*7.32/50;beam(net,P(x,0,2),P(x,2.44,1.7),.012);beam(net,P(x,2.44,0),P(x,2.44,1.7),.012)}
   for(let j=0;j<18;j++){let y=2.44*j/17,z=2-.3*j/17;beam(net,P(-3.66,y,z),P(3.66,y,z),.014)
     for(let t of [-1,1])beam(net,P(t*3.66,y,z),P(t*3.66,y,0),.012)
     if(j<12)beam(net,P(-3.66,2.44,j*.145),P(3.66,2.44,j*.145),.012)
   }
   for(let j=-5;j<=5;j++){box(dark,P(j*5,.4,4),[4.95,.8,.12]);box(dark,P(j*5,.1,4.2),[4.95,.2,.4])}
 }
}
export function roof({add,ring,mat,tex,box,quad,beam,rand,crest}){
 const steel=mat(0x8c9496,{metalness:.21,roughness:.52,name:'Perimeter compression ring'}),iron=mat(0x454749),edge=mat(0xc6c5bb),light=mat(0xfff9d3,{emissive:0xffeac1,emissiveIntensity:1.5})
 const silk=tex(canvas(256,512,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,w,0)
   for(let [t,v] of [[0,'#709dbb'],[.06,'#a7cadc'],[.35,'#85acc7'],[.8,'#91b9d3'],[1,'#afc1cb']])g.addColorStop(t,v)
   c.fillStyle=g;c.fillRect(0,0,w,h)
   for(let i=0;i<8;i++){let g=c.createLinearGradient(0,i*64,0,(i+1)*64)
     g.addColorStop(0,'#ecfaff24');g.addColorStop(.52,'#ecfaff08');g.addColorStop(1,'#2545662f');c.fillStyle=g;c.fillRect(0,i*64,w,64)
     c.fillStyle='#35455a35';c.fillRect(0,i*64,w,1)}
   c.fillStyle='#f5faff49';c.fillRect(0,0,4,h);c.fillRect(251,0,5,h)
   for(let i=0;i<32000;i++){c.fillStyle=rand()<.5?'#ffffff09':'#202e4209';c.fillRect(rand()*w,rand()*h,3,2)}
 }))
 const skin=mat(0xffffff,{map:silk,roughness:.48,metalness:.035,name:'Tensioned blue membrane'})
 // Corresponding points along tangent, radius and tangent. Constant corner centres keep all ribs radial.
 const N=88
 function node(t,u,h=0,crown=0){
   let a=ring(109,126,72,t),d=(1-u)*37.5
   return [a.x-a.nx*d,43.6+1.85*Math.sin(u*Math.PI)+.65*u+h+crown,a.z-a.nz*d]
 }
 for(let i=0;i<N;i++){
   let a=i/N,b=(i+1)/N,tint=new T.Color().setScalar(.99+rand()*.123)
   for(let j=0;j<8;j++){
     const u=j/8,v=(j+1)/8
     for(let l=0;l<4;l++){
       let s=l/4,t=(l+1)/4
       const p=(f,k)=>node(a+(b-a)*f,k,0,Math.sin(Math.PI*f)*.46)
       quad(skin,p(s,u),p(s,v),p(t,v),p(t,u),tint,[s,u,s,v,t,v,t,u])
     }
     beam(steel,node(a,u,.12),node(a,v,.12),.16,.2)
     beam(iron,node(a,u,-1.27),node(a,v,-1.27),.19,.21)
     beam(steel,node(a,u,j%2?-1.27:-.15),node(a,v,j%2?-.15:-1.27),.13)
     beam(steel,node(a,u,-.19),node(b,u,-.19),.135)
   }
   for(const k of [0,1]){
     beam(edge,node(a,k,.04),node(b,k,.04),.38,.34)
     beam(iron,node(a,k,-.85),node(b,k,-.85),.42,.63)
     beam(steel,node(a,k,-1.28),node(a,k,.09),.25)
   }
   for(let j=0;j<6;j++)beam(light,node((i+(j+.06)/6)/N,0,-1.35),node((i+(j+.94)/6)/N,0,-1.35),.2,.23)
 }
 const display=tex(canvas(1024,320,(c,w,h)=>{
   c.fillStyle='#242a30';c.fillRect(0,0,w,h)
   c.drawImage(crest.image,36,35,234,247);c.fillStyle='#f2daa1';c.textAlign='center';c.font='700 133px Arial';c.fillText('0   –   0',635,175);c.font='40px monospace';c.fillStyle='#eeeeee';c.fillText('00:00',640,259)
   for(let i=0;i<320;i+=4){c.fillStyle='#161c2533';c.fillRect(0,i,w,1)}
 }))
 const screen=mat(0xffffff,{map:display,emissive:0xffffff,emissiveMap:display,emissiveIntensity:.2})
 for(let s of [-1]){
   box(iron,[0,47,90*s],[22,7.1,1.05])
   let p=(x,y)=>[-s*x,y,89.43*s]
   quad(screen,p(-10.7,43.7),p(10.7,43.7),p(10.7,50.3),p(-10.7,50.3))
   for(let i=-2;i<=2;i++)beam(iron,[i*5,44,94*s],[i*5,49.5,90*s],.24)
 }
}

