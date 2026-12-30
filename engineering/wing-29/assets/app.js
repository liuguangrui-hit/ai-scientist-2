var Ol=0,vc=1,Hl=2;var _r=1,zl=2,Pn=3,Hn=0,Bt=1,nt=2,Wn=0,vi=1,Mc=2,Ec=3,Sc=4,Gl=5,si=100,kl=101,Vl=102,Wl=103,Xl=104,ql=200,Yl=201,$l=202,Zl=203,jr=204,eo=205,Jl=206,Kl=207,Ql=208,jl=209,eh=210,th=211,nh=212,ih=213,sh=214,Co=0,Io=1,Po=2,Mi=3,Lo=4,Do=5,Uo=6,No=7,Fo=0,rh=1,oh=2,Xn=0,ah=1,ch=2,lh=3,Bo=4,hh=5,uh=6,dh=7;var bc=300,Ii=301,Pi=302,Oo=303,Ho=304,xr=306,ri=1e3,pn=1001,to=1002,$t=1003,fh=1004;var yr=1005;var Zt=1006,zo=1007;var hi=1008;var wn=1009,wc=1010,Tc=1011,ps=1012,Go=1013,ui=1014,Tn=1015,ms=1016,ko=1017,Vo=1018,gs=1020,Ac=35902,Rc=35899,Cc=1021,Ic=1022,Pt=1023,ns=1026,_s=1027,Wo=1028,Xo=1029,Pc=1030,qo=1031;var Yo=1033,vr=33776,Mr=33777,Er=33778,Sr=33779,$o=35840,Zo=35841,Jo=35842,Ko=35843,Qo=36196,jo=37492,ea=37496,ta=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,ca=37815,la=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ga=36494,_a=36495,xa=36283,ya=36284,va=36285,Ma=36286;var ks=2300,no=2301,Qr=2302,ac=2400,cc=2401,lc=2402;var ph=3200,mh=3201;var Ea=0,gh=1,qn="",Et="srgb",Ei="srgb-linear",Vs="linear",ut="srgb";var yi=7680;var hc=519,_h=512,xh=513,yh=514,Lc=515,vh=516,Mh=517,Eh=518,Sh=519,uc=35044,Sa=35048;var Dc="300 es",Mn=2e3,Ws=2001;var zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,Os=Math.PI/180,is=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Uc(i,e){return(i%e+e)%e}function Nu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fu(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function Bu(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function Ou(i,e=1){return e-Math.abs(Uc(i,e*2)-e)}function Hu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ku(i,e){return i+Math.random()*(e-i)}function Vu(i){return i*(.5-Math.random())}function Wu(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xu(i){return i*Os}function qu(i){return i*is}function Yu(i){return(i&i-1)===0&&i!==0}function $u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ju(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),m=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*d,c*m,a*l);break;case"YZY":i.set(c*m,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*m,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var di={DEG2RAD:Os,RAD2DEG:is,generateUUID:Li,clamp:tt,euclideanModulo:Uc,mapLinear:Nu,inverseLerp:Fu,lerp:Hs,damp:Bu,pingpong:Ou,smoothstep:Hu,smootherstep:zu,randInt:Gu,randFloat:ku,randFloatSpread:Vu,seededRandom:Wu,degToRad:Xu,radToDeg:qu,isPowerOfTwo:Yu,ceilPowerOfTwo:$u,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Ju,normalize:Wt,denormalize:es},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],m=r[o+0],p=r[o+1],_=r[o+2],u=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=p,e[t+2]=_,e[t+3]=u;return}if(d!==u||c!==m||l!==p||h!==_){let g=1-a,f=c*m+l*p+h*_+d*u,S=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let R=Math.sqrt(E),T=Math.atan2(R,f*S);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let y=a*S;if(c=c*g+m*y,l=l*g+p*y,h=h*g+_*y,d=d*g+u*y,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],m=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+h*d+c*p-l*m,e[t+1]=c*_+h*m+l*d-a*p,e[t+2]=l*_+h*p+a*m-c*d,e[t+3]=h*_-a*d-c*m-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),m=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=m*h*d+l*p*_,this._y=l*p*d-m*h*_,this._z=l*h*_+m*p*d,this._w=l*h*d-m*p*_;break;case"YXZ":this._x=m*h*d+l*p*_,this._y=l*p*d-m*h*_,this._z=l*h*_-m*p*d,this._w=l*h*d+m*p*_;break;case"ZXY":this._x=m*h*d-l*p*_,this._y=l*p*d+m*h*_,this._z=l*h*_+m*p*d,this._w=l*h*d-m*p*_;break;case"ZYX":this._x=m*h*d-l*p*_,this._y=l*p*d+m*h*_,this._z=l*h*_-m*p*d,this._w=l*h*d+m*p*_;break;case"YZX":this._x=m*h*d+l*p*_,this._y=l*p*d+m*h*_,this._z=l*h*_-m*p*d,this._w=l*h*d-m*p*_;break;case"XZY":this._x=m*h*d-l*p*_,this._y=l*p*d-m*h*_,this._z=l*h*_+m*p*d,this._w=l*h*d+m*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],m=n+a+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,m=Math.sin(t*h)/l;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new P,ol=new Jt,je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],m=n[2],p=n[5],_=n[8],u=s[0],g=s[3],f=s[6],S=s[1],E=s[4],y=s[7],R=s[2],T=s[5],D=s[8];return r[0]=o*u+a*S+c*R,r[3]=o*g+a*E+c*T,r[6]=o*f+a*y+c*D,r[1]=l*u+h*S+d*R,r[4]=l*g+h*E+d*T,r[7]=l*f+h*y+d*D,r[2]=m*u+p*S+_*R,r[5]=m*g+p*E+_*T,r[8]=m*f+p*y+_*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,m=a*c-h*r,p=l*r-o*c,_=t*d+n*m+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/_;return e[0]=d*u,e[1]=(s*l-h*n)*u,e[2]=(a*n-s*o)*u,e[3]=m*u,e[4]=(h*t-s*c)*u,e[5]=(s*r-a*t)*u,e[6]=p*u,e[7]=(n*c-l*t)*u,e[8]=(o*t-n*r)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Na=new je;function Nc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=Xs("canvas");return i.style.display="block",i}var al={};function ss(i){i in al||(al[i]=!0,console.warn(i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cl=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:e,whitePoint:n,transfer:Vs,toXYZ:cl,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:cl,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var at=Ku();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Xs("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qu=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ju=0,Ba=new P,Xt=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pn,s=pn,r=Zt,o=hi,a=Pt,c=wn,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Li(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=bc;Xt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],m=c[1],p=c[5],_=c[9],u=c[2],g=c[6],f=c[10];if(Math.abs(h-m)<.01&&Math.abs(d-u)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+u)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(p+1)/2,R=(f+1)/2,T=(h+m)/4,D=(d+u)/4,B=(_+g)/4;return E>y&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=D/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=B/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=B/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-_)*(g-_)+(d-u)*(d-u)+(m-h)*(m-h));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-u)/S,this.z=(m-h)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Xt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qs=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Cr.subVectors(this.max,Cs),ki.subVectors(e.a,Cs),Vi.subVectors(e.b,Cs),Wi.subVectors(e.c,Cs),Kn.subVectors(Vi,ki),Qn.subVectors(Wi,Vi),mi.subVectors(ki,Wi);let t=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-mi.y,mi.x,0];return!Oa(t,ki,Vi,Wi,Cr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,ki,Vi,Wi,Cr))?!1:(Ir.crossVectors(Kn,Qn),t=[Ir.x,Ir.y,Ir.z],Oa(t,ki,Vi,Wi,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new P,new P,new P,new P,new P,new P,new P,new P],xn=new P,Rr=new Cn,ki=new P,Vi=new P,Wi=new P,Kn=new P,Qn=new P,mi=new P,Cs=new P,Cr=new P,Ir=new P,gi=new P;function Oa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);let a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ed=new Cn,Is=new P,Ha=new P,Gn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ed.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Ha)),this.expandByPoint(Is.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Un=new P,za=new P,Pr=new P,jn=new P,Ga=new P,Lr=new P,ka=new P,os=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){za.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(za);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pr),a=jn.dot(this.direction),c=-jn.dot(Pr),l=jn.lengthSq(),h=Math.abs(1-o*o),d,m,p,_;if(h>0)if(d=o*c-a,m=o*a-c,_=r*h,d>=0)if(m>=-_)if(m<=_){let u=1/h;d*=u,m*=u,p=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m<=-_?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l):m<=_?(d=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(za).addScaledVector(Pr,m),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ga.subVectors(t,e),Lr.subVectors(n,e),ka.crossVectors(Ga,Lr);let o=this.direction.dot(ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);let c=a*this.direction.dot(Lr.crossVectors(jn,Lr));if(c<0)return null;let l=a*this.direction.dot(Ga.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(ka);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,c,l,h,d,m,p,_,u,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,m,p,_,u,g)}set(e,t,n,s,r,o,a,c,l,h,d,m,p,_,u,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=m,f[3]=p,f[7]=_,f[11]=u,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*h,p=o*d,_=a*h,u=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+_*l,t[5]=m-u*l,t[9]=-a*c,t[2]=u-m*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*h,p=c*d,_=l*h,u=l*d;t[0]=m+u*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=u+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*h,p=c*d,_=l*h,u=l*d;t[0]=m-u*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=u-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*h,p=o*d,_=a*h,u=a*d;t[0]=c*h,t[4]=_*l-p,t[8]=m*l+u,t[1]=c*d,t[5]=u*l+m,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,p=o*l,_=a*c,u=a*l;t[0]=c*h,t[4]=u-m*d,t[8]=_*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+_,t[10]=m-u*d}else if(e.order==="XZY"){let m=o*c,p=o*l,_=a*c,u=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=m*d+u,t[5]=o*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*h,t[10]=u*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,nd)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),Dr.crossVectors(nn,ei),s[0]=ei.x,s[4]=Dr.x,s[8]=nn.x,s[1]=ei.y,s[5]=Dr.y,s[9]=nn.y,s[2]=ei.z,s[6]=Dr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],m=n[9],p=n[13],_=n[2],u=n[6],g=n[10],f=n[14],S=n[3],E=n[7],y=n[11],R=n[15],T=s[0],D=s[4],B=s[8],v=s[12],M=s[1],I=s[5],O=s[9],W=s[13],C=s[2],F=s[6],U=s[10],X=s[14],z=s[3],re=s[7],ne=s[11],fe=s[15];return r[0]=o*T+a*M+c*C+l*z,r[4]=o*D+a*I+c*F+l*re,r[8]=o*B+a*O+c*U+l*ne,r[12]=o*v+a*W+c*X+l*fe,r[1]=h*T+d*M+m*C+p*z,r[5]=h*D+d*I+m*F+p*re,r[9]=h*B+d*O+m*U+p*ne,r[13]=h*v+d*W+m*X+p*fe,r[2]=_*T+u*M+g*C+f*z,r[6]=_*D+u*I+g*F+f*re,r[10]=_*B+u*O+g*U+f*ne,r[14]=_*v+u*W+g*X+f*fe,r[3]=S*T+E*M+y*C+R*z,r[7]=S*D+E*I+y*F+R*re,r[11]=S*B+E*O+y*U+R*ne,r[15]=S*v+E*W+y*X+R*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],m=e[10],p=e[14],_=e[3],u=e[7],g=e[11],f=e[15];return _*(+r*c*d-s*l*d-r*a*m+n*l*m+s*a*p-n*c*p)+u*(+t*c*p-t*l*m+r*o*m-s*o*p+s*l*h-r*c*h)+g*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*d+t*a*m+s*o*d-n*o*m+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],m=e[10],p=e[11],_=e[12],u=e[13],g=e[14],f=e[15],S=d*g*l-u*m*l+u*c*p-a*g*p-d*c*f+a*m*f,E=_*m*l-h*g*l-_*c*p+o*g*p+h*c*f-o*m*f,y=h*u*l-_*d*l+_*a*p-o*u*p-h*a*f+o*d*f,R=_*d*c-h*u*c-_*a*m+o*u*m+h*a*g-o*d*g,T=t*S+n*E+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=S*D,e[1]=(u*m*r-d*g*r-u*s*p+n*g*p+d*s*f-n*m*f)*D,e[2]=(a*g*r-u*c*r+u*s*l-n*g*l-a*s*f+n*c*f)*D,e[3]=(d*c*r-a*m*r-d*s*l+n*m*l+a*s*p-n*c*p)*D,e[4]=E*D,e[5]=(h*g*r-_*m*r+_*s*p-t*g*p-h*s*f+t*m*f)*D,e[6]=(_*c*r-o*g*r-_*s*l+t*g*l+o*s*f-t*c*f)*D,e[7]=(o*m*r-h*c*r+h*s*l-t*m*l-o*s*p+t*c*p)*D,e[8]=y*D,e[9]=(_*d*r-h*u*r-_*n*p+t*u*p+h*n*f-t*d*f)*D,e[10]=(o*u*r-_*a*r+_*n*l-t*u*l-o*n*f+t*a*f)*D,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*p-t*a*p)*D,e[12]=R*D,e[13]=(h*u*s-_*d*s+_*n*m-t*u*m-h*n*g+t*d*g)*D,e[14]=(_*a*s-o*u*s-_*n*c+t*u*c+o*n*g-t*a*g)*D,e[15]=(o*d*s-h*a*s+h*n*c-t*d*c-o*n*m+t*a*m)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,m=r*l,p=r*h,_=r*d,u=o*h,g=o*d,f=a*d,S=c*l,E=c*h,y=c*d,R=n.x,T=n.y,D=n.z;return s[0]=(1-(u+f))*R,s[1]=(p+y)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(m+f))*T,s[6]=(g+S)*T,s[7]=0,s[8]=(_+E)*D,s[9]=(g-S)*D,s[10]=(1-(m+u))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),a=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,h=1/o,d=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),_,u;if(c)_=r/(o-r),u=o*r/(o-r);else if(a===Mn)_=-(o+r)/(o-r),u=-2*o*r/(o-r);else if(a===Ws)_=-o/(o-r),u=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),m=-(t+e)/(t-e),p=-(n+s)/(n-s),_,u;if(c)_=1/(o-r),u=o/(o-r);else if(a===Mn)_=-2/(o-r),u=-(o+r)/(o-r);else if(a===Ws)_=-1/(o-r),u=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new P,yn=new ot,td=new P(0,0,0),nd=new P(1,1,1),ei=new P,Dr=new P,nn=new P,hl=new ot,ul=new Jt,Kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],m=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},id=0,dl=new P,qi=new Jt,Nn=new ot,Ur=new P,Ps=new P,sd=new P,rd=new Jt,fl=new P(1,0,0),pl=new P(0,1,0),ml=new P(0,0,1),gl={type:"added"},od={type:"removed"},Yi={type:"childadded",child:null},Va={type:"childremoved",child:null},bt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Kt,n=new Jt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ps,Ur,this.up):Nn.lookAt(Ur,Ps,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Nn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),m=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new P,Fn=new P,Wa=new P,Bn=new P,$i=new P,Zi=new P,_l=new P,Xa=new P,qa=new P,Ya=new P,$a=new ht,Za=new ht,Ja=new ht,ii=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Fn.subVectors(n,t),Wa.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(Fn),c=vn.dot(Wa),l=Fn.dot(Fn),h=Fn.dot(Wa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,p=(l*c-a*h)*m,_=(o*h-a*c)*m;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $a.setScalar(0),Za.setScalar(0),Ja.setScalar(0),$a.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($a,r.x),o.addScaledVector(Za,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Fn.subVectors(e,t),vn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),vn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),Zi.subVectors(r,n),Xa.subVectors(e,n);let c=$i.dot(Xa),l=Zi.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,s);let h=$i.dot(qa),d=Zi.dot(qa);if(h>=0&&d<=h)return t.copy(s);let m=c*d-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector($i,o);Ya.subVectors(e,r);let p=$i.dot(Ya),_=Zi.dot(Ya);if(_>=0&&p<=_)return t.copy(r);let u=p*l-c*_;if(u<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Zi,a);let g=h*_-p*d;if(g<=0&&d-h>=0&&p-_>=0)return _l.subVectors(r,s),a=(d-h)/(d-h+(p-_)),t.copy(s).addScaledVector(_l,a);let f=1/(g+u+m);return o=u*f,a=m*f,t.copy(n).addScaledVector($i,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Uc(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ka(o,r,e+1/3),this.g=Ka(o,r,e),this.b=Ka(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return at.workingToColorSpace(Ht.copy(this),e),Math.round(tt(Ht.r*255,0,255))*65536+Math.round(tt(Ht.g*255,0,255))*256+Math.round(tt(Ht.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Et){at.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Nr);let n=Hs(ti.h,Nr.h,t),s=Hs(ti.s,Nr.s,t),r=Hs(ti.l,Nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Je;Je.NAMES=Th;var ad=0,In=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=vi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=eo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new P,Fr=new Re,cd=0,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var Ys=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=0,dn=new ot,Qa=new bt,Ji=new P,sn=new Cn,Ls=new Cn,Nt=new P,ct=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nc(e)?$s:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(sn.min,Ls.min),sn.expandByPoint(Nt),Nt.addVectors(sn.max,Ls.max),sn.expandByPoint(Nt)):(sn.expandByPoint(Ls.min),sn.expandByPoint(Ls.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Nt.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(e,l),Nt.add(Ji)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new P,c[B]=new P;let l=new P,h=new P,d=new P,m=new Re,p=new Re,_=new Re,u=new P,g=new P;function f(B,v,M){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,M),m.fromBufferAttribute(r,B),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,M),h.sub(l),d.sub(l),p.sub(m),_.sub(m);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(u.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(I),a[B].add(u),a[v].add(u),a[M].add(u),c[B].add(g),c[v].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,v=S.length;B<v;++B){let M=S[B],I=M.start,O=M.count;for(let W=I,C=I+O;W<C;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let E=new P,y=new P,R=new P,T=new P;function D(B){R.fromBufferAttribute(s,B),T.copy(R);let v=a[B];E.copy(v),E.sub(R.multiplyScalar(R.dot(v))).normalize(),y.crossVectors(T,v);let I=y.dot(c[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,I)}for(let B=0,v=S.length;B<v;++B){let M=S[B],I=M.start,O=M.count;for(let W=I,C=I+O;W<C;W+=3)D(e.getX(W+0)),D(e.getX(W+1)),D(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,d=new P;if(e)for(let m=0,p=e.count;m<p;m+=3){let _=e.getX(m+0),u=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,u),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(u,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,p=t.count;m<p;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,m=new l.constructor(c.length*h),p=0,_=0;for(let u=0,g=c.length;u<g;u++){a.isInterleavedBufferAttribute?p=c[u]*a.data.stride+a.offset:p=c[u]*h;for(let f=0;f<h;f++)m[_++]=l[p++]}return new zt(m,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let m=l[h],p=e(m,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,m=l.length;d<m;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let m=0,p=d.length;m<p;m++)h.push(d[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new ot,_i=new os,Br=new Gn,yl=new P,Or=new P,Hr=new P,zr=new P,ja=new P,Gr=new P,vl=new P,kr=new P,$=class extends bt{constructor(e=new ct,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(ja.fromBufferAttribute(d,e),o?Gr.addScaledVector(ja,h):Gr.addScaledVector(ja.sub(t),h))}t.add(Gr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Br.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Br,yl)===null||_i.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(xl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,u=m.length;_<u;_++){let g=m[_],f=o[g.materialIndex],S=Math.max(g.start,p.start),E=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){let T=a.getX(y),D=a.getX(y+1),B=a.getX(y+2);s=Vr(this,f,e,n,l,h,d,T,D,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),u=Math.min(a.count,p.start+p.count);for(let g=_,f=u;g<f;g+=3){let S=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=Vr(this,o,e,n,l,h,d,S,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,u=m.length;_<u;_++){let g=m[_],f=o[g.materialIndex],S=Math.max(g.start,p.start),E=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){let T=y,D=y+1,B=y+2;s=Vr(this,f,e,n,l,h,d,T,D,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),u=Math.min(c.count,p.start+p.count);for(let g=_,f=u;g<f;g+=3){let S=g,E=g+1,y=g+2;s=Vr(this,o,e,n,l,h,d,S,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hd(i,e,t,n,s,r,o,a){let c;if(e.side===Bt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hn,a),c===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kr);return l<t.near||l>t.far?null:{distance:l,point:kr.clone(),object:i}}function Vr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Or),i.getVertexPosition(c,Hr),i.getVertexPosition(l,zr);let h=hd(i,e,t,n,Or,Hr,zr,vl);if(h){let d=new P;ii.getBarycoord(vl,Or,Hr,zr,d),s&&(h.uv=ii.getInterpolatedAttribute(s,a,c,l,d,new Re)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,c,l,d,new Re)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new P,materialIndex:0};ii.getNormal(Or,Hr,zr,m.normal),h.face=m,h.barycoord=d}return h}var Qe=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],m=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function _(u,g,f,S,E,y,R,T,D,B,v){let M=y/D,I=R/B,O=y/2,W=R/2,C=T/2,F=D+1,U=B+1,X=0,z=0,re=new P;for(let ne=0;ne<U;ne++){let fe=ne*I-W;for(let _e=0;_e<F;_e++){let Te=_e*M-O;re[u]=Te*S,re[g]=fe*E,re[f]=C,l.push(re.x,re.y,re.z),re[u]=0,re[g]=0,re[f]=T>0?1:-1,h.push(re.x,re.y,re.z),d.push(_e/D),d.push(1-ne/B),X+=1}}for(let ne=0;ne<B;ne++)for(let fe=0;fe<D;fe++){let _e=m+fe+F*ne,Te=m+fe+F*(ne+1),Be=m+(fe+1)+F*(ne+1),Pe=m+(fe+1)+F*ne;c.push(_e,Te,Pe),c.push(Te,Be,Pe),z+=6}a.addGroup(p,z,v),p+=z,m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function ud(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ah={clone:Di,merge:kt},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zs=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new P,Ml=new Re,El=new Re,Ft=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,El),t.subVectors(El,Ml)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Qi=1,oo=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ki,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ki,Qi,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Ki,Qi,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Ki,Qi,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Ki,Qi,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Ki,Qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=u,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,m,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Js=class extends Xt{constructor(e=[],t=Ii,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Wn});r.uniforms.tEquirect.value=t;let o=new $(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=Zt),new oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ne=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pd={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let u of e.hand.values()){let g=t.getJointPose(u,n),f=this._getHandJoint(l,u);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=h.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&m>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Si=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sn=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,h=$t,d,m){super(null,o,a,c,l,h,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new ot,Sl=new ot,Wr=[],bl=new Cn,md=new ot,Ds=new $,Us=new Gn,mn=class extends ${constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),bl.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(bl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Us.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),Sl.multiplyMatrices(n,ji),Ds.matrixWorld=Sl,Ds.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){let c=Wr[o];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(s*this.count),s,this.count,Wo,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new P,gd=new P,_d=new je,fn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Gn,xd=new Re(.5,.5),Xr=new P,ls=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],m=r[6],p=r[7],_=r[8],u=r[9],g=r[10],f=r[11],S=r[12],E=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-o,p-h,f-_,R-S).normalize(),s[1].setComponents(l+o,p+h,f+_,R+S).normalize(),s[2].setComponents(l+a,p+d,f+u,R+E).normalize(),s[3].setComponents(l-a,p-d,f-u,R-E).normalize(),n)s[4].setComponents(c,m,g,y).normalize(),s[5].setComponents(l-c,p-m,f-g,R-y).normalize();else if(s[4].setComponents(l-c,p-m,f-g,R-y).normalize(),t===Mn)s[5].setComponents(l+c,p+m,f+g,R+y).normalize();else if(t===Ws)s[5].setComponents(c,m,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=xd.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kn=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},co=new P,lo=new P,wl=new ot,Ns=new os,qr=new Gn,tc=new P,Tl=new P,oi=class extends bt{constructor(e=new ct,t=new kn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)co.fromBufferAttribute(t,s-1),lo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=co.distanceTo(lo);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;wl.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(wl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let u=p,g=_-1;u<g;u+=l){let f=h.getX(u),S=h.getX(u+1),E=Yr(this,e,Ns,c,f,S,u);E&&t.push(E)}if(this.isLineLoop){let u=h.getX(_-1),g=h.getX(p),f=Yr(this,e,Ns,c,u,g,_-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let u=p,g=_-1;u<g;u+=l){let f=Yr(this,e,Ns,c,u,u+1,u);f&&t.push(f)}if(this.isLineLoop){let u=Yr(this,e,Ns,c,_-1,p,_-1);u&&t.push(u)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yr(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(co.fromBufferAttribute(a,s),lo.fromBufferAttribute(a,r),t.distanceSqToSegment(co,lo,tc,Tl)>n)return;tc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(tc);if(!(l<e.near||l>e.far))return{distance:l,point:Tl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Al=new P,Rl=new P,ho=class extends oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Al.fromBufferAttribute(t,s),Rl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Al.distanceTo(Rl);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bi=class extends Xt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qs=class extends Xt{constructor(e,t,n=ui,s,r,o,a=$t,c=$t,l,h=ns,d=1){if(h!==ns&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:d};super(m,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},js=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class i extends ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,d=Math.PI/2*e,m=t,p=2*d+m,_=n*2+r,u=s+1,g=new P,f=new P;for(let S=0;S<=_;S++){let E=0,y=0,R=0,T=0;if(S<=n){let v=S/n,M=v*Math.PI/2;y=-h-e*Math.cos(M),R=e*Math.sin(M),T=-e*Math.cos(M),E=v*d}else if(S<=n+r){let v=(S-n)/r;y=-h+v*t,R=e,T=0,E=d+v*m}else{let v=(S-n-r)/n,M=v*Math.PI/2;y=h+e*Math.sin(M),R=e*Math.cos(M),T=e*Math.sin(M),E=d+m+v*d}let D=Math.max(0,Math.min(1,E/p)),B=0;S===0?B=.5/s:S===_&&(B=-.5/s);for(let v=0;v<=s;v++){let M=v/s,I=M*Math.PI*2,O=Math.sin(I),W=Math.cos(I);f.x=-R*W,f.y=y,f.z=R*O,a.push(f.x,f.y,f.z),g.set(-R*W,T,R*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+B,D)}if(S>0){let v=(S-1)*u;for(let M=0;M<s;M++){let I=v+M,O=v+M+1,W=S*u+M,C=S*u+M+1;o.push(I,O,W),o.push(O,C,W)}}}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bn=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/e+1)/2,h.y=(o[m+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],m=[],p=[],_=0,u=[],g=n/2,f=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(m,3)),this.setAttribute("uv",new $e(p,2));function S(){let y=new P,R=new P,T=0,D=(t-e)/n;for(let B=0;B<=r;B++){let v=[],M=B/r,I=M*(t-e)+e;for(let O=0;O<=s;O++){let W=O/s,C=W*c+a,F=Math.sin(C),U=Math.cos(C);R.x=I*F,R.y=-M*n+g,R.z=I*U,d.push(R.x,R.y,R.z),y.set(F,D,U).normalize(),m.push(y.x,y.y,y.z),p.push(W,1-M),v.push(_++)}u.push(v)}for(let B=0;B<s;B++)for(let v=0;v<r;v++){let M=u[v][B],I=u[v+1][B],O=u[v+1][B+1],W=u[v][B+1];(e>0||v!==0)&&(h.push(M,I,W),T+=3),(t>0||v!==r-1)&&(h.push(I,O,W),T+=3)}l.addGroup(f,T,0),f+=T}function E(y){let R=_,T=new Re,D=new P,B=0,v=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*M,0),m.push(0,M,0),p.push(.5,.5),_++;let I=_;for(let O=0;O<=s;O++){let C=O/s*c+a,F=Math.cos(C),U=Math.sin(C);D.x=v*U,D.y=g*M,D.z=v*F,d.push(D.x,D.y,D.z),m.push(0,M,0),T.x=F*.5+.5,T.y=U*.5*M+.5,p.push(T.x,T.y),_++}for(let O=0;O<s;O++){let W=R+O,C=I+O;y===!0?h.push(C,C+1,W):h.push(C+1,C,W),B+=3}l.addGroup(f,B,y===!0?1:2),f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ai=class i extends Xe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,p=(o-h)/m;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ot;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hs=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*h-p*d+this.aX,l=m*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends hs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;m*=h,p*=h,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $r=new P,nc=new Bc,ic=new Bc,sc=new Bc,wi=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),p),u=Math.pow(d.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(h),p);u<1e-4&&(u=1),_<1e-4&&(_=u),g<1e-4&&(g=u),nc.initNonuniformCatmullRom(l.x,d.x,m.x,h.x,_,u,g),ic.initNonuniformCatmullRom(l.y,d.y,m.y,h.y,_,u,g),sc.initNonuniformCatmullRom(l.z,d.z,m.z,h.z,_,u,g)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,d.x,m.x,h.x,this.tension),ic.initCatmullRom(l.y,d.y,m.y,h.y,this.tension),sc.initCatmullRom(l.z,d.z,m.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),sc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function yd(i,e){let t=1-i;return t*t*e}function vd(i,e){return 2*(1-i)*i*e}function Md(i,e){return i*i*e}function zs(i,e,t,n){return yd(i,e)+vd(i,t)+Md(i,n)}function Ed(i,e){let t=1-i;return t*t*t*e}function Sd(i,e){let t=1-i;return 3*t*t*i*e}function bd(i,e){return 3*(1-i)*i*i*e}function wd(i,e){return i*i*i*e}function Gs(i,e,t,n,s){return Ed(i,e)+Sd(i,t)+bd(i,n)+wd(i,s)}var er=class extends rn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,s.x,r.x,o.x,a.x),Gs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends rn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,s.x,r.x,o.x,a.x),Gs(e,s.y,r.y,o.y,a.y),Gs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tr=class extends rn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends rn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends rn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends rn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y),zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Cl(a,c.x,l.x,h.x,d.x),Cl(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:wi,CubicBezierCurve:er,CubicBezierCurve3:fo,EllipseCurve:hs,LineCurve:tr,LineCurve3:po,QuadraticBezierCurve:nr,QuadraticBezierCurve3:Ti,SplineCurve:ir}),mo=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},sr=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tr(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new nr(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new er(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new hs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wt=class extends sr{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sr().fromJSON(s))}return this}};function Td(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Pd(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let m=t;m<s;m+=t){let p=i[m],_=i[m+1];p<a&&(a=p),_<c&&(c=_),p>h&&(h=p),_>d&&(d=_)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return rr(r,o,t,a,c,l,0),o}function Rh(i,e,t,n,s){let r;if(s===kd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Il(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Il(o/n|0,i[o],i[o+1],r);return r&&us(r,r.next)&&(ar(r),r=r.next),r}function Ai(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||St(t.prev,t,t.next)===0)){if(ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Fd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Rd(i,n,s,r):Ad(i)){e.push(c.i,i.i,l.i),ar(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cd(Ai(i),e),rr(i,e,t,n,s,r,2)):o===2&&Id(i,e,t,n,s,r):rr(Ai(i),e,t,n,s,r,1);break}}}function Ad(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),m=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=m&&_.y>=d&&_.y<=p&&Bs(s,a,r,c,o,l,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Rd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(St(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,m=o.y,p=Math.min(a,c,l),_=Math.min(h,d,m),u=Math.max(a,c,l),g=Math.max(h,d,m),f=fc(p,_,e,t,n),S=fc(u,g,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=f&&y&&y.z<=S;){if(E.x>=p&&E.x<=u&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Bs(a,h,c,d,l,m,E.x,E.y)&&St(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=p&&y.x<=u&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Bs(a,h,c,d,l,m,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=f;){if(E.x>=p&&E.x<=u&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Bs(a,h,c,d,l,m,E.x,E.y)&&St(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=p&&y.x<=u&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Bs(a,h,c,d,l,m,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!us(n,s)&&Ih(n,t,t.next,s)&&or(n,s)&&or(s,n)&&(e.push(n.i,t.i,s.i),ar(t),ar(t.next),t=i=s),t=t.next}while(t!==i);return Ai(t)}function Id(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hd(o,a)){let c=Ph(o,a);o=Ai(o,o.next),c=Ai(c,c.next),rr(o,e,t,n,s,r,0),rr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Rh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Od(l))}s.sort(Ld);for(let r=0;r<s.length;r++)t=Dd(s[r],t);return t}function Ld(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dd(i,e){let t=Ud(i,e);if(!t)return e;let n=Ph(t,i);return Ai(n,n.next),Ai(t,t.next)}function Ud(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ch(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);or(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Nd(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Nd(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Fd(i,e,t,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bd(s)}function Bd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Od(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ch(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Bs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ch(i,e,t,n,s,r,o,a)}function Hd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zd(i,e)&&(or(i,e)&&or(e,i)&&Gd(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||us(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function Ih(i,e,t,n){let s=Jr(St(i,e,t)),r=Jr(St(i,e,n)),o=Jr(St(t,n,i)),a=Jr(St(t,n,e));return!!(s!==r&&o!==a||s===0&&Zr(i,t,e)||r===0&&Zr(i,n,e)||o===0&&Zr(t,i,n)||a===0&&Zr(t,e,n))}function Zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ih(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function or(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Gd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ph(i,e){let t=pc(i.i,i.x,i.y),n=pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Il(i,e,t,n){let s=pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mc=class{static triangulate(e,t,n=2){return Td(e,t,n)}},An=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pl(e),Ll(n,e);let o=e.length;t.forEach(Pl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ll(n,t[c]);let a=mc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Pl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ll(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var on=class i extends ct{constructor(e=new wt([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,u=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Vd,E,y=!1,R,T,D,B;f&&(E=f.getSpacedPoints(h),y=!0,m=!1,R=f.computeFrenetFrames(h,!1),T=new P,D=new P,B=new P),m||(g=0,p=0,_=0,u=0);let v=a.extractPoints(l),M=v.shape,I=v.holes;if(!An.isClockWise(M)){M=M.reverse();for(let pe=0,he=I.length;pe<he;pe++){let ae=I[pe];An.isClockWise(ae)&&(I[pe]=ae.reverse())}}function W(pe){let ae=10000000000000001e-36,te=pe[0];for(let A=1;A<=pe.length;A++){let G=A%pe.length,q=pe[G],me=q.x-te.x,de=q.y-te.y,b=me*me+de*de,x=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(te.x),Math.abs(te.y)),V=ae*x*x;if(b<=V){pe.splice(G,1),A--;continue}te=q}}W(M),I.forEach(W);let C=I.length,F=M;for(let pe=0;pe<C;pe++){let he=I[pe];M=M.concat(he)}function U(pe,he,ae){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(he,ae)}let X=M.length;function z(pe,he,ae){let te,A,G,q=pe.x-he.x,me=pe.y-he.y,de=ae.x-pe.x,b=ae.y-pe.y,x=q*q+me*me,V=q*b-me*de;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(x),ge=Math.sqrt(de*de+b*b),ce=he.x-me/J,Le=he.y+q/J,Ae=ae.x-b/ge,Ge=ae.y+de/ge,Oe=((Ae-ce)*b-(Ge-Le)*de)/(q*b-me*de);te=ce+q*Oe-pe.x,A=Le+me*Oe-pe.y;let Ee=te*te+A*A;if(Ee<=2)return new Re(te,A);G=Math.sqrt(Ee/2)}else{let J=!1;q>Number.EPSILON?de>Number.EPSILON&&(J=!0):q<-Number.EPSILON?de<-Number.EPSILON&&(J=!0):Math.sign(me)===Math.sign(b)&&(J=!0),J?(te=-me,A=q,G=Math.sqrt(x)):(te=q,A=me,G=Math.sqrt(x/2))}return new Re(te/G,A/G)}let re=[];for(let pe=0,he=F.length,ae=he-1,te=pe+1;pe<he;pe++,ae++,te++)ae===he&&(ae=0),te===he&&(te=0),re[pe]=z(F[pe],F[ae],F[te]);let ne=[],fe,_e=re.concat();for(let pe=0,he=C;pe<he;pe++){let ae=I[pe];fe=[];for(let te=0,A=ae.length,G=A-1,q=te+1;te<A;te++,G++,q++)G===A&&(G=0),q===A&&(q=0),fe[te]=z(ae[te],ae[G],ae[q]);ne.push(fe),_e=_e.concat(fe)}let Te;if(g===0)Te=An.triangulateShape(F,I);else{let pe=[],he=[];for(let ae=0;ae<g;ae++){let te=ae/g,A=p*Math.cos(te*Math.PI/2),G=_*Math.sin(te*Math.PI/2)+u;for(let q=0,me=F.length;q<me;q++){let de=U(F[q],re[q],G);se(de.x,de.y,-A),te===0&&pe.push(de)}for(let q=0,me=C;q<me;q++){let de=I[q];fe=ne[q];let b=[];for(let x=0,V=de.length;x<V;x++){let J=U(de[x],fe[x],G);se(J.x,J.y,-A),te===0&&b.push(J)}te===0&&he.push(b)}}Te=An.triangulateShape(pe,he)}let Be=Te.length,Pe=_+u;for(let pe=0;pe<X;pe++){let he=m?U(M[pe],_e[pe],Pe):M[pe];y?(D.copy(R.normals[0]).multiplyScalar(he.x),T.copy(R.binormals[0]).multiplyScalar(he.y),B.copy(E[0]).add(D).add(T),se(B.x,B.y,B.z)):se(he.x,he.y,0)}for(let pe=1;pe<=h;pe++)for(let he=0;he<X;he++){let ae=m?U(M[he],_e[he],Pe):M[he];y?(D.copy(R.normals[pe]).multiplyScalar(ae.x),T.copy(R.binormals[pe]).multiplyScalar(ae.y),B.copy(E[pe]).add(D).add(T),se(B.x,B.y,B.z)):se(ae.x,ae.y,d/h*pe)}for(let pe=g-1;pe>=0;pe--){let he=pe/g,ae=p*Math.cos(he*Math.PI/2),te=_*Math.sin(he*Math.PI/2)+u;for(let A=0,G=F.length;A<G;A++){let q=U(F[A],re[A],te);se(q.x,q.y,d+ae)}for(let A=0,G=I.length;A<G;A++){let q=I[A];fe=ne[A];for(let me=0,de=q.length;me<de;me++){let b=U(q[me],fe[me],te);y?se(b.x,b.y+E[h-1].y,E[h-1].x+ae):se(b.x,b.y,d+ae)}}}Q(),H();function Q(){let pe=s.length/3;if(m){let he=0,ae=X*he;for(let te=0;te<Be;te++){let A=Te[te];ie(A[2]+ae,A[1]+ae,A[0]+ae)}he=h+g*2,ae=X*he;for(let te=0;te<Be;te++){let A=Te[te];ie(A[0]+ae,A[1]+ae,A[2]+ae)}}else{for(let he=0;he<Be;he++){let ae=Te[he];ie(ae[2],ae[1],ae[0])}for(let he=0;he<Be;he++){let ae=Te[he];ie(ae[0]+X*h,ae[1]+X*h,ae[2]+X*h)}}n.addGroup(pe,s.length/3-pe,0)}function H(){let pe=s.length/3,he=0;k(F,he),he+=F.length;for(let ae=0,te=I.length;ae<te;ae++){let A=I[ae];k(A,he),he+=A.length}n.addGroup(pe,s.length/3-pe,1)}function k(pe,he){let ae=pe.length;for(;--ae>=0;){let te=ae,A=ae-1;A<0&&(A=pe.length-1);for(let G=0,q=h+g*2;G<q;G++){let me=X*G,de=X*(G+1),b=he+te+me,x=he+A+me,V=he+A+de,J=he+te+de;be(b,x,V,J)}}}function se(pe,he,ae){c.push(pe),c.push(he),c.push(ae)}function ie(pe,he,ae){ze(pe),ze(he),ze(ae);let te=s.length/3,A=S.generateTopUV(n,s,te-3,te-2,te-1);L(A[0]),L(A[1]),L(A[2])}function be(pe,he,ae,te){ze(pe),ze(he),ze(te),ze(he),ze(ae),ze(te);let A=s.length/3,G=S.generateSideWallUV(n,s,A-6,A-3,A-2,A-1);L(G[0]),L(G[1]),L(G[3]),L(G[1]),L(G[2]),L(G[3])}function ze(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function L(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dc[s.type]().fromJSON(s)),new i(n,e.options)}},Vd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,c),new Re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],m=e[s*3],p=e[s*3+1],_=e[s*3+2],u=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-d),new Re(m,1-_),new Re(u,1-f)]:[new Re(a,1-c),new Re(h,1-d),new Re(p,1-_),new Re(g,1-f)]}};function Wd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends ct{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new P,m=new Re,p=new P,_=new P,u=new P,g=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-g,p.z=f*0,u.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(u.x,u.y,u.z);break;default:g=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.x+=u.x,p.y+=u.y,p.z+=u.z,p.normalize(),c.push(p.x,p.y,p.z),u.copy(_)}for(let S=0;S<=t;S++){let E=n+S*h*s,y=Math.sin(E),R=Math.cos(E);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*R,o.push(d.x,d.y,d.z),m.x=S/t,m.y=T/(e.length-1),a.push(m.x,m.y);let D=c[3*T+0]*y,B=c[3*T+1],v=c[3*T+0]*R;l.push(D,B,v)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let y=E+S*e.length,R=y,T=y+e.length,D=y+e.length+1,B=y+1;r.push(R,T,B),r.push(D,B,T)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tt=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,m=t/c,p=[],_=[],u=[],g=[];for(let f=0;f<h;f++){let S=f*m-o;for(let E=0;E<l;E++){let y=E*d-r;_.push(y,-S,0),u.push(0,0,1),g.push(E/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let E=S+l*f,y=S+l*(f+1),R=S+1+l*(f+1),T=S+1+l*f;p.push(E,y,T),p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ds=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,m=(t-e)/s,p=new P,_=new Re;for(let u=0;u<=s;u++){for(let g=0;g<=n;g++){let f=r+g/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}d+=m}for(let u=0;u<s;u++){let g=u*(n+1);for(let f=0;f<n;f++){let S=f+g,E=S,y=S+n+1,R=S+n+2,T=S+1;a.push(E,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gt=class i extends ct{constructor(e=new wt([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function l(h){let d=s.length/3,m=h.extractPoints(t),p=m.shape,_=m.holes;An.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=_.length;g<f;g++){let S=_[g];An.isClockWise(S)===!0&&(_[g]=S.reverse())}let u=An.triangulateShape(p,_);for(let g=0,f=_.length;g<f;g++){let S=_[g];p=p.concat(S)}for(let g=0,f=p.length;g<f;g++){let S=p[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,f=u.length;g<f;g++){let S=u[g],E=S[0]+d,y=S[1]+d,R=S[2]+d;n.push(E,y,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Xd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var an=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new P,m=new P,p=[],_=[],u=[],g=[];for(let f=0;f<=n;f++){let S=[],E=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;d.x=-e*Math.cos(s+T*r)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(s+T*r)*Math.sin(o+E*a),_.push(d.x,d.y,d.z),m.copy(d).normalize(),u.push(m.x,m.y,m.z),g.push(T+y,1-E),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let E=h[f][S+1],y=h[f][S],R=h[f+1][S],T=h[f+1][S+1];(f!==0||o>0)&&p.push(E,y,T),(f!==n-1||c<Math.PI)&&p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yt=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lr=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=e,a=2*t-n;break;case lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cc:o=e,c=2*n-t;break;case lc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),u=_*_,g=u*_,f=-m*g+2*m*u-m*_,S=(1+m)*g+(-1.5-2*m)*u+(-.5+m)*_+1,E=(-1-p)*g+(1.5+p)*u+.5*_,y=p*g-p*u;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+S*o[l+R]+E*o[c+R]+y*o[d+R];return r}},yo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*h;return r}},vo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,m=d-n,p=d+n;for(let _=0;_!==n;++_){let u=t[d+_];if(u!==t[m+_]||u!==t[p+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let p=0;p!==n;++p)t[m+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=no;var ci=class extends cn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=ks;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="color";var Eo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var So=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Jt.slerpFlat(r,0,o,l-a,o,l,c);return r}},hr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends cn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=ks;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=l.length;d<m;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lh=new wo,To=class{constructor(e){this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ur=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new ot,Dl=new P,Ul=new P,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dl),Ul.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ul),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nl=new ot,Fs=new P,oc=new P,gc=class extends Ao{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fs),oc.copy(n.position),oc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oc),n.updateMatrixWorld(),s.makeTranslation(-Fs.x,-Fs.y,-Fs.z),Nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,n.coordinateSystem,n.reversedDepth)}},dr=class extends fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fr=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_c=class extends Ao{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ro=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oc="\\[\\]\\.:\\/",Yd=new RegExp("["+Oc+"]","g"),Hc="[^"+Oc+"]",$d="[^"+Oc.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Jd=/(WCOD+)?/.source.replace("WCOD",$d),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),jd=new RegExp("^"+Zd+Jd+Kd+Qd+"$"),ef=["material","materials","bones","map"],xc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(e){let t=jd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=xc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);var Fl=new ot,pr=class{constructor(e,t,n=0,s=1/0){this.ray=new os(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new as,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,n=[]){return yc(e,this,n,t),n.sort(Bl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yc(e[s],this,n,t);return n.sort(Bl),n}};function Bl(i,e){return i.distance-e.distance}function yc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],e,t,!0)}}var mr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gr=class extends ho{constructor(e=10,t=10,n=4473924,s=8947848){n=new Je(n),s=new Je(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let m=0,p=0,_=-a;m<=t;m++,_+=o){c.push(-a,0,_,a,0,_),c.push(_,0,-a,_,0,a);let u=m===r?n:s;u.toArray(l,p),p+=3,u.toArray(l,p),p+=3,u.toArray(l,p),p+=3,u.toArray(l,p),p+=3}let h=new ct;h.setAttribute("position",new $e(c,3)),h.setAttribute("color",new $e(l,3));let d=new kn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function zc(i,e,t,n){let s=tf(n);switch(t){case Cc:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case Pt:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case vr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ma:case ga:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xa:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tf(i){switch(i){case wn:case wc:return{byteLength:1,components:1};case ps:case Tc:case ms:return{byteLength:2,components:1};case ko:case Vo:return{byteLength:2,components:4};case ui:case Go:case Tn:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,_)=>p.start-_.start);let m=0;for(let p=1;p<d.length;p++){let _=d[m],u=d[p];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++m,d[m]=u)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let u=d[p];i.bufferSubData(l,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ff=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`struct PhysicalMaterial {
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:rf,alphahash_pars_fragment:of,alphamap_fragment:af,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:df,batching_pars_vertex:ff,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:_f,iridescence_fragment:xf,bumpmap_pars_fragment:yf,clipping_planes_fragment:vf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Sf,color_fragment:bf,color_pars_fragment:wf,color_pars_vertex:Tf,color_vertex:Af,common:Rf,cube_uv_reflection_fragment:Cf,defaultnormal_vertex:If,displacementmap_pars_vertex:Pf,displacementmap_vertex:Lf,emissivemap_fragment:Df,emissivemap_pars_fragment:Uf,colorspace_fragment:Nf,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Hf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:Kf,envmap_vertex:Gf,fog_vertex:kf,fog_pars_vertex:Vf,fog_fragment:Wf,fog_pars_fragment:Xf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Yf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:jf,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:dp,map_particle_fragment:fp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:yp,morphtarget_pars_vertex:vp,morphtarget_vertex:Mp,normal_fragment_begin:Ep,normal_fragment_maps:Sp,normal_pars_fragment:bp,normal_pars_vertex:wp,normal_vertex:Tp,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Up,project_vertex:Np,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Gp,shadowmap_vertex:kp,shadowmask_pars_fragment:Vp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:$p,specularmap_pars_fragment:Zp,tonemapping_fragment:Jp,tonemapping_pars_fragment:Kp,transmission_fragment:Qp,transmission_pars_fragment:jp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:cm,cube_frag:lm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:dm,distanceRGBA_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:ym,meshlambert_vert:vm,meshlambert_frag:Mm,meshmatcap_vert:Em,meshmatcap_frag:Sm,meshnormal_vert:bm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Am,meshphysical_vert:Rm,meshphysical_frag:Cm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Lm,points_frag:Dm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Fm,sprite_frag:Bm},Fe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ln={basic:{uniforms:kt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:kt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:kt([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:kt([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:kt([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:kt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:kt([Fe.points,Fe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:kt([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:kt([Fe.common,Fe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:kt([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:kt([Fe.sprite,Fe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:kt([Fe.common,Fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:kt([Fe.lights,Fe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ln.physical={uniforms:kt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ba={r:0,b:0,g:0},Ui=new Kt,Om=new ot;function Hm(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,d=null,m=0,p=null;function _(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function u(E){let y=!1,R=_(E);R===null?f(a,c):R&&R.isColor&&(f(R,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,y){let R=_(y);R&&(R.isCubeTexture||R.mapping===xr)?(h===void 0&&(h=new $(new Qe(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Di(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,D,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(y.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Ui)),h.material.toneMapped=at.getTransfer(R.colorSpace)!==ut,(d!==R||m!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,m=R.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new $(new Tt(2,2),new En({name:"BackgroundMaterial",uniforms:Di(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(R.colorSpace)!==ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||m!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=R,m=R.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,y){E.getRGB(ba,Fc(i)),n.buffers.color.setClear(ba.r,ba.g,ba.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(a,c)},render:u,addToRenderList:g,dispose:S}}function zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(M,I,O,W,C){let F=!1,U=d(W,O,I);r!==U&&(r=U,l(r.object)),F=p(M,W,O,C),F&&_(M,W,O,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(M,I,O,W),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,I,O){let W=O.wireframe===!0,C=n[M.id];C===void 0&&(C={},n[M.id]=C);let F=C[I.id];F===void 0&&(F={},C[I.id]=F);let U=F[W];return U===void 0&&(U=m(c()),F[W]=U),U}function m(M){let I=[],O=[],W=[];for(let C=0;C<t;C++)I[C]=0,O[C]=0,W[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:W,object:M,attributes:{},index:null}}function p(M,I,O,W){let C=r.attributes,F=I.attributes,U=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let ne=C[z],fe=F[z];if(fe===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;U++}return r.attributesNum!==U||r.index!==W}function _(M,I,O,W){let C={},F=I.attributes,U=0,X=O.getAttributes();for(let z in X)if(X[z].location>=0){let ne=F[z];ne===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),C[z]=fe,U++}r.attributes=C,r.attributesNum=U,r.index=W}function u(){let M=r.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function g(M){f(M,0)}function f(M,I){let O=r.newAttributes,W=r.enabledAttributes,C=r.attributeDivisors;O[M]=1,W[M]===0&&(i.enableVertexAttribArray(M),W[M]=1),C[M]!==I&&(i.vertexAttribDivisor(M,I),C[M]=I)}function S(){let M=r.newAttributes,I=r.enabledAttributes;for(let O=0,W=I.length;O<W;O++)I[O]!==M[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function E(M,I,O,W,C,F,U){U===!0?i.vertexAttribIPointer(M,I,O,C,F):i.vertexAttribPointer(M,I,O,W,C,F)}function y(M,I,O,W){u();let C=W.attributes,F=O.getAttributes(),U=I.defaultAttributeValues;for(let X in F){let z=F[X];if(z.location>=0){let re=C[X];if(re===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){let ne=re.normalized,fe=re.itemSize,_e=e.get(re);if(_e===void 0)continue;let Te=_e.buffer,Be=_e.type,Pe=_e.bytesPerElement,Q=Be===i.INT||Be===i.UNSIGNED_INT||re.gpuType===Go;if(re.isInterleavedBufferAttribute){let H=re.data,k=H.stride,se=re.offset;if(H.isInstancedInterleavedBuffer){for(let ie=0;ie<z.locationSize;ie++)f(z.location+ie,H.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ie=0;ie<z.locationSize;ie++)g(z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ie=0;ie<z.locationSize;ie++)E(z.location+ie,fe/z.locationSize,Be,ne,k*Pe,(se+fe/z.locationSize*ie)*Pe,Q)}else{if(re.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)f(z.location+H,re.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let H=0;H<z.locationSize;H++)g(z.location+H);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let H=0;H<z.locationSize;H++)E(z.location+H,fe/z.locationSize,Be,ne,fe*Pe,fe/z.locationSize*H*Pe,Q)}}else if(U!==void 0){let ne=U[X];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(z.location,ne);break;case 3:i.vertexAttrib3fv(z.location,ne);break;case 4:i.vertexAttrib4fv(z.location,ne);break;default:i.vertexAttrib1fv(z.location,ne)}}}}S()}function R(){B();for(let M in n){let I=n[M];for(let O in I){let W=I[O];for(let C in W)h(W[C].object),delete W[C];delete I[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let W=I[O];for(let C in W)h(W[C].object),delete W[C];delete I[O]}delete n[M.id]}function D(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let W=O[M.id];for(let C in W)h(W[C].object),delete W[C];delete O[M.id]}}function B(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:u,enableAttribute:g,disableUnusedAttributes:S}}function Gm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_];t.update(p,n,1)}function c(l,h,d,m){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],m[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,d);let _=0;for(let u=0;u<d;u++)_+=h[u]*m[u];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Pt&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let B=D===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==wn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Tn&&!B)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:_,maxTextureSize:u,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let p=d.length!==0||m||n!==0||s;return s=m,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=h(d,m,0)},this.setState=function(d,m,p){let _=d.clippingPlanes,u=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,E=S*4,y=f.clippingState||null;c.value=y,y=h(_,m,E,p);for(let R=0;R!==E;++R)y[R]=t[R];f.clippingState=y,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,m,p,_){let u=d!==null?d.length:0,g=null;if(u!==0){if(g=c.value,_!==!0||g===null){let f=p+u*4,S=m.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,y=p;E!==u;++E,y+=4)o.copy(d[E]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,g}}function Wm(i){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=Ii:a===Ho&&(o.mapping=Pi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oo||a===Ho)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ao(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=4,Dh=[.125,.215,.35,.446,.526,.582],Bi=20,Gc=new fr,Uh=new Je,kc=null,Vc=0,Wc=0,Xc=!1,Fi=(1+Math.sqrt(5))/2,xs=1/Fi,Nh=[new P(-Fi,xs,0),new P(Fi,xs,0),new P(-xs,0,Fi),new P(xs,0,Fi),new P(0,Fi,-xs),new P(0,Fi,xs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Xm=new P,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xm}=r;kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Vc,Wc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:ms,format:Pt,colorSpace:Ei,depthBuffer:!1},s=Fh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(r)),this._blurMaterial=Ym(r,e,t)}return s}_compileMaterial(e){let t=new $(this._lodPlanes[0],e);this._renderer.compile(t,Gc)}_sceneToCubeUV(e,t,n,s,r){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,p=d.toneMapping;d.getClearColor(Uh),d.toneMapping=Xn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let u=new mt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new $(new Qe,u),f=!1,S=e.background;S?S.isColor&&(u.color.copy(S),e.background=null,f=!0):(u.color.copy(Uh),f=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let R=this._cubeSize;wa(s,y*R,E>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=m,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ii||e.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nh[(s-r-1)%Nh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $(this._lodPlanes[s],l),m=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),u=r/_,g=isFinite(r)?1+Math.floor(h*u):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let f=[],S=0;for(let D=0;D<Bi;++D){let B=D/u,v=Math.exp(-B*B/2);f.push(v),D===0?S+=v:D<g&&(S+=2*v)}for(let D=0;D<f.length;D++)f[D]=f[D]/S;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:E}=this;m.dTheta.value=_,m.mipInt.value=E-n;let y=this._sizeLods[s],R=3*y*(s>E-ys?s-E+ys:0),T=4*(this._cubeSize-y);wa(t,R,T,3*y,2*y),c.setRenderTarget(t),c.render(d,Gc)}};function qm(i){let e=[],t=[],n=[],s=i,r=i-ys+1+Dh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ys?c=Dh[o-i+ys-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,m=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,u=3,g=2,f=1,S=new Float32Array(u*_*p),E=new Float32Array(g*_*p),y=new Float32Array(f*_*p);for(let T=0;T<p;T++){let D=T%3*2/3-1,B=T>2?0:-1,v=[D,B,0,D+2/3,B,0,D+2/3,B+1,0,D,B,0,D+2/3,B+1,0,D,B+1,0];S.set(v,u*_*T),E.set(m,g*_*T);let M=[T,T,T,T,T,T];y.set(M,f*_*T)}let R=new ct;R.setAttribute("position",new zt(S,u)),R.setAttribute("uv",new zt(E,g)),R.setAttribute("faceIndex",new zt(y,f)),e.push(R),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fh(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ym(i,e,t){let n=new Float32Array(Bi),s=new P(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Bh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Oh(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function $m(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oo||c===Ho,h=c===Ii||c===Pi;if(l||h){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ms(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ms(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,e,t,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(e.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)e.update(m[p],i.ARRAY_BUFFER)}function l(d){let m=[],p=d.index,_=d.attributes.position,u=0;if(p!==null){let S=p.array;u=p.version;for(let E=0,y=S.length;E<y;E+=3){let R=S[E+0],T=S[E+1],D=S[E+2];m.push(R,T,T,D,D,R)}}else if(_!==void 0){let S=_.array;u=_.version;for(let E=0,y=S.length/3-1;E<y;E+=3){let R=E+0,T=E+1,D=E+2;m.push(R,T,T,D,D,R)}}else return;let g=new(Nc(m)?$s:Ys)(m,1);g.version=u;let f=r.get(d);f&&e.remove(f),r.set(d,g)}function h(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Km(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*o),t.update(p,n,1)}function l(m,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,m*o,_),t.update(p,n,_))}function h(m,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,_);let g=0;for(let f=0;f<_;f++)g+=p[f];t.update(g,n,1)}function d(m,p,_,u){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)l(m[f]/o,p[f],u[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,u,0,_);let f=0;for(let S=0;S<_;S++)f+=p[S]*u[S];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==d){let v=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",v)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,u=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;p===!0&&(E=1),_===!0&&(E=2),u===!0&&(E=3);let y=a.attributes.position.count*E,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*d),D=new qs(T,y,R,d);D.type=Tn,D.needsUpdate=!0;let B=E*4;for(let M=0;M<d;M++){let I=g[M],O=f[M],W=S[M],C=y*R*4*M;for(let F=0;F<I.count;F++){let U=F*B;p===!0&&(s.fromBufferAttribute(I,F),T[C+U+0]=s.x,T[C+U+1]=s.y,T[C+U+2]=s.z,T[C+U+3]=0),_===!0&&(s.fromBufferAttribute(O,F),T[C+U+4]=s.x,T[C+U+5]=s.y,T[C+U+6]=s.z,T[C+U+7]=0),u===!0&&(s.fromBufferAttribute(W,F),T[C+U+8]=s.x,T[C+U+9]=s.y,T[C+U+10]=s.z,T[C+U+11]=W.itemSize===4?s.w:1)}}m={count:d,texture:D,size:new Re(y,R)},n.set(a,m),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let u=0;u<l.length;u++)p+=l[u];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function e0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var iu=new Xt,Hh=new Qs(1,1),su=new qs,ru=new ro,ou=new Js,zh=[],Gh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ra(i,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Dt(t,n)}}function o0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Dt(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Dt(t,n)}}function c0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function d0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Lc,r=Hh):r=iu,t.setTexture2D(e||r,s)}function _0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ou,s)}function y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function v0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return y0}}function M0(i,e){i.uniform1fv(this.addr,e)}function E0(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function S0(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function b0(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function w0(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A0(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function R0(i,e){i.uniform1iv(this.addr,e)}function C0(i,e){i.uniform2iv(this.addr,e)}function I0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function L0(i,e){i.uniform1uiv(this.addr,e)}function D0(i,e){i.uniform2uiv(this.addr,e)}function U0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function F0(i,e,t){let n=this.cache,s=e.length,r=Ra(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||iu,r[o])}function B0(i,e,t){let n=this.cache,s=e.length,r=Ra(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ru,r[o])}function O0(i,e,t){let n=this.cache,s=e.length,r=Ra(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ou,r[o])}function H0(i,e,t){let n=this.cache,s=e.length,r=Ra(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||su,r[o])}function z0(i){switch(i){case 5126:return M0;case 35664:return E0;case 35665:return S0;case 35666:return b0;case 35674:return w0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return I0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return H0}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v0(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Xh(i,e){i.seq.push(e),i.map[e.id]=e}function G0(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),o=qc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xh(t,l===void 0?new Yc(a,i,e):new $c(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Zc(a),Xh(t,d)),t=d}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);G0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k0=37297,V0=0;function W0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yh=new je;function X0(i){at._getMatrix(Yh,at.workingColorSpace,i);let e=`mat3( ${Yh.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Vs:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+W0(i.getShaderSource(e),a)}else return r}function q0(i,e){let t=X0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y0(i,e){let t;switch(e){case ah:t="Linear";break;case ch:t="Reinhard";break;case lh:t="Cineon";break;case Bo:t="ACESFilmic";break;case uh:t="AgX";break;case dh:t="Neutral";break;case hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new P;function $0(){at.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function J0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function br(i){return i!==""}function Zh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(Q0,eg)}var j0=new Map;function eg(i,e){let t=it[e];if(t===void 0){let n=j0.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ig(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_r?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Pi:e="ENVMAP_TYPE_CUBE";break;case xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Pi&&(e="ENVMAP_MODE_REFRACTION"),e}function og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case rh:e="ENVMAP_BLENDING_MIX";break;case oh:e="ENVMAP_BLENDING_ADD";break}return e}function ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ig(t),l=sg(t),h=rg(t),d=og(t),m=ag(t),p=Z0(t),_=J0(r),u=s.createProgram(),g,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(br).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(br).join(`
`),f.length>0&&(f+=`
`)):(g=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),f=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?it.tonemapping_pars_fragment:"",t.toneMapping!==Xn?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),$0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),o=Jc(o),o=Zh(o,t),o=Jh(o,t),a=Jc(a),a=Zh(a,t),a=Jh(a,t),o=Kh(o),a=Kh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=S+g+o,y=S+f+a,R=qh(s,s.VERTEX_SHADER,E),T=qh(s,s.FRAGMENT_SHADER,y);s.attachShader(u,R),s.attachShader(u,T),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function D(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(u)||"",W=s.getShaderInfoLog(R)||"",C=s.getShaderInfoLog(T)||"",F=O.trim(),U=W.trim(),X=C.trim(),z=!0,re=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,R,T);else{let ne=$h(s,R,"vertex"),fe=$h(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ne+`
`+fe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||X==="")&&(re=!1);re&&(I.diagnostics={runnable:z,programLog:F,vertexShader:{log:U,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(R),s.deleteShader(T),B=new vs(s,u),v=K0(s,u)}let B;this.getUniforms=function(){return B===void 0&&D(this),B};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(u,k0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=R,this.fragmentShader=T,this}var lg=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function hg(i,e,t,n,s,r,o){let a=new as,c=new Kc,l=new Set,h=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,I,O,W){let C=O.fog,F=W.geometry,U=v.isMeshStandardMaterial?O.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),z=X&&X.mapping===xr?X.image.height:null,re=_[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,fe=ne!==void 0?ne.length:0,_e=0;F.morphAttributes.position!==void 0&&(_e=1),F.morphAttributes.normal!==void 0&&(_e=2),F.morphAttributes.color!==void 0&&(_e=3);let Te,Be,Pe,Q;if(re){let ke=Ln[re];Te=ke.vertexShader,Be=ke.fragmentShader}else Te=v.vertexShader,Be=v.fragmentShader,c.update(v),Pe=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let H=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),se=W.isInstancedMesh===!0,ie=W.isBatchedMesh===!0,be=!!v.map,ze=!!v.matcap,L=!!X,pe=!!v.aoMap,he=!!v.lightMap,ae=!!v.bumpMap,te=!!v.normalMap,A=!!v.displacementMap,G=!!v.emissiveMap,q=!!v.metalnessMap,me=!!v.roughnessMap,de=v.anisotropy>0,b=v.clearcoat>0,x=v.dispersion>0,V=v.iridescence>0,J=v.sheen>0,ge=v.transmission>0,ce=de&&!!v.anisotropyMap,Le=b&&!!v.clearcoatMap,Ae=b&&!!v.clearcoatNormalMap,Ge=b&&!!v.clearcoatRoughnessMap,Oe=V&&!!v.iridescenceMap,Ee=V&&!!v.iridescenceThicknessMap,De=J&&!!v.sheenColorMap,K=J&&!!v.sheenRoughnessMap,j=!!v.specularMap,ue=!!v.specularColorMap,Se=!!v.specularIntensityMap,N=ge&&!!v.transmissionMap,ve=ge&&!!v.thicknessMap,we=!!v.gradientMap,Ue=!!v.alphaMap,Me=v.alphaTest>0,xe=!!v.alphaHash,ee=!!v.extensions,ye=Xn;v.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ie={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:Be,defines:v.defines,customVertexShaderID:Pe,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ie,batchingColor:ie&&W._colorsTexture!==null,instancing:se,instancingColor:se&&W.instanceColor!==null,instancingMorph:se&&W.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ei,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:ze,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:z,aoMap:pe,lightMap:he,bumpMap:ae,normalMap:te,displacementMap:m&&A,emissiveMap:G,normalMapObjectSpace:te&&v.normalMapType===gh,normalMapTangentSpace:te&&v.normalMapType===Ea,metalnessMap:q,roughnessMap:me,anisotropy:de,anisotropyMap:ce,clearcoat:b,clearcoatMap:Le,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ge,dispersion:x,iridescence:V,iridescenceMap:Oe,iridescenceThicknessMap:Ee,sheen:J,sheenColorMap:De,sheenRoughnessMap:K,specularMap:j,specularColorMap:ue,specularIntensityMap:Se,transmission:ge,transmissionMap:N,thicknessMap:ve,gradientMap:we,opaque:v.transparent===!1&&v.blending===vi&&v.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Me,alphaHash:xe,combine:v.combine,mapUv:be&&u(v.map.channel),aoMapUv:pe&&u(v.aoMap.channel),lightMapUv:he&&u(v.lightMap.channel),bumpMapUv:ae&&u(v.bumpMap.channel),normalMapUv:te&&u(v.normalMap.channel),displacementMapUv:A&&u(v.displacementMap.channel),emissiveMapUv:G&&u(v.emissiveMap.channel),metalnessMapUv:q&&u(v.metalnessMap.channel),roughnessMapUv:me&&u(v.roughnessMap.channel),anisotropyMapUv:ce&&u(v.anisotropyMap.channel),clearcoatMapUv:Le&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&u(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(v.sheenRoughnessMap.channel),specularMapUv:j&&u(v.specularMap.channel),specularColorMapUv:ue&&u(v.specularColorMap.channel),specularIntensityMapUv:Se&&u(v.specularIntensityMap.channel),transmissionMapUv:N&&u(v.transmissionMap.channel),thicknessMapUv:ve&&u(v.thicknessMap.channel),alphaMapUv:Ue&&u(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(te||de),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!F.attributes.uv&&(be||Ue),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:W.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:_e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:G&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nt,flipSided:v.side===Bt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function f(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(S(M,v),E(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let M=_[v.type],I;if(M){let O=Ln[M];I=Ah.clone(O.uniforms)}else I=v.uniforms;return I}function R(v,M){let I;for(let O=0,W=h.length;O<W;O++){let C=h[O];if(C.cacheKey===M){I=C,++I.usedTimes;break}}return I===void 0&&(I=new cg(i,M,v,r),h.push(I)),I}function T(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function D(v){c.remove(v)}function B(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:B}}function ug(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,m,p,_,u,g){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:m,material:p,groupOrder:_,renderOrder:d.renderOrder,z:u,group:g},i[e]=f):(f.id=d.id,f.object=d,f.geometry=m,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=u,f.group=g),e++,f}function a(d,m,p,_,u,g){let f=o(d,m,p,_,u,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(d,m,p,_,u,g){let f=o(d,m,p,_,u,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(d,m){t.length>1&&t.sort(d||dg),n.length>1&&n.sort(m||jh),s.length>1&&s.sort(m||jh)}function h(){for(let d=e,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new eu,i.set(n,[o])):s>=r.length?(o=new eu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Je};break;case"SpotLight":t={position:new P,direction:new P,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new pg,t=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ot,o=new ot;function a(l){let h=0,d=0,m=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,_=0,u=0,g=0,f=0,S=0,E=0,y=0,R=0,T=0,D=0;l.sort(_g);for(let v=0,M=l.length;v<M;v++){let I=l[v],O=I.color,W=I.intensity,C=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*W,d+=O.g*W,m+=O.b*W;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],W);D++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=U,p++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(O).multiplyScalar(W),U.distance=C,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[u]=U;let X=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,X.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[u]=X.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[u]=z,n.spotShadowMap[u]=F,y++}u++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(O).multiplyScalar(W),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=U,g++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let X=I.shadow,z=t.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=I.shadow.matrix,E++}n.point[_]=U,_++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(W),U.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[f]=U,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=m;let B=n.hash;(B.directionalLength!==p||B.pointLength!==_||B.spotLength!==u||B.rectAreaLength!==g||B.hemiLength!==f||B.numDirectionalShadows!==S||B.numPointShadows!==E||B.numSpotShadows!==y||B.numSpotMaps!==R||B.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=u,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,B.directionalLength=p,B.pointLength=_,B.spotLength=u,B.rectAreaLength=g,B.hemiLength=f,B.numDirectionalShadows=S,B.numPointShadows=E,B.numSpotShadows=y,B.numSpotMaps=R,B.numLightProbes=D,n.version=gg++)}function c(l,h){let d=0,m=0,p=0,_=0,u=0,g=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let E=l[f];if(E.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(E.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let y=n.hemi[u];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(g),u++}}}return{setup:a,setupView:c,state:n}}function tu(i){let e=new xg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tu(i),e.set(s,[a])):r>=o.length?(a=new tu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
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
}`;function Eg(i,e,t){let n=new ls,s=new Re,r=new Re,o=new ht,a=new go({depthPacking:mh}),c=new _o,l={},h=t.maxTextureSize,d={[Hn]:Bt,[Bt]:Hn,[nt]:nt},m=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:vg,fragmentShader:Mg}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let _=new ct;_.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new $(_,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let f=this.type;this.render=function(T,D,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Wn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=f!==Pn&&this.type===Pn,C=f===Pn&&this.type!==Pn;for(let F=0,U=T.length;F<U;F++){let X=T[F],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let re=z.getFrameExtents();if(s.multiply(re),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,z.mapSize.y=r.y)),z.map===null||W===!0||C===!0){let fe=this.type!==Pn?{minFilter:$t,magFilter:$t}:{};z.map!==null&&z.map.dispose(),z.map=new Rn(s.x,s.y,fe),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ne=z.getViewportCount();for(let fe=0;fe<ne;fe++){let _e=z.getViewport(fe);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),O.viewport(o),z.updateMatrices(X,fe),n=z.getFrustum(),y(D,B,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Pn&&S(z,B),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(v,M,I)};function S(T,D){let B=e.update(u);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,B,m,u,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,B,p,u,null)}function E(T,D,B,v){let M=null,I=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=B.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let O=M.uuid,W=D.uuid,C=l[O];C===void 0&&(C={},l[O]=C);let F=C[W];F===void 0&&(F=M.clone(),C[W]=F,D.addEventListener("dispose",R)),M=F}if(M.visible=D.visible,M.wireframe=D.wireframe,v===Pn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:d[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=B}return M}function y(T,D,B,v,M){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let W=e.update(T),C=T.material;if(Array.isArray(C)){let F=W.groups;for(let U=0,X=F.length;U<X;U++){let z=F[U],re=C[z.materialIndex];if(re&&re.visible){let ne=E(T,re,v,M);T.onBeforeShadow(i,T,D,B,W,ne,z),i.renderBufferDirect(B,null,W,ne,T,z),T.onAfterShadow(i,T,D,B,W,ne,z)}}}else if(C.visible){let F=E(T,C,v,M);T.onBeforeShadow(i,T,D,B,W,F,null),i.renderBufferDirect(B,null,W,F,T,null),T.onAfterShadow(i,T,D,B,W,F,null)}}let O=T.children;for(let W=0,C=O.length;W<C;W++)y(O[W],D,B,v,M)}function R(T){T.target.removeEventListener("dispose",R);for(let B in l){let v=l[B],M=T.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var Sg={[Co]:Io,[Po]:Uo,[Lo]:No,[Mi]:Do,[Io]:Co,[Uo]:Po,[No]:Lo,[Do]:Mi};function bg(i,e){function t(){let N=!1,ve=new ht,we=null,Ue=new ht(0,0,0,0);return{setMask:function(Me){we!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),we=Me)},setLocked:function(Me){N=Me},setClear:function(Me,xe,ee,ye,Ie){Ie===!0&&(Me*=ye,xe*=ye,ee*=ye),ve.set(Me,xe,ee,ye),Ue.equals(ve)===!1&&(i.clearColor(Me,xe,ee,ye),Ue.copy(ve))},reset:function(){N=!1,we=null,Ue.set(-1,0,0,0)}}}function n(){let N=!1,ve=!1,we=null,Ue=null,Me=null;return{setReversed:function(xe){if(ve!==xe){let ee=e.get("EXT_clip_control");xe?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ve=xe;let ye=Me;Me=null,this.setClear(ye)}},getReversed:function(){return ve},setTest:function(xe){xe?H(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(xe){we!==xe&&!N&&(i.depthMask(xe),we=xe)},setFunc:function(xe){if(ve&&(xe=Sg[xe]),Ue!==xe){switch(xe){case Co:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=xe}},setLocked:function(xe){N=xe},setClear:function(xe){Me!==xe&&(ve&&(xe=1-xe),i.clearDepth(xe),Me=xe)},reset:function(){N=!1,we=null,Ue=null,Me=null,ve=!1}}}function s(){let N=!1,ve=null,we=null,Ue=null,Me=null,xe=null,ee=null,ye=null,Ie=null;return{setTest:function(ke){N||(ke?H(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(ke){ve!==ke&&!N&&(i.stencilMask(ke),ve=ke)},setFunc:function(ke,et,It){(we!==ke||Ue!==et||Me!==It)&&(i.stencilFunc(ke,et,It),we=ke,Ue=et,Me=It)},setOp:function(ke,et,It){(xe!==ke||ee!==et||ye!==It)&&(i.stencilOp(ke,et,It),xe=ke,ee=et,ye=It)},setLocked:function(ke){N=ke},setClear:function(ke){Ie!==ke&&(i.clearStencil(ke),Ie=ke)},reset:function(){N=!1,ve=null,we=null,Ue=null,Me=null,xe=null,ee=null,ye=null,Ie=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},m=new WeakMap,p=[],_=null,u=!1,g=null,f=null,S=null,E=null,y=null,R=null,T=null,D=new Je(0,0,0),B=0,v=!1,M=null,I=null,O=null,W=null,C=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=X>=2);let re=null,ne={},fe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Te=new ht().fromArray(fe),Be=new ht().fromArray(_e);function Pe(N,ve,we,Ue){let Me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(N,xe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<we;ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ve+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return xe}let Q={};Q[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Mi),ae(!1),te(vc),H(i.CULL_FACE),pe(Wn);function H(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function k(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function se(N,ve){return d[N]!==ve?(i.bindFramebuffer(N,ve),d[N]=ve,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ve),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ie(N,ve){let we=p,Ue=!1;if(N){we=m.get(ve),we===void 0&&(we=[],m.set(ve,we));let Me=N.textures;if(we.length!==Me.length||we[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ee=Me.length;xe<ee;xe++)we[xe]=i.COLOR_ATTACHMENT0+xe;we.length=Me.length,Ue=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(we)}function be(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let ze={[si]:i.FUNC_ADD,[kl]:i.FUNC_SUBTRACT,[Vl]:i.FUNC_REVERSE_SUBTRACT};ze[Wl]=i.MIN,ze[Xl]=i.MAX;let L={[ql]:i.ZERO,[Yl]:i.ONE,[$l]:i.SRC_COLOR,[jr]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[Ql]:i.DST_COLOR,[Jl]:i.DST_ALPHA,[Zl]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[jl]:i.ONE_MINUS_DST_COLOR,[Kl]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(N,ve,we,Ue,Me,xe,ee,ye,Ie,ke){if(N===Wn){u===!0&&(k(i.BLEND),u=!1);return}if(u===!1&&(H(i.BLEND),u=!0),N!==Gl){if(N!==g||ke!==v){if((f!==si||y!==si)&&(i.blendEquation(i.FUNC_ADD),f=si,y=si),ke)switch(N){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,E=null,R=null,T=null,D.set(0,0,0),B=0,g=N,v=ke}return}Me=Me||ve,xe=xe||we,ee=ee||Ue,(ve!==f||Me!==y)&&(i.blendEquationSeparate(ze[ve],ze[Me]),f=ve,y=Me),(we!==S||Ue!==E||xe!==R||ee!==T)&&(i.blendFuncSeparate(L[we],L[Ue],L[xe],L[ee]),S=we,E=Ue,R=xe,T=ee),(ye.equals(D)===!1||Ie!==B)&&(i.blendColor(ye.r,ye.g,ye.b,Ie),D.copy(ye),B=Ie),g=N,v=!1}function he(N,ve){N.side===nt?k(i.CULL_FACE):H(i.CULL_FACE);let we=N.side===Bt;ve&&(we=!we),ae(we),N.blending===vi&&N.transparent===!1?pe(Wn):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ue=N.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),G(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function te(N){N!==Ol?(H(i.CULL_FACE),N!==I&&(N===vc?i.cullFace(i.BACK):N===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),I=N}function A(N){N!==O&&(U&&i.lineWidth(N),O=N)}function G(N,ve,we){N?(H(i.POLYGON_OFFSET_FILL),(W!==ve||C!==we)&&(i.polygonOffset(ve,we),W=ve,C=we)):k(i.POLYGON_OFFSET_FILL)}function q(N){N?H(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function me(N){N===void 0&&(N=i.TEXTURE0+F-1),re!==N&&(i.activeTexture(N),re=N)}function de(N,ve,we){we===void 0&&(re===null?we=i.TEXTURE0+F-1:we=re);let Ue=ne[we];Ue===void 0&&(Ue={type:void 0,texture:void 0},ne[we]=Ue),(Ue.type!==N||Ue.texture!==ve)&&(re!==we&&(i.activeTexture(we),re=we),i.bindTexture(N,ve||Q[N]),Ue.type=N,Ue.texture=ve)}function b(){let N=ne[re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(N){Te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Te.copy(N))}function K(N){Be.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Be.copy(N))}function j(N,ve){let we=l.get(ve);we===void 0&&(we=new WeakMap,l.set(ve,we));let Ue=we.get(N);Ue===void 0&&(Ue=i.getUniformBlockIndex(ve,N.name),we.set(N,Ue))}function ue(N,ve){let Ue=l.get(ve).get(N);c.get(ve)!==Ue&&(i.uniformBlockBinding(ve,Ue,N.__bindingPointIndex),c.set(ve,Ue))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ne={},d={},m=new WeakMap,p=[],_=null,u=!1,g=null,f=null,S=null,E=null,y=null,R=null,T=null,D=new Je(0,0,0),B=0,v=!1,M=null,I=null,O=null,W=null,C=null,Te.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:k,bindFramebuffer:se,drawBuffers:ie,useProgram:be,setBlending:pe,setMaterial:he,setFlipSided:ae,setCullFace:te,setLineWidth:A,setPolygonOffset:G,setScissorTest:q,activeTexture:me,bindTexture:de,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:Oe,texImage3D:Ee,updateUBOMapping:j,uniformBlockBinding:ue,texStorage2D:Ae,texStorage3D:Ge,texSubImage2D:J,texSubImage3D:ge,compressedTexSubImage2D:ce,compressedTexSubImage3D:Le,scissor:De,viewport:K,reset:Se}}function wg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,x){return p?new OffscreenCanvas(b,x):Xs("canvas")}function u(b,x,V){let J=1,ge=de(b);if((ge.width>V||ge.height>V)&&(J=V/Math.max(ge.width,ge.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ce=Math.floor(J*ge.width),Le=Math.floor(J*ge.height);d===void 0&&(d=_(ce,Le));let Ae=x?_(ce,Le):d;return Ae.width=ce,Ae.height=Le,Ae.getContext("2d").drawImage(b,0,0,ce,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ce+"x"+Le+")."),Ae}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),b;return b}function g(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,x,V,J,ge=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce=x;if(x===i.RED&&(V===i.FLOAT&&(ce=i.R32F),V===i.HALF_FLOAT&&(ce=i.R16F),V===i.UNSIGNED_BYTE&&(ce=i.R8)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.R8UI),V===i.UNSIGNED_SHORT&&(ce=i.R16UI),V===i.UNSIGNED_INT&&(ce=i.R32UI),V===i.BYTE&&(ce=i.R8I),V===i.SHORT&&(ce=i.R16I),V===i.INT&&(ce=i.R32I)),x===i.RG&&(V===i.FLOAT&&(ce=i.RG32F),V===i.HALF_FLOAT&&(ce=i.RG16F),V===i.UNSIGNED_BYTE&&(ce=i.RG8)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RG8UI),V===i.UNSIGNED_SHORT&&(ce=i.RG16UI),V===i.UNSIGNED_INT&&(ce=i.RG32UI),V===i.BYTE&&(ce=i.RG8I),V===i.SHORT&&(ce=i.RG16I),V===i.INT&&(ce=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),V===i.UNSIGNED_INT&&(ce=i.RGB32UI),V===i.BYTE&&(ce=i.RGB8I),V===i.SHORT&&(ce=i.RGB16I),V===i.INT&&(ce=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),V===i.UNSIGNED_INT&&(ce=i.RGBA32UI),V===i.BYTE&&(ce=i.RGBA8I),V===i.SHORT&&(ce=i.RGBA16I),V===i.INT&&(ce=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),x===i.RGBA){let Le=ge?Vs:at.getTransfer(J);V===i.FLOAT&&(ce=i.RGBA32F),V===i.HALF_FLOAT&&(ce=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ce=Le===ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(b,x){let V;return b?x===null||x===ui||x===gs?V=i.DEPTH24_STENCIL8:x===Tn?V=i.DEPTH32F_STENCIL8:x===ps&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===gs?V=i.DEPTH_COMPONENT24:x===Tn?V=i.DEPTH_COMPONENT32F:x===ps&&(V=i.DEPTH_COMPONENT16),V}function R(b,x){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==$t&&b.minFilter!==Zt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function T(b){let x=b.target;x.removeEventListener("dispose",T),B(x),x.isVideoTexture&&h.delete(x)}function D(b){let x=b.target;x.removeEventListener("dispose",D),M(x)}function B(b){let x=n.get(b);if(x.__webglInit===void 0)return;let V=b.source,J=m.get(V);if(J){let ge=J[x.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&v(b),Object.keys(J).length===0&&m.delete(V)}n.remove(b)}function v(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let V=b.source,J=m.get(V);delete J[x.__cacheKey],o.memory.textures--}function M(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ge=0;ge<x.__webglFramebuffer[J].length;ge++)i.deleteFramebuffer(x.__webglFramebuffer[J][ge]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=b.textures;for(let J=0,ge=V.length;J<ge;J++){let ce=n.get(V[J]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(b)}let I=0;function O(){I=0}function W(){let b=I;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function C(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function F(b,x){let V=n.get(b);if(b.isVideoTexture&&q(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&V.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,b,x);return}}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function U(b,x){let V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){Q(V,b,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function X(b,x){let V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){Q(V,b,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function z(b,x){let V=n.get(b);if(b.version>0&&V.__version!==b.version){H(V,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let re={[ri]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},ne={[$t]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},fe={[_h]:i.NEVER,[Sh]:i.ALWAYS,[xh]:i.LESS,[Lc]:i.LEQUAL,[yh]:i.EQUAL,[Eh]:i.GEQUAL,[vh]:i.GREATER,[Mh]:i.NOTEQUAL};function _e(b,x){if(x.type===Tn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Zt||x.magFilter===zo||x.magFilter===yr||x.magFilter===hi||x.minFilter===Zt||x.minFilter===zo||x.minFilter===yr||x.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,re[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,re[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,re[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ne[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ne[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==yr&&x.minFilter!==hi||x.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Te(b,x){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",T));let J=x.source,ge=m.get(J);ge===void 0&&(ge={},m.set(J,ge));let ce=C(x);if(ce!==b.__cacheKey){ge[ce]===void 0&&(ge[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ge[ce].usedTimes++;let Le=ge[b.__cacheKey];Le!==void 0&&(ge[b.__cacheKey].usedTimes--,Le.usedTimes===0&&v(x)),b.__cacheKey=ce,b.__webglTexture=ge[ce].texture}return V}function Be(b,x,V){return Math.floor(Math.floor(b/V)/x)}function Pe(b,x,V,J){let ce=b.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,J,x.data);else{ce.sort((Ee,De)=>Ee.start-De.start);let Le=0;for(let Ee=1;Ee<ce.length;Ee++){let De=ce[Le],K=ce[Ee],j=De.start+De.count,ue=Be(K.start,x.width,4),Se=Be(De.start,x.width,4);K.start<=j+1&&ue===Se&&Be(K.start+K.count-1,x.width,4)===ue?De.count=Math.max(De.count,K.start+K.count-De.start):(++Le,ce[Le]=K)}ce.length=Le+1;let Ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ee=0,De=ce.length;Ee<De;Ee++){let K=ce[Ee],j=Math.floor(K.start/4),ue=Math.ceil(K.count/4),Se=j%x.width,N=Math.floor(j/x.width),ve=ue,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Se,N,ve,we,V,J,x.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function Q(b,x,V){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let ge=Te(b,x),ce=x.source;t.bindTexture(J,b.__webglTexture,i.TEXTURE0+V);let Le=n.get(ce);if(ce.version!==Le.__version||ge===!0){t.activeTexture(i.TEXTURE0+V);let Ae=at.getPrimaries(at.workingColorSpace),Ge=x.colorSpace===qn?null:at.getPrimaries(x.colorSpace),Oe=x.colorSpace===qn||Ae===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ee=u(x.image,!1,s.maxTextureSize);Ee=me(x,Ee);let De=r.convert(x.format,x.colorSpace),K=r.convert(x.type),j=E(x.internalFormat,De,K,x.colorSpace,x.isVideoTexture);_e(J,x);let ue,Se=x.mipmaps,N=x.isVideoTexture!==!0,ve=Le.__version===void 0||ge===!0,we=ce.dataReady,Ue=R(x,Ee);if(x.isDepthTexture)j=y(x.format===_s,x.type),ve&&(N?t.texStorage2D(i.TEXTURE_2D,1,j,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,j,Ee.width,Ee.height,0,De,K,null));else if(x.isDataTexture)if(Se.length>0){N&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,j,Se[0].width,Se[0].height);for(let Me=0,xe=Se.length;Me<xe;Me++)ue=Se[Me],N?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,De,K,ue.data):t.texImage2D(i.TEXTURE_2D,Me,j,ue.width,ue.height,0,De,K,ue.data);x.generateMipmaps=!1}else N?(ve&&t.texStorage2D(i.TEXTURE_2D,Ue,j,Ee.width,Ee.height),we&&Pe(x,Ee,De,K)):t.texImage2D(i.TEXTURE_2D,0,j,Ee.width,Ee.height,0,De,K,Ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,j,Se[0].width,Se[0].height,Ee.depth);for(let Me=0,xe=Se.length;Me<xe;Me++)if(ue=Se[Me],x.format!==Pt)if(De!==null)if(N){if(we)if(x.layerUpdates.size>0){let ee=zc(ue.width,ue.height,x.format,x.type);for(let ye of x.layerUpdates){let Ie=ue.data.subarray(ye*ee/ue.data.BYTES_PER_ELEMENT,(ye+1)*ee/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ye,ue.width,ue.height,1,De,Ie)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,Ee.depth,De,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,j,ue.width,ue.height,Ee.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,Ee.depth,De,K,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,j,ue.width,ue.height,Ee.depth,0,De,K,ue.data)}else{N&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,j,Se[0].width,Se[0].height);for(let Me=0,xe=Se.length;Me<xe;Me++)ue=Se[Me],x.format!==Pt?De!==null?N?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,j,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,De,K,ue.data):t.texImage2D(i.TEXTURE_2D,Me,j,ue.width,ue.height,0,De,K,ue.data)}else if(x.isDataArrayTexture)if(N){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,j,Ee.width,Ee.height,Ee.depth),we)if(x.layerUpdates.size>0){let Me=zc(Ee.width,Ee.height,x.format,x.type);for(let xe of x.layerUpdates){let ee=Ee.data.subarray(xe*Me/Ee.data.BYTES_PER_ELEMENT,(xe+1)*Me/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ee.width,Ee.height,1,De,K,ee)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,De,K,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,Ee.width,Ee.height,Ee.depth,0,De,K,Ee.data);else if(x.isData3DTexture)N?(ve&&t.texStorage3D(i.TEXTURE_3D,Ue,j,Ee.width,Ee.height,Ee.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,De,K,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,j,Ee.width,Ee.height,Ee.depth,0,De,K,Ee.data);else if(x.isFramebufferTexture){if(ve)if(N)t.texStorage2D(i.TEXTURE_2D,Ue,j,Ee.width,Ee.height);else{let Me=Ee.width,xe=Ee.height;for(let ee=0;ee<Ue;ee++)t.texImage2D(i.TEXTURE_2D,ee,j,Me,xe,0,De,K,null),Me>>=1,xe>>=1}}else if(Se.length>0){if(N&&ve){let Me=de(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ue,j,Me.width,Me.height)}for(let Me=0,xe=Se.length;Me<xe;Me++)ue=Se[Me],N?we&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,De,K,ue):t.texImage2D(i.TEXTURE_2D,Me,j,De,K,ue);x.generateMipmaps=!1}else if(N){if(ve){let Me=de(Ee);t.texStorage2D(i.TEXTURE_2D,Ue,j,Me.width,Me.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,K,Ee)}else t.texImage2D(i.TEXTURE_2D,0,j,De,K,Ee);g(x)&&f(J),Le.__version=ce.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function H(b,x,V){if(x.image.length!==6)return;let J=Te(b,x),ge=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+V);let ce=n.get(ge);if(ge.version!==ce.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Le=at.getPrimaries(at.workingColorSpace),Ae=x.colorSpace===qn?null:at.getPrimaries(x.colorSpace),Ge=x.colorSpace===qn||Le===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Oe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ee=x.image[0]&&x.image[0].isDataTexture,De=[];for(let xe=0;xe<6;xe++)!Oe&&!Ee?De[xe]=u(x.image[xe],!0,s.maxCubemapSize):De[xe]=Ee?x.image[xe].image:x.image[xe],De[xe]=me(x,De[xe]);let K=De[0],j=r.convert(x.format,x.colorSpace),ue=r.convert(x.type),Se=E(x.internalFormat,j,ue,x.colorSpace),N=x.isVideoTexture!==!0,ve=ce.__version===void 0||J===!0,we=ge.dataReady,Ue=R(x,K);_e(i.TEXTURE_CUBE_MAP,x);let Me;if(Oe){N&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Se,K.width,K.height);for(let xe=0;xe<6;xe++){Me=De[xe].mipmaps;for(let ee=0;ee<Me.length;ee++){let ye=Me[ee];x.format!==Pt?j!==null?N?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee,0,0,ye.width,ye.height,j,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee,Se,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee,0,0,ye.width,ye.height,j,ue,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee,Se,ye.width,ye.height,0,j,ue,ye.data)}}}else{if(Me=x.mipmaps,N&&ve){Me.length>0&&Ue++;let xe=de(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Se,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){N?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,De[xe].width,De[xe].height,j,ue,De[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Se,De[xe].width,De[xe].height,0,j,ue,De[xe].data);for(let ee=0;ee<Me.length;ee++){let Ie=Me[ee].image[xe].image;N?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee+1,0,0,Ie.width,Ie.height,j,ue,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee+1,Se,Ie.width,Ie.height,0,j,ue,Ie.data)}}else{N?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,j,ue,De[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Se,j,ue,De[xe]);for(let ee=0;ee<Me.length;ee++){let ye=Me[ee];N?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee+1,0,0,j,ue,ye.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ee+1,Se,j,ue,ye.image[xe])}}}g(x)&&f(i.TEXTURE_CUBE_MAP),ce.__version=ge.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function k(b,x,V,J,ge,ce){let Le=r.convert(V.format,V.colorSpace),Ae=r.convert(V.type),Ge=E(V.internalFormat,Le,Ae,V.colorSpace),Oe=n.get(x),Ee=n.get(V);if(Ee.__renderTarget=x,!Oe.__hasExternalTextures){let De=Math.max(1,x.width>>ce),K=Math.max(1,x.height>>ce);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ce,Ge,De,K,x.depth,0,Le,Ae,null):t.texImage2D(ge,ce,Ge,De,K,0,Le,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),G(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ge,Ee.__webglTexture,0,A(x)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ge,Ee.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(b,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let J=x.depthTexture,ge=J&&J.isDepthTexture?J.type:null,ce=y(x.stencilBuffer,ge),Le=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=A(x);G(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ce,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ce,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ce,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,b)}else{let J=x.textures;for(let ge=0;ge<J.length;ge++){let ce=J[ge],Le=r.convert(ce.format,ce.colorSpace),Ae=r.convert(ce.type),Ge=E(ce.internalFormat,Le,Ae,ce.colorSpace),Oe=A(x);V&&G(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ge,x.width,x.height):G(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),F(x.depthTexture,0);let ge=J.__webglTexture,ce=A(x);if(x.depthTexture.format===ns)G(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(x.depthTexture.format===_s)G(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function be(b){let x=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let J=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let ge=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",ge)};J.addEventListener("dispose",ge),x.__depthDisposeCallback=ge}x.__boundDepthTexture=J}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=b.texture.mipmaps;J&&J.length>0?ie(x.__webglFramebuffer[0],b):ie(x.__webglFramebuffer,b)}else if(V){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),se(x.__webglDepthbuffer[J],b,!1);else{let ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ce)}}else{let J=b.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),se(x.__webglDepthbuffer,b,!1);else{let ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(b,x,V){let J=n.get(b);x!==void 0&&k(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&be(b)}function L(b){let x=b.texture,V=n.get(b),J=n.get(x);b.addEventListener("dispose",D);let ge=b.textures,ce=b.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,o.memory.textures++),ce){V.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[Ae]=[];for(let Ge=0;Ge<x.mipmaps.length;Ge++)V.__webglFramebuffer[Ae][Ge]=i.createFramebuffer()}else V.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ae=0;Ae<x.mipmaps.length;Ae++)V.__webglFramebuffer[Ae]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Le)for(let Ae=0,Ge=ge.length;Ae<Ge;Ae++){let Oe=n.get(ge[Ae]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&G(b)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ge.length;Ae++){let Ge=ge[Ae];V.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Ae]);let Oe=r.convert(Ge.format,Ge.colorSpace),Ee=r.convert(Ge.type),De=E(Ge.internalFormat,Oe,Ee,Ge.colorSpace,b.isXRRenderTarget===!0),K=A(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,De,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,V.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),_e(i.TEXTURE_CUBE_MAP,x);for(let Ae=0;Ae<6;Ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ge=0;Ge<x.mipmaps.length;Ge++)k(V.__webglFramebuffer[Ae][Ge],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge);else k(V.__webglFramebuffer[Ae],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Ae=0,Ge=ge.length;Ae<Ge;Ae++){let Oe=ge[Ae],Ee=n.get(Oe),De=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(De=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,Ee.__webglTexture),_e(De,Oe),k(V.__webglFramebuffer,b,Oe,i.COLOR_ATTACHMENT0+Ae,De,0),g(Oe)&&f(De)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Ae=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,J.__webglTexture),_e(Ae,x),x.mipmaps&&x.mipmaps.length>0)for(let Ge=0;Ge<x.mipmaps.length;Ge++)k(V.__webglFramebuffer[Ge],b,x,i.COLOR_ATTACHMENT0,Ae,Ge);else k(V.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Ae,0);g(x)&&f(Ae),t.unbindTexture()}b.depthBuffer&&be(b)}function pe(b){let x=b.textures;for(let V=0,J=x.length;V<J;V++){let ge=x[V];if(g(ge)){let ce=S(b),Le=n.get(ge).__webglTexture;t.bindTexture(ce,Le),f(ce),t.unbindTexture()}}}let he=[],ae=[];function te(b){if(b.samples>0){if(G(b)===!1){let x=b.textures,V=b.width,J=b.height,ge=i.COLOR_BUFFER_BIT,ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(b),Ae=x.length>1;if(Ae)for(let Oe=0;Oe<x.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ge=b.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Oe=0;Oe<x.length;Oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let Ee=n.get(x[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,ge,i.NEAREST),c===!0&&(he.length=0,ae.length=0,he.push(i.COLOR_ATTACHMENT0+Oe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(he.push(ce),ae.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Oe=0;Oe<x.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let Ee=n.get(x[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function A(b){return Math.min(s.maxSamples,b.samples)}function G(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function q(b){let x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function me(b,x){let V=b.colorSpace,J=b.format,ge=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||V!==Ei&&V!==qn&&(at.getTransfer(V)===ut?(J!==Pt||ge!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function de(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=ze,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=k,this.useMultisampledRTT=G}function Tg(i,e){function t(n,s=qn){let r,o=at.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===ms)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Pt)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Pc)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===vr||n===Mr||n===Er||n===Sr)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===jo||n===ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===jo)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===da||n===fa||n===pa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ta)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===ya||n===va||n===Ma)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,m=null,p=null,_=null,u=typeof XRWebGLBinding<"u",g=new jc,f={},S=t.getContextAttributes(),E=null,y=null,R=[],T=[],D=new Re,B=null,v=new Ft;v.viewport=new ht;let M=new Ft;M.viewport=new ht;let I=[v,M],O=new Ro,W=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let H=R[Q];return H===void 0&&(H=new cs,R[Q]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Q){let H=R[Q];return H===void 0&&(H=new cs,R[Q]=H),H.getGripSpace()},this.getHand=function(Q){let H=R[Q];return H===void 0&&(H=new cs,R[Q]=H),H.getHandSpace()};function F(Q){let H=T.indexOf(Q.inputSource);if(H===-1)return;let k=R[H];k!==void 0&&(k.update(Q.inputSource,Q.frame,l||o),k.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let Q=0;Q<R.length;Q++){let H=T[Q];H!==null&&(T[Q]=null,R[Q].disconnect(H))}W=null,C=null,g.reset();for(let Q in f)delete f[Q];e.setRenderTarget(E),p=null,m=null,d=null,s=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d===null&&u&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(D),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,se=null,ie=null;S.depth&&(ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=S.stencil?_s:ns,se=S.stencil?gs:ui);let be={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(be),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Rn(m.textureWidth,m.textureHeight,{format:Pt,type:wn,depthTexture:new Qs(m.textureWidth,m.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let k={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Pt,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Q){for(let H=0;H<Q.removed.length;H++){let k=Q.removed[H],se=T.indexOf(k);se>=0&&(T[se]=null,R[se].disconnect(k))}for(let H=0;H<Q.added.length;H++){let k=Q.added[H],se=T.indexOf(k);if(se===-1){for(let be=0;be<R.length;be++)if(be>=T.length){T.push(k),se=be;break}else if(T[be]===null){T[be]=k,se=be;break}if(se===-1)break}let ie=R[se];ie&&ie.connect(k)}}let z=new P,re=new P;function ne(Q,H,k){z.setFromMatrixPosition(H.matrixWorld),re.setFromMatrixPosition(k.matrixWorld);let se=z.distanceTo(re),ie=H.projectionMatrix.elements,be=k.projectionMatrix.elements,ze=ie[14]/(ie[10]-1),L=ie[14]/(ie[10]+1),pe=(ie[9]+1)/ie[5],he=(ie[9]-1)/ie[5],ae=(ie[8]-1)/ie[0],te=(be[8]+1)/be[0],A=ze*ae,G=ze*te,q=se/(-ae+te),me=q*-ae;if(H.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(me),Q.translateZ(q),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ie[10]===-1)Q.projectionMatrix.copy(H.projectionMatrix),Q.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let de=ze+q,b=L+q,x=A-me,V=G+(se-me),J=pe*L/b*de,ge=he*L/b*de;Q.projectionMatrix.makePerspective(x,V,J,ge,de,b),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function fe(Q,H){H===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(H.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let H=Q.near,k=Q.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(k=g.depthFar)),O.near=M.near=v.near=H,O.far=M.far=v.far=k,(W!==O.near||C!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,C=O.far),O.layers.mask=Q.layers.mask|6,v.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let se=Q.parent,ie=O.cameras;fe(O,se);for(let be=0;be<ie.length;be++)fe(ie[be],se);ie.length===2?ne(O,v,M):O.projectionMatrix.copy(v.projectionMatrix),_e(Q,O,se)};function _e(Q,H,k){k===null?Q.matrix.copy(H.matrixWorld):(Q.matrix.copy(k.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(H.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(H.projectionMatrix),Q.projectionMatrixInverse.copy(H.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=is*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(Q){c=Q,m!==null&&(m.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Q){return f[Q]};let Te=null;function Be(Q,H){if(h=H.getViewerPose(l||o),_=H,h!==null){let k=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let se=!1;k.length!==O.cameras.length&&(O.cameras.length=0,se=!0);for(let L=0;L<k.length;L++){let pe=k[L],he=null;if(p!==null)he=p.getViewport(pe);else{let te=d.getViewSubImage(m,pe);he=te.viewport,L===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ae=I[L];ae===void 0&&(ae=new Ft,ae.layers.enable(L),ae.viewport=new ht,I[L]=ae),ae.matrix.fromArray(pe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(pe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(he.x,he.y,he.width,he.height),L===0&&(O.matrix.copy(ae.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),se===!0&&O.cameras.push(ae)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){d=n.getBinding();let L=d.getDepthInformation(k[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(ie&&ie.includes("camera-access")&&u){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<k.length;L++){let pe=k[L].camera;if(pe){let he=f[pe];he||(he=new js,f[pe]=he);let ae=d.getCameraImage(pe);he.sourceTexture=ae}}}}for(let k=0;k<R.length;k++){let se=T[k],ie=R[k];se!==null&&ie!==void 0&&ie.update(se,H,l||o)}Te&&Te(Q,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),_=null}let Pe=new nu;Pe.setAnimationLoop(Be),this.setAnimationLoop=function(Q){Te=Q},this.dispose=function(){}}},Ni=new Kt,Cg=new ot;function Ig(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Fc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),u(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,S,E):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Bt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Bt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),E=S.envMap,y=S.envMapRotation;E&&(g.envMap.value=E,Ni.copy(y),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Ni)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=E*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function u(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){let y=E.program;n.uniformBlockBinding(S,y)}function l(S,E){let y=s[S.id];y===void 0&&(_(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(S,R);let T=e.render.frame;r[S.id]!==T&&(m(S),r[S.id]=T)}function h(S){let E=d();S.__bindingPointIndex=E;let y=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(S){let E=s[S.id],y=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,D=y.length;T<D;T++){let B=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,M=B.length;v<M;v++){let I=B[v];if(p(I,T,v,R)===!0){let O=I.__offset,W=Array.isArray(I.value)?I.value:[I.value],C=0;for(let F=0;F<W.length;F++){let U=W[F],X=u(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,O+C,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,E,y,R){let T=S.value,D=E+"_"+y;if(R[D]===void 0)return typeof T=="number"||typeof T=="boolean"?R[D]=T:R[D]=T.clone(),!0;{let B=R[D];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return R[D]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function _(S){let E=S.uniforms,y=0,R=16;for(let D=0,B=E.length;D<B;D++){let v=Array.isArray(E[D])?E[D]:[E[D]];for(let M=0,I=v.length;M<I;M++){let O=v[M],W=Array.isArray(O.value)?O.value:[O.value];for(let C=0,F=W.length;C<F;C++){let U=W[C],X=u(U),z=y%R,re=z%X.boundary,ne=z+re;y+=re,ne!==0&&R-ne<X.storage&&(y+=R-ne),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=X.storage}}}let T=y%R;return T>0&&(y+=R-T),S.__size=y,S.__cache={},this}function u(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function g(S){let E=S.target;E.removeEventListener("dispose",g);let y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Aa=class{constructor(e={}){let{canvas:t=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),u=new Int32Array(4),g=null,f=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Et;let T=0,D=0,B=null,v=-1,M=null,I=new ht,O=new ht,W=null,C=new Je(0),F=0,U=t.width,X=t.height,z=1,re=null,ne=null,fe=new ht(0,0,U,X),_e=new ht(0,0,U,X),Te=!1,Be=new ls,Pe=!1,Q=!1,H=new ot,k=new P,se=new ht,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function ze(){return B===null?z:1}let L=n;function pe(w,Y){return t.getContext(w,Y)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let Y="webgl2";if(L=pe(Y,w),L===null)throw pe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let he,ae,te,A,G,q,me,de,b,x,V,J,ge,ce,Le,Ae,Ge,Oe,Ee,De,K,j,ue,Se;function N(){he=new Zm(L),he.init(),j=new Tg(L,he),ae=new km(L,he,e,j),te=new bg(L,he),ae.reversedDepthBuffer&&m&&te.buffers.depth.setReversed(!0),A=new Qm(L),G=new ug,q=new wg(L,he,te,G,ae,j,A),me=new Wm(y),de=new $m(y),b=new sf(L),ue=new zm(L,b),x=new Jm(L,b,A,ue),V=new e0(L,x,b,A),Ee=new jm(L,ae,q),Ae=new Vm(G),J=new hg(y,me,de,he,ae,ue,Ae),ge=new Ig(y,G),ce=new fg,Le=new yg(he),Oe=new Hm(y,me,de,te,V,p,c),Ge=new Eg(y,V,ae),Se=new Pg(L,A,ae,te),De=new Gm(L,he,A),K=new Km(L,he,A),A.programs=J.programs,y.capabilities=ae,y.extensions=he,y.properties=G,y.renderLists=ce,y.shadowMap=Ge,y.state=te,y.info=A}N();let ve=new el(y,L);this.xr=ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(U,X,!1))},this.getSize=function(w){return w.set(U,X)},this.setSize=function(w,Y,oe=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,X=Y,t.width=Math.floor(w*z),t.height=Math.floor(Y*z),oe===!0&&(t.style.width=w+"px",t.style.height=Y+"px"),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(U*z,X*z).floor()},this.setDrawingBufferSize=function(w,Y,oe){U=w,X=Y,z=oe,t.width=Math.floor(w*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,w,Y)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,Y,oe,le){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,Y,oe,le),te.viewport(I.copy(fe).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(_e)},this.setScissor=function(w,Y,oe,le){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,Y,oe,le),te.scissor(O.copy(_e).multiplyScalar(z).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(w){te.setScissorTest(Te=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,oe=!0){let le=0;if(w){let Z=!1;if(B!==null){let Ce=B.texture.format;Z=Ce===Yo||Ce===qo||Ce===Xo}if(Z){let Ce=B.texture.type,He=Ce===wn||Ce===ui||Ce===ps||Ce===gs||Ce===ko||Ce===Vo,We=Oe.getClearColor(),Ve=Oe.getClearAlpha(),Ze=We.r,Ke=We.g,qe=We.b;He?(_[0]=Ze,_[1]=Ke,_[2]=qe,_[3]=Ve,L.clearBufferuiv(L.COLOR,0,_)):(u[0]=Ze,u[1]=Ke,u[2]=qe,u[3]=Ve,L.clearBufferiv(L.COLOR,0,u))}else le|=L.COLOR_BUFFER_BIT}Y&&(le|=L.DEPTH_BUFFER_BIT),oe&&(le|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Oe.dispose(),ce.dispose(),Le.dispose(),G.dispose(),me.dispose(),de.dispose(),V.dispose(),ue.dispose(),Se.dispose(),J.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",It),ve.removeEventListener("sessionend",_n),ln.stop()};function we(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=A.autoReset,Y=Ge.enabled,oe=Ge.autoUpdate,le=Ge.needsUpdate,Z=Ge.type;N(),A.autoReset=w,Ge.enabled=Y,Ge.autoUpdate=oe,Ge.needsUpdate=le,Ge.type=Z}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){let Y=w.target;Y.removeEventListener("dispose",xe),ee(Y)}function ee(w){ye(w),G.remove(w)}function ye(w){let Y=G.get(w).programs;Y!==void 0&&(Y.forEach(function(oe){J.releaseProgram(oe)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,oe,le,Z,Ce){Y===null&&(Y=ie);let He=Z.isMesh&&Z.matrixWorld.determinant()<0,We=Cu(w,Y,oe,le,Z);te.setMaterial(le,He);let Ve=oe.index,Ze=1;if(le.wireframe===!0){if(Ve=x.getWireframeAttribute(oe),Ve===void 0)return;Ze=2}let Ke=oe.drawRange,qe=oe.attributes.position,st=Ke.start*Ze,dt=(Ke.start+Ke.count)*Ze;Ce!==null&&(st=Math.max(st,Ce.start*Ze),dt=Math.min(dt,(Ce.start+Ce.count)*Ze)),Ve!==null?(st=Math.max(st,0),dt=Math.min(dt,Ve.count)):qe!=null&&(st=Math.max(st,0),dt=Math.min(dt,qe.count));let At=dt-st;if(At<0||At===1/0)return;ue.setup(Z,le,We,oe,Ve);let gt,ft=De;if(Ve!==null&&(gt=b.get(Ve),ft=K,ft.setIndex(gt)),Z.isMesh)le.wireframe===!0?(te.setLineWidth(le.wireframeLinewidth*ze()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(Z.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),te.setLineWidth(Ye*ze()),Z.isLineSegments?ft.setMode(L.LINES):Z.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else Z.isPoints?ft.setMode(L.POINTS):Z.isSprite&&ft.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ft.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ye=Z._multiDrawStarts,vt=Z._multiDrawCounts,lt=Z._multiDrawCount,en=Ve?b.get(Ve).bytesPerElement:1,zi=G.get(le).currentProgram.getUniforms();for(let tn=0;tn<lt;tn++)zi.setValue(L,"_gl_DrawID",tn),ft.render(Ye[tn]/en,vt[tn])}else if(Z.isInstancedMesh)ft.renderInstances(st,At,Z.count);else if(oe.isInstancedBufferGeometry){let Ye=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,vt=Math.min(oe.instanceCount,Ye);ft.renderInstances(st,At,vt)}else ft.render(st,At)};function Ie(w,Y,oe){w.transparent===!0&&w.side===nt&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,Ut(w,Y,oe),w.side=Hn,w.needsUpdate=!0,Ut(w,Y,oe),w.side=nt):Ut(w,Y,oe)}this.compile=function(w,Y,oe=null){oe===null&&(oe=w),f=Le.get(oe),f.init(Y),E.push(f),oe.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),w!==oe&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights();let le=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let We=Ce[He];Ie(We,oe,Z),le.add(We)}else Ie(Ce,oe,Z),le.add(Ce)}),f=E.pop(),le},this.compileAsync=function(w,Y,oe=null){let le=this.compile(w,Y,oe);return new Promise(Z=>{function Ce(){if(le.forEach(function(He){G.get(He).currentProgram.isReady()&&le.delete(He)}),le.size===0){Z(w);return}setTimeout(Ce,10)}he.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ke=null;function et(w){ke&&ke(w)}function It(){ln.stop()}function _n(){ln.start()}let ln=new nu;ln.setAnimationLoop(et),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(w){ke=w,ve.setAnimationLoop(w),w===null?ln.stop():ln.start()},ve.addEventListener("sessionstart",It),ve.addEventListener("sessionend",_n),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Y),Y=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,Y,B),f=Le.get(w,E.length),f.init(Y),E.push(f),H.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Be.setFromProjectionMatrix(H,Mn,Y.reversedDepth),Q=this.localClippingEnabled,Pe=Ae.init(this.clippingPlanes,Q),g=ce.get(w,S.length),g.init(),S.push(g),ve.enabled===!0&&ve.isPresenting===!0){let Ce=y.xr.getDepthSensingMesh();Ce!==null&&Hi(Ce,Y,-1/0,y.sortObjects)}Hi(w,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(re,ne),be=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,be&&Oe.addToRenderList(g,w),this.info.render.frame++,Pe===!0&&Ae.beginShadows();let oe=f.state.shadowsArray;Ge.render(oe,w,Y),Pe===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,Z=g.transmissive;if(f.setupLights(),Y.isArrayCamera){let Ce=Y.cameras;if(Z.length>0)for(let He=0,We=Ce.length;He<We;He++){let Ve=Ce[He];Jn(le,Z,w,Ve)}be&&Oe.render(w);for(let He=0,We=Ce.length;He<We;He++){let Ve=Ce[He];wr(g,w,Ve,Ve.viewport)}}else Z.length>0&&Jn(le,Z,w,Y),be&&Oe.render(w),wr(g,w,Y);B!==null&&D===0&&(q.updateMultisampleRenderTarget(B),q.updateRenderTargetMipmap(B)),w.isScene===!0&&w.onAfterRender(y,w,Y),ue.resetDefaultState(),v=-1,M=null,E.pop(),E.length>0?(f=E[E.length-1],Pe===!0&&Ae.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Hi(w,Y,oe,le){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Be.intersectsSprite(w)){le&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(H);let He=V.update(w),We=w.material;We.visible&&g.push(w,He,We,oe,se.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Be.intersectsObject(w))){let He=V.update(w),We=w.material;if(le&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),se.copy(w.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),se.copy(He.boundingSphere.center)),se.applyMatrix4(w.matrixWorld).applyMatrix4(H)),Array.isArray(We)){let Ve=He.groups;for(let Ze=0,Ke=Ve.length;Ze<Ke;Ze++){let qe=Ve[Ze],st=We[qe.materialIndex];st&&st.visible&&g.push(w,He,st,oe,se.z,qe)}}else We.visible&&g.push(w,He,We,oe,se.z,null)}}let Ce=w.children;for(let He=0,We=Ce.length;He<We;He++)Hi(Ce[He],Y,oe,le)}function wr(w,Y,oe,le){let Z=w.opaque,Ce=w.transmissive,He=w.transparent;f.setupLightsView(oe),Pe===!0&&Ae.setGlobalState(y.clippingPlanes,oe),le&&te.viewport(I.copy(le)),Z.length>0&&qt(Z,Y,oe),Ce.length>0&&qt(Ce,Y,oe),He.length>0&&qt(He,Y,oe),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Jn(w,Y,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new Rn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?ms:wn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Ce=f.state.transmissionRenderTarget[le.id],He=le.viewport||I;Ce.setSize(He.z*y.transmissionResolutionScale,He.w*y.transmissionResolutionScale);let We=y.getRenderTarget(),Ve=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(Ce),y.getClearColor(C),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),be&&Oe.render(oe);let Ke=y.toneMapping;y.toneMapping=Xn;let qe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),Pe===!0&&Ae.setGlobalState(y.clippingPlanes,le),qt(w,oe,le),q.updateMultisampleRenderTarget(Ce),q.updateRenderTargetMipmap(Ce),he.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let dt=0,At=Y.length;dt<At;dt++){let gt=Y[dt],ft=gt.object,Ye=gt.geometry,vt=gt.material,lt=gt.group;if(vt.side===nt&&ft.layers.test(le.layers)){let en=vt.side;vt.side=Bt,vt.needsUpdate=!0,Tr(ft,oe,le,Ye,vt,lt),vt.side=en,vt.needsUpdate=!0,st=!0}}st===!0&&(q.updateMultisampleRenderTarget(Ce),q.updateRenderTargetMipmap(Ce))}y.setRenderTarget(We,Ve,Ze),y.setClearColor(C,F),qe!==void 0&&(le.viewport=qe),y.toneMapping=Ke}function qt(w,Y,oe){let le=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ce=w.length;Z<Ce;Z++){let He=w[Z],We=He.object,Ve=He.geometry,Ze=He.group,Ke=He.material;Ke.allowOverride===!0&&le!==null&&(Ke=le),We.layers.test(oe.layers)&&Tr(We,Y,oe,Ve,Ke,Ze)}}function Tr(w,Y,oe,le,Z,Ce){w.onBeforeRender(y,Y,oe,le,Z,Ce),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(y,Y,oe,le,w,Ce),Z.transparent===!0&&Z.side===nt&&Z.forceSinglePass===!1?(Z.side=Bt,Z.needsUpdate=!0,y.renderBufferDirect(oe,Y,le,Z,w,Ce),Z.side=Hn,Z.needsUpdate=!0,y.renderBufferDirect(oe,Y,le,Z,w,Ce),Z.side=nt):y.renderBufferDirect(oe,Y,le,Z,w,Ce),w.onAfterRender(y,Y,oe,le,Z,Ce)}function Ut(w,Y,oe){Y.isScene!==!0&&(Y=ie);let le=G.get(w),Z=f.state.lights,Ce=f.state.shadowsArray,He=Z.state.version,We=J.getParameters(w,Z.state,Ce,Y,oe),Ve=J.getProgramCacheKey(We),Ze=le.programs;le.environment=w.isMeshStandardMaterial?Y.environment:null,le.fog=Y.fog,le.envMap=(w.isMeshStandardMaterial?de:me).get(w.envMap||le.environment),le.envMapRotation=le.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",xe),Ze=new Map,le.programs=Ze);let Ke=Ze.get(Ve);if(Ke!==void 0){if(le.currentProgram===Ke&&le.lightsStateVersion===He)return Ar(w,We),Ke}else We.uniforms=J.getUniforms(w),w.onBeforeCompile(We,y),Ke=J.acquireProgram(We,Ve),Ze.set(Ve,Ke),le.uniforms=We.uniforms;let qe=le.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=Ae.uniform),Ar(w,We),le.needsLights=Pu(w),le.lightsStateVersion=He,le.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),le.currentProgram=Ke,le.uniformsList=null,Ke}function Rt(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=vs.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function Ar(w,Y){let oe=G.get(w);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Cu(w,Y,oe,le,Z){Y.isScene!==!0&&(Y=ie),q.resetTextureUnits();let Ce=Y.fog,He=le.isMeshStandardMaterial?Y.environment:null,We=B===null?y.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ei,Ve=(le.isMeshStandardMaterial?de:me).get(le.envMap||He),Ze=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ke=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!oe.morphAttributes.position,st=!!oe.morphAttributes.normal,dt=!!oe.morphAttributes.color,At=Xn;le.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(At=y.toneMapping);let gt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ft=gt!==void 0?gt.length:0,Ye=G.get(le),vt=f.state.lights;if(Pe===!0&&(Q===!0||w!==M)){let Vt=w===M&&le.id===v;Ae.setState(le,w,Vt)}let lt=!1;le.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==vt.state.version||Ye.outputColorSpace!==We||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==Ve||le.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ae.numPlanes||Ye.numIntersection!==Ae.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==Ke||Ye.morphTargets!==qe||Ye.morphNormals!==st||Ye.morphColors!==dt||Ye.toneMapping!==At||Ye.morphTargetsCount!==ft)&&(lt=!0):(lt=!0,Ye.__version=le.version);let en=Ye.currentProgram;lt===!0&&(en=Ut(le,Y,Z));let zi=!1,tn=!1,Rs=!1,Mt=en.getUniforms(),hn=Ye.uniforms;if(te.useProgram(en.program)&&(zi=!0,tn=!0,Rs=!0),le.id!==v&&(v=le.id,tn=!0),zi||M!==w){te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",w.projectionMatrix),Mt.setValue(L,"viewMatrix",w.matrixWorldInverse);let Yt=Mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(L,k.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,tn=!0,Rs=!0)}if(Z.isSkinnedMesh){Mt.setOptional(L,Z,"bindMatrix"),Mt.setOptional(L,Z,"bindMatrixInverse");let Vt=Z.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Vt.boneTexture,q))}Z.isBatchedMesh&&(Mt.setOptional(L,Z,"batchingTexture"),Mt.setValue(L,"batchingTexture",Z._matricesTexture,q),Mt.setOptional(L,Z,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",Z._indirectTexture,q),Mt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",Z._colorsTexture,q));let un=oe.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ee.update(Z,oe,en),(tn||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Mt.setValue(L,"receiveShadow",Z.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(hn.envMap.value=Ve,hn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Y.environment!==null&&(hn.envMapIntensity.value=Y.environmentIntensity),tn&&(Mt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&Iu(hn,Rs),Ce&&le.fog===!0&&ge.refreshFogUniforms(hn,Ce),ge.refreshMaterialUniforms(hn,le,z,X,f.state.transmissionRenderTarget[w.id]),vs.upload(L,Rt(Ye),hn,q)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(vs.upload(L,Rt(Ye),hn,q),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Mt.setValue(L,"center",Z.center),Mt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(L,"normalMatrix",Z.normalMatrix),Mt.setValue(L,"modelMatrix",Z.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Vt=le.uniformsGroups;for(let Yt=0,Da=Vt.length;Yt<Da;Yt++){let pi=Vt[Yt];Se.update(pi,en),Se.bind(pi,en)}}return en}function Iu(w,Y){w.ambientLightColor.needsUpdate=Y,w.lightProbe.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Pu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,Y,oe){let le=G.get(w);le.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),G.get(w.texture).__webglTexture=Y,G.get(w.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let oe=G.get(w);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0};let Lu=L.createFramebuffer();this.setRenderTarget=function(w,Y=0,oe=0){B=w,T=Y,D=oe;let le=!0,Z=null,Ce=!1,He=!1;if(w){let Ve=G.get(w);if(Ve.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),le=!1;else if(Ve.__webglFramebuffer===void 0)q.setupRenderTarget(w);else if(Ve.__hasExternalTextures)q.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(Ve.__boundDepthTexture!==qe){if(qe!==null&&G.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(w)}}let Ze=w.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(He=!0);let Ke=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Z=Ke[Y][oe]:Z=Ke[Y],Ce=!0):w.samples>0&&q.useMultisampledRTT(w)===!1?Z=G.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[oe]:Z=Ke,I.copy(w.viewport),O.copy(w.scissor),W=w.scissorTest}else I.copy(fe).multiplyScalar(z).floor(),O.copy(_e).multiplyScalar(z).floor(),W=Te;if(oe!==0&&(Z=Lu),te.bindFramebuffer(L.FRAMEBUFFER,Z)&&le&&te.drawBuffers(w,Z),te.viewport(I),te.scissor(O),te.setScissorTest(W),Ce){let Ve=G.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,oe)}else if(He){let Ve=Y;for(let Ze=0;Ze<w.textures.length;Ze++){let Ke=G.get(w.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,oe,Ve)}}else if(w!==null&&oe!==0){let Ve=G.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,oe)}v=-1},this.readRenderTargetPixels=function(w,Y,oe,le,Z,Ce,He,We=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve){te.bindFramebuffer(L.FRAMEBUFFER,Ve);try{let Ze=w.textures[We],Ke=Ze.format,qe=Ze.type;if(!ae.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-le&&oe>=0&&oe<=w.height-Z&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+We),L.readPixels(Y,oe,le,Z,j.convert(Ke),j.convert(qe),Ce))}finally{let Ze=B!==null?G.get(B).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,Y,oe,le,Z,Ce,He,We=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve)if(Y>=0&&Y<=w.width-le&&oe>=0&&oe<=w.height-Z){te.bindFramebuffer(L.FRAMEBUFFER,Ve);let Ze=w.textures[We],Ke=Ze.format,qe=Ze.type;if(!ae.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,Ce.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+We),L.readPixels(Y,oe,le,Z,j.convert(Ke),j.convert(qe),0);let dt=B!==null?G.get(B).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,dt);let At=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wh(L,At,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ce),L.deleteBuffer(st),L.deleteSync(At),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,oe=0){let le=Math.pow(2,-oe),Z=Math.floor(w.image.width*le),Ce=Math.floor(w.image.height*le),He=Y!==null?Y.x:0,We=Y!==null?Y.y:0;q.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,He,We,Z,Ce),te.unbindTexture()};let Du=L.createFramebuffer(),Uu=L.createFramebuffer();this.copyTextureToTexture=function(w,Y,oe=null,le=null,Z=0,Ce=null){Ce===null&&(Z!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=Z,Z=0):Ce=0);let He,We,Ve,Ze,Ke,qe,st,dt,At,gt=w.isCompressedTexture?w.mipmaps[Ce]:w.image;if(oe!==null)He=oe.max.x-oe.min.x,We=oe.max.y-oe.min.y,Ve=oe.isBox3?oe.max.z-oe.min.z:1,Ze=oe.min.x,Ke=oe.min.y,qe=oe.isBox3?oe.min.z:0;else{let un=Math.pow(2,-Z);He=Math.floor(gt.width*un),We=Math.floor(gt.height*un),w.isDataArrayTexture?Ve=gt.depth:w.isData3DTexture?Ve=Math.floor(gt.depth*un):Ve=1,Ze=0,Ke=0,qe=0}le!==null?(st=le.x,dt=le.y,At=le.z):(st=0,dt=0,At=0);let ft=j.convert(Y.format),Ye=j.convert(Y.type),vt;Y.isData3DTexture?(q.setTexture3D(Y,0),vt=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(q.setTexture2DArray(Y,0),vt=L.TEXTURE_2D_ARRAY):(q.setTexture2D(Y,0),vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zi=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),Rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qe);let Mt=w.isDataArrayTexture||w.isData3DTexture,hn=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let un=G.get(w),Vt=G.get(Y),Yt=G.get(un.__renderTarget),Da=G.get(Vt.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,Yt.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Da.__webglFramebuffer);for(let pi=0;pi<Ve;pi++)Mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(w).__webglTexture,Z,qe+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(Y).__webglTexture,Ce,At+pi)),L.blitFramebuffer(Ze,Ke,He,We,st,dt,He,We,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||G.has(w)){let un=G.get(w),Vt=G.get(Y);te.bindFramebuffer(L.READ_FRAMEBUFFER,Du),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Uu);for(let Yt=0;Yt<Ve;Yt++)Mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,Z,qe+Yt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,Z),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,Ce,At+Yt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,Ce),Z!==0?L.blitFramebuffer(Ze,Ke,He,We,st,dt,He,We,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(vt,Ce,st,dt,At+Yt,Ze,Ke,He,We):L.copyTexSubImage2D(vt,Ce,st,dt,Ze,Ke,He,We);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(vt,Ce,st,dt,At,He,We,Ve,ft,Ye,gt.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(vt,Ce,st,dt,At,He,We,Ve,ft,gt.data):L.texSubImage3D(vt,Ce,st,dt,At,He,We,Ve,ft,Ye,gt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ce,st,dt,He,We,ft,Ye,gt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ce,st,dt,gt.width,gt.height,ft,gt.data):L.texSubImage2D(L.TEXTURE_2D,Ce,st,dt,He,We,ft,Ye,gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zi),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rs),Ce===0&&Y.generateMipmaps&&L.generateMipmap(vt),te.unbindTexture()},this.initRenderTarget=function(w){G.get(w).__webglFramebuffer===void 0&&q.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?q.setTextureCube(w,0):w.isData3DTexture?q.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?q.setTexture2DArray(w,0):q.setTexture2D(w,0),te.unbindTexture()},this.resetState=function(){T=0,D=0,B=null,te.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Ca=class extends Si{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new yt({side:Bt}),n=new yt,s=new dr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new mn(e,n,6),a=new bt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new $(e,Ss(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $(e,Ss(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new $(e,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new $(e,Ss(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let m=new $(e,Ss(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new $(e,Ss(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ss(i){return new lr({color:0,emissive:16777215,emissiveIntensity:i})}var au={window_row:"x = window_x0 + 0.533*i, y, z ; i = 0..42 without 24 and 32, counted from the tail; i < 8 lie on the tail cone and curve inwards",window_x0:-11.3732,window_y:4.7393,window_z:2.1368,window_pitch:.533,edge_light_z:4.2823,edge_light_y:.0914,edge_light_pitch:6.0933,edge_light_x0_at_belt_0:-17.0381,piano_key_x_f1035:[-15.7029,-10.9338],piano_key_first_inner_z:.4611,piano_key_width:.5401,piano_key_pitch:1.0686,centre_dash_x0_f1035:-2.8375,centre_dash_length:3.2029,centre_dash_pitch:6.1014};var cu={engine_cut_f165:{plane_z:5.796,points_used:47,camera_frame:162,pixels:{nacelle_upper_outer:[[413,485],[480,470],[585,460],[690,460],[780,471]],nacelle_upper_inner:[[417,492],[470,486],[565,488],[660,503],[745,513],[780,522]],pylon_lower_edge:[[150,490],[230,513],[375,497],[413,485]],core_cowl_upper:[[272,556],[312,544],[400,536],[480,531],[560,538],[650,556],[688,573],[490,583],[405,565]],plug_upper:[[228,608],[257,586],[290,574],[318,575],[318,598]],plug_lower:[[230,616],[262,646],[293,667],[320,672],[320,648]],core_cowl_lower:[[277,679],[320,702],[410,705],[640,752],[682,770],[650,778],[560,771],[480,757]],nacelle_lower_inner:[[420,778],[475,799],[560,818],[650,827],[735,842]],nacelle_lower_outer:[[490,813],[580,847],[690,875],[780,890]]},xy_metres:{nacelle_upper_outer:[[4.032,2.795],[4.495,2.926],[5.189,3.042],[5.85,3.095],[6.393,3.075]],nacelle_upper_inner:[[4.059,2.753],[4.426,2.822],[5.06,2.864],[5.668,2.828],[6.19,2.816],[6.401,2.784]],pylon_lower_edge:[[2.058,2.594],[2.68,2.497],[3.761,2.696],[4.032,2.795]],core_cowl_upper:[[2.991,2.244],[3.294,2.353],[3.935,2.466],[4.492,2.55],[5.028,2.559],[5.609,2.507],[5.849,2.43],[4.558,2.233],[3.967,2.285]],plug_upper:[[2.639,1.862],[2.87,2.034],[3.124,2.14],[3.333,2.155],[3.329,2.005]],plug_lower:[[2.653,1.81],[2.894,1.636],[3.127,1.524],[3.33,1.516],[3.335,1.676]],core_cowl_lower:[[3.002,1.428],[3.325,1.315],[3.988,1.384],[5.56,1.302],[5.831,1.229],[5.626,1.148],[5.032,1.104],[4.482,1.113]],nacelle_lower_inner:[[4.053,.911],[4.444,.832],[5.032,.801],[5.63,.839],[6.174,.834]],nacelle_lower_outer:[[4.549,.757],[5.168,.635],[5.893,.578],[6.461,.583]]}},wing_cut_flap_out_f345:{plane_z:8.5,points_used:7,camera_frame:342,pixels:{main_box_upper_f345:[[320,580.8],[373.3,574.2],[456.7,566.7],[556.7,563.3],[640,565.8],[723.3,577.5],[765,594.2],[802.5,617.1],[823.3,640]],main_box_lower_f345:[[785.8,667],[723.3,665],[640,657.5],[556.7,646.3],[448.3,630]],flap_cove_f345:[[320,588],[348.3,590],[373.3,598.3],[390,608.8]],flap_upper_f345:[[174.2,646.3],[204.6,627.5],[244.2,610],[277.5,605.8],[302.5,607.5],[315,617]],flap_lower_f345:[[304.6,627.5],[244.2,635.8],[174.2,646.3]],track_fairing_lower_f345:[[310.8,667],[369,675.4],[431.7,677.5],[502.5,667],[527.5,650.4]],slat_outer_f345:[[802.5,594.2],[848.3,623.3],[885.8,656.7],[904.6,681.7],[902.5,694.2],[890,700.4],[862.9,698.3]],slat_inner_f345:[[870,679.6],[867,656.7],[848.3,631.7],[823.3,608.8]]},xy_metres:{main_box_upper_f345:[[-1.931,3.393],[-1.605,3.459],[-1.112,3.544],[-.545,3.612],[-.09,3.639],[.351,3.619],[.568,3.554],[.761,3.458],[.869,3.354]],main_box_lower_f345:[[.683,3.198],[.359,3.173],[-.085,3.164],[-.544,3.175],[-1.164,3.198]],flap_cove_f345:[[-1.932,3.354],[-1.758,3.359],[-1.608,3.327],[-1.508,3.28]],flap_upper_f345:[[-2.875,2.931],[-2.671,3.06],[-2.411,3.185],[-2.199,3.229],[-2.043,3.235],[-1.967,3.19]],flap_lower_f345:[[-2.033,3.125],[-2.416,3.039],[-2.875,2.931]],track_fairing_lower_f345:[[-2,2.907],[-1.642,2.899],[-1.265,2.929],[-.851,3.031],[-.708,3.136]],slat_outer_f345:[[.758,3.572],[.991,3.45],[1.181,3.303],[1.278,3.19],[1.27,3.126],[1.21,3.089],[1.075,3.084]],slat_inner_f345:[[1.108,3.181],[1.089,3.294],[.992,3.408],[.864,3.51]]}},wing_cut_flap_in_f285:{plane_z:8.5,points_used:7,camera_frame:285,pixels:{upper_with_slat_in_f285:[[228.8,598.3],[265,588],[348.3,577.5],[431.7,570],[515,565],[577.5,564.2],[640,567],[681.7,572.5],[723.3,579.6],[740,582.9],[781.7,597.5],[819.2,615],[844.2,629.6],[858.8,644.2],[854.6,654.6],[844.2,660.8],[823.3,667]],track_fairing_f285:[[179.6,610],[223.3,632.5],[273.3,653.3],[319.2,667],[390,675.4],[431.7,677.5],[473.3,675.4],[504.6,667],[527.5,649.6]],box_lower_f285:[[817,668],[785,667],[723,663],[640,657],[557,646],[448.3,630]],rib_hole_centres_f345:[[504.6,601.7],[568.3,605.8],[633.8,610.8],[760,626.7]]},xy_metres:{upper_with_slat_in_f285:[[-2.549,3.24],[-2.311,3.321],[-1.782,3.429],[-1.273,3.517],[-.783,3.587],[-.426,3.623],[-.079,3.639],[.148,3.631],[.372,3.614],[.46,3.605],[.68,3.55],[.876,3.48],[1.006,3.418],[1.082,3.352],[1.062,3.297],[1.011,3.259],[.905,3.216]],track_fairing_f285:[[-2.878,3.14],[-2.592,3.038],[-2.269,2.951],[-1.977,2.903],[-1.534,2.904],[-1.28,2.92],[-1.03,2.959],[-.845,3.026],[-.711,3.136]],box_lower_f285:[[.872,3.207],[.706,3.194],[.378,3.18],[-.074,3.163],[-.541,3.173],[-1.177,3.195]],rib_hole_centres_f345:[[-.844,3.383],[-.477,3.396],[-.111,3.405],[.57,3.389]]}}};var xt={paper:15987181,desk:14603976,bodyWhite:16119282,bodyLower:14475490,trimGreen:2911820,tailGreen:2846283,cutGrey:13027012,pylonGrey:10922157,cutOrange:15755818,steelDark:4738644,steelMid:8028294,steelLight:12501702,lipSilver:13948632,bypassWhite:15132130,combOrange:16022302,combYellow:16766282,copper:11954741,turbineTan:12297358,plugBrown:9139304,ribGrey:9343640,ribHole:5132888,flapGreen:3504725,tireBlack:2961203,hubLight:14211800,asphalt:8159108,asphaltDark:6711662,taxiYellow:15119660,skirtCream:15526111,plaqueBrass:13609309,towerGlass:6785672,treeGreen:4551499,sockOrange:14901805,airDark:2843325,airLight:8040178,hotGas:15239480};function nl(i,e=.002,t=!1){return i.userData.clipZ=e,i.onBeforeCompile=n=>{n.uniforms.uClipZ={value:e},t?(n.uniforms.uRootInv={value:new ot},i.userData.uRootInv=n.uniforms.uRootInv,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uRootInv;
varying float vClipLocalZ;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 wpClip = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wpClip = instanceMatrix * wpClip;
          #endif
          wpClip = modelMatrix * wpClip;
          vClipLocalZ = (uRootInv * wpClip).z;`)):n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vClipLocalZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vClipLocalZ = transformed.z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uClipZ;
varying float vClipLocalZ;`).replace("#include <clipping_planes_fragment>",`if (vClipLocalZ > uClipZ) discard;
#include <clipping_planes_fragment>`)},i.customProgramCacheKey=()=>`local_z_clip_${t?"root":"self"}_${e}`,i}function lu(){let i=(t,n=.55,s=.05,r={})=>new yt({color:t,roughness:n,metalness:s,...r}),e={body:i(xt.bodyWhite,.36,.04),trimGreen:i(xt.trimGreen,.42,.04),tailGreen:i(xt.tailGreen,.44,.04),cutGrey:i(xt.cutGrey,.92,0,{emissive:4539715,emissiveIntensity:.36,side:nt}),pylonGrey:i(xt.pylonGrey,.9,0,{emissive:3487546,emissiveIntensity:.32,side:nt}),cutOrange:new mt({color:xt.cutOrange,side:nt}),lipSilver:i(xt.lipSilver,.24,.72),slatSilver:i(14738148,.34,.18),bypassWall:i(xt.bypassWhite,.58,.04,{side:nt}),coreShell:i(14211800,.46,.18,{side:nt}),fanBlade:i(5923435,.34,.42,{side:nt}),spinner:i(9081240,.3,.48),spinnerSlot:i(3817542,.55,.3),spinnerDot:new mt({color:16777215}),ogv:i(4870231,.44,.35,{side:nt}),compBlade:i(6120556,.34,.5,{side:nt}),compStator:i(9870500,.38,.42,{side:nt}),compDrum:i(8949654,.4,.44,{side:nt}),shaft:i(6844021,.32,.58),turbineDisc:i(11449014,.48,.34,{side:nt}),turbinePocket:i(5396318,.65,.22,{side:nt}),turbineBlade:i(xt.turbineTan,.38,.42,{side:nt}),plugBronze:i(xt.plugBrown,.42,.35,{side:nt}),combWall:i(8019018,.62,.25,{side:nt}),combOrange:new mt({color:xt.combOrange,side:nt}),combYellow:new mt({color:xt.combYellow,side:nt}),copper:i(xt.copper,.28,.78),ribGrey:i(xt.ribGrey,.68,.08,{side:nt}),ribHole:i(xt.ribHole,.8,.05,{side:nt}),sparGrey:i(13159112,.52,.14),flapGreen:i(xt.flapGreen,.42,.1),trackDark:i(4540751,.48,.42),actuatorBlack:i(3553856,.45,.35),chrome:i(14212320,.18,.85),strutGrey:i(13817300,.44,.12),tireBlack:i(xt.tireBlack,.84,.02),hubLight:i(xt.hubLight,.45,.18),windowDark:i(2765110,.18,.12),cockpitGlass:i(2238509,.12,.2),doorLine:i(8948880,.75,.05),asphalt:i(xt.asphalt,.9,.02),skirtCream:i(xt.skirtCream,.62,.02),desk:i(xt.desk,.85,.02),plaqueBrass:i(xt.plaqueBrass,.38,.58),towerGlass:i(xt.towerGlass,.2,.15),treeGreen:i(xt.treeGreen,.72,.02),sockOrange:i(xt.sockOrange,.68,.02),clay:i(15921646,.78,0)};return e.fanBladeClip=nl(e.fanBlade.clone(),.002,!0),e.compBladeClip=nl(e.compBlade.clone(),.002,!0),e.turbineBladeClip=nl(e.turbineBlade.clone(),.002,!0),e}function hu(i,e=!0){let t=new ur(16777215,12763324,1.24);t.position.set(0,40,0),i.add(t);let n=new Ci(16776437,1.62);if(n.position.set(22,34,-14),e){n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=5,n.shadow.camera.far=110;let o=28;n.shadow.camera.left=-o,n.shadow.camera.right=o,n.shadow.camera.top=o,n.shadow.camera.bottom=-o,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,n.shadow.radius=2.2}i.add(n);let s=new Ci(15660026,.55);s.position.set(-18,14,28),i.add(s);let r=new Ci(16775406,.35);return r.position.set(8,12,24),i.add(r),{hemi:t,key:n,fill:s,rim:r}}function Qt(i,e,t,n,s=.03,r=.002,o=.005){let a=new Ne;if(!i||i.length<3)return a;let c=new wt;c.moveTo(i[0][0],i[0][1]);for(let m=1;m<i.length;m++)c.lineTo(i[m][0],i[m][1]);c.closePath();let l=new Gt(c),h=new $(l,t);h.position.z=e+r,a.add(h);let d=$n(i,e+o,n,s,!0);return a.add(d),a}function $n(i,e,t,n=.03,s=!0){let r=i.length,o=n*.5,a=[],c=[],l=p=>i[(p+r)%r],h=(p,_)=>{let u=_[0]-p[0],g=_[1]-p[1],f=Math.hypot(u,g)||1e-6;return[u/f,g/f]};for(let p=0;p<r;p++){let _=i[p],u,g;if(!s&&p===0){let[f,S]=h(_,i[1]);u=-S,g=f}else if(!s&&p===r-1){let[f,S]=h(i[r-2],_);u=-S,g=f}else{let[f,S]=h(l(p-1),_),[E,y]=h(_,l(p+1)),R=-S,T=f,D=-y,B=E,v=R+D,M=T+B,I=Math.hypot(v,M);if(I<1e-4)u=R,g=T;else{v/=I,M/=I;let O=Math.max(.45,v*R+M*T),W=Math.min(2,1/O);u=v*W,g=M*W}}a.push(_[0]+u*o,_[1]+g*o,e),a.push(_[0]-u*o,_[1]-g*o,e)}let d=s?r:r-1;for(let p=0;p<d;p++){let _=(p+1)%r,u=p*2,g=p*2+1,f=_*2,S=_*2+1;c.push(u,g,f,g,S,f)}let m=new ct;return m.setAttribute("position",new $e(a,3)),m.setIndex(c),m.computeVertexNormals(),new $(m,t)}function jt(i,e=null,t=36,n=!1,s=!1){let r=e||i,o=i.length,a=n?Math.PI*2:Math.PI,c=n?t*2:t,l=[],h=[],d=[];for(let _=0;_<o;_++){let[u,g]=i[_],[f,S]=r[_],E=_/Math.max(1,o-1);for(let y=0;y<=c;y++){let R=y/c,T=R*a,D=n?.5:(1-Math.cos(T))*.5,B=u*(1-D)+f*D,v=Math.max(0,g*(1-D)+S*D),M=v*Math.cos(T),I=-v*Math.sin(T);l.push(B,M,I),h.push(R,E)}}let m=c+1;for(let _=0;_<o-1;_++)for(let u=0;u<c;u++){let g=_*m+u,f=(_+1)*m+u,S=(_+1)*m+u+1,E=_*m+u+1;s?d.push(g,S,f,g,E,S):d.push(g,f,S,g,S,E)}let p=new ct;return p.setAttribute("position",new $e(l,3)),p.setAttribute("uv",new $e(h,2)),p.setIndex(d),p.computeVertexNormals(),p}var rt=1.834,Ug=5.796;function fi(i,e){let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]));let n=t[t.length-1]||1,s=[];for(let r=0;r<e;r++){let o=r/(e-1)*n,a=0;for(;a<t.length-2&&t[a+1]<o;)a++;let c=t[a+1]-t[a]||1e-6,l=(o-t[a])/c;s.push([i[a][0]+(i[a+1][0]-i[a][0])*l,i[a][1]+(i[a+1][1]-i[a][1])*l])}return s}function Ng(){let n=[],s=[],r=[[.5,0],[.15,.022],[-.25,.018],[-.5,0],[-.2,-.012],[.2,-.014]],o=r.length;for(let l=0;l<=8;l++){let h=l/8,d=.24+(.985-.24)*h,m=.34+.16*Math.sin(h*Math.PI*.85),p=.3+.38*h,_=.06*Math.sin(h*Math.PI)-.03*h,u=Math.cos(p),g=Math.sin(p);for(let f=0;f<o;f++){let S=r[f][0]*m,E=r[f][1]*m,y=_+S*u-E*g,R=S*g+E*u;n.push(y,d,R)}}for(let l=0;l<8;l++)for(let h=0;h<o;h++){let d=(h+1)%o,m=l*o+h,p=(l+1)*o+h,_=(l+1)*o+d,u=l*o+d;s.push(m,p,_,m,_,u)}let a=8*o;for(let l=1;l<o-1;l++)s.push(a,a+l,a+l+1);let c=new ct;return c.setAttribute("position",new $e(n,3)),c.setIndex(s),c.computeVertexNormals(),c}function bs(i,e,t,n,s,r,o,a,c=!1){let l=new Qe(s,t-e,r),h=new mn(l,a,n),d=new bt,m=new Jt().setFromAxisAngle(new P(0,1,0),o),p=new Jt,_=new P(1,0,0),u=(e+t)*.5;for(let g=0;g<n;g++){let f=c?(g+.5)/n*Math.PI:g/n*Math.PI*2,S=u*Math.cos(f),E=-u*Math.sin(f);d.position.set(i,S,E),p.setFromAxisAngle(_,-f),d.quaternion.copy(p).multiply(m),d.updateMatrix(),h.setMatrixAt(g,d.matrix)}return h.instanceMatrix.needsUpdate=!0,h}function il(i,e,{isCutaway:t=!0}={}){let n=new Ne;n.name=t?"engine_near_cutaway":"engine_far_complete";let s=t?1:-1;n.position.set(0,rt,s*Ug);let r=i.engine_cut_f165.xy_metres,o=K=>K.map(([j,ue])=>[j,ue-rt]),a=[...r.nacelle_upper_outer,[6.771,3.032],[6.977,2.958],[7.06,2.864]],c=[...r.nacelle_upper_inner,[6.571,2.795],[6.867,2.776],[7.06,2.864]],l=[[4.053,.911],...r.nacelle_lower_outer,[6.821,.616],[6.982,.688],[7.042,.797]],h=[...r.nacelle_lower_inner,[6.535,.899],[6.812,.901],[7.042,.797]],d=(K,j,ue=!0)=>{let Se=we=>ue?we-rt:rt-we,N=[],ve=[];for(let we=0;we<K.length;we++){let[Ue,Me]=K[we];if(Ue<=j)N.push([Ue,Se(Me)]);else{if(N.length&&ve.length===0){let[xe,ee]=K[we-1],ye=(j-xe)/(Ue-xe||1e-6),Ie=ee+(Me-ee)*ye;N.push([j,Se(Ie)]),ve.push([j,Se(Ie)])}ve.push([Ue,Se(Me)])}}return{body:N,lip:ve}},m=6.72,p=d(a,m,!0),_=d(l,m,!1),u=d(c,m,!0),g=d(h,m,!1),f=!t,S=14,E=jt(fi(p.body,S),fi(_.body,S),36,f,!1),y=new $(E,e.body);y.castShadow=!0,y.receiveShadow=!0,n.add(y);let R=[...p.lip,...u.lip.slice(0,-1).reverse()],T=[..._.lip,...g.lip.slice(0,-1).reverse()],D=jt(fi(R,14),fi(T,14),36,f,!1),B=new $(D,e.lipSilver);B.castShadow=!0,n.add(B);let v=jt(fi(u.body,14),fi(g.body,14),36,f,!0),M=new $(v,e.bypassWall);M.receiveShadow=!0,n.add(M);let I=new Ne;if(I.name="engine_cut_faces",t){let K=[...o(a),...o(c.slice(0,-1)).reverse()],j=[...o(l),...o(h.slice(0,-1)).reverse()];I.add(Qt(K,0,e.cutGrey,e.cutOrange,.03)),I.add(Qt(j,0,e.cutGrey,e.cutOrange,.03))}let O=r.core_cowl_upper,W=r.core_cowl_lower,C=O.slice(0,7).map(([K,j])=>[K,j-rt]),F=[W[0],W[1],W[7],W[6],W[5],W[4]].map(([K,j])=>[K,rt-j]),U=jt(fi(C,14),fi(F,14),32,f,!1),X=new $(U,e.coreShell);X.castShadow=!0,X.receiveShadow=!0,n.add(X);let z=[[3.02,.42],[3.33,.56],[4,.58],[4.45,.52],[4.6,.4],[5.3,.48],[5.68,.62],[5.84,.6]],re=jt(z,z,28,f,!0);if(n.add(new $(re,e.compDrum)),t){let K=[...o(O.slice(0,7)),[5.74,2.38-rt],[5.35,2.32-rt],[4.558,2.233-rt],[4.46,2.34-rt],[4.04,2.38-rt],[3.967,2.285-rt],[3.34,2.28-rt]],j=[[3.002,1.428-rt],[3.34,1.38-rt],[3.988,1.384-rt],[4.04,1.29-rt],[4.46,1.32-rt],[4.56,1.43-rt],[5.56,1.302-rt],[5.831,1.229-rt],[5.626,1.148-rt],[5.032,1.104-rt],[4.482,1.113-rt],[3.92,1.19-rt],[3.325,1.315-rt]];I.add(Qt(K,0,e.cutGrey,e.cutOrange,.026)),I.add(Qt(j,0,e.cutGrey,e.cutOrange,.026));let ue=[[5.72,.19],[5.83,.19],[5.83,.33],[5.72,.33]],Se=[[5.72,-.33],[5.83,-.33],[5.83,-.19],[5.72,-.19]];I.add(Qt(ue,0,e.cutGrey,e.cutOrange,.02)),I.add(Qt(Se,0,e.cutGrey,e.cutOrange,.02))}let ne=r.plug_upper.slice(0,4).map(([K,j])=>[K,Math.max(.002,j-rt)]),fe=r.plug_lower.slice(0,4).map(([K,j])=>[K,Math.max(.002,rt-j)]),_e=jt(ne,fe,24,f,!1);n.add(new $(_e,e.plugBronze)),t&&(I.add(Qt(o(r.plug_upper),0,e.cutGrey,e.cutOrange,.024)),I.add(Qt(o(r.plug_lower),0,e.cutGrey,e.cutOrange,.024)));let Te=[[1.6,2.66-rt],...o(r.pylon_lower_edge),[4.495,2.926-rt],[5.189,3.042-rt],[5.85,3.095-rt],[4.95,3.22-rt],[4.05,3.3-rt],[2.95,3.16-rt],[1.6,2.96-rt]],Be=new wt;Be.moveTo(Te[0][0],Te[0][1]);for(let K=1;K<Te.length;K++)Be.lineTo(Te[K][0],Te[K][1]);Be.closePath();let Pe=new on(Be,{depth:t?.34:.68,bevelEnabled:!1});Pe.translate(0,0,t?-.342:-.34);let Q=new $(Pe,e.body);Q.castShadow=!0,n.add(Q),t&&I.add(Qt(Te,0,e.pylonGrey,e.cutOrange,.028,.001,.004)),n.add(I);let H=new $(new Xe(.068,.068,2.92,20),e.shaft);H.rotation.z=-Math.PI/2,H.position.x=4.76,n.add(H);let k=new $(new Xe(.125,.118,1.38,20),e.compDrum);k.rotation.z=-Math.PI/2,k.position.x=4.94,n.add(k);let se=jt([[5.84,.25],[6.08,.275]],null,24,!0,!1);n.add(new $(se,e.turbineDisc));let ie=new Ne,be=[[3.32,.13],[3.32,.385],[3.84,.385],[3.84,.32],[4.02,.32],[4.02,.14],[3.32,.13]],ze=jt([[3.32,.385],[3.84,.385],[3.86,.315],[4.02,.315]],null,24,f,!1);if(ie.add(new $(ze,e.turbineDisc)),t){let K=(j,ue,Se,N,ve,we)=>{let Ue=new $(new Tt(ue-j,N-Se),we);return Ue.position.set((j+ue)*.5,(Se+N)*.5,ve),Ue};for(let j of[1,-1])ie.add(K(3.32,3.84,j*.13,j*.385,.001,e.turbineDisc)),ie.add(K(3.84,4.02,j*.14,j*.32,.001,e.turbineDisc)),ie.add(K(3.41,3.74,j*.18,j*.33,.004,e.turbinePocket)),ie.add(K(3.88,4,j*.19,j*.275,.004,e.turbinePocket))}n.add(ie);let L=new Ne,pe=jt([[4.04,.5],[4.42,.45]],null,24,f,!0),he=jt([[4.04,.3],[4.42,.31]],null,24,f,!1);if(L.add(new $(pe,e.combWall)),L.add(new $(he,e.combWall)),t){let K=[[4.04,.48],[4.4,.44],[4.4,.49],[4.04,.525]],j=[[4.04,.28],[4.4,.29],[4.4,.325],[4.04,.315]],ue=K.map(([N,ve])=>[N,-ve]),Se=j.map(([N,ve])=>[N,-ve]);for(let N of[K,j,ue,Se])L.add(Qt(N,.003,e.cutOrange,e.cutOrange,.012))}let ae=t?[0,Math.PI*.35,Math.PI*.65,Math.PI]:[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let K of ae){let j=new Ne;j.rotation.x=-K;let ue=new $(new Xe(.018,.018,.28,10),e.copper);ue.position.set(4.4,.48,0),j.add(ue);let Se=new $(new Xe(.052,.036,.13,14),e.copper);Se.rotation.z=-Math.PI/2,Se.position.set(4.36,.39,0),j.add(Se),L.add(j)}let te=new Ne,A=jt([[4.05,.33],[4.14,.48],[4.32,.45],[4.37,.4],[4.32,.33],[4.05,.33]],null,24,f,!1),G=new $(A,e.combOrange);if(te.add(G),t)for(let K of[1,-1]){let j=new wt;j.moveTo(4.04,K*.31),j.lineTo(4.36,K*.325),j.quadraticCurveTo(4.42,K*.39,4.35,K*.46),j.lineTo(4.04,K*.495),j.closePath();let ue=new $(new Gt(j),e.combOrange);ue.position.z=.012,te.add(ue);let Se=new wt;Se.moveTo(4.12,K*.35),Se.lineTo(4.33,K*.36),Se.quadraticCurveTo(4.37,K*.395,4.32,K*.43),Se.lineTo(4.12,K*.445),Se.closePath();let N=new $(new Gt(Se),e.combYellow);N.position.z=.016,te.add(N)}L.add(te),n.add(L);let q=bs(5.65,.67,.99,t?10:20,.21,.026,-.14,e.ogv,t);n.add(q);let me=new Ne;me.name="fan_rotor";let b=jt([[6.06,.285],[6.22,.255],[6.38,.175],[6.48,.075],[6.52,.005]],null,28,!0,!1),x=new $(b,e.spinner);me.add(x);for(let K=0;K<14;K++){let j=K/14*Math.PI*2,ue=new $(new Qe(.14,.026,.026),e.spinnerSlot);ue.position.set(6.16,.262*Math.cos(j),-.262*Math.sin(j)),ue.rotation.x=-j,me.add(ue)}let V=new $(new Qe(.095,.042,.032),e.spinnerDot);V.position.set(6.35,.195,.03),V.rotation.z=-.58,me.add(V);let J=t?e.fanBladeClip:e.fanBlade,ge=Ng(),ce=24;for(let K=0;K<ce;K++){let j=new $(ge,J);j.position.x=6.13,j.rotation.x=-(K/ce)*Math.PI*2,me.add(j)}n.add(me);let Le=new Ne;Le.name="core_rotor";let Ae=t?e.compBladeClip:e.compBlade,Ge=t?e.turbineBladeClip:e.turbineBlade,Oe=jt([[4.44,.285],[5.3,.295],[5.66,.345],[5.84,.345]],null,24,f,!1);n.add(new $(Oe,e.compDrum));for(let K=0;K<3;K++){let j=K/2,ue=5.6-j*.22,Se=.61-j*.06,N=.34-j*.025;Le.add(bs(ue,N,Se,28,.044,.012,.45,Ae,!1)),n.add(bs(ue-.045,N,Se-.01,t?14:28,.032,.01,-.35,e.compStator,t))}for(let K=0;K<9;K++){let j=K/8,ue=5.24-j*.74,Se=.505-j*.088,N=.295-j*.01;Le.add(bs(ue,N,Se,32,.034,.01,.48,Ae,!1)),K<8&&n.add(bs(ue-.044,N,Se-.005,t?16:32,.024,.009,-.38,e.compStator,t))}for(let K=0;K<4;K++){let j=K/3,ue=3.96-j*.56,Se=.385,N=.49+j*.085;Le.add(bs(ue,Se,N,30,.068,.014,-.45,Ge,!1))}n.add(Le);let Ee=new ot;function De({fanAngle:K=0,coreAngle:j=0,combustorGlow:ue=1,showCut:Se=!0}={}){if(me.rotation.x=K,Le.rotation.x=j,te.visible=ue>.01,te.visible){let N=.72+.28*ue;te.scale.set(1,N,N)}if(I.visible=Se&&t,t){n.updateMatrixWorld(!0),Ee.copy(n.matrixWorld).invert();for(let N of[e.fanBladeClip,e.compBladeClip,e.turbineBladeClip])N.userData.uRootInv&&N.userData.uRootInv.value.copy(Ee)}}return{group:n,fanRotor:me,coreRotor:Le,flameGroup:te,update:De}}var pt=8.5;function Fg(i=28){let e=[];for(let t=0;t<=i;t++){let n=t/i*Math.PI,s=.5*(1+Math.cos(n)),r=.132*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1015*Math.pow(s,4))/.2,o=.024*Math.sin(Math.PI*Math.pow(s,.85));e.push([s,o+r])}for(let t=1;t<i;t++){let n=t/i*Math.PI,s=.5*(1-Math.cos(n)),r=.132*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1015*Math.pow(s,4))/.2,o=.024*Math.sin(Math.PI*Math.pow(s,.85));e.push([s,o-r*.72])}return e}function Bg(i){let e=0;for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e<0?i.slice().reverse():i.slice()}function gn(i,e){let t=Bg(i),n=0;for(let l=1;l<t.length;l++)t[l][0]>t[n][0]&&(n=l);let s=[...t.slice(n),...t.slice(0,n)],r=[...s,s[0]],o=[0];for(let l=1;l<r.length;l++)o.push(o[l-1]+Math.hypot(r[l][0]-r[l-1][0],r[l][1]-r[l-1][1]));let a=o[o.length-1]||1,c=[];for(let l=0;l<e;l++){let h=l/e*a,d=0;for(;d<o.length-2&&o[d+1]<h;)d++;let m=(h-o[d])/(o[d+1]-o[d]||1e-6);c.push([r[d][0]+(r[d+1][0]-r[d][0])*m,r[d][1]+(r[d+1][1]-r[d][1])*m])}return c}function Oi(i,e=!1,t=!1){let n=i[0].loop.length,s=i.length,r=i[s-1].z>=i[0].z?1:-1,o=[],a=[];for(let l=0;l<s;l++){let{z:h,loop:d}=i[l];for(let m=0;m<n;m++)o.push(d[m][0],d[m][1],h)}for(let l=0;l<s-1;l++)for(let h=0;h<n;h++){let d=(h+1)%n,m=l*n+h,p=l*n+d,_=(l+1)*n+d,u=(l+1)*n+h;r>0?a.push(m,p,_,m,_,u):a.push(m,_,p,m,u,_)}if(e){let l=i[0].loop.reduce((m,p)=>m+p[0],0)/n,h=i[0].loop.reduce((m,p)=>m+p[1],0)/n,d=o.length/3;o.push(l,h,i[0].z);for(let m=0;m<n;m++)r>0?a.push(d,(m+1)%n,m):a.push(d,m,(m+1)%n)}if(t){let l=i[s-1],h=(s-1)*n,d=l.loop.reduce((_,u)=>_+u[0],0)/n,m=l.loop.reduce((_,u)=>_+u[1],0)/n,p=o.length/3;o.push(d,m,l.z);for(let _=0;_<n;_++)r>0?a.push(p,h+_,h+(_+1)%n):a.push(p,h+(_+1)%n,h+_)}let c=new ct;return c.setAttribute("position",new $e(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function Og(i){if(i<=pt){let t=(i-2)/(pt-2);return{xLE:4.45+(1.082-4.45)*t,xTE:-2.25+(-2.549- -2.25)*t,yMid:2.72+(3.4-2.72)*t,thick:.84+(.476-.84)*t}}let e=(i-pt)/(17.45-pt);return{xLE:1.082+(-3.72-1.082)*e,xTE:-2.549+(-5.18- -2.549)*e,yMid:3.4+(4.35-3.4)*e,thick:.476+(.2-.476)*e}}function Zn(i,e){let{xLE:t,xTE:n,yMid:s,thick:r}=Og(i),o=t-n;return e.map(([a,c])=>[t-a*o,s+c*(r/.132)])}function uu(i,e,t,n,s,r,o,a,c,l=.025){let h=new Ne,d=gn(i,32),m=e-t,p=d.map(([f,S])=>[f*r+n*m,S*r+s*m]),_=Oi([{z:e,loop:p},{z:t,loop:d}],!0,!1),u=new $(_,o);u.castShadow=!0,u.receiveShadow=!0,h.add(u);let g=Qt(i,t,a,c,l,.002,.006);return h.add(g),{group:h,cut:g}}function du(i,e){let t=new Ne;t.name="wings";let n=Fg(26),s=56,r=i.wing_cut_flap_out_f345.xy_metres,o=i.wing_cut_flap_in_f285.xy_metres,a=[...r.main_box_upper_f345,[.869,3.285],...r.main_box_lower_f345,...r.flap_cove_f345.slice().reverse()],c=[...o.upper_with_slat_in_f285,...o.box_lower_f285,[-1.78,3.2],[-2.2,3.2]],l=gn(a,s),h=gn(c,s),d=new Ne;d.name="wing_near_inner";let m=gn(Zn(2.95,n),s),p=gn(Zn(5.6,n),s),_=Oi([{z:2.95,loop:m},{z:5.6,loop:p},{z:pt,loop:l}],!1,!1),u=new $(_,e.body);u.castShadow=!0,u.receiveShadow=!0,d.add(u);let g=new Ne;g.name="wing_root_stub";let f=gn(Zn(1.8,n),s),S=Oi([{z:1.8,loop:f},{z:2.95,loop:m}],!1,!1),E=new $(S,e.body);E.castShadow=!0,E.receiveShadow=!0,g.add(E),t.add(g);let y=new Ne;y.name="wing_root_gear_cut";let R=[[1.1,2.52],[1.65,2.53],[2.35,2.54],[3.15,2.57],[3.95,2.66],[4.45,2.82],[4.52,2.98],[4.25,3.16],[3.55,3.3],[2.65,3.34],[1.8,3.32],[1.1,3.24]],T=new wt;T.moveTo(R[0][0],R[0][1]);for(let K=1;K<R.length;K++)T.lineTo(R[K][0],R[K][1]);T.closePath();let D=new on(T,{depth:1.05,bevelEnabled:!1});D.translate(0,0,1.9),y.add(new $(D,e.body));let B=new $(new Gt(T),e.ribGrey);B.position.z=2.956,y.add(B);for(let[K,j,ue,Se]of[[1.62,2.92,.25,.24],[2.42,2.94,.26,.25],[3.68,2.94,.17,.17]]){let N=new $(new bn(1,24),e.ribHole);N.scale.set(ue,Se,1),N.position.set(K,j,2.962),y.add(N)}for(let K of[3.05,1.16]){let j=new $(new Tt(.1,.72),e.sparGrey);j.position.set(K,2.93,2.96),y.add(j)}y.add($n(R,2.966,e.cutOrange,.044,!0)),y.visible=!1,t.add(y);let v=new Ne;v.name="wing_cut_z850";let M=new wt;M.moveTo(a[0][0],a[0][1]);for(let K=1;K<a.length;K++)M.lineTo(a[K][0],a[K][1]);M.closePath();let I=new $(new Gt(M),e.ribGrey);I.position.z=pt-.015,v.add(I);let O=new $(new Gt(M),e.cutGrey);O.position.z=pt+.002,O.visible=!1,v.add(O),v.add($n(a,pt+.001,e.cutGrey,.075,!0)),v.add($n(a,pt+.006,e.cutOrange,.028,!0));let W=new Ne,C=o.rib_hole_centres_f345,F=[.128,.134,.136,.088];C.forEach(([K,j],ue)=>{let Se=new $(new bn(F[ue],24),e.ribHole);Se.position.set(K,j,pt-.008),W.add(Se)});let U=new $(new Qe(.068,.36,.05),e.sparGrey);U.position.set(-1.18,3.37,pt-.025),W.add(U);let X=new $(new Qe(.068,.44,.05),e.sparGrey);X.position.set(.17,3.4,pt-.025),W.add(X);let z=[...r.track_fairing_lower_f345,[-.71,3.17],[-1.164,3.198],[-1.508,3.28],[-1.95,3.2],[-2.05,3.04]],re=new wt;re.moveTo(z[0][0],z[0][1]);for(let K=1;K<z.length;K++)re.lineTo(z[K][0],z[K][1]);re.closePath();let ne=new on(re,{depth:.22,bevelEnabled:!1});ne.translate(0,0,pt-.222);let fe=new $(ne,e.body);d.add(fe),W.add(Qt(z,pt,e.cutGrey,e.cutOrange,.026,-.002,.004)),v.add(W);let _e=new Ne;_e.name="flap_mechanism";let Te=[new P(-1.24,3.02,pt+.015),new P(-1.75,3.01,pt+.015),new P(-2.15,2.97,pt+.015),new P(-2.5,2.89,pt+.015)];for(let K=0;K<Te.length-1;K++){let j=Te[K],ue=Te[K+1],Se=j.distanceTo(ue),N=new $(new Qe(Se+.04,.075,.06),e.trackDark);N.position.copy(j).lerp(ue,.5),N.rotation.z=Math.atan2(ue.y-j.y,ue.x-j.x),_e.add(N)}let Be=new $(new Qe(.34,.21,.14),e.actuatorBlack);Be.position.set(-1.42,3.16,pt+.01),_e.add(Be);let Pe=new $(new Xe(.082,.082,.16,20),e.sparGrey);Pe.rotation.x=Math.PI/2,Pe.position.set(-1.47,3.15,pt+.02),_e.add(Pe);let Q=new $(new Xe(.026,.026,1,14),e.chrome);Q.rotation.z=Math.PI/2,_e.add(Q);let H=new Ne,k=new $(new Qe(.22,.14,.14),e.flapGreen);k.position.set(0,.06,0),H.add(k);let se=new $(new Qe(.14,.16,.11),e.flapGreen);se.position.set(-.02,.16,0),H.add(se);for(let K of[-.075,.075]){let j=new $(new Xe(.042,.042,.16,16),e.sparGrey);j.rotation.x=Math.PI/2,j.position.set(K,-.02,.01),H.add(j)}_e.add(H),v.add(_e),d.add(v);let ie=[...r.flap_upper_f345,...r.flap_lower_f345.slice(0,-1)],be=[-2.05,3.17],ze=[-1.7,3.31],L=15*(Math.PI/180),pe=Math.cos(-L),he=Math.sin(-L),ae=ie.map(([K,j])=>{let ue=K-be[0],Se=j-be[1];return[ue*pe-Se*he,ue*he+Se*pe]}),te=uu(ae,3.1,pt,-.046,.105,1.15,e.body,e.cutGrey,e.cutOrange,.025);te.group.name="flap_near",d.add(te.group);let A=[...r.slat_outer_f345,...r.slat_inner_f345],G=[.96,3.32],q=[.76,3.43],me=A.map(([K,j])=>[K-G[0],j-G[1]]),de=uu(me,3.2,pt,-.518,.105,1.25,e.slatSilver,e.cutGrey,e.cutOrange,.025);de.group.name="slat_near",d.add(de.group),t.add(d);let b=new Ne;b.name="wing_near_outer";let x=gn(Zn(17.45,n),s),V=Oi([{z:pt,loop:h},{z:13,loop:gn(Zn(13,n),s)},{z:16.55,loop:gn(Zn(16.55,n),s)}],!1,!1),J=new $(V,e.body);J.castShadow=!0,J.receiveShadow=!0,b.add(J);let ge=Oi([{z:16.55,loop:gn(Zn(16.55,n),s)},{z:17.45,loop:x}],!1,!0),ce=new $(ge,e.trimGreen);ce.castShadow=!0,b.add(ce);for(let[K,j,ue,Se]of[[11.4,-2.55,3.46,.85],[14.1,-3.55,3.8,.65]]){let N=new $(new Vn(.11*Se,1.25*Se,6,12),e.body);N.rotation.z=Math.PI/2,N.position.set(j,ue,K),b.add(N)}t.add(b);let Le=new Ne;Le.name="wing_far";let Ae=[1.8,5.6,pt,13,16.55].map(K=>({z:-K,loop:gn(Zn(K,n),s)})),Ge=Oi(Ae,!1,!1),Oe=new $(Ge,e.body);Oe.castShadow=!0,Oe.receiveShadow=!0,Le.add(Oe);let Ee=Oi([{z:-16.55,loop:gn(Zn(16.55,n),s)},{z:-17.45,loop:x}],!1,!0);Le.add(new $(Ee,e.trimGreen)),t.add(Le);function De({flapDeg:K=0,slatFrac:j=0,cutOuter:ue=!1,gearBayOpen:Se=!1,showPressureCut:N=!1}={}){d.visible=!Se,g.visible=!Se,b.visible=!ue&&!Se,v.visible=ue&&!Se,te.cut.visible=ue&&!Se,de.cut.visible=ue&&!Se,y.visible=Se,O.visible=N,W.visible=!N,fe.visible=!N,_e.visible=ue&&!N&&!Se;let ve=Math.max(0,Math.min(1,K/15)),we=Math.min(1,ve*1.45),Ue=Math.max(0,Math.min(1,(ve-.15)/.85)),Me=ze[0]+(be[0]-ze[0])*we,xe=ze[1]+(be[1]-ze[1])*we,ee=Ue*15*(Math.PI/180);te.group.position.set(Me,xe,0),te.group.rotation.z=ee;let ye=-2.02-.34*we,Ie=2.98-.08*we*we;H.position.set(ye,Ie,pt+.03),H.rotation.z=.08+.2*Ue;let ke=new P(-1.54,3.15,pt+.03),et=new P(ye+.06,Ie+.08,pt+.03);Q.position.copy(ke).lerp(et,.5),Q.scale.set(1,ke.distanceTo(et),1),Q.rotation.z=Math.atan2(et.y-ke.y,et.x-ke.x)+Math.PI/2;let It=q[0]+(G[0]-q[0])*j,_n=q[1]+(G[1]-q[1])*j;de.group.position.set(It,_n,0),de.group.rotation.z=(1-j)*.2}return{group:t,nearInnerGroup:d,nearOuterGroup:b,wingRootStubGroup:g,flapNear:te,slatNear:de,update:De}}function pu(i,e,t){let n=new Ne,s=i*.54,r=e*.5,o=[new Re(s,-r*.92),new Re(i*.92,-r),new Re(i,-r*.72),new Re(i,r*.72),new Re(i*.92,r),new Re(s,r*.92)],a=new cr(o,28);a.rotateX(Math.PI/2);let c=new $(a,t.tireBlack);c.castShadow=!0,c.receiveShadow=!0,n.add(c);let l=new Xe(s*1.03,s*1.03,e*.88,24);l.rotateX(Math.PI/2),n.add(new $(l,t.hubLight));let h=s*.135,d=s*.62,m=new bn(h,12),p=new Xe(s*.22,s*.22,e*.96,16);p.rotateX(Math.PI/2),n.add(new $(p,t.trackDark));for(let _ of[1,-1])for(let u=0;u<8;u++){let g=u/8*Math.PI*2,f=new $(m,t.tireBlack);f.position.set(Math.cos(g)*d,Math.sin(g)*d,_*(e*.448)),_<0&&(f.rotation.y=Math.PI),n.add(f)}return n}function ws(i,e,t){let n=new P().subVectors(t,e),s=Math.max(.001,n.length());i.position.copy(e).add(t).multiplyScalar(.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors(new P(0,1,0),n.normalize())}function fu(i,e){let t=new Ne;t.name=i>0?"main_gear_near":"main_gear_far";let n=-.22,s=2.66,r=i*3.94,o=.65,c=s-o,l=new Ne;l.name="gear_ibeam";let h=i*1.8,d=i*3.92,m=Math.abs(d-h),p=(h+d)*.5,_=new $(new Qe(.1,.34,m),e.ribGrey);_.position.set(n,s+.04,p),l.add(_);for(let _e of[s+.21,s-.13]){let Te=new $(new Qe(.32,.065,m),e.sparGrey);Te.position.set(n,_e,p),l.add(Te)}let u=new $(new Xe(.085,.085,.72,16),e.sparGrey);u.rotation.z=Math.PI/2,u.position.set(n,s,r),l.add(u);let g=new $(new Qe(.46,.36,.16),e.ribGrey);if(g.position.set(n,s+.02,i*3.94),l.add(g),i>0){let _e=[[-.17,s+.25],[.17,s+.25],[.17,s+.17],[.06,s+.17],[.06,s-.09],[.17,s-.09],[.17,s-.17],[-.17,s-.17],[-.17,s-.09],[-.06,s-.09],[-.06,s+.17],[-.17,s+.17]];l.add($n(_e,3.22,e.cutOrange,.032,!0))}t.add(l);let f=new Ne;f.position.set(n,s,r);let S=new $(new Xe(.132,.125,1.34,18),e.strutGrey);S.position.set(0,-.67,0),S.castShadow=!0,f.add(S);let E=new $(new Xe(.055,.055,.88,12),e.strutGrey);ws(E,new P(-.34,-.04,0),new P(-.08,-.82,0)),f.add(E);let y=new $(new Xe(.155,.155,.11,18),e.sparGrey);y.position.set(0,-1.32,0),f.add(y);let R=new $(new Xe(.095,.095,c-1.25,16),e.chrome);R.position.set(0,-1.32-(c-1.25)*.5,0),R.castShadow=!0,f.add(R);let T=new $(new Qe(.06,.36,.09),e.sparGrey);ws(T,new P(-.12,-1.32,0),new P(-.3,-1.56,0)),f.add(T);let D=new $(new Qe(.06,.36,.09),e.sparGrey);ws(D,new P(-.3,-1.56,0),new P(-.12,-1.84,0)),f.add(D);let B=new $(new Xe(.075,.075,.86,14),e.trackDark);B.rotation.x=Math.PI/2,B.position.set(0,-c,0),f.add(B);let v=new Ne;v.position.set(0,-c,0);for(let _e of[-.33,.33]){let Te=pu(o,.35,e);Te.position.z=_e,v.add(Te)}f.add(v),t.add(f);let M=new P(n,2.52,i*2.38),I=new P(0,-1.26,-i*.11),O=new P(n,s+I.y,r+I.z),C=M.distanceTo(O)*.51,F=new $(new Xe(.056,.056,1,12),e.flapGreen),U=new $(new Xe(.056,.056,1,12),e.flapGreen),X=new $(new Xe(.074,.074,.18,14),e.sparGrey);X.rotation.z=Math.PI/2,t.add(F,U,X);let z=new P,re=new P,ne=new P;function fe(_e,Te,Be){l.visible=Be;let Pe=i*_e*(Math.PI/180);f.rotation.x=Pe,v.rotation.z=-Te,z.copy(I).applyAxisAngle(new P(1,0,0),Pe).add(f.position);let Q=z.y-M.y,H=z.z-M.z,k=Math.max(.08,Math.hypot(Q,H)),se=Math.sqrt(Math.max(.001,C*C-k*.5*(k*.5))),ie=i*H/k,be=-(i*Q)/k;ie<0&&(ie=-ie,be=-be),re.copy(M).add(z).multiplyScalar(.5),ne.set(n,re.y+ie*se,re.z+be*se),ws(F,M,ne),ws(U,ne,z),X.position.copy(ne)}return{group:t,beamGroup:l,strutPivot:f,update:fe}}function Hg(i){let e=new Ne;e.name="nose_gear";let t=12,n=2.6,s=.46,r=n-s,o=new Ne;o.position.set(t,n,0);let a=new $(new Xe(.1,.095,1.32,16),i.strutGrey);a.position.set(0,-.66,0),a.castShadow=!0,o.add(a);let c=new $(new Xe(.072,.072,r-1.22,14),i.chrome);c.position.set(0,-1.26-(r-1.22)*.5,0),o.add(c);let l=new $(new Xe(.042,.042,.92,10),i.strutGrey);ws(l,new P(.45,-.05,0),new P(.05,-.95,0)),o.add(l);let h=new $(new Xe(.055,.055,.54,12),i.trackDark);h.rotation.x=Math.PI/2,h.position.set(0,-r,0),o.add(h);let d=new Ne;d.position.set(0,-r,0);for(let p of[-.22,.22]){let _=pu(s,.22,i);_.position.z=p,d.add(_)}o.add(d),e.add(o);function m(p,_){let u=Math.min(96,p*1.08)*(Math.PI/180);o.rotation.z=u,d.rotation.z=-_*1.38,e.visible=p<88}return{group:e,update:m}}function mu(i){let e=new Ne;e.name="landing_gear";let t=fu(1,i),n=fu(-1,i),s=Hg(i);e.add(t.group,n.group,s.group);function r({gearDeg:o=0,belt:a=0,gearBayOpen:c=!1}={}){let l=a/.61;t.update(o,l,c),n.update(o,l,!1),s.update(o,l)}return{group:e,mainNear:t,mainFar:n,nose:s,update:r}}var gu={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01111","10000","10000","10000","10000","10000","01111"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],F:["11111","10000","10000","11110","10000","10000","10000"],G:["01111","10000","10000","10111","10001","10001","01110"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["01110","00100","00100","00100","00100","00100","01110"],L:["10000","10000","10000","10000","10000","10000","11111"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],W:["10001","10001","10001","10101","10101","11011","10001"],0:["01110","10011","10101","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],9:["01110","10001","10001","01111","00001","00010","01100"],":":["00000","00100","00100","00000","00100","00100","00000"],",":["00000","00000","00000","00000","00100","00100","01000"],"\xB7":["00000","00000","00000","00100","00000","00000","00000"]," ":["00000","00000","00000","00000","00000","00000","00000"]};function zg(){let t=new Uint8Array(393216);for(let r=0;r<192;r++)for(let o=0;o<512;o++){let a=Math.sin(o*.015+r*.02)*8+r/192*14-7,c=(r*512+o)*4;t[c]=Math.min(255,Math.max(0,210+a)),t[c+1]=Math.min(255,Math.max(0,174+a*.9)),t[c+2]=Math.min(255,Math.max(0,102+a*.6)),t[c+3]=255}let n=(r,o,a,c,l)=>{let h=6*c,d=r.length*h,m=Math.round(o-d*.5),p=Math.round(a-3.5*c);for(let _ of r){let u=gu[_]||gu[" "];for(let g=0;g<7;g++)for(let f=0;f<5;f++)if(u[g][f]==="1")for(let S=0;S<c;S++)for(let E=0;E<c;E++){let y=m+f*c+E,R=p+g*c+S;if(y>=0&&y<512&&R>=0&&R<192){let T=((191-R)*512+y)*4;t[T]=l[0],t[T+1]=l[1],t[T+2]=l[2]}}m+=h}};n("WING 29 \xB7 1:100",512*.5,68,5,[56,42,22]),n("PUSH, RESHAPE, LIFT",512*.5,134,3,[86,66,36]);let s=new Sn(t,512,192,Pt);return s.colorSpace=Et,s.needsUpdate=!0,s}function Gg(){let t=new Uint8Array(1048576);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=(s*512+r)*4,a=Math.sin(r*.03)*2+Math.cos(s*.025)*2;t[o]=Math.round(224+a),t[o+1]=Math.round(216+a),t[o+2]=Math.round(202+a),t[o+3]=255}for(let s=40;s<220;s+=8){let o=(s-40)%40===0?22:12;for(let a=12;a<12+o;a++)for(let c=0;c<2;c++){let l=(a*512+(s+c))*4;t[l]=148,t[l+1]=140,t[l+2]=128}}let n=new Sn(t,512,512,Pt);return n.colorSpace=Et,n.needsUpdate=!0,n}function kg(i,e,t){let n=new wt,s=i*.5,r=e*.5;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.quadraticCurveTo(s,-r,s,-r+t),n.lineTo(s,r-t),n.quadraticCurveTo(s,r,s-t,r),n.lineTo(-s+t,r),n.quadraticCurveTo(-s,r,-s,r-t),n.lineTo(-s,-r+t),n.quadraticCurveTo(-s,-r,-s+t,-r),n}function _u(i,e){let t=new Ne;t.name="airport";let n=new yt({color:15790574,roughness:.72,metalness:0}),s=new yt({color:15119660,roughness:.65,metalness:0}),r=new yt({color:16777215,emissive:16775398,emissiveIntensity:.35,roughness:.25}),o=new yt({color:3900150,emissive:2450411,emissiveIntensity:.65,roughness:.25}),a=new yt({color:2278750,emissive:1483594,emissiveIntensity:.6}),c=new yt({color:15381256,emissive:13273604,emissiveIntensity:.6}),l=new yt({color:9347243,roughness:.58,metalness:.08}),h=new yt({color:7297094,roughness:.88}),d=new Ne;d.name="tabletop";let m=kg(60,25,2.8),p=new on(m,{depth:.55,bevelEnabled:!0,bevelSize:.14,bevelThickness:.14,bevelSegments:3});p.rotateX(Math.PI/2);let _=p.attributes.position,u=new Float32Array(_.count*2);for(let ee=0;ee<_.count;ee++)u[ee*2]=(_.getX(ee)+30)/60,u[ee*2+1]=1-(_.getZ(ee)+12.5)/25;p.setAttribute("uv",new zt(u,2));let g=new yt({map:Gg(),roughness:.85,metalness:0}),f=new $(p,g);f.position.set(0,-1.62,-1),f.receiveShadow=!0,d.add(f);for(let[ee,ye]of[[-27.5,-11.5],[27.5,-11.5],[-27.5,9.5],[27.5,9.5]]){let Ie=new $(new Xe(.28,.28,.1,12),e.trackDark);Ie.position.set(ee,-1.52,ye),d.add(Ie)}t.add(d);let S=new Ne;S.name="runway_belt_housing";let E=-24.5,y=24.5,R=y-E,T=9.15,D=new $(new Qe(R,.24,T),e.asphalt);D.position.set(0,-.12,0),D.receiveShadow=!0,S.add(D);for(let ee of[1,-1]){let ye=new $(new Tt(R-.6,.2),n);ye.rotation.x=-Math.PI/2,ye.position.set(0,.008,ee*3.82),ye.receiveShadow=!0,S.add(ye)}let B=[],v=[],M=[],I=new bt;for(let ee of[1,-1]){let ye=new $(new Qe(R,1.25,.42),e.skirtCream);ye.position.set(0,-.66,ee*(T*.5+.16)),ye.castShadow=!0,ye.receiveShadow=!0,S.add(ye);let Ie=new $(new Qe(R+.02,.16,.46),e.trimGreen);Ie.position.set(0,-.16,ee*(T*.5+.16)),S.add(Ie);for(let et=-22.5;et<=22.5;et+=1.65)I.position.set(et,-.58,ee*(T*.5+.37)),I.rotation.set(0,0,0),I.updateMatrix(),B.push(I.matrix.clone());let ke=new $(new Xe(.055,.055,R-1.5,10),e.body);ke.rotation.z=Math.PI/2,ke.position.set(0,-.98,ee*(T*.5+.58)),S.add(ke);for(let et=-21;et<=21;et+=7)I.position.set(et,-.98,ee*(T*.5+.36)),I.rotation.set(Math.PI/2,0,0),I.updateMatrix(),v.push(I.matrix.clone());for(let et=-20;et<=20;et+=8)I.position.set(et,-1.44,ee*(T*.5+.14)),I.rotation.set(0,0,0),I.updateMatrix(),M.push(I.matrix.clone())}let O=(ee,ye,Ie)=>{let ke=new mn(ee,ye,Ie.length);Ie.forEach((et,It)=>ke.setMatrixAt(It,et)),ke.instanceMatrix.needsUpdate=!0,S.add(ke)};O(new Qe(.72,.085,.04),e.trackDark,B),O(new Xe(.045,.045,.42,8),e.sparGrey,v),O(new Qe(1.15,.36,.65),e.ribGrey,M),[a,c,a].forEach((ee,ye)=>{let Ie=new $(new an(.1,10,8),ee);Ie.position.set(13.2+ye*.65,-.38,T*.5+.38),S.add(Ie)});let W=new Ne;W.position.set(E-.18,-.58,0);let C=new $(new Xe(.56,.56,T+.45,24),e.ribGrey);C.rotation.x=Math.PI/2,W.add(C);for(let ee=0;ee<16;ee++){let ye=ee/16*Math.PI*2,Ie=new $(new Qe(.06,.06,T+.46),e.trackDark);Ie.position.set(Math.cos(ye)*.56,Math.sin(ye)*.56,0),W.add(Ie)}S.add(W);let F=new Ne;F.name="belt_moving",S.add(F);let U=i.edge_light_pitch,X=[],z=new Xe(.22,.25,.06,14),re=new an(.155,14,10,0,Math.PI*2,0,Math.PI*.65);for(let ee=-3;ee<=9;ee++)for(let ye of[1,-1]){let Ie=new Ne,ke=new $(z,e.trackDark);ke.position.y=.03;let et=new $(re,r);et.position.y=.04,Ie.add(ke,et),Ie.position.set(0,0,ye*i.edge_light_z),F.add(Ie),X.push({g:Ie,idx:ee})}let ne=new $(new Tt(R-.8,.18),s);ne.rotation.x=-Math.PI/2,ne.position.set(0,.01,0),F.add(ne);let fe=[];for(let ee=-3;ee<=9;ee++){let ye=new $(new Tt(.06,T-.3),e.trackDark);ye.rotation.x=-Math.PI/2,ye.position.y=.006,F.add(ye),fe.push({m:ye,idx:ee})}let _e=new Ne,Te=i.piano_key_x_f1035[1]-i.piano_key_x_f1035[0],Be=new Tt(Te,i.piano_key_width);Be.rotateX(-Math.PI/2);for(let ee of[1,-1])for(let ye=0;ye<4;ye++){let Ie=ee*(i.piano_key_first_inner_z+i.piano_key_width*.5+ye*i.piano_key_pitch),ke=new $(Be,n);ke.position.set(0,.012,Ie),_e.add(ke)}F.add(_e);let Pe=i.centre_dash_pitch,Q=new Tt(i.centre_dash_length,.24);Q.rotateX(-Math.PI/2);let H=[];for(let ee=-4;ee<=10;ee++){let ye=new $(Q,n);ye.position.y=.012,F.add(ye),H.push({m:ye,idx:ee})}t.add(S);let k=new Ne;k.name="airport_props";let se=new Ne,ie=new wt;ie.moveTo(7.4,-4.6),ie.quadraticCurveTo(13.2,-4.8,17.5,-9.2),ie.lineTo(24,-11.2),ie.lineTo(24,-4.6),ie.closePath();let be=new on(ie,{depth:.22,bevelEnabled:!1});be.rotateX(-Math.PI/2);let ze=new $(be,e.asphalt);ze.position.y=-.22,ze.receiveShadow=!0,se.add(ze);let L=new Ti(new P(7.8,.02,4.9),new P(13.4,.02,5.4),new P(17.6,.02,9.6)),he=new Ti(new P(10.6,.015,4.8),new P(16,.015,6),new P(21.2,.015,10.2)).getPoints(20);for(let ee=0;ee<he.length-1;ee++){let ye=he[ee],Ie=he[ee+1],ke=new $(new Tt(ye.distanceTo(Ie)+.05,.16),s);ke.rotation.x=-Math.PI/2,ke.rotation.z=-Math.atan2(Ie.z-ye.z,Ie.x-ye.x),ke.position.copy(ye).lerp(Ie,.5),se.add(ke)}for(let ee=.15;ee<=.95;ee+=.25){let ye=L.getPoint(ee),Ie=new $(new an(.14,10,8),o);Ie.position.set(ye.x,.1,ye.z),se.add(Ie)}k.add(se);let ae=new Ne;ae.name="brass_plaque";let te=7.4,A=2.75,G=.14,q=zg(),me=new yt({map:q,roughness:.36,metalness:.42}),de=new $(new Qe(te,A,G),[e.plaqueBrass,e.plaqueBrass,e.plaqueBrass,e.plaqueBrass,me,e.plaqueBrass]);de.castShadow=!0,de.receiveShadow=!0,ae.add(de);let b=new Xe(.11,.11,.06,12);b.rotateX(Math.PI/2);for(let[ee,ye]of[[-te*.44,A*.38],[te*.44,A*.38],[-te*.44,-A*.38],[te*.44,-A*.38]]){let Ie=new $(b,e.body);Ie.position.set(ee,ye,G*.5+.02),ae.add(Ie)}ae.position.set(-9.6,-.58,7.1),ae.rotation.x=-.56,t.add(ae);let x=new Ne;x.name="control_tower",x.position.set(14.1,-1.55,-7.8);let V=new $(new Qe(4.2,1.5,4.2),e.body);V.position.y=.75,V.castShadow=!0,V.receiveShadow=!0,x.add(V);let J=new $(new Qe(4.45,.22,4.45),l);J.position.y=1.6,x.add(J);let ge=new $(new Xe(.86,1.12,3.85,8),e.body);ge.position.y=3.55,ge.castShadow=!0,x.add(ge);let ce=new $(new Xe(1.06,1.14,.55,8),e.trimGreen);ce.position.y=2.15,x.add(ce);let Le=new $(new Xe(1.78,.96,.75,8),e.body);Le.position.y=5.78,x.add(Le);let Ae=new $(new Xe(1.98,1.74,1.32,8),e.towerGlass);Ae.position.y=6.78,x.add(Ae);for(let ee=0;ee<8;ee++){let ye=ee/8*Math.PI*2+Math.PI/8,Ie=new $(new Qe(.1,1.38,.1),e.body);Ie.position.set(Math.cos(ye)*1.88,6.78,Math.sin(ye)*1.88),Ie.rotation.y=-ye,x.add(Ie)}let Ge=new $(new Xe(2.1,2.06,.38,8),e.body);Ge.position.y=7.62,Ge.castShadow=!0,x.add(Ge);let Oe=new $(new an(.5,14,10,0,Math.PI*2,0,Math.PI*.45),e.body);Oe.position.set(-.68,8.12,.22),Oe.rotation.set(.6,.4,-.5),x.add(Oe);let Ee=new $(new Xe(.055,.07,.4,8),e.sparGrey);Ee.position.set(-.68,7.95,.22),x.add(Ee);let De=new $(new Xe(.04,.055,1.55,8),e.sparGrey);De.position.set(.15,8.58,-.3),x.add(De);let K=new $(new an(.12,10,8),c);K.position.set(.15,9.38,-.3),x.add(K);let j=new $(new Xe(.03,.04,.92,8),e.sparGrey);j.position.set(.76,8.26,.3),x.add(j),k.add(x);let ue=new Ne;ue.name="terminal",ue.position.set(-9.5,-1.55,-11.2);let Se=new $(new Qe(11.5,2.15,3.8),e.body);Se.position.y=1.08,Se.castShadow=!0,Se.receiveShadow=!0,ue.add(Se);let N=new $(new Qe(12.2,.28,4.4),e.body);N.position.y=2.28,ue.add(N);let ve=new $(new Qe(11.56,.38,3.86),e.trimGreen);ve.position.y=1.92,ue.add(ve);for(let ee=-4.6;ee<=4.6;ee+=1.25){let ye=new $(new Tt(.78,.65),e.towerGlass);ye.position.set(ee,1.05,1.92),ue.add(ye)}k.add(ue);let we=[[1.8,-6.5,.8],[3.2,-7.2,.68],[5.6,-6.5,.82],[7,-7.2,.7],[9.4,-6.5,.78],[10.8,-7.2,.68],[-12.2,-7.2,.76]];for(let[ee,ye,Ie]of we){let ke=new Ne;ke.position.set(ee,-1.55,ye);let et=new $(new Xe(.14*Ie,.18*Ie,.75*Ie,8),h);et.position.y=.37*Ie;let It=new $(new ai(.95*Ie,2*Ie,12),e.treeGreen);It.position.y=1.55*Ie,It.castShadow=!0;let _n=new $(new ai(.72*Ie,1.65*Ie,12),e.treeGreen);_n.position.y=2.55*Ie,_n.castShadow=!0,ke.add(et,It,_n),k.add(ke)}let Ue=new Ne;Ue.name="windsock",Ue.position.set(-18.8,-1.55,-8.8);for(let ee=0;ee<6;ee++){let Ie=.36-ee*.03,ke=.36-(ee+1)*.03,et=new $(new Xe(ke,Ie,.92,14),ee%2===0?e.body:e.sockOrange);et.position.y=.92*.5+ee*.92,et.castShadow=!0,Ue.add(et)}let Me=new Ne;Me.position.set(0,5.52,0);for(let ee=0;ee<4;ee++){let ye=.24-ee*.03,Ie=.24-(ee+1)*.03,ke=new $(new Xe(Ie,ye,.36,12),ee%2===0?e.sockOrange:e.body);ke.rotation.z=Math.PI/2,ke.position.set(-.22-ee*.35,-ee*.03,0),Me.add(ke)}Ue.add(Me),k.add(Ue),t.add(k);function xe({frameIndex:ee=60,belt:ye=0,camBelt:Ie=null}={}){let ke=Ie??ye,et=R-.8,It=Ut=>{let Rt=Ut;for(;Rt<E+.6;)Rt+=et;for(;Rt>y-.6;)Rt-=et;return Rt},_n=(ke%U+U)%U;for(let Ut of X){let Rt=i.edge_light_x0_at_belt_0+Ut.idx*U-_n;Ut.g.position.x=Rt,Ut.g.visible=Rt>E+.5&&Rt<y-.5}for(let Ut of fe){let Rt=i.edge_light_x0_at_belt_0+Ut.idx*U-_n;Ut.m.position.x=Rt,Ut.m.visible=Rt>E+.5&&Rt<y-.5}let ln=ee<25||ee>=372;ne.visible=!ln,_e.visible=ln;let Hi=ke-1.467,wr=(i.piano_key_x_f1035[0]+i.piano_key_x_f1035[1])*.5,Jn=8*Pe,qt=wr-(Hi%Jn+Jn)%Jn;qt<E+2.5&&(qt+=Jn),qt>y-2.5&&(qt-=Jn),ee>=372&&ee<=400&&(qt=1.8-(ee-380)*.2),_e.position.x=qt,_e.visible=ln&&qt>E+2.5&&qt<y-2.5;let Tr=(Hi%Pe+Pe)%Pe;for(let Ut of H){let Rt=i.centre_dash_x0_f1035+Ut.idx*Pe-Tr;Ut.m.position.x=Rt;let Ar=_e.visible&&Math.abs(Rt-qt)<Te*.5+i.centre_dash_length*.5+.6;Ut.m.visible=ln&&!Ar&&Rt>E+1.8&&Rt<y-1.8}W.rotation.z=ke/.56,Me.rotation.z=Math.sin(ee*.12)*.05}return{group:t,deskGroup:d,beltHousing:S,airportProps:k,plaqueGroup:ae,update:xe}}var xu=1.834,yu=5.796,Ia=8.5;function Vg(){let t=new Uint8Array(196608),n=[110,166,232],s=[245,174,118];for(let o=0;o<192;o++){let a=o/191*2-1;for(let c=0;c<256;c++){let l=c/255*2-1,h=Math.hypot((l-.04)/.62,(a-.25)/.4),d=Math.hypot((l+.34)/.34,(a-.05)/.24),m=Math.min(1,Math.exp(-h*h*1.35)*.92+Math.exp(-d*d*2)*.55),p=Math.hypot((l-.02)/.68,(a+.26)/.42),_=Math.min(1,Math.exp(-p*p*1.25)*.88),u=Math.max(0,1-Math.pow(Math.max(0,(Math.abs(l)-.62)/.38),2)),g=Math.max(0,1-Math.pow(Math.max(0,(Math.abs(a)-.62)/.38),2)),f=u*g,S=m*f,E=_*f*(1-S*.6),y=1-(1-S)*(1-E),R=243,T=241,D=237;if(y>1e-4){let v=S*(1-E),M=E;R=(n[0]*v+s[0]*M)/y,T=(n[1]*v+s[1]*M)/y,D=(n[2]*v+s[2]*M)/y}let B=(o*256+c)*4;t[B]=Math.round(Math.min(255,Math.max(0,R))),t[B+1]=Math.round(Math.min(255,Math.max(0,T))),t[B+2]=Math.round(Math.min(255,Math.max(0,D))),t[B+3]=Math.round(Math.min(255,Math.max(0,y*255)))}}let r=new Sn(t,256,192,Pt);return r.colorSpace=Et,r.minFilter=Zt,r.magFilter=Zt,r.needsUpdate=!0,r}function vu(i,{dashCount:e=26,dashFrac:t=.56,radius:n=.017,hotStartX:s=null,withArrows:r=!1,zOff:o=0}){let a=new Ne,c=new Je(2710968),l=new Je(8171762),h=new Je(15105058),d=new Je(16234837),m=i.length*e,p=new Xe(n,n,1,6),_=new mt({color:16777215}),u=new mn(p,_,m);u.frustumCulled=!1,u.instanceMatrix.setUsage(Sa);let g=new ot().makeScale(0,0,0);for(let C=0;C<m;C++)u.setMatrixAt(C,g),u.setColorAt(C,c);u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),a.add(u);let f=null;if(r){let C=i.length*2,F=new ai(n*2.8,n*6.5,4);F.rotateZ(Math.PI/2);let U=new mt({color:2710968});f=new mn(F,U,C),f.frustumCulled=!1,f.instanceMatrix.setUsage(Sa);for(let X=0;X<C;X++)f.setMatrixAt(X,g);f.instanceMatrix.needsUpdate=!0,a.add(f)}let S=i.map((C,F)=>({curve:C,isCore:C.userData?.isCore||!1,phaseOffset:F*.17%1})),E=new P,y=new P,R=new P,T=new P,D=new P(1,1,1),B=new Jt,v=new ot,M=new Kt,I=new P(0,1,0),O=new P(1,1,1);function W(C,F=1){if(a.visible=F>.01,!a.visible)return;let U=1/e,X=0,z=0;for(let re of S){for(let ne=0;ne<e;ne++){let fe=((ne*U+C+re.phaseOffset)%1+1)%1,_e=Math.min(.999,fe+U*t);if(fe>F||_e-fe<.004){u.setMatrixAt(X++,g);continue}let Te=Math.min(_e,F);re.curve.getPoint(fe,E),re.curve.getPoint(Te,y),R.subVectors(y,E);let Be=R.length();if(Be<.005){u.setMatrixAt(X++,g);continue}T.copy(E).lerp(y,.5),T.z+=o,D.set(1,Be,1),B.setFromUnitVectors(I,R.divideScalar(Be)),v.compose(T,B,D),u.setMatrixAt(X,v);let Pe=ne%2===0;re.isCore&&s!=null&&T.x<s?u.setColorAt(X,Pe?h:d):u.setColorAt(X,Pe?c:l),X++}if(f)for(let ne=0;ne<2;ne++){let fe=((.22+ne*.48+C*.65+re.phaseOffset)%1+1)%1;if(fe>F||fe<.04||fe>.96){f.setMatrixAt(z++,g);continue}re.curve.getPoint(fe,E),re.curve.getPoint(Math.min(.999,fe+.015),y),R.subVectors(y,E).normalize(),T.copy(E),T.z+=o+.005,M.set(0,0,Math.atan2(R.y,R.x)+Math.PI),B.setFromEuler(M),v.compose(T,B,O),f.setMatrixAt(z++,v)}}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),f&&(f.instanceMatrix.needsUpdate=!0)}return{group:a,update:W}}function Mu(i=.088){let e=new Ne,t=new $(new bn(i*1.32,24),new mt({color:15755818,side:nt})),n=new $(new bn(i,24),new mt({color:16777215,side:nt}));return n.position.z=.004,e.add(t,n),e}function Eu(i,e=1){let t=new Ne,n=new mt({color:i,side:nt}),s=new $(new Tt(.18,1),n),r=new wt;r.moveTo(0,.32*e),r.lineTo(-.28,0),r.lineTo(.28,0),r.closePath();let o=new $(new Gt(r),n);t.add(s,o);function a(c){let l=Math.max(.22,c),h=Math.max(.05,l-.28);s.scale.set(1,h,1),s.position.y=e*(h*.5),o.position.y=e*h}return a(1),{group:t,setLength:a}}function Su(i){let e=new Ne;e.name="airflow_and_pressure";let t=new Ne;t.name="engine_airflow",t.position.set(0,xu,yu+.035);let n=(O,W=!1)=>{let C=new wi(O.map(([F,U])=>new P(F,U,0)));return C.userData={isCore:W},C},s=[n([[9.4,.9],[7.2,.87],[6.2,.86],[5.1,.9],[4.1,.85],[2.9,.8],[.4,.74]],!1),n([[9.4,.66],[7.2,.67],[6.2,.72],[5.1,.79],[4.1,.74],[2.9,.68],[.4,.62]],!1),n([[9.4,.44],[7.2,.48],[6.2,.56],[5.1,.69],[4.1,.64],[2.9,.56],[.4,.5]],!1),n([[9.4,.22],[7.2,.25],[6.1,.34],[5.4,.42],[4.7,.37],[4.25,.4],[3.65,.47],[3,.36],[2.3,.22],[.4,.17]],!0),n([[9.4,-.22],[7.2,-.25],[6.1,-.34],[5.4,-.42],[4.7,-.37],[4.25,-.4],[3.65,-.47],[3,-.36],[2.3,-.22],[.4,-.17]],!0),n([[9.4,-.44],[7.2,-.48],[6.2,-.56],[5.1,-.69],[4.1,-.64],[2.9,-.56],[.4,-.5]],!1),n([[9.4,-.66],[7.2,-.67],[6.2,-.72],[5.1,-.79],[4.1,-.74],[2.9,-.68],[.4,-.62]],!1),n([[9.4,-.9],[7.2,-.87],[6.2,-.86],[5.1,-.9],[4.1,-.85],[2.9,-.8],[.4,-.74]],!1)],r=vu(s,{dashCount:24,dashFrac:.62,radius:.021,hotStartX:4.35,withArrows:!1,zOff:0});t.add(r.group);let o=[],a=new an(.068,16,12),c=new mt({color:16777215}),l=[0,1,2,5,6,7],h=[0,.14,.28,.08,.22,.34];for(let O=0;O<6;O++){let W=new $(a,c);t.add(W),o.push({mesh:W,curve:s[l[O]],stagger:h[O]})}let d=Mu(.075);d.position.z=.04,t.add(d),e.add(t);let m=new Ne;m.name="wing_pressure_card";let p=-.68,_=3.28;m.position.set(p,_,Ia-.025);let u=10.6,g=6.6,f=new mt({map:Vg(),transparent:!0,depthWrite:!1,side:nt}),S=new $(new Tt(u,g),f);m.add(S);let E=[],y=[2.25,1.75,1.3,.9,.56,.28,-.38,-.78,-1.2,-1.66,-2.15];for(let O of y){let W=[];for(let F=0;F<15;F++){let X=5.4-F/14*10.8,z=Math.exp(-Math.abs(O)*.62),re=(O>=0?1.05:-.45)*.58*z*Math.exp(-Math.pow((X-.35)/1.95,2)),ne=-.68*Math.exp(-Math.abs(O)*.24)*(1/(1+Math.exp((X+.5)*.75))),fe=.24*Math.exp(-Math.abs(O)*.3)*(1/(1+Math.exp(-(X-1.5)*.6)));W.push(new P(X,O+re+ne+fe,.045))}E.push(new wi(W))}let R=vu(E,{dashCount:24,dashFrac:.64,radius:.028,hotStartX:null,withArrows:!0,zOff:0});m.add(R.group);let T=Mu(.115);T.position.z=.075,m.add(T);let D=new Ne;D.position.set(.05,.02,.09);let B=Eu(2914898,1),v=Eu(3553856,-1);D.add(B.group,v.group),m.add(D),e.add(m);let M={heroEngineBall:new P,heroWingBall:new P,liftTip:new P,weightTip:new P};function I(O,W=null){let C=O.engineAirProgress;if(t.visible=C>.01,t.visible){let U=O.f*.012%1;r.update(U,C);let X=O.f>=420&&O.f<=575;for(let z of o)if(z.mesh.visible=X,X){let re=((O.f-420)*.0085+z.stagger)%1;z.curve.getPoint(re,z.mesh.position),z.mesh.position.z=.03}if(d.visible=O.f>=418&&O.f<=575,d.visible){let z=.14+O.coreParcelS*.78;s[3].getPoint(Math.min(.98,Math.max(.02,z)),d.position),d.position.z=.05,M.heroEngineBall.set(d.position.x,xu+d.position.y,yu+.08)}}let F=O.pressureCardScale;if(m.visible=F>.01,m.visible){m.scale.set(F,F,1);let U=O.f*.009%1;R.update(U,O.pressureStreamGrow);let X=O.f>=706&&O.f<=885;if(T.visible=X,X){let re=O.f<868?(O.f-706)/162:(O.f-868)/80,ne=Math.min(.96,Math.max(.04,re*.88+.06));E[5].getPoint(ne,T.position),T.position.z=.08,M.heroWingBall.set(p+T.position.x*F,_+T.position.y*F,Ia+.08)}let z=O.f>=748&&O.f<=885;if(D.visible=z,z){let re=W??O.pitchRad;D.rotation.z=-re;let ne=1.32,fe=ne*Math.min(1.02,O.liftKn/686);v.setLength(ne),B.setLength(fe),M.liftTip.set(p+.05,_+fe+.14,Ia+.1),M.weightTip.set(p+.05,_-ne-.14,Ia+.1)}}}return{group:e,engineAirGroup:t,pressureCard:m,anchors:M,update:I}}var Pa=4.68,La=2.13,sl=2.138;function Ts(i){if(i>=-7.1&&i<=11.4)return{yc:Pa,ry:La,rz:sl};if(i>11.4){let a=Math.min(1,Math.max(0,(i-11.4)/5.950000000000001)),c=Math.pow(Math.max(0,1-Math.pow(a,2.15)),.54);return{yc:Pa-1.12*Math.pow(a,1.55),ry:Math.max(.02,La*c),rz:Math.max(.02,sl*c*(1-.03*a))}}let e=Math.min(1,Math.max(0,(-7.1-i)/(21.15-7.1))),t=Pa+La-.56*Math.pow(e,1.35),n=Pa-La+3.25*Math.pow(e,1.45),s=(t+n)*.5,r=Math.max(.11,(t-n)*.5),o=Math.max(.11,sl*(1-.94*Math.pow(e,1.32)));return{yc:s,ry:r,rz:o}}function Wg(i){let n=i[0],r=i[i.length-1]-n,o=document.createElement("canvas");o.width=4096,o.height=2048;let a=document.createElement("canvas");a.width=4096,a.height=2048;let c=document.createElement("canvas");c.width=4096,c.height=2048;let l=o.getContext("2d"),h=a.getContext("2d"),d=c.getContext("2d"),m=l.createImageData(4096,2048),p=h.createImageData(4096,2048),_=d.createImageData(4096,2048),u=m.data,g=p.data,f=_.data;for(let v=0;v<2048;v++){let I=(1-v/2047)*Math.PI*2,O=Math.cos(I),W=Math.max(0,-O),C=Math.pow(W,1.35)*.24,F=244*(1-C)+178*C,U=245*(1-C)+183*C,X=242*(1-C)+188*C;for(let z=0;z<4096;z++){let re=z/4095,ne=n+re*r,fe=F,_e=U,Te=X,Be=96,Pe=128;if(Math.abs((ne+30)%3.5-1.75)<.015&&ne>-16&&ne<13.5&&(fe-=7,_e-=7,Te-=6,Pe=114),ne<12.65&&ne>-19.2){let k=ne<-7.1?Math.min(.28,(-7.1-ne)/12*.28):0,se=-.18+k,ie=-.33+k,be=Math.abs(O-se)-.08,ze=Math.abs(O-ie)-.018,L=Math.max(1-Math.min(1,Math.max(0,(be+.008)/.016)),1-Math.min(1,Math.max(0,(ze+.006)/.012)));L>0&&(fe=fe*(1-L)+38*L,_e=_e*(1-L)+104*L,Te=Te*(1-L)+74*L,Be=Math.round(96*(1-L)+112*L))}let H=(v*4096+z)*4;u[H]=Math.round(fe),u[H+1]=Math.round(_e),u[H+2]=Math.round(Te),u[H+3]=255,g[H]=Be,g[H+1]=Be,g[H+2]=Be,g[H+3]=255,f[H]=Pe,f[H+1]=Pe,f[H+2]=Pe,f[H+3]=255}}l.putImageData(m,0,0),h.putImageData(p,0,0),d.putImageData(_,0,0);let S=(7.1-n)/r,E=(10.75-n)/r,y=(S+E)*.5*4096,R=(v,M,I,O=!1)=>{let C=(1-(O?.852:.148))*2048;v.save(),v.translate(y,C);let F=O?-1.394:1.394,U=O?2:-2;v.scale(F,U);let X=-98,z=11.5;((_c)=>{if(typeof Path2D==='undefined')return;const _s=(z*2.3)/836.7;_c.save();_c.translate(X,0);_c.scale(_s,_s);_c.translate(-502.45,-490.85);const _pa=_c.globalAlpha;_c.fillStyle=M;_c.globalAlpha=_pa*0.44;_c.fill(new Path2D('M915.1 474.5L914.1 456.9L912.7 442.8L908.5 414.9L905.7 401.1L901.5 384.0L893.3 357.0L887.2 340.4L881.8 327.4L874.4 311.4L868 298.8L861.1 286.4L852 271.4L836 248.1L825.2 234.2L814.1 221.0L752 254.0L762.1 264.7L769.8 273.6L779.1 285.1L786.1 294.6L799.1 314.3L805.1 324.4L812.1 337.4L818.5 350.7L823.2 361.5L828.5 375.3L832.4 386.4L835.8 397.7L839.6 412.0L844.3 435.1L846.7 452.6L848.3 470.3L848.9 487.9L848.7 502.7L847.6 520.4L845.6 537.9L843.3 552.5L839.6 569.8L835 586.9L829.5 603.7L823.2 620.3L817.2 633.8L809.3 649.6L800.6 665.0L791.1 679.9L781.1 694.0L833 733.0L842.2 720.5L852 705.8L861.1 690.7L869.6 675.3L877.4 659.5L884.5 643.3L890.9 626.9L896.6 610.2L901.5 593.2L905.7 576.1L909.2 558.8L911.8 541.4L913.8 523.8L914.8 509.8L915.3 492.1Z'));_c.globalAlpha=_pa;_c.fill(new Path2D('M637.4 189.2L735.1 138.4L719.3 128.9L700 118.4L680.2 108.9L659.9 100.5L639.2 93.1L618.1 86.9L596.8 81.7L575.1 77.7L553.4 74.9L531.5 73.1L509.5 72.5L487.5 73.1L465.6 74.8L443.8 77.7L422.2 81.7L400.8 86.8L379.8 93.0L355.6 101.7L335.4 110.3L312.4 121.6L290.2 134.3L271.7 146.3L251 161.4L234.1 175.4L217.9 190.2L200 208.6L183.2 228.0L169.8 245.4L155.4 266.6L144.1 285.4L133.8 304.8L123 328.1L115 348.6L109.1 365.9L103.9 383.5L98.8 404.8L94.8 426.4L91.9 448.2L90.4 466.5L89.6 488.4L89.8 506.8L91.2 528.7L93.2 546.9L96.6 568.6L101.1 590.1L106.8 611.3L112.4 628.8L120.1 649.4L128.8 669.5L136.9 685.9L147.6 705.2L157.2 720.7L169.6 738.9L183 756.3L197.3 773.0L209.8 786.4L222.9 799.1L239.4 813.7L256.6 827.4L271.4 838.1L289.9 850.1L308.9 861.1L325.2 869.5L345.2 878.6L362.2 885.4L379.5 891.4L397 896.7L414.7 901.2L436.3 905.6L454.4 908.4L457.6 908.8L477 909.2L489.6 908.4L502.3 906.4L515 903.4L528.2 899.1L540.5 894.1L552.2 888.1L563.4 881.2L574.4 873.2L582.9 865.9L590.7 858.1L597.6 849.9L603.9 840.9L608.9 832.2L613.1 822.9L616 813.5L617.7 804.7L618.2 798.1L618.1 791.7L616 777.4L616 547.0L617.2 542.8L618.4 541.3L622.4 539.7L625.3 539.4L629.3 540.4L635.2 542.9L643.1 547.2L654.6 554.0L662 559.0L671.3 566.6L682 578.0L692.2 591.1L698 601.0L701.7 610.9L706.4 631.1L708.5 643.4L709.1 652.3L708.7 664.2L707 679.0L704.8 690.0L700 709.0L713.4 689.3L721.5 674.9L725.4 666.6L728 660.0L732.1 645.8L734.2 635.9L735.7 626.1L737 606.6L736.5 587.6L735.4 579.3L733.3 569.6L728.6 553.6L723.3 538.9L718.4 527.6L710.2 511.8L705.7 505.1L694 490.0L639.6 423.1L625.6 404.5L620.4 395.8L617.4 386.3L616.3 380.0L616 372.0L576 372.0L576 717.8L575.6 721.0L574.6 723.9L572.7 726.8L570.2 729.1L567.2 730.8L563.9 731.6L560.3 731.7L551.1 730.0L541.9 729.0L525.5 728.8L516.5 729.5L506.6 731.0L497.4 732.9L487.6 735.5L477.8 738.8L468.3 742.7L459 747.1L449.4 752.4L441.4 757.5L433.3 763.4L415.8 778.6L412 781.1L408 783.1L400.5 785.5L392.6 786.4L384.8 785.8L377.2 783.5L363.6 777.0L348.9 769.1L336.5 761.6L322.7 752.3L311.1 743.6L298.3 733.0L287.5 723.2L275.8 711.5L266 700.7L255.2 687.7L245.3 674.3L237.3 662.2L228.7 648.0L221.8 635.2L214.7 620.2L209 606.7L203.4 591.2L199.1 577.3L194.9 561.2L191.9 546.9L189.3 530.6L187.8 516.1L186.7 499.2L186.6 482.6L187.2 468.0L188.6 451.4L190.6 437.1L193.6 420.7L196.9 406.6L201.5 390.6L206.2 376.9L212.3 361.4L218.2 348.1L225.9 333.1L234.2 318.7L242.1 306.4L252 292.6L262.3 279.6L271.9 268.7L283.5 256.7L294 246.8L306.9 235.8L320.1 225.6L332.1 217.3L346.5 208.4L361 200.3L374.1 193.9L389.3 187.2L402.9 182.1L419 176.9L435.1 172.6L449.3 169.5L466 166.7L482.5 164.8L497.1 163.8L513.7 163.6L528.2 164.0L545.1 165.3L561.6 167.5L575.9 170.1L592 173.8L606.1 177.8L621.8 183.1Z'));_c.restore();})(v),v.font='700 28px "Segoe UI", "Helvetica Neue", Arial, sans-serif',v.textBaseline="middle",v.textAlign="left";let re=["C","A","N","T","U","S"],ne=X+24;for(let fe of re)v.fillText(fe,ne,1),ne+=v.measureText(fe).width+6.5;v.font='600 9.5px "Consolas", "Courier New", monospace',v.globalAlpha=.72,v.fillText("WING 29 \xB7 AEROSPACE TWIN",X+24,19),v.restore()};R(l,"#1f4438",null,!1),R(l,"#1f4438",null,!0),R(h,"#8a8a8a",null,!1),R(h,"#8a8a8a",null,!0),R(d,"#929292",null,!1),R(d,"#929292",null,!0);let T=new bi(o);T.colorSpace=Et,T.wrapS=pn,T.wrapT=ri,T.anisotropy=8;let D=new bi(a);D.wrapS=pn,D.wrapT=ri,D.anisotropy=8;let B=new bi(c);return B.wrapS=pn,B.wrapT=ri,B.anisotropy=8,{mapTex:T,roughTex:D,bumpTex:B}}function Xg(){let t=new Uint8Array(131072);for(let s=0;s<256;s++){let r=s/255;for(let o=0;o<128;o++){let a=o/127,c=r+(a-.5)*.04,l=c>.34;c>.45&&c<.54&&(l=!1);let h=(s*128+o)*4;l?(t[h]=38,t[h+1]=104,t[h+2]=74):(t[h]=244,t[h+1]=245,t[h+2]=242),t[h+3]=255}}let n=new Sn(t,128,256,Pt);return n.colorSpace=Et,n.needsUpdate=!0,n}function bu(i,e,t){let n=new wt,s=i*.5,r=e*.5,o=Math.min(t,s,r);return n.moveTo(-s+o,-r),n.lineTo(s-o,-r),n.quadraticCurveTo(s,-r,s,-r+o),n.lineTo(s,r-o),n.quadraticCurveTo(s,r,s-o,r),n.lineTo(-s+o,r),n.quadraticCurveTo(-s,r,-s,r-o),n.lineTo(-s,-r+o),n.quadraticCurveTo(-s,-r,-s+o,-r),n}function wu(i,e){let t=new Ne;t.name="fuselage",t.userData.dragPart="fuselage";let n=[];for(let F=-21.15;F<=-7.1;F+=.55)n.push(F);for(let F=-6.5;F<=11.4;F+=1.2)n.push(F);n[n.length-1]<11.39&&n.push(11.4);for(let F=1;F<=20;F++){let U=F/20;n.push(11.4+(17.35-11.4)*Math.sin(U*Math.PI*.5))}let s=72,r=[],o=[],a=[],c=n[0],l=n[n.length-1];for(let F=0;F<n.length;F++){let U=n[F],X=(U-c)/(l-c),{yc:z,ry:re,rz:ne}=Ts(U);for(let fe=0;fe<=s;fe++){let _e=fe/s,Te=_e*Math.PI*2,Be=z+re*Math.cos(Te),Pe=ne*Math.sin(Te);r.push(U,Be,Pe),o.push(X,_e)}}let h=s+1;for(let F=0;F<n.length-1;F++)for(let U=0;U<s;U++){let X=F*h+U,z=(F+1)*h+U,re=(F+1)*h+U+1,ne=F*h+U+1;a.push(X,re,z,X,ne,re)}let d=new ct;d.setAttribute("position",new $e(r,3)),d.setAttribute("uv",new $e(o,2)),d.setIndex(a),d.computeVertexNormals();let{mapTex:m,roughTex:p,bumpTex:_}=Wg(n),u=new yt({map:m,roughnessMap:p,bumpMap:_,bumpScale:.006,roughness:1,metalness:.05}),g=new $(d,u);g.name="fuselage_skin_native_cantus",g.userData.dragPart="fuselage",g.castShadow=!0,g.receiveShadow=!0,t.add(g);let f=new $(new Xe(.1,.12,.35,14),e.trackDark);f.rotation.z=Math.PI/2,f.position.set(-21.05,6.08,0),t.add(f);let S=new Gt(bu(.21,.32,.075)),E=new Ne;E.name="cabin_windows";for(let F of[1,-1])for(let U=0;U<43;U++){if(U===24||U===32)continue;let X=i.window_x0+U*i.window_pitch,z=i.window_y,re=Ts(X),ne=Math.max(-.92,Math.min(.92,(z-re.yc)/re.ry)),fe=re.rz*Math.sqrt(Math.max(.04,1-ne*ne)),_e=Ts(X+.3),Te=Ts(X-.3),Be=(_e.rz-Te.rz)/.6,Pe=new $(S,e.windowDark);Pe.position.set(X,z,F*(fe+.012)),Pe.rotation.y=F>0?Math.atan(Be):Math.PI-Math.atan(Be),Pe.rotation.x=-F*Math.asin(ne)*.8,E.add(Pe)}t.add(E);let y=(F,U,X,z,re=1)=>{let ne=[],_e=bu(X,z,Math.min(X,z)*.16).getPoints(6);for(let Te of _e){let Be=F+Te.x,Pe=U+Te.y,Q=Ts(Be),H=Math.max(-.95,Math.min(.95,(Pe-Q.yc)/Q.ry)),k=re*(Q.rz*Math.sqrt(Math.max(.02,1-H*H))+.015);ne.push(new P(Be,Pe,k))}for(let Te=0;Te<ne.length;Te++){let Be=ne[Te],Pe=ne[(Te+1)%ne.length],Q=Be.distanceTo(Pe);if(Q<1e-4)continue;let H=new $(new Xe(.016,.016,Q,6),e.doorLine);H.position.copy(Be).lerp(Pe,.5),H.quaternion.setFromUnitVectors(new P(0,1,0),Pe.clone().sub(Be).normalize()),t.add(H)}};for(let F of[1,-1])y(i.window_x0+24*i.window_pitch,4.65,.56,1.05,F),y(i.window_x0+32*i.window_pitch,4.65,.56,1.05,F),y(12.25,4.45,.88,1.72,F),y(-12.75,4.88,.78,1.56,F);let R=(F,U)=>{let X=[];for(let[re,ne]of F){let fe=Ts(re),_e=Math.max(-.95,Math.min(.95,(ne-fe.yc)/fe.ry)),Te=U*(fe.rz*Math.sqrt(Math.max(.01,1-_e*_e))+.022);X.push(re,ne,Te)}let z=new ct;z.setAttribute("position",new $e(X,3)),z.setIndex(U>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),z.computeVertexNormals(),t.add(new $(z,e.cockpitGlass))};for(let F of[1,-1])R([[15.32,4.46],[15.78,4.3],[15.66,4.78],[15.22,4.92]],F),R([[14.7,4.54],[15.24,4.48],[15.16,4.96],[14.64,4.98]],F),R([[14.12,4.6],[14.6,4.56],[14.54,4.95],[14.1,4.86]],F);let T=new Vn(1.05,7.8,10,20);T.rotateZ(Math.PI/2),T.scale(1,.52,1.98);let D=new $(T,e.body);D.position.set(.3,2.66,0),D.castShadow=!0,D.receiveShadow=!0,t.add(D);let B=new Ne;B.name="empennage";let v=F=>{let U=(F-6.55)/5.590000000000001,X=-14.7+(-18.44- -14.7)*U,z=-19.85+(-20.51- -19.85)*U,re=.26*(1-.55*U),ne=[],fe=12;for(let _e=0;_e<=fe;_e++){let Te=_e/fe;ne.push([X+(z-X)*Te,re*Math.sin(Math.pow(Te,.72)*Math.PI)])}for(let _e=fe-1;_e>0;_e--){let Te=_e/fe;ne.push([X+(z-X)*Te,-re*Math.sin(Math.pow(Te,.72)*Math.PI)])}return ne};{let F=[6.55,7.8,9.2,10.6,12.14],U=v(F[0]).length,X=[],z=[],re=[];for(let H=0;H<F.length;H++){let k=(F[H]-F[0])/(F[F.length-1]-F[0]),se=v(F[H]);for(let ie=0;ie<U;ie++)X.push(se[ie][0],F[H],se[ie][1]),z.push(ie/U,k)}for(let H=0;H<F.length-1;H++)for(let k=0;k<U;k++){let se=(k+1)%U,ie=H*U+k,be=H*U+se,ze=(H+1)*U+se,L=(H+1)*U+k;re.push(ie,ze,be,ie,L,ze)}let ne=(F.length-1)*U,_e=v(F[F.length-1]).reduce((H,k)=>H+k[0],0)/U,Te=X.length/3;X.push(_e,F[F.length-1],0),z.push(.5,1);for(let H=0;H<U;H++)re.push(Te,ne+(H+1)%U,ne+H);let Be=new ct;Be.setAttribute("position",new $e(X,3)),Be.setAttribute("uv",new $e(z,2)),Be.setIndex(re),Be.computeVertexNormals();let Pe=new yt({map:Xg(),roughness:.42,metalness:.04}),Q=new $(Be,Pe);Q.castShadow=!0,Q.receiveShadow=!0,B.add(Q)}for(let F of[1,-1]){let U=new wt;U.moveTo(-15.65,0),U.lineTo(-18.25,6.25*F),U.lineTo(-19.55,6.25*F),U.lineTo(-20.05,0),U.closePath();let X=new on(U,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});X.rotateX(-Math.PI/2);let z=new $(X,e.body);z.position.set(0,6.08,0),z.rotation.x=F*.07,z.castShadow=!0,z.receiveShadow=!0,B.add(z)}t.add(B);for(let[F,U,X]of[[6.4,6.96,1],[-4.8,6.95,.8]]){let z=new $(new Qe(.42*X,.32*X,.04),e.body);z.position.set(F,U,0),z.rotation.z=.25,t.add(z)}let M=new Ne;M.name="wheel_bay_cutaway";let I=new $(new Qe(2.75,1.38,1.65),e.ribGrey);I.position.set(-.22,3,1.35),M.add(I);for(let F of[-1.25,-.55,.25,.92]){let U=new $(new Qe(.08,1.32,.72),e.sparGrey);U.position.set(F,3.02,1.88),M.add(U)}let O=new $(new Qe(2.82,.09,1.4),e.cutGrey);O.position.set(-.22,3.68,1.72),M.add(O);let W=[[-1.58,2.38],[-1.58,3.7],[1.18,3.7],[1.18,2.38],[.35,2.32],[-.65,2.32]];return M.add($n(W,2.22,e.cutOrange,.048,!0)),t.add(M),{group:t,fusMesh:g,tailGroup:B,wheelBay:M,brandMeta:{nativeBaked:!0,surface:"forward_upper_fuselage_cylinder",starboardCenter:[8.925,5.95,1.715],starboardNormal:[0,.598,.802],portCenter:[8.925,5.95,-1.715],xRangeM:[7.1,10.75],marginPct:32}}}function Tu(i){let e=Math.max(0,Math.min(1,i)),t=new Je;return e<.33?t.setRGB(.15+e*1.4,.48+e*1.3,.92-e*.6):e<.66?t.setRGB(.62+(e-.33)*1.1,.9-(e-.33)*.9,.72-(e-.33)*1.8):t.setRGB(.98,.6-(e-.66)*1.4,.12),t}function Au(i){let e=Math.max(0,Math.min(1,i)),t=new Je;return e<.45?t.setRGB(.08+e*.8,.72+e*.3,.62-e*.9):e<.78?t.setRGB(.45+(e-.45)*1.6,.85-(e-.45)*1.1,.2):t.setRGB(.96,.48-(e-.78)*1.6,.18),t}function Ru(i,e){let t=new Si,n=hu(t,!0);n.hemi.intensity=1.15,n.hemi.groundColor.setHex(2635325),n.key.intensity=1.75,n.fill.intensity=.72,n.rim.intensity=.58;let s=lu(),r=new Ne;r.name="wing29_world",t.add(r);let o=_u(i,s);o.deskGroup.traverse(H=>{H.isMesh&&H.material&&H.material.map&&(H.material=new yt({color:1779760,roughness:.78,metalness:.14}))}),o.plaqueGroup&&(o.plaqueGroup.visible=!1),r.add(o.group);let a=new gr(78,39,2051910,1386286);a.position.y=-2.22,a.material.transparent=!0,a.material.opacity=.55,r.add(a);let c=new Ne;c.name="aircraft_root",r.add(c);let l=wu(i,s),h=du(e,s),d=il(e,s,{isCutaway:!0}),m=il(e,s,{isCutaway:!1}),p=mu(s),_=Su(s),u=(H,k)=>{H&&H.traverse(se=>{se.isMesh&&(se.userData.dragPart=k)})};u(l.group,"fuselage"),u(h.group,"wing"),u(h.flapNear?.group,"flap"),u(h.slatNear?.group,"slat"),u(d.group,"engine"),u(d.fanRotor,"engine_rotor"),u(d.coreRotor,"engine_rotor"),u(p.group,"main_gear");let g=new Ne;g.name="engine_rotor_pullout_carrier",d.fanRotor&&d.fanRotor.parent&&(d.fanRotor.parent.add(g),g.add(d.fanRotor),d.coreRotor&&g.add(d.coreRotor));let f=new Ne;f.name="fea_spar_stress_overlay";let S=[];for(let H=0;H<16;H++){let k=H/16,se=(H+1)/16,ie=2.1+k*14.2,be=2.1+se*14.2,ze=.9-(k+se)*.5*5.8,L=3.25+(k+se)*.5*.55,pe=.52*(1-k*.65),he=new mt({color:1029531,transparent:!0,opacity:.85,depthTest:!1}),ae=new $(new Qe(.32,pe,Math.abs(be-ie)*.92),he);ae.position.set(ze,L,(ie+be)*.5),ae.rotation.y=-.36,ae.renderOrder=8,f.add(ae),S.push({mesh:ae,u:(k+se)*.5})}let E=[];for(let H=0;H<5;H++){let k=.3+H*.11,se=k+.095,ie=new mt({color:16096779,transparent:!0,opacity:.78,side:nt,depthTest:!1}),be=new $(new ds(k,se,24,1,-Math.PI*.5,Math.PI),ie);be.rotation.y=Math.PI/2,be.position.set(6.18,1.834,5.796),be.renderOrder=9,f.add(be),E.push({mesh:be,frac:H/4})}f.visible=!1,c.add(f);let y=new Ne;y.name="fea_thermal_overlay";let R=[],T=[{x:6.15,r:.86,len:.55,norm:.15},{x:5.3,r:.52,len:.85,norm:.42},{x:4.3,r:.48,len:.95,norm:.98},{x:3.45,r:.5,len:.75,norm:.78},{x:2.35,r:.42,len:1.25,norm:.62}];for(let H of T){let k=new mt({color:Tu(H.norm),transparent:!0,opacity:.46,wireframe:!1,depthWrite:!1,side:nt}),se=new $(new Xe(H.r,H.r*.94,H.len,24,1,!0,0,Math.PI),k);se.rotation.z=Math.PI/2,se.position.set(H.x,1.834,5.796),se.renderOrder=7,y.add(se),R.push({mesh:se,baseNorm:H.norm})}y.visible=!1,c.add(y);let D=new Ne;D.name="skeleton_avatar_overlay";let B=new kn({color:1029531,depthTest:!1,transparent:!0,opacity:.95}),v=new mt({color:3718648,depthTest:!1}),M=new mt({color:1029531,wireframe:!0,transparent:!0,opacity:.24}),I={},O=[],W=new Ne;D.add(W),D.visible=!1,c.add(D);function C(H){if(!H||!H.joints)return;for(;D.children.length>1;)D.remove(D.children[D.children.length-1]);W.clear(),O.length=0;let k={};for(let se of H.joints){k[se.id]=se;let ie=new Ne;ie.position.set(se.pos[0],se.pos[1],se.pos[2]);let be=new $(new an(.24,12,10),v);be.renderOrder=15,ie.add(be);let ze=.72,L=new ct().setFromPoints([new P(0,0,0),new P(se.axis[0]*ze,se.axis[1]*ze,se.axis[2]*ze)]),pe=new oi(L,new kn({color:16096779,depthTest:!1}));pe.renderOrder=16,ie.add(pe),D.add(ie),I[se.id]={group:ie,basePos:new P(...se.pos)}}for(let[se,ie]of H.bones||[]){if(!k[se]||!k[ie])continue;let be=new ct().setFromPoints([new P(...k[se].pos),new P(...k[ie].pos)]),ze=new oi(be,B);ze.renderOrder=14,D.add(ze),O.push({line:ze,aId:se,bId:ie})}for(let se of H.collision_proxies||[]){let ie;se.shape==="box"?ie=new Qe(se.extents[0],se.extents[1],se.extents[2]):se.shape==="cylinder"?(ie=new Xe(se.radius,se.radius,se.length,16),ie.rotateZ(Math.PI/2)):(ie=new Vn(se.radius,se.length,6,12),ie.rotateZ(Math.PI/2));let be=new $(ie,M);be.position.set(se.center[0],se.center[1],se.center[2]),W.add(be)}}let F=new Ne;F.name="cnc_toolpath_overlay",F.visible=!1,c.add(F);function U(H){if(F.clear(),!H?.cnc_audit?.preview_paths)return;let k=(se,ie)=>{if(!se||se.length<2)return;let be=new ct().setFromPoints(se.map(L=>new P(L[0],L[1],L[2]))),ze=new oi(be,new kn({color:ie,depthTest:!1}));ze.renderOrder=12,F.add(ze)};k(H.cnc_audit.preview_paths.wing_rib_xyz,3718648),k(H.cnc_audit.preview_paths.fan_disc_xyz,16096779)}let X=new Ne,z=new mt({color:1029531,side:nt,transparent:!0,opacity:.95,depthTest:!1}),re=new $(new ds(.68,.72,48),z);re.renderOrder=20,X.add(re);for(let H=0;H<4;H++){let k=H*Math.PI*.5,se=new $(new Tt(.22,.045),z);se.position.set(Math.cos(k)*.86,Math.sin(k)*.86,0),se.rotation.z=k,se.renderOrder=20,X.add(se)}X.visible=!1,c.add(X);let ne={fuselage:{pos:[6.5,4.7,2.18],scale:1.5},wing:{pos:[-.4,3.35,8.55],scale:1.3},slat:{pos:[1.15,3.35,8.58],scale:.85},flap:{pos:[-1.85,3.2,8.58],scale:1.05},engine:{pos:[4.95,1.85,5.88],scale:1.55},engine_rotor:{pos:[6.15,1.85,5.88],scale:1.15},combustor:{pos:[4.25,1.85,5.88],scale:.95},main_gear:{pos:[-.2,1.45,3.95],scale:1.25}};c.add(l.group,h.group,d.group,m.group,p.group,_.group);let fe=new fn(new P(-1,0,0),1e3),_e=new $(new Tt(46,26),new mt({color:1029531,transparent:!0,opacity:.09,side:nt,depthWrite:!1}));_e.visible=!1,r.add(_e);let Te=new Set;c.traverse(H=>{if(H.isMesh&&H.material){let k=Array.isArray(H.material)?H.material:[H.material];for(let se of k)se.userData?.noClip||Te.add(se)}});function Be(H,k=1){if(!(H.enabled||k<.995)){for(let ie of Te)ie.clippingPlanes=[];_e.visible=!1;return}if(k<.995){let ie=-.2+k*12.8;fe.set(new P(0,-1,0),ie),_e.visible=!0,_e.position.set(0,ie,0),_e.rotation.set(Math.PI/2,0,0)}else{let ie=H.axis,be=H.pos;if(ie==="x"){let ze=-21+be*39;fe.set(new P(-1,0,0),ze),_e.position.set(ze,4.5,0),_e.rotation.set(0,Math.PI/2,0)}else if(ie==="y"){let ze=-.5+be*13;fe.set(new P(0,-1,0),ze),_e.position.set(0,ze,0),_e.rotation.set(Math.PI/2,0,0)}else{let ze=-17+be*34;fe.set(new P(0,0,-1),ze),_e.position.set(0,4.5,ze),_e.rotation.set(0,0,0)}_e.visible=!0}for(let ie of Te)ie.clippingPlanes=[fe]}let Pe=0;function Q(H,k,se){Pe+=H*(k.playing?1:0);let ie=k.n1_pct/100,be=(k.playing?1:0)*H*ie*11.5;k._fanAngle=(k._fanAngle||0)+be,k._coreAngle=(k._coreAngle||0)+be*1.9,k._belt=(k._belt||0)+(k.playing?H*(k.speed_kmh/3.6)*.22:0);let ze=di.degToRad(k.pitch_deg);c.rotation.set(di.degToRad(k.roll_deg||0),di.degToRad(k.yaw_deg||0),ze),c.position.set(k.offset_x||0,Math.max(0,k.lift_m||0)+(k.offset_y||0),k.offset_z||0);let L=k.wingspan_m/34.1;h.group.scale.set(1,1+(k.spar_web_mm-14)*.008,L);let pe=1+(k.bpr-5.7)*.048,he=k.explode;d.group.scale.set(1,pe,pe),d.group.position.set(he*2.2,1.834-he*2.2,5.796+he*3.4),m.group.scale.set(1,pe,pe),m.group.position.set(he*2.2,1.834-he*2.2,-5.796-he*3.4),l.tailGroup.position.set(-he*4.8,he*1.8,0),h.group.position.set(0,he*.6,he*2.8),p.group.position.set(0,-he*2.5,he*1.4),o.group.position.y=-he*3.2,h.update({flapDeg:k.flap_deg,slatFrac:k.slat_frac,cutOuter:k.wingCutOuter,showPressureCut:k.heatmap==="aero",gearBayOpen:k.gear_deg>5}),d.update({fanAngle:k._fanAngle,coreAngle:k._coreAngle,combustorGlow:ie>.15?Math.min(1,(ie-.1)*1.15):0,showCut:!0}),m.update({fanAngle:k._fanAngle,coreAngle:k._coreAngle,combustorGlow:0,showCut:!1}),g.position.set(k.rotor_pull_m+he*2.4,0,0),p.update({gearDeg:k.gear_deg,belt:k._belt,gearBayOpen:k.gear_deg>5}),o.update({frameIndex:645,belt:k._belt,camBelt:null});let ae=k.heatmap==="aero",te=k.heatmap==="thermal",A=k.heatmap==="stress",G=Pe*30%1050;if(_.update({f:ae?765+G%110:te?471+G%80:60,engineAirProgress:ae||te?1:0,coreParcelS:Pe*.28%1,pressureCardScale:ae?1:0,pressureStreamGrow:ae?1:0,liftKn:k.live_lift_kn||346,pitchRad:ze},ze),y.visible=te,te){let me=(k.opr-32.6)*.012;for(let de of R)de.mesh.material.color.copy(Tu(de.baseNorm*(.55+.45*ie)+me))}if(f.visible=A,A){let me=k.load_g/2.5*(14/k.spar_web_mm)*(k.wingspan_m/34.1);for(let de of S){let b=Math.pow(1-de.u,1.35)*.58*me;de.mesh.material.color.copy(Au(b))}for(let de of E){let b=(1-de.frac*.72)*(ie*ie)*.62;de.mesh.material.color.copy(Au(b))}}if(D.visible=!!k.showAvatar,W.visible=!!k.showCollisionProxies,D.visible){if(I.fowler_flap_stbd){let me=k.flap_deg/30;I.fowler_flap_stbd.group.position.copy(I.fowler_flap_stbd.basePos).add(new P(-.55*me,-.24*me,0))}if(I.slat_track_stbd&&I.slat_track_stbd.group.position.copy(I.slat_track_stbd.basePos).add(new P(.38*k.slat_frac,-.18*k.slat_frac,0)),I.core_rotor_pullout&&I.core_rotor_pullout.group.position.copy(I.core_rotor_pullout.basePos).add(new P(k.rotor_pull_m,0,0)),I.main_gear_stbd){let me=di.degToRad(k.gear_deg);I.main_gear_stbd.group.position.set(-.22,2.95-1.35*Math.cos(me),3.7-1.35*Math.sin(me))}for(let me of O){let de=I[me.aId]?.group.position,b=I[me.bId]?.group.position;if(de&&b){let x=me.line.geometry.attributes.position.array;x[0]=de.x,x[1]=de.y,x[2]=de.z,x[3]=b.x,x[4]=b.y,x[5]=b.z,me.line.geometry.attributes.position.needsUpdate=!0}}}F.visible=!!k.showCncPaths,Be(k.section,k.printLayerFrac);let q=k.selectedPart&&ne[k.selectedPart];X.visible=!!q,q&&se&&(X.position.set(q.pos[0],q.pos[1],q.pos[2]),X.scale.setScalar(q.scale),X.lookAt(se.position)),c.updateMatrixWorld(!0)}return{scene:t,worldRoot:r,aircraft:c,fuselage:l,wings:h,engine:d,gear:p,airport:o,brandMeta:l.brandMeta,loadAvatarSkeleton:C,loadCncPaths:U,update:Q}}window.__CANTUS_NATIVE_BRAND=!0;async function As(i){try{let e=await fetch(i,{cache:"no-store"});return e.ok?await e.json():null}catch{return null}}async function qg(){let i=document.getElementById("ce-canvas"),e=document.getElementById("ce-viewport"),t=document.getElementById("ce-drawer"),n=document.getElementById("ce-bottom-dock"),s=new Aa({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});s.outputColorSpace=Et,s.toneMapping=Bo,s.toneMappingExposure=1.08,s.shadowMap.enabled=!0,s.shadowMap.type=_r,s.localClippingEnabled=!0;let r=Ru(au,cu),o=new Ms(s);r.scene.environment=o.fromScene(new Ca,.04).texture,r.scene.environmentIntensity=.44,o.dispose();let a=new Ft(34,16/10,.15,360),c={target:new P(1.2,3.2,.6),spherical:new mr(41.5,1.18,.62),fly:null},l=2.4,h=96,d=.14,m=Math.PI*.488;function p(){c.spherical.radius=Math.max(l,Math.min(h,c.spherical.radius)),c.spherical.phi=Math.max(d,Math.min(m,c.spherical.phi)),c.target.y=Math.max(.3,Math.min(12,c.target.y));let A=new P().setFromSpherical(c.spherical);a.position.copy(c.target).add(A),a.position.y<.45&&(a.position.y=.45),a.lookAt(c.target),a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}function _(A,G,q=!1){let me=new P(...A),de=new P(...G);if(q){c.fly=null,c.target.copy(me),c.spherical.setFromVector3(de.clone().sub(me)),p();return}c.fly={fromT:c.target.clone(),toT:me,fromP:a.position.clone(),toP:de,t:0}}let u={mode:"orbit",playing:!0,pitch_deg:0,roll_deg:0,yaw_deg:0,lift_m:0,offset_x:0,offset_y:0,offset_z:0,flap_deg:15,slat_frac:1,gear_deg:0,rotor_pull_m:0,explode:0,wingCutOuter:!1,showAvatar:!1,showCollisionProxies:!1,showCncPaths:!1,printLayerFrac:1,section:{enabled:!1,axis:"x",pos:.55},heatmap:"none",selectedPart:null,wingspan_m:34.1,bpr:5.7,opr:32.6,spar_web_mm:14,speed_kmh:267,load_g:2.5,n1_pct:100,live_mtow_kg:7e4,live_ar:9.48,live_cl:1.86,live_thrust_kn:120.2,live_lift_kn:355,live_spar_sf:2.38,live_blade_sf:2.24,live_case_sf:2.84,live_tt4_c:1247},[g,f,S,E,y,R]=await Promise.all([As("./data/sim_bundle.json"),As("./data/mfg_bundle.json"),As("./data/mfg_paths.json"),As("./data/bom.json"),As("./data/avatar_skeleton.json"),As("./data/clash.json")]);y&&r.loadAvatarSkeleton(y),S&&r.loadCncPaths(S);let T=g?.turbofan?.nominal_static_sls?.thrust_kn??120.2,D=g?.turbofan?.nominal_static_sls?.t_t4_c??1247,B=g?.aero?.nominal_rotation_alpha14?.cl??1.86,v=g?.aero?.nominal_roll_alpha0?.cl??.88,M=g?.fea?.wing_spar?.limit_2p5g?.max_von_mises_mpa??211,I=g?.fea?.fan_blade?.nominal_100pct?.max_von_mises_mpa??392,O=g?.fea?.nacelle_thermal?.nominal_takeoff?.inconel718_sf??2.84;function W(){let A=u.wingspan_m/34.1,G=122.6*A;u.live_ar=u.wingspan_m*u.wingspan_m/G;let q=(u.wingspan_m-34.1)*340,me=(u.spar_web_mm-14)*185,de=(u.bpr-5.7)*290;u.live_mtow_kg=Math.round(7e4+q+me+de);let b=u.speed_kmh/3.6/340.29,x=u.n1_pct/100,V=1+(u.bpr-5.7)*.082,J=1+(u.opr-32.6)*.0045,ge=Math.max(.45,1-1.19*b+.7*b*b);u.live_thrust_kn=Math.max(0,T*(x*x)*V*J*ge);let ce=u.flap_deg/15*.56*(1-.14*Math.max(0,(u.flap_deg-15)/15)),Le=u.slat_frac*.14,Ae=.24+ce+Le,Ge=(B-v)/14*(u.live_ar/(u.live_ar+2))/(9.48/11.48);u.live_cl=Math.max(.05,Math.min(2.65,Ae+Ge*Math.max(0,u.pitch_deg)));let Oe=.5*1.225*Math.pow(u.speed_kmh/3.6,2);u.live_lift_kn=Oe*G*u.live_cl/1e3;let Ee=M*(u.load_g/2.5)*(u.live_mtow_kg/7e4)*Math.pow(A,1.45)*Math.pow(14/u.spar_web_mm,.52);u.live_spar_sf=503/Math.max(5,Ee);let De=I*Math.max(.02,x*x)*Math.pow(u.bpr/5.7,.28);u.live_blade_sf=880/Math.max(5,De),u.live_tt4_c=15+(D-15)*Math.pow(x,1.15)+(u.opr-32.6)*4.5,u.live_case_sf=O*(32.6/Math.max(15,u.opr))/Math.max(.35,x)}let C=A=>document.getElementById(A);function F(){let A=C("sim-mini-svg");if(!A||!g)return;let G=u.heatmap==="stress"?"stress":u.heatmap==="aero"?"aero":"thermal",q="\u6DA1\u6247\u6838\u5FC3\u7AD9\u4F4D\u538B\u6BD4\u66F2\u7EBF (OPR 32.6\xD7)",me=[],de="#0fb59b";if(G==="aero"){q="\u9AD8\u5347\u529B\u7FFC\u578B C_L(\u03B1) \u6781\u66F2\u7EBF (\u8D77\u98DE\u895F\u7FFC 15\xB0)";let x=g.aero?.polar_takeoff_15deg||[];me=x.map((V,J)=>[24+J/Math.max(1,x.length-1)*260,96-V.cl/2.6*78]),de="#38bdf8"}else if(G==="stress"){q="7075-T651 \u4E3B\u7FFC\u6881\u5C55\u5411\u51AF\u7C73\u585E\u65AF\u5E94\u529B (2.5g FEA)";let x=g.fea?.wing_spar?.limit_2p5g?.profile,V=x?.x_m||[],J=x?.vm_mpa||[],ge=Math.max(240,...J);me=V.map((ce,Le)=>[24+Le/Math.max(1,V.length-1)*260,96-J[Le]/ge*78]),de="#f59e0b"}else{q="5.7:1 \u6DA1\u6247\u7AD9\u4F4D\u603B\u538B\u6BD4\u4E0E\u70ED\u5FAA\u73AF\u5256\u9762 (0\u21929)";let x=g.turbofan?.nominal_static_sls?.stations||[];me=x.map((V,J)=>[24+J/Math.max(1,x.length-1)*260,96-Math.log10(Math.max(1,V.p_ratio))/1.6*78]),de="#0fb59b"}C("sim-chart-title").textContent=q;let b=me.map((x,V)=>`${V===0?"M":"L"}${x[0].toFixed(1)},${x[1].toFixed(1)}`).join(" ");A.innerHTML=`
      <line x1="24" y1="96" x2="286" y2="96" stroke="#2d424b" stroke-width="1"/>
      <line x1="24" y1="14" x2="24" y2="96" stroke="#2d424b" stroke-width="1"/>
      <path d="${b}" fill="none" stroke="${de}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      ${me.map(x=>`<circle cx="${x[0].toFixed(1)}" cy="${x[1].toFixed(1)}" r="2.6" fill="${de}"/>`).join("")}
    `}function U(){W(),C("kpi-thrust").textContent=`${u.live_thrust_kn.toFixed(1)} kN`,C("kpi-sf").textContent=`${u.live_spar_sf.toFixed(2)}`;let A=R?R.new_rigid_body_penetrations:0;C("kpi-bvh").textContent=`${A} \u7A7F\u6A21`,C("s-pitch").value=String(u.pitch_deg),C("v-pitch").textContent=`${u.pitch_deg.toFixed(1)}\xB0`,C("s-flap").value=String(u.flap_deg),C("v-flap").textContent=`${u.flap_deg.toFixed(1)}\xB0`,C("s-slat").value=String(Math.round(u.slat_frac*100)),C("v-slat").textContent=`${Math.round(u.slat_frac*100)}%`,C("s-gear").value=String(u.gear_deg),C("v-gear").textContent=`${Math.round(u.gear_deg)}\xB0`,C("s-pull").value=String(u.rotor_pull_m),C("v-pull").textContent=`${u.rotor_pull_m.toFixed(2)} m`,C("s-explode").value=String(Math.round(u.explode*100)),C("v-explode").textContent=`${Math.round(u.explode*100)}%`,C("inp-explode-dock").value=String(Math.round(u.explode*100)),C("val-explode-dock").textContent=`${Math.round(u.explode*100)}%`,C("inp-section-pos").value=String(Math.round(u.section.pos*100)),C("val-section-pos").textContent=`${Math.round(u.section.pos*100)}%`,C("chk-avatar").checked=u.showAvatar,C("chk-proxies").checked=u.showCollisionProxies,C("chk-wingcut").checked=u.wingCutOuter,C("p-span").value=String(u.wingspan_m),C("p-span-v").textContent=`${u.wingspan_m.toFixed(1)} m`,C("p-flap").value=String(u.flap_deg),C("p-flap-v").textContent=`${u.flap_deg.toFixed(1)}\xB0`,C("p-bpr").value=String(u.bpr),C("p-bpr-v").textContent=`${u.bpr.toFixed(2)} : 1`,C("p-opr").value=String(u.opr),C("p-opr-v").textContent=`${u.opr.toFixed(1)}\xD7`,C("p-web").value=String(u.spar_web_mm),C("p-web-v").textContent=`${u.spar_web_mm.toFixed(1)} mm`,C("cad-mtow").textContent=`${u.live_mtow_kg.toLocaleString()} kg`,C("cad-ar").textContent=u.live_ar.toFixed(2),C("cad-cl").textContent=u.live_cl.toFixed(2),C("cad-thrust").textContent=`${u.live_thrust_kn.toFixed(1)} kN`;let G=C("cad-spar-sf");G.textContent=u.live_spar_sf.toFixed(2),G.className=u.live_spar_sf<1.5?"danger":u.live_spar_sf<1.85?"warn":"ok";let q=C("cad-blade-sf");q.textContent=u.live_blade_sf.toFixed(2),q.className=u.live_blade_sf<1.5?"danger":u.live_blade_sf<1.85?"warn":"ok",C("sim-v").value=String(u.speed_kmh),C("sim-v-val").textContent=`${Math.round(u.speed_kmh)} km/h`,C("sim-g").value=String(u.load_g),C("sim-g-val").textContent=`${u.load_g.toFixed(2)} g`,C("sim-n1").value=String(u.n1_pct),C("sim-n1-val").textContent=`${Math.round(u.n1_pct)}%`,C("sim-lift-kn").textContent=`${Math.round(u.live_lift_kn)} kN`,C("sim-tt4").textContent=`${Math.round(u.live_tt4_c)} \xB0C`,C("sim-case-sf").textContent=u.live_case_sf.toFixed(2),g?.rerun_audit&&(C("sim-rerun-dev").textContent=`${g.rerun_audit.max_dev_pct.toFixed(3)}%`);let me=Math.min(u.live_spar_sf,u.live_blade_sf,u.live_case_sf),de=C("sim-sf-badge");de.textContent=me<1.5?`\u7ED3\u6784\u8D85\u9650\u544A\u8B66 \xB7 SF ${me.toFixed(2)}`:`\u5B89\u5168\u88D5\u5EA6\u5145\u88D5 \xB7 SF ${me.toFixed(2)}`,de.classList.toggle("is-danger",me<1.5),document.querySelectorAll("[data-heat]").forEach(J=>J.classList.toggle("active",J.dataset.heat===u.heatmap));let b=C("ce-field-legend");u.heatmap==="none"?b.hidden=!0:(b.hidden=!1,u.heatmap==="aero"?(C("fl-title").textContent="\u6C14\u52A8\u538B\u529B\u7CFB\u6570 C_p (\u8D77\u98DE\u9AD8\u5347\u529B)",C("fl-lo").textContent="-2.4",C("fl-mid").textContent="-0.4",C("fl-hi").textContent="+1.0"):u.heatmap==="thermal"?(C("fl-title").textContent="\u6DA1\u6247\u70ED\u8D1F\u8377\u6E29\u5EA6\u573A (\xB0C)",C("fl-lo").textContent="15\xB0C",C("fl-mid").textContent="620\xB0C",C("fl-hi").textContent=`${Math.round(u.live_tt4_c)}\xB0C`):(C("fl-title").textContent="\u4E3B\u7FFC\u6881/\u53F6\u7247\u51AF\u7C73\u585E\u65AF\u5E94\u529B (MPa)",C("fl-lo").textContent="0",C("fl-mid").textContent="250",C("fl-hi").textContent="503")),document.querySelectorAll(".ce-mode-btn").forEach(J=>{let ge=J.dataset.mode===u.mode||J.dataset.mode==="avatar"&&u.showAvatar;J.classList.toggle("active",ge),J.setAttribute("aria-pressed",String(ge))}),C("ce-explode-strip").hidden=u.mode!=="explode",C("ce-section-strip").hidden=u.mode!=="section";let x={fuselage:"\u673A\u8EAB\u4E3B\u58F3\u4F53 (\u539F\u751F \u25C6 CANTUS)",wing:"\u673A\u7FFC\u5256\u9762\u4E0E 7075-T651 \u4E3B\u6881",slat:"\u524D\u7F18\u53EF\u52A8\u7F1D\u7FFC (0\u2013100%)",flap:"\u540E\u7F18\u5BCC\u52D2\u895F\u7FFC\u5BFC\u8F68 (0\u201330\xB0)",engine:"5.7:1 \u9AD8\u6DB5\u9053\u6BD4\u6DA1\u6247\u77ED\u8231",engine_rotor:"Ti-6Al-4V \u98CE\u6247\u4E0E\u6838\u5FC3\u8F6C\u5B50",combustor:"Inconel 718 \u73AF\u5F62\u71C3\u70E7\u5BA4",main_gear:"300M \u4E3B\u8D77\u843D\u67B6\u4E0E\u6298\u53E0\u7EFF\u4FA7\u6491"},V=C("ce-part-tag");u.selectedPart&&x[u.selectedPart]?(V.hidden=!1,C("ce-part-tag-text").textContent=x[u.selectedPart]):V.hidden=!0,F()}R&&(C("bvh-status-box").textContent=`BVH ${R.poses_audited} \u59FF\u6001\u5B9E\u6D4B\uFF1A${R.new_rigid_body_penetrations} \u65B0\u589E\u4E92\u7A7F \xB7 \u895F\u7FFC\u51C0\u8DDD ${R.min_flap_wing_clearance_mm} mm \xB7 \u8F6E\u8231\u51C0\u8DDD ${R.min_gear_bay_clearance_mm} mm \xB7 \u8F6C\u5B50\u51C0\u8DDD ${R.min_rotor_nacelle_clearance_mm} mm`);function X(A=""){let G=C("bom-list");if(!G||!E?.items)return;let q=A.trim().toLowerCase(),me=E.items.filter(de=>!q||`${de.sku} ${de.name} ${de.material} ${de.process}`.toLowerCase().includes(q));G.innerHTML=me.map(de=>`
      <div class="ce-bom-row">
        <div class="br-top"><span>${de.sku} \xB7 ${de.name}</span><span class="ce-num">${de.total_mass_kg.toLocaleString()} kg</span></div>
        <div class="br-sub">${de.material} \xB7 \xD7${de.qty} \xB7 ${de.process} (1:100 \u6A21\u578B ${de.model_mass_g} g)</div>
      </div>
    `).join("")}X(""),C("bom-search").addEventListener("input",A=>X(A.target.value));function z(){let A=C("dl-list");!A||!f?.downloads||(A.innerHTML=f.downloads.map(G=>`
      <a class="ce-dl-item" href="./${G.href}" download="${G.filename}">
        <div class="ce-dl-top"><span>${G.title}</span><span class="ce-dl-badge">${G.badge}</span></div>
        <div class="ce-dl-sub"><span>${G.desc}</span><span class="ce-num">${G.size_human}</span></div>
      </a>
    `).join(""))}z();function re(A){t.classList.toggle("collapsed",A),C("btn-drawer-toggle").setAttribute("aria-expanded",String(!A)),n.style.setProperty("--ce-drawer-offset",A?"0px":"176px")}re(window.innerWidth<=820),C("btn-drawer-toggle").addEventListener("click",()=>re(!t.classList.contains("collapsed"))),document.querySelectorAll(".ce-tab").forEach(A=>{A.addEventListener("click",()=>{let G=A.dataset.tab;document.querySelectorAll(".ce-tab").forEach(q=>{let me=q.dataset.tab===G;q.classList.toggle("active",me),q.setAttribute("aria-selected",String(me))}),document.querySelectorAll(".ce-tab-panel").forEach(q=>q.classList.toggle("active",q.id===`tab-${G}`))})});function ne(A){return A==="avatar"?(u.showAvatar=!u.showAvatar,U(),u.mode):(u.mode=A,A==="section"?u.section.enabled=!0:A!=="section"&&(u.section.enabled=!1),A==="explode"&&u.explode<.05&&(u.explode=.45),A!=="explode"&&u.explode>0&&A==="orbit"&&(u.explode=0),U(),u.mode)}document.querySelectorAll(".ce-mode-btn").forEach(A=>A.addEventListener("click",()=>ne(A.dataset.mode))),document.querySelectorAll(".sb-ax").forEach(A=>A.addEventListener("click",()=>{u.section.axis=A.dataset.axis,u.section.enabled=!0,document.querySelectorAll(".sb-ax").forEach(G=>G.classList.toggle("active",G.dataset.axis===u.section.axis)),U()})),C("inp-explode-dock").addEventListener("input",A=>{u.explode=Number(A.target.value)/100,U()}),C("inp-section-pos").addEventListener("input",A=>{u.section.pos=Number(A.target.value)/100,u.section.enabled=!0,U()}),C("s-pitch").addEventListener("input",A=>{u.pitch_deg=Number(A.target.value),U()}),C("s-flap").addEventListener("input",A=>{u.flap_deg=Number(A.target.value),U()}),C("s-slat").addEventListener("input",A=>{u.slat_frac=Number(A.target.value)/100,U()}),C("s-gear").addEventListener("input",A=>{u.gear_deg=Number(A.target.value),U()}),C("s-pull").addEventListener("input",A=>{u.rotor_pull_m=Number(A.target.value),U()}),C("s-explode").addEventListener("input",A=>{u.explode=Number(A.target.value)/100,U()}),C("chk-avatar").addEventListener("change",A=>{u.showAvatar=A.target.checked,U()}),C("chk-proxies").addEventListener("change",A=>{u.showCollisionProxies=A.target.checked,A.target.checked&&(u.showAvatar=!0),U()}),C("chk-wingcut").addEventListener("change",A=>{u.wingCutOuter=A.target.checked,U()}),C("p-span").addEventListener("input",A=>{u.wingspan_m=Number(A.target.value),U()}),C("p-flap").addEventListener("input",A=>{u.flap_deg=Number(A.target.value),U()}),C("p-bpr").addEventListener("input",A=>{u.bpr=Number(A.target.value),U()}),C("p-opr").addEventListener("input",A=>{u.opr=Number(A.target.value),U()}),C("p-web").addEventListener("input",A=>{u.spar_web_mm=Number(A.target.value),U()}),C("btn-cad-reset").addEventListener("click",()=>{u.wingspan_m=34.1,u.flap_deg=15,u.bpr=5.7,u.opr=32.6,u.spar_web_mm=14,U()}),document.querySelectorAll("[data-heat]").forEach(A=>A.addEventListener("click",()=>{u.heatmap=A.dataset.heat,u.heatmap==="aero"&&(u.wingCutOuter=!0),U()})),C("sim-v").addEventListener("input",A=>{u.speed_kmh=Number(A.target.value),U()}),C("sim-g").addEventListener("input",A=>{u.load_g=Number(A.target.value),U()}),C("sim-n1").addEventListener("input",A=>{u.n1_pct=Number(A.target.value),U()}),C("btn-sim-play").addEventListener("click",()=>{u.playing=!u.playing,C("btn-sim-play").textContent=u.playing?"\u6682\u505C\u52A8\u6001":"\u7EE7\u7EED\u52A8\u6001"});let fe=S?.assembly_steps||[{step:1,name:"\u673A\u8EAB\u4E3B\u7B52\u4F53\u5B9A\u4F4D",explode:.9},{step:2,name:"\u4E3B\u7FFC\u6881\u5BF9\u63A5",explode:.68},{step:3,name:"\u7F1D\u7FFC\u4E0E\u895F\u7FFC\u88C5\u8C03",explode:.48},{step:4,name:"5.7:1 \u6DA1\u6247\u603B\u88C5",explode:.28},{step:5,name:"\u8D77\u843D\u67B6\u603B\u88C5\u9501\u5B9A",explode:0}];C("mfg-step").addEventListener("input",A=>{let G=Number(A.target.value)-1,q=fe[G]||fe[fe.length-1];u.explode=q.explode,C("mfg-step-lbl").textContent=`\u6B65\u9AA4 ${q.step}/5 \xB7 ${q.name}`,U()}),C("mfg-layer").addEventListener("input",A=>{let G=Number(A.target.value);u.printLayerFrac=G/100;let q=S?.mesh_audit?.slicing?.layers||184;C("mfg-layer-lbl").textContent=`${Math.round(G/100*q)} / ${q} \u5C42`}),C("chk-cnc").addEventListener("change",A=>{u.showCncPaths=A.target.checked});let _e={fuselage:{tgt:[6,4.7,1.5],pos:[18,9.5,19]},engine:{tgt:[4.9,1.85,5.8],pos:[9.8,3.2,13.8]},engine_rotor:{tgt:[6.2,1.85,5.8],pos:[11.2,2.9,12.2]},combustor:{tgt:[4.2,1.85,5.8],pos:[6.8,2.7,11.4]},wing:{tgt:[-.4,3.35,8.5],pos:[3.8,5.1,16.5],wingCut:!0},flap:{tgt:[-1.8,3.2,8.5],pos:[2,4.4,14.5],wingCut:!0},slat:{tgt:[1.1,3.35,8.5],pos:[4.5,4.6,14.2],wingCut:!0},main_gear:{tgt:[-.2,1.55,3.4],pos:[6.8,3.1,12.2]}};document.querySelectorAll("[data-focus]").forEach(A=>A.addEventListener("click",()=>{let G=A.dataset.focus;u.selectedPart=G;let q=_e[G];q&&(q.wingCut&&(u.wingCutOuter=!0),_(q.tgt,q.pos)),U()}));function Te(){Object.assign(u,{mode:"orbit",playing:!0,pitch_deg:0,roll_deg:0,yaw_deg:0,lift_m:0,offset_x:0,offset_y:0,offset_z:0,flap_deg:15,slat_frac:1,gear_deg:0,rotor_pull_m:0,explode:0,wingCutOuter:!1,showAvatar:!1,showCollisionProxies:!1,showCncPaths:!1,printLayerFrac:1,heatmap:"none",selectedPart:null,wingspan_m:34.1,bpr:5.7,opr:32.6,spar_web_mm:14,speed_kmh:267,load_g:2.5,n1_pct:100}),u.section={enabled:!1,axis:"x",pos:.55},C("mfg-step").value="5",C("mfg-layer").value="100",C("chk-cnc").checked=!1,_([1.2,3.2,.6],[23.8,17.5,33.4]),U()}C("btn-reset").addEventListener("click",Te);function Be(A){let G=C("ce-nl-toast");C("ce-nl-toast-text").textContent=A,G.hidden=!1}C("ce-nl-toast-close").addEventListener("click",()=>{C("ce-nl-toast").hidden=!0});function Pe(A,G){let q=A.match(/(-?\d+(?:\.\d+)?)/);return q?Number(q[1]):G}function Q(A){return!A||typeof A!="object"?{ok:!1,reason:"invalid cmd"}:A.reset?(Te(),{ok:!0,message:"\u5DF2\u6062\u590D G19 \u9ED8\u8BA4\u8D77\u98DE\u5F85\u547D\u6784\u578B"}):(A.mode&&ne(A.mode),typeof A.pitch_deg=="number"&&(u.pitch_deg=Math.max(-4,Math.min(16,A.pitch_deg))),typeof A.lift_m=="number"&&(u.lift_m=Math.max(0,Math.min(6,A.lift_m))),typeof A.flap_deg=="number"&&(u.flap_deg=Math.max(0,Math.min(30,A.flap_deg))),typeof A.delta_flap_deg=="number"&&(u.flap_deg=Math.max(0,Math.min(30,u.flap_deg+A.delta_flap_deg))),typeof A.slat_frac=="number"&&(u.slat_frac=Math.max(0,Math.min(1,A.slat_frac))),typeof A.gear_deg=="number"&&(u.gear_deg=Math.max(0,Math.min(90,A.gear_deg))),typeof A.rotor_pull_m=="number"&&(u.rotor_pull_m=Math.max(0,Math.min(1.8,A.rotor_pull_m))),typeof A.explode=="number"&&(u.explode=Math.max(0,Math.min(1,A.explode))),typeof A.delta_explode=="number"&&(u.explode=Math.max(0,Math.min(1,u.explode+A.delta_explode))),typeof A.n1_pct=="number"&&(u.n1_pct=Math.max(0,Math.min(110,A.n1_pct))),typeof A.speed_kmh=="number"&&(u.speed_kmh=Math.max(0,Math.min(300,A.speed_kmh))),typeof A.load_g=="number"&&(u.load_g=Math.max(1,Math.min(3.75,A.load_g))),typeof A.wingspan_m=="number"&&(u.wingspan_m=Math.max(28,Math.min(40,A.wingspan_m))),typeof A.bpr=="number"&&(u.bpr=Math.max(4,Math.min(8.5,A.bpr))),typeof A.opr=="number"&&(u.opr=Math.max(22,Math.min(42,A.opr))),typeof A.spar_web_mm=="number"&&(u.spar_web_mm=Math.max(8,Math.min(24,A.spar_web_mm))),A.heatmap&&(u.heatmap=A.heatmap,A.heatmap==="aero"&&(u.wingCutOuter=!0)),typeof A.wingCutOuter=="boolean"&&(u.wingCutOuter=A.wingCutOuter),typeof A.showAvatar=="boolean"&&(u.showAvatar=A.showAvatar),A.section&&(u.section={...u.section,...A.section}),A.focus&&_e[A.focus]&&(u.selectedPart=A.focus,_(_e[A.focus].tgt,_e[A.focus].pos)),U(),{ok:!0,state:te()})}function H(A){let G=String(A||"").trim();if(!G)return{ok:!1,message:"\u8BF7\u8F93\u5165\u6709\u6548\u4E2D\u6587\u63A7\u5236\u6307\u4EE4"};let q="",me=!0;if(/恢复|重置|默认|复位/.test(G))Te(),q="\u5DF2\u6062\u590D\u9ED8\u8BA4\u72B6\u6001\uFF1A\u8D77\u98DE\u5F85\u547D\u6784\u578B\uFF0C\u895F\u7FFC 15\xB0\uFF0C\u5B89\u5168\u7CFB\u6570\u6B63\u5E38\u3002";else if(/爬升|大迎角|抬头|离地|起飞/.test(G))Q({pitch_deg:14,lift_m:3.1,flap_deg:15,slat_frac:1,gear_deg:65,n1_pct:100,speed_kmh:284}),_([1.2,5.2,.5],[24.5,16,34]),q=`\u5DF2\u6267\u884C\u8D77\u98DE\u5927\u8FCE\u89D2\u722C\u5347\uFF1A\u8FCE\u89D2 14.0\xB0\u3001\u79BB\u5730 3.1 m\u3001N1 100%\u3001\u5347\u529B ${Math.round(u.live_lift_kn)} kN\u3002`;else if(/襟翼|缝翼/.test(G)){let de=/再|增加|加|提高|多/.test(G),b=Pe(G,de?5:15);de?(Q({delta_flap_deg:b,slat_frac:1,wingCutOuter:!0,focus:"flap"}),q=`\u895F\u7FFC\u76F8\u5BF9\u589E\u52A0 ${b}\xB0 \u2192 \u5F53\u524D ${u.flap_deg.toFixed(1)}\xB0\uFF0C\u8D77\u98DE\u5347\u529B\u7CFB\u6570 C_L = ${u.live_cl.toFixed(2)}\u3002`):(Q({flap_deg:b,slat_frac:b>0?1:0,wingCutOuter:!0,focus:"flap"}),q=`\u5DF2\u8BBE\u5B9A\u5BCC\u52D2\u895F\u7FFC\u81F3 ${u.flap_deg.toFixed(1)}\xB0\uFF08\u7F1D\u7FFC ${Math.round(u.slat_frac*100)}%\uFF09\uFF0CC_L = ${u.live_cl.toFixed(2)}\u3002`)}else if(/热负荷|温度|热云图|燃烧/.test(G))Q({heatmap:"thermal",focus:"engine",n1_pct:100}),q=`\u5DF2\u5207\u6362\u6DA1\u6247\u70ED\u8D1F\u8377\u4E91\u56FE\uFF1A\u71C3\u70E7\u5BA4\u51FA\u53E3 ${Math.round(u.live_tt4_c)} \xB0C\uFF0CInconel 718 \u673A\u5323 SF = ${u.live_case_sf.toFixed(2)}\u3002`;else if(/升力|气动|压力|流场/.test(G))Q({heatmap:"aero",wingCutOuter:!0,focus:"wing",flap_deg:15,slat_frac:1}),q=`\u5DF2\u5207\u6362\u6C14\u52A8\u5347\u529B\u538B\u529B\u4E91\u56FE\uFF1AC_L = ${u.live_cl.toFixed(2)}\uFF0C\u5F53\u524D\u5347\u529B ${Math.round(u.live_lift_kn)} kN\u3002`;else if(/应力|翼梁|过载|安全系数/.test(G)){let de=/极限|3\.75/.test(G)?3.75:2.5;Q({heatmap:"stress",load_g:de,focus:"wing"}),q=`\u5DF2\u5207\u6362\u4E3B\u7FFC\u6881/\u98CE\u6247\u53F6\u7247\u5E94\u529B\u4E91\u56FE\uFF08${de.toFixed(2)}g\uFF09\uFF1A\u4E3B\u7FFC\u6881 SF = ${u.live_spar_sf.toFixed(2)}\u3002`}else if(/涡扇|机匣|核心机|转子|剖检|拉出/.test(G)){let de=/收回|复位|关闭/.test(G)?0:Pe(G,1.35);Q({rotor_pull_m:de,focus:"engine_rotor",heatmap:"none"}),q=`\u5DF2\u6253\u5F00 5.7:1 \u6DA1\u6247\u673A\u5323\u5256\u68C0\u5E76\u8F74\u5411\u62C9\u51FA\u8F6C\u5B50 ${u.rotor_pull_m.toFixed(2)} m\u3002`}else if(/起落架|收轮|放轮/.test(G)){let de=/放|伸|降/.test(G)?0:90;Q({gear_deg:de,focus:"main_gear"}),q=de>45?"\u5DF2\u6536\u8D77\u4E3B/\u524D\u8D77\u843D\u67B6\u81F3 90\xB0\uFF08\u7EFF\u8272\u4E8C\u8FDE\u6746\u4FA7\u6491\u540C\u6B65\u6298\u53E0\uFF0CBVH 0 \u7A7F\u6A21\uFF09\u3002":"\u5DF2\u653E\u4E0B\u8D77\u843D\u67B6\u81F3 0\xB0 \u9501\u5B9A\u72B6\u6001\u3002"}else if(/爆炸|拆解/.test(G)){let de=/再|增加|多/.test(G),b=Pe(G,de?15:45);Q(de?{mode:"explode",delta_explode:b/100}:{mode:"explode",explode:b/100}),q=`\u5DF2\u5C55\u5F00\u88C5\u914D\u7206\u70B8\u89C6\u56FE\u81F3 ${Math.round(u.explode*100)}%\u3002`}else if(/剖切|切片/.test(G)){let de=/y|竖|垂/.test(G.toLowerCase())?"y":/z|展|横/.test(G.toLowerCase())?"z":"x",b=Pe(G,50)/100;Q({mode:"section",section:{enabled:!0,axis:de,pos:b}}),q=`\u5DF2\u5F00\u542F ${de.toUpperCase()} \u8F74\u5B9E\u65F6\u5256\u5207\uFF08\u4F4D\u7F6E ${Math.round(b*100)}%\uFF09\u3002`}else if(/骨架|avatar|线架|运动链/.test(G.toLowerCase())){let de=!/关|隐/.test(G);Q({showAvatar:de}),q=de?"\u5DF2\u5F00\u542F 11 \u5173\u8282\u8FD0\u52A8\u94FE\u9AA8\u67B6 Avatar \u4E0E\u78B0\u649E\u4EE3\u7406\u5C42\u3002":"\u5DF2\u5173\u95ED\u9AA8\u67B6 Avatar \u7EBF\u67B6\u5C42\u3002"}else me=!1,q=`\u672A\u8BC6\u522B\u6307\u4EE4\u300C${G}\u300D\uFF0C\u53EF\u5C1D\u8BD5\uFF1A\u8D77\u98DE\u5927\u8FCE\u89D2\u722C\u5347\u3001\u653E\u895F\u7FFC\u81F3 15 \u5EA6\u3001\u6253\u5F00\u6DA1\u6247\u673A\u5323\u5256\u68C0\u3001\u5C55\u5F00\u7206\u70B8 45%\u3001\u5207\u6362\u6DA1\u6247\u70ED\u8D1F\u8377\u4E91\u56FE\u3002`;return Be(q),{ok:me,message:q,state:te()}}C("ce-nl-form").addEventListener("submit",A=>{A.preventDefault(),H(C("ce-nl-input").value)}),document.querySelectorAll("[data-nl]").forEach(A=>A.addEventListener("click",()=>{C("ce-nl-input").value=A.dataset.nl,H(A.dataset.nl)}));let k=new pr,se=new Re,ie=new Map,be=null;function ze(A,G){let q=i.getBoundingClientRect();se.x=(A-q.left)/q.width*2-1,se.y=-((G-q.top)/q.height)*2+1,k.setFromCamera(se,a);let me=k.intersectObjects(r.aircraft.children,!0);for(let de of me){let b=de.object;for(;b;){if(b.userData?.dragPart)return b.userData.dragPart;b=b.parent}}return null}i.addEventListener("contextmenu",A=>A.preventDefault()),i.addEventListener("pointerdown",A=>{if(i.setPointerCapture(A.pointerId),ie.set(A.pointerId,{x:A.clientX,y:A.clientY}),c.fly=null,ie.size===2){let[G,q]=[...ie.values()];be={kind:"pinch",prevDist:Math.hypot(G.x-q.x,G.y-q.y)||1,prevX:(G.x+q.x)*.5,prevY:(G.y+q.y)*.5};return}if(u.mode==="part_drag"){let G=ze(A.clientX,A.clientY);if(G){u.selectedPart=G,U(),be={kind:"part",partId:G,prevX:A.clientX,prevY:A.clientY};return}}if(u.mode==="sixdof"){be={kind:"sixdof",pan:A.button===2||A.shiftKey,prevX:A.clientX,prevY:A.clientY};return}be={kind:A.button===2||A.shiftKey?"pan":"orbit",prevX:A.clientX,prevY:A.clientY}}),i.addEventListener("pointermove",A=>{if(!ie.has(A.pointerId)||!be)return;if(ie.set(A.pointerId,{x:A.clientX,y:A.clientY}),be.kind==="pinch"&&ie.size===2){let[me,de]=[...ie.values()],b=Math.hypot(me.x-de.x,me.y-de.y)||1;c.spherical.radius*=be.prevDist/b,be.prevDist=b,p();return}let G=A.clientX-be.prevX,q=A.clientY-be.prevY;if(be.prevX=A.clientX,be.prevY=A.clientY,be.kind==="orbit")c.spherical.theta-=G*.0065,c.spherical.phi-=q*.0055,p();else if(be.kind==="pan"){let me=c.spherical.radius*.0014,de=new P().setFromMatrixColumn(a.matrixWorld,0),b=new P().setFromMatrixColumn(a.matrixWorld,1);c.target.addScaledVector(de,-G*me),c.target.addScaledVector(b,q*me),p()}else if(be.kind==="sixdof")be.pan?(u.offset_x=Math.max(-8,Math.min(8,u.offset_x+G*.03)),u.offset_y=Math.max(-1.5,Math.min(6,u.offset_y-q*.03))):(u.yaw_deg=Math.max(-45,Math.min(45,u.yaw_deg+G*.25)),u.pitch_deg=Math.max(-4,Math.min(16,u.pitch_deg-q*.12))),U();else if(be.kind==="part"){let me=be.partId;me==="flap"||me==="wing"?u.flap_deg=Math.max(0,Math.min(30,u.flap_deg+(q-G*.5)*.16)):me==="slat"?u.slat_frac=Math.max(0,Math.min(1,u.slat_frac+G*.006)):me==="main_gear"?u.gear_deg=Math.max(0,Math.min(90,u.gear_deg-q*.45)):me==="engine_rotor"||me==="engine"?u.rotor_pull_m=Math.max(0,Math.min(1.8,u.rotor_pull_m+G*.012)):me==="fuselage"&&(u.pitch_deg=Math.max(-4,Math.min(16,u.pitch_deg-q*.12))),U()}});let L=A=>{ie.delete(A.pointerId),ie.size===0&&(be=null)};i.addEventListener("pointerup",L),i.addEventListener("pointercancel",L),i.addEventListener("wheel",A=>{A.preventDefault(),c.fly=null,c.spherical.radius*=A.deltaY>0?1.09:.917,p()},{passive:!1});function pe(){let A=e.getBoundingClientRect(),G=Math.max(200,Math.round(A.width)),q=Math.max(200,Math.round(A.height));s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),s.setSize(G,q,!1),a.aspect=G/q,a.updateProjectionMatrix()}window.addEventListener("resize",pe),pe(),_([1.2,3.2,.6],[23.8,17.5,33.4],!0),U(),r.update(0,u,a);try{s.compileAsync?await s.compileAsync(r.scene,a):s.compile(r.scene,a)}catch{}let he=performance.now();function ae(A){let G=Math.min(.05,Math.max(0,(A-he)*.001));if(he=A,c.fly){c.fly.t=Math.min(1,c.fly.t+Math.max(.04,G*2.4));let q=c.fly.t*c.fly.t*(3-2*c.fly.t);c.target.lerpVectors(c.fly.fromT,c.fly.toT,q);let me=new P().lerpVectors(c.fly.fromP,c.fly.toP,q);c.spherical.setFromVector3(me.sub(c.target)),c.fly.t>=1&&(c.fly=null),p()}r.update(G,u,a),s.render(r.scene,a),requestAnimationFrame(ae)}requestAnimationFrame(ae);function te(){return{ready:!0,nativeBrand:window.__CANTUS_NATIVE_BRAND===!0,brandMeta:r.brandMeta,mode:u.mode,pitch_deg:Number(u.pitch_deg.toFixed(2)),flap_deg:Number(u.flap_deg.toFixed(2)),slat_frac:Number(u.slat_frac.toFixed(3)),gear_deg:Number(u.gear_deg.toFixed(2)),rotor_pull_m:Number(u.rotor_pull_m.toFixed(3)),explode:Number(u.explode.toFixed(3)),section:{...u.section},showAvatar:u.showAvatar,heatmap:u.heatmap,selectedPart:u.selectedPart,wingspan_m:u.wingspan_m,bpr:u.bpr,opr:u.opr,spar_web_mm:u.spar_web_mm,live_mtow_kg:u.live_mtow_kg,live_thrust_kn:Number(u.live_thrust_kn.toFixed(2)),live_lift_kn:Number(u.live_lift_kn.toFixed(2)),live_spar_sf:Number(u.live_spar_sf.toFixed(3)),live_blade_sf:Number(u.live_blade_sf.toFixed(3)),camPos:a.position.toArray().map(A=>Number(A.toFixed(2))),camRadius:Number(c.spherical.radius.toFixed(2)),drawerCollapsed:t.classList.contains("collapsed"),scrollW:document.documentElement.scrollWidth,innerW:window.innerWidth}}window.CANTUS_ENG={ready:!0,execNaturalLanguage:H,applyControlSignal:Q,getLiveState:te,setMode:ne,setDrawerCollapsed:re,setHideShellForCover(A){document.documentElement.classList.toggle("cover-clean",!!A),pe(),A&&_([1.4,3,.5],[22,14.5,31],!0),r.update(0,u,a),s.render(r.scene,a)},focusBrandMacro(A=0,G=5.2){u.explode=0,u.pitch_deg=0,u.lift_m=0,u.heatmap="none",u.section.enabled=!1,u.showAvatar=!1,u.selectedPart=null,C("ce-nl-toast").hidden=!0,U();let[q,me,de]=r.brandMeta.starboardCenter,b=di.degToRad(A),x=q+Math.sin(b)*G,V=me+.58*G*.52,J=de+Math.cos(b)*G;return _([q,me,de],[x,V,J],!0),r.update(0,u,a),s.render(r.scene,a),te()}}}qg().catch(i=>{window.__BOOT_ERR=String(i?.stack||i),console.error("WING29_BOOT_ERR:",i)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
