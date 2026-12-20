import * as T from '../vendor/three.module.js';

// Bank-local millimetres. +Y is the direction of the bore, +Z faces the gears.
const PI = Math.PI, TAU = 2 * PI, period = 4 * PI;
const deckOffset = 10; // 211 mm deck in the long-rod build
const axisY = 294, camBase = 14, rollerR = 3.8, stroke = 10;
const rollerY = axisY - camBase - rollerR;
const springSeat = 231, springEnd = 264;
const cache = new Map();
function geom(key, make) {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
}
function node(parent, name, geometry, material, x=0, y=0, z=0) {
  const ob = geometry ? new T.Mesh(geometry, material) : new T.Group();
  ob.name = name;
  ob.position.set(x, y, z);
  parent.add(ob);
  if (geometry) {
    ob.castShadow = ob.receiveShadow = true;
    if (!geometry.name) geometry.name = name;
  }
  return ob;
}
function group(root, name, x=0, y=0, z=0) {
  return node(root, name, null, null, x, y, z);
}
function shaft(parent, name, mat, r, length, y, x=0, z=0, n=24) {
  return node(parent, name, geom(['solid',r,length,n].join('/'),
    () => new T.CylinderGeometry(r,r,length,n)),mat,x,y,z);
}
function milled(parent, name, mat, profile, y=0, x=0, z=0, n=24) {
  const shape = geom('mill/'+n+'/'+profile, () => {
    const path = [...profile, profile[0]].map(([r,h])=>new T.Vector2(r,h));
    return new T.LatheGeometry(path, n);
  });
  return node(parent,name,shape,mat,x,y,z);
}
function ring(parent, name, mat, a, b, length, y, x=0, z=0, n=24) {
  const h = length/2;
  return milled(parent,name,mat,[[a,-h],[b,-h],[b,h],[a,h]],y,x,z,n);
}
function cut(outline, x, y, r) {
  const hole = new T.Path();
  hole.absarc(x,y,r,0,TAU,true);
  outline.holes.push(hole);
}
function plate(outline, depth, bevel, steps=10) {
  const geometry = new T.ExtrudeGeometry(outline, {
    depth: depth-2*bevel, bevelEnabled: bevel>0, bevelThickness: bevel,
    bevelSize: bevel, bevelSegments: 1, curveSegments: steps
  });
  geometry.translate(0,0,bevel-depth/2);
  geometry.clearGroups();
  return geometry;
}

// A radial roller follower contacts the *envelope* of the moving roller,
// not a polar plot of lift. Offset the pitch curve inward by the roller radius
// along its normal. Peak lift is at local -Y, before the lobe is indexed.
function camLobe() {
  const path = new T.Shape();
  // Three micrometres of allowance keep the concave flanks of a faceted
  // track outside the follower, including at the start and end of lift.
  const cutter = rollerR + .003;
  for (let i=0;i<512;i++) {
    const a = i*TAU/512 - PI;
    const live = Math.abs(a)<PI/4;
    const r = camBase + rollerR + (live ? stroke*Math.cos(2*a)**2 : 0);
    const dr = live ? -2*stroke*Math.sin(4*a) : 0;
    const k = cutter / Math.hypot(r,dr);
    const x = (r - k*r)*Math.sin(a) + k*dr*Math.cos(a);
    const y = -(r - k*r)*Math.cos(a) + k*dr*Math.sin(a);
    if (!i) path.moveTo(x,y);
    else path.lineTo(x,y);
  }
  path.closePath();
  cut(path,0,0,9.52);
  // Keep the cylindrical track at the exact calculated radius.
  return plate(path,14,0,14);
}

// Active part of the spring sits between flat end turns. Its bottom stays
// on the saddle while the retainer and the top descend together.
function coil() {
  const points = [], turns = 7;
  for(let i=0;i<=130;i++) {
    const t=i/130, a=TAU*turns*t;
    points.push(new T.Vector3(12.4*Math.cos(a),1.95+t*(springEnd-springSeat-3.9),12.4*Math.sin(a)));
  }
  const g = new T.TubeGeometry(new T.CatmullRomCurve3(points),130,1.95,7,false);
  const indices = Array.from(g.index.array);
  for(let k=1;k<6;k++) {
    indices.push(0,k,k+1,1040,1040+k+1,1040+k);
  }
  g.setIndex(indices);
  return g;
}

