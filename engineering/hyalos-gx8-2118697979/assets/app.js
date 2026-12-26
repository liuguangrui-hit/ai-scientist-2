(()=>{var pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bh=0,ql=1,Sh=2;var Yl=1,Th=2,Nn=3,wn=0,Fe=1,Ne=2,Kn=0,Ei=1,Fr=2,$l=3,Zl=4,wh=5,oi=100,Eh=101,Ah=102,Ch=103,Rh=104,Ph=200,Ih=201,Lh=202,Dh=203,Ao=204,Co=205,Uh=206,Fh=207,Nh=208,Oh=209,Bh=210,kh=211,zh=212,Vh=213,Gh=214,sa=0,ra=1,oa=2,Ai=3,aa=4,la=5,ca=6,ha=7,Kl=0,Hh=1,Wh=2,Jn=0,Xh=1,qh=2,Yh=3,ua=4,$h=5,Zh=6,Kh=7;var Jl=300,Ui=301,Fi=302,Rs=303,da=304,Nr=306,Ro=1e3,ri=1001,Po=1002,je=1003,Jh=1004;var Or=1005;var Qe=1006,fa=1007;var gi=1008;var An=1009,jl=1010,Ql=1011,Ps=1012,pa=1013,_i=1014,Cn=1015,Is=1016,ma=1017,ga=1018,Ls=1020,tc=35902,ec=35899,nc=1021,ic=1022,en=1023,ps=1026,Ds=1027,_a=1028,xa=1029,sc=1030,ya=1031;var va=1033,Br=33776,kr=33777,zr=33778,Vr=33779,Ma=35840,ba=35841,Sa=35842,Ta=35843,wa=36196,Ea=37492,Aa=37496,Ca=37808,Ra=37809,Pa=37810,Ia=37811,La=37812,Da=37813,Ua=37814,Fa=37815,Na=37816,Oa=37817,Ba=37818,ka=37819,za=37820,Va=37821,Ga=36492,Ha=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,$a=36286;var sr=2300,Io=2301,Eo=2302,Fl=2400,Nl=2401,Ol=2402;var jh=3200,Qh=3201;var rc=0,tu=1,jn="",Ye="srgb",Ci="srgb-linear",rr="linear",ae="srgb";var Ti=7680;var Bl=519,eu=512,nu=513,iu=514,oc=515,su=516,ru=517,ou=518,au=519,Lo=35044,Us=35048;var ac="300 es",Tn=2e3,or=2001;var In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gc=1234567,ds=Math.PI/180,ms=180/Math.PI;function Pn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function _d(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xd(i,t,e){return i!==t?(e-i)/(t-i):0}function er(i,t,e){return(1-e)*i+e*t}function yd(i,t,e,n){return er(i,t,1-Math.exp(-e*n))}function vd(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function Md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Td(i,t){return i+Math.random()*(t-i)}function wd(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(Gc=i);let t=Gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ad(i){return i*ds}function Cd(i){return i*ms}function Rd(i){return(i&i-1)===0&&i!==0}function Pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),m=o((t-n)/2),h=r((n-t)/2),y=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*d,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*y,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*y,a*c);break;case"ZYZ":i.set(l*y,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cc={DEG2RAD:ds,RAD2DEG:ms,generateUUID:Pn,clamp:qt,euclideanModulo:lc,mapLinear:_d,inverseLerp:xd,lerp:er,damp:yd,pingpong:vd,smoothstep:Md,smootherstep:bd,randInt:Sd,randFloat:Td,randFloatSpread:wd,seededRandom:Ed,degToRad:Ad,radToDeg:Cd,isPowerOfTwo:Rd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Id,setQuaternionFromProperEuler:Ld,normalize:oe,denormalize:Sn},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],h=r[o+1],y=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=m,t[e+1]=h,t[e+2]=y,t[e+3]=x;return}if(d!==x||l!==m||c!==h||u!==y){let g=1-a,p=l*m+c*h+u*y+d*x,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let I=Math.sqrt(S),C=Math.atan2(I,p*w);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}let M=a*w;if(l=l*g+m*M,c=c*g+h*M,u=u*g+y*M,d=d*g+x*M,g===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],m=r[o+1],h=r[o+2],y=r[o+3];return t[e]=a*y+u*d+l*h-c*m,t[e+1]=l*y+u*m+c*d-a*h,t[e+2]=c*y+u*h+a*m-l*d,t[e+3]=u*y-a*d-l*m-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),m=l(n/2),h=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=m*u*d+c*h*y,this._y=c*h*d-m*u*y,this._z=c*u*y+m*h*d,this._w=c*u*d-m*h*y;break;case"YXZ":this._x=m*u*d+c*h*y,this._y=c*h*d-m*u*y,this._z=c*u*y-m*h*d,this._w=c*u*d+m*h*y;break;case"ZXY":this._x=m*u*d-c*h*y,this._y=c*h*d+m*u*y,this._z=c*u*y+m*h*d,this._w=c*u*d-m*h*y;break;case"ZYX":this._x=m*u*d-c*h*y,this._y=c*h*d+m*u*y,this._z=c*u*y-m*h*d,this._w=c*u*d+m*h*y;break;case"YZX":this._x=m*u*d+c*h*y,this._y=c*h*d+m*u*y,this._z=c*u*y-m*h*d,this._w=c*u*d-m*h*y;break;case"XZY":this._x=m*u*d-c*h*y,this._y=c*h*d-m*u*y,this._z=c*u*y+m*h*d,this._w=c*u*d+m*h*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],m=n+a+d;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new F,Hc=new tn,Xt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],m=n[2],h=n[5],y=n[8],x=s[0],g=s[3],p=s[6],w=s[1],S=s[4],M=s[7],I=s[2],C=s[5],A=s[8];return r[0]=o*x+a*w+l*I,r[3]=o*g+a*S+l*C,r[6]=o*p+a*M+l*A,r[1]=c*x+u*w+d*I,r[4]=c*g+u*S+d*C,r[7]=c*p+u*M+d*A,r[2]=m*x+h*w+y*I,r[5]=m*g+h*S+y*C,r[8]=m*p+h*M+y*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,m=a*l-u*r,h=c*r-o*l,y=e*d+n*m+s*h;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=m*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ll.makeScale(t,e)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Xt;function hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=ar("canvas");return i.style.display="block",i}var Wc={};function gs(i){i in Wc||(Wc[i]=!0,console.warn(i))}function cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Qt=Dd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=ar("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,_s=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cl(s[o].image)):r.push(cl(s[o]))}else r=cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,hl=new F,Ze=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=Qe,o=gi,a=en,l=An,c=i.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Pn(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Jl;Ze.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],m=l[1],h=l[5],y=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(d-x)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+x)<.1&&Math.abs(y+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(h+1)/2,I=(p+1)/2,C=(u+m)/4,A=(d+x)/4,_=(y+g)/4;return S>M&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=A/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=_/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-y)*(g-y)+(d-x)*(d-x)+(m-u)*(m-u));return Math.abs(w)<.001&&(w=1),this.x=(g-y)/w,this.y=(d-x)/w,this.z=(m-u)/w,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ze(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Kr.subVectors(this.max,Ws),Ki.subVectors(t.a,Ws),Ji.subVectors(t.b,Ws),ji.subVectors(t.c,Ws),Qn.subVectors(Ji,Ki),ti.subVectors(ji,Ji),vi.subVectors(Ki,ji);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-vi.z,vi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!ul(e,Ki,Ji,ji,Kr)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Ki,Ji,ji,Kr))?!1:(Jr.crossVectors(Qn,ti),e=[Jr.x,Jr.y,Jr.z],ul(e,Ki,Ji,ji,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,Zr=new Dn,Ki=new F,Ji=new F,ji=new F,Qn=new F,ti=new F,vi=new F,Ws=new F,Kr=new F,Jr=new F,Mi=new F;function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Nd=new Dn,Xs=new F,dl=new F,Xn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(dl)),this.expandByPoint(Xs.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zn=new F,fl=new F,jr=new F,ei=new F,pl=new F,Qr=new F,ml=new F,ai=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=ei.dot(this.direction),l=-ei.dot(jr),c=ei.lengthSq(),u=Math.abs(1-o*o),d,m,h,y;if(u>0)if(d=o*l-a,m=o*a-l,y=r*u,d>=0)if(m>=-y)if(m<=y){let x=1/u;d*=x,m*=x,h=d*(d+o*m+2*a)+m*(o*d+m+2*l)+c}else m=r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*l)+c;else m=-r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*l)+c;else m<=-y?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+m*(m+2*l)+c):m<=y?(d=0,m=Math.min(Math.max(-r,-l),r),h=m*(m+2*l)+c):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+m*(m+2*l)+c);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fl).addScaledVector(jr,m),h}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){pl.subVectors(e,t),Qr.subVectors(n,t),ml.crossVectors(pl,Qr);let o=this.direction.dot(ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);let l=a*this.direction.dot(Qr.crossVectors(ei,Qr));if(l<0)return null;let c=a*this.direction.dot(pl.cross(ei));if(c<0||l+c>o)return null;let u=-a*ei.dot(ml);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,o,a,l,c,u,d,m,h,y,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,m,h,y,x,g)}set(t,e,n,s,r,o,a,l,c,u,d,m,h,y,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=m,p[3]=h,p[7]=y,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=o*u,h=o*d,y=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+y*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=y+h*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,h=l*d,y=c*u,x=c*d;e[0]=m+x*a,e[4]=y*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-y,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,h=l*d,y=c*u,x=c*d;e[0]=m-x*a,e[4]=-o*d,e[8]=y+h*a,e[1]=h+y*a,e[5]=o*u,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,h=o*d,y=a*u,x=a*d;e[0]=l*u,e[4]=y*c-h,e[8]=m*c+x,e[1]=l*d,e[5]=x*c+m,e[9]=h*c-y,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,h=o*c,y=a*l,x=a*c;e[0]=l*u,e[4]=x-m*d,e[8]=y*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+y,e[10]=m-x*d}else if(t.order==="XZY"){let m=o*l,h=o*c,y=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=m*d+x,e[5]=o*u,e[9]=h*d-y,e[2]=y*d-h,e[6]=a*u,e[10]=x*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ni.crossVectors(n,ln),ni.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ni.crossVectors(n,ln)),ni.normalize(),to.crossVectors(ln,ni),s[0]=ni.x,s[4]=to.x,s[8]=ln.x,s[1]=ni.y,s[5]=to.y,s[9]=ln.y,s[2]=ni.z,s[6]=to.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],m=n[9],h=n[13],y=n[2],x=n[6],g=n[10],p=n[14],w=n[3],S=n[7],M=n[11],I=n[15],C=s[0],A=s[4],_=s[8],f=s[12],b=s[1],E=s[5],L=s[9],D=s[13],U=s[2],N=s[6],V=s[10],st=s[14],H=s[3],at=s[7],rt=s[11],ut=s[15];return r[0]=o*C+a*b+l*U+c*H,r[4]=o*A+a*E+l*N+c*at,r[8]=o*_+a*L+l*V+c*rt,r[12]=o*f+a*D+l*st+c*ut,r[1]=u*C+d*b+m*U+h*H,r[5]=u*A+d*E+m*N+h*at,r[9]=u*_+d*L+m*V+h*rt,r[13]=u*f+d*D+m*st+h*ut,r[2]=y*C+x*b+g*U+p*H,r[6]=y*A+x*E+g*N+p*at,r[10]=y*_+x*L+g*V+p*rt,r[14]=y*f+x*D+g*st+p*ut,r[3]=w*C+S*b+M*U+I*H,r[7]=w*A+S*E+M*N+I*at,r[11]=w*_+S*L+M*V+I*rt,r[15]=w*f+S*D+M*st+I*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],m=t[10],h=t[14],y=t[3],x=t[7],g=t[11],p=t[15];return y*(+r*l*d-s*c*d-r*a*m+n*c*m+s*a*h-n*l*h)+x*(+e*l*h-e*c*m+r*o*m-s*o*h+s*c*u-r*l*u)+g*(+e*c*d-e*a*h-r*o*d+n*o*h+r*a*u-n*c*u)+p*(-s*a*u-e*l*d+e*a*m+s*o*d-n*o*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],m=t[10],h=t[11],y=t[12],x=t[13],g=t[14],p=t[15],w=d*g*c-x*m*c+x*l*h-a*g*h-d*l*p+a*m*p,S=y*m*c-u*g*c-y*l*h+o*g*h+u*l*p-o*m*p,M=u*x*c-y*d*c+y*a*h-o*x*h-u*a*p+o*d*p,I=y*d*l-u*x*l-y*a*m+o*x*m+u*a*g-o*d*g,C=e*w+n*S+s*M+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return t[0]=w*A,t[1]=(x*m*r-d*g*r-x*s*h+n*g*h+d*s*p-n*m*p)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,t[3]=(d*l*r-a*m*r-d*s*c+n*m*c+a*s*h-n*l*h)*A,t[4]=S*A,t[5]=(u*g*r-y*m*r+y*s*h-e*g*h-u*s*p+e*m*p)*A,t[6]=(y*l*r-o*g*r-y*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*m*r-u*l*r+u*s*c-e*m*c-o*s*h+e*l*h)*A,t[8]=M*A,t[9]=(y*d*r-u*x*r-y*n*h+e*x*h+u*n*p-e*d*p)*A,t[10]=(o*x*r-y*a*r+y*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*h-e*a*h)*A,t[12]=I*A,t[13]=(u*x*s-y*d*s+y*n*m-e*x*m-u*n*g+e*d*g)*A,t[14]=(y*a*s-o*x*s-y*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*d*s-u*a*s+u*n*l-e*d*l-o*n*m+e*a*m)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,m=r*c,h=r*u,y=r*d,x=o*u,g=o*d,p=a*d,w=l*c,S=l*u,M=l*d,I=n.x,C=n.y,A=n.z;return s[0]=(1-(x+p))*I,s[1]=(h+M)*I,s[2]=(y-S)*I,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(m+p))*C,s[6]=(g+w)*C,s[7]=0,s[8]=(y+S)*A,s[9]=(g-w)*A,s[10]=(1-(m+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,u=1/o,d=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),m=(e+t)/(e-t),h=(n+s)/(n-s),y,x;if(l)y=r/(o-r),x=o*r/(o-r);else if(a===Tn)y=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===or)y=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Tn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),m=-(e+t)/(e-t),h=-(n+s)/(n-s),y,x;if(l)y=1/(o-r),x=o/(o-r);else if(a===Tn)y=-2/(o-r),x=-(o+r)/(o-r);else if(a===or)y=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new F,Mn=new Zt,Od=new F(0,0,0),Bd=new F(1,1,1),ni=new F,to=new F,ln=new F,Yc=new Zt,$c=new tn,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],m=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Zc=new F,ts=new tn,Vn=new Zt,eo=new F,qs=new F,zd=new F,Vd=new tn,Kc=new F(1,0,0),Jc=new F(0,1,0),jc=new F(0,0,1),Qc={type:"added"},Gd={type:"removed"},es={type:"childadded",child:null},gl={type:"childremoved",child:null},De=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new En,n=new tn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Xt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(qs,eo,this.up):Vn.lookAt(eo,qs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Vn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),m=o(t.skeletons),h=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new F(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new F,Gn=new F,_l=new F,Hn=new F,ns=new F,is=new F,th=new F,xl=new F,yl=new F,vl=new F,Ml=new de,bl=new de,Sl=new de,Rn=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Gn.subVectors(n,e),_l.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Gn),l=bn.dot(_l),c=Gn.dot(Gn),u=Gn.dot(_l),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,h=(c*l-a*u)*m,y=(o*u-a*l)*m;return r.set(1-h-y,y,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Gn.subVectors(t,e),bn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),bn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),xl.subVectors(t,n);let l=ns.dot(xl),c=is.dot(xl);if(l<=0&&c<=0)return e.copy(n);yl.subVectors(t,s);let u=ns.dot(yl),d=is.dot(yl);if(u>=0&&d<=u)return e.copy(s);let m=l*d-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ns,o);vl.subVectors(t,r);let h=ns.dot(vl),y=is.dot(vl);if(y>=0&&h<=y)return e.copy(r);let x=h*c-l*y;if(x<=0&&c>=0&&y<=0)return a=c/(c-y),e.copy(n).addScaledVector(is,a);let g=u*y-h*d;if(g<=0&&d-u>=0&&h-y>=0)return th.subVectors(r,s),a=(d-u)/(d-u+(h-y)),e.copy(s).addScaledVector(th,a);let p=1/(g+x+m);return o=x*p,a=m*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},no={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=lc(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Qt.workingToColorSpace(Be.copy(this),t),Math.round(qt(Be.r*255,0,255))*65536+Math.round(qt(Be.g*255,0,255))*256+Math.round(qt(Be.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ye){Qt.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(no);let n=er(ii.h,no.h,e),s=er(ii.s,no.s,e),r=er(ii.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Kt;Kt.NAMES=hu;var Hd=0,Un=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ei,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new F,io=new ht,Wd=0,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}};var cr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=0,gn=new Zt,wl=new De,ss=new F,cn=new Dn,Ys=new Dn,Le=new F,ie=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(cn.min,Ys.min),cn.expandByPoint(Le),Le.addVectors(cn.max,Ys.max),cn.expandByPoint(Le)):(cn.expandByPoint(Ys.min),cn.expandByPoint(Ys.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Le.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(t,c),Le.add(ss)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new F,l[_]=new F;let c=new F,u=new F,d=new F,m=new ht,h=new ht,y=new ht,x=new F,g=new F;function p(_,f,b){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,f),d.fromBufferAttribute(n,b),m.fromBufferAttribute(r,_),h.fromBufferAttribute(r,f),y.fromBufferAttribute(r,b),u.sub(c),d.sub(c),h.sub(m),y.sub(m);let E=1/(h.x*y.y-y.x*h.y);isFinite(E)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(d,-h.y).multiplyScalar(E),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-y.x).multiplyScalar(E),a[_].add(x),a[f].add(x),a[b].add(x),l[_].add(g),l[f].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let _=0,f=w.length;_<f;++_){let b=w[_],E=b.start,L=b.count;for(let D=E,U=E+L;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new F,M=new F,I=new F,C=new F;function A(_){I.fromBufferAttribute(s,_),C.copy(I);let f=a[_];S.copy(f),S.sub(I.multiplyScalar(I.dot(f))).normalize(),M.crossVectors(C,f);let E=M.dot(l[_])<0?-1:1;o.setXYZW(_,S.x,S.y,S.z,E)}for(let _=0,f=w.length;_<f;++_){let b=w[_],E=b.start,L=b.count;for(let D=E,U=E+L;D<U;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let m=0,h=t.count;m<h;m+=3){let y=t.getX(m+0),x=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,h=e.count;m<h;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,m=new c.constructor(l.length*u),h=0,y=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let p=0;p<u;p++)m[y++]=c[h++]}return new me(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let m=c[u],h=t(m,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,m=c.length;d<m;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let m=0,h=d.length;m<h;m++)u.push(d[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Zt,bi=new ai,so=new Xn,nh=new F,ro=new F,oo=new F,ao=new F,El=new F,lo=new F,ih=new F,co=new F,fe=class extends De{constructor(t=new ie,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(El.fromBufferAttribute(d,t),o?lo.addScaledVector(El,u):lo.addScaledVector(El.sub(e),u))}e.add(lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(so.containsPoint(bi.origin)===!1&&(bi.intersectSphere(so,nh)===null||bi.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),bi.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,x=m.length;y<x;y++){let g=m[y],p=o[g.materialIndex],w=Math.max(g.start,h.start),S=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let M=w,I=S;M<I;M+=3){let C=a.getX(M),A=a.getX(M+1),_=a.getX(M+2);s=ho(this,p,t,n,c,u,d,C,A,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=y,p=x;g<p;g+=3){let w=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=ho(this,o,t,n,c,u,d,w,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,x=m.length;y<x;y++){let g=m[y],p=o[g.materialIndex],w=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let M=w,I=S;M<I;M+=3){let C=M,A=M+1,_=M+2;s=ho(this,p,t,n,c,u,d,C,A,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=y,p=x;g<p;g+=3){let w=g,S=g+1,M=g+2;s=ho(this,o,t,n,c,u,d,w,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function qd(i,t,e,n,s,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===wn,a),l===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ro),i.getVertexPosition(l,oo),i.getVertexPosition(c,ao);let u=qd(i,t,e,n,ro,oo,ao,ih);if(u){let d=new F;Rn.getBarycoord(ih,ro,oo,ao,d),s&&(u.uv=Rn.getInterpolatedAttribute(s,a,l,c,d,new ht)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,a,l,c,d,new ht)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new F,materialIndex:0};Rn.getNormal(ro,oo,ao,m.normal),u.face=m,u.barycoord=d}return u}var Fn=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],m=0,h=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function y(x,g,p,w,S,M,I,C,A,_,f){let b=M/A,E=I/_,L=M/2,D=I/2,U=C/2,N=A+1,V=_+1,st=0,H=0,at=new F;for(let rt=0;rt<V;rt++){let ut=rt*E-D;for(let xt=0;xt<N;xt++){let ft=xt*b-L;at[x]=ft*w,at[g]=ut*S,at[p]=U,c.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[p]=C>0?1:-1,u.push(at.x,at.y,at.z),d.push(xt/A),d.push(1-rt/_),st+=1}}for(let rt=0;rt<_;rt++)for(let ut=0;ut<A;ut++){let xt=m+ut+N*rt,ft=m+ut+N*(rt+1),yt=m+(ut+1)+N*(rt+1),j=m+(ut+1)+N*rt;l.push(xt,ft,j),l.push(ft,yt,j),H+=6}a.addGroup(h,H,f),h+=H,m+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var uu={clone:Ni,merge:Ge},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ur=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new F,sh=new ht,rh=new ht,ke=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,No=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new ke(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new ke(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new ke(rs,os,t,e);a.layers=this.layers,this.add(a);let l=new ke(rs,os,t,e);l.layers=this.layers,this.add(l);let c=new ke(rs,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,m,h),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},dr=class extends Ze{constructor(t=[],e=Ui,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Kn});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Qe),new No(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ne=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=u.position.distanceTo(d.position),h=.02,y=.005;c.inputState.pinching&&m>h+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=h-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var fr=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new F,pr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vs=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},as,$s=new F,ls=new F,cs=new F,hs=new ht,Zs=new ht,du=new Zt,uo=new F,Ks=new F,fo=new F,oh=new ht,Al=new ht,ah=new ht,mr=class extends De{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new pr(n,3,0,!1)),as.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=as,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;po(uo.set(-.5,-.5,0),cs,o,ls,s,r),po(Ks.set(.5,-.5,0),cs,o,ls,s,r),po(fo.set(.5,.5,0),cs,o,ls,s,r),oh.set(0,0),Al.set(1,0),ah.set(1,1);let a=t.ray.intersectTriangle(uo,Ks,fo,!1,$s);if(a===null&&(po(Ks.set(-.5,.5,0),cs,o,ls,s,r),Al.set(0,1),a=t.ray.intersectTriangle(uo,fo,Ks,!1,$s),a===null))return;let l=t.ray.origin.distanceTo($s);l<t.near||l>t.far||e.push({distance:l,point:$s.clone(),uv:Rn.getInterpolation($s,uo,Ks,fo,oh,Al,ah,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function po(i,t,e,n,s,r){hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*hs.x-s*hs.y,Zs.y=s*hs.x+r*hs.y):Zs.copy(hs),i.copy(t),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(du)}var Ms=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,u=je,d,m){super(null,o,a,l,c,u,s,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new Zt,lh=new Zt,mo=[],ch=new Dn,Jd=new Zt,Js=new fe,js=new Xn,li=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),ch.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),js.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),lh.multiplyMatrices(n,us),Js.matrixWorld=lh,Js.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,_a,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cl=new F,jd=new F,Qd=new Xt,$e=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cl.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Xn,tf=new ht(.5,.5),go=new F,bs=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,o=new $e){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],m=r[6],h=r[7],y=r[8],x=r[9],g=r[10],p=r[11],w=r[12],S=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-o,h-u,p-y,I-w).normalize(),s[1].setComponents(c+o,h+u,p+y,I+w).normalize(),s[2].setComponents(c+a,h+d,p+x,I+S).normalize(),s[3].setComponents(c-a,h-d,p-x,I-S).normalize(),n)s[4].setComponents(l,m,g,M).normalize(),s[5].setComponents(c-l,h-m,p-g,I-M).normalize();else if(s[4].setComponents(c-l,h-m,p-g,I-M).normalize(),e===Tn)s[5].setComponents(c+l,h+m,p+g,I+M).normalize();else if(e===or)s[5].setComponents(l,m,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);let e=tf.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ve=class extends Un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new F,zo=new F,hh=new Zt,Qs=new ai,_o=new Xn,Rl=new F,uh=new F,_n=class extends De{constructor(t=new ie,e=new Ve){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ko.fromBufferAttribute(e,s-1),zo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ko.distanceTo(zo);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;hh.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(hh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let x=h,g=y-1;x<g;x+=c){let p=u.getX(x),w=u.getX(x+1),S=xo(this,t,Qs,l,p,w,x);S&&e.push(S)}if(this.isLineLoop){let x=u.getX(y-1),g=u.getX(h),p=xo(this,t,Qs,l,x,g,y-1);p&&e.push(p)}}else{let h=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=h,g=y-1;x<g;x+=c){let p=xo(this,t,Qs,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=xo(this,t,Qs,l,y-1,h,y-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ko.fromBufferAttribute(a,s),zo.fromBufferAttribute(a,r),e.distanceSqToSegment(ko,zo,Rl,uh)>n)return;Rl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rl);if(!(c<t.near||c>t.far))return{distance:c,point:uh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dh=new F,fh=new F,qn=class extends _n{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dh.fromBufferAttribute(e,s),fh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dh.distanceTo(fh);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ss=class extends Ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends Ze{constructor(t,e,n=_i,s,r,o,a=je,l=je,c,u=ps,d=1){if(u!==ps&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var we=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],h=[],y=0,x=[],g=n/2,p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(h,2));function w(){let M=new F,I=new F,C=0,A=(e-t)/n;for(let _=0;_<=r;_++){let f=[],b=_/r,E=b*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,U=D*l+a,N=Math.sin(U),V=Math.cos(U);I.x=E*N,I.y=-b*n+g,I.z=E*V,d.push(I.x,I.y,I.z),M.set(N,A,V).normalize(),m.push(M.x,M.y,M.z),h.push(D,1-b),f.push(y++)}x.push(f)}for(let _=0;_<s;_++)for(let f=0;f<r;f++){let b=x[f][_],E=x[f+1][_],L=x[f+1][_+1],D=x[f][_+1];(t>0||f!==0)&&(u.push(b,E,D),C+=3),(e>0||f!==r-1)&&(u.push(E,L,D),C+=3)}c.addGroup(p,C,0),p+=C}function S(M){let I=y,C=new ht,A=new F,_=0,f=M===!0?t:e,b=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*b,0),m.push(0,b,0),h.push(.5,.5),y++;let E=y;for(let L=0;L<=s;L++){let U=L/s*l+a,N=Math.cos(U),V=Math.sin(U);A.x=f*V,A.y=g*b,A.z=f*N,d.push(A.x,A.y,A.z),m.push(0,b,0),C.x=N*.5+.5,C.y=V*.5*b+.5,h.push(C.x,C.y),y++}for(let L=0;L<s;L++){let D=I+L,U=E+L;M===!0?u.push(U,U+1,D):u.push(U+1,U,D),_+=3}c.addGroup(p,_,M===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yo=new F,vo=new F,Pl=new F,Mo=new Rn,vr=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ds*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),m={},h=[];for(let y=0;y<l;y+=3){o?(c[0]=o.getX(y),c[1]=o.getX(y+1),c[2]=o.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:x,b:g,c:p}=Mo;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Mo.getNormal(Pl),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){let S=(w+1)%3,M=d[w],I=d[S],C=Mo[u[w]],A=Mo[u[S]],_=`${M}_${I}`,f=`${I}_${M}`;f in m&&m[f]?(Pl.dot(m[f].normal)<=r&&(h.push(C.x,C.y,C.z),h.push(A.x,A.y,A.z)),m[f]=null):_ in m||(m[_]={index0:c[w],index1:c[S],normal:Pl.clone()})}}for(let y in m)if(m[y]){let{index0:x,index1:g}=m[y];yo.fromBufferAttribute(a,x),vo.fromBufferAttribute(a,g),h.push(yo.x,yo.y,yo.z),h.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new jt(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,h=(o-u)/m;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Zt;for(let h=0;h<=t;h++){let y=h/t;s[h]=this.getTangentAt(y,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(qt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,y))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(qt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],h*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ts=class extends hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,h=c-this.aY;l=m*u-h*d+this.aX,c=m*d+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends Ts{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;m*=u,h*=u,s(o,a,m,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bo=new F,Il=new dc,Ll=new dc,Dl=new dc,Ri=class extends hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),c=bo);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(m),h),g=Math.pow(m.distanceToSquared(u),h);x<1e-4&&(x=1),y<1e-4&&(y=x),g<1e-4&&(g=x),Il.initNonuniformCatmullRom(c.x,d.x,m.x,u.x,y,x,g),Ll.initNonuniformCatmullRom(c.y,d.y,m.y,u.y,y,x,g),Dl.initNonuniformCatmullRom(c.z,d.z,m.z,u.z,y,x,g)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,d.x,m.x,u.x,this.tension),Ll.initCatmullRom(c.y,d.y,m.y,u.y,this.tension),Dl.initCatmullRom(c.z,d.z,m.z,u.z,this.tension));return n.set(Il.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ph(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ef(i,t){let e=1-i;return e*e*t}function nf(i,t){return 2*(1-i)*i*t}function sf(i,t){return i*i*t}function nr(i,t,e,n){return ef(i,t)+nf(i,e)+sf(i,n)}function rf(i,t){let e=1-i;return e*e*e*t}function of(i,t){let e=1-i;return 3*e*e*i*t}function af(i,t){return 3*(1-i)*i*i*t}function lf(i,t){return i*i*i*t}function ir(i,t,e,n,s){return rf(i,t)+of(i,e)+af(i,n)+lf(i,s)}var Mr=class extends hn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends hn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends hn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends hn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends hn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends hn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ph(a,l.x,c.x,u.x,d.x),ph(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Wo=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Ri,CubicBezierCurve:Mr,CubicBezierCurve3:Go,EllipseCurve:Ts,LineCurve:br,LineCurve3:Ho,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:Tr,SplineCurve:wr}),Xo=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wo[s.type]().fromJSON(s))}return this}},ci=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Mr(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ts(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hi=class extends ci{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ci().fromJSON(s))}return this}};function cf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=pf(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let m=e;m<s;m+=e){let h=i[m],y=i[m+1];h<a&&(a=h),y<l&&(l=y),h>u&&(u=h),y>d&&(d=y)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Er(r,o,e,a,l,c,0),o}function fu(i,t,e,n,s){let r;if(s===wf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=mh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=mh(o/n|0,i[o],i[o+1],r);return r&&ws(r,r.next)&&(Cr(r),r=r.next),r}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||Me(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?uf(i,n,s,r):hf(i)){t.push(l.i,i.i,c.i),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=df(Pi(i),t),Er(i,t,e,n,s,r,2)):o===2&&ff(i,t,e,n,s,r):Er(Pi(i),t,e,n,s,r,1);break}}}function hf(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),m=Math.max(s,r,o),h=Math.max(a,l,c),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=m&&y.y>=d&&y.y<=h&&tr(s,a,r,l,o,c,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function uf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,m=o.y,h=Math.min(a,l,c),y=Math.min(u,d,m),x=Math.max(a,l,c),g=Math.max(u,d,m),p=kl(h,y,t,e,n),w=kl(x,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=w;){if(S.x>=h&&S.x<=x&&S.y>=y&&S.y<=g&&S!==s&&S!==o&&tr(a,u,l,d,c,m,S.x,S.y)&&Me(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=h&&M.x<=x&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&tr(a,u,l,d,c,m,M.x,M.y)&&Me(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=x&&S.y>=y&&S.y<=g&&S!==s&&S!==o&&tr(a,u,l,d,c,m,S.x,S.y)&&Me(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=w;){if(M.x>=h&&M.x<=x&&M.y>=y&&M.y<=g&&M!==s&&M!==o&&tr(a,u,l,d,c,m,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function df(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ws(n,s)&&mu(n,e,e.next,s)&&Ar(n,s)&&Ar(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return Pi(e)}function ff(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bf(o,a)){let l=gu(o,a);o=Pi(o,o.next),l=Pi(l,l.next),Er(o,t,e,n,s,r,0),Er(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=fu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mf(c))}s.sort(mf);for(let r=0;r<s.length;r++)e=gf(s[r],e);return e}function mf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gf(i,t){let e=_f(i,t);if(!e)return t;let n=gu(e,i);return Pi(n,n.next),Pi(e,e.next)}function _f(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ws(i,e))return e;do{if(ws(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ar(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&xf(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function xf(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function yf(i,t,e,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vf(s)}function vf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function tr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pu(i,t,e,n,s,r,o,a)}function bf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sf(i,t)&&(Ar(i,t)&&Ar(t,i)&&Tf(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||ws(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ws(i,t){return i.x===t.x&&i.y===t.y}function mu(i,t,e,n){let s=To(Me(i,t,e)),r=To(Me(i,t,n)),o=To(Me(e,n,i)),a=To(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&So(i,e,t)||r===0&&So(i,n,t)||o===0&&So(e,i,n)||a===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function Sf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ar(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Tf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gu(i,t){let e=zl(i.i,i.x,i.y),n=zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){let s=zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vl=class{static triangulate(t,e,n=2){return cf(t,e,n)}},wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gh(t),_h(n,t);let o=t.length;e.forEach(gh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_h(n,e[l]);let a=Vl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends ie{constructor(t=new hi([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ef,S,M=!1,I,C,A,_;p&&(S=p.getSpacedPoints(u),M=!0,m=!1,I=p.computeFrenetFrames(u,!1),C=new F,A=new F,_=new F),m||(g=0,h=0,y=0,x=0);let f=a.extractPoints(c),b=f.shape,E=f.holes;if(!wi.isClockWise(b)){b=b.reverse();for(let k=0,z=E.length;k<z;k++){let Y=E[k];wi.isClockWise(Y)&&(E[k]=Y.reverse())}}function D(k){let Y=10000000000000001e-36,Z=k[0];for(let J=1;J<=k.length;J++){let it=J%k.length,K=k[it],gt=K.x-Z.x,At=K.y-Z.y,P=gt*gt+At*At,T=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(Z.x),Math.abs(Z.y)),O=Y*T*T;if(P<=O){k.splice(it,1),J--;continue}Z=K}}D(b),E.forEach(D);let U=E.length,N=b;for(let k=0;k<U;k++){let z=E[k];b=b.concat(z)}function V(k,z,Y){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(z,Y)}let st=b.length;function H(k,z,Y){let Z,J,it,K=k.x-z.x,gt=k.y-z.y,At=Y.x-k.x,P=Y.y-k.y,T=K*K+gt*gt,O=K*P-gt*At;if(Math.abs(O)>Number.EPSILON){let G=Math.sqrt(T),Q=Math.sqrt(At*At+P*P),X=z.x-gt/G,mt=z.y+K/G,lt=Y.x-P/Q,Mt=Y.y+At/Q,pt=((lt-X)*P-(Mt-mt)*At)/(K*P-gt*At);Z=X+K*pt-k.x,J=mt+gt*pt-k.y;let ct=Z*Z+J*J;if(ct<=2)return new ht(Z,J);it=Math.sqrt(ct/2)}else{let G=!1;K>Number.EPSILON?At>Number.EPSILON&&(G=!0):K<-Number.EPSILON?At<-Number.EPSILON&&(G=!0):Math.sign(gt)===Math.sign(P)&&(G=!0),G?(Z=-gt,J=K,it=Math.sqrt(T)):(Z=K,J=gt,it=Math.sqrt(T/2))}return new ht(Z/it,J/it)}let at=[];for(let k=0,z=N.length,Y=z-1,Z=k+1;k<z;k++,Y++,Z++)Y===z&&(Y=0),Z===z&&(Z=0),at[k]=H(N[k],N[Y],N[Z]);let rt=[],ut,xt=at.concat();for(let k=0,z=U;k<z;k++){let Y=E[k];ut=[];for(let Z=0,J=Y.length,it=J-1,K=Z+1;Z<J;Z++,it++,K++)it===J&&(it=0),K===J&&(K=0),ut[Z]=H(Y[Z],Y[it],Y[K]);rt.push(ut),xt=xt.concat(ut)}let ft;if(g===0)ft=wi.triangulateShape(N,E);else{let k=[],z=[];for(let Y=0;Y<g;Y++){let Z=Y/g,J=h*Math.cos(Z*Math.PI/2),it=y*Math.sin(Z*Math.PI/2)+x;for(let K=0,gt=N.length;K<gt;K++){let At=V(N[K],at[K],it);Pt(At.x,At.y,-J),Z===0&&k.push(At)}for(let K=0,gt=U;K<gt;K++){let At=E[K];ut=rt[K];let P=[];for(let T=0,O=At.length;T<O;T++){let G=V(At[T],ut[T],it);Pt(G.x,G.y,-J),Z===0&&P.push(G)}Z===0&&z.push(P)}}ft=wi.triangulateShape(k,z)}let yt=ft.length,j=y+x;for(let k=0;k<st;k++){let z=m?V(b[k],xt[k],j):b[k];M?(A.copy(I.normals[0]).multiplyScalar(z.x),C.copy(I.binormals[0]).multiplyScalar(z.y),_.copy(S[0]).add(A).add(C),Pt(_.x,_.y,_.z)):Pt(z.x,z.y,0)}for(let k=1;k<=u;k++)for(let z=0;z<st;z++){let Y=m?V(b[z],xt[z],j):b[z];M?(A.copy(I.normals[k]).multiplyScalar(Y.x),C.copy(I.binormals[k]).multiplyScalar(Y.y),_.copy(S[k]).add(A).add(C),Pt(_.x,_.y,_.z)):Pt(Y.x,Y.y,d/u*k)}for(let k=g-1;k>=0;k--){let z=k/g,Y=h*Math.cos(z*Math.PI/2),Z=y*Math.sin(z*Math.PI/2)+x;for(let J=0,it=N.length;J<it;J++){let K=V(N[J],at[J],Z);Pt(K.x,K.y,d+Y)}for(let J=0,it=E.length;J<it;J++){let K=E[J];ut=rt[J];for(let gt=0,At=K.length;gt<At;gt++){let P=V(K[gt],ut[gt],Z);M?Pt(P.x,P.y+S[u-1].y,S[u-1].x+Y):Pt(P.x,P.y,d+Y)}}}$(),ot();function $(){let k=s.length/3;if(m){let z=0,Y=st*z;for(let Z=0;Z<yt;Z++){let J=ft[Z];Ct(J[2]+Y,J[1]+Y,J[0]+Y)}z=u+g*2,Y=st*z;for(let Z=0;Z<yt;Z++){let J=ft[Z];Ct(J[0]+Y,J[1]+Y,J[2]+Y)}}else{for(let z=0;z<yt;z++){let Y=ft[z];Ct(Y[2],Y[1],Y[0])}for(let z=0;z<yt;z++){let Y=ft[z];Ct(Y[0]+st*u,Y[1]+st*u,Y[2]+st*u)}}n.addGroup(k,s.length/3-k,0)}function ot(){let k=s.length/3,z=0;Et(N,z),z+=N.length;for(let Y=0,Z=E.length;Y<Z;Y++){let J=E[Y];Et(J,z),z+=J.length}n.addGroup(k,s.length/3-k,1)}function Et(k,z){let Y=k.length;for(;--Y>=0;){let Z=Y,J=Y-1;J<0&&(J=k.length-1);for(let it=0,K=u+g*2;it<K;it++){let gt=st*it,At=st*(it+1),P=z+Z+gt,T=z+J+gt,O=z+J+At,G=z+Z+At;Ft(P,T,O,G)}}}function Pt(k,z,Y){l.push(k),l.push(z),l.push(Y)}function Ct(k,z,Y){$t(k),$t(z),$t(Y);let Z=s.length/3,J=w.generateTopUV(n,s,Z-3,Z-2,Z-1);v(J[0]),v(J[1]),v(J[2])}function Ft(k,z,Y,Z){$t(k),$t(z),$t(Z),$t(z),$t(Y),$t(Z);let J=s.length/3,it=w.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);v(it[0]),v(it[1]),v(it[3]),v(it[1]),v(it[2]),v(it[3])}function $t(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function v(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Af(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wo[s.type]().fromJSON(s)),new i(n,t.options)}},Ef={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],m=t[s*3],h=t[s*3+1],y=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-d),new ht(m,1-y),new ht(x,1-p)]:[new ht(a,1-l),new ht(u,1-d),new ht(h,1-y),new ht(g,1-p)]}};function Af(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yn=class i extends ie{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new F,m=new ht,h=new F,y=new F,x=new F,g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,h.x=p*1,h.y=-g,h.z=p*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,h.x=p*1,h.y=-g,h.z=p*0,y.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(y)}for(let w=0;w<=e;w++){let S=n+w*u*s,M=Math.sin(S),I=Math.cos(S);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*M,d.y=t[C].y,d.z=t[C].x*I,o.push(d.x,d.y,d.z),m.x=w/e,m.y=C/(t.length-1),a.push(m.x,m.y);let A=l[3*C+0]*M,_=l[3*C+1],f=l[3*C+0]*I;c.push(A,_,f)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){let M=S+w*t.length,I=M,C=M+t.length,A=M+t.length+1,_=M+1;r.push(I,C,_),r.push(A,_,C)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var $n=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,m=e/l,h=[],y=[],x=[],g=[];for(let p=0;p<u;p++){let w=p*m-o;for(let S=0;S<c;S++){let M=S*d-r;y.push(M,-w,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let S=w+c*p,M=w+c*(p+1),I=w+1+c*(p+1),C=w+1+c*p;h.push(S,M,C),h.push(M,I,C)}this.setIndex(h),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ui=class i extends ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=t,m=(e-t)/s,h=new F,y=new ht;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),y.x=(h.x/e+1)/2,y.y=(h.y/e+1)/2,u.push(y.x,y.y)}d+=m}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let w=p+g,S=w,M=w+n+1,I=w+n+2,C=w+1;a.push(S,M,C),a.push(M,I,C)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var un=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new F,m=new F,h=[],y=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],S=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let C=I/e;d.x=-t*Math.cos(s+C*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+C*r)*Math.sin(o+S*a),y.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),g.push(C+M,1-S),w.push(c++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let S=u[p][w+1],M=u[p][w],I=u[p+1][w],C=u[p+1][w+1];(p!==0||o>0)&&h.push(S,M,C),(p!==n-1||l<Math.PI)&&h.push(M,I,C)}this.setIndex(h),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Es=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new F,d=new F,m=new F;for(let h=0;h<=n;h++)for(let y=0;y<=s;y++){let x=y/s*r,g=h/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(d,u).normalize(),l.push(m.x,m.y,m.z),c.push(y/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let y=1;y<=s;y++){let x=(s+1)*h+y-1,g=(s+1)*(h-1)+y-1,p=(s+1)*(h-1)+y,w=(s+1)*h+y;o.push(x,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var As=class i extends ie{constructor(t=new Tr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ht,u=new F,d=[],m=[],h=[],y=[];x(),this.setIndex(y),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(h,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),w(),p()}function g(S){u=t.getPointAt(S/e,u);let M=o.normals[S],I=o.binormals[S];for(let C=0;C<=s;C++){let A=C/s*Math.PI*2,_=Math.sin(A),f=-Math.cos(A);l.x=f*M.x+_*I.x,l.y=f*M.y+_*I.y,l.z=f*M.z+_*I.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let I=(s+1)*(S-1)+(M-1),C=(s+1)*S+(M-1),A=(s+1)*S+M,_=(s+1)*(S-1)+M;y.push(I,C,_),y.push(C,A,_)}}function w(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zn=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qo=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*e-n;break;case Ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,l=2*n-e;break;case Ol:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,h=this._weightNext,y=(n-e)/(s-e),x=y*y,g=x*y,p=-m*g+2*m*x-m*y,w=(1+m)*g+(-1.5-2*m)*x+(-.5+m)*y+1,S=(-1-h)*g+(1.5+h)*x+.5*y,M=h*g-h*x;for(let I=0;I!==a;++I)r[I]=p*o[u+I]+w*o[c+I]+S*o[l+I]+M*o[d+I];return r}},Zo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*d+o[l+m]*u;return r}},Ko=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,m=d-n,h=d+n;for(let y=0;y!==n;++y){let x=e[d+y];if(x!==e[m+y]||x!==e[h+y]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,m=o*n;for(let h=0;h!==n;++h)e[m+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Io;var di=class extends dn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=sr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var jo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";var Qo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends dn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=sr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};ta.prototype.ValueTypeName="vector";var ea=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=c.length;d<m;d+=2){let h=c[d],y=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_u=new ea,na=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ir=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ul=new Zt,xh=new F,yh=new F,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(xh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lr=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hl=class extends Gl{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ia=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fc="\\[\\]\\.:\\/",Rf=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",Pf="[^"+fc.replace("\\.","")+"]",If=/((?:WC+[\/:])*)/.source.replace("WC",pc),Lf=/(WCOD+)?/.source.replace("WCOD",Pf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Ff=new RegExp("^"+If+Lf+Df+Uf+"$"),Nf=["material","materials","bones","map"],Wl=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(t){let e=Ff.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Wl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);var vh=new Zt,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new ai(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Mh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,n,e);return n.sort(Mh),n}};function Mh(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],t,e,!0)}}var Cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ur=class extends In{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function mc(i,t,e,n){let s=Of(n);switch(e){case nc:return i*t;case _a:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case ya:return i*t*2/s.components*s.byteLength;case ic:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case va:return i*t*4/s.components*s.byteLength;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ga:case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Of(i){switch(i){case An:case jl:return{byteLength:1,components:1};case Ps:case Ql:case Is:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case _i:case pa:case Cn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,y)=>h.start-y.start);let m=0;for(let h=1;h<d.length;h++){let y=d[m],x=d[h];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,d[m]=x)}d.length=m+1;for(let h=0,y=d.length;h<y;h++){let x=d[h];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,u0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,L0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,k0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Up=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$p=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,am=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:zf,alphahash_pars_fragment:Vf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:$f,batching_vertex:Zf,begin_vertex:Kf,beginnormal_vertex:Jf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:x0,envmap_common_pars_fragment:y0,envmap_pars_fragment:v0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:b0,fog_vertex:S0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:E0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:I0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:N0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:k0,lights_fragment_maps:z0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:$0,map_particle_pars_fragment:Z0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:J0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:op,normal_vertex:ap,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:bp,shadowmap_vertex:Sp,shadowmask_pars_fragment:Tp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Ap,skinnormal_vertex:Cp,specularmap_fragment:Rp,specularmap_pars_fragment:Pp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Up,uv_pars_fragment:Fp,uv_pars_vertex:Np,uv_vertex:Op,worldpos_vertex:Bp,background_vert:kp,background_frag:zp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:$p,equirect_vert:Zp,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:jp,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:om,meshphong_vert:am,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:xm},It={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},On={basic:{uniforms:Ge([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ge([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ge([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ge([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ge([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ge([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ge([It.points,It.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ge([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ge([It.common,It.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ge([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ge([It.sprite,It.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ge([It.common,It.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ge([It.lights,It.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};On.physical={uniforms:Ge([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Za={r:0,b:0,g:0},Oi=new En,ym=new Zt;function vm(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,u,d=null,m=0,h=null;function y(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1,I=y(S);I===null?p(a,l):I&&I.isColor&&(p(I,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let I=y(M);I&&(I.isCubeTexture||I.mapping===Nr)?(u===void 0&&(u=new fe(new Fn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ni(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(M.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(Oi)),u.material.toneMapped=Qt.getTransfer(I.colorSpace)!==ae,(d!==I||m!==I.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=I,m=I.version,h=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new fe(new $n(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ni(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(I.colorSpace)!==ae,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||m!==I.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,m=I.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(Za,uc(i)),n.buffers.color.setClear(Za.r,Za.g,Za.b,M,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:g,dispose:w}}function Mm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(b,E,L,D,U){let N=!1,V=d(D,L,E);r!==V&&(r=V,c(r.object)),N=h(b,D,L,U),N&&y(b,D,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(b,E,L,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,E,L){let D=L.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let N=U[E.id];N===void 0&&(N={},U[E.id]=N);let V=N[D];return V===void 0&&(V=m(l()),N[D]=V),V}function m(b){let E=[],L=[],D=[];for(let U=0;U<e;U++)E[U]=0,L[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function h(b,E,L,D){let U=r.attributes,N=E.attributes,V=0,st=L.getAttributes();for(let H in st)if(st[H].location>=0){let rt=U[H],ut=N[H];if(ut===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function y(b,E,L,D){let U={},N=E.attributes,V=0,st=L.getAttributes();for(let H in st)if(st[H].location>=0){let rt=N[H];rt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),U[H]=ut,V++}r.attributes=U,r.attributesNum=V,r.index=D}function x(){let b=r.newAttributes;for(let E=0,L=b.length;E<L;E++)b[E]=0}function g(b){p(b,0)}function p(b,E){let L=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;L[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),U[b]!==E&&(i.vertexAttribDivisor(b,E),U[b]=E)}function w(){let b=r.newAttributes,E=r.enabledAttributes;for(let L=0,D=E.length;L<D;L++)E[L]!==b[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function S(b,E,L,D,U,N,V){V===!0?i.vertexAttribIPointer(b,E,L,U,N):i.vertexAttribPointer(b,E,L,D,U,N)}function M(b,E,L,D){x();let U=D.attributes,N=L.getAttributes(),V=E.defaultAttributeValues;for(let st in N){let H=N[st];if(H.location>=0){let at=U[st];if(at===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){let rt=at.normalized,ut=at.itemSize,xt=t.get(at);if(xt===void 0)continue;let ft=xt.buffer,yt=xt.type,j=xt.bytesPerElement,$=yt===i.INT||yt===i.UNSIGNED_INT||at.gpuType===pa;if(at.isInterleavedBufferAttribute){let ot=at.data,Et=ot.stride,Pt=at.offset;if(ot.isInstancedInterleavedBuffer){for(let Ct=0;Ct<H.locationSize;Ct++)p(H.location+Ct,ot.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<H.locationSize;Ct++)g(H.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Ct=0;Ct<H.locationSize;Ct++)S(H.location+Ct,ut/H.locationSize,yt,rt,Et*j,(Pt+ut/H.locationSize*Ct)*j,$)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot,at.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<H.locationSize;ot++)g(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let ot=0;ot<H.locationSize;ot++)S(H.location+ot,ut/H.locationSize,yt,rt,ut*j,ut/H.locationSize*ot*j,$)}}else if(V!==void 0){let rt=V[st];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}w()}function I(){_();for(let b in n){let E=n[b];for(let L in E){let D=E[L];for(let U in D)u(D[U].object),delete D[U];delete E[L]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let L in E){let D=E[L];for(let U in D)u(D[U].object),delete D[U];delete E[L]}delete n[b.id]}function A(b){for(let E in n){let L=n[E];if(L[b.id]===void 0)continue;let D=L[b.id];for(let U in D)u(D[U].object),delete D[U];delete L[b.id]}}function _(){f(),o=!0,r!==s&&(r=s,c(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:f,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function bm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let y=0;y<d;y++)h+=u[y];e.update(h,n,1)}function l(c,u,d,m){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let y=0;y<c.length;y++)o(c[y],u[y],m[y]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,d);let y=0;for(let x=0;x<d;x++)y+=u[x]*m[x];e.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==en&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let _=A===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!_)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=y>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:I,maxSamples:C}}function Tm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $e,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let h=d.length!==0||m||n!==0||s;return s=m,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=u(d,m,0)},this.setState=function(d,m,h){let y=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let w=r?0:n,S=w*4,M=p.clippingState||null;l.value=M,M=u(y,m,S,h);for(let I=0;I!==S;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,m,h,y){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,y!==!0||g===null){let p=h+x*4,w=m.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=h;S!==x;++S,M+=4)o.copy(d[S]).applyMatrix4(w,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function wm(i){let t=new WeakMap;function e(o,a){return a===Rs?o.mapping=Ui:a===da&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rs||a===da)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ns=4,xu=[.125,.215,.35,.446,.526,.582],zi=20,gc=new Lr,yu=new Kt,_c=null,xc=0,yc=0,vc=!1,ki=(1+Math.sqrt(5))/2,Fs=1/ki,vu=[new F(-ki,Fs,0),new F(ki,Fs,0),new F(-Fs,0,ki),new F(Fs,0,ki),new F(0,ki,-Fs),new F(0,ki,Fs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Em=new F,Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Em}=r;_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_c,xc,yc),this._renderer.xr.enabled=vc,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Is,format:en,colorSpace:Ci,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,n,s,r){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,h=d.toneMapping;d.getClearColor(yu),d.toneMapping=Jn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new ze({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new fe(new Fn,x),p=!1,w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,p=!0):(x.color.copy(yu),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let I=this._cubeSize;Ka(s,M*I,S>2?I:0,I,I),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=m,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ui||t.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ka(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(s-r-1)%vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new fe(this._lodPlanes[s],c),m=c.uniforms,h=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*zi-1),x=r/y,g=isFinite(r)?1+Math.floor(u*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],w=0;for(let A=0;A<zi;++A){let _=A/x,f=Math.exp(-_*_/2);p.push(f),A===0?w+=f:A<g&&(w+=2*f)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=y,m.mipInt.value=S-n;let M=this._sizeLods[s],I=3*M*(s>S-Ns?s-S+Ns:0),C=4*(this._cubeSize-M);Ka(e,I,C,3*M,2*M),l.setRenderTarget(e),l.render(d,gc)}};function Am(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+xu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ns?l=xu[o-i+Ns-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,m=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,y=6,x=3,g=2,p=1,w=new Float32Array(x*y*h),S=new Float32Array(g*y*h),M=new Float32Array(p*y*h);for(let C=0;C<h;C++){let A=C%3*2/3-1,_=C>2?0:-1,f=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];w.set(f,x*y*C),S.set(m,g*y*C);let b=[C,C,C,C,C,C];M.set(b,p*y*C)}let I=new ie;I.setAttribute("position",new me(w,x)),I.setAttribute("uv",new me(S,g)),I.setAttribute("faceIndex",new me(M,p)),t.push(I),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cm(i,t,e){let n=new Float32Array(zi),s=new F(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function bu(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Su(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rs||l===da,u=l===Ui||l===Fi;if(c||u){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Bs(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Bs(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&t.remove(m.index);for(let y in m.attributes)t.remove(m.attributes[y]);m.removeEventListener("dispose",o),delete s[m.id];let h=r.get(m);h&&(t.remove(h),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(d){let m=d.attributes;for(let h in m)t.update(m[h],i.ARRAY_BUFFER)}function c(d){let m=[],h=d.index,y=d.attributes.position,x=0;if(h!==null){let w=h.array;x=h.version;for(let S=0,M=w.length;S<M;S+=3){let I=w[S+0],C=w[S+1],A=w[S+2];m.push(I,C,C,A,A,I)}}else if(y!==void 0){let w=y.array;x=y.version;for(let S=0,M=w.length/3-1;S<M;S+=3){let I=S+0,C=S+1,A=S+2;m.push(I,C,C,A,A,I)}}else return;let g=new(hc(m)?hr:cr)(m,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let m=r.get(d);if(m){let h=d.index;h!==null&&m.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Lm(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,r,m*o),e.update(h,n,1)}function c(m,h,y){y!==0&&(i.drawElementsInstanced(n,h,r,m*o,y),e.update(h,n,y))}function u(m,h,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,y);let g=0;for(let p=0;p<y;p++)g+=h[p];e.update(g,n,1)}function d(m,h,y,x){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)c(m[p]/o,h[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,m,0,x,0,y);let p=0;for(let w=0;w<y;w++)p+=h[w]*x[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Dm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let f=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",f)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;h===!0&&(S=1),y===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*I*4*d),A=new lr(C,M,I,d);A.type=Cn,A.needsUpdate=!0;let _=S*4;for(let b=0;b<d;b++){let E=g[b],L=p[b],D=w[b],U=M*I*4*b;for(let N=0;N<E.count;N++){let V=N*_;h===!0&&(s.fromBufferAttribute(E,N),C[U+V+0]=s.x,C[U+V+1]=s.y,C[U+V+2]=s.z,C[U+V+3]=0),y===!0&&(s.fromBufferAttribute(L,N),C[U+V+4]=s.x,C[U+V+5]=s.y,C[U+V+6]=s.z,C[U+V+7]=0),x===!0&&(s.fromBufferAttribute(D,N),C[U+V+8]=s.x,C[U+V+9]=s.y,C[U+V+10]=s.z,C[U+V+11]=D.itemSize===4?s.w:1)}}m={count:d,texture:A,size:new ht(M,I)},n.set(a,m),a.addEventListener("dispose",f)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let y=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Fm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Gu=new Ze,Tu=new _r(1,1),Hu=new lr,Wu=new Fo,Xu=new dr,wu=[],Eu=[],Au=new Float32Array(16),Cu=new Float32Array(9),Ru=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qa(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Re(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),Re(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),Re(e,n)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tu.compareFunction=oc,r=Tu):r=Gu,e.setTexture2D(t||r,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xu,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function e1(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return Bm;case 35666:return km;case 35674:return zm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return $m;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t1}}function n1(i,t){i.uniform1fv(this.addr,t)}function i1(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function s1(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function r1(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function o1(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a1(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l1(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c1(i,t){i.uniform1iv(this.addr,t)}function h1(i,t){i.uniform2iv(this.addr,t)}function u1(i,t){i.uniform3iv(this.addr,t)}function d1(i,t){i.uniform4iv(this.addr,t)}function f1(i,t){i.uniform1uiv(this.addr,t)}function p1(i,t){i.uniform2uiv(this.addr,t)}function m1(i,t){i.uniform3uiv(this.addr,t)}function g1(i,t){i.uniform4uiv(this.addr,t)}function _1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gu,r[o])}function x1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wu,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xu,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hu,r[o])}function M1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return v1}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e1(e.type)}},Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M1(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Pu(i,t){i.seq.push(t),i.map[t.id]=t}function b1(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),o=Mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pu(e,c===void 0?new bc(a,i,t):new Sc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Tc(a),Pu(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S1=37297,T1=0;function w1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lu=new Xt;function E1(i){Qt._getMatrix(Lu,Qt.workingColorSpace,i);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w1(i.getShaderSource(t),a)}else return r}function A1(i,t){let e=E1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C1(i,t){let e;switch(t){case Xh:e="Linear";break;case qh:e="Reinhard";break;case Yh:e="Cineon";break;case ua:e="ACESFilmic";break;case Zh:e="AgX";break;case Kh:e="Neutral";break;case $h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ja=new F;function R1(){Qt.getLuminanceCoefficients(Ja);let i=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function I1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gr(i){return i!==""}function Uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(D1,F1)}var U1=new Map;function F1(i,t){let e=Yt[t];if(e===void 0){let n=U1.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(N1,O1)}function O1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Fi:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function V1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:t="ENVMAP_BLENDING_MULTIPLY";break;case Hh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function G1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B1(e),c=k1(e),u=z1(e),d=V1(e),m=G1(e),h=P1(e),y=I1(r),x=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(g=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?C1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,A1("linearToOutputTexel",e.outputColorSpace),R1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=wc(o),o=Uu(o,e),o=Fu(o,e),a=wc(a),a=Uu(a,e),a=Fu(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=w+g+o,M=w+p+a,I=Iu(s,s.VERTEX_SHADER,S),C=Iu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,I),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(I)||"",U=s.getShaderInfoLog(C)||"",N=L.trim(),V=D.trim(),st=U.trim(),H=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,C);else{let rt=Du(s,I,"vertex"),ut=Du(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+rt+`
`+ut)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(V===""||st==="")&&(at=!1);at&&(E.diagnostics={runnable:H,programLog:N,vertexShader:{log:V,prefix:g},fragmentShader:{log:st,prefix:p}})}s.deleteShader(I),s.deleteShader(C),_=new Os(s,x),f=L1(s,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let f;this.getAttributes=function(){return f===void 0&&A(this),f};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,S1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var W1=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(i,t,e,n,s,r,o){let a=new xs,l=new Ec,c=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return c.add(f),f===0?"uv":`uv${f}`}function g(f,b,E,L,D){let U=L.fog,N=D.geometry,V=f.isMeshStandardMaterial?L.environment:null,st=(f.isMeshStandardMaterial?e:t).get(f.envMap||V),H=st&&st.mapping===Nr?st.image.height:null,at=y[f.type];f.precision!==null&&(h=s.getMaxPrecision(f.precision),h!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",h,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=rt!==void 0?rt.length:0,xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let ft,yt,j,$;if(at){let te=On[at];ft=te.vertexShader,yt=te.fragmentShader}else ft=f.vertexShader,yt=f.fragmentShader,l.update(f),j=l.getVertexShaderID(f),$=l.getFragmentShaderID(f);let ot=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Ft=!!f.map,$t=!!f.matcap,v=!!st,k=!!f.aoMap,z=!!f.lightMap,Y=!!f.bumpMap,Z=!!f.normalMap,J=!!f.displacementMap,it=!!f.emissiveMap,K=!!f.metalnessMap,gt=!!f.roughnessMap,At=f.anisotropy>0,P=f.clearcoat>0,T=f.dispersion>0,O=f.iridescence>0,G=f.sheen>0,Q=f.transmission>0,X=At&&!!f.anisotropyMap,mt=P&&!!f.clearcoatMap,lt=P&&!!f.clearcoatNormalMap,Mt=P&&!!f.clearcoatRoughnessMap,pt=O&&!!f.iridescenceMap,ct=O&&!!f.iridescenceThicknessMap,bt=G&&!!f.sheenColorMap,Nt=G&&!!f.sheenRoughnessMap,Tt=!!f.specularMap,_t=!!f.specularColorMap,Ot=!!f.specularIntensityMap,B=Q&&!!f.transmissionMap,St=Q&&!!f.thicknessMap,Rt=!!f.gradientMap,Dt=!!f.alphaMap,vt=f.alphaTest>0,dt=!!f.alphaHash,Bt=!!f.extensions,Wt=Jn;f.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let le={shaderID:at,shaderType:f.type,shaderName:f.name,vertexShader:ft,fragmentShader:yt,defines:f.defines,customVertexShaderID:j,customFragmentShaderID:$,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:h,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ci,alphaToCoverage:!!f.alphaToCoverage,map:Ft,matcap:$t,envMap:v,envMapMode:v&&st.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:z,bumpMap:Y,normalMap:Z,displacementMap:m&&J,emissiveMap:it,normalMapObjectSpace:Z&&f.normalMapType===tu,normalMapTangentSpace:Z&&f.normalMapType===rc,metalnessMap:K,roughnessMap:gt,anisotropy:At,anisotropyMap:X,clearcoat:P,clearcoatMap:mt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Mt,dispersion:T,iridescence:O,iridescenceMap:pt,iridescenceThicknessMap:ct,sheen:G,sheenColorMap:bt,sheenRoughnessMap:Nt,specularMap:Tt,specularColorMap:_t,specularIntensityMap:Ot,transmission:Q,transmissionMap:B,thicknessMap:St,gradientMap:Rt,opaque:f.transparent===!1&&f.blending===Ei&&f.alphaToCoverage===!1,alphaMap:Dt,alphaTest:vt,alphaHash:dt,combine:f.combine,mapUv:Ft&&x(f.map.channel),aoMapUv:k&&x(f.aoMap.channel),lightMapUv:z&&x(f.lightMap.channel),bumpMapUv:Y&&x(f.bumpMap.channel),normalMapUv:Z&&x(f.normalMap.channel),displacementMapUv:J&&x(f.displacementMap.channel),emissiveMapUv:it&&x(f.emissiveMap.channel),metalnessMapUv:K&&x(f.metalnessMap.channel),roughnessMapUv:gt&&x(f.roughnessMap.channel),anisotropyMapUv:X&&x(f.anisotropyMap.channel),clearcoatMapUv:mt&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(f.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(f.sheenRoughnessMap.channel),specularMapUv:Tt&&x(f.specularMap.channel),specularColorMapUv:_t&&x(f.specularColorMap.channel),specularIntensityMapUv:Ot&&x(f.specularIntensityMap.channel),transmissionMapUv:B&&x(f.transmissionMap.channel),thicknessMapUv:St&&x(f.thicknessMap.channel),alphaMapUv:Dt&&x(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Z||At),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ft||Dt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ft&&f.map.isVideoTexture===!0&&Qt.getTransfer(f.map.colorSpace)===ae,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(f.emissiveMap.colorSpace)===ae,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ne,flipSided:f.side===Fe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Bt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&f.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function p(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)b.push(E),b.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(w(b,f),S(b,f),b.push(i.outputColorSpace)),b.push(f.customProgramCacheKey),b.join()}function w(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapCubeUVHeight),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.morphAttributeCount),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbes),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function S(f,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),f.push(a.mask)}function M(f){let b=y[f.type],E;if(b){let L=On[b];E=uu.clone(L.uniforms)}else E=f.uniforms;return E}function I(f,b){let E;for(let L=0,D=u.length;L<D;L++){let U=u[L];if(U.cacheKey===b){E=U,++E.usedTimes;break}}return E===void 0&&(E=new H1(i,b,f,r),u.push(E)),E}function C(f){if(--f.usedTimes===0){let b=u.indexOf(f);u[b]=u[u.length-1],u.pop(),f.destroy()}}function A(f){l.remove(f)}function _(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:_}}function q1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,m,h,y,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:m,material:h,groupOrder:y,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=h,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,m,h,y,x,g){let p=o(d,m,h,y,x,g);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(d,m,h,y,x,g){let p=o(d,m,h,y,x,g);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,m){e.length>1&&e.sort(d||Y1),n.length>1&&n.sort(m||Bu),s.length>1&&s.sort(m||Bu)}function u(){for(let d=t,m=i.length;d<m;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function K1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J1=0;function j1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q1(i){let t=new Z1,e=K1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Zt,o=new Zt;function a(c){let u=0,d=0,m=0;for(let f=0;f<9;f++)n.probe[f].set(0,0,0);let h=0,y=0,x=0,g=0,p=0,w=0,S=0,M=0,I=0,C=0,A=0;c.sort(j1);for(let f=0,b=c.length;f<b;f++){let E=c[f],L=E.color,D=E.intensity,U=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*D,d+=L.g*D,m+=L.b*D;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],D);A++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let st=E.shadow,H=e.get(E);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=N,n.directionalShadowMatrix[h]=E.shadow.matrix,w++}n.directional[h]=V,h++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(D),V.distance=U,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[x]=V;let st=E.shadow;if(E.map&&(n.spotLightMap[I]=E.map,I++,st.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=st.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=N,M++}x++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(L).multiplyScalar(D),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=V,g++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let st=E.shadow,H=e.get(E);H.shadowIntensity=st.intensity,H.shadowBias=st.bias,H.shadowNormalBias=st.normalBias,H.shadowRadius=st.radius,H.shadowMapSize=st.mapSize,H.shadowCameraNear=st.camera.near,H.shadowCameraFar=st.camera.far,n.pointShadow[y]=H,n.pointShadowMap[y]=N,n.pointShadowMatrix[y]=E.shadow.matrix,S++}n.point[y]=V,y++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(D),V.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let _=n.hash;(_.directionalLength!==h||_.pointLength!==y||_.spotLength!==x||_.rectAreaLength!==g||_.hemiLength!==p||_.numDirectionalShadows!==w||_.numPointShadows!==S||_.numSpotShadows!==M||_.numSpotMaps!==I||_.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=g,n.point.length=y,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,_.directionalLength=h,_.pointLength=y,_.spotLength=x,_.rectAreaLength=g,_.hemiLength=p,_.numDirectionalShadows=w,_.numPointShadows=S,_.numSpotShadows=M,_.numSpotMaps=I,_.numLightProbes=A,n.version=J1++)}function l(c,u){let d=0,m=0,h=0,y=0,x=0,g=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let S=c[p];if(S.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(S.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(S.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function zu(i){let t=new Q1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zu(i),t.set(s,[a])):r>=o.length?(a=new zu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ig(i,t,e){let n=new bs,s=new ht,r=new ht,o=new de,a=new qo({depthPacking:Qh}),l=new Yo,c={},u=e.maxTextureSize,d={[wn]:Fe,[Fe]:wn,[Ne]:Ne},m=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new ie;y.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(y,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(C,A,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let f=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Kn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==Nn&&this.type===Nn,U=p===Nn&&this.type!==Nn;for(let N=0,V=C.length;N<V;N++){let st=C[N],H=st.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let at=H.getFrameExtents();if(s.multiply(at),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,H.mapSize.y=r.y)),H.map===null||D===!0||U===!0){let ut=this.type!==Nn?{minFilter:je,magFilter:je}:{};H.map!==null&&H.map.dispose(),H.map=new Ln(s.x,s.y,ut),H.map.texture.name=st.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let rt=H.getViewportCount();for(let ut=0;ut<rt;ut++){let xt=H.getViewport(ut);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),L.viewport(o),H.updateMatrices(st,ut),n=H.getFrustum(),M(A,_,H.camera,st,this.type)}H.isPointLightShadow!==!0&&this.type===Nn&&w(H,_),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(f,b,E)};function w(C,A){let _=t.update(x);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ln(s.x,s.y)),m.uniforms.shadow_pass.value=C.map.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,_,m,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,_,h,x,null)}function S(C,A,_,f){let b=null,E=_.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)b=E;else if(b=_.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=b.uuid,D=A.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let N=U[D];N===void 0&&(N=b.clone(),U[D]=N,A.addEventListener("dispose",I)),b=N}if(b.visible=A.visible,b.wireframe=A.wireframe,f===Nn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=_}return b}function M(C,A,_,f,b){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Nn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,C.matrixWorld);let D=t.update(C),U=C.material;if(Array.isArray(U)){let N=D.groups;for(let V=0,st=N.length;V<st;V++){let H=N[V],at=U[H.materialIndex];if(at&&at.visible){let rt=S(C,at,f,b);C.onBeforeShadow(i,C,A,_,D,rt,H),i.renderBufferDirect(_,null,D,rt,C,H),C.onAfterShadow(i,C,A,_,D,rt,H)}}}else if(U.visible){let N=S(C,U,f,b);C.onBeforeShadow(i,C,A,_,D,N,null),i.renderBufferDirect(_,null,D,N,C,null),C.onAfterShadow(i,C,A,_,D,N,null)}}let L=C.children;for(let D=0,U=L.length;D<U;D++)M(L[D],A,_,f,b)}function I(C){C.target.removeEventListener("dispose",I);for(let _ in c){let f=c[_],b=C.target.uuid;b in f&&(f[b].dispose(),delete f[b])}}}var sg={[sa]:ra,[oa]:ca,[aa]:ha,[Ai]:la,[ra]:sa,[ca]:oa,[ha]:aa,[la]:Ai};function rg(i,t){function e(){let B=!1,St=new de,Rt=null,Dt=new de(0,0,0,0);return{setMask:function(vt){Rt!==vt&&!B&&(i.colorMask(vt,vt,vt,vt),Rt=vt)},setLocked:function(vt){B=vt},setClear:function(vt,dt,Bt,Wt,le){le===!0&&(vt*=Wt,dt*=Wt,Bt*=Wt),St.set(vt,dt,Bt,Wt),Dt.equals(St)===!1&&(i.clearColor(vt,dt,Bt,Wt),Dt.copy(St))},reset:function(){B=!1,Rt=null,Dt.set(-1,0,0,0)}}}function n(){let B=!1,St=!1,Rt=null,Dt=null,vt=null;return{setReversed:function(dt){if(St!==dt){let Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),St=dt;let Wt=vt;vt=null,this.setClear(Wt)}},getReversed:function(){return St},setTest:function(dt){dt?ot(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(dt){Rt!==dt&&!B&&(i.depthMask(dt),Rt=dt)},setFunc:function(dt){if(St&&(dt=sg[dt]),Dt!==dt){switch(dt){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=dt}},setLocked:function(dt){B=dt},setClear:function(dt){vt!==dt&&(St&&(dt=1-dt),i.clearDepth(dt),vt=dt)},reset:function(){B=!1,Rt=null,Dt=null,vt=null,St=!1}}}function s(){let B=!1,St=null,Rt=null,Dt=null,vt=null,dt=null,Bt=null,Wt=null,le=null;return{setTest:function(te){B||(te?ot(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(te){St!==te&&!B&&(i.stencilMask(te),St=te)},setFunc:function(te,xn,fn){(Rt!==te||Dt!==xn||vt!==fn)&&(i.stencilFunc(te,xn,fn),Rt=te,Dt=xn,vt=fn)},setOp:function(te,xn,fn){(dt!==te||Bt!==xn||Wt!==fn)&&(i.stencilOp(te,xn,fn),dt=te,Bt=xn,Wt=fn)},setLocked:function(te){B=te},setClear:function(te){le!==te&&(i.clearStencil(te),le=te)},reset:function(){B=!1,St=null,Rt=null,Dt=null,vt=null,dt=null,Bt=null,Wt=null,le=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},m=new WeakMap,h=[],y=null,x=!1,g=null,p=null,w=null,S=null,M=null,I=null,C=null,A=new Kt(0,0,0),_=0,f=!1,b=null,E=null,L=null,D=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,st=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=st>=1):H.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=st>=2);let at=null,rt={},ut=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),ft=new de().fromArray(ut),yt=new de().fromArray(xt);function j(B,St,Rt,Dt){let vt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(B,dt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Rt;Bt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(St+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return dt}let $={};$[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Ai),Y(!1),Z(ql),ot(i.CULL_FACE),k(Kn);function ot(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Et(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Pt(B,St){return d[B]!==St?(i.bindFramebuffer(B,St),d[B]=St,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=St),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Ct(B,St){let Rt=h,Dt=!1;if(B){Rt=m.get(St),Rt===void 0&&(Rt=[],m.set(St,Rt));let vt=B.textures;if(Rt.length!==vt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=vt.length;dt<Bt;dt++)Rt[dt]=i.COLOR_ATTACHMENT0+dt;Rt.length=vt.length,Dt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Rt)}function Ft(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let $t={[oi]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};$t[Ch]=i.MIN,$t[Rh]=i.MAX;let v={[Ph]:i.ZERO,[Ih]:i.ONE,[Lh]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Dh]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[zh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function k(B,St,Rt,Dt,vt,dt,Bt,Wt,le,te){if(B===Kn){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),B!==wh){if(B!==g||te!==f){if((p!==oi||M!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,M=oi),te)switch(B){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,S=null,I=null,C=null,A.set(0,0,0),_=0,g=B,f=te}return}vt=vt||St,dt=dt||Rt,Bt=Bt||Dt,(St!==p||vt!==M)&&(i.blendEquationSeparate($t[St],$t[vt]),p=St,M=vt),(Rt!==w||Dt!==S||dt!==I||Bt!==C)&&(i.blendFuncSeparate(v[Rt],v[Dt],v[dt],v[Bt]),w=Rt,S=Dt,I=dt,C=Bt),(Wt.equals(A)===!1||le!==_)&&(i.blendColor(Wt.r,Wt.g,Wt.b,le),A.copy(Wt),_=le),g=B,f=!1}function z(B,St){B.side===Ne?Et(i.CULL_FACE):ot(i.CULL_FACE);let Rt=B.side===Fe;St&&(Rt=!Rt),Y(Rt),B.blending===Ei&&B.transparent===!1?k(Kn):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Dt=B.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),it(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function Z(B){B!==bh?(ot(i.CULL_FACE),B!==E&&(B===ql?i.cullFace(i.BACK):B===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),E=B}function J(B){B!==L&&(V&&i.lineWidth(B),L=B)}function it(B,St,Rt){B?(ot(i.POLYGON_OFFSET_FILL),(D!==St||U!==Rt)&&(i.polygonOffset(St,Rt),D=St,U=Rt)):Et(i.POLYGON_OFFSET_FILL)}function K(B){B?ot(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function gt(B){B===void 0&&(B=i.TEXTURE0+N-1),at!==B&&(i.activeTexture(B),at=B)}function At(B,St,Rt){Rt===void 0&&(at===null?Rt=i.TEXTURE0+N-1:Rt=at);let Dt=rt[Rt];Dt===void 0&&(Dt={type:void 0,texture:void 0},rt[Rt]=Dt),(Dt.type!==B||Dt.texture!==St)&&(at!==Rt&&(i.activeTexture(Rt),at=Rt),i.bindTexture(B,St||$[B]),Dt.type=B,Dt.texture=St)}function P(){let B=rt[at];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(B){ft.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ft.copy(B))}function Nt(B){yt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),yt.copy(B))}function Tt(B,St){let Rt=c.get(St);Rt===void 0&&(Rt=new WeakMap,c.set(St,Rt));let Dt=Rt.get(B);Dt===void 0&&(Dt=i.getUniformBlockIndex(St,B.name),Rt.set(B,Dt))}function _t(B,St){let Dt=c.get(St).get(B);l.get(St)!==Dt&&(i.uniformBlockBinding(St,Dt,B.__bindingPointIndex),l.set(St,Dt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},at=null,rt={},d={},m=new WeakMap,h=[],y=null,x=!1,g=null,p=null,w=null,S=null,M=null,I=null,C=null,A=new Kt(0,0,0),_=0,f=!1,b=null,E=null,L=null,D=null,U=null,ft.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:Pt,drawBuffers:Ct,useProgram:Ft,setBlending:k,setMaterial:z,setFlipSided:Y,setCullFace:Z,setLineWidth:J,setPolygonOffset:it,setScissorTest:K,activeTexture:gt,bindTexture:At,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:O,texImage2D:pt,texImage3D:ct,updateUBOMapping:Tt,uniformBlockBinding:_t,texStorage2D:lt,texStorage3D:Mt,texSubImage2D:G,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:mt,scissor:bt,viewport:Nt,reset:Ot}}function og(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,d,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,T){return h?new OffscreenCanvas(P,T):ar("canvas")}function x(P,T,O){let G=1,Q=At(P);if((Q.width>O||Q.height>O)&&(G=O/Math.max(Q.width,Q.height)),G<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let X=Math.floor(G*Q.width),mt=Math.floor(G*Q.height);d===void 0&&(d=y(X,mt));let lt=T?y(X,mt):d;return lt.width=X,lt.height=mt,lt.getContext("2d").drawImage(P,0,0,X,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+mt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,T,O,G,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),T===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let mt=Q?rr:Qt.getTransfer(G);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=mt===ae?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(P,T){let O;return P?T===null||T===_i||T===Ls?O=i.DEPTH24_STENCIL8:T===Cn?O=i.DEPTH32F_STENCIL8:T===Ps&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_i||T===Ls?O=i.DEPTH_COMPONENT24:T===Cn?O=i.DEPTH_COMPONENT32F:T===Ps&&(O=i.DEPTH_COMPONENT16),O}function I(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=P.target;T.removeEventListener("dispose",C),_(T),T.isVideoTexture&&u.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),b(T)}function _(P){let T=n.get(P);if(T.__webglInit===void 0)return;let O=P.source,G=m.get(O);if(G){let Q=G[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&f(P),Object.keys(G).length===0&&m.delete(O)}n.remove(P)}function f(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let O=P.source,G=m.get(O);delete G[T.__cacheKey],o.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(T.__webglFramebuffer[G]))for(let Q=0;Q<T.__webglFramebuffer[G].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[G][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[G]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[G])}else{if(Array.isArray(T.__webglFramebuffer))for(let G=0;G<T.__webglFramebuffer.length;G++)i.deleteFramebuffer(T.__webglFramebuffer[G]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let G=0;G<T.__webglColorRenderbuffer.length;G++)T.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[G]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let O=P.textures;for(let G=0,Q=O.length;G<Q;G++){let X=n.get(O[G]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[G])}n.remove(P)}let E=0;function L(){E=0}function D(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function U(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function N(P,T){let O=n.get(P);if(P.isVideoTexture&&K(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){let G=P.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,P,T);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function V(P,T){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){$(O,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T)}function st(P,T){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){$(O,P,T);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)}function H(P,T){let O=n.get(P);if(P.version>0&&O.__version!==P.version){ot(O,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}let at={[Ro]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},rt={[je]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ut={[eu]:i.NEVER,[au]:i.ALWAYS,[nu]:i.LESS,[oc]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function xt(P,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qe||T.magFilter===fa||T.magFilter===Or||T.magFilter===gi||T.minFilter===Qe||T.minFilter===fa||T.minFilter===Or||T.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,at[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,at[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,at[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==Or&&T.minFilter!==gi||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(P,T){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));let G=T.source,Q=m.get(G);Q===void 0&&(Q={},m.set(G,Q));let X=U(T);if(X!==P.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[X].usedTimes++;let mt=Q[P.__cacheKey];mt!==void 0&&(Q[P.__cacheKey].usedTimes--,mt.usedTimes===0&&f(T)),P.__cacheKey=X,P.__webglTexture=Q[X].texture}return O}function yt(P,T,O){return Math.floor(Math.floor(P/O)/T)}function j(P,T,O,G){let X=P.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,O,G,T.data);else{X.sort((ct,bt)=>ct.start-bt.start);let mt=0;for(let ct=1;ct<X.length;ct++){let bt=X[mt],Nt=X[ct],Tt=bt.start+bt.count,_t=yt(Nt.start,T.width,4),Ot=yt(bt.start,T.width,4);Nt.start<=Tt+1&&_t===Ot&&yt(Nt.start+Nt.count-1,T.width,4)===_t?bt.count=Math.max(bt.count,Nt.start+Nt.count-bt.start):(++mt,X[mt]=Nt)}X.length=mt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ct=0,bt=X.length;ct<bt;ct++){let Nt=X[ct],Tt=Math.floor(Nt.start/4),_t=Math.ceil(Nt.count/4),Ot=Tt%T.width,B=Math.floor(Tt/T.width),St=_t,Rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Ot,B,St,Rt,O,G,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function $(P,T,O){let G=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(G=i.TEXTURE_3D);let Q=ft(P,T),X=T.source;e.bindTexture(G,P.__webglTexture,i.TEXTURE0+O);let mt=n.get(X);if(X.version!==mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);let lt=Qt.getPrimaries(Qt.workingColorSpace),Mt=T.colorSpace===jn?null:Qt.getPrimaries(T.colorSpace),pt=T.colorSpace===jn||lt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let ct=x(T.image,!1,s.maxTextureSize);ct=gt(T,ct);let bt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Tt=S(T.internalFormat,bt,Nt,T.colorSpace,T.isVideoTexture);xt(G,T);let _t,Ot=T.mipmaps,B=T.isVideoTexture!==!0,St=mt.__version===void 0||Q===!0,Rt=X.dataReady,Dt=I(T,ct);if(T.isDepthTexture)Tt=M(T.format===Ds,T.type),St&&(B?e.texStorage2D(i.TEXTURE_2D,1,Tt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Tt,ct.width,ct.height,0,bt,Nt,null));else if(T.isDataTexture)if(Ot.length>0){B&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Tt,Ot[0].width,Ot[0].height);for(let vt=0,dt=Ot.length;vt<dt;vt++)_t=Ot[vt],B?Rt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,bt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,Tt,_t.width,_t.height,0,bt,Nt,_t.data);T.generateMipmaps=!1}else B?(St&&e.texStorage2D(i.TEXTURE_2D,Dt,Tt,ct.width,ct.height),Rt&&j(T,ct,bt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Tt,ct.width,ct.height,0,bt,Nt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Tt,Ot[0].width,Ot[0].height,ct.depth);for(let vt=0,dt=Ot.length;vt<dt;vt++)if(_t=Ot[vt],T.format!==en)if(bt!==null)if(B){if(Rt)if(T.layerUpdates.size>0){let Bt=mc(_t.width,_t.height,T.format,T.type);for(let Wt of T.layerUpdates){let le=_t.data.subarray(Wt*Bt/_t.data.BYTES_PER_ELEMENT,(Wt+1)*Bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Wt,_t.width,_t.height,1,bt,le)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,ct.depth,bt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Tt,_t.width,_t.height,ct.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,_t.width,_t.height,ct.depth,bt,Nt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Tt,_t.width,_t.height,ct.depth,0,bt,Nt,_t.data)}else{B&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Tt,Ot[0].width,Ot[0].height);for(let vt=0,dt=Ot.length;vt<dt;vt++)_t=Ot[vt],T.format!==en?bt!==null?B?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Tt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Rt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,_t.width,_t.height,bt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,vt,Tt,_t.width,_t.height,0,bt,Nt,_t.data)}else if(T.isDataArrayTexture)if(B){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Tt,ct.width,ct.height,ct.depth),Rt)if(T.layerUpdates.size>0){let vt=mc(ct.width,ct.height,T.format,T.type);for(let dt of T.layerUpdates){let Bt=ct.data.subarray(dt*vt/ct.data.BYTES_PER_ELEMENT,(dt+1)*vt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,ct.width,ct.height,1,bt,Nt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,bt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,ct.width,ct.height,ct.depth,0,bt,Nt,ct.data);else if(T.isData3DTexture)B?(St&&e.texStorage3D(i.TEXTURE_3D,Dt,Tt,ct.width,ct.height,ct.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,bt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,ct.width,ct.height,ct.depth,0,bt,Nt,ct.data);else if(T.isFramebufferTexture){if(St)if(B)e.texStorage2D(i.TEXTURE_2D,Dt,Tt,ct.width,ct.height);else{let vt=ct.width,dt=ct.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Tt,vt,dt,0,bt,Nt,null),vt>>=1,dt>>=1}}else if(Ot.length>0){if(B&&St){let vt=At(Ot[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Tt,vt.width,vt.height)}for(let vt=0,dt=Ot.length;vt<dt;vt++)_t=Ot[vt],B?Rt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,bt,Nt,_t):e.texImage2D(i.TEXTURE_2D,vt,Tt,bt,Nt,_t);T.generateMipmaps=!1}else if(B){if(St){let vt=At(ct);e.texStorage2D(i.TEXTURE_2D,Dt,Tt,vt.width,vt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Tt,bt,Nt,ct);g(T)&&p(G),mt.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ot(P,T,O){if(T.image.length!==6)return;let G=ft(P,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);let X=n.get(Q);if(Q.version!==X.__version||G===!0){e.activeTexture(i.TEXTURE0+O);let mt=Qt.getPrimaries(Qt.workingColorSpace),lt=T.colorSpace===jn?null:Qt.getPrimaries(T.colorSpace),Mt=T.colorSpace===jn||mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,ct=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let dt=0;dt<6;dt++)!pt&&!ct?bt[dt]=x(T.image[dt],!0,s.maxCubemapSize):bt[dt]=ct?T.image[dt].image:T.image[dt],bt[dt]=gt(T,bt[dt]);let Nt=bt[0],Tt=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Ot=S(T.internalFormat,Tt,_t,T.colorSpace),B=T.isVideoTexture!==!0,St=X.__version===void 0||G===!0,Rt=Q.dataReady,Dt=I(T,Nt);xt(i.TEXTURE_CUBE_MAP,T);let vt;if(pt){B&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ot,Nt.width,Nt.height);for(let dt=0;dt<6;dt++){vt=bt[dt].mipmaps;for(let Bt=0;Bt<vt.length;Bt++){let Wt=vt[Bt];T.format!==en?Tt!==null?B?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,Wt.width,Wt.height,Tt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,Ot,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,Wt.width,Wt.height,Tt,_t,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,Ot,Wt.width,Wt.height,0,Tt,_t,Wt.data)}}}else{if(vt=T.mipmaps,B&&St){vt.length>0&&Dt++;let dt=At(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ot,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(ct){B?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,bt[dt].width,bt[dt].height,Tt,_t,bt[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Ot,bt[dt].width,bt[dt].height,0,Tt,_t,bt[dt].data);for(let Bt=0;Bt<vt.length;Bt++){let le=vt[Bt].image[dt].image;B?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,le.width,le.height,Tt,_t,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,Ot,le.width,le.height,0,Tt,_t,le.data)}}else{B?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Tt,_t,bt[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Ot,Tt,_t,bt[dt]);for(let Bt=0;Bt<vt.length;Bt++){let Wt=vt[Bt];B?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,Tt,_t,Wt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,Ot,Tt,_t,Wt.image[dt])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,O,G,Q,X){let mt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),Mt=S(O.internalFormat,mt,lt,O.colorSpace),pt=n.get(T),ct=n.get(O);if(ct.__renderTarget=T,!pt.__hasExternalTextures){let bt=Math.max(1,T.width>>X),Nt=Math.max(1,T.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,Mt,bt,Nt,T.depth,0,mt,lt,null):e.texImage2D(Q,X,Mt,bt,Nt,0,mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Q,ct.__webglTexture,0,J(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Q,ct.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(P,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let G=T.depthTexture,Q=G&&G.isDepthTexture?G.type:null,X=M(T.stencilBuffer,Q),mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=J(T);it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,P)}else{let G=T.textures;for(let Q=0;Q<G.length;Q++){let X=G[Q],mt=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),Mt=S(X.internalFormat,mt,lt,X.colorSpace),pt=J(T);O&&it(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Mt,T.width,T.height):it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(T.depthTexture);G.__renderTarget=T,(!G.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let Q=G.__webglTexture,X=J(T);if(T.depthTexture.format===ps)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Ds)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ft(P){let T=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let G=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),G){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,G.removeEventListener("dispose",Q)};G.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=G}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let G=P.texture.mipmaps;G&&G.length>0?Ct(T.__webglFramebuffer[0],P):Ct(T.__webglFramebuffer,P)}else if(O){T.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[G]),T.__webglDepthbuffer[G]===void 0)T.__webglDepthbuffer[G]=i.createRenderbuffer(),Pt(T.__webglDepthbuffer[G],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let G=P.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pt(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(P,T,O){let G=n.get(P);T!==void 0&&Et(G.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ft(P)}function v(P){let T=P.texture,O=n.get(P),G=n.get(T);P.addEventListener("dispose",A);let Q=P.textures,X=P.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=T.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)O.__webglFramebuffer[lt][Mt]=i.createFramebuffer()}else O.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)O.__webglFramebuffer[lt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(mt)for(let lt=0,Mt=Q.length;lt<Mt;lt++){let pt=n.get(Q[lt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&it(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let Mt=Q[lt];O.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);let pt=r.convert(Mt.format,Mt.colorSpace),ct=r.convert(Mt.type),bt=S(Mt.internalFormat,pt,ct,Mt.colorSpace,P.isXRRenderTarget===!0),Nt=J(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),xt(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Et(O.__webglFramebuffer[lt][Mt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt);else Et(O.__webglFramebuffer[lt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let lt=0,Mt=Q.length;lt<Mt;lt++){let pt=Q[lt],ct=n.get(pt),bt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ct.__webglTexture),xt(bt,pt),Et(O.__webglFramebuffer,P,pt,i.COLOR_ATTACHMENT0+lt,bt,0),g(pt)&&p(bt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,G.__webglTexture),xt(lt,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Et(O.__webglFramebuffer[Mt],P,T,i.COLOR_ATTACHMENT0,lt,Mt);else Et(O.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,lt,0);g(T)&&p(lt),e.unbindTexture()}P.depthBuffer&&Ft(P)}function k(P){let T=P.textures;for(let O=0,G=T.length;O<G;O++){let Q=T[O];if(g(Q)){let X=w(P),mt=n.get(Q).__webglTexture;e.bindTexture(X,mt),p(X),e.unbindTexture()}}}let z=[],Y=[];function Z(P){if(P.samples>0){if(it(P)===!1){let T=P.textures,O=P.width,G=P.height,Q=i.COLOR_BUFFER_BIT,X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(P),lt=T.length>1;if(lt)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);let Mt=P.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let ct=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,O,G,0,0,O,G,Q,i.NEAREST),l===!0&&(z.length=0,Y.length=0,z.push(i.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(z.push(X),Y.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let ct=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function J(P){return Math.min(s.maxSamples,P.samples)}function it(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function gt(P,T){let O=P.colorSpace,G=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Ci&&O!==jn&&(Qt.getTransfer(O)===ae?(G!==en||Q!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=st,this.setTextureCube=H,this.rebindTextures=$t,this.setupRenderTarget=v,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=it}function ag(i,t){function e(n,s=jn){let r,o=Qt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Is)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===en)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===_a)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===sc)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Vr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===ba||n===Sa||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ea||n===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ea)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Fa||n===Na||n===Oa||n===Ba||n===ka||n===za||n===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Ha||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===$a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,m=null,h=null,y=null,x=typeof XRWebGLBinding<"u",g=new Cc,p={},w=e.getContextAttributes(),S=null,M=null,I=[],C=[],A=new ht,_=null,f=new ke;f.viewport=new de;let b=new ke;b.viewport=new de;let E=[f,b],L=new ia,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=I[$];return ot===void 0&&(ot=new ys,I[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=I[$];return ot===void 0&&(ot=new ys,I[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=I[$];return ot===void 0&&(ot=new ys,I[$]=ot),ot.getHandSpace()};function N($){let ot=C.indexOf($.inputSource);if(ot===-1)return;let Et=I[ot];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",st);for(let $=0;$<I.length;$++){let ot=C[$];ot!==null&&(C[$]=null,I[$].disconnect(ot))}D=null,U=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(S),h=null,m=null,d=null,s=null,M=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",st),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Pt=null,Ct=null;w.depth&&(Ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?Ds:ps,Pt=w.stencil?Ls:_i);let Ft={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(Ft),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new Ln(m.textureWidth,m.textureHeight,{format:en,type:An,depthTexture:new _r(m.textureWidth,m.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ln(h.framebufferWidth,h.framebufferHeight,{format:en,type:An,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st($){for(let ot=0;ot<$.removed.length;ot++){let Et=$.removed[ot],Pt=C.indexOf(Et);Pt>=0&&(C[Pt]=null,I[Pt].disconnect(Et))}for(let ot=0;ot<$.added.length;ot++){let Et=$.added[ot],Pt=C.indexOf(Et);if(Pt===-1){for(let Ft=0;Ft<I.length;Ft++)if(Ft>=C.length){C.push(Et),Pt=Ft;break}else if(C[Ft]===null){C[Ft]=Et,Pt=Ft;break}if(Pt===-1)break}let Ct=I[Pt];Ct&&Ct.connect(Et)}}let H=new F,at=new F;function rt($,ot,Et){H.setFromMatrixPosition(ot.matrixWorld),at.setFromMatrixPosition(Et.matrixWorld);let Pt=H.distanceTo(at),Ct=ot.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,$t=Ct[14]/(Ct[10]-1),v=Ct[14]/(Ct[10]+1),k=(Ct[9]+1)/Ct[5],z=(Ct[9]-1)/Ct[5],Y=(Ct[8]-1)/Ct[0],Z=(Ft[8]+1)/Ft[0],J=$t*Y,it=$t*Z,K=Pt/(-Y+Z),gt=K*-Y;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(gt),$.translateZ(K),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let At=$t+K,P=v+K,T=J-gt,O=it+(Pt-gt),G=k*v/P*At,Q=z*v/P*At;$.projectionMatrix.makePerspective(T,O,G,Q,At,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,Et=$.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),L.near=b.near=f.near=ot,L.far=b.far=f.far=Et,(D!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,U=L.far),L.layers.mask=$.layers.mask|6,f.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let Pt=$.parent,Ct=L.cameras;ut(L,Pt);for(let Ft=0;Ft<Ct.length;Ft++)ut(Ct[Ft],Pt);Ct.length===2?rt(L,f,b):L.projectionMatrix.copy(f.projectionMatrix),xt($,L,Pt)};function xt($,ot,Et){Et===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ms*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function($){l=$,m!==null&&(m.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let ft=null;function yt($,ot){if(u=ot.getViewerPose(c||o),y=ot,u!==null){let Et=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Pt=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let v=0;v<Et.length;v++){let k=Et[v],z=null;if(h!==null)z=h.getViewport(k);else{let Z=d.getViewSubImage(m,k);z=Z.viewport,v===0&&(t.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(M))}let Y=E[v];Y===void 0&&(Y=new ke,Y.layers.enable(v),Y.viewport=new de,E[v]=Y),Y.matrix.fromArray(k.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(k.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(z.x,z.y,z.width,z.height),v===0&&(L.matrix.copy(Y.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Y)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let v=d.getDepthInformation(Et[0]);v&&v.isValid&&v.texture&&g.init(v,s.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let v=0;v<Et.length;v++){let k=Et[v].camera;if(k){let z=p[k];z||(z=new xr,p[k]=z);let Y=d.getCameraImage(k);z.sourceTexture=Y}}}}for(let Et=0;Et<I.length;Et++){let Pt=C[Et],Ct=I[Et];Pt!==null&&Ct!==void 0&&Ct.update(Pt,ot,c||o)}ft&&ft($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),y=null}let j=new Vu;j.setAnimationLoop(yt),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}},Bi=new En,hg=new Zt;function ug(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,uc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),S=w.envMap,M=w.envMapRotation;S&&(g.envMap.value=S,Bi.copy(M),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Bi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let M=S.program;n.uniformBlockBinding(w,M)}function c(w,S){let M=s[w.id];M===void 0&&(y(w),M=u(w),s[w.id]=M,w.addEventListener("dispose",g));let I=S.program;n.updateUBOMapping(w,I);let C=t.render.frame;r[w.id]!==C&&(m(w),r[w.id]=C)}function u(w){let S=d();w.__bindingPointIndex=S;let M=i.createBuffer(),I=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){let S=s[w.id],M=w.uniforms,I=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,A=M.length;C<A;C++){let _=Array.isArray(M[C])?M[C]:[M[C]];for(let f=0,b=_.length;f<b;f++){let E=_[f];if(h(E,C,f,I)===!0){let L=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],U=0;for(let N=0;N<D.length;N++){let V=D[N],st=x(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+U,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,U),U+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,S,M,I){let C=w.value,A=S+"_"+M;if(I[A]===void 0)return typeof C=="number"||typeof C=="boolean"?I[A]=C:I[A]=C.clone(),!0;{let _=I[A];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return I[A]=C,!0}else if(_.equals(C)===!1)return _.copy(C),!0}return!1}function y(w){let S=w.uniforms,M=0,I=16;for(let A=0,_=S.length;A<_;A++){let f=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,E=f.length;b<E;b++){let L=f[b],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,N=D.length;U<N;U++){let V=D[U],st=x(V),H=M%I,at=H%st.boundary,rt=H+at;M+=at,rt!==0&&I-rt<st.storage&&(M+=I-rt),L.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=st.storage}}}let C=M%I;return C>0&&(M+=I-C),w.__size=M,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ja=class{constructor(t={}){let{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let y=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=Ye;let C=0,A=0,_=null,f=-1,b=null,E=new de,L=new de,D=null,U=new Kt(0),N=0,V=e.width,st=e.height,H=1,at=null,rt=null,ut=new de(0,0,V,st),xt=new de(0,0,V,st),ft=!1,yt=new bs,j=!1,$=!1,ot=new Zt,Et=new F,Pt=new de,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function $t(){return _===null?H:1}let v=n;function k(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),v===null){let W="webgl2";if(v=k(W,R),v===null)throw k(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let z,Y,Z,J,it,K,gt,At,P,T,O,G,Q,X,mt,lt,Mt,pt,ct,bt,Nt,Tt,_t,Ot;function B(){z=new Pm(v),z.init(),Tt=new ag(v,z),Y=new Sm(v,z,t,Tt),Z=new rg(v,z),Y.reversedDepthBuffer&&m&&Z.buffers.depth.setReversed(!0),J=new Dm(v),it=new q1,K=new og(v,z,Z,it,Y,Tt,J),gt=new wm(M),At=new Rm(M),P=new kf(v),_t=new Mm(v,P),T=new Im(v,P,J,_t),O=new Fm(v,T,P,J),ct=new Um(v,Y,K),lt=new Tm(it),G=new X1(M,gt,At,z,Y,_t,lt),Q=new ug(M,it),X=new $1,mt=new tg(z),pt=new vm(M,gt,At,Z,O,h,l),Mt=new ig(M,O,Y),Ot=new dg(v,J,Y,Z),bt=new bm(v,z,J),Nt=new Lm(v,z,J),J.programs=G.programs,M.capabilities=Y,M.extensions=z,M.properties=it,M.renderLists=X,M.shadowMap=Mt,M.state=Z,M.info=J}B();let St=new Rc(M,v);this.xr=St,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let R=z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(V,st,!1))},this.getSize=function(R){return R.set(V,st)},this.setSize=function(R,W,et=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,st=W,e.width=Math.floor(R*H),e.height=Math.floor(W*H),et===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(V*H,st*H).floor()},this.setDrawingBufferSize=function(R,W,et){V=R,st=W,H=et,e.width=Math.floor(R*et),e.height=Math.floor(W*et),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,W,et,nt){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,W,et,nt),Z.viewport(E.copy(ut).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(xt)},this.setScissor=function(R,W,et,nt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,W,et,nt),Z.scissor(L.copy(xt).multiplyScalar(H).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){Z.setScissorTest(ft=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,et=!0){let nt=0;if(R){let q=!1;if(_!==null){let wt=_.texture.format;q=wt===va||wt===ya||wt===xa}if(q){let wt=_.texture.type,Lt=wt===An||wt===_i||wt===Ps||wt===Ls||wt===ma||wt===ga,kt=pt.getClearColor(),Ut=pt.getClearAlpha(),Gt=kt.r,Ht=kt.g,zt=kt.b;Lt?(y[0]=Gt,y[1]=Ht,y[2]=zt,y[3]=Ut,v.clearBufferuiv(v.COLOR,0,y)):(x[0]=Gt,x[1]=Ht,x[2]=zt,x[3]=Ut,v.clearBufferiv(v.COLOR,0,x))}else nt|=v.COLOR_BUFFER_BIT}W&&(nt|=v.DEPTH_BUFFER_BIT),et&&(nt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),pt.dispose(),X.dispose(),mt.dispose(),it.dispose(),gt.dispose(),At.dispose(),O.dispose(),_t.dispose(),Ot.dispose(),G.dispose(),St.dispose(),St.removeEventListener("sessionstart",fn),St.removeEventListener("sessionend",Xr),Bn.stop()};function Rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=J.autoReset,W=Mt.enabled,et=Mt.autoUpdate,nt=Mt.needsUpdate,q=Mt.type;B(),J.autoReset=R,Mt.enabled=W,Mt.autoUpdate=et,Mt.needsUpdate=nt,Mt.type=q}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let W=R.target;W.removeEventListener("dispose",dt),Bt(W)}function Bt(R){Wt(R),it.remove(R)}function Wt(R){let W=it.get(R).programs;W!==void 0&&(W.forEach(function(et){G.releaseProgram(et)}),R.isShaderMaterial&&G.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,et,nt,q,wt){W===null&&(W=Ct);let Lt=q.isMesh&&q.matrixWorld.determinant()<0,kt=ud(R,W,et,nt,q);Z.setMaterial(nt,Lt);let Ut=et.index,Gt=1;if(nt.wireframe===!0){if(Ut=T.getWireframeAttribute(et),Ut===void 0)return;Gt=2}let Ht=et.drawRange,zt=et.attributes.position,Jt=Ht.start*Gt,ce=(Ht.start+Ht.count)*Gt;wt!==null&&(Jt=Math.max(Jt,wt.start*Gt),ce=Math.min(ce,(wt.start+wt.count)*Gt)),Ut!==null?(Jt=Math.max(Jt,0),ce=Math.min(ce,Ut.count)):zt!=null&&(Jt=Math.max(Jt,0),ce=Math.min(ce,zt.count));let Te=ce-Jt;if(Te<0||Te===1/0)return;_t.setup(q,nt,kt,et,Ut);let _e,ue=bt;if(Ut!==null&&(_e=P.get(Ut),ue=Nt,ue.setIndex(_e)),q.isMesh)nt.wireframe===!0?(Z.setLineWidth(nt.wireframeLinewidth*$t()),ue.setMode(v.LINES)):ue.setMode(v.TRIANGLES);else if(q.isLine){let Vt=nt.linewidth;Vt===void 0&&(Vt=1),Z.setLineWidth(Vt*$t()),q.isLineSegments?ue.setMode(v.LINES):q.isLineLoop?ue.setMode(v.LINE_LOOP):ue.setMode(v.LINE_STRIP)}else q.isPoints?ue.setMode(v.POINTS):q.isSprite&&ue.setMode(v.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Vt=q._multiDrawStarts,ye=q._multiDrawCounts,ee=q._multiDrawCount,on=Ut?P.get(Ut).bytesPerElement:1,$i=it.get(nt).currentProgram.getUniforms();for(let an=0;an<ee;an++)$i.setValue(v,"_gl_DrawID",an),ue.render(Vt[an]/on,ye[an])}else if(q.isInstancedMesh)ue.renderInstances(Jt,Te,q.count);else if(et.isInstancedBufferGeometry){let Vt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ye=Math.min(et.instanceCount,Vt);ue.renderInstances(Jt,Te,ye)}else ue.render(Jt,Te)};function le(R,W,et){R.transparent===!0&&R.side===Ne&&R.forceSinglePass===!1?(R.side=Fe,R.needsUpdate=!0,$r(R,W,et),R.side=wn,R.needsUpdate=!0,$r(R,W,et),R.side=Ne):$r(R,W,et)}this.compile=function(R,W,et=null){et===null&&(et=R),p=mt.get(et),p.init(W),S.push(p),et.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==et&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let nt=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let wt=q.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let kt=wt[Lt];le(kt,et,q),nt.add(kt)}else le(wt,et,q),nt.add(wt)}),p=S.pop(),nt},this.compileAsync=function(R,W,et=null){let nt=this.compile(R,W,et);return new Promise(q=>{function wt(){if(nt.forEach(function(Lt){it.get(Lt).currentProgram.isReady()&&nt.delete(Lt)}),nt.size===0){q(R);return}setTimeout(wt,10)}z.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let te=null;function xn(R){te&&te(R)}function fn(){Bn.stop()}function Xr(){Bn.start()}let Bn=new Vu;Bn.setAnimationLoop(xn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(R){te=R,St.setAnimationLoop(R),R===null?Bn.stop():Bn.start()},St.addEventListener("sessionstart",fn),St.addEventListener("sessionend",Xr),this.render=function(R,W){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(R,W,this);if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(W),W=St.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,W,_),p=mt.get(R,S.length),p.init(W),S.push(p),ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),yt.setFromProjectionMatrix(ot,Tn,W.reversedDepth),$=this.localClippingEnabled,j=lt.init(this.clippingPlanes,$),g=X.get(R,w.length),g.init(),w.push(g),St.enabled===!0&&St.isPresenting===!0){let wt=M.xr.getDepthSensingMesh();wt!==null&&Yi(wt,W,-1/0,M.sortObjects)}Yi(R,W,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(at,rt),Ft=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Ft&&pt.addToRenderList(g,R),this.info.render.frame++,j===!0&&lt.beginShadows();let et=p.state.shadowsArray;Mt.render(et,R,W),j===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=g.opaque,q=g.transmissive;if(p.setupLights(),W.isArrayCamera){let wt=W.cameras;if(q.length>0)for(let Lt=0,kt=wt.length;Lt<kt;Lt++){let Ut=wt[Lt];Yr(nt,q,R,Ut)}Ft&&pt.render(R);for(let Lt=0,kt=wt.length;Lt<kt;Lt++){let Ut=wt[Lt];qr(g,R,Ut,Ut.viewport)}}else q.length>0&&Yr(nt,q,R,W),Ft&&pt.render(R),qr(g,R,W);_!==null&&A===0&&(K.updateMultisampleRenderTarget(_),K.updateRenderTargetMipmap(_)),R.isScene===!0&&R.onAfterRender(M,R,W),_t.resetDefaultState(),f=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],j===!0&&lt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Yi(R,W,et,nt){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||yt.intersectsSprite(R)){nt&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);let Lt=O.update(R),kt=R.material;kt.visible&&g.push(R,Lt,kt,et,Pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||yt.intersectsObject(R))){let Lt=O.update(R),kt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Pt.copy(Lt.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(kt)){let Ut=Lt.groups;for(let Gt=0,Ht=Ut.length;Gt<Ht;Gt++){let zt=Ut[Gt],Jt=kt[zt.materialIndex];Jt&&Jt.visible&&g.push(R,Lt,Jt,et,Pt.z,zt)}}else kt.visible&&g.push(R,Lt,kt,et,Pt.z,null)}}let wt=R.children;for(let Lt=0,kt=wt.length;Lt<kt;Lt++)Yi(wt[Lt],W,et,nt)}function qr(R,W,et,nt){let q=R.opaque,wt=R.transmissive,Lt=R.transparent;p.setupLightsView(et),j===!0&&lt.setGlobalState(M.clippingPlanes,et),nt&&Z.viewport(E.copy(nt)),q.length>0&&yn(q,W,et),wt.length>0&&yn(wt,W,et),Lt.length>0&&yn(Lt,W,et),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Yr(R,W,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Ln(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?Is:An,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let wt=p.state.transmissionRenderTarget[nt.id],Lt=nt.viewport||E;wt.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);let kt=M.getRenderTarget(),Ut=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(wt),M.getClearColor(U),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),Ft&&pt.render(et);let Ht=M.toneMapping;M.toneMapping=Jn;let zt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),j===!0&&lt.setGlobalState(M.clippingPlanes,nt),yn(R,et,nt),K.updateMultisampleRenderTarget(wt),K.updateRenderTargetMipmap(wt),z.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ce=0,Te=W.length;ce<Te;ce++){let _e=W[ce],ue=_e.object,Vt=_e.geometry,ye=_e.material,ee=_e.group;if(ye.side===Ne&&ue.layers.test(nt.layers)){let on=ye.side;ye.side=Fe,ye.needsUpdate=!0,kc(ue,et,nt,Vt,ye,ee),ye.side=on,ye.needsUpdate=!0,Jt=!0}}Jt===!0&&(K.updateMultisampleRenderTarget(wt),K.updateRenderTargetMipmap(wt))}M.setRenderTarget(kt,Ut,Gt),M.setClearColor(U,N),zt!==void 0&&(nt.viewport=zt),M.toneMapping=Ht}function yn(R,W,et){let nt=W.isScene===!0?W.overrideMaterial:null;for(let q=0,wt=R.length;q<wt;q++){let Lt=R[q],kt=Lt.object,Ut=Lt.geometry,Gt=Lt.group,Ht=Lt.material;Ht.allowOverride===!0&&nt!==null&&(Ht=nt),kt.layers.test(et.layers)&&kc(kt,W,et,Ut,Ht,Gt)}}function kc(R,W,et,nt,q,wt){R.onBeforeRender(M,W,et,nt,q,wt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(M,W,et,nt,R,wt),q.transparent===!0&&q.side===Ne&&q.forceSinglePass===!1?(q.side=Fe,q.needsUpdate=!0,M.renderBufferDirect(et,W,nt,q,R,wt),q.side=wn,q.needsUpdate=!0,M.renderBufferDirect(et,W,nt,q,R,wt),q.side=Ne):M.renderBufferDirect(et,W,nt,q,R,wt),R.onAfterRender(M,W,et,nt,q,wt)}function $r(R,W,et){W.isScene!==!0&&(W=Ct);let nt=it.get(R),q=p.state.lights,wt=p.state.shadowsArray,Lt=q.state.version,kt=G.getParameters(R,q.state,wt,W,et),Ut=G.getProgramCacheKey(kt),Gt=nt.programs;nt.environment=R.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(R.isMeshStandardMaterial?At:gt).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",dt),Gt=new Map,nt.programs=Gt);let Ht=Gt.get(Ut);if(Ht!==void 0){if(nt.currentProgram===Ht&&nt.lightsStateVersion===Lt)return Vc(R,kt),Ht}else kt.uniforms=G.getUniforms(R),R.onBeforeCompile(kt,M),Ht=G.acquireProgram(kt,Ut),Gt.set(Ut,Ht),nt.uniforms=kt.uniforms;let zt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Vc(R,kt),nt.needsLights=fd(R),nt.lightsStateVersion=Lt,nt.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),nt.currentProgram=Ht,nt.uniformsList=null,Ht}function zc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Os.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Vc(R,W){let et=it.get(R);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function ud(R,W,et,nt,q){W.isScene!==!0&&(W=Ct),K.resetTextureUnits();let wt=W.fog,Lt=nt.isMeshStandardMaterial?W.environment:null,kt=_===null?M.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ci,Ut=(nt.isMeshStandardMaterial?At:gt).get(nt.envMap||Lt),Gt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Ht=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),zt=!!et.morphAttributes.position,Jt=!!et.morphAttributes.normal,ce=!!et.morphAttributes.color,Te=Jn;nt.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Te=M.toneMapping);let _e=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ue=_e!==void 0?_e.length:0,Vt=it.get(nt),ye=p.state.lights;if(j===!0&&($===!0||R!==b)){let Xe=R===b&&nt.id===f;lt.setState(nt,R,Xe)}let ee=!1;nt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ye.state.version||Vt.outputColorSpace!==kt||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Ut||nt.fog===!0&&Vt.fog!==wt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==lt.numPlanes||Vt.numIntersection!==lt.numIntersection)||Vt.vertexAlphas!==Gt||Vt.vertexTangents!==Ht||Vt.morphTargets!==zt||Vt.morphNormals!==Jt||Vt.morphColors!==ce||Vt.toneMapping!==Te||Vt.morphTargetsCount!==ue)&&(ee=!0):(ee=!0,Vt.__version=nt.version);let on=Vt.currentProgram;ee===!0&&(on=$r(nt,W,q));let $i=!1,an=!1,Hs=!1,ve=on.getUniforms(),pn=Vt.uniforms;if(Z.useProgram(on.program)&&($i=!0,an=!0,Hs=!0),nt.id!==f&&(f=nt.id,an=!0),$i||b!==R){Z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ve.setValue(v,"projectionMatrix",R.projectionMatrix),ve.setValue(v,"viewMatrix",R.matrixWorldInverse);let Je=ve.map.cameraPosition;Je!==void 0&&Je.setValue(v,Et.setFromMatrixPosition(R.matrixWorld)),Y.logarithmicDepthBuffer&&ve.setValue(v,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ve.setValue(v,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,an=!0,Hs=!0)}if(q.isSkinnedMesh){ve.setOptional(v,q,"bindMatrix"),ve.setOptional(v,q,"bindMatrixInverse");let Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ve.setValue(v,"boneTexture",Xe.boneTexture,K))}q.isBatchedMesh&&(ve.setOptional(v,q,"batchingTexture"),ve.setValue(v,"batchingTexture",q._matricesTexture,K),ve.setOptional(v,q,"batchingIdTexture"),ve.setValue(v,"batchingIdTexture",q._indirectTexture,K),ve.setOptional(v,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(v,"batchingColorTexture",q._colorsTexture,K));let mn=et.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ct.update(q,et,on),(an||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,ve.setValue(v,"receiveShadow",q.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(pn.envMap.value=Ut,pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(pn.envMapIntensity.value=W.environmentIntensity),an&&(ve.setValue(v,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&dd(pn,Hs),wt&&nt.fog===!0&&Q.refreshFogUniforms(pn,wt),Q.refreshMaterialUniforms(pn,nt,H,st,p.state.transmissionRenderTarget[R.id]),Os.upload(v,zc(Vt),pn,K)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Os.upload(v,zc(Vt),pn,K),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ve.setValue(v,"center",q.center),ve.setValue(v,"modelViewMatrix",q.modelViewMatrix),ve.setValue(v,"normalMatrix",q.normalMatrix),ve.setValue(v,"modelMatrix",q.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Xe=nt.uniformsGroups;for(let Je=0,ol=Xe.length;Je<ol;Je++){let yi=Xe[Je];Ot.update(yi,on),Ot.bind(yi,on)}}return on}function dd(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function fd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(R,W,et){let nt=it.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=W,it.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let et=it.get(R);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0};let pd=v.createFramebuffer();this.setRenderTarget=function(R,W=0,et=0){_=R,C=W,A=et;let nt=!0,q=null,wt=!1,Lt=!1;if(R){let Ut=it.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(v.FRAMEBUFFER,null),nt=!1;else if(Ut.__webglFramebuffer===void 0)K.setupRenderTarget(R);else if(Ut.__hasExternalTextures)K.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(Ut.__boundDepthTexture!==zt){if(zt!==null&&it.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Lt=!0);let Ht=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[W])?q=Ht[W][et]:q=Ht[W],wt=!0):R.samples>0&&K.useMultisampledRTT(R)===!1?q=it.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[et]:q=Ht,E.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else E.copy(ut).multiplyScalar(H).floor(),L.copy(xt).multiplyScalar(H).floor(),D=ft;if(et!==0&&(q=pd),Z.bindFramebuffer(v.FRAMEBUFFER,q)&&nt&&Z.drawBuffers(R,q),Z.viewport(E),Z.scissor(L),Z.setScissorTest(D),wt){let Ut=it.get(R.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ut.__webglTexture,et)}else if(Lt){let Ut=W;for(let Gt=0;Gt<R.textures.length;Gt++){let Ht=it.get(R.textures[Gt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Gt,Ht.__webglTexture,et,Ut)}}else if(R!==null&&et!==0){let Ut=it.get(R.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ut.__webglTexture,et)}f=-1},this.readRenderTargetPixels=function(R,W,et,nt,q,wt,Lt,kt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){Z.bindFramebuffer(v.FRAMEBUFFER,Ut);try{let Gt=R.textures[kt],Ht=Gt.format,zt=Gt.type;if(!Y.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-nt&&et>=0&&et<=R.height-q&&(R.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+kt),v.readPixels(W,et,nt,q,Tt.convert(Ht),Tt.convert(zt),wt))}finally{let Gt=_!==null?it.get(_).__webglFramebuffer:null;Z.bindFramebuffer(v.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,W,et,nt,q,wt,Lt,kt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if(W>=0&&W<=R.width-nt&&et>=0&&et<=R.height-q){Z.bindFramebuffer(v.FRAMEBUFFER,Ut);let Gt=R.textures[kt],Ht=Gt.format,zt=Gt.type;if(!Y.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Jt),v.bufferData(v.PIXEL_PACK_BUFFER,wt.byteLength,v.STREAM_READ),R.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+kt),v.readPixels(W,et,nt,q,Tt.convert(Ht),Tt.convert(zt),0);let ce=_!==null?it.get(_).__webglFramebuffer:null;Z.bindFramebuffer(v.FRAMEBUFFER,ce);let Te=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await cu(v,Te,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Jt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,wt),v.deleteBuffer(Jt),v.deleteSync(Te),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,et=0){let nt=Math.pow(2,-et),q=Math.floor(R.image.width*nt),wt=Math.floor(R.image.height*nt),Lt=W!==null?W.x:0,kt=W!==null?W.y:0;K.setTexture2D(R,0),v.copyTexSubImage2D(v.TEXTURE_2D,et,0,0,Lt,kt,q,wt),Z.unbindTexture()};let md=v.createFramebuffer(),gd=v.createFramebuffer();this.copyTextureToTexture=function(R,W,et=null,nt=null,q=0,wt=null){wt===null&&(q!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=q,q=0):wt=0);let Lt,kt,Ut,Gt,Ht,zt,Jt,ce,Te,_e=R.isCompressedTexture?R.mipmaps[wt]:R.image;if(et!==null)Lt=et.max.x-et.min.x,kt=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Gt=et.min.x,Ht=et.min.y,zt=et.isBox3?et.min.z:0;else{let mn=Math.pow(2,-q);Lt=Math.floor(_e.width*mn),kt=Math.floor(_e.height*mn),R.isDataArrayTexture?Ut=_e.depth:R.isData3DTexture?Ut=Math.floor(_e.depth*mn):Ut=1,Gt=0,Ht=0,zt=0}nt!==null?(Jt=nt.x,ce=nt.y,Te=nt.z):(Jt=0,ce=0,Te=0);let ue=Tt.convert(W.format),Vt=Tt.convert(W.type),ye;W.isData3DTexture?(K.setTexture3D(W,0),ye=v.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(K.setTexture2DArray(W,0),ye=v.TEXTURE_2D_ARRAY):(K.setTexture2D(W,0),ye=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,W.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,W.unpackAlignment);let ee=v.getParameter(v.UNPACK_ROW_LENGTH),on=v.getParameter(v.UNPACK_IMAGE_HEIGHT),$i=v.getParameter(v.UNPACK_SKIP_PIXELS),an=v.getParameter(v.UNPACK_SKIP_ROWS),Hs=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,_e.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,_e.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Gt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ht),v.pixelStorei(v.UNPACK_SKIP_IMAGES,zt);let ve=R.isDataArrayTexture||R.isData3DTexture,pn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let mn=it.get(R),Xe=it.get(W),Je=it.get(mn.__renderTarget),ol=it.get(Xe.__renderTarget);Z.bindFramebuffer(v.READ_FRAMEBUFFER,Je.__webglFramebuffer),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,ol.__webglFramebuffer);for(let yi=0;yi<Ut;yi++)ve&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,it.get(R).__webglTexture,q,zt+yi),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,it.get(W).__webglTexture,wt,Te+yi)),v.blitFramebuffer(Gt,Ht,Lt,kt,Jt,ce,Lt,kt,v.DEPTH_BUFFER_BIT,v.NEAREST);Z.bindFramebuffer(v.READ_FRAMEBUFFER,null),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||it.has(R)){let mn=it.get(R),Xe=it.get(W);Z.bindFramebuffer(v.READ_FRAMEBUFFER,md),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,gd);for(let Je=0;Je<Ut;Je++)ve?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,mn.__webglTexture,q,zt+Je):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,mn.__webglTexture,q),pn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Xe.__webglTexture,wt,Te+Je):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Xe.__webglTexture,wt),q!==0?v.blitFramebuffer(Gt,Ht,Lt,kt,Jt,ce,Lt,kt,v.COLOR_BUFFER_BIT,v.NEAREST):pn?v.copyTexSubImage3D(ye,wt,Jt,ce,Te+Je,Gt,Ht,Lt,kt):v.copyTexSubImage2D(ye,wt,Jt,ce,Gt,Ht,Lt,kt);Z.bindFramebuffer(v.READ_FRAMEBUFFER,null),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else pn?R.isDataTexture||R.isData3DTexture?v.texSubImage3D(ye,wt,Jt,ce,Te,Lt,kt,Ut,ue,Vt,_e.data):W.isCompressedArrayTexture?v.compressedTexSubImage3D(ye,wt,Jt,ce,Te,Lt,kt,Ut,ue,_e.data):v.texSubImage3D(ye,wt,Jt,ce,Te,Lt,kt,Ut,ue,Vt,_e):R.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,wt,Jt,ce,Lt,kt,ue,Vt,_e.data):R.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,wt,Jt,ce,_e.width,_e.height,ue,_e.data):v.texSubImage2D(v.TEXTURE_2D,wt,Jt,ce,Lt,kt,ue,Vt,_e);v.pixelStorei(v.UNPACK_ROW_LENGTH,ee),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,on),v.pixelStorei(v.UNPACK_SKIP_PIXELS,$i),v.pixelStorei(v.UNPACK_SKIP_ROWS,an),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Hs),wt===0&&W.generateMipmaps&&v.generateMipmap(ye),Z.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&K.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?K.setTextureCube(R,0):R.isData3DTexture?K.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?K.setTexture2DArray(R,0):K.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){C=0,A=0,_=null,Z.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var qu={type:"change"},Lc={type:"start"},$u={type:"end"},tl=new ai,Yu=new $e,fg=Math.cos(70*cc.DEG2RAD),Pe=new F,nn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ic=1e-6,el=class extends Ur{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pi.ROTATE,MIDDLE:pi.DOLLY,RIGHT:pi.PAN},this.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new tn,this._lastTargetPosition=new F,this._quat=new tn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new F,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new F,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=mg.bind(this),this._onPointerDown=pg.bind(this),this._onPointerUp=gg.bind(this),this._onContextMenu=Sg.bind(this),this._onMouseWheel=yg.bind(this),this._onKeyDown=vg.bind(this),this._onTouchStart=Mg.bind(this),this._onTouchMove=bg.bind(this),this._onMouseDown=_g.bind(this),this._onMouseMove=xg.bind(this),this._interceptControlDown=Tg.bind(this),this._interceptControlUp=wg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qu),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<fg?this.object.lookAt(this.target):(Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(Yu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ic||this._lastTargetPosition.distanceToSquared(this.target)>Ic?(this.dispatchEvent(qu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function pg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function mg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function gg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($u),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _g(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Lc)}function xg(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yg(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($u))}function vg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Mg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Lc)}function bg(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function Sg(i){this.enabled!==!1&&i.preventDefault()}function Tg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zu(i){let t=Math.PI*2,e=Math.PI/2,{white:n,dark:s,rubber:r,steel:o,green:a,grey:l,glow:c,wheelRim:u,wheelHub:d,wheelGlow:m}=i;function h(A,_,f,b,E=0,L=0,D=0){let U=new fe(f,b);return U.name=_,U.position.set(E,L,D),A.add(U),U}function y(A,_,f,b,E,L,D,U=!1,N=0,V=0){return h(A,_,new we(E,E,L,D,1,U).rotateZ(-e),f,b,N,V)}function x(A,_,f,b,E){let L=b.map(([U,N])=>new ht(N,U)),D=new Yn(L,E).rotateZ(-e);return D.normalizeNormals(),h(A,_,D,f)}function g(A,_,f,b,E,L,D,U,N){return h(A,_,new Fn(D,U,N),f,b,E,L)}function p(A,_,f,b,E,L,D,U,N){let V=g(A,_,f,b,L*Math.cos(E),L*Math.sin(E),D,U,N);V.rotation.x=E}function w(A,_,f,b,E,L,D,U,N=6){let V=new we(L,L,D,N,1,!0,E-e-U/2,U);h(A,_,V.rotateZ(-e),f,b)}function S(A,_,f,b,E,L=0){let D=new we(b,b,.009,6);for(let U=0;U<E;U++){let N=t*U/E+L,V=h(A,"socket screw",D,r,_,f*Math.cos(N),f*Math.sin(N));V.rotation.x=N}}function M(A){let _=new ne;_.name=A?"root actuator":"articulated shell";let f=A?-.116:-.316;if(A){x(_,"socket",s,[[-.5,.224],[-.5,.255],[-.482,.272],[-.455,.276],[-.16,.276],[-.141,.294],[-.121,.294],[-.109,.266]],32),y(_,"socket blank",r,-.488,.233,.024,32),y(_,"socket band",l,-.443,.279,.012,32,!0),y(_,"socket band",r,-.183,.278,.011,32,!0);for(let L=0;L<12;L++)p(_,"splined sleeve",L%3===0?l:s,-.306,L*t/12,.275,.206,.012,.038)}x(_,"ceramic shroud",n,[[f,.222],[f,.256],[f+.006,.278],[f+.017,.289],[f+.035,.292],[.255,.292],[.282,.289],[.303,.28],[.313,.262],[.313,.224]],36),y(_,"compressed seal",r,f+.028,.295,.025,36,!0),y(_,"light ring",a,f+.029,.296,.016,36,!0),y(_,"shroud seam",s,A?.129:.048,.2935,.0065,36,!0),y(_,"lip",o,.262,.2924,.009,36,!0),y(_,"seal",a,.271,.2925,.006,36,!0),S(_,f+.079,.291,.013,10,.21),S(_,.211,.291,.012,10,.21),S(_,A?.107:.022,.291,.009,8,.11);let b=A?.086:-.008,E=A?.272:.416;w(_,"window frame",s,b,1.24,.296,E,.553),w(_,"inspection window",r,b,1.24,.297,E-.03,.442);for(let L of[-1,1])p(_,"window edge",o,b,1.24+L*.243,.296,E-.024,.006,.008),p(_,"gauge scale",l,b+L*.056,1.24,.298,.006,.004,.087);w(_,"actuator gauge",a,b,1.24,.299,.079,.17),w(_,"gauge index",c,b+.022,1.24,.301,.009,.15);for(let L=0;L<4;L++)w(_,"vent",r,b+(L-1.5)*.043,-1.28,.296,.017,.404,4);w(_,"registration stripe",a,A?.128:.042,.04,.295,A?.19:.279,.209),p(_,"datum",s,A?.129:.048,-.54,.293,.042,.008,.026),p(_,"datum",a,A?.129:.048,-1.95,.293,.052,.008,.027);for(let L of A?[1]:[-1,1]){y(_,"end flange",r,L*.327,.232,.053,32),y(_,"bearing face",l,L*.36,.167,.028,24),y(_,"bearing core",s,L*.4,.084,.068,16),y(_,"piston",o,L*.465,.049,.07,14),y(_,"piston seal",r,L*.48,.058,.017,14);for(let D of[.437,.451,.465])y(_,"piston thread",l,L*D,.055,.006,14,!0);L===1&&y(_,"guide flange",s,.487,.177,.016,24);for(let D=0;D<4;D++){let U=(D+.5)*t/4,N=.146*Math.cos(U),V=.146*Math.sin(U);y(_,"guide",o,L*.428,.016,.144,8,!1,N,V),y(_,"guide bushing",l,L*.38,.026,.039,8,!1,N,V)}}for(let L of[-1,1])for(let D=0;D<4;D++)y(_,"piston thread",l,L*(.445+D*.013),.055,.004,12,!0);g(_,"belly plate",s,0,-.252,0,.543,.06,.279);for(let L of[-.17,.17])g(_,"wheel clevis",r,L,-.303,0,.074,.101,.196),h(_,"spindle",new we(.022,.022,.279,10).rotateX(e),o,L,-.338);return _}function I(){let A=new ne;return A.name="spiral link",x(A,"ceramic scale",n,[[-.435,.19],[-.435,.254],[-.4,.282],[-.355,.289],[.328,.278],[.379,.263],[.418,.227],[.418,.166]],16),y(A,"hinge",s,0,.195,1,12),y(A,"lip seal",r,-.383,.29,.023,16,!0),y(A,"panel line",l,.184,.283,.011,16,!0),S(A,-.17,.286,.022,6),w(A,"index",a,.105,1.2,.289,.141,.18,3),g(A,"clevis",r,0,-.277,0,.314,.105,.217),h(A,"spindle",new we(.035,.035,.262,8).rotateX(e),o,0,-.315),A}function C(){let A=new ne;A.name="suction roller";let _=[],f=[],b=[],E=56;for(let D=0;D<=1;D++){let U=D?.041:-.041;for(let N=0;N<E;N++){let V=t*N/E,st=N%4===1||N%4===2?.106:.098;_.push(st*Math.cos(V),st*Math.sin(V),U),f.push(N/E,D)}}for(let D of[-.041,.041])for(let U=0;U<E;U++)_.push(_[3*U],_[3*U+1],D),f.push(.5+_[3*U]/.21,.5+_[3*U+1]/.21);_.push(0,0,-.041,0,0,.041),f.push(.5,.5,.5,.5);for(let D=0;D<E;D++){let U=(D+1)%E;b.push(D,U,D+E,U,U+E,D+E),b.push(4*E,2*E+U,2*E+D,4*E+1,3*E+D,3*E+U)}let L=new ie;L.setAttribute("position",new jt(_,3)),L.setAttribute("uv",new jt(f,2)),L.setIndex(b),L.computeVertexNormals(),h(A,"tread",L,r);for(let[D,U,N,V,st]of[["rim",u||s,.091,.085,20],["packing",m||a,.074,.087,18],["cup",d||l,.04,.09,12],["hex pin",s,.015,.092,6]])h(A,D,new we(N,N,V,st).rotateX(e),U);return A}return{link:M(!1),drive:M(!0),tip:I(),wheel:C()}}var be=(i=0,t=0,e=0)=>new F(i,t,e),Se=Math.PI,pe=Se*2,Eg=be(0,1,0),Ag=be(0,0,1);function Ju(i){let n=new Uint8Array(8192);for(let a=0;a<32;a++){let l=a/31,c=l*Se,u=Math.sin(c),d=Math.cos(c);for(let m=0;m<64;m++){let h=m/64,y=h*pe,x=Math.sin(y)*u,g=d,p=Math.cos(y)*u,w=24+18*Math.max(0,g),S=42+26*Math.max(0,g),M=52+30*Math.max(0,g);if(g>.52){let f=(g-.52)/.48;w+=205*f,S+=215*f,M+=220*f}let I=Math.max(0,x*-.55+g*.62+p*.56);if(I>.72){let f=Math.pow((I-.72)/.28,1.5);w+=250*f,S+=242*f,M+=228*f}let C=Math.max(0,x*.66+g*.38-p*.65);if(C>.68){let f=Math.pow((C-.68)/.32,1.5);w+=155*f,S+=242*f,M+=255*f}let A=Math.max(0,x*-.74-g*.28+p*.61);if(A>.74){let f=(A-.74)/.26;w+=130*f,S+=215*f,M+=235*f}let _=(a*64+m)*4;n[_]=Math.min(255,w),n[_+1]=Math.min(255,S),n[_+2]=Math.min(255,M),n[_+3]=255}}let s=new Ms(n,64,32,en);s.mapping=Rs,s.colorSpace=Ye,s.magFilter=Qe,s.minFilter=Qe,s.needsUpdate=!0;let r=new Bs(i),o=r.fromEquirectangular(s).texture;return r.dispose(),s.dispose(),o}function ju(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,20,128,128,124);e.addColorStop(0,"rgba(34, 110, 118, 0.22)"),e.addColorStop(.48,"rgba(20, 64, 74, 0.14)"),e.addColorStop(.8,"rgba(11, 28, 34, 0.05)"),e.addColorStop(1,"rgba(9, 15, 18, 0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let n=t.createRadialGradient(128,128,8,128,128,96);n.addColorStop(0,"rgba(2, 6, 9, 0.86)"),n.addColorStop(.4,"rgba(3, 8, 12, 0.62)"),n.addColorStop(.72,"rgba(4, 10, 14, 0.24)"),n.addColorStop(1,"rgba(4, 10, 14, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256);for(let a=0;a<8;a++){let l=(a+.5)*Se/4,c=128+Math.sin(l)*70,u=128+Math.cos(l)*70,d=t.createRadialGradient(c,u,2,c,u,34);d.addColorStop(0,"rgba(2, 6, 9, 0.56)"),d.addColorStop(.55,"rgba(3, 8, 12, 0.22)"),d.addColorStop(1,"rgba(3, 8, 12, 0)"),t.fillStyle=d,t.fillRect(c-36,u-36,72,72)}let s=new Ss(i),r=new ze({map:s,transparent:!0,depthWrite:!1,opacity:.92}),o=new fe(new $n(1260,1260).rotateX(-Se/2),r);return o.position.set(0,-206,0),o.renderOrder=-2,o.name="GroundShadow",o}function Qu(i){i.updateMatrixWorld(!0);let t=new Map;i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry,o=r.attributes.position.count,a=t.get(s.material);a||t.set(s.material,a={list:[],vertices:0,indices:0}),a.list.push(s),a.vertices+=o,a.indices+=r.index?r.index.count:o});let e=new Xt,n=be();return Array.from(t,([s,{list:r,vertices:o,indices:a}])=>{let l=new ie,c=new Float32Array(o*3),u=new Float32Array(o*3),d=o>65535?new Uint32Array(a):new Uint16Array(a),m=0,h=0;for(let y of r){let x=y.geometry,g=y.matrixWorld,p=x.attributes.position,w=x.attributes.normal;e.getNormalMatrix(g);for(let S=0,M=m*3;S<p.count;S++,M+=3)n.fromBufferAttribute(p,S).applyMatrix4(g).toArray(c,M),n.fromBufferAttribute(w,S).applyNormalMatrix(e).toArray(u,M);if(x.index){let S=x.index.array;for(let M=0;M<S.length;M++)d[h++]=m+S[M]}else for(let S=0;S<p.count;S++)d[h++]=m+S;m+=p.count}return l.setAttribute("position",new me(c,3)),l.setAttribute("normal",new me(u,3)),l.setIndex(new me(d,1)),[l,s]})}function Vs(i){let t=new ne;t.name=i.name;for(let[e,n]of Qu(i))t.add(new fe(e,n));return t}function Cg(){let i=(t,e,n,s={})=>new Zn({color:t,metalness:e,roughness:n,side:Ne,...s});return{white:i(15263455,.145,.31),dark:i(3157046,.62,.39),steel:i(12896460,.88,.25),titanium:i(9345444,.86,.28),rubber:i(1907234,.17,.62),epdm:i(1316636,.08,.72),green:i(1029531,.28,.34),grey:i(7896452,.68,.36),glow:new ze({color:3799453}),black:i(1447968,.56,.36),lens:new Zn({color:795696,metalness:.18,roughness:.05,transparent:!0,opacity:.32,depthWrite:!1,envMapIntensity:.9}),doubletCrown:new Zn({color:5687528,metalness:.12,roughness:.08,transparent:!0,opacity:.46,depthWrite:!1}),doubletFlint:new Zn({color:2849971,metalness:.16,roughness:.1,transparent:!0,opacity:.52,depthWrite:!1}),sensor:i(1194053,.75,.18,{emissive:401450,emissiveIntensity:.5}),pin:new ze({color:16449535}),irisBlade:i(11056834,.91,.19),irisOuter:i(1778218,.62,.48),wheelRim:i(13950950,.88,.2),wheelHub:i(12898520,.86,.22),wheelGlow:new Zn({color:2679467,metalness:.28,roughness:.34,emissive:1293440,emissiveIntensity:.52})}}function Oc(i,t,e=0,n=0,s=0){return t.position.set(e,n,s),i.add(t),t}function Ie(i,t,e=0,n=0,s=0){let r=Oc(i,new ne,e,n,s);return r.name=t,r}function ge(i,t,e,n=0,s=0,r=0){return Oc(i,new fe(t,e),n,s,r)}function rn(i,t,e,n,s,r=0,o=0,a=0){return ge(i,new Fn(e,n,s),t,r,o,a)}function Fc(i,t,e,n,s,r=0,o=0,a=0){let l=ge(i,new un(1,36,22),t,r,o,a);return l.scale.set(e,n,s),l}function Ue(i,t,e,n,s,r,o,a=e,l=48){return ge(i,new we(a,e,n,l),t,s,r,o)}function sn(i,t,e,n,s,r=0,o=0,a=56){let l=Ue(i,t,e,n,r,o,s,e,a);return l.rotation.x=Se/2,l}function He(i,t,e,n,s,r=0,o=0,a=pe){return ge(i,new Es(e,n,10,Math.max(16,Math.ceil(e*1.6)),a),t,r,o,s)}function Ee(i,t,e,n,s){let r=He(i,t,e,n,0,0,s);return r.rotation.x=Se/2,r}function zs(i,t,e,n,s=32,r=8){return ge(i,new As(new Ri(e),s,n,r,!1),t)}function Nc(i,t,e,n,s,r,o=0,a=pe){for(let l=0;l<s;l++){let c=a*l/s+o;sn(i,t,r,1.5,n,Math.cos(c)*e,Math.sin(c)*e,8)}}function nl(i,t,e,n,s,r,o,a="z"){let l=new ne,c=e*.49;ge(l,new we(e*.912,e*.912,s,n*2,1,!0).rotateX(Se/2),r);for(let d of[-1,1]){let m=ge(l,new ui(c,e*.92,n*2),r,0,0,d*s/2);d<0&&(m.rotation.y=Se),He(l,t.steel,c,1.3,d*s/2)}for(let d=0;d<n;d++){let m=d*pe/n;rn(l,r,.14*e,3.12*e/n,s,e*.945*Math.cos(m),e*.945*Math.sin(m),0).rotation.z=m}for(let d=0;d<6;d++){let m=d*Se/3;rn(l,o,e*.38,e*.083,s*.92,.329*e*Math.cos(m),.329*e*Math.sin(m),0).rotation.z=m}sn(l,o,.24*e,s*1.4,0),sn(l,t.rubber,.125*e,s*1.55,0),Nc(l,t.black,e*.72,s*.5,12,e*.076),l.name="Gear "+n+"T";let u=Vs(l);return i.add(u),a==="y"&&(u.rotation.x=Se*.5),u}function il(i,t,e,n,s=28){let r=new Ri(e);ge(i,new As(r,s*2,n*.9,10,!1),t.dark);let o=new Es(n*.84,n*.216,5,12);for(let a=0;a<s;a++){let l=(a+.5)/s,c=ge(i,o,a%5===0?t.grey:t.steel);c.position.copy(r.getPointAt(l)),c.quaternion.setFromUnitVectors(Ag,r.getTangentAt(l))}}function Wr(i,t,e,n,s,r){let o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(20,248,175,1)"),l.addColorStop(.32,"rgba(15,212,155,.46)"),l.addColorStop(1,"rgba(0,220,160,0)"),a.fillStyle=l,a.fillRect(0,0,128,128);let c=Oc(i,new mr(new vs({map:new Ss(o),transparent:!0,opacity:r,depthWrite:!1,blending:Fr})),t,e,n);return c.scale.set(s,s,1),c.renderOrder=6,c}function Dc(i,t){return new Ke({transparent:!0,depthWrite:!1,side:i,uniforms:{gain:{value:t},uClipEnabled:{value:0},uClipPlane:{value:new de(1,0,0,0)}},vertexShader:`
      varying vec3 N;
      varying vec3 E;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vec4 p = viewMatrix * wp;
        E = -p.xyz;
        N = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      varying vec3 N;
      varying vec3 E;
      varying vec3 vWorldPos;
      uniform float gain;
      uniform float uClipEnabled;
      uniform vec4 uClipPlane;
      void main() {
        if (uClipEnabled > 0.5 && dot(vWorldPos, uClipPlane.xyz) + uClipPlane.w < 0.0) discard;
        vec3 n = normalize(N);
        vec3 v = normalize(E);
        vec3 r = reflect(-v, n);
        float f = pow(max(0.0, 1.0 - abs(dot(n, v))), 3.1);
        float l = pow(max(0.0, dot(r, normalize(vec3(-0.65, 0.77, 0.18)))), 75.0)
                + 0.8 * pow(max(0.0, dot(r, normalize(vec3(0.30, 0.83, -0.47)))), 115.0);
        float a = smoothstep(0.955, 0.995, abs(r.x * 0.89 + r.y * 0.27 - r.z * 0.35));
        float strip = smoothstep(0.987, 0.999, abs(dot(r, normalize(vec3(-0.54, 0.08, 0.86)))));
        vec3 c = mix(vec3(0.78, 0.90, 0.92), vec3(0.60, 0.90, 0.94), smoothstep(0.08, 0.85, f));
        c = mix(c, vec3(1.0), clamp(l + strip + a * 0.85, 0.0, 1.0));
        gl_FragColor = vec4(c, gain * clamp(0.025 + 0.78 * pow(f, 1.46) + 0.83 * l + 0.16 * a + 0.44 * strip, 0.0, 0.96));
      }
    `})}function Uc(i){let t=new un(1,88,56,0,pe,0,2.205),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++){let r=be().fromBufferAttribute(e,s),o=be(r.x/96,r.y/142,r.z/96).normalize();r.multiply(be(96,142,96)).addScaledVector(o,-i),e.setXYZ(s,r.x,r.y,r.z),n.setXYZ(s,o.x,o.y,o.z)}return t.computeBoundingSphere(),t.computeBoundingBox(),t}function Ku(i){let t=i.attributes.position,e=t.count-1,n=Math.hypot(t.getX(e),t.getZ(e)),s=t.getY(e),r=96*Math.sin(2.205),o=142*Math.cos(2.205);return new Yn([new ht(n,s),new ht(r,o)],88)}function Rg(i,t,e,n=6.5){let s=Ie(i,"Borosilicate Dome"),r=Dc(wn,1),o=Dc(Fe,.48),a=Dc(Ne,.92);e.push(r,o,a);let l=Uc(0),c=Uc(n),u=Ku(c),d=ge(s,l,r);d.renderOrder=4,d.name="DomeOuter",d.userData.partId="dome";let m=ge(s,c,o);m.renderOrder=3,m.name="DomeInner",m.userData.partId="dome";let h=ge(s,u,a);h.renderOrder=3,h.name="DomeLip",h.userData.partId="dome";let y=t.steel;Ee(s,y,77.34,1.15,-84.1),Ee(s,y,73.2,.72,-82.3);for(let g=0;g<16;g++){let p=g*pe/16;Ue(s,t.steel,1.32,4.2,75.2*Math.sin(p),-83.6,75.2*Math.cos(p),1.32,8)}function x(g){let p=Math.max(4,Math.min(10,g)),w=Uc(p),S=Ku(w);m.geometry.dispose(),m.geometry=w,h.geometry.dispose(),h.geometry=S}return{group:s,outerMesh:d,innerMesh:m,lipMesh:h,setThickness:x}}function Pg(i,t,e=4.7){let n=Ie(i,"Ti-6Al-4V Sealing Flange");n.userData.partId="flange";let s=new Yn([new ht(64,-96.5),new ht(83,-96.5),new ht(83,-78.5),new ht(78.8,-78.5),new ht(78.8,-83.2),new ht(70.5,-83.2),new ht(70.5,-78.5),new ht(64,-78.5),new ht(64,-96.5)],72),r=ge(n,s,t.titanium);r.name="Ti6Al4V Collar",r.userData.partId="flange";let o=Ee(n,t.epdm,74.6,1.55,-83.4);o.name="EPDM Seat";let a=Ee(n,t.epdm,76.2,1.76,-87.4),l=Ee(n,t.epdm,71,1.76,-92);a.name="EPDM O-Ring Primary",l.name="EPDM O-Ring Secondary";let c=Ee(n,t.steel,76.2,.55,-85.1),u=Ee(n,t.steel,71,.55,-89.7);for(let m=0;m<16;m++){let h=m*pe/16+Se/16;Ue(n,t.steel,1.6,6.2,80.5*Math.sin(h),-87.5,80.5*Math.cos(h),1.6,6)}function d(m){let h=Math.max(4.2,Math.min(5.4,m)),y=h/4.7,x=4.7/h;a.scale.set(1,1,Math.min(1.22,Math.max(.84,x))),l.scale.set(1,1,Math.min(1.22,Math.max(.84,x))),c.position.y=-87.4+2.35*y,u.position.y=-92+2.35*y,r.scale.set(1,.94+.06*y,1)}return d(e),{group:n,collar:r,oring1:a,oring2:l,setGrooveWidth:d}}function Ig(i){let t=Math.max(2,Math.min(11,i)),e=Math.max(2.6,Math.min(16.2,32/t)),n=23,s=21.2,r=Math.max(-1,Math.min(1,(n*n+s*s-e*e)/(2*n*s)));return Math.acos(r)}function Lg(i,t){let e=Ie(i,"Optics",0,83,52);e.rotation.x=.258,e.userData.partId="optics";let n=new ne;n.name="Eye socket",Fc(n,t.dark,53,51,42,0,0,12),sn(n,t.dark,54,17,17),sn(n,t.white,52,18,26),sn(n,t.rubber,52.2,2,33),sn(n,t.white,46,23,42),He(n,t.white,40,6,51),sn(n,t.dark,38.5,4,55);for(let A=0;A<4;A++)He(n,A%2?t.steel:t.black,36.9,1.22,54+A*2);ge(n,new we(61,61,18,48,1,!0,-1.34,2.68).rotateX(-Se/2),t.white,0,0,23);for(let A=0;A<2;A++)ge(n,new ui(50,61,44,1,.18,Se-.36),A?t.white:t.dark,0,0,32+A*1.5),Nc(n,t.black,53+A*5,34,19,1.53,.25,Se-.39);Nc(n,t.dark,41,57.3,24,1.18);let s=Vs(n);s.userData.partId="optics",e.add(s);let r=Ie(e,"CMOS Sensor Plane",0,0,34);rn(r,t.dark,22,16,2.2,0,0,-1.2),rn(r,t.sensor,16,12,1,0,0,.2);let o=Ie(e,"Achromatic Doublet",0,0,49.2);o.userData.partId="optics",ge(o,new we(23.2,23.2,12,40,1,!0).rotateX(Se/2),t.titanium,0,0,0),He(o,t.steel,22.8,.9,5.5),He(o,t.steel,22.8,.9,-5.5);let a=ge(o,new we(21.4,21.4,4.2,40).rotateX(Se/2),t.doubletCrown,0,0,2.2);a.renderOrder=2;let l=ge(o,new we(21.2,21.2,3,40).rotateX(Se/2),t.doubletFlint,0,0,-1.8);l.renderOrder=2;let c=Ie(e,"10-blade iris",0,0,59);c.userData.partId="iris";let u=[],d=(A,_,f,b,E,L=!1)=>{let D=new hi;D.absarc(0,0,A,0,pe,!1);let U=new ci;U.absarc(0,0,_,0,pe,!0),D.holes.push(U);let N=ge(c,new Ii(D,{depth:b,bevelEnabled:L,bevelSegments:L?2:0,bevelThickness:L?.28:0,bevelSize:L?.32:0,curveSegments:48}),E,0,0,f);N.userData.partId="iris"};d(30.4,19.1,-1.2,3.6,t.black,!1),d(30.1,19.2,7.15,.95,t.irisOuter,!0);let m=new Yn([new ht(18.6,6.85),new ht(18.9,7.15),new ht(19.65,8.25),new ht(20.1,8.35),new ht(20.1,7.95)],56).rotateX(Se/2);ge(c,m,t.steel).userData.partId="iris",He(c,t.steel,29.9,.55,7.85),He(c,t.grey,22.4,.18,8.38),He(c,t.grey,28.1,.18,8.38);for(let A=0;A<10;A++){let _=A*pe/10,f=Math.cos(_)*25.5,b=Math.sin(_)*25.5;sn(c,t.black,1.52,.36,8.35,f,b,16),sn(c,t.steel,1.02,.52,8.42,f,b,12),sn(c,t.dark,.46,.56,8.45,f,b,6)}let h=new hi;h.moveTo(3.1,-4.6),h.quadraticCurveTo(-13.4,-11.2,-21.2,-.24),h.quadraticCurveTo(-17.8,4.6,-6,8.4),h.lineTo(3.7,4.7),h.closePath();let y=new Ii(h,{depth:.17,bevelEnabled:!0,bevelSegments:3,bevelThickness:.06,bevelSize:.36,curveSegments:32});for(let A=0;A<10;A++){let _=A*pe/10,f=Ie(c,"blade joint",Math.cos(_)*23,Math.sin(_)*23,4.55),b=ge(f,y,t.irisBlade);b.rotation.set(-.145,.09,0),b.name="iris blade",b.userData.partId="iris",sn(f,t.steel,1.12,.34,.08,0,0,12),u.push(f)}let x=Ie(e,"Light ring",0,0,71);x.userData.partId="optics",He(x,t.green,31,3,0),He(x,t.glow,31,2.2,1.75),He(x,t.glow,31.8,1.37,-3.8),ge(x,new we(33,33,5,72,1,!0).rotateX(Se/2),t.glow,0,0,-1.5);let g=Wr(x,0,0,3,92,.14),p=Ie(e,"Sapphire optic",0,0,80);p.userData.partId="iris";let w=new hi;w.absarc(0,0,30.2,0,pe,!1);let S=new ci;S.absarc(0,0,25,0,pe,!0),w.holes.push(S),ge(p,new Ii(w,{depth:4.5,bevelEnabled:!1,curveSegments:48}),t.black,0,0,-3.2).userData.partId="iris";let M=ge(p,new un(1,56,20,0,pe,0,Se*.5).rotateX(Se/2),t.lens);M.scale.set(29.5,29.5,13.5),M.renderOrder=5,M.userData.partId="iris",He(p,t.dark,29.2,1.05,1),rn(p,t.pin,3.2,2.1,.65,-8.5,14.2,11.4).rotation.z=-.18;function I(A){let _=Ig(A);for(let f=0;f<10;f++)u[f].rotation.z=f*pe/10+_}I(4);function C(A){let _=Math.max(-4,Math.min(4,A));o.position.z=48+_}return{shell:e,lens:p,light:x,iris:c,doublet:o,sensor:r,blades:u,aura:g,setIrisFNumber:I,setFocusOffset:C}}function Dg(i,t,e){let n=Ie(i,"Mantle",-63,154,-16);n.quaternion.setFromUnitVectors(Eg,be(-.583,.799,-.197).normalize());let s=Rg(n,t,e,6.5),r=Pg(n,t,4.7),o=new ne;ge(o,new un(1,64,24,0,pe,2.18,.96),t.white).scale.set(96,142,96),Ee(o,t.dark,77,2,-83),Ee(o,t.steel,77,2,-79),Ee(o,t.rubber,67,2,-96);for(let S=0;S<10;S++){let M=pe*S/10,I=[];for(let C=0;C<=12;C++){let A=2.19+.93*C/12;I.push(be(96.3*Math.sin(A)*Math.sin(M),142.2*Math.cos(A),96.3*Math.sin(A)*Math.cos(M)))}zs(o,t.dark,I,.56,15,4)}for(let S=0;S<2;S++){let M=S?72:-69;Ue(o,t.black,65,17,0,M,0,64),Ee(o,t.grey,64,2.3,M+8),Ee(o,t.steel,63,1.6,M-7),Ee(o,t.green,61,1.6,M+4)}for(let S=0;S<8;S++){let M=S*pe/8,I=(C,A,_)=>be(_*Math.sin(M+C),A,_*Math.cos(M+C));il(o,t,[I(-.44,-70,59),I(-.31,-29,79),I(.17,20,82),I(.4,68,61),I(.49,102,35)],S%2===0?6:4,S%2===0?44:32),zs(o,t.black,[I(.38,-66,51),I(.25,-13,68),I(-.29,49,70),I(-.41,87,45)],4.8),zs(o,t.steel,[I(.12,-67,52),I(.19,-27,75),I(.24,61,65)],1.47),rn(o,t.dark,8,122,6,...I(0,0,60).toArray()).rotation.y=M;for(let C=0;C<4;C++)rn(o,C===0?t.grey:t.black,11,4,6,...I(0,-47+C*31,64).toArray()).rotation.y=M}for(let S=0;S<5;S++){let M=S*pe/5+.19,I=56,C=nl(o,t,S%2?23:27,23,6,t.dark,t.grey);C.rotation.set(-.33,M,0,"YXZ"),C.position.set(I*Math.sin(M),S%2?-33:41,I*Math.cos(M))}for(let S=0;S<8;S++){let M=[];for(let I=0;I<=14;I++){let C=S*.785+I*.051,A=I*10-67,_=80-A*A*.0033;M.push(be(_*Math.cos(C),A,_*Math.sin(C)))}il(o,t,M,S%2===0?4.2:3,30);for(let I=2;I<12;I+=2){let C=M[I];rn(o,t.grey,4,3,10,...C.toArray()).rotation.y=S*.785+I*.051}}for(let S=0;S<5;S++){let M=[];for(let I=0;I<27;I++){let C=I/26*4.8+S*1.2566,A=(I-13)*6,_=76+7*Math.sin(C*2.5+S)-A*A*.0023;M.push(be(_*Math.cos(C),A,_*Math.sin(C)))}zs(o,S%2?t.rubber:t.dark,M,5.2,60),S%2===0&&il(o,t,M.slice(7,20),4.5,38)}for(let S=0;S<3;S++){let M=S*pe/3,I=He(o,t.glow,66.4,3.9,0,0,0,.58);I.rotation.set(Se*.41,M,.68,"YXZ"),I.position.y=22;let C=Wr(n,70*Math.sin(M+.36),24,70*Math.cos(M+.36),74,.34);C.material.depthTest=!1}o.name="Mantle cage";let l=Vs(o);l.userData.partId="cage",n.add(l);let c=Ie(n,"Head drive");c.userData.partId="core";let u=new ne,d=nl(u,t,52,35,8,t.grey,t.dark,"y");d.position.y=89,Ee(u,t.steel,41,.75,93.35);for(let S=0;S<20;S++){let M=S*pe/20;Ue(u,t.black,1.36,1.1,37*Math.sin(M),93.4,37*Math.cos(M),1.36,6)}Ue(u,t.dark,32,18,0,102,0,26),Ee(u,t.steel,26,2,111),Ue(u,t.black,16,13,0,115,0,15);for(let S=0;S<12;S++){let M=S*pe/12;rn(u,t.grey,4,13,5,26*Math.sin(M),103,26*Math.cos(M)).rotation.y=M}u.name="Head drive mesh";let m=Vs(u);m.userData.partId="core",c.add(m);let h=Ie(n,"Seven light ribs");h.userData.partId="core";let y=new ne;Ue(y,t.dark,33,119,0,0,0),Ue(y,t.green,35,70,0,0,0);for(let S=0;S<7;S++){let M=S*pe/7;rn(y,t.glow,19,64,4,35*Math.sin(M),0,35*Math.cos(M)).rotation.y=M,rn(y,t.black,2,98,2,39*Math.sin(M+.448),0,39*Math.cos(M+.448)).rotation.y=M+.448}for(let S of[-1,1]){Ue(y,t.black,42,14,0,S*42,0),Ee(y,t.glow,41,2.5,S*34);let M=nl(y,t,53,32,6,t.grey,t.dark,"y");M.position.y=54*S}for(let S=0;S<3;S++)Ee(y,t.dark,65,4.1,0).rotation.set(0,S*Se/3,0,"YXZ");y.name="Coil cylinder";let x=Vs(y);x.userData.partId="core",h.add(x);let g=Wr(h,0,0,43,145,.5),p=Wr(h,0,0,0,134,.3);p.material.depthTest=!1;let w=Ie(n,"Magnetic flux");Ee(w,t.glow,56,3.8,0);for(let S=0;S<2;S++)Wr(w,0,0,S?-53:53,56,.55);return{crown:n,dome:s,shell:s.group,flange:r,cage:l,spindle:c,rotor:h,flash:w,glow:g,flare:p}}function Ug(i,t){let e=new ne;Fc(e,t.dark,76,75,76,0,2,0),Ue(e,t.rubber,69,85,0,10,0,59);for(let l=0;l<8;l++){let c=pe*(l+.5)/8,u=Ie(e,"socket",60*Math.sin(c),-17,60*Math.cos(c));u.rotation.y=c,sn(u,t.rubber,28,30,-7),He(u,t.steel,25.9,2,5),He(u,t.green,25.5,1.5,8),rn(u,t.grey,22,49,12,0,36,-1);for(let d of[-1,1])zs(u,t.steel,[be(15*d,20,4),be(13*d,45,3),be(9*d,74,-21)],2.7,13);for(let d=0;d<3;d++)rn(u,t.black,23,9,6,0,32+d*11,6)}for(let l=0;l<16;l++){let c=pe*(l+.5)/16,u=Ie(e,"Service line");u.rotation.y=c,il(u,t,[be(1,-16,68),be(4,6,75),be(-2,37,69),be(-3,64,48)],2.05,18),rn(u,t.black,7,13,4,0,7,74),sn(u,t.steel,1.7,2,77,0,8,7)}Ee(e,t.grey,58,2,49),Ee(e,t.steel,54,3,57);let n=nl(e,t,74,48,8,t.grey,t.dark,"y");n.position.y=-40,Ue(e,t.black,52,17,0,-54,0,63),e.remove(n),n.userData.partId="hub",i.add(n),e.name="Hub chassis";let s=Vs(e);s.userData.partId="hub",i.add(s);let r=Ie(i,"Siphon",0,-58,0);r.userData.partId="siphon",Fc(r,t.dark,47,30,47,0,0,0),Ee(r,t.rubber,47,2.2,0);for(let l=0;l<3;l++)ge(r,new we(42,46,8,24,1,!0,l*pe/3+.38,.75),t.green,0,-10,0).scale.set(1.01,1,1.01);Ue(r,t.rubber,16,7,0,-29,0,20),Ee(r,t.green,12,1.8,-32);let o=[];for(let l=0;l<8;l++)for(let c of[-1,1]){let u=pe*(l+.5)/8+c*.147,d=Ie(i,"Root hose",52*Math.sin(u),61,52*Math.cos(u));d.rotation.y=u,d.userData.partId="hub",zs(d,l%2?t.grey:t.dark,[be(),be(c*7,-8,17),be(c*10,-28,32),be(c*10,-53,42),be(c*6,-73,40)],3.8,18),Ue(d,t.steel,4.4,11,c*6,-70,40),o.push(d)}let a=[];for(let l=0;l<32;l++){let c=l*2.521,u=Ie(i,"Service fastener");if(l%8===0){Ue(u,t.green,10,55,0,0,0);for(let d of[-1,1])Ue(u,t.dark,10,5,0,d*26,0)}else Ue(u,t.dark,4,14,0,0,0,4,8),Ue(u,t.grey,6,6,0,7,0,6,6);a.push([u,c])}return{hubMesh:s,gear48:n,bulb:r,hoses:o,cells:a}}function Fg(i,t){let e=Zu(t),n={},s={link:48,drive:8,tip:128,wheel:480};for(let[r,o]of Object.entries(e)){let a=Qu(o).map(([l,c])=>{let u=new li(l,c,s[r]);return u.instanceMatrix.setUsage(Us),u.frustumCulled=!1,u.name="arm_"+r,u.userData.armBank=r,i.add(u),u});n[r]={parts:a,n:0}}return n}function Ng(i,t,e,n){let s=new ne;s.name="SelectionOutline",s.renderOrder=20,i.add(s);let r=new Ve({color:1429417,transparent:!0,opacity:.92,depthTest:!0}),o=new ie;o.setAttribute("position",new me(new Float32Array(69),3));let a=new _n(o,r);a.visible=!1,a.frustumCulled=!1,s.add(a);let l=new Map,c=null,u=null;function d(x){let g=new ne,p=new Ve({color:1429417,transparent:!0,opacity:.72});return x.traverse(w=>{if(!w.isMesh||!w.geometry||w.isInstancedMesh||w.name==="DomeInner"||w.name==="DomeLip")return;let S=new vr(w.geometry,26),M=new qn(S,p);M.position.copy(w.position),M.rotation.copy(w.rotation),M.scale.copy(w.scale),g.add(M)}),g}function m(){c&&c.parent&&c.parent.remove(c),c=null,a.visible=!1,u=null}function h(x,g){if(x===u&&!(x&&x.startsWith("arm_"))||(m(),u=x,!x))return;if(x.startsWith("arm_")){a.visible=!0,y(x,g);return}let w={dome:t.shell,flange:t.flange.group,iris:e.iris,optics:e.shell,core:t.rotor,cage:t.cage,hub:n.hubMesh,siphon:n.bulb}[x];if(!w)return;let S=l.get(x);S||(S=d(w),l.set(x,S)),w.add(S),c=S}function y(x,g){if(!x||!x.startsWith("arm_")||!g)return;let p=parseInt(x.slice(4),10);if(isNaN(p)||!g[p])return;let w=o.attributes.position,S=g[p];for(let M=0;M<S.length;M++){let I=S[M].c;w.setXYZ(M,I.x,I.y,I.z)}w.needsUpdate=!0,a.visible=!0}return{setSelected:h,updateArmOutline:y,clear:m,lineMat:r}}function td(i){let t=Cg(),e=[],n=Ie(i,"Hyalos GX-8"),s=Ug(n,t),r=Dg(n,t,e),o=Lg(n,t),a=Fg(n,t),l=Ng(n,r,o,s),c=new Set(Object.values(t));c.add(l.lineMat),n.traverse(h=>{h.material&&!h.material.isShaderMaterial&&c.add(h.material)});function u(h){h&&(h.isShaderMaterial?e.push(h):c.add(h))}let d=!1;function m(h,y){let x=!!(y&&h),g=x!==d;d=x;let p=x?[h]:[];for(let w of c)w.clippingPlanes=p,w.clipShadows=x,g&&(w.needsUpdate=!0);for(let w of e)w.uniforms&&w.uniforms.uClipEnabled&&(w.uniforms.uClipEnabled.value=y?1:0,h&&w.uniforms.uClipPlane.value.set(h.normal.x,h.normal.y,h.normal.z,h.constant))}return{body:n,M:t,hub:s,head:r,eye:o,banks:a,outline:l,shaderList:e,registerMaterial:u,applyClippingPlane:m}}var sl=[[[-.2336,-.1925,-.0572,.0829,.0034],[.0184,.0835,-.1366,.0049,.0158],[-.044,-.0164,.0513,-.1244,.0095],[-.0177,.0228,.0402,-.0167,-.0028],[-.0652,.1002,.0254,.0126,-.0061],[-.0226,.0373,-.0123,.0295,-.0059],[.0163,-.0074,.0032,-.0503,.0074],[-.2364,.0067,.1399,.077,.1649]],[[-.2724,-.1988,-.071,.096,-.0455],[.0451,.0221,-.138,-.0071,-.0021],[-.0453,-.0045,.0636,-.1209,.0225],[.0092,-.0045,.0285,.0058,-.0035],[-.0966,.1183,.0798,.0055,-.002],[.0113,.0462,.0113,.0457,-.0029],[.0188,-.0029,.0166,-.017,.0091],[-.2077,.0184,.1197,.0963,.1419]],[[-.274,-.2573,-.0701,.1271,-.1167],[.0505,-.0278,-.1482,-.0234,-.0153],[-.0328,.0056,.0516,-.1218,.0253],[.0529,-.0208,-.0097,.0264,-.002],[-.1828,.1292,.1439,.0137,-.0071],[-.0149,.028,.0251,.0201,-.003],[.0167,.0097,.0374,.0363,.011],[-.1621,.0227,.111,.1168,.1164]],[[-.2347,-.2785,-.0811,.132,-.1432],[.017,-.0692,-.1448,-.0491,-.024],[2e-4,.0084,.0335,-.1335,.0218],[.0581,-.0112,-.0154,.0247,-.0025],[-.2759,.1141,.2061,.04,-.0231],[-.0586,-.0399,.0345,-.0469,-.0022],[.0129,.0166,.0732,.0892,.0159],[-.1129,.0191,.097,.118,.0957]],[[-.1922,-.2313,-.0856,.0898,-.0872],[-.0596,-.0986,-.1245,-.0838,-.0313],[.0423,.0141,.0167,-.1519,.0109],[.0308,-.0261,.014,.0312,-.0174],[-.3212,.0741,.2319,.0649,-.0432],[-.0839,-.075,.0686,-.0661,.0017],[.02,.0079,.0591,.1207,.0125],[-.0617,.0036,.0692,.0984,.0784]],[[-.1498,-.1324,-.0775,.0596,-.0485],[-.1795,-.0887,-.1009,-.1363,-.0412],[.0761,.0443,-.0088,-.1908,-.0139],[.0301,5e-4,.0044,.0246,-.0338],[-.3175,.0144,.2173,.052,-.0503],[-.0935,-.0597,.0765,-.0518,-3e-4],[.0368,9e-4,.0232,.119,.0058],[-.0338,-.0091,.0481,.0735,.049]],[[-.1101,-.0632,-.082,.0649,-.0459],[-.334,-.0686,-.092,-.2194,-.056],[.0989,.1178,-.0568,-.285,-.0633],[.058,-.0048,.0088,.0043,-.0648],[-.2502,-.0572,.1651,.0163,-.0431],[-.0865,-.0394,.1073,-.0393,-.0154],[.0937,-.0218,.0077,.1526,.0055],[-.0407,.017,.0133,.07,.0063]],[[-.0191,-.0211,-.1174,.1257,-.0501],[-.5196,-.0257,-.1302,-.3367,-.0773],[.0738,.2068,-.1041,-.4059,-.1322],[.1867,-.163,.0836,-.0013,-.1064],[-.0558,-.1787,.143,.0208,.003],[-.0121,-.0468,.171,-.0628,-.0467],[.2903,-.1806,-.0423,.1839,.0183],[-.0102,.0701,-.0266,.1186,-.0255]],[[.352,.0299,-.2403,.3528,-.0754],[-.8322,.1431,-.3111,-.5481,-.1718],[-.0911,.2595,-.2302,-.4605,-.2818],[.6876,-.5813,.1063,.2351,-.0597],[.2348,-.3838,.2339,.1444,.1193],[.349,-.2407,.1401,-.2228,-.0787],[.8117,-.6991,-.106,-.0087,.0419],[.236,.0447,-.1291,.1603,-.0463]],[[.4149,.4778,-.5031,.6311,-.145],[-1.3196,.5169,-.7329,-.4046,-.2768],[-.3377,.1296,-.3959,-.4491,-.5211],[1.3456,-1.202,.078,.7573,-.0241],[.4171,-.6614,.609,.2318,.2776],[1.1711,-1.0008,-.1104,-.8571,-.0433],[1.3945,-1.2572,.1958,-.5993,.0626],[.2753,-.0421,-.3733,.174,-.0945]],[[-.5106,1.3317,-.9014,.2697,-.2426],[-1.6549,.6777,-1.1469,-.0754,-.1096],[.1084,-.6137,-.2554,-.5483,-.6285],[1.7582,-1.6227,.246,1.1815,-.1946],[.319,-.8083,.928,.1102,.3436],[1.7444,-1.5854,-.0657,-1.3475,.1549],[1.7582,-1.5956,.6947,-1.2247,.3359],[-.0556,-.0943,-.7903,-.0204,-.0053]],[[-1.2838,1.6711,-.8898,-.2401,-.0978],[-1.5222,.0299,-1.2168,-.0621,-.0203],[1.015,-1.2766,-.0747,-.5058,-.5172],[1.937,-1.7917,.7235,1.0006,-.2392],[-.497,-.2928,.461,-.6186,.1588],[1.9368,-1.7838,.5269,-1.4988,.3457],[1.8624,-1.4267,.7587,-1.3559,.7541],[-.3703,-.1169,-1.2001,-.4024,.3545]],[[-1.448,1.4388,-.645,-.4211,.2727],[-1.1168,-.5075,-1.0544,-.238,-.2089],[1.6412,-1.4027,-.0408,-.2151,-.5553],[1.9917,-1.8424,.7309,.4233,-.2539],[-1.1428,.0653,-.1832,-1.0379,.0334],[1.9917,-1.8419,1.198,-1.5008,.4048],[1.5919,-.4186,.6231,-.9368,.7223],[-.6314,.0116,-1.3892,-.5065,.4542]],[[-1.426,1.0615,-.537,-.3018,.4623],[-.673,-.5734,-.7314,-.2411,-.4188],[1.7711,-1.1756,-.1755,.1856,-.6803],[1.9993,-1.8498,.4363,.0065,-.3352],[-1.1568,.0069,-.5068,-.9733,.0377],[1.9999,-1.8478,1.3722,-1.292,.3257],[1.0491,.4079,.6256,-.3542,.4055],[-.7142,.209,-1.3886,-.2733,.3602]],[[-1.3422,.7469,-.5934,-.0553,.4845],[-.2765,-.4535,-.4021,-.0889,-.4539],[1.4126,-.8067,-.4046,.3954,-.6485],[1.9724,-1.8328,.0745,-.2607,-.3811],[-.8804,-.0831,-.6442,-.6991,.0717],[1.9946,-1.8106,1.1269,-.7711,.0462],[.6545,.4621,.6744,.02,.076],[-.6074,.3354,-1.2588,.1462,.2887]],[[-1.128,.5055,-.7177,.1476,.3051],[-.0584,-.3246,-.2784,-.0953,-.3804],[.6892,-.4807,-.6467,.3713,-.5807],[1.6265,-1.5686,-.285,-.3413,-.3696],[-.6831,-.025,-.6197,-.3403,.0836],[1.9076,-1.6611,.5045,-.0674,-.3448],[.4222,.1125,.4488,.1548,-.2682],[-.5397,.4888,-1.111,.481,.2267]],[[-.7149,.1331,-.7913,.0862,-.2904],[-.0357,-.2916,-.3508,-.1882,-.4943],[-.232,-.3086,-.8171,.1446,-.5301],[.4977,-.6335,-.6372,-.2321,-.3195],[-.3546,-.1583,-.4884,.1205,-.0082],[1.6263,-1.4346,-.1643,.5405,-.864],[.177,-.0725,-.0892,.07,-.6311],[-.8913,.9033,-1.1339,.4621,-.093]],[[-.2409,-.4588,-.7777,-.491,-1.1226],[-.2827,-.2199,-.5162,-.3858,-.5826],[-.7607,-.4883,-.7813,.0378,-.5025],[-.8552,.4855,-.9147,-.4167,-.2273],[.0652,-.3763,-.4333,.5569,-.4024],[1.2339,-1.1749,-.5743,.7766,-1.3338],[-.2347,.1834,-.6181,-.0695,-.686],[-1.6665,1.5652,-1.3383,.1127,-.6872]],[[.0064,-.7657,-.7443,-.9649,-1.3433],[-.6464,-.1287,-.685,-.6155,-.3076],[-.5026,-.9787,-.6012,.3362,-.4364],[-1.5084,.7822,-1.2085,-1.1994,.0056],[.3085,-.4571,-.5149,.6839,-.8969],[.7531,-.7559,-.6751,.4232,-1.3634],[-.9439,.8446,-1.1223,.0667,-.1098],[-1.8172,1.5601,-1.4154,-.2243,-.8164]],[[.0911,-.6279,-.8014,-.7412,-1.08],[-1.017,-.0253,-.8495,-.7658,-.0846],[-.4083,-1.0727,-.5131,.6897,-.2692],[-1.1194,.3217,-1.3855,-1.5284,.3392],[.2506,-.4515,-.7462,.5732,-1.0846],[.4447,-.4961,-.5841,-.0131,-1.0344],[-1.4251,1.3444,-1.3736,.4076,.4152],[-1.3434,.7534,-1.4075,-.433,-.726]],[[-.0254,-.4331,-.8112,-.6266,-.9452],[-1.4261,.2438,-.994,-.9116,-.1234],[-.5896,-.9644,-.5595,.7892,-.1787],[-.5973,.0804,-1.411,-1.5498,.5407],[.0423,-.55,-1.0516,.5467,-.9957],[.3152,-.452,-.4036,-.2896,-.7537],[-1.0931,1.0039,-1.3703,.675,.7631],[-.8504,-.0507,-1.421,-.5269,-.4541]],[[-.2516,-.2847,-.8077,-.739,-1.0322],[-1.7749,.6729,-1.0931,-.9543,-.2365],[-.5752,-.9884,-.5615,.7642,-.1424],[-.4039,.2221,-1.3526,-1.55,.5676],[-.0187,-.9514,-1.3339,.5888,-.8087],[.1601,-.3419,-.3139,-.5402,-.5756],[-.5405,.4981,-1.1835,.8304,.9039],[-.6671,-.3227,-1.4294,-.5341,-.1463]],[[-.4027,-.1871,-.7886,-.8954,-1.152],[-1.9266,.9936,-1.1658,-.8675,-.2341],[-.3146,-1.0788,-.4509,.7484,-.0895],[-.513,.4365,-1.2724,-1.55,.4944],[.1626,-1.5389,-1.4243,.5093,-.638],[-.1188,-.0937,-.4676,-.7506,-.586],[-.3248,.4095,-.9508,.9003,.784],[-.814,-.0601,-1.43,-.5136,-.0718]],[[-.4061,-.1219,-.7062,-1.0432,-1.1578],[-1.798,.9807,-1.2757,-.7572,-.1706],[.0502,-1.1594,-.3173,.7521,-.0103],[-.883,.655,-1.2769,-1.55,.3532],[.1371,-1.7784,-1.4299,.5584,-.6553],[-.207,-.1315,-.6128,-.7054,-.7858],[-.4092,.5573,-.8748,.8631,.522],[-1.3145,.7436,-1.43,-.4617,-.1636]],[[-.2899,.0048,-.5866,-1.0443,-1.0181],[-1.3821,.6609,-1.3864,-.7269,-.0896],[.3842,-1.1847,-.2183,.7398,.0711],[-1.3768,.9362,-1.3814,-1.55,.2218],[.0288,-1.6902,-1.4282,.7017,-.8529],[-.1009,-.4304,-.5766,-.2111,-1.1327],[-.6254,.7973,-1.0364,.6777,.2836],[-1.7599,1.4008,-1.43,-.4774,-.1938]],[[-.1513,.2096,-.512,-.8425,-.82],[-.8712,.2664,-1.3573,-.8527,.0145],[.5863,-1.1197,-.1842,.6906,.1131],[-1.7936,1.3537,-1.412,-1.55,.0833],[.0495,-1.4673,-1.3965,.9013,-.9977],[.023,-.7498,-.4666,.6109,-1.4145],[-.7249,.8834,-1.264,.3804,.253],[-1.9529,1.6929,-1.43,-.5735,-.1816]],[[-.0954,.3886,-.5454,-.6778,-.6062],[-.4017,-.0434,-1.1513,-.9359,.0147],[.6271,-.9613,-.2677,.6226,.1067],[-1.968,1.7285,-1.3471,-1.55,-.0506],[.4297,-1.3706,-1.2378,.9501,-.8598],[.1939,-.9159,-.4293,1.0898,-1.4916],[-.5657,.5843,-1.3965,.0901,.4579],[-1.9958,1.8163,-1.43,-.6834,-.1958]],[[-.1181,.4367,-.6408,-.6337,-.4192],[.0206,-.2207,-.9539,-.7528,-4e-4],[.535,-.8184,-.432,.5387,.0955],[-1.9982,1.8354,-1.1741,-1.5497,-.071],[1.1631,-1.5391,-.8247,.6761,-.5402],[.546,-1.0362,-.4378,.9732,-1.4305],[-.5097,.3391,-1.4281,-.1426,.5399],[-1.9999,1.8481,-1.43,-.7804,-.2568]],[[-.1298,.3754,-.7399,-.5757,-.2334],[.3709,-.3431,-.9031,-.4033,-.0137],[.3265,-.7721,-.5857,.3725,.0518],[-1.9838,1.72,-.9134,-1.5251,-.0527],[1.7923,-1.7588,-.2101,.3132,-.2432],[1.129,-1.2683,-.3546,.3789,-1.076],[-.5321,.1841,-1.4282,-.2999,.4212],[-1.9999,1.8499,-1.4286,-.8456,-.268]],[[-.0041,.2019,-.8706,-.3346,.0089],[.5784,-.4245,-.9916,-.1231,-.1455],[.0702,-.8751,-.652,.0932,-.1259],[-1.7423,1.3032,-.7356,-1.1438,-.1317],[1.9419,-1.7972,.213,.1823,.0321],[1.5979,-1.4603,-.2264,-.3141,-.4564],[-.2946,-.1431,-1.3993,-.4086,.2672],[-1.9855,1.8382,-1.4028,-.8738,-.2281]],[[.3117,-.0197,-1.0644,-.0555,.1513],[.6934,-.4115,-1.1521,.0475,-.4673],[-.0428,-1.178,-.603,-.2787,-.5098],[-1.2367,.8805,-.7545,-.1897,-.1821],[1.5542,-1.5064,.2662,.0248,.1718],[1.2298,-1.0875,-.4989,-.4685,-.2524],[.027,-.3875,-1.3045,-.4139,-.2439],[-1.7552,1.6505,-1.2645,-.7584,-.2115]],[[.591,-.0455,-1.1884,.0099,.0297],[.7466,-.083,-1.285,.2363,-.8743],[.0871,-1.4763,-.5348,-.6071,-.9691],[-1.3918,.907,-1.0792,.158,-.1432],[.3118,-.5638,-.1568,.0024,.2465],[.5554,-.8628,-.8182,-.1285,-.2663],[.2392,-.4378,-1.1648,-.3456,-.7786],[-1.0499,1.0706,-1.0164,-.466,-.1831]],[[.7278,.1866,-1.1537,-.1652,-.1264],[.7205,.4732,-1.2928,.3968,-1.0367],[.4916,-1.5983,-.5299,-.6855,-1.367],[-1.8396,1.2039,-1.3514,-.001,-.17],[-.9587,.4052,-.8019,-.0152,.2018],[.1958,-1.0832,-1.117,.1367,-.0697],[.4842,-.5552,-.9246,-.2601,-.8323],[-.4112,.5517,-.8813,-.1159,-.1528]],[[.954,.1579,-1.0419,-.4791,-.152],[.6592,.7724,-1.237,.3784,-.9561],[.7462,-1.548,-.6006,-.6667,-1.4922],[-1.9904,1.3462,-1.4132,-.2696,-.2382],[-1.7626,1.127,-1.2802,-.0426,.0858],[.0935,-1.4087,-1.3552,.2319,.0905],[.7966,-.7903,-.6088,-.2444,-.6796],[-.1617,.3857,-.8069,.0305,-.145]],[[1.0906,.1275,-.9822,-.7876,-.1563],[.508,.6695,-1.1761,.1787,-.7981],[.885,-1.4981,-.793,-.6181,-1.4986],[-1.9877,1.5412,-1.3929,-.4862,-.1969],[-1.9491,1.3146,-1.3374,-.1074,.0551],[.0354,-1.5254,-1.4257,.3167,.1003],[1.0138,-.9218,-.4455,-.3386,-.5491],[-.1604,.3764,-.7961,-.0909,-.1576]],[[.9993,.1879,-1.0124,-1.0641,-.1899],[.3007,.3922,-1.1839,-.0028,-.6813],[1.2166,-1.5601,-1.0914,-.4925,-1.4751],[-1.798,1.472,-1.2924,-.5573,-.114],[-1.8846,.9205,-1.1382,-.2236,.1548],[.0394,-1.4233,-1.43,.4402,.0398],[1.1303,-.961,-.4282,-.5128,-.5251],[-.2916,.4199,-.819,-.2867,-.1852]],[[.8422,.1633,-1.143,-1.1572,-.2034],[.0959,.2175,-1.2878,-.0331,-.6321],[1.6934,-1.6918,-1.3481,-.3456,-1.3746],[-1.2678,.9949,-1.0583,-.5681,-.0098],[-1.8986,.6709,-1.0435,-.3568,.1945],[.2517,-1.2723,-1.43,.5064,.0228],[1.0814,-.7673,-.3511,-.619,-.6706],[-.4553,.4802,-.8345,-.5877,-.2269]],[[.6482,.1474,-1.2793,-1.0652,-.2139],[-.1088,.163,-1.3936,-.0388,-.7188],[1.7356,-1.6166,-1.4252,-.28,-1.2915],[-.5652,.446,-.7951,-.5007,.0639],[-1.9713,.7342,-1.093,-.5321,.1504],[.6207,-1.1421,-1.43,.4639,.1193],[.838,-.3671,-.3147,-.5476,-.8914],[-.5361,.4771,-.8463,-.8761,-.2718]],[[.4812,.1972,-1.3734,-.9536,-.2081],[-.2666,.2636,-1.3975,-.137,-1.0056],[1.4138,-1.4009,-1.4263,-.2143,-1.4218],[.6829,-.6457,-.4154,-.2402,-.0538],[-1.9982,.9749,-1.211,-.7485,.0901],[1.0021,-1.065,-1.4264,.3542,.1023],[.5274,.2126,-.5467,-.453,-.9925],[-.5514,.3646,-.8736,-1.0192,-.3104]],[[.3642,.3117,-1.3684,-.9414,-.1997],[-.2635,.3798,-1.2357,-.3611,-1.1456],[1.3026,-1.3931,-1.3631,-.0214,-1.4665],[1.5786,-1.4921,-.1781,.2161,-.3309],[-1.9954,1.2804,-1.299,-.9689,.0653],[1.1333,-1.0545,-1.3646,.2249,-.1842],[.322,.8523,-.8682,-.5516,-.8547],[-.4233,.2478,-.9074,-1.0639,-.3457]],[[.258,.373,-1.2619,-1.0162,-.1746],[-.1235,.4533,-.818,-.6883,-.8941],[1.5278,-1.6197,-1.0801,.4184,-1.2819],[1.9245,-1.7947,.0112,.873,-.6334],[-1.9214,1.4167,-1.1913,-1.2044,.1338],[1.1077,-1.0734,-1.0999,.0911,-.2849],[.2522,1.1057,-.8623,-.598,-.6757],[-.1887,.1423,-.9366,-.9265,-.3458]],[[.103,.4892,-1.004,-1.1509,-.1529],[-.0225,.6247,-.1929,-1.0757,-.3672],[1.8653,-1.7532,-.6206,1.0262,-.8457],[1.996,-1.8472,.2405,1.3929,-.7783],[-1.665,1.4255,-.8939,-1.4179,.213],[1.1162,-1.0194,-.662,-.0878,-.1832],[.322,1.0097,-.543,-.6284,-.5155],[-.0423,.126,-.9439,-.4389,-.2999]],[[-.2911,.9004,-.9065,-1.2797,-.2212],[-.1515,1.0929,.4904,-1.4113,.0299],[1.8688,-1.6253,-.3839,1.4069,-.49],[2,-1.85,.4445,1.54,-.7862],[-1.3309,1.3003,-.6009,-1.5198,.249],[1.0675,-.8947,-.3737,-.3336,.0035],[.3249,.7397,-.1431,-.5752,-.4882],[-.1856,.4169,-.9465,.0081,-.2936]],[[-1.0251,1.5653,-1.0723,-1.2194,-.529],[-.5064,1.593,.9004,-1.5341,.1968],[1.367,-1.2607,-.4567,1.4319,-.3467],[1.9995,-1.85,.6901,1.517,-.7281],[-.7601,.6847,-.3916,-1.4294,.1666],[.525,-.5688,-.386,-.5905,.1951],[.217,.3684,.062,-.3195,-.6404],[-.5434,.9483,-.8349,.3554,-.3038]],[[-1.4008,1.5863,-1.2192,-.9643,-.9114],[-.8066,1.6311,1.034,-1.5493,.2773],[.6277,-.7005,-.7595,1.4191,-.4049],[1.9682,-1.85,.5965,1.1459,-.6574],[.4599,-.5796,-.1241,-.7504,.1091],[-.6585,.0246,-.5536,-.8531,.2635],[.433,-.0239,-.2005,.1122,-.628],[-.5858,.998,-.4021,.694,-.125]],[[-1.1657,1.1145,-.9491,-.6106,-.8658],[-.9857,1.4274,1.2696,-1.55,.4548],[.6858,-.6343,-.7813,1.4797,-.2748],[1.5142,-1.85,.1803,.0226,-.4695],[1.4366,-1.3411,.3986,.5884,.1326],[-1.4005,.2216,-.6554,-1.2328,.1589],[.8769,-.2369,-.5489,.3862,-.464],[-.723,1.1914,.1059,.5899,.1144]],[[-1.3782,1.1441,-.536,-.3348,-.9112],[-.8941,.895,1.4062,-1.55,.7506],[1.5738,-1.3277,-.0394,1.4226,-.0325],[.3412,-1.8499,-.4941,-1.0861,-.41],[1.7597,-1.4472,.6864,1.3144,.1791],[-1.5448,.1057,-.8161,-1.4854,.0778],[1.3942,-.3508,-.7743,.3713,-.2959],[-1.0256,1.5592,.6912,-.0987,.2681]],[[-1.673,1.2832,-.1625,-.1573,-.9979],[-.5964,.1004,1.4289,-1.5467,.9646],[1.9648,-1.5128,.5708,1.2564,.0995],[-.2485,-1.8485,-.6927,-1.4911,-.4123],[1.697,-1.3744,.8731,1.5059,.2453],[-1.5064,.1366,-1.1153,-1.5464,.0482],[1.8174,-.6324,-.7734,.1752,-.0847],[-1.1611,1.6272,1.2426,-1.1347,.248]],[[-1.8828,1.492,.1675,-.1734,-1.0935],[.0714,-1.003,1.43,-1.4942,1.1738],[1.9989,-.8363,.7064,1.0105,.1288],[-.2204,-1.8446,-.518,-1.5232,-.4169],[1.5697,-1.3427,1.0781,1.5206,.294],[-1.3445,.2555,-1.2751,-1.55,.0433],[1.9762,-1.1181,-.7301,-.1807,.1266],[-.9927,1.1098,1.4189,-1.3546,-.2428]],[[-1.9706,1.746,.2676,-.3048,-1.2421],[.5401,-1.5877,1.43,-1.3202,1.2941],[1.9841,-.0901,.976,.7067,.1974],[.1199,-1.8427,-.2104,-1.4579,-.3615],[1.6385,-1.4478,1.2615,1.5028,.3969],[-1.088,.3577,-1.3216,-1.55,.0791],[1.9989,-1.4988,-.7152,-.5533,.3715],[-.7697,.4307,1.4253,-.9002,-.7436]],[[-1.8044,1.6719,-.0165,-.3334,-1.3289],[.8019,-1.6593,1.4299,-1.1298,1.1301],[1.7373,.4249,1.3131,.156,.3251],[.7886,-1.8449,.3746,-1.3769,-.1917],[1.8924,-1.687,1.3887,1.5324,.5862],[-.794,.4579,-1.3843,-1.55,.1296],[1.9953,-1.4824,-.6019,-.8384,.5891],[-.6974,.234,1.352,-.5038,-.9179]],[[-.86,.8012,-.2958,-.0209,-1.0826],[1.0814,-1.5028,1.4155,-1.0411,.8928],[1.0748,.7209,1.401,-.6044,.3702],[1.6676,-1.8405,1.1419,-1.2278,.0752],[1.9934,-1.8224,1.3961,1.5486,.7071],[-.4734,.4954,-1.4221,-1.55,.1834],[1.9151,-1.0094,-.5076,-.9598,.6855],[-.7516,.4487,1.1215,-.3273,-.6877]],[[.8516,-.8185,-.0184,.6578,-.3211],[1.3113,-1.138,1.1864,-1.0312,.5964],[.6861,.7692,1.2711,-.7884,.3541],[1.98,-1.8289,1.4115,-.8188,.1556],[1.9999,-1.8486,1.2647,1.5453,.6564],[-.1281,.4423,-1.4237,-1.55,.2185],[1.5818,-.4083,-.6479,-.8988,.6549],[-.9133,.7957,.922,-.0771,-.3189]],[[1.798,-1.6829,.551,.937,.3336],[1.3341,-.6037,.4982,-1.0276,.2302],[.6602,.5041,.8349,-.3271,.2281],[1.9998,-1.8416,1.4071,-.414,.1146],[2,-1.85,.9888,1.5349,.4936],[.1825,.3404,-1.3267,-1.55,.2584],[1.0346,-.1801,-.9536,-.7494,.5153],[-1.1804,1.1355,.9762,.3307,-.0789]],[[1.9095,-1.8416,1.0925,.6844,.8219],[.9941,.0698,-.1264,-1.016,-.0025],[.8115,-.0719,.2016,.2464,.0306],[2,-1.8495,1.3101,-.2716,.0518],[2,-1.85,.6367,1.535,.3621],[.4632,.2483,-.9798,-1.5463,.3165],[.5897,-.3069,-1.2421,-.5415,.2225],[-1.4928,1.2069,1.0346,.7266,-.1153]],[[1.7019,-1.8499,1.3675,.1859,1.1492],[.2649,.912,-.3976,-.9709,-.0952],[.7787,-.3977,-.1047,.5802,-.0963],[2,-1.85,1.1316,-.3508,.0514],[1.9998,-1.8498,.3714,1.5446,.2986],[.7664,.1055,-.5444,-1.4817,.4119],[.3675,-.4923,-1.3344,-.2157,-.1651],[-1.6004,.6454,.4505,1.0831,-.4371]],[[1.6294,-1.85,1.4244,-.2254,1.1503],[-.2701,1.1059,-.1482,-.8564,-.1267],[.557,-.6023,-.2637,.6838,-.2583],[1.9999,-1.8499,.9737,-.2474,.0161],[1.9808,-1.8311,.4219,1.5141,.3161],[.9605,-.041,-.3098,-1.1926,.5069],[.3621,-.627,-1.2142,.1178,-.6002],[-1.4142,.1317,-.1996,.861,-.5712]],[[1.759,-1.8476,1.388,-.3177,.741],[-.632,.6857,.3376,-.5626,-.1107],[.2653,-.9254,-.4516,.4943,-.6219],[1.9909,-1.8398,.7981,.303,-.2423],[1.6879,-1.5451,.5911,1.0887,.3742],[.9385,-.1803,-.241,-.7203,.418],[.4502,-.6535,-1.057,.2881,-1.0931],[-.962,-.1924,-.6277,.379,-.7105]],[[1.5289,-1.8051,1.2064,-.1235,.5818],[-.8186,.2591,.1714,-.3097,-.3017],[-.1491,-1.1305,-.5871,.0095,-1.0599],[1.8412,-1.6704,.4243,.5027,-.3398],[.9742,-.8839,.2841,.0524,.2841],[.8744,-.4658,-.1572,-.3997,.1336],[.5384,-.6327,-.8027,.3067,-1.4112],[-.5949,-.2148,-.8307,-.0695,-.7841]],[[1.183,-1.6121,.8039,.0339,.56],[-.9409,.0418,-.1332,-.2007,-.5735],[-.5991,-1.005,-.7133,-.4598,-1.0277],[1.3113,-1.0321,-.0044,.4135,-.1269],[.7562,-.7751,.2559,-.4054,.2604],[.7979,-.7106,-.0601,-.1677,.107],[.5276,-.5831,-.5983,.1748,-1.4545],[-.4239,-.0906,-.8089,-.3915,-.6114]],[[.8939,-1.2411,.2863,.0074,.4695],[-.9555,-.1267,-.2434,-.1564,-.6129],[-.6751,-.8331,-.6844,-.6454,-.7666],[.6677,-.136,-.3722,.3578,.0914],[.8359,-.8687,.3108,-.4191,.2844],[.8948,-.977,.1385,-.1346,.2306],[.4306,-.5011,-.4648,.2861,-1.3458],[-.2905,-.0972,-.6421,-.5255,-.4316]],[[.6548,-.8239,-.0258,-.1922,.2768],[-.9793,-.3047,-.2741,-.0423,-.5076],[-.4928,-.8586,-.6077,-.592,-.5225],[.3589,.4622,-.6063,.367,.1114],[.8416,-.7543,.2968,-.3527,.3113],[1.3117,-1.4227,.4137,-.4383,.1794],[.2944,-.4384,-.3852,.5133,-1.2599],[-.0887,-.3351,-.4149,-.5846,-.1632]],[[.4341,-.4667,-.0881,-.4263,.0771],[-1.0913,-.5494,-.3862,.114,-.3313],[-.2883,-1.008,-.6648,-.3424,-.3317],[.3754,.6034,-.6933,.3262,.084],[.7803,-.5543,.189,-.2471,.3354],[1.751,-1.7562,.617,-.8493,.0812],[.1319,-.445,-.3377,.6067,-1.293],[.2592,-.8352,-.0828,-.6449,.1505]],[[.2853,-.3149,-.009,-.5767,-.0041],[-1.2279,-.9223,-.5743,.1991,-.2143],[-.1487,-1.0616,-.8095,-.0921,-.2125],[.8221,.0885,-.5587,.2628,.113],[.7574,-.5261,-.0267,-.145,.3131],[1.9356,-1.8256,.6588,-1.0583,-.0355],[-.0285,-.5801,-.3181,.7205,-1.4265],[.7145,-1.3368,.4231,-.7863,.4724]],[[.1757,-.3108,.1708,-.5432,.023],[-1.4325,-1.2828,-.7979,.3924,-.1945],[-.079,-1.0556,-.9523,.1165,-.1592],[1.6588,-.9357,-.1489,.2415,.1361],[.7285,-.6139,-.3149,-.0922,.2714],[1.6458,-1.5325,.4025,-.9127,-.1341],[-.1338,-.7607,-.4085,.8446,-1.491],[1.3252,-1.7237,.9964,-.9763,.8549]],[[.2143,-.5938,.4259,-.3896,.2111],[-1.7079,-1.463,-.9694,.875,-.2619],[-.0833,-1.0429,-1.0628,.3147,-.1223],[1.956,-1.4404,.2462,.1868,.1608],[.6676,-.6353,-.5361,-.1157,.2636],[.7257,-.6904,-.0026,-.4311,-.1934],[-.2169,-.7922,-.6054,.9094,-1.4996],[1.8318,-1.8426,1.3413,-1.1441,1.2786]],[[.2237,-.8665,.7621,-.1425,.5737],[-1.8187,-1.5295,-.9665,1.3161,-.3952],[-.1433,-.9177,-1.1282,.4939,-.0979],[1.9131,-1.6186,.5882,.1152,.1876],[.6444,-.6508,-.5742,-.3018,.2375],[.0389,-.0245,-.1959,.0259,-.1505],[-.2744,-.7133,-.7859,.9582,-1.4999],[1.878,-1.8465,1.4251,-1.1854,1.409]],[[.1356,-1.0293,1.112,.1322,.8909],[-1.6853,-1.5235,-.8413,1.3536,-.3739],[-.1789,-.7176,-1.1087,.6439,-.0796],[1.8608,-1.7088,.9319,.027,.2548],[.5578,-.6179,-.5107,-.6681,.1823],[-.2514,.2837,-.3466,.1698,-.0995],[-.2961,-.6966,-.9145,.9663,-1.49],[1.5465,-1.7922,1.4279,-1.0234,1.2992]],[[.0484,-1.057,1.2885,.3295,1.0073],[-1.3283,-1.3831,-.6966,.9703,-.0672],[-.1863,-.499,-1.0319,.7009,-.0407],[1.8507,-1.7354,1.1931,-.1434,.4148],[.1432,-.2293,-.4989,-1.1082,.1378],[-.1044,.131,-.5094,-.0193,-.0359],[-.4286,-.5973,-1.1607,.6752,-1.3378],[1.1609,-1.6188,1.3866,-.6798,1.1331]],[[.2143,-1.0834,1.1528,.3032,.7972],[-.6813,-1.1369,-.5105,.295,.2462],[-.3032,-.1582,-.9911,.562,-.0928],[1.6448,-1.5411,1.1086,-.4901,.5829],[-.6066,.5611,-.6988,-1.425,-.0035],[.1092,-.1016,-.714,-.1881,.0564],[-.5079,-.3466,-1.3619,.4266,-.9582],[.7169,-1.3057,1.1314,-.2918,.6536]],[[.806,-1.2622,.8031,.0683,.313],[.4276,-1.1642,-.1816,-.6375,.3268],[-.6866,.2733,-1.1278,.2292,-.3359],[.817,-.7231,.4992,-1.039,.4845],[-1.4377,1.3599,-1.2079,-1.4179,-.2867],[.0328,-.3007,-1.0048,-.032,.3826],[-.3108,.0837,-1.3068,.3919,-.734],[-.1449,-.5733,.465,-.2096,.0121]],[[1.669,-1.6746,.706,-.1548,.123],[1.5943,-1.6327,.1727,-1.3357,.5994],[-1.0705,.4712,-1.3137,-.2071,-.5287],[-.0552,.1534,-.3596,-1.4276,.1185],[-1.5102,1.2976,-1.3724,-1.1864,-.3887],[.0059,-.8659,-1.3181,.3242,1.1642],[.2173,.3529,-.9525,.2396,-.4241],[-1.2501,.4083,-.3919,-.5429,-.6738]],[[1.98,-1.8214,.894,-.258,.0673],[1.9513,-1.8084,.3887,-1.4183,.965],[-1.4849,.4612,-1.4087,-.5115,-.5305],[-.7326,.573,-1.1314,-1.5014,-.5117],[-1.1444,.76,-1.2126,-.8737,-.4302],[.3812,-1.5889,-1.4233,.6328,1.4794],[.5995,.2699,-.5386,-.1755,-.0495],[-1.8606,.8613,-1.0322,-1.0691,-1.2084]],[[1.9938,-1.5555,.7485,-.2431,.0072],[1.5834,-1.3865,.3089,-.9964,.9168],[-1.8256,.3633,-1.4289,-.657,-.6449],[-.8588,.623,-1.4013,-1.4787,-.9045],[-.7664,.2892,-.9038,-.4564,-.3943],[.7762,-1.8344,-1.4299,.9238,1.4998],[.7637,-.2139,-.0543,-.6256,.1514],[-1.9925,.6404,-1.2792,-1.2388,-1.4483]],[[1.8962,-.8162,.0604,-.1615,.0135],[.3911,-.2525,-.2996,-.3702,.501],[-1.9681,.3362,-1.43,-.7078,-.8732],[-.5507,.5432,-1.429,-1.476,-1.0608],[-.5074,.0981,-.5752,.0421,-.286],[1.1226,-1.8498,-1.43,1.2046,1.5],[1.022,-1.0245,.6381,-1.0874,.2448],[-1.9999,.2464,-1.3401,-1.0731,-1.4973]],[[1.5626,-.3754,-.2559,-.0172,.0389],[-.7584,.3218,-.7935,.0616,.3052],[-1.9456,.1613,-1.43,-.5962,-.9519],[-.0722,.4538,-1.43,-1.4953,-1.1395],[-.3851,.0347,-.3231,.2882,-.1456],[1.5729,-1.85,-1.43,1.315,1.4999],[1.407,-1.6605,1.2388,-1.4361,.3836],[-2,-.0164,-1.372,-.7588,-1.5]],[[1.1779,-.2809,-.1967,-.1167,.0522],[-1.5022,.3929,-1.0753,.298,.2803],[-1.7496,.0079,-1.4299,-.4024,-.9706],[.3287,.3716,-1.43,-1.5161,-1.1857],[-.3048,.0033,-.1629,.2875,-.0599],[1.9049,-1.85,-1.43,1.2547,1.4937],[1.7413,-1.8391,1.4189,-1.4506,.6906],[-2,-.1851,-1.4005,-.4983,-1.4999]],[[.9822,-.3945,-.0688,-.3814,.1108],[-1.8948,.4187,-1.1953,.5328,.3585],[-1.4245,-.0474,-1.4261,-.1753,-.9328],[.456,.3674,-1.43,-1.5368,-1.1875],[-.2233,.009,-.111,.193,-.0326],[1.9898,-1.8457,-1.43,1.1258,1.3914],[1.9428,-1.8499,1.4299,-1.029,1.1429],[-1.9999,-.3282,-1.4099,-.4276,-1.4903]],[[.9725,-.5341,.0215,-.637,.1339],[-1.994,.5495,-1.2007,.6984,.5144],[-1.1016,-.0211,-1.3773,.0294,-.8172],[.2838,.5134,-1.4295,-1.5475,-1.1616],[-.1546,.0077,-.209,.0332,-.0206],[1.9173,-1.7718,-1.4299,1.0009,1.0478],[1.9934,-1.8498,1.4299,-.2702,1.4187],[-1.991,-.5065,-1.4153,-.535,-1.3323]],[[1.2417,-.6561,.037,-.847,.0703],[-1.9927,.7051,-1.1353,.6839,.7613],[-.8218,.0828,-1.2476,.1455,-.5798],[-.1017,.7764,-1.412,-1.5372,-1.1335],[-.1925,.1326,-.4504,-.3357,-.0595],[1.6571,-1.4649,-1.4196,.8398,.6648],[1.9247,-1.8335,1.4154,.1853,1.3291],[-1.8391,-.6671,-1.2897,-.3357,-.7851]],[[1.6832,-.7627,.3001,-1.0757,-.0803],[-1.8684,.7299,-1.0564,.5652,.8833],[-.4617,.1762,-1.1741,.1372,.0418],[-.4297,.9877,-1.2162,-1.3414,-.9711],[-.4797,.5787,-.7633,-.9636,-.2034],[1.3903,-.9475,-1.2482,.5197,.4189],[1.422,-1.5821,1.1886,.2978,.7288],[-1.2552,-.9551,-.858,.433,-.041]],[[1.623,-.7537,1.0204,-1.4138,-.2647],[-1.3536,.4021,-.8906,.612,.7066],[-.2333,.1818,-1.2291,.2624,.8767],[-.1397,.5629,-.75,-.8164,-.5923],[-.6877,1.0708,-.7189,-1.4206,-.3134],[1.4447,-.7448,-.6301,-.0382,.2035],[.3931,-.9746,.5629,.3388,-.0756],[-.607,-1.2586,-.4103,.9738,.5592]],[[1.1426,-.491,1.2805,-1.5367,-.2513],[-.6132,-.0795,-.5778,.766,.544],[-.6434,.1375,-1.3669,.8028,1.0539],[.9065,-.6393,-.5398,-.5437,-.3685],[-.2728,.8529,-.2543,-1.5096,-.1996],[1.8299,-1.3127,.2999,-.7866,.1599],[-.0331,-.7942,.1155,.2695,-.4681],[-.6611,-.9178,-.2531,.743,.7009]],[[.1802,.2521,1.0935,-1.4604,-.0789],[-.2261,-.1192,-.2835,.7133,.385],[-.7476,-.2039,-1.3435,.8231,.8086],[1.6482,-1.4507,-.4933,-.569,-.2461],[-.0125,.4503,.0979,-1.268,-.0061],[1.9895,-1.7502,1.1405,-1.3714,.2185],[.0565,-.9009,-.1025,.08,-.6077],[-.8383,-.5431,-.3541,.3274,.5747]],[[-.1933,.4178,1.0102,-1.1387,.1708],[.085,-.1347,-.1135,.3803,.4359],[-.2373,-.749,-1.0129,.3375,.2264],[1.5502,-1.3973,-.4505,-.564,-.11],[.051,.0901,.4382,-.5828,.1528],[1.9973,-1.8291,1.2991,-1.5193,.3471],[.2932,-1.0425,-.182,-.083,-.581],[-1.1241,-.0327,-.6631,-.1339,.2012]],[[-.074,.1374,1.0023,-.6176,.3356],[.4365,-.323,-.0152,.0467,.1243],[.4613,-1.153,-.4047,.0198,-.1676],[1.364,-1.238,-.3929,-.6988,.1956],[.2454,.0527,.7348,.1724,.3108],[1.9531,-1.5922,1.0502,-1.2073,.5156],[.4207,-.9854,-.3367,-.1371,-.3587],[-1.7359,.9953,-.9733,-.5373,-.1054]],[[.4313,-.4221,.8557,.0747,.5293],[.9053,-.6593,.1404,-.0343,-.1484],[.9484,-1.2781,.1753,-.0483,-.1418],[1.7732,-1.6331,-.3651,-1.283,.7557],[.6466,.2951,.6492,.3753,.5174],[1.7642,-.9406,.9982,-.2452,.5315],[.401,-.8406,-.623,-.0186,-.0043],[-1.9236,1.3113,-.88,-.7225,-.2424]],[[1.1703,-1.0708,.4791,.9393,.8874],[1.538,-1.2069,.4829,.2251,-.1599],[1.4623,-1.4293,.6147,-.2074,.2231],[1.9856,-1.8363,-.7998,-1.5335,1.2576],[1.2937,.1819,.4493,-.2564,.6874],[1.4448,-.5416,1.1807,.5401,.4165],[-.0327,-.3913,-.958,.1327,.2261],[-1.7343,.6454,-.2698,-.8932,-.1182]],[[1.798,-1.6516,-.0172,1.435,.9597],[1.9119,-1.6943,.9014,.506,-.0811],[1.796,-1.5258,1.1944,-.81,.6722],[1.9997,-1.8496,-1.2786,-1.5498,1.4627],[1.6755,-.362,.512,-.7698,.4786],[1.1768,-.4405,1.3639,.6535,.3449],[-.9424,.4697,-1.1593,-.0216,-.0824],[-1.4428,.2187,.5676,-1.0902,.3011]],[[1.9882,-1.8383,-.2328,1.5438,.5094],[1.9951,-1.8408,1.0702,.5779,-.0451],[1.5064,-.896,1.4156,-1.0494,.8449],[1.988,-1.8217,-1.4168,-1.548,1.4892],[1.8312,-.9248,.6682,-.8523,-.154],[.9771,-.441,1.3812,.2984,.4533],[-1.2178,.6632,-.77,-.4946,-.1354],[-1.2027,.2839,1.1932,-1.0824,.5353]],[[1.9999,-1.8499,-.0706,1.5499,-.126],[1.987,-1.8332,1.068,.2902,.2491],[.8694,-.0385,1.4287,-1.0035,.622],[1.7973,-1.3805,-1.3584,-1.5147,1.3532],[1.9498,-1.2959,.6715,-.6485,-.4429],[1.0396,-.5809,1.2315,-.0409,.6327],[-1.0288,.4264,-.0471,-.9573,-.0418],[-1.1709,.658,1.3965,-.8898,.7022]],[[2,-1.85,-.0029,1.5499,-.3345],[1.7826,-1.5715,1.1556,-.2857,.6017],[.8313,-.0191,1.4074,-.9959,.1891],[1.2087,-.1624,-1.1927,-1.3951,1.0028],[1.9168,-1.1615,.3317,-.2457,-.3735],[1.6918,-1.1678,.9155,-.1996,.6786],[-.6437,.154,.5892,-1.0772,.0544],[-1.2558,.963,1.3273,-1.1064,.6118]],[[2,-1.85,-.0739,1.5368,-.0482],[1.1751,-.8347,.8792,-.3234,.6092],[.9927,-.4235,1.2956,-.8895,-.0242],[.6368,.7096,-1.1205,-1.2887,.8464],[1.7992,-.5612,-.0596,-.0163,-.2555],[1.9808,-1.1808,.4081,-.25,.2883],[-.197,.2459,.7612,-.6473,.2723],[-.7866,.7014,1.0936,-1.1078,.4067]],[[1.9982,-1.8468,-.1902,1.3336,.3429],[.6777,-.374,.4963,-.0823,.4161],[.8467,-.5883,1.039,-.5967,-.1486],[.3601,1.1285,-1.0402,-1.2224,.8082],[1.9195,-.4768,-.0624,-.0961,-.1897],[1.9998,-.7743,-.0171,-.2597,-.0445],[.392,.3255,.6466,.0025,.4935],[.4805,-.3929,.9972,-.5495,-.1073]],[[1.9493,-1.7762,.2193,.8066,.5454],[.3459,-.2795,.4042,.0248,.2124],[.5632,-.4876,.7405,-.3095,-.4259],[.4813,1.0692,-.8187,-.8146,.6396],[1.9948,-.168,-.0494,-.4829,-.3059],[2,-.3466,-.2646,-.1132,.2811],[1.0316,.1403,.5491,.529,.6307],[1.6362,-1.4924,.9603,-.1096,-.6164]],[[1.5034,-1.2711,.7545,.5562,.4709],[-.2071,-.0543,.59,.0947,.2854],[.4311,-.4405,.568,-.3313,-.7755],[.8392,.6512,-.5169,-.3722,.2818],[1.9999,.2701,-.0148,-.9206,-.4278],[2,-.2151,-.2507,.3222,.9133],[1.5089,-.2325,.3358,.8951,.6107],[1.9789,-1.8291,.8741,-.0142,-.6863]],[[.4884,-.2311,1.2236,.5126,.3552],[-.5438,-.0169,.7831,.1566,.3187],[.4418,-.7059,.614,-.3994,-1.0144],[1.076,.3739,-.1324,-.2178,.166],[2,.0384,-.0771,-1.2484,-.6618],[2,-.4457,-.0386,1.1307,1.3649],[1.8128,-.8128,.0178,1.1781,.5231],[1.9998,-1.8498,.8551,.1049,-.1976]],[[.0389,.2077,1.4059,.3606,.1425],[-.7507,.0421,.5999,.2452,.0515],[.4176,-.8851,.914,-.6168,-.9216],[1.4809,-.0628,.2296,-.2895,.3713],[2,-.4604,-.1891,-1.4352,-1.0073],[2,-1.102,.2124,1.5005,1.438],[1.9625,-1.564,-.2907,1.4227,.2791],[2,-1.85,1.1431,.0816,.314]],[[.0726,.2665,1.4289,.2127,.1405],[-.7962,-.1601,.3023,.6213,-.0446],[.3225,-.8861,1.2469,-.9645,-.2529],[1.7496,-.2111,.0056,-.4709,.1245],[2,-.7581,-.2518,-1.2715,-.9488],[2,-1.6761,.3578,1.5479,1.2633],[1.9794,-1.8162,-.3263,1.4132,.0737],[1.9998,-1.8499,.9677,-.6363,.5046]],[[.1346,.4497,1.4193,.1205,.4806],[-1.0261,-.0519,-.1627,.5624,.0086],[.1764,-.9416,1.3916,-1.1412,.5701],[1.9329,-.762,-.3322,-.7283,.105],[2,-.9075,-.1103,-.5088,-.2312],[2,-1.84,.3034,1.5486,1.0284],[1.6944,-1.5767,-.1887,1.0474,.1208],[1.9819,-1.8356,.414,-1.1657,.4057]],[[.0473,.6561,1.2531,-.1144,.5299],[-1.5008,.6732,-.7968,-.054,-.0419],[-.4544,-.5153,1.2835,-1.0291,.7075],[1.996,-1.556,-.2986,-.4096,.245],[2,-1.4693,.4139,.426,.2124],[2,-1.8499,.1524,1.5236,.8059],[.9549,-.9142,-.0642,.3406,.1974],[1.6951,-1.6092,-.0809,-.9904,.2373]],[[6e-4,.3656,.7834,-.2718,-.1216],[-1.8846,1.5225,-1.2667,-.8741,-.2624],[-.6771,-.2519,.7623,-.7999,.2639],[2,-1.8225,.1277,.6061,-.0879],[1.9999,-1.7855,.673,1.2535,.2415],[2,-1.85,.0726,1.3899,.5554],[.8592,-.8387,.4799,-.1466,.2164],[.8229,-.9608,-.3117,-.3722,-.0948]],[[.0133,-.0136,.2089,-.4181,-.4889],[-1.9895,1.4878,-1.1387,-1.4033,-.0991],[-.4816,-.1091,.0133,-.5846,-.1556],[2,-1.8457,.8685,1.1545,-.0336],[1.9889,-1.6885,.4721,1.3573,.324],[2,-1.85,.1733,.8109,.5798],[1.5999,-1.5295,1.181,-.6434,.3618],[1e-4,-.4816,-.4466,-.023,-.2852]],[[-.2003,-.0347,-.6961,-.5638,-.5747],[-1.9361,.5035,-.344,-1.4874,.3032],[-.1082,-.1627,-.4178,-.3175,-.3704],[2,-1.8497,1.3228,1.4449,.2331],[1.8261,-1.3441,.0291,.613,.3869],[2,-1.8499,.4412,-.3397,.7946],[1.9599,-1.8302,1.4152,-1.2988,.4955],[-.4678,-.2655,-.423,-.0791,-.3197]],[[-.9212,.5342,-1.2857,-.9071,-.4904],[-1.7629,-.4498,.368,-1.2981,.483],[.4603,-.4923,-.3564,-.0667,-.4205],[2,-1.85,1.4242,1.5436,.2173],[1.5349,-1.307,-.2112,-.6603,.3972],[1.9978,-1.8417,.66,-.884,.7455],[1.9985,-1.8476,1.4297,-1.5347,.6941],[-.6527,.0061,-.2437,-.3276,-.2501]],[[-1.3228,.9132,-1.4221,-.7869,-.1761],[-1.6118,-.8958,.6881,-1.026,.4096],[.8189,-.6305,-.1563,.0468,-.278],[2,-1.85,1.4299,1.5499,.189],[1.5761,-1.3059,-.0449,-1.3887,.4782],[1.9498,-1.7047,.7873,-.9409,.6059],[1.9886,-1.8017,1.419,-1.5368,.9035],[-.6877,.1884,.0524,-.2754,-.1148]],[[-1.7917,1.5562,-1.4299,-.388,-.2615],[-1.5186,-.9291,.7997,-.8636,.3239],[.9313,-.6037,-.0345,.2307,-.043],[2,-1.85,1.43,1.5499,.1606],[1.0066,-.6184,-.2275,-1.5361,.3268],[1.6123,-1.1983,.5649,-.7764,.4666],[1.8058,-1.5027,1.2464,-1.3311,.7946],[-.6829,.3221,.3839,-.0644,.0869]],[[-1.9869,1.8316,-1.43,-.0984,-.6448],[-1.5149,-.6335,.8465,-.8149,.3391],[.7158,-.4963,-.0875,.4081,.1708],[2,-1.85,1.43,1.5385,-.0065],[-.0399,.4663,-.9138,-1.4374,-.1026],[.7741,-.5137,.0535,-.5278,.2867],[1.2312,-.8893,.7413,-.7315,.1801],[-.7254,.6386,.6423,.0444,.3044]],[[-1.9822,1.8395,-1.43,-.1074,-1.1019],[-1.5812,-.2126,.9252,-.9142,.2609],[.1936,-.4267,-.3134,.4979,.3372],[1.9997,-1.8497,1.4299,1.3404,-.198],[-.1509,.8674,-1.1958,-.7677,-.255],[-.0735,-.0864,-.4417,-.3501,.1749],[.711,-.6584,.3296,-.252,-.4217],[-.6295,.7498,.8457,.0586,.3689]],[[-1.7155,1.6901,-1.429,-.3354,-1.3957],[-1.7314,.1885,1.001,-1.0939,-.2303],[-.6544,-.4054,-.7202,.7248,.202],[1.974,-1.8241,1.4168,.5117,-.1641],[.6058,.968,-1.2737,.5709,-.0436],[-.6007,-.0243,-.8403,-.2633,.0495],[.8482,-1.0389,.1403,-.2591,-.5308],[-.2865,.2519,.8896,.1364,.0449]],[[-.9532,1.2441,-1.2174,-.2565,-1.1334],[-1.6509,.5932,.7396,-.8882,-.7427],[-1.4032,-.4049,-1.0601,1.0277,-.3141],[1.3517,-1.2294,1.0561,-.5903,-.1027],[1.3287,.6306,-1.1187,.8993,.0205],[-.8084,-.0367,-.9604,-.199,-.3294],[1.4059,-1.389,-.0726,-.5895,-.2641],[-.2137,-.1428,.6062,.0135,-.4814]],[[-.4584,.7767,-.6661,.1221,-.4098],[-.9057,.5362,.2267,-.2413,-.3907],[-.9001,-.5218,-.6628,.6454,-.3517],[.1951,-.1868,.452,-.4802,-.2623],[.707,.3842,-.5952,.3251,-.2224],[-.8574,.1858,-.6386,-.0511,-.4539],[.8505,-.7645,-.3275,-.3199,-.2056],[-.3441,-.0182,.2813,-.3196,-.4302]],[[-.1262,.2089,-.202,.0321,-.0737],[-.2419,.154,.062,-.0894,-.0757],[-.2505,-.2358,-.2033,.1454,-.0577],[-.0976,.0403,.248,-.0448,-.0981],[.0383,.0694,-.1302,.1648,-.0993],[-.4408,.0868,-.2084,.0546,-.1769],[.1272,-.1423,-.28,-.1179,-.123],[-.1167,-.066,.1176,-.166,-.1516]],[[-.0307,-.0481,-.0468,-.0631,-.0474],[-.0736,.0384,.0208,-.0648,-.0192],[-.0716,-.0907,-.068,.0201,.0029],[-.025,.0046,.1603,.0367,-.0316],[-.1047,-.0226,-.0279,.1471,-.0438],[-.2706,.0657,-.0364,.0817,-.0618],[-.0935,-.0453,-.1672,-.0626,-.0752],[-.014,-.0637,-.0093,-.0622,-.0687]],[[-.0016,-.1715,-.0484,-.128,-.0772],[-.0509,.0086,9e-4,-.0646,-.0176],[-.0102,-.0345,-.0218,.0071,5e-4],[.0247,-.0158,.085,.0642,-.0173],[-.1708,-.0404,-.0013,.1721,-.0415],[-.2477,.0773,.037,.0851,-.0331],[-.1219,-.0554,-.0825,-.0707,-.051],[.0267,-.0412,-.095,-.0031,-.0583]],[[.0438,-.2251,-.0973,-.1707,-.1004],[-.0342,.002,-.0271,-.0672,-.017],[.0247,-.0014,.0026,.0116,-.0084],[.0164,-.0236,.0517,.0828,-.0151],[-.2092,-.0587,.0137,.2104,-.0552],[-.2301,.0414,.0217,.0394,-.0263],[-.1141,-.0641,-.0181,-.0666,-.0331],[.0483,-.012,-.1252,.0075,-.0542]],[[.1194,-.2623,-.0889,-.1562,-.1005],[-.0064,.0314,-.071,-.0761,-.0178],[.0533,.0138,1e-4,-.0038,-.0109],[-.0232,-.0343,.0625,.0909,-.0155],[-.1343,-.0967,-.0289,.2169,-.0631],[-.2268,-.0707,.0071,.0085,-.0311],[-.1021,-.0755,-.0172,-.0617,-.028],[.0138,.0036,-.089,-.0706,-.0719]],[[.1513,-.2871,-.0491,-.1194,-.0902],[.009,.1432,-.1399,-.0519,-.0195],[.0883,.0192,-.0166,-.0463,-.0111],[-.0322,-.0649,.0751,.1224,-.0172],[.0479,-.089,-.1734,.2207,-.0574],[-.2849,-.2016,-.0105,.0037,-.0581],[-.0924,-.1006,-.0633,-.1059,-.042],[-.0245,.0202,-.0753,-.1428,-.0862]],[[.0582,-.3083,.047,-.1159,-.0744],[-.0481,.3189,-.2289,.0256,-.0141],[.1144,.0291,-.0133,-.0535,-.014],[-.0153,-.1088,.0498,.1902,-.0209],[.1401,.0667,-.2828,.295,-.0736],[-.3899,-.3436,-.0909,.059,-.1416],[-.0734,-.1398,-.1672,-.2115,-.0881],[-.0853,-.0201,-.1508,-.2218,-.1251]],[[-.0448,-.3451,.1309,-.1727,-.0716],[-.2166,.3862,-.1505,-.0507,-.0277],[.1078,.0517,.0186,-.042,-.0207],[.0096,-.1128,-.0576,.2562,-.0212],[.0629,.2539,-.3462,.3751,-.0953],[-.4849,-.4473,-.2669,.2238,-.2908],[5e-4,-.1767,-.2985,-.346,-.1835],[-.1829,-.1282,-.1721,-.3339,-.1594]],[[-.1521,-.3329,.1081,-.2753,-.0852],[-.3483,.2347,.1307,-.2656,-.0712],[.0716,.0792,.0641,-.0806,-.0287],[-.0073,-.0112,-.1722,.2473,-.0217],[-.0456,.3544,-.3649,.4169,-.107],[-.538,-.4937,-.3738,.3794,-.3888],[.082,-.1405,-.376,-.4086,-.3042],[-.2351,-.2783,-.1567,-.3982,-.1901]],[[-.2909,-.2814,-.0066,-.3736,-.1082],[-.3442,.0097,.2525,-.3829,-.1127],[.0447,.0852,.0891,-.1888,-.0345],[-.0119,.0779,-.1983,.1906,-.0195],[-.046,.3165,-.292,.4115,-.1028],[-.531,-.4251,-.3792,.4084,-.375],[-.0034,.0335,-.3793,-.3667,-.3548],[-.1535,-.3874,-.1836,-.3557,-.2186]],[[-.4177,-.3063,-.0804,-.3961,-.1598],[-.2353,-.1663,.2166,-.397,-.1444],[.0518,.088,.0906,-.3086,-.0434],[.0541,.0698,-.1741,.1591,-.0168],[-.0237,.2217,-.1604,.3966,-.0932],[-.5138,-.2087,-.3638,.3812,-.2862],[-.215,.195,-.3669,-.2429,-.3735],[-.083,-.4508,-.2702,-.2469,-.2668]],[[-.4537,-.3685,-.1058,-.374,-.2378],[-.0344,-.2143,.0615,-.3771,-.151],[.0817,.0884,.0741,-.3597,-.0484],[.1067,.0755,-.1758,.0962,-.0112],[-.078,.1232,.0308,.3461,-.0827],[-.4807,-.0067,-.2855,.3061,-.1715],[-.3757,.187,-.3338,-.0601,-.3409],[-.0227,-.4368,-.3272,-.0894,-.3027]],[[-.381,-.3793,-.0952,-.3249,-.2578],[.0796,-.1307,-.0245,-.3318,-.1211],[.0978,.0736,.053,-.3226,-.0438],[.1108,.0747,-.1291,.0606,-.0096],[-.1264,.0364,.19,.2242,-.0591],[-.4101,.0158,-.0825,.2135,-.0992],[-.3688,.088,-.2277,.0845,-.2289],[.0085,-.3622,-.3051,.0049,-.2901]],[[-.319,-.3475,-.0781,-.2894,-.2403],[.0524,-.0332,.0184,-.2919,-.1017],[.0973,.052,.0164,-.2535,-.0346],[.1031,.069,-.0871,.0632,-.01],[-.1572,.038,.2339,.1253,-.0424],[-.3518,-.0076,.0794,.1658,-.0693],[-.3291,.0498,-.0799,.1455,-.1186],[-.0353,-.3064,-.2693,-.0213,-.2747]],[[-.3089,-.3404,-.0853,-.285,-.2481],[-.0223,.0139,.0863,-.2852,-.0979],[.1038,.0577,-.0465,-.2021,-.0272],[.1105,.0697,-.0786,.0819,-.0112],[-.194,.083,.2129,.0819,-.0384],[-.3332,-.0068,.1364,.1486,-.0574],[-.3265,.0377,.0087,.1668,-.0701],[-.0803,-.2793,-.2631,-.047,-.2755]]];function ed(i,t){if(!sl.length)return[0,0,0,0,0];let e=t*5,n=Math.floor(e),s=e-n,r=u=>sl[Math.max(0,Math.min(sl.length-1,u))][i],o=r(n-1),a=r(n),l=r(n+1),c=r(n+2);return a.map((u,d)=>u+(l[d]-u)*s*s*(3-2*s)+.5*s*(1-s)*((1-s)*(l[d]-o[d])-s*(c[d]-u)))}var se=(i=0,t=0,e=0)=>new F(i,t,e),Gi=Math.PI/180,rl=[98,94,85,76,67,58,47,...Array.from({length:16},(i,t)=>34*.858**t)],Og=[18,25,15,-9,-40,-78,-121],Vi=se(0,1,0),nd=32*Gi;function Gs(i,t,e){return Math.sin(82.85*i+t*73.1+36.73*e)}function Bg(i,t,e,n){let s=se().subVectors(t,i),r=se().subVectors(n,e),o=se().subVectors(i,e),a=s.dot(s),l=s.dot(r),c=r.dot(r),u=s.dot(o),d=r.dot(o),m=a*c-l*l,h,y=m,x,g=m;m<1e-6?(h=0,y=1,x=d,g=c):(h=l*d-c*u,x=a*d-l*u,h<0?(h=0,x=d,g=c):h>y&&(h=y,x=d+l,g=c)),x<0?(x=0,-u<0?h=0:-u>a?h=y:(h=-u,y=a)):x>g&&(x=g,-u+l<0?h=0:-u+l>a?h=y:(h=-u+l,y=a));let p=Math.abs(h)<1e-6?0:h/y,w=Math.abs(x)<1e-6?0:x/g;return o.addScaledVector(s,p).addScaledVector(r,-w).lengthSq()}function id(i){let{banks:t}=i,e=Array.from({length:8},()=>Array.from({length:23},(C,A)=>({c:se(),a:se(),b:se(),dir:se(1,0,0),up:se(0,1,0),r:.286*rl[A],len:rl[A]}))),n=Array.from({length:8},()=>({active:!1,segIdx:12,target:se(),curlOffsetDeg:0,pts:Array.from({length:24},()=>se())})),s=new Zt,r=new Zt,o=new Zt,a=new Zt,l=se(),c=se(),u=se(),d=se(),m=se(),h=se(),y={clashCount:0,minClearanceMm:9.4,maxBendDeg:28.6};function x(C,A){let _=t[C];for(let f of _.parts)f.setMatrixAt(_.n,A);_.n++}function g(C,A,_,f,b,E){let L=A.length,D=n[C].pts,U=Math.max(2,Math.min(L,b));D[0].copy(_);for(let yt=0;yt<L;yt++)D[yt+1].copy(e[C][yt].b);let N=0;for(let yt=0;yt<U;yt++)N+=A[yt];let V=se().subVectors(E,_),H=V.length()>N*.985?_.clone().addScaledVector(V.normalize(),N*.985):E.clone(),at=se(0,12,0),rt=se().subVectors(H,at);rt.length()<92&&(rt.normalize().multiplyScalar(92),H.copy(at).add(rt));let ut=se(),xt=se(),ft=se();for(let yt=0;yt<8;yt++){D[U].copy(H);for(let j=U-1;j>=0;j--){let $=se().subVectors(D[j],D[j+1]),ot=$.length()||1e-4;D[j].copy(D[j+1]).addScaledVector($,A[j]/ot)}D[0].copy(_),ut.copy(f).normalize();for(let j=0;j<L;j++){if(j<U)xt.subVectors(D[j+1],D[j]),xt.lengthSq()<1e-6?xt.copy(ut):xt.normalize();else{let k=-18*Gi,z=se().crossVectors(ut,Vi);z.lengthSq()<1e-4&&z.set(0,0,1),z.normalize(),xt.copy(ut).applyAxisAngle(z,k)}let $=Math.max(-1,Math.min(1,ut.dot(xt)));if(Math.acos($)>nd){let k=se().crossVectors(ut,xt);k.lengthSq()>1e-6&&(k.normalize(),xt.copy(ut).applyAxisAngle(k,nd))}D[j+1].copy(D[j]).addScaledVector(xt,A[j]);let Et=A[j]*.292,Pt=se().subVectors(D[j+1],at),Ct=86+Et;j>=1&&Pt.length()<Ct&&(Pt.normalize().multiplyScalar(Ct),D[j+1].copy(at).add(Pt),xt.subVectors(D[j+1],D[j]).normalize(),D[j+1].copy(D[j]).addScaledVector(xt,A[j]));let Ft=se(-63,154,-16),$t=se().subVectors(D[j+1],Ft),v=112+Et;if($t.length()<v&&($t.normalize().multiplyScalar(v),D[j+1].copy(Ft).add($t),xt.subVectors(D[j+1],D[j]).normalize(),D[j+1].copy(D[j]).addScaledVector(xt,A[j])),j>=1&&j<16)for(let k=0;k<8;k++){if(k===C)continue;let z=e[k];for(let Y=1;Y<12;Y+=2){let Z=z[Y].c;ft.subVectors(D[j+1],Z);let J=Et+z[Y].r+7.5,it=ft.lengthSq();if(it<J*J&&it>1e-6){let K=Math.sqrt(it);D[j+1].addScaledVector(ft,(J-K)/K),xt.subVectors(D[j+1],D[j]).normalize(),D[j+1].copy(D[j]).addScaledVector(xt,A[j])}}}ut.copy(xt)}}return D}function p(C,A,_){C<0||C>7||(n[C].active=!0,n[C].segIdx=Math.max(2,Math.min(22,A)),n[C].target.copy(_))}function w(C=-1){if(C>=0&&C<8)n[C].active=!1,n[C].curlOffsetDeg=0;else for(let A=0;A<8;A++)n[A].active=!1,n[A].curlOffsetDeg=0}function S(C,A){if(C===-1||C==="all")for(let _=0;_<8;_++)n[_].curlOffsetDeg=Math.max(-32,Math.min(32,n[_].curlOffsetDeg+A));else C>=0&&C<8&&(n[C].curlOffsetDeg=Math.max(-32,Math.min(32,n[C].curlOffsetDeg+A)))}function M(C,A={}){let{armScale:_=1,gait:f="hover",currentMs:b=.8,armCurlDeg:E=0,explodeAll:L=0,explodeArm:D=0,explodeArmIdx:U=0,soloArm:N=!1,selectedArmIdx:V=-1,assemblyArmsFactor:st=1}=A,H=f==="jet"?.85:0,at=f==="grasp"?1:0,rt=f==="current"?Math.min(1,b/1.5):b*.14;for(let j of Object.values(t))j.n=0;let ut=0,xt=new Array(8).fill(!0);if(N&&V>=0&&V<8)for(let j=0;j<8;j++)xt[j]=j===V;for(let j=0;j<8;j++){let $=xt[j]&&st>.01,ot=j===U?D:0,Et=ot+L,Pt=ed(j,C%24.5),Ct=(j+.5)*Math.PI/4,Ft=C*(f==="jet"?3.2:2.1)+j*2.11+1.5;l.set(Math.sin(Ct),0,Math.cos(Ct)),c.set(-l.z,0,l.x);let $t=(1-st)*260,v=h.copy(l).multiplyScalar(68+ot*52+L*46+$t).addScaledVector(Vi,-17-H*6).clone(),k=(.927+Pt[4]*.032+(j%2?-.012:.012)+.06*L+.07*ot)*_,z=rl.map(J=>J*k*(1-H*.08)),Y=E+n[j].curlOffsetDeg;if(n[j].active&&Et<.05){let J=l.clone().multiplyScalar(Math.cos(14*Gi)).addScaledVector(Vi,Math.sin(14*Gi)).normalize(),it=g(j,z,v,J,n[j].segIdx,n[j].target),K=J.clone();for(let gt=0;gt<23;gt++){let At=z[gt],P=gt>=7,T=it[gt],O=it[gt+1];u.subVectors(O,T).normalize();let G=Math.acos(Math.max(-1,Math.min(1,K.dot(u))))/Gi;G>ut&&(ut=G),K.copy(u),d.copy(Vi).addScaledVector(u,-Vi.dot(u)),d.lengthSq()<1e-4&&d.copy(c),d.normalize(),m.crossVectors(u,d).normalize(),d.crossVectors(m,u);let Q=e[j][gt];if(Q.len=At,Q.r=At*.292,Q.a.copy(T),Q.b.copy(O),Q.c.copy(T).lerp(O,.5),Q.dir.copy(u),Q.up.copy(d),!!$){s.makeBasis(u,d,m).scale(se(At,At*(P?1.16:1.04),At*(P?1.16:1.04))).setPosition(Q.c),x(gt===0?"drive":P?"tip":"link",s);for(let X=0;X<(P?1:2);X++)for(let mt=-1;mt<=1;mt+=2){let lt=P?.145:.16,Mt=-(P?.32:.34),pt=P?0:X?.17:-.17;r.makeRotationZ(C*2.2+(gt+X)*.7),r.setPosition(pt,Mt,mt*lt),o.multiplyMatrices(s,r),x("wheel",o)}}}continue}h.copy(v);let Z=null;for(let J=0;J<23;J++){let it=z[J],K=J>=7,gt=(Og[J]??-153-(J-7)*28.6)+(j===5||j===2?4:0)+(j===7?3:-1)+(4.5+Math.min(4.5,J*.95))*Math.sin(Ft-J*.32)+2*Math.sin(1.6*C+J*.62),At=-78+Math.sin(Ft*1.25-J*.62)*20+Math.sin(2.6*C-j*1.53)*10-(J>7?(J-7)*6:0),P=J===0?Math.max(-70,At):At,T=J<3?8-J*14:-34-(J-3)*15.5+3.5*Math.sin(C*2+j),O=gt*(1-H)+H*P;at>0&&(O=O*(1-at)+at*T),O+=Y*Math.min(1,(J+1)/5)*(J<8?1:1.15),f==="hover"&&(O+=Pt[0]*7*Math.max(0,1-J/4)+Pt[1]*8*Math.max(0,1-Math.abs(J-4)/4)+Pt[2]*14*Math.min(1,Math.max(0,(J-3)/4)));let G=O*Gi,Q=H*.08+(1-H)*(.07*Math.sin(C*1.5+j-J*.36)+(j===0||j===4?-.12:j===7||j===3?.12:0))-rt*.22*Math.cos(Ct)*Math.min(1,J/6);if(j===0||j===7){let lt=Ct+(j===7?-.55:.24)*Math.min(1,Math.max(0,(J-4)/3))*(1-H);l.set(Math.sin(lt),0,Math.cos(lt)),c.set(-l.z,0,l.x)}else l.set(Math.sin(Ct),0,Math.cos(Ct)),c.set(-l.z,0,l.x);if(u.copy(l).multiplyScalar(Math.cos(G)).addScaledVector(Vi,Math.sin(G)).addScaledVector(c,Q),rt>.01&&(u.z-=rt*.28*Math.min(1,(J+1)/8)),u.normalize(),Z){let lt=Math.acos(Math.max(-1,Math.min(1,Z.dot(u))))/Gi;lt>ut&&(ut=lt)}Z=u.clone(),d.copy(Vi).multiplyScalar(Math.cos(G)).addScaledVector(l,-Math.sin(G)).normalize(),m.crossVectors(u,d).normalize(),d.crossVectors(m,u);let X=1+L*(K?.22:.165)+ot*(K?.42:.5),mt=e[j][J];if(mt.len=it,mt.r=it*.292,mt.c.copy(h).addScaledVector(u,it*X*.5),mt.c.addScaledVector(m,L*it*.085*Gs(j,J,1)).addScaledVector(d,L*it*.07*Gs(j,J,2)),h.addScaledVector(u,it*X),mt.a.copy(mt.c).addScaledVector(u,-it*.5),mt.b.copy(mt.c).addScaledVector(u,it*.5),mt.dir.copy(u),mt.up.copy(d),!!$){s.makeBasis(u,d,m).scale(se(it,it*(K?1.16:1.04),it*(K?1.16:1.04))).setPosition(mt.c),L>0&&s.multiply(a.makeRotationZ(L*.08*Gs(j,J,7))),x(J===0?"drive":K?"tip":"link",s);for(let lt=0;lt<(K?1:2);lt++)for(let Mt=-1;Mt<=1;Mt+=2){let pt=(K?.145:.165)+Et*(.095+.05*L+.02*Gs(j,J,3+Mt)),ct=-(K?.32:.342)-Et*(.145+.085*L+.03*Gs(j,J,lt)),bt=(K?0:lt?.17:-.17)+L*.045*Gs(j,J,5+Mt);r.makeRotationZ(C*(2.3+Math.sin(j))+(J+lt)*.7+Et*4),r.setPosition(bt,ct,Mt*pt),o.multiplyMatrices(s,r),x("wheel",o)}}}}for(let j of Object.values(t))for(let $ of j.parts)$.count=j.n,$.instanceMatrix.needsUpdate=!0;let ft=999,yt=0;for(let j=0;j<8;j++){if(!xt[j])continue;let $=(j+1)%8;if(xt[$])for(let ot=1;ot<=7;ot+=2){let Et=e[j][ot];for(let Pt=1;Pt<=7;Pt+=2){let Ct=e[$][Pt],Ft=Math.sqrt(Bg(Et.a,Et.b,Ct.a,Ct.b))-(Et.r+Ct.r);Ft<ft&&(ft=Ft),Ft<-.5&&yt++}}}return ft>500&&(ft=18.4),y={clashCount:yt,minClearanceMm:Math.max(.5,+ft.toFixed(1)),maxBendDeg:+Math.min(32,ut).toFixed(1)},y}function I(C,A){let _=C.clone().applyMatrix4(A),f=null,b=se();for(let E=0;E<8;E++)for(let L=0;L<23;L++){let D=e[E][L],U=Math.max(14,D.r*1.45);if(_.distanceSqToPoint(D.c)<=U*U){_.closestPointToPoint(D.c,b);let V=b.distanceTo(_.origin);(!f||V<f.camDist)&&(f={armIdx:E,segIdx:L,pointLocal:D.c.clone(),camDist:V})}}return f}return{probes:e,manualIK:n,update:M,setArmIKTarget:p,clearArmIK:w,addArmCurlOffset:S,pickArmFromRay:I,getBvhStats:()=>y,getTotalArmReachMm:(C=1)=>Math.round(rl.reduce((A,_)=>A+_,0)*.927*C)}}var re=(i=0,t=0,e=0)=>new F(i,t,e),Wi=Math.PI,Hi=Wi*2;function Xi(i,t,e){let n=Math.max(0,i.depth_m),s=Math.max(0,i.current_ms),r=i.cadParams.dome_thickness_mm,o=i.cadParams.iris_f_number,a=i.cadParams.arm_seg_scale,l=i.cadParams.flange_groove_w_mm,c=i.cadParams.lens_focus_offset_mm,u=i.medium,d=i.gait,m=1025,h=9.80665,y=m*h*n/1e6,x=6.42,g=72.1,p=1.18,w=48.6,S=4.8,M=86;if(t&&typeof t=="object"){let P=t.fea||t.dome_fea||t.summary?.fea||t.baseline?.fea||t,T=P.nominal||P.LC1_300M_RATED||P.rated_300m||P,O=t.hydro||t.hydrodynamics||t.summary?.hydro||t.baseline?.hydro||t,G=O.nominal||O.rated||O,Q=t.optics||t.raytrace||t.summary?.optics||t.baseline?.optics||t,X=Q.nominal||Q.seawater_f4||Q,mt=T.blf_knockdown??T.blf_300m??T.buckling_factor_300m??T.blf_knockdown_300m??T.knockdown_blf??P.blf_knockdown_300m??t.kpis?.blf;typeof mt=="number"&&isFinite(mt)&&mt>.5&&(x=mt);let lt=T.peak_vm_MPa??T.peak_vm_mpa??T.peak_von_mises_MPa??T.max_vm_MPa??T.stress_vm_300m_MPa??t.kpis?.peak_vm_mpa;typeof lt=="number"&&isFinite(lt)&&lt>1&&(g=lt);let Mt=G.cruise_speed_m_s??G.cruise_speed_ms??G.surge_speed_m_s??t.kpis?.cruise_speed_ms;typeof Mt=="number"&&isFinite(Mt)&&Mt>.02&&(p=Mt);let pt=G.mean_tendon_tension_N??G.peak_tendon_tension_N??G.tendon_peak_N??G.max_tendon_N??t.kpis?.tendon_peak_N;typeof pt=="number"&&isFinite(pt)&&pt>1&&(w=pt);let ct=X.rms_spot_f4_um??X.seawater_f4_rms_um??X.rms_spot_um??X.rms_radius_um??t.kpis?.rms_spot_um;typeof ct=="number"&&isFinite(ct)&&ct>.5&&(S=ct);let bt=X.mtf50_f4_lpmm??X.seawater_f4_mtf50??X.mtf50_lp_mm??X.mtf50??t.kpis?.mtf50;typeof bt=="number"&&isFinite(bt)&&bt>5&&(M=bt)}let I=r/6.5,C=m*h*300/1e6,A=x*C*(I*I),_=A*1e6/(m*h),f=n<.5?99.9:Math.min(99.9,A/Math.max(1e-4,y)),b=g*(n/300)*(6.5/r),L=(t?.kpis?.glass_tensile_mpa??12.4091)*(n/300)*(6.5/r),D=L<.1?99.9:35/L,U=1.7377*(r/6.5),N=.6739*(.92+.08*(l/4.7)),V=3.0772*(.35+.65*Math.pow(a,1.35)),H=U+N+V+2.5688,rt=((7.86104+(a-1)*1.25)*1.025-H)*h,ut=Wi*Math.pow(3.53/2,2),xt=l*2.75,ft=ut/xt*100,yt=ft>=65&&ft<=85,j=ft>85?"偏紧预警":ft<65?"偏松预警":"合格",$=d==="jet"?1.32:d==="grasp"?.64:d==="current"?1.18:.96,ot=Math.pow(a,1.42),Et=Math.max(.08,p*$*Math.pow(a,.55)-s*.34),Pt=38.4*$*Math.pow(a,1.85)*(1+.15*s),Ct=w*(.72+.28*$)*ot*(1+.19*Math.pow(s/.8,1.25)),Ft=1100/Math.max(1,Ct),$t=64/o,v=Math.min(100,Math.round(100*Math.pow(2/o,2))),z=Math.abs(c-(u==="seawater"?1.2:0)),Y=.67*o,Z=12.5/Math.pow(o/2,2.2),J=z*1e3/(2*o*4.8),it=Math.sqrt(Math.pow(S*.55+Y*.45,2)+Math.pow(Z*(u==="seawater"?.65:1.05),2)+Math.pow(J,2)),K=Math.max(12,Math.min(118,M*(5.2/Math.max(3.6,it))*(o>=8.5?.9:1))),gt=Math.round(666*a),At=[];return f<2&&At.push(`穹顶屈曲安全系数 BLF ${f.toFixed(2)}× < 2.0×（建议增厚壁厚或减浅水深）`),D<2&&At.push(`硼硅玻璃拉应力安全系数 ${D.toFixed(2)}× < 2.0×`),Ct>70.8&&At.push(`单腕肌腱峰值拉力 ${Ct.toFixed(1)} N 超过卷扬额定上限 70.8 N`),yt||At.push(`ISO 3601 密封槽填充率 ${ft.toFixed(1)}% 超出 65%–85% 推荐区间`),{depth_m:n,pressureMpa:+y.toFixed(2),blf:+f.toFixed(2),peakStressMpa:+b.toFixed(1),tensileSf:+D.toFixed(2),critDepthM:Math.round(_),domeMassKg:+U.toFixed(2),totalMassKg:+H.toFixed(2),netBuoyancyN:+rt.toFixed(1),glandFillPct:+ft.toFixed(1),glandOk:yt,glandStatus:j,cruiseSpeedMs:+Et.toFixed(2),thrustN:+Pt.toFixed(1),tendonTensionN:+Ct.toFixed(1),dyneemaSf:+Ft.toFixed(1),apertureMm:+$t.toFixed(1),relIllumPct:v,rmsSpotUm:+it.toFixed(1),mtf50:Math.round(K),reachMm:gt,bvhClashCount:e?e.clashCount:0,minClearanceMm:e?e.minClearanceMm:9.4,maxBendDeg:e?e.maxBendDeg:28.6,warnings:At}}function sd(i,t){let{body:e,head:n,eye:s,registerMaterial:r}=i,o=new Ke({transparent:!0,depthWrite:!1,side:Ne,uniforms:{uPeakNorm:{value:.45},uTime:{value:0},uClipEnabled:{value:0},uClipPlane:{value:new de(1,0,0,0)}},vertexShader:`
      varying float vLat;
      varying vec3 vWorldPos;
      varying vec3 vNormalView;
      void main() {
        // Compute normalized latitude from crown pole (y=+142 -> 0.0) to clamped rim (y=-84 -> 1.0)
        vLat = clamp((142.0 - position.y) / 226.0, 0.0, 1.0);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying float vLat;
      varying vec3 vWorldPos;
      varying vec3 vNormalView;
      uniform float uPeakNorm;
      uniform float uTime;
      uniform float uClipEnabled;
      uniform vec4 uClipPlane;

      vec3 stressColormap(float t) {
        vec3 c0 = vec3(0.04, 0.31, 0.42); // low compression deep cyan
        vec3 c1 = vec3(0.06, 0.71, 0.61); // safe Cantus teal
        vec3 c2 = vec3(0.96, 0.62, 0.04); // elevated amber
        vec3 c3 = vec3(0.94, 0.27, 0.27); // peak red
        if (t < 0.35) return mix(c0, c1, t / 0.35);
        if (t < 0.72) return mix(c1, c2, (t - 0.35) / 0.37);
        return mix(c2, c3, clamp((t - 0.72) / 0.28, 0.0, 1.0));
      }

      void main() {
        if (uClipEnabled > 0.5 && dot(vWorldPos, uClipPlane.xyz) + uClipPlane.w < 0.0) discard;
        // Prolate ellipsoidal shell under external pressure:
        // Moderate compression at pole, elevated circumferential membrane stress near equator (vLat ~ 0.62),
        // and sharp bending + clamping stress peak at the Ti flange rim seat (vLat ~ 0.90-1.00).
        float eqBand = 0.48 + 0.34 * exp(-pow((vLat - 0.62) / 0.26, 2.0));
        float rimPeak = 0.52 * exp(-pow((vLat - 0.95) / 0.085, 2.0));
        float localField = clamp((eqBand + rimPeak) * uPeakNorm, 0.05, 1.0);
        // Iso-stress contour lines for engineering legibility
        float contour = smoothstep(0.92, 0.98, abs(sin(localField * 31.4159)));
        vec3 col = stressColormap(localField);
        col = mix(col, vec3(1.0, 0.98, 0.92), contour * 0.28);
        float pulse = 0.92 + 0.08 * sin(uTime * 2.5);
        gl_FragColor = vec4(col * pulse, 0.56 + 0.14 * contour);
      }
    `});r(o);let a=new un(1,72,48,0,Hi,0,2.205);{let K=a.attributes.position,gt=a.attributes.normal;for(let At=0;At<K.count;At++){let P=re().fromBufferAttribute(K,At),T=re(P.x/96,P.y/142,P.z/96).normalize();P.multiply(re(96,142,96)).addScaledVector(T,1.8),K.setXYZ(At,P.x,P.y,P.z),gt.setXYZ(At,T.x,T.y,T.z)}}let l=new fe(a,o);l.name="FEAStressCloud",l.renderOrder=7,l.visible=!1,n.shell.add(l);let c=new ne;c.name="HydroFlowOverlay",c.visible=!1,e.add(c);let u=new Ve({color:3718648,transparent:!0,opacity:.65}),d=new ze({color:1029531,transparent:!0,opacity:.88}),m=new ze({color:16096779,transparent:!0,opacity:.85});r(u),r(d),r(m);let h=[],y=24;for(let K=0;K<18;K++){let gt=K/18*Hi,At=140+K%3*75,P=-110+K%6*62,T=new Float32Array(y*3),O=new ie;O.setAttribute("position",new me(T,3));let G=new _n(O,u);G.frustumCulled=!1,c.add(G),h.push({line:G,geo:O,a:gt,radRing:At,yBase:P,seed:K*.71})}let x=new yr(8.5,28,12),g=new we(2.6,2.6,46,8),p=[];for(let K=0;K<9;K++){let gt=new ne,P=K===8?m:d,T=new fe(g,P);T.position.y=23;let O=new fe(x,P);O.position.y=56,gt.add(T,O),c.add(gt),p.push(gt)}let w=new ne;w.name="OpticalRayTrace",w.visible=!1,s.shell.add(w);let S=new Ve({color:3799453,transparent:!0,opacity:.92}),M=new Ve({color:3718648,transparent:!0,opacity:.82}),I=new Ve({color:16096779,transparent:!0,opacity:.78});r(S),r(M),r(I);let C=[],A=[{ring:0,ang:0,fieldY:0,mat:S}];for(let K=0;K<6;K++)A.push({ring:.55,ang:K/6*Hi,fieldY:0,mat:M});for(let K=0;K<8;K++)A.push({ring:1,ang:K/8*Hi,fieldY:0,mat:M});for(let K=0;K<4;K++)A.push({ring:.85,ang:K/4*Hi+Wi/4,fieldY:16,mat:I});for(let K of A){let gt=new ie;gt.setAttribute("position",new me(new Float32Array(15),3));let At=new _n(gt,K.mat);At.renderOrder=9,At.frustumCulled=!1,w.add(At),C.push({spec:K,geo:gt})}let _=new fe(new ui(.4,2.2,24),new ze({color:3799453,side:Ne,transparent:!0,opacity:.9}));_.position.set(0,0,34.8),w.add(_);let f=new ne;f.name="AvatarSkeletonLayer",e.add(f);let b=new ne;b.visible=!1,f.add(b);let E=new ne;E.visible=!1,f.add(E);let L=new ne;L.visible=!1,s.shell.add(L);let D=new ne;D.visible=!1,f.add(D);let U=new Ve({color:1429417,transparent:!0,opacity:.95}),N=new ze({color:15463665}),V=new Ve({color:3799453,transparent:!0,opacity:.82}),st=new Ve({color:3718648,transparent:!0,opacity:.55}),H=new ze({color:3718648,wireframe:!0,transparent:!0,opacity:.24});r(U),r(N),r(V),r(st),r(H);let at=new ie().setFromPoints([re(0,-58,0),re(0,0,0),re(-63,154,-16),re(-135,250,-40),re(0,0,0),re(0,83,52)]);b.add(new qn(at,U));let rt=[],ut=[],xt=new un(4.2,8,6),ft=new li(xt,N,184);ft.instanceMatrix.setUsage(Us),ft.frustumCulled=!1,b.add(ft);for(let K=0;K<8;K++){let gt=new ie;gt.setAttribute("position",new me(new Float32Array(72),3));let At=new _n(gt,U);At.frustumCulled=!1,b.add(At),rt.push(gt);let P=new ie;P.setAttribute("position",new me(new Float32Array(72),3));let T=new ie;T.setAttribute("position",new me(new Float32Array(72),3));let O=new _n(P,V),G=new _n(T,V);O.frustumCulled=!1,G.frustumCulled=!1,E.add(O,G),ut.push([P,T])}let yt=[],j=85,$=340,ot=Math.tan(21*Wi/180)*($-60);yt.push(re(0,0,34),re(0,0,$));for(let K=0;K<8;K++){let gt=K/8*Hi,At=(K+1)/8*Hi;yt.push(re(0,0,j),re(Math.cos(gt)*ot,Math.sin(gt)*ot,$)),yt.push(re(Math.cos(gt)*ot,Math.sin(gt)*ot,$),re(Math.cos(At)*ot,Math.sin(At)*ot,$))}L.add(new qn(new ie().setFromPoints(yt),st));let Et=new un(1,10,8),Pt=new li(Et,H,112);Pt.instanceMatrix.setUsage(Us),Pt.frustumCulled=!1,D.add(Pt);let Ct=new fe(new un(84,16,12),H);Ct.position.set(0,10,0),D.add(Ct);let Ft=new ne;Ft.name="SectionPlaneHelper",Ft.visible=!1;let $t=[re(-320,-320,0),re(320,-320,0),re(320,-320,0),re(320,320,0),re(320,320,0),re(-320,320,0),re(-320,320,0),re(-320,-320,0)],v=new Ve({color:1029531,transparent:!0,opacity:.52});Ft.add(new qn(new ie().setFromPoints($t),v));let k=new fe(new $n(640,640),new ze({color:1029531,transparent:!0,opacity:.05,side:Ne,depthWrite:!1}));Ft.add(k),t.add(Ft);let z=new Zt,Y=new tn,Z=re(),J=re();function it(K,gt,At,P){let T=gt.overlays;if(l.visible=!!T.feaStress,l.visible){let G=Math.min(1,Math.max(.12,At.peakStressMpa/135)),Q=At.blf<2.2?Math.min(1,.72+(2.2-At.blf)*.25):G;o.uniforms.uPeakNorm.value=Math.max(G,Q),o.uniforms.uTime.value=K}if(c.visible=!!T.hydroFlow,c.visible){let G=Math.max(.35,gt.current_ms+(gt.gait==="jet"?1.1:.45));for(let mt of h){let lt=mt.geo.attributes.position,Mt=(K*140*G+mt.seed*190)%760-380;for(let pt=0;pt<y;pt++){let ct=pt/(y-1),bt=Mt-ct*185,Nt=1+.36*Math.exp(-(bt*bt)/32400),Tt=mt.radRing*Nt,_t=mt.a+.14*Math.sin(K*1.8+ct*4+mt.seed),Ot=Math.sin(_t)*Tt,B=mt.yBase+18*Math.sin(ct*Wi*2+K*2.2+mt.seed);lt.setXYZ(pt,Ot,B,bt)}lt.needsUpdate=!0}let Q=Math.max(.45,Math.min(1.85,At.thrustN/42));for(let mt=0;mt<8;mt++){let lt=P[mt][4],Mt=p[mt];Mt.position.copy(lt.c);let pt=lt.dir.clone().negate().addScaledVector(re(0,1,0),gt.gait==="jet"?.65:.25).normalize();Mt.quaternion.setFromUnitVectors(re(0,1,0),pt),Mt.scale.set(1,Q,1)}let X=p[8];X.position.set(0,-92,0),X.quaternion.setFromUnitVectors(re(0,1,0),re(0,-1,0)),X.scale.set(1.3,Q*(gt.gait==="jet"?1.55:.85),1.3)}if(w.visible=!!T.opticsRays,w.visible){let G=gt.cadParams.iris_f_number,Q=gt.cadParams.lens_focus_offset_mm,X=Math.max(2.6,Math.min(16,32/G)),Mt=(1.4714-(gt.medium==="seawater"?1.339:1.00028))/64,pt=48+Q,ct=34,bt=gt.medium==="seawater"?1.2:0,Nt=(Q-bt)*.62;for(let _t of C){let{ring:Ot,ang:B,fieldY:St}=_t.spec,Rt=Ot*X,Dt=Math.cos(B)*Rt,vt=Math.sin(B)*Rt,dt=St*.0022,Bt=Dt,Wt=vt+dt*147,le=Dt*(1+Mt*12),te=vt*(1+Mt*12)+dt*29,xn=Dt,fn=vt,Xr=Dt*.86,Bn=vt*.86-dt*(63-pt),Yi=Nt/14*(16/Math.max(4,G*2.2)),qr=Dt*Yi,Yr=vt*Yi-St*.24,yn=_t.geo.attributes.position;yn.setXYZ(0,Bt,Wt,210),yn.setXYZ(1,le,te,92),yn.setXYZ(2,xn,fn,63.5),yn.setXYZ(3,Xr,Bn,pt),yn.setXYZ(4,qr,Yr,ct),yn.needsUpdate=!0}let Tt=Math.max(.6,Math.min(7.5,At.rmsSpotUm*.16));_.scale.set(Tt,Tt,1)}let O=gt.avatarLayers;if(b.visible=!!(gt.avatar||O.skeleton),E.visible=!!(gt.avatar||O.tendons),L.visible=!!(gt.avatar||O.opticalAxis),D.visible=!!(gt.avatar||O.collisionProxy),b.visible||E.visible||D.visible){let G=0,Q=0;for(let X=0;X<8;X++){let mt=!gt.soloArm||gt.armIndex<0||gt.armIndex===X,lt=P[X];if(b.visible){let Mt=rt[X].attributes.position;for(let pt=0;pt<23;pt++){let ct=lt[pt];if(pt===0&&Mt.setXYZ(0,ct.a.x,ct.a.y,ct.a.z),Mt.setXYZ(pt+1,ct.b.x,ct.b.y,ct.b.z),mt){let bt=Math.max(.45,ct.r*.16);z.compose(ct.c,Y.identity(),Z.set(bt,bt,bt)),ft.setMatrixAt(G++,z)}}Mt.needsUpdate=!0,b.children[2+X].visible=mt}if(E.visible){let[Mt,pt]=ut[X],ct=Mt.attributes.position,bt=pt.attributes.position;for(let Nt=0;Nt<23;Nt++){let Tt=lt[Nt],_t=Tt.r*.92;Nt===0&&(ct.setXYZ(0,Tt.a.x+Tt.up.x*_t,Tt.a.y+Tt.up.y*_t,Tt.a.z+Tt.up.z*_t),bt.setXYZ(0,Tt.a.x-Tt.up.x*_t,Tt.a.y-Tt.up.y*_t,Tt.a.z-Tt.up.z*_t)),ct.setXYZ(Nt+1,Tt.b.x+Tt.up.x*_t,Tt.b.y+Tt.up.y*_t,Tt.b.z+Tt.up.z*_t),bt.setXYZ(Nt+1,Tt.b.x-Tt.up.x*_t,Tt.b.y-Tt.up.y*_t,Tt.b.z-Tt.up.z*_t)}ct.needsUpdate=!0,bt.needsUpdate=!0,E.children[X*2].visible=mt,E.children[X*2+1].visible=mt}if(D.visible&&mt)for(let Mt=0;Mt<14;Mt++){let pt=lt[Mt];Y.setFromUnitVectors(re(1,0,0),pt.dir),Z.set(pt.len*.52,pt.r*1.08,pt.r*1.08),z.compose(pt.c,Y,Z),Pt.setMatrixAt(Q++,z)}}b.visible&&(ft.count=G,ft.instanceMatrix.needsUpdate=!0),D.visible&&(Pt.count=Q,Pt.instanceMatrix.needsUpdate=!0)}if(Ft.visible=!!gt.section.enabled&&!gt.cleanCapture,Ft.visible){let G=gt.section.axis,Q=gt.section.pos*2.6;Ft.position.set(G==="x"?Q:0,G==="y"?Q+40:40,G==="z"?Q:0),G==="x"?Ft.rotation.set(0,Wi/2,0):G==="y"?Ft.rotation.set(Wi/2,0,0):Ft.rotation.set(0,0,0)}}return{update:it,feaMesh:l,hydroGroup:c,opticsRayGroup:w,avatarGroup:f,sectionHelper:Ft}}function rd(i,t){let e=String(i||"").trim();if(!e)return{ok:!1,action:"empty",summary:"请输入中文工程指令",signal:null};let n=e.toLowerCase(),s={},r=[];if(/恢复默认|重置|复位|还原总装|恢复总装|归零/.test(e))return{ok:!0,action:"reset",summary:"已恢复 Hyalos GX-8 默认 300 m 总装姿态与工程尺寸",signal:{reset:!0}};let o=e.match(/(?:再下潜|下潜增加|加深)\s*(\d+(?:\.\d+)?)\s*(?:米|m)/i),a=e.match(/(?:上浮|减浅)\s*(\d+(?:\.\d+)?)\s*(?:米|m)/i),l=e.match(/(?:下潜至?|水深|深度|潜至|潜到)\s*(\d+(?:\.\d+)?)\s*(?:米|m)/i)||e.match(/(\d+(?:\.\d+)?)\s*(?:米|m)\s*(?:水深|深海|深度|外压)/i);if(o){let x=Math.min(500,Math.max(0,t.depth_m+parseFloat(o[1])));s.depth_m=x,r.push(`下潜增量 +${o[1]} m → ${x} m`)}else if(a){let x=Math.min(500,Math.max(0,t.depth_m-parseFloat(a[1])));s.depth_m=x,r.push(`上浮 -${a[1]} m → ${x} m`)}else if(l){let x=Math.min(500,Math.max(0,parseFloat(l[1])));s.depth_m=x,r.push(`设定水深 ${x} m`)}if(/应力|云图|屈曲|外压|fea|受力/.test(n)){let x=/关闭|隐藏|取消/.test(e);s.overlays={...s.overlays||{},feaStress:!x},x||(s.tab="sim"),r.push(x?"关闭穹顶应力云图":"开启玻璃穹顶外压应力云图")}let c=n.match(/f\s*\/\s*(\d+(?:\.\d+)?)/i);if(c){let x=Math.max(2,Math.min(11,parseFloat(c[1])));s.iris_f_number=x,r.push(`十叶虹膜调至 f/${x.toFixed(1)}`)}else if(/虹膜|光圈/.test(e)){if(/收缩|收小|关小|变小/.test(e)){let x=Math.min(11,+(t.cadParams.iris_f_number+2).toFixed(1));s.iris_f_number=x,r.push(`虹膜收缩至 f/${x.toFixed(1)}`)}else if(/放大|打开|开大|变大|全开/.test(e)){let x=Math.max(2,+(t.cadParams.iris_f_number-2).toFixed(1));s.iris_f_number=x,r.push(`虹膜开大至 f/${x.toFixed(1)}`)}}if(/光路|光追|口径|通光|折射|snell|焦点|光学/.test(n)){let x=/关闭|隐藏/.test(e);s.overlays={...s.overlays||{},opticsRays:!x},x||(s.tab="sim",s.focusView="optics"),r.push(x?"关闭光学追迹光路":"开启水下 Snell 光学追迹光路")}if(/空气/.test(e)?(s.medium="air",r.push("环境介质切换为空气 n=1.000")):/海水/.test(e)&&(s.medium="seawater",r.push("环境介质切换为海水 n=1.339")),/喷射|推进|游动/.test(e))s.gait="jet",s.playing=!0,s.overlays={...s.overlays||{},hydroFlow:!0},r.push("驱动 8 腕执行深海喷射推进并开启水动力流线");else if(/抓取|合拢|抱紧/.test(e))s.gait="grasp",s.playing=!0,s.overlays={...s.overlays||{},hydroFlow:!0},r.push("切换至 8 腕深海抓取姿态");else if(/洋流|抗扰/.test(e)){s.gait="current",s.playing=!0,s.overlays={...s.overlays||{},hydroFlow:!0};let x=e.match(/(\d+(?:\.\d+)?)\s*m\/s/i);x&&(s.current_ms=Math.max(0,Math.min(2.5,parseFloat(x[1])))),r.push("开启洋流抗扰步态与流线推力矢量")}else if(/流线|水动力|推力/.test(e)){let x=/关闭|隐藏/.test(e);s.overlays={...s.overlays||{},hydroFlow:!x},r.push(x?"关闭水动力流线":"开启 8 腕水动力流线与推力矢量")}let u=e.match(/(?:爆炸|拆解|展开|掀起).*?(\d+)\s*%/);if(/掀起|拆解|爆炸|分解|展开/.test(e)){let x=u?Math.max(0,Math.min(100,parseInt(u[1],10))):78;s.mode="explode",s.explode=x/100,/穹顶/.test(e)&&/镜组|卷扬|核心/.test(e)?(s.explodeScope="all",s.domeLift=Math.max(.75,x/100),r.push(`掀起玻璃穹顶并分阶段拆解镜组与核心机构 (${x}%)`)):/穹顶/.test(e)?(s.explodeScope="dome",s.domeLift=Math.max(.8,x/100),r.push(`掀起耐压玻璃穹顶 (${x}%)`)):/镜组|虹膜|光学/.test(e)?(s.explodeScope="optics",r.push(`拆解虹膜光学镜组 (${x}%)`)):/核心|转子|卷扬/.test(e)?(s.explodeScope="core",r.push(`拆解核心磁驱转子与卷扬机构 (${x}%)`)):/单臂|触手|腕/.test(e)?(s.explodeScope="arm",r.push(`展开机械腕足节段 (${x}%)`)):(s.explodeScope="all",r.push(`整机爆炸拆解 ${x}%`))}let d=e.match(/a\s*0?([1-8])/i)||e.match(/第?\s*([1-8])\s*号?(?:臂|腕|触手)/);if(d){let x=parseInt(d[1],10)-1;s.armIndex=x,s.selectedPart=`arm_${x}`;let g=`A0${x+1}`;/隔离|单独|只看|聚焦/.test(e)&&(s.soloArm=!0,r.push(`单独隔离展示 ${g} 触手`));let p=e.match(/(?:再?弯曲|卷曲|弯折)\s*([+-]?\d+)\s*(?:度|°)/);if(p){let w=parseFloat(p[1]);s.armCurlDeltaDeg=w,r.push(`${g} 触手相对弯曲 ${w>=0?"+":""}${w}°`)}}if(/骨架|avatar|线架|绳驱|限位|碰撞代理|肌腱/.test(n)){let x=/关闭|隐藏/.test(e);s.avatar=!x,s.avatarLayers={skeleton:!x,tendons:!x,opticalAxis:/光轴|光学/.test(e)?!x:t.avatarLayers.opticalAxis,collisionProxy:/碰撞|限位|代理|骨架/.test(e)?!x:t.avatarLayers.collisionProxy},r.push(x?"关闭骨架 Avatar 图层":"开启骨架 Avatar 线架、绳驱拉索与弯曲限位代理")}if(/剖切|截面|切面|剖面|o形圈|密封|法兰/.test(n))if(/关闭|取消/.test(e))s.sectionEnabled=!1,s.mode="orbit",r.push("关闭实时剖切面");else{let g=e.match(/([xyz])\s*轴/i),p=g?g[1].toLowerCase():"x",w=e.match(/([+-]?\d+)\s*%/),S=w?Math.max(-100,Math.min(100,parseInt(w[1],10))):/法兰|o形圈|密封/i.test(e)?-8:0;s.mode="section",s.sectionEnabled=!0,s.sectionAxis=p,s.sectionPos=S,/法兰|o形圈|密封/i.test(e)&&(s.selectedPart="flange"),r.push(`开启 ${p.toUpperCase()} 轴实时剖切 (${S}%) 检查钛法兰双道 O 形圈密封`)}let m=e.match(/(?:穹顶|玻璃)?壁厚.*?(?:设为|调至|改为|加厚到)?\s*(\d+(?:\.\d+)?)\s*(?:mm|毫米)/i);if(m){let x=Math.max(4,Math.min(10,parseFloat(m[1])));s.dome_thickness_mm=x,s.tab="cad",r.push(`参数化重建玻璃穹顶壁厚 ${x.toFixed(1)} mm`)}let h=e.match(/(?:(?:机身|整机|章鱼)\s*)?(?:旋转|转动|偏航|俯仰)(?:\s*(?:机身|整机|章鱼))?\s*([+-]?\d+(?:\.\d+)?)\s*(?:度|°)/);if(h){let x=parseFloat(h[1]),g=/俯仰/.test(e);s.bodyDeltaRot=g?[x*Math.PI/180,0,0]:[0,x*Math.PI/180,0],r.push(`整机${g?"俯仰":"偏航"}旋转 ${x>=0?"+":""}${x}°`)}let y=e.match(/(?:平移|移动)(?:\s*(?:机身|整机|章鱼))?\s*(?:向?(左|右|上|下|前|后))?\s*([+-]?\d+(?:\.\d+)?)\s*(?:mm|毫米)?/i);if(y){let x=y[1]||"上",g=parseFloat(y[2]),p=[0,0,0];x==="左"?p[0]=-g:x==="右"?p[0]=g:x==="上"?p[1]=g:x==="下"?p[1]=-g:x==="前"?p[2]=g:x==="后"&&(p[2]=-g),s.bodyDeltaPos=p,r.push(`整机向${x}平移 ${g} mm`)}return/零件拖拽|拖拽模式|拖动触手/.test(e)?(s.mode="drag",r.push("切换至零件拖拽模式（支持 8 腕 FABRIK IK / 虹膜 / 穹顶拖拽）")):/6-?dof|整机拖拽|六自由度/i.test(e)?(s.mode="body6dof",r.push("切换至整机 6-DoF 自由平移旋转模式")):/轨道视角|自由视角/.test(e)&&(s.mode="orbit",r.push("切换至轨道视角")),r.length===0?{ok:!1,action:"unrecognized",summary:`未识别指令“${e}”，可尝试：下潜至 300 米显示应力云图 / 虹膜收缩至 f/8 / 开启 X 轴剖切 / 恢复默认`,signal:null}:{ok:!0,action:"nl_command",summary:r.join(" · "),signal:s}}var od=[{id:"dome",code:"DOME-01",name:"硼硅耐压玻璃穹顶",material:"Schott BOROFLOAT 33",massG:1420},{id:"flange",code:"FLANGE-TI-01",name:"钛法兰与双道 O 形圈密封",material:"Ti-6Al-4V + EPDM 70A",massG:860},{id:"iris",code:"OPT-IRIS-10",name:"十叶片循环叠瓦虹膜",material:"316L / Ti 精磨叶片",massG:310},{id:"optics",code:"OPT-DBL-01",name:"蓝宝石窗与消色差双胶合镜组",material:"Sapphire + N-BK7/SF11",massG:680},{id:"core",code:"CORE-MAG-07",name:"七发光肋磁驱转子与主轴",material:"NdFeB + Al 6061-T6",massG:1450},{id:"cage",code:"MANTLE-CG-01",name:"头舱承力框架与行星齿组",material:"PEEK-CF30 + 316L",massG:940},{id:"hub",code:"HUB-48T-01",name:"八腕根部轮毂与 48T 齿圈",material:"Ti-6Al-4V Gr.5",massG:1120},{id:"siphon",code:"SIPHON-01",name:"矢量喷射推进虹吸喷嘴",material:"PA12-CF + EPDM",massG:420},{id:"arm_0",code:"ARM-A01",name:"A01 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_1",code:"ARM-A02",name:"A02 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_2",code:"ARM-A03",name:"A03 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_3",code:"ARM-A04",name:"A04 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_4",code:"ARM-A05",name:"A05 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_5",code:"ARM-A06",name:"A06 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_6",code:"ARM-A07",name:"A07 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480},{id:"arm_7",code:"ARM-A08",name:"A08 绳驱分节触手 (23节)",material:"ZrO2 陶瓷壳 + SK78",massG:480}],Bc=[{id:1,pct:16,label:"01 钛轮毂与喷嘴基座"},{id:2,pct:34,label:"02 磁驱核心与行星架"},{id:3,pct:52,label:"03 十叶虹膜光学舱"},{id:4,pct:72,label:"04 八腕绳驱分节总成"},{id:5,pct:86,label:"05 钛法兰与双道 O 圈"},{id:6,pct:100,label:"06 硼硅耐压玻璃穹顶"}],ad=[{code:"DOME-01",name:"硼硅耐压玻璃穹顶",material:"BOROFLOAT 33",qty:1,mass_g:1420},{code:"FLANGE-TI-01",name:"双 O 圈耐压密封钛法兰",material:"Ti-6Al-4V Gr.5",qty:1,mass_g:860},{code:"SEAL-EPDM-02",name:"ISO 3601 双道 O 形圈+垫座",material:"EPDM 70A",qty:3,mass_g:48},{code:"OPT-IRIS-10",name:"十叶片循环叠瓦虹膜总成",material:"316L / Ti",qty:1,mass_g:310},{code:"OPT-DBL-01",name:"蓝宝石窗与 N-BK7/SF11 镜组",material:"Optical Glass",qty:1,mass_g:680},{code:"CORE-MAG-07",name:"七发光肋磁驱转子与卷扬主轴",material:"NdFeB / Al6061",qty:1,mass_g:1450},{code:"MANTLE-CG-01",name:"头舱承力框架与 5 行星齿轮",material:"PEEK-CF30",qty:1,mass_g:940},{code:"HUB-48T-01",name:"中央轮毂与 48T 驱动齿圈",material:"Ti-6Al-4V Gr.5",qty:1,mass_g:1120},{code:"SIPHON-01",name:"深海矢量喷射虹吸喷嘴",material:"PA12-CF",qty:1,mass_g:420},{code:"ARM-SEG-184",name:"8 腕分节陶瓷壳体与关节 (8×23)",material:"ZrO2 / PA12-CF",qty:184,mass_g:2780},{code:"WHEEL-480",name:"仿生吸盘滚动轮组件",material:"TPU 95A / 316L",qty:480,mass_g:312},{code:"TENDON-SK78",name:"Dyneema SK78 绳驱拉索与紧固件",material:"UHMWPE / Ti",qty:32,mass_g:140}],tt=i=>document.getElementById(i);function ld(i){let t=null,e=null,n="fea",s="print",r=null,o=tt("ce-drawer"),a=tt("btn-toggle-drawer");function l(_){o.classList.toggle("collapsed",!_),document.body.classList.toggle("ce-drawer-collapsed",!_),a.setAttribute("aria-expanded",String(_)),i.onLayoutChange()}let c=window.innerWidth>820;l(c),a.addEventListener("click",()=>{l(o.classList.contains("collapsed"))}),tt("btn-reset").addEventListener("click",()=>i.reset()),document.querySelectorAll(".ce-mode-btn").forEach(_=>{_.addEventListener("click",()=>{let f=_.dataset.mode;i.setMode(f)})}),document.querySelectorAll("[data-explode-scope]").forEach(_=>{_.addEventListener("click",()=>{i.applyControlSignal({mode:"explode",explodeScope:_.dataset.explodeScope,explode:Math.max(i.state.explode.amount,.55)})})}),tt("explode-slider").addEventListener("input",_=>{i.applyControlSignal({mode:"explode",explode:+_.target.value/100})}),document.querySelectorAll("[data-section-axis]").forEach(_=>{_.addEventListener("click",()=>{i.applyControlSignal({mode:"section",sectionEnabled:!0,sectionAxis:_.dataset.sectionAxis})})}),tt("btn-section-flip").addEventListener("click",()=>{i.applyControlSignal({mode:"section",sectionEnabled:!0,sectionFlip:!i.state.section.flip})}),tt("section-slider").addEventListener("input",_=>{i.applyControlSignal({mode:"section",sectionEnabled:!0,sectionPos:+_.target.value})});function u(_,f=!0){let b=tt("nl-toast"),E=tt("nl-toast-text");E.textContent=_,b.style.borderColor=f?"var(--ce-accent-border)":"rgba(245, 158, 11, 0.55)",b.hidden=!1,clearTimeout(r),r=setTimeout(()=>{b.hidden=!0},6500)}tt("nl-toast-close").addEventListener("click",()=>{tt("nl-toast").hidden=!0}),tt("nl-form").addEventListener("submit",_=>{_.preventDefault();let b=tt("nl-input").value.trim();b&&i.execNaturalLanguage(b)}),document.querySelectorAll(".ce-nl-chip").forEach(_=>{_.addEventListener("click",()=>{let f=_.dataset.nl;tt("nl-input").value=f,i.execNaturalLanguage(f)})}),tt("ce-callout-close").addEventListener("click",()=>i.selectPart(null));function d(_){document.querySelectorAll(".ce-tab").forEach(f=>{let b=f.dataset.tab===_;f.classList.toggle("active",b),f.setAttribute("aria-selected",String(b))}),document.querySelectorAll(".ce-tab-panel").forEach(f=>{let b=f.id===`panel-${_}`;f.classList.toggle("active",b),f.hidden=!b}),_==="sim"&&x(),_==="mfg"&&g()}document.querySelectorAll(".ce-tab").forEach(_=>{_.addEventListener("click",()=>d(_.dataset.tab))}),document.querySelectorAll("[data-gait]").forEach(_=>{_.addEventListener("click",()=>i.applyControlSignal({gait:_.dataset.gait,playing:!0}))}),tt("btn-gait-play").addEventListener("click",()=>{i.applyControlSignal({playing:!i.state.playing})}),tt("arm-select").addEventListener("change",_=>{let f=_.target.value;if(f==="all")i.applyControlSignal({armIndex:-1,soloArm:!1});else{let b=parseInt(f,10);i.applyControlSignal({armIndex:b,selectedPart:`arm_${b}`})}}),tt("btn-arm-solo").addEventListener("click",()=>{let _=!i.state.soloArm,f=i.state.armIndex<0?0:i.state.armIndex;i.applyControlSignal({armIndex:f,soloArm:_,selectedPart:`arm_${f}`})}),tt("ctrl-arm-curl").addEventListener("input",_=>{i.applyControlSignal({armCurlDeg:+_.target.value})}),tt("ctrl-iris").addEventListener("input",_=>{i.applyControlSignal({iris_f_number:+_.target.value})});let m=()=>{let _={skeleton:tt("tog-avatar-skel").checked,tendons:tt("tog-avatar-tendon").checked,opticalAxis:tt("tog-avatar-optics").checked,collisionProxy:tt("tog-avatar-proxy").checked},f=_.skeleton||_.tendons||_.opticalAxis||_.collisionProxy;i.applyControlSignal({avatar:f,avatarLayers:_})};["tog-avatar-skel","tog-avatar-tendon","tog-avatar-optics","tog-avatar-proxy"].forEach(_=>{tt(_).addEventListener("change",m)});let h=tt("part-catalog");od.forEach(_=>{let f=document.createElement("button");f.type="button",f.className="ce-part-item",f.dataset.partId=_.id,f.innerHTML=`<span>${_.name}</span><small>${_.code}</small>`,f.addEventListener("click",()=>{let b=i.state.selectedPart===_.id?null:_.id;i.selectPart(b)}),h.appendChild(f)}),tt("cad-dome-t").addEventListener("input",_=>i.applyControlSignal({dome_thickness_mm:+_.target.value})),tt("cad-iris-f").addEventListener("input",_=>i.applyControlSignal({iris_f_number:+_.target.value})),tt("cad-arm-scale").addEventListener("input",_=>i.applyControlSignal({arm_seg_scale:+_.target.value})),tt("cad-flange-w").addEventListener("input",_=>i.applyControlSignal({flange_groove_w_mm:+_.target.value})),tt("cad-lens-focus").addEventListener("input",_=>i.applyControlSignal({lens_focus_offset_mm:+_.target.value})),tt("btn-cad-reset").addEventListener("click",()=>{i.applyControlSignal({dome_thickness_mm:6.5,iris_f_number:4,arm_seg_scale:1,flange_groove_w_mm:4.7,lens_focus_offset_mm:1.2}),u("已恢复默认工程尺寸 (壁厚 6.5 mm · f/4.0 · L0 98 mm · 槽宽 4.70 mm · 焦偏 +1.2 mm)")}),tt("sim-depth").addEventListener("input",_=>i.applyControlSignal({depth_m:+_.target.value})),tt("sim-current").addEventListener("input",_=>i.applyControlSignal({current_ms:+_.target.value})),tt("sim-iris").addEventListener("input",_=>i.applyControlSignal({iris_f_number:+_.target.value})),tt("btn-sim-play").addEventListener("click",()=>i.applyControlSignal({playing:!i.state.playing})),document.querySelectorAll("[data-medium]").forEach(_=>{_.addEventListener("click",()=>i.applyControlSignal({medium:_.dataset.medium}))}),tt("tog-ov-fea").addEventListener("change",_=>i.applyControlSignal({overlays:{feaStress:_.target.checked}})),tt("tog-ov-hydro").addEventListener("change",_=>i.applyControlSignal({overlays:{hydroFlow:_.target.checked}})),tt("tog-ov-optics").addEventListener("change",_=>i.applyControlSignal({overlays:{opticsRays:_.target.checked}})),document.querySelectorAll("[data-chart]").forEach(_=>{_.addEventListener("click",()=>{n=_.dataset.chart,document.querySelectorAll("[data-chart]").forEach(f=>f.classList.toggle("active",f===_)),x()})});let y=tt("asm-stages");Bc.forEach(_=>{let f=document.createElement("button");f.type="button",f.className="ce-stage-pill",f.dataset.asmPct=_.pct,f.textContent=_.label,f.addEventListener("click",()=>i.applyControlSignal({assemblyProgress:_.pct/100,assemblyPlaying:!1})),y.appendChild(f)}),tt("asm-slider").addEventListener("input",_=>{i.applyControlSignal({assemblyProgress:+_.target.value/100,assemblyPlaying:!1})}),tt("btn-asm-play").addEventListener("click",()=>{let _=!i.state.assembly.playing,f=_&&i.state.assembly.progress>=.99?0:i.state.assembly.progress;i.applyControlSignal({assemblyPlaying:_,assemblyProgress:f})}),document.querySelectorAll("[data-cam-view]").forEach(_=>{_.addEventListener("click",()=>{s=_.dataset.camView,document.querySelectorAll("[data-cam-view]").forEach(b=>b.classList.toggle("active",b===_));let f=tt("mfg-cam-slider");s==="print"?(f.min=1,f.max=180,f.value=64):(f.min=1,f.max=100,f.value=100),g()})}),tt("mfg-cam-slider").addEventListener("input",()=>g()),tt("bom-search").addEventListener("input",()=>w());function x(){let _=tt("sim-sparkline");if(!_)return;let f=_.getContext("2d"),b=_.width,E=_.height;f.clearRect(0,0,b,E),f.fillStyle="#071014",f.fillRect(0,0,b,E),f.strokeStyle="rgba(176, 212, 204, 0.11)",f.lineWidth=1;for(let rt=1;rt<=3;rt++){let ut=(E-22)*(rt/4)+6;f.beginPath(),f.moveTo(34,ut),f.lineTo(b-10,ut),f.stroke()}let L=i.state,D=[],U=100,N="",V="",st=.5,H="";if(n==="fea"){V="穹顶外压 von Mises 应力 (MPa) vs 水深 0–500 m",U=160,N="MPa";let rt=6.5/L.cadParams.dome_thickness_mm;for(let ut=0;ut<=500;ut+=25)D.push([ut/500,Math.min(U,72.1*(ut/300)*rt)]);st=L.depth_m/500,H=`${Math.round(L.depth_m)} m`}else if(n==="hydro"){V="单腕肌腱峰值拉力 (N) vs 洋流 0–2.5 m/s",U=95,N="N";let rt=Math.pow(L.cadParams.arm_seg_scale,1.42);for(let ut=0;ut<=2.501;ut+=.125)D.push([ut/2.5,Math.min(U,48.6*rt*(1+.19*Math.pow(ut/.8,1.25)))]);st=L.current_ms/2.5,H=`${L.current_ms.toFixed(2)} m/s`}else{V="水下光学 MTF50 (lp/mm) vs 光圈 f/2–f/11",U=120,N="lp/mm";for(let rt=2;rt<=11.01;rt+=.5){let ut=.67*rt,xt=12.5/Math.pow(rt/2,2.2),ft=Math.sqrt(Math.pow(2.64+ut*.45,2)+Math.pow(xt*(L.medium==="seawater"?.65:1.05),2)),yt=Math.max(12,Math.min(115,86*(5.2/Math.max(3.6,ft))*(rt>=8.5?.9:1)));D.push([(rt-2)/9,yt])}st=(L.cadParams.iris_f_number-2)/9,H=`f/${L.cadParams.iris_f_number.toFixed(1)}`}if(n==="hydro"){let rt=E-22-70.8/U*(E-36);f.strokeStyle="rgba(239, 68, 68, 0.68)",f.setLineDash([4,3]),f.beginPath(),f.moveTo(34,rt),f.lineTo(b-10,rt),f.stroke(),f.setLineDash([]),f.fillStyle="#fca5a5",f.font="10px ui-monospace, monospace",f.fillText("70.8N限",b-52,rt-3)}f.beginPath(),D.forEach(([rt,ut],xt)=>{let ft=34+rt*(b-46),yt=E-22-ut/U*(E-36);xt===0?f.moveTo(ft,yt):f.lineTo(ft,yt)}),f.strokeStyle="#0fb59b",f.lineWidth=2,f.stroke();let at=34+Math.max(0,Math.min(1,st))*(b-46);f.strokeStyle="rgba(56, 189, 248, 0.72)",f.lineWidth=1.2,f.beginPath(),f.moveTo(at,16),f.lineTo(at,E-22),f.stroke(),f.fillStyle="#8ea59f",f.font="10.5px sans-serif",f.fillText(V,8,12),f.font="9.5px ui-monospace, monospace",f.fillText(String(U),4,24),f.fillText("0",18,E-20),f.fillStyle="#38bdf8",f.fillText(H,Math.min(b-56,Math.max(36,at-16)),E-6)}function g(){let _=tt("mfg-preview-canvas");if(!_)return;let f=_.getContext("2d"),b=_.width,E=_.height,L=+tt("mfg-cam-slider").value;f.clearRect(0,0,b,E),f.fillStyle="#060e12",f.fillRect(0,0,b,E),f.strokeStyle="rgba(176, 212, 204, 0.08)",f.lineWidth=1;for(let N=20;N<b;N+=20)f.beginPath(),f.moveTo(N,0),f.lineTo(N,E),f.stroke();for(let N=20;N<E;N+=20)f.beginPath(),f.moveTo(0,N),f.lineTo(b,N),f.stroke();let D=b/2,U=E/2+4;if(s==="print"){let N=(L*.2).toFixed(1);tt("mfg-cam-label").textContent=`PA12-CF/ZrO2 腕足壳体切片 · Z=${N} mm`,tt("mfg-cam-val").textContent=`L ${L} / 180`;let V=e?.print_plates||e?.slices,st=Array.isArray(V)&&V[0]?.layers?.[L%(V[0].layers.length||1)]?.paths;if(Array.isArray(st)&&st.length>0){f.strokeStyle="#0fb59b",f.lineWidth=1.4;for(let H of st)f.beginPath(),H.forEach((at,rt)=>{let ut=D+at[0]*1.4,xt=U-at[1]*1.4;rt===0?f.moveTo(ut,xt):f.lineTo(ut,xt)}),f.stroke()}else{let H=L/180,at=26*(1-.14*Math.abs(H-.45)),rt=at*.72;[[D-72,U-18],[D,U-18],[D+72,U-18],[D-36,U+36],[D+36,U+36]].forEach(([xt,ft],yt)=>{f.strokeStyle="#0fb59b",f.lineWidth=2,f.beginPath(),f.arc(xt,ft,at,0,Math.PI*2),f.stroke(),f.strokeStyle="#38bdf8",f.lineWidth=1.3,f.beginPath(),f.arc(xt,ft,rt,0,Math.PI*2),f.stroke(),f.save(),f.beginPath(),f.arc(xt,ft,at-1.5,0,Math.PI*2),f.arc(xt,ft,rt+1.5,0,Math.PI*2,!0),f.clip("evenodd"),f.strokeStyle="rgba(245, 158, 11, 0.58)",f.lineWidth=.9;let j=(L%2===0?1:-1)*Math.PI/4;for(let $=-32;$<=32;$+=4.5){let ot=Math.cos(j)*34,Et=Math.sin(j)*34;f.beginPath(),f.moveTo(xt-ot-Math.sin(j)*$,ft-Et+Math.cos(j)*$),f.lineTo(xt+ot-Math.sin(j)*$,ft+Et+Math.cos(j)*$),f.stroke()}f.restore(),f.strokeStyle="#ebf4f1",f.lineWidth=1;for(let $=0;$<4;$++){let ot=$*Math.PI/2+yt*.2;f.beginPath(),f.arc(xt+Math.cos(ot)*((at+rt)*.5),ft+Math.sin(ot)*((at+rt)*.5),2.1,0,Math.PI*2),f.stroke()}})}f.fillStyle="#8ea59f",f.font="10px ui-monospace, monospace",f.fillText("0.20mm 层厚 · 4 墙 · 35% 陀螺填充 · 水密 100%",8,14)}else{tt("mfg-cam-label").textContent="Ti-6Al-4V 密封法兰三轴 CNC 刀路 (G54)",tt("mfg-cam-val").textContent=`${L}% 进度`;let N=L/100;f.strokeStyle="rgba(148, 163, 184, 0.45)",f.lineWidth=1.2,f.beginPath(),f.arc(D,U,62,0,Math.PI*2),f.stroke(),f.beginPath(),f.arc(D,U,42,0,Math.PI*2),f.stroke(),f.strokeStyle="rgba(56, 189, 248, 0.55)",f.lineWidth=1.1;let V=Math.floor(140*N);f.beginPath();for(let at=0;at<=V;at++){let rt=at/140,ut=rt*Math.PI*10,xt=44+rt*16,ft=D+Math.cos(ut)*xt,yt=U+Math.sin(ut)*xt;at===0?f.moveTo(ft,yt):f.lineTo(ft,yt)}f.stroke();let st=Math.max(0,(N-.35)/.65)*Math.PI*2;st>.01&&(f.strokeStyle="#0fb59b",f.lineWidth=2,f.beginPath(),f.arc(D,U,54.5,-Math.PI/2,-Math.PI/2+st),f.stroke(),f.beginPath(),f.arc(D,U,48,-Math.PI/2,-Math.PI/2+st),f.stroke());let H=Math.floor(16*Math.max(0,(N-.5)/.5));for(let at=0;at<16;at++){let rt=at/16*Math.PI*2,ut=D+Math.cos(rt)*58.2,xt=U+Math.sin(rt)*58.2;f.fillStyle=at<H?"#f59e0b":"rgba(148, 163, 184, 0.3)",f.beginPath(),f.arc(ut,xt,2.2,0,Math.PI*2),f.fill()}f.fillStyle="#8ea59f",f.font="10px ui-monospace, monospace",f.fillText(`槽宽 ${i.state.cadParams.flange_groove_w_mm.toFixed(2)}mm · LinuxCNC/UGS 兼容 · 上机前须复核`,8,14)}}function p(){if(!e)return ad;let _=e.bom||e.bom_items||e.parts;return Array.isArray(_)&&_.length>0?_.map(f=>({code:f.code||f.part_id||f.id||"-",name:f.name||f.label||f.title||f.part_name||"-",material:f.material||f.mat||"-",qty:f.qty??f.quantity??f.count??1,mass_g:f.mass_g??f.total_mass_g??(f.mass_kg?f.mass_kg*1e3:0)})):ad}function w(){let _=(tt("bom-search").value||"").trim().toLowerCase(),f=tt("bom-tbody"),b=p(),E=0,L=[];for(let D of b){let U=Number(D.mass_g)||0;E+=U;let N=`${D.code} ${D.name} ${D.material}`.toLowerCase();_&&!N.includes(_)||L.push(`<tr><td>${D.name}</td><td>${D.material}</td><td class="ce-num">${D.qty}</td><td>${Math.round(U)} g</td></tr>`)}f.innerHTML=L.join("")||'<tr><td colspan="4" style="text-align:center;color:var(--ce-muted)">无匹配部件</td></tr>',tt("bom-total-mass").textContent=`${(E/1e3).toFixed(2)} kg`}function S(){let _=tt("mfg-downloads"),f=tt("dl-count-badge"),b=Array.isArray(e?.downloads)?e.downloads:[];if(b.length===0){f.textContent="待生成交付包",_.innerHTML='<div class="ce-card-sub" style="margin:0">等待制造流水线写入 <code>site/data/mfg_bundle.json</code> 后自动列出全部 STEP / 3MF / G-code / DXF / 技术专著 PDF 下载项。</div>';return}f.textContent=`${b.length} 项交付物`,_.innerHTML=b.map(E=>{let L=E.href||E.url||(E.filename?`./downloads/${E.filename}`:"#"),D=E.label||E.title||E.name||E.filename||"下载文件",U=E.badge||E.format||"FILE",N=E.size_human||(E.size_kb?`${E.size_kb} KB`:E.bytes?`${(E.bytes/1024).toFixed(1)} KB`:""),V=E.desc||E.description||"",st=E.filename||E.file||"";return`<a class="ce-dl-item" href="${L}" download="${st}" target="_blank" rel="noopener">
        <div class="ce-dl-row">
          <span class="ce-dl-title">${D}</span>
          <span class="ce-dl-badge">${U}</span>
        </div>
        <div class="ce-dl-meta">
          <span>${V}</span>
          <span class="ce-num">${N}</span>
        </div>
      </a>`}).join("")}function M(_,f){let b=tt("kpi-blf"),E=tt("kpi-blf-pill");b.textContent=`BLF ${f.blf.toFixed(1)}×`,E.classList.remove("ok","warn","danger"),E.classList.add(f.blf<2?"danger":f.blf<3.5?"warn":"ok"),tt("kpi-depth-iris").textContent=`${Math.round(_.depth_m)} m · f/${_.cadParams.iris_f_number.toFixed(1)}`;let L=tt("kpi-bvh"),D=tt("kpi-bvh-pill");L.textContent=`${f.bvhClashCount} 穿模`,D.classList.remove("ok","danger"),D.classList.add(f.bvhClashCount===0?"ok":"danger"),document.querySelectorAll(".ce-mode-btn").forEach(ft=>{let yt=ft.dataset.mode;yt==="avatar"?(ft.setAttribute("aria-pressed",String(!!_.avatar)),ft.classList.toggle("active",!!_.avatar)):ft.classList.toggle("active",_.mode===yt)}),tt("ce-explode-strip").hidden=_.mode!=="explode",tt("explode-slider").value=Math.round(_.explode.amount*100),tt("explode-val").textContent=`${Math.round(_.explode.amount*100)}%`,document.querySelectorAll("[data-explode-scope]").forEach(ft=>{ft.classList.toggle("active",ft.dataset.explodeScope===_.explode.scope)}),tt("ce-section-strip").hidden=_.mode!=="section",tt("section-slider").value=Math.round(_.section.pos),tt("section-val").textContent=`${Math.round(_.section.pos)}%`,document.querySelectorAll("[data-section-axis]").forEach(ft=>{ft.classList.toggle("active",ft.dataset.sectionAxis===_.section.axis)}),tt("btn-section-flip").classList.toggle("active",!!_.section.flip);let U=tt("ce-mode-hint");_.mode==="drag"?(U.textContent="零件拖拽：拖任意触手触发 FABRIK IK · 拖虹膜调光圈 · 拖穹顶掀盖",U.hidden=!1):_.mode==="body6dof"?(U.textContent="整机 6-DoF：左键拖拽空间平移 · Shift+拖拽或右键旋转姿态",U.hidden=!1):U.hidden=!0;let N=tt("ce-colorbar");if(N.hidden=!_.overlays.feaStress,!N.hidden){tt("ce-cb-peak").textContent=`${f.peakStressMpa.toFixed(1)} MPa`;let ft=Math.max(90,Math.ceil(f.peakStressMpa/10)*10+10);tt("ce-cb-mid").textContent=String(Math.round(ft/2)),tt("ce-cb-max").textContent=`${ft} MPa`;let yt=tt("ce-cb-status");yt.textContent=`${Math.round(_.depth_m)} m · BLF ${f.blf.toFixed(2)}× ${f.blf<2?"⚠ 屈曲超限!":"· 安全"}`,yt.style.color=f.blf<2?"var(--ce-danger)":"var(--ce-accent)"}document.querySelectorAll("[data-gait]").forEach(ft=>ft.classList.toggle("active",ft.dataset.gait===_.gait)),tt("btn-gait-play").textContent=_.playing?"运行中":"已暂停",tt("btn-gait-play").classList.toggle("active",_.playing),tt("arm-select").value=_.armIndex<0?"all":String(_.armIndex),tt("btn-arm-solo").setAttribute("aria-pressed",String(!!_.soloArm)),tt("btn-arm-solo").classList.toggle("active",!!_.soloArm),tt("ctrl-arm-curl").value=_.armCurlDeg,tt("val-arm-curl").textContent=`${_.armCurlDeg>=0?"+":""}${_.armCurlDeg}°`,tt("ctrl-iris").value=_.cadParams.iris_f_number,tt("val-ctrl-iris").textContent=`f/${_.cadParams.iris_f_number.toFixed(1)} · Ø${f.apertureMm.toFixed(1)} mm`,tt("tog-avatar-skel").checked=!!(_.avatar||_.avatarLayers.skeleton),tt("tog-avatar-tendon").checked=!!(_.avatar||_.avatarLayers.tendons),tt("tog-avatar-optics").checked=!!(_.avatar||_.avatarLayers.opticalAxis),tt("tog-avatar-proxy").checked=!!(_.avatar||_.avatarLayers.collisionProxy),tt("stat-bvh-clash").textContent=`${f.bvhClashCount} 穿模`,tt("stat-bvh-clear").textContent=`${f.minClearanceMm.toFixed(1)} mm`,tt("stat-bvh-limit").textContent=`${f.maxBendDeg.toFixed(1)}° / 32°`,document.querySelectorAll(".ce-part-item").forEach(ft=>{ft.classList.toggle("active",ft.dataset.partId===_.selectedPart)}),tt("cad-dome-t").value=_.cadParams.dome_thickness_mm,tt("val-dome-t").textContent=`${_.cadParams.dome_thickness_mm.toFixed(1)} mm`,tt("cad-iris-f").value=_.cadParams.iris_f_number,tt("val-iris-f").textContent=`f/${_.cadParams.iris_f_number.toFixed(1)}`,tt("cad-arm-scale").value=_.cadParams.arm_seg_scale,tt("val-arm-scale").textContent=`${_.cadParams.arm_seg_scale.toFixed(2)}× (L0 ${(98*_.cadParams.arm_seg_scale).toFixed(0)} mm)`,tt("cad-flange-w").value=_.cadParams.flange_groove_w_mm,tt("val-flange-w").textContent=`${_.cadParams.flange_groove_w_mm.toFixed(2)} mm`,tt("cad-lens-focus").value=_.cadParams.lens_focus_offset_mm,tt("val-lens-focus").textContent=`${_.cadParams.lens_focus_offset_mm>=0?"+":""}${_.cadParams.lens_focus_offset_mm.toFixed(1)} mm`,tt("cad-m-dome").textContent=`${f.domeMassKg.toFixed(2)} kg`,tt("cad-m-total").textContent=`${f.totalMassKg.toFixed(2)} kg`,tt("cad-m-critd").textContent=`${f.critDepthM} m`;let V=tt("cad-m-blf");V.textContent=`${f.blf.toFixed(2)}×`,V.className=`ce-num ${f.blf<2?"ce-danger":f.blf<3.5?"ce-warn":"ce-ok"}`;let st=tt("cad-m-gland");st.textContent=`${f.glandFillPct.toFixed(1)}% ${f.glandStatus}`,st.className=`ce-num ${f.glandOk?"ce-ok":"ce-warn"}`,tt("cad-m-reach").textContent=`${f.reachMm} mm`,tt("sim-depth").value=_.depth_m,tt("val-sim-depth").textContent=`${Math.round(_.depth_m)} m · ${f.pressureMpa.toFixed(2)} MPa`,tt("sim-current").value=_.current_ms,tt("val-sim-current").textContent=`${_.current_ms.toFixed(2)} m/s`,tt("sim-iris").value=_.cadParams.iris_f_number,tt("val-sim-iris").textContent=`f/${_.cadParams.iris_f_number.toFixed(1)}`,tt("btn-sim-play").textContent=_.playing?"回放中":"已暂停",tt("btn-sim-play").classList.toggle("active",_.playing),document.querySelectorAll("[data-medium]").forEach(ft=>ft.classList.toggle("active",ft.dataset.medium===_.medium)),tt("tog-ov-fea").checked=!!_.overlays.feaStress,tt("tog-ov-hydro").checked=!!_.overlays.hydroFlow,tt("tog-ov-optics").checked=!!_.overlays.opticsRays,tt("sim-k-vm").textContent=`${f.peakStressMpa.toFixed(1)} MPa`;let H=tt("sim-k-blf");H.textContent=`${f.blf.toFixed(2)}×`,H.className=`ce-num ${f.blf<2?"ce-danger":f.blf<3.5?"ce-warn":"ce-ok"}`,tt("sim-k-speed").textContent=`${f.cruiseSpeedMs.toFixed(2)} m/s`;let at=tt("sim-k-tendon");at.textContent=`${f.tendonTensionN.toFixed(1)} N`,at.className=`ce-num ${f.tendonTensionN>70.8?"ce-danger":""}`,tt("sim-k-rms").textContent=`${f.rmsSpotUm.toFixed(1)} μm`,tt("sim-k-mtf").textContent=`${f.mtf50} lp/mm`;let rt=tt("sim-alert");f.warnings.length>0?(rt.textContent="⚠ 工程安全告警："+f.warnings.join("；"),rt.hidden=!1):rt.hidden=!0;let ut=Math.round(_.assembly.progress*100);tt("asm-slider").value=ut,tt("val-asm-pct").textContent=`${ut}%`,tt("btn-asm-play").textContent=_.assembly.playing?"暂停":"播放",tt("btn-asm-play").classList.toggle("active",_.assembly.playing);let xt=Bc[0];for(let ft of Bc)ut>=ft.pct-12&&(xt=ft);tt("asm-stage-label").textContent=`阶段 ${xt.id}/6 · ${xt.label.slice(3)}`,document.querySelectorAll(".ce-stage-pill").forEach(ft=>{ft.classList.toggle("active",+ft.dataset.asmPct===xt.pct)}),tt("panel-sim").hidden||x(),!tt("panel-mfg").hidden&&s==="cnc"&&g()}function I(_,f,b,E){let L=tt("ce-callout"),D=tt("ce-leader-svg");if(!_||!f||E.cleanCapture||f.behind){L.hidden=!0,D.classList.remove("visible");return}let U=od.find(Et=>Et.id===_);if(!U){L.hidden=!0,D.classList.remove("visible");return}tt("ce-callout-code").textContent=U.code,tt("ce-callout-name").textContent=U.name,tt("ce-callout-meta").textContent=`${U.material} · ${(U.massG/1e3).toFixed(2)} kg`;let N=`工作水深 ${Math.round(E.depth_m)} m`;_==="dome"?N=`壁厚 ${E.cadParams.dome_thickness_mm.toFixed(1)} mm · 应力 ${b.peakStressMpa} MPa · BLF ${b.blf}×`:_==="flange"?N=`槽宽 ${E.cadParams.flange_groove_w_mm.toFixed(2)} mm · 填充 ${b.glandFillPct}% (${b.glandStatus})`:_==="iris"||_==="optics"?N=`f/${E.cadParams.iris_f_number.toFixed(1)} · Ø${b.apertureMm} mm · RMS ${b.rmsSpotUm} μm`:_.startsWith("arm_")?N=`展长 ${b.reachMm} mm · 肌腱 ${b.tendonTensionN} N · 限位 ±32°`:_==="core"?N="7 发光肋转子 · 35T 主轴 · 双 32T 齿圈":(_==="hub"||_==="siphon")&&(N=`48T 齿圈 · 推力 ${b.thrustN} N · BVH ${b.bvhClashCount} 穿模`),tt("ce-callout-metric").textContent=N,L.hidden=!1;let V=window.innerWidth,st=window.innerHeight,H=o.classList.contains("collapsed")||V<=820?0:352,at=V-H-16,rt=f.x>at*.55?-210:42,ut=f.y>st*.55?-84:28,xt=Math.max(12,Math.min(at-220,f.x+rt)),ft=Math.max(58,Math.min(st-160,f.y+ut));L.style.left=`${Math.round(xt)}px`,L.style.top=`${Math.round(ft)}px`;let yt=tt("ce-leader-line"),j=tt("ce-leader-dot"),$=xt+(rt<0?L.offsetWidth:0),ot=ft+L.offsetHeight*.5;yt.setAttribute("x1",f.x.toFixed(1)),yt.setAttribute("y1",f.y.toFixed(1)),yt.setAttribute("x2",$.toFixed(1)),yt.setAttribute("y2",ot.toFixed(1)),j.setAttribute("cx",f.x.toFixed(1)),j.setAttribute("cy",f.y.toFixed(1)),D.classList.add("visible")}function C(_){t=_,_&&(tt("sim-source-badge").textContent="sim_bundle.json 已同步",tt("sim-source-badge").style.color="var(--ce-accent)",x())}function A(_){e=_,w(),S(),g()}return w(),S(),x(),g(),{syncFromState:M,updateCallout:I,showToast:u,setTab:d,setDrawerOpen:l,setSimBundle:C,setMfgBundle:A}}var qi=(i=0,t=0,e=0)=>new F(i,t,e),We=(i,t,e)=>Math.max(t,Math.min(e,i)),xi=(i,t,e)=>{let n=We((i-t)/(e-t),0,1);return n*n*(3-2*n)};function cd(){return{mode:"orbit",avatar:!1,avatarLayers:{skeleton:!1,tendons:!1,opticalAxis:!1,collisionProxy:!1},cleanCapture:!1,playing:!0,gait:"hover",depth_m:300,current_ms:.8,medium:"seawater",cadParams:{dome_thickness_mm:6.5,iris_f_number:4,arm_seg_scale:1,flange_groove_w_mm:4.7,lens_focus_offset_mm:1.2},explode:{amount:0,scope:"all"},section:{enabled:!1,axis:"x",pos:0,flip:!1},assembly:{progress:1,playing:!1},overlays:{feaStress:!1,hydroFlow:!1,opticsRays:!1},selectedPart:null,armIndex:-1,soloArm:!1,armCurlDeg:0,domeLift:0,bodyPose:{pos:[0,0,0],rot:[0,0,0]}}}function hd(){let i=document.getElementById("viewport-canvas"),t=new ja({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.localClippingEnabled=!0,t.toneMapping=ua,t.toneMappingExposure=1.08;let e=new fr,n=new ke(24,1,8,22e3);e.environment=Ju(t),e.environmentIntensity=.78,e.add(new Ir(16055551,8230562,.88));let s=new Di(16775152,1.52);s.position.set(-430,720,380),e.add(s);let r=new Di(14087423,1.85);r.position.set(420,340,-490),e.add(r);let o=new Di(7203327,1.38);o.position.set(-440,120,-340),e.add(o);let a=ju();e.add(a);let l=td(e),c=id(l),u=sd(l,e),d=new el(n,i);d.enableDamping=!0,d.dampingFactor=.075,d.minDistance=420,d.maxDistance=6800,d.screenSpacePanning=!0;let m=new $e(new F(-1,0,0),0),h=cd(),y=null,x=null,g=3,p=performance.now(),w=Xi(h,null,c.getBvhStats()),S=qi(-8,18,8),M=qi(-215,385,1340);function I(v="home"){if(v==="optics")d.target.set(0,84,118),n.position.set(-90,108,490);else if(v==="flange")d.target.set(-36,92,-6),n.position.set(-390,150,510);else if(v==="arm"&&h.armIndex>=0){let k=(h.armIndex+.5)*Math.PI/4;d.target.set(Math.sin(k)*180,-30,Math.cos(k)*180),n.position.set(Math.sin(k+.7)*860,210,Math.cos(k+.7)*860)}else d.target.copy(S),n.position.copy(S).add(M);n.lookAt(d.target),d.update()}function C(){let v=i.clientWidth||window.innerWidth,k=i.clientHeight||window.innerHeight;if(!v||!k)return;let z=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(z),t.setSize(v,k,!1),n.aspect=v/k;let Y=document.getElementById("ce-drawer"),J=!h.cleanCapture&&v>820&&Y&&!Y.classList.contains("collapsed")?176:0,it=h.cleanCapture?0:v<=820?18:12;J||it?n.setViewOffset(v,k,J,it,v,k):n.clearViewOffset(),n.updateProjectionMatrix()}function A(){if(!h.section.enabled){l.applyClippingPlane(m,!1);return}let v=h.section.flip?1:-1,k=h.section.axis,z=h.section.pos*2.6;k==="x"?(m.normal.set(v,0,0),m.constant=-v*z):k==="y"?(m.normal.set(0,v,0),m.constant=-v*(z+40)):(m.normal.set(0,0,v),m.constant=-v*z),l.applyClippingPlane(m,!0)}function _(v){let{body:k,head:z,eye:Y,hub:Z}=l;k.position.set(h.bodyPose.pos[0],h.bodyPose.pos[1],h.bodyPose.pos[2]),k.rotation.set(h.bodyPose.rot[0],h.bodyPose.rot[1],h.bodyPose.rot[2],"YXZ"),a.position.set(h.bodyPose.pos[0],-206+h.bodyPose.pos[1]*.2,h.bodyPose.pos[2]);let J=h.assembly.progress,it=xi(J,0,.16),K=xi(J,.16,.34),gt=xi(J,.34,.52),At=xi(J,.52,.72),P=xi(J,.72,.86),T=xi(J,.86,1),O=h.explode.amount,G=h.explode.scope,Q=G==="all"?O:0,X=Math.max(h.domeLift,G==="dome"||G==="all"?O:0),mt=G==="optics"?O:G==="all"?O*.78:0,lt=G==="core"||G==="all"?O:0,Mt=G==="arm"?O:0,pt=h.soloArm&&h.armIndex>=0;z.crown.visible=!pt,Y.shell.visible=!pt&&gt>.02,Z.hubMesh.visible=!pt||!0,Z.bulb.visible=!pt&&it>.02,Z.gear48.visible=!pt&&it>.02,Z.hoses.forEach(_t=>{_t.visible=!pt&&it>.1}),Z.cells.forEach(([_t])=>{_t.visible=!pt&&Q>.02}),z.shell.visible=!pt&&T>.02;let ct=(1-T)*260;if(G==="dome"&&X>0){let _t=xi(X,0,.48),Ot=xi(X,.35,.88);z.shell.position.set(175*Ot,235*_t-25*Ot+ct,36*Ot),z.shell.rotation.set(.12*Ot,.18*Ot,Math.PI*.65*Ot)}else z.shell.position.set(42*X,168*X+ct,18*X),z.shell.rotation.set(.14*X,.24*X,.38*X);z.flange.group.visible=!pt&&P>.02,z.flange.group.position.set(0,(1-P)*140+28*Q,0),z.cage.visible=!pt&&K>.02,z.cage.position.set(0,(1-K)*180,0),z.spindle.visible=!pt&&K>.02,z.spindle.rotation.y=v*(1.2+2.5*lt),z.spindle.position.set(0,(1-K)*220+48*lt,0),z.rotor.visible=!pt&&K>.02,z.rotor.position.set(-68*lt,34*lt+(1-K)*200,128*lt),z.rotor.rotation.set(.28*lt,v*1.35,-1.25*lt,"ZXY"),z.flash.visible=z.rotor.visible,z.flash.position.copy(z.rotor.position),z.flash.position.y+=21,z.flash.rotation.set(.42*Math.sin(v*2.1),.35*v,.72*Math.sin(v*2.8));let bt=(1-gt)*180;Y.shell.position.set(0,83,52+24*Q+bt),Y.iris.position.z=59+26*mt,Y.light.position.z=71+44*mt,Y.lens.position.z=80+88*mt,Y.aura.material.opacity=.1+.22*mt+(h.overlays.opticsRays?.14:0);let Nt=-(1-it)*180;Z.hubMesh.position.y=Nt,Z.gear48.position.y=-40-64*Q+Nt,Z.bulb.position.y=-58-115*Q+Nt,Z.hoses.forEach((_t,Ot)=>{_t.rotation.x=-.52*Q,_t.rotation.z=(Ot%2?.2:-.2)*Q}),Z.cells.forEach(([_t,Ot])=>{let B=34+Q*(140+45*Math.sin(1.3*Ot));_t.position.set(B*Math.cos(Ot),Q*(95+140*Math.cos(Ot*.67)),B*Math.sin(Ot)),_t.rotation.set(Q*Math.sin(Ot+v),Ot,Q*.4*Math.cos(v+Ot))});let Tt=c.update(v,{armScale:h.cadParams.arm_seg_scale,gait:h.gait,currentMs:h.current_ms,armCurlDeg:h.armCurlDeg,explodeAll:Q,explodeArm:Mt,explodeArmIdx:h.armIndex>=0?h.armIndex:0,soloArm:h.soloArm,selectedArmIdx:h.armIndex,assemblyArmsFactor:At});return k.updateMatrixWorld(!0),Tt}let f=qi();function b(v){if(!v)return null;let{body:k,head:z,eye:Y,hub:Z}=l;if(v==="dome")f.set(0,96,48).applyMatrix4(z.shell.matrixWorld);else if(v==="flange")f.set(76,-86,12).applyMatrix4(z.flange.group.matrixWorld);else if(v==="iris")f.set(0,0,8).applyMatrix4(Y.iris.matrixWorld);else if(v==="optics")f.set(0,20,62).applyMatrix4(Y.shell.matrixWorld);else if(v==="core")f.set(0,12,0).applyMatrix4(z.rotor.matrixWorld);else if(v==="cage")f.set(55,10,35).applyMatrix4(z.crown.matrixWorld);else if(v==="hub")f.set(0,-30,58).applyMatrix4(k.matrixWorld);else if(v==="siphon")f.set(0,-12,0).applyMatrix4(Z.bulb.matrixWorld);else if(v.startsWith("arm_")){let K=parseInt(v.slice(4),10);if(isNaN(K)||!c.probes[K])return null;f.copy(c.probes[K][4].c).applyMatrix4(k.matrixWorld)}else return null;f.project(n);let J=i.clientWidth||window.innerWidth,it=i.clientHeight||window.innerHeight;return{x:(f.x+1)*.5*J,y:(1-f.y)*.5*it,behind:f.z>1||f.z<-1}}let E=null;function L(v){h.selectedPart=v||null,v&&v.startsWith("arm_")&&(h.armIndex=parseInt(v.slice(4),10)),l.outline.setSelected(h.selectedPart,c.probes),E&&E.syncFromState(h,w)}function D(v){return v==="avatar"?(h.avatar=!h.avatar,h.avatarLayers={skeleton:h.avatar,tendons:h.avatar,opticalAxis:h.avatar,collisionProxy:h.avatar},E&&E.syncFromState(h,w),H()):(["orbit","body6dof","drag","explode","section"].includes(v)&&(h.mode=v,v==="section"?(h.section.enabled=!0,A()):v==="explode"&&h.explode.amount<.05&&(h.explode.amount=.6),d.enabled=v!=="body6dof",i.style.cursor=v==="drag"?"crosshair":v==="body6dof"?"move":"grab",E&&E.syncFromState(h,w)),H())}function U(v){return h.cleanCapture=!!v,document.body.classList.toggle("ce-clean-capture",h.cleanCapture),h.cleanCapture?l.outline.clear():h.selectedPart&&l.outline.setSelected(h.selectedPart,c.probes),C(),H()}function N(){let v=cd();Object.assign(h,v),c.clearArmIK(-1),l.head.dome.setThickness(h.cadParams.dome_thickness_mm),l.eye.setIrisFNumber(h.cadParams.iris_f_number),l.head.flange.setGrooveWidth(h.cadParams.flange_groove_w_mm),l.eye.setFocusOffset(h.cadParams.lens_focus_offset_mm),l.outline.clear(),A(),d.enabled=!0,I("home");let k=_(g);return w=Xi(h,y,k),E&&(E.syncFromState(h,w),E.showToast("已重置为 Hyalos GX-8 默认 300 m 深海总装姿态")),H()}function V(v={}){if(!v||typeof v!="object")return H();if(v.reset)return N();if(typeof v.depth_m=="number"&&(h.depth_m=We(v.depth_m,0,500)),typeof v.current_ms=="number"&&(h.current_ms=We(v.current_ms,0,2.5)),(v.medium==="seawater"||v.medium==="air")&&(h.medium=v.medium),typeof v.playing=="boolean"&&(h.playing=v.playing),["hover","jet","grasp","current"].includes(v.gait)&&(h.gait=v.gait,c.clearArmIK(-1)),typeof v.dome_thickness_mm=="number"&&(h.cadParams.dome_thickness_mm=We(v.dome_thickness_mm,4,10),l.head.dome.setThickness(h.cadParams.dome_thickness_mm)),typeof v.iris_f_number=="number"&&(h.cadParams.iris_f_number=We(v.iris_f_number,2,11),l.eye.setIrisFNumber(h.cadParams.iris_f_number)),typeof v.arm_seg_scale=="number"&&(h.cadParams.arm_seg_scale=We(v.arm_seg_scale,.8,1.2)),typeof v.flange_groove_w_mm=="number"&&(h.cadParams.flange_groove_w_mm=We(v.flange_groove_w_mm,4.2,5.4),l.head.flange.setGrooveWidth(h.cadParams.flange_groove_w_mm)),typeof v.lens_focus_offset_mm=="number"&&(h.cadParams.lens_focus_offset_mm=We(v.lens_focus_offset_mm,-4,4),l.eye.setFocusOffset(h.cadParams.lens_focus_offset_mm)),typeof v.explodeScope=="string"&&(h.explode.scope=v.explodeScope),typeof v.explode=="number"&&(h.explode.amount=We(v.explode,0,1)),typeof v.domeLift=="number"&&(h.domeLift=We(v.domeLift,0,1)),typeof v.sectionAxis=="string"&&["x","y","z"].includes(v.sectionAxis)&&(h.section.axis=v.sectionAxis),typeof v.sectionPos=="number"&&(h.section.pos=We(v.sectionPos,-100,100)),typeof v.sectionFlip=="boolean"&&(h.section.flip=v.sectionFlip),typeof v.sectionEnabled=="boolean"&&(h.section.enabled=v.sectionEnabled),v.avatarLayers&&typeof v.avatarLayers=="object"&&Object.assign(h.avatarLayers,v.avatarLayers),typeof v.avatar=="boolean"&&(h.avatar=v.avatar,v.avatarLayers||(h.avatarLayers={skeleton:v.avatar,tendons:v.avatar,opticalAxis:v.avatar,collisionProxy:v.avatar})),v.overlays&&typeof v.overlays=="object"&&Object.assign(h.overlays,v.overlays),typeof v.armIndex=="number"&&(h.armIndex=v.armIndex),typeof v.soloArm=="boolean"&&(h.soloArm=v.soloArm),typeof v.armCurlDeg=="number"&&(h.armCurlDeg=We(v.armCurlDeg,-32,32)),typeof v.armCurlDeltaDeg=="number"&&c.addArmCurlOffset(h.armIndex>=0?h.armIndex:-1,v.armCurlDeltaDeg),Array.isArray(v.bodyPos)&&v.bodyPos.length===3&&(h.bodyPose.pos=v.bodyPos.slice(0,3)),Array.isArray(v.bodyDeltaPos)&&v.bodyDeltaPos.length===3)for(let z=0;z<3;z++)h.bodyPose.pos[z]+=v.bodyDeltaPos[z];if(Array.isArray(v.bodyRot)&&v.bodyRot.length===3&&(h.bodyPose.rot=v.bodyRot.slice(0,3)),Array.isArray(v.bodyDeltaRot)&&v.bodyDeltaRot.length===3)for(let z=0;z<3;z++)h.bodyPose.rot[z]+=v.bodyDeltaRot[z];typeof v.assemblyProgress=="number"&&(h.assembly.progress=We(v.assemblyProgress,0,1)),typeof v.assemblyPlaying=="boolean"&&(h.assembly.playing=v.assemblyPlaying),v.mode&&D(v.mode),v.selectedPart!==void 0&&L(v.selectedPart),v.tab&&E&&E.setTab(v.tab),v.focusView&&I(v.focusView),h.soloArm&&h.armIndex>=0&&I("arm"),A();let k=_(g);return w=Xi(h,y,k),E&&E.syncFromState(h,w),H()}function st(v){let k=rd(v,h);return k.ok&&k.signal&&V(k.signal),E&&E.showToast(k.summary,k.ok),{ok:k.ok,action:k.action,summary:k.summary,state:H()}}function H(){return{mode:h.mode,avatar:h.avatar,avatarLayers:{...h.avatarLayers},cleanCapture:h.cleanCapture,playing:h.playing,gait:h.gait,depth_m:h.depth_m,current_ms:h.current_ms,medium:h.medium,iris_f_number:h.cadParams.iris_f_number,cadParams:{...h.cadParams},explode:{...h.explode},section:{...h.section},assembly:{...h.assembly},overlays:{...h.overlays},selectedPart:h.selectedPart,armIndex:h.armIndex,soloArm:h.soloArm,armCurlDeg:h.armCurlDeg,domeLift:h.domeLift,bodyPose:{pos:[...h.bodyPose.pos],rot:[...h.bodyPose.rot]},metrics:{...w},simLoaded:!!y,mfgLoaded:!!x}}let at=new Dr,rt=new ht,ut=new $e,xt=qi(),ft=new Zt,yt=null,j={x:0,y:0,moved:!1};function $(v){let k=i.getBoundingClientRect();return rt.x=(v.clientX-k.left)/k.width*2-1,rt.y=-((v.clientY-k.top)/k.height)*2+1,rt}function ot(v){let k=v;for(;k;){if(k.userData&&k.userData.partId)return k.userData.partId;k=k.parent}return null}function Et(v){$(v),at.setFromCamera(rt,n);let k=[l.eye.shell,l.head.shell,l.head.flange.group,l.head.rotor,l.hub.hubMesh,l.hub.bulb],z=at.intersectObjects(k,!0),Y=null;for(let J of z){if(!J.object.visible)continue;let it=ot(J.object);if(it){Y={partId:it,point:J.point.clone(),dist:J.distance};break}}ft.copy(l.body.matrixWorld).invert();let Z=c.pickArmFromRay(at.ray,ft);if(Z){let J=Z.pointLocal.clone().applyMatrix4(l.body.matrixWorld),it=J.distanceTo(n.position);if(!Y||it<Y.dist)return{kind:"arm",partId:`arm_${Z.armIdx}`,armIdx:Z.armIdx,segIdx:Z.segIdx,pointWorld:J}}return Y?{kind:Y.partId==="iris"||Y.partId==="optics"?"iris":Y.partId==="dome"?"dome":"other",partId:Y.partId,pointWorld:Y.point}:null}i.addEventListener("contextmenu",v=>{h.mode==="body6dof"&&v.preventDefault()}),i.addEventListener("pointerdown",v=>{if(j={x:v.clientX,y:v.clientY,moved:!1},h.mode==="body6dof"){d.enabled=!1,yt={kind:v.shiftKey||v.button===2?"body_rot":"body_trans",lastX:v.clientX,lastY:v.clientY},i.setPointerCapture(v.pointerId);return}if(h.mode==="drag"&&v.button===0){let k=Et(v);if(k&&(k.kind==="arm"||k.kind==="iris"||k.kind==="dome")){d.enabled=!1,L(k.partId);let z=qi();n.getWorldDirection(z),ut.setFromNormalAndCoplanarPoint(z,k.pointWorld),yt={kind:k.kind,armIdx:k.armIdx,segIdx:k.segIdx,startX:v.clientX,startY:v.clientY,startF:h.cadParams.iris_f_number,startLift:h.domeLift},i.setPointerCapture(v.pointerId);return}}}),i.addEventListener("pointermove",v=>{if(Math.hypot(v.clientX-j.x,v.clientY-j.y)>4&&(j.moved=!0),!!yt){if(yt.kind==="body_trans"){let k=v.clientX-yt.lastX,z=v.clientY-yt.lastY;yt.lastX=v.clientX,yt.lastY=v.clientY;let Z=n.position.distanceTo(d.target)*.0011,J=qi(1,0,0).applyQuaternion(n.quaternion),it=qi(0,1,0).applyQuaternion(n.quaternion);h.bodyPose.pos[0]+=J.x*k*Z-it.x*z*Z,h.bodyPose.pos[1]+=J.y*k*Z-it.y*z*Z,h.bodyPose.pos[2]+=J.z*k*Z-it.z*z*Z;return}if(yt.kind==="body_rot"){let k=v.clientX-yt.lastX,z=v.clientY-yt.lastY;yt.lastX=v.clientX,yt.lastY=v.clientY,h.bodyPose.rot[1]+=k*.0075,h.bodyPose.rot[0]=We(h.bodyPose.rot[0]+z*.0075,-1.2,1.2);return}if(yt.kind==="arm"){if($(v),at.setFromCamera(rt,n),at.ray.intersectPlane(ut,xt)){ft.copy(l.body.matrixWorld).invert();let k=xt.clone().applyMatrix4(ft);c.setArmIKTarget(yt.armIdx,Math.max(3,yt.segIdx+1),k)}return}if(yt.kind==="iris"){let k=v.clientX-yt.startX,z=v.clientY-yt.startY,Y=We(yt.startF+(k-z*.5)*.032,2,11);V({iris_f_number:+Y.toFixed(1)});return}if(yt.kind==="dome"){let k=yt.startY-v.clientY,z=We(yt.startLift+k*.0045,0,1);V({domeLift:+z.toFixed(3)})}}});let Pt=v=>{if(yt){yt=null,d.enabled=h.mode!=="body6dof",v&&i.hasPointerCapture(v.pointerId)&&i.releasePointerCapture(v.pointerId);return}if(!j.moved&&v&&v.button===0&&!h.cleanCapture){let k=Et(v);k&&L(k.partId)}};i.addEventListener("pointerup",Pt),i.addEventListener("pointercancel",Pt),E=ld({state:h,applyControlSignal:V,execNaturalLanguage:st,setMode:D,selectPart:L,reset:N,onLayoutChange:C}),window.CANTUS_ENG={execNaturalLanguage:st,applyControlSignal:V,getLiveState:H,setMode:D,setCleanCapture:U,selectPart:L,reset:N},C(),I("home"),window.addEventListener("resize",C),fetch("./data/sim_bundle.json").then(v=>v.ok?v.json():null).then(v=>{v&&(y=v,E.setSimBundle(v),w=Xi(h,y,c.getBvhStats()),E.syncFromState(h,w))}).catch(()=>{}),fetch("./data/mfg_bundle.json").then(v=>v.ok?v.json():null).then(v=>{v&&(x=v,E.setMfgBundle(v))}).catch(()=>{});let Ct=_(g);w=Xi(h,y,Ct),E.syncFromState(h,w);let Ft=0;function $t(v){requestAnimationFrame($t);let k=Math.min(.05,Math.max(.001,(v-p)*.001));p=v,h.playing&&(g+=k),h.assembly.playing&&(h.assembly.progress+=k*.16,h.assembly.progress>=1&&(h.assembly.progress=1,h.assembly.playing=!1),E.syncFromState(h,w));let z=_(g);if(w=Xi(h,y,z),u.update(g,h,w,c.probes),h.selectedPart&&h.selectedPart.startsWith("arm_")&&l.outline.updateArmOutline(h.selectedPart,c.probes),d.update(),t.render(e,n),h.selectedPart){let Y=b(h.selectedPart);E.updateCallout(h.selectedPart,Y,w,h)}else E.updateCallout(null,null,w,h);if(Ft++,Ft%15===0){let Y=document.getElementById("kpi-bvh");Y&&(Y.textContent=`${w.bvhClashCount} 穿模`)}}requestAnimationFrame($t)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",hd,{once:!0}):hd();})();
