import * as T from '../vendor/three.module.js?v=1.1.0';
// NVIDIA symbol contours adapted from Simple Icons (NVIDIA), extruded as four separate paths.
export function logo(parent,x,y,z,width,withName=false){
 const green=new T.MeshStandardMaterial({name:'Badge • green enamel',color:0x9af113,metalness:.16,roughness:.32,emissive:0x8feb0c,emissiveIntensity:.48});
 const ink=new T.MeshStandardMaterial({name:'Badge • black enamel',color:0x17161a,metalness:.23,roughness:.42});
 let scale=width/(withName?79.5:24);
 function add(s,m,name){
 const g=new T.ExtrudeGeometry(s,{depth:.29/scale,bevelEnabled:false,curveSegments:10});
 g.scale(scale,scale,scale);g.rotateX(-Math.PI/2);
 const a=new T.Mesh(g,m);a.name=name;a.position.set(x-width/2,y,z);parent.add(a)}
 function draw(commands,hole=false){
 const sh=hole?new T.Path():new T.Shape();
 commands.forEach((v,i)=>{if(!i)sh.moveTo(v[0],12-v[1]);else if(v.length===2)sh.lineTo(v[0],12-v[1]);else sh.bezierCurveTo(v[0],12-v[1],v[2],12-v[3],v[4],12-v[5])});sh.closePath();return sh}
 const eye=[
 [[8.948,8.798],[8.948,7.366],[13,7.03,15.86,10.72,15.86,10.72],[15.86,10.72,13.10,14.58,10.12,14.58],[9.73,14.58,9.34,14.52,8.95,14.39],[8.95,10.04],[10.48,10.23,10.79,10.9,11.7,12.43],[13.74,10.72],[13.74,10.72,12.25,8.76,9.74,8.76]],
 [[8.948,4.063],[8.948,6.2],[14.62,5.85,18.38,10.64,18.38,10.64],[18.38,10.64,14.3,15.61,10.05,15.61],[8.95,15.51],[8.95,16.84],[12.9,17.3,16.5,15,19.46,12.49],[20.1,13,21.80,13.82,22.19,14.14],[19.56,16.35,13.42,18.13,9.93,18.13],[8.95,18.07],[8.95,19.94],[24,19.94],[24,4.063]],
 [[8.948,14.39],[8.948,15.52],[5.29,14.87,4.27,11.06,4.27,11.06],[4.27,11.06,6.03,9.11,8.948,8.80],[8.948,10.04],[7.41,9.85,6.21,11.28,6.21,11.28],[6.21,11.28,6.9,13.69,8.948,14.39]],
 [[2.456,10.9],[2.456,10.9,4.62,7.7,8.948,7.367],[8.948,6.201],[4.15,6.59,0,10.65,0,10.65],[0,10.65,2.35,17.46,8.948,18.07],[8.948,16.84],[4.10,16.24,2.456,10.9,2.456,10.9]]];
 for(let p of eye)add(draw(p),green,'NVIDIA • eye');
 if(!withName)return;
 const chars=[
 [[[28,17],[28,7],[31.8,7],[36.5,13.1],[36.5,7],[39.4,7],[39.4,17],[35.8,17],[30.9,10.8],[30.9,17]]],
 [[[40.15,7],[43.72,7],[46.5,14.25],[49.32,7],[52.76,7],[48.43,17],[44.5,17]]],
 [[[53.52,7],[56.78,7],[56.78,17],[53.52,17]]],
 [[[58.43,7],[63.55,7],[70.68,7,70.68,17,63.55,17],[58.43,17]],[[61.55,9.2],[63,9.2],[66.9,9.2,66.9,14.8,63,14.8],[61.55,14.8]]],
 [[[70.28,7],[73.5,7],[73.5,17],[70.28,17]]],
 [[[74.3,17],[78.9,7],[82.87,7],[87.4,17],[84,17],[83.3,15.22],[78.26,15.22],[77.5,17]],[[79.07,13.12],[80.75,9.4],[82.35,13.12]]]
 ];
 for(const [p,hole] of chars){
  const squash=p=>p.map(q=>q.map((v,i)=>i%2===0?28+(v-28)*.865:v));
  const s=draw(squash(p));if(hole)s.holes.push(draw(squash(hole),true));add(s,ink,'NVIDIA • lettering')
 }
}