// Hollow header. The inner winding is reversed, and the two wall surfaces
// meet on real annular rims, including at the free end of the bend.
function header(side) {
  const path = new T.CatmullRomCurve3([
    [54,214.5,-21], [72,214,-21], [90,206,-21], [104,186,-20],
    [109,166,-17], [109,147,-13], [104,127,-8], [96,110,-4], [89,90,-4]
  ].map(([x,y,z])=>new T.Vector3(side*x,y,z)));
  const steps=32, n=24;
  const g = new T.TubeGeometry(path,steps,14.8,n,false);
  const inner = new T.TubeGeometry(path,steps,12.8,n,false);
  const out = new T.BufferGeometry(), idx=Array.from(g.index.array);
  for(const key of ['position','normal','uv']) {
    const a = g.getAttribute(key), b = inner.getAttribute(key);
    if (key==='normal') for(let i=0;i<b.array.length;i++) b.array[i] *= -1;
    out.setAttribute(key,new T.Float32BufferAttribute([...a.array,...b.array],a.itemSize));
  }
  const offset = (steps+1)*(n+1), src=inner.index.array;
  for(let i=0;i<src.length;i+=3) idx.push(offset+src[i],offset+src[i+2],offset+src[i+1]);
  for(let i=0;i<n;i++) {
    const j=i+steps*(n+1);
    idx.push(i,i+1,i+offset,i+offset,i+1,i+offset+1);
    idx.push(j,j+offset,j+1,j+1,j+offset,j+offset+1);
  }
  out.setIndex(idx);
  return out;
}

function crosshead() {
  const p = new T.Shape();
  p.moveTo(-39.9,304.8); p.lineTo(-12,304.8);
  p.bezierCurveTo(-17,293,-11,280,0,280);
  p.bezierCurveTo(11,280,17,293,12,304.8);
  p.lineTo(39.9,304.8); p.lineTo(39.9,310.2);
  p.lineTo(-39.9,310.2); p.closePath();
  cut(p,0,294,11.45);
  return plate(p,7,.45,10);
}

function deck(side, upper) {
  const s = new T.Shape();
  s.absarc(0,0,53.2,0,TAU,false);
  cut(s,0,21,upper?5.6:16.4);
  cut(s,0,-21,upper?5.6:17.4);
  cut(s,side*(upper?39.6:15.5),0,upper?8.6:8.2);
  return plate(s,4,.42,20);
}
function portWall(ignition) {
  const s = new T.Shape();
  s.moveTo(-37.5,-9.5); s.lineTo(37.5,-9.5); s.lineTo(37.5,9.5);
  if(ignition) {
    s.lineTo(5,9.5); s.lineTo(5,-1);
    s.lineTo(-5,-1); s.lineTo(-5,9.5);
  }
  s.lineTo(-37.5,9.5); s.closePath();
  cut(s,21,0,8.7);
  return plate(s,4,0,10);
}
function headCasting(head,M,side) {
  const core=group(head,'Head casting');
  node(core,'Fire deck · two valve seats',geom('deck/'+side,()=>deck(side,false)),
    M.iron,0,203,0).rotation.x=-PI/2;
  node(core,'Upper deck · stem guides',geom('lid/'+side,()=>deck(side,true)),
    M.black,0,226,0).rotation.x=-PI/2;
  node(core,'Rounded head sealing rim',geom('seal',()=>new T.TorusGeometry(48,8,14,56)),M.black,
    0,209,0).rotation.x=PI/2;
  for(const sign of [-1,1]) {
    const wall = node(core,'Port wall',geom('port/'+(sign===side),()=>portWall(sign===side)),M.black,
      sign*34,214.5,0);
    wall.rotation.y=sign===side?PI/2:-PI/2;
    node(core,'Gallery end',geom('end',()=>new T.BoxGeometry(64,19,3)),
      M.iron,0,214.5,sign*36);
  }
  node(core,'Intake / exhaust divider',geom('divider',()=>new T.BoxGeometry(28,19,3)),
    M.iron,-side*18,214.5,0);
  for(const isExhaust of [true,false]) {
    const direction = isExhaust?side:-side;
    const z=isExhaust?-21:21;
    const connector=milled(core,isExhaust?'Exhaust flange':'Intake bellmouth',M.iron,
      [[8.7,0],[11.5,0],[15.6,10],[16.5,11],[16.5,14],[14.8,14],[14.8,18],[12.8,18],[12.8,14]],
      214.5,direction*36,z);
    connector.rotation.z=-direction*PI/2;
    ring(core,'Port compression band',M.steel,14.8,15.6,2,214.5,direction*52,z)
      .rotation.z=-direction*PI/2;
  }
  node(core,'Exhaust · hollow primary',geom('header/'+side,()=>header(side)),M.black);
  const plug=group(head,'Spark plug',side*12,199.6,0);
  plug.rotation.z=-side*Math.atan2(27.6,26.4);
  shaft(plug,'Electrode',M.chrome,1.4,6,0,0,0,12);
  shaft(plug,'Threaded shell',M.steel,4.1,46,23,0,0,16);
  shaft(plug,'Crush gasket',M.black,8.4,2,47);
  shaft(plug,'Socket flats',M.chrome,8.15,7.5,51.7,0,0,6);
  shaft(plug,'Porcelain insulator',M.white,5.8,26,68);
  for(let j=0;j<5;j++) shaft(plug,'Ceramic rib',M.white,6.65,2.3,61+j*4,0,0,16);
  shaft(plug,'Terminal neck',M.steel,3.15,6,84,0,0,12);
  shaft(plug,'Ignition terminal',M.chrome,4,4,88.4,0,0,16);

  const frames = [];
  for(const z of [-37.5,37.5]) {
    const frame=group(head,'Cam tower '+(z<0?'rear':'front'),0,0,z);
    frames.push([frame,z]);
    for(const x of [-37.4,37.4])
      node(head,'Tower post',geom('post',()=>new T.BoxGeometry(5.85,76.4,6.7)),M.black,x,266.2,z);
    node(frame,'Cast bridge',geom('bridge',crosshead),M.black);
    ring(frame,'Journal shell',M.steel,9.5,11,8.4,axisY).rotation.x=PI/2;
    for(const x of [-37,37]) {
      shaft(frame,'Cap washer',M.steel,3.2,.7,311,x,0,14);
      shaft(frame,'Bearing cap bolt',M.iron,2.95,2.5,312.6,x,0,6);
      shaft(frame,'Hex recess',M.black,1.45,.23,313.87,x,0,6);
    }
  }
  return frames;
}

