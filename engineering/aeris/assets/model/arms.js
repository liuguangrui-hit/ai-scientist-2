import * as T from '../vendor/three.module.js?v=1.1.0';
import { box, cyl, group, mat, mesh } from './parts.js?v=1.1.0';

// Millimetres in the local aircraft coordinate system. Each motor sits on the
// positive X axis of its own hinge frame. Left and right assemblies use pure
// rotations, so the GLB needs neither reflected transforms nor inverted faces.
const PI = Math.PI, TAU = 2*PI, R = 58, PIN = 3.7;
const smooth = (a,b,x) => { const u = T.MathUtils.clamp((x-a)/(b-a),0,1); return u*u*(3-2*u); };
const lerp = T.MathUtils.lerp;

function propGeometry(hand) {
  const sections = [
    [0,4.4,1.9],[3,4.6,1.8],[11,6.6,1.65],[24,9.2,1.5],
    [34,9.7,1.38],[43,8.8,1.24],[49,6.65,1.12],[52,4.35,.91],
    [53.5,2.4,.75],[R-PIN,.6,.37]
  ];
  const chord = new T.CatmullRomCurve3(sections.map(v=>new T.Vector3(...v)));
  const s = Array.from({length:57}, (_,i)=>chord.getPoint(i/56));
  const xyz = (section,u,v,offset=0) => {
    const {x,y:width,z:depth}=section, q=x/(R-PIN), z=u*width*.5;
    const angle=hand*(.173-.132*q);
    const y=v*depth*.5+Math.min(.24,.22*depth)*(1-u*u)+offset;
    return [x,y*Math.cos(angle)-z*Math.sin(angle)+q*q*.34,
      z*Math.cos(angle)+y*Math.sin(angle)+hand*.69*q*q];
  };
  const N=16, p=[], f=[];
  for (let i=0;i<s.length;i++) for (let j=0;j<N;j++) {
    const a=TAU*j/N;
    p.push(...xyz(s[i],Math.cos(a),Math.sin(a)));
    if(i>0) {
      const k=(i-1)*N+j, l=(i-1)*N+(j+1)%N;
      f.push(k,k+N,l+N,k,l+N,l);
    }
  }
  for(const k of [0,s.length-1]){
    const base=p.length/3;
    p.push(...p.slice(3*k*N,3*(k+1)*N),...xyz(s[k],0,0));
    for(let j=0;j<N;j++){
      const a=base+j,b=base+(j+1)%N;
      if(k===0)f.push(base+N,a,b);else f.push(base+N,b,a);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3)); geo.setIndex(f);
  geo.computeVertexNormals();
  const patch=new T.BufferGeometry(), pp=[],ff=[];
  for(let i=0;i<=5;i++){
    const section=chord.getPoint(.669+.091*i/5);
    for(let j=0;j<=10;j++){
      const u=.79*(j/5-1);
      pp.push(...xyz(section,u,Math.sqrt(1-u*u),.065));
      if(i*j) {const k=(i-1)*11+j-1; ff.push(k,k+1,k+12,k,k+12,k+11);}
    }
  }
  patch.setAttribute('position',new T.Float32BufferAttribute(pp,3));
  patch.setIndex(ff);patch.computeVertexNormals();
  return {geo,patch};
}

