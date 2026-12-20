// Physical accessories for the tabletop, in millimetres. No artwork or text
// textures: even the numbers and the knurled tops are printable geometry.
import * as T from '../vendor/three.module.js';

const tau = 2 * Math.PI;
function rounded(w, h, r) {
  const a = w / 2, b = h / 2, s = new T.Shape();
  s.moveTo(-a + r, -b);
  s.lineTo(a - r, -b);
  s.absarc(a - r, -b + r, r, -Math.PI / 2, 0, false);
  s.lineTo(a, b - r);
  s.absarc(a - r, b - r, r, 0, Math.PI / 2, false);
  s.lineTo(-a + r, b);
  s.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-a, -b + r);
  s.absarc(-a + r, -b + r, r, Math.PI, 3 * Math.PI / 2, false);
  s.closePath();
  return s;
}
function rim(w, h, r, line) {
  const s = rounded(w, h, r);
  s.holes.push(rounded(w - 2*line, h - 2*line, r - line));
  return s;
}
function polygon(points) {
  return new T.Shape(points.map(([x,y]) => new T.Vector2(x, y)));
}
function solid(profile, depth, segments = 4) {
  const geo = new T.ExtrudeGeometry(profile, {
    depth, bevelEnabled:false, curveSegments:segments
  });
  return geo.rotateX(-Math.PI / 2);
}

