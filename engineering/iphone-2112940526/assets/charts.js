import {clamp,mix} from './fields.js';
const $=id=>document.getElementById(id),fmt=(v,n=1)=>Number(v).toFixed(n);
function stats(id,rows){$(id).innerHTML=Array.from(rows,([label,value,status])=>'<div><span>'+label+'</span><b class="'+(status||'')+'">'+value+'</b></div>').join('')}
function drawPlot(x,y,curves,xTitle,yTitle,locator=0){
 const c=$('chart'),ctx=c.getContext('2d'),x0=68,x1=c.width-25,y0=54,y1=c.height-43;
 c.hidden=false;ctx.clearRect(0,0,c.width,c.height);ctx.font='19px system-ui';ctx.fillStyle='#a5bfba';
 let X=v=>mix(x0,x1,clamp((v-x[0])/(x.at(-1)-x[0]))),Y=v=>mix(y1,y0,clamp((v-y[0])/(y[1]-y[0])));
 ctx.textAlign='left';ctx.fillText(yTitle,15,30);ctx.textAlign='right';ctx.fillText(xTitle,x1,c.height-10);
 function stroke(points,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([a,b])=>ctx.lineTo(a,b));ctx.stroke()}
 for(let j=0;j<=3;j++){
 let k=mix(y[0],y[1],j/3);stroke([[x0,Y(k)],[x1,Y(k)]],'#263d42',1.6);ctx.fillText(fmt(k,0),x0-10,Y(k)+6)
 }
 ctx.textAlign='center';
 for(let j=0;j<=3;j++){let k=mix(x[0],x.at(-1),j/4);ctx.fillText(fmt(k,0),X(k),c.height-12)}
 let legend=185;
 curves.forEach(([vals,name,color])=>{
 stroke(Array.from(vals,(v,i)=>[X(x[i]),Y(v)]),color,4);
 ctx.textAlign='left';ctx.fillStyle=color;ctx.fillText(name,legend,30);legend+=ctx.measureText(name).width+28
 });
 stroke([[X(locator),y0],[X(locator),y1]],'#e5e7e9',2)
}
export function updateCharts(s,d,sim){
 const {heat,metrics:m,beam,drop,bend}=d,good=a=>a?'ok':'bad',f=s.field==='drop';
 $('weight').textContent=fmt(m.mass,2)+' g';$('temp').textContent=fmt(m.peak)+' °C';$('temp').className=good(m.peak<=44);
 $('sfTitle').firstChild.nodeValue=f?'跌落 SF ':'弯折 SF ';$('sf').textContent=fmt(f?drop.sf:m.sf,2);$('sf').className=good((f?drop.sf:m.sf)>=1.8);
 stats('metrics',[['总质量',fmt(m.mass,2)+' g'],['三点弯曲刚度',fmt(m.k)+' N/mm'],[s.load+' N 安全系数',fmt(m.sf,2),good(m.sf>=1.8)],['600 s 背温升',fmt(m.rise)+' K',good(m.end<=44)],['峰值增益',fmt(m.gain,2)+' dBi'],['电池与石墨层间隙',fmt(4.95-s.battery,2)+' mm']]);
 let rows=[],note='',title='工况读数';$('chart').hidden=true;
 if(s.field==='heat'){
 title='背面峰温 · '+fmt(s.time,0)+' s';
 rows=[['贴手面峰温',fmt(m.peak,2)+' °C',good(m.peak<=44)],['600 s 峰温',fmt(m.end,2)+' °C',good(m.end<=44)],['环境温度',fmt(heat.a)+' °C']];
 rows.push(['600 s 无膜减当前',fmt(heat.bare-heat.end,2)+' K']);
 let curves=[[heat.curve,s.pulse?'9 → 6 W':s.graphOn?'含石墨':'无石墨','#53e4c3']];if(s.graphOn)curves.push([heat.base,'无石墨','#ffb572']);
 drawPlot(heat.clock,[heat.a,Math.max(44,Math.ceil(Math.max(...heat.curve,...heat.base)))],curves,'时间 / s','温度 / °C',s.time);
 note=(s.pulse?'前 60 s 为 9 W，其后持续 6 W。':'以 6 W 瞬态有限体积结果线性缩放温升，膜厚及时间用相邻工况插值。')+' 44 °C 为本项目设计门槛。'+(s.section&&s.time===600?'圆点为芯片附近纵剖的有限体积单元中心温度。':'')
 }else if(s.field==='rf'){
 title='28 GHz · 1 × 4';
 rows=[['扫描角',s.angle+'°'],['相邻相差',fmt(-180*Math.sin(s.angle*Math.PI/180))+'°'],['峰值增益',fmt(beam.gain,2)+' dBi'],['主瓣方向',fmt(beam.effective)+'°'],['半波间距',fmt(sim.rf.pitch_mm,2)+' mm']];
 drawPlot(beam.theta,[Math.floor(beam.gain-30),Math.ceil(beam.gain)],[[beam.dbi,'主截面','#57e5cc']],'角度 / °','增益 / dBi',s.angle);
 note='阵列沿 +Y，侧窗外法向 −X。三维半径按归一化场幅绘制，主截面取自扫角数据，角度间按相位重算并插值归一化因子，离面按方向余弦加权。未计入手握和壳体耦合。'
 }else if(s.field==='optics'){
 title='四次全内反射 · 5× 概念方案';
 rows=[['临界角',fmt(sim.optics.critical_deg,2)+'°'],...Array.from(sim.optics.angles_deg,(v,i)=>['入射角 '+(i+1),fmt(v,2)+'°',good(v>sim.optics.critical_deg)]),['传感器 Y / Z',fmt(s.ois,2)+' / '+fmt(s.oisZ,2)+' mm'],['调焦 X',fmt(s.focus,2)+' mm']];
 const o=sim.optics.ois,t=Array.from(o.times_s,v=>v*1000),p=o.peak_mm*1.12;
 rows.push(['未补偿峰值',fmt(o.peak_mm,3)+' mm'],['延迟补偿残差峰值',fmt(o.residual_peak_mm,3)+' mm']);
 drawPlot(t,[-p,p],[[o.shake_mm,'像移','#ffb572'],[o.correction_mm,'补偿','#73d9cc'],[o.residual_mm,'残差','#79b1ff']],'时间 / ms','位移 / mm',s.oisTime*1000);
 note='拖动光路末端的传感器微调位移，回放按时序数据慢放单轴补偿，其他轴支持手动调节。几何追迹验证反射条件，倍率和控制带宽未作实测。'
 }else if(f||s.field==='bend'){
 const q=f?drop:bend,r=f?1:s.load/350;
 title=f?'1.5 m · 等效角冲击':'三点弯折 · '+s.load+' N';
 rows=[['载荷',fmt(q.load_N*r)+' N'],['von Mises 峰值',fmt(f?q.vm_MPa:m.vm)+' MPa'],['安全系数',fmt(f?q.sf:m.sf,2),good((f?q.sf:m.sf)>=1.8)],['位移',fmt(f?q.disp_mm:s.load/m.k,3)+' mm'],['界面剪应力',fmt(f?q.shear_MPa:m.shear)+' MPa'],['玻璃拉应力',fmt(f?q.glass_MPa:m.glass)+' MPa']];
 note=f?'标称几何。等效冲击为静力近似，未模拟裂纹或触地回弹。':'安全系数目标 ≥ 1.8。峰值按厚度矩阵和载荷缩放，场形沿用标称网格。非标称尺寸按粗网格趋势校正。';
 if(s.section)note+=' 点云为金属有限元单元中心应力。';if(!f){let x=[100,200,300,350,400,500];drawPlot(x,[0,Math.ceil(500*m.vm/s.load)],[[Array.from(x,v=>v*m.vm/s.load),'弹性响应','#5fdac8']],'载荷 / N','应力 / MPa',s.load)}
 }else{
 rows=[['三点弯折 SF',fmt(m.sf,2),good(m.sf>=1.8)],['1.5 m 跌落 SF',fmt(drop.sf,2),good(drop.sf>=1.8)],['600 s 背温',fmt(m.end)+' °C',good(m.end<=44)],['28 GHz 增益',fmt(m.gain,2)+' dBi']];
 note='选择物理场叠加真实求解数据。红色表示未达到对应设计门槛。'
 }
 $('physHeadline').textContent=title;stats('simStats',rows);$('simNote').textContent=note
}
export function processView(path,s){
 const c=$('process'),p=c.getContext('2d'),step=s.progress/100;p.clearRect(0,0,c.width,c.height);
 p.save();p.translate(c.width/2,c.height/2);p.rotate(Math.PI/2);p.scale(3,-3);
 function outline(w,h,r,color){p.strokeStyle=color;p.lineWidth=.48;p.beginPath();p.roundRect(-w/2,-h/2,w,h,r);p.stroke()}
 outline(70.6,146.6,11,'#87959f');outline(66.6,142.6,9,'#6c7f86');
 let n=Math.floor(step*path.length);
 if(s.tool==='path'){
 p.strokeStyle='#51e2bb';p.lineWidth=.6;p.beginPath();
 for(let i=0;i<n;i++){let [x,y,z]=path[i];if(z>3.325)p.moveTo(x,y);else p.lineTo(x,y)}
 p.stroke();if(n>0){p.fillStyle='#ffce60';p.beginPath();p.arc(path[n-1][0],path[n-1][1],1.2,0,Math.PI*2);p.fill()}
 }else{
 for(let i=0;i<Math.ceil(step*32);i++){p.translate(-.09,.09);outline(70.6,146.6,11,'#2abda699');outline(66.6,142.6,9,'#2abda699')}
 }
 p.restore();$('mfgNote').textContent=s.tool==='path'?'中框加工程序投影 · '+n+' / '+path.length+' 节点。上机前须复核刀具、装夹与坐标。':'教学壳体层纹示意 · 按厚度显示成形进度。以实际切片文件为准。'
}