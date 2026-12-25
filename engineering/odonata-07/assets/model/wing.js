import * as T from '../vendor/three.module.js';

// Wing coordinates: span fraction t and signed chord position u.
// Both skins, all junctions and the perimeter use the same cambered section.
const PI = Math.PI, V = T.Vector3;
const mix = (a,b,k) => a + (b-a)*k;
const sat = x => Math.max(0,Math.min(1,x));
const smooth = x => (x=sat(x), x*x*(3-2*x));
const alloy = (name,color,metalness,roughness,more={}) =>
  new T.MeshStandardMaterial({name,color,metalness,roughness,...more});
const finish = {
  skin: alloy('Film • clear PET 100 µm',0xe1fcf4,.06,.16,{
    opacity:.079, transparent:true, depthWrite:false
  }),
  rim: alloy('Spar • brushed titanium',0xa2a6a8,.56,.32),
  rib: alloy('Vein • nickel graphite',0x676969,.31,.42),
  web: alloy('Filament • smoke',0x818784,.22,.5),
  dot: alloy('Junction • tungsten',0x454849,.37,.36),
  clamp: alloy('Ferrule • black polymer',0x232329,.18,.35),
  green: alloy('Wing guard • jade',0x09ab60,.33,.31)
};

// Build each material into a single indexed mesh. The fasteners remain
// disconnected shells for editing via Separate by Loose Parts in Blender.
class Batch {
  constructor(){ this.p=[]; this.i=[]; }
  point(p){ this.p.push(p.x,p.y,p.z); return this.p.length/3-1; }
  quad(a,b,c,d){ this.i.push(a,b,c,a,c,d); }
  sweep(path,radius,N=7,flatten=1){
    const n=path.length, start=this.p.length/3;
    for(let i=0;i<n;i++){
      const axis=path[Math.min(n-1,i+1)].clone().sub(path[Math.max(0,i-1)]).normalize();
      const wide=new V(axis.z,0,-axis.x).normalize(), thin=new V().crossVectors(axis,wide);
      const r=typeof radius==='function' ? radius(i/(n-1)) : radius;
      for(let j=0;j<N;j++){
        const a=2*PI*j/N;
        this.point(path[i].clone().addScaledVector(wide,r*Math.cos(a)).addScaledVector(thin,r*flatten*Math.sin(a)));
        if(i){
          const v=start+i*N+j, w=start+i*N+(j+1)%N;
          this.quad(v-N,w-N,w,v);
        }
      }
    }
    const a=this.point(path[0]), b=this.point(path[n-1]), end=start+N*(n-1);
    for(let j=0;j<N;j++){
      const k=(j+1)%N;
      this.i.push(a,start+k,start+j,b,end+j,end+k);
    }
  }
  bead(p,r){
    const N=7, top=this.point(p.clone().add(new V(0,r,0)));
    for(let k=1;k<=3;k++){
      const h=k*PI/4;
      for(let j=0;j<N;j++){
        const a=j*2*PI/N;
        const v=this.point(p.clone().add(new V(r*Math.sin(h)*Math.cos(a),r*Math.cos(h),r*Math.sin(h)*Math.sin(a))));
        const w=v+(j===N-1?1-N:1);
        if(k===1)this.i.push(top,w,v);
        else this.quad(v-N,w-N,w,v);
      }
    }
    const bottom=this.point(p.clone().add(new V(0,-r,0)));
    for(let j=0;j<N;j++)this.i.push(bottom,bottom-N+j,bottom-N+(j+1)%N);
  }
  publish(parent,name,material){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    geo.setIndex(this.i);
    geo.computeVertexNormals();
    const m=new T.Mesh(geo,material);
    m.name=name;
    parent.add(m);
    return m;
  }
}

