// C-5 / skull. All section offsets below are in the grid of the side reference,
// not a displacement texture. The local axes follow the bridge and cheek.
export function makeHead(k,parent) {
  const {T,group,mesh,ball,box,cyl,rod,ring,tube,bolt,patch}=k;
  const L=1/525, pi=Math.PI, D=pi/180, r= Math.atan2(98,133);
  const cs=Math.cos(r), sn=Math.sin(r), V=T.Vector3;
  const xyz=(...v)=>v.map(t=>t*L), add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
  const gauss=(u,v)=>Math.exp(-u*u-v*v), pow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
  const origin=[-.593,.729,0], head=group(parent,'Cranium | atlas pivot',origin);
  const px=(x,y,z=0)=>sub([(x-811)*L-.30,(912-y)*L,z*L],origin);
  const P=(s,t,z=0)=>px(495+cs*s-sn*t,599-sn*s-cs*t,z);
  const hinge=P(115,-31), jaw=group(head,'Mandible | rotary drive',hinge);
  const J=(...p)=>sub(P(...p),hinge), eyes=[],gears=[];
  const skin=group(head,'Cranial shields'), muzzle=group(head,'Rhinarium'), chin=group(jaw,'Chin shells');
  const allPlates=[];
  function tile(p,n,f,m='ivory',h=2.3,u=10,v=7,rev=false){
    const b=patch(p,n,f,m,h*L,u,v,rev);
    b.userData.plate=true; allPlates.push(b); return b;
  }
  const geom=(vertices,indices)=>{
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    g.setIndex(indices);g.computeVertexNormals();return g;
  };
  // A closed liner under the independent hard panels. u traverses the length,
  // theta wraps the hoop. Both poles are capped rather than collapsed quads.
  function loft(p,n,f,mat,N=42,M=32,reverse=true){
    const vs=[],ix=[];
    for(let i=0;i<=N;i++){
      for(let j=0;j<M;j++){
        vs.push(...f(i/N,2*pi*j/M)); if(i===N) continue;
        const a=i*M+j,b=i*M+(j+1)%M;
        ix.push(a,b,b+M,a,b+M,a+M);
      }
    }
    for(let e=0;e<2;e++){
      const c=vs.length/3,o=e*N*M,v=[0,0,0];
      for(let j=0;j<M;j++)for(let k=0;k<3;k++)v[k]+=vs[3*(o+j)+k]/M;
      vs.push(...v);
      for(let j=0;j<M;j++){
        const a=o+j,b=o+(j+1)%M;
        if(e)ix.push(c,a,b);else ix.push(c,b,a);
      }
    }
    if(!reverse) ix.reverse();
    return mesh(p,n,geom(vs,ix),mat);
  }
  // Each station holds distance, dorsal limit, ventral limit, half-width and
  // height of the broadest part. Shape-preserving interpolation avoids a stop
  // between nose and brow, characteristic of the terrier's convex profile.
  const skull=[
    [0,5,-7,10,0],[5,12,-15,20,-1],[12,17,-22,25,-3],
    [22,25,-30,29,-4],[38,34,-39,32,-3],[55,45,-41,34,0],
    [70,53,-39,39,5],[86,60,-36,45,11],[105,66,-30,55,15],
    [119,69,-34,59,16],[136,70,-55,63,13],[153,69,-64,64,9],
    [170,65,-61,62,7],[185,60,-46,56,10],[199,51,-28,47,13],
    [212,36,-9,33,15],[218,27,1,23,16],[222,18,12,9,15]
  ];
  const lower=[
    [6,-19,-29,14,-24],[13,-25,-43,23,-33],[22,-31,-57,28,-42],
    [33,-38,-65,31,-49],[47,-42,-68,32,-53],[65,-41,-67,33,-53],
    [82,-38,-65,34,-51],[95,-34,-63,33,-50],[106,-31,-60,30,-47],
    [120,-36,-57,25,-46],[133,-45,-51,13,-48]
  ];
  function section(rows,s) {
    let j=0; while(j<rows.length-2&&s>rows[j+1][0]) j++;
    const a=rows[j],b=rows[j+1],l=rows[Math.max(j-1,0)],r=rows[Math.min(j+2,rows.length-1)];
    const d=b[0]-a[0],t=Math.min(1,Math.max(0,(s-a[0])/d)),z=t*t;
    return [1,2,3,4].map(i=>a[i]+(b[i]-a[i])*z*(3-2*t)
      +d*((t-2*z+z*t)*(b[i]-l[i])/(b[0]-l[0])+(z*t-z)*(r[i]-a[i])/(r[0]-a[0])));
  }
  function skullPt(s,q,side,offset=0,isJaw=false) {
    const [top,base,width,center]=section(isJaw?lower:skull,s);
    const a=q*D,co=Math.cos(a),si=Math.sin(a);
    const e=isJaw?.83:.91;
    // Transition from an egg-shaped brow to flattened opposing bite surfaces.
    const bite=isJaw?Math.min(1,s/18):Math.min(1,s/26,Math.max(0,(121-s)/33));
    const aB=(isJaw?co>0:co<0)?bite:0;
    const n=4.8,scale=(Math.abs(co)**n+Math.abs(si)**n)**(-1/n);
    const t=center+(co>=0?top-center:center-base)*mix(pow(co,e),co*scale,aB)+co*offset;
    let z=(width+offset)*mix(pow(si,e),si*scale,aB);
    if(!isJaw) {
      // Brow ridge, zygomatic arch, axle recess and lip swell.
      z+=si*(3.5*gauss((s-114)/27,(q-38)/10)-2.3*gauss((s-108)/22,(q-52)/9)
        +3.2*gauss((s-145)/30,(q-82)/21)-7*gauss((s-115)/17,(q-129)/16)
        +2.3*gauss((s-50)/20,(q-109)/18));
    }
    return (isJaw?J:P)(s,t,z*side);
  }
  for(const [p,lo,hi,low] of [[head,12,221,false],[jaw,11,132,true]]) {
    loft(p,low?'Dental trough':'Subcranial chassis',(u,a)=>
      skullPt(mix(lo,hi,u),Math.acos(Math.cos(a))/D,a>pi?-1:1,low?-2.95:-3.45,low),
      low?'graphite':'graphite',low?29:58,low?28:48);
  }
  loft(head,'Upper elastomer gasket',(u,a)=>{
    const s=9+u*107,[,base,w]=section(skull,s);
    return P(s,base+4.3*pow(Math.cos(a),.77)-.9,.858*w*pow(Math.sin(a),.75));
  },'rubber',27,22);
  loft(jaw,'Lower elastomer gasket',(u,a)=>{
    const s=10+u*102,[top,,w]=section(lower,s);
    return J(s,top+2.7*pow(Math.cos(a),.77)+.7,.897*w*pow(Math.sin(a),.75));
  },'graphite',25,22);
  // UV border positions traced at contour breaks. Adjacent plates share their
  // nominal cutting lines and then retreat to form actual service gaps.
  const uvs=[
    [[15,0],[70,0],[58,61],[10,65]],[[10,65],[58,61],[64,111],[5,115]],
    [[5,115],[64,111],[50,146],[8,152]],[[8,152],[50,146],[55,180],[10,180]],
    [[70,0],[143,0],[135,32],[65,26]],[[143,0],[171,0],[174,32],[135,32]],
    [[171,0],[201,0],[203,44],[174,32]],[[201,0],[218,0],[216,52],[203,44]],
    [[65,26],[135,32],[143,71],[58,61]],[[135,32],[174,32],[164,64],[143,71]],
    [[174,32],[203,44],[191,77],[164,64]],[[203,44],[216,52],[209,94],[191,77]],
    [[58,61],[143,71],[153,104],[64,111]],[[143,71],[164,64],[176,93],[153,104]],
    [[164,64],[191,77],[194,106],[176,93]],[[191,77],[209,94],[201,131],[194,106]],
    [[64,111],[153,104],[138,144],[50,146]],[[153,104],[176,93],[170,133],[138,144]],
    [[176,93],[194,106],[201,131],[170,133]],
    [[50,146],[138,144],[138,180],[55,180]],[[138,144],[170,133],[169,180],[138,180]],
    [[170,133],[201,131],[194,180],[169,180]]
  ];
  const juvs=[
    [[9,0],[48,0],[43,77],[9,86]],[[48,0],[92,0],[86,85],[43,77]],
    [[92,0],[126,0],[127,83],[86,85]],[[9,86],[43,77],[55,140],[16,143]],
    [[43,77],[86,85],[96,142],[55,140]],[[86,85],[127,83],[128,140],[96,142]],
    [[16,143],[55,140],[53,180],[17,180]],[[55,140],[96,142],[85,180],[53,180]],
    [[96,142],[128,140],[125,180],[85,180]]
  ];
  const seamKeys={
    '70,0':{'58,61':[[65,26]]}, '58,61':{'143,71':[[89,69],[95,66],[124,68]]},
    '64,111':{'153,104':[[93,108],[112,104],[136,102]]},
    '10,65':{'58,61':[[35,67],[39,71],[43,66]]},
    '50,146':{'138,144':[[88,143],[106,131],[124,132]]}
  };
  function line(a,b,t) {
    const forward=seamKeys[a]?.[b],backward=seamKeys[b]?.[a];
    if(!forward&&!backward)return lerp(a,b,t);
    const ar=[a,...(forward||backward.slice().reverse()),b],d=x=>Math.hypot(...x);
    const lengths=ar.slice(1).map((v,i)=>d(sub(v,ar[i])));
    let travel=t*lengths.reduce((x,y)=>x+y,0);
    for(let i=0;i<lengths.length;i++){
      if(travel<=lengths[i])return lerp(ar[i],ar[i+1],travel/lengths[i]);
      travel-=lengths[i];
    }
    return b;
  }
  function shield([a,b,c,d],side,low,i) {
    const U=Math.max(6,Math.round((b[0]-a[0])/6)),W=low?6:9;
    const f=(u,v)=>{
      u=mix(.49/Math.max(10,b[0]-a[0]),1-.49/Math.max(10,b[0]-a[0]),u);
      v=mix(.61/(d[1]-a[1]),1-.61/(d[1]-a[1]),v);
      let [s,q]=add(lerp(line(a,b,u),line(d,c,u),v),
        sub(lerp(line(a,d,v),line(b,c,v),u),lerp(lerp(a,b,u),lerp(d,c,u),v)));
      return skullPt(s,q,side,.35*Math.sin(pi*u)*Math.sin(pi*v),low);
    };
    tile(low?chin:skin,(low?'Mental':'Skull')+' shield '+(side>0?'L':'R')+' '+(i+1),f,
      low&&i<3?'steel':(low?[4,6,8]:[3,6,7,9,11,15,18,20]).includes(i)?'pearl':'ivory',low?1.65:2.2,U,W,side>0);
  }
  function frame(n,v){
    const nrm=new V(...n).normalize(),t=new V(...v).projectOnPlane(nrm).normalize();
    return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(t,new V().crossVectors(nrm,t),nrm));
  }
  function fastener(s,a,side,R,low=false,port=false){
    const p=low?chin:skin, f=(x,y)=>skullPt(x,y,side,.48,low),at=f(s,a);
    const n=new V(...sub(f(s,a+.25),f(s,a-.25))).cross(new V(...sub(f(s+.25,a),f(s-.25,a)))).normalize().multiplyScalar(side);
    if(port){
      const obj=cyl(p,'Whisker sensor',at,R*L,.45*L,'graphite','z',R*L,10);
      obj.quaternion.setFromUnitVectors(new V(0,1,0),n);
    }else bolt(p,at,R*L,n.toArray());
  }
  for(const side of [1,-1]) {
    uvs.forEach((b,i)=>shield(b,side,false,i));
    juvs.forEach((b,i)=>shield(b,side,true,i));
    // Raised bevel over the orbital recess and a two-piece nasal service lip.
    tile(skin,'Brow guard '+side,(u,v)=>{
      const s=mix(91+6*v,136-6*v,u);
      return skullPt(s,25+10*v+3.7*u+1.6*Math.sin(u*pi),side,1.66+.38*v);
    },'pearl',1.3,9,4,side>0);
    tile(skin,'Muzzle trim '+side,(u,v)=>{
      const s=mix(16+6*v,58-v*8,u);
      return skullPt(s,118+20*v-4*u+2.6*Math.sin(u*pi),side,1.5);
    },'ivory',1.4,8,5,side>0);
    for(const [s,a,R] of [[37,126,1.3],[44,125,1.3],[51,125,1.3],[56,116,1.1],
      [48,137,1.2],[44,87,2.3],[96,67,1.8],[130,27,1.8],[155,58,1.6],
      [163,73,1.7],[169,89,1.8],[159,108,1.4],[148,125,1.6],[181,110,1.5],
      [145,6,2],[183,29,1.6],[200,70,1.8]])fastener(s,a,side,R);
    for(const [s,a] of [[29,131],[38,128],[45,125],[101,32],[124,34]]){
      const pos=skullPt(s,a,side,2.05),norm=new V(...sub(pos,skullPt(s,a,side,1.05))).normalize();
      bolt(skin,pos,1.47*L,norm.toArray());
    }
    for(const [s,a] of [[15,105],[19,100],[24,95],[27,110],[32,107],[13,121],[24,123],[39,117],[57,130]])
      fastener(s,a,side,.92,false,true);
    for(const [s,a] of [[27,99],[62,105],[83,106],[109,112]])fastener(s,a,side,1.6,true);
    // Jaw pivot and damper, concentric with the actual mandible hinge.
    const j=group(jaw,'Mandible reduction '+side,xyz(0,0,side*39));
    const depth=d=>xyz(0,0,side*d);
    cyl(j,'Socket',depth(-6),15*L,17*L,'black');
    cyl(j,'Bearing',depth(1.7),11.5*L,4*L,'steel');
    ring(j,'Retainer',depth(4),9.1*L,1.2*L,'chrome');
    cyl(j,'Rotary boss',depth(5),6*L,5*L,'graphite');
    bolt(j,depth(8),3.2*L,[0,0,side]);
    const start=J(108,-37,side*43),end=J(57,-50,side*31);
    rod(jaw,'Jaw actuator',end,start,3.1*L,'chrome');
    rod(jaw,'Damper',lerp(end,start,.23),lerp(end,start,.71),4.4*L,'graphite');
    tile(jaw,'Jaw link '+side,(u,v)=>add(lerp(end,start,u),xyz(0,(v-.5)*(10+3*Math.cos(2*pi*u)),side*(4.7+.7*Math.sin(pi*v)))),
      'pearl',2.3,8,3,side<0);
    for(const pos of [start,end]) {
      cyl(jaw,'Link pivot',pos,6*L,11*L,'steel');
      bolt(jaw,add(pos,depth(5.5)),2.4*L,[0,0,side]);
    }
  }
  // Curved elastomer pad and paired, slanted sensor wells. Negative X is the
  // front. Cross sections below run across the nose, not along the skull.
  loft(muzzle,'Nasal pad',(u,a)=>{
    const w=(19.3-10*u*u)*(.62+.38*Math.pow(Math.sin(pi*u),.33)),z=w*pow(Math.sin(a),.88);
    const d=(8.6-3.8*u)*(.5+.5*Math.pow(Math.sin(pi*u),.33));
    const x=499.6+9.2*u*u-d*pow(Math.cos(a),.76)
      +2.1*gauss((u-.64)/.13,(Math.abs(z)-9)/4);
    return px(x,573+u*32+1.6*(z/20)**2,z);
  },'rubber',24,44,false);
  for(const side of [1,-1]) {
    const o=group(muzzle,'Olfactory port',px(499.3,594,side*9.1));
    o.quaternion.copy(frame([-.825,-.53,.17*side],[.28*side,.3*side,1]));
    const g=ring(o,'Nostril lip',[0,0,0],3.7*L,.65*L,'rubber');g.scale.x=1.37;g.scale.y=.76;
    ball(o,'Inlet',xyz(0,0,-.1),xyz(4.8,2.6,1.1),'black');
    // A pair of banks of interleaved blades. The rear teeth follow the
    // measured gumline. The front four are visible below the nose in repose.
    for(const low of [false,true]){
      const bank=low?[[10,5],[14,15],[23,22],[42,26]]:[[6,2.6],[7.5,8],[10,13],[15,20],[28,25],[49,28]];
      for(let i=0;i<bank.length;i++){
        const [s,z]=bank[i],h=section(low?lower:skull,s)[low?0:1];
        const t=h+(low?-1.3:1.6)+(low?-1:1)*Math.max(0,Math.abs(z)*.24);
        const tooth=loft(low?jaw:head,(low?'Lower':'Upper')+' steel tooth '+(side>0?'L':'R')+' '+(i+1),
          (u,a)=>{
            const W=(i===3?2.75:2.18)*(1-.22*u-.61*u**3);
            const length=(i===3?12:8)+(low?0:.9);
            return (low?J:P)(s+W*pow(Math.cos(a),.77)-u*(i<3?2:0),
              t+(low?1:-1)*length*u,z*side+W*.83*pow(Math.sin(a),.9));
          },'chrome',5,10,!low);
        tooth.userData.tooth=true;
      }
    }
  }
  // Optical cassettes. The barrels are children of separate sliding carriages,
  // so the full bore and lens stack stay editable after exporting the scene.
  const lensTint=new T.MeshStandardMaterial({name:'Optical coating',color:0x271828,metalness:.36,roughness:.095});
  const lensFlash=new T.MeshStandardMaterial({name:'Coated reflection',color:0xffeada,roughness:.13,emissive:0x573329});
  for(const side of [1,-1]) {
    const center=skullPt(111,51,side,1.2);
    const q=frame([-.608,.31,.73*side],[side,.21*side,.69]);
    const socket=group(head,'Ocular baffle',center);socket.quaternion.copy(q);
    const contour=(x,t)=>{const h=(1-x*x)*(.89+.11*x);return xyz(17.8*x,7.45*t*h+1.2*x,1.35-1.3*x*x)};
    tile(socket,'Almond aperture',(u,v)=>contour(1.94*u-.97,2*v-1),'rubber',2.25,17,5);
    const ridge=(dir,offset,mat,r)=>tube(socket,'Lid inlay',Array.from({length:9},(_,i)=>{
      const x=i*.242-.968;
      return add(contour(x,.74*dir),xyz(0,0,offset));
    }),r*L,mat);
    ridge(1,.55,'pearl',1.15);ridge(-1,.71,'coral',1.18);
    for(const x of [-7,-3,1]){
      const fin=box(socket,'Optical baffle fin',xyz(x,6,.1),xyz(1.25,5,1.65),'graphite',.25*L,[0,.1,-.5]);
      fin.rotation.y=-.07;
    }
    cyl(socket,'Sleeve',xyz(0,0,1),5.8*L,2.75*L,'lens','z');
    ring(socket,'Barrel seat',xyz(0,0,2.1),5.1*L,.57*L,'gold');
    const carriage=group(head,'Eye travel '+(side===1?'L':'R'),center);
    const normal=new V(0,0,1).applyQuaternion(q);
    carriage.userData.direction=normal.toArray(); eyes.push(carriage);
    const optic=group(carriage,'Lens assembly');optic.quaternion.copy(q);
    optic.scale.set(1.13,1.13,1);
    cyl(optic,'Lens carriage',xyz(0,0,-6.3),4.7*L,16*L,'steel');
    for(let n=0;n<5;n++)ring(optic,'Focus ring',xyz(0,0,.2-n*1.66),4.76*L,.43*L,n===0?'gold':'graphite');
    cyl(optic,'Optical barrel',xyz(0,0,1.6),5.55*L,3.2*L,'copper');
    ring(optic,'Bezel',xyz(0,0,3.14),5.36*L,.71*L,'gold');
    ring(optic,'Inner retaining ring',xyz(0,0,3.33),4.47*L,.45*L,'coral');
    ball(optic,'Objective',xyz(0,0,3.2),xyz(4.2,4.2,1.85),lensTint);
    ring(optic,'Diaphragm',xyz(0,0,4.8),2.4*L,.33*L,'lens');
    ball(optic,'Glass dome',xyz(0,0,3.32),xyz(5.22,5.22,3),'glass');
    ball(optic,'Specular pin',xyz(-1.35,1.16,6),xyz(.47,.47,.22),lensFlash);
  }
  // The ears face forwards. Their two independently rotating pinions sit
  // behind a triangular smoked cover, with a separate swept exterior shell.
  function wheel(p,x,y,r,z,N,mat) {
    const hub=group(p,'Acoustic reduction',xyz(x,y,z)),path=new T.Shape();
    for(let i=0;i<N;i++)for(const [t,h] of [[.04,.82],[.21,1],[.56,1],[.73,.82]]) {
      const a=(i+t)*2*pi/N;
      path[i===0&&t===.04?'moveTo':'lineTo'](Math.cos(a)*h*r*L,Math.sin(a)*h*r*L);
    }
    path.closePath();
    mesh(hub,'Spur gear',new T.ExtrudeGeometry(path,{depth:1.55*L,bevelEnabled:false}),mat);
    cyl(hub,'Web',xyz(0,0,1.7),r*.63*L,.94*L,'steel');
    cyl(hub,'Axle',xyz(0,0,2.7),r*.38*L,1.8*L,'graphite');
    bolt(hub,xyz(0,0,3.55),r*.19*L);
    for(let a=0;a<6;a++)cyl(hub,'Oil hole',xyz(Math.cos(a*pi/3)*r*.5,Math.sin(a*pi/3)*r*.5,2.2),.69*L,.26*L,'black','z',.69*L,8);
    gears.push(hub);
  }
  for(const side of [1,-1]) {
    const foot=px(633,461,46*side);
    const ear=group(head,'Receiver '+(side===1?'L':'R'),foot);
    ear.quaternion.copy(frame([-1,.018,.16*side],[.16*side,0,1]));
    const W=v=>3.5+24.7*(1-Math.pow(v,1.65))-.9*Math.cos(v*pi);
    const edge=(h,v,z=0)=>xyz(7.5*side*v+W(v)*h,75*v-5*side*h*(1-v),z);
    const back=(u,v)=>{
      const a=pi*u,s=Math.sin(a);
      return edge(Math.cos(a),v,-6.3-(1.5+24*(1-v)**1.2+23*Math.sin(pi*Math.sqrt(v)))*s);
    };
    for(let i=0;i<2;i++)tile(ear,'Ear fairing '+i,(u,v)=>back(i*.502+.498*u,v),'ivory',2.4,11,14);
    tile(ear,'Ear cap',(u,v)=>lerp(back(u,1),edge(Math.cos(u*pi),1,3.8),v),'bone',1.55,12,3,false);
    tile(ear,'Ear sill',(u,v)=>lerp(back(u,0),edge(Math.cos(u*pi),0,3.8),v),'steel',1.5,11,3,true);
    tile(ear,'Receiver substrate',(u,v)=>edge(1.96*u-.98,v,-5.3),'black',1.8,5,12);
    for(const s of [1,-1]){
      tile(ear,'Ear lip',(u,v)=>edge(s*(.74+u*.26),v,4.7+Math.sin(pi*u)*1.1),'ivory',2.2,4,12,s<0);
      tile(ear,'Ear rim',(u,v)=>edge(s,v,4.7-u*11.6),'pearl',1.8,4,12,s<0);
      tube(ear,'Lens gasket',Array.from({length:9},(_,i)=>edge(s*.742,i/8,3)),1.25*L,'graphite');
      tube(ear,'Harness',Array.from({length:7},(_,i)=>edge(s*(.59-.1*Math.sin(i)),i/9,-1.8)),1.3*L,s>0?'copper':'red');
    }
    wheel(ear,0,19,11,-3.4,16,'bone');
    wheel(ear,1.7*side,38.6,9.8,-3.4,14,'steel');
    wheel(ear,1.5*side,53.2,5.8,-3.4,9,'graphite');
    const pane=tile(ear,'Acoustic glass',(u,v)=>edge((u*2-1)*.78,v*.96,2+1.25*Math.sin(u*pi)),'glass',.47,8,9);
    pane.renderOrder=1;
    for(const [h,v] of [[0,.96],[-.88,.29],[.88,.29]]){
      const at=edge(h,v,4.8);
      cyl(ear,'Receiver grommet',at,4.4*L,1.5*L,'steel');
      bolt(ear,add(at,xyz(0,0,.9)),2.8*L);
    }
    const out=px(618,474,side*55);
    rod(head,'Receiver damper',out,foot,7.8*L,'graphite');
    box(head,'Receiver bracket',out,xyz(13,22,10),'bone',2.5*L,[.22*side,.2*side,.53]);
    bolt(head,add(out,xyz(-4,2,5*side)),3.6*L,[-.6,0,.8*side]);
    const at=px(633,451,side*30);
    box(head,'Crown shackle',at,xyz(23,22,9),'steel',2.4*L,[0,-.11*side,-.32]);
    bolt(head,add(at,xyz(-11,3,0)),3.45*L,[-1,.23,0]);
  }
  return {head,jaw,eyes,gears,plates:allPlates};
}
