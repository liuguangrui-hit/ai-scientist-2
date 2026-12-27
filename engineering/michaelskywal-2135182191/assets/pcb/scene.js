// Draws the two boards: solid boards with parts, bare boards and the routing drawing.
import { Program, buffer, vao, texture, target, multisample, freeTarget } from './gl.js';
import { PROJ, COLOR, LAMPS, NOISE } from './glsl.js';
import { mm, half, segments } from './pack.js';
import { Art } from './art.js';
import { simple } from './marks.js';

export const T = 1.6;                                   // board thickness, mm
const LIN = c => c['map'](v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });

/* ---------- solid board ---------- */
const FACE_VS = PROJ + `
layout(location=0) in vec3 a; layout(location=1) in vec3 n; uniform float z0,thick; out vec2 m; out vec3 P; flat out vec3 N;
void main(){ vec3 w=wpos(a.xy,z0+a.z*thick); m=a.xy; P=w; N=n; gl_Position=proj(w); }`;
// everything is lit in the space of the face that is looked at: z away from it, the lamps above it
const FACE_FS = COLOR + LAMPS + NOISE + `
uniform vec4 ceCut; uniform sampler2D ceMap; uniform float ceMix; in vec2 m; in vec3 P; flat in vec3 N; out vec4 o;
uniform sampler2D art,light,light2,tone,refl,lean; uniform float fil,seat,haze; uniform vec3 V,cLam,cCu,cPad,cSilk,cCore; uniform vec2 texSize,rres,rough; uniform float lit,side,kind,hasRefl,wide,wall,near; uniform vec3 blurs; uniform vec4 rim,glaze; uniform vec4 sold; uniform float dome,veil; uniform int lobes;
float cov(float v,float s){ return clamp((v-.5)*s+.5,0.,1.); }
vec3 D[7],G[7],H[7]; float A[7];      // lobes: way the surface looks, roughness, mirrored light, grazing part
void main(){
  if(dot(ceCut,vec4(P,1.))>0.)discard;
  vec3 col,q,base=vec3(0.),v=vec3(V.xy,V.z*side); vec4 L=vec4(1.,1.,1.,0.),r1=vec4(0.),r2=r1; float op=0.,k1=0.,k2=0.; for(int i=0;i<7;i++){ D[i]=vec3(0.,0.,1.); G[i]=H[i]=vec3(0.); A[i]=0.; }
  if(kind<.5){
    vec2 uv=m/vec2(80.,100.); vec4 a=texture(art,uv); L=mix(L,mix(texture(light,uv),texture(light2,uv),seat),lit); q=vec3(P.xy,0.);
    vec2 dx=dFdx(uv)*texSize, dy=dFdy(uv)*texSize; float tpp=sqrt(max(dot(dx,dx),dot(dy,dy))), s=max(1.,2.5/tpp);
    float cu=cov(a.r,s), sk, mott=vn(m*.55)+.5*vn(m*1.7+9.)-.75; op=cov(a.g,s); sk=cov(a.b,s)*(1.-op);
    vec2 tn=mix(vec2(1.),texture(tone,uv).rg*1.9922,lit); base=mix(mix(cLam,cCu,cu)*(1.+.10*mott)*tn.x,cSilk*tn.y,sk);
    if(hasRefl>0.){ vec2 c=gl_FragCoord.xy/rres; r1=(textureLod(refl,c,blurs.x)*blurs.z+textureLod(refl,c,blurs.y)*(1.-blurs.z))*lit; r2=textureLod(refl,c,.7)*lit; }     // what the board mirrors: soft for the mask, sharper for the pads; it also hides the lamps
    A[0]=rough.x*rough.x;
    if(lit<=0.) A[1]=rough.y*rough.y;      // bare board: flat pads
    else if(op>0.){ // solder: a low dome over every opening. sold = paint, mirror, roughness, height
      float l=log2(dome*texSize.x/80.); vec2 e=vec2(dome/80.,0.),h=vec2(dome/100.,0.),d=vec2(textureLod(art,uv+e.xy,l).g-textureLod(art,uv-e.xy,l).g,textureLod(art,uv-h.yx,l).g-textureLod(art,uv+h.yx,l).g)*sold.w/(2.*dome)-(texture(lean,uv).rg*2.-1.)*fil;
      D[1]=D[2]=normalize(vec3(-d*(1.-.75*near),1.)); A[1]=mix(sold.z*sold.z,.1,near); A[2]=.42;                  // like the shells: a wide lobe and a narrow one
    }
    // rounded edges of the copper: many slopes within one picture point, so two tilts of the edge
    float st=max(1.,tpp*.6); vec2 e=vec2(st/texSize.x,0.), h=vec2(st/texSize.y,0.), mmp=vec2(160.*st/texSize.x), d1=(texture(art,uv+e.xy).rg-texture(art,uv-e.xy).rg)/mmp, d2=(texture(art,uv-h.yx).rg-texture(art,uv+h.yx).rg)/mmp, e1=vec2(d1.x,d2.x), e2=vec2(d1.y,d2.y);
    k1=length(e1)*rim.x*(1.-op)*(1.-sk); k2=length(e2)*rim.y;
    if(k1>.01){ e1=-normalize(e1)*rim.z; D[3]=normalize(vec3(e1*.8,1.)); D[4]=normalize(vec3(e1*1.2,1.)); A[3]=A[4]=.07; }
    if(k2>.01){ e2=-normalize(e2)*rim.w; D[5]=normalize(vec3(e2*.8,1.)); D[6]=normalize(vec3(e2*1.2,1.)); A[5]=A[6]=.07; }
  } else { q=vec3(P.xy,side>0.?P.z:-1.6-P.z); D[0]=vec3(N.xy,0.); A[0]=.25; }
  for(int i=0;i<lobes;i++) if(A[i]>0.) G[i]=gloss(q,D[i],v,A[i],H[i]);           // one copy of the lamps for all lobes: compiles many times faster
  if(kind<.5){
    vec3 g=G[0]*mix(L.rgb,vec3(1.-r1.a),veil*(1.-near)); float up=L.a*L.a+amb, sh=dot(g,.04+.96*H[0]);
    vec3 rf=sh*(near>.5?clamp((length(V.xy)-.24)*4.9,.3,2.4):1.)+r1.rgb*(glaze.x+.8*p5(1.-max(v.z,0.))), hi=max(rf-haze,0.); rf=min(rf,haze)+hi/(1.+.72/haze*hi);      // seen very flat, lamps and mirrored metal would wash the board out
    col=base*(dot(falls(q,D[0]),L.rgb)+up)+rf;
    vec3 ls=mix(L.rgb,vec3(1.-r2.a),glaze.w*(1.-near)+.15*near); g=G[1]*ls; float gs=g.x+g.y+g.z;      // pads mirror upright metal in full, unlike the mask (see g*= in the parts shader); the post's pads hardly know the shadow of the parts: what hides a lamp from them is the part they mirror; over open pads a little sky
    col=mix(col,lit>0.?cPad*(sold.x*(dot(G[2],mix(ls,L.rgb,near))+up)+gs*mix(sold.y,1.6,near)+glaze.y*r2.rgb*mix(3.4,1.,smoothstep(0.,.74,length(V.xy)))+glaze.z*(1.-r2.a)*(1.-near)):cPad.g*vec3(1.35,1.38,1.52)*(gs+amb+r2.rgb),op);
    if(lit>0.&&near<.5){ vec3 x=max(col-.62,0.); col=mix(col,min(col,.62)+x/(1.+3.2*x),op); }
    if(k1>.01){ g=.5*(G[3]+G[4])*L.rgb; col+=min(k1,8.)*(.04*(g.x+g.y+g.z)+.96*dot(g,.5*(H[3]+H[4]))); }
    if(k2>.01){ g=.5*(G[5]+G[6])*L.rgb; col+=min(k2,8.)*(cPad*(g.x+g.y+g.z)+(1.-cPad)*dot(g,.5*(H[5]+H[6]))); }
  } else { // laminate edge and hole walls
    float t=-P.z/1.6, pw=clamp(fwidth(t),.0005,1.); t=clamp(t,.5*pw,1.-.5*pw);      // pw: share of the thickness within one picture point; what is finer than that is averaged, or it would crawl while the board turns
    float g=mix(vn(vec2(m.x+m.y,P.z)*vec2(7.,26.)),.5,smoothstep(.3,1.2,pw*41.6))*.5+mix(vn(vec2((m.x+m.y)*2.3,P.z*60.)),.5,smoothstep(.3,1.2,pw*96.))*.5; if(side<0.) t=1.-t; float E=dot(falls(q,D[0]),vec3(1.))*mix(1.,wall,t)+.05;
    col=cCore*(.86+.28*g);
    if(kind>1.5) col=mix(col,cPad*.62,.85);
    else { float iw=max(.018,.6*pw), inn=(bell((t-.135)/iw)+bell((t-.865)/iw))*.018/iw; col=mix(col,cCore*.62,.45*inn); }
    col=mix(col,cLam*.9,kind<1.5?(clamp(.022-t+.5*pw,0.,min(.022,pw))+clamp(t+.5*pw-.978,0.,min(.022,pw)))/pw:0.)*E+dot(G[0],.04+.96*H[0])*mix(1.,.3,t);
  }
  if(ceMix>0.){vec4 v0=texture(ceMap,m/vec2(80.,100.)); col=mix(col,lin(v0.rgb),ceMix*v0.a);}
  o=vec4(wide>0.?clamp(col,vec3(0.),vec3(wide)):enc(col),1.-near);
}`;

