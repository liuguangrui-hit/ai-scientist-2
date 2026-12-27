import {K} from './kit.js';
export function graphics(open){
 return (c,w,h)=>{
 c.scale(w/600,h/1292);
 function fill(s){c.fillStyle=s}
 function round(x,y,w,h,r,s){fill(s);c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function ball(x,y,r,s){fill(s);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function type(t,x,y,size,weight=600,color='white'){fill(color);c.font=weight+' '+size+'px Arial';c.textAlign='center';c.fillText(t,x,y)}
 function ln(pts,s='white',d=3){c.beginPath();for(let p of pts)c.lineTo(...p);c.strokeStyle=s;c.lineWidth=d;c.stroke()}
 const sky=c.createLinearGradient(0,0,0,910);
 ['#192d53','#373f70','#675587','#cc8590'].forEach((s,i)=>sky.addColorStop(i/3,s));
 fill(sky);c.fillRect(0,0,600,1292);
 ball(192,758,73,'#eec68a');
 function hill(points,color){fill(color);c.beginPath();c.moveTo(-8,points[0]);for(let i=1;i<points.length;i+=6)c.bezierCurveTo(...points.slice(i,i+6));c.lineTo(610,1300);c.lineTo(-8,1300);c.fill()}
 hill([762,110,694,225,671,369,799,457,878,524,872,610,805],'#3c3765');
 hill([969,138,899,259,909,382,991,465,1046,535,1045,610,998],'#22233f');
 fill('#ffffff0d');c.beginPath();c.moveTo(172,0);c.lineTo(277,0);c.lineTo(0,826);c.lineTo(0,549);c.fill();
 round(232,1267,136,6,3,'white');
 for(let j=0;j<4;j++)round(454+j*8,53-j*5,5,6+j*5,1,'white');
 for(let j=0;j<3;j++){c.beginPath();c.arc(514,59,4+j*7,3.86,5.56);c.lineWidth=4;c.strokeStyle='white';c.stroke()}
 round(539,41,34,16,6,'white');round(541,43,30,12,4,'#2c3450');round(543,45,23,8,3,'white');round(574,46,3,7,2,'white');
 if(!open){
 type('Wednesday 21 October',300,175,23);
 c.lineWidth=5;c.beginPath();c.arc(300,100,9,Math.PI,Math.PI*2);c.stroke();round(286,100,28,22,4,'white');
 type('9:41',300,379,161,700);
 for(let j=0;j<3;j++){
 let x=164+j*136;ball(x,530,38,'#ffffff24');c.beginPath();c.arc(x,530,30,-1.57,-1.57+[5.65,3.72,1.83][j]);c.lineWidth=4;c.stroke();type(['82','21°','6'][j],x,536,13)}
 for(let x of [82,518])ball(x,1202,40,'#171931a8');
 ln([[69,1185],[94,1185],[89,1196],[89,1220],[75,1220],[75,1196],[69,1185]]);
 ln([[500,1215],[500,1192],[509,1192],[513,1187],[524,1187],[527,1192],[536,1192],[536,1215],[500,1215]]);
 ball(518,1203,9,'white');ball(518,1203,6,'#22233f');
 }else{
 type('9:41',98,56,24);const colors=['#e45236','#f6b532','#ef5332','#dc93b5','#64a3e7','#d54536','#fa6b6b','#ada0de','#fba737','#de4b31','#ffac42','#f9b242','#54c670','#f65e58','#e04635','#4a96f7','#a6a2df','#58b897','#74c19d','#71aedf','#4dc257','#5aaff5','#e6553e','#ffa744'];
 round(20,1110,560,156,40,'#ffffff29');
 for(let i=0;i<24;i++){
 const x=99+i%4*134,y=i>=20?1187:194+Math.floor(i/4)*169;
 round(x-48,y-48,96,96,21,colors[i]);type(['■','■','▲','▲','■','▲','＋','●','■','▲','■','▲','▲','●','●','■','▲','●','▲','●','■','▲','■','●'][i],x,y+12,36);
 if(i<20)round(x-32,y+61,64,3,1,'#ffffff90')
 }}
 }}

export function logo(rear){const {paint}=K;paint(rear,'Metal inlay',13.7,16,0,0,0,4.13,512,(c,w,h)=>{
 c.scale(w/100,h/120);let l=c.createLinearGradient(0,35,90,80);['#827f7d','#cfc9c4','#898586'].forEach((m,i)=>l.addColorStop(i/2,m));c.fillStyle=l;
 for(let path of ['M52 30 C51 16 61 5 76 3 C76 17 66 29 52 30Z','M50 37 C62 35 77 22 93 42 C72 56 79 75 97 82 C90 100 81 117 69 115 C50 108 49 109 33 115 C18 117 -4 76 5 51 C15 26 34 29 50 37Z']){let q=new Path2D(path);c.fill(q);c.lineWidth=1.3;c.strokeStyle='#746d6a';c.stroke(q)}
 },true);
 }