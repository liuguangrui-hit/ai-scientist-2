// Codex / Aerion, power assembly. Local coordinates in mm, motor axis +Y.
import * as T from '../vendor/three.module.js'

const TAU = Math.PI * 2
const meshes = new Map()
function share(key,create) {
  if (!meshes.has(key)) meshes.set(key,create())
  return meshes.get(key)
}
function alloy(name,color,metalness,roughness) {
  const m = new T.MeshStandardMaterial({color,metalness,roughness})
  m.name = name
  return m
}
const white=alloy('Motor • ceramic shell',0xf7f4eb,.09,.36)
const rubber=alloy('Motor • foot elastomer',0x1a181c,.06,.67)
const orange=alloy('Motor • vermilion',0xff5227,.10,.34)
const bellMat=alloy('Motor • black anodized',0x29282d,.49,.38)
const flux=alloy('Motor • magnet',0x454851,.54,.39)
const stator=alloy('Motor • iron lamination',0x222127,.38,.47)
const wire=alloy('Motor • enamelled copper',0xcc7136,.57,.32)
const bolt=alloy('Motor • bright steel',0xbbbdc0,.64,.29)
const composite=alloy('Propeller • carbon',0x323236,.24,.45)

function group(p,name,x=0,y=0,z=0) {
  const a=new T.Group()
  a.name=name; a.position.set(x,y,z); p.add(a)
  return a
}
function piece(p,name,g,m,x=0,y=0,z=0) {
  const a = new T.Mesh(g,m)
  a.position.set(x,y,z); a.name=name
  a.castShadow=true; a.receiveShadow=true
  p.add(a)
  return a
}
function solid(vertices,faces,normals) {
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(faces)
  if (normals) g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  else g.computeVertexNormals()
  return g
}

// Lathed sections preserve the open bore, turn-downs and sharp annular edges.
function turned(p,name,m,profile,segments=56) {
  const g=share('lathe'+segments+';'+profile.join(','),()=>{
    const v=[],f=[],n=[]
    for(let i=0;i<profile.length;i++){
      const [a,b]=profile[i],[c,d]=profile[(i+1)%profile.length]
      const len=Math.hypot(d-b,c-a)
      if(!len || (!a && !c)) continue
      const o=v.length/3
      for(let j=0;j<segments;j++) {
        const s=Math.sin(TAU*j/segments),q=Math.cos(TAU*j/segments)
        v.push(a*s,b,a*q,c*s,d,c*q)
        for(let k=0;k<2;k++) n.push((d-b)*s/len,(a-c)/len,(d-b)*q/len)
        const u=o+j*2,w=o+(j+1)%segments*2
        if(a) f.push(u,w,u+1)
        if(c) f.push(u+1,w,w+1)
      }
    }
    return solid(v,f,n)
  })
  return piece(p,name,g,m)
}
function boltHead(p,name,x,y,z,r,h,m=bolt,count=12) {
  const g=share('cap'+[r,h,count],()=>new T.CylinderGeometry(r,r,h,count))
  return piece(p,name,g,m,x,y,z)
}

// Continuous rounded winding envelope. The radius profile at each layer
// models the enamel ridges rather than painting stripes into a texture.
function winding() {
  return share('winding',()=>{
    const v=[],f=[],rows=[]
    const n=12, turns=8, step=.743
    for(let t=0;t<turns;t++) {
      const z=5.35+t*step
      rows.push([z,.12],[z+.22,0],[z+.535,0])
    }
    rows.push([5.35+turns*step,.12])
    rows.forEach(([z,s],i)=>{
      const half=1.315+.103*(z-5.35)
      for(let j=0;j<n;j++) {
        const quadrant=Math.floor(j/3)
        const a=quadrant*Math.PI/2+j%3*Math.PI/4
        const rr=.51-s
        const x=(quadrant===0||quadrant===3?1:-1)*(half-.51)+Math.cos(a)*rr
        const y=(quadrant<2?1:-1)*5.12+Math.sin(a)*rr
        v.push(x,y,z)
        const k=i*n+j,l=i*n+(j+1)%n
        if(i>0) f.push(k-n,l-n,k,l-n,l,k)
      }
    })
    const o=(rows.length-1)*n
    for(let i=1;i<n-1;i++) f.push(0,i+1,i,o,o+i,o+i+1)
    return solid(v,f)
  })
}