function motorSleeve() {
  const p=[],n=[],f=[],r=11.28,inner=10.45;
  function vert(a,y,radius,da=0) {
    p.push(radius*Math.cos(a), y, radius*Math.sin(a));
    n.push(Math.cos(a+da),0,Math.sin(a+da));
  }
  function quad(){
    const k=p.length/3-4;
    f.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  for(let i=0;i<12;i++){
    const a=i*TAU/12+.046,b=(i+1)*TAU/12-.046;
    for(let j=0;j<7;j++){
      const u=lerp(a,b,j/7),v=lerp(a,b,(j+1)/7);
      vert(u,-4,r);vert(u,.6,r);vert(v,-4,r);vert(v,.6,r);quad();
    }
    vert(a,-4,inner,-PI/2);vert(a,.6,inner,-PI/2);
    vert(a,-4,r,-PI/2);vert(a,.6,r,-PI/2);quad();
    vert(b,-4,r,PI/2);vert(b,.6,r,PI/2);
    vert(b,-4,inner,PI/2);vert(b,.6,inner,PI/2);quad();
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  g.setIndex(f);return g;
}

function exposureDisc() {
  const g=new T.RingGeometry(.1,R,96,32);
  const v=g.getAttribute('position'),colors=[];
  for (let i=0;i<v.count;i++) {
    const t=Math.hypot(v.getX(i),v.getY(i))/R;
    const w=(.24+.76*smooth(.1,.82,t))*(1-smooth(.79,1,t));
    colors.push(1,1,1,w);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,4));
  g.rotateX(-PI/2);
  return g;
}

export function buildArms(root,part) {
  const graphite=mat('Motor | satin graphite',0x393d40,.37,.46);
  const bell=mat('Motor | turned rim',0x51555a,.46,.37);
  const leg=mat('Strut | dark polymer',0x45494d,.22,.5);
  const sole=mat('Foot | soft rubber',0x26272a,.02,.83);
  const recess=mat('Recess | inset',0x15171b,.08,.59);
  const spar=mat('Beam | satin alloy',0x797e80,.29,.49);
  const inlay=mat('Beam | raised rib',0x929799,.29,.49);
  const pin=mat('Axle | machined steel',0xa5aab0,.53,.36);
  const carbon=mat('Prop | carbon',0x34383b,.17,.47);
  const stripe=mat('Prop | safety band',0xe3e6e7,.08,.47);
  const blur=new T.MeshBasicMaterial({color:0x46484a,transparent:true,opacity:0,
    vertexColors:true,depthWrite:false,side:T.DoubleSide});
  blur.name='Realtime | exposure';blur.forceSinglePass=true;
  const discGeo=exposureDisc(), vents=motorSleeve();
  const props=[propGeometry(-1),propGeometry(1)], axes=[], rotors=[];
  const pivot=55.75, dx=136-pivot, baseSpan=Math.hypot(dx,48);
  let curSpan = baseSpan;

  for(const end of [1,-1])for(const side of [-1,1]) {
    const front=end===1, right=side===1, hand=end*side;
    const label=(front?'Front':'Rear')+' '+(right?'right':'left');
    const arm=part(root,label+' arm',side*pivot,front?-6:-21,end*52);
    const bearing=group(arm,'Folding joint');
    const shaft=group(bearing,'Carbon spar');
    const knuckle = cyl(shaft,'Hinge knuckle',8.9,9.2,12,graphite);
    const pivotCap = cyl(shaft,'Pivot cap',5.85,5.95,.54,spar,0,6.20);
    const driveSlot = box(shaft,'Pivot drive slot',6,.25,1.04,.12,recess,0,6.47,0);
    const pivotBear = cyl(shaft,'Pivot bearing',5.7,5.5,.96,bell,0,-6.3,0);
    const boom = box(shaft,'Boom',baseSpan-11.4,10.5,13.6,4.45,spar,baseSpan*.5-.82);
    const spine = box(shaft,'Spine',baseSpan-26,.68,6.6,.31,inlay,baseSpan*.5-.5,5.47);
    const motor=group(shaft,'Brushless motor',baseSpan,0,0);
    cyl(motor,'Lower bell',11.28,11.23,3.8,graphite,0,-5.9,0,96);
    cyl(motor,'Upper bell',11.22,11.28,4.65,graphite,0,2.925,0,96);
    cyl(motor,'Inset stator',10.6,10.6,4.66,recess,0,-1.7,0,64);
    mesh(motor,'Cooling slots',vents,graphite);
    cyl(motor,'Motor shoulder',10.75,11.22,2.4,bell,0,6.45,0,96);
    cyl(motor,'Drive spindle',1.25,1.25,5.5,pin,0,10.35,0,32);
    if(front) {
      box(motor,'Landing strut',7.9,33.4,8.9,1.64,leg,-3.75,-23.95,0);
      box(motor,'Tread',10.1,2.8,13.25,1.25,sole,-3.75,-41.6,0);
    } else {
      cyl(motor,'Bearing cover',6,5.8,.9,bell,0,-8.18,0,40);
    }
    const rotor=part(motor,label+' propeller',0,11.77,0);
    rotors.push(rotor);
    cyl(rotor,'Propeller lock',5.04,5.56,3.93,graphite);
    cyl(rotor,'Retainer',2.15,2.18,.78,pin,0,2.32,0,32);
    const blades=[], {geo,patch}=props[hand>0?1:0];
    for(const dir of [1,-1]) {
      const blade=group(rotor,dir===1?'Blade A pivot':'Blade B pivot',dir*PIN,0,0);
      mesh(blade,'Twisted airfoil',geo,carbon);
      if(dir===(right?-1:1))mesh(blade,'Wingtip band',patch,stripe);
      blades.push(blade);
    }
    const disc=mesh(rotor,'Exposure',discGeo,blur);
    disc.userData.fx=true;disc.renderOrder=2;disc.castShadow=false;disc.receiveShadow=false;
    const home=front ? (right ? .84 : 2.01) : (right ? -.32 : 2.78);
    axes.push({arm,bearing,shaft,knuckle,pivotCap,driveSlot,pivotBear,boom,spine,motor,rotor,disc,blades,home,side,end,hand,front});
  }

  // Real-time parametric 3D geometry updater (wired to Tab 2 参数化建模)
  function setParametric({ wall_mm = 2.0, arm_h_mm = 11.2, pin_d_mm = 6.0, arm_span_mm = 93.51, prop_r_mm = 58.0 } = {}) {
    curSpan = T.MathUtils.clamp(arm_span_mm, 82.0, 112.0);
    const spanRatio = curSpan / baseSpan;
    const hScale = T.MathUtils.clamp(arm_h_mm / 11.2, 0.80, 1.35);
    const wallWidthScale = T.MathUtils.clamp(1.0 + (wall_mm - 2.0) * 0.14, 0.86, 1.24);
    const spineThickScale = T.MathUtils.clamp(wall_mm / 2.0, 0.60, 1.85);
    const pinScale = T.MathUtils.clamp(pin_d_mm / 6.0, 0.66, 1.38);
    const knuckRad = 0.84 + 0.16 * pinScale;
    const propScale = T.MathUtils.clamp(prop_r_mm / R, 0.84, 1.14);
    const chordScale = 0.90 + 0.10 * propScale;

    for (const a of axes) {
      a.boom.scale.set((curSpan - 11.4) / (baseSpan - 11.4), hScale, wallWidthScale);
      a.boom.position.x = curSpan * 0.5 - 0.82;
      a.spine.scale.set((curSpan - 26.0) / (baseSpan - 26.0), spineThickScale, 0.92 + 0.08 * wallWidthScale);
      a.spine.position.set(curSpan * 0.5 - 0.5, 5.47 * hScale, 0);
      a.knuckle.scale.set(knuckRad, hScale, knuckRad);
      a.pivotCap.scale.set(pinScale, 1, pinScale);
      a.pivotCap.position.y = 6.20 * hScale;
      a.driveSlot.scale.set(pinScale, 1, pinScale);
      a.driveSlot.position.y = 6.47 * hScale;
      a.pivotBear.scale.set(pinScale, 1, pinScale);
      a.pivotBear.position.y = -6.30 * hScale;
      a.motor.position.x = curSpan;
      a.blades[0].scale.set(propScale, 1, chordScale);
      a.blades[1].scale.set(propScale, 1, chordScale);
      a.disc.scale.set(propScale, 1, propScale);
    }
    return { curSpan, spanRatio, hScale, pinScale, propScale };
  }

  function update(open,explode,angle,speed) {
    const e=T.MathUtils.clamp(explode,0,1),s=T.MathUtils.clamp(speed,0,1);
    for (const m of [carbon,stripe]) {
      const fade=s>.003;
      if (m.transparent!==fade) {
        m.transparent=fade; m.depthWrite=!fade; m.needsUpdate=true;
      }
      m.opacity=1-.88*s;
    }
    blur.opacity=.126*s;
    let index=0;
    const unfoldAngle = -Math.atan2(48, dx);
    for (const {arm,bearing,shaft,rotor,disc,blades,side,end,front,home,hand} of axes) {
      const u=typeof open==='number'
        ? (front?smooth(0,.64,open):smooth(.39,1,open))
        : T.MathUtils.clamp(open[index],0,1);
      index++;
      const stowCos = T.MathUtils.clamp((front?15:5.65)/curSpan, -0.95, 0.95);
      const yaw=side*end*lerp(Math.acos(stowCos),unfoldAngle,u)+(side<0?PI:0);
      arm.position.set(side*(pivot+74*e),front?-6-18*e:-21-3*e,end*(52+46*e));
      bearing.rotation.y=yaw;
      shaft.rotation.z=front?0:-.068*(1-smooth(.37,.86,u));
      const spread=smooth(.35,.84,u);
      const parked=side*(PI/2+end*.015);
      const d=Math.atan2(Math.sin(home-parked),Math.cos(home-parked));
      rotor.position.y=11.77+61.23*e;
      rotor.rotation.y=parked+spread*d-yaw+hand*angle;
      blades[0].rotation.y=lerp(-PI/2-.072,0,spread);
      blades[1].rotation.y=lerp(-PI/2+.072,-PI,spread);
      blades[0].position.y=1.14*(1-smooth(.38,.94,spread));
      blades[1].position.y=-blades[0].position.y;
      disc.visible=s>.003;
    }
  }
  update(0,0,0,0);
  return {update,rotors,setParametric,getSpan:()=>curSpan};
}
