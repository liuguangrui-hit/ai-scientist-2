// Piecewise multilinear interpolation only inside the solved grids.
import {clamp} from './mechanics.js'
function makeTable(rows,keys){
 const axes=keys.map(k=>Array.from(new Set(rows.map(r=>r[k]))).sort((a,b)=>a-b))
 const map=new Map(rows.map(r=>[keys.map(k=>r[k]).join('/'),r]))
 return values=>{
  const out={}
  function visit(d,path,w){
   if(d===keys.length){
    const row=map.get(path.join('/'))
    if(!row)throw Error('工况网格不完整 '+path)
    for(const [k,v] of Object.entries(row)){
     if(typeof v==='number')out[k]=(out[k]||0)+w*v
     if(typeof v==='boolean')out[k]=(out[k]??true)&&v
    }
    return
   }
   const data=axes[d],v=clamp(values[d],data[0],data.at(-1)),i=data.findIndex(u=>u>=v)
   if(v===data[i])visit(d+1,[...path,v],w)
   else{
    const l=data[i-1],r=data[i],u=(v-l)/(r-l)
    visit(d+1,[...path,l],w*(1-u));visit(d+1,[...path,r],w*u)
   }
  }
  visit(0,[],1)
  return out
 }
}
export function model(sim,manufacturing){
 const aero=makeTable(sim.aero,['alt','wind','diam','mass'])
 const elastic=makeTable(sim.structure.filter(r=>r.mesh===32),['wall','rib'])
 const polar=makeTable(sim.polar,['alt','speed'])
 const speeds=Array.from(new Set(sim.polar.map(r=>r.speed))).sort((a,b)=>a-b)
 const nominal=elastic([.85,2.4])
 const base=manufacturing.nominal_g
 return s=>{
  const f=elastic([s.wall,s.rib])
  const ratio={upper:s.wall/.85,lower:s.wall/.85,front:f.grams/nominal.grams,rear:f.grams/nominal.grams,prop:(s.prop/4.7)**2,cells:s.capacity/2250}
  const groups={},center=[0,0,0]
  let mass=0
  const bom=manufacturing.bom.map(r=>{
   const g=r.mass_g*(ratio[r.id]??1)
   groups[r.group]=(groups[r.group]||0)+g
   mass+=g
   center[0]+=g*(r.x+(r.id==='camera'?s.offset:0));center[1]+=g*r.y;center[2]+=g*r.z
   return {...r,g}
  })
  const c=center.map(a=>a/mass)
  if(Math.abs(mass-base)<1e-8)mass=base
  const a=aero([s.alt,s.wind,s.prop,mass])
  const curve=speeds.map(v=>polar([s.alt,v]))
  const weight=mass*.00980665
  const peakScale=(weight+Math.sqrt(weight*weight+2400*weight/f.compliance))/f.peakN
  const t=sim.thermal.series[Math.round(s.time*(sim.thermal.series.length-1)/100)]
  return {mass,margin:manufacturing.limit_g-mass,groups,center:c,bom,a,curve,f,t,
   thrust:a.thrustRatio,cruise:a.cruiseMin*s.capacity/2250,hover:a.hoverMin*s.capacity/2250,
   buckling:f.buckling*base/mass,sf3g:f.sf3g*base/mass,sfDrop:f.sfDrop/peakScale,
   armMPa:f.armDropMPa*peakScale,dropMPa:f.dropMPa*peakScale,clipped:mass<220||mass>275}
 }
}
