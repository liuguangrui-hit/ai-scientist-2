// East corner atrium and pedestrian podium. Metres, Y up.
import * as T from './three.module.js';
export function exterior({add,box,beam,quad,ring,mat,rand,tex}) {
  const PI=Math.PI,S=69*PI/2,L=364+4*S,gate=37+S/2;
  const stone=mat(0xffffff,{roughness:.85}),steel=mat(0xffffff,{metalness:.24,roughness:.46});
  const glass=mat(0xb7ccda,{transparent:true,opacity:.19,roughness:.22,depthWrite:false});
  const lobby=mat(0xffffff,{emissive:0x563b21,roughness:.85});
  const concrete=0xddd3c4,grey=0xb7aea1,soot=0x655e59,aluminium=0xb3b4b1;
  const white=mat(0xfffbf4,{emissive:0xb9b3a9,roughness:.32});
  const fac=(s)=>ring(106,123,69,s/L-Math.floor(s/L));
  const at=(s,d,y)=>{const p=fac(s);return [p.x+d*p.nx,y,p.z+d*p.nz];};
  const block=(m,s,d,y,w,h,t,c)=>box(m,at(s,d,y),[w,h,t],fac(s).angle,c);
  const post=(s,d,b,t,r,c=concrete)=>block(stone,s,d,(b+t)/2,r,t-b,r,c);
  function slab(a,b,inset,out,y,h,face=concrete,top=grey){
    const p=at(a,inset,y),q=at(b,inset,y),r=at(b,out,y),s=at(a,out,y);
    const lo=([x,v,z])=>[x,v-h,z], A=lo(p),B=lo(q),C=lo(r),D=lo(s);
    quad(stone,p,s,r,q,top);quad(stone,A,B,C,D,0x9d948b);
    quad(stone,D,C,r,s,face);quad(stone,B,A,p,q,grey);
    quad(stone,A,D,s,p,grey);quad(stone,C,B,q,r,grey);
  }
  const wall=(m,a,b,d,lo,hi,c)=>quad(m,at(a,d,lo),at(b,d,lo),at(b,d,hi),at(a,d,hi),c);
  // Upper aperture opening directly into the bowl and recessed lobbies below.
  const n=224,step=L/n,start=gate-3*step,left=start,right=gate+3*step;
  for(let i=0;i<n;i++){
    const a=start+i*step,b=a+step,s=(a+b)/2;
    const portal=i<6,wing=i>=n-3,stair=i>=6&&i<10,open=portal||stair;
    const lift=Math.abs(s-L*.25)<22||Math.abs(s-L*.75)<22;
    const d=open?-8:wing?-.5:lift?-3:-2.65;
    const setback=open?-8:wing?-.5:-5.5;
    const lower=11.7,upper=22.35;
    for(const [bottom,top] of [[4,lower],[lower,17.15],[17.15,upper],[upper,29.5],[29.5,37]]){
      if(bottom>=upper&&portal)continue;
      const front=bottom===4?setback:d;
      const warm=bottom<upper&&(wing||open||bottom===4);
      const back=front-(open?3.8:4.7);
      const c=warm?[0xe4be92,0xeecfa8,0xd8b692,0xedd2ae][i%4]:[0x595758,0x4c4a49,0x4d4a48,0x454345][i%4];
      wall(warm?lobby:stone,a,b,back,bottom,top,c);
      wall(stone,a,b,back+.08,top-.78,top,warm?0xb08c6b:0x383839);
      if(bottom<upper||!stair){
        wall(glass,a,b,front,bottom,top,0xffffff);
        block(steel,a,front,(bottom+top)*.5,.098,top-bottom,.135,warm?0x71655c:aluminium);
        if(bottom===4){
          block(steel,s,front,5.58,.084,3.16,.14,0x6b5d54);
          block(steel,s,front,7.15,step*(1+front/69)+.11,.1,.145,0x766760);
        }
        if(open||wing){
          beam(steel,at(a,front,top-.49),at(b,front,top-.49),.085,.075,soot);
          if(bottom<upper&&i%2===0)block(white,s,front-1.7,top-.7,1.65,.058,.3,null);
        }
      }
    }
    slab(a,b,-11.5,open?-2.4:lift?4:1.6,lower-(open?.04:0),.59);
    slab(a,b,-11.5,open?-7.5:wing?-.45:-1.6,17.15,.46,grey,grey);
    slab(a,b,-12,open?-2.45:wing?-.3:1.4,upper-(open?.04:0),.58);
    if(!portal){
      slab(a,b,-11.4,stair?-3.5:lift?2:0,29.5,.62,grey,grey);
      slab(a,b,-11.7,2,37,.8,concrete,grey);
      wall(stone,a,b,.75,37,38.9,0xe5dbc9);
      beam(steel,at(a,.78,38.93),at(b,.78,38.93),.16,.17,grey);
    }
    if(i%2===0&&!portal){
      block(steel,a,.9,38.03,.78,2.1,.72,0x665e56);
      for(const k of [-1,1])beam(steel,at(a,.9,39),at(a+k*step,1.45,43.09),.37,.46,0x766f67);
    }
    if(i%2===0){
      post(a,open?-7.5:-1.8,4,portal?upper:37,.73);
      if(!open&&!wing)post(a,.48,4,lower,.62);
    }
    if(lift){
      block(stone,s,1,23.9,step+.04,26,1.2,0x9d978f);
      for(const y of [13.2,18.9,24.6,30.3]){
        block(steel,s,1.8,y+1.95,step+.025,3.75,.35,0x47505a);
        block(steel,a,2.06,y+1.95,.13,3.82,.16,0x928f88);
        block(stone,s,2.1,y-.11,step+.05,.38,.54,0xbdb6ae);
      }
    }
    if(wing||open||lift)continue;
    // Two-tone ceramic fins. Shortened blades frame the secondary entrance.
    for(let j=0;j<3;j++){
      const ss=a+(j+.5)*step/3,idx=i*3+j,phase=idx%25,red=phase<11;
      const ruby=idx%2?0xb12b36:0xa12230,navy=idx%2?0x1e3868:0x223f73;
      let foot=lower,mid=22.5+Math.sin(idx*.19)*2+((idx%5)-2)*1.15;
      const fan=Math.abs((ss>L/2?ss-L:ss)-46);
      if(fan<10.8)foot=lower+3.3+9*(1-fan/10.8);
      function fin(lo,hi,col){
        if(hi<=lo)return;
        block(steel,ss,.12,(lo+hi)*.5,.36,hi-lo,1.64,col);
        block(steel,ss,.976,(lo+hi)*.5,.21,hi-lo,.065,col===ruby?0xdf4752:0x365787);
      }
      if(phase<3||phase>21||phase>=9&&phase<14){
        fin(foot,mid,red?navy:ruby);fin(Math.max(foot,mid),36.63,red?ruby:navy);
      }else fin(foot,36.63,red?ruby:navy);
    }
  }
  for(const [s,k] of [[left,-1],[right,1]]){
    for(const y of [4,11.7,17.15]){
      let hi=y===4?11.7:y===11.7?17.15:22.35;
      quad(glass,at(s,-8,y),at(s,-.4,y),at(s,-.4,hi),at(s,-8,hi));
      for(let d=-8;d<0;d+=2)post(s,d,y,hi,.12,aluminium);
      beam(stone,at(s,-8,hi-.25),at(s,-.3,hi-.25),.55,.55,concrete);
    }
    post(s,-.35,4,37,.62);
    quad(stone,at(s,-17,22.25),at(s,-.4,22.25),at(s,-.4,38.9),at(s,-17,23.05),grey);
    beam(stone,at(s,-17,23.05),at(s,-.4,38.9),.45,.63,concrete);
    wall(stone,s,s+k*.25,-.5,22.3,37,grey);
  }
  for(const t of [-1,1])for(const k of [-1,1])block(stone,t*L*.25+21*k,2,23.8,3.5,26,3.5,0xb5afa6);
  // The landings follow a tangent of the curved elevation. Separate flights,
  // risers, stringers, intermediate landings and continuous balustrades.
  const root=at(gate,0,0),g=PI*.25;
  function entry(x,y,z){return [root[0]+(x+z)*Math.SQRT1_2,y,root[2]+(z-x)*Math.SQRT1_2];}
  const elem=(m,c,x,y,z,w,h,d)=>box(m,entry(x,y,z),[w,h,d],g,c);
  for(const y of [11.7,22.35]){
    const lip=y===11.7?18.5:13.5;
    elem(stone,concrete,6.6,y-.31,-4.78,34.2,.62,9.34);
    elem(stone,concrete,(lip-10.5)/2,y-.31,1.42,lip+10.5,.62,3.06);
    elem(stone,concrete,(lip+2.5)/2,y-.31,4.56,lip-2.5,.62,3.22);
    if(y===11.7)elem(stone,concrete,21.85,y-.31,1.945,6.7,.62,4.11);
    else elem(stone,concrete,22.72,y-.31,2.345,2.24,.62,4.91);
    for(const [x0,x1,z] of [[-10.5,2.5,2.89],[2.5,lip,6.08]]){
      quad(glass,entry(x0,y,z),entry(x1,y,z),entry(x1,y+1.05,z),entry(x0,y+1.05,z));
      beam(steel,entry(x0,y+1.05,z),entry(x1,y+1.05,z),.067,.068,aluminium);
      for(let x=x0;x<x1+.01;x+=2)elem(steel,aluminium,x,y+.52,z,.06,1.04,.06);
    }
  }
  for(const x of [-8,1.3,10,18]){
    elem(stone,0xd8caba,x,13.1,-4.9,.63,18.2,.63);
    if(x>=10)elem(stone,0xc5baae,x,20.35,x>13?-1:.9,.71,32.7,.71);
  }
  elem(stone,concrete,20.87,16.77,-4.41,5.06,.54,8.6);
  elem(stone,grey,17.8,14.28,-1.7,.45,5.4,2.6);
  function stairs(x0,z0,y0,x1,z1,y1,width,n,rails=2){
    const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),dy=y1-y0;
    const r=g+Math.atan2(dx,dz),p=(t,w,h)=>entry(x0+dx*t+dz*w/l,y0+dy*t+h,z0+dz*t-dx*w/l);
    for(let i=0;i<n;i++){
      const t=(i+.5)/n;
      box(stone,p(t,0,-.13),[width,.26+dy/n,l/n+.022],r,0xe2d5c2);
    }
    for(const side of [-1,1])beam(stone,p(0,side*width*.44,-.28),p(1,side*width*.44,-.28),.29,.36,grey);
    for(let j=0;j<rails;j++){
      const side=(j/(rails-1)-.5)*(width-.32);
      for(const h of [.6,1.15])beam(steel,p(0,side,h),p(1,side,h),.069,.07,aluminium);
      const posts=Math.ceil(l/2.5);
      for(let k=0;k<=posts;k++)beam(steel,p(k/posts,side,0),p(k/posts,side,1.15),.064,.063,aluminium);
    }
  }
  stairs(22,23,4,22,14.8,7.85,6.4,21,4);
  elem(stone,concrete,22,7.62,13.4,6.4,.46,2.8);
  stairs(22,12,7.85,22,4,11.7,6.4,21,4);
  stairs(21.6,1.17,11.7,15.9,1.17,14.37,2.34,14);
  elem(stone,concrete,14.7,14.145,2.4,2.4,.45,4.8);
  stairs(15.9,3.63,14.37,21.6,3.63,17.04,2.34,14);
  elem(stone,concrete,22.72,16.815,2.345,2.24,.45,4.91);
  stairs(21.6,1.17,17.04,15.9,1.17,19.695,2.34,14);
  elem(stone,concrete,14.7,19.47,2.4,2.4,.45,4.8);
  stairs(15.9,3.63,19.695,21.6,3.63,22.35,2.34,14);
  // Thin metal backing rails and the three-dimensional south sign.
  for(const y of [22,27])box(steel,[0,y,124.35],[54,.22,.27],0,soot);
  const dark=mat(0x20252b,{roughness:.5}),paths=[];
  function disc(cx,cy,r){
    let s=new T.Shape();s.absarc(cx,cy,r,0,PI*2,false);return s;
  }
  function mark(shapes,material,name,z,depth){
    const mesh=new T.Mesh(new T.ExtrudeGeometry(shapes,{depth,curveSegments:18,bevelEnabled:true,bevelSize:.038,bevelThickness:.035,bevelSegments:2}),material);
    mesh.position.set(-28.2,20.6,z);mesh.name=name;add(mesh);
  }
  paths.push(disc(5.8,3.95,5.8));
  const waves=[];
  for(let j=0;j<3;j++){
    const s=new T.Shape(),x=1.88+j*.55,y=5.3-j*1.52,w=7.84-j*1.1,h=.96-j*.111;
    s.moveTo(x,y);s.bezierCurveTo(x+w*.25,y+.98,x+w*.7,y+.83,x+w,y-.5);
    s.quadraticCurveTo(x+w+h*.93,y-.38+h*.59,x+w,y-.5+h);
    s.bezierCurveTo(x+w*.67,y+.83+h,x+w*.23,y+.98+h,x,y+h);
    s.quadraticCurveTo(x-.91*h,y+h*.51,x,y);waves.push(s);
  }
  mark(waves,dark,'South | Sound waves',125.46,.1);
  // Hand-drawn letter outlines with through holes in the bowls.
  function poly(points){
    const s=new T.Shape();s.moveTo(...points[0]);for(const p of points.slice(1))s.lineTo(...p);s.closePath();paths.push(s);
  }
  let s=new T.Shape();s.moveTo(21.3,7.33);s.bezierCurveTo(19,9.55,14,9.35,14,6.18);
  s.bezierCurveTo(14,2.85,19.49,4.24,19.49,2.26);s.bezierCurveTo(19.49,1.15,16.63,.96,14.55,2.88);
  s.lineTo(13.38,1.56);s.bezierCurveTo(16,-.91,21.42,-.9,21.42,2.57);
  s.bezierCurveTo(21.42,5.94,15.93,4.7,15.93,6.43);s.bezierCurveTo(15.93,7.6,18.22,7.76,20.18,6);
  s.lineTo(21.3,7.33);paths.push(s);
  for(const x of [25.65,33.03]){
    const bowl=disc(x,3.25,3.36);bowl.holes.push(disc(x,3.25,1.835));paths.push(bowl);
  }
  poly([[22.12,-2.36],[23.82,-2.36],[23.82,6.48],[22.12,6.48]]);
  poly([[36.72,4.97],[36.72,6.48],[37.55,6.48],[37.55,8.14],[39.27,8.14],[39.27,6.48],[41.04,6.48],[41.04,4.97],[39.27,4.97],[39.27,1.77],[39.65,1.48],[40.98,1.55],[40.98,.21],[40.06,-.04],[38.59,.05],[37.89,.59],[37.55,1.37],[37.55,4.97]]);
  paths.push(disc(42.91,8.14,1));
  poly([[42.09,0],[43.76,0],[43.76,6.48],[42.09,6.48]]);
  poly([[44.62,4.97],[44.62,6.48],[45.43,6.48],[45.43,7.03],[45.61,7.98],[46.47,8.73],[47.91,8.91],[49.21,8.64],[49.21,7.24],[48.11,7.4],[47.4,7.24],[47.14,6.48],[48.74,6.48],[48.74,4.97],[47.14,4.97],[47.14,0],[45.43,0],[45.43,4.97]]);
  poly([[48.99,6.48],[50.88,6.48],[52.7,2.02],[54.45,6.48],[56.32,6.48],[53.29,-.91],[52.42,-2.08],[51.38,-2.46],[50.11,-2.43],[49.29,-2.11],[49.9,-.74],[50.97,-.96],[51.63,-.57],[51.86,-.02]]);
  mark(paths,white,'South | Spotify relief',124.67,.77);
  // Perimeter apron with varied precast slabs, soft grain and expansion joints.
  const paving=mat(0xe5dbcd);paving.name='Podium | limestone';
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=512;c.height=512;
    const paint=c.getContext('2d'),px=paint.createImageData(512,512);
    for(let y=0;y<512;y++)for(let x=0;x<512;x++){
      const f=(x>>6)+8*(y>>6),j=(y*512+x)*4;
      const v=239+Math.sin(17*f)*5+rand()*11-(x%64===0||y%64===0?16:0);
      px.data[j]=px.data[j+1]=px.data[j+2]=v;px.data[j+3]=255;
    }
    paint.putImageData(px,0,0);
    const m=tex(c);m.wrapS=m.wrapT=T.RepeatWrapping;paving.map=m;
  }
  const street=(t,d,h)=>{const r=ring(134,151,34,t);return [r.x+r.nx*d,h,r.z+r.nz*d]};
  for(let i=0;i<256;i++){
    const a=i/256,b=(i+1)/256;
    const panel=[at(a*L,-15,4),street(a,0,4),street(b,0,4),at(b*L,-15,4)];
    quad(paving,...panel,null,panel.flatMap(([x,y,z])=>[x/15,z/15]));
    quad(stone,street(a,0,4),street(a,0,3.82),street(b,0,3.82),street(b,0,4),grey);
    quad(stone,street(a,0,3.82),street(a,11,3.82),street(b,11,3.82),street(b,0,3.82),0xb9b5b2);
    quad(stone,street(a,11,3.82),street(a,11,.02),street(b,11,.02),street(b,11,3.82),grey);
    if(!(i%2))quad(stone,street(a,5.42,3.85),street(a,5.57,3.85),street(b,5.57,3.85),street(b,5.42,3.85),0xeeeae5);
    if(i%7===0){
      const a1=street(a,-2.4,4),b1=street(a,-2.4,12.4);
      beam(steel,a1,b1,.112,.112,0x9a9692);
      const angle=ring(134,151,34,a).angle;
      box(steel,b1,[2.9,.12,.26],angle,aluminium);
      for(const v of [-1,1])box(white,[b1[0]+Math.cos(angle)*v,b1[1]-.07,b1[2]-Math.sin(angle)*v],[.82,.095,.25],angle);
    }
  }
  // Folded concrete access ramps at the four edges of the podium.
  for(const turn of [0,1,2,3]){
    const a=turn*PI/2,b=turn%2?123:139;
    const pt=(x,y,z)=>[x*Math.cos(a)+(b+z)*Math.sin(a),y,(b+z)*Math.cos(a)-x*Math.sin(a)];
    for(const sign of [-1,1]){
      const p=(x,y,d)=>pt(x*sign,y,d);
      for(const [x0,x1,y0,y1] of [[0,28,8.7,8.7],[28,78,8.7,4]]){
        for(const z of [-4.7,4.7]){
          beam(stone,p(x0,y0+.23,z),p(x1,y1+.23,z),.29,1.28,concrete);
          beam(steel,p(x0,y0+1.07,z),p(x1,y1+1.07,z),.061,.066,grey);
          for(let k=x0;k<=x1;k+=3.5){
            const y=y0+(y1-y0)*(k-x0)/(x1-x0);
            box(steel,p(k,y+.92,z),[.061,.34,.061],a,grey);
          }
        }
        beam(stone,p(x0,y0-.26,0),p(x1,y1-.26,0),9.38,.52,0xcfc5b9);
      }
      for(const x of [7,24,42,58]) {
        const h=4.7-Math.max(0,x-28)*.094;
        box(stone,p(x,4+h/2,0),[.48,h,9.15],a,concrete);
      }
    }
  }
  // A few vehicles on the ring road.
  for(const [t,c] of [[.953,0x6b6467],[.048,0x605d68],[.334,0x928887],[.775,0x736e6e]]){
    const a=ring(134,151,34,t).angle;
    box(steel,street(t,7,4.38),[4.4,.72,1.91],a,c);
    box(steel,street(t,7,4.95),[2.67,.45,1.73],a,0x3f4348);
    box(steel,street(t,7,5.2),[2.3,.09,1.6],a,c);
    for(const d of [6.16,7.84])for(const k of [-1,1])box(steel,street(t+k*.00124,d,4.08),[.62,.5,.25],a,0x252727);
  }
  // Small articulated maquettes, with different stride phases, coats and groups.
  const walkers=mat(0xffffff,{roughness:.95});
  walkers.name='Visitors | plaza, gallery and sky terrace';
  const shade=mat(0x1c1512,{opacity:.29,transparent:true,depthWrite:false});
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=c.height=64;
    const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0,'white');grad.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=grad;ctx.fillRect(0,0,64,64);shade.map=tex(c);
  }
  function person([x,y,z],r=rand()*2*PI){
    let size=.97+.22*rand(),stride=rand()>.6?.24:.065;
    const a=Math.cos(r)*size,b=Math.sin(r)*size;
    const p=(i,j,k)=>[x+a*i+b*k,y+j*size,z-b*i+a*k];
    const jacket=[0x4f4240,0x282829,0x49484d,0x373637,0x342e2a,0x49444a,0x292e39,0x867763][Math.floor(rand()*8)];
    const pants=0x303034,skin=0x765c50;
    const cube=(i,j,k,w,h,d,c)=>box(walkers,p(i,j,k),[w*size,h*size,d*size],r,c);
    cube(0,1.16,0,.386,.61,.247,jacket);
    cube(0,1.49,0,.29,.091,.196,jacket);
    cube(0,1.625,.025,.193,.24,.208,skin);
    cube(0,1.72,0,.201,.11,.216,pants);
    for(const k of [-1,1]){
      const v=stride*k;
      beam(walkers,p(k*.096,.91,0),p(k*.123,.48,v*.68+.042),.138,.165,pants);
      beam(walkers,p(k*.123,.48,v*.68+.042),p(k*.146,.066,v),.109,.126,pants);
      cube(k*.146,.055,v+.051,.134,.105,.242,0x242226);
      beam(walkers,p(k*.19,1.416,0),p(k*.245,1.12,-v*.58-.033),.103,.113,jacket);
      beam(walkers,p(k*.245,1.12,-v*.58-.033),p(k*.257,.869,-v+.091),.092,.108,jacket);
    }
    quad(shade,p(-.53,.019,-.54),p(-.53,.019,.54),p(.53,.019,.54),p(.53,.019,-.54));
  }
  for(let i=0;i<95;i++){
    const s=rand()*L,d=rand()*9+1.8;
    if(Math.abs(s-gate)<29)continue;
    person(at(s,d,4));
    if(rand()>.45)person(at(s+.79,d+.24,4));
  }
  for(const [x,z,num] of [[-35,2,2],[-33,10,1],[-26,5,3],[-19,15,1],[-13,11,2],[-8,15,3],[1,6,2],[3,17,1],[9,20,1],[14,12,2],[29,19,2],[37,14,1],[34,6,1],[-23,22,3]]){
    for(let j=0;j<num;j++)person(entry(x+.88*j,4,z+rand()));
  }
  for(const y of [4,11.7,17.15])for(let j=0;j<5;j++)person(at(gate-17+j*8+rand()*2,-9.35,y));
  for(const y of [11.7,22.35])for(const x of [-5,-1.3,0,6,7.1,11.4,12.5])person(entry(x,y,x>3?4.6:1.5));
  for(const x of [-8,-1.2,0,1.3,3.7])person(entry(x,22.35,-6.6));
  for(const x of [39,43,45,49,54])person(at(x,-.6,11.7));
}

