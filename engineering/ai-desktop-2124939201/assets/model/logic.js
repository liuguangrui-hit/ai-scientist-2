// The card, spreader and service loom keep separate local frames. Distances in mm.
import * as T from '../vendor/three.module.js?v=1.1.0';

export function buildLogic(root,logo) {
  const V = (x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const deg=Math.PI/180, pitch=20*deg, tilt=16*deg, s=Math.sin(pitch),c=Math.cos(pitch);
  function part(parent,name,x=0,y=0,z=0,rx=0) {
    const g=new T.Group(); g.name=name; g.position.set(x,y,z); g.rotation.x=rx; parent.add(g); return g;
  }
  function finish(name,color,metalness=.4,roughness=.45,emissive=0,k=0) {
    const m=new T.MeshStandardMaterial({name,color,metalness,roughness,emissive,emissiveIntensity:k});
    return m;
  }
  const pcb=finish('PCB • carbon solder mask',0x302c29,.28,.61),
    core=finish('PCB • glass weave edge',0x4d4337,.17,.64),
    traces=finish('PCB • buried copper',0x55422e,.6,.45),
    solder=finish('PCB • masked fan-out',0x3f3936,.34,.59),
    gold=finish('PCB • contact gold',0xe2a346,.69,.28),
    dark=finish('Sockets • graphite',0x1b191a,.16,.46),
    ceramic=finish('Ceramic • black',0x292725,.38,.43),
    interposer=finish('Interposer • graphite',0x343331,.49,.33),
    tantalum=finish('SMD • tantalum',0x47474b,.48,.33),
    tin=finish('Tin • terminals',0x76767a,.75,.36),
    nickel=finish('Nickel • plated contacts',0xb9bcc4,.88,.23),
    alloy=finish('Spreader • satin alloy',0xc4c8d3,.78,.27),
    black=finish('Spreader • black ceramic',0x262726,.16,.48),
    silicon=finish('Bare silicon • die',0x28262a,.48,.22),
    lime=finish('Compute • illuminated inlay',0xa4ec10,.17,.33,0x8ee000,.47),
    cord=finish('Loom • green insulation',0x77bd11,.09,.43);

  // Batch rigid pieces by finish within each serviceable assembly, retaining
  // real side walls, bottom faces and split normals for glTF and Blender.
  const bins=new Map();
  function put(g,m,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0) {
    if(!bins.has(g)) bins.set(g,new Map());
    const parts=bins.get(g);
    if(!parts.has(m)) parts.set(m,{p:[],n:[],i:[]});
    const {p,n,i}=parts.get(m);
    if(rx||ry||rz) geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));
    const a=geo.attributes.position.array,b=geo.attributes.normal.array, start=p.length/3;
    for(let j=0;j<a.length;j+=3) {
      p.push(a[j]+x,a[j+1]+y,a[j+2]+z);
      n.push(b[j],b[j+1],b[j+2]);
    }
    if(geo.index) for(const q of geo.index.array)i.push(q+start);
    else for(let q=0;q<a.length/3;q++)i.push(q+start);
    geo.dispose();
  }
  function solid(g,m,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    put(g,m,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz);
  }
  function post(g,m,x,y,z,r,h,N=16,rx=0,rz=0) {
    put(g,m,new T.CylinderGeometry(r,r,h,N),x,y,z,rx,0,rz);
  }
  // Truncated corners plus a narrow upper chamfer. Every facet has its own normal.
  function plate(g,m,x,y,z,w,h,d,cut=.7,bevel=.25,gradient=0) {
    const P=[];
    function ring(inset,dy,top) {
      const a=w/2-inset,b=d/2-inset,u=Math.max(.05,cut-inset*.585786);
      return [[-a+u,-b],[a-u,-b],[a,-b+u],[a,b-u],[a-u,b],[-a+u,b],[-a,b-u],[-a,-b+u]]
        .map(([X,Z])=>[X,dy-(top?gradient*Z:0),Z]);
    }
    const low=ring(0,-h/2,false), shoulder=ring(0,h/2-bevel,true),high=ring(bevel,h/2,true);
    function wall(a,b,j,k) { P.push(...a[j],...b[j],...b[k],...a[j],...b[k],...a[k]); }
    for(let j=0;j<8;j++){
      const k=(j+1)%8;
      P.push(0,-h/2,0,...low[j],...low[k],0,h/2,0,...high[k],...high[j]);
      wall(low,shoulder,j,k);
      if(bevel>0) wall(shoulder,high,j,k);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.computeVertexNormals();
    put(g,m,geo,x,y,z);
  }
  const board=part(root,'Logic • inclined compute board',-17.5,54,0,pitch);
  const base=part(board,'PCB • laminate and stand-offs');
  const etch=part(board,'Circuit • routing, vias and pads');
  const banks=part(board,'Memory • sixteen packages');
  const power=part(board,'VRM • chokes, capacitors and regulators');
  const edge=part(board,'Backplane • headers and sockets');
  const die=part(board,'Compute • dual dies',-2.5,12,0,tilt);
  const chip=part(board,'Compute • removable heat spreader',-2.5,12+7*Math.cos(tilt),7*Math.sin(tilt),tilt);
  const cables=part(root,'Power • seven-way harness',96,49,42);
  const panel=part(root,'Cooling • power distribution plate',151,26,45);
  plate(base,core,0,-.14,0,185,2.28,133,2.2,.08);
  plate(base,pcb,0,1.19,0,185,.38,133,2.2,.14);
  plate(base,pcb,0,-1.39,0,185,.22,133,2.2,.04);
  // Machine pillars are upright in the chassis even though the card is inclined.
  for(const x of [-86,86]) for(const z of [-60,60]) {
    const H=54-1.5*c-s*z-26;
    const mount=part(base,'Mount '+(x<0?'L':'R')+(z<0?' • rear':' • front'),x,-1.5,z,-pitch);
    post(mount,ceramic,0,-H/2-.68,0,3.65,H-1.36);
    post(mount,tin,0,-H+.65,0,4.33,1.3);
    post(base,tin,x,-2.87,z,3.78,2.74);
    post(base,dark,x,1.72,z,4.65,.68,24);
    post(base,alloy,x,3.65,z,3.65,3.2,24);
    post(base,nickel,x,5.38,z,3.18,.28,24);
    post(base,dark,x,5.57,z,1.71,.12,6);
  }
  // Routed traces fan out from the perimeter at 45 degrees.
  function wire(m,points,w=.19,y=1.414){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1], [u,v]=points[i],len=Math.hypot(u-x,v-z);
      if(len>.01)solid(etch,m,(x+u)/2,y,(z+v)/2,len+.04,.052,w,0,Math.atan2(z-v,u-x));
    }
  }
  for(const side of [-1,1]){
    for(let i=0;i<47;i++){
      const a=-52+i*2.19,b=a+(i%7)*.57+1.3,X=54+i%8*1.31;
      wire(i%4===0?traces:solder,[[side*31,a],[side*X,a],[side*(X+b-a),b],[side*83,b]],i%6===0?.24:.14);
      if(i%2===0)post(etch,traces,side*83,1.436,b,.35,.096,8);
    }
    for(let k=0;k<19;k++){
      const a=side*(47+k*.71);
      wire(k%5===0?traces:solder,[[-80,a-4*side],[-66+k*.73,a-4*side],[-62+k*.73,a],[56-k*.77,a],[67-k*.77,a-11*side],[79,a-11*side]],.18,1.418);
    }
    for(let j=0;j<59;j++) {
      const x=-79+j*2.71;
      post(etch,j%6===2?gold:traces,x,1.436,side*63.55,.31,.094,8);
    }
    for(let i=0;i<35;i++){
      const z=-52+i*3;
      solid(etch,i%5===0?gold:traces,side*90,1.436,z,1.65,.096,.58);
    }
  }
  for(let i=0;i<4;i++)for(const side of [-1,1]){
    const Z=(i-1.5)*15.1;
    for(const axial of [true,false]){
      const x=axial?-2.5+side*44:-2.5+Z, z=axial?Z:44*side;
      const w=axial?15.6:13.1,d=axial?13.1:15.6;
      solid(banks,dark,x,1.84,z,w,.79,d);
      plate(banks,ceramic,x,2.99,z,w-.5,1.56,d-.5,.42,.28);
      solid(banks,gold,x-2.45,3.816,z-3.5,5.03,.093,1.37);
      solid(banks,gold,x+2.24,3.816,z+3,2.64,.093,.94);
      for(let k=0;k<4;k++)solid(banks,tin,x+(k-1.5)*2.3,1.85,z+d/2,.76,.43,.48);
    }
  }
  for(const side of [-1,1])for(let i=0;i<13;i++){
    const u=side*34.64,a=(i-6)*4.85;
    for(const [x,z] of [[a-2.5,u],[u-2.5,a]]){
      solid(banks,(i%4===0?gold:dark),x,1.96,z,1.69,1.03,.95);
      for(const q of [-1,1]) solid(banks,tin,x+q*.97,1.93,z,.3,1,.95);
    }
  }
  // Discrete power elements on the left and right, visible between the tubes.
  for(let i=0;i<9;i++){
    const z=-48+12*i;
    plate(power,ceramic,-71,3.34,z,10.2,3.8,9.8,.73,.37);
    solid(power,interposer,-71,5.27,z,7.85,.15,7.72);
    for(const dx of [-1,1])for(let k=0;k<3;k++){
      const X=-71+dx*7.86,Z=z+(k-1)*3.36;
      solid(power,tantalum,X,2.48,Z,3.05,2.01,1.79);
      solid(power,tin,X,2.53,Z+.92,3.05,1.95,.45);
      solid(power,tin,X,2.53,Z-.92,3.05,1.95,.45);
    }
    for(const x of [-84.5,-57]){
      post(power,dark,x,1.95,z-1,2.92,.98,12);
      post(power,tantalum,x,4.58,z-1,2.47,4.34,14);
      post(power,tin,x,6.82,z-1,2.23,.17,14);
      solid(power,interposer,x,6.92,z-1,.32,.06,3.68);
      post(power,ceramic,x,2.73,z+3.47,1.56,2.6,12);
    }
    if(i!==2 && i!==3){
      plate(power,dark,86.1,3.42,z,8.6,3.94,9.5,.51,.34);
      solid(power,ceramic,86.1,5.45,z,6.77,.19,6.97);
    }
  }
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const X=(i-1)*40-2.5,Z=side*59.2;
    solid(edge,ceramic,X,3.26,Z,23.25,3.69,5.04);
    solid(edge,dark,X,5.16,Z,21.42,.17,3.51);
    for(let j=0;j<11;j++)post(edge,gold,X+(j-5)*1.83,5.65,Z,.43,.95,8);
  }
  for(let i=0;i<4;i++){
    plate(edge,ceramic,-31+i*17,0,68,13.4,5.1,5.8,.57,.49);
    solid(edge,dark,-31+i*17,0,70.98,10.3,2.86,.34);
  }
  // Socket wedge accommodates the additional positive tilt of the removable lid.
  plate(base,dark,-2.5,6.75,0,63.5,10.5,61.7,2.8,.29,Math.tan(tilt));
  plate(die,interposer,0,.65,0,64,1.32,63,2,.3);
  plate(die,ceramic,0,1.85,0,52.4,1.12,50.6,.82,.18);
  for(const d of [-1,1]){
    plate(die,silicon,d*11.84,2.86,0,22.1,.94,43.7,.47,.17);
    for(const q of [-1,1]) for(let j=0;j<5;j++){
      const x=d*11.84+q*2.54,z=(j-2)*7.43;
      solid(die,lime,x,3.45,z,4.21,.24,5.46);
    }
  }
  plate(chip,dark,0,-2.61,0,58.8,1.57,58.8,2.21,.28);
  plate(chip,alloy,0,.27,0,61.2,4.26,61.2,3.39,1.32);
  plate(chip,tin,0,2.56,0,49.24,.4,49.24,2.22,.23);
  plate(chip,lime,0,2.99,0,45.4,.49,45.4,2.22,.22);
  plate(chip,black,0,3.43,0,42.36,.43,42.36,1.72,.19);
  for(const a of [-26.4,26.4])for(const b of [-26.4,26.4]){
    post(chip,tin,a,2.61,b,2.55,.46,20);
    post(chip,nickel,a,2.95,b,2.28,.31,20);
    post(chip,dark,a,3.161,b,1.26,.12,6);
  }
  logo(chip,0,3.68,0,27.5);
  // Seven contacts are individually socketed. Adjacent elbows are concentric,
  // maintaining equal radial spacing from the top face to the distribution plate.
  const wires=[];
  const gap=2.54,r=1.10, anchorX=46.93, anchorY=8.4, anchorZ=-15.35;
  const source=anchorX+3*gap+17.5;
  plate(edge,interposer,source,5.66,-19.25,20.76,8.42,6.45,.7,.31);
  solid(edge,dark,source,8.38,-16,18.66,2.62,.55);
  solid(panel,interposer,0,1.0625,0,80,2.125,60);
  for(let k=0;k<4;k++) for(const zz of [-24,24]) {
    const x=-31.5+k*21;
    solid(panel,dark,x,2.83,zz,5.36,1.45,4.53);
    solid(panel,tin,x,4.02,zz,4.55,.95,4.22);
  }
  for(const x of [-28,0,28])solid(panel,lime,x,2.58,28.27,4.11,.92,2.54);
  plate(panel,ceramic,0,5.71,40.42,10.55,7.58,18.8,.82,.46);
  solid(panel,interposer,0,3.12,30.55,8.66,2.24,2.4);
  function local(x,y,z){return V(x-96,y-49,z-42);}
  function along(x,k){return local(x,54+anchorY*c-k*s,k*c+anchorY*s);}
  for(let i=0;i<7;i++){
    const lead=part(cables,'Lead 0'+(i+1)+' • crimped pair');
    wires.push(lead);
    const X=anchorX+gap*i,R=28.04-gap*i,Z=65+R,Xc=anchorX+28.04,Y=33.95;
    const start=along(X,anchorZ),from=along(X,anchorZ+5.7),mid=along(X,39);
    const port=local(145.46,Y,Z);
    const sleeve=start.clone().lerp(from,.5);
    post(lead,nickel,sleeve.x,sleeve.y,sleeve.z,1.215,5.7,16,Math.PI/2+pitch);
    post(lead,nickel,port.x-2.85,port.y,port.z,1.215,5.7,16,0,Math.PI/2);
    post(edge,nickel,X+17.5,8.4,-15.73,1.24,.64,16,Math.PI/2);
    post(edge,dark,X+17.5,8.4,-15.39,.96,.08,16,Math.PI/2);
    post(panel,tin,-5.34,Y-26,Z-45,1.24,.4,12,0,Math.PI/2);
    const path=new T.CurvePath();
    path.add(new T.LineCurve3(from,mid));
    const B=local(X,Y,65);
    path.add(new T.CubicBezierCurve3(mid,along(X,51),local(X,Y,61.2),B));
    const D=local(Xc,Y,Z),k=.55228474983*R;
    path.add(new T.CubicBezierCurve3(B,local(X,Y,65+k),local(Xc-k,Y,Z),D));
    path.add(new T.LineCurve3(D,local(139.76,Y,Z)));
    put(lead,cord,new T.TubeGeometry(path,62,r,12,false));
  }
  for(const [parent,groups] of bins) for(const [material,{p,n,i}] of groups){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));
    geo.setIndex(i);
    const mesh=new T.Mesh(geo,material);
    mesh.name=material.name;parent.add(mesh);
  }
  for(const lead of wires){
    const center=new T.Box3();
    for(const mesh of lead.children){
      mesh.geometry.computeBoundingBox();
      center.union(mesh.geometry.boundingBox);
    }
    center.getCenter(lead.position);
    for(const mesh of lead.children){
      const {x,y,z}=lead.position;
      mesh.geometry.translate(-x,-y,-z);
    }
  }
  return {board,chip,cables,panel,wires};
}