const sample=(n,f) => Array.from({length:n+1},(_,i)=>f(i/n));
export function makeWing(parent,side,front){
  if(Math.abs(side)!==1)throw Error('Wing side must be -1 or +1');
  const id=(side<0?'L':'R')+(front?'F':'R');
  const length=(front?7.55:6.95)-.38, sweep=front?1.25:-3.25;
  const span = x => 1-(1-x)**2;
  const thickness=.001;
  function section(t,u){
    // The radius fades as sqrt(1-t), giving a rounded return at the apex.
    // Normalized for 1.65 and 1.85 units of maximum chord respectively.
    const half=(front?.79043:.84082)*Math.sqrt(Math.max(0,1-t))*
      (.048+1.64*t+1.19*t*t+.33*t*t*t)*(front?1:1+.20*(1-t));
    const center=sweep*t + (front?.11:-.065)*Math.sin(t*PI)
      +.034*Math.sin(3*PI*t);
    const x=.38+length*t;
    const z=center+u*half;
    const twist=(front?1:-1)*(.125-.24*t);
    const y=.083*Math.sin(PI*t)-.042*t*t + half*(
      .102*(1-u*u) + twist*u + .005*Math.cos(PI*(u*4.5+.29*t))*(1-u*u));
    return new V(x*side,y,z);
  }

  // An actual closed, double-skin film with perimeter walls and a rounded tip.
  const film=new Batch(), nx=90, nz=20, layers=[];
  for(const sign of [1,-1]){
    const rows=[];
    for(let i=0;i<nx;i++){
      const t=span(i/nx), row=[];
      for(let j=0;j<=nz;j++){
        const p=section(t,2*j/nz-1); p.y+=sign*thickness/2;
        row.push(film.point(p));
        if(i&&j){
          const old=rows[i-1], a=old[j-1], b=old[j], c=row[j], d=row[j-1];
          sign>0 ? film.quad(a,b,c,d) : film.quad(a,d,c,b);
        }
      }
      rows.push(row);
    }
    const tip=section(1,0); tip.y+=sign*thickness/2;
    const tipIndex=film.point(tip), last=rows[nx-1];
    for(let j=0;j<nz;j++){
      if(sign>0)film.i.push(last[j],last[j+1],tipIndex);
      else film.i.push(last[j],tipIndex,last[j+1]);
    }
    layers.push([...rows[0],...rows.slice(1).map(row=>row[nz]),tipIndex,...rows.slice(1).reverse().map(row=>row[0])]);
  }
  const [up,down]=layers;
  for(let i=0;i<up.length;i++){
    const j=(i+1)%up.length;
    film.quad(up[j],up[i],down[i],down[j]);
  }
  if(side<0)for(let k=0;k<film.i.length;k+=3){
    const swap=film.i[k]; film.i[k]=film.i[k+1]; film.i[k+1]=swap;
  }
  const shell=film.publish(parent,'Membrane_'+id,finish.skin);
  shell.userData.thickness_mm=.1;
  shell.renderOrder=1;

  const edge=new Batch(), ribs=new Batch(), web=new Batch(), fittings=new Batch();
  const dots=new Batch(), tipGuard=new Batch();
  const leading=front?1:-1;
  for(const e of [-1,1]){
    const lead=e===leading;
    edge.sweep(sample(92,q=>section(span(q),e)), q=>lead?.008+.018*(1-q)**3:.006+.005*(1-q)**2,9);
    const centers=lead?[.188,.303,.42,.545,.663,.773]:[.25,.504,.755];
    for(const t of centers){
      if(!front && lead && t<.32)continue;
      const h=(lead?.091:.103)/length;
      const path=[-1,-.89,-.65,.65,.89,1].map(q=>section(t+h*q,e));
      fittings.sweep(path,q=>[.021,.029,.029,.029,.029,.021][Math.round(q*5)],10,.82);
    }
  }
  if(!front){
    tipGuard.sweep(sample(27,q=>section(mix(.03,.323,q),leading)),q=>.028+.009*(1-q),10);
  }
  const guard=sample(54,q=>{
    const a=2*q-1;
    return section(1-a*a*(a<0?.134:.10),a<0?leading:-leading);
  });
  tipGuard.sweep(guard,q=>.008+.054*Math.pow(Math.sin(PI*q),.64),12,.64);

  // Secondary branches split from adjoining radial veins. Irregular
  // staggered cross-links are sampled on the same curves at both endpoints.
  const tracks=[-1,-.79,-.58,-.34,-.12,.095,.286,.50,.705,.867,1];
  const join=[0,.035,.16,.025,.06,.25,.035,.13,.05,.29,0];
  function rib(k,t){
    if(k===0||k===tracks.length-1)return tracks[k];
    const u=tracks[k], f=join[k], w=1-u*u;
    const undulation=w*(.035*Math.sin(10*t+.95*k)+.019*Math.sin(22*t+.2*k));
    const drift=w*(-.073*Math.sin(2*PI*t)+.06*Math.sin(1.12*PI*t));
    const pos=u+drift+undulation;
    if(f>.1 && t<f+.135)return mix(rib(k-1,t),pos,smooth((t-f)/.135));
    return pos;
  }
  const stops=tracks.map((_,k)=>[join[k],1]);
  const crossCount=front?13:14;
  for(let k=0;k<tracks.length-1;k++){
    for(let j=0;j<crossCount;j++){
      const m=(j+.5)/crossCount;
      const a=.088+.85*m+.019*Math.sin(6.31*k+.8*k+2.6*j)+.009*Math.cos(3.2*k+1.1*j);
      const b=a+.023*Math.sin(1.2*k+.7*j)+.007*(k%2?1:-1);
      if(a<join[k]+.038||b<join[k+1]+.038||Math.min(a,b)<.16 && j%2===k%2)continue;
      const u=rib(k,a), v=rib(k+1,b);
      if(v-u<.045)continue;
      const bow=.008*Math.sin(17.1*k+1.31*j);
      web.sweep(sample(5,q=>section(mix(a,b,q)+bow*Math.sin(q*PI),mix(u,v,q))),.00265,5);
      if(k>0 && (j+k)%3!==0)dots.bead(section(a,u),.0115);
      if(k<9 && (j+2*k)%3===1)dots.bead(section(b,v),.011);
      stops[k].push(a); stops[k+1].push(b);
    }
  }
  for(let k=1;k<tracks.length-1;k++){
    if(join[k]>.1){
      stops[k-1].push(join[k]); dots.bead(section(join[k],rib(k,join[k])),.0145);
    }else join[k]=0;
  }
  for(let k=1;k<tracks.length-1;k++){
    const ts=[...new Set([...stops[k], ...sample(58,q=>mix(join[k],1,span(q)))])].sort((a,b)=>a-b);
    ribs.sweep(ts.map(t=>section(t,rib(k,t))),q=>(k%3===0?.0054:.0043)+.003*(1-q)**3,6);
  }
  edge.publish(parent,'Spars_'+id,finish.rim);
  ribs.publish(parent,'RadialVeins_'+id,finish.rib);
  web.publish(parent,'CrossVeins_'+id,finish.web);
  dots.publish(parent,'Junctions_'+id,finish.dot);
  fittings.publish(parent,'EdgeFerrules_'+id,finish.clamp);
  tipGuard.publish(parent,'GreenGuard_'+id,finish.green);
  return parent;
}
