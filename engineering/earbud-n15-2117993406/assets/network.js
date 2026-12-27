/* N15 coupled network: all drive voltages, controllers and section constants
 * are loaded from the independently rerun bundle. RMS bulk acoustic pressure. */
(function(){
'use strict';
const pi=Math.PI,abs=z=>Math.hypot(z[0],z[1]),db=x=>20*Math.log10(Math.max(x,1e-16)),angle=x=>Math.atan2(x[1],x[0])*180/pi;
function mul(a,b){return [a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1]]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function by(z,s){return [z[0]*s,z[1]*s]}
function inv(z){let h=z[0]*z[0]+z[1]*z[1];return [z[0]/h,-z[1]/h]}
function div(a,b){return mul(a,inv(b))}
const one=[1,0];
window.solveN15=function(b,params={}){
 const r={...b},e=b.cases.ear,v=b.cases.cavity,air=b.cases.environment,m=b.cases.membrane,mo=b.cases.motor,a=b.cases.audio,s=b.cases.shell;
 const p={...b.cases.designed,...params}, {V,d,k,t,leak,fb}=p;
 const {rho,c,viscosity,p0}=air,BL=b.Bl,Sd=pi*(m.piston_mm/2000)**2;
 const [l1,l2,l3,l4,l5]=e.L,[c1,c2,c3,c4,c5]=e.C,[r2,r4]=e.R;
 const passiveFloor=10**(-a.passive_floor_dB/20);
 function response(f){
    let w=2*pi*f;
    const neck=(dia,len,R)=>{let g=dia*.001;return [R+128*viscosity*len*.001/(pi*g**4),w*rho*(len*.001+v.port_end_correction*g)/(pi*g*g/4)]};
    const z2=[r2,w*l2-1/(w*c2)],z4=[r4,w*l4-1/(w*c4)],z5=[0,w*l5-1/(w*c5)];
    const zb=inv(add(add([0,w*c3],inv(z4)),inv(z5))),zz=add([0,w*l3],zb);
    const za=inv(add(add([0,w*c1],inv(z2)),inv(zz))),ze=add([0,w*l1],za);
    const ta=div(mul(div(za,ze),div(zb,zz)),mul([0,w*c5],z5));
    const zt=inv(add(inv(ze),by(inv([v.leak_R,w*v.leak_M]),leak)));
    const hz=neck(v.nozzle_mm,v.nozzle_len_mm,v.nozzle_R);
    const pf=neck(v.front_vent_mm,t,v.front_R),pr=neck(d,t,v.rear_R*(b.cases.designed.d/d)**2);
    const zf=inv(add(add([0,w*v.front_cc*1e-6/(rho*c*c)],inv(pf)),inv(add(hz,zt))));
    const zr=inv(add([0,w*V*1e-6/(rho*c*c)],inv(pr)));
    const zm=add([m.resistance,w*m.mass_kg-k/w],by(add(zr,zf),Sd*Sd)),zc=[mo.R,w*mo.L];
    const z=add(zm,by(inv(zc),BL**2)),speed=by(inv(mul(zc,z)),BL),F=by(mul(speed,zf),Sd);
    const sh=mul(div(zt,add(hz,zt)),ta),H=mul(F,sh);
    return {z,speed,zc,F,B:by(mul(speed,zr),-Sd),H,Hforce:by(div(mul(zf,sh),z),Sd)};
 }
 let ref=db(abs(response(100).H))-3,lo=.01,hi=100;
 for(let n=0;n<24;n++){let m=(lo+hi)/2;if(db(abs(response(m).H))<ref)lo=m;else hi=m}
 r.cutoff=hi;
 for(const name of ['raw','spl','pressure','rear','phase','gain','anc','passive','excursion_um','H','L','residual','frontComplex','rearComplex','thd','crossings'])r[name]=[];
 r.peak=-Infinity;r.pm=null;
 for(let i=0;i<b.f.length;i++){
   let f=b.f[i],w=2*pi*f,H=response(f),Vact=b.V[i],amp=Vact/p0;
   const L=by(mul(H.H,b.FB[i]),fb),P=add([passiveFloor,0],by(inv([1,f/(a.passive_seal_Hz*(1+4*leak))]),1-passiveFloor)),u=div(mul(H.H,b.FF[i]),P);
   const R=div(add(one,by(u,-1)),add(one,L)),noise=a.ff_noise*abs(div(u,add(one,L)));
   let ph=angle(L);if(i){while(ph-r.phase[i-1]>180)ph-=360;while(ph-r.phase[i-1]<-180)ph+=360}
   r.H.push(H.H);r.L.push(L);r.residual.push(R);r.frontComplex.push(H.F);r.rearComplex.push(H.B);
   r.raw.push(db(abs(H.H)*a.V_rms/p0));r.spl.push(db(abs(H.H)*amp));r.pressure.push(db(abs(H.F)*amp));r.rear.push(db(abs(H.B)*amp));
   r.anc.push(-db(Math.hypot(abs(R),noise)));r.gain.push(db(abs(L)));r.phase.push(ph);r.passive.push(-db(abs(P)));
   r.excursion_um.push(1e6*abs(H.speed)*Vact/w);
   const q=m.nonlinear,X=mul(H.speed,[0,-Vact/w]),Xsq=mul(X,X),I=by(div(add(one,by(H.speed,-BL)),H.zc),Vact),
     k2=k*q.suspension_quadratic/q.Xref_m,k3=k*q.suspension_cubic/q.Xref_m**2,second=response(2*f),third=response(3*f),
     F2=by(Xsq,-k2/Math.SQRT2),X2=div(F2,mul(second.z,[0,2*w])),
     F3=add(add(by(mul(Xsq,X),-k3/2),by(mul(X,X2),-Math.SQRT2*k2)),by(mul(Xsq,add(I,by(div(H.speed,third.zc),-BL*Vact))),-BL*q.Bl_drop/(2*q.Xref_m**2)));
   r.thd.push(100*Math.hypot(abs(mul(second.Hforce,F2)),abs(mul(third.Hforce,F3)))/(abs(H.H)*Vact));
   if(f>=a.anc_Hz[0]&&f<=a.anc_Hz[1]&&r.anc[i]>r.peak){r.peak=r.anc[i];r.peak_Hz=f}
   if(i&&r.gain[i-1]>=0&&r.gain[i]<0){let u=r.gain[i-1]/(r.gain[i-1]-r.gain[i]),pm=180+r.phase[i-1]+u*(ph-r.phase[i-1]);r.crossings.push([b.f[i-1]+u*(f-b.f[i-1]),pm]);r.pm=r.pm===null?pm:Math.min(pm,r.pm)}
 }
 if(b.thickness){
    let A=b.thickness,j=0;while(j<A.length-2&&t>A[j+1].t)j++;
    let alpha=Math.max(0,Math.min(1,(t-A[j].t)/(A[j+1].t-A[j].t)));
    function interp(key){return (1-alpha)*A[j][key]+alpha*A[j+1][key]}
    r.sf_side=s.yield_MPa/interp('side');r.sf=s.yield_MPa/interp('pinch');r.sf_drop=s.yield_MPa/interp('drop');
    r.stress=[b.stress[0],Array.from(A[j].stress,(z,i)=>z*(1-alpha)+A[j+1].stress[i]*alpha)];
 }
 return r;
};
})();