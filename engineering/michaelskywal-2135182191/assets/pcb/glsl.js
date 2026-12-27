// Shared shader code. World space: x right, y up the board, z out of the component side, origin at the board centre (mm).
export const PROJ = `
uniform mat3 R; uniform vec2 ctr,res,jit; uniform float k;
vec4 proj(vec3 w){ vec3 v=R*w; vec2 p=ctr+jit+vec2(v.x,-v.y)*k; return vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,-v.z/200.,1.); }
vec3 wpos(vec2 m,float z){ return vec3(m.x-40.,50.-m.y,z); }`;

export const COLOR = `
float p5(float x){ x=clamp(x,0.,1.); float y=x*x; return y*y*x; }      // never a power of a negative number
float bell(float x){ return exp(-x*x); }
vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
vec3 enc(vec3 c){ c=clamp(c,0.,1.); return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }`;

// The three square lamps of the post, 400 mm away and fixed to the board. All values per lamp in x, y, z.
export const LAMPS = `
uniform vec3 lampP[12],lampC[3],lampR,lampK,lampS; uniform float amb;      // corners, middles, radiance, power, half width as a sine
vec3 falls(vec3 p,vec3 n){      // light on a surface; 1 = white paper on the open board
  vec3 o; for(int i=0;i<3;i++){ vec3 d=lampC[i]-p; float r=dot(d,d); d*=inversesqrt(r); float c=dot(d,n),s=lampS[i]; c=c<-s?0.:c>s?c:(c+s)*(c+s)/(4.*s); o[i]=c*dot(d,normalize(lampC[i]))/r; } return o*lampK;
}
float edge(vec3 a,vec3 b){ float x=dot(a,b),y=abs(x),v=(.8543985+(.4965155+.0145206*y)*y)/(3.417594+(4.1616724+y)*y); return (a.x*b.y-a.y*b.x)*(x>0.?v:.5*inversesqrt(max(1.-x*x,1e-7))-v); }
// mirrored light of a rough surface (GGX, a = roughness squared). In the space of half vector slopes a lamp is a polygon under a cosine lobe, which has a closed form
vec3 gloss(vec3 p,vec3 n,vec3 v,float a,out vec3 fr){
  vec3 t=normalize(abs(n.z)<.9?cross(n,vec3(0.,0.,1.)):cross(n,vec3(0.,1.,0.))),b=cross(n,t),o; float nv=max(dot(n,v),.03),ia=1./a,a2=a*a;
  for(int i=0;i<3;i++){
    vec3 q[4]; for(int j=0;j<4;j++){ vec3 h=normalize(lampP[4*i+j]-p)+v; q[j]=normalize(vec3(dot(h,t)*ia,dot(h,b)*ia,max(dot(h,n),.004))); }
    float s=abs(edge(q[0],q[1])+edge(q[1],q[2])+edge(q[2],q[3])+edge(q[3],q[0])),w=lampS[i];
    vec3 l=normalize(lampC[i]-p),h=normalize(l+v); float nl=dot(n,l),vh=max(dot(v,h),0.); nl=nl<-w?0.:nl>w?nl:(nl+w)*(nl+w)/(4.*w);
    o[i]=s*2.*nl*vh/(max(dot(n,h),.05)*(nv*sqrt(nl*nl*(1.-a2)+a2)+nl*sqrt(nv*nv*(1.-a2)+a2))); fr[i]=p5(1.-vh);
  }
  return o*lampR;
}`;

export const NOISE = `
float h1(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }`;
