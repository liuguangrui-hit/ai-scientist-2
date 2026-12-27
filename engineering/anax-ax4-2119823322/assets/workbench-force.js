export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const rad=x=>x*Math.PI/180
export const f=(x,n=2)=>Number(x).toFixed(n)
export const lerp=(a,b,u)=>a+(b-a)*u
const flex=r=>{
 let z=0
 for(let i=0;i<64;i++){const u=(i+.5)/64;z+=(1-u)**2/(1-(1-r)*u)**3}
 return z
}
function cdf(z){
 const x=Math.abs(z),k=1/(1+.2316419*x)
 const q=.39894228040143*Math.exp(-x*x/2)*k*(.31938153+k*(-.356563782+k*(1.781477937+k*(-1.821255978+k*1.330274429))))
 return z<0?q:1-q
}
function tooth(g){return g.L*g.t*(1+g.r)/2+(g.c+g.y)*(g.crest+.5*(g.c+g.y)*(1/Math.tan(rad(g.alpha))+1/Math.tan(rad(g.beta))))+g.t*g.r*(g.crest+(g.c+g.y)/Math.tan(rad(g.alpha)))}
export function solve(s,sim,baseMass,rho){
 const p=s.params,g=sim.geometry,c=sim.cases[s.material+'_'+s.orientation]
 const straight=Math.abs(p.r-1)<1e-5
 const m=straight?c.straight:c
 const wedge=a=>(Math.tan(rad(a))+c.mu)/(1-c.mu*Math.tan(rad(a)))
 const k=(p.y/g.y)*(g.L/p.L)**3*flex(straight?1:g.r)/flex(p.r)
 const I=k*wedge(p.alpha)/wedge(g.alpha),H=k,K=k*p.L/g.L
 const insert=m.insert_N*I,hold=m.hold_N*H,strain=m.strain_pct*K
 const hold50=m.hold50_N*H
 const sf=m.sf/K
 const a=p.y/Math.tan(rad(p.alpha)),b=p.y/Math.tan(rad(g.beta)),lip=p.L-b-p.c+g.crest
 const stages=[0,20,40,48,50,52,62,80,100],dx=[a,lip,b,p.c,p.c,b,lip,a]
 let run=0,seg=0
 const curve=c.curve.map(([x,v,d,e],i)=>{
   if(i>stages[seg+1]){run+=dx[seg];seg++}
   const x1=run+dx[seg]*(i-stages[seg])/(stages[seg+1]-stages[seg])
   return [x1,v*(i<=50?insert/c.insert_N:hold/c.hold_N),d*p.y/g.y,e*strain/c.strain_pct]
 })
 const cycles=m.cycles.map(v=>v*H)
 const pass=100*cdf(p.c/(Math.SQRT2*s.tol/3))**45
 const sd=Math.SQRT2*s.tol/3
 const baseline=Object.keys(p).every(q=>Math.abs(p[q]-g[q])<1e-5)&&Math.abs(s.tol-.15)<1e-5
 const mass=baseMass+22*g.b*rho*(tooth({...g,...p})-tooth(g))
 const h=curve[50][0]
 return {insert,hold,hold50,strain,sf,curve,cycles,pass,sd,baseline,mass,allow:c.allow_pct,retention:m.retention_pct,straight:c.straight,taper:c,travel:h,
   atOffset(offset,removing){
    const x=clamp(h+(removing?1:-1)*offset,0,2*h)
    let i=removing?50:0
    while(i<99&&curve[i+1][0]<x)i++
    const a=curve[i],b=curve[i+1],u=clamp((x-a[0])/(b[0]-a[0]),0,1)
    return a.map((v,j)=>lerp(v,b[j],u))
   },
   nearest(offset,removing){
    let k=removing?100:0,best=Infinity
    for(let i=removing?50:0;i<=(removing?100:50);i++){const delta=Math.abs(Math.abs(curve[i][0]-h)-offset)
     if(delta<best){best=delta;k=i}}
    return k
   }
 }
}
export function chart(rows,idx,cycles=false){
 const x=rows.map(r=>r[0]),y=rows.map(r=>r[1])
 const lo=cycles?Math.floor(Math.min(...y)*.98):Math.min(0,Math.floor(Math.min(...y)*1.08))
 const hi=Math.ceil(Math.max(...y)*(cycles?1.015:1.12))
 const X=i=>34+238*(x[i]-x[0])/(x.at(-1)-x[0]||1)
 const Y=v=>8+89*(hi-v)/(hi-lo||1)
 const path=rows.map((r,i)=>(i?'L':'M')+f(X(i),1)+' '+f(Y(r[1]),1)).join(' ')
 const line=(x1,y1,x2,y2,c='#385058')=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+c+'"/>'
 const txt=(x,y,t,a='end')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+t+'</text>'
 const dot=cycles?'':line(X(idx),8,X(idx),97,'#94c6c0')+'<circle cx="'+X(idx)+'" cy="'+Y(y[idx])+'" r="3.5" fill="#ffcd76"/>'
 return '<svg viewBox="0 0 282 120" class="chart" role="img" aria-label="'+(cycles?'循环保持力，单位牛顿':'累计行程与插拔力曲线')+'" font-size="10.5" font-family="monospace" fill="#a5bcbb">'+
 [hi,cycles?(hi+lo)/2:0,lo].map(v=>line(34,Y(v),272,Y(v))+txt(29,Y(v)+4,f(v,0))).join('')+
 [0,Math.floor(rows.length/2),rows.length-1].map(i=>txt(X(i),113,f(x[i],cycles?0:1),'middle')).join('')+
 '<path d="'+path+'" fill="none" stroke="'+(cycles?'#79caf1':'#38d9b5')+'" stroke-width="1.8"/>'+dot+'</svg>'
}
