// Removable upper deck and axial fan cartridges. Model space is millimetres.
// Local X,Z profiles are drawn in plan. The three extraction pivots are siblings.
import * as T from '../vendor/three.module.js?v=1.1.0';

const tau = Math.PI * 2;
function mount(parent, item, name, x=0, y=0, z=0) {
  item.name = name;
  item.position.set(x,y,z);
  parent.add(item);
  return item;
}
function solid(parent,name,geometry,material,x=0,y=0,z=0) {
  return mount(parent, new T.Mesh(geometry,material), name,x,y,z);
}
function metal(name,color,metalness,roughness) {
  return new T.MeshStandardMaterial({name,color,metalness,roughness});
}
function clipped(w,d,b) {
  const x=w/2, z=d/2;
  return [[-x+b,-z],[x-b,-z],[x,-z+b],[x,z-b],[x-b,z],[-x+b,z],[-x,z-b],[-x,-z+b]];
}
const shift=(profile,x,z)=>profile.map(([i,k])=>[i+x,k+z]);
function plate(profile, depth, bevel, holes=[]) {
  const plan=(a,hole=false)=>{
    const path=a.map(([x,z])=>new T.Vector2(x,-z));
    // Three's bevel normal points to the left of the oriented contour.
    return T.ShapeUtils.isClockWise(path)===hole ? path.reverse() : path;
  };
  const outline=new T.Shape(plan(profile));
  outline.holes=holes.map(h=>new T.Path(plan(h,true)));
  // Keep the outer wall on the drawing dimension, including the inside of each opening.
  const g=new T.ExtrudeGeometry(outline,{
    depth:depth-2*bevel,steps:1,bevelEnabled:bevel>0,bevelSegments:1,
    bevelOffset:-bevel,bevelSize:bevel,bevelThickness:bevel
  });
  g.rotateX(-Math.PI/2).translate(0,bevel-depth/2,0);
  g.clearGroups();
  return g;
}

