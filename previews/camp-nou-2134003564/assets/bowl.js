// Camp Nou, stadium section in metres. The long axis runs north/south (Z).
// Each sector has its own stair, rows and parametric curved or straight profile.
// The seats are real folded shells, grouped by level for export.
import * as T from './three.module.js';

const PI = Math.PI, D = PI/180, mix = (a,b,t)=>a+(b-a)*t;
const levels = [
  {a:[42,60,21], b:[62,80,37], y:0.65, top:10.6, n:28, path:13, corners:4, color:0xae474a},
  {a:[64,82,39], b:[80,98,51], y:14.5, top:24, n:24, path:11, corners:6, color:0x465d89},
  {a:[80,98,51], b:[95,112,58], y:25.5, top:35, n:24, path:16, corners:8, color:0xa54448},
];
const glyph = {
  F:['11111','11000','11000','11110','11000','11000','11000'],
  C:['01110','11011','11000','11000','11000','11011','01110'],
  B:['11110','11011','11011','11110','11011','11011','11110'],
  L:['11000','11000','11000','11000','11000','11000','11111'],
  M:['11011','11011','11111','11111','10101','10001','10001'],
  A:['01110','11011','11011','11111','11011','11011','11011']
};

// s is the clockwise distance across one seating block, from 0 to 1.
function section(profile, side, arc, start, end, s) {
  const [w,l,r] = profile, d = side%2 ? l-r : w-r, h = side%2 ? w-r : l-r;
  const angle=side*PI/2, u=mix(start,end,s);
  const a=angle+(arc ? u : 0), nx=Math.sin(a), nz=Math.cos(a);
  const x=arc ? d : d*u, z=h;
  return {x:x*Math.cos(angle)+z*Math.sin(angle)+r*nx,
    z:z*Math.cos(angle)-x*Math.sin(angle)+r*nz,
    nx,nz,a, length:(end-start)*(arc?r:d)};
}
const loc = (p,y,across=0,back=0)=>[p.x+across*p.nz+back*p.nx, y, p.z-across*p.nx+back*p.nz];
const dims = (level,t)=>level.a.map((v,i)=>mix(v,level.b[i],t/level.n));
const altitude = (L,i)=>L.y + (L.top-L.y)*(i - Math.min(2,Math.max(0,i-L.path)))/(L.n-2);
const off = ([w,l,r],d)=>[w+d,l+d,r+d];
const palette=new Map();
function tint(hex) {
  if(!palette.has(hex)) palette.set(hex,new T.Color(hex));
  return palette.get(hex);
}

// Compact per-level geometry builder. Each shell carries a darker foot,
// upright moulding, narrow highlight on the top lip and a folding seat pan.
function chairBatch(index,add,rand) {
  const pos=[], rgb=[], faces=[];
  let count=0;
  function chair(p,y,width,base,detail) {
    const h=width*.465, a=.285, paint=.79+rand()*.37, start=pos.length/3;
    const {r,g,b}=base;
    const vert=(x,dy,z,k)=>{
      pos.push(p.x+x*p.nz+z*p.nx,y+dy,p.z-x*p.nx+z*p.nz);
      k*=paint; rgb.push(k*r,k*g,k*b);
    };
    const pair=(dy,z,k,span=h)=>{vert(-span,dy,z,k);vert(span,dy,z,k)};
    const face=(a,b,c,d)=>faces.push(start+a,start+b,start+c,start+a,start+c,start+d);
    pair(.32,.15,.51);
    pair(.78,.228,1.07,h*.94);
    pair(.78,.289,1.32,h*.94);
    pair(.394,-.209,.92);
    pair(.336,.085,.33,h*.36);
    pair(-.006,.18,.18,h*.36);
    face(0,2,3,1); face(2,4,5,3); face(6,0,1,7); face(10,8,9,11);
    if(detail){
      pair(.285,a,.25); pair(.335,-.218,.34);
      face(4,12,13,5);face(0,12,4,2);face(3,5,13,1);
      face(14,6,7,15);face(0,6,14,12);face(13,15,7,1);
      face(12,14,15,13);
    }
    count++;
  }
  function finish() {
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geom.setIndex(faces); geom.computeVertexNormals();
    const m=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.68});
    m.name='Tier '+(index+1)+' • moulded seats';
    const group=new T.Mesh(geom,m);
    group.name='Tier '+(index+1)+' • '+count+' individual chairs';
    group.userData.seatCount=count;
    group.receiveShadow=true;
    // Treads, aisle walls and levels cast shadows; tiny seat lips only receive.
    group.castShadow=false;
    add(group);
  }
  return {chair, finish};
}

