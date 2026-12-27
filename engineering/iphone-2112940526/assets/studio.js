import {ids,names,colors} from './model.js';
import {makeScene,travel,cover} from './scene.js';
import {clamp,solve} from './fields.js';
import {updateCharts,processView} from './charts.js';
const $=id=>document.getElementById(id),all=q=>document.querySelectorAll(q),click=(sel,fn)=>all(sel).forEach(o=>o.addEventListener('click',()=>fn(o)));
const read=async name=>{const r=await fetch('./data/'+name+'.json');if(!r.ok)throw Error(name+' '+r.status);return r.json()};
if(cover)document.body.classList.add('cover');
const [sim,bom,mfg,path]=await Promise.all(Array.from(['sim_bundle','bom_tree','mfg_bundle','toolpath'],read));
const mobile=()=>innerWidth<=820,zeroPose=()=>({x:0,y:0,z:0,rx:0,ry:0,rz:0}),zeroParts=()=>Object.fromEntries(Array.from(ids,id=>[id,0]));
const params={ti:.9,al:1.10,graphite:.10,angle:0,battery:4.60};
function initial(){return {mode:'orbit',tab:0,closed:mobile(),pitch:cover?-43:mobile()?-24:-39,yaw:cover?56:mobile()?54:58,roll:cover?-33:mobile()?18:-29,panX:0,panY:0,zoom:1,pose:zeroPose(),explode:cover?100:78,section:false,axis:'X',cut:0,reverse:false,avatar:false,proxy:false,parts:zeroParts(),selected:'',isolate:false,field:'none',power:6,load:350,time:600,graphOn:true,pulse:false,oisTime:0,ois:0,oisZ:0,focus:0,pressed:-1,volume:5,step:0,progress:67,tool:'slice',...params}}
let s=initial(),D,dirty=false,play='',timer=0,startTime=0,sequence=null;
document.body.classList.toggle('closed',s.closed);
const engine=makeScene(sim);
const examples=['按顺序展开全部九层堆叠结构并高亮钛铝扩散焊中框界面','切换到 10W 持续游戏负载热力场视图对比高导热石墨片均热效果','执行 350 N 三点弯折与 1.5 米边角跌落工况查看钛铝中框应力云图','开启后置 5x 潜望长焦四重反射棱镜折光路径与防抖微调演示','显示侧边 28 GHz 毫米波相控阵 3D 辐射方向图'];
$('examples').innerHTML=Array.from(examples,t=>'<button data-say="'+t+'">'+t+'</button>').join('');
$('tree').innerHTML=Array.from(ids,(id,i)=>'<button data-part="'+id+'" class="part"><b>0'+(i+1)+'</b><i style="background:'+colors[i]+'"></i><span>'+names[i]+'</span><small>'+bom.layers[i].mass_g+' g</small></button>').join('');
$('downloads').innerHTML=Array.from(mfg.downloads,v=>'<a class="download" id="'+v.id+'" href="'+v.href+'" download="'+v.filename+'" title="'+v.description+'"><span>'+v.label+'<br><small>'+v.badge+'</small></span><small>'+v.size_human+'</small><i>↓</i></a>').join('');
$('find').oninput=()=>all('[data-part]').forEach((e,i)=>e.hidden=!JSON.stringify(bom.layers[i]).toLowerCase().includes($('find').value.trim().toLowerCase()));
function showBom(){
 let q=$('bomFind').value.trim().toLowerCase();
 $('bom').innerHTML=Array.from(bom.layers,(layer,i)=>{
 let items=layer.parts.filter(v=>[layer.id,layer.name,v.name,v.id,v.material].join(' ').toLowerCase().includes(q));
 return items.length?'<details '+(q?'open':'')+'><summary>0'+(i+1)+' '+names[i]+'<b>'+layer.mass_g+' g</b></summary>'+Array.from(items,v=>'<div class="line"><span>'+v.name+'<br><small>'+v.material+'</small></span><b>'+v.mass_g+' g</b></div>').join('')+'</details>':''
 }).join('')||'<p>没有匹配的零件</p>'
}
$('bomFind').oninput=showBom;showBom();
const controls=[];
function slider(container,id,label,min,max,step,unit,signal=id,code=''){
 let div=document.createElement('div');div.className='range';div.innerHTML='<label for="'+id+'"><span>'+label+(code?'<em>'+code+'</em>':'')+'</span><output for="'+id+'"></output></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'">';$(container).append(div);
 wire(id,signal,unit)
}
function wire(id,name,unit){
 const input=$(id),out=document.querySelector('output[for="'+id+'"]');
 const decimals=(input.step.split('.')[1]||'').length;
 controls.push({input,out,name,unit,decimals});
 input.oninput=()=>change(name,+input.value)
}
wire('explode','explode','%');wire('cut','cut','%');
slider('spreadCtl','spread','展开比例',0,100,1,'%','explode');
slider('detach','offset','单件抽拉',0,98,.1,' mm');
slider('oisCtl','ois','防抖 Y',-.3,.3,.01,' mm');slider('oisCtl','oisZ','防抖 Z',-.3,.3,.01,' mm');slider('oisCtl','focus','调焦 X',-.15,.15,.01,' mm');
for(let k in zeroPose()){let rot=k.startsWith('r');slider('poseCtl','pose-'+k,(rot?'旋转 ':'平移 ')+k.at(-1).toUpperCase(),rot?-180:-80,rot?180:80,rot?1:.5,rot?'°':' mm','pose.'+k)}
slider('designCtl','ti','钛外框壁厚',.7,1.1,.01,' mm','ti','ti_wall');
slider('designCtl','al','铝内筋厚度',.9,1.3,.01,' mm','al','al_rib');
slider('designCtl','graphite','石墨膜厚',.05,.15,.005,' mm','graphite','graphite_t');
slider('designCtl','angle','阵列扫描',-60,60,1,'°','angle','scan_deg');
slider('designCtl','battery','电池厚度',4.2,4.85,.01,' mm','battery','battery_t');
slider('physicalCtl','power','SoC 功耗',3,12,.5,' W');
slider('physicalCtl','load','三点载荷',100,500,5,' N');
slider('physicalCtl','scan','阵列扫描',-60,60,1,'°','angle');
slider('timeCtl','time','瞬态时刻',0,600,1,' s');
slider('stepCtl','step','已装回',0,8,1,' / 8');
slider('sliceCtl','progress','加工进度',0,100,1,'%');
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>{$('toast').hidden=true},3600);return t}
function stop(){play='';sequence=null}
function baseline(){s.parts=zeroParts();s.explode=0;s.isolate=false;s.selected='';s.pose=zeroPose();s.zoom=1;s.panX=s.panY=0}
function view(name){
 stop();baseline();s.mode='orbit';s.section=s.avatar=s.proxy=false;s.field='none';s.pitch=s.roll=s.yaw=0;
 if(name==='front')s.yaw=180;
 if(['stack','closed'].includes(name)){let d=initial();s.yaw=name==='stack'?d.yaw:26;s.pitch=name==='stack'?d.pitch:-17;s.roll=name==='stack'?d.roll:-8;s.explode=name==='stack'?100:0}
}
function mode(m){
 m=({part:'drag',parts:'drag',explosion:'explode',cut:'section',free:'pose','6dof':'pose'})[m]||m;
 if(m==='avatar'){s.avatar=!s.avatar;return}
 if(!['orbit','pose','drag','explode','section'].includes(m))return;
 if(m==='drag'||m==='explode'){
 if(['bend','drop','optics','heat','rf'].includes(s.field)){view('stack');s.explode=45}
 s.isolate=false
 }
 if(m==='section'&&!s.section){
 s.parts=zeroParts();s.explode=0;s.isolate=false;s.cut=0;s.reverse=false;
 if(s.field==='heat'){s.axis='X';s.cut=21/35.3*100;s.yaw=-42;s.pitch=-10;s.roll=0}
 else if(s.field==='optics'){s.axis='Y';s.cut=34/73.3*100}
 else {s.axis='X';s.yaw=29;s.pitch=-16;s.roll=-5}
 }
 s.section=m==='section';s.mode=m
}
function field(f){
 if(!['heat','bend','drop','rf','optics','none'].includes(f))return;
 view('rear');s.avatar=false;s.field=f;s.zoom=1;
 if(f==='optics'){s.pitch=-56;s.yaw=-12;s.roll=4}
 if(f==='rf'){s.yaw=11;s.pitch=-12;s.roll=-4}
 if(f==='heat'||f==='bend'||f==='drop'){s.yaw=-16;s.pitch=-14;s.roll=-10}
 if(f==='none')view('stack')
}
function choose(id){
 if(id==='rear')id='back';if(!ids.includes(id))return;
 if(s.field!=='none')view('stack');
 s.selected=id;
 if(id==='frame'&&s.mode==='drag')s.mode='orbit'
}
function offset(id,mm){
 let i=ids.indexOf(id);if(i<0||i===1)return;
 let amount=clamp(mm,0,Math.abs(travel[i])*(1-s.explode/100));
 s.parts[id]=amount*Math.sign(travel[i]);
 if(i>1){
 for(let j=i+1;j<9;j++)s.parts[ids[j]]=Math.max(s.parts[ids[j]],amount);
 for(let j=i-1;j>1;j--)s.parts[ids[j]]=Math.min(s.parts[ids[j]],amount)
 }
 s.selected=id
}
function spread(value){s.explode=clamp(value,0,100);s.parts=zeroParts();s.isolate=false}
function assembly(step){
 view('stack');s.explode=0;s.step=clamp(step,0,8);
 const order=[0,2,3,4,5,6,7,8];order.slice(s.step).forEach(i=>s.parts[ids[i]]=travel[i]);
 s.selected=s.step?ids[order[s.step-1]]:'frame'
}
function change(k,v){
 stop();
 if(k.startsWith('pose.'))s.pose[k.slice(5)]=v;
 else if(k==='explode'){if(s.field!=='none')view('stack');spread(v)}
 else if(k==='offset')offset(s.selected,v);
 else if(k==='step')assembly(v);
 else{
 if(k==='graphite')s.graphOn=true
 if(k==='power')s.pulse=false;
 if(k==='angle'&&s.field!=='rf')field('rf');
 if((k==='power'||k==='time')&&s.field!=='heat')field('heat');
 if(k==='load'&&s.field!=='bend')field('bend');
 if(['ois','oisZ','focus'].includes(k)&&s.field!=='optics')field('optics');
 if(['ti','al','battery','graphite'].includes(k)&&s.field!=='none')view('stack');
 s[k]=v
 }
 draw()
}
function active(el,b){el.classList.toggle('active',b);el.setAttribute(el.hasAttribute('role')?'aria-selected':'aria-pressed',String(b))}
function draw(){
 dirty=false;D=solve(sim,s);
 document.body.classList.toggle('closed',s.closed);$('drawer').classList.toggle('collapsed',s.closed);$('drawer').inert=s.closed;$('toggle').setAttribute('aria-expanded',!s.closed);
 for(let j=0;j<4;j++)$('panel'+j).hidden=j!==s.tab;
 all('[data-tab]').forEach(el=>active(el,+el.dataset.tab===s.tab));all('[data-mode]').forEach(el=>active(el,el.dataset.mode==='avatar'?s.avatar:s.mode===el.dataset.mode));
 all('[data-part]').forEach(el=>active(el,s.selected===el.dataset.part));all('[data-axis]').forEach(el=>active(el,s.axis===el.dataset.axis));all('[data-field]').forEach(el=>active(el,s.field===el.dataset.field));
 $('cutTools').hidden=!s.section;$('expoTools').hidden=s.mode!=='explode';active($('reverse'),s.reverse);active($('proxy'),s.proxy);active($('isolate'),s.isolate);
 $('isolate').disabled=!s.selected;$('detach').hidden=!s.selected||s.selected==='frame';
 $('offset').max=Math.abs(travel[ids.indexOf(s.selected)]||0)*(1-s.explode/100);
 $('offset').disabled=+$('offset').max===0;
 for(let {input,out,name,unit,decimals} of controls){
 let value=name==='offset'?Math.abs(s.parts[s.selected]||0):name.startsWith('pose.')?s.pose[name.slice(5)]:s[name];
 input.value=value;out.textContent=value.toFixed(decimals)+unit
 }
 active($('graphOn'),s.graphOn);active($('pulse'),s.pulse);active($('sliceMode'),s.tool==='slice');active($('pathMode'),s.tool==='path');
 $('graphOn').textContent=s.graphOn?'石墨均热 · 开':'石墨均热 · 关';
 $('play').textContent=play&&play!=='assembly'?'Ⅱ 暂停回放':'▶ 运行回放';$('assembly').textContent=play==='assembly'?'Ⅱ 暂停':'▶ 分步装配';
 $('clash').textContent='轴向联锁 · '+(Object.values(s.parts).some(Math.abs)?'联动避让':'已启用')+'　|　BVH 见基准行程审计';
 const [name,title,hint]=({none:['01  /  ASSEMBLY','九层精密堆叠','钛铝复合中框 · 5× 长焦概念变型'],heat:['02  /  THERMAL','瞬态均热',(s.pulse?'脉冲':s.power+' W')+' · '+Math.round(s.time)+' s · '+(s.graphOn?'含石墨':'无石墨')],bend:['03  /  BENDING','三点弯折',s.load+' N · 厚度最大投影'],drop:['04  /  IMPACT','边角跌落','1.5 m · 等效静力'],rf:['05  /  ARRAY','28 GHz 相控阵','1 × 4 · 扫描 '+s.angle.toFixed(0)+'°'],optics:['06  /  OPTICS','四反射光路','5× 概念方案 · 拖动调节防抖']})[s.field];
 $('figNo').textContent=name;$('headline').textContent=s.isolate?names[ids.indexOf(s.selected)]:title;$('subtitle').textContent=hint;
 $('guide').textContent=s.field==='optics'?'拖动传感器补偿，两指缩放':({orbit:'拖动旋转 · 滚轮缩放',pose:'拖动平移 · 右拖旋转 · Shift 拖动调深度和滚转',drag:'沿法向拖动零件 · 外层自动避让',explode:'调节层间距 · 拖动旋转',section:'按轴剖切 · ⇄ 翻转'})[s.mode];
 updateCharts(s,D,sim);if(s.tab===3)processView(path,s);
 engine.draw(s,D)
}
function queue(){if(!dirty){dirty=true;requestAnimationFrame(draw)}}
function reset(){stop();s=initial();$('find').value=$('bomFind').value='';$('find').oninput();showBom();$('toast').hidden=true;document.querySelector('.ce-drawer-body').scrollTop=0;draw()}
function press(i){
 s.pressed=i;if(i)s.volume=clamp(s.volume+(i===1?1:-1),0,10);
 toast(i?'音量 · '+s.volume+' / 10':'操作键 · 行程 0.40 mm');draw();setTimeout(()=>{if(s.pressed===i){s.pressed=-1;queue()}},330)
}
function start(kind){
 play=kind;startTime=performance.now();
 if(kind==='heat'&&s.time>=600)s.time=0;
 if(kind==='assembly'&&s.step>=8)s.step=0;
 let t0=s.time,step=s.step,prev=-100;
 function tick(t){
 if(play!==kind)return;
 let dt=(t-startTime)/1000;
 if(t-prev<60){requestAnimationFrame(tick);return}prev=t;
 if(kind==='heat'){s.time=Math.min(600,Math.round(t0+dt*45));if(s.time===600)stop()}
 if(kind==='optics'){const trace=sim.optics.ois,i=Math.floor(dt*25)%(trace.times_s.length-1);s.oisTime=trace.times_s[i];s.ois=trace.correction_mm[i]}
 if(kind==='rf')s.angle=Math.round(60*Math.sin(dt*.85));
 if(kind==='bend')s.load=Math.round((300+200*Math.sin(dt*1.4))/5)*5;
 if(kind==='drop'){s.yaw=-16+30*Math.sin(dt);if(dt>6.28)stop()}
 if(kind==='assembly'){
 let x=Math.min(8,step+dt*1.15);assembly(Math.floor(x));play=kind;
 if(x<8){let i=[0,2,3,4,5,6,7,8][Math.floor(x)];s.parts[ids[i]]*=1-(x%1)}else stop()
 }
 draw();if(play===kind)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
click('[data-mode]',el=>{stop();mode(el.dataset.mode);draw()});
click('[data-view]',el=>{view(el.dataset.view);draw()});
click('[data-tab]',el=>{s.tab=+el.dataset.tab;document.querySelector('.ce-drawer-body').scrollTop=0;draw()});
click('[data-part]',el=>{stop();choose(el.dataset.part);draw()});
click('[data-key]',el=>press(+el.dataset.key));
click('[data-axis]',el=>{s.axis=el.dataset.axis;s.cut=0;draw()});
click('[data-field]',el=>{field(el.dataset.field);draw()});
click('[data-say]',el=>natural(el.dataset.say));
$('reverse').onclick=()=>{s.reverse=!s.reverse;draw()};$('toggle').onclick=()=>{s.closed=!s.closed;draw()};
$('reset').onclick=$('restore').onclick=reset;
$('isolate').onclick=()=>{s.isolate=!s.isolate;draw()};
$('proxy').onclick=()=>{s.proxy=!s.proxy;draw()};
$('paramReset').onclick=()=>{stop();Object.assign(s,params,{graphOn:true,pulse:false});draw()};
$('pulse').onclick=()=>{field('heat');s.pulse=!s.pulse;s.time=600;draw()};
$('graphOn').onclick=()=>{field('heat');s.graphOn=!s.graphOn;draw()};
$('play').onclick=()=>{if(play)stop();else{if(s.field==='none')field('heat');start(s.field)}draw()};
$('restart').onclick=()=>{stop();if(s.field==='none')field('heat');s.time=0;s.oisTime=0;s.ois=s.oisZ=s.focus=s.angle=0;s.load=350;draw()};
$('assembly').onclick=()=>{if(play==='assembly')stop();else start('assembly');draw()};
$('nextPart').onclick=()=>{assembly((s.step+1)%9);draw()};$('rewind').onclick=()=>{assembly(0);draw()};
$('sliceMode').onclick=()=>{s.tool='slice';draw()};$('pathMode').onclick=()=>{s.tool='path';draw()};
$('command').onsubmit=e=>{e.preventDefault();natural($('nl').value);$('nl').value=''};

const partWords=[/屏|前盖|oled/i,/中框|钛|铝筋/,/喇叭|听筒|扬声器/,/摄像|相机|三摄|模组镜头/,/马达|触觉|taptic/i,/主板|逻辑板|芯片|a17/i,/电池/,/磁环|线圈|magsafe|石墨/i,/后盖|背板|背盖/];
function natural(text){
 let t=String(text).trim(),num=(re,fallback)=>{let m=t.match(re);return m?+m[1]:fallback},n=num(/(-?\d+(?:\.\d+)?)(?:\s*)(?:度|°|毫米|mm|%)/i,15);
 let msg='',part=ids[partWords.findIndex(re=>re.test(t))],relative=/再|继续|增加|减少|多|少/.test(t),sign=/减少|少|向左|左转|往左|向下|向后|装回|推入|收回/.test(t)?-1:1;
 stop();
 if(/恢复默认|重置|复位/.test(t)){reset();msg='已恢复初始装配视角'}
 else if(/按顺序|展开|爆炸|拆解|全展/.test(t)&&!/(拉出|抽出)/.test(t)){
 let old=s.explode,amount=num(/(\d+(?:\.\d+)?)\s*%/,100);view('stack');mode('explode');spread(relative?old+sign*amount:amount);
 if(part)s.selected=part;
 msg='九层展开 '+s.explode+'%'+(part?' · 已定位'+names[ids.indexOf(part)]:'')
 }
 else if(/温度|均热|热场|热力|功耗|游戏|热扩散|满载|负载/.test(t)){
 const v=num(/(\d+(?:\.\d+)?)\s*(?:W|瓦)/i,/满载/.test(t)?12:s.power);
 field('heat');s.power=clamp(relative?s.power+sign*v:v,3,12);s.time=clamp(num(/(\d+)\s*(?:秒|s)/i,600),0,600);s.graphOn=!/无石墨|关闭石墨|去掉石墨/.test(t);s.pulse=/脉冲/.test(t);
 if(s.pulse){s.graphOn=true;s.graphite=.1}
 msg=(s.pulse?'9 W 脉冲':s.power+' W')+' · 背温 '+solve(sim,s).metrics.peak.toFixed(1)+' °C';s.tab=2
 }
 else if(/弯折|三点|跌落|冲击|应力/.test(t)){
 let bend=/弯折|三点/.test(t),drop=/跌落|冲击/.test(t);
 field(drop&&!bend?'drop':'bend');s.load=clamp(num(/(\d+(?:\.\d+)?)\s*(?:N|牛)/i,350),100,500);s.tab=2;
 msg=(bend?s.load+' N 弯折 '+solve(sim,s).metrics.vm.toFixed(1)+' MPa':'')+(drop?' · 1.5 m 跌落 '+sim.drop.vm_MPa.toFixed(1)+' MPa':'');
 if(bend&&drop)msg+=' · 点击「边角跌落」切换场'
 }
 else if(/潜望|棱镜|防抖|长焦|光轴|光路/.test(t)){
 field('optics');s.tab=2;s.ois=clamp(num(/(-?\d+(?:\.\d+)?)\s*(?:mm|毫米)/i,.15),-.3,.3);
 if(/演示|运行|微调/.test(t))start('optics');msg='四次全反射 · 传感器三轴补偿'
 }
 else if(/毫米波|波束|阵列|扫描|扫束|方向图|ghz/i.test(t)){
 field('rf');s.angle=clamp(num(/(-?\d+(?:\.\d+)?)\s*(?:度|°)/,s.angle),-60,60);s.tab=2;
 msg='28 GHz · 扫描 '+s.angle+'°'
 }
 else if(/剖|切面/.test(t)){
 if(/关|退出|取消/.test(t)){mode('orbit');msg='已关闭剖切'}else{
 mode('section');s.axis=t.toUpperCase().match(/[XYZ]/)?.[0]||s.axis;s.cut=clamp(num(/(-?\d+)\s*%/,0),-100,100);msg=s.axis+' 轴 · 实时剖切'}
 }
 else if(/骨架|avatar|线架/i.test(t)){s.avatar=!/关|隐藏|退出/.test(t);msg=s.avatar?'骨架已开启':'骨架已隐藏'}
 else if(/音量|操作键|操作按钮/.test(t)){press(/音量/.test(t)?/减|下|－|-/.test(t)?2:1:0);msg=$('toast').textContent}
 else if(part&&/拉出|抽出|拆下|取出|装回|推入|收回|拉开/.test(t)){
 mode('drag');let j=ids.indexOf(part),v=num(/(\d+(?:\.\d+)?)\s*(?:毫米|mm)/i,Math.abs(travel[j]));
 offset(part,(relative||sign<0?Math.abs(s.parts[part]):0)+sign*v);
 msg=names[j]+' · 额外位移 '+Math.abs(s.parts[part]).toFixed(1)+' mm'
 }
 else if(/旋转|转动|左转|右转|平移|移动|向左|向右|向下|向上|滚转|俯仰/.test(t)){
 let translate=/平移|移动|毫米|mm/i.test(t),axis=t.toLowerCase().match(/[xyz]/)?.[0]||(/滚转|前移|后移/.test(t)?'z':translate?/上|下/.test(t)?'y':'x':/俯仰|上|下/.test(t)?'x':'y'),k=(translate?'':'r')+axis;
 if(s.mode==='orbit'&&!translate&&!/整机/.test(t)){let key={x:'pitch',y:'yaw',z:'roll'}[axis];s[key]+=sign*n;msg='视角 '+axis.toUpperCase()+' '+s[key].toFixed(1)+'°'}
 else {mode('pose');s.pose[k]=clamp(s.pose[k]+sign*n,translate?-80:-180,translate?80:180);msg='整机 '+k.toUpperCase()+' '+s.pose[k].toFixed(1)+(translate?' mm':'°')}
 }
 else if(/合拢|装回|收起|闭合/.test(t)){view('closed');msg='已完成装配'}
 else if(part){choose(part);msg='已定位'+names[ids.indexOf(part)]}
 else if(/前面|正面|背面/.test(t)){view(t.includes('背')?'rear':'front');msg='已切换视角'}
 else if(/暂停|停止/.test(t))msg='已暂停';
 else {toast('未识别指令 · 可试「展开 65%」「三点弯折 350 N」');return {ok:false,text:t}}
 draw();toast(msg);return {ok:true,message:msg,state:live()}
}
function apply(cmd){
 if(typeof cmd==='string')return natural(cmd);
 for(let [k,v] of Object.entries(cmd||{})){
 if(k==='mode')mode(v);else if(k==='field')field(v);else if(k==='part'||k==='selected')choose(v);
 else if(k==='pose')for(let [axis,value] of Object.entries(v)){if(Object.hasOwn(s.pose,axis))s.pose[axis]=clamp(+value,axis.length===1?-80:-180,axis.length===1?80:180)}
 else if(k==='parts')for(let [id,value] of Object.entries(v))offset(id,Math.abs(value));
 else if(k==='axis'&&['X','Y','Z'].includes(v))s.axis=v;
 else if(['section','avatar','proxy','closed','graphOn','isolate','reverse'].includes(k))s[k]=!!v;
 else if(k==='tab')s.tab=clamp(Math.round(+v),0,3);
 else {let c=controls.find(c=>c.name===k);if(c&&Number.isFinite(+v))change(k,clamp(+v,+c.input.min,+c.input.max))}
 }
 draw();return live()
}
function live(){
 const m=D.metrics,q=D.drop;
 const bend={load_N:s.load,vm:m.vm,sf:m.sf,k:m.k,shear:m.shear,glass:m.glass,disp_mm:s.load/m.k};
 const drop={load_N:q.load_N,vm:q.vm_MPa,sf:q.sf,k:q.stiffness_Nmm,shear:q.shear_MPa,glass:q.glass_MPa,disp_mm:q.disp_mm};
 const mechanicalCase=s.field==='drop'?'drop':'bend';
 const metrics={...m,...(mechanicalCase==='drop'?drop:bend),mechanicalCase,bend,drop};
 return structuredClone({...s,metrics,playing:play,webgl2:engine.renderer.capabilities.isWebGL2})
}
const canvas=$('scene'),pointers=new Map();
let drag=null,pinch=null;
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===2){let [a,b]=pointers.values();pinch={z:s.zoom,d:Math.hypot(a[0]-b[0],a[1]-b[1])};drag=null;return}
 let hit=engine.hit(e.clientX,e.clientY);
 if(hit&&hit.key>=0){press(hit.key);return}
 if(s.field==='optics'||s.mode==='drag'||s.mode==='pose')stop();
 drag={x:e.clientX,y:e.clientY,id:hit?.id,origin:structuredClone(s),axis:engine.axisScale(),button:e.button,shift:e.shiftKey,moved:false}
};
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pinch&&pointers.size===2){let [a,b]=pointers.values();s.zoom=clamp(pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/Math.max(1,pinch.d),.35,7);queue();return}
 if(!drag)return;
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,{origin:o,axis:a,id}=drag;
 if(!drag.moved&&Math.hypot(dx,dy)<3)return;drag.moved=true;
 if(s.field==='optics'&&id==='camera'){
 s.ois=clamp(o.ois-dy*.004,-.3,.3);s.oisZ=clamp(o.oisZ+dx*.004,-.3,.3);s.focus=clamp(o.focus+(dx-dy)*.001,-.15,.15)
 }else if(s.mode==='drag'&&id&&id!=='frame'){
 let dir=id==='display'?-1:1;
 let delta=Math.hypot(a.x,a.y)>.4?(dx*a.x+dy*a.y)/(a.x*a.x+a.y*a.y):(dx-dy)/a.ppu;
 s.parts={...o.parts};offset(id,Math.abs(o.parts[id])+delta*dir)
 }else if(s.mode==='pose'){
 if(drag.shift){s.pose.z=clamp(o.pose.z-dy*.25,-80,80);s.pose.rz=clamp(o.pose.rz+dx*.48,-180,180)}
 else if(drag.button===2||e.altKey){s.pose.ry=clamp(o.pose.ry+dx*.48,-180,180);s.pose.rx=clamp(o.pose.rx+dy*.48,-180,180)}
 else {s.pose.x=clamp(o.pose.x+dx/a.ppu,-80,80);s.pose.y=clamp(o.pose.y-dy/a.ppu,-80,80)}
 }else if(drag.button===2||e.shiftKey){s.panX=o.panX+dx/a.ppu;s.panY=o.panY-dy/a.ppu}
 else{s.yaw=o.yaw+dx*.46;s.pitch=o.pitch+dy*.46}
 queue()
};
canvas.onpointerup=canvas.onpointercancel=e=>{
 pointers.delete(e.pointerId);if(pointers.size<2)pinch=null;
 if(drag&&!drag.moved&&s.field==='none'&&!s.isolate){s.selected=drag.id||'';queue()}
 drag=null
};
canvas.addEventListener('wheel',e=>{e.preventDefault();s.zoom=clamp(s.zoom*Math.exp(-e.deltaY*.0012),.35,7);queue()},{passive:false});
addEventListener('resize',queue);addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
draw();$('status').hidden=true;
window.CANTUS_ENG={execNaturalLanguage:natural,applyControlSignal:apply,getLiveState:live,setMode:m=>{stop();mode(m);draw();return live()},pickPoint:engine.pickPoint};