function valveTrain(head, cam, M, inlet) {
  const z=inlet?21:-21;
  const key=inlet?'Intake':'Exhaust';
  const station=group(head,key+' · guide and spring',0,0,z);
  const moving=group(station,key+' · poppet and follower');
  const r=inlet?16.92:15.92;
  const base=shaft(moving,'Valve face',M.iron,r,1.8,201.9,0,0,24);
  base.userData.valve=key;
  milled(moving,'Valve tulip',M.steel,
    [[3.1,202.8],[r,202.8],[r-2.2,205],[7.3,206.8],[4.3,209.2],[3.1,212]]);
  shaft(moving,'Stem',M.chrome,3.1,65,235.3,0,0,16);
  ring(station,'Stem guide',M.steel,3.18,5.1,19,229,0,0,16);
  ring(station,'Lower spring seat',M.iron,5.2,14.8,3,229.5);
  const spring=node(station,key+' · helical return spring',geom('coil',coil),M.silver,0,springSeat,0);
  ring(moving,'Spring retainer',M.iron,3.15,14.7,3,265.5);
  shaft(moving,'Roller yoke base',M.iron,11.7,3.5,268.75);
  const yoke=geom('yoke',()=>{
    const s=new T.Shape();
    s.moveTo(-5.3,-7.7); s.lineTo(5.3,-7.7); s.lineTo(4.2,0);
    s.absarc(0,0,4.2,0,PI,false); s.closePath();
    cut(s,0,0,1.8);
    return plate(s,2.6,0,8);
  });
  for(const dz of [-9.4,9.4]) node(moving,'Yoke cheek',yoke,M.iron,0,rollerY,dz);
  shaft(moving,'Follower axle',M.chrome,1.75,22.8,rollerY,0,0,14).rotation.x=PI/2;
  ring(moving,'Roller',M.steel,1.8,rollerR,16,rollerY,0,0,64).rotation.x=PI/2;
  const lobed=node(cam,key+' · offset cam',geom('lobe',camLobe),M.iron,0,0,z);
  const start=inlet?TAU:PI;
  lobed.rotation.z=(start+PI*.5)*.5;
  return phase => {
    const lift = phase>start && phase<start+PI ? stroke*Math.sin(phase)**2 : 0;
    moving.position.y=-lift;
    spring.scale.y=1-lift/(springEnd-springSeat);
  };
}

export function buildHead(bank, cylinders, M, sign) {
  const cam=group(bank,'Overhead camshaft '+(sign===1?'L':'R'),0,axisY,0);
  shaft(cam,'Camshaft · ground shaft',M.black,9.38,489,0,0,4.5,32).rotation.x=PI/2;
  ring(cam,'Rear thrust collar',M.iron,9.4,12.5,5,0,0,-235).rotation.x=PI/2;
  ring(cam,'Drive collar',M.iron,9.4,12.5,6,0,0,237).rotation.x=PI/2;
  const sets=cylinders.map(({root,fire,id,z})=>{
    const head=group(root,'Cylinder '+id+' · head');
    const frames=headCasting(head,M,-sign);
    const lobes=group(cam,'Cylinder '+id+' · cam pair',0,0,z);
    lobes.userData.cylinder=id;
    lobes.rotation.z=fire*.5;
    const inlet=valveTrain(head,lobes,M,true), outlet=valveTrain(head,lobes,M,false);
    return (angle,explosion)=>{
      head.position.y=deckOffset+72*explosion;
      for(const [frame,dz] of frames) {
        frame.position.y=55*explosion;
        frame.position.z=z+dz-root.position.z;
      }
      const phase=((angle-fire)%period+period)%period;
      inlet(phase); outlet(phase);
    };
  });
  return (angle,explosion=0)=>{
    cam.position.y=deckOffset+axisY+127*explosion+cylinders[0].root.position.y;
    cam.rotation.z=-angle*.5;
    for(const update of sets) update(angle,explosion);
  };
}
