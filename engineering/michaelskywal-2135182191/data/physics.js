// E4 | web interpolation of the published DC/thermal cases and odd-mode section sweeps.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function weights(arr,x){
 x=clamp(x,arr[0],arr.at(-1))
 for(let i=0;i<arr.length;i++){
   if(x===arr[i])return [[x,1]]
   if(x<arr[i]){let t=(x-arr[i-1])/(arr[i]-arr[i-1]);return [[arr[i-1],1-t],[arr[i],t]]}
 }
 throw Error('非数值工况')
}
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c]
const add=([a,b],[c,d])=>[a+c,b+d]
const scale=([a,b],s)=>[a*s,b*s]
const db=v=>20*Math.log10(Math.max(1e-5,Math.abs(v)))
function sweep(bundle,si,o){
 const params={dw:o.dw,dg:o.dg,dk:o.dk,oz:o.oz}
 let z=si.z,ee=si.ee
 for(const [key,x] of Object.entries(params)){
  const table=si.table[key]
  for(const [a,t] of weights(Array.from(table,v=>v[0]),x)){
   const [_,zz,e]=table.find(v=>v[0]===a)
   z+=(zz-si.z)*t;ee+=(e-si.ee)*t
  }
 }
 const s=bundle.channel,c=bundle.cu,z0=s.Zdiff_ref,delay=Math.sqrt(ee)/299792458
 const skew=Math.abs(si.p_mm-si.n_mm)*1e9*delay
 if(!o.dw&&!o.dg&&o.dk===s.Dk&&o.oz===1)return {z,skew,ee,S21:si.S21,S11:si.S11,NEXT:si.NEXT,FEXT:si.FEXT}
 const S21=[],S11=[],NEXT=[],FEXT=[]
 for(const f of si.freq){
  const om=f*2*Math.PI*1e9,k=om*delay
  const Rs=Math.sqrt(Math.PI*f*1e9*4e-7*Math.PI*c.rho20_ohm_m)*s.roughness_factor
  const R=2*Math.hypot(Rs,c.rho20_ohm_m/(o.oz*c.outer_um*1e-6))/((si.w+o.dw)*.001)
  const a=R/(2*z)+k*s.tan_delta/2
  let A=[1,0],B=[0,0],C=[0,0],D=[1,0]
  const step=(u,v,w)=>{
   ;[A,B,C,D]=[add(mul(A,u),mul(B,w)),add(mul(A,v),mul(B,u)),add(mul(C,u),mul(D,w)),add(mul(C,v),mul(D,u))]
  }
  for(let i=0;i<si.sections.length;i++){
   if(i){
    const Z=om*s.via_inductance_nH*2e-9,Y=om*s.via_cap_pF*.5e-12
    step([1-Z*Y/2,0],[0,Z*(1-Z*Y/4)],[0,Y])
   }
   const L=si.sections[i]*.001
   const v=[Math.sinh(a*L)*Math.cos(k*L),Math.cosh(a*L)*Math.sin(k*L)]
   step([Math.cosh(a*L)*Math.cos(k*L),Math.sinh(a*L)*Math.sin(k*L)],scale(v,z),scale(v,1/z))
  }
  let l=add(A,scale(B,1/z0)),r=add(scale(C,z0),D)
  const den=Math.hypot(...add(l,r)),s21=2*Math.cos(om*skew*5e-13)/den
  const x=k*si.parallel_mm*.001,kl=si.kL,kc=kl*ee/o.dk
  S21.push(db(s21));S11.push(db(Math.hypot(...add(l,scale(r,-1)))/den))
  NEXT.push(db((kl+kc)/2*Math.sin(x)));FEXT.push(db((kl-kc)*.5*x*s21))
 }
 return {z,skew,ee,S21,S11,NEXT,FEXT}
}
export function evaluate(bundle,board,opt={}){
 const b=bundle.boards[board],s=b.si
 const o={power:100,oz:1,pad:1,shell:true,rate:20,dw:0,dg:0,dk:4.4,...opt}
 const nyquist=+o.rate===5?2.5:5,idx=Math.round(nyquist*10)
 const dyn=sweep(bundle,s,o),eye=s.eyes[String(o.rate)]
 const result={...dyn,nx:bundle.nx,ny:bundle.ny,vias:b.base.vias,nyquist,freq:s.freq,
               s21:dyn.S21[idx],s11:dyn.S11[idx],next:dyn.NEXT[idx],fext:dyn.FEXT[idx],
               eye:eye.wave,eyeHeight:eye.height,serial20:s.eyes.serial20,
               nominalEye:true,xtalkGrid:s.xtalkGrid,H:s.H_mA_m}
 const N=bundle.nx*bundle.ny
 result.T=Array(N).fill(0);result.V=Array(N).fill(-1);result.J=Array(N).fill(0)
 const list=['mos','reg','hub','ir','totalIr','amps','watts','skin']
 for(let k of list)result[k]=0
 const wt=weights([1,2],+o.oz)
 for(const [oz,wo] of wt)
  for(const [power,wp] of weights(Array.from(bundle.loads,q=>q[0]),+o.power))
   for(const [pad,wt] of (o.shell?weights([.5,1,1.5],+o.pad):[[0,1]])){
    const row=b.heat.find(t=>t.pad===pad&&t.oz===oz&&t.power===power)
    const q=wo*wp*wt
    for(let k of list)result[k]+=q*row[k]
    for(let i=0;i<N;i++)result.T[i]+=q*row.T[i]
   }
 if(!o.shell)result.skin=null
 result.temp=Math.max(result.reg,result.hub,result.mos)
 for(const [oz,wo] of wt){
  const d=b.dc[oz-1]
  for(let i=0;i<N;i++){
   if(d.V[i]>=0)result.V[i]=Math.max(0,result.V[i])+wo*d.V[i]*result.ir
   result.J[i]+=wo*d.J[i]*result.amps
  }
 }
 return result
}