/* ---------- parts ---------- */
const PINS = [[35, -9, -2.54, 6], [-23.2, 9.4, 1.27, 3.5]];      // the pin header of each board
const PART_VS = PROJ + `
layout(location=0) in vec3 a; layout(location=1) in vec3 n; layout(location=2) in float mat; layout(location=3) in vec4 li; layout(location=4) in float id; layout(location=5) in float gain;
uniform sampler2D pose; uniform float mirror,side; centroid out vec3 P,N,Q; centroid out vec4 L; flat out int M; flat out float I;
void main(){
  vec4 t=texelFetch(pose,ivec2(int(id),0),0); float bk=step(31.5,mat), f=side>0.?0.:-1.6; vec3 w=vec3(a.x-40.,50.-a.y,a.z)+t.xyz; Q=a; M=int(mat+.5-32.*bk); I=t.w;
  L=(bk>.5)==(side<0.)?li*vec4(vec3(gain*1.9922),sqrt(gain*1.9922)):vec4(vec3(side<0.?.6:0.),li.w); P=vec3(w.xy,(w.z-f)*side); N=vec3(n.xy,n.z*side);     // height above the face that is looked at
  gl_Position=proj(vec3(w.xy,mirror>0.?2.*f-w.z:w.z)); if(t.w<.004) gl_Position=vec4(2.,2.,2.,1.);
}`;
const PART_FS = COLOR + LAMPS + NOISE + `
uniform vec4 ceCut; uniform sampler2D ceMap; uniform float ceMix; centroid in vec3 P,N,Q; centroid in vec4 L; flat in int M; flat in float I; out vec4 o;
uniform float soft; uniform vec4 matA[32],matB[32]; uniform sampler2D around,refl; uniform vec2 rres; uniform float hasRefl; uniform vec3 V; uniform vec4 zinc; uniform vec3 crisp; uniform vec2 gleam; uniform float lit,mirror,side,wide,env8,near,air; uniform int lobes; uniform vec4 pins;      // pins: middle of the header, pitch (negative: one row), height above its body
vec3 D[3],W[3],G[3],H[3]; float A[3];      // lobes: way the surface looks, viewer, roughness, mirrored light, grazing part
// what a wall sees along d through a lobe of width b: a short walk through the picture of the surroundings, whose alpha is the height of what stands there
vec4 look(vec2 p,float r){ vec2 e=smoothstep(vec2(r),vec2(-r),abs(p)-vec2(40.,50.)); vec4 c=textureLod(around,(p+vec2(40.,50.))/vec2(80.,100.),clamp(log2(r*1.2*env8),0.,8.)); return vec4(mix(vec3(air),c.rgb,e.x*e.y),c.a); }      // air: what is beside the board, dark like in the post until the parts are lifted off
vec3 seen(vec3 p,vec3 d,float b){
  float t=max(p.z,0.)/-d.z,left=1.; vec3 o=vec3(0.); vec4 c;
  for(int i=1;i<8;i++){ float s=t*float(i)*.125,z=p.z+d.z*s; if(s<.3) continue; float q=.12+s*b*1.4; c=look(p.xy+d.xy*s,q); float k=left*smoothstep(-.1,.5,c.a-z)*smoothstep(1.2,2.6,s*length(d.xy)/q); o+=k*mix(c.rgb,min(c.rgb,.4)*(.07+.35*smoothstep(.5,6.,s)),smoothstep(-.1,.2,c.a-z+d.z*t*.125)); left-=k; }
  return o+look(p.xy+d.xy*t,.15+t*b*1.4).rgb*left;
}
void main(){
  if(dot(ceCut,vec4(P.xy,side>0.?P.z:-1.6-P.z,1.))>0.)discard;
  if(mirror>0.){ if(P.z<0.) discard; if(dot(N,vec3(V.xy,V.z*side))<0.){ o=vec4(0.,0.,0.,I); return; } }      // undersides are not modelled: dark
  vec4 m=matA[M],B=matB[M]; vec3 base=m.rgb, n=normalize(N), v=vec3(V.xy,V.z*side); float ro=m.a, metal=B.x, kind=B.y, shine=abs(B.w), var=0., nv=max(abs(dot(n,v)),.02);
  vec2 s=abs(n.z)>.6?Q.xy:abs(n.x)>.6?Q.yz:Q.xz;
  if(kind>.5&&kind<1.5){ // galvanised: soft clouds with small dark flecks
    vec2 g=s*B.z; float a=vn(g),b=vn(g*2.3+11.),c=vn(g*4.9+31.),f=vn(g*vec2(3.3,5.1)+57.); var=a*.35+b*.4+c*.25-.5;
    base*=1.+zinc.x*var-zinc.y*smoothstep(.68,.95,f*.6+b*.4); ro=clamp(ro*(1.+zinc.z*(c*.6+a*.4-.5)),.08,.9); n=normalize(n+zinc.w*mix(.25,1.,abs(n.z))*(vec3(b,vn(g*2.3+71.),vn(g*2.3+131.))-.5));
  } else if(kind>2.5&&kind<3.5){ o=vec4(wide>0.?base:enc(base),1.)*I; return; // dark slits
  } else if(kind>4.5&&kind<5.5){ if(B.z>1.5){ float s1=length(v.xy); base*=mix(vec3(1.5,1.34,1.1)*s1*mix(.5,1.3,smoothstep(.3,.8,nv/max(s1,.05)))*mix(.62,1.12,smoothstep(1.5,5.5,P.z)),mix(vec3(.47,.51,.69),vec3(1.,.93,.8),smoothstep(.12,.45,s1)),smoothstep(.82,.97,abs(n.z))); } else base*=mix(vec3(1.22,1.05,.84),vec3(1.),abs(n.z)); // ceramic: the walls keep their ochre, the top is washed out; pins shine less the steeper they are looked at
  } else if(kind>1.5&&kind<5.5){ // brushed or moulded grain
    { vec2 q=s*abs(B.z); var=vn(q)*.6+vn(q*3.1+4.)*.4-.5; } base*=1.+(B.z<.5?.24:.10)*var; ro=clamp(ro+.10*var,.05,.95);
  }
  float sl=length(v.xy); bool fold=kind>3.5&&kind<4.5,rib=fold&&B.z<0.,lead=kind<.5&&B.z>0.;      // sl: 0 seen from straight above
  if(rib) shine*=(N.y<.1?smoothstep(.2,.5,sl):1.)*mix(.3,3.3,smoothstep(.36,.73,sl)); else if(fold&&N.y<-.1) shine*=mix(.25,1.,smoothstep(.1,.5,sl));      // a rib is the lid itself plus a glint, strong only while it is seen from the side; the near edge of a lid is quiet from above
  bool dull=B.w<0., zn=kind>.5&&kind<1.5; vec3 ne=n; if(fold) n=vec3(0.,0.,1.);      // folded edge of a lid: its own shade plus the glint of the edge
  float level=smoothstep(.9,.99,abs(ne.z))*(1.-near); if(shine>0.&&!fold&&!dull) metal=mix(1.,metal,level);      // level metal keeps the soft light it was measured in, everything else is a mirror
  // samples at an edge reach beyond the triangle, hence the clamp
  vec4 l=mix(vec4(1.,1.,1.,0.),clamp(L,0.,1.8),lit); if(kind>1.2&&kind<1.4) l=vec4(.85,.85,.85,l.a); l.a*=l.a; float a=ro*ro; vec3 F0=mix(vec3(.04),base,metal), r=reflect(-v,n);
  D[0]=D[1]=n; W[0]=W[1]=v; D[2]=W[2]=vec3(0.,0.,1.); A[0]=a; A[1]=A[2]=0.; for(int i=0;i<3;i++) G[i]=H[i]=vec3(0.);
  float sharp=0., b=a; if(shine>0.){ b=min(a,crisp.x*(.6+.8*min(ro,.7))); sharp=dull?shine:mix(zn?1.:crisp.z,B.x>.9?crisp.y:0.,rib?1.:level); D[1]=rib?n:ne; A[1]=b; if(rib){ D[2]=ne; W[2]=v; A[2]=b; } }      // metal shines twice: a wide lobe and a narrow one
  float w=b*1.1+.04, low=smoothstep(w,-w,r.z); vec3 d=normalize(vec3(r.xy,min(r.z,-.12))); float t=max(P.z,0.)/-d.z, foot=kind<.5&&B.z>0.?low*smoothstep(1.3,.6,max(side>0.?Q.z:-1.6-Q.z,0.)/-d.z*length(d.xy)/B.z):0.; if(foot>0.){ W[2]=-d; A[2]=b; }      // a lead mirrors its own foot
  if(kind>5.5){ D[1]=D[2]=vec3(0.,0.,1.); W[1]=vec3(-v.x,v.y,v.z); W[2]=vec3(v.x,-v.y,v.z); A[1]=A[2]=.1; }      // level face in front of upright metal: the lamps by way of that wall
  for(int i=0;i<lobes;i++) if(A[i]>0.) G[i]=gloss(P,D[i],W[i],A[i],H[i]);           // one copy of the lamps for all lobes: compiles faster
  vec3 g=G[0]*l.rgb, fr=H[0], two=vec3(0.), env=vec3(l.a)*(1.-max(sharp,smoothstep(.8,.25,a))); if(kind>5.5){ if(mirror<.5) two=mix(vec3(.72,.5,.28),base,step(.5,metal))*B.z*(metal<.5?smoothstep(.7,.95,ne.z):1.)*min(length(v.xy)/max(v.z,.1),1.)*dot(G[1]+G[2],vec3(1.)); G[1]=G[0]; } if(sharp>0.) g=fold&&!rib?g+.875*shine*G[1]*l.rgb:mix(g,G[1]*l.rgb,sharp); if(rib) g=g*mix(.87,1.,smoothstep(.4,.55,sl))+.875*shine*G[2]*l.rgb;
  if(mirror>.5&&!dull&&shine>0.) g*=mix(mix(.36,1.,smoothstep(.6,.74,sl)),1.,level);      // the board shows upright metal much dimmer than its level tops, except at the slant of the opening view
  if(low>0.&&env8>0.){ // walls mirror the lit board and what stands on it
    vec4 c=look(P.xy+d.xy*t*.75,.4+t*a*1.4); vec3 e=c.rgb*mix(1.,.3,smoothstep(.8,3.,c.a)); if(sharp>0.) e=mix(e,seen(P,d,b),zn?shine:sharp); if(foot>0.) e=mix(e,.8*(G[2].x+G[2].y+G[2].z)*max(l.r,max(l.g,l.b))*vec3(1.),foot);
    env=mix(env,e*(dull||zn?1.:shine>0.?shine:.35)*(zn?vec3(1.08,1.,.94):vec3(1.)),low);
  }
  if(zn&&shine>.3&&abs(ne.z)<.6){ float q=vn(vec2(atan(ne.y,ne.x)*6.5+Q.z*.12,Q.z*.35+Q.x*.01)); q=mix(.45,1.35,smoothstep(.2,.8,q)); env*=q; g*=q; }      // round cans: upright streaks of what stands around them
  // measured in the post: level metal dims towards the slanted view, zinc walls keep a glow of the board when seen from high above
  if(shine>0.&&!fold&&!dull) g*=1.-gleam.x*level*smoothstep(.5,.74,sl); if(zn) env+=gleam.y*(1.-level)*smoothstep(.5,.15,sl)*step(.5,kind)*step(kind,1.1);
  if(hasRefl>0.&&kind<.5&&shine>0.&&!dull) env+=textureLod(refl,gl_FragCoord.xy/rres,.7).rgb*level*smoothstep(.8,.3,P.z);
  vec3 c=base*(1.-metal)*(dot(falls(P,n),l.rgb)+l.a+amb)+F0*(g.x+g.y+g.z)+(1.-F0)*dot(g,fr)+env*(F0+(1.-F0)*(1.-.6*ro)*p5(1.-nv))+two;
  if(kind>5.5&&metal<.5&&ne.z>.9&&mirror<.5&&pins.w>0.){ // the body of a header mirrors its pins
    bool one=pins.z<0.; float q=abs(pins.z),hw=one?.32:.2,l=max(length(v.xy),1e-3),k=0.; vec2 h=-v.xy/l; hw*=abs(h.x)+abs(h.y);
    for(int i=0;i<10;i++){ if(one&&i>4) break; vec2 e=pins.xy+(one?vec2(0.,float(i-2)*q):vec2(float(i%5-2)*q,(i<5?.5:-.5)*q))-P.xy; float s=dot(e,h); k=max(k,smoothstep(hw+.04,hw-.04,abs(e.x*h.y-e.y*h.x))*step(0.,s)*smoothstep(pins.w+.1,pins.w-.1,(s-hw)*v.z/l)); }
    c=mix(c,vec3(.86,.55,.25)*l*(dot(falls(P,vec3(-h,0.)),vec3(1.))+amb+.1),k*smoothstep(.02,.1,l));
  }
  { vec3 x=max(c-.5,0.); c=mix(c,(min(c,.5)+x/(1.+mix(1.5,3.,level)*x))*(1.+.3*level*var*smoothstep(.45,.8,c.g)),soft); }      // a lamp mirrored in a lid leaves its grain visible
  if(lead&&mirror<.5&&near<.5) c*=1.+.8*soft;      // legs are light silver as a whole, not dark with white stripes
  if(shine>0.&&mirror<.5&&near<.5&&!rib){ vec3 x=max(c-.62,0.); c=mix(min(c,.62)+x/(1.+(fold?mix(3.2,.9,smoothstep(.35,.55,sl)):3.2)*x),c,soft); }      // no metal face burns out to pure white in the post; thin things may
  if(near>0.) c*=mix(1.,.12,smoothstep(2.5,5.,P.z));      // no wall looks down on the top of something as tall as itself
  if(ceMix>0.){vec4 v0=texture(ceMap,Q.xy/vec2(80.,100.)); c=mix(c,lin(v0.rgb),ceMix*v0.a*.82);}
  o=vec4(wide>0.?clamp(c,vec3(0.),vec3(wide)):enc(c),1.)*I; if(near>0.) o.a=P.z;
}`;

