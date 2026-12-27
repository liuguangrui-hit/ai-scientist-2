import {createScene} from './render.js'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),fmt=(x,n=1)=>Number(x).toFixed(n)
const cover=new URLSearchParams(location.search).has('cover')
const mob=()=>matchMedia('(max-width:820px)').matches
const modes=['orbit','body','part','explode','section','avatar']
const modeLabels=['轨道视角','整机 6-DoF','零件拖拽','爆炸拆解','实时剖切','骨架 Avatar']
const shortLabels=['轨道','整机','零件','爆炸','剖切','骨架']
const hints=['拖动旋转 · 滚轮缩放 · 双击复位','拖动整机 · 选择操作平面与平移或旋转','拖动圆点调节姿态 · 切换侧移可改变足距','拖动分解进度条，分层查看装配','切换坐标轴，拖动滑块查看舱内结构','青绿线架 · 蓝色沉陷柱 · 电芯温度层']
const params={air:-30,wind:12,rho:120,watt:12,mm:6,radius:42,stiffness:1}
const initial=()=>({...params,mode:'orbit',axis:'Y',cut:0,explode:0,avatar:false,section:false,selected:'',head:0,pitch:0,earL:0,earR:0,tail:0,crouch:0,hatch:0,legs:{FL:[0,0,0],FR:[0,0,0],HL:[0,0,0],HR:[0,0,0]},pose:[0,0,0,0,0,0],sideDrag:false,rotate:false,plane:'XZ',snowshoe:100,gait:false,field:'none',time:4,play:false,assemble:false,slice:60,path:100})
const st=initial()
let scene,sim,mfg,m,tab=0,open=!mob()&&!cover,toastTimer,previousWidth=innerWidth
const drawer=$('#workbench'),panel=$('.ce-drawer-body')
if(cover)document.body.classList.add('cover')
function toggle(force=!open){
  open=force;drawer.classList.toggle('collapsed',!open);document.body.classList.toggle('closed',!open)
  drawer.inert=!open
  $('#drawer-toggle').setAttribute('aria-expanded',String(open))
  $('#drawer-toggle').classList.toggle('on',open)
}
toggle(open)
function message(text){
  clearTimeout(toastTimer);$('#feedback').textContent=text;$('#feedback').hidden=!text
  document.body.classList.toggle('notice',!!text)
  if(text)toastTimer=setTimeout(()=>message(''),3900)
  return text
}
const data=async file=>{
  const res=await fetch('./data/'+file+'_bundle.json')
  if(!res.ok)throw Error('无法读取数据包 '+file)
  return res.json()
}
// Multilinear interpolation of solver cases. Scalars and node arrays share weights.
function interpolate(cases,at,keys){
  let rows=cases.map(row=>[row,1])
  for(const [name,x] of Object.entries(at)){
    const values=rows.map(([r])=>r[name])
    let a=Math.max(...values.filter(v=>v<=x)),b=Math.min(...values.filter(v=>v>=x))
    if(!isFinite(a))a=b;if(!isFinite(b))b=a
    rows=rows.filter(([r])=>r[name]===a||r[name]===b)
    if(b>a)for(const q of rows)q[1]*=q[0][name]===a?(b-x)/(b-a):(x-a)/(b-a)
  }
  const out={}
  for(const k of keys){
    const first=rows[0][0][k]
    out[k]=Array.isArray(first)?first.map((_,i)=>rows.reduce((n,[r,w])=>n+r[k][i]*w,0)):rows.reduce((n,[r,w])=>n+r[k]*w,0)
  }
  return out
}
function compute(){
  const {air,wind,mm,watt,rho,radius,stiffness,snowshoe}=st
  const cells=interpolate(sim.thermal.cases,{air,wind,mm,W:watt},['hold_h','capacity_pct','heat_Wh','core_C','field_C','min_C'])
  const bare=interpolate(sim.thermal.bare,{air,wind},['core_C'])
  const volume=t=>(180+2*t)*(80+2*t)*(70+2*t)
  const mass=8.4+(4*Math.PI*(radius*radius-42*42)*4*.00107+((180+2*mm)*(80+2*mm)*(70+2*mm)-192*92*82)*.00015+(volume(mm+1)-volume(mm)-volume(7)+volume(6))*.0027)/1000
  const effective=Math.sqrt(18*18+(radius*radius-18*18)*snowshoe/100)
  const shoe=interpolate(sim.snow.cases,{rho,r_mm:effective},['sink_mm','p_kPa','power_W'])
  const round=interpolate(sim.snow.cases,{rho,r_mm:18},['sink_mm','p_kPa'])
  const factor=Math.pow(mass/8.4/stiffness,1/1.2)
  m={mass,depth:shoe.sink_mm*factor,round:round.sink_mm*factor,reduction:100*(1-shoe.sink_mm/round.sink_mm),radius:effective,power:shoe.power_W*mass/8.4*factor,
     pressure:shoe.p_kPa.map(x=>x*stiffness),reference:round.p_kPa.map(x=>x*stiffness),
     sf:sim.leg.sf*8.4/mass,stress:sim.leg.stress_MPa*mass/8.4,
     field:cells.field_C,core:cells.core_C,bare:bare.core_C,hold:cells.hold_h,capacity:cells.capacity_pct,heat:cells.heat_Wh,low:cells.min_C}
  sample()
}
function sample(){
  const i=Math.min(35,Math.floor(st.time*6)),f=st.time*6-i
  m.temp=m.core[i]*(1-f)+m.core[i+1]*f
}
const sliderDefs={
  head:['头部偏航',-30,30,1,'°'],pitch:['头部俯仰',-15,20,1,'°'],earL:['左耳转角',-38,38,1,'°'],earR:['右耳转角',-38,38,1,'°'],
  tail:['平衡尾摆角',-50,50,1,'°'],hatch:['侧舱盖',0,105,1,'°'],crouch:['机身下压',0,35,1,' mm'],snowshoe:['雪鞋展开',0,100,1,'%'],
  air:['环境温度',-40,0,1,' °C'],wind:['来流风速',0,18,1,' m/s'],rho:['雪层密度',80,240,5,' kg/m³'],
  radius:['足掌等效半径',18,48,1,' mm','SHOE_R'],mm:['气凝胶厚度',2,10,.5,' mm','GEL_T'],
  watt:['加热膜限功率',0,25,1,' W'],stiffness:['承载刚度倍率',.5,2,.05,' ×'],
  cut:['剖面位置',-100,100,1,'%'],explode:['拆解进度',0,100,1,'%'],time:['电芯时间',0,6,.01,' h'],
  slice:['打印高度',0,100,1,'%'],path:['刀路进度',0,100,1,'%']
}
function range(k,inline=false){
  const [label,min,max,step,unit,code]=sliderDefs[k]
  const bar='<input aria-label="'+label+'" data-key="'+k+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+st[k]+'">'
  const value='<output data-value="'+k+'">'+st[k]+unit+'</output>'
  return inline?bar+value:'<label class="range"><span>'+label+(code?'<code>'+code+'</code>':'')+value+'</span>'+bar+'</label>'
}
const btn=(key,label,active=false)=>'<button type="button" data-act="'+key+'" class="'+(active?'on':'')+'">'+label+'</button>'
const row=(...buttons)=>'<div class="row">'+buttons.join('')+'</div>'
const note=t=>'<p class="hint">'+t+'</p>'
const section=(title,caption,body)=>'<section><h2>'+title+(caption.startsWith('<')?caption:'<small>'+caption+'</small>')+'</h2>'+body+'</section>'
const pair=(label,id)=>'<div class="pair"><span>'+label+'</span><b id="'+id+'"></b></div>'
const band=(...pairs)=>'<div class="band">'+pairs.map(([name,id])=>'<div><div class="hint">'+name+'</div><b class="measure" id="'+id+'"></b></div>').join('')+'</div>'
function panel0(){
  const names=scene.names
  return section('雪地步态','GAIT / 02 Hz',
    row(btn('walk',st.gait?'暂停步态':'▶ 对角步态',st.gait),btn('shoes',st.snowshoe?'收拢雪鞋':'展开雪鞋'),btn('neutral','姿态归零'))+
    range('snowshoe')+band(['双足静沉陷','stat-depth'],['相对圆足降低','stat-drop'])+
    '<div id="clearance" class="hint" style="margin-top:9px"></div>')+
    section('关节操控',btn('bones',st.avatar?'隐藏骨架':'显示骨架',st.avatar),
    ['head','pitch','earL','earR','tail','crouch','hatch'].map(k=>range(k)).join(''))+
    section('部件定位','PARTS / '+Object.keys(names).length,
    '<input type="search" id="find" aria-label="查找部件" placeholder="查找部件或编号…"><div class="tiles" style="margin-top:9px">'+
    Object.entries(names).map(([k,v])=>'<button data-part="'+k+'" class="'+(st.selected===k?'on':'')+'"><small>'+k+'</small>'+v+'</button>').join('')+'</div>'+
    note('点选后可拖动标记，用「侧移」调整足距。姿态与指令共用关节角度。'))
}
function panel1(){
  return section('寒区参数',btn('defaults','恢复默认'),['air','radius','mm','watt','stiffness'].map(k=>range(k)).join('')+
  row(btn('shoeView','近看雪鞋'),btn('packView','腹舱剖面'),btn('home','整机视角')))+
  section('参数联算','PREVIEW',band(['整机质量','mass'],['腿杆安全系数','safety'])+pair('当前 / 圆足沉陷','depth-pair')+pair('双足支撑 · 压实功率','static-power')+pair('电芯 ≥ 8 °C 维持时间','hold')+pair('4 h 容量估计','capacity')+pair('4 h 膜耗电','energy')+
    note('SHOE_R 与 GEL_T 对应 CAD 源参数。18 mm 为圆足对照，实体翼板适用 22 至 48 mm。质量修正翼板、气凝胶和铝壳用量，载荷按质量比缩放。刚度为基准雪层的倍数。滑块只改变预览，下载包保留基线尺寸。'))+
  section('电池保温舱','300 Wh',note('银灰为铝壳，浅青为气凝胶，铜色为底面加热膜。调节厚度可查看三维夹层变化。容量由四小时最低芯温估算，未计电量消耗。'))
}
function panel2(){
  return section('环境与物理场',btn('run',st.play?'暂停回放':'▶ 回放 6 h',st.play),
    ['air','wind','rho','time'].map(k=>range(k)).join('')+
    row(...[['none','关闭'],['thermal','电芯温度'],['snow','足端沉陷'],['stress','腿杆应力']].map(([k,t])=>btn('field-'+k,t,st.field===k)))+
    '<div class="hint" id="warning" role="status" style="margin-top:9px"></div>')+
    section('温度与沉陷','FVM / BEKKER',
    '<div id="thermal-plot" class="box"></div><div id="snow-plot" class="box"></div>'+
    note('曲线由工况矩阵插值。温度场取 4 h 的 75 个电芯采样点，蓝柱表示双足静支撑沉陷。'))+
    section('踏雪功耗 · 基线','MuJoCo',
      '<div id="gait-plot" class="box"></div><div id="work-plot" class="box"></div>'+
      pair('动态峰值 · 圆足 / 雪鞋','peak')+pair('压实均功率 · 圆足 / 雪鞋','work')+
      note('18 / 42 mm，120 kg/m³，滑移率 10%。导轨约束下的动态结果独立于上方静态参数。'))+
    section('低温冲击校核','3.0 g',pair('腿杆应力峰值','stress')+pair('弯曲安全系数','safety')+
      note('梁单元按 180 mm 跨距计算，显示峰值包络。等效许用应力仅用于设计筛查。'))
}
function panel3(){
  return section('装配预览',btn('assemble',st.assemble?'暂停':'▶ 分步装配',st.assemble),range('explode')+
    '<div class="hint" id="phase"></div>')+
    section('制造预览','PA12-CF15 / 7075',range('slice')+range('path')+
      '<div class="box" id="paths"></div>'+note('左图按鞋板设计厚度示意层纹，右图为 NC 刀路投影。加工前须复核装夹、刀具与机床行程。'))+
    section('多级物料表','8.400 kg','<input type="search" id="find-bom" placeholder="搜索名称、总成或料号…" aria-label="搜索物料"><div id="bom"></div><p class="hint" id="subtotal"></p>')+
    section('工程下载',mfg.downloads.length+' FILES','<div id="downloads">'+mfg.downloads.map(d=>'<a class="file" href="'+d.href+'" download data-id="'+d.id+'" title="'+d.description+'"><div>'+d.label+'<span>'+d.format+' · '+d.size_human+'</span></div><small>↓ 下载</small></a>').join('')+'</div>')
}
function showPanel(n=tab,scroll=false){
  const top=n===tab&&!scroll?panel.scrollTop:0;tab=n
  $$('.ce-tab').forEach((b,i)=>{b.classList.toggle('active',i===tab);b.setAttribute('aria-selected',String(i===tab))})
  panel.innerHTML=[panel0,panel1,panel2,panel3][n]()
  if(n===3)bom('')
  sync();panel.scrollTop=top
}
function bom(query){
  const rows=mfg.bom.filter(o=>(o.id+o.name+o.group).toLowerCase().includes(query.toLowerCase()))
  $('#bom').innerHTML=rows.map(o=>'<div class="pair"><span>'+o.name+' × '+o.qty+'<small>'+o.group+' · '+o.id+'</small></span><b>'+fmt(o.mass_g,1)+' g</b></div>').join('')
  $('#subtotal').textContent=rows.length+' 项 · 物料小计 '+fmt(rows.reduce((s,x)=>s+x.mass_g,0)/1000,3)+' kg'
}
function chart(id,title,xlabel,x,series,mark=null){
  const values=series.flatMap(s=>s[1]),a=Math.floor(Math.min(0,...values)),b=Math.ceil(Math.max(1,...values))
  const xx=t=>34+(t-x[0])/(x.at(-1)-x[0])*240,yy=t=>11+(b-t)/(b-a)*74
  const palette=['#4edde0','#ebae66']
  let svg='<svg viewBox="0 0 286 111" aria-label="'+title+'" role="img" font-size="10" font-family="Consolas,monospace" fill="#95b3b0">'
  for(const k of [a,(a+b)/2,b])svg+='<path d="M34 '+yy(k)+'H274" stroke="#334a4e"/><text text-anchor="end" x="29" y="'+(yy(k)+3)+'">'+fmt(k,Number.isInteger(k)?0:1)+'</text>'
  for(let j=0;j<=4;j++){
    const t=x[0]+(x.at(-1)-x[0])*j/4
    svg+='<text text-anchor="middle" x="'+xx(t)+'" y="101">'+Number(fmt(t,1))+'</text>'
  }
  series.forEach(([,arr],i)=>{
    const d=arr.map((y,j)=>(j?'L':'M')+fmt(xx(x[j]))+' '+fmt(yy(y))).join('')
    svg+='<path d="'+d+'" stroke="'+palette[i]+'" fill="none" stroke-linejoin="round" stroke-width="1.55"/>'
  })
  if(mark!==null)svg+='<path d="M'+xx(mark)+' 10V86" stroke="#e8ffed" stroke-dasharray="3 2"/>'
  svg+='</svg>'
  $('#'+id).innerHTML='<div class="between"><b>'+title+'</b><small class="hint">'+xlabel+'</small></div>'+svg+'<div class="between hint">'+series.map(([name],i)=>'<span style="color:'+palette[i]+'">━ '+name+'</span>').join('')+'</div>'
}
function manufacture(){
  const path=mfg.cncPath,X=path.map(p=>p[0]),Y=path.map(p=>p[1])
  const a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y),s=Math.min(119/Math.max(b-a,.01),63/Math.max(d-c,.01))
  const route=path.map(([x,y],j)=>(j?'L':'M')+fmt(216+(x-(a+b)/2)*s)+' '+fmt(41-(y-(c+d)/2)*s))
  let layers=''
  for(let j=0;j<Math.floor(st.slice*.25);j++)layers+='<path d="M14 '+(71-j*2)+'l77 0 32 -12 -77 0Z" fill="#1a3d3e" stroke="#66c8ba" stroke-width=".8"/>'
  $('#paths').innerHTML='<svg viewBox="0 0 286 98">'+layers+'<path d="'+route.join('')+'" stroke="#3e5859" stroke-width="1" fill="none"/><path d="'+route.slice(0,Math.ceil(route.length*st.path*.01)).join('')+'" stroke="#e6b371" stroke-width="1.5" fill="none"/><g font-size="10" text-anchor="middle" fill="#adcac6"><text x="69" y="92">足板 · 0.2 mm / 层</text><text x="216" y="92">CNC · XY</text></g></svg>'
  text('phase',st.explode>46?'01 / 装回内件和紧固件':st.explode>20?'02 / 归位护板和四肢':'03 / 合拢背甲与侧盖')
}
function text(id,value){const el=document.getElementById(id);if(el)el.textContent=value}
function bandValue(n,unit,precision=1){return fmt(n,precision)+' '+unit}
function sliders(){
  $$('input[data-key]').forEach(i=>{
    const k=i.dataset.key
    i.value=st[k];i.style.setProperty('--fill',((st[k]-i.min)/(i.max-i.min)*100)+'%')
  })
  $$('[data-value]').forEach(o=>{
    const k=o.dataset.value,d=sliderDefs[k]
    o.textContent=fmt(st[k],d[3]===.5?1:d[3]<1?2:0)+d[4]
  })
}
// Keep the two medial knee centres at least 46 mm apart throughout manual IK.
// The folded leg has less vertical travel when the body is already lowered.
function boundLegs(){
  for(const [id,q] of Object.entries(st.legs)){
    const x=(id.startsWith('F')?-1:1)*q[0]
    const h=Math.sqrt(125**2-117**2)+Math.sqrt(180**2-(117-x)**2)
    q[2]=clamp(q[2],0,Math.min(60,260-h)-st.crouch)
  }
}
function sync(heavy=true){
  boundLegs()
  for(const [key,on,a,b] of [['walk',st.gait,'暂停步态','▶ 对角步态'],['run',st.play,'暂停回放','▶ 回放 6 h'],['assemble',st.assemble,'暂停','▶ 分步装配']]){
    const button=$('[data-act="'+key+'"]')
    if(button){button.classList.toggle('on',on);button.textContent=on?a:b}
  }
  sliders()
  text('air',st.air);text('wind',st.wind);text('rho',st.rho)
  text('depth',bandValue(m.depth,'mm'));text('temp',bandValue(m.temp,'°C'));text('sf',fmt(m.sf,2))
  $('#sf').classList.toggle('danger',m.sf<2);$('#temp').classList.toggle('danger',m.temp<0)
  text('context',(st.rho<=120?'松软新雪':st.rho<=180?'中密度雪':'密实雪层')+' · '+(st.gait?'对角步态':st.snowshoe?'雪鞋支撑':'圆足基线')+' · '+fmt(st.time,1)+' h')
  text('guide',hints[modes.indexOf(st.mode)])
  $$('.ce-mode-btn').forEach(b=>{
    const on=b.dataset.mode===st.mode||b.dataset.mode==='avatar'&&st.avatar
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))
  })
  $$('[data-part]').forEach(b=>b.classList.toggle('on',b.dataset.part===st.selected))
  const legend=$('#legend')
  legend.hidden=st.field==='none'&&!st.avatar
  if(!legend.hidden)legend.innerHTML=st.field==='stress'?'腿杆峰值 · MPa<i></i>0 — '+fmt(m.stress):st.field==='snow'?'静沉陷 · '+fmt(m.depth)+' mm':'电芯 · 4 h · °C<i></i>'+fmt(Math.min(...m.field),2)+' — '+fmt(Math.max(...m.field),2)
  if(tab===0){
    text('stat-depth',bandValue(m.depth,'mm'));text('stat-drop',bandValue(m.reduction,'%'))
    const gap=scene.proxy()
    text('clearance','关节代理间隙 '+(Number.isFinite(gap)?fmt(gap)+' mm':'计算中')+' · 标称行程 BVH 见报告')
    $('#clearance').classList.toggle('danger',gap<0)
    const shoes=$('[data-act="shoes"]');if(shoes)shoes.textContent=st.snowshoe?'收拢雪鞋':'展开雪鞋'
  }
  if(tab===1){
    text('mass',bandValue(m.mass,'kg',3));text('safety',fmt(m.sf,2))
    text('depth-pair',fmt(m.depth)+' / '+fmt(m.round)+' mm')
    text('static-power',bandValue(m.power,'W',2));text('hold',(m.hold>=6?'≥ ':'')+fmt(m.hold,2)+' h')
    text('capacity',bandValue(m.capacity,'%'));text('energy',bandValue(m.heat,'Wh',2))
  }
  if(tab===2){
    const cold=m.temp<0||m.low<0
    text('warning',cold?'低温告警 · 电芯曾低于 0 °C，须核查充放电限制。':'当前芯温 '+fmt(m.temp)+' °C · 4 h 最低 '+fmt(m.low)+' °C')
    $('#warning').className='hint '+(cold?'danger':'safe')
    text('safety',fmt(m.sf,2));text('stress',bandValue(m.stress,'MPa'))
    const {snow,thermal}=sim
    text('peak',fmt(snow.round.sink_mm)+' / '+fmt(snow.shoe.sink_mm)+' mm')
    text('work',fmt(snow.round.power_W,2)+' / '+fmt(snow.shoe.power_W,2)+' W')
    if(heavy){
      chart('thermal-plot','芯温 / °C','时间 / h',thermal.hours,[['当前参数',m.core],['裸铝壳',m.bare]],st.time)
      chart('snow-plot','承压 / kPa','沉陷 / mm',snow.z_mm,[['当前足掌',m.pressure],['圆足',m.reference]],Math.min(m.depth,snow.z_mm.at(-1)))
      chart('gait-plot','瞬时最大沉陷 / mm','时间 / s',snow.time_s,[['雪鞋',snow.shoe.trace_mm],['圆足',snow.round.trace_mm]])
      chart('work-plot','压实功率 / W','时间 / s',snow.time_s,[['雪鞋',snow.shoe.trace_W],['圆足',snow.round.trace_W]])
    }
  }
  if(tab===3)manufacture()
  scene.refresh(m)
}
function tools(){
  const html={
    section:['X','Y','Z'].map(k=>btn('axis-'+k,k,st.axis===k)).join('')+range('cut',true),
    explode:range('explode',true),
    part:btn('lift','前后 / 抬腿',!st.sideDrag)+btn('side','侧移 / 抬腿',st.sideDrag)+btn('neutral','归零'),
    body:btn('translate','平移',!st.rotate)+btn('rotate','旋转',st.rotate)+['XZ','XY','YZ'].map(k=>btn('plane-'+k,k,st.plane===k)).join('')
  }[st.mode]||''
  $('#extra').innerHTML=html;$('#extra').hidden=!html;document.body.classList.toggle('tools',!!html)
}
function setMode(name,redraw=true){
  let mode=typeof name==='number'?modes[name]:({drag:'part',skeleton:'avatar',cut:'section',explosion:'explode'})[name]||modes[modeLabels.indexOf(name)]||name
  if(!modes.includes(mode))return false
  if(mode==='avatar'&&st.avatar)mode='orbit'
  const old=st.mode
  st.mode=mode;st.avatar=mode==='avatar';st.section=mode==='section';st.assemble=false
  if(mode!=='part')st.selected=''
  if(mode!=='explode')st.explode=0
  if(mode==='explode'){
    st.explode=st.explode||55
    if(old!=='explode')scene.setView('split')
  }else if(old==='explode'||mode==='orbit'||(old==='section'||st.field==='thermal')&&mode!=='section')scene.setView('hero')
  if(mode!=='orbit')st.field='none'
  if(st.section){st.field='none';st.cut=0}
  if(mode==='avatar')st.field='none'
  if(mode==='part'||mode==='body'||mode==='explode'||mode==='section'){st.gait=false;st.play=false}
  tools()
  if(redraw)showPanel()
  return true
}
function field(k){
  st.field=k;st.avatar=false;st.section=false;st.mode='orbit';st.explode=0;st.selected='';st.assemble=false
  scene.setView(k==='thermal'?'battery':'hero');tools()
}
function reset(){
  Object.assign(st,initial());compute();tools();scene.setView('hero');showPanel(0,true);message('')
}
function walk(enable){
  st.gait=enable
  if(enable){st.crouch=0;st.legs=initial().legs;setMode('orbit',false)}
}
function setParam(k,x){
  if(!Object.hasOwn(sliderDefs,k))return false
  const def=sliderDefs[k]
  if(!def||!isFinite(Number(x)))return false
  st[k]=clamp(+x,def[1],def[2])
  if(['radius','mm','stiffness','watt','air','rho','wind','snowshoe'].includes(k))compute()
  if(k==='time')sample()
  return true
}
function getLiveState(){
  return structuredClone({...st,tab,open,handles:scene.handles(),metrics:{mass:m.mass,sf:m.sf,sink_mm:m.depth,drop_pct:m.reduction,core_C:m.temp,hold_h:m.hold,capacity_pct:m.capacity,heat_Wh:m.heat,static_W:m.power,proxy_gap_mm:scene.proxy()}})
}
function applyControlSignal(cmd){
  if(typeof cmd==='string')return execNaturalLanguage(cmd)
  if(!cmd)return false
  if(cmd.reset)reset()
  if(cmd.mode!==undefined)setMode(cmd.mode,false)
  if(cmd.axis&&['X','Y','Z'].includes(cmd.axis))st.axis=cmd.axis
  if(cmd.avatar!==undefined&&Boolean(cmd.avatar)!==st.avatar)setMode('avatar',false)
  if(cmd.section!==undefined&&Boolean(cmd.section)!==st.section)setMode(cmd.section?'section':'orbit',false)
  if(cmd.field&&['none','thermal','snow','stress'].includes(cmd.field))field(cmd.field)
  if(cmd.gait!==undefined)walk(!!cmd.gait)
  if(cmd.legs)for(const [id,xyz] of Object.entries(cmd.legs)){
    if(st.legs[id]&&Array.isArray(xyz)&&xyz.length===3&&xyz.every(Number.isFinite))st.legs[id]=[clamp(xyz[0],-45,45),clamp(xyz[1],-18,18),clamp(xyz[2],0,60)]
  }
  if(cmd.pose?.length===6&&cmd.pose.every(Number.isFinite))st.pose=cmd.pose.map((v,i)=>clamp(v,i<3?-230:-180,i<3?230:180))
  if(cmd.key)setParam(cmd.key,cmd.value)
  for(const key of Object.keys(sliderDefs))if(cmd[key]!=null)setParam(key,cmd[key])
  compute();tools();showPanel(Number.isInteger(cmd.tab)&&cmd.tab>=0&&cmd.tab<=3?cmd.tab:tab)
  return getLiveState()
}

