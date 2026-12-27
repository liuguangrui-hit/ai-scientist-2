import {base,spec,clamp} from './model/rig.js'
import {viewport} from './view.js'
import {renderSim,estimate,showPath,n} from './plots.js'
import {audit} from './audited.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const params=new URLSearchParams(location.search),mobile=matchMedia('(max-width:820px)')
const modeLabels={orbit:'轨道视角',pose:'整机 6-DoF',part:'零件拖拽',explode:'爆炸拆解',section:'实时剖切',avatar:'骨架 Avatar'}
const tabs=['操控与骨架','参数化建模','多物理仿真','制造与下载']
const hints={
  orbit:'拖动环绕　右键平移　滚轮缩放',
  pose:'拖动旋转　Shift 平移　Alt 横滚与纵深',
  part:'拖动桨臂、相机、上盖或电池　Shift 拖相机横滚',
  explode:'分级拆解 · 上盖　电池　隔振板　电机与桨',
  section:'调整切面位置，滚轮放大观察内部',
  avatar:'青绿推力轴　蓝色视场锥　琥珀铰轴'
}
const ranges={
  arm0:['左前臂',0,100,1,'%'],arm1:['右前臂',0,100,1,'%'],arm2:['右后臂',0,100,1,'%'],arm3:['左后臂',0,100,1,'%'],
  gPitch:['相机俯仰',-20,20,1,'°'],gRoll:['相机横滚',-7,7,.5,'°'],gYaw:['相机偏航',-55,55,1,'°'],
  lid:['上盖抬升',0,100,1,'%'],battery:['电池滑出',0,100,1,'%'],explode:['拆解进度',0,100,1,'%'],
  pitch:['整机俯仰',-90,90,1,'°'],roll:['整机横滚',-90,90,1,'°'],yaw:['整机偏航',-180,180,1,'°'],
  tx:['横移 X',-100,100,1,'mm'],ty:['升降 Y',-100,100,1,'mm'],tz:['纵移 Z',-100,100,1,'mm'],
  arm_mm:['折臂长度',140,180,1,'mm','ARM_MM'],prop_in:['桨叶直径',8.5,10.5,.1,'in','D_IN'],
  shore_a:['阻尼球硬度',20,50,1,'A','SHORE_A'],pin_mm:['锁销直径',4,8,.1,'mm','PIN_MM'],camera_g:['相机悬挂质量',120,320,1,'g','CAM_G'],
  wind:['侧风风速',0,14,1,'m/s'],hz:['电机激振',40,260,1,'Hz'],velocity:['前飞速度',0,18,.5,'m/s'],cut:['切面',-190,190,1,'mm'],
  slice:['切片进度',0,100,1,'%'],tool:['走刀进度',0,100,1,'%'],modal:['模态阶次',1,6,1,'阶']
}
const initial=()=>({...structuredClone(base),proxy:false,tool:100,slice:50,printPart:0,cncPart:0,modal:1})
const state=initial(),modes=Object.keys(modeLabels),panels=all('.ce-drawer-body section')
let sim=null,mfg=null,metrics={},tabIndex=0,toastTimer=0,animFrame=0,animStart=0,lastFrame=0,assemblyFrame=0,view
const show=(selector,text)=>$(selector).textContent=text
function notify(text){
  clearTimeout(toastTimer);show('#toast',text);$('#toast').hidden=false
  toastTimer=setTimeout(()=>$('#toast').hidden=true,3200)
}
function slider(key){
  const [name,min,max,step,unit,code]=ranges[key]
  return '<label class="reading"><span>'+name+(code?'<i>'+code+'</i>':'')+'</span><input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+name+'"><output data-val="'+key+'"></output></label>'
}
const row=(...keys)=>keys.map(slider).join('')
const btn=(id,label)=>'<button type="button" id="'+id+'">'+label+'</button>'
const pack=html=>'<div class="flex">'+html+'</div>'
const card=(title,sub,html)=>'<article class="ce-card"><div class="ce-card-title">'+title+'<small>'+sub+'</small></div>'+html+'</article>'
const val=k=>/^arm\d$/.test(k)?state.arms[+k.at(-1)]:state[k]
function drawer(open){
  $('#bench').classList.toggle('collapsed',!open);$('#bench').inert=!open
  document.body.classList.toggle('folded',!open);$('#toggle').setAttribute('aria-expanded',open)
}
function tab(index,open=true){
  if(open)drawer(true)
  tabIndex=index
  panels.forEach((p,i)=>{p.hidden=index!==i;all('.ce-tab')[i].setAttribute('aria-selected',index===i)})
  $('.ce-drawer-body').scrollTop=0
  if(index===2)updateCharts()
}
function changeMode(mode,notifyUI=true){
  if(!modes.includes(mode))return false
  const entering=state.mode!==mode
  if(entering){
    if(state.mode==='explode'){cancelAssembly();state.explode=0;view.fit()}
    if(state.mode==='section')view.fit()
    if(state.mode==='avatar'){state.avatar=false;state.proxy=false}
  }
  state.mode=mode
  if(mode==='avatar')state.avatar=state.proxy=true
  const options=$('#options')
  options.hidden=!['section','explode'].includes(mode)
  options.innerHTML=mode==='section'?['X','Y','Z'].map(axis=>'<button data-axis="'+axis+'">'+axis+'</button>').join('')+slider('cut'):mode==='explode'?slider('explode'):''
  if(entering&&mode==='explode'){state.explode=60;view.fit('explode')}
  if(entering&&mode==='section'){stop();view.animate(0,0);view.fit('section')}
  if(notifyUI&&mobile.matches)drawer(false)
  if(notifyUI)sync()
  return true
}
function install(){
  $('.ce-mode-bar').innerHTML=modes.map((m,i)=>'<button class="ce-mode-btn" data-mode="'+m+'" aria-label="'+modeLabels[m]+'">'+modeLabels[m].replace(' Avatar','<span> Avatar</span>')+'</button>').join('')
  $('.ce-tabs').innerHTML=tabs.map((name,i)=>'<button class="ce-tab" data-tab="'+i+'">'+name+'</button>').join('')
  panels[0].innerHTML=
    card('折叠机构','01 / LINKAGE',pack(btn('openArms','展开锁紧')+btn('closeArms','折叠收纳')+btn('top','俯视'))+row('arm0','arm1','arm2','arm3')+'<div id="lockState" class="note"></div>')+
    card('三轴云台','02 / GIMBAL',pack(btn('ois','视线稳像')+btn('lens','云台特写')+btn('home','全景'))+row('gPitch','gRoll','gYaw')+'<p>稳像按机体姿态反向补偿，触及机械限位后保留残余角。</p>')+
    card('维修与骨架','03 / INSPECT',row('battery','lid')+pack(btn('avatar','骨架线架')+btn('proxy','碰撞代理'))+'<p id="clash"></p>')+
    card('整机位姿','04 / 6-DOF',row('pitch','roll','yaw','tx','ty','tz'))+
    card('零件定位','05 / SELECT','<input type="search" id="findPart" placeholder="检索部件" aria-label="检索部件"><div id="parts" class="stack"></div>')
  panels[1].innerHTML=card('几何与材料','CAD / mm','<div class="full">'+row(...Object.keys(spec))+'</div>'+pack(btn('nominal','恢复默认尺寸')+btn('focusPin','查看锁销'))+'<p>硬度改变时用阻尼球外径示意等效刚度变化。相机长度按悬挂质量的立方根缩放。</p>')+
      card('响应估算','ONE-FACTOR','<div id="estimate">正在载入求解矩阵…</div>')+
      card('尺寸约束','CLEARANCE','<div id="gap"></div><p>间隙按相邻桨盘中心距减桨径计算，仅适用于完全展开状态。自定义几何须复核折叠路径。</p>')
  panels[2].innerHTML=card('工况回放','3.5 G / 6-DOF',pack(btn('play','播放阵风')+btn('cloud','锁座应力云图'))+row('wind','hz','velocity')+'<div id="simReadout" class="metric"></div><p>侧风悬停与前飞分别计算。1 m 声级采用紧致源加载噪声估算。回放仅展示离线滚转响应及降速旋翼。</p>')+
    card('隔振模态','VMQ / 6-DOF',slider('modal')+pack(btn('modeFocus','显示模态')+btn('modeExit','返回整机'))+'<div id="modes"></div><p>琥珀框显示归一化振型，转角按 25 mm 参考半径折算。回放时为慢速示意。</p>')+
    card('基准响应','BEMT / VMQ','<div id="charts">正在载入工况…</div><div id="targets" class="note"></div>')+
    card('结构校核','FEM','<div id="structure"></div><p>云图叠加显示原始三角网格截面。此处均为额定几何，参数修改的估算结果见建模页。</p>')
  panels[3].innerHTML='<div class="note">正在载入制造与下载清单…</div>'
  drawer(!mobile.matches);tab(0,false)
  mobile.addEventListener('change',()=>{drawer(!mobile.matches);sync()})
}
function partsList(){
  const q=$('#findPart').value.trim().toLowerCase()
  $('#parts').innerHTML=Object.entries(view.labels).filter(([id,name])=>(name+id).toLowerCase().includes(q)).map(([id,name])=>'<button data-part="'+id+'">'+name+'</button>').join('')||'<p>没有匹配部件</p>'
}
function bomList(){
  const q=$('#searchBOM').value.trim().toLowerCase()
  const groups={}
  for(const p of mfg.parts){
    if(![p.name,p.id,p.group,p.material].join(' ').toLowerCase().includes(q))continue
    ;(groups[p.group]??=[]).push(p)
  }
  $('#bom').innerHTML=Object.entries(groups).map(([k,parts])=>'<details '+(q?'open':'')+'><summary>'+k+' · '+n(parts.reduce((a,p)=>a+p.mass_g,0),0)+' g</summary>'+parts.map(p=>'<div class="row"><div>'+p.name+' × '+p.qty+'<small>'+p.id+' · '+p.material+'</small></div><span class="num">'+p.mass_g+' g</span></div>').join('')+'</details>').join('')||'<p>没有匹配零件</p>'
}
function installMfg(){
  const options=rows=>rows.map((x,i)=>'<option value="'+i+'">'+x.name+'</option>').join('')
  panels[3].innerHTML=card('分步装配','ASSEMBLY',pack(btn('assemble','播放装配')+btn('separate','完全拆解'))+slider('explode')+'<p id="step"></p>')+
    card('打印层截面','FDM','<select id="printPart" aria-label="打印件">'+options(mfg.printing)+'</select>'+slider('slice')+'<div id="slices"></div>')+
    card('三轴刀路','CNC / XY','<select id="cncPart" aria-label="刀路零件">'+options(mfg.cnc)+'</select>'+slider('tool')+'<div id="toolpath"></div><p>仅示意切削段。请在上机前复核坐标、刀补、夹具与避让。</p>')+
    card('质量清单',n(mfg.parts.reduce((a,p)=>a+p.mass_g,0),0)+' g','<input type="search" id="searchBOM" placeholder="检索编号、零件或材料" aria-label="检索物料"><div id="bom"></div>')+
    card('工程文件','DOWNLOAD',mfg.downloads.map(d=>'<a class="download" id="'+d.id+'" href="'+d.href+'" download="'+d.filename+'" title="'+d.desc+'"><div>'+d.label+'<small>'+d.badge+'</small></div><span>'+d.size_human+' ↓</span></a>').join(''))
  bomList();renderMfg()
}
function renderMfg(){
  if(!mfg)return
  const item=mfg.printing[state.printPart],mill=mfg.cnc[state.cncPart]
  const i=Math.max(1,Math.round(state.slice*item.layers/100)),cut=item.level_paths?.reduce((a,c)=>Math.abs(c.layer-i)<Math.abs(a.layer-i)?c:a)
  $('#slices').innerHTML=(cut?showPath(cut.paths):'')+'<p>第 '+i+' / '+item.layers+' 层 · 层高 '+item.layer_mm+' mm'+(cut?' · 显示最近采样层 '+cut.layer:'')+'</p>'
  $('#toolpath').innerHTML=showPath(mill.paths,state.tool/100)+'<p>刀径 '+mill.tool_mm+' mm · '+mill.paths.length+' 段</p>'
}
function updateCharts(){
  if(!sim)return
  const {param,info,charts}=renderSim(sim,state,metrics)
  $('#estimate').innerHTML=param;$('#simReadout').innerHTML=info;$('#charts').innerHTML=charts
  $('#modes').innerHTML='<p>六阶模态 / Hz<br>'+sim.modes.map(v=>n(v)).join('　')+'</p>'
  const b=sim.summary
  $('#targets').innerHTML='<b>设计目标核对</b><br>经济巡航 '+n(b.best_ms,0)+' m/s，航时 '+n(b.best_min,2)+' min，低于 42 min 指标。<br>推重比 '+n(b.twr,3)+' / 2.4，12 m/s 阵风恢复 '+n(b.recovery_s,2)+' s / &lt;0.65 s。<br>后掠桨相对直桨降噪 '+n(b.delta_dba,3)+' dBA，未达到 3.2 dBA 目标。'
  $('#structure').innerHTML='<div class="reading">凸轮等效应力峰值 <output>'+n(b.peak_mpa)+' MPa</output></div><div class="reading">最小静强度安全系数 <output class="'+(b.sf<2.2?'bad':'ok')+'">'+n(b.sf,2)+'</output></div><div class="reading">疲劳安全系数 <output>'+n(b.fatigue_sf,2)+'</output></div>'
}
function sync(recalc=false){
  if(sim&&(recalc||!metrics.base)){metrics=estimate(sim,state);updateCharts()}
  for(const el of all('input[data-key]')){el.value=val(el.dataset.key);el.style.setProperty('--fill',(el.value-el.min)/(el.max-el.min)*100+'%')}
  for(const el of all('output[data-val]')){
    const key=el.dataset.val
    el.value=val(key)+' '+ranges[key][4]
  }
  for(const el of all('[data-axis]'))el.classList.toggle('on',state.axis===el.dataset.axis)
  for(const el of all('.ce-mode-btn'))el.setAttribute('aria-pressed',state.mode===el.dataset.mode)
  for(const key of ['ois','avatar','proxy','cloud'])$('#'+key).classList.toggle('on',!!state[key])
  $('#play').disabled=$('#cloud').disabled=!sim
  $('#play').classList.toggle('on',state.playing);show('#play',state.playing?'暂停回放':'播放阵风')
  show('#hint',mobile.matches && state.mode==='orbit'?'单指环绕　双指缩放与平移':hints[state.mode])
  if(sim)$('#modes').innerHTML='<p>六阶模态 / Hz<br>'+sim.modes.map((v,i)=>i===state.modal-1?'<b class="ok">'+n(v,2)+'</b>':n(v,2)).join('　')+'</p>'
  const locked=state.arms.filter(v=>v===0).length
  const gap=Math.SQRT2*(50+state.arm_mm)-25.4*state.prop_in
  const nominal=Object.keys(spec).every(k=>spec[k]===state[k])
  $('#lockState').innerHTML='<span class="'+(locked===4?'ok':'warn')+'">凸轮锁紧 '+locked+' / 4</span>　'+(locked===4?'已展开 · 相邻桨隙 '+n(gap)+' mm':'先收桨，再绕斜轴折叠')
  const audited=nominal&&!state.explode&&!state.battery&&!state.lid&&state.arms.every(x=>x===state.arms[0])
  show('#clash',!audited?'当前组合超出基准联动扫程，需复核。':audit?'BVH · '+audit.samples+' 个采样位姿，零位相交 '+audit.baseline_contacts+' 对，新增 '+audit.new_contacts+' 对。':'BVH 结果待审计。')
  $('#gap').innerHTML='<div class="reading">展开桨盘净距 <output class="'+(gap<=0?'bad':'ok')+'">'+n(gap)+' mm</output></div>'
  const b=metrics.base
  $('.ce-kpi-bar').innerHTML=[['质量',n(b?.mass_g??1450,0)+' g'],['悬停',n(b?.hover_min)+' min'],['结构 SF',n(b?.sf,2)]].map(([a,v],i)=>'<span class="ce-kpi-pill">'+a+' <strong class="'+(i===2&&b?.sf<2.2?'bad':'')+'">'+v+'</strong></span>').join('')
  if(mfg)show('#step',state.explode>64?'桨叶与转子分离':state.explode>35?'折臂座与隔振板分离':state.explode>0?'上盖与快拆电池分离':'完成装配')
  const legend=$('#legend')
  legend.hidden=!(state.avatar||state.cloud||state.ois)
  if(state.cloud)legend.innerHTML='<b>3.5 G · 等效应力</b><div class="scale"></div><div class="row"><span>0</span><span>'+n(sim?.summary.peak_mpa)+' MPa</span></div>额定几何 · 锁座截面'
  else if(state.avatar)legend.innerHTML='<b>运动学骨架</b><br>推力轴与视场锥<br>浅蓝框为碰撞代理'
  else if(state.ois)legend.innerHTML='<b>稳像补偿</b><br>'+state.hz+' Hz · '+n(metrics.iso?.db)+' dB<br>第 '+state.modal+' 阶 · '+n(sim?.modes[state.modal-1],2)+' Hz'
  view.invalidate()
}
function stop(){
  cancelAnimationFrame(animFrame);state.playing=false
}
function animate(){
  if(!sim)return
  if(state.playing){stop();sync();return}
  Object.assign(state,{playing:true,arms:[0,0,0,0],battery:0,lid:0,explode:0,cloud:false})
  animStart=performance.now();lastFrame=0
  function tick(now){
    if(!state.playing)return
    animFrame=requestAnimationFrame(tick)
    if(now-lastFrame<40)return
    lastFrame=now
    const t=(now-animStart)/1000,trace=metrics.gust.trace
    const tm=t%trace.at(-1)[0],k=trace.findIndex(p=>p[0]>=tm)
    view.animate((t*3.4)%(Math.PI*2),trace[Math.max(0,k)][1])
  }
  sync();animFrame=requestAnimationFrame(tick)
}
function cancelAssembly(){
  cancelAnimationFrame(assemblyFrame);assemblyFrame=0
  if($('#assemble'))show('#assemble','播放装配')
}
function assemble(){
  if(assemblyFrame){cancelAssembly();return}
  clearScene();changeMode('explode',false);state.explode=100
  show('#assemble','暂停装配')
  const start=performance.now()
  function step(now){
    state.explode=clamp(Math.round(100-(now-start)/48),0,100);sync()
    if(state.explode>0)assemblyFrame=requestAnimationFrame(step)
    else{cancelAssembly();changeMode('orbit',false);sync()}
  }
  assemblyFrame=requestAnimationFrame(step)
}
function clearScene(){
  cancelAssembly();stop();view.animate(0,0);view.mark('')
  Object.assign(state,{arms:[0,0,0,0],avatar:false,proxy:false,cloud:false,ois:false,battery:0,lid:0,explode:0,roll:0,pitch:0,yaw:0,tx:0,ty:0,tz:0})
  changeMode('orbit',false);view.fit()
}
function reset(){
  clearScene();Object.assign(state,initial())
  if(mfg){$('#printPart').value=$('#cncPart').value=0;$('#searchBOM').value='';renderMfg();bomList()}
  $('#findPart').value='';partsList();tab(0,false);drawer(!mobile.matches);sync(true)
}
function signal(cmd){
  if(typeof cmd==='string')return execute(cmd)
  if(!cmd||typeof cmd!=='object')return false
  if(cmd.mode)changeMode(cmd.mode,false)
  let recalc=false,redraw=false
  if(Array.isArray(cmd.arms)){cmd={...cmd};cmd.arms.slice(0,4).forEach((v,i)=>cmd['arm'+i]=v)}
  for(const [key,v] of Object.entries(cmd)){
    if(key==='axis'&&['X','Y','Z'].includes(v))state.axis=v
    if(['cloud','proxy','avatar','ois'].includes(key))state[key]=!!v
    if(!Object.hasOwn(ranges,key)||!Number.isFinite(+v))continue
    const [,lo,hi,step]=ranges[key],value=+clamp(Math.round(+v/step)*step,lo,hi).toFixed(2)
    if(/^arm\d$/.test(key)){stop();view.animate(0,0);state.arms[+key.at(-1)]=value}
    else state[key]=value
    if(key in spec||['wind','hz','velocity'].includes(key))recalc=true
    if(['slice','tool'].includes(key))redraw=true
  }
  if(redraw)renderMfg()
  if(cmd.playing===false)stop()
  sync(recalc)
  if(cmd.playing===true&&!state.playing)animate()
  return true
}
function cloud(){
  if(state.cloud){state.cloud=false;view.fit();sync();return}
  clearScene();state.cloud=true;view.fit('lock');sync()
}
function execute(input){
  let t=String(input).trim(),receipt=''
  if(!t)return false
  const num=+(t.match(/[-+]?\d+(?:\.\d+)?/)||[NaN])[0]
  const relative=/再|增加|加大|减小|减少|多|少|增量/.test(t),negative=/减|少|向左|下调/.test(t)
  const apply=(key,x=num)=>signal({[key]:relative?val(key)+(negative?-1:1)*x:x})
  if(/重置|恢复默认|复位/.test(t)){reset();receipt='已恢复额定装配状态'}
  else if(/应力|云图|3[.]5\s*[Gg]/.test(t)){clearScene();cloud();tab(2,!mobile.matches);receipt='3.5 G · 已定位折臂根部有限元截面'}
  else if(/侧风|阵风|抗扰|六级/.test(t)){
    clearScene();signal({wind:Number.isFinite(num)?num:12,playing:true});tab(2,!mobile.matches)
    receipt=state.wind+' m/s 侧风 · 已展开锁紧，回放滚转响应'
  }else if(/防抖|稳像|隔振|果冻/.test(t)){
    clearScene();state.ois=!/关闭|停止/.test(t);view.fit('gimbal')
    if(state.ois)animate()
    tab(2,!mobile.matches);receipt=state.ois?'稳像补偿开启 · '+state.hz+' Hz 传递率 '+n(metrics.iso?.db)+' dB':'已关闭稳像'
  }else if(/电池|顶壳|风道/.test(t)){
    clearScene();state.battery=/装回|插入/.test(t)?0:100;state.lid=state.battery;view.fit('pack');receipt='电池滑出 '+state.battery+'% · 上盖联动'
  }else if(/爆炸|拆解/.test(t)){
    if(state.mode!=='explode')changeMode('explode',false);apply('explode',Number.isFinite(num)?num:75);receipt='拆解进度 '+state.explode+'%'
  }else if(/剖切|切面/.test(t)){
    changeMode('section',false);state.axis=t.toUpperCase().match(/[XYZ]/)?.[0]||'X'
    if(Number.isFinite(num))apply('cut');receipt=state.axis+' 轴剖切 '+state.cut+' mm'
  }else if(/骨架|线架/.test(t)){
    changeMode(/关闭/.test(t)?'orbit':'avatar',false);receipt='骨架 '+(state.avatar?'开启':'关闭')
  }else if(/折叠|收纳|收拢|展开|机臂/.test(t)){
    const x=Number.isFinite(num)?num:/展开/.test(t)?0:100
    const ids=['左前','右前','右后','左后'],i=ids.findIndex(k=>t.includes(k))
    if(!relative&&i<0)clearScene()
    if(i>=0)apply('arm'+i,x);else for(let j=0;j<4;j++)apply('arm'+j,x)
    if(i<0)view.fit(state.arms[0]===100?'stow':'main')
    receipt=(ids[i]||'四臂')+'折叠 '+state.arms[Math.max(i,0)]+'%'
  }else if(/横滚|俯仰|偏航|横移|升降|纵移/.test(t)&&Number.isFinite(num)){
    const key0=Object.entries({横滚:'roll',俯仰:'pitch',偏航:'yaw',横移:'tx',升降:'ty',纵移:'tz'}).find(([w])=>t.includes(w))[1]
    const key=/云台|相机/.test(t)&&!key0.startsWith('t')?'g'+key0[0].toUpperCase()+key0.slice(1):key0
    apply(key);receipt=ranges[key][0]+' '+val(key)+ranges[key][4]
  }else {notify('可输入「折叠收纳」「云台俯仰增加 5°」或「锁座应力」');return false}
  if(mobile.matches)drawer(false)
  sync();notify(receipt);return true
}
install()
if(params.has('cover'))document.body.classList.add('cover')
view=viewport(state,signal)
partsList()
const actions={
  reset,toggle:()=>drawer($('#bench').classList.contains('collapsed')),openArms:()=>execute('展开四臂'),closeArms:()=>execute('折叠收纳'),
  avatar:()=>signal({avatar:!state.avatar}),proxy:()=>signal({proxy:!state.proxy}),ois:()=>signal({ois:!state.ois}),
  top:()=>view.fit('top'),home:()=>{view.mark('');view.fit()},lens:()=>view.fit('gimbal'),focusPin:()=>view.fit('lock'),
  modeFocus:()=>{clearScene();signal({ois:true});view.fit('gimbal');if(mobile.matches)drawer(false)},
  modeExit:()=>{clearScene();sync()},
  nominal:()=>signal(spec),cloud,play:animate,assemble,separate:()=>execute('爆炸拆解100%')
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.mode){
    const m=b.dataset.mode
    if(m!==state.mode){clearScenePreserveJoint(m);changeMode(m)}
    else if(m==='avatar')changeMode('orbit')
  }
  if(b.dataset.axis)signal({axis:b.dataset.axis})
  if(b.dataset.tab)tab(+b.dataset.tab)
  if(b.dataset.part){view.mark(b.dataset.part);if(mobile.matches)drawer(false)}
  if(b.classList.contains('quick'))execute(b.textContent)
  if(Object.hasOwn(actions,b.id))actions[b.id]()
})
function clearScenePreserveJoint(mode){
  if(state.cloud){state.cloud=false;view.fit()}
  if(mode==='explode'){clearScene()}
  if(mode==='part'||mode==='pose'){stop();view.animate(0,0)}
}
document.addEventListener('input',e=>{
  const el=e.target,k=el.dataset.key
  if(k){
    if(k==='explode'){cancelAssembly();if(state.mode!=='explode')changeMode('explode',false)}
    signal({[k]:+el.value})
  }
  if(el.id==='findPart')partsList()
  if(el.id==='searchBOM')bomList()
  if(el.id==='printPart'||el.id==='cncPart'){state[el.id]=+el.value;renderMfg()}
})
$('.ce-nl-bar').addEventListener('submit',e=>{
  e.preventDefault();const input=$('.ce-nl-bar input')
  if(execute(input.value)){input.value='';input.blur()}
})
function getLiveState(){return structuredClone({...state,tab:tabIndex,metrics:{base:metrics.base,iso:metrics.iso,cruise:metrics.cruise},simReady:!!sim,mfgReady:!!mfg})}
window.CANTUS_ENG={getLiveState,setMode:changeMode,applyControlSignal:signal,execNaturalLanguage:execute,getDragPoints:view.dragPoints,inspectView:view.debug,reset}
sync()
async function load(name){
  const response=await fetch('./data/'+name+'_bundle.json')
  if(!response.ok)throw new Error(name+' '+response.status)
  return response.json()
}
if(!params.has('preview')&&!params.has('cover')){
  load('sim').then(data=>{sim=data;view.setField(sim);sync(true)}).catch(err=>{show('#estimate','求解包不可用');show('#charts','求解包不可用');console.error(err)})
  load('mfg').then(data=>{mfg=data;installMfg();sync()}).catch(err=>{panels[3].textContent='制造清单不可用';console.error(err)})
}