function mosaic(crest) {
  const c=document.createElement('canvas'); c.width=128; c.height=128;
  const g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(crest.image,0,0,128,128);
  const rgba=g.getImageData(0,0,128,128).data;
  return function(side,s,n,row) {
    // Looking out from the pitch, local left and right are reversed.
    if(side%2){
      if(n<1 || n>5) return;
      const letter=(row>11?'FCBLM':'FCCLA')[5-n];
      const a=(.5-s)*1.55+.5, b=(row<11?9-row:22-row)/9;
      if(a<0||a>=1||b<0||b>=1)return;
      if(glyph[letter][Math.floor(b*7)][Math.floor(a*5)]==='1')return tint(0xffce42);
    }else if(n===2){
      const u=(.5-s)*1.045+.5,v=(22.5-row)/22;
      if(u>=0&&u<1&&v>=0&&v<1){
        const i=4*(Math.floor(v*128)*128+Math.floor(u*128));
        if(rgba[i+3]>110)return tint((rgba[i]<<16)|(rgba[i+1]<<8)|rgba[i+2]);
      }
    }
  };
}

function ribbon(tex,mat){
  const c=document.createElement('canvas');c.width=2048;c.height=128;
  const g=c.getContext('2d');
  g.fillStyle='#1b2540';g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#831934';g.fillRect(1250,0,370,128);
  g.font='bold 59px Arial';g.textBaseline='middle';g.textAlign='center';
  g.fillStyle='#ffe4b0';g.fillText('MÉS QUE UN CLUB',388,68);
  g.fillStyle='#f0efeb'; g.fillText('Spotify',940,68); g.fillText('BARÇA',1435,68);
  g.fillText('FCB',1830,68);
  g.fillStyle='#d4b56e';g.fillRect(0,124,2048,4);g.fillRect(0,0,2048,3);
  const m=mat(0xffffff,{map:tex(c),roughness:.54});
  m.name='Stadium ribbon displays';
  return m;
}

