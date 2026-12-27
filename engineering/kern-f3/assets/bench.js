import {build} from './robot.js';
import {Vector3 as V,Quaternion as Q} from './three.js';
const $=id=>document.getElementById(id),all=sel=>document.querySelectorAll(sel),each=(xs,fn)=>Array.from(xs,fn).join(''),clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),rad=Math.PI/180;
const labels={FL:'左前足',FR:'右前足',HL:'左后足',HR:'右后足',head:'头部与耳廓',front:'前躯胸舱',rear:'后躯骨盆',spine:'脊柱万向节',tail:'惯量平衡尾',imu:'IMU 姿态舱'};
const modes={orbit:['轨道视角','拖动旋转视角，滚轮缩放，右键平移','M19 5a9 9 0 1 1-9-2 M16 2h5v5 M3 12c0 4 18 4 18 0 M12 9a3 3 0 1 1-.01 0'],
 body:['整机 6-DoF','拖动俯仰与偏航，Alt 拖动横滚，右键平移，滚轮前后移动','M12 2v20 M2 12h20 M9 5l3-3 3 3 M9 19l3 3 3-3 M5 9l-3 3 3 3 M19 9l3 3-3 3'],
 part:['零件拖拽','拖动胸舱、骨盆、尾巴或四足。Shift 拖动足端改变侧向深度','M4 3l16 8-7 2-3 7z M14 14l6 6'],
 explode:['爆炸拆解','拖动进度条，依次分离外壳、驱动与内部组件','M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5'],
 section:['实时剖切','选择剖面法向和位置，可单独查看万向节或蜂窝肉垫','M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M2 20L22 4'],
 avatar:['骨架 Avatar','16 个主动自由度 · 前后躯惯量椭球 · 飞行时显示角动量方向','M5 9l7 3 7-3 M12 7v9l-5 5 M12 16l5 5 M12 2a2.5 2.5 0 1 0 .01 0']};
