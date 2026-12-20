import * as T from '../vendor/three.module.js';

// Millimetres, radians.  +Z is the timing end. Local +Y is a cylinder axis.
const PI = Math.PI, TAU = 2 * PI;
const R = 44.5, L = 145, PITCH = 113;

function group(parent, name, z=0) {
  const o = new T.Group();
  o.name = name;
  o.position.z = z;
  if (parent) parent.add(o);
  return o;
}
function put(parent, name, geometry, material, x=0, y=0, z=0) {
  const o = new T.Mesh(geometry, material);
  o.name = name;
  o.castShadow = o.receiveShadow = true;
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function surface(pos, normals, idx) {
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geo.setIndex(idx);
  return geo;
}

// Lathe a closed (radius, height) tool path. Duplicate the normal along a
// machined edge, but leave the circumferential tangent smooth. No axis slivers.
function turned(path, sides=48, alongZ=false) {
  const p=[], n=[], ix=[];
  for (let i=0; i<path.length; ++i) {
    const [a,b]=path[i], [c,d]=path[(i+1)%path.length];
    const s=Math.hypot(d-b,c-a);
    if ((!a && !c) || !s) continue;
    const first=p.length/3;
    for (let j=0; j<sides; ++j) {
      const theta=TAU*j/sides, x=Math.sin(theta), z=Math.cos(theta);
      p.push(a*x,b,a*z,c*x,d,c*z);
      for (let k=0; k<2; ++k) n.push((d-b)*x/s,(a-c)/s,(d-b)*z/s);
      const l=first+2*j, r=first+2*((j+1)%sides);
      if (a) ix.push(l,r,l+1);
      if (c) ix.push(l+1,r,r+1);
    }
  }
  const geo=surface(p,n,ix);
  return alongZ ? geo.rotateX(PI/2) : geo;
}
function collar(inner,outer,length,n=36) {
  const h=length/2;
  return turned([[outer,-h],[outer,h],[inner,h],[inner,-h]],n,true);
}
function arc(x,y,r,from,to,steps) {
  const result=[];
  for (let i=0; i<=steps; ++i) {
    const a=from+(to-from)*i/steps;
    result.push([x+r*Math.cos(a),y+r*Math.sin(a)]);
  }
  return result;
}
function forging(contour,depth,bevel,holes=[]) {
  const vec=p=>new T.Vector2(...p);
  const shape=new T.Shape(contour.map(vec));
  shape.holes=holes.map(p=>new T.Path(p.map(vec)));
  const g=new T.ExtrudeGeometry(shape,{
    depth:depth-2*bevel, bevelEnabled:!!bevel,
    bevelSize:bevel, bevelThickness:bevel, bevelSegments:1, steps:1
  });
  g.translate(0,0,bevel-depth/2);
  return g;
}

// Skirt cut by a cross-bore. The cylinder skin and the bore walls use exactly
// the same curves of intersection, including the inner lip of each port.
function skirt() {
  const p=[],n=[],ix=[];
  const outside=50.65, inside=45.75, bore=7.2, top=7.6, low=-29;
  function strip(steps,get) {
    const first=p.length/3;
    for (let j=0;j<=steps;++j) {
      for (let k=0;k<2;++k) {
        const [x,y,z,nx,ny,nz]=get(j/steps,k);
        p.push(x,y,z); n.push(nx,ny,nz);
      }
    }
    const a=new T.Vector3().fromArray(p,first*3);
    const b=new T.Vector3().fromArray(p,first*3+6).sub(a);
    const c=new T.Vector3().fromArray(p,first*3+3).sub(a);
    const flip=b.cross(c).dot(new T.Vector3().fromArray(n,first*3))<0;
    for (let j=0;j<steps;++j) {
      const i=first+2*j;
      if (flip) ix.push(i,i+1,i+2,i+1,i+3,i+2);
      else ix.push(i,i+2,i+1,i+1,i+2,i+3);
    }
  }
  for (const side of [-1,1]) {
    // Side quadrant and the two narrow strips above and below each port.
    function xz(t,r,port) {
      if (port) {
        const x=-bore*Math.cos(PI*t);
        return [x,side*Math.sqrt(r*r-x*x)];
      }
      const v=(2*t-1)*Math.acos(bore/r);
      return [side*r*Math.cos(v),r*Math.sin(v)];
    }
    for (const port of [true,false]) {
      const count=port ? 16 : 30;
      for (const h of [low,top]) {
        strip(count,(t,k)=>{
          const [x,z]=xz(t,k?outside:inside,port);
          return [x,h,z,0,Math.sign(h),0];
        });
      }
      for (const r of [outside,inside]) {
        const f=r===outside?1/r:-1/r;
        // Both panels share a middle row so the port tangencies have matching
        // edge endpoints even after welding the split normals for CAD checks.
        for (const h of [low,top]) {
          strip(count,(t,k)=>{
            const [x,z]=xz(t,r,port);
            const y=port?Math.sign(h)*bore*Math.sin(PI*t):0;
            return [x,k?h:y,z,x*f,0,z*f];
          });
        }
      }
    }
    strip(32,(t,k)=>{
      const x=bore*Math.cos(TAU*t), y=bore*Math.sin(TAU*t);
      const r=k?outside:inside;
      return [x,y,side*Math.sqrt(r*r-x*x),-x/bore,-y/bore,0];
    });
  }
  return surface(p,n,ix);
}

function piston(M) {
  const o=group(null,'Piston');
  put(o,'Open skirt · bored Ø14.4',skirt(),M.silver);
  put(o,'Skirt chamfer',turned([[50.65,-29],[45.75,-29],[46.25,-29.7],[49.95,-29.7]],64),M.silver);
  const lands=[[50.65,7.6]];
  for (const y of [8.55,10.7,12.85]) {
    lands.push([50.65,y-.67],[48.25,y-.67],[48.25,y+.67],[50.65,y+.67]);
  }
  lands.push([50.65,13.8],[49.95,14.5],[0,14.5],[0,11.75],[42,11.75],[45.75,7.6]);
  put(o,'Crown · three turned grooves',turned(lands,64),M.silver);
  const ring=turned([[50.92,-.61],[50.92,.61],[48.34,.61],[48.34,-.61]],64);
  for (const [name,y] of [['Top compression',12.85],['Second compression',10.7],['Oil control',8.55]])
    put(o,name,ring,M.iron,0,y);
  // The flat of each cast boss seats against the underside of the piston.
  const boss=forging([...arc(0,0,9.5,PI,TAU,16),[9.5,11.75],[-9.5,11.75]],
    30,0,[arc(0,0,7.2,0,TAU,32).slice(0,-1)]);
  const keeper=collar(6.2,7.17,.58,24);
  for (const s of [-1,1]) {
    put(o,'Pin boss',boss,M.silver,0,0,25.5*s);
    put(o,'Pin retainer',keeper,M.steel,0,0,49.86*s);
  }
  put(o,'Floating wrist pin',turned([[6.8,-49.5],[7.06,-49.24],[7.06,49.24],[6.8,49.5],[4.5,49.5],[4.5,-49.5]],32,true),M.chrome);
  return o;
}

function conrod(M) {
  const o=group(null,'Rod');
  const pad=[[-28.5,.44],[-28.5,7.05],[-22,7.05],[-19.8,12],[-14.5,17.8],[-10.35,24],[-7.35,L-11]];
  const eye=arc(0,L,10.45,7*PI/6,-PI/6,30);
  const edge=Math.asin(.44/19.2);
  const upper=[...pad,...eye,...pad.map(([x,y])=>[-x,y]).reverse(),...arc(0,0,19.2,edge,PI-edge,27)];
  const pocket=[...arc(0,L-19,3.4,0,PI,9),...arc(0,29,5.7,PI,TAU,11)];
  const eyeHole=arc(0,L,8.47,0,TAU,32).slice(0,-1);
  put(o,'Forged I beam · 145 mm',forging(upper,19.6,.35,[eyeHole,pocket]),M.iron);
  put(o,'Recessed web',forging(pocket,6,0),M.black);
  const cap=[[-28.5,-.44],[-28.5,-7.05],[-22,-7.05],
    ...arc(0,0,23.4,PI+.337,TAU-.337,25),[22,-7.05],[28.5,-7.05],[28.5,-.44],
    ...arc(0,0,19.2,-edge,-PI+edge,27)];
  put(o,'Split big-end cap',forging(cap,19.6,.35),M.iron);
  put(o,'Wrist bush',collar(7.18,8.07,19.7,28),M.gold,0,L);
  put(o,'Big-end bearing',collar(17.6,18.8,20.8),M.steel);
  const washer=new T.CylinderGeometry(4.0,4.0,.8,14);
  const nut=new T.CylinderGeometry(3.76,3.76,3.95,6);
  const stud=new T.CylinderGeometry(2.22,2.22,1.25,12);
  for (const s of [-1,1]) {
    const x=24.96*s;
    put(o,'Thrust washer',washer,M.steel,x,-7.81);
    put(o,'Rod bolt',nut,M.iron,x,-10.19);
    put(o,'Lock nut',nut,M.iron,x,9.4);
    put(o,'Stud',stud,M.steel,x,12.0);
    put(o,'Clamping stud',stud,M.iron,x,0);
  }
  return o;
}

function throwPair(M) {
  const o=group(null,'Throw');
  const web=forging([
    ...arc(0,R,22.5,PI,0,28),[22.5,12],[24,-1],[24,-6.7],
    ...arc(0,0,67.25,-PI/4,-3*PI/4,36),[-24,-6.7],[-24,-1],[-22.5,12]
  ],18,.67);
  const thrust=collar(17.5,21.1,1.95,32);
  for (const s of [1,-1]) {
    put(o,'Counterweight',web,M.black,0,0,s*33.5);
    put(o,'Thrust face',thrust,M.iron,0,R,s*23.525);
  }
  put(o,'Paired journal',collar(0,17.5,49,48),M.steel,0,R);
  put(o,'Centre fillet',collar(17.5,19.0,2.85,32),M.iron,0,R);
  return o;
}

function inertia(M) {
  const o=group(null,'Flywheel');
  const outer=[];
  const teeth=120;
  for (let i=0;i<teeth;++i) {
    for (const [d,r] of [[-.39,136.5],[-.22,141.85],[.22,141.85],[.39,136.5]]) {
      const a=(i+d)*TAU/teeth;
      outer.push([r*Math.cos(a),r*Math.sin(a)]);
    }
  }
  put(o,'Starter ring · 120 teeth',forging(outer,16,.15,[arc(0,0,125.6,0,TAU,112).slice(0,-1)]),M.black);
  put(o,'Inertia disc',turned([[124,-12],[125.45,-10.55],[125.45,10.55],[124,12],[110,12],[101,6.5],
    [46,6.5],[42,11],[12,11],[12,-11],[42,-11],[46,-6.5],[101,-6.5],[110,-12]],96,true),M.black);
  put(o,'Friction annulus',collar(110.25,123,.55,96),M.iron,0,0,-12.275);
  put(o,'Pilot bush',collar(8.5,11.97,22.2),M.steel);
  put(o,'Crank flange',collar(12,40,5),M.iron,0,0,13.5);
  const fastener=forging(arc(0,0,5.25,0,TAU,16).slice(0,-1),4.2,.27,[arc(0,0,2.7,0,TAU,6).slice(0,-1)]);
  for (let j=0;j<8;j++) {
    const t=j*TAU/8;
    put(o,'Socket bolt',fastener,M.steel,31*Math.cos(t),31*Math.sin(t),-13.1).rotation.z=t;
  }
  return o;
}

export function buildCrank(engine,cylinders,M) {
  const crank=group(engine,'Crankshaft');
  const journal=collar(0,22.6,28,48);
  const mains=group(crank,'Main journals');
  for (let i=0;i<5;++i) put(mains,'Main.'+(i+1),journal,M.steel,0,0,(2-i)*PITCH);
  put(mains,'Timing nose',collar(0,18,16),M.iron,0,0,248);
  put(mains,'Rear drive',collar(0,23,8),M.iron,0,0,-244);
  const fly=inertia(M);
  crank.add(fly);
  const blank=throwPair(M);
  const pairs=[];
  for (let j=0;j<4;++j) {
    const c=cylinders.find(c=>c.id===2*j+1);
    const pair=blank.clone();
    pair.name='Throw.'+(j+1);
    pair.rotation.z=c.sign*PI/4-c.fire;
    pair.position.z=(j-1.5)*PITCH;
    crank.add(pair);
    pairs.push(pair);
  }
  const p=piston(M), b=conrod(M);
  const parts=cylinders.map(({id,root,fire})=>{
    const ram=p.clone(), rod=b.clone();
    const label='C'+String(id).padStart(2,'0');
    ram.name=label+'.Piston';
    rod.name=label+'.Rod';
    root.add(rod,ram);
    return {ram,rod,fire};
  });
  function pose(angle,explosion=0,solo=0) {
    crank.rotation.z=angle;
    mains.visible=fly.visible=!solo;
    fly.position.z=-264-explosion*117;
    for (let i=0;i<4;++i) pairs[i].visible=!solo || Math.floor((solo-1)/2)===i;
    for (const {ram,rod,fire} of parts) {
      const phi=angle-fire;
      const x=-R*Math.sin(phi), y=R*Math.cos(phi);
      rod.position.set(x,y,0);
      rod.rotation.z=Math.asin(x/L);
      ram.position.y=y+Math.sqrt(L*L-x*x)+55*explosion;
    }
  }
  pose(0);
  return pose;
}