export function bowl({add,box,beam,quad,mat,tex,rand,crest}) {
  const biscuit=mat(0xadafae,{roughness:.91}), base=mat(0x555960,{roughness:.9});
  const guard=mat(0x8e939b,{metalness:.39,roughness:.43}), iron=mat(0x373f4c);
  const core=mat(0x111622), led=ribbon(tex,mat);
  const enamel=mat(0xa33840), lamp=mat(0xffeaca,{emissive:0xffdca4,emissiveIntensity:.72});
  const vipGlass=mat(0x394653,{roughness:.21,metalness:.19});
  const emblem=mosaic(crest);
  const colored=mat(0xffffff,{roughness:.85});
  biscuit.name='Aisle concrete'; base.name='Concrete risers';guard.name='Brushed railings';
  iron.name='Shadowed steel';core.name='Recesses';vipGlass.name='Club lounge windows';
  colored.name='Terrace color';
  for(let k=0;k<3;k++){
    const L=levels[k], batch=chairBatch(k,add,rand);
    const seatTone=tint(L.color), slabTone=seatTone.clone().multiplyScalar(.37);
    for(let side=0;side<4;side++)for(const arc of [false,true]){
      let bounds;
      if(!arc){
        bounds=side%2 ? Array.from({length:8},(_,j)=>-1+j*2/7)
          : k===1 ? [-1,-.69,-.39,.39,.69,1] : [-1,-.6,-.2,.2,.6,1];
      }else if(side===0&&k>0){
        bounds=(k===1 ? [0,12,24,36,54,66,78,90] : [0,12,24,35,55,66,78,90]).map(x=>x*D);
      }else bounds=Array.from({length:L.corners+1},(_,j)=>j*PI/(2*L.corners));
      for(let block=0;block<bounds.length-1;block++){
        const start=bounds[block],end=bounds[block+1];
        const point=(i,s,shift=0)=>section(off(dims(L,i),shift),side,arc,start,end,s);
        const t=(i,s,y,shift=0)=>loc(point(i,s,shift),y);
        const entrance=side===0 && arc && k>0 && block===3;
        if(entrance&&k===2)continue;
        const stop=entrance?17:L.n;
        const centerBadge=k===1&&!arc&&!(side%2)&&block===2;
        const sub=arc?Math.ceil((end-start)/.07):1;
        // Lower-level access tunnels in the four corners.
        const players=k===0&&arc&&block===2;
        const vomit=!(k===0&&side===0&&players);
        const portalLevel=L.path-1;
        const doorRows=5;
        // Each module spans one stair to the next, with an opening cut
        // completely through the steps at its central concourse.
        for(let i=0;i<stop;i++){
          const low=altitude(L,i),high=altitude(L,i+1), next=point(i+.5,0);
          const pass=(i>=L.path&&i<L.path+2&&!centerBadge);
          const opening=vomit&&i>=portalLevel-doorRows&&i<portalLevel;
          const tunnel=players&&i<7;
          const a=tunnel?2.42:opening?1.23:.64;
          const b=(players===false&&k===0&&arc&&block===1&&i<7)?2.42:
            (i>=portalLevel-doorRows&&i<portalLevel?1.23:.64);
          const startS=a/point(i,0).length,endS=1-b/point(i,0).length;
          const startE=a/point(i+1,0).length,endE=1-b/point(i+1,0).length;
          // Treads and risers, including the underside of the cantilever.
          for(let u=0;u<sub;u++){
            const p=u/sub,q=(u+1)/sub;
            const e=mix(startS,endS,p),f=mix(startS,endS,q);
            const h=mix(startE,endE,p),j=mix(startE,endE,q);
            const frontA=t(i,e,low),frontB=t(i,f,low);
            const backA=t(i+1,h,low),backB=t(i+1,j,low);
            if(pass)quad(biscuit,frontA,backA,backB,frontB);
            else quad(colored,frontA,backA,backB,frontB,slabTone);
            if(high>low)quad(base,backA,t(i+1,h,high),t(i+1,j,high),backB);
            if(!tunnel || (u>0 && p>.18)){
              const bottom=k===1?.4:.68;
              quad(base,t(i,p,low-bottom),t(i,q,low-bottom),t(i+1,q,high-bottom),t(i+1,p,high-bottom));
            }
          }
          // Two shorter stair steps between each pair of seat rows.
          if(!opening && !tunnel){
            const A=point(i,0), B=point(i+.5,0), C=point(i+1,0);
            let y=low;
            for(const [left,right] of [[A,B],[B,C]]){
              quad(biscuit,loc(left,y,-a),loc(right,y,-a),loc(right,y,a),loc(left,y,a));
              const nextY=y+(high-low)/2;
              if(nextY>y)quad(biscuit,loc(right,y,-a),loc(right,nextY,-a),loc(right,nextY,a),loc(right,y,a));
              y=nextY;
            }
          }
          if(pass)continue;
          const len=next.length-a-b, num=Math.max(1,Math.floor(len/.482)), w=len/num;
          for(let s=0;s<num;s++){
            const u=(a+w*(s+.5))/next.length, p=point(i+.5,u);
            let color=k===1&&!arc ? emblem(side,u,block,i):null;
            // Restrained variation between moulding batches and darker occupied seats.
            if(!color)color=rand()<.026?tint(0x393747):seatTone;
            const near=p.x>23&&p.z>45&&(k===0&&i>15 || k===1&&i<10);
            batch.chair(p,low,w,color,near);
          }
        }
        function passage(row,n,w) {
          const a=point(row,0), b=point(row+n,0), y=altitude(L,row), h=altitude(L,row+n)+.11;
          for(const sign of [-1,1]){
            quad(base,loc(a,y,w*sign),loc(b,y,w*sign),loc(b,h,w*sign),loc(a,y+.2,w*sign));
            beam(biscuit,loc(a,y+.22,w*sign),loc(b,h,w*sign),.13,.15);
            beam(guard,loc(a,y+.81,w*sign),loc(b,h+.65,w*sign),.046);
            beam(guard,loc(a,y+.18,w*sign),loc(a,y+.81,w*sign),.047);
            beam(guard,loc(b,h,w*sign),loc(b,h+.65,w*sign),.047);
          }
          quad(core,loc(a,y,-w),loc(b,y,-w),loc(b,y,w),loc(a,y,w));
          quad(core,loc(b,y,-w),loc(b,h,-w),loc(b,h,w),loc(b,y,w));
          box(biscuit,loc(b,h,0,.05),[w*2+.12,.17,.42],b.a);
          box(enamel,loc(b,h-.135,0,-.11),[w*1.56,.235,.16],b.a);
          box(lamp,loc(b,h-.32,0,-.06),[.47,.06,.05],b.a);
        }
        if(vomit)passage(portalLevel-doorRows,doorRows,1.23);
        if(players)passage(0,7,2.42);
        // Balcony edge, displays, handrails, portals and glazed suites.
        for(let u=0;u<sub;u++){
          const p=u/sub,q=(u+1)/sub;
          const bottom=L.y-(k===0?.87:k===1?.51:1.28);
          const A=t(0,p,bottom), B=t(0,q,bottom);
          if(!(k===0&&arc&&(block===2&&p<.14 || block===1&&q>.86))){
            quad(base,A,t(0,p,L.y+.05),t(0,q,L.y+.05),B);
            beam(guard,t(0,p,L.y+.08),t(0,q,L.y+.08),.094,.13);
            if(k!==0){
              const h=k===1?.56:.74;
              const s0=1-p, s1=1-q;
              quad(led,t(0,p,L.y+.12-h,-.066),t(0,p,L.y+.12,-.066),
                t(0,q,L.y+.12,-.066),t(0,q,L.y+.12-h,-.066),null,[s0,0,s0,1,s1,1,s1,0]);
              beam(guard,t(0,p,L.y+.75),t(0,q,L.y+.75),.039);
              if(u===0)box(lamp,t(0,p,bottom-.035),[.63,.085,.22],point(0,p).a);
            }
          }
          const top=altitude(L,stop);
          if(k===2){
            quad(base,t(stop,p,top-.72),t(stop,p,top+1.3),t(stop,q,top+1.3),t(stop,q,top-.72));
            beam(guard,t(stop,p,top+1.38),t(stop,q,top+1.38),.095);
          }else if(k===1){
            quad(base,t(stop,p,top-.68),t(stop,p,top+.43),t(stop,q,top+.43),t(stop,q,top-.68));
          }else{
            // +X/+Z corner is reserved for the walkable, selectable VIP row.
            const vip=side===0&&arc&&Math.abs(mix(start,end,(p+q)/2)-PI/4)<16.5*D;
            quad(base,t(stop,p,top-.5),t(stop,p,11),t(stop,q,11),t(stop,q,top-.5));
            quad(base,t(stop,p,11),t(stop,p,11,17),t(stop,q,11,17),t(stop,q,11));
            if(!vip){
              quad(vipGlass,t(stop,p,11,4.8),t(stop,p,15.45,4.8),t(stop,q,15.45,4.8),t(stop,q,11,4.8));
              beam(iron,t(stop,p,11,4.8),t(stop,p,15.45,4.8),.105);
              beam(iron,t(stop,p,13.36,4.8),t(stop,q,13.36,4.8),.14);
              beam(guard,t(stop,p,11.83),t(stop,q,11.83),.056);
              beam(guard,t(stop,p,11),t(stop,p,11.83),.042);
            }
          }
        }
        const columns=Math.ceil(point(0,0).length/2.04);
        for(let v=0;v<columns;v++){
          const p=v/columns;
          if(k)beam(guard,t(0,p,L.y),t(0,p,L.y+.75),.04);
          if(!k&&!(side===0&&arc&&Math.abs(mix(start,end,p)-PI/4)<17*D)){
            beam(guard,t(stop,p,11),t(stop,p,11.83),.04);
            beam(iron,t(stop,p,11,4.8),t(stop,p,15.45,4.8),.07);
          }
        }
      }
    }
    batch.finish();
  }
}