function execNaturalLanguage(sentence){
  const t=String(sentence).replace(/\s+/g,'').replace(/零下/g,'-').replace(/−/g,'-')
  const n=+(t.match(/\d+(?:\.\d+)?/)||[15])[0],dir=/右|下调|减小|降低|向下/.test(t)?-1:1
  const setAngle=k=>setParam(k,/转正|归零|复位/.test(t)?0:(/到|至/.test(t)?0:st[k])+dir*n)
  if(/恢复默认|全部复位|重置/.test(t)){reset();return message('已恢复基准工况与姿态')}
  let reply='',target=tab
  if(/爆炸|拆解/.test(t)){
    setMode('explode',false);st.explode=clamp(/\d/.test(t)?n:55,0,100);reply='装配分解 '+st.explode+'%'
  }else if(/剖|切开/.test(t)){
    setMode('section',false);st.axis=t.match(/[XYZ]/i)?.[0].toUpperCase()||'Y'
    if(/腹|气凝胶|加热膜|电池/.test(t)){st.gait=false;st.crouch=0;scene.setView('battery')}
    reply=st.axis+' 轴剖切 · 浅青为气凝胶，铜色为加热膜'
  }else if(/骨架|Avatar/i.test(t)){
    const enabled=!/关闭|隐藏/.test(t);if(enabled!==st.avatar)setMode('avatar',false)
    reply=enabled?'已显示骨架、沉陷柱与电芯温度层':'已隐藏骨架'
  }else if(/步态|高抬腿|行走/.test(t)){
    field('snow');walk(!/停止|关闭|暂停/.test(t));target=2
    reply=st.gait?'已启动 2 Hz 对角步态 · 动态载荷见多物理仿真':'步态已暂停'
  }else if(/雪鞋|宽爪|圆足|足掌/.test(t)){
    const close=/收起|收拢|折叠|切换至圆足/.test(t)
    st.snowshoe=close?0:100
    if(/半径/.test(t))setParam('radius',n)
    if(/新雪|松软/.test(t)){st.rho=120;st.stiffness=1}
    field('snow');compute();target=2
    reply='双足静沉陷 '+fmt(m.round)+' → '+fmt(m.depth)+' mm · 降低 '+fmt(m.reduction)+'%'
  }else if(/加热|温度场|等温|气温|极寒|气凝胶|风速|度环境/.test(t)){
    const a=t.match(/(-?\d+(?:\.\d+)?)(?:摄氏度|度|°C|℃)/i),power=t.match(/(\d+(?:\.\d+)?)(?:W|瓦)/i)
    if(a)setParam('air',a[1])
    if(/暴风雪|极寒/.test(t)){if(!a)st.air=-30;st.wind=12}
    if(/风速/.test(t))setParam('wind',n)
    if(/厚度/.test(t))setParam('mm',n)
    if(/加热/.test(t))setParam('watt',/关闭|停止/.test(t)?0:power?.[1]||12)
    st.gait=false;st.crouch=0;st.time=4;st.play=false;target=2;field('thermal')
    compute();reply=st.air+' °C · '+st.watt+' W 上限 · 4 h 芯温 '+fmt(m.temp,2)+' °C'
  }else if(/头|云台|耳|尾|低姿|观测/.test(t)){
    st.gait=false;field('none');target=0
    if(/头|云台/.test(t)){
      if(/俯仰|抬头|低头|向上|向下/.test(t))setParam('pitch',st.pitch+(/低头|下/.test(t)?-1:1)*n)
      else setAngle('head')
      if(/转正/.test(t))st.pitch=0
    }
    if(/耳/.test(t)){if(!/右耳/.test(t))setAngle('earL');if(!/左耳/.test(t))setAngle('earR')}
    if(/尾/.test(t))setAngle('tail')
    if(/低姿/.test(t))st.crouch=30
    reply='头部 '+fmt(st.head,0)+'° · 双耳 '+fmt(st.earL,0)+'° / '+fmt(st.earR,0)+'° · 尾 '+fmt(st.tail,0)+'° · 下压 '+st.crouch+' mm'
  }else if(/应力|冲击/.test(t)){
    field('stress');target=2;reply='3 g 腿杆应力包络 · SF '+fmt(m.sf,2)
  }else if(/左前|左后|右前|右后/.test(t)){
    const id=(/前/.test(t)?'F':'H')+(/左/.test(t)?'L':'R')
    setMode('part',false);st.selected=id;target=0
    st.legs[id][2]=clamp(st.legs[id][2]+(/降|放/.test(t)?-1:1)*n,0,60)
    boundLegs();reply=scene.names[id]+' · 抬升 '+fmt(st.legs[id][2])+' mm'
  }else return message('试试「展开雪鞋」「开启 12 W 加热」「头部向左转 10 度」')
  compute();tools();showPanel(target,true)
  if(!mob())toggle(true)
  return message(reply)
}
function modesBar(){
  $('.ce-mode-bar').innerHTML=modes.map((k,i)=>'<button class="ce-mode-btn" data-mode="'+k+'" aria-label="'+modeLabels[i]+'" title="'+modeLabels[i]+'">'+(mob()?shortLabels:modeLabels)[i]+'</button>').join('')
}
function bind(){
  $('#drawer-toggle').onclick=()=>toggle()
  $('#reset').onclick=reset
  $('.ce-nl-bar').onsubmit=e=>{e.preventDefault();execNaturalLanguage($('#command').value);$('#command').blur()}
  document.addEventListener('input',e=>{
    const el=e.target,k=el.dataset.key
    if(el.id==='find'){
      const query=el.value.toLowerCase()
      $$('[data-part]').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(query))
    }else if(el.id==='find-bom')bom(el.value)
    else if(k){
      if(k==='time')st.play=false
      if(k==='explode'&&st.mode!=='explode'){
        st.assemble=false;st.section=false;st.avatar=false;st.field='none';st.mode='explode'
        tools();scene.setView('split')
      }
      setParam(k,el.value)
      if(k==='mm'&&tab===1&&!st.section){setMode('section',false);st.axis='Y';st.crouch=0;scene.setView('battery');tools()}
      if(k==='radius'&&tab===1){
        st.snowshoe=100;st.gait=false;st.section=false;st.mode='orbit';st.avatar=false;st.explode=0;st.field='none'
        compute();tools();scene.setView('shoe')
      }
      if(k==='cut')st.section=true
      if(k==='explode')st.assemble=false
      sync()
    }
  })
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return
    const {act,mode,view,part,nl}=b.dataset
    if(mode){setMode(mode);message('');return}
    if(view){scene.setView(view);return}
    if(nl){execNaturalLanguage(nl);return}
    if(b.classList.contains('ce-tab')){showPanel($$('.ce-tab').indexOf(b),true);return}
    if(part){
      setMode('part',false);st.selected=part
      if(part==='Battery'){st.hatch=92;scene.setView('battery')}
      else scene.setView('hero')
      sync();if(mob())toggle(false);return
    }
    if(!act)return
    if(act.startsWith('axis-'))st.axis=act.at(-1)
    else if(act.startsWith('plane-'))st.plane=act.slice(-2)
    else if(act.startsWith('field-'))field(act.slice(6))
    else if(act==='lift'||act==='side')st.sideDrag=act==='side'
    else if(act==='rotate'||act==='translate')st.rotate=act==='rotate'
    else if(act==='walk')walk(!st.gait)
    else if(act==='neutral'){
      const fresh=initial()
      for(const k of ['gait','legs','pose','tail','pitch','head','earL','earR','hatch','crouch','selected'])st[k]=fresh[k]
      scene.setView('hero')
    }
    else if(act==='bones'){setMode('avatar',false);if(mob())toggle(false)}
    else if(act==='shoes')st.snowshoe=st.snowshoe?0:100
    else if(act==='defaults'){Object.assign(st,params,{snowshoe:100});field('none')}
    else if(act==='shoeView'){field('none');scene.setView('shoe')}
    else if(act==='packView'){field('none');setMode('section',false);st.axis='Y';st.crouch=0;scene.setView('battery')}
    else if(act==='home')field('none')
    else if(act==='run'){if(st.time>=6||!st.play&&st.time===4)st.time=0;st.play=!st.play}
    else if(act==='assemble'){
      const running=st.assemble,starting=st.mode!=='explode'||st.explode<=0
      setMode('explode',false);st.assemble=!running
      if(starting)st.explode=100
    }
    compute();tools();showPanel()
  })
  window.addEventListener('resize',()=>{
    if((previousWidth<=820)!==mob())toggle(!mob())
    previousWidth=innerWidth;modesBar();sync(false)
  })
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'){if(mob()&&open)toggle(false);else setMode('orbit')}
  })
}
let elapsed=0
function changed(type,dt){
  if(type==='tick'){
    if(st.play){st.time=Math.min(6,st.time+dt*.35);sample()}
    if(st.assemble)st.explode=Math.max(0,st.explode-dt*12)
    if(st.play&&st.time>=6||st.assemble&&st.explode<=0){
      if(st.time>=6)st.play=false
      if(st.explode<=0){st.assemble=false;if(st.mode==='explode')setMode('orbit',false)}
      showPanel()
    }
    elapsed+=dt
    if(elapsed>.16){sync(st.play);elapsed=0}
    if(st.assemble)scene.refresh(m)
  }else sync(false)
}
async function start(){
  ;[sim,mfg]=await Promise.all([data('sim'),data('mfg')])
  compute()
  scene=await createScene($('#stage'),st,sim,changed,cover)
  modesBar();tools();bind();showPanel()
  scene.refresh(m,true);sync(false)
  window.CANTUS_ENG={execNaturalLanguage,applyControlSignal,setMode,getLiveState}
  $('#loading').hidden=true;document.body.dataset.ready='true'
}
start().catch(e=>{console.error(e);$('#loading').textContent='装配失败 · '+e.message})


