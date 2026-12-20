import * as T from '../vendor/three.module.js';

// Cooling loop. Coordinates below are assembly-space millimetres, in Y-up convention.
// Every subassembly is built about its own removal pivot. Only the bubbles and flow
// markers are animated locally; the common timeline owns all three rigid transforms.
const V = (x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const TAU = 2*Math.PI;
const sat = a=>Math.min(1,Math.max(0,a));
const fract = a=>a-Math.floor(a);
const axis = {x:V(1,0,0),y:V(0,1,0),z:V(0,0,1)};

function bend(points,radius) {
  const path = new T.CurvePath();
  const p=points.map(q=>V(...q));
  let at=p[0];
  for(let i=1;i<p.length-1;i++){
    const k=p[i],a=p[i-1].clone().sub(k),b=p[i+1].clone().sub(k);
    const d=Math.min(radius,a.length()*.48,b.length()*.48);
    const start=k.clone().addScaledVector(a.normalize(),d),end=k.clone().addScaledVector(b.normalize(),d);
    path.add(new T.LineCurve3(at,start));
    path.add(new T.QuadraticBezierCurve3(start,k,end));
    at=end;
  }
  path.add(new T.LineCurve3(at,p.at(-1)));
  return path;
}

// Consolidate only repeated, rigid detail inside the same named component.
// This retains separable fittings, cooling lines, tank body, fins and shell plates.
function gang(g) {
  const byMat=new Map();
  for(const o of g.children) if(o.isMesh && !o.userData.live && !o.material.transparent){
    if(!byMat.has(o.material))byMat.set(o.material,[]);
    byMat.get(o.material).push(o);
  }
  for(const [mat,batch] of byMat) {
    if(batch.length<3)continue;
    const pos=[],nor=[],index=[];
    for(const o of batch) {
      o.updateMatrix();
      const geo=o.geometry.clone().applyMatrix4(o.matrix);
      const base=pos.length/3;
      const a=geo.getAttribute('position'),b=geo.getAttribute('normal');
      for(let i=0;i<a.count;i++){
        pos.push(a.getX(i),a.getY(i),a.getZ(i));
        nor.push(b.getX(i),b.getY(i),b.getZ(i));
      }
      for(let i=0;i<(geo.index?.count??a.count);i++)index.push(base+(geo.index?geo.index.getX(i):i));
      g.remove(o);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
    geo.setIndex(index);
    const combined=new T.Mesh(geo,mat);
    combined.name=g.name+' · '+mat.name;
    g.add(combined);
  }
}

export function buildCooling(root) {
  const group=(parent,name,x,y,z)=>{
    const o=new T.Group();o.name=name;o.position.set(x,y,z);parent.add(o);return o;
  };
  const tank=group(root,'Cooling • 01 reservoir and pump',-180,68.5,62);
  const pipes=group(root,'Cooling • 02 three-channel manifold',-20,70,86);
  const rad=group(root,'Cooling • 03 finned heat exchanger',151,67,45);
  const part=(p,name,x=0,y=0,z=0)=>group(p,name,x-p.position.x,y-p.position.y,z-p.position.z);
  const m=(name,color,metalness,roughness,opts={})=>{
    const a=new T.MeshStandardMaterial({color,metalness,roughness,...opts});
    a.name=name;return a;
  };
  const nickel=m('Bright nickel',0xc2c5ce,.84,.23);
  const alloy=m('Bead-blasted aluminium',0x9297a3,.72,.31);
  const steel=m('Brushed steel',0x777c88,.84,.27);
  const chrome=m('Mirror chrome',0xedece3,.98,.105);
  const crimp=m('Hose ferrule',0xa4a8ae,.9,.18);
  const graphite=m('Graphite seals',0x211f24,.2,.53);
  const sockets=m('Recess',0x0f1015,.18,.56);
  const fin=m('Graphite fin stock',0x333844,.73,.45);
  const finLip=m('Fin leading edge',0x838797,.72,.32);
  const glass=m('Borosilicate shell',0xdde8eb,.28,.11,{transparent:true,opacity:.17,depthWrite:false});
  const liquid=m('Fluorescent charge',0xb4e569,.06,.35,{transparent:true,opacity:.64,depthWrite:false,emissive:0x9ada40});
  const core=m('Coolant core',0xc1f975,.03,.52,{emissive:0x9cfc28});
  const waterline=m('Surface meniscus',0xd9ffb6,.12,.19,{transparent:true,opacity:.49,depthWrite:false});
  const mist=m('Entrained air',0xe2ffbb,.31,.21,{emissive:0xc7ff7b});
  const meniscus=m('Air rim',0x99b766,.36,.23);
  const pulse=m('Flow • halo',0xa5ff49,.03,.28,{transparent:true,depthWrite:false,opacity:.22,emissive:0x8eff28});
  const center=m('Flow • core',0xcbff80,.08,.3,{transparent:true,depthWrite:false,opacity:.36,emissive:0xabff30});
  const mesh=(g,n,geo,mat,x=0,y=0,z=0)=>{
    const o=new T.Mesh(geo,mat);o.name=n;o.position.set(x,y,z);g.add(o);return o;
  };
  const box=(g,n,mat,x,y,z,w,h,d)=>mesh(g,n,new T.BoxGeometry(w,h,d),mat,x,y,z);
  // Straight chamfers across the four corners with a second polished bevel at each face.
  const block=(g,n,mat,x,y,z,w,h,d,c,b=.45)=>{
    const a=w/2-b,v=h/2-b,shape=new T.Shape();
    const pts=[[-a+c,-v],[a-c,-v],[a,-v+c],[a,v-c],[a-c,v],[-a+c,v],[-a,v-c],[-a,-v+c]];
    pts.forEach(([u,f],i)=>i?shape.lineTo(u,f):shape.moveTo(u,f));shape.closePath();
    const geo=new T.ExtrudeGeometry(shape,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:1});
    geo.translate(0,0,-d/2+b);
    return mesh(g,n,geo,mat,x,y,z);
  };
  const cyl=(g,n,mat,x,y,z,r,h,dir='y',k=32,r2=r)=>{
    const o=mesh(g,n,new T.CylinderGeometry(r2,r,h,k),mat,x,y,z);
    if(dir!=='y')o.quaternion.setFromUnitVectors(axis.y,axis[dir]);return o;
  };
  const ring=(g,n,mat,x,y,z,r,a,dir='y',k=48)=>{
    const o=mesh(g,n,new T.TorusGeometry(r,a,8,k),mat,x,y,z);
    if(dir!=='z')o.quaternion.setFromUnitVectors(axis.z,axis[dir]);return o;
  };
  const screw=(g,x,y,z,r=1.65)=>{
    cyl(g,'Shoulder',steel,x,y,z,r,.78,'z',16);
    cyl(g,'Hex socket screw',nickel,x,y,z+.47,r*.82,.53,'z',16,r*.75);
    cyl(g,'Allen recess',sockets,x,y,z+.76,r*.39,.09,'z',6);
  };
  const ferrule=(g,x,y,z,dir,r=4)=>{
    const a=axis[dir];
    for(const [offset,radial,length,mat,segments] of [[0,1.23,6,crimp,24],[-2.5,1.39,2.1,alloy,8],[2.25,1.31,1.05,steel,24],[3.1,1.07,.52,graphite,24]]){
      cyl(g,'Lock ferrule',mat,x+offset*a.x,y+offset*a.y,z+offset*a.z,r*radial,length,dir,segments);
    }
  };

  // Filter canister, knurled retaining ring and two gasketed lower flanges.
  const vessel=part(tank,'Reservoir • machined collars',-180,0,62);
  for(const [y,r,h,mat] of [
    [27.5,17.9,3,steel],[30.7,19.9,3.4,graphite],[34,19.6,3.2,alloy],[36.3,17.4,1.4,graphite],
    [37.9,19.8,1.8,nickel],[39.65,18.6,1.7,steel],[41.15,19.4,1.3,chrome],
    [42.5,17.8,1.4,graphite],[90.6,17.9,1.6,steel],[94.1,19.7,5.4,alloy],
    [97.2,20,.8,chrome],[100.05,19.6,4.9,graphite],[102.95,17.75,.9,steel],
    [105.00,15.6,3.2,alloy],[107.3,5.6,1.4,nickel]
  ])cyl(vessel,'Turned collar',mat,0,y,0,r,h,'y',56);
  for(const [y,r] of [[32.5,19.35],[38.95,19.4],[41.55,19.1],[91.4,19.1],[96.5,19.55],[106.25,15.05]])ring(vessel,'Polished shoulder',nickel,0,y,0,r,.44);
  cyl(vessel,'Fill plug recess',graphite,0,108.08,0,3.1,.18,'y',6);
  for(let i=0;i<44;i++){
    const a=i*TAU/44;
    box(vessel,'Knurl',graphite,19.68*Math.sin(a),100,19.68*Math.cos(a),1.15,4.4,.72).rotation.y=a;
  }
  for(let i=0;i<6;i++){
    const a=i*TAU/6+.22;
    cyl(vessel,'Flange stud',alloy,19.2*Math.sin(a),37.75,19.2*Math.cos(a),1.57,3.64,'y',6);
  }
  gang(vessel);
  const cell=part(tank,'Reservoir • optical chamber',-180,0,62);
  cyl(cell,'Inner charge',core,0,66.1,0,10.3,46.2,'y',48);
  cyl(cell,'Liquid',liquid,0,66.25,0,15.65,46.5,'y',56).renderOrder=4;
  cyl(cell,'Clear wall',glass,0,66.6,0,16.5,47,'y',64).renderOrder=6;
  for(const y of [43.8,89.25])ring(cell,'Capillary surface',waterline,0,y,0,15.04,.6).renderOrder=5;
  for(const a of [-.59,.74,2.50,3.64]){
    const edge=box(cell,'Tube highlight',waterline,16.52*Math.sin(a),66.5,16.52*Math.cos(a),.74,46,.09);
    edge.rotation.y=a;edge.renderOrder=7;
  }
  const bubbles=part(tank,'Reservoir • deaeration',-180,0,62);
  let seed=7131;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const air=[],airGeo=new T.SphereGeometry(1,10,7),rimGeo=new T.TorusGeometry(1,.13,5,14);
  for(let i=0;i<56;i++){
    const rim=i%3===0;
    const o=mesh(bubbles,rim?'Bubble rim':'Air bubble',rim?rimGeo:airGeo,rim?meniscus:mist);
    const a=rand()*TAU,size=.42+rand()**1.3*1.29;
    if(rim)o.rotation.set(-.18,a,0);
    o.scale.set(size,rim?size*.48:size*.94,size);
    air.push({o,a,phase:rand(),speed:.114+rand()*.15,r:11.5+rand()*(3.8-size)});
  }

  // Three pressure accumulators under the left rotor.
  for(const [i,x,z,r] of [[1,-193,-1,11.7],[2,-153,-37,10.6],[3,-133,-7,7.65]]){
    const can=part(tank,'Accumulator '+i,x,0,z);
    for(const [y,k,h,mat] of [
      [34.6,1,17.2,graphite],[46,1.07,5.6,alloy],[61.5,.96,25.8,alloy],
      [77.75,1.06,6.8,graphite],[87.9,.96,13.5,alloy],[98.9,1.06,8.5,steel]
    ])cyl(can,'Piston shell',mat,0,y,0,r*k,h,'y',32);
    for(const y of [43.3,48.2,74.5,81.1,95.1,102.75])ring(can,'Thin rolled edge',nickel,0,y,0,r*1.012,.35,'y',32);
    cyl(can,'Dished top',nickel,0,103.39,0,r*1.015,.48,'y',32,r*.93);
    gang(can);
  }

  // Two ports of the recirculation pump mate with the lower two hard lines.
  const pump=part(tank,'Pump • distribution block',-106,54,84);
  block(pump,'Volute housing',graphite,0,0,0,21,21,17,2.1,.9);
  block(pump,'Case band',steel,0,5.7,0,21.6,1.7,17.8,.46,.26);
  cyl(pump,'Pump flange',steel,0,-.5,8.45,7.5,2.3,'z',24);
  cyl(pump,'Inspection plug',alloy,0,-.5,9.72,6.45,.45,'z',20);
  cyl(pump,'Service key',sockets,0,-.5,10,2.85,.25,'z',8);
  for(const a of [-1,1])for(const b of [-1,1])screw(pump,a*7.48,b*7.56,8.6,1.35);
  for(const h of [-5,5])cyl(pump,'Outlet',alloy,10.7,h,2,4.58,1.8,'x',24);
  cyl(pump,'Inlet',steel,-11.2,-4,0,4.8,2,'x',24);
  block(pump,'Mount',graphite,0,-19.25,-.6,16.5,17.5,11.5,1.1);
  gang(pump);

  // All bends are swept along tangent-continuous paths. Sleeves follow the same
  // arc length parameter as their hosts, including the forward and return elbows.
  const flows=[];
  const tube=(parent,name,points,r=3.96,turn=12,step=35,direction=1)=>{
    const g=part(parent,name),path=bend(points,turn),len=path.getLength();
    const seg=Math.max(18,Math.ceil(len/2.15));
    const line=mesh(g,'Seamless pipe',new T.TubeGeometry(path,seg,r,20,false),chrome);
    line.userData.radius_mm=r;
    const n=Math.max(1,Math.round(len/step));
    const haloGeo=new T.CylinderGeometry(r+.15,r+.15,8,18,1,true);
    const markGeo=new T.CylinderGeometry(r+.20,r+.20,4.3,18,1,true);
    const marks=[];
    for(let i=0;i<n;i++){
      const mark=group(g,'Coolant pulse '+(i+1),0,0,0);
      mesh(mark,'Flow envelope',haloGeo,pulse).renderOrder=2;
      mesh(mark,'Flow centre',markGeo,center).renderOrder=3;
      marks.push(mark);
    }
    flows.push({path,len,marks,direction});
    return g;
  };
  const elbow=part(pipes,'Header • return elbow');
  block(elbow,'Valve block',nickel,-135,70,86,15.6,15.6,15.6,1.6,.75);
  block(elbow,'Seal line',steel,-135,74.8,86,15.95,1.5,15.95,.6,.25);
  for(const dx of [-4.8,4.8])screw(elbow,-135+dx,68.3,93.85,1.38);
  ferrule(elbow,-123.8,70,86,'x');
  ferrule(elbow,-135,81,86,'y');
  ferrule(elbow,-155.60,98.6,62,'x',3.7);
  gang(elbow);
  const capOutlet=part(tank,'Reservoir • return port');
  cyl(capOutlet,'Top return boss',steel,-161.55,98.6,62,5.05,4.8,'x',24);
  cyl(capOutlet,'Bottom feed boss',steel,-161.6,38.1,62,4.7,5.25,'x',24);
  tube(pipes,'Pipe D • return hose',[[-159.15,98.6,62],[-149,98.6,62],[-135,98.6,79],[-135,96,86],[-135,76.8,86]],3.64,10,28,-1);
  const feed=tube(pipes,'Pipe E • inlet hose',[[-158.975,38.1,62],[-151,38.1,62],[-135,50,84],[-118.2,50,84]],3.37,11,30);
  ferrule(feed,-155.425,38.1,62,'x',3.37);
  ferrule(feed,-121.56,50,84,'x',3.37);
  gang(feed);
  const routes=[
    [[-127.25,70,86],[34,70,86],[43,71,86],[54,80,83],[64,98,68],[86,98,61],[109.215,98,61]],
    [[-94.4,59,86],[54,59,86],[65,60,86],[76,71,75],[84,77,65],[94,77,61],[109.215,77,61]],
    [[-94.4,49,86],[72,49,86],[82,50,85],[91,54,69],[99,55,61],[109.215,55,61]]
  ];
  for(const [i,points] of routes.entries()){
    const line=tube(pipes,['Pipe A • hot return','Pipe B • high stage','Pipe C • low stage'][i],points,3.96,13,34,i===0?-1:1);
    ferrule(line,105.855,points.at(-1)[1],61,'x',3.96);
    if(i)cyl(line,'Socket sleeve',crimp,-91.9,points[0][1],86,4.52,5,'x',20);
    gang(line);
  }
  for(const [i,x] of [[1,-56],[2,-19]]){
    const bridge=part(pipes,'Pipe bridge '+i,x,59.5,86);
    for(const z of [5.43,-5.43])block(bridge,'Saddle',alloy,0,0,z,8.4,31.5,2.72,1.2,.36);
    for(const k of [-1,1]){
      block(bridge,'Tie bar',nickel,0,k*15.45,0,8.7,2.2,13.8,.6,.32);
      screw(bridge,0,k*11.62,6.82,1.44);
      cyl(bridge,'Tie pin',steel,0,k*15.95,0,1.04,13.85,'z',12);
    }
    gang(bridge);
  }

  // The fin bank is open at both ends. The leading edges are thin separate
  // extrusions, retaining the deep relief under glancing views and removals.
  const shell=part(rad,'Radiator • folded shell');
  for(const y of [31.6,105.9])block(shell,'End plate',alloy,151,y,45,80,2.2,60,.56,.32);
  for(const x of [113,189])block(shell,'Header tank',alloy,x,68.75,45,4,72.1,60,.75,.5);
  for(const y of [55,77,98]){
    cyl(shell,'Wall port',steel,110.2,y,61,5.6,1.8,'x',24);
    cyl(shell,'Wall seal',graphite,109.38,y,61,4.38,.33,'x',24);
  }
  for(const x of [113,189])for(const y of [35.5,101.8])screw(shell,x,y,75,2.12);
  for(const y of [47.6,89.2]){
    cyl(shell,'Tie nut',nickel,189,y,76.6,5.1,4.5,'z',24);
    cyl(shell,'Nut socket',graphite,189,y,78.93,2.45,.32,'z',6);
  }
  gang(shell);
  const matrix=part(rad,'Radiator • cooling fins');
  for(let i=0;i<23;i++){
    const x=116.2+i*69.6/22;
    box(matrix,'Fin',fin,x,68.75,44.6,.63,72.1,56.1);
    box(matrix,'Leading edge',finLip,x,68.75,72.8,.64,72.09,.30);
  }
  for(let k=0;k<8;k++)box(matrix,'Waterway',fin,151,37.3+k*9,43,72,2.3,7.2);
  box(matrix,'Interior shadow plate',sockets,151,68.75,29,72,72,.65);
  gang(matrix);
  const sight=tube(rad,'Radiator • bypass tube',[[196.35,31,57],[196.35,104,57]],3.54,9,31,-1);
  for(const y of [33.65,102.64])ferrule(sight,196.35,y,57,'y',3.45);
  for(const y of [33.5,59,102.65])block(sight,'Bypass clip',steel,193.84,y,57,6.8,4.3,6.5,.64);
  cyl(sight,'Bypass collar',nickel,196.35,59,57,4.41,4.7,'y',16);
  gang(sight);

  // Absolute time keeps arbitrary seeks and reverse playback deterministic.
  const off=new T.Color(0x7d845e),on=new T.Color(0x8adf45);
  const cOff=new T.Color(0x858c67),cOn=new T.Color(0x85d239);
  const update=(t=0)=>{
    const a=sat((t-.6)/.55),power=a*a*(3-2*a);
    core.color.lerpColors(off,on,power);
    core.emissiveIntensity=.025+.34*power;
    liquid.color.lerpColors(cOff,cOn,power);
    liquid.emissiveIntensity=.03+.40*power;
    mist.emissiveIntensity=.05+.7*power;
    pulse.emissiveIntensity=.53*power;center.emissiveIntensity=.65*power;
    pulse.opacity=.16*power;center.opacity=.30*power;
    for(const b of air){
      const u=fract(b.phase+t*b.speed),theta=b.a+.18*Math.sin(t*2.5+b.a*8);
      b.o.position.set(Math.sin(theta)*b.r,44.77+43*u,Math.cos(theta)*b.r);
    }
    for(const {path,len,marks,direction} of flows){
      for(let i=0;i<marks.length;i++){
        const q=fract(i/marks.length+t*direction*47/len);
        const f=(4+(len-8)*q)/len;
        const o=marks[i];
        o.position.copy(path.getPoint(f));
        o.quaternion.setFromUnitVectors(axis.y,path.getTangent(f));
        o.scale.y=Math.max(.01,Math.min(1,q*len*.25,(1-q)*len*.25));
      }
    }
  };
  update(0);
  return {tank,pipes,rad,update};
}
