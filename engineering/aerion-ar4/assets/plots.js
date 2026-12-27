import {spec,clamp} from './model/rig.js'
export const n=(x,k=1)=>x!=null&&Number.isFinite(+x)?(+x).toFixed(k):'—'
const metric=(key,val,css='')=>'<div>'+key+'<strong class="'+css+'">'+val+'</strong></div>'
const line=(x1,y1,x2,y2,c='#304246')=>'<line x1="'+x1+'" x2="'+x2+'" y1="'+y1+'" y2="'+y2+'" stroke="'+c+'"/>'
const text=(x,y,t,anchor='start')=>'<text x="'+x+'" y="'+y+'" fill="#a5bfbc" font-size="9" text-anchor="'+anchor+'">'+t+'</text>'
const path=(pairs,c='#5adfbe')=>'<polyline points="'+pairs.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="1.45" stroke-linejoin="round"/>'
function chart(data,xKey,yKey,x0,title,unit,extras={}){
  const xs=data.map(p=>p[xKey]),ys=data.map(p=>p[yKey])
  const left=xs[0],right=xs.at(-1),min=Math.floor(Math.min(...ys)),max=Math.ceil(Math.max(...ys))
  const coord=x=>extras.log?Math.log10(x):x
  const X=x=>33+(coord(x)-coord(left))/(coord(right)-coord(left)||1)*235,Y=y=>75-(y-min)/(max-min||1)*64
  let nodes=''
  if(extras.threshold!=null&&min<extras.threshold){
    const py=Y(extras.threshold)
    nodes+='<rect x="33" y="'+py+'" width="235" height="'+Math.max(0,75-py)+'" fill="#0fb59b1d"/>'+line(33,py,268,py,'#357c75')+text(266,py-3,extras.threshold+' dB','end')
  }
  for(const y of [min,max])nodes+=line(33,Y(y),268,Y(y))+text(28,Y(y)+3,y,'end')
  for(const x of extras.log?[left,10,100,right]:[left,(left+right)/2,right])nodes+=text(X(x),90,n(x,Number.isInteger(x)?0:1),'middle')
  for(const [x,label] of extras.markers||[])if(x<right&&x>left)nodes+=line(X(x),16,X(x),75,'#966e3c')+text(X(x),11,label,'middle')
  const val=data.reduce((a,b)=>Math.abs(b[xKey]-x0)<Math.abs(a[xKey]-x0)?b:a)
  nodes+=path(data.map(p=>[n(X(p[xKey])),n(Y(p[yKey]))]))
  nodes+=line(X(val[xKey]),12,X(val[xKey]),75,'#92c9c396')+'<circle cx="'+X(val[xKey])+'" cy="'+Y(val[yKey])+'" r="3" fill="#fff"/>'
  return '<div class="plot"><div class="row"><b>'+title+'</b><span class="caption">'+unit+'</span></div><svg viewBox="0 0 278 95" role="img" aria-label="'+title+'">'+nodes+'</svg></div>'
}
function interp(a,key,x){
  const i=a.findIndex(o=>o[key]>=x)
  if(i<0)return a.at(-1)
  if(!i||a[i][key]===x)return a[i]
  const r=a[i-1],s=a[i],t=(x-r[key])/(s[key]-r[key])
  return Object.fromEntries(Object.keys(r).map(k=>[k,r[k]+t*(s[k]-r[k])]))
}
export function estimate(bundle,state){
  const base={mass_g:1450,...bundle.summary}
  for(const [k,x0] of Object.entries(spec)){
    if(state[k]===x0)continue
    const axis=bundle.param[k]
    const row=interp(axis,'x',state[k]),nominal=interp(axis,'x',x0)
    for(const f of ['mass_g','hover_min','f0_hz','sf','atten75_pct'])base[f]+=row[f]-nominal[f]
  }
  const cruise=interp(bundle.cruise,'ms',state.velocity),gust=bundle.gust.find(o=>o.wind===state.wind),iso=interp(bundle.iso,'hz',state.hz)
  return {base,cruise,gust,iso}
}
export function renderSim(bundle,s,metrics){
  const {base:b,cruise:c,gust:g,iso:i}=metrics
  const summary=metric('整机质量',n(b.mass_g,0)+' g',b.mass_g>1450?'warn':'')+metric('悬停时长',n(b.hover_min)+' min')+
    metric('模态基频',n(b.f0_hz)+' Hz',b.f0_hz<12||b.f0_hz>18?'warn':'')+metric('75 Hz 衰减',n(b.atten75_pct)+' %',b.atten75_pct>=88?'ok':'bad')+
    metric('锁座安全系数',n(b.sf,2),b.sf>=2.2?'ok':'bad')+metric('对角轴距',n(100+2*s.arm_mm,0)+' mm')
  const change=Object.keys(spec).some(k=>s[k]!==spec[k])
  const param='<div class="metric">'+summary+'</div><p>'+(change?'单因素扫参相对基准的差值叠加，忽略交互项。':'额定工况 · 1.45 kg 全载。')+(b.mass_g>1450?' 已超过额定质量。':'')+'</p>'
  const info=metric('前飞功率',n(c.w)+' W')+metric('前飞航时',n(c.min)+' min')+
    metric('前飞声级 / 1 m',n(c.dba)+' dBA')+metric('侧风声级 / 1 m',n(g.dba)+' dBA')+
    metric('侧风悬停功率',n(g.w)+' W')+metric('侧风悬停航时',n(g.min)+' min')+
    metric('滚转恢复',g.recovery_s==null?'未收敛':n(g.recovery_s,3)+' s',g.recovery_s==null||g.recovery_s>=.65?'warn':'ok')+
    metric(n(s.hz,0)+' Hz 传递率',n(i.db)+' dB',i.db<=-18?'ok':'warn')
  const charts=chart(bundle.cruise,'ms','w',s.velocity,'前飞功率','m/s · W')+chart(bundle.cruise,'ms','min',s.velocity,'前飞航时','m/s · min')+
    chart(bundle.iso,'hz','db',s.hz,'隔振幅频响应','对数 Hz · dB',{log:true,threshold:-20,markers:[[b.rpm/60,'1P'],[b.rpm/30,'2P']]})+
    chart(g.trace.map(([t,v])=>({t,v})),'t','v',0,'阵风滚转角','s · °')
  return {param,info,charts}
}
export function showPath(paths,progress=1){
  const all=paths.flat()
  if(!all.length)return ''
  const coords=i=>all.map(p=>p[i]),xs=coords(0),ys=coords(1)
  const loX=Math.min(...xs),hiX=Math.max(...xs),loY=Math.min(...ys),hiY=Math.max(...ys)
  const scale=Math.min(252/(hiX-loX||1),100/(hiY-loY||1))
  const toXY=([x,y])=>[n(137+(x-(loX+hiX)/2)*scale),n(59-(y-(loY+hiY)/2)*scale)]
  let count=Math.floor(clamp(progress,0,1)*all.length)
  let h='',tip=''
  for(const points of paths){
    const line=points.map(toXY)
    h+=path(line,'#425458')
    if(count>0){
      const live=line.slice(0,count)
      h+=path(live)
      if(live.length)tip='<circle r="3" cx="'+live.at(-1)[0]+'" cy="'+live.at(-1)[1]+'" fill="#ffc373"/>'
      count-=points.length
    }
  }
  return '<svg viewBox="0 0 274 118">'+h+tip+'</svg>'
}