/* ---------- drawing ---------- */
// near black for 12 frames, then in its colour; what goes fades within 6 frames
const LIFE = `
float life(float on,float of){ float age=f-on; bool gone=of>0.&&f>=of; return phase>1.5?(gone?clamp(1.-(f-of)/6.,0.,1.):0.):age<0.||gone||(age<12.)!=(phase>.5)?0.:1.; }`;
const LINE_VS = PROJ + `
layout(location=0) in vec2 q; layout(location=1) in vec4 ab; layout(location=2) in vec2 hr; layout(location=3) in vec4 m;
uniform float f,minw,fixw,lift,phase,byPart,ga; uniform vec3 pal[9],fresh,md; uniform sampler2D pose,flag;     // phase of the time-lapse: 0 settled, 1 new, 2 fading; for pads 3 back, 4 back part still in front
out vec2 p,g0; flat out vec3 box; flat out vec4 c;` + LIFE + `
void main(){
  vec4 e=ab; int L=int(m.x+.5); float al=ga; vec3 col=pal[L];
  if(byPart>0.){ vec4 a=texelFetch(pose,ivec2(int(m.y+.5),0),0),b=texelFetch(pose,ivec2(int(m.y+.5),1),0); mat2 r=mat2(b.x,b.y,-b.y,b.x); e.xy=r*(e.xy-a.xy)+a.zw; e.zw=r*(e.zw-a.xy)+a.zw; al*=b.z; if(phase>2.5) al*=phase>3.5?b.w:1.-b.w; }
  else {
    al*=life(m.z,m.w); if(phase==1.) col=fresh;
    if(md.z>0.){ vec4 g=texelFetch(flag,ivec2(int(m.y+.5),0),0); float on=step(.5,g.a); al*=mix(1.,mix(md.x,1.,on),md.z); col=mix(col,g.rgb,md.y*md.z*on); }
  }
  float he=fixw>0.?fixw*.5/k:max(hr.x,minw*.5/k), gr=he-hr.x;
  vec2 d=e.zw-e.xy; float len=length(d); vec2 u=len>1e-5?d/len:vec2(1.,0.), v=vec2(-u.y,u.x);
  float r=fixw>0.||gr>0.?max(hr.y,he):hr.y; box=vec3(len*.5+hr.y+(fixw>0.?he:gr),he,r); p=q*(box.xy+1.2/k);
  vec2 w=.5*(e.xy+e.zw)+u*p.x+v*p.y; g0=w; c=vec4(col,al);
  gl_Position=al<=.003?vec4(2.,2.,2.,1.):proj(wpos(w,lift));
}`;
const LINE_FS = `
in vec2 p,g0; flat in vec3 box; flat in vec4 c; out vec4 o;
void main(){ if(abs(g0.x-40.)>40.||abs(g0.y-50.)>50.) discard; vec2 a=abs(p)-box.xy+box.z; float d=length(max(a,0.))+min(max(a.x,a.y),0.)-box.z; float w=max(length(vec2(dFdx(d),dFdy(d))),1e-5); float g=clamp(.5-d/w,0.,1.)*c.a; if(g<=0.) discard; o=vec4(c.rgb*g,g); }`;
const VIA_VS = PROJ + `
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 m; // x y outer inner | rin net on off
uniform float f,ui,lift,phase; uniform vec3 ring,fresh,md; uniform sampler2D flag; out vec2 p; flat out vec2 r; flat out vec4 c;` + LIFE + `
void main(){
  float al=life(m.z,m.w);
  if(md.z>0.) al*=mix(1.,mix(md.x,md.y>0.?0.:1.,step(.5,texelFetch(flag,ivec2(int(m.y+.5),0),0).a)),md.z);
  r=vec2(max(a.z,2.51*ui/k),max(a.w,(m.x>1.3?1.45:1.06)*ui/k)); p=q*(r.x+1.2/k); c=vec4(phase>1.5?vec3(.486):phase>.5?fresh:ring,al); if(phase>1.5) r.y=-1.;
  gl_Position=al<=.003?vec4(2.,2.,2.,1.):proj(wpos(a.xy+p,lift));
}`;
const VIA_FS = `
in vec2 p; flat in vec2 r; flat in vec4 c; uniform vec3 core; out vec4 o;
void main(){ float d=length(p),w=max(length(vec2(dFdx(d),dFdy(d))),1e-5),a=clamp(.5-(d-r.x)/w,0.,1.),i=clamp(.5-(d-r.y)/w,0.,1.); a*=c.a; if(a<=0.) discard; o=vec4(mix(c.rgb,core,i)*a,a); }`;
const QUAD_VS = PROJ + `
layout(location=0) in vec2 q; uniform vec4 rect; uniform float lift; out vec2 uv; out vec2 m; void main(){ uv=q*.5+.5; m=mix(rect.xy,rect.zw,uv); gl_Position=proj(wpos(m,lift)); }`;     // uv 0,0 = upper left corner of the board
const SHEET_FS = `
in vec2 uv; in vec2 m; uniform vec3 paper,edge; uniform vec4 rect; uniform float line,alpha; out vec4 o;
void main(){ vec2 a=min(m-rect.xy,rect.zw-m); float d=min(a.x,a.y),w=max(length(vec2(dFdx(d),dFdy(d))),1e-5); float n=clamp((d-line)/w+.5,0.,1.); vec3 c=mix(edge,paper,n); float g=clamp(d/w+.5,0.,1.); g*=g*mix(1.,alpha,n); if(g<=0.) discard; o=vec4(c*g,g); }`;
const AREA_VS = PROJ + `layout(location=0) in vec2 q; uniform float lift; void main(){ gl_Position=proj(wpos(q,lift)); }`;
const FLAT_FS = `uniform vec4 c; out vec4 o; void main(){ o=c; }`;
const PAGE_FS = `in vec2 uv; uniform sampler2D page; uniform float alpha; out vec4 o; void main(){ if(abs(uv.x-.5)>.5||abs(uv.y-.5)>.5) discard; o=texture(page,uv)*alpha; }`;

