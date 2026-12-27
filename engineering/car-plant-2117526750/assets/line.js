// C4 line. Exact event calendar, finite buffers with blocking after service.
(function(G){
function runShift(o={}){
 const p={...runShift.defaults,...o}, {fleet,buffer,target,spot,speed,fault,seconds:T}=p;
 const n=4,names=p.stations,cycles=p.cycle_at_reference_s["map"]((v,i)=>v+p.convey_m*(1/speed-1/p.reference_speed_ms)+(i===1?10*(spot-5):0));
 const returnTime=p.agv_m/p.agv_ms+p.load_unload_s+p.intersection_s;
 const queue=Array.from({length:n},()=>[]),machines=Array(n).fill(null),busy=Array(n).fill(0),out=[],jobs=[],trips=[];
 let available=fleet,supply=0,pending=null,blocked=0,time=0,queueMax=0,serial=0,waitLog=[],stall=0,arrivalBusy=0;
 let evt=[];
 function schedule(t,fn){let k=evt.length;while(k&&evt[k-1].t>t)k--;evt.splice(k,0,{t,fn})}
 function start(i,job){
   let duration=cycles[i]+(p.batch_every[i]>0&&job.id%p.batch_every[i]===0?p.batch_delay_s[i]:0),end=time+duration,a=p.failure_start_s,b=a+p.failure_duration_s;
   if(i+1===fault&&end>a&&time<b)end= Math.max(time,a)+duration-Math.max(0,a-time)+(b-Math.max(time,a));
   machines[i]=job; jobs.push({i,s:time,e:end,d:cycles[i]});
   schedule(end,()=>{job.done=true});
 }
 function settle(){
   let change=true;
   while(change){
     change=false;
     for(let i=n-1;i>=0;i--){
       let j=machines[i];
       if(j&&j.done&&(i===n-1||queue[i+1].length<buffer)){
         if(i===n-1)out.push(time); else queue[i+1].push({id:j.id,entry:time});
         machines[i]=null;change=true;
       }
       if(!machines[i]&&queue[i].length){
         let item=queue[i][0];
         if(i===1){
          if(!available){if(pending===null)pending=time;continue}
          waitLog.push([time,pending===null?0:time-pending]);pending=null;
          available--;trips.push(time);schedule(time+returnTime,()=>{available++});
         }
         start(i,queue[i].shift());change=true;
       }
     }
     if(supply&&queue[0].length<buffer){supply--;queue[0].push({id:++serial,entry:time});change=true}
     queueMax=Math.max(queueMax,...queue["map"](q=>q.length));
   }
 }
 let snapshots=[];
 for(let t=0;t<T;t+=3600/target)schedule(t,()=>{supply++});
 for(let t=60;t<=T;t+=60)schedule(t,()=>{snapshots.push([time/60,...queue["map"](q=>q.length),fleet-available,supply])});
 while(evt.length&&evt[0].t<=T){time=evt[0].t;do{evt.shift().fn()}while(evt.length&&Math.abs(evt[0].t-time)<1e-8);settle()}
 const r=x=>Math.round(1000*x)/1000;
 function stats(s,e){
   let H=e-s,done=out.filter(t=>t>s&&t<=e).length,busy=Array(n).fill(0);
   for(const j of jobs){
     const dur=Math.max(0,Math.min(j.e,e)-Math.max(j.s,s));
     if(!dur)continue;
     busy[j.i]+=dur;
     if(j.i===fault-1)busy[j.i]-=Math.max(0,Math.min(e,j.e,p.failure_start_s+p.failure_duration_s)-Math.max(s,j.s,p.failure_start_s))
   }
   let delays=waitLog.filter(([t])=>t>=s&&t<e)["map"](a=>a[1]);
   return {jph:r(done*3600/H),done,oee:r(100*done*Math.min(62,Math.max(...cycles))*(1-p.scrap_fraction)/H),util:busy["map"](t=>r(100*t/H)),wait:r(delays.reduce((a,b)=>a+b,0)/Math.max(delays.length,1)),max_wait:r(Math.max(0,...delays))};
 }
 const critical=[...cycles,returnTime/fleet]["map"]((c,i)=>c/(i===fault-1?1-p.failure_duration_s/T:1));
 let max=Math.max(...critical),bottleneck=[...names,'AGV 补料'][critical.indexOf(max)];
 return {...stats(0,T),fleet,buffer,target,spot,speed,fault,cycles:cycles["map"](r),bottleneck,balance:r(100*cycles.reduce((s,v)=>s+v,0)/(4*Math.max(...cycles))),queueMax,backlog:supply,series:Array.from({length:T/3600},(_,h)=>({hour:h+1,...stats(3600*h,3600*(h+1))})),queues:snapshots,waits:waitLog["map"](([t,w])=>[r(t),r(w)])}
}
runShift.defaults={"fleet":4,"buffer":3,"target":54,"spot":5,"speed":0.4,"fault":0,"seconds":28800,"stations":["冲压上料","C4 主焊","补焊","涂装前检"],"cycle_at_reference_s":[57,62,58,56],"convey_m":1.6,"reference_speed_ms":0.4,"agv_m":80,"agv_ms":1,"load_unload_s":70,"intersection_s":26,"replenish_per_unit":1,"agv_floor_m":[2.4,1.2,0.36],"loop":[[-14,-6],[14,-6],[14,6],[-14,6]],"crossing":[[8,-11],[8,11]],"truck_kg":610,"max_load_kg":1500,"branch_ms":1,"branch_interval_s":90,"reservation_radius_m":3,"stop_margin_m":4,"failure_start_s":11100,"failure_duration_s":1800,"scrap_fraction":0,"sweep_fleet":[2,3,4,5,6,7,8],"sweep_buffer":[1,2,3,4,6],"batch_every":[35,0,42,57],"batch_delay_s":[118,0,95,90]};
G.runShift=runShift;
if(typeof module!=='undefined')module.exports=runShift;
})(globalThis);
