// Units N mm s MPa deg. Values outside strength/activation limits are demand only.
export function solve(data,p={}) {
 const c=data.config, b={...c,...p}, a=b.angle, g=c.geometry
 const {PI,min,max,sin,cos,hypot,exp,atan}=Math, rad=PI/180
 const land=b.stance==='landing'
 const grf=(b.mass+b.load)*c.grav*(land?g.landingMultiplier:b.stance==='single'?1:0.5)
 const q=a*rad+atan(b.lift/g.liftRun)
 const arm=g.r0+g.rSin*sin(q)
 const frac=land?1:g.staticForeShare+(1-g.staticForeShare)*min(1,a/g.toeOffDeg)
 const resist=frac*((land?g.landingLever:g.fore)*cos(q)-g.height*sin(q))-(1-frac)*g.heel
 const assist=b.brace?min(grf*resist/1000,g.braceNm):0
 const force=max(0,(grf*resist-1000*assist)/arm)
 const contact=hypot(grf+force*cos(q*0.20),force*sin(q*0.20))
 const nom=force/b.area, fe=data.response
 let k=1;while(k<fe.length-1&&fe[k].nom<nom)k++
 const L=fe[k-1],H=fe[k],t=(nom-L.nom)/(H.nom-L.nom)
 const mix=(x,y)=>x+(y-x)*t
 const val=name=>mix(L[name],H[name])
 const field=L.field['map']((row,i)=>({z:(i+.5)/L.field.length,stress:mix(row[0],H.field[i][0]),strain:mix(row[1],H.field[i][1]),mises:mix(row[2],H.field[i][2])}))
 const h=c.hill
 const excursion=g.r0*q+g.rSin*(1-cos(q))+val('dL')
 const omega=(land?g.landingSpeed:g.angularSpeed)*rad
 function capacity([f0,l0,pen,lstart],shortening){
   const y=l0*sin(pen*rad),x=l0*Math.sqrt(lstart*lstart-sin(pen*rad)**2)-shortening
   const len=hypot(y,x),cosA=max(0,x/len),l=len/l0,v=omega*arm*cosA/(h.vmax*l0)
   const fl=exp(-(((l-1)/h.width)**2))
   const fv=v>=0?max(0,(1-v)/(1+v/h.curvature)):1+(h.eccMax-1)*(-v)/(h.eccRate-v)
   const passive=f0*cosA*max(0,(exp(h.passiveRate*(l-1)/h.passiveSpan)-1)/(exp(h.passiveRate)-1))
   return [f0*fl*fv*cosA,passive,l,fl,fv,Math.acos(cosA)/rad]
 }
 const [cg,pg,lg,flg,fvg,pgDeg]=capacity(h.gas,excursion+g.kneeArm*b.knee*rad)
 const [cs,ps,ls,fls,fvs,psDeg]=capacity(h.sol,excursion)
 const need=max(0,force-pg-ps),sum=cg*cg+cs*cs
 let ag=need*cg/sum,as=need*cs/sum
 if(ag>1&&need<=cg+cs){ag=1;as=(need-cg)/cs}
 else if(as>1&&need<=cg+cs){as=1;ag=(need-cs)/cg}
 const gas=pg+ag*cg,sol=ps+as*cs
 const f=c.foot
 function pressures(d){return f.gap['map']((v,i)=>max(0,d-v)*f.stiffness[i])}
 let lo=0,hi=10
 for(let n=0;n<40;n++){
   const mid=(lo+hi)*.5
   if(pressures(mid).reduce((v,x,i)=>v+x*f.area[i],0)>frac*grf)hi=mid;else lo=mid
 }
 const pressure=pressures((lo+hi)*.5)['map'](v=>1000*v)
 const stress=val('stress'),strain=val('strain')
 return {angle:a,grf,arm,resist,force,contact,assist,nom,bw:force/(b.mass*c.grav),gas,sol,ag,as,lg,ls,flg,fls,fvg,fvs,pgDeg,psDeg,pg,ps,cg,cs,frac,pressure,field,stress,strain,microstrain:strain*1e4,sf:c.fea.strengthMPa/stress,mises:val('mises'),extension:val('dL'),insertion:val('insertion'),zE:val('zE'),zS:val('zS'),infeasible:ag>1||as>1||pg+ps>force||!Number.isFinite(ag),outside:nom>H.nom}
}