/* ---------- compositing ---------- */
const FULL_VS = `layout(location=0) in vec2 q; out vec2 uv; void main(){ uv=q*.5+.5; gl_Position=vec4(q,0.,1.); }`;
const MIX_FS = COLOR + `
in vec2 uv; uniform sampler2D full,bare,plan,shade; uniform vec3 w,paper; uniform float wide; uniform vec4 shadow; uniform vec3 shadowC; out vec4 o;
vec4 tone(vec4 a){ return wide>0.?vec4(enc(a.rgb/max(a.a,1e-4))*a.a,a.a):a; }
void main(){
  vec2 q=uv-vec2(.47,.58); float r=length(q*vec2(1.05,1.16));
  vec3 bg=mix(vec3(.099,.158,.18),vec3(.032,.055,.067),smoothstep(.02,.84,r)); if(shadow.w>0.){ float s=texture(shade,uv+shadow.xy).r; bg-=shadowC*s*shadow.w; }
  vec3 c=vec3(0.); float t=0.;
  if(w.x>0.){ vec4 a=tone(texture(full,uv)); c+=w.x*(a.rgb+bg*(1.-a.a)); }
  if(w.y>0.){ vec4 a=tone(texture(bare,uv)); c+=w.y*(a.rgb+bg*(1.-a.a)); }
  if(w.z>0.){ vec4 a=texture(plan,uv); c+=w.z*(a.rgb+bg*(1.-a.a)); }
  o=vec4(c,1.);
}`;
const BLUR_FS = `
in vec2 uv; uniform sampler2D src; uniform vec2 dir; uniform float sigma,pick; out vec4 o;
void main(){ float s=0.,w=0.; for(int i=-9;i<=9;i++){ float x=float(i)/3.; float g=exp(-.5*x*x); vec4 c=texture(src,uv+dir*x*sigma); s+=g*(pick>0.?c.a:c.r); w+=g; } o=vec4(s/w,0.,0.,1.); }`;
const COPY_FS = `in vec2 uv; uniform sampler2D src; out vec4 o; void main(){ o=texture(src,uv); }`;

export const STYLE = {
  top: [243, 163, 92], bottom: [75, 169, 234], inner: [41, 191, 161], pad: [142, 171, 181], fab: [75, 108, 116], hole: [22, 41, 50], back: [74, 96, 109],
  ring: [199, 207, 210], core: [9, 22, 31], fresh: [186, 251, 227], paper: [15, 27, 33], sheet: [17, 38, 47], edge: [94, 153, 163]
};
const C = k => STYLE[k]['map'](v => v / 255);

// supply rails and the simplified parts of the highlight views, colours of the thread's pictures
export const RAIL = [null, [182, 74, 34], [38, 102, 174], [6, 130, 110], [114, 70, 162], [198, 126, 10], [70, 86, 104]];
const EXTRA = new Array(15).fill(0), SIMPLE = [[131, 157, 181], [197, 214, 226], [209, 223, 232], [203, 214, 228], [234, 239, 247], [141, 166, 186], [18, 86, 166], [172, 70, 28], [255, 255, 255]].flat()['map'](v => v / 255);

