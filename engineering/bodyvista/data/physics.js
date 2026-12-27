// BodyVista · two lumbar cuts • SI force & moments • cases.yaml parameters injected by build.py
const cfg={"subjects":{"target":"Humanetics HBM Connect 50M reference target, de Leva male fractions","height":175.3,"mass":77.3,"g":9.80665,"muscle_arm_m":0.055,"L5_offset_m":0.034,"lateral_load_m":0.18,"deLeva":{"head":0.0694,"thorax":0.1596,"abdomen":0.1633,"pelvis":0.1117,"arm":0.0271,"forearm":0.0162,"hand":0.0061,"thigh":0.1416,"shank":0.0433,"foot":0.0137},"com_H":{"abdomen":0.045,"thorax":0.16,"head":0.31,"shoulder":0.23},"abdomen_below_L4":0.15,"L4_tilt_deg":[8,0.76],"L5_tilt_deg":[20,0.65],"arm_COM_progress":[0.5772,0.4574],"elbow_fraction":0.55},"spring":{"n":2,"length_mm":480,"free_mm":430,"width_mm":40,"thick_mm":2.8,"E_MPa":123000,"strength_MPa":1470,"density_g_cm3":1.55,"limit_Nm":48,"model":"pure end couples, limiter required","short_free_mm":425}}, b=cfg.subjects, t=cfg.spring;
export function solve(s){
 const {sin,cos,hypot,max,min,PI}=Math, a=Number(s.angle)*PI/180, H=Number(s.height)*.01, M=Number(s.mass), g=b.g, R=Number(s.reach)*.01, p=b.com_H, m=b.deLeva;
 const dx=b.L5_offset_m*H/1.753*sin(a*.65), xs=H*p.shoulder*sin(a), cx=H*p.abdomen*sin(a), f=b.elbow_fraction, [ca,cf]=b.arm_COM_progress, w=b.abdomen_below_L4;
 const link=q=>xs+(R-xs)*q;
 const pairs=[[M*m.abdomen*(1-w),cx],[M*m.thorax,H*p.thorax*sin(a)],[M*m.head,H*p.head*sin(a)],[2*M*m.arm,link(f*ca)],[2*M*m.forearm,link(f+cf*(1-f))],[2*M*m.hand+Number(s.load),R]];
 const lateral=s.pose==='asym'?Number(s.load)*b.lateral_load_m*g:0;
 const torque=s.brace?min(t.limit_Nm,Number(s.stiffness)*a):0;
 const springStress=6000*torque/(t.n*t.width_mm*t.thick_mm**2), out={torque,springStress,sf:springStress?t.strength_MPa/springStress:null};
 for(const l of [4,5]){
   const [u,v]=b['L'+l+'_tilt_deg'], theta=(u+v*s.angle)*PI/180;
   if(l===5)pairs.push([M*m.abdomen*w,-dx/2]);
   let W=0,T=0;
   for(const [mass,x] of pairs){W+=mass*g; T+=mass*g*(x+(l===5?dx:0));}
   const F=hypot(max(0,T-torque),lateral)/b.muscle_arm_m;
   out['c'+l]=F+W*cos(theta);
   out['s'+l]=W*sin(theta);
   out['moment'+l]=T;
   out[l===4?'muscle':'muscle5']=F;
 }
 return out;
}

