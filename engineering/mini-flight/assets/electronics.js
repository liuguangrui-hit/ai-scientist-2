// Dimensions in millimetres. View from the right front, Y up, +Z at the nose.
// All silkscreen, trace and label paths have a physical, editable thickness.
import * as T from './three.module.js';

const TAU=2*Math.PI;
const markingBasis=new T.Matrix4().makeBasis(
  new T.Vector3(0,0,-1), new T.Vector3(-1,0,0), new T.Vector3(0,1,0));
function round(w,d,r) {
  const a=w/2,b=d/2;
  return new T.Shape().moveTo(-a+r,-b).lineTo(a-r,-b)
    .quadraticCurveTo(a,-b,a,-b+r).lineTo(a,b-r)
    .quadraticCurveTo(a,b,a-r,b).lineTo(-a+r,b)
    .quadraticCurveTo(-a,b,-a,b-r).lineTo(-a,-b+r)
    .quadraticCurveTo(-a,-b,-a+r,-b);
}
function disc(x,y,r,hole=false) {
  const p=hole ? new T.Path() : new T.Shape();
  p.absarc(x,y,r,0,TAU,hole);
  return p;
}
const raised=(shape,h,segments=4)=>{
  const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:segments,steps:1});
  g.clearGroups();
  return g;
};
function flat(shape,h) {return raised(shape,h,8).rotateX(-Math.PI/2)}
function slab(w,d,h,b) {
  const g=new T.ExtrudeGeometry(round(w-2*b,d-2*b,Math.min(.38,b)),{
    depth:h-2*b,bevelSegments:1,bevelThickness:b,bevelSize:b,curveSegments:2
  });
  g.clearGroups();
  return g.translate(0,0,b).rotateX(-Math.PI/2);
}
// Narrow stencil strokes for the small silkscreen printing and the battery decal.
const glyph={
  A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',
  G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',
  M:'57755',N:'57775',O:'25552',P:'65644',Q:'25573',R:'65655',
  S:'34216',T:'72222',U:'55552',V:'55552',W:'55775',X:'55255',
  Y:'55222',Z:'71247','1':'26227','2':'61247','3':'61216','4':'55711',
  '5':'74616','6':'34652','7':'71222','8':'25252','9':'25316','0':'75557',
  '-':'00700','.':'00002',' ':'00000'
};
function lettering(text,width,height) {
  const dx=width/(text.length*4-1),dy=height/5,polys=[];
  // Join the neighbouring pixels in each row into a single closed stroke.
  for (let i=0;i<text.length;i++) {
    const gr=glyph[text[i]];
    for(let j=0;j<5;j++) {
      const mask=Number(gr[j]);
      for(let k=0;k<3;) {
        if(!(mask & (4>>k))) {k++;continue}
        const from=k;
        while(k<3 && (mask & (4>>k))) k++;
        const left=-width*.5+dx*(4*i+from),right=left+dx*(k-from);
        const top=height*.5-dy*j,bottom=top-dy;
        polys.push(new T.Shape().moveTo(left,bottom).lineTo(right,bottom)
          .lineTo(right,top).lineTo(left,top).closePath());
      }
    }
  }
  return raised(polys,.03,1).applyMatrix4(markingBasis);
}
function badge(w) {
  const d=new T.Shape().moveTo(-.08,.34).lineTo(-.08,-.22)
    .lineTo(-.29,-.22).bezierCurveTo(-.56,-.22,-.56,.14,-.29,.14)
    .lineTo(-.23,.14).lineTo(-.23,.34).closePath();
  d.holes.push(disc(-.295,-.04,.067,true));
  const j=new T.Shape().moveTo(-.01,.14).lineTo(.15,.14).lineTo(.15,-.19)
    .quadraticCurveTo(.15,-.37,-.05,-.37).lineTo(-.13,-.37)
    .lineTo(-.13,-.25).lineTo(-.082,-.25).quadraticCurveTo(-.01,-.25,-.01,-.19).closePath();
  const i=new T.Shape().moveTo(.22,.14).lineTo(.38,.14)
    .lineTo(.38,-.22).lineTo(.22,-.22).closePath();
  return raised([d,j,i,disc(.07,.27,.08),disc(.3,.27,.08)],.035,8)
    .scale(w,w,1).applyMatrix4(markingBasis);
}