export class Scene {
  constructor(gl) {
    this.gl = gl; this.art = new Art(gl); this.matA = new Float32Array(128); this.matB = new Float32Array(128);
    const P = (v, f) => new Program(gl, v, f);
    this.pFace = P(FACE_VS, FACE_FS); this.pPart = P(PART_VS, PART_FS); this.pLine = P(LINE_VS, LINE_FS); this.pVia = P(VIA_VS, VIA_FS);
    this.pSheet = P(QUAD_VS, SHEET_FS); this.pPage = P(QUAD_VS, PAGE_FS); this.pArea = P(AREA_VS, FLAT_FS); this.pFlat = P(QUAD_VS, FLAT_FS); this.pMix = P(FULL_VS, MIX_FS); this.pBlur = P(FULL_VS, BLUR_FS); this.pCopy = P(FULL_VS, COPY_FS);
    this.white = texture(gl, 1, 1, { data: new Uint8Array([180, 180, 180, 255]) }); this.half = texture(gl, 1, 1, { data: new Uint8Array([128, 128, 128, 128]) });
    this.lamps = null; this.rim = [.14, .195, .44, .57]; this.sold = [.518, .315, .668, .06]; this.dome = 1.85; this.wall = .8; this.veil = .7; this.fil = .118; this.blurs = [2.2, 3.6, .55]; this.glaze = [.08, 1, .128, .36]; this.gleam = [.11, .055]; this.zinc = [.5, .35, .5, .12]; this.crisp = [.1, .35, .85]; this.up = 0; this.seat = 0; this.reflections = true;
    this.boards = [];
  }