function cappedTube(curve,steps,radius,sides) {
  const g=new T.TubeGeometry(curve,steps,radius,sides,false);
  const indices=Array.from(g.index.array);
  const pos=Array.from(g.attributes.position.array);
  const normals=Array.from(g.attributes.normal.array);
  for(const t of [0,1]){
    const ring=t*steps*(sides+1),start=pos.length/3;
    const outward=curve.getTangentAt(t).multiplyScalar(t?1:-1);
    for(let i=0;i<sides;i++) {
      const k=3*(ring+i);
      pos.push(pos[k],pos[k+1],pos[k+2]);
      normals.push(...outward.toArray());
    }
    for(let i=1;i<sides-1;i++) {
      if(t)indices.push(start,start+i+1,start+i);
      else indices.push(start,start+i,start+i+1);
    }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  g.deleteAttribute('uv');g.setIndex(indices);
  return g;
}
// Turn a section (radius, height) about Y. Share the poles instead of emitting
// a triangle strip of zero-area faces at the centre of the shaft.
function turned(profile,segments=96) {
  const pos=[],idx=[];
  const rings=profile.map(([r,y])=>{
    const row=[];
    for(let i=0;i<(r===0?1:segments);i++){
      const a=tau*i/segments;
      row.push(pos.length/3);
      pos.push(r*Math.cos(a),y,r*Math.sin(a));
    }
    return row;
  });
  const closed=profile[0][0]>0;
  for(let k=0;k<rings.length-(closed?0:1);k++){
    const lo=rings[k],hi=rings[(k+1)%rings.length];
    for(let i=0;i<segments;i++){
      const j=(i+1)%segments;
      const a=lo[i%lo.length],b=lo[j%lo.length],c=hi[i%hi.length],d=hi[j%hi.length];
      if(a!==b) idx.push(a,c,b);
      if(c!==d) idx.push(b,c,d);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setIndex(idx);g.computeVertexNormals();return g;
}

// Two cambered skins, swept back from the root and twisted at the tip.
// The chord overlaps its neighbour in plan; the pitch separates them in height.
function impellerVane(count) {
  const p=[], ix=[], strips=22, chords=10, row=chords+1, face=(strips+1)*row;
  const next=(a,b,c,d)=>ix.push(a,b,c,a,c,d);
  for(const sign of [1,-1])for(let i=0;i<=strips;i++)for(let j=0;j<=chords;j++){
    const u=i/strips,v=j/chords;
    const r=18.8+u*(42.85-2.2*Math.pow(v,5)-.7*Math.pow(1-v,6));
    const a=.87*u+.44*u*(1-u)+(v-.5)*(tau/count)*(1.08+.07*Math.sin(Math.PI*u)-.23*u**4);
    const camber=(1+u)*5.9*v*(1-v);
    const y=1.15+u*1.4+(.5-v)*(13.4+2.8*u)+camber+sign*(.36+.84*v*(1-v)-.12*u);
    p.push(r*Math.cos(a),y,r*Math.sin(a));
    if(i<strips && j<chords) {
      const n=p.length/3-1;
      if(sign===1) next(n,n+1,n+row+1,n+row);
      else next(n,n+row,n+row+1,n+1);
    }
  }
  function edge(a,b) { next(b,a,a+face,b+face); }
  for(let j=0;j<chords;j++){
    edge(j,j+1);
    edge(strips*row+j+1,strips*row+j);
  }
  for(let i=0;i<strips;i++) {
    edge(i*row+chords,(i+1)*row+chords);
    edge((i+1)*row,i*row);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();return g;
}

export function buildLid(root,logo) {
  const aluminium=metal('Deck | satin alloy',0xb6bcc7,.65,.32);
  const badge=metal('Inlay | pearl enamel',0xe8e4df,.23,.32);
  const nickel=metal('Fastener | nickel',0xe0e6ed,.86,.21);
  const oxide=metal('Inset | graphite',0x282931,.47,.36);
  const recess=metal('Socket | shadow',0x101014,.12,.52);
  const polymer=metal('Impeller | carbon nylon',0x191b20,.24,.35);
  const housing=metal('Fan guard | black satin',0x24252a,.26,.48);
  const shaft=metal('Shaft | gunmetal',0x51525d,.60,.36);
  const green=metal('Power | lime diffuser',0xa5ef00,.11,.31);
  green.emissive.setHex(0x78e000);green.emissiveIntensity=.64;
  const lid=mount(root,new T.Group(),'Upper deck',0,144.5,0);
  const fans=[],rotors=[];
  // The front edge steps back between the two handle rails. Open pockets at
  // three corners leave diagonal braces. The fourth corner supports the trim.
  const outline=[[-228,-101],[228,-101],[228,84],[78,84],[57,68],[-57,68],[-78,84],[-228,84]];
  const left=[[-210,-36],[-167,-85],[-110,-85],[-69,-36],[-69,31],[-106,66],[-168,66],[-210,28]];
  const right=[[69,-34],[108,-78],[168,-78],[210,-34],[210,28],[168,66.5],[105,66.5],[69,31]];
  const corners=[
    [[-216,-87],[-184,-87],[-216,-52]],
    [[216,-85],[182,-85],[216,-49]],
    [[-216,43],[-183,72],[-216,72]]
  ];
  const duct=shift(clipped(158,26,5.3),8,-75);
  const latch=[[-119,78],[-112,72],[-99,72],[-92,78]];
  solid(lid,'Machined deck | open fan windows',plate(outline,10.1,1.85,[left,right,...corners,duct,latch]),aluminium,0,.45,0);
  const blank=plate(clipped(132,106,14),5.8,2.1);
  solid(lid,'Inset bezel | shadow reveal',plate(clipped(130,105,13.5),1.4,.48),oxide,0,6.2,4.5);
  solid(lid,'Identification plate | ceramic finish',blank,badge,0,9.8,4.5);
  logo(lid,0,12.76,2.3,101,true);
  // A round light guide follows the two mitres on the leading edge only.
  const lightPath=[
    [-67,39],[-67,44],[-66,47],[-63,50],[-57,56],[-54,58],[-49,58.7],
    [49,58.7],[54,58],[57,56],[63,50],[66,47],[67,44],[67,39]
  ];
  const guide=new T.CatmullRomCurve3(lightPath.map(([x,z])=>new T.Vector3(x,6.28,z)));
  solid(lid,'Forward light pipe',cappedTube(guide,76,1.12,10),green);
  // Stamped black backing follows the octagons but has circular through-bores.
  for(const sign of [-1,1]) {
    const poly=(sign<0?left:right).map(([x,z])=>[(x-137*sign)*1.032,z*1.032]);
    const aperture=Array.from({length:96},(_,i)=>[65.43*Math.cos(tau*i/96),65.43*Math.sin(tau*i/96)]);
    solid(lid,sign<0?'Port throat':'Starboard throat',plate(poly,.9,.14,[aperture]),oxide,137*sign,-5.05,0);
  }
  // The rear vent is open. A pair of cross rails supports the thin vertical fins.
  const vent=mount(lid,new T.Group(),'Rear vent',8,0,-75);
  const longFin=new T.BoxGeometry(.76,5.8,26.1), shortFin=new T.BoxGeometry(.76,5.8,16);
  for(let i=-40;i<=40;i++) {
    const x=i*1.92;
    solid(vent,'Louvre '+(41+i),Math.abs(x)>73?shortFin:longFin,oxide,x,-.44);
  }
  const bar=new T.BoxGeometry(158,1.22,1.7);
  for(const z of [-6.5,0,6.5]) solid(vent,'Vent support '+z,bar,recess,0,-3.92,z);

  const screws=mount(lid,new T.Group(),'Captive socket screws');
  const head=turned([[0,0],[2.61,0],[2.89,.18],[2.89,1.62],[2.51,1.99],[1.37,1.99],[1.15,1.8],[1.15,.98],[0,.98]],24);
  const drive=new T.CylinderGeometry(1.28,1.28,.4,6);
  function fastener(x,z,y) {
    const id=screws.children.length/2+1;
    solid(screws,'Fastener '+id,head,nickel,x,y,z);
    solid(screws,'Hex recess '+id,drive,recess,x,y+1.39,z);
  }
  for(const [x,z] of [
    [-221,-92],[-218,-45],[-218,34],[-221,77],[-173,71],[-105,68.6],
    [-48,-92],[79,-92],[101,-86],[172,-84],[221,-91],[218,-40],[218,32],
    [221,75],[171,74],[109,74]
  ]) fastener(x,z,5.5);
  for(const sign of [-1,1]) {
    fastener(sign*50,-41.4,12.7);
    fastener(sign*59,20,12.7);
  }
  const n=13;
  const vane=impellerVane(n);
  const shell=turned([[62.1,-15],[63.4,-15],[64,-14.4],[64,7.93],[63.71,8.35],[62.59,8.35],[62.13,7.91],[62.13,-12.7],[61.86,-13.65]],128);
  const bell=turned([[0,-7.5],[18.1,-7.5],[19.25,-6.6],[19.25,8.98],[19.05,10.05],[18.4,10.68],[16.5,11.05],[15,11.44],[10,12.65],[5,13.25],[0,13.35]]);
  const motor=turned([[0,-14.88],[17.2,-14.88],[18.41,-14.02],[18.41,-9.21],[17.38,-8.31],[0,-8.31]],64);
  const bush=new T.CylinderGeometry(4.6,4.6,1.2,32);
  const axle=new T.CylinderGeometry(3.62,3.62,.54,40);
  const led=new T.TorusGeometry(18.04,1.46,14,96).rotateX(Math.PI/2);
  const strut=plate(clipped(47,4.45,1.12),3.48,.46);
  for(const sign of [-1,1]) {
    const side=sign<0?'Left':'Right';
    const fan=mount(root,new T.Group(),side+' fan cartridge',sign*137,125,0);
    const rotor=mount(fan,new T.Group(),side+' impeller');
    fans.push(fan);rotors.push(rotor);
    solid(fan,side+' stationary shroud',shell,housing);
    solid(fan,side+' motor base',motor,housing);
    solid(fan,side+' bearing',bush,shaft,0,-7.91);
    for(let i=0;i<4;i++) {
      const a=tau*(i+.5)/4;
      solid(fan,'Motor stay '+(i+1),strut,housing,39.78*Math.cos(a),-12.57,39.78*Math.sin(a)).rotation.y=-a+.128;
    }
    solid(rotor,'Crowned hub',bell,polymer);
    solid(rotor,'Diffuser ring',led,green,0,11.95);
    solid(rotor,'Centre pin',axle,shaft,0,13.57);
    for(let i=0;i<n;i++)solid(rotor,'Swept blade '+(i+1),vane,polymer).rotation.y=tau*i/n;
  }
  return {lid,fans,rotors};
}