export function electronics(fc,gps,bat) {
  const mats=new Map(),prefix=new Map([[fc,'FC'],[gps,'GNSS'],[bat,'Battery']]);
  const mat=(name,color,roughness=.64,metalness=.08)=>{
    if(!mats.has(name)) {
      const m=new T.MeshStandardMaterial({color,roughness,metalness});
      m.name='Electronics.'+name;
      mats.set(name,m);
    }
    return mats.get(name);
  };
  const mask=mat('Jade mask',0x538f79),trace=mat('Masked copper',0x6fa792),
    via=mat('Brass',0xe7bc6a,.42,.38),ceramic=mat('Ceramic',0xf0ebdc),
    tin=mat('Tin',0xbfc6d0,.39,.44),black=mat('Epoxy',0x232533),
    dark=mat('Graphite',0x414651),white=mat('Silk',0xeff2ea),
    label=mat('Decal',0xf8f7f5),ink=mat('Ink',0x202338),
    shield=mat('Shield',0xdce0e8,.4,.31),gray=mat('Grey ink',0x848b97);
  function put(root,id,g,m,x,y,z) {
    const mesh=new T.Mesh(g,m);
    mesh.name=prefix.get(root)+'.'+id;
    mesh.position.set(x,y,z);
    root.add(mesh);
    return mesh;
  }
  const box=(p,id,m,x,y,z,w,h,d)=>put(p,id,new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
  const can=(p,id,m,x,y,z,r,h)=>put(p,id,new T.CylinderGeometry(r,r,h,20),m,x,y+h/2,z);
  const print=(p,id,m,x,y,z,t,w,h)=>put(p,id,lettering(t,w,h),m,x,y,z);
  function annulus(p,id,m,x,y,z,r,ri,t) {
    const shape=disc(0,0,r);
    shape.holes.push(disc(0,0,ri,true));
    return put(p,id,flat(shape,t),m,x,y,z);
  }
  // Four real drill holes. Pole centres relative to the assembled airframe
  // are X=+/-20, Z=-9 and +43. The PCB datum is the underside.
  const card=round(46,58,3);
  const sides=[-1,1];
  for(const a of sides)for(const b of sides) {
    const x=a*20,z=b*26,id=(a>0?'R':'L')+(b>0?'F':'B');
    card.holes.push(disc(x,-z,1.02,true));
    annulus(fc,id+'.Top pad',via,x,1.6,z,2.18,1.02,.055);
    annulus(fc,id+'.Bottom pad',via,x,-.038,z,2.18,1.02,.038);
    can(fc,id+'.Stud',tin,x,.14,z,.95,1.515);
    can(fc,id+'.Screw',tin,x,1.655,z,1.47,.36);
    box(fc,id+'.Slot',dark,x,2.015,z,1.77,.035,.32).rotation.y=.49;
  }
  put(fc,'Flight controller substrate',flat(card,1.6),mask,0,0,0);
  const trackGeom=[];
  function wire(x0,z0,x1,z1,w) {
    const l=Math.hypot(x1-x0,z1-z0);
    const strip=new T.BoxGeometry(l,.021,w);
    strip.rotateY(-Math.atan2(z1-z0,x1-x0)).translate((x0+x1)/2,0,(z0+z1)/2);
    trackGeom.push(strip);
  }
  // Flat, right-angle routing follows each motor driver bank.
  for(const a of sides)for(const b of sides)for(let k=0;k<4;k++) {
    const x=a*(16.6+.73*k),z=b*(7.5-1.3*k);
    wire(x,b*19,x,z,.18);
    wire(x,z,a*(11.7+.7*k),z,.18);
    wire(a*(11.7+.7*k),z,a*(11.7+.7*k),b*1.1,.18);
  }
  const traceGeo=new T.BufferGeometry();
  const pos=[],norm=[];
  for(const s of trackGeom) {
    const q=s.toNonIndexed();
    pos.push(...q.attributes.position.array);norm.push(...q.attributes.normal.array);
    q.dispose();s.dispose();
  }
  traceGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  traceGeo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
  put(fc,'ESC routing',traceGeo,trace,0,1.611,0);
  // Metal processor shield, IMU package, crystal and camera ribbon receptacle.
  put(fc,'Processor shield skirt',slab(18.5,19,1.48,.3),tin,0,1.6,5.3);
  put(fc,'Shield cap',flat(round(18,18.5,.54),.2),shield,0,3.08,5.3);
  put(fc,'Shield badge',badge(7.8),gray,-1.45,3.28,5.3);
  print(fc,'Processor type',gray,3.28,3.28,5.3,'SOC',4.8,1.48);
  put(fc,'Inertial sensor',slab(5.6,5.8,1.7,.22),black,-13.3,1.6,4.7);
  can(fc,'IMU index',gray,-15.2,3.3,6.5,.38,.035);
  print(fc,'IMU ID',white,-18.5,1.63,4.8,'IMU',5.45,1.72);
  put(fc,'Clock',slab(2.3,5.3,1.28,.28),tin,11.33,1.6,-12);
  put(fc,'FFC',slab(13.3,3.26,1.6,.28),dark,0,1.6,26.3);
  box(fc,'Latch',black,0,3.2,27.32,12.6,.24,.9);
  for(let j=0;j<10;j++)box(fc,'FFC pin '+j,via,j-4.5,1.6,24.2,.45,.185,.94);
  put(fc,'Board badge',badge(8.8),white,16,1.631,2.8);
  const mos=new T.BoxGeometry(2.14,.76,3.2);
  let n=0;
  for(const b of [1,-1])for(const a of sides) {
    const pre='M'+(++n)+'.';
    put(fc,pre+'Socket',slab(6.64,3.54,1.85,.35),white,a*14,1.6,b*25);
    for(let k=-1;k<=1;k++) {
      const x=a*(14+1.63*k);
      box(fc,pre+'Terminal '+(k+2),via,x,3.45,b*25.45,.81,.21,1.15);
      put(fc,pre+'MOSFET '+(k+2),mos,black,a*(10.15+3.1*k),1.98,b*18.9);
    }
    box(fc,pre+'Gate driver',black,a*8.84,1.6,b*24.7,2.86,.92,3.75);
    print(fc,pre+'ID',white,a*17.4,1.625,b*17,'M'+n,4.23,1.82);
  }
  for(let k=0;k<9;k++) {
    const x=(k%3-1)*4+Math.floor(k/3)*.43,z=-6.6-Math.floor(k/3)*2.74;
    box(fc,'Termination '+k,tin,x,1.6,z,1.13,.31,1.86);
    box(fc,'Passive '+k,k%2===0?dark:gray,x,1.91,z,1.15,.17,1.04);
  }
  for(let k=0;k<10;k++) can(fc,'Test point '+k,via,(k%5-2)*3.3,-.08,11*Math.floor(k/5)+2,.59,.08);
  box(fc,'Flash',black,0,-1.2,16.6,6.62,1.2,4.73);
  // GNSS daughterboard with soldered coax feed, patch and two support bosses.
  const green=mat('Blue green mask',0x456f65);
  put(gps,'Daughterboard',flat(round(22,24,1.86),1.2),green,0,-.6,0);
  put(gps,'Ceramic patch',slab(16,16,4,.56),ceramic,0,.6,0);
  put(gps,'Patch margin',flat(round(12.4,12.4,.66),.055),gray,0,4.6,0);
  put(gps,'Patch electrode',flat(round(11.76,11.76,.45),.075),shield,0,4.655,0);
  can(gps,'Feed',via,-1.65,4.73,-1.65,.84,.055);
  can(gps,'Antenna contact',via,-8.81,.6,9.47,1.28,.12);
  print(gps,'GNSS ID',white,9.4,.6,0,'GNSS',7.6,1.57);
  box(gps,'LNA',black,-5.1,.6,-9.47,3.08,1.02,2.4);
  for(const side of sides) {
    const tag=side<0?'A':'B';
    can(gps,'Standoff '+tag,tin,side*8,-6.85,side*9,1.48,6.25);
    can(gps,'Mount '+tag,via,side*8,.6,side*9,.9,.13);
  }
  put(gps,'RF screen',slab(11.56,12.2,1.6,.22),tin,0,-2.2,0);
  // Two-shell battery with an engraved seam, residual charge LEDs and side catches.
  const body=mat('Battery case',0xb7bdc7),foot=mat('Battery foot',0x9da3ae),
    led=mat('Charge LED',0x63e7ab),alert=mat('Caution',0xf4c755);
  put(bat,'Main casing',slab(42,72,.78,.28),body,0,9.22,0);
  put(bat,'Bottom moulding',slab(42,72,.78,.28),foot,0,-10,0);
  const wrap=mat('Cell sleeve',0x286b69,.41,.3),ceramicRib=mat('Cell divider',0xd4aa6c);
  box(bat,'Thermal rib',ceramicRib,0,-9.22,0,1.2,18.44,67.5);
  for (const sign of [-1,1]) {
    box(bat,'Guide',body,sign*20.48,-9.22,0,1.04,18.44,71);
    box(bat,'End cap',foot,0,-9.22,sign*35.36,40,18.44,1.28);
    put(bat,'18650',new T.CylinderGeometry(9,9,64,48).rotateX(Math.PI/2),wrap,sign*9.95,0,0);
    for (const end of [-1,1])put(bat,'Ni terminal',new T.CylinderGeometry(8.72,8.72,.5,48).rotateX(Math.PI/2),tin,sign*9.95,0,end*32.25);
  }
  put(bat,'Label',flat(round(34,50,2.16),.084),label,0,10,2);
  put(bat,'Battery mark',badge(20),ink,-1.92,10.084,15.1);
  print(bat,'Title',ink,-8.68,10.084,-10.91,'INTELLIGENT',18.6,2.51);
  print(bat,'Battery type',ink,-4.76,10.084,-10.95,'FLIGHT BATTERY',20.4,2.51);
  box(bat,'Divider',gray,-1.54,10.084,-10.77,.26,.03,20);
  print(bat,'Cell chemistry',gray,12.56,10.084,-10.5,'LI-ION  7.2 V',18.9,1.73);
  const triangle=raised(new T.Shape().moveTo(-1.8,-1.7).lineTo(1.8,-1.7).lineTo(0,1.58).closePath(),.04)
    .applyMatrix4(markingBasis);
  for(let k=0;k<4;k++) {
    const z=-3.63-4.77*k;
    put(bat,'Warning '+(k+1),triangle,alert,6.55,10.084,z);
    box(bat,'Pictogram '+(k+1),dark,6.57,10.124,z,1.27,.03,.32);
    can(bat,'LED bezel '+k,dark,7.85-3.4*k,10,-32,1.09,.066);
    can(bat,'LED '+k,k===3?foot:led,7.85-3.4*k,10.066,-32,.76,.115);
  }
  can(bat,'Button bezel',dark,-9.4,10,-32,2.01,.118);
  can(bat,'Power key',foot,-9.4,10.118,-32,1.43,.254);
  for(const side of sides) {
    const tag=side<0?'A':'B';
    const clip=put(bat,'Release '+tag,flat(round(8.8,6.86,1.27),.26),dark,side*21,.86,-29.5);
    clip.rotation.z=-side*Math.PI/2;
    for(let k=0;k<3;k++)box(bat,'Grip '+tag+k,black,side*21.33,-1.52+2.1*k,-29.5,.14,.51,4.6);
  }
  box(bat,'Power port',dark,0,-4.53,36.1,16.3,5.38,.2);
  for(let j=0;j<7;j++)box(bat,'Contact '+j,via,2.04*(j-3),-3.69,36.31,1.2,3.32,.22);
}