// Flat-cut mouldings. Each of the twelve bevels meets a triangular corner.
function casing(width, height, length, bevel) {
  const h = [width/2, height/2, length/2];
  const v = (sign, axis) => sign.map((s,j) => s*(h[j] - (axis===j ? 0 : bevel)));
  const xyz = [];
  function add(a, b, c) {
    const p = new T.Vector3(...a), u = new T.Vector3(...b), w = new T.Vector3(...c);
    if (u.sub(p).cross(w.sub(p)).dot(p) < 0) xyz.push(...a,...c,...b);
    else xyz.push(...a,...b,...c);
  }
  const quad = (a,b,c,d) => {add(a,b,c);add(c,d,a);};
  const signs = [-1,1];
  for (let i=0;i<3;i++) {
    const j=(i+1)%3, k=(i+2)%3;
    for (const a of signs) {
      const point = (b,c) => {
        const p = []; p[i]=a;p[j]=b;p[k]=c;return v(p,i);
      };
      quad(point(-1,-1),point(1,-1),point(1,1),point(-1,1));
      for (const b of signs) {
        const p=[];p[i]=a;p[j]=b;p[k]=1;
        const q=[...p];q[k]=-1;
        quad(v(p,i),v(p,j),v(q,j),v(q,i));
      }
    }
  }
  for (const a of signs) for (const b of signs) for (const c of signs) {
    const s=[a,b,c]; add(v(s,0),v(s,1),v(s,2));
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.computeVertexNormals();
  return g;
}

function dashRing(r, count, line, fill) {
  const a = [];
  for (let i=0; i<count; i++) {
    const p = tau*i/count, q=tau*(i+fill)/count;
    const pt=(t,x)=>[x*Math.cos(t),x*Math.sin(t)];
    a.push(polygon([pt(p,r),pt(q,r),pt(q,r-line),pt(p,r-line)]));
  }
  return a;
}
function circularStripe(r,width) {
  const s = new T.Shape(), hole = new T.Path();
  s.absarc(0,0,r,0,tau,false);
  hole.absarc(0,0,r-width,0,tau,true);
  s.holes.push(hole);
  return s;
}

// Hand-drawn strokes, using a 4 by 6 grid with a baseline at y=0.
const outlines = {
  '<':[[3.9,.15],[.05,2.42],[.05,3.58],[3.9,5.85],[3.9,4.38],[1.38,3],[3.9,1.62]],
  '2':[[0,0],[0,1.05],[2.52,3.54],[2.78,4.05],[2.65,4.65],[2.25,4.94],[1.4,4.94],[.43,4.51],[.07,5.55],[1.26,6.03],[2.49,6.03],[3.46,5.61],[3.96,4.78],[3.96,3.87],[3.38,2.76],[1.51,1.07],[4,1.07],[4,0]],
  '5':[[.12,.33],[.12,1.45],[1.43,1.05],[2.3,1.05],[2.83,1.52],[2.83,2.28],[2.28,2.79],[.26,2.79],[.26,6],[3.8,6],[3.8,4.93],[1.38,4.93],[1.38,3.85],[2.69,3.85],[3.52,3.42],[3.99,2.65],[3.99,1.28],[3.28,.35],[2.34,-.03],[1.23,-.03]],
  '.':[[1.27,0],[2.73,0],[2.73,1.39],[1.27,1.39]],
  'T':[[0,6],[4,6],[4,5.14],[2.46,5.14],[2.46,0],[1.54,0],[1.54,5.14],[0,5.14]],
  'E':[[0,6],[4,6],[4,5.16],[.9,5.16],[.9,3.46],[3.48,3.46],[3.48,2.62],[.9,2.62],[.9,.84],[4,.84],[4,0],[0,0]],
  'N':[[0,0],[0,6],[.91,6],[3.12,1.94],[3.12,6],[4,6],[4,0],[3.09,0],[.88,4.06],[.88,0]],
  'A':[[0,0],[1.4,6],[2.6,6],[4,0],[3.08,0],[2.75,1.45],[1.25,1.45],[.92,0]],
  'R':[[0,0],[0,6],[2.93,6],[4,5.04],[4,3.34],[2.86,2.45],[4,0],[3.03,0],[1.84,2.4],[.89,2.4],[.89,0]],
  'g':[[0,2],[0,4.15],[.91,5],[4,5],[4,-.36],[2.91,-1.28],[.44,-1.28],[.44,-.44],[2.55,-.44],[3.08,.12],[3.08,1.1],[.88,1.1]]
};
function typeset(text,size) {
  const shapes = [], s = size/6;
  for (let i=0; i<text.length; i++) {
    const c=text[i], x=(i-(text.length-1)/2)*5.2;
    const place = (u,v) => [s*(x+u-2),s*(v-3)];
    const poly = points => polygon(points.map(([u,v])=>place(u,v)));
    if (c==='0'||c==='O') {
      const oval = poly([[0,1.71],[0,4.29],[.42,5.38],[1.26,6],[2.74,6],[3.58,5.38],[4,4.29],[4,1.71],[3.58,.62],[2.74,0],[1.26,0],[.42,.62]]);
      const cut = [[1.18,1.73],[1.18,4.27],[1.62,4.96],[2.38,4.96],[2.82,4.27],[2.82,1.73],[2.38,1.04],[1.62,1.04]];
      if (c==='O') oval.holes.push(poly(cut));
      else {
        oval.holes.push(poly([[1.18,3.15],...cut.slice(1,4),[2.82,4.53]]));
        oval.holes.push(poly([[2.82,2.85],...cut.slice(5),[1.18,1.47]]));
      }
      shapes.push(oval);
    } else {
      const shape = poly(outlines[c]);
      if (c==='A') shape.holes.push(poly([[1.4,2.26],[2,4.86],[2.6,2.26]]));
      if (c==='R') shape.holes.push(poly([[.89,3.26],[.89,5.18],[2.7,5.18],[3.12,4.8],[3.12,3.72],[2.58,3.26]]));
      if (c==='g') shape.holes.push(poly([[.92,2.44],[.92,3.66],[1.37,4.16],[3.08,4.16],[3.08,1.94],[1.37,1.94]]));
      shapes.push(shape);
    }
  }
  return solid(shapes,.046);
}

export function createStage(root, logo) {
  const materials = new Map();
  function put(parent, name, geo, color, x,y,z, noInk=false) {
    let material=materials.get(color);
    if (!material) {
      material = new T.MeshStandardMaterial({color,roughness:.78,metalness:0});
      material.name='Bench finish '+material.color.getHexString();
      materials.set(color,material);
    }
    const mesh = new T.Mesh(geo,material);
    mesh.name=name;
    mesh.position.set(x,y,z);
    if (noInk) mesh.userData.noInk=true;
    parent.add(mesh);
    return mesh;
  }
  function group(parent,name,x=0,y=0,z=0) {
    const g = new T.Group();
    g.name=name;
    g.position.set(x,y,z);
    parent.add(g);
    return g;
  }
  const bench=group(root,'Landing table');
  const mat=put(bench,'Landing mat',solid(rounded(520,520,20),3,8).translate(0,-1.5,0),0xfae9c6,5,-1.5,45);
  const ink=0x23263a;
  put(bench,'Mat binding',solid(rim(520,520,20,.64),.44,8),ink,5,-.421,45,true);
  put(bench,'Mat welt',solid(rim(514,514,17,.33),.021,8),0xe0cca7,5,.001,45,true);
  const stitches=[], seam=rounded(508,508,14), pts=seam.getSpacedPoints(632);
  for(let i=0;i<632;i++) {
    const p=pts[i];
    stitches.push(polygon([[p.x-.41,p.y],[p.x,p.y+.41],[p.x+.41,p.y],[p.x,p.y-.41]]));
  }
  put(bench,'Mat stitching',solid(stitches,.022),0x846f56,5,.001,45,true);
  put(bench,'Landing circle',solid(circularStripe(150,.55),.022,96),0xd0bc97,0,.001,0,true);
  put(bench,'Landing dashes',solid(dashRing(141,166,.35,.44),.022),0xcab591,0,.001,0,true);

  const scale=group(bench,'Pocket scale',0,0,140);
  scale.rotation.y=Math.PI/2;
  put(scale,'Scale base',casing(94,14,66,2.6),0xf8f5f0,6,7,0);
  put(scale,'Weighing plate',casing(88,2.4,60,.8),0xdfe3e8,6,15.2,0);
  put(scale,'Tray seam',solid(rim(82,54,2.4,.28),.026),0x9ba0ae,6,16.4,0,true);
  put(scale,'Scale control panel',casing(72,8.4,60,2.2),0xf7f5f1,-75,4.2,0);
  put(scale,'LCD surround',solid(rounded(27.5,14.5,1.85),.076),ink,-96,8.401,-3,true);
  put(scale,'LCD glass',solid(rounded(27,14,1.6),.05),0xcde7c3,-96,8.477,-3,true);
  const idle=put(scale,'Zero reading',typeset('0.0',5.98),ink,-93.1,8.53,-2.9,true);
  const read=put(scale,'Loaded reading',typeset('<250',5.98),ink,-95.7,8.2,-2.9,true);
  put(scale,'Gram indicator',typeset('g',2.95),ink,-83.67,8.53,-2.95,true);
  const button = new T.CylinderGeometry(2.04,2.19,.38,28);
  for (const [title,x] of [['ON',-103],['TARE',-91]]) {
    put(scale,'Scale '+title,button,0x3a3c48,x,8.59,11.5,true);
    put(scale,'Caption '+title,typeset(title,1.49),0x656571,x,8.42,15.85,true);
  }
  function setScale(on) {
    idle.position.y=on?8.22:8.53;
    read.position.y=on?8.53:8.22;
  }
  setScale(false);

  const rc=group(bench,'Radio controller',149,0,-14);
  rc.rotation.y=Math.PI/2;
  put(rc,'Radio case',casing(108,15,46,4.2),0x858790,0,7.5,0);
  put(rc,'Phone bracket',casing(76,6.4,8.4,1.5),0x61646f,0,16,-20.5);
  // The controller's own frame already carries the quarter-turn.
  const brand=logo(rc,0,15.04,-1.8,22,0xeef0f2);
  if (brand) brand.rotation.y=0;
  const striations=solid(dashRing(5.04,10,.09,.7),.05);
  const rays=[];
  for (let i=0;i<10;i++) {
    const a=tau*i/10, c=Math.cos(a),s=Math.sin(a);
    rays.push(polygon([[2.12,-.14],[4.56,-.21],[4.56,.21],[2.12,.14]].map(([x,y])=>[x*c-y*s,x*s+y*c])));
  }
  const grooves=solid(rays,.043);
  const shaft=new T.CylinderGeometry(2,2,6.5,16);
  const seat=new T.CylinderGeometry(8.2,8.22,.095,36);
  const key=new T.CylinderGeometry(1.96,2,.24,24);
  const cap=new T.LatheGeometry([[0,20.83],[3.46,20.83],[4.9,21.48],[5.72,24.04],[5.05,24.8],[0,24.8]].map(([x,y])=>new T.Vector2(x,y)),28);
  // A lathe with poles has a collapsed half-quad at either end of every strip.
  const idx=cap.index.array, kept=[];
  for (let i=0;i<idx.length;i+=3) {
    const ring=[idx[i]%6,idx[i+1]%6,idx[i+2]%6];
    if (ring.filter(r=>r===0||r===5).length<2) kept.push(idx[i],idx[i+1],idx[i+2]);
  }
  cap.setIndex(kept);
  for (const x of [-1,1]) {
    const side=x<0?'Left':'Right';
    const stick=group(rc,side+' joystick',x*35,0,1.5);
    put(stick,side+' socket',seat,0x3b3d49,0,15.05,0,true);
    put(stick,side+' shaft',shaft,0xd8dbe0,0,18.25,0);
    put(stick,side+' thumb pad',cap,0x636570,0,0,0);
    put(stick,side+' thumb pad rim',striations,0x494951,0,24.801,0,true);
    put(stick,side+' radial grips',grooves,0x464855,0,24.801,0,true);
    put(rc,side+' mode key',key,0x3a3c48,x*18,15.12,13,true);
  }
  put(rc,'Radio power button',solid(rounded(7,2.4,1.19),.21),0x363842,0,15,14.5,true);
  const lamp = new T.CylinderGeometry(.53,.56,.15,16);
  for (let n=0;n<4;n++) put(rc,'Charge LED '+(n+1),lamp,n<3?0x60da90:0x4a4e58,n*2-3,15.075,18.35,true);
  return {mat,setScale};
}