// A blade section has a cambered upper surface, a rounded nose and a fine
// trailing edge. Chord, sweep, root thickening and local pitch vary with span.
// The orange end is a second solid so it can be reassigned in Blender.
const stations=[
  // radius, chord, sweep, pitch°, thickness, vertical ordinate
  [3.0,3.65,0,0,1.40,0],[5.8,4.8,0,4,1.8,0],[8,6.7,-.18,11,1.85,.03],
  [11,9.5,-.52,16,1.73,.08],[15,12.3,-.83,19,1.58,.11],
  [19,14.26,-.98,18,1.46,.13],[24,15.06,-.92,16,1.36,.15],
  [30,15.14,-.6,14,1.28,.17],[36,14.74,-.1,12.4,1.15,.19],
  [42,14.0,.54,11,1.09,.21],[48,13.1,1.32,10,1.01,.24],
  [54,12.1,2.18,9,.93,.27],[60,11.1,3.22,8,.86,.3],
  [65,10.14,4.22,7.2,.8,.33],[68,9.4,4.85,6.75,.74,.33],
  [69.85,8.07,5.25,6.5,.66,.32],[71,5.95,5.5,6.35,.54,.3],
  [71.58,3.3,5.65,6.3,.39,.28],[71.77,.57,5.7,6.3,.14,.27]
]
function foil(hand,tip) {
  return share('foil'+hand+tip,()=>{
    const rows=tip?stations.slice(13):stations.slice(0,14)
    const v=[],f=[],n=20
    rows.forEach(([r,c,s,pitch,h,rise],i)=>{
      const a=pitch*Math.PI/180
      for(let j=0;j<n;j++){
        const phase=j*TAU/n,t=(1+Math.cos(phase))*.5
        const dy=.5*h*Math.sin(phase)*(1.39-.78*t)+.088*c*t*(1-t)
        const dz=(t-.5)*c
        v.push(r-4.85,rise+dy*Math.cos(a)-dz*Math.sin(a),
          hand*(s+dy*Math.sin(a)+dz*Math.cos(a)))
        const k=i*n+j,l=i*n+(j+1)%n
        if(i) f.push(k-n,k,l,l,l-n,k-n)
      }
    })
    const o=n*(rows.length-1)
    for(let j=1;j<n-1;j++) f.push(0,j,j+1,o,o+j+1,o+j)
    if(hand<0) for(let i=0;i<f.length;i+=3) [f[i+1],f[i+2]]=[f[i+2],f[i+1]]
    return solid(v,f)
  })
}
function box(p,name,m,w,h,d,y,r,angle) {
  const g=share('box'+[w,h,d],()=>new T.BoxGeometry(w,h,d))
  const obj=piece(p,name,g,m,Math.sin(angle)*r,y,Math.cos(angle)*r)
  obj.rotation.y=angle
  return obj
}

export function motor(parent,index,sign=1) {
  const id='M'+index+' · ', hand=sign<0?-1:1
  const base=group(parent,id+'Stator and pedestal')
  const bell=group(parent,id+'Outrunner bell')
  const prop=group(parent,id+'Folding propeller')
  const blades=[]

  turned(base,'Pod shell',white,[[0,-9.62],[13,-9.62],[14.2,-9.46],[15.6,-8.97],
    [16.27,-7.1],[16.47,6.5],[16.22,7],[0,7]])
  turned(base,'Rubber isolation band',rubber,[[15.3,-8.2],[16.47,-8.2],[16.69,-7.98],
    [16.69,-6.36],[16.46,-6.1],[15.3,-6.1]])
  turned(base,'Orange collar',orange,[[0,7],[16.58,7],[16.96,7.39],[17,8.85],
    [16.62,9.33],[16.18,9.52],[0,9.52]])
  turned(base,'Stator foot',bellMat,[[0,9.52],[13.57,9.52],[13.57,10.19],
    [13.22,10.51],[0,10.51]])
  turned(base,'Stator spider',stator,[[5.36,10.51],[12.31,10.51],[12.31,11.785],
    [5.36,11.785]],48)
  turned(base,'Bearing carrier',stator,[[0,10.51],[5.36,10.51],[5.36,24.54],
    [5.08,24.83],[0,24.83]],36)
  turned(base,'Service plate',bellMat,[[0,-10],[8.25,-10],[8.59,-9.62],[0,-9.62]],36)
  for(let i=0;i<4;i++){
    const a=TAU*(i+.5)/4
    boltHead(base,'Service screw '+(i+1),11*Math.sin(a),-9.80,11*Math.cos(a),.96,.36)
  }
  const coils=group(base,id+'12 copper windings')
  const teeth=group(base,id+'12 pole shoes')
  const magnets=group(bell,id+'12 permanent magnets')
  for(let i=0;i<12;i++) {
    const a=i*TAU/12, seq=String(i+1).padStart(2,'0')
    piece(coils,id+'Coil '+seq,winding(),wire,0,17.79,0).rotation.y=a
    box(teeth,'Pole '+seq,stator,3.32,12.13,.87,17.85,11.89,a+TAU/24)
    box(magnets,'Magnet '+seq,flux,3.44,11.49,1.04,18.125,13.51,a+TAU/24)
    if(i%2===0) box(bell,'Rib '+(1+i/2),bellMat,1.83,11.79,.88,18.11,14.46,a+TAU/24)
  }
  turned(bell,'Lower open rim',bellMat,[[12.88,10.75],[14.79,10.75],[15,11.01],
    [15,12.15],[14.82,12.38],[12.88,12.38]])
  turned(bell,'Crown',bellMat,[[12.9,23.87],[14.96,23.87],[14.96,25.18],
    [13.59,26.59],[12.76,26.78],[0,26.78],[0,25.15],[12.9,25.15]])
  turned(bell,'Top flange',stator,[[5,26.78],[11.19,26.78],[10.95,27.08],[5,27.08]],48)
  for(let i=0;i<3;i++){
    const a=TAU*i/3+.35
    boltHead(bell,'Crown bolt '+(i+1),8.61*Math.sin(a),27.33,8.61*Math.cos(a),.99,.52)
  }
  turned(prop,'Blade hub',bellMat,[[0,26.78],[4.1,26.78],[4.27,27.02],
    [4.27,30.65],[3.99,30.96],[0,30.96]],32)
  boltHead(prop,'Spindle',0,32.13,0,1.69,2.34,bolt,24)
  for(let i=0;i<2;i++) {
    const side=group(prop,'Fork '+(i+1))
    side.rotation.y=Math.PI*i
    const blade=group(side,'Hinge '+(i+1),4.85,29.27,0)
    blades.push(blade)
    box(side,'Fork plate',bellMat,3.2,.75,4.85,27.96,4.28,Math.PI/2)
    boltHead(side,'Hinge pin',4.85,29.38,0,1.1,2.27,flux)
    piece(blade,'Airfoil '+(i+1),foil(hand,false),composite)
    piece(blade,'Visibility tip '+(i+1),foil(hand,true),orange)
  }
  return {bell,prop,blades}
}