const tabs={control:'操控与骨架',cad:'参数化建模',sim:'多物理仿真',mfg:'制造与下载'},ids=['FL','FR','HL','HR'],mobile=()=>innerWidth<=820;
const defaults=()=>({mode:'orbit',tab:'control',view:'iso',cover:new URLSearchParams(location.search).has('cover'),selected:'',labels,axis:'Y',slice:0,avatar:false,proxies:true,explode:0,detail:'',field:'none',height:1.5,ratio:.6,cone:50,pad:12,tail_g:80,tail:0,tailPitch:0,pitch:0,bend:0,legs:Object.fromEntries(Array.from(ids,id=>[id,[0,0,0]])),rot:[0,0,0],pos:[0,0,0],quat:[0,0,0,1],lift:0,L:0,lv:[0,0,0],inertia:[0,0],time:0,compression:0,playing:false,speed:.12,motion:'idle',chart:'roll',clash:false,progress:0,tool:'cnc',toolIndex:0,tuckF:0,tuckH:0});
const s=defaults();let robot,sim,mfg,stance,f,impact,touch,end,total,last=0,raf=0,noticeId;
const read=async key=>{const r=await fetch('./data/'+key+'_bundle.json');if(!r.ok)throw Error(key+' 数据暂不可用');return r.json()};
function notice(msg){$('toast').textContent=msg;clearTimeout(noticeId);noticeId=setTimeout(()=>$('toast').textContent='',3700)}
const fixed=(n,d=1)=>Number(n).toFixed(d);
const nearest=(xs,score)=>xs.reduce((a,b)=>score(a)<=score(b)?a:b);
const beamTrace=()=>s.chart==='yaw'?sim.tail.yaw_trace:sim.gait[0].trace;
const beamLabel=()=>s.chart==='yaw'?'偏航':'横滚';
const beamAngle=()=>s.chart==='yaw'?s.rot[1]/rad:-s.rot[0]/rad;
// Vertical COM-to-lowest-pad distance in the MJCF frame.  The shell follows
// a separate visual rig, so contact timing must not be inferred from its bounds.
const clearanceCache=new WeakMap();
function floorThreshold(r){
 if(clearanceCache.has(r))return clearanceCache.get(r);
 const rot=(ax,k)=>new Q().setFromAxisAngle(new V(...ax),k),Y=a=>rot([0,1,0],a),Z=a=>rot([0,0,1],a);
 const base=new Q(r[22],r[23],r[24],r[21]).normalize(),front=base.clone().multiply(Y(r[5])).multiply(Z(r[6]));
 const vect=(q,x,y,z)=>new V(x,y,z).applyQuaternion(q).z;
 let sum=.85*(vect(front,.128,0,0)+vect(base,-.128,0,0)),low=Infinity;
 for(let i=0;i<4;i++){
  const p=i<2?front:base,j=7+i*3,a=p.clone().multiply(rot([1,0,0],r[j])).multiply(Y(r[j+1])),b=a.clone().multiply(Y(r[j+2]));
  const hip=vect(p,i<2?.185:-.185,i%2?-.083:.083,0),knee=hip+vect(a,0,0,-.128);
  sum+=.115*(hip+vect(a,0,0,-.053))+.095*(knee+vect(b,0,0,-.088));
  low=Math.min(low,knee+vect(b,0,0,-.128)-.015);
 }
 const tail=base.clone().multiply(Y(r[19])).multiply(Z(r[20]));
 sum+=.12*(vect(base,-.242,0,0)+vect(tail,-.208333333333,0,0));
 const d=sum/2.66-low;clearanceCache.set(r,d);return d;
}
function firstContact(trace,h){
 let prev=0,t=0;
 for(const row of trace){
  const demand=row[3]+floorThreshold(row);
  if(demand>=h)return t+(row[0]-t)*(h-prev)/(demand-prev);
  prev=demand;t=row[0];
 }
 return Math.sqrt(Math.max(0,h-floorThreshold(trace.at(-1)))/4.905)*1000;
}
function sample(T,t){
 if(t<=T[0][0])return T[0];if(t>=T.at(-1)[0])return T.at(-1);
 let l=0,r=T.length-1;while(r-l>1){let mid=(l+r)>>1;if(T[mid][0]<=t)l=mid;else r=mid}
 const a=T[l],b=T[r],u=(t-a[0])/(b[0]-a[0]);return Array.from(a,(n,k)=>n+(b[k]-n)*u);
}
function recalibrate(){
 f=nearest(sim.flight,x=>Math.abs(x.ratio-s.ratio)*100+Math.abs(x.bend-s.cone));
 s.cone=f.bend;s.ratio=f.ratio;
 const cases=sim.impact,hi=cases.findIndex(e=>e.height>=s.height-1e-6),right=cases[hi<0?cases.length-1:hi],left=cases[Math.max(0,hi-1)];
 const mix=left===right?1:(s.height-left.height)/(right.height-left.height),interp=(a,b)=>a+(b-a)*mix;
 impact={hard_N:interp(left.hard_N,right.hard_N),pad_N:interp(left.pad_N,right.pad_N),trace:right.trace};
 if(mix>1e-6&&mix<.999999)impact.trace=Array.from(right.trace,row=>{const a=sample(left.trace,row[0]);return Array.from(row,(n,k)=>interp(a[k],n))});
 s.mass=sim.baseline.mass_kg+(s.tail_g-80)/1000+4*1.1e-6*(Math.PI*225-19*8*Math.sqrt(3))*(s.pad-12);
 s.factor=Math.sqrt(s.mass/sim.baseline.mass_kg*12/s.pad);
 s.load=impact.pad_N*s.factor;s.sf=sim.fea.pin.sf*sim.baseline.pad_N/s.load;
 s.estimate=s.tail_g!==80||s.pad!==12||mix>1e-6&&mix<.999999;
 end=f.trace.at(-1)[0];s.min_height=f.min_height;
 touch=firstContact(f.trace,s.height);
 s.isBaseline=f.ratio===.6&&f.bend===50&&s.height===1.5&&!s.estimate;
 if(s.isBaseline)touch=1000*Math.min(...Object.values(sim.continuous.touch_s));
 s.success=f.min_height!=null&&s.height>=f.min_height&&Math.abs(f.roll)>=175;
 if(!s.success)touch=Math.min(touch,end);
 total=s.motion==='beam'?beamTrace().at(-1)[0]:touch+(s.success?(s.isBaseline?stance:impact.trace).at(-1)[0]:0);
 s.tEnd=total;s.tTouch=touch;
}
function inertia(id){
 const [abd,hip,knee]=s.legs[id],sin=Math.sin,cos=Math.cos;
 const off=(id[1]==='L'?1:-1)*.083;
 function link(m,z,angle,ix,iz){
  const y=off+z*sin(abd),zz=z*cos(abd);
  return m*(y*y+zz*zz)+ix*cos(angle)**2+iz*sin(angle)**2;
 }
 return link(.115,.053*cos(hip),hip,.00021,.000017)+link(.095,.128*cos(hip)+.088*cos(hip+knee),hip+knee,.00017,.000015);
}
function clearPose(){
 for(const id of ids)s.legs[id]=[0,0,0];
 Object.assign(s,{time:0,contacts:null,groundForce:null,playing:false,lift:0,quat:[0,0,0,1],rot:[0,0,0],pos:[0,0,0],motion:'idle',pitch:0,bend:0,tail:0,tailPitch:0,tuckF:0,tuckH:0,compression:0,L:0,lv:[0,0,0],clash:false});
}
function stop(){
 s.playing=false;cancelAnimationFrame(raf);raf=0;
 if(s.motion==='beam'||s.motion==='drop')clearPose();s.motion='idle';
}
function cone(dy,dx){
 const a=s.pitch+dy,b=s.bend+dx,k=Math.min(1,s.cone/(Math.hypot(a,b)||1));
 s.pitch=a*k;s.bend=b*k;
}
function pose(t){
 s.time=clamp(t,0,total);
 if(s.motion==='beam'){
  const row=sample(beamTrace(),s.time),k=s.time*.0078;
  if(s.chart==='yaw')s.rot[1]=row[2]*rad;else s.rot[0]=-row[2]*rad;s.tail=row[3];s.tailPitch=-18;
  if(s.chart!=='yaw'){
   s.pitch=row[4]/rad;s.bend=row[5]/rad;s.tailPitch=row[18]/rad;
   ids.forEach((id,i)=>s.legs[id]=row.slice(6+i*3,9+i*3));
   return;
  }
  ids.forEach((id,i)=>{const ph=k+(i===0||i===3?0:Math.PI),lift=.36*Math.max(0,Math.sin(ph)),sign=id[0]==='F'?-1:1;
   s.legs[id]=[0,Math.cos(ph)*.2+sign*lift,-sign*lift*2];
  });
  return;
 }
 // Air and landing share the same 16 actuator coordinates and free-base frame.
 // The contact trajectory is decimated from the coupled baseline at 1 ms, then 5 ms.
 const landing=s.isBaseline&&s.time>=touch?sample(stance,s.time-touch):null;
 const tr=landing?[s.time,180,180,s.height-landing[2],0,...landing.slice(6,26),0,0,0]:sample(f.trace,Math.min(s.time,touch));
 s.pitch=tr[5]/rad;s.bend=tr[6]/rad;s.tailPitch=tr[19]/rad;s.tail=tr[20]/rad;
 const norm=Math.hypot(...tr.slice(21,25))||1;
 s.quat=[-tr[22]/norm,tr[24]/norm,tr[23]/norm,tr[21]/norm];
 s.L=tr[4];s.lv=tr.slice(25,28);
 if(s.lv.length!==3)s.L=0;
 s.drop=landing?landing[2]:Math.max(.205,s.height-4.905*(Math.min(s.time,touch)*.001)**2);
 s.lift=landing?(s.drop-.205)*.66:clamp((s.drop-.205)*.215,0,.078);
 s.contacts=landing?Math.round(landing[5]):null;
 s.groundForce=landing?landing[1]:null;
 s.compression=s.time>=touch&&s.success?sample(impact.trace,s.time-touch)[3]:0;
 if(landing&&s.time-touch>impact.trace.at(-1)[0])s.compression=0;
 ids.forEach((id,i)=>{
  const j=7+3*i,sign=id[0]==='F'?-1:1,h=landing?0:sign*s.compression*.017;
  s.legs[id]=[tr[j],tr[j+1]+h,tr[j+2]-h*2];
 });
 s.tuckF=clamp((Math.abs(s.legs.FL[1])-.46)*120,0,100);s.tuckH=clamp((Math.abs(s.legs.HL[1])-.46)*120,0,100);
 if(s.time>=touch)s.L=0;
}
function drawChart(){
 const canvas=$('chart');if(!canvas)return;
 const ctx=canvas.getContext('2d'),k=s.chart,stress=k==='impact',tail=k==='beam'||k==='yaw',L=k==='L';
 const raw=tail?beamTrace():stress?impact.trace:f.trace;
 const entries=Array.from(raw,a=>[a[0],L?a[4]:a[1],L?a[4]:stress?a[2]*s.factor:a[2]]);
 const peak=Math.max(1e-20,...entries.flatMap(a=>a.slice(1))),lo=Math.min(0,...entries.flatMap(a=>a.slice(1))),top=peak*1.04,tm=raw.at(-1)[0];
 const color=['#4ae4c2','#f8b773'],left=43,width=240,b=67;
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,290,90);ctx.font='10px Consolas,monospace';ctx.fillStyle='#98adad';
 for(let j=0;j<=2;j++){const y=7+j*30,n=lo+(top-lo)*(2-j)/2;ctx.textAlign='right';ctx.fillText(L?n.toExponential(0):fixed(n,0),left-6,y+3);ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(284,y);ctx.strokeStyle='#385058';ctx.lineWidth=.6;ctx.stroke()}
 for(let j=0;j<=4;j++){const x=left+j*width/4;ctx.textAlign=j===4?'right':'center';ctx.fillText(fixed(tm*j/4,0)+(j===4?' ms':''),x,83)}
 for(const j of L?[1]:[2,1]){
  ctx.lineWidth=1.6;ctx.strokeStyle=color[j-1];ctx.beginPath();
  for(const a of entries)ctx.lineTo(left+a[0]/tm*width,b-(a[j]-lo)/(top-lo)*60);ctx.stroke();
 }
 const x=left+clamp((s.time-(stress?touch:0))/tm,0,1)*width;
 ctx.beginPath();ctx.moveTo(x,3);ctx.lineTo(x,70);ctx.strokeStyle='#d2eeea';ctx.lineWidth=1;ctx.stroke();
 const legend=tail?['无尾控','闭环',beamLabel()+' °']:stress?['刚性硬脚','肉垫 + 阻抗','法向力 N']:L?['总角动量模长','','N·m·s']:['前躯','后躯','翻滚角 °'];
 $('keys').innerHTML=each(legend,(a,i)=>'<span style="color:'+(color[i]||'#a7bcb9')+'">'+a+'</span>');
}
function drawTool(){
 const c=$('preview');if(!c)return;
 const p=c.getContext('2d'),cnc=s.tool==='cnc',rows=mfg[s.tool],a=rows[s.toolIndex]||rows[0],paths=cnc?a.paths:a.contours;
 if(!paths.length)return;
 p.setTransform(2,0,0,2,0,0);p.clearRect(0,0,290,145);
 const points=paths.flat(),bounds=Array.from([0,1],k=>[Math.min(...Array.from(points,x=>x[k])),Math.max(...Array.from(points,x=>x[k]))]);
 const [[x0,x1],[y0,y1]]=bounds,F=Math.min(229/Math.max(x1-x0,.1),104/Math.max(y1-y0,.1)),t=s.progress/100;
 let idx=0,ex,ey;for(const color of ['#4b6063','#29e1bf']){
  idx=0;p.strokeStyle=color;p.lineWidth=color==='#4b6063'?1:1.5;
  for(const path of paths){
   p.beginPath();for(const [x,y] of path){
    const xx=132+(x-(x0+x1)*.5)*F,yy=68-(y-(y0+y1)*.5)*F;
    if(color==='#29e1bf'&&cnc&&idx++>=t*points.length)break;
    p.lineTo(xx,yy);ex=xx;ey=yy;
   }
   p.stroke();
  }
 }
 if(cnc){p.fillStyle='#ffb851';p.beginPath();p.arc(ex,ey,3,0,Math.PI*2);p.fill()}
 else{p.fillStyle='#233d3e';p.fillRect(270,11,7,109);p.fillStyle='#43e3c4';p.fillRect(270,120-t*109,7,109*t)}
 p.fillStyle='#a7bfbf';p.font='11px Consolas,monospace';p.fillText(cnc?'XY  /  mm   '+fixed(t*100,0)+'%':'Z  /  '+Math.round(t*a.layers)+' of '+a.layers+'   '+a.layer_mm+' mm',12,137);
}
const specs={height:['释放高度',.8,2.5,.05,2,' m','release_m'],ratio:['收展惯量比',.45,.75,.05,2,'','inertia_ratio'],cone:['弯折上限',25,60,5,0,'°','cone_deg'],pad:['肉垫厚度',8,18,.5,1,' mm','pad_mm'],tail_g:['尾端配重',50,120,5,0,' g','tail_g'],pitch:['脊柱俯仰',-60,60,1,0,'°'],bend:['脊柱侧弯',-60,60,1,0,'°'],tuckF:['前肢收拢',0,100,1,0,'%'],tuckH:['后肢收拢',0,100,1,0,'%'],tail:['摆尾偏航',-62,62,1,0,'°'],tailPitch:['尾部俯仰',-62,62,1,0,'°'],progress:['预览进度',0,100,1,0,'%']};
const meter=k=>{const [name,min,max,step,d,unit,tag]=specs[k],id=s.tab+'-'+k;return '<label class="meter"><span>'+name+(tag&&s.tab==='cad'?'<small>'+tag+'</small>':'')+'</span><input type="range" data-key="'+k+'" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'"><output id="o-'+k+'"></output></label>'};
const card=(title,body,extra='')=>'<section class="ce-card"><div class="ce-card-title">'+title+extra+'</div>'+body+'</section>';
const metric=data=>'<div class="metric">'+each(data,([name,id])=>'<div><small>'+name+'</small><b id="'+id+'">—</b></div>')+'</div>';
const opts=(attr,choices)=>'<div class="options">'+each(Object.entries(choices),([k,label])=>'<button data-'+attr+'="'+k+'">'+label+'</button>')+'</div>';
const note=t=>'<p class="note">'+t+'</p>';
const play=()=>card(s.motion==='beam'?'窄梁抗扰':'空中翻正',
 '<div class="chartKeys" id="keys"></div><canvas id="chart" class="chart" width="580" height="180" aria-label="时间轨迹图"></canvas><div class="play"><button id="play" class="primary">▶ 运行</button><input type="range" id="timeline" min="0" step=".1" aria-label="时序回放"><output id="ms"></output></div>'+
 '<div class="row" style="margin-top:9px"><small id="verdict"></small><button id="rate"></button></div>',
 '<span class="num" id="caseName"></span>');
function catalog(term=''){
 const rows=Object.entries(labels).filter(([k,n])=>(k+n).toLowerCase().includes(term.trim().toLowerCase()));
 $('parts').innerHTML=each(rows,([id,name])=>'<button data-pick="'+id+'">'+name+'<span>'+id.toUpperCase()+' ↗</span></button>')||'<small>没有匹配的零件</small>';
}
function catalogBOM(term=''){
 let out='';for(const a of mfg.bom.assemblies){
  const items=a.parts.filter(p=>[a.name,p.name,p.id,p.material].join(' ').toLowerCase().includes(term.toLowerCase()));
  if(!items.length)continue;
  out+='<details '+(term?'open':'')+'><summary>'+a.name+' · '+fixed(a.mass_kg*1000,1)+' g</summary>'+each(items,p=>'<p>'+p.name+' × '+p.qty+' · '+p.material+' · '+fixed(p.mass_kg*1000,2)+' g</p>')+'</details>';
 }
 $('bom').innerHTML=out||'<small>没有匹配的零件</small>';
}
function panel(){
 const view=$('panel'),tab=s.tab;
 const metrics=metric([['最小翻正高度','minH'],['峰值过载 F / mg','peakG'],['销轴安全系数','factor'],['着地减峰率','reduction']])+'<p class="note" id="method"></p>';
 const settings=each(['height','ratio','cone'],meter);
 if(tab==='control'){
  view.innerHTML=play()+card('关节操控',each(['pitch','bend','tuckF','tuckH','tail','tailPitch'],meter)+'<div class="row"><label class="check"><input type="checkbox" id="wire">骨架</label><label class="check"><input type="checkbox" id="proxy">碰撞代理</label><button id="home">姿态归零</button></div>'+metric([['前 / 后躯实时 Iₓ 比','ir'],['足端间距检查','check']]),'<span>16 DoF</span>')+card('组件目录','<input class="search" id="search" aria-label="搜索组件" placeholder="搜索足端、IMU、尾…"><div class="catalog" id="parts"></div>');
  $('parts').closest('section').insertAdjacentHTML('beforebegin','<div class="note" style="margin:0 3px">BVH · '+s.audit.samples+' 组位姿，新增互穿 '+s.audit.penetrations+' 处，最小间距 '+fixed(s.audit.clearance,2)+' mm。仅核验规定路径的刚体代理。拖拽时另行检查四肢间距。</div>');
  catalog();$('search').oninput=e=>catalog(e.target.value);
 }else if(tab==='cad'){
  view.innerHTML=card('设计参数',settings+meter('pad')+meter('tail_g')+'<button id="paramReset">恢复设计基准</button>','<span>SI / mm / g</span>')+card('性能估算',metrics+note('惯量比为收腿与展腿的设计目标。高度改变释放位置，配重体积按定密度缩放。厚度和配重变化时，峰值力按等效刚度与质量平方根修正，弯折和翻正高度沿用原轨迹。'))+card('局部剖面',opts('detail',{spine:'差动脊柱与 IMU',pad:'硅胶蜂窝肉垫'})+note('外观沿用原作分节壳体，几何运动按求解器关节映射。仅供研究，未经样机标定。'));
 }else if(tab==='sim'){
  view.innerHTML=play()+card('时序与场量',opts('chart',{roll:'翻滚角',L:'角动量',impact:'冲击力',beam:'窄梁尾控',yaw:'偏航修正'})+metric([['质心高度','currentH'],['|L| （N·m·s）','momentum'],['最大接触压入','compressed'],['四足合力','force']])+'<div style="margin-top:12px">'+opts('field',{none:'整机',wrist:'腕骨应力',spine:'销轴应力'})+'</div>'+note('显示峰值载荷下的有限元采样点。横滚为 140 mm 梁上行走补算，−0.07 N·m·s 扰动，反向扰动下降 7.23%。偏航为报告中的支撑相模型，步态仅作示意。'))+card('工况选择',settings+metrics+note('按扫描工况回放。相邻高度间插值，提前触地时停止轨迹。接触力对比使用同高正立释放。'));
 }else{
  view.innerHTML=card('分步装配','<div class="row"><button class="primary" id="assemble">▶ 播放装配</button><input type="range" id="assy" aria-label="装配进度"></div>'+note('按内部机件、关节驱动、外壳顺序归位。'))+card('工艺预览',opts('tool',{cnc:'CNC 刀轨',print:'打印层纹'})+'<div style="margin-top:9px">'+opts('path',Object.fromEntries(Array.from(mfg[s.tool],(p,i)=>[i,p.name])))+'</div><canvas id="preview" width="580" height="290"></canvas>'+meter('progress')+note(s.tool==='cnc'?'最终切深轮廓投影。仅供离线复核，禁止直接上机。':'代表层截面与构建高度。具体路径以复核后的切片为准。'))+card('制造与研究文件',each(mfg.downloads,d=>'<a class="download" id="'+d.id+'" href="'+d.href+'" download>'+d.label+'<span>↓ '+d.size_human+'</span><small>'+d.badge+' · '+d.desc+'</small></a>'))+card('多级物料清单','<input class="search" id="searchBOM" placeholder="检索部件或材料" aria-label="检索物料"><div id="bom"></div>','<span class="num">'+mfg.bom.mass_kg+' kg</span>');
  catalogBOM();$('searchBOM').oninput=e=>catalogBOM(e.target.value);
 }
 view.scrollTop=0;
}
function refresh(refit=false){
 if(!robot)return;
 s.inertia=[.0017+inertia('FL')+inertia('FR'),.0017+inertia('HL')+inertia('HR')];
 s.ir=s.inertia[0]/s.inertia[1];
 robot.update();if(refit)robot.fit(s.view);robot.render();
 const put=(id,t,style='')=>{const el=$(id);if(!el)return;if(el.textContent!==t)el.textContent=t;if(style)el.className=style};
 const row=sample(f.trace,Math.min(s.time,touch)),air=s.motion==='drop',beam=s.motion==='beam';
 const activeFlight=s.success?f.roll:sample(f.trace,touch)[1],warn=s.estimate?'≈ ':'';
 put('mass',fixed(s.mass,3)+' kg');put('roll',fixed(air?row[1]:activeFlight,1)+'°',s.success?'ok':'err');put('sf',warn+fixed(s.sf,2),s.sf>=2?'ok':'err');
 put('ir',fixed(s.ir,3));put('check',s.clash?'已限位':'未触发限位',s.clash?'warn':'ok');
 put('minH',f.min_height==null?'超出行程':fixed(f.min_height,3)+' m',s.success?'ok':'warn');put('peakG',warn+fixed(s.load/(9.81*s.mass))+' g');
 put('factor',warn+fixed(s.sf,2),s.sf>=2?'ok':'err');put('reduction',warn+fixed((1-s.load/impact.hard_N)*100)+'%');
 const outside=s.cone>50;
 put('method',(outside?'仅作参数研究。超出 50° 装配核验范围，耳板可能干涉。':'')+(s.success?'高度允许完成规划动作':'高度不足，预计触地前无法翻正')+'。'+(s.estimate?'非基准参数为近似估计。':'接触时序来自 MuJoCo。'),s.success&&!outside?'note':'note err');
 put('currentH',air&&(s.time<touch||s.isBaseline)?fixed(s.drop,3)+' m':'—');put('momentum',air&&s.time<touch?s.L.toExponential(2):'—');
 put('compressed',fixed(s.compression,2)+' mm');put('force',air&&s.time>=touch&&s.success?fixed(s.groundForce??sample(impact.trace,s.time-touch)[2]*s.factor,0)+' N':'—');
 put('modeName',s.field!=='none'?'应力分布':modes[s.mode][0]);
 put('status',s.field!=='none'?'VON MISES':beam?'窄梁抗扰':air?'质心跟踪 · '+fixed(s.drop,2)+' m':s.detail?'局部视图':'KERN F-3 / E1');
 $('modeName').classList.toggle('warn',outside);
 if(outside)put('modeName','> 50° 仅研究 · 耳板可能干涉');
 const ground=s.isBaseline?(s.contacts?'接触 '+s.contacts+' 足 · 合力 '+fixed(s.groundForce,1)+' N':'回弹离地'):'正立缓冲 · 压入 '+fixed(s.compression,2)+' mm';
 put('hint',s.field!=='none'?'颜色表示等效应力，采样点透视显示。':air?(s.time<touch?'空中翻正 · '+fixed(s.time,0)+' ms · |L| '+s.L.toExponential(1)+' N·m·s':s.success?ground:'提前触地，已停止空中轨迹'):beam?'闭环'+beamLabel()+' '+fixed(beamAngle(),2)+'° · 反向尾摆 '+fixed(s.tail,1)+'°':modes[s.mode][1]);
 if(s.field!=='none'){
  const d=sim.fea[s.field==='wrist'?'wrist':'pin'];$('legend').innerHTML=(s.field==='wrist'?'腕骨':'万向节销轴')+' · SF '+fixed(d.sf*sim.baseline.pad_N/s.load,2)+'<i></i>0　—　'+fixed(d.mpa*s.load/sim.baseline.pad_N,1)+' MPa';
 }else $('legend').innerHTML=s.avatar?'青绿 · 前躯　琥珀 · 后躯<br>Iₓ 比 '+fixed(s.ir,3)+(s.L>0?'<br>箭头方向 · L 残差放大':''):s.detail==='spine'?'双轴万向节 · Ø10 销轴<br>绿色 · IMU 基板':s.detail==='pad'?'19 孔 · Shore 35A<br>总厚 '+fixed(s.pad)+' mm':'';
 $('cut').hidden=s.mode!=='section';$('split').hidden=s.mode!=='explode';$('explode').value=s.explode;$('slice').value=s.slice;put('percent',fixed(s.explode,0)+'%');
 if($('assy')){$('assy').value=100-s.explode;put('assemble',s.playing?'Ⅱ 暂停':'▶ 播放装配');drawTool()}
 for(const el of all('[data-key]')){const k=el.dataset.key;el.value=s[k];put('o-'+k,fixed(s[k],specs[k][4])+specs[k][5])}
 for(const attr of ['mode','tab','axis','detail','field','chart','pick','view','tool','path'])for(const el of all('[data-'+attr+']')){
  const yes=el.dataset[attr]===String(attr==='pick'?s.selected:attr==='path'?s.toolIndex:s[attr]);
  el.classList.toggle('active',yes);el.setAttribute(attr==='tab'?'aria-selected':'aria-pressed',String(yes));
 }
 if($('wire')){$('wire').checked=s.avatar;$('proxy').checked=s.proxies}
 if($('timeline')){
  $('timeline').max=total;$('timeline').value=s.time;
  put('caseName',beam?'惯量尾 · 闭环':fixed(s.height,2)+' m　/　'+fixed(end,0)+' ms');
  put('verdict',beam?'峰值'+beamLabel()+'降低 '+fixed((s.chart==='yaw'?sim.tail.yaw:sim.gait[0]).reduction_pct,2)+'%':outside?'超出 50° 核验范围':s.success?'预计触地 '+fixed(touch,1)+' ms':'高度不足 · 翻正失败',s.success&&!outside||beam?'muted':'err');
  put('ms',fixed(s.time,0)+' ms');put('play',s.playing?'Ⅱ 暂停':s.time>=total?'↻ 重播':s.time>0?'▶ 继续':'▶ 运行');put('rate',s.speed+'×');
  drawChart();
 }
}
function drawer(open){
 document.body.classList.toggle('fold',!open);$('drawer').classList.toggle('collapsed',!open);$('drawer').inert=!open;
 $('drawerBtn').setAttribute('aria-expanded',String(open));$('drawerBtn').textContent=open?'收起工作台':'工作台';
 if(robot)robot.resize();
}
function tab(k,open=true){
 if(!tabs[k])return;
 if(s.tab!==k){s.tab=k;panel()}
 if(open&&document.body.classList.contains('fold'))drawer(true);refresh();
}
function reset(){
 stop();Object.assign(s,defaults());recalibrate();panel();drawer(!mobile());notice('');refresh(true);
}
function setMode(key,silent=false){
 const k=({drag:'part',cut:'section',whole:'body',skeleton:'avatar',explosion:'explode'})[key]||key;
 if(!modes[k])return false;
 const moving=s.motion==='drop'||s.motion==='beam';
 if(moving&&k!=='avatar'&&k!=='orbit')stop();
 if(s.motion==='assembly')stop();
 const resetCam=!!s.detail||s.field!=='none'||s.explode>0||moving;
 const toggle=k==='avatar'&&s.mode==='avatar';
 s.mode=toggle?'orbit':k;s.avatar=s.mode==='avatar';s.detail='';s.field='none';s.selected='';s.explode=k==='explode'?(s.explode||55):0;
 if(s.mode==='section')s.slice=0;
 if(!silent)refresh(resetCam||s.explode>0);return true;
}
function detail(k){
 stop();clearPose();setMode('section',true);s.detail=k;s.axis='Y';s.slice=0;refresh(true);
 if(mobile())drawer(false);
}
function field(k){
 if(k==='none'){s.field='none';s.detail='';refresh(true);return}
 stop();clearPose();setMode('orbit',true);s.field=k;s.chart='impact';
 const peak=nearest(impact.trace,x=>-x[2]);s.motion='drop';recalibrate();pose(touch+peak[0]);refresh(true);
}
function preview(k){
 stop();clearPose();setMode('orbit',true);s.chart=k;
 const beam=k==='beam'||k==='yaw';s.motion=beam?'beam':'drop';recalibrate();
 if(k==='impact'&&s.success)pose(touch+nearest(impact.trace,x=>-x[2])[0]);else pose(0);panel();refresh(true);
}
function tick(now){
 if(!s.playing)return;
 const dt=Math.min(65,now-last);last=now;
 if(s.motion==='assembly'){
  s.explode=Math.max(0,s.explode-dt*.021);s.progress=100-s.explode;if(!s.explode)s.playing=false;
 }else{
  pose(s.time+dt*s.speed);if(s.time>=total)s.playing=false;
 }
 refresh();if(s.playing)raf=requestAnimationFrame(tick);
}
function playNow(restart=false){
 if(s.playing&&!restart){s.playing=false;cancelAnimationFrame(raf);refresh();return}
 const av=s.avatar;
 if(restart||s.motion==='idle'||s.motion==='assembly'||s.field!=='none'){
  preview(s.chart);if(av){s.mode='avatar';s.avatar=true}
 }
 if(s.time>=total||restart)pose(s.chart==='impact'&&s.success?touch:0);
 s.playing=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);refresh(true);
}
function manual(k,v){
 const param=['height','ratio','cone','pad','tail_g'].includes(k);
 if(param){
  const active=s.motion==='drop',t=active?s.time/total:0;stop();
  s[k]=v;recalibrate();
  if(s.tab==='sim'||active&&s.tab!=='cad'){
   s.motion='drop';if(s.chart==='beam'||s.chart==='yaw')s.chart='roll';pose(t*total);
  }else{
   if(!s.detail)setMode('orbit',true);
   s.lift=(s.height-1.5)*.065;cone(0,0);
   if(k==='cone'){s.pitch=v*.72;s.bend=v*.35}
   if(k==='ratio'){
    const d=.115*.053**2+.095*.216**2+.00038-.000032,b=.0017+2*(.210*.083**2+.000032);
    const angle=Math.acos(Math.sqrt(clamp((v*(b+2*d*Math.cos(.46)**2)-b)/(2*d),0,1)));
    for(const id of ids){const a=id[0]==='F'?-angle:.46;s.legs[id]=[0,a,-2*a]}
    s.tuckF=clamp((angle-.46)*120,0,100);s.tuckH=0;
   }
  }
 }else if(k==='progress')s.progress=v;
 else{
  if(s.motion!=='idle')stop();
  if(s.field!=='none'||s.detail)setMode('part',true);
  if(k==='pitch')cone(v-s.pitch,0);
  else if(k==='bend')cone(0,v-s.bend);
  else s[k]=v;
  if(k==='tuckF'||k==='tuckH')for(const id of ids)if(id[0]===k.at(-1)){
   const h=(id[0]==='F'?1:-1)*v*.0106;s.legs[id]=[0,h,-2*h]
  }
 }
 refresh();
}
function execNaturalLanguage(raw){
 const text=String(raw).trim().replace(/\s+/g,''),n=Number(text.match(/[-+]?\d+(?:\.\d+)?/)?.[0]||0);
 const delta=/增加|再|减少|减小|多|加大|向左|向右|上调|下调/.test(text);
 const set=(k,v)=>manual(k,clamp(delta?s[k]+v*(/减少|减小|下调|向右/.test(text)?-1:1):v,specs[k][1],specs[k][2]));
 let ack='';
 if(/重置|复位|恢复默认|还原/.test(text)){reset();ack='已恢复基准姿态与工况'}
 else if(/暂停|停止/.test(text)){s.playing=false;ack='已暂停'}
 else if(/窄桥|窄梁|抗扰|横滚平衡|偏航修正/.test(text)){tab('sim',!mobile());s.chart=/偏航/.test(text)?'yaw':'beam';s.speed=.5;playNow(true);ack='窄梁抗扰 · 对比开环与尾控'+beamLabel()}
 else if(/剖|切开|查看IMU/i.test(text)){
  detail(/肉垫|蜂窝|足底/.test(text)?'pad':/脊柱|IMU|万向/i.test(text)?'spine':'');
  const a=text.match(/[XYZ]/i)?.[0];if(a)s.axis=a.toUpperCase();if(text.includes('%'))s.slice=clamp(n,-100,100);
  ack='已沿 '+s.axis+' 轴剖切'+(s.detail==='spine'?'脊柱与 IMU':s.detail?'肉垫':'整机');
 }
 else if(/应力|冲击|云图|压缩吸能|落地瞬间/.test(text)&&!/空中|释放|背朝下/.test(text)){
  tab('sim',!mobile());field(/销轴|脊柱/.test(text)?'spine':'wrist');ack='峰值接触载荷 · '+(s.field==='wrist'?'腕骨':'销轴')+'应力分布';
 }
 else if(/慢放|释放|空中|翻正|翻身|角动量|自由落体/.test(text)){
  const m=text.match(/([0-9.]+)(?:米|m)(?!s)/i);if(m)manual('height',clamp(+m[1],.8,2.5));
  tab('sim',!mobile());s.chart=/角动量/.test(text)?'L':'roll';s.speed=/慢放/.test(text)?.06:.12;playNow(true);
  ack=s.success?'开始回放 · '+fixed(s.height,2)+' m，'+fixed(end,0)+' ms 规划动作':'高度不足，轨迹将在触地时停止';
 }
 else if(/骨架|Avatar|线架/i.test(text)){if(!s.avatar&&!/关闭/.test(text)||s.avatar&&!/开启/.test(text))setMode('avatar');ack=s.avatar?'显示关节与惯量椭球':'已关闭骨架'}
 else if(/爆炸|拆解|复装/.test(text)){const old=s.explode;setMode('explode',true);s.explode=clamp(/复装/.test(text)?0:delta?old+(/减/.test(text)?-n:n):/\d/.test(text)?n:60,0,100);refresh(true);ack='拆解进度 '+s.explode+'%'}
 else if(/尾|俯仰|侧弯|收腿|前肢|后肢|高度|厚度|惯量比|配重|弯折/.test(text)){
  const k=/配重/.test(text)?'tail_g':/尾/.test(text)?/俯仰/.test(text)?'tailPitch':'tail':/侧弯/.test(text)?'bend':/俯仰/.test(text)?'pitch':/高度/.test(text)?'height':/厚度/.test(text)?'pad':/惯量比/.test(text)?'ratio':/弯折/.test(text)?'cone':/后/.test(text)?'tuckH':'tuckF';
  set(k,/\d/.test(text)?n:/伸/.test(text)?0:30);ack=specs[k][0]+' '+fixed(s[k],specs[k][4])+specs[k][5];
 }
 else if(/制造|下载/.test(text)){tab('mfg');ack='已打开制造与下载'}
 else{notice('请试试“慢放空中翻正”或“剖开肉垫”');return false}
 refresh();notice(ack);return true;
}
function applyControlSignal(cmd){
 if(typeof cmd==='string')return execNaturalLanguage(cmd);
 if(!cmd)return false;
 if(cmd.text)return execNaturalLanguage(cmd.text);
 if(cmd.mode)setMode(cmd.mode);if(cmd.tab)tab(cmd.tab);
 if(cmd.axis&&/^[XYZ]$/.test(cmd.axis))s.axis=cmd.axis;
 for(const k of Object.keys(specs))if(Number.isFinite(cmd[k]))manual(k,clamp(cmd[k],specs[k][1],specs[k][2]));
 if(Number.isFinite(cmd.slice))s.slice=clamp(cmd.slice,-100,100);if(Number.isFinite(cmd.explode))s.explode=clamp(cmd.explode,0,100);
 if(cmd.field)field(cmd.field);if(cmd.playing!=null&&!!cmd.playing!==s.playing)playNow();
 refresh();return true;
}
function setup(){
 $('modes').innerHTML=each(Object.entries(modes),([k,[name,hint,d]])=>'<button title="'+hint+'" class="ce-mode-btn" data-mode="'+k+'"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg><span>'+name+'</span></button>');
 $('tabs').innerHTML=each(Object.entries(tabs),([k,v])=>'<button class="ce-tab" data-tab="'+k+'">'+v+'</button>');
 $('talk').onsubmit=e=>{e.preventDefault();if(execNaturalLanguage($('nl').value))$('nl').value=''};
 document.addEventListener('input',e=>{
  const {id,value,dataset}=e.target,n=+value;
  if(dataset.key)manual(dataset.key,n);
  if(id==='slice')s.slice=n;if(id==='explode')s.explode=n;
  if(id==='assy'){s.playing=false;s.mode='explode';s.explode=100-n}
  if(id==='timeline'){
   s.playing=false;
   if(s.motion==='idle'){s.motion='drop';recalibrate();refresh(true)}
   pose(n);
  }
  if(id==='wire'){s.avatar=e.target.checked;s.mode=s.avatar?'avatar':'orbit'}
  if(id==='proxy'){s.proxies=e.target.checked;if(s.proxies){s.avatar=true;s.mode='avatar'}}
  refresh();
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('button,canvas');if(!b)return;const d=b.dataset;
  if(d.ask)execNaturalLanguage(d.ask);
  if(d.mode)setMode(d.mode);if(d.tab)tab(d.tab);
  if(d.view){robot.fit(d.view);refresh()}
  if(d.axis){s.axis=d.axis;refresh()}
  if(d.detail!==undefined)detail(d.detail);if(d.field)field(d.field);
  if(d.chart)preview(d.chart);
  if(d.pick){
   if(d.pick==='imu'||d.pick==='spine'){detail('spine');return}
   stop();setMode('part',true);s.selected=d.pick;refresh(true);if(mobile())drawer(false);
  }
  if(d.tool){s.tool=d.tool;s.toolIndex=0;panel();refresh()}
  if(d.path!==undefined){s.toolIndex=+d.path;refresh()}
  switch(b.id){
   case 'reset':reset();break;
   case 'home':stop();clearPose();setMode('orbit');refresh(true);break;
   case 'drawerBtn':drawer(document.body.classList.contains('fold'));break;
   case 'play':playNow();break;
   case 'rate':s.speed=({'.06':.12,'0.06':.12,'0.12':.25,'0.25':.5,'0.5':1,'1':.06})[s.speed]||.12;refresh();break;
   case 'paramReset':stop();clearPose();Object.assign(s,{height:1.5,ratio:.6,cone:50,pad:12,tail_g:80});recalibrate();setMode('orbit');refresh(true);break;
   case 'assemble':
    if(s.playing){s.playing=false;refresh();break}
    if(s.motion!=='assembly'){clearPose();setMode('explode',true);s.explode=100;s.motion='assembly'}
    if(s.explode===0)s.explode=100;
    s.playing=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);refresh(true);break;
   case 'chart':{
    const x=clamp((e.offsetX/b.clientWidth*290-43)/240,0,1);s.playing=false;
    if(s.motion==='idle'){s.motion='drop';recalibrate()}
    pose(s.chart==='impact'?touch+impact.trace.at(-1)[0]*x:s.motion==='beam'?total*x:end*x);refresh();break
   }
  }
 });
 let wasMobile=mobile();
 window.addEventListener('resize',()=>{if(wasMobile!==mobile()){wasMobile=mobile();drawer(!wasMobile)}else robot.resize()});
}
async function main(){
 [sim,mfg,stance]=await Promise.all([read('sim'),read('mfg'),fetch('./assets/stance.json').then(r=>r.json())]);recalibrate();
 document.body.classList.toggle('cover',s.cover);
 robot=await build(s,sim,()=>refresh(),cone);setup();panel();drawer(!mobile()&&!s.cover);refresh(true);
 $('loading').hidden=true;
 window.CANTUS_ENG={ready:true,execNaturalLanguage,applyControlSignal,getLiveState:()=>structuredClone({...s,triangles:robot.tris}),setMode,projectPart:robot.projectPart,reset};
}
main().catch(err=>{$('loading').textContent='无法装配 · '+err.message;console.error(err)});