  // materials and lamps measured from the post. rig: { distance, ambient, lights: [azimuth, height, half width, half height, turn, log radiance] }
  look(names, L) {
    const { rig, mats, gloss } = L; for (const k of ['rim', 'sold', 'dome', 'wall', 'veil', 'zinc', 'crisp', 'blurs', 'glaze', 'fil', 'gleam']) if (L[k] !== undefined) this[k] = L[k];
    const D = rig.distance, P = [], C = [], rad = [], pow = [], sin = [];
    for (const [az, el, u, v, t, e] of rig.lights) {
      const c = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)], h0 = [-Math.sin(az), Math.cos(az), 0], o0 = [c[1] * h0[2] - c[2] * h0[1], c[2] * h0[0] - c[0] * h0[2], c[0] * h0[1] - c[1] * h0[0]], ct = Math.cos(t), st = Math.sin(t), h = h0['map']((q, i) => ct * q + st * o0[i]), o = h0['map']((q, i) => -st * q + ct * o0[i]);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(...c['map']((q, i) => D * (q + a * Math.abs(u) * h[i] + b * Math.abs(v) * o[i])));
      C.push(...c['map'](q => D * q)); rad.push(Math.exp(e)); pow.push(Math.exp(e) * 4 * Math.abs(u * v) * D * D / Math.PI); sin.push(Math.sqrt(Math.abs(u * v)));
    }
    this.lamps = { lampP: P, lampC: C, lampR: rad, lampK: pow, lampS: sin, amb: rig.ambient, rough: gloss, open: pow['map']((k, i) => k * Math.sin(rig.lights[i][1]) / D / D) };
    names.forEach((n, i) => { const q = mats[n] || mats.ic_black; this.matA.set([...LIN(q.rgb), q.rough], 4 * i); this.matB.set([q.metal || 0, q.kind || 0, q.kind ? q.scale || 1 : q.foot || 0, q.shine || 0], 4 * i); });
  }
  flags(b) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, b.flag.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, b.flagData.length / 4, 1, gl.RGBA, gl.UNSIGNED_BYTE, b.flagData); }

  /* data of one board -> buffers */
  addBoard(p, look) {
    const gl = this.gl, b = { p, look, size: [80, 100] };
    p.size = b.size; p.seg = segments(p, 'seg');
    this.copper(b);
    // outlines, pads, holes: rows of [ab, hr, colour index, footprint, 0, 0]
    const o = [], push = (ax, ay, bx, by, hy, r, c, f) => o.push(ax, ay, bx, by, hy, r, c, f, 0, 0);
    for (let i = 0; i < p.olF.length; i++) push(mm(p.olA[2 * i]), mm(p.olA[2 * i + 1]), mm(p.olB[2 * i]), mm(p.olB[2 * i + 1]), 0, 0, 1, p.olF[i]);
    for (let i = 0; i < p.ocR.length; i++) { const x = mm(p.ocP[2 * i]), y = mm(p.ocP[2 * i + 1]), r = half(p.ocR[i]), N = Math.max(24, Math.round(r * 24)); for (let j = 0; j < N; j++) { const A = j / N * 2 * Math.PI, B = (j + 1) / N * 2 * Math.PI; push(x + r * Math.cos(A), y + r * Math.sin(A), x + r * Math.cos(B), y + r * Math.sin(B), 0, 0, 1, p.ocF[i]); } }
    b.nOutline = o.length / 10;
    for (let i = 0; i < p.padL.length; i++) {
      const L = p.padL[i]; if (!(L & 1) || (L & 4)) continue;
      let ax = mm(p.padA[2 * i]), ay = mm(p.padA[2 * i + 1]), bx = mm(p.padB[2 * i]), by = mm(p.padB[2 * i + 1]);
      if (L & 16) { const cx = (ax + bx) / 2, cy = (ay + by) / 2, ux = (bx - ax) / 2, uy = (by - ay) / 2; ax = cx + uy; ay = cy - ux; bx = cx - uy; by = cy + ux; }
      push(ax, ay, bx, by, half(p.padH[2 * i]), half(p.padH[2 * i + 1]), 0, p.padF[i]);
    }
    for (let i = 0; i < p.drH.length; i++) push(mm(p.drA[2 * i]), mm(p.drA[2 * i + 1]), mm(p.drB[2 * i]), mm(p.drB[2 * i + 1]), half(p.drH[i]), half(p.drH[i]), 2, p.drF[i]);
    b.nPads = o.length / 10 - b.nOutline;
    b.outline = this.rows(o.splice(0, b.nOutline * 10)); b.pads = this.rows(o.splice(0));
    for (let i = 0; i < p.padL.length; i++) if ((p.padL[i] & 7) === 2) push(mm(p.padA[2 * i]), mm(p.padA[2 * i + 1]), mm(p.padB[2 * i]), mm(p.padB[2 * i + 1]), half(p.padH[2 * i]), half(p.padH[2 * i + 1]), 0, p.padF[i]);
    b.backPads = this.rows(o);
    // footprint poses for the drawing, per-part offset and opacity for the solid parts, net flags
    const nf = p.meta.fps.length; b.nf = nf; b.poseData = new Float32Array(nf * 8); b.partData = new Float32Array(nf * 4);
    p.meta.fps.forEach((f, i) => { b.poseData.set([f[3], f[4], f[3], f[4]], i * 4); b.poseData.set([1, 0, 1, 0], (nf + i) * 4); b.partData.set([0, 0, 0, 1], i * 4); });
    const ft = { internal: gl.RGBA32F, type: gl.FLOAT, min: gl.NEAREST, mag: gl.NEAREST };
    b.pose = texture(gl, nf, 2, { ...ft, data: b.poseData }); b.part = texture(gl, nf, 1, { ...ft, data: b.partData });
    b.flagData = new Uint8Array(4 * p.meta.nets.length + 4); b.flag = texture(gl, p.meta.nets.length + 1, 1, { min: gl.NEAREST, mag: gl.NEAREST });
    this.body(b); this.boards.push(b); return b;
  }

  // tracks by layer and vias; with the history also those that went again
  copper(b) {
    const p = b.p, h = b.hist, k = h && h.k, H = h && h.p, t = i => i === 255 ? -1 : h.t[i], L = [[], [], [], []], e = [[], [], [], []], all = [], v = [], g = [], S = p.meta.via;
    for (let i = 0; i < p.segL.length; i++) { const q = p.seg.subarray(5 * i, 5 * i + 5); L[p.segL[i]].push(...q, q[4], p.segL[i], p.segN[i], h ? t(H[k + 'On'][i]) : -1e4, -1); }
    const via = (to, x, y, D, r, n, on, off) => to.push(mm(x), mm(y), D / 2, r / 2, D > .47 ? 1.55 : 1.08, n, on, off);
    for (let i = 0; i < p.viaS.length; i++) via(v, p.viaP[2 * i], p.viaP[2 * i + 1], ...S[p.viaS[i]], p.viaN[i], h ? t(H[k + 'Vo'][i]) : -1e4, -1);
    if (h) {
      const s = segments(H, k + 'h', h.w), hole = d => (S.find(q => q[0] === d) || S[0])[1];
      for (let i = 0; i < H[k + 'hL'].length; i++) { const q = s.subarray(5 * i, 5 * i + 5), l = H[k + 'hL'][i], w = [...q, q[4], l, 0, t(H[k + 'hF'][i]), t(H[k + 'hG'][i])]; e[l].push(...w); all.push(...w); }
      for (let i = 0; i < H[k + 'vS'].length; i++) { const d = h.via[H[k + 'vS'][i]]; via(g, H[k + 'vP'][2 * i], H[k + 'vP'][2 * i + 1], d, hole(d), 0, t(H[k + 'vF'][i]), t(H[k + 'vG'][i])); }
    }
    const V = a => this.inst(new Float32Array(a), 8, [[1, 4, 0], [2, 4, 4]]), old = b.tracks;
    if (old) for (const q of [...old, ...b.gone, b.goneAll, b.vias, b.goneVias]) if (q) { this.gl.deleteBuffer(q.buf); this.gl.deleteVertexArray(q.v); }
    b.tracks = L['map'](a => this.rows(a)); b.gone = e['map'](a => a.length ? this.rows(a) : null); b.goneAll = all.length ? this.rows(all) : null; b.vias = V(v); b.goneVias = g.length ? V(g) : null;
  }
  rows(a) { return this.inst(new Float32Array(a), 10, [[1, 4, 0], [2, 2, 4], [3, 4, 6]]); }
  history(H) { this.boards.forEach((b, i) => { b.hist = { ...H.meta.boards[i], k: 'ao'[i], p: H }; this.copper(b); }); }
  // places of the parts at a moment of the time-lapse
  place(b, f) {
    const h = b.hist; if (!h) return; let n = 0; while (n < h.t.length && h.t[n] <= f) n++; if (n === b.at) return; b.at = n;
    const q = b.poseData, o = 4 * b.nf, on = (a, z) => a < n && (z === 255 || z >= n), gl = this.gl;
    for (const [i] of h.parts) q[o + 4 * i + 2] = 0;
    for (const [i, x, y, a, s, z] of h.parts) if (on(s, z)) { const t = (b.p.meta.fps[i][5] - a) * Math.PI / 180; q[4 * i + 2] = x; q[4 * i + 3] = y; q.set([Math.cos(t), Math.sin(t), 1], o + 4 * i); }
    for (const [i, s, z] of h.side) q[o + 4 * i + 3] = on(s, z) ? 1 : 0;
    gl.bindTexture(gl.TEXTURE_2D, b.pose.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, b.nf, 2, gl.RGBA, gl.FLOAT, q);
  }

  inst(data, comps, attrs) {
    const gl = this.gl, buf = buffer(gl, data), st = comps * 4;
    return { n: data.length / comps, buf, v: vao(gl, [{ buf: gl.tri, loc: 0, n: 2 }, ...attrs['map'](([loc, n, off]) => ({ buf, loc, n, stride: st, off: off * 4, div: 1 }))]) };
  }

  /* top and bottom face with drilled holes, laminate edge, hole walls */
  body(b) {
    const gl = this.gl, p = b.p, vtx = [], idx = [], groups = [];
    const start = () => idx.length, close = (s, kind) => groups.push({ s, n: idx.length - s, kind });
    const nV = p.fcV.length / 2;
    for (const [z, nz] of [[0, 1], [-1, -1]]) { const s = start(), o = vtx.length / 6; for (let i = 0; i < nV; i++) vtx.push(mm(p.fcV[2 * i]), mm(p.fcV[2 * i + 1]), z, 0, 0, nz); for (let i = 0; i < p.fcI.length; i++) idx.push(o + p.fcI[i]); close(s, nz > 0 ? 'top' : 'bottom'); }
    let s = start();
    for (const [x0, y0, x1, y1, nx, ny] of [[0, 0, 80, 0, 0, 1], [80, 0, 80, 100, 1, 0], [80, 100, 0, 100, 0, -1], [0, 100, 0, 0, -1, 0]]) { const o = vtx.length / 6; vtx.push(x0, y0, 0, nx, ny, 0, x1, y1, 0, nx, ny, 0, x0, y0, -1, nx, ny, 0, x1, y1, -1, nx, ny, 0); idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    close(s, 'edge');
    for (const plated of [0, 1]) {
      s = start(); let q = 0;
      p.hlN.forEach((n, h) => {
        if ((p.hlK[h] ? 0 : 1) === plated) { let cx = 0, cy = 0; for (let i = 0; i < n; i++) { cx += mm(p.hlP[2 * (q + i)]) / n; cy += mm(p.hlP[2 * (q + i) + 1]) / n; }
          for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = mm(p.hlP[2 * (q + i)]), ay = mm(p.hlP[2 * (q + i) + 1]), bx = mm(p.hlP[2 * (q + j)]), by = mm(p.hlP[2 * (q + j) + 1]); let nx = by - ay, ny = ax - bx; if (nx * (cx - ax) + ny * (cy - ay) < 0) { nx = -nx; ny = -ny; } const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= -l; const o = vtx.length / 6; vtx.push(ax, ay, 0, nx, ny, 0, bx, by, 0, nx, ny, 0, ax, ay, -1, nx, ny, 0, bx, by, -1, nx, ny, 0); idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
        q += n;
      });
      close(s, plated ? 'plated' : 'hole');
    }
    const vb = buffer(gl, new Float32Array(vtx)), ib = buffer(gl, new Uint32Array(idx), gl.ELEMENT_ARRAY_BUFFER);
    b.body = { v: vao(gl, [{ buf: vb, loc: 0, n: 3, stride: 24 }, { buf: vb, loc: 1, n: 3, stride: 24, off: 12 }], ib), groups };
  }

  artwork(b, which, W) { const a = b.art || (b.art = {}); if (!a[which] || a[which].w !== W) { if (a[which]) this.gl.deleteTexture(a[which].tex); a[which] = this.art.board(b.p, which, W, Math.round(W * 1.25)); } return a[which]; }

  lean(b, top) { const a = b.leans || (b.leans = {}), k = top ? 1 : 2; return a[k] || (a[k] = this.art.slope(b.p, k, 1024, 1280)); }

  size(W, H) {
    if (this.W === W && this.H === H) return;
    const gl = this.gl; this.W = W; this.H = H;
    if (this.ms) this.ms.free(); if (this.mw) this.mw.free(); this.mw = null; ['tFull', 'tBare', 'tPlan', 'aFull', 'aBare', 'aPlan', 'tA', 'tB', 'tRefl'].forEach(k => { freeTarget(gl, this[k]); this[k] = null; });
    this.ms = multisample(gl, W, H, gl.samples4);
  }
  wide() { const gl = this.gl; return gl.wide ? this.mw || (this.mw = multisample(gl, this.W, this.H, gl.wide, gl.RGBA16F)) : this.ms; }
  tgt(k, w = this.W, h = this.H, opt) { return this[k] || (this[k] = target(this.gl, w, h, opt)); }

  common(v) { return { ceMix:v.near ? 0 : (v.board.fieldMix || 0), ceMap:v.board.fieldTex || this.white, ceCut:v.near ? [0,0,0,0] : this.ceCut, R: v.R, ctr: v.ctr, k: v.k, res: v.res || [this.W, this.H], jit: v.res ? [0, 0] : this.jit, V: v.V }; }
  clip(v) { const gl = this.gl; if (v.clip) { gl.enable(gl.SCISSOR_TEST); gl.scissor(v.clip[0], this.H - v.clip[1] - v.clip[3], v.clip[2], v.clip[3]); } else gl.disable(gl.SCISSOR_TEST); }

  // height of the parts: like in the post, standing on the board (seat = 1), or lifted off for the exploded view
  raise(b) {
    const h = this.seat + '|' + this.up; if (!b.mesh || b.high === h) return; b.high = h; const gl = this.gl;
    for (const q of b.mesh.box) b.partData[4 * q.f + 2] = q.z * (1 - this.seat) + (q.back ? -this.up : this.up);
    gl.bindTexture(gl.TEXTURE_2D, b.part.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, b.nf, 1, gl.RGBA, gl.FLOAT, b.partData);
  }

  solid(views, lit) {
    const gl = this.gl;
    let refl = null; if (lit > 0) for (const v of views) { this.raise(v.board); if (v.on && v.board.mesh) this.around(v); }
    if (lit > 0 && this.reflections && views.some(v => v.on && v.board.mesh)) refl = this.mirror(views);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.wide().fb); gl.viewport(0, 0, this.W, this.H); gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND);
    for (const v of views) if (v.on) { this.clip(v); if (lit > 0 && v.board.mesh) this.parts(v, 0, v.board.env, refl); this.board(v, lit, refl); this.extra?.(v); }
  }

  lamplight(b, top, seat) { const l = seat && b.seated || b.light; return l ? top ? l.top : l.bottom : this.white; }

  // mirror: 1 = upside down below the board, for the glossy board
  parts(v, mirror, around, refl) {
    const gl = this.gl, b = v.board, top = v.V[2] >= 0;
    this.pPart.use({ ...this.common(v), ...this.lamps, lobes: 3, hasRefl: refl ? 1 : 0, refl: refl || this.white, rres: [this.W, this.H], soft: mirror ? 0 : this.seat || 0, near: v.near ? 1 : 0, V: mirror ? [v.V[0], v.V[1], -v.V[2]] : v.V, mirror, pose: b.part, around: around || this.white, env8: around ? around.w / 80 : 0, side: top ? 1 : -1, matA: this.matA, matB: this.matB, zinc: this.zinc, gleam: this.gleam, crisp: this.crisp, pins: PINS[this.boards.indexOf(b)] || [0, 0, 0, 0], lit: 1 / (1 + this.up * .35), air: .42 * Math.min(1, this.up / 8), wide: mirror || !around ? gl.xFloat ? 12 : 1 : gl.wide ? 3 : 0 });
    gl.bindVertexArray(b.mesh.v); gl.drawElements(gl.TRIANGLES, b.mesh.n, gl.UNSIGNED_INT, 0);
  }

  board(v, lit, refl) {
    const gl = this.gl, b = v.board, L = b.look, top = v.V[2] >= 0, art = this.artwork(b, top ? 'top' : 'bottom', this.artW);
    const F = this.pFace.use({ ...this.common(v), ...this.lamps, lobes: 7, haze: v.near ? 1 : .4 - .372 * (this.seat || 0) * (this.away ?? 1), thick: T, z0: 0, art, texSize: [art.w, art.h], light: this.lamplight(b, top, 0), light2: this.lamplight(b, top, 1), tone: top && b.tone || this.half, seat: this.seat, lit: lit > 0 && b.light ? 1 / (1 + this.up * .35) : 0, side: top ? 1 : -1, cLam: L.lam, cCu: L.cu, cPad: L.pad, cSilk: L.silk, cCore: L.core, hasRefl: refl ? 1 : 0, refl: refl || this.white, rres: [this.W, this.H], rim: this.rim, sold: this.sold, blurs: this.blurs, glaze: this.glaze, fil: this.fil, lean: this.lean(b, top), dome: this.dome, wall: this.wall, veil: this.veil, wide: v.near ? gl.xFloat ? 12 : 1 : gl.wide ? 3 : 0, near: v.near ? 1 : 0 });
    gl.bindVertexArray(b.body.v);
    for (const g of b.body.groups) { if (g.kind === 'top' && !top || g.kind === 'bottom' && top || v.near && g.kind !== 'top' && g.kind !== 'bottom') continue; F.set({ kind: g.kind === 'top' || g.kind === 'bottom' ? 0 : g.kind === 'plated' ? 2 : 1 }); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_INT, g.s * 4); }
  }

  // what the walls of the parts mirror: the finished board from above, in the light in which a wall that faces the viewer sees it
  around(v) {
    const gl = this.gl, b = v.board, W = 640, H = 800, s = v.V[2] < 0 ? -1 : 1, h = Math.hypot(v.V[0], v.V[1]), q = Math.PI / 2, f = Math.atan2(v.V[1], v.V[0]), ax = Math.round(f / q) * q, p = f - ax, t = Math.max(0, Math.min(1, (Math.abs(p) / q - .33) / .17)), a = ax + Math.PI + p * (2 * t * t * (3 - 2 * t) - 1);
    const key = [Math.round(a * 60) * (h > .03), Math.round(h * 60), s, this.seat.toFixed(2), this.up.toFixed(1)].join(); if (b.env && b.envKey === key) return b.env; b.envKey = key;
    if (!b.env) b.env = target(gl, W, H, { levels: 10, min: gl.LINEAR_MIPMAP_LINEAR, internal: gl.xFloat ? gl.RGBA16F : gl.RGBA8 });
    if (!this.dEnv) { this.dEnv = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.dEnv); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, W, H); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.env.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.dEnv); gl.viewport(0, 0, W, H); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const u = { board: b, near: true, R: [1, 0, 0, 0, 1, 0, 0, 0, s], V: [h * Math.cos(a), h * Math.sin(a), v.V[2]], k: W / 80, ctr: [W / 2, H / 2], res: [W, H] };
    this.parts(u, 0, null); this.board(u, 1, null);
    gl.bindTexture(gl.TEXTURE_2D, b.env.tex); gl.generateMipmap(gl.TEXTURE_2D); return b.env;
  }

  mirror(views) {
    const gl = this.gl, w = this.W >> 1, h = this.H >> 1, lv = 1 + Math.floor(Math.log2(Math.max(w, h)));
    if (!this.tRefl) { this.tRefl = target(gl, w, h, { levels: lv, min: gl.LINEAR_MIPMAP_LINEAR, internal: gl.xFloat ? gl.RGBA16F : gl.RGBA8 }); this.dRefl = this.dRefl || gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.dRefl); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.bindFramebuffer(gl.FRAMEBUFFER, this.tRefl.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.dRefl); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.tRefl.fb); gl.viewport(0, 0, w, h); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND);
    for (const v of views) if (v.on && v.board.mesh) { if (v.clip) { gl.enable(gl.SCISSOR_TEST); gl.scissor(v.clip[0] >> 1, 0, (v.clip[2] + 1) >> 1, h); } else gl.disable(gl.SCISSOR_TEST); this.parts(v, 1, v.board.env); }
    gl.bindTexture(gl.TEXTURE_2D, this.tRefl.tex); gl.generateMipmap(gl.TEXTURE_2D);
    return this.tRefl;
  }

  // one supply rail of one copper layer, filled on the card (even-odd)
  area(b, l, u, lift, a) {
    const gl = this.gl, z = b.zone || (b.zone = {}), q = z[l] || (z[l] = this.art.rings(b.p['z' + l + 'N'], b.p['z' + l + 'P'])), n = b.p['z' + l + 'N'], R = b.p.meta.zr[l]; let i = R[0], s = 0;
    for (let j = 0; j < i; j++) s += n[j] + 1;
    gl.enable(gl.STENCIL_TEST); gl.stencilMask(1);
    for (let r = 1; r < 7; r++) {
      let c = 0; for (let j = 0; j < R[r]; j++) c += n[i + j] + 1; i += R[r]; if (!c) continue;
      gl.colorMask(false, false, false, false); gl.stencilFunc(gl.ALWAYS, 0, 1); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INVERT); this.pArea.use({ ...u, lift, c: [0, 0, 0, 0] }); gl.bindVertexArray(q.v); gl.drawElements(gl.TRIANGLE_FAN, c, gl.UNSIGNED_INT, s * 4); s += c;
      gl.colorMask(true, true, true, true); gl.stencilFunc(gl.EQUAL, 1, 1); gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO); this.pFlat.use({ ...u, rect: [0, 0, 80, 100], lift, c: [...RAIL[r]['map'](v => v / 255 * a), a] }); gl.bindVertexArray(gl.triVAO); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.disable(gl.STENCIL_TEST);
  }

  plan(views, f, o) {
    const gl = this.gl, ui = o.ui, e = o.explode || 0, Z = [0, -30 * e, -10 * e, -20 * e], M = o.mark, a = M ? o.markMix : 0;      // height of top, bottom and the two inner layers
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.ms.fb); gl.viewport(0, 0, this.W, this.H); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0); gl.stencilMask(255); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const md = M ? [0, M === 'power' ? 1 : 0, a] : o.trace > 0 ? [.13, 0, o.trace] : [1, 0, 0];
    for (const v of views) {
      if (!v.on) continue; const b = v.board, u = this.common(v), below = v.V[2] < 0, H = o.run && b.hist; this.clip(v); if (b.hist) this.place(b, f);
      const base = { ...u, f, phase: 0, lift: 0, fixw: 0, minw: 0, ga: 1, fresh: C('fresh'), pose: b.pose, flag: b.flag, byPart: 0, md: [1, 0, 0] };
      const strip = q => { if (q && q.n) { gl.bindVertexArray(q.v); gl.drawArraysInstanced(gl.TRIANGLES, 0, 3, q.n); } };
      const sheet = (lift, alpha) => { if(!o.show[Z.indexOf(lift)] && e>.001) return; this.pSheet.use({ ...u, rect: [-1 / 5.8, -1 / 5.8, 80 + 1 / 5.8, 100 + 1 / 5.8], lift, paper: C('sheet'), edge: C('edge'), line: 2 * ui / v.k, alpha }); gl.bindVertexArray(gl.triVAO); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      const pal = [...C('top'), ...C('bottom'), ...C('inner'), ...C('inner'), ...EXTRA], minw = (M === 'fast' ? 2.03 - 1.1 * a : 2.03) * ui;
      const tracks = (l, lift, phase = 0) => { if (!o.show[l]) return; this.pLine.use({ ...base, minw, pal, md, lift, phase }); strip(b.tracks[l]); if (H) strip(b.gone[l]); };
      const fading = (l, lift) => { if (H && o.show[l] && b.gone[l]) { this.pLine.use({ ...base, minw, pal, lift, phase: 2 }); strip(b.gone[l]); } };
      const vias = (q, phase, lift) => { this.pVia.use({ ...u, f, ui, lift, md, phase, ring: C('ring'), fresh: C('fresh'), core: C('core'), flag: b.flag }); q.forEach(strip); };
      const backs = lift => { this.pLine.use({ ...base, lift, byPart: 1, phase: 3, ga: (1 - a), pal: [...C('back'), ...EXTRA, ...EXTRA].slice(0, 27) }); strip(b.backPads); };
      const parts = () => {
        if (a >= 1) return; const line = this.pLine.use({ ...base, ga: (1 - a) * (o.padShow ?? 1), byPart: 1, pal: [...C('pad'), ...C('fab'), ...C('hole'), ...C('hole'), ...EXTRA], fixw: 1.22 * ui });
        strip(b.outline); line.set({ fixw: 0 }); if (H) { line.set({ phase: 4 }); strip(b.backPads); line.set({ phase: 0 }); } strip(b.pads);
      };
      const K = a > 0 ? simple(this, b) : null, look = (q, x) => { if (q && q.n) { this.pLine.use({ ...base, ga: M === 'power' ? a * (1 - .8 * Math.min(1, 3 * e)) : a, pal: SIMPLE, ...x }); strip(q); } };
      const blocks = () => { if (!K) return; if (M === 'caps') look(K.small); look(K.big); if (M === 'names') look(K.pads); if (M === 'caps') { look(K.capPads); look(K.lines, { minw: 1.5 * ui }); } };
      if (v.art > 0) {
        if (e < .001 && !below) {
          sheet(0, 1); if (M !== 'caps' && M !== 'names') blocks(); if (M === 'power') for (const l of [3, 2, 1, 0]) if (o.show[l]) this.area(b, l, u, 0, a);
          if (H) { if (b.goneAll && o.show.every(Boolean)) { this.pLine.use({ ...base, minw, pal, phase: 2 }); strip(b.goneAll); } else for (const l of [0, 2, 1]) fading(l, 0); vias([b.goneVias], 2, 0); }      // below what is there; all layers in the order of the file, which is the order of the film (pipe/stack.py)
          for (const l of [3, 2, 1, 0]) { tracks(l, 0); if (H) tracks(l, 0, 1); } backs(0); parts(); if (M === 'caps' || M === 'names') blocks();
        } else {
          (below ? [0, 2, 3, 1] : [1, 3, 2, 0]).forEach((l, i) => { if(o.show[l])sheet(Z[l], i ? below ? 1 - .84 * Math.min(1, 6 * e) : .16 * Math.min(1, 6 * e) : 1); if (!o.show[l]) return; if (l === 1) backs(Z[1]); if (l === 0) blocks(); if (o.show[l] && M === 'power') this.area(b, l, u, Z[l], a); fading(l, Z[l]); tracks(l, Z[l]); if (H) tracks(l, Z[l], 1); if (l === 0) parts(); });
        }
        const top = below ? Z[1] : 0; vias([b.vias, H && b.goneVias], 0, top); if (H) vias([b.vias, b.goneVias], 1, top);
      }
      if (v.page && v.pageAlpha > 0) { this.pPage.use({ ...u, rect: [-1 / 5.8, -1 / 5.8, 80 + 1 / 5.8, 100 + 1 / 5.8], lift: 0, page: v.page, alpha: v.pageAlpha }); gl.bindVertexArray(gl.triVAO); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
    gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
  }

  // w = [full, bare, plan] weights that sum to one
  render(views, w, f, o) {
    const gl = this.gl, need = [w[0] > .001, w[1] > .001, w[2] > .001];
    this.jit = gl.xFloat && o.jitter || [0, 0]; this.up = 24 * (o.explode || 0);
    if (need[0] || need[1]) for (const v of views) if (v.on) { const top = v.V[2] >= 0; this.artwork(v.board, top ? 'top' : 'bottom', this.artW); this.lean(v.board, top); }      // pictures of the board are made before anything is drawn
    // each layer on its own; a still picture gathers many slightly shifted ones, in linear light where that is kept
    const half = { internal: gl.RGBA16F, type: gl.HALF_FLOAT }, L = {};
    [['Full', () => this.solid(views, 1)], ['Bare', () => this.solid(views, 0)], ['Plan', () => this.plan(views, f, o)]].forEach(([k, paint], i) => {
      if (!need[i]) return; const big = i < 2 && gl.wide, t = this.tgt('t' + k, this.W, this.H, big ? half : undefined); paint(); gl.disable(gl.SCISSOR_TEST); (big ? this.wide() : this.ms).resolve(t); L[k] = t;      // copying obeys the clip as well
      if (!o.acc || !gl.xFloat) return; const a = L[k] = this.tgt('a' + k, this.W, this.H, half); gl.bindFramebuffer(gl.FRAMEBUFFER, a.fb); gl.viewport(0, 0, this.W, this.H); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST); gl.bindVertexArray(gl.quadVAO);
      if (o.acc.i > 0) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, 1 / (o.acc.i + 1)); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } else gl.disable(gl.BLEND);
      this.pCopy.use({ src: t }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND);
    });
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(gl.quadVAO);
    const sh = o.shadow; let blurred = null;
    if (sh && (need[0] || need[1])) {
      const q = 4, a = this.tgt('tA', Math.ceil(this.W / q), Math.ceil(this.H / q), { internal: gl.R8, format: gl.RED }), b = this.tgt('tB', a.w, a.h, { internal: gl.R8, format: gl.RED });
      gl.viewport(0, 0, a.w, a.h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, a.fb); this.pBlur.use({ src: L.Full || L.Bare, dir: [1 / this.W, 0], sigma: sh.sigma, pick: 1 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb); this.pBlur.use({ src: a, dir: [0, 1 / this.H], sigma: sh.sigma, pick: 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      blurred = b;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H);
    this.pMix.use({ full: L.Full || this.white, bare: L.Bare || this.white, plan: L.Plan || this.white, shade: blurred || this.white, wide: gl.wide, w, paper: C('paper'), shadow: blurred ? [-sh.dx / this.W, sh.dy / this.H, 0, 1] : [0, 0, 0, 0], shadowC: sh ? sh.color['map'](v => v / 255) : [0, 0, 0] });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
export const norm = v => { const l = Math.hypot(...v); return v['map'](x => x / l); };

// rotation for azimuth a and tilt t (degrees, 0 = straight from above); column-major for the shader
export function rotation(a, t) {
  a *= Math.PI / 180; t *= Math.PI / 180;
  const c = Math.cos(a), s = Math.sin(a), C = Math.cos(t), S = Math.sin(t);
  // rows: right, up, towards the viewer
  return { R: [c, s * C, -s * S, -s, c * C, -c * S, 0, S, C], V: [-s * S, -c * S, C] };
}
