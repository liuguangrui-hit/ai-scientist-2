var mi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gh=0,Bl=1,xh=2;var kl=1,Go=2,In=3,Xn=0,Vt=1,St=2,Yn=0,Ri=1,Ts=2,zl=3,Hl=4,vh=5,li=100,yh=101,Mh=102,bh=103,Sh=104,Eh=200,Th=201,wh=202,Ah=203,fo=204,po=205,Rh=206,Ch=207,Ph=208,Ih=209,Lh=210,Dh=211,Uh=212,Fh=213,Nh=214,Wo=0,Xo=1,qo=2,Ci=3,Yo=4,$o=5,Zo=6,Jo=7,Vl=0,Oh=1,Bh=2,$n=0,kh=1,zh=2,Hh=3,jo=4,Vh=5,Gh=6,Wh=7;var Gl=300,Oi=301,Bi=302,Ko=303,Qo=304,Tr=306,En=1e3,ai=1001,mo=1002,dn=1003,Xh=1004;var wr=1005;var yn=1006,ea=1007;var gi=1008;var bn=1009,Wl=1010,Xl=1011,ws=1012,ta=1013,xi=1014,Ln=1015,As=1016,na=1017,ia=1018,Rs=1020,ql=35902,Yl=35899,$l=1021,Zl=1022,pn=1023,cs=1026,Cs=1027,Jl=1028,sa=1029,jl=1030,ra=1031;var oa=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,aa=35840,la=35841,ca=35842,ha=35843,ua=36196,da=37492,fa=37496,pa=37808,ma=37809,_a=37810,ga=37811,xa=37812,va=37813,ya=37814,Ma=37815,ba=37816,Sa=37817,Ea=37818,Ta=37819,wa=37820,Aa=37821,Ra=36492,Ca=36494,Pa=36495,Ia=36283,La=36284,Da=36285,Ua=36286;var Ys=2300,_o=2301,uo=2302,Tl=2400,wl=2401,Al=2402;var qh=3200,Yh=3201;var Kl=0,$h=1,Zn="",_t="srgb",Pi="srgb-linear",$s="linear",ct="srgb";var wi=7680;var Rl=519,Zh=512,Jh=513,jh=514,Ql=515,Kh=516,Qh=517,eu=518,tu=519,Cl=35044;var ec="300 es",vn=2e3,Zs=2001;var Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bc=1234567,as=Math.PI/180,hs=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function tc(i,e){return(i%e+e)%e}function ad(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ld(i,e,t){return i!==e?(t-i)/(e-i):0}function Ws(i,e,t){return(1-t)*i+t*e}function cd(i,e,t,n){return Ws(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(tc(i,e*2)-e)}function ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pd(i,e){return i+Math.random()*(e-i)}function md(i){return i*(.5-Math.random())}function _d(i){i!==void 0&&(Bc=i);let e=Bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gd(i){return i*as}function xd(i){return i*hs}function vd(i){return(i&i-1)===0&&i!==0}function yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nc={DEG2RAD:as,RAD2DEG:hs,generateUUID:ki,clamp:Ze,euclideanModulo:tc,mapLinear:ad,inverseLerp:ld,lerp:Ws,damp:cd,pingpong:hd,smoothstep:ud,smootherstep:dd,randInt:fd,randFloat:pd,randFloatSpread:md,seededRandom:_d,degToRad:gd,radToDeg:xd,isPowerOfTwo:vd,ceilPowerOfTwo:yd,floorPowerOfTwo:Md,setQuaternionFromProperEuler:bd,normalize:Ht,denormalize:os},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=v;return}if(u!==v||c!==p||l!==m||h!==_){let f=1-a,d=c*p+l*m+h*_+u*v,A=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let P=Math.sqrt(y),w=Math.atan2(P,d*A);f=Math.sin(f*w)/P,a=Math.sin(a*w)/P}let g=a*A;if(c=c*f+p*g,l=l*f+m*g,h=h*f+_*g,u=u*f+v*g,f===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*m-l*p,e[t+1]=c*_+h*p+l*u-a*m,e[t+2]=l*_+h*m+a*p-c*u,e[t+3]=h*_-a*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),p=c(n/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*m*_,this._y=l*m*u-p*h*_,this._z=l*h*_+p*m*u,this._w=l*h*u-p*m*_;break;case"YXZ":this._x=p*h*u+l*m*_,this._y=l*m*u-p*h*_,this._z=l*h*_-p*m*u,this._w=l*h*u+p*m*_;break;case"ZXY":this._x=p*h*u-l*m*_,this._y=l*m*u+p*h*_,this._z=l*h*_+p*m*u,this._w=l*h*u-p*m*_;break;case"ZYX":this._x=p*h*u-l*m*_,this._y=l*m*u+p*h*_,this._z=l*h*_-p*m*u,this._w=l*h*u+p*m*_;break;case"YZX":this._x=p*h*u+l*m*_,this._y=l*m*u+p*h*_,this._z=l*h*_-p*m*u,this._w=l*h*u-p*m*_;break;case"XZY":this._x=p*h*u-l*m*_,this._y=l*m*u-p*h*_,this._z=l*h*_+p*m*u,this._w=l*h*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new C,kc=new qt,$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],m=n[5],_=n[8],v=s[0],f=s[3],d=s[6],A=s[1],y=s[4],g=s[7],P=s[2],w=s[5],I=s[8];return r[0]=o*v+a*A+c*P,r[3]=o*f+a*y+c*w,r[6]=o*d+a*g+c*I,r[1]=l*v+h*A+u*P,r[4]=l*f+h*y+u*w,r[7]=l*d+h*g+u*I,r[2]=p*v+m*A+_*P,r[5]=p*f+m*y+_*w,r[8]=p*d+m*g+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*r,m=l*r-o*c,_=t*u+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new $e;function ic(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=Js("canvas");return i.style.display="block",i}var zc={};function us(i){i in zc||(zc[i]=!0,console.warn(i))}function iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var it=Sd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=Js("canvas")),$i.width=e.width,$i.height=e.height;let s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Td=0,el=new C,Yt=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=yn,o=gi,a=pn,c=bn,l=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ki(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Gl;Yt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],m=c[5],_=c[9],v=c[2],f=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(_+f)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,g=(m+1)/2,P=(d+1)/2,w=(h+p)/4,I=(u+v)/4,U=(_+f)/4;return y>g&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=I/n):g>P?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=w/s,r=U/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=U/r),this.set(n,s,r,t),this}let A=Math.sqrt((f-_)*(f-_)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(A)<.001&&(A=1),this.x=(f-_)/A,this.y=(u-v)/A,this.z=(p-h)/A,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Yt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},js=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Br.subVectors(this.max,Os),Zi.subVectors(e.a,Os),Ji.subVectors(e.b,Os),ji.subVectors(e.c,Os),ti.subVectors(Ji,Zi),ni.subVectors(ji,Ji),bi.subVectors(Zi,ji);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-bi.z,bi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,bi.z,0,-bi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-bi.y,bi.x,0];return!tl(t,Zi,Ji,ji,Br)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Zi,Ji,ji,Br))?!1:(kr.crossVectors(ti,ni),t=[kr.x,kr.y,kr.z],tl(t,Zi,Ji,ji,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new C,new C,new C,new C,new C,new C,new C,new C],_n=new C,Or=new An,Zi=new C,Ji=new C,ji=new C,ti=new C,ni=new C,bi=new C,Os=new C,Br=new C,kr=new C,Si=new C;function tl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Si.fromArray(i,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=e.dot(Si),l=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wd=new An,Bs=new C,nl=new C,ci=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(nl)),this.expandByPoint(Bs.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kn=new C,il=new C,zr=new C,ii=new C,sl=new C,Hr=new C,rl=new C,qn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(il);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zr),a=ii.dot(this.direction),c=-ii.dot(zr),l=ii.lengthSq(),h=Math.abs(1-o*o),u,p,m,_;if(h>0)if(u=o*c-a,p=o*a-c,_=r*h,u>=0)if(p>=-_)if(p<=_){let v=1/h;u*=v,p*=v,m=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p<=-_?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l):p<=_?(u=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(il).addScaledVector(zr,p),m}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){sl.subVectors(t,e),Hr.subVectors(n,e),rl.crossVectors(sl,Hr);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,e);let c=a*this.direction.dot(Hr.crossVectors(ii,Hr));if(c<0)return null;let l=a*this.direction.dot(sl.cross(ii));if(l<0||c+l>o)return null;let h=-a*ii.dot(rl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,p,m,_,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,p,m,_,v,f)}set(e,t,n,s,r,o,a,c,l,h,u,p,m,_,v,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=_,d[11]=v,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+_*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,m=c*u,_=l*h,v=l*u;t[0]=p+v*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,m=c*u,_=l*h,v=l*u;t[0]=p-v*a,t[4]=-o*u,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,m=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=_*l-m,t[8]=p*l+v,t[1]=c*u,t[5]=v*l+p,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=v-p*u,t[8]=_*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+_,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*c,m=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+v,t[5]=o*h,t[9]=m*u-_,t[2]=_*u-m,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ad,e,Rd)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(n,en),si.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(n,en)),si.normalize(),Vr.crossVectors(en,si),s[0]=si.x,s[4]=Vr.x,s[8]=en.x,s[1]=si.y,s[5]=Vr.y,s[9]=en.y,s[2]=si.z,s[6]=Vr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],m=n[13],_=n[2],v=n[6],f=n[10],d=n[14],A=n[3],y=n[7],g=n[11],P=n[15],w=s[0],I=s[4],U=s[8],S=s[12],M=s[1],L=s[5],k=s[9],j=s[13],te=s[2],re=s[6],Q=s[10],he=s[14],Y=s[3],_e=s[7],be=s[11],Se=s[15];return r[0]=o*w+a*M+c*te+l*Y,r[4]=o*I+a*L+c*re+l*_e,r[8]=o*U+a*k+c*Q+l*be,r[12]=o*S+a*j+c*he+l*Se,r[1]=h*w+u*M+p*te+m*Y,r[5]=h*I+u*L+p*re+m*_e,r[9]=h*U+u*k+p*Q+m*be,r[13]=h*S+u*j+p*he+m*Se,r[2]=_*w+v*M+f*te+d*Y,r[6]=_*I+v*L+f*re+d*_e,r[10]=_*U+v*k+f*Q+d*be,r[14]=_*S+v*j+f*he+d*Se,r[3]=A*w+y*M+g*te+P*Y,r[7]=A*I+y*L+g*re+P*_e,r[11]=A*U+y*k+g*Q+P*be,r[15]=A*S+y*j+g*he+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],m=e[14],_=e[3],v=e[7],f=e[11],d=e[15];return _*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*m-n*c*m)+v*(+t*c*m-t*l*p+r*o*p-s*o*m+s*l*h-r*c*h)+f*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*p+s*o*u-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],m=e[11],_=e[12],v=e[13],f=e[14],d=e[15],A=u*f*l-v*p*l+v*c*m-a*f*m-u*c*d+a*p*d,y=_*p*l-h*f*l-_*c*m+o*f*m+h*c*d-o*p*d,g=h*v*l-_*u*l+_*a*m-o*v*m-h*a*d+o*u*d,P=_*u*c-h*v*c-_*a*p+o*v*p+h*a*f-o*u*f,w=t*A+n*y+s*g+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=A*I,e[1]=(v*p*r-u*f*r-v*s*m+n*f*m+u*s*d-n*p*d)*I,e[2]=(a*f*r-v*c*r+v*s*l-n*f*l-a*s*d+n*c*d)*I,e[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*m-n*c*m)*I,e[4]=y*I,e[5]=(h*f*r-_*p*r+_*s*m-t*f*m-h*s*d+t*p*d)*I,e[6]=(_*c*r-o*f*r-_*s*l+t*f*l+o*s*d-t*c*d)*I,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*m+t*c*m)*I,e[8]=g*I,e[9]=(_*u*r-h*v*r-_*n*m+t*v*m+h*n*d-t*u*d)*I,e[10]=(o*v*r-_*a*r+_*n*l-t*v*l-o*n*d+t*a*d)*I,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*I,e[12]=P*I,e[13]=(h*v*s-_*u*s+_*n*p-t*v*p-h*n*f+t*u*f)*I,e[14]=(_*a*s-o*v*s-_*n*c+t*v*c+o*n*f-t*a*f)*I,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*p+t*a*p)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,p=r*l,m=r*h,_=r*u,v=o*h,f=o*u,d=a*u,A=c*l,y=c*h,g=c*u,P=n.x,w=n.y,I=n.z;return s[0]=(1-(v+d))*P,s[1]=(m+g)*P,s[2]=(_-y)*P,s[3]=0,s[4]=(m-g)*w,s[5]=(1-(p+d))*w,s[6]=(f+A)*w,s[7]=0,s[8]=(_+y)*I,s[9]=(f-A)*I,s[10]=(1-(p+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),_,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===vn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Zs)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),_,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===vn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Zs)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new C,gn=new ft,Ad=new C(0,0,0),Rd=new C(1,1,1),si=new C,Vr=new C,en=new C,Gc=new ft,Wc=new qt,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cd=0,Xc=new C,Qi=new qt,zn=new ft,Gr=new C,ks=new C,Pd=new C,Id=new qt,qc=new C(1,0,0),Yc=new C(0,1,0),$c=new C(0,0,1),Zc={type:"added"},Ld={type:"removed"},es={type:"childadded",child:null},ol={type:"childremoved",child:null},Lt=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Mn,n=new qt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new $e}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ks,Gr,this.up):zn.lookAt(Gr,ks,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(zn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zc),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ld),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zc),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new C(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new C,Hn=new C,al=new C,Vn=new C,ts=new C,ns=new C,Jc=new C,ll=new C,cl=new C,hl=new C,ul=new lt,dl=new lt,fl=new lt,Gn=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Hn.subVectors(n,t),al.subVectors(e,t);let o=xn.dot(xn),a=xn.dot(Hn),c=xn.dot(al),l=Hn.dot(Hn),h=Hn.dot(al),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(l*c-a*h)*p,_=(o*h-a*c)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(fl,r.z),o}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Hn.subVectors(e,t),xn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),ns.subVectors(r,n),ll.subVectors(e,n);let c=ts.dot(ll),l=ns.dot(ll);if(c<=0&&l<=0)return t.copy(n);cl.subVectors(e,s);let h=ts.dot(cl),u=ns.dot(cl);if(h>=0&&u<=h)return t.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ts,o);hl.subVectors(e,r);let m=ts.dot(hl),_=ns.dot(hl);if(_>=0&&m<=_)return t.copy(r);let v=m*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(ns,a);let f=h*_-m*u;if(f<=0&&u-h>=0&&m-_>=0)return Jc.subVectors(r,s),a=(u-h)/(u-h+(m-_)),t.copy(s).addScaledVector(Jc,a);let d=1/(f+v+p);return o=v*d,a=p*d,t.copy(n).addScaledVector(ts,o).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=tc(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pl(o,r,e+1/3),this.g=pl(o,r,e),this.b=pl(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return it.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=_t){it.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Wr);let n=Ws(ri.h,Wr.h,t),s=Ws(ri.s,Wr.s,t),r=Ws(ri.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Je;Je.NAMES=su;var Dd=0,Rn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Ri,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new C,Xr=new Me,Ud=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=os(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var Ks=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fd=0,un=new ft,ml=new Lt,is=new C,tn=new An,zs=new An,It=new C,gt=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?Qs:Ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(tn.min,zs.min),tn.expandByPoint(It),It.addVectors(tn.max,zs.max),tn.expandByPoint(It)):(tn.expandByPoint(zs.min),tn.expandByPoint(zs.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)It.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(e,l),It.add(is)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new C,c[U]=new C;let l=new C,h=new C,u=new C,p=new Me,m=new Me,_=new Me,v=new C,f=new C;function d(U,S,M){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),h.sub(l),u.sub(l),m.sub(p),_.sub(p);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(L),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(L),a[U].add(v),a[S].add(v),a[M].add(v),c[U].add(f),c[S].add(f),c[M].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,S=A.length;U<S;++U){let M=A[U],L=M.start,k=M.count;for(let j=L,te=L+k;j<te;j+=3)d(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let y=new C,g=new C,P=new C,w=new C;function I(U){P.fromBufferAttribute(s,U),w.copy(P);let S=a[U];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),g.crossVectors(w,S);let L=g.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,L)}for(let U=0,S=A.length;U<S;++U){let M=A[U],L=M.start,k=M.count;for(let j=L,te=L+k;j<te;j+=3)I(e.getX(j+0)),I(e.getX(j+1)),I(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),v=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),m=0,_=0;for(let v=0,f=c.length;v<f;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let d=0;d<h;d++)p[_++]=l[m++]}return new Ot(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],m=e(p,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new ft,Ei=new qn,qr=new ci,Kc=new C,Yr=new C,$r=new C,Zr=new C,_l=new C,Jr=new C,Qc=new C,jr=new C,Ye=class extends Lt{constructor(e=new gt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_l.fromBufferAttribute(u,e),o?Jr.addScaledVector(_l,h):Jr.addScaledVector(_l.sub(t),h))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(qr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(qr,Kc)===null||Ei.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(jc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(jc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let f=p[_],d=o[f.materialIndex],A=Math.max(f.start,m.start),y=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let g=A,P=y;g<P;g+=3){let w=a.getX(g),I=a.getX(g+1),U=a.getX(g+2);s=Kr(this,d,e,n,l,h,u,w,I,U),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let f=_,d=v;f<d;f+=3){let A=a.getX(f),y=a.getX(f+1),g=a.getX(f+2);s=Kr(this,o,e,n,l,h,u,A,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=p.length;_<v;_++){let f=p[_],d=o[f.materialIndex],A=Math.max(f.start,m.start),y=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let g=A,P=y;g<P;g+=3){let w=g,I=g+1,U=g+2;s=Kr(this,d,e,n,l,h,u,w,I,U),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let f=_,d=v;f<d;f+=3){let A=f,y=f+1,g=f+2;s=Kr(this,o,e,n,l,h,u,A,y,g),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Nd(i,e,t,n,s,r,o,a){let c;if(e.side===Vt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Xn,a),c===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(jr);return l<t.near||l>t.far?null:{distance:l,point:jr.clone(),object:i}}function Kr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,$r),i.getVertexPosition(l,Zr);let h=Nd(i,e,t,n,Yr,$r,Zr,Qc);if(h){let u=new C;Gn.getBarycoord(Qc,Yr,$r,Zr,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,c,l,u,new Me)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new C,materialIndex:0};Gn.getNormal(Yr,$r,Zr,p.normal),h.face=p,h.barycoord=u}return h}var At=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function _(v,f,d,A,y,g,P,w,I,U,S){let M=g/I,L=P/U,k=g/2,j=P/2,te=w/2,re=I+1,Q=U+1,he=0,Y=0,_e=new C;for(let be=0;be<Q;be++){let Se=be*L-j;for(let Ne=0;Ne<re;Ne++){let Xe=Ne*M-k;_e[v]=Xe*A,_e[f]=Se*y,_e[d]=te,l.push(_e.x,_e.y,_e.z),_e[v]=0,_e[f]=0,_e[d]=w>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(Ne/I),u.push(1-be/U),he+=1}}for(let be=0;be<U;be++)for(let Se=0;Se<I;Se++){let Ne=p+Se+re*be,Xe=p+Se+re*(be+1),Be=p+(Se+1)+re*(be+1),Ve=p+(Se+1)+re*be;c.push(Ne,Xe,Ve),c.push(Xe,Be,Ve),Y+=6}a.addGroup(m,Y,S),m+=Y,p+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ru={clone:zi,merge:kt},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},er=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new C,eh=new Me,th=new Me,Ut=class extends er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=-90,rs=1,yo=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ss,rs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(ss,rs,e,t);o.layers=this.layers,this.add(o);let a=new Ut(ss,rs,e,t);a.layers=this.layers,this.add(a);let c=new Ut(ss,rs,e,t);c.layers=this.layers,this.add(c);let l=new Ut(ss,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},tr=class extends Yt{constructor(e=[],t=Oi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Yn});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=yn),new yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),d=this._getHandJoint(l,v);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&p>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var gl=new C,Hd=new C,Vd=new $e,Xt=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new ci,Gd=new Me(.5,.5),Qr=new C,ms=class{constructor(e=new Xt,t=new Xt,n=new Xt,s=new Xt,r=new Xt,o=new Xt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],m=r[7],_=r[8],v=r[9],f=r[10],d=r[11],A=r[12],y=r[13],g=r[14],P=r[15];if(s[0].setComponents(l-o,m-h,d-_,P-A).normalize(),s[1].setComponents(l+o,m+h,d+_,P+A).normalize(),s[2].setComponents(l+a,m+u,d+v,P+y).normalize(),s[3].setComponents(l-a,m-u,d-v,P-y).normalize(),n)s[4].setComponents(c,p,f,g).normalize(),s[5].setComponents(l-c,m-p,d-f,P-g).normalize();else if(s[4].setComponents(l-c,m-p,d-f,P-g).normalize(),t===vn)s[5].setComponents(l+c,m+p,d+f,P+g).normalize();else if(t===Zs)s[5].setComponents(c,p,f,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=Gd.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sn=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new C,So=new C,nh=new ft,Hs=new qn,eo=new ci,xl=new C,ih=new C,hi=class extends Lt{constructor(e=new gt,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bo.distanceTo(So);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;nh.copy(s).invert(),Hs.copy(e.ray).applyMatrix4(nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=m,f=_-1;v<f;v+=l){let d=h.getX(v),A=h.getX(v+1),y=to(this,e,Hs,c,d,A,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(_-1),f=h.getX(m),d=to(this,e,Hs,c,v,f,_-1);d&&t.push(d)}}else{let m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let v=m,f=_-1;v<f;v+=l){let d=to(this,e,Hs,c,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=to(this,e,Hs,c,_-1,m,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function to(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bo.fromBufferAttribute(a,s),So.fromBufferAttribute(a,r),t.distanceSqToSegment(bo,So,xl,ih)>n)return;xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xl);if(!(l<e.near||l>e.far))return{distance:l,point:ih.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sh=new C,rh=new C,Cn=class extends hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sh.fromBufferAttribute(t,s),rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sh.distanceTo(rh);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _s=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oh=new ft,Pl=new qn,no=new ci,io=new C,sr=class extends Lt{constructor(e=new gt,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;oh.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=p,v=m;_<v;_++){let f=l.getX(_);io.fromBufferAttribute(u,f),ah(io,f,c,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,v=m;_<v;_++)io.fromBufferAttribute(u,_),ah(io,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ah(i,e,t,n,s,r,o){let a=Pl.distanceSqToPoint(i);if(a<t){let c=new C;Pl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fn=class extends Yt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends Yt{constructor(e,t,n=xi,s,r,o,a=dn,c=dn,l,h=cs,u=1){if(h!==cs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},or=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ii=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],_=0,v=[],f=n/2,d=0;A(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(p,3)),this.setAttribute("uv",new ot(m,2));function A(){let g=new C,P=new C,w=0,I=(t-e)/n;for(let U=0;U<=r;U++){let S=[],M=U/r,L=M*(t-e)+e;for(let k=0;k<=s;k++){let j=k/s,te=j*c+a,re=Math.sin(te),Q=Math.cos(te);P.x=L*re,P.y=-M*n+f,P.z=L*Q,u.push(P.x,P.y,P.z),g.set(re,I,Q).normalize(),p.push(g.x,g.y,g.z),m.push(j,1-M),S.push(_++)}v.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let M=v[S][U],L=v[S+1][U],k=v[S+1][U+1],j=v[S][U+1];(e>0||S!==0)&&(h.push(M,L,j),w+=3),(t>0||S!==r-1)&&(h.push(L,k,j),w+=3)}l.addGroup(d,w,0),d+=w}function y(g){let P=_,w=new Me,I=new C,U=0,S=g===!0?e:t,M=g===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,f*M,0),p.push(0,M,0),m.push(.5,.5),_++;let L=_;for(let k=0;k<=s;k++){let te=k/s*c+a,re=Math.cos(te),Q=Math.sin(te);I.x=S*Q,I.y=f*M,I.z=S*re,u.push(I.x,I.y,I.z),p.push(0,M,0),w.x=re*.5+.5,w.y=Q*.5*M+.5,m.push(w.x,w.y),_++}for(let k=0;k<s;k++){let j=P+k,te=L+k;g===!0?h.push(te,te+1,j):h.push(te+1,te,j),U+=3}l.addGroup(d,U,g===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gs=class i extends Ii{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eo=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let y=new C,g=new C,P=new C;for(let w=0;w<t.length;w+=3)m(t[w+0],y),m(t[w+1],g),m(t[w+2],P),c(y,g,P,A)}function c(A,y,g,P){let w=P+1,I=[];for(let U=0;U<=w;U++){I[U]=[];let S=A.clone().lerp(g,U/w),M=y.clone().lerp(g,U/w),L=w-U;for(let k=0;k<=L;k++)k===0&&U===w?I[U][k]=S:I[U][k]=S.clone().lerp(M,k/L)}for(let U=0;U<w;U++)for(let S=0;S<2*(w-U)-1;S++){let M=Math.floor(S/2);S%2===0?(p(I[U][M+1]),p(I[U+1][M]),p(I[U][M])):(p(I[U][M+1]),p(I[U+1][M+1]),p(I[U+1][M]))}}function l(A){let y=new C;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(A),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let A=new C;for(let y=0;y<r.length;y+=3){A.x=r[y+0],A.y=r[y+1],A.z=r[y+2];let g=f(A)/2/Math.PI+.5,P=d(A)/Math.PI+.5;o.push(g,1-P)}_(),u()}function u(){for(let A=0;A<o.length;A+=6){let y=o[A+0],g=o[A+2],P=o[A+4],w=Math.max(y,g,P),I=Math.min(y,g,P);w>.9&&I<.1&&(y<.2&&(o[A+0]+=1),g<.2&&(o[A+2]+=1),P<.2&&(o[A+4]+=1))}}function p(A){r.push(A.x,A.y,A.z)}function m(A,y){let g=A*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function _(){let A=new C,y=new C,g=new C,P=new C,w=new Me,I=new Me,U=new Me;for(let S=0,M=0;S<r.length;S+=9,M+=6){A.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),U.set(o[M+4],o[M+5]),P.copy(A).add(y).add(g).divideScalar(3);let L=f(P);v(w,M+0,A,L),v(I,M+2,y,L),v(U,M+4,g,L)}}function v(A,y,g,P){P<0&&A.x===1&&(o[y]=A.x-1),g.x===0&&g.z===0&&(o[y]=P/2/Math.PI+.5)}function f(A){return Math.atan2(A.z,-A.x)}function d(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var so=new C,ro=new C,vl=new C,oo=new Gn,Pn=class extends gt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(as*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),p={},m=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:v,b:f,c:d}=oo;if(v.fromBufferAttribute(a,l[0]),f.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),oo.getNormal(vl),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let A=0;A<3;A++){let y=(A+1)%3,g=u[A],P=u[y],w=oo[h[A]],I=oo[h[y]],U=`${g}_${P}`,S=`${P}_${g}`;S in p&&p[S]?(vl.dot(p[S].normal)<=r&&(m.push(w.x,w.y,w.z),m.push(I.x,I.y,I.z)),p[S]=null):U in p||(p[U]={index0:l[A],index1:l[y],normal:vl.clone()})}}for(let _ in p)if(p[_]){let{index0:v,index1:f}=p[_];so.fromBufferAttribute(a,v),ro.fromBufferAttribute(a,f),m.push(so.x,so.y,so.z),m.push(ro.x,ro.y,ro.z)}this.setAttribute("position",new ot(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new ft;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Ze(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ze(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xs=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*u+this.aX,l=p*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},To=class extends xs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ao=new C,yl=new rc,Ml=new rc,bl=new rc,vs=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),l=ao);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),_<1e-4&&(_=v),f<1e-4&&(f=v),yl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,_,v,f),Ml.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,_,v,f),bl.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,_,v,f)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Ml.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),bl.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(yl.calc(c),Ml.calc(c),bl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Wd(i,e){let t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function qd(i,e){return i*i*e}function Xs(i,e,t,n){return Wd(i,e)+Xd(i,t)+qd(i,n)}function Yd(i,e){let t=1-i;return t*t*t*e}function $d(i,e){let t=1-i;return 3*t*t*i*e}function Zd(i,e){return 3*(1-i)*i*i*e}function Jd(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Yd(i,e)+$d(i,t)+Zd(i,n)+Jd(i,s)}var ar=class extends rn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(e,s.x,r.x,o.x,a.x),qs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends rn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(e,s.x,r.x,o.x,a.x),qs(e,s.y,r.y,o.y,a.y),qs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lr=class extends rn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends rn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends rn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(e,s.x,r.x,o.x),Xs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends rn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(e,s.x,r.x,o.x),Xs(e,s.y,r.y,o.y),Xs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lh(a,c.x,l.x,h.x,u.x),lh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ro=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:vs,CubicBezierCurve:ar,CubicBezierCurve3:wo,EllipseCurve:xs,LineCurve:lr,LineCurve3:Ao,QuadraticBezierCurve:cr,QuadraticBezierCurve3:hr,SplineCurve:ur}),Co=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ro[s.type]().fromJSON(s))}return this}},dr=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new cr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ar(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new xs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class extends dr{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dr().fromJSON(s))}return this}};function jd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ou(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=nf(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=t;p<s;p+=t){let m=i[p],_=i[p+1];m<a&&(a=m),_<c&&(c=_),m>h&&(h=m),_>u&&(u=_)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return fr(r,o,t,a,c,l,0),o}function ou(i,e,t,n,s){let r;if(s===pf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ch(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ch(o/n|0,i[o],i[o+1],r);return r&&ys(r,r.next)&&(mr(r),r=r.next),r}function Li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||Mt(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&lf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Qd(i,n,s,r):Kd(i)){e.push(c.i,i.i,l.i),mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ef(Li(i),e),fr(i,e,t,n,s,r,2)):o===2&&tf(i,e,t,n,s,r):fr(Li(i),e,t,n,s,r,1);break}}}function Kd(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),p=Math.max(s,r,o),m=Math.max(a,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=m&&Gs(s,a,r,c,o,l,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Qd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,p=o.y,m=Math.min(a,c,l),_=Math.min(h,u,p),v=Math.max(a,c,l),f=Math.max(h,u,p),d=Il(m,_,e,t,n),A=Il(v,f,e,t,n),y=i.prevZ,g=i.nextZ;for(;y&&y.z>=d&&g&&g.z<=A;){if(y.x>=m&&y.x<=v&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&Gs(a,h,c,u,l,p,y.x,y.y)&&Mt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=m&&g.x<=v&&g.y>=_&&g.y<=f&&g!==s&&g!==o&&Gs(a,h,c,u,l,p,g.x,g.y)&&Mt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=v&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&Gs(a,h,c,u,l,p,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=A;){if(g.x>=m&&g.x<=v&&g.y>=_&&g.y<=f&&g!==s&&g!==o&&Gs(a,h,c,u,l,p,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ef(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ys(n,s)&&lu(n,t,t.next,s)&&pr(n,s)&&pr(s,n)&&(e.push(n.i,t.i,s.i),mr(t),mr(t.next),t=i=s),t=t.next}while(t!==i);return Li(t)}function tf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uf(o,a)){let c=cu(o,a);o=Li(o,o.next),c=Li(c,c.next),fr(o,e,t,n,s,r,0),fr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=ou(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hf(l))}s.sort(sf);for(let r=0;r<s.length;r++)t=rf(s[r],t);return t}function sf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rf(i,e){let t=of(i,e);if(!t)return e;let n=cu(t,i);return Li(n,n.next),Li(t,t.next)}function of(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ys(i,t))return t;do{if(ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&au(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);pr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&af(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function af(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function lf(i,e,t,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cf(s)}function cf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function au(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Gs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&au(i,e,t,n,s,r,o,a)}function uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!df(i,e)&&(pr(i,e)&&pr(e,i)&&ff(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||ys(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ys(i,e){return i.x===e.x&&i.y===e.y}function lu(i,e,t,n){let s=co(Mt(i,e,t)),r=co(Mt(i,e,n)),o=co(Mt(t,n,i)),a=co(Mt(t,n,e));return!!(s!==r&&o!==a||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||o===0&&lo(t,i,n)||a===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function df(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function ff(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cu(i,e){let t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ch(i,e,t,n){let s=Ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Dl=class{static triangulate(e,t,n=2){return jd(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hh(e),uh(n,e);let o=e.length;t.forEach(hh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,uh(n,t[c]);let a=Dl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends gt{constructor(e=new ui([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:mf,y,g=!1,P,w,I,U;d&&(y=d.getSpacedPoints(h),g=!0,p=!1,P=d.computeFrenetFrames(h,!1),w=new C,I=new C,U=new C),p||(f=0,m=0,_=0,v=0);let S=a.extractPoints(l),M=S.shape,L=S.holes;if(!Ai.isClockWise(M)){M=M.reverse();for(let $=0,z=L.length;$<z;$++){let Z=L[$];Ai.isClockWise(Z)&&(L[$]=Z.reverse())}}function j($){let Z=10000000000000001e-36,K=$[0];for(let me=1;me<=$.length;me++){let ae=me%$.length,ve=$[ae],we=ve.x-K.x,Ue=ve.y-K.y,R=we*we+Ue*Ue,x=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(K.x),Math.abs(K.y)),O=Z*x*x;if(R<=O){$.splice(ae,1),me--;continue}K=ve}}j(M),L.forEach(j);let te=L.length,re=M;for(let $=0;$<te;$++){let z=L[$];M=M.concat(z)}function Q($,z,Z){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(z,Z)}let he=M.length;function Y($,z,Z){let K,me,ae,ve=$.x-z.x,we=$.y-z.y,Ue=Z.x-$.x,R=Z.y-$.y,x=ve*ve+we*we,O=ve*R-we*Ue;if(Math.abs(O)>Number.EPSILON){let ne=Math.sqrt(x),ge=Math.sqrt(Ue*Ue+R*R),b=z.x-we/ne,q=z.y+ve/ne,F=Z.x-R/ge,B=Z.y+Ue/ge,V=((F-b)*R-(B-q)*Ue)/(ve*R-we*Ue);K=b+ve*V-$.x,me=q+we*V-$.y;let N=K*K+me*me;if(N<=2)return new Me(K,me);ae=Math.sqrt(N/2)}else{let ne=!1;ve>Number.EPSILON?Ue>Number.EPSILON&&(ne=!0):ve<-Number.EPSILON?Ue<-Number.EPSILON&&(ne=!0):Math.sign(we)===Math.sign(R)&&(ne=!0),ne?(K=-we,me=ve,ae=Math.sqrt(x)):(K=ve,me=we,ae=Math.sqrt(x/2))}return new Me(K/ae,me/ae)}let _e=[];for(let $=0,z=re.length,Z=z-1,K=$+1;$<z;$++,Z++,K++)Z===z&&(Z=0),K===z&&(K=0),_e[$]=Y(re[$],re[Z],re[K]);let be=[],Se,Ne=_e.concat();for(let $=0,z=te;$<z;$++){let Z=L[$];Se=[];for(let K=0,me=Z.length,ae=me-1,ve=K+1;K<me;K++,ae++,ve++)ae===me&&(ae=0),ve===me&&(ve=0),Se[K]=Y(Z[K],Z[ae],Z[ve]);be.push(Se),Ne=Ne.concat(Se)}let Xe;if(f===0)Xe=Ai.triangulateShape(re,L);else{let $=[],z=[];for(let Z=0;Z<f;Z++){let K=Z/f,me=m*Math.cos(K*Math.PI/2),ae=_*Math.sin(K*Math.PI/2)+v;for(let ve=0,we=re.length;ve<we;ve++){let Ue=Q(re[ve],_e[ve],ae);De(Ue.x,Ue.y,-me),K===0&&$.push(Ue)}for(let ve=0,we=te;ve<we;ve++){let Ue=L[ve];Se=be[ve];let R=[];for(let x=0,O=Ue.length;x<O;x++){let ne=Q(Ue[x],Se[x],ae);De(ne.x,ne.y,-me),K===0&&R.push(ne)}K===0&&z.push(R)}}Xe=Ai.triangulateShape($,z)}let Be=Xe.length,Ve=_+v;for(let $=0;$<he;$++){let z=p?Q(M[$],Ne[$],Ve):M[$];g?(I.copy(P.normals[0]).multiplyScalar(z.x),w.copy(P.binormals[0]).multiplyScalar(z.y),U.copy(y[0]).add(I).add(w),De(U.x,U.y,U.z)):De(z.x,z.y,0)}for(let $=1;$<=h;$++)for(let z=0;z<he;z++){let Z=p?Q(M[z],Ne[z],Ve):M[z];g?(I.copy(P.normals[$]).multiplyScalar(Z.x),w.copy(P.binormals[$]).multiplyScalar(Z.y),U.copy(y[$]).add(I).add(w),De(U.x,U.y,U.z)):De(Z.x,Z.y,u/h*$)}for(let $=f-1;$>=0;$--){let z=$/f,Z=m*Math.cos(z*Math.PI/2),K=_*Math.sin(z*Math.PI/2)+v;for(let me=0,ae=re.length;me<ae;me++){let ve=Q(re[me],_e[me],K);De(ve.x,ve.y,u+Z)}for(let me=0,ae=L.length;me<ae;me++){let ve=L[me];Se=be[me];for(let we=0,Ue=ve.length;we<Ue;we++){let R=Q(ve[we],Se[we],K);g?De(R.x,R.y+y[h-1].y,y[h-1].x+Z):De(R.x,R.y,u+Z)}}}le(),de();function le(){let $=s.length/3;if(p){let z=0,Z=he*z;for(let K=0;K<Be;K++){let me=Xe[K];Le(me[2]+Z,me[1]+Z,me[0]+Z)}z=h+f*2,Z=he*z;for(let K=0;K<Be;K++){let me=Xe[K];Le(me[0]+Z,me[1]+Z,me[2]+Z)}}else{for(let z=0;z<Be;z++){let Z=Xe[z];Le(Z[2],Z[1],Z[0])}for(let z=0;z<Be;z++){let Z=Xe[z];Le(Z[0]+he*h,Z[1]+he*h,Z[2]+he*h)}}n.addGroup($,s.length/3-$,0)}function de(){let $=s.length/3,z=0;Ce(re,z),z+=re.length;for(let Z=0,K=L.length;Z<K;Z++){let me=L[Z];Ce(me,z),z+=me.length}n.addGroup($,s.length/3-$,1)}function Ce($,z){let Z=$.length;for(;--Z>=0;){let K=Z,me=Z-1;me<0&&(me=$.length-1);for(let ae=0,ve=h+f*2;ae<ve;ae++){let we=he*ae,Ue=he*(ae+1),R=z+K+we,x=z+me+we,O=z+me+Ue,ne=z+K+Ue;X(R,x,O,ne)}}}function De($,z,Z){c.push($),c.push(z),c.push(Z)}function Le($,z,Z){Te($),Te(z),Te(Z);let K=s.length/3,me=A.generateTopUV(n,s,K-3,K-2,K-1);E(me[0]),E(me[1]),E(me[2])}function X($,z,Z,K){Te($),Te(z),Te(K),Te(z),Te(Z),Te(K);let me=s.length/3,ae=A.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);E(ae[0]),E(ae[1]),E(ae[3]),E(ae[1]),E(ae[2]),E(ae[3])}function Te($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function E($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _f(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ro[s.type]().fromJSON(s)),new i(n,e.options)}},mf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],m=e[s*3+1],_=e[s*3+2],v=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(p,1-_),new Me(v,1-d)]:[new Me(a,1-c),new Me(h,1-u),new Me(m,1-_),new Me(f,1-d)]}};function _f(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _r=class i extends Eo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$t=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,p=t/c,m=[],_=[],v=[],f=[];for(let d=0;d<h;d++){let A=d*p-o;for(let y=0;y<l;y++){let g=y*u-r;_.push(g,-A,0),v.push(0,0,1),f.push(y/a),f.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<a;A++){let y=A+l*d,g=A+l*(d+1),P=A+1+l*(d+1),w=A+1+l*d;m.push(y,g,w),m.push(g,P,w)}this.setIndex(m),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ui=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,p=new C,m=[],_=[],v=[],f=[];for(let d=0;d<=n;d++){let A=[],y=d/n,g=0;d===0&&o===0?g=.5/t:d===n&&c===Math.PI&&(g=-.5/t);for(let P=0;P<=t;P++){let w=P/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),_.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),f.push(w+g,1-y),A.push(l++)}h.push(A)}for(let d=0;d<n;d++)for(let A=0;A<t;A++){let y=h[d][A+1],g=h[d][A],P=h[d+1][A],w=h[d+1][A+1];(d!==0||o>0)&&m.push(y,g,w),(d!==n-1||c<Math.PI)&&m.push(g,P,w)}this.setIndex(m),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ms=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,p=new C;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let v=_/s*r,f=m/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(_/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let v=(s+1)*m+_-1,f=(s+1)*(m-1)+_-1,d=(s+1)*(m-1)+_,A=(s+1)*m+_;o.push(v,f,A),o.push(f,d,A)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gr=class i extends gt{constructor(e=new hr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new Me,h=new C,u=[],p=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(p,3)),this.setAttribute("uv",new ot(m,2));function v(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),A(),d()}function f(y){h=e.getPointAt(y/t,h);let g=o.normals[y],P=o.binormals[y];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,U=Math.sin(I),S=-Math.cos(I);c.x=S*g.x+U*P.x,c.y=S*g.y+U*P.y,c.z=S*g.z+U*P.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let P=(s+1)*(y-1)+(g-1),w=(s+1)*y+(g-1),I=(s+1)*y+g,U=(s+1)*(y-1)+g;_.push(P,w,U),_.push(w,I,U)}}function A(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)l.x=y/t,l.y=g/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var di=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xr=class extends di{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Po=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=e,a=2*t-n;break;case Al:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=e,c=2*n-t;break;case Al:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),v=_*_,f=v*_,d=-p*f+2*p*v-p*_,A=(1+p)*f+(-1.5-2*p)*v+(-.5+p)*_+1,y=(-1-m)*f+(1.5+m)*v+.5*_,g=m*f-m*v;for(let P=0;P!==a;++P)r[P]=d*o[h+P]+A*o[l+P]+y*o[c+P]+g*o[u+P];return r}},Do=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},Uo=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&gf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,p=u-n,m=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[p+_]||v!==t[m+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=_o;var fi=class extends on{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ys;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="color";var No=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="number";var Oo=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends on{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ys;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var ko=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hu=new ko,zo=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yr=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sl=new ft,dh=new C,fh=new C,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ph=new ft,Vs=new C,El=new C,Ul=class extends Ho{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),El.copy(n.position),El.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}},Ni=class extends bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mr=class extends er{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fl=class extends Ho{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},br=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var oc="\\[\\]\\.:\\/",xf=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",vf="[^"+oc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",ac),Mf=/(WCOD+)?/.source.replace("WCOD",vf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Ef=new RegExp("^"+yf+Mf+bf+Sf+"$"),Tf=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Nl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E0=new Float32Array(1);var mh=new ft,Sr=class{constructor(e,t,n=0,s=1/0){this.ray=new qn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(e,t=!0,n=[]){return Ol(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ol(e[s],this,n,t);return n.sort(_h),n}};function _h(i,e){return i.distance-e.distance}function Ol(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ol(r[o],e,t,!0)}}var Es=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Er=class extends Tn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function lc(i,e,t,n){let s=wf(n);switch(t){case $l:return i*e;case Jl:return i*e/s.components*s.byteLength;case sa:return i*e/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case ra:return i*e*2/s.components*s.byteLength;case Zl:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case oa:return i*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(e,8)/4;case aa:case ca:return Math.max(i,8)*Math.max(e,8)/2;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ra:case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ia:case La:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wf(i){switch(i){case bn:case Wl:return{byteLength:1,components:1};case ws:case Xl:case As:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case xi:case ta:case Ln:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<u.length;m++){let _=u[p],v=u[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,u[p]=v)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let v=u[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Cf,alphahash_pars_fragment:Pf,alphamap_fragment:If,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Nf,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:kf,beginnormal_vertex:zf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:$f,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:jf,common:Kf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:ap,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Tp,lights_physical_fragment:wp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Np,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:zp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:$p,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:_m,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:Em,uv_pars_vertex:Tm,uv_vertex:wm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Dm,depth_vert:Um,depth_frag:Fm,distanceRGBA_vert:Nm,distanceRGBA_frag:Om,equirect_vert:Bm,equirect_frag:km,linedashed_vert:zm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:$m,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:jm,meshphysical_vert:Km,meshphysical_frag:Qm,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},Pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Dn={basic:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:kt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:kt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:kt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:kt([Pe.points,Pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:kt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:kt([Pe.common,Pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:kt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:kt([Pe.sprite,Pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:kt([Pe.common,Pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:kt([Pe.lights,Pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Dn.physical={uniforms:kt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Fa={r:0,b:0,g:0},Hi=new Mn,l_=new ft;function c_(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,u=null,p=0,m=null;function _(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function v(y){let g=!1,P=_(y);P===null?d(a,c):P&&P.isColor&&(d(P,1),g=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,g){let P=_(g);P&&(P.isCubeTexture||P.mapping===Tr)?(h===void 0&&(h=new Ye(new At(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:zi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(g.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Hi)),h.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,(u!==P||p!==P.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,p=P.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Ye(new $t(2,2),new nn({name:"BackgroundMaterial",uniforms:zi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||p!==P.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,p=P.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,g){y.getRGB(Fa,sc(i)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,g,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:v,addToRenderList:f,dispose:A}}function h_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,L,k,j,te){let re=!1,Q=u(j,k,L);r!==Q&&(r=Q,l(r.object)),re=m(M,j,k,te),re&&_(M,j,k,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,g(M,L,k,j),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,k){let j=k.wireframe===!0,te=n[M.id];te===void 0&&(te={},n[M.id]=te);let re=te[L.id];re===void 0&&(re={},te[L.id]=re);let Q=re[j];return Q===void 0&&(Q=p(c()),re[j]=Q),Q}function p(M){let L=[],k=[],j=[];for(let te=0;te<t;te++)L[te]=0,k[te]=0,j[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:j,object:M,attributes:{},index:null}}function m(M,L,k,j){let te=r.attributes,re=L.attributes,Q=0,he=k.getAttributes();for(let Y in he)if(he[Y].location>=0){let be=te[Y],Se=re[Y];if(Se===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),be===void 0||be.attribute!==Se||Se&&be.data!==Se.data)return!0;Q++}return r.attributesNum!==Q||r.index!==j}function _(M,L,k,j){let te={},re=L.attributes,Q=0,he=k.getAttributes();for(let Y in he)if(he[Y].location>=0){let be=re[Y];be===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));let Se={};Se.attribute=be,be&&be.data&&(Se.data=be.data),te[Y]=Se,Q++}r.attributes=te,r.attributesNum=Q,r.index=j}function v(){let M=r.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function f(M){d(M,0)}function d(M,L){let k=r.newAttributes,j=r.enabledAttributes,te=r.attributeDivisors;k[M]=1,j[M]===0&&(i.enableVertexAttribArray(M),j[M]=1),te[M]!==L&&(i.vertexAttribDivisor(M,L),te[M]=L)}function A(){let M=r.newAttributes,L=r.enabledAttributes;for(let k=0,j=L.length;k<j;k++)L[k]!==M[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function y(M,L,k,j,te,re,Q){Q===!0?i.vertexAttribIPointer(M,L,k,te,re):i.vertexAttribPointer(M,L,k,j,te,re)}function g(M,L,k,j){v();let te=j.attributes,re=k.getAttributes(),Q=L.defaultAttributeValues;for(let he in re){let Y=re[he];if(Y.location>=0){let _e=te[he];if(_e===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),_e!==void 0){let be=_e.normalized,Se=_e.itemSize,Ne=e.get(_e);if(Ne===void 0)continue;let Xe=Ne.buffer,Be=Ne.type,Ve=Ne.bytesPerElement,le=Be===i.INT||Be===i.UNSIGNED_INT||_e.gpuType===ta;if(_e.isInterleavedBufferAttribute){let de=_e.data,Ce=de.stride,De=_e.offset;if(de.isInstancedInterleavedBuffer){for(let Le=0;Le<Y.locationSize;Le++)d(Y.location+Le,de.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Le=0;Le<Y.locationSize;Le++)f(Y.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Le=0;Le<Y.locationSize;Le++)y(Y.location+Le,Se/Y.locationSize,Be,be,Ce*Ve,(De+Se/Y.locationSize*Le)*Ve,le)}else{if(_e.isInstancedBufferAttribute){for(let de=0;de<Y.locationSize;de++)d(Y.location+de,_e.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let de=0;de<Y.locationSize;de++)f(Y.location+de);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let de=0;de<Y.locationSize;de++)y(Y.location+de,Se/Y.locationSize,Be,be,Se*Ve,Se/Y.locationSize*de*Ve,le)}}else if(Q!==void 0){let be=Q[he];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Y.location,be);break;case 3:i.vertexAttrib3fv(Y.location,be);break;case 4:i.vertexAttrib4fv(Y.location,be);break;default:i.vertexAttrib1fv(Y.location,be)}}}}A()}function P(){U();for(let M in n){let L=n[M];for(let k in L){let j=L[k];for(let te in j)h(j[te].object),delete j[te];delete L[k]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let k in L){let j=L[k];for(let te in j)h(j[te].object),delete j[te];delete L[k]}delete n[M.id]}function I(M){for(let L in n){let k=n[L];if(k[M.id]===void 0)continue;let j=k[M.id];for(let te in j)h(j[te].object),delete j[te];delete k[M.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:f,disableUnusedAttributes:A}}function u_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];t.update(m,n,1)}function c(l,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*p[v];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function d_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==pn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ln&&!U)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:P,maxSamples:w}}function f_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xt,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let _=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!f)r?h(null):l();else{let A=r?0:n,y=A*4,g=d.clippingState||null;c.value=g,g=h(_,p,y,m);for(let P=0;P!==y;++P)g[P]=t[P];d.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,_){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=c.value,_!==!0||f===null){let d=m+v*4,A=p.matrixWorldInverse;a.getNormalMatrix(A),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,g=m;y!==v;++y,g+=4)o.copy(u[y]).applyMatrix4(A,a),o.normal.toArray(f,g),f[g+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function p_(i){let e=new WeakMap;function t(o,a){return a===Ko?o.mapping=Oi:a===Qo&&(o.mapping=Bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===Qo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Is=4,uu=[.125,.215,.35,.446,.526,.582],Wi=20,cc=new Mr,du=new Je,hc=null,uc=0,dc=0,fc=!1,Gi=(1+Math.sqrt(5))/2,Ps=1/Gi,fu=[new C(-Gi,Ps,0),new C(Gi,Ps,0),new C(-Ps,0,Gi),new C(Ps,0,Gi),new C(0,Gi,-Ps),new C(0,Gi,Ps),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],m_=new C,Ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=m_}=r;hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,e.scissorTest=!1,Na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:As,format:pn,colorSpace:Pi,depthBuffer:!1},s=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(r)),this._blurMaterial=g_(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,cc)}_sceneToCubeUV(e,t,n,s,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(du),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Bt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),f=new Ye(new At,v),d=!1,A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,d=!0):(v.color.copy(du),d=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let P=this._cubeSize;Na(s,g*P,y>2?P:0,P,P),u.setRenderTarget(s),d&&u.render(f,c),u.render(e,c)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Oi||e.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Na(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fu[(s-r-1)%fu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Wi-1),v=r/_,f=isFinite(r)?1+Math.floor(h*v):Wi;f>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Wi}`);let d=[],A=0;for(let I=0;I<Wi;++I){let U=I/v,S=Math.exp(-U*U/2);d.push(S),I===0?A+=S:I<f&&(A+=2*S)}for(let I=0;I<d.length;I++)d[I]=d[I]/A;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=_,p.mipInt.value=y-n;let g=this._sizeLods[s],P=3*g*(s>y-Is?s-y+Is:0),w=4*(this._cubeSize-g);Na(t,P,w,3*g,2*g),c.setRenderTarget(t),c.render(u,cc)}};function __(i){let e=[],t=[],n=[],s=i,r=i-Is+1+uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Is?c=uu[o-i+Is-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,v=3,f=2,d=1,A=new Float32Array(v*_*m),y=new Float32Array(f*_*m),g=new Float32Array(d*_*m);for(let w=0;w<m;w++){let I=w%3*2/3-1,U=w>2?0:-1,S=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];A.set(S,v*_*w),y.set(p,f*_*w);let M=[w,w,w,w,w,w];g.set(M,d*_*w)}let P=new gt;P.setAttribute("position",new Ot(A,v)),P.setAttribute("uv",new Ot(y,f)),P.setAttribute("faceIndex",new Ot(g,d)),e.push(P),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pu(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function g_(i,e,t){let n=new Float32Array(Wi),s=new C(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function mu(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function _u(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function x_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ko||c===Qo,h=c===Oi||c===Bi;if(l||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ba(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Ba(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function y_(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function l(u){let p=[],m=u.index,_=u.attributes.position,v=0;if(m!==null){let A=m.array;v=m.version;for(let y=0,g=A.length;y<g;y+=3){let P=A[y+0],w=A[y+1],I=A[y+2];p.push(P,w,w,I,I,P)}}else if(_!==void 0){let A=_.array;v=_.version;for(let y=0,g=A.length/3-1;y<g;y+=3){let P=y+0,w=y+1,I=y+2;p.push(P,w,w,I,I,P)}}else return;let f=new(ic(p)?Qs:Ks)(p,1);f.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,f)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function M_(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*o),t.update(m,n,1)}function l(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*o,_),t.update(m,n,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let f=0;for(let d=0;d<_;d++)f+=m[d];t.update(f,n,1)}function u(p,m,_,v){if(_===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)l(p[d]/o,m[d],v[d]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,_);let d=0;for(let A=0;A<_;A++)d+=m[A]*v[A];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S_(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],y=0;m===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let g=a.attributes.position.count*y,P=1;g>e.maxTextureSize&&(P=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let w=new Float32Array(g*P*4*u),I=new js(w,g,P,u);I.type=Ln,I.needsUpdate=!0;let U=y*4;for(let M=0;M<u;M++){let L=f[M],k=d[M],j=A[M],te=g*P*4*M;for(let re=0;re<L.count;re++){let Q=re*U;m===!0&&(s.fromBufferAttribute(L,re),w[te+Q+0]=s.x,w[te+Q+1]=s.y,w[te+Q+2]=s.z,w[te+Q+3]=0),_===!0&&(s.fromBufferAttribute(k,re),w[te+Q+4]=s.x,w[te+Q+5]=s.y,w[te+Q+6]=s.z,w[te+Q+7]=0),v===!0&&(s.fromBufferAttribute(j,re),w[te+Q+8]=s.x,w[te+Q+9]=s.y,w[te+Q+10]=s.z,w[te+Q+11]=j.itemSize===4?s.w:1)}}p={count:u,texture:I,size:new Me(g,P)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function E_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fu=new Yt,gu=new rr(1,1),Nu=new js,Ou=new vo,Bu=new tr,xu=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function za(i,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Ct(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Ct(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),Ct(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function N_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gu.compareFunction=Ql,r=gu):r=Fu,t.setTexture2D(e||r,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ou,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bu,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nu,s)}function W_(i){switch(i){case 5126:return T_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return N_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function X_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function $_(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j_(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function Q_(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function og(i,e,t){let n=this.cache,s=e.length,r=za(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fu,r[o])}function ag(i,e,t){let n=this.cache,s=e.length,r=za(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ou,r[o])}function lg(i,e,t){let n=this.cache,s=e.length,r=za(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bu,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=za(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nu,r[o])}function hg(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Su(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Su(t,l===void 0?new mc(a,i,e):new _c(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new gc(a),Su(t,u)),t=u}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ug(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Eu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tu=new $e;function mg(i){it._getMatrix(Tu,it.workingColorSpace,i);let e=`mat3( ${Tu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),a)}else return r}function _g(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case kh:t="Linear";break;case zh:t="Reinhard";break;case Hh:t="Cineon";break;case jo:t="ACESFilmic";break;case Gh:t="AgX";break;case Wh:t="Neutral";break;case Vh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oa=new C;function xg(){it.getLuminanceCoefficients(Oa);let i=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ir(i){return i!==""}function Au(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(bg,Eg)}var Sg=new Map;function Eg(i,e){let t=Ke[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xc(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(Tg,wg)}function wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Go?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oi:case Bi:e="ENVMAP_TYPE_CUBE";break;case Tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function Pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Oh:e="ENVMAP_BLENDING_MIX";break;case Bh:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ag(t),l=Rg(t),h=Cg(t),u=Pg(t),p=Ig(t),m=vg(t),_=yg(r),v=s.createProgram(),f,d,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ir).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ir).join(`
`),d.length>0&&(d+=`
`)):(f=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),d=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ke.tonemapping_pars_fragment:"",t.toneMapping!==$n?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=xc(o),o=Au(o,t),o=Ru(o,t),a=xc(a),a=Au(a,t),a=Ru(a,t),o=Cu(o),a=Cu(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=A+f+o,g=A+d+a,P=Eu(s,s.VERTEX_SHADER,y),w=Eu(s,s.FRAGMENT_SHADER,g);s.attachShader(v,P),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",j=s.getShaderInfoLog(P)||"",te=s.getShaderInfoLog(w)||"",re=k.trim(),Q=j.trim(),he=te.trim(),Y=!0,_e=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,w);else{let be=wu(s,P,"vertex"),Se=wu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+re+`
`+be+`
`+Se)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(Q===""||he==="")&&(_e=!1);_e&&(L.diagnostics={runnable:Y,programLog:re,vertexShader:{log:Q,prefix:f},fragmentShader:{log:he,prefix:d}})}s.deleteShader(P),s.deleteShader(w),U=new Ls(s,v),S=Mg(s,v)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,dg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}var Dg=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function Ug(i,e,t,n,s,r,o){let a=new fs,c=new vc,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function f(S,M,L,k,j){let te=k.fog,re=j.geometry,Q=S.isMeshStandardMaterial?k.environment:null,he=(S.isMeshStandardMaterial?t:e).get(S.envMap||Q),Y=he&&he.mapping===Tr?he.image.height:null,_e=_[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let be=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Se=be!==void 0?be.length:0,Ne=0;re.morphAttributes.position!==void 0&&(Ne=1),re.morphAttributes.normal!==void 0&&(Ne=2),re.morphAttributes.color!==void 0&&(Ne=3);let Xe,Be,Ve,le;if(_e){let xe=Dn[_e];Xe=xe.vertexShader,Be=xe.fragmentShader}else Xe=S.vertexShader,Be=S.fragmentShader,c.update(S),Ve=c.getVertexShaderID(S),le=c.getFragmentShaderID(S);let de=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=j.isInstancedMesh===!0,Le=j.isBatchedMesh===!0,X=!!S.map,Te=!!S.matcap,E=!!he,$=!!S.aoMap,z=!!S.lightMap,Z=!!S.bumpMap,K=!!S.normalMap,me=!!S.displacementMap,ae=!!S.emissiveMap,ve=!!S.metalnessMap,we=!!S.roughnessMap,Ue=S.anisotropy>0,R=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,ne=S.sheen>0,ge=S.transmission>0,b=Ue&&!!S.anisotropyMap,q=R&&!!S.clearcoatMap,F=R&&!!S.clearcoatNormalMap,B=R&&!!S.clearcoatRoughnessMap,V=O&&!!S.iridescenceMap,N=O&&!!S.iridescenceThicknessMap,J=ne&&!!S.sheenColorMap,W=ne&&!!S.sheenRoughnessMap,pe=!!S.specularMap,ce=!!S.specularColorMap,Re=!!S.specularIntensityMap,D=ge&&!!S.transmissionMap,ee=ge&&!!S.thicknessMap,fe=!!S.gradientMap,ye=!!S.alphaMap,ue=S.alphaTest>0,oe=!!S.alphaHash,Ae=!!S.extensions,Ge=$n;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let tt={shaderID:_e,shaderType:S.type,shaderName:S.name,vertexShader:Xe,fragmentShader:Be,defines:S.defines,customVertexShaderID:Ve,customFragmentShaderID:le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Le,batchingColor:Le&&j._colorsTexture!==null,instancing:De,instancingColor:De&&j.instanceColor!==null,instancingMorph:De&&j.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Pi,alphaToCoverage:!!S.alphaToCoverage,map:X,matcap:Te,envMap:E,envMapMode:E&&he.mapping,envMapCubeUVHeight:Y,aoMap:$,lightMap:z,bumpMap:Z,normalMap:K,displacementMap:p&&me,emissiveMap:ae,normalMapObjectSpace:K&&S.normalMapType===$h,normalMapTangentSpace:K&&S.normalMapType===Kl,metalnessMap:ve,roughnessMap:we,anisotropy:Ue,anisotropyMap:b,clearcoat:R,clearcoatMap:q,clearcoatNormalMap:F,clearcoatRoughnessMap:B,dispersion:x,iridescence:O,iridescenceMap:V,iridescenceThicknessMap:N,sheen:ne,sheenColorMap:J,sheenRoughnessMap:W,specularMap:pe,specularColorMap:ce,specularIntensityMap:Re,transmission:ge,transmissionMap:D,thicknessMap:ee,gradientMap:fe,opaque:S.transparent===!1&&S.blending===Ri&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:ue,alphaHash:oe,combine:S.combine,mapUv:X&&v(S.map.channel),aoMapUv:$&&v(S.aoMap.channel),lightMapUv:z&&v(S.lightMap.channel),bumpMapUv:Z&&v(S.bumpMap.channel),normalMapUv:K&&v(S.normalMap.channel),displacementMapUv:me&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:ve&&v(S.metalnessMap.channel),roughnessMapUv:we&&v(S.roughnessMap.channel),anisotropyMapUv:b&&v(S.anisotropyMap.channel),clearcoatMapUv:q&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:N&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:J&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:W&&v(S.sheenRoughnessMap.channel),specularMapUv:pe&&v(S.specularMap.channel),specularColorMapUv:ce&&v(S.specularColorMap.channel),specularIntensityMapUv:Re&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:ee&&v(S.thicknessMap.channel),alphaMapUv:ye&&v(S.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(K||Ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!re.attributes.uv&&(X||ye),fog:!!te,useFog:S.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:j.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:X&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===St,flipSided:S.side===Vt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ae&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&S.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(A(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function A(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let M=_[S.type],L;if(M){let k=Dn[M];L=ru.clone(k.uniforms)}else L=S.uniforms;return L}function P(S,M){let L;for(let k=0,j=h.length;k<j;k++){let te=h[k];if(te.cacheKey===M){L=te,++L.usedTimes;break}}return L===void 0&&(L=new Lg(i,M,S,r),h.push(L)),L}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function U(){c.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:g,acquireProgram:P,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:U}}function Fg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,m,_,v,f){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:v,group:f},i[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=v,d.group=f),e++,d}function a(u,p,m,_,v,f){let d=o(u,p,m,_,v,f);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(u,p,m,_,v,f){let d=o(u,p,m,_,v,f);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,p){t.length>1&&t.sort(u||Ng),n.length>1&&n.sort(p||Iu),s.length>1&&s.sort(p||Iu)}function h(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Lu,i.set(n,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Je};break;case"SpotLight":t={position:new C,direction:new C,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vg(i){let e=new Bg,t=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ft,o=new ft;function a(l){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,_=0,v=0,f=0,d=0,A=0,y=0,g=0,P=0,w=0,I=0;l.sort(Hg);for(let S=0,M=l.length;S<M;S++){let L=l[S],k=L.color,j=L.intensity,te=L.distance,re=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*j,u+=k.g*j,p+=k.b*j;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],j);I++}else if(L.isDirectionalLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let he=L.shadow,Y=t.get(L);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=Q,m++}else if(L.isSpotLight){let Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(k).multiplyScalar(j),Q.distance=te,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;let he=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,he.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=he.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=re,g++}v++}else if(L.isRectAreaLight){let Q=e.get(L);Q.color.copy(k).multiplyScalar(j),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=Q,f++}else if(L.isPointLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let he=L.shadow,Y=t.get(L);Y.shadowIntensity=he.intensity,Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,Y.shadowCameraNear=he.camera.near,Y.shadowCameraFar=he.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=re,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=Q,_++}else if(L.isHemisphereLight){let Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(j),Q.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[d]=Q,d++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let U=n.hash;(U.directionalLength!==m||U.pointLength!==_||U.spotLength!==v||U.rectAreaLength!==f||U.hemiLength!==d||U.numDirectionalShadows!==A||U.numPointShadows!==y||U.numSpotShadows!==g||U.numSpotMaps!==P||U.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=f,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,U.directionalLength=m,U.pointLength=_,U.spotLength=v,U.rectAreaLength=f,U.hemiLength=d,U.numDirectionalShadows=A,U.numPointShadows=y,U.numSpotShadows=g,U.numSpotMaps=P,U.numLightProbes=I,n.version=zg++)}function c(l,h){let u=0,p=0,m=0,_=0,v=0,f=h.matrixWorldInverse;for(let d=0,A=l.length;d<A;d++){let y=l[d];if(y.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),u++}else if(y.isSpotLight){let g=n.spot[m];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let g=n.rectArea[_];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let g=n.point[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(f),v++}}}return{setup:a,setupView:c,state:n}}function Du(i){let e=new Vg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Du(i),e.set(s,[a])):r>=o.length?(a=new Du(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,e,t){let n=new ms,s=new Me,r=new Me,o=new lt,a=new Po({depthPacking:Yh}),c=new Io,l={},h=t.maxTextureSize,u={[Xn]:Vt,[Vt]:Xn,[St]:St},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new gt;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(_,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let d=this.type;this.render=function(w,I,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Yn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let j=d!==In&&this.type===In,te=d===In&&this.type!==In;for(let re=0,Q=w.length;re<Q;re++){let he=w[re],Y=he.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let _e=Y.getFrameExtents();if(s.multiply(_e),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_e.x),s.x=r.x*_e.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_e.y),s.y=r.y*_e.y,Y.mapSize.y=r.y)),Y.map===null||j===!0||te===!0){let Se=this.type!==In?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new wn(s.x,s.y,Se),Y.map.texture.name=he.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let be=Y.getViewportCount();for(let Se=0;Se<be;Se++){let Ne=Y.getViewport(Se);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),k.viewport(o),Y.updateMatrices(he,Se),n=Y.getFrustum(),g(I,U,Y.camera,he,this.type)}Y.isPointLightShadow!==!0&&this.type===In&&A(Y,U),Y.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(S,M,L)};function A(w,I){let U=e.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(I,null,U,p,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(I,null,U,m,v,null)}function y(w,I,U,S){let M=null,L=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=U.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let k=M.uuid,j=I.uuid,te=l[k];te===void 0&&(te={},l[k]=te);let re=te[j];re===void 0&&(re=M.clone(),te[j]=re,I.addEventListener("dispose",P)),M=re}if(M.visible=I.visible,M.wireframe=I.wireframe,S===In?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=U}return M}function g(w,I,U,S,M){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===In)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let j=e.update(w),te=w.material;if(Array.isArray(te)){let re=j.groups;for(let Q=0,he=re.length;Q<he;Q++){let Y=re[Q],_e=te[Y.materialIndex];if(_e&&_e.visible){let be=y(w,_e,S,M);w.onBeforeShadow(i,w,I,U,j,be,Y),i.renderBufferDirect(U,null,j,be,w,Y),w.onAfterShadow(i,w,I,U,j,be,Y)}}}else if(te.visible){let re=y(w,te,S,M);w.onBeforeShadow(i,w,I,U,j,re,null),i.renderBufferDirect(U,null,j,re,w,null),w.onAfterShadow(i,w,I,U,j,re,null)}}let k=w.children;for(let j=0,te=k.length;j<te;j++)g(k[j],I,U,S,M)}function P(w){w.target.removeEventListener("dispose",P);for(let U in l){let S=l[U],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Yg={[Wo]:Xo,[qo]:Zo,[Yo]:Jo,[Ci]:$o,[Xo]:Wo,[Zo]:qo,[Jo]:Yo,[$o]:Ci};function $g(i,e){function t(){let D=!1,ee=new lt,fe=null,ye=new lt(0,0,0,0);return{setMask:function(ue){fe!==ue&&!D&&(i.colorMask(ue,ue,ue,ue),fe=ue)},setLocked:function(ue){D=ue},setClear:function(ue,oe,Ae,Ge,tt){tt===!0&&(ue*=Ge,oe*=Ge,Ae*=Ge),ee.set(ue,oe,Ae,Ge),ye.equals(ee)===!1&&(i.clearColor(ue,oe,Ae,Ge),ye.copy(ee))},reset:function(){D=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,fe=null,ye=null,ue=null;return{setReversed:function(oe){if(ee!==oe){let Ae=e.get("EXT_clip_control");oe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ee=oe;let Ge=ue;ue=null,this.setClear(Ge)}},getReversed:function(){return ee},setTest:function(oe){oe?de(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(oe){fe!==oe&&!D&&(i.depthMask(oe),fe=oe)},setFunc:function(oe){if(ee&&(oe=Yg[oe]),ye!==oe){switch(oe){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=oe}},setLocked:function(oe){D=oe},setClear:function(oe){ue!==oe&&(ee&&(oe=1-oe),i.clearDepth(oe),ue=oe)},reset:function(){D=!1,fe=null,ye=null,ue=null,ee=!1}}}function s(){let D=!1,ee=null,fe=null,ye=null,ue=null,oe=null,Ae=null,Ge=null,tt=null;return{setTest:function(xe){D||(xe?de(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(xe){ee!==xe&&!D&&(i.stencilMask(xe),ee=xe)},setFunc:function(xe,ke,at){(fe!==xe||ye!==ke||ue!==at)&&(i.stencilFunc(xe,ke,at),fe=xe,ye=ke,ue=at)},setOp:function(xe,ke,at){(oe!==xe||Ae!==ke||Ge!==at)&&(i.stencilOp(xe,ke,at),oe=xe,Ae=ke,Ge=at)},setLocked:function(xe){D=xe},setClear:function(xe){tt!==xe&&(i.clearStencil(xe),tt=xe)},reset:function(){D=!1,ee=null,fe=null,ye=null,ue=null,oe=null,Ae=null,Ge=null,tt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,m=[],_=null,v=!1,f=null,d=null,A=null,y=null,g=null,P=null,w=null,I=new Je(0,0,0),U=0,S=!1,M=null,L=null,k=null,j=null,te=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,he=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Q=he>=1):Y.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Q=he>=2);let _e=null,be={},Se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Xe=new lt().fromArray(Se),Be=new lt().fromArray(Ne);function Ve(D,ee,fe,ye){let ue=new Uint8Array(4),oe=i.createTexture();i.bindTexture(D,oe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<fe;Ae++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ee+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return oe}let le={};le[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Ci),Z(!1),K(Bl),de(i.CULL_FACE),$(Yn);function de(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ce(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function De(D,ee){return u[D]!==ee?(i.bindFramebuffer(D,ee),u[D]=ee,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ee),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Le(D,ee){let fe=m,ye=!1;if(D){fe=p.get(ee),fe===void 0&&(fe=[],p.set(ee,fe));let ue=D.textures;if(fe.length!==ue.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ae=ue.length;oe<Ae;oe++)fe[oe]=i.COLOR_ATTACHMENT0+oe;fe.length=ue.length,ye=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ye=!0);ye&&i.drawBuffers(fe)}function X(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Te={[li]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};Te[bh]=i.MIN,Te[Sh]=i.MAX;let E={[Eh]:i.ZERO,[Th]:i.ONE,[wh]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[Lh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Ch]:i.ONE_MINUS_DST_ALPHA,[Dh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function $(D,ee,fe,ye,ue,oe,Ae,Ge,tt,xe){if(D===Yn){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(de(i.BLEND),v=!0),D!==vh){if(D!==f||xe!==S){if((d!==li||g!==li)&&(i.blendEquation(i.FUNC_ADD),d=li,g=li),xe)switch(D){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,y=null,P=null,w=null,I.set(0,0,0),U=0,f=D,S=xe}return}ue=ue||ee,oe=oe||fe,Ae=Ae||ye,(ee!==d||ue!==g)&&(i.blendEquationSeparate(Te[ee],Te[ue]),d=ee,g=ue),(fe!==A||ye!==y||oe!==P||Ae!==w)&&(i.blendFuncSeparate(E[fe],E[ye],E[oe],E[Ae]),A=fe,y=ye,P=oe,w=Ae),(Ge.equals(I)===!1||tt!==U)&&(i.blendColor(Ge.r,Ge.g,Ge.b,tt),I.copy(Ge),U=tt),f=D,S=!1}function z(D,ee){D.side===St?Ce(i.CULL_FACE):de(i.CULL_FACE);let fe=D.side===Vt;ee&&(fe=!fe),Z(fe),D.blending===Ri&&D.transparent===!1?$(Yn):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ye=D.stencilWrite;a.setTest(ye),ye&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function K(D){D!==gh?(de(i.CULL_FACE),D!==L&&(D===Bl?i.cullFace(i.BACK):D===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),L=D}function me(D){D!==k&&(Q&&i.lineWidth(D),k=D)}function ae(D,ee,fe){D?(de(i.POLYGON_OFFSET_FILL),(j!==ee||te!==fe)&&(i.polygonOffset(ee,fe),j=ee,te=fe)):Ce(i.POLYGON_OFFSET_FILL)}function ve(D){D?de(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function we(D){D===void 0&&(D=i.TEXTURE0+re-1),_e!==D&&(i.activeTexture(D),_e=D)}function Ue(D,ee,fe){fe===void 0&&(_e===null?fe=i.TEXTURE0+re-1:fe=_e);let ye=be[fe];ye===void 0&&(ye={type:void 0,texture:void 0},be[fe]=ye),(ye.type!==D||ye.texture!==ee)&&(_e!==fe&&(i.activeTexture(fe),_e=fe),i.bindTexture(D,ee||le[D]),ye.type=D,ye.texture=ee)}function R(){let D=be[_e];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function b(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(D){Xe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Xe.copy(D))}function W(D){Be.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Be.copy(D))}function pe(D,ee){let fe=l.get(ee);fe===void 0&&(fe=new WeakMap,l.set(ee,fe));let ye=fe.get(D);ye===void 0&&(ye=i.getUniformBlockIndex(ee,D.name),fe.set(D,ye))}function ce(D,ee){let ye=l.get(ee).get(D);c.get(ee)!==ye&&(i.uniformBlockBinding(ee,ye,D.__bindingPointIndex),c.set(ee,ye))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},_e=null,be={},u={},p=new WeakMap,m=[],_=null,v=!1,f=null,d=null,A=null,y=null,g=null,P=null,w=null,I=new Je(0,0,0),U=0,S=!1,M=null,L=null,k=null,j=null,te=null,Xe.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ce,bindFramebuffer:De,drawBuffers:Le,useProgram:X,setBlending:$,setMaterial:z,setFlipSided:Z,setCullFace:K,setLineWidth:me,setPolygonOffset:ae,setScissorTest:ve,activeTexture:we,bindTexture:Ue,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:V,texImage3D:N,updateUBOMapping:pe,uniformBlockBinding:ce,texStorage2D:F,texStorage3D:B,texSubImage2D:ne,texSubImage3D:ge,compressedTexSubImage2D:b,compressedTexSubImage3D:q,scissor:J,viewport:W,reset:Re}}function Zg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,x){return m?new OffscreenCanvas(R,x):Js("canvas")}function v(R,x,O){let ne=1,ge=Ue(R);if((ge.width>O||ge.height>O)&&(ne=O/Math.max(ge.width,ge.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let b=Math.floor(ne*ge.width),q=Math.floor(ne*ge.height);u===void 0&&(u=_(b,q));let F=x?_(b,q):u;return F.width=b,F.height=q,F.getContext("2d").drawImage(R,0,0,b,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+b+"x"+q+")."),F}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),R;return R}function f(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,x,O,ne,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let b=x;if(x===i.RED&&(O===i.FLOAT&&(b=i.R32F),O===i.HALF_FLOAT&&(b=i.R16F),O===i.UNSIGNED_BYTE&&(b=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(b=i.R8UI),O===i.UNSIGNED_SHORT&&(b=i.R16UI),O===i.UNSIGNED_INT&&(b=i.R32UI),O===i.BYTE&&(b=i.R8I),O===i.SHORT&&(b=i.R16I),O===i.INT&&(b=i.R32I)),x===i.RG&&(O===i.FLOAT&&(b=i.RG32F),O===i.HALF_FLOAT&&(b=i.RG16F),O===i.UNSIGNED_BYTE&&(b=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(b=i.RG8UI),O===i.UNSIGNED_SHORT&&(b=i.RG16UI),O===i.UNSIGNED_INT&&(b=i.RG32UI),O===i.BYTE&&(b=i.RG8I),O===i.SHORT&&(b=i.RG16I),O===i.INT&&(b=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(b=i.RGB8UI),O===i.UNSIGNED_SHORT&&(b=i.RGB16UI),O===i.UNSIGNED_INT&&(b=i.RGB32UI),O===i.BYTE&&(b=i.RGB8I),O===i.SHORT&&(b=i.RGB16I),O===i.INT&&(b=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(b=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(b=i.RGBA16UI),O===i.UNSIGNED_INT&&(b=i.RGBA32UI),O===i.BYTE&&(b=i.RGBA8I),O===i.SHORT&&(b=i.RGBA16I),O===i.INT&&(b=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(b=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(b=i.R11F_G11F_B10F)),x===i.RGBA){let q=ge?$s:it.getTransfer(ne);O===i.FLOAT&&(b=i.RGBA32F),O===i.HALF_FLOAT&&(b=i.RGBA16F),O===i.UNSIGNED_BYTE&&(b=q===ct?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(b=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(b=i.RGB5_A1)}return(b===i.R16F||b===i.R32F||b===i.RG16F||b===i.RG32F||b===i.RGBA16F||b===i.RGBA32F)&&e.get("EXT_color_buffer_float"),b}function g(R,x){let O;return R?x===null||x===xi||x===Rs?O=i.DEPTH24_STENCIL8:x===Ln?O=i.DEPTH32F_STENCIL8:x===ws&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xi||x===Rs?O=i.DEPTH_COMPONENT24:x===Ln?O=i.DEPTH_COMPONENT32F:x===ws&&(O=i.DEPTH_COMPONENT16),O}function P(R,x){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==yn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function w(R){let x=R.target;x.removeEventListener("dispose",w),U(x),x.isVideoTexture&&h.delete(x)}function I(R){let x=R.target;x.removeEventListener("dispose",I),M(x)}function U(R){let x=n.get(R);if(x.__webglInit===void 0)return;let O=R.source,ne=p.get(O);if(ne){let ge=ne[x.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&S(R),Object.keys(ne).length===0&&p.delete(O)}n.remove(R)}function S(R){let x=n.get(R);i.deleteTexture(x.__webglTexture);let O=R.source,ne=p.get(O);delete ne[x.__cacheKey],o.memory.textures--}function M(R){let x=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let ge=0;ge<x.__webglFramebuffer[ne].length;ge++)i.deleteFramebuffer(x.__webglFramebuffer[ne][ge]);else i.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[ne]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=R.textures;for(let ne=0,ge=O.length;ne<ge;ne++){let b=n.get(O[ne]);b.__webglTexture&&(i.deleteTexture(b.__webglTexture),o.memory.textures--),n.remove(O[ne])}n.remove(R)}let L=0;function k(){L=0}function j(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function te(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function re(R,x){let O=n.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let ne=R.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(O,R,x);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function Q(R,x){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){le(O,R,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function he(R,x){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){le(O,R,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function Y(R,x){let O=n.get(R);if(R.version>0&&O.__version!==R.version){de(O,R,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let _e={[En]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},be={[dn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Se={[Zh]:i.NEVER,[tu]:i.ALWAYS,[Jh]:i.LESS,[Ql]:i.LEQUAL,[jh]:i.EQUAL,[eu]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function Ne(R,x){if(x.type===Ln&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===yn||x.magFilter===ea||x.magFilter===wr||x.magFilter===gi||x.minFilter===yn||x.minFilter===ea||x.minFilter===wr||x.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,_e[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,_e[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,_e[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,be[x.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,be[x.minFilter]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn||x.minFilter!==wr&&x.minFilter!==gi||x.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Xe(R,x){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",w));let ne=x.source,ge=p.get(ne);ge===void 0&&(ge={},p.set(ne,ge));let b=te(x);if(b!==R.__cacheKey){ge[b]===void 0&&(ge[b]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ge[b].usedTimes++;let q=ge[R.__cacheKey];q!==void 0&&(ge[R.__cacheKey].usedTimes--,q.usedTimes===0&&S(x)),R.__cacheKey=b,R.__webglTexture=ge[b].texture}return O}function Be(R,x,O){return Math.floor(Math.floor(R/O)/x)}function Ve(R,x,O,ne){let b=R.updateRanges;if(b.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,ne,x.data);else{b.sort((N,J)=>N.start-J.start);let q=0;for(let N=1;N<b.length;N++){let J=b[q],W=b[N],pe=J.start+J.count,ce=Be(W.start,x.width,4),Re=Be(J.start,x.width,4);W.start<=pe+1&&ce===Re&&Be(W.start+W.count-1,x.width,4)===ce?J.count=Math.max(J.count,W.start+W.count-J.start):(++q,b[q]=W)}b.length=q+1;let F=i.getParameter(i.UNPACK_ROW_LENGTH),B=i.getParameter(i.UNPACK_SKIP_PIXELS),V=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let N=0,J=b.length;N<J;N++){let W=b[N],pe=Math.floor(W.start/4),ce=Math.ceil(W.count/4),Re=pe%x.width,D=Math.floor(pe/x.width),ee=ce,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Re,D,ee,fe,O,ne,x.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,F),i.pixelStorei(i.UNPACK_SKIP_PIXELS,B),i.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function le(R,x,O){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);let ge=Xe(R,x),b=x.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+O);let q=n.get(b);if(b.version!==q.__version||ge===!0){t.activeTexture(i.TEXTURE0+O);let F=it.getPrimaries(it.workingColorSpace),B=x.colorSpace===Zn?null:it.getPrimaries(x.colorSpace),V=x.colorSpace===Zn||F===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let N=v(x.image,!1,s.maxTextureSize);N=we(x,N);let J=r.convert(x.format,x.colorSpace),W=r.convert(x.type),pe=y(x.internalFormat,J,W,x.colorSpace,x.isVideoTexture);Ne(ne,x);let ce,Re=x.mipmaps,D=x.isVideoTexture!==!0,ee=q.__version===void 0||ge===!0,fe=b.dataReady,ye=P(x,N);if(x.isDepthTexture)pe=g(x.format===Cs,x.type),ee&&(D?t.texStorage2D(i.TEXTURE_2D,1,pe,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,pe,N.width,N.height,0,J,W,null));else if(x.isDataTexture)if(Re.length>0){D&&ee&&t.texStorage2D(i.TEXTURE_2D,ye,pe,Re[0].width,Re[0].height);for(let ue=0,oe=Re.length;ue<oe;ue++)ce=Re[ue],D?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ce.width,ce.height,J,W,ce.data):t.texImage2D(i.TEXTURE_2D,ue,pe,ce.width,ce.height,0,J,W,ce.data);x.generateMipmaps=!1}else D?(ee&&t.texStorage2D(i.TEXTURE_2D,ye,pe,N.width,N.height),fe&&Ve(x,N,J,W)):t.texImage2D(i.TEXTURE_2D,0,pe,N.width,N.height,0,J,W,N.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,pe,Re[0].width,Re[0].height,N.depth);for(let ue=0,oe=Re.length;ue<oe;ue++)if(ce=Re[ue],x.format!==pn)if(J!==null)if(D){if(fe)if(x.layerUpdates.size>0){let Ae=lc(ce.width,ce.height,x.format,x.type);for(let Ge of x.layerUpdates){let tt=ce.data.subarray(Ge*Ae/ce.data.BYTES_PER_ELEMENT,(Ge+1)*Ae/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ge,ce.width,ce.height,1,J,tt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ce.width,ce.height,N.depth,J,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,pe,ce.width,ce.height,N.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ce.width,ce.height,N.depth,J,W,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,pe,ce.width,ce.height,N.depth,0,J,W,ce.data)}else{D&&ee&&t.texStorage2D(i.TEXTURE_2D,ye,pe,Re[0].width,Re[0].height);for(let ue=0,oe=Re.length;ue<oe;ue++)ce=Re[ue],x.format!==pn?J!==null?D?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ce.width,ce.height,J,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,pe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ce.width,ce.height,J,W,ce.data):t.texImage2D(i.TEXTURE_2D,ue,pe,ce.width,ce.height,0,J,W,ce.data)}else if(x.isDataArrayTexture)if(D){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,pe,N.width,N.height,N.depth),fe)if(x.layerUpdates.size>0){let ue=lc(N.width,N.height,x.format,x.type);for(let oe of x.layerUpdates){let Ae=N.data.subarray(oe*ue/N.data.BYTES_PER_ELEMENT,(oe+1)*ue/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,N.width,N.height,1,J,W,Ae)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,J,W,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,N.width,N.height,N.depth,0,J,W,N.data);else if(x.isData3DTexture)D?(ee&&t.texStorage3D(i.TEXTURE_3D,ye,pe,N.width,N.height,N.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,J,W,N.data)):t.texImage3D(i.TEXTURE_3D,0,pe,N.width,N.height,N.depth,0,J,W,N.data);else if(x.isFramebufferTexture){if(ee)if(D)t.texStorage2D(i.TEXTURE_2D,ye,pe,N.width,N.height);else{let ue=N.width,oe=N.height;for(let Ae=0;Ae<ye;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,pe,ue,oe,0,J,W,null),ue>>=1,oe>>=1}}else if(Re.length>0){if(D&&ee){let ue=Ue(Re[0]);t.texStorage2D(i.TEXTURE_2D,ye,pe,ue.width,ue.height)}for(let ue=0,oe=Re.length;ue<oe;ue++)ce=Re[ue],D?fe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J,W,ce):t.texImage2D(i.TEXTURE_2D,ue,pe,J,W,ce);x.generateMipmaps=!1}else if(D){if(ee){let ue=Ue(N);t.texStorage2D(i.TEXTURE_2D,ye,pe,ue.width,ue.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,W,N)}else t.texImage2D(i.TEXTURE_2D,0,pe,J,W,N);f(x)&&d(ne),q.__version=b.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function de(R,x,O){if(x.image.length!==6)return;let ne=Xe(R,x),ge=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let b=n.get(ge);if(ge.version!==b.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);let q=it.getPrimaries(it.workingColorSpace),F=x.colorSpace===Zn?null:it.getPrimaries(x.colorSpace),B=x.colorSpace===Zn||q===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let V=x.isCompressedTexture||x.image[0].isCompressedTexture,N=x.image[0]&&x.image[0].isDataTexture,J=[];for(let oe=0;oe<6;oe++)!V&&!N?J[oe]=v(x.image[oe],!0,s.maxCubemapSize):J[oe]=N?x.image[oe].image:x.image[oe],J[oe]=we(x,J[oe]);let W=J[0],pe=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),Re=y(x.internalFormat,pe,ce,x.colorSpace),D=x.isVideoTexture!==!0,ee=b.__version===void 0||ne===!0,fe=ge.dataReady,ye=P(x,W);Ne(i.TEXTURE_CUBE_MAP,x);let ue;if(V){D&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Re,W.width,W.height);for(let oe=0;oe<6;oe++){ue=J[oe].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){let Ge=ue[Ae];x.format!==pn?pe!==null?D?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,Ge.width,Ge.height,pe,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,Re,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,Ge.width,Ge.height,pe,ce,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,Re,Ge.width,Ge.height,0,pe,ce,Ge.data)}}}else{if(ue=x.mipmaps,D&&ee){ue.length>0&&ye++;let oe=Ue(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Re,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(N){D?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,J[oe].width,J[oe].height,pe,ce,J[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Re,J[oe].width,J[oe].height,0,pe,ce,J[oe].data);for(let Ae=0;Ae<ue.length;Ae++){let tt=ue[Ae].image[oe].image;D?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,tt.width,tt.height,pe,ce,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,Re,tt.width,tt.height,0,pe,ce,tt.data)}}else{D?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,pe,ce,J[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Re,pe,ce,J[oe]);for(let Ae=0;Ae<ue.length;Ae++){let Ge=ue[Ae];D?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,pe,ce,Ge.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,Re,pe,ce,Ge.image[oe])}}}f(x)&&d(i.TEXTURE_CUBE_MAP),b.__version=ge.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Ce(R,x,O,ne,ge,b){let q=r.convert(O.format,O.colorSpace),F=r.convert(O.type),B=y(O.internalFormat,q,F,O.colorSpace),V=n.get(x),N=n.get(O);if(N.__renderTarget=x,!V.__hasExternalTextures){let J=Math.max(1,x.width>>b),W=Math.max(1,x.height>>b);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,b,B,J,W,x.depth,0,q,F,null):t.texImage2D(ge,b,B,J,W,0,q,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ae(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ge,N.__webglTexture,0,me(x)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ge,N.__webglTexture,b),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){let ne=x.depthTexture,ge=ne&&ne.isDepthTexture?ne.type:null,b=g(x.stencilBuffer,ge),q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=me(x);ae(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,b,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,b,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,b,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,R)}else{let ne=x.textures;for(let ge=0;ge<ne.length;ge++){let b=ne[ge],q=r.convert(b.format,b.colorSpace),F=r.convert(b.type),B=y(b.internalFormat,q,F,b.colorSpace),V=me(x);O&&ae(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,B,x.width,x.height):ae(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,B,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,B,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(x.depthTexture);ne.__renderTarget=x,(!ne.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),re(x.depthTexture,0);let ge=ne.__webglTexture,b=me(x);if(x.depthTexture.format===cs)ae(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(x.depthTexture.format===Cs)ae(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function X(R){let x=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let ge=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",ge)};ne.addEventListener("dispose",ge),x.__depthDisposeCallback=ge}x.__boundDepthTexture=ne}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let ne=R.texture.mipmaps;ne&&ne.length>0?Le(x.__webglFramebuffer[0],R):Le(x.__webglFramebuffer,R)}else if(O){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),De(x.__webglDepthbuffer[ne],R,!1);else{let ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,b)}}else{let ne=R.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),De(x.__webglDepthbuffer,R,!1);else{let ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,b)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(R,x,O){let ne=n.get(R);x!==void 0&&Ce(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&X(R)}function E(R){let x=R.texture,O=n.get(R),ne=n.get(x);R.addEventListener("dispose",I);let ge=R.textures,b=R.isWebGLCubeRenderTarget===!0,q=ge.length>1;if(q||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,o.memory.textures++),b){O.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[F]=[];for(let B=0;B<x.mipmaps.length;B++)O.__webglFramebuffer[F][B]=i.createFramebuffer()}else O.__webglFramebuffer[F]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)O.__webglFramebuffer[F]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(q)for(let F=0,B=ge.length;F<B;F++){let V=n.get(ge[F]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let F=0;F<ge.length;F++){let B=ge[F];O.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[F]);let V=r.convert(B.format,B.colorSpace),N=r.convert(B.type),J=y(B.internalFormat,V,N,B.colorSpace,R.isXRRenderTarget===!0),W=me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,O.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),De(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(b){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0)for(let B=0;B<x.mipmaps.length;B++)Ce(O.__webglFramebuffer[F][B],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,B);else Ce(O.__webglFramebuffer[F],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);f(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){for(let F=0,B=ge.length;F<B;F++){let V=ge[F],N=n.get(V),J=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,N.__webglTexture),Ne(J,V),Ce(O.__webglFramebuffer,R,V,i.COLOR_ATTACHMENT0+F,J,0),f(V)&&d(J)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,ne.__webglTexture),Ne(F,x),x.mipmaps&&x.mipmaps.length>0)for(let B=0;B<x.mipmaps.length;B++)Ce(O.__webglFramebuffer[B],R,x,i.COLOR_ATTACHMENT0,F,B);else Ce(O.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,F,0);f(x)&&d(F),t.unbindTexture()}R.depthBuffer&&X(R)}function $(R){let x=R.textures;for(let O=0,ne=x.length;O<ne;O++){let ge=x[O];if(f(ge)){let b=A(R),q=n.get(ge).__webglTexture;t.bindTexture(b,q),d(b),t.unbindTexture()}}}let z=[],Z=[];function K(R){if(R.samples>0){if(ae(R)===!1){let x=R.textures,O=R.width,ne=R.height,ge=i.COLOR_BUFFER_BIT,b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(R),F=x.length>1;if(F)for(let V=0;V<x.length;V++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let B=R.texture.mipmaps;B&&B.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let V=0;V<x.length;V++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let N=n.get(x[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,O,ne,0,0,O,ne,ge,i.NEAREST),c===!0&&(z.length=0,Z.length=0,z.push(i.COLOR_ATTACHMENT0+V),R.depthBuffer&&R.resolveDepthBuffer===!1&&(z.push(b),Z.push(b),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let V=0;V<x.length;V++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let N=n.get(x[V]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ve(R){let x=o.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function we(R,x){let O=R.colorSpace,ne=R.format,ge=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Pi&&O!==Zn&&(it.getTransfer(O)===ct?(ne!==pn||ge!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=k,this.setTexture2D=re,this.setTexture2DArray=Q,this.setTexture3D=he,this.setTextureCube=Y,this.rebindTextures=Te,this.setupRenderTarget=E,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ae}function Jg(i,e){function t(n,s=Zn){let r,o=it.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Zl)return i.RGB;if(n===pn)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===sa)return i.RED_INTEGER;if(n===jl)return i.RG;if(n===ra)return i.RG_INTEGER;if(n===oa)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===la||n===ca||n===ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===da)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===_a||n===ga||n===xa||n===va||n===ya||n===Ma||n===ba||n===Sa||n===Ea||n===Ta||n===wa||n===Aa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Pa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ia||n===La||n===Da||n===Ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:jg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Tn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,m=null,_=null,v=typeof XRWebGLBinding<"u",f=new Mc,d={},A=t.getContextAttributes(),y=null,g=null,P=[],w=[],I=new Me,U=null,S=new Ut;S.viewport=new lt;let M=new Ut;M.viewport=new lt;let L=[S,M],k=new Vo,j=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let de=P[le];return de===void 0&&(de=new ps,P[le]=de),de.getTargetRaySpace()},this.getControllerGrip=function(le){let de=P[le];return de===void 0&&(de=new ps,P[le]=de),de.getGripSpace()},this.getHand=function(le){let de=P[le];return de===void 0&&(de=new ps,P[le]=de),de.getHandSpace()};function re(le){let de=w.indexOf(le.inputSource);if(de===-1)return;let Ce=P[de];Ce!==void 0&&(Ce.update(le.inputSource,le.frame,l||o),Ce.dispatchEvent({type:le.type,data:le.inputSource}))}function Q(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",he);for(let le=0;le<P.length;le++){let de=w[le];de!==null&&(w[le]=null,P[le].disconnect(de))}j=null,te=null,f.reset();for(let le in d)delete d[le];e.setRenderTarget(y),m=null,p=null,u=null,s=null,g=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",he),A.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,De=null,Le=null;A.depth&&(Le=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=A.stencil?Cs:cs,De=A.stencil?Rs:xi);let X={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(X),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new wn(p.textureWidth,p.textureHeight,{format:pn,type:bn,depthTexture:new rr(p.textureWidth,p.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new wn(m.framebufferWidth,m.framebufferHeight,{format:pn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function he(le){for(let de=0;de<le.removed.length;de++){let Ce=le.removed[de],De=w.indexOf(Ce);De>=0&&(w[De]=null,P[De].disconnect(Ce))}for(let de=0;de<le.added.length;de++){let Ce=le.added[de],De=w.indexOf(Ce);if(De===-1){for(let X=0;X<P.length;X++)if(X>=w.length){w.push(Ce),De=X;break}else if(w[X]===null){w[X]=Ce,De=X;break}if(De===-1)break}let Le=P[De];Le&&Le.connect(Ce)}}let Y=new C,_e=new C;function be(le,de,Ce){Y.setFromMatrixPosition(de.matrixWorld),_e.setFromMatrixPosition(Ce.matrixWorld);let De=Y.distanceTo(_e),Le=de.projectionMatrix.elements,X=Ce.projectionMatrix.elements,Te=Le[14]/(Le[10]-1),E=Le[14]/(Le[10]+1),$=(Le[9]+1)/Le[5],z=(Le[9]-1)/Le[5],Z=(Le[8]-1)/Le[0],K=(X[8]+1)/X[0],me=Te*Z,ae=Te*K,ve=De/(-Z+K),we=ve*-Z;if(de.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(we),le.translateZ(ve),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Le[10]===-1)le.projectionMatrix.copy(de.projectionMatrix),le.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Ue=Te+ve,R=E+ve,x=me-we,O=ae+(De-we),ne=$*E/R*Ue,ge=z*E/R*Ue;le.projectionMatrix.makePerspective(x,O,ne,ge,Ue,R),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Se(le,de){de===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(de.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let de=le.near,Ce=le.far;f.texture!==null&&(f.depthNear>0&&(de=f.depthNear),f.depthFar>0&&(Ce=f.depthFar)),k.near=M.near=S.near=de,k.far=M.far=S.far=Ce,(j!==k.near||te!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),j=k.near,te=k.far),k.layers.mask=le.layers.mask|6,S.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let De=le.parent,Le=k.cameras;Se(k,De);for(let X=0;X<Le.length;X++)Se(Le[X],De);Le.length===2?be(k,S,M):k.projectionMatrix.copy(S.projectionMatrix),Ne(le,k,De)};function Ne(le,de,Ce){Ce===null?le.matrix.copy(de.matrixWorld):(le.matrix.copy(Ce.matrixWorld),le.matrix.invert(),le.matrix.multiply(de.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(de.projectionMatrix),le.projectionMatrixInverse.copy(de.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=hs*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(le){c=le,p!==null&&(p.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(k)},this.getCameraTexture=function(le){return d[le]};let Xe=null;function Be(le,de){if(h=de.getViewerPose(l||o),_=de,h!==null){let Ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let De=!1;Ce.length!==k.cameras.length&&(k.cameras.length=0,De=!0);for(let E=0;E<Ce.length;E++){let $=Ce[E],z=null;if(m!==null)z=m.getViewport($);else{let K=u.getViewSubImage(p,$);z=K.viewport,E===0&&(e.setRenderTargetTextures(g,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(g))}let Z=L[E];Z===void 0&&(Z=new Ut,Z.layers.enable(E),Z.viewport=new lt,L[E]=Z),Z.matrix.fromArray($.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray($.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(z.x,z.y,z.width,z.height),E===0&&(k.matrix.copy(Z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),De===!0&&k.cameras.push(Z)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let E=u.getDepthInformation(Ce[0]);E&&E.isValid&&E.texture&&f.init(E,s.renderState)}if(Le&&Le.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<Ce.length;E++){let $=Ce[E].camera;if($){let z=d[$];z||(z=new or,d[$]=z);let Z=u.getCameraImage($);z.sourceTexture=Z}}}}for(let Ce=0;Ce<P.length;Ce++){let De=w[Ce],Le=P[Ce];De!==null&&Le!==void 0&&Le.update(De,de,l||o)}Xe&&Xe(le,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let Ve=new Uu;Ve.setAnimationLoop(Be),this.setAnimationLoop=function(le){Xe=le},this.dispose=function(){}}},Vi=new Mn,Qg=new ft;function e0(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,sc(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,A,y,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,g)):d.isMeshMatcapMaterial?(r(f,d),_(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),v(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&a(f,d)):d.isPointsMaterial?c(f,d,A,y):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Vt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Vt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let A=e.get(d),y=A.envMap,g=A.envMapRotation;y&&(f.envMap.value=y,Vi.copy(g),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),f.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Vi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function a(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function c(f,d,A,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*A,f.scale.value=y*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,A){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Vt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,d){d.matcap&&(f.matcap.value=d.matcap)}function v(f,d){let A=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){let g=y.program;n.uniformBlockBinding(A,g)}function l(A,y){let g=s[A.id];g===void 0&&(_(A),g=h(A),s[A.id]=g,A.addEventListener("dispose",f));let P=y.program;n.updateUBOMapping(A,P);let w=e.render.frame;r[A.id]!==w&&(p(A),r[A.id]=w)}function h(A){let y=u();A.__bindingPointIndex=y;let g=i.createBuffer(),P=A.__size,w=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let y=s[A.id],g=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,I=g.length;w<I;w++){let U=Array.isArray(g[w])?g[w]:[g[w]];for(let S=0,M=U.length;S<M;S++){let L=U[S];if(m(L,w,S,P)===!0){let k=L.__offset,j=Array.isArray(L.value)?L.value:[L.value],te=0;for(let re=0;re<j.length;re++){let Q=j[re],he=v(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,k+te,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,te),te+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,y,g,P){let w=A.value,I=y+"_"+g;if(P[I]===void 0)return typeof w=="number"||typeof w=="boolean"?P[I]=w:P[I]=w.clone(),!0;{let U=P[I];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return P[I]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function _(A){let y=A.uniforms,g=0,P=16;for(let I=0,U=y.length;I<U;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,L=S.length;M<L;M++){let k=S[M],j=Array.isArray(k.value)?k.value:[k.value];for(let te=0,re=j.length;te<re;te++){let Q=j[te],he=v(Q),Y=g%P,_e=Y%he.boundary,be=Y+_e;g+=_e,be!==0&&P-be<he.storage&&(g+=P-be),k.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=he.storage}}}let w=g%P;return w>0&&(g+=P-w),A.__size=g,A.__cache={},this}function v(A){let y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function f(A){let y=A.target;y.removeEventListener("dispose",f);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ka=class{constructor(e={}){let{canvas:t=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),v=new Int32Array(4),f=null,d=null,A=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,P=!1;this._outputColorSpace=_t;let w=0,I=0,U=null,S=-1,M=null,L=new lt,k=new lt,j=null,te=new Je(0),re=0,Q=t.width,he=t.height,Y=1,_e=null,be=null,Se=new lt(0,0,Q,he),Ne=new lt(0,0,Q,he),Xe=!1,Be=new ms,Ve=!1,le=!1,de=new ft,Ce=new C,De=new lt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function Te(){return U===null?Y:1}let E=n;function $(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ue,!1),E===null){let H="webgl2";if(E=$(H,T),E===null)throw $(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let z,Z,K,me,ae,ve,we,Ue,R,x,O,ne,ge,b,q,F,B,V,N,J,W,pe,ce,Re;function D(){z=new v_(E),z.init(),pe=new Jg(E,z),Z=new d_(E,z,e,pe),K=new $g(E,z),Z.reversedDepthBuffer&&p&&K.buffers.depth.setReversed(!0),me=new b_(E),ae=new Fg,ve=new Zg(E,z,K,ae,Z,pe,me),we=new p_(g),Ue=new x_(g),R=new Rf(E),ce=new h_(E,R),x=new y_(E,R,me,ce),O=new E_(E,x,R,me),N=new S_(E,Z,ve),F=new f_(ae),ne=new Ug(g,we,Ue,z,Z,ce,F),ge=new e0(g,ae),b=new Og,q=new Gg(z),V=new c_(g,we,Ue,K,O,m,c),B=new qg(g,O,Z),Re=new t0(E,me,Z,K),J=new u_(E,z,me),W=new M_(E,z,me),me.programs=ne.programs,g.capabilities=Z,g.extensions=z,g.properties=ae,g.renderLists=b,g.shadowMap=B,g.state=K,g.info=me}D();let ee=new bc(g,E);this.xr=ee,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let T=z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(Q,he,!1))},this.getSize=function(T){return T.set(Q,he)},this.setSize=function(T,H,ie=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,he=H,t.width=Math.floor(T*Y),t.height=Math.floor(H*Y),ie===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Q*Y,he*Y).floor()},this.setDrawingBufferSize=function(T,H,ie){Q=T,he=H,Y=ie,t.width=Math.floor(T*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,H,ie,se){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,H,ie,se),K.viewport(L.copy(Se).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,H,ie,se){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,H,ie,se),K.scissor(k.copy(Ne).multiplyScalar(Y).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){K.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){be=T},this.getClearColor=function(T){return T.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,ie=!0){let se=0;if(T){let G=!1;if(U!==null){let Ee=U.texture.format;G=Ee===oa||Ee===ra||Ee===sa}if(G){let Ee=U.texture.type,Ie=Ee===bn||Ee===xi||Ee===ws||Ee===Rs||Ee===na||Ee===ia,Oe=V.getClearColor(),Fe=V.getClearAlpha(),We=Oe.r,qe=Oe.g,ze=Oe.b;Ie?(_[0]=We,_[1]=qe,_[2]=ze,_[3]=Fe,E.clearBufferuiv(E.COLOR,0,_)):(v[0]=We,v[1]=qe,v[2]=ze,v[3]=Fe,E.clearBufferiv(E.COLOR,0,v))}else se|=E.COLOR_BUFFER_BIT}H&&(se|=E.DEPTH_BUFFER_BIT),ie&&(se|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),V.dispose(),b.dispose(),q.dispose(),ae.dispose(),we.dispose(),Ue.dispose(),O.dispose(),ce.dispose(),Re.dispose(),ne.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",at),ee.removeEventListener("sessionend",xt),nt.stop()};function fe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=me.autoReset,H=B.enabled,ie=B.autoUpdate,se=B.needsUpdate,G=B.type;D(),me.autoReset=T,B.enabled=H,B.autoUpdate=ie,B.needsUpdate=se,B.type=G}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let H=T.target;H.removeEventListener("dispose",oe),Ae(H)}function Ae(T){Ge(T),ae.remove(T)}function Ge(T){let H=ae.get(T).programs;H!==void 0&&(H.forEach(function(ie){ne.releaseProgram(ie)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,ie,se,G,Ee){H===null&&(H=Le);let Ie=G.isMesh&&G.matrixWorld.determinant()<0,Oe=td(T,H,ie,se,G);K.setMaterial(se,Ie);let Fe=ie.index,We=1;if(se.wireframe===!0){if(Fe=x.getWireframeAttribute(ie),Fe===void 0)return;We=2}let qe=ie.drawRange,ze=ie.attributes.position,Qe=qe.start*We,ht=(qe.start+qe.count)*We;Ee!==null&&(Qe=Math.max(Qe,Ee.start*We),ht=Math.min(ht,(Ee.start+Ee.count)*We)),Fe!==null?(Qe=Math.max(Qe,0),ht=Math.min(ht,Fe.count)):ze!=null&&(Qe=Math.max(Qe,0),ht=Math.min(ht,ze.count));let bt=ht-Qe;if(bt<0||bt===1/0)return;ce.setup(G,se,Oe,ie,Fe);let pt,dt=J;if(Fe!==null&&(pt=R.get(Fe),dt=W,dt.setIndex(pt)),G.isMesh)se.wireframe===!0?(K.setLineWidth(se.wireframeLinewidth*Te()),dt.setMode(E.LINES)):dt.setMode(E.TRIANGLES);else if(G.isLine){let He=se.linewidth;He===void 0&&(He=1),K.setLineWidth(He*Te()),G.isLineSegments?dt.setMode(E.LINES):G.isLineLoop?dt.setMode(E.LINE_LOOP):dt.setMode(E.LINE_STRIP)}else G.isPoints?dt.setMode(E.POINTS):G.isSprite&&dt.setMode(E.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,vt=G._multiDrawCounts,rt=G._multiDrawCount,Kt=Fe?R.get(Fe).bytesPerElement:1,Yi=ae.get(se).currentProgram.getUniforms();for(let Qt=0;Qt<rt;Qt++)Yi.setValue(E,"_gl_DrawID",Qt),dt.render(He[Qt]/Kt,vt[Qt])}else if(G.isInstancedMesh)dt.renderInstances(Qe,bt,G.count);else if(ie.isInstancedBufferGeometry){let He=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,vt=Math.min(ie.instanceCount,He);dt.renderInstances(Qe,bt,vt)}else dt.render(Qe,bt)};function tt(T,H,ie){T.transparent===!0&&T.side===St&&T.forceSinglePass===!1?(T.side=Vt,T.needsUpdate=!0,qi(T,H,ie),T.side=Xn,T.needsUpdate=!0,qi(T,H,ie),T.side=St):qi(T,H,ie)}this.compile=function(T,H,ie=null){ie===null&&(ie=T),d=q.get(ie),d.init(H),y.push(d),ie.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),T!==ie&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let se=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ee=G.material;if(Ee)if(Array.isArray(Ee))for(let Ie=0;Ie<Ee.length;Ie++){let Oe=Ee[Ie];tt(Oe,ie,G),se.add(Oe)}else tt(Ee,ie,G),se.add(Ee)}),d=y.pop(),se},this.compileAsync=function(T,H,ie=null){let se=this.compile(T,H,ie);return new Promise(G=>{function Ee(){if(se.forEach(function(Ie){ae.get(Ie).currentProgram.isReady()&&se.delete(Ie)}),se.size===0){G(T);return}setTimeout(Ee,10)}z.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let xe=null;function ke(T){xe&&xe(T)}function at(){nt.stop()}function xt(){nt.start()}let nt=new Uu;nt.setAnimationLoop(ke),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(T){xe=T,ee.setAnimationLoop(T),T===null?nt.stop():nt.start()},ee.addEventListener("sessionstart",at),ee.addEventListener("sessionend",xt),this.render=function(T,H){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(T,H,this);if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(H),H=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(g,T,H,U),d=q.get(T,y.length),d.init(H),y.push(d),de.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Be.setFromProjectionMatrix(de,vn,H.reversedDepth),le=this.localClippingEnabled,Ve=F.init(this.clippingPlanes,le),f=b.get(T,A.length),f.init(),A.push(f),ee.enabled===!0&&ee.isPresenting===!0){let Ee=g.xr.getDepthSensingMesh();Ee!==null&&Qn(Ee,H,-1/0,g.sortObjects)}Qn(T,H,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(_e,be),X=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,X&&V.addToRenderList(f,T),this.info.render.frame++,Ve===!0&&F.beginShadows();let ie=d.state.shadowsArray;B.render(ie,T,H),Ve===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=f.opaque,G=f.transmissive;if(d.setupLights(),H.isArrayCamera){let Ee=H.cameras;if(G.length>0)for(let Ie=0,Oe=Ee.length;Ie<Oe;Ie++){let Fe=Ee[Ie];yi(se,G,T,Fe)}X&&V.render(T);for(let Ie=0,Oe=Ee.length;Ie<Oe;Ie++){let Fe=Ee[Ie];ei(f,T,Fe,Fe.viewport)}}else G.length>0&&yi(se,G,T,H),X&&V.render(T),ei(f,T,H);U!==null&&I===0&&(ve.updateMultisampleRenderTarget(U),ve.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(g,T,H),ce.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],Ve===!0&&F.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,A.pop(),A.length>0?f=A[A.length-1]:f=null};function Qn(T,H,ie,se){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Be.intersectsSprite(T)){se&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Ie=O.update(T),Oe=T.material;Oe.visible&&f.push(T,Ie,Oe,ie,De.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Be.intersectsObject(T))){let Ie=O.update(T),Oe=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),De.copy(Ie.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Oe)){let Fe=Ie.groups;for(let We=0,qe=Fe.length;We<qe;We++){let ze=Fe[We],Qe=Oe[ze.materialIndex];Qe&&Qe.visible&&f.push(T,Ie,Qe,ie,De.z,ze)}}else Oe.visible&&f.push(T,Ie,Oe,ie,De.z,null)}}let Ee=T.children;for(let Ie=0,Oe=Ee.length;Ie<Oe;Ie++)Qn(Ee[Ie],H,ie,se)}function ei(T,H,ie,se){let G=T.opaque,Ee=T.transmissive,Ie=T.transparent;d.setupLightsView(ie),Ve===!0&&F.setGlobalState(g.clippingPlanes,ie),se&&K.viewport(L.copy(se)),G.length>0&&On(G,H,ie),Ee.length>0&&On(Ee,H,ie),Ie.length>0&&On(Ie,H,ie),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function yi(T,H,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new wn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?As:bn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[se.id],Ie=se.viewport||L;Ee.setSize(Ie.z*g.transmissionResolutionScale,Ie.w*g.transmissionResolutionScale);let Oe=g.getRenderTarget(),Fe=g.getActiveCubeFace(),We=g.getActiveMipmapLevel();g.setRenderTarget(Ee),g.getClearColor(te),re=g.getClearAlpha(),re<1&&g.setClearColor(16777215,.5),g.clear(),X&&V.render(ie);let qe=g.toneMapping;g.toneMapping=$n;let ze=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),Ve===!0&&F.setGlobalState(g.clippingPlanes,se),On(T,ie,se),ve.updateMultisampleRenderTarget(Ee),ve.updateRenderTargetMipmap(Ee),z.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ht=0,bt=H.length;ht<bt;ht++){let pt=H[ht],dt=pt.object,He=pt.geometry,vt=pt.material,rt=pt.group;if(vt.side===St&&dt.layers.test(se.layers)){let Kt=vt.side;vt.side=Vt,vt.needsUpdate=!0,Nr(dt,ie,se,He,vt,rt),vt.side=Kt,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(ve.updateMultisampleRenderTarget(Ee),ve.updateRenderTargetMipmap(Ee))}g.setRenderTarget(Oe,Fe,We),g.setClearColor(te,re),ze!==void 0&&(se.viewport=ze),g.toneMapping=qe}function On(T,H,ie){let se=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Ee=T.length;G<Ee;G++){let Ie=T[G],Oe=Ie.object,Fe=Ie.geometry,We=Ie.group,qe=Ie.material;qe.allowOverride===!0&&se!==null&&(qe=se),Oe.layers.test(ie.layers)&&Nr(Oe,H,ie,Fe,qe,We)}}function Nr(T,H,ie,se,G,Ee){T.onBeforeRender(g,H,ie,se,G,Ee),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(g,H,ie,se,T,Ee),G.transparent===!0&&G.side===St&&G.forceSinglePass===!1?(G.side=Vt,G.needsUpdate=!0,g.renderBufferDirect(ie,H,se,G,T,Ee),G.side=Xn,G.needsUpdate=!0,g.renderBufferDirect(ie,H,se,G,T,Ee),G.side=St):g.renderBufferDirect(ie,H,se,G,T,Ee),T.onAfterRender(g,H,ie,se,G,Ee)}function qi(T,H,ie){H.isScene!==!0&&(H=Le);let se=ae.get(T),G=d.state.lights,Ee=d.state.shadowsArray,Ie=G.state.version,Oe=ne.getParameters(T,G.state,Ee,H,ie),Fe=ne.getProgramCacheKey(Oe),We=se.programs;se.environment=T.isMeshStandardMaterial?H.environment:null,se.fog=H.fog,se.envMap=(T.isMeshStandardMaterial?Ue:we).get(T.envMap||se.environment),se.envMapRotation=se.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",oe),We=new Map,se.programs=We);let qe=We.get(Fe);if(qe!==void 0){if(se.currentProgram===qe&&se.lightsStateVersion===Ie)return Oc(T,Oe),qe}else Oe.uniforms=ne.getUniforms(T),T.onBeforeCompile(Oe,g),qe=ne.acquireProgram(Oe,Fe),We.set(Fe,qe),se.uniforms=Oe.uniforms;let ze=se.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=F.uniform),Oc(T,Oe),se.needsLights=id(T),se.lightsStateVersion=Ie,se.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),se.currentProgram=qe,se.uniformsList=null,qe}function Nc(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Oc(T,H){let ie=ae.get(T);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function td(T,H,ie,se,G){H.isScene!==!0&&(H=Le),ve.resetTextureUnits();let Ee=H.fog,Ie=se.isMeshStandardMaterial?H.environment:null,Oe=U===null?g.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Pi,Fe=(se.isMeshStandardMaterial?Ue:we).get(se.envMap||Ie),We=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,qe=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ze=!!ie.morphAttributes.position,Qe=!!ie.morphAttributes.normal,ht=!!ie.morphAttributes.color,bt=$n;se.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=g.toneMapping);let pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,dt=pt!==void 0?pt.length:0,He=ae.get(se),vt=d.state.lights;if(Ve===!0&&(le===!0||T!==M)){let zt=T===M&&se.id===S;F.setState(se,T,zt)}let rt=!1;se.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Oe||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==Fe||se.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==F.numPlanes||He.numIntersection!==F.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==qe||He.morphTargets!==ze||He.morphNormals!==Qe||He.morphColors!==ht||He.toneMapping!==bt||He.morphTargetsCount!==dt)&&(rt=!0):(rt=!0,He.__version=se.version);let Kt=He.currentProgram;rt===!0&&(Kt=qi(se,H,G));let Yi=!1,Qt=!1,Ns=!1,yt=Kt.getUniforms(),cn=He.uniforms;if(K.useProgram(Kt.program)&&(Yi=!0,Qt=!0,Ns=!0),se.id!==S&&(S=se.id,Qt=!0),Yi||M!==T){K.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(E,"projectionMatrix",T.projectionMatrix),yt.setValue(E,"viewMatrix",T.matrixWorldInverse);let Wt=yt.map.cameraPosition;Wt!==void 0&&Wt.setValue(E,Ce.setFromMatrixPosition(T.matrixWorld)),Z.logarithmicDepthBuffer&&yt.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&yt.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Qt=!0,Ns=!0)}if(G.isSkinnedMesh){yt.setOptional(E,G,"bindMatrix"),yt.setOptional(E,G,"bindMatrixInverse");let zt=G.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(E,"boneTexture",zt.boneTexture,ve))}G.isBatchedMesh&&(yt.setOptional(E,G,"batchingTexture"),yt.setValue(E,"batchingTexture",G._matricesTexture,ve),yt.setOptional(E,G,"batchingIdTexture"),yt.setValue(E,"batchingIdTexture",G._indirectTexture,ve),yt.setOptional(E,G,"batchingColorTexture"),G._colorsTexture!==null&&yt.setValue(E,"batchingColorTexture",G._colorsTexture,ve));let hn=ie.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&N.update(G,ie,Kt),(Qt||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,yt.setValue(E,"receiveShadow",G.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(cn.envMap.value=Fe,cn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),Qt&&(yt.setValue(E,"toneMappingExposure",g.toneMappingExposure),He.needsLights&&nd(cn,Ns),Ee&&se.fog===!0&&ge.refreshFogUniforms(cn,Ee),ge.refreshMaterialUniforms(cn,se,Y,he,d.state.transmissionRenderTarget[T.id]),Ls.upload(E,Nc(He),cn,ve)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ls.upload(E,Nc(He),cn,ve),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&yt.setValue(E,"center",G.center),yt.setValue(E,"modelViewMatrix",G.modelViewMatrix),yt.setValue(E,"normalMatrix",G.normalMatrix),yt.setValue(E,"modelMatrix",G.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let zt=se.uniformsGroups;for(let Wt=0,Ja=zt.length;Wt<Ja;Wt++){let Mi=zt[Wt];Re.update(Mi,Kt),Re.bind(Mi,Kt)}}return Kt}function nd(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function id(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,H,ie){let se=ae.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ae.get(T.texture).__webglTexture=H,ae.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let ie=ae.get(T);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0};let sd=E.createFramebuffer();this.setRenderTarget=function(T,H=0,ie=0){U=T,w=H,I=ie;let se=!0,G=null,Ee=!1,Ie=!1;if(T){let Fe=ae.get(T);if(Fe.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(E.FRAMEBUFFER,null),se=!1;else if(Fe.__webglFramebuffer===void 0)ve.setupRenderTarget(T);else if(Fe.__hasExternalTextures)ve.rebindTextures(T,ae.get(T.texture).__webglTexture,ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(Fe.__boundDepthTexture!==ze){if(ze!==null&&ae.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(T)}}let We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ie=!0);let qe=ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?G=qe[H][ie]:G=qe[H],Ee=!0):T.samples>0&&ve.useMultisampledRTT(T)===!1?G=ae.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[ie]:G=qe,L.copy(T.viewport),k.copy(T.scissor),j=T.scissorTest}else L.copy(Se).multiplyScalar(Y).floor(),k.copy(Ne).multiplyScalar(Y).floor(),j=Xe;if(ie!==0&&(G=sd),K.bindFramebuffer(E.FRAMEBUFFER,G)&&se&&K.drawBuffers(T,G),K.viewport(L),K.scissor(k),K.setScissorTest(j),Ee){let Fe=ae.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,ie)}else if(Ie){let Fe=H;for(let We=0;We<T.textures.length;We++){let qe=ae.get(T.textures[We]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+We,qe.__webglTexture,ie,Fe)}}else if(T!==null&&ie!==0){let Fe=ae.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Fe.__webglTexture,ie)}S=-1},this.readRenderTargetPixels=function(T,H,ie,se,G,Ee,Ie,Oe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){K.bindFramebuffer(E.FRAMEBUFFER,Fe);try{let We=T.textures[Oe],qe=We.format,ze=We.type;if(!Z.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-se&&ie>=0&&ie<=T.height-G&&(T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Oe),E.readPixels(H,ie,se,G,pe.convert(qe),pe.convert(ze),Ee))}finally{let We=U!==null?ae.get(U).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,H,ie,se,G,Ee,Ie,Oe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe)if(H>=0&&H<=T.width-se&&ie>=0&&ie<=T.height-G){K.bindFramebuffer(E.FRAMEBUFFER,Fe);let We=T.textures[Oe],qe=We.format,ze=We.type;if(!Z.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,Ee.byteLength,E.STREAM_READ),T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Oe),E.readPixels(H,ie,se,G,pe.convert(qe),pe.convert(ze),0);let ht=U!==null?ae.get(U).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,ht);let bt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await iu(E,bt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ee),E.deleteBuffer(Qe),E.deleteSync(bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,ie=0){let se=Math.pow(2,-ie),G=Math.floor(T.image.width*se),Ee=Math.floor(T.image.height*se),Ie=H!==null?H.x:0,Oe=H!==null?H.y:0;ve.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,ie,0,0,Ie,Oe,G,Ee),K.unbindTexture()};let rd=E.createFramebuffer(),od=E.createFramebuffer();this.copyTextureToTexture=function(T,H,ie=null,se=null,G=0,Ee=null){Ee===null&&(G!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=G,G=0):Ee=0);let Ie,Oe,Fe,We,qe,ze,Qe,ht,bt,pt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(ie!==null)Ie=ie.max.x-ie.min.x,Oe=ie.max.y-ie.min.y,Fe=ie.isBox3?ie.max.z-ie.min.z:1,We=ie.min.x,qe=ie.min.y,ze=ie.isBox3?ie.min.z:0;else{let hn=Math.pow(2,-G);Ie=Math.floor(pt.width*hn),Oe=Math.floor(pt.height*hn),T.isDataArrayTexture?Fe=pt.depth:T.isData3DTexture?Fe=Math.floor(pt.depth*hn):Fe=1,We=0,qe=0,ze=0}se!==null?(Qe=se.x,ht=se.y,bt=se.z):(Qe=0,ht=0,bt=0);let dt=pe.convert(H.format),He=pe.convert(H.type),vt;H.isData3DTexture?(ve.setTexture3D(H,0),vt=E.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ve.setTexture2DArray(H,0),vt=E.TEXTURE_2D_ARRAY):(ve.setTexture2D(H,0),vt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,H.unpackAlignment);let rt=E.getParameter(E.UNPACK_ROW_LENGTH),Kt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Yi=E.getParameter(E.UNPACK_SKIP_PIXELS),Qt=E.getParameter(E.UNPACK_SKIP_ROWS),Ns=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,pt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,We),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ze);let yt=T.isDataArrayTexture||T.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let hn=ae.get(T),zt=ae.get(H),Wt=ae.get(hn.__renderTarget),Ja=ae.get(zt.__renderTarget);K.bindFramebuffer(E.READ_FRAMEBUFFER,Wt.__webglFramebuffer),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let Mi=0;Mi<Fe;Mi++)yt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ae.get(T).__webglTexture,G,ze+Mi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ae.get(H).__webglTexture,Ee,bt+Mi)),E.blitFramebuffer(We,qe,Ie,Oe,Qe,ht,Ie,Oe,E.DEPTH_BUFFER_BIT,E.NEAREST);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||ae.has(T)){let hn=ae.get(T),zt=ae.get(H);K.bindFramebuffer(E.READ_FRAMEBUFFER,rd),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,od);for(let Wt=0;Wt<Fe;Wt++)yt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,hn.__webglTexture,G,ze+Wt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,hn.__webglTexture,G),cn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,zt.__webglTexture,Ee,bt+Wt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,zt.__webglTexture,Ee),G!==0?E.blitFramebuffer(We,qe,Ie,Oe,Qe,ht,Ie,Oe,E.COLOR_BUFFER_BIT,E.NEAREST):cn?E.copyTexSubImage3D(vt,Ee,Qe,ht,bt+Wt,We,qe,Ie,Oe):E.copyTexSubImage2D(vt,Ee,Qe,ht,We,qe,Ie,Oe);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else cn?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(vt,Ee,Qe,ht,bt,Ie,Oe,Fe,dt,He,pt.data):H.isCompressedArrayTexture?E.compressedTexSubImage3D(vt,Ee,Qe,ht,bt,Ie,Oe,Fe,dt,pt.data):E.texSubImage3D(vt,Ee,Qe,ht,bt,Ie,Oe,Fe,dt,He,pt):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ee,Qe,ht,Ie,Oe,dt,He,pt.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ee,Qe,ht,pt.width,pt.height,dt,pt.data):E.texSubImage2D(E.TEXTURE_2D,Ee,Qe,ht,Ie,Oe,dt,He,pt);E.pixelStorei(E.UNPACK_ROW_LENGTH,rt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Kt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Yi),E.pixelStorei(E.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ns),Ee===0&&H.generateMipmaps&&E.generateMipmap(vt),K.unbindTexture()},this.initRenderTarget=function(T){ae.get(T).__webglFramebuffer===void 0&&ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ve.setTextureCube(T,0):T.isData3DTexture?ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ve.setTexture2DArray(T,0):ve.setTexture2D(T,0),K.unbindTexture()},this.resetState=function(){w=0,I=0,U=null,K.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ku={type:"change"},wc={type:"start"},Hu={type:"end"},Ha=new qn,zu=new Xt,n0=Math.cos(70*nc.DEG2RAD),Pt=new C,Zt=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tc=1e-6,Va=class extends Er{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mi.ROTATE,MIDDLE:mi.DOLLY,RIGHT:mi.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new qt,this._lastTargetPosition=new C,this._quat=new qt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Es,this._sphericalDelta=new Es,this._scale=1,this._panOffset=new C,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new C,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s0.bind(this),this._onPointerDown=i0.bind(this),this._onPointerUp=r0.bind(this),this._onContextMenu=d0.bind(this),this._onMouseWheel=l0.bind(this),this._onKeyDown=c0.bind(this),this._onTouchStart=h0.bind(this),this._onTouchMove=u0.bind(this),this._onMouseDown=o0.bind(this),this._onMouseMove=a0.bind(this),this._interceptControlDown=f0.bind(this),this._interceptControlUp=p0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ku),this.update(),this.state=ut.NONE}update(e=null){let t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),s<-Math.PI?s+=Zt:s>Math.PI&&(s-=Zt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<n0?this.object.lookAt(this.target):(zu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(zu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tc||this._lastTargetPosition.distanceToSquared(this.target)>Tc?(this.dispatchEvent(ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function i0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function s0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function r0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hu),this.state=ut.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function o0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ut.DOLLY;break;case mi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}break;case mi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(wc)}function a0(i){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function l0(i){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(i.preventDefault(),this.dispatchEvent(wc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hu))}function c0(i){this.enabled!==!1&&this._handleKeyDown(i)}function h0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ut.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ut.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(wc)}function u0(i){switch(this._trackPointer(i),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ut.NONE}}function d0(i){this.enabled!==!1&&i.preventDefault()}function f0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var an=Object.freeze({T_out:-10,T_in:30,RH_in:60,T_water:28,U_glass:.85,V_jet:2.4,T_sup:38,snow_load:1.5,wind_speed:12,louver_angle:18,skylight_open:15,probe_height:6.2,probe_z:0,summer_solar:!1,thermal_break:!0,overlay:"none",mode:"orbit",explode:0,section_axis:"x",section_pos:.5,avatar:!1,streamlines:!0,collision_proxy:!1,assembly_step:100,sim_playing:!0,selected_part:null}),Jt={summary_kpis:{pool_area_m2:183.6,dew_point_c:21.39,evap_unocc_kg_h:11.334,evap_occ_nom_kg_h:19.778,evap_occ_peak_kg_h:28.223,summer_louver_solar_drop_kw:146.51,summer_louver_solar_drop_pct:71.05,hru_annual_eta_pct:62.38,hru_annual_saving_vs_v1_pct:77.35,v1_t_si_min_c:4.579,v2_off_t_si_min_c:24.959,v2_walljet_t_si_min_c:28.482,v2_walljet_t_si_min_30c_conservative_c:26.904,v2_walljet_delta_t_cond_c:7.092,v1_psi_w_mk:.2423,v2_psi_w_mk:.1353,cfd_v_wall_mean_ms:.9147,cfd_v_occ_p95_ms:.1149,cfd_t_bl_mean_c:31.71,cfd_h_in_walljet_w_m2k:14.4,arch_sls_max_deflection_mm:27.672,arch_uls_max_vm_mpa:171.56,arch_uls_sf_yield:2.069,arch_uls_asym_wind_sf_yield:2.78,arch_uls_blf_in_plane:27.866,arch_uls_blf_out_of_plane:44.701,arch_duplex_pin_sf:6.2},hygrothermal:{evaporation_matrix:{t_water_c:[26,27,28,29,30,31],rh_pct:[45,50,55,60,65,70,75],evap_unocc_kg_h:[[13.33,11.38,9.44,7.49,5.54,3.59,1.64],[15.21,13.26,11.31,9.36,7.41,5.46,3.51],[17.18,15.23,13.28,11.33,9.38,7.44,5.49],[20.15,17.31,15.36,13.41,11.46,9.51,7.56],[27.78,24.52,21.35,18.29,15.34,12.52,9.84],[34.97,31.5,28.1,24.78,21.56,18.43,15.41]],evap_occ_kg_h:[[23.27,19.87,16.47,13.06,9.66,6.26,2.86],[26.54,23.14,19.74,16.34,12.93,9.53,6.13],[29.91,26.58,23.18,19.78,16.38,12.98,9.57],[34.29,29.58,26.36,23.12,19.84,16.54,13.2],[46.16,40.92,35.8,30.8,25.95,21.27,16.79],[56.71,51.31,45.99,40.75,35.62,30.59,25.7]]},summer_shading:{v2_open_solar_kw:206.2,v2_closed_solar_kw:59.69,louver_solar_drop_kw:146.51,louver_solar_drop_pct:71.05,sweep:[{louver_angle_deg:0,q_solar_kw:206.2},{louver_angle_deg:15,q_solar_kw:196.15},{louver_angle_deg:30,q_solar_kw:175.66},{louver_angle_deg:45,q_solar_kw:146.82},{louver_angle_deg:60,q_solar_kw:112.74},{louver_angle_deg:75,q_solar_kw:77.78},{louver_angle_deg:85,q_solar_kw:59.69}]}},walljet_cfd:{v_jet_sweep:[{v_jet_ms:0,v_wall_mean_ms:.2684,v_occ_p95_ms:.1525,t_bl_mean_c:28.7,h_in_walljet_w_m2k:10.21},{v_jet_ms:.8,v_wall_mean_ms:.3446,v_occ_p95_ms:.0893,t_bl_mean_c:29.97,h_in_walljet_w_m2k:10.77},{v_jet_ms:1.6,v_wall_mean_ms:.691,v_occ_p95_ms:.1031,t_bl_mean_c:31.07,h_in_walljet_w_m2k:13.06},{v_jet_ms:2.4,v_wall_mean_ms:.9147,v_occ_p95_ms:.1149,t_bl_mean_c:31.71,h_in_walljet_w_m2k:14.4},{v_jet_ms:3.2,v_wall_mean_ms:1.1331,v_occ_p95_ms:.1315,t_bl_mean_c:32.18,h_in_walljet_w_m2k:15.66},{v_jet_ms:4,v_wall_mean_ms:1.3615,v_occ_p95_ms:.1462,t_bl_mean_c:32.55,h_in_walljet_w_m2k:16.92},{v_jet_ms:4.5,v_wall_mean_ms:1.5074,v_occ_p95_ms:.1555,t_bl_mean_c:32.74,h_in_walljet_w_m2k:17.7}]},thermal_bridge_fea:{variants_fine_mesh:{v1_unbroken_diffuser_off:{t_si_min_c:4.579,t_si_mullion_min_c:5.047,t_si_cog_c:12.982,psi_bridge_w_mk:.2423},v2_pa66_diffuser_off:{t_si_min_c:24.959,t_si_mullion_min_c:25.866,t_si_cog_c:25.385,psi_bridge_w_mk:.1244},v2_pa66_walljet_on_30c_conservative:{t_si_min_c:26.904,t_si_mullion_min_c:27.686},v2_pa66_walljet_on:{t_si_min_c:28.482,t_si_mullion_min_c:29.297,t_si_cog_c:28.998,psi_bridge_w_mk:.1353}},sweep_t_out:[{t_out_c:-20,v1_off_t_si_min_c:-1.918,v2_off_t_si_min_c:23.732,v2_jet_t_si_min_c:27.754},{t_out_c:-15,v1_off_t_si_min_c:1.274,v2_off_t_si_min_c:24.359,v2_jet_t_si_min_c:28.136},{t_out_c:-10,v1_off_t_si_min_c:4.579,v2_off_t_si_min_c:24.959,v2_jet_t_si_min_c:28.482},{t_out_c:-5,v1_off_t_si_min_c:7.657,v2_off_t_si_min_c:25.612,v2_jet_t_si_min_c:28.901},{t_out_c:0,v1_off_t_si_min_c:10.849,v2_off_t_si_min_c:26.239,v2_jet_t_si_min_c:29.284},{t_out_c:5,v1_off_t_si_min_c:14.041,v2_off_t_si_min_c:26.866,v2_jet_t_si_min_c:29.666},{t_out_c:10,v1_off_t_si_min_c:17.233,v2_off_t_si_min_c:27.493,v2_jet_t_si_min_c:30.049}],sweep_u_x_vjet:{t_out_c:-10,u_glass_w_m2k:[.7,.85,1.2,1.8,2.65],v_jet_ms:[0,1.2,2.4,3.6,4.5],t_si_min_c:[[25.24,27.13,28.66,29.55,30.06],[24.959,26.95,28.482,29.4,29.92],[24.07,26.34,27.99,28.94,29.49],[21.7,24.4,26.23,27.33,27.99],[18.1,21.32,23.33,24.57,25.33]]}},arch_fea:{load_cases_fine:{SLS_SYM:{max_deflection_mm:27.672,max_vm_overall_mpa:118.31,sf_yield_q355d:3.001,duplex_2205_pin_sf:8.97},SLS_ASYM_WIND:{max_deflection_mm:18.693,max_vm_overall_mpa:85.27,sf_yield_q355d:4.163,duplex_2205_pin_sf:12.36},ULS_SYM:{max_deflection_mm:40.135,max_vm_overall_mpa:171.56,sf_yield_q355d:2.069,blf_in_plane:27.866,blf_out_of_plane:44.701,duplex_2205_pin_sf:6.2},ULS_ASYM_WIND:{max_deflection_mm:29.546,max_vm_overall_mpa:127.69,sf_yield_q355d:2.78,blf_in_plane:36.353,blf_out_of_plane:57.838,duplex_2205_pin_sf:7.41},ULS_SYM_UNBRACED_OOP:{blf_out_of_plane:4.702}},snow_load_sweep:[{s_k_kn_m2:.5,sls_asym_wind_deflection_mm:9.196,sls_sym_deflection_mm:15.307,uls_asym_wind_vm_mpa:72.96,uls_sym_vm_mpa:92.47,uls_asym_wind_sf:4.866,uls_sym_sf:3.839,uls_asym_wind_blf_ip:65.567,uls_asym_wind_blf_oop:108.515,uls_sym_blf_ip:51.105,uls_sym_blf_oop:82.387},{s_k_kn_m2:1,sls_asym_wind_deflection_mm:13.874,sls_sym_deflection_mm:21.475,uls_asym_wind_vm_mpa:99.43,uls_sym_vm_mpa:131.93,uls_asym_wind_sf:3.57,uls_sym_sf:2.691,uls_asym_wind_blf_ip:46.908,uls_asym_wind_blf_oop:75.607,uls_sym_blf_ip:36.093,uls_sym_blf_oop:57.972},{s_k_kn_m2:1.5,sls_asym_wind_deflection_mm:18.693,sls_sym_deflection_mm:27.672,uls_asym_wind_vm_mpa:127.69,uls_sym_vm_mpa:171.56,uls_asym_wind_sf:2.78,uls_sym_sf:2.069,uls_asym_wind_blf_ip:36.353,uls_asym_wind_blf_oop:57.838,uls_sym_blf_ip:27.866,uls_sym_blf_oop:44.701},{s_k_kn_m2:2,sls_asym_wind_deflection_mm:23.456,sls_sym_deflection_mm:33.811,uls_asym_wind_vm_mpa:161.23,uls_sym_vm_mpa:210.85,uls_asym_wind_sf:2.202,uls_sym_sf:1.684,uls_asym_wind_blf_ip:29.795,uls_asym_wind_blf_oop:46.928,uls_sym_blf_ip:22.736,uls_sym_blf_oop:36.399},{s_k_kn_m2:2.5,sls_asym_wind_deflection_mm:28.28,sls_sym_deflection_mm:39.979,uls_asym_wind_vm_mpa:195,uls_sym_vm_mpa:250.31,uls_asym_wind_sf:1.82,uls_sym_sf:1.418,uls_asym_wind_blf_ip:25.183,uls_asym_wind_blf_oop:39.43,uls_sym_blf_ip:19.186,uls_sym_blf_oop:30.688}]}};function Tt(i,e,t,n){if(!Array.isArray(i)||i.length===0)return 0;if(n<=i[0][e])return i[0][t];let s=i[i.length-1];if(n>=s[e])return s[t];for(let r=0;r<i.length-1;r++){let o=i[r],a=i[r+1];if(n>=o[e]&&n<=a[e]){let c=a[e]-o[e],l=c>1e-9?(n-o[e])/c:0;return o[t]+l*(a[t]-o[t])}}return s[t]}function Ac(i,e,t,n,s){let r=(A,y)=>{if(y<=A[0])return[0,0,0];let g=A.length-1;if(y>=A[g])return[g,g,0];for(let P=0;P<g;P++)if(y>=A[P]&&y<=A[P+1])return[P,P+1,(y-A[P])/Math.max(1e-9,A[P+1]-A[P])];return[g,g,0]},[o,a,c]=r(i,n),[l,h,u]=r(e,s),p=t[o][l],m=t[o][h],_=t[a][l],v=t[a][h],f=p+u*(m-p),d=_+u*(v-_);return f+c*(d-f)}function m0(i,e){let t=Math.max(1,Math.min(100,e))/100,n=Math.log(t)+17.625*i/(243.04+i);return 243.04*n/(17.625-n)}function _0(i,e){if(i<=.01)return .27*Math.max(.3,1-e/20);let t=Math.max(0,e-.8);return i*(.56/Math.sqrt(1+.16*t))}function Vu(i,e){let t=e.thermal_bridge_fea||Jt.thermal_bridge_fea,n=t.variants_fine_mesh||Jt.thermal_bridge_fea.variants_fine_mesh,s=t.sweep_t_out||Jt.thermal_bridge_fea.sweep_t_out,r=t.sweep_u_x_vjet||Jt.thermal_bridge_fea.sweep_u_x_vjet,o=i.T_out,a=Math.max(0,i.V_jet);if(!i.thermal_break){let v=Math.abs(o+10)<.05&&a<.05?n.v1_unbroken_diffuser_off?.t_si_min_c??4.579:Tt(s,"t_out_c","v1_off_t_si_min_c",Math.max(-20,Math.min(10,o))),f=o>10?(o-10)*.64:0,d=a>.05?Math.min(4.8,a*1.35):0;return v+f+d}if(Math.abs(o+10)<.05&&Math.abs(i.U_glass-.85)<.02){if(a<.05)return n.v2_pa66_diffuser_off?.t_si_min_c??24.959;if(Math.abs(a-2.4)<.05&&Math.abs(i.T_sup-38)<.5)return n.v2_pa66_walljet_on?.t_si_min_c??28.482}let c=Ac(r.u_glass_w_m2k,r.v_jet_ms,r.t_si_min_c,i.U_glass,a),l=Math.min(1,a/2.4),h=(1-l)*Tt(s,"t_out_c","v2_off_t_si_min_c",-10)+l*Tt(s,"t_out_c","v2_jet_t_si_min_c",-10),u=Math.max(-20,Math.min(10,o)),p=(1-l)*Tt(s,"t_out_c","v2_off_t_si_min_c",u)+l*Tt(s,"t_out_c","v2_jet_t_si_min_c",u),m=o>10?(o-10)*.22:0,_=a>.1?(i.T_sup-38)/8*1.578*l:0;return c+(p-h)+m+_}function Rc(i,e,t=0,n=0,s=null){let o=Vu(i,s||Jt),a=e>10.5?(e-10.5)/3.7:.15*(e/10.5),c=Math.abs(Math.sin(t*Math.PI/5)),l=i.thermal_break?1.8:8.4,h=(1-Math.min(1,n/.34))*(1-.55*a)*(.75+.25*c)*l,u=i.summer_solar?3.2*(1-.71*Math.sin(i.louver_angle*Math.PI/180)):0;return o+h+u}function Ga(i,e=null){let t=e||Jt,n=t.summary_kpis||Jt.summary_kpis,s=i.T_in,r=m0(s,i.RH_in),o=Vu(i,t),a=o-r,c=0;a<0&&(c=i.thermal_break?Math.min(100,Math.max(12,Math.abs(a)*14.5)):Math.min(100,Math.max(48,Math.abs(a)*5.2)));let l=Rc(i,i.probe_height,i.probe_z,.14,t),h=l-r,u=_0(i.V_jet,i.probe_height),p=t.walljet_cfd?.v_jet_sweep||Jt.walljet_cfd.v_jet_sweep,m=Math.max(0,i.V_jet),_=Math.abs(m-2.4)<.03,v=_?n.cfd_v_wall_mean_ms??.9147:Tt(p,"v_jet_ms","v_wall_mean_ms",m),f=_?n.cfd_v_occ_p95_ms??.1149:Tt(p,"v_jet_ms","v_occ_p95_ms",m),d=_?n.cfd_t_bl_mean_c??31.71:Tt(p,"v_jet_ms","t_bl_mean_c",m),A=_?n.cfd_h_in_walljet_w_m2k??14.4:Tt(p,"v_jet_ms","h_in_walljet_w_m2k",m),y=t.hygrothermal?.evaporation_matrix||Jt.hygrothermal.evaporation_matrix,g=Ac(y.t_water_c,y.rh_pct,y.evap_occ_kg_h,i.T_water,i.RH_in),P=Ac(y.t_water_c,y.rh_pct,y.evap_unocc_kg_h,i.T_water,i.RH_in),w=g*(28.223/19.778),I=n.hru_annual_eta_pct??62.38,U=n.hru_annual_saving_vs_v1_pct??77.35,S=i.T_out<15&&i.skylight_open>15?(i.skylight_open-15)/85*9.5:0,M=!i.thermal_break&&m<.05?0:Math.max(35,I-S-(m<.1?12:0)),L=t.hygrothermal?.summer_shading||Jt.hygrothermal.summer_shading,k=L.v2_open_solar_kw??206.2,j=Tt(L.sweep,"louver_angle_deg","q_solar_kw",i.louver_angle),te=i.summer_solar?1:.247,re=k*te,Q=j*te,he=re-Q,Y=(1-j/Math.max(1,k))*100,_e=t.arch_fea||Jt.arch_fea,be=_e.snow_load_sweep||Jt.arch_fea.snow_load_sweep,Se=_e.load_cases_fine||Jt.arch_fea.load_cases_fine,Ne=Math.max(.5,Math.min(2.5,i.snow_load)),Xe=i.wind_speed>=20,Be=Math.abs(Ne-1.5)<.03,Ve,le,de,Ce,De,Le;i.summer_solar&&i.snow_load<.2?(Ve=6.2,le=38.4,de=9.24,Ce=96,De=154,Le="DL_SUMMER"):Xe?(Ve=Be?Se.SLS_ASYM_WIND?.max_deflection_mm??18.693:Tt(be,"s_k_kn_m2","sls_asym_wind_deflection_mm",Ne),le=Be?Se.ULS_ASYM_WIND?.max_vm_overall_mpa??127.69:Tt(be,"s_k_kn_m2","uls_asym_wind_vm_mpa",Ne),de=Be?Se.ULS_ASYM_WIND?.sf_yield_q355d??2.78:Tt(be,"s_k_kn_m2","uls_asym_wind_sf",Ne),Ce=Be?Se.ULS_ASYM_WIND?.blf_in_plane??36.353:Tt(be,"s_k_kn_m2","uls_asym_wind_blf_ip",Ne),De=Be?Se.ULS_ASYM_WIND?.blf_out_of_plane??57.838:Tt(be,"s_k_kn_m2","uls_asym_wind_blf_oop",Ne),Le="SLS/ULS_ASYM_WIND"):(Ve=Be?Se.SLS_SYM?.max_deflection_mm??27.672:Tt(be,"s_k_kn_m2","sls_sym_deflection_mm",Ne),le=Be?Se.ULS_SYM?.max_vm_overall_mpa??171.56:Tt(be,"s_k_kn_m2","uls_sym_vm_mpa",Ne),de=Be?Se.ULS_SYM?.sf_yield_q355d??2.069:Tt(be,"s_k_kn_m2","uls_sym_sf",Ne),Ce=Be?Se.ULS_SYM?.blf_in_plane??27.866:Tt(be,"s_k_kn_m2","uls_sym_blf_ip",Ne),De=Be?Se.ULS_SYM?.blf_out_of_plane??44.701:Tt(be,"s_k_kn_m2","uls_sym_blf_oop",Ne),Le="SLS/ULS_SYM");let X=(Se.ULS_SYM_UNBRACED_OOP?.blf_out_of_plane??4.702)*(1.5/Math.max(.5,Ne)),Te=Xe?Se.ULS_ASYM_WIND?.duplex_2205_pin_sf??7.41:Se.ULS_SYM?.duplex_2205_pin_sf??6.2,E=16180,$=E/Math.max(1,Ve),z=(t.thermal_bridge_fea||Jt.thermal_bridge_fea).variants_fine_mesh,Z=i.T_out+1.2,K=i.thermal_break?o+.815:o+((z.v1_unbroken_diffuser_off?.t_si_mullion_min_c??5.047)-(z.v1_unbroken_diffuser_off?.t_si_min_c??4.579)),me=i.thermal_break?m>.1?n.v2_psi_w_mk??.1353:z.v2_pa66_diffuser_off?.psi_bridge_w_mk??.1244:n.v1_psi_w_mk??.2423,ae=a>=0,ve=a>=1.8,we=f<=.15,Ue=m>.05?v>=.8:!1,R=M>=55,x=Ve<=E/300,O=Ce>=2.5&&X>=2.5,ne=de>=1.5;return{T_dp:r,T_si_min:o,cond_margin:a,riskAreaPct:c,T_probe:l,probe_margin:h,probe_v_wall:u,v_wall_attached:v,v_pool_1p5m:f,t_bl_mean:d,h_in_walljet:A,evap_kg_h:g,evap_unocc_kg_h:P,evap_peak_kg_h:w,hru_eff:M,hru_saving_vs_v1_pct:U,Q_solar_unshaded:re,Q_solar_net:Q,solar_drop_kw:he,solar_drop_pct:Y,arch_deflection_mm:Ve,deflection_ratio:$,arch_von_mises_mpa:le,arch_sf_yield:de,buckling_sf:Ce,buckling_sf_ip:Ce,buckling_sf_oop:De,buckling_sf_unbraced:X,pin_sf:Te,load_case_label:Le,isAsymWind:Xe,bridge_T_out_al:Z,bridge_T_in_al:K,psi_bridge:me,gates:{cond:ae,cond_safe:ve,vpool:we,vwall:Ue,hru:R,defl:x,blf:O,stress:ne},condensation_alarm:!ae,structural_alarm:!O||!x||!ne,has_sim_bundle:!!e}}var Cc=[{id:"SOL-01",name:"\u4E3B\u692D\u5706\u62F1\u7BB1\u5F62\u94A2\u6881 (260\xD7160\xD712 mm, L=18.74 m)",material:"Q355D Epoxy-Zinc Coated Steel",qty:7,mass_kg:9816.8,process:"Cold-Bent Welded Box + C5-M"},{id:"SOL-02",name:"\u62F1\u811A\u9500\u8F74\u53CC\u8033\u94F0\u652F\u5EA7\u603B\u6210 (Duplex 2205)",material:"Duplex 2205 (EN 1.4462)",qty:14,mass_kg:1120,process:"CNC Milling + TIG"},{id:"SOL-05",name:"\u4E1C\u7ACB\u9762 6063-T6 \u65AD\u6865\u94DD\u5408\u91D1\u5E55\u5899\u7ACB\u67F1",material:"Al 6063-T6 Anodized",qty:42,mass_kg:4320,process:"Hot Extrusion + CNC"},{id:"SOL-06",name:"PA66-GF25 34 mm \u53CC\u8154\u65AD\u6865\u9694\u70ED\u6761",material:"PA66 + 25% Glass Fiber",qty:168,mass_kg:384,process:"Precision Extrusion"}],Pc=[{title:"\u5E55\u5899 PA66-GF25 \u65AD\u6865\u8282\u70B9\u88C5\u914D\u4F53 (STEP AP242)",format:"STEP AP242",badge:"CAD",size:"629.2 KB",url:"./downloads/solarium_curtainwall_thermal_break_node.step"},{title:"Duplex 2205 \u62F1\u811A\u9500\u8F74\u94F0\u652F\u5EA7\u88C5\u914D\u4F53 (STEP AP242)",format:"STEP AP242",badge:"CAD",size:"218.1 KB",url:"./downloads/solarium_arch_hinge_clevis_2205.step"},{title:"AISI 316L \u5730\u9762\u6297\u7ED3\u9732\u7EBF\u6027\u98CE\u53E3\u4E0E\u9759\u538B\u7BB1 (STEP AP242)",format:"STEP AP242",badge:"CAD",size:"896.1 KB",url:"./downloads/solarium_floor_slot_diffuser_316l.step"}],Xi=[{id:"basin",label:"01 \u6CF3\u6C60\u6C60\u4F53\u4E0E\u9A6C\u8D5B\u514B\u6C60\u58C1",group:"01_basin",explodeDir:[0,-1.6,0],stepMin:0,desc:"8.5\xD721.6 m (183.6 m\xB2) \u6052\u6E29\u6C60\u4F53\uFF0C\u7FE1\u7FE0\u74F7\u7816\u6C34\u7EBF\u4E0E 316L \u6EA2\u6D41\u69FD"},{id:"water",label:"02 28\xB0C \u6052\u6E29\u6C34\u4F53\u4E0E\u84B8\u53D1\u754C\u9762",group:"02_water",explodeDir:[0,-.7,0],stepMin:12,desc:"\u5B9E\u65F6\u6C34\u6CE2\u7126\u6563\u7740\u8272\u4E0E 19.78 kg/h (ASHRAE/Shah) \u84B8\u53D1\u6E7F\u8D1F\u8377\u6E90"},{id:"deck",label:"03 \u6D1E\u77F3\u6C60\u7554\u7532\u677F\u4E0E\u5730\u69FD\u98CE\u53E3",group:"03_deck",explodeDir:[0,-.4,0],stepMin:20,desc:"\u4E1C\u4FA7 x=+7.52 m AISI 316L \u5D4C\u5165\u5F0F Coand\u0103 \u8D34\u9644\u70ED\u98CE\u6761\u7F1D\u9001\u98CE\u5730\u69FD"},{id:"arcade",label:"04 \u897F\u4FA7\u53CC\u5C42\u67F1\u5ECA\u4E0E\u9EC4\u94DC\u680F\u6746",group:"06_west_arcade",explodeDir:[-3.8,.3,0],stepMin:32,desc:"x=-5.73 m \u4E24\u5C42\u6D1E\u77F3\u67F1\u5ECA\u3001\u4E8C\u5C42\u89C2\u666F\u56DE\u5ECA\u4E0E\u590D\u53E4\u58C1\u706F"},{id:"portals",label:"05 \u5357\u5317\u5C71\u5899\u95E8\u5ECA\u4E0E\u53E4\u5178\u5927\u5385\u949F",group:"08_portals",explodeDir:[0,.6,-2.6],stepMin:42,desc:"z=\xB115.16 m \u62F1\u5F62\u95E8\u5ECA\u4E0E\u5317\u5899 y=7.69 m \u74F7\u9762\u5927\u5385\u949F"},{id:"arches",label:"06 7\u6980 Q355D \u692D\u5706\u94A2\u62F1\u4E0E\u53CC\u76F8\u94A2\u94F0\u652F\u5EA7",group:"07_steel_arches",explodeDir:[0,3.2,0],stepMin:55,desc:"16.18 m \u8DE8\u5EA6 Q355D (260\xD7160\xD712 mm) \u7BB1\u578B\u94A2\u62F1\u4E0E Duplex 2205 \xD855 H7 \u94F0\u652F\u5EA7"},{id:"curtain",label:"07 \u4E1C\u4FA7 6 \u8DE8 34 mm PA66 \u65AD\u6865\u5E55\u5899",group:"05_east_curtain",explodeDir:[3.8,.4,0],stepMin:68,desc:"Al 6063-T6 (180\xD765 mm) \u7ACB\u67F1 + \u53CC 34 mm PA66-GF25 \u65AD\u6865\u9694\u70ED\u6761 + \u4E09\u73BB Low-E"},{id:"glazing",label:"08 \u7A79\u9876\u4E09\u73BB Low-E \u91C7\u5149\u73BB\u7483",group:"07_vault_glass",explodeDir:[0,4.6,0],stepMin:78,desc:"U=0.85 W/m\xB2K \u5145\u6C29\u5B89\u5168\u4E2D\u7A7A\u73BB\u7483\u4E0E\u96EA\u8377\u8F7D\u627F\u8F7D\u9762"},{id:"louvers",label:"09 \u9876\u90E8\u7535\u52A8\u906E\u9633\u767E\u53F6 (\u53EF\u62D6\u62FD)",group:"09_louvers",explodeDir:[0,2.2,0],stepMin:86,desc:"12 \u7EC4\u5F27\u5F62\u7535\u52A8\u767E\u53F6\uFF0C0\xB0\u201385\xB0 \u8FDE\u7EED\u8C03\u89D2\uFF0C\u590F\u5B63\u964D\u592A\u9633\u5F97\u70ED 71.05%"},{id:"skylights",label:"10 \u5C4B\u810A\u6392\u6E7F\u7535\u52A8\u5929\u7A97 (\u53EF\u62D6\u62FD)",group:"10_skylights",explodeDir:[0,5.4,0],stepMin:92,desc:"6 \u6247\u5C4B\u810A\u542F\u95ED\u6392\u6E7F\u5929\u7A97\uFF0C\u8FC7\u6E21\u5B63\u81EA\u7136\u62D4\u98CE\u8F85\u52A9\u9664\u6E7F"},{id:"probe",label:"11 \u5E55\u5899\u9732\u70B9\u5DE1\u68C0\u63A2\u9488 (\u53EF\u62D6\u62FD)",group:"11_probe",explodeDir:[2.2,.6,0],stepMin:96,desc:"\u6CBF\u4E1C\u7ACB\u9762\u53CA\u7A79\u9876\u8F68\u5B9E\u65F6\u6D4B\u91CF T_si\u3001T_dp \u4E0E\u7ED3\u9732\u5B89\u5168\u4F59\u91CF \u0394T"}];function Us(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Wa(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Gu(){let i=Us(256,256),e=i.getContext("2d"),t=Wa(14325),n=64;for(let w=0;w<4;w++)for(let I=0;I<4;I++){let U=(I+w)%2===1,S=U?142:206,M=U?136:196,L=U?118:172,k=(t()-.5)*14;e.fillStyle=`rgb(${Math.round(S+k)},${Math.round(M+k)},${Math.round(L+k)})`,e.fillRect(I*n,w*n,n,n);for(let j=0;j<28;j++){let te=I*n+t()*n,re=w*n+t()*n,Q=1+t()*3.5;e.fillStyle=t()>.5?"rgba(92,84,68,0.12)":"rgba(242,235,216,0.14)",e.beginPath(),e.arc(te,re,Q,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(72,66,54,0.42)",e.lineWidth=2,e.strokeRect(I*n+1,w*n+1,n-2,n-2)}let s=new fn(i);s.wrapS=s.wrapT=En,s.colorSpace=_t,s.repeat.set(6,11);let r=Us(256,256),o=r.getContext("2d");o.fillStyle="#d8cfb8",o.fillRect(0,0,256,256);let a=Wa(7711);for(let w=0;w<420;w++){let I=a()*256,U=a()*256,S=6+a()*22,M=o.createRadialGradient(I,U,0,I,U,S),L=a()>.45;M.addColorStop(0,L?"rgba(186,173,144,0.16)":"rgba(240,234,216,0.14)"),M.addColorStop(1,"rgba(216,207,184,0)"),o.fillStyle=M,o.fillRect(I-S,U-S,S*2,S*2)}let c=new fn(r);c.wrapS=c.wrapT=En,c.colorSpace=_t,c.repeat.set(4,2);let l=Us(256,256),h=l.getContext("2d");h.fillStyle="#1b5f58",h.fillRect(0,0,256,256);let u=Wa(9902),p=16;for(let w=0;w<16;w++)for(let I=0;I<16;I++){let U=u(),S=Math.round(22+U*28),M=Math.round(92+U*46),L=Math.round(86+U*40);h.fillStyle=`rgb(${S},${M},${L})`,h.fillRect(I*p+1,w*p+1,p-2,p-2)}let m=new fn(l);m.wrapS=m.wrapT=En,m.colorSpace=_t,m.repeat.set(7,16);let _=Us(256,256),v=_.getContext("2d");v.fillStyle="#cfc2a6",v.fillRect(0,0,256,256);let f=Wa(31415);for(let w=0;w<256;w+=3){let I=.04+f()*.09;v.fillStyle=f()>.5?`rgba(148,132,102,${I})`:`rgba(244,237,219,${I})`,v.fillRect(0,w,256,2+f()*3)}let d=new fn(_);d.wrapS=d.wrapT=En,d.colorSpace=_t,d.repeat.set(2,4);let A=Us(128,128),y=A.getContext("2d"),g=y.createLinearGradient(0,0,128,128);g.addColorStop(0,"#276558"),g.addColorStop(.5,"#1d5247"),g.addColorStop(1,"#2b6e60"),y.fillStyle=g,y.fillRect(0,0,128,128),y.strokeStyle="rgba(20,45,38,0.35)",y.lineWidth=1.5;for(let w=0;w<128;w+=32)y.beginPath(),y.moveTo(w,0),y.lineTo(w,128),y.stroke(),y.beginPath(),y.moveTo(0,w),y.lineTo(128,w),y.stroke();let P=new fn(A);return P.wrapS=P.wrapT=En,P.colorSpace=_t,P.repeat.set(14,2),{deckTex:s,plasterTex:c,poolTex:m,stoneTex:d,jadeTex:P}}function Lr(i){let e=Math.max(0,Math.min(1,i));if(e<.25){let n=e/.25;return[Math.round(28+n*24),Math.round(78+n*112),Math.round(216+n*30)]}if(e<.5){let n=(e-.25)/.25;return[Math.round(52-n*30),Math.round(190+n*20),Math.round(246-n*80)]}if(e<.75){let n=(e-.5)/.25;return[Math.round(22+n*226),Math.round(210-n*25),Math.round(166-n*130)]}let t=(e-.75)/.25;return[Math.round(248-t*8),Math.round(185-t*118),Math.round(36+t*26)]}function Wu(){let i=Us(512,320),e=new fn(i);return e.colorSpace=_t,{canvas:i,texture:e}}function Xu(i,e,t,n,s=null){let r=i.getContext("2d"),o=i.width,a=i.height;r.clearRect(0,0,o,a),r.fillStyle="#0b1418",r.fillRect(0,0,o,a);let c=t.T_out,l=t.T_in,h=n.T_dp,u=t.thermal_break,p=42,m=42,_=46,v=54,f=p,d=_,A=o-p-m,y=a-_-v,g=s?.thermal_bridge_fea?.fields_48x40,P=g?t.thermal_break?g.v2_pa66_walljet_on:g.v1_unbroken_diffuser_off:null;if(P&&Array.isArray(P.temp_c)&&P.temp_c.length>0){let U=P.temp_c,S=U.length,M=U[0].length,L=A/M,k=y/S,j=Math.min(-12,t.T_out-2),te=Math.max(32,t.T_in+2),re=t.T_out- -10;for(let Q=0;Q<S;Q++)for(let he=0;he<M;he++){let _e=(U[Q][he]+re*(1-he/Math.max(1,M-1))*.65-j)/(te-j),[be,Se,Ne]=Lr(_e);r.fillStyle=`rgb(${be},${Se},${Ne})`,r.fillRect(f+he*L,d+(S-1-Q)*k,L+.9,k+.9)}}else{let M=A/64,L=y/36,k=Math.min(-15,c-2),j=Math.max(34,l+4);for(let te=0;te<36;te++){let re=te/35,Q=Math.abs(re-.5)<.28;for(let he=0;he<64;he++){let Y=he/63,_e;if(u){if(Y<.34)_e=.04+Y/.34*.1;else if(Y<=.58){let Ve=(Y-.34)/.24;_e=.14+Ve*Ve*(3-2*Ve)*.7}else _e=.84+(Y-.58)/.42*.14;Q||(_e=.08+Y*.86)}else _e=Q?.06+Math.pow(Y,1.55)*.46:.08+Y*.82;let Se=(c+_e*(l-c)-k)/(j-k),[Ne,Xe,Be]=Lr(Se);r.fillStyle=`rgb(${Ne},${Xe},${Be})`,r.fillRect(f+he*M,d+te*L,M+.8,L+.8)}}}r.strokeStyle="rgba(235,244,241,0.92)",r.lineWidth=2,r.strokeRect(f+A*.05,d+y*.22,A*.29,y*.56),r.fillStyle=u?"rgba(12,18,22,0.58)":"rgba(180,195,205,0.25)",r.fillRect(f+A*.34,d+y*.25,A*.24,y*.11),r.fillRect(f+A*.34,d+y*.64,A*.24,y*.11),r.strokeStyle=u?"#0fb59b":"#ef4444",r.lineWidth=2.2,r.strokeRect(f+A*.34,d+y*.25,A*.24,y*.11),r.strokeRect(f+A*.34,d+y*.64,A*.24,y*.11),r.strokeStyle="rgba(235,244,241,0.92)",r.lineWidth=2,r.strokeRect(f+A*.58,d+y*.22,A*.37,y*.56),r.strokeStyle="rgba(176,232,248,0.85)",r.lineWidth=1.5;for(let U of[.18,.36,.54])r.strokeRect(f+A*U,d+2,A*.06,y*.19),r.strokeRect(f+A*U,d+y*.79,A*.06,y*.19);let w=(h-c)/Math.max(1,l-c),I=u?f+A*(.34+Math.max(0,Math.min(1,(w-.14)/.7))*.24):f+A*.94;r.save(),r.strokeStyle="#ffffff",r.lineWidth=2.6,r.setLineDash([7,5]),r.beginPath(),r.moveTo(I,d-4),r.lineTo(I,d+y+4),r.stroke(),r.restore(),r.fillStyle="#ebf4f1",r.font='bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',r.fillText("Al 6063-T6 + PA66-GF25 \u65AD\u6865\u8282\u70B9 2D \u6E29\u5EA6\u68AF\u5EA6",16,26),r.fillStyle=u?"#0fb59b":"#ef4444",r.font="bold 13px ui-monospace, monospace",r.fillText(u?`\u5185\u8868\u9762 ${n.bridge_T_in_al.toFixed(1)}\xB0C > \u9732\u70B9 ${h.toFixed(1)}\xB0C`:`\u51B7\u6865\u7ED3\u9732! ${n.bridge_T_in_al.toFixed(1)}\xB0C < ${h.toFixed(1)}\xB0C`,o-224,26),r.fillStyle="rgba(11,18,22,0.88)",r.fillRect(Math.min(o-140,Math.max(12,I-58)),d+y+10,122,24),r.strokeStyle="#0fb59b",r.lineWidth=1,r.strokeRect(Math.min(o-140,Math.max(12,I-58)),d+y+10,122,24),r.fillStyle="#ffffff",r.font="bold 11.5px ui-monospace, monospace",r.fillText(`\u9732\u70B9\u7B49\u6E29\u7EBF ${h.toFixed(2)}\xB0C`,Math.min(o-134,Math.max(18,I-52)),d+y+26),r.fillStyle="#93c5fd",r.font="bold 12px sans-serif",r.fillText(`\u5BA4\u5916 ${c.toFixed(0)}\xB0C`,14,a-14),r.fillStyle="#0fb59b",r.fillText("PA66-GF25 (34mm)",f+A*.31,d+y*.53),r.fillStyle="#fde68a",r.fillText(`\u5BA4\u5185 ${l.toFixed(0)}\xB0C / ${t.RH_in.toFixed(0)}%`,o-122,a-14),e.needsUpdate=!0}var et=Math.PI;function Un(i,e=8.09,t=3.39,n=10.81){return[e*Math.cos(i),n+t*Math.sin(i)]}function Ic(i,e){let t=Math.max(1.5,Math.min(14.1,i)),n=Math.max(-14,Math.min(14,e));if(t<=10.81)return new C(7.66,t,n);let s=Math.min(1,Math.max(0,(t-10.81)/3.25)),r=Math.asin(Math.min(.995,s)),o=7.66*Math.cos(r);return new C(o,10.81+3.2*Math.sin(r),n)}function g0(i,e,t,n=t,s=10){let r=new C(...i),o=new C(...e),a=o.clone().sub(r),c=a.length();if(c<1e-5)return null;let l=new Ii(n,t,c,s),h=r.clone().lerp(o,.5),u=new qt().setFromUnitVectors(new C(0,1,0),a.normalize());return l.applyQuaternion(u),l.translate(h.x,h.y,h.z),l}function qu(i){let e=new ir;e.fog=new nr(989727,.0095);let t=new wt;t.name="SolariumRoot",e.add(t);let n=new Xt(new C(-1,0,0),100),s=[n],r=Gu(),o=b=>new di({clippingPlanes:s,clipShadows:!0,...b}),a={plaster:o({map:r.plasterTex,color:15130312,roughness:.9,metalness:.02,side:St}),stone:o({map:r.stoneTex,color:14273971,roughness:.78,metalness:.03}),antique:o({map:r.stoneTex,color:12759181,roughness:.74,metalness:.04}),deck:o({map:r.deckTex,color:14537918,roughness:.44,metalness:.04}),jade:o({map:r.jadeTex,color:2914408,roughness:.3,metalness:.08}),pool:o({map:r.poolTex,color:2522740,roughness:.32,metalness:.06}),brass:o({color:13345117,roughness:.28,metalness:.78}),gold:o({color:15318905,roughness:.25,metalness:.82}),green:o({color:2776142,roughness:.48,metalness:.16}),steel:o({color:2896950,roughness:.44,metalness:.62}),duplex:o({color:10400440,roughness:.24,metalness:.88}),alum:o({color:6056816,roughness:.34,metalness:.76}),pa66:o({color:1448733,roughness:.76,metalness:.05}),wood:o({color:6374444,roughness:.64,metalness:.05}),glow:o({color:16773330,roughness:.25,metalness:0,emissive:16764546,emissiveIntensity:1.4}),ivory:o({color:15721928,roughness:.52,metalness:.02}),foliage:o({color:2844731,roughness:.68,metalness:.02,side:St}),terracotta:o({color:10181180,roughness:.8,metalness:.02}),louver:o({color:14016472,roughness:.38,metalness:.55,side:St}),glass:new xr({color:13428964,roughness:.12,metalness:.08,transmission:0,transparent:!0,opacity:.24,depthWrite:!1,side:St,clippingPlanes:s}),diffuserGlow:o({color:4577474,roughness:.3,metalness:.4,emissive:16749128,emissiveIntensity:.75}),snow:new di({color:15398138,roughness:.86,metalness:.02,transparent:!0,opacity:.88,clippingPlanes:s})},c=new yr(16773852,1722434,.92);e.add(c);let l=new Ss(16771270,2.25);l.position.set(22,18.5,9.5),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.near=2,l.shadow.camera.far=65,l.shadow.camera.left=-22,l.shadow.camera.right=22,l.shadow.camera.top=20,l.shadow.camera.bottom=-18,l.shadow.bias=-5e-4,e.add(l);let h=new Ss(9161192,.62);h.position.set(-18,13,-14),e.add(h);let u=new Ni(2672562,14,24,1.4);u.position.set(0,1.4,0),e.add(u);let p=new Ni(16765580,9,18,1.5);p.position.set(-4.5,4.2,-5),e.add(p);let m=new Ni(16765580,9,18,1.5);m.position.set(-4.5,4.2,6),e.add(m);let _={},v={};for(let b of Xi){let q=new wt;q.name=b.group,q.userData.partId=b.id,q.userData.partLabel=b.label,q.userData.explodeDir=new C(...b.explodeDir),t.add(q),_[b.id]=q,v[b.id]=new C(0,0,0)}let f=(b,q,F,B,V,N,J,W,pe=0,ce=0,Re=0,D=!0)=>{let ee=new Ye(new At(N,J,W),q);return ee.position.set(F,B,V),(pe||ce||Re)&&ee.rotation.set(pe,ce,Re),ee.castShadow=D,ee.receiveShadow=!0,b.add(ee),ee},d=(b,q,F,B,V,N=V,J=10,W=!0)=>{let pe=g0(F,B,V,N,J);if(!pe)return null;let ce=new Ye(pe,q);return ce.castShadow=W,ce.receiveShadow=!0,b.add(ce),ce};{let b=_.basin;f(b,a.pool,0,-2.3,0,8.68,.2,21.96,0,0,0,!1);for(let q of[-1,1]){f(b,a.pool,q*4.35,-1.1,0,.22,2.2,21.6,0,0,0,!1),f(b,a.pool,0,-1.1,q*10.9,8.92,2.2,.22,0,0,0,!1),f(b,a.stone,q*4.535,.02,0,.58,.06,21.7),f(b,a.stone,0,.02,q*11.085,9.64,.06,.58),f(b,a.brass,q*4.83,.028,0,.032,.04,22.76),f(b,a.brass,0,.028,q*11.385,9.68,.04,.032),f(b,a.jade,q*4.23,-.23,0,.05,.16,21.6,0,0,0,!1),f(b,a.jade,0,-.23,q*10.78,8.5,.16,.05,0,0,0,!1);for(let F=-9;F<=9.1;F+=4.5)d(b,a.glow,[q*4.21,-.86,F],[q*4.25,-.86,F],.11,.11,12,!1)}for(let q=-3;q<=3;q+=1.5){f(b,a.jade,q,-2.19,0,.13,.016,21,0,0,0,!1);for(let F of[-8.7,8.7])f(b,a.jade,q,-2.185,F,.72,.016,.13,0,0,0,!1)}for(let[q,F,B]of[[-3.17,10.8,1],[2.95,-10.8,-1],[-2.88,-10.8,-1]]){for(let V of[-1,1]){let N=q+V*.337;d(b,a.brass,[N,.04,F+B*.49],[N,.68,F+B*.49],.036,.036,10);let J=[N,.68,F+B*.49];for(let W=1;W<=8;W++){let pe=W*et/8,ce=[N,.68+.29*Math.sin(pe),F+B*(.2+.29*Math.cos(pe))];d(b,a.brass,J,ce,.036,.036,8),J=ce}d(b,a.brass,J,[N,-1.9,F-B*.09],.036,.036,8),d(b,a.brass,[N,-1.9,F-B*.09],[N,-1.9,F],.032,.032,8)}for(let V=0;V<6;V++)f(b,a.brass,q,-.22-V*.28,F-B*.115,.69,.038,.105)}}let A={uTime:{value:0},uTempNorm:{value:.5},uSunIntensity:{value:1}},y=new nn({transparent:!0,depthWrite:!1,side:St,clipping:!0,clippingPlanes:s,uniforms:A,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      #include <clipping_planes_pars_vertex>
      void main() {
        vUv = uv;
        vec3 pos = position;
        float w1 = sin(pos.x * 2.1 + uTime * 1.45) * cos(pos.z * 1.3 - uTime * 1.1) * 0.018;
        float w2 = sin(pos.x * 4.4 - pos.z * 3.1 + uTime * 2.1) * 0.008;
        pos.y += w1 + w2;
        vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uTempNorm;
      uniform float uSunIntensity;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      #include <clipping_planes_pars_fragment>
      float caustic(vec2 p, float t) {
        float c1 = sin(p.x * 3.2 + t * 1.3 + sin(p.y * 2.4 - t * 0.9));
        float c2 = cos(p.y * 3.8 - t * 1.1 + cos(p.x * 2.7 + t * 1.2));
        float c3 = sin((p.x + p.y) * 2.6 + t * 0.8);
        return pow(clamp((c1 * c2 + c3) * 0.4 + 0.55, 0.0, 1.0), 3.0);
      }
      void main() {
        #include <clipping_planes_fragment>
        vec2 p = vWorldPos.xz * 0.65;
        float ca = caustic(p, uTime);
        vec3 deepCol = vec3(0.06, 0.36, 0.35);
        vec3 shallowCol = vec3(0.14, 0.62, 0.56);
        vec3 warmTint = vec3(0.24, 0.78, 0.70);
        vec3 base = mix(deepCol, shallowCol, 0.45 + 0.35 * ca);
        base = mix(base, warmTint, uTempNorm * 0.25);
        // Specular & Fresnel shimmer
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 nrm = normalize(vec3(
          cos(vWorldPos.x * 2.1 + uTime * 1.45) * 0.07,
          1.0,
          sin(vWorldPos.z * 1.3 - uTime * 1.1) * 0.07
        ));
        float fresnel = pow(1.0 - max(0.0, dot(viewDir, nrm)), 3.0);
        vec3 sunDir = normalize(vec3(0.72, 0.62, 0.31));
        float spec = pow(max(0.0, dot(reflect(-sunDir, nrm), viewDir)), 48.0) * 0.75 * uSunIntensity;
        vec3 col = base + vec3(0.28, 0.72, 0.66) * ca * 0.34 * uSunIntensity + vec3(0.75, 0.92, 0.88) * fresnel * 0.38 + vec3(1.0, 0.94, 0.78) * spec;
        gl_FragColor = vec4(col, 0.74);
      }
    `}),g=new $t(8.49,21.59,44,96);g.rotateX(-et/2),g.translate(0,-.145,0);let P=new Ye(g,y);_.water.add(P);let w=90,I=new gt,U=new Float32Array(w*3),S=new Float32Array(w);for(let b=0;b<w;b++)U[b*3+0]=(Math.random()-.5)*7.8,U[b*3+1]=.05+Math.random()*1.9,U[b*3+2]=(Math.random()-.5)*20.4,S[b]=Math.random()*et*2;I.setAttribute("position",new Ot(U,3));let M=new _s({color:14218736,size:.42,transparent:!0,opacity:.16,depthWrite:!1,blending:Ts}),L=new sr(I,M);_.water.add(L);let k=[];{let b=_.deck;for(let q of[-1,1]){f(b,a.deck,q*6.45,-.13,0,3.99,.26,21.6,0,0,0,!1),f(b,a.deck,0,-.13,q*12.995,16.89,.26,3.99,0,0,0,!1);for(let F of[-7.46,7.46])f(b,a.green,F,.004,q*6.995,.09,.01,13.99,0,0,0,!1);f(b,a.green,0,.004,q*13.99,14.99,.01,.095,0,0,0,!1)}for(let q=0;q<6;q++){let F=q*5-12.5;f(b,a.duplex,7.56,.012,F,.28,.03,4.2,0,0,0,!1);let B=f(b,a.diffuserGlow,7.58,.026,F,.14,.012,4,0,0,0,!1);k.push(B);for(let V=-1;V<=1;V++)f(b,a.steel,7.58+V*.04,.032,F,.012,.016,4,0,0,0,!1)}}{let b=_.arcade;f(b,a.jade,-8.16,.705,0,.32,1.41,30),f(b,a.plaster,-8.16,3.26,0,.32,3.7,30),f(b,a.plaster,-8.16,7.95,0,.32,5.7,30),f(b,a.deck,-6.8,4.955,0,2.43,.29,30);for(let[F,B]of[[4.72,a.stone],[4.85,a.antique],[5.03,a.stone]])f(b,B,-5.66,F,0,.52,.12,30);let q=(F,B,V,N,J)=>{let W=new ui,pe=20;for(let D=0;D<=pe;D++){let ee=D*et/pe,fe=F+V*Math.cos(ee),ye=B+J*V*Math.sin(ee);D===0?W.moveTo(fe,ye):W.lineTo(fe,ye)}W.lineTo(F-V,N),W.lineTo(F+V,N),W.closePath();let ce=new Di(W,{depth:.42,bevelEnabled:!1});ce.translate(0,0,-.21),ce.rotateY(-et/2),ce.translate(-5.73,0,0);let Re=new Ye(ce,a.plaster);Re.castShadow=!0,Re.receiveShadow=!0,b.add(Re)};for(let F=-15;F<=15;F+=5)if(f(b,a.stone,-5.73,2.02,F,.5,4.04,.68),f(b,a.antique,-5.73,.14,F,.64,.28,.84),f(b,a.antique,-5.73,3.92,F,.64,.24,.82),f(b,a.stone,-5.73,7.28,F,.46,4.36,.62),f(b,a.antique,-5.73,5.24,F,.58,.24,.76),f(b,a.antique,-5.73,9.34,F,.6,.24,.78),f(b,a.brass,-5.44,2.3,F,.12,1.02,.2,0,0,0,!1),f(b,a.glow,-5.36,2.3,F,.12,.84,.13,0,0,0,!1),F<15){let B=F+2.5;q(B,3.55,2.1,5.05,.54),q(B,8.43,2.12,10.8,1);for(let N of[5.24,6.03,6.17])d(b,a.brass,[-5.61,N,F+.34],[-5.61,N,F+4.66],N>6.1?.055:.022,void 0,8,!1);let V=10;for(let N=0;N<=V;N++){let J=F+.34+4.32*N/V;d(b,a.brass,[-5.61,5.1,J],[-5.61,6.17,J],.018,.018,6,!1)}}f(b,a.stone,-7.96,10.68,0,.44,.26,30)}{let b=_.portals;for(let F of[-1,1]){let B=15.16*F;for(let W of[-1,1])f(b,a.plaster,W*4.75,5.4,B,6.6,10.8,.32),f(b,a.jade,W*4.75,.69,B-.18*F,6.6,1.38,.06),f(b,a.brass,W*4.75,1.44,B-.21*F,6.6,.08,.16);f(b,a.plaster,0,7.3,B,2.9,7,.32),f(b,a.stone,0,10.62,B-.18*F,16.2,.26,.26);let V=new ui;V.moveTo(8.11,10.76);for(let W=0;W<=32;W++){let[pe,ce]=Un(W*et/32);V.lineTo(pe,ce)}V.lineTo(-8.11,10.76),V.closePath();let N=new Di(V,{depth:.28,bevelEnabled:!1});N.translate(0,0,15.135*F-.14);let J=new Ye(N,a.plaster);J.receiveShadow=!0,b.add(J);for(let W of[-1,1]){f(b,a.green,W*1.42,1.91,B,.12,3.82,.46),f(b,a.brass,W*1.35,1.91,B-.26*F,.05,3.82,.07);let pe=W*4.13;f(b,a.stone,pe-1.75,2.2,B-.3*F,.46,4.4,.34),f(b,a.stone,pe+1.75,2.2,B-.3*F,.46,4.4,.34),f(b,a.green,pe,2.35,B-.26*F,1.35,3.4,.16),f(b,a.glow,W*2.08,2.94,B-.44*F,.14,.85,.14,0,0,0,!1)}f(b,a.green,0,2.86,B-.14*F,2.84,.11,.24),f(b,a.green,0,3.74,B-.14*F,2.84,.11,.24);for(let W=-4;W<=4;W++)f(b,a.brass,W*.28,3.3,B-.18*F,.025,.88,.05,0,0,0,!1)}d(b,a.stone,[0,7.69,-15.02],[0,7.69,-14.82],1.19,1.19,36),d(b,a.brass,[0,7.69,-14.84],[0,7.69,-14.7],1.07,1.07,36),d(b,a.ivory,[0,7.69,-14.76],[0,7.69,-14.67],.98,.98,36);for(let F=0;F<12;F++){let B=F*et/6;f(b,a.steel,.82*Math.sin(B),7.69+.82*Math.cos(B),-14.64,.048,.16,.03,0,0,-B,!1)}d(b,a.steel,[0,7.69,-14.6],[-.46,8.01,-14.6],.036,.015,8,!1),d(b,a.steel,[0,7.69,-14.6],[.64,8.15,-14.6],.03,.012,8,!1);for(let F of[-7.5,0,7.5]){d(b,a.brass,[0,14.1,F],[0,9.2,F],.028,.028,8,!1);let B=new Ye(new Ms(.95,.04,10,28),a.brass);B.rotation.x=et/2,B.position.set(0,9.2,F),b.add(B);for(let V=0;V<6;V++){let N=V*et*2/6,J=Math.cos(N)*.95,W=F+Math.sin(N)*.95;d(b,a.brass,[0,9.8,F],[J,9.2,W],.014,.014,6,!1);let pe=new Ye(new Ui(.11,10,8),a.glow);pe.position.set(J,9.34,W),b.add(pe)}}let q=[[-6.8,0,-13.2],[-6.8,0,13.2],[6.4,0,-13.4],[6.4,0,13.4],[-6.9,0,-5],[-6.9,0,5],[-6.9,5.1,-10],[-6.9,5.1,10]];for(let[F,B,V]of q){d(b,a.terracotta,[F,B,V],[F,B+.62,V],.24,.34,12),d(b,a.wood,[F,B+.55,V],[F,B+1.55,V],.05,.032,8);for(let N=0;N<7;N++){let J=N*et*2/7+F*.3,W=new Ye(new gs(.28,1.35,5),a.foliage);W.scale.set(1,1,.18),W.position.set(F+Math.cos(J)*.52,B+1.65+N%2*.18,V+Math.sin(J)*.52),W.rotation.set(0,-J,-1.05),b.add(W)}}}let j=[],te=[];{let b=_.arches,q=24;for(let F=0;F<7;F++){let B=-15+F*5;for(let V=0;V<q;V++){let N=V*et/q,J=(V+1)*et/q,W=(N+J)*.5,[pe,ce]=Un(N),[Re,D]=Un(J),ee=Math.hypot(Re-pe,D-ce)+.03,fe=Math.atan2(D-ce,Re-pe),ye=o({color:2765365,roughness:.42,metalness:.64}),ue=new Ye(new At(ee,.24,.22),ye),oe=(pe+Re)*.5,Ae=(ce+D)*.5;ue.position.set(oe,Ae,B),ue.rotation.z=fe,ue.castShadow=!0,ue.receiveShadow=!0,b.add(ue),j.push({mesh:ue,mat:ye,baseX:oe,baseY:Ae,baseZ:B,theta:W,rotZ:fe,ribIdx:F}),te.push(ue)}for(let V of[-1,1])f(b,a.duplex,V*7.98,10.76,B,.44,.22,.46),f(b,a.duplex,V*7.96,10.95,B-.14,.34,.36,.06),f(b,a.duplex,V*7.96,10.95,B+.14,.34,.36,.06),d(b,a.brass,[V*7.96,10.96,B-.24],[V*7.96,10.96,B+.24],.065,.065,14),d(b,a.steel,[V*7.94,10.11,B],[V*6.94,12.32,B],.055,.055,10),d(b,a.brass,[V*7.91,10.62,B],[V*7.04,12.24,B],.026,.026,8)}for(let F=0;F<=24;F++){let B=F*et/24,[V,N]=Un(B),J=F%3===0?.062:.034;d(b,a.steel,[V,N,-15.22],[V,N,15.22],J,J,8,!1)}}let re=[],Q=[],he={};{let b=_.curtain;f(b,a.jade,8.14,.7,0,.3,1.4,30),f(b,a.antique,8,.1,0,.22,.2,30),f(b,a.brass,8,1.42,0,.3,.1,30),f(b,a.stone,8,10.64,0,.42,.3,30);for(let ee=-15;ee<=15;ee+=5)f(b,a.stone,7.86,5.33,ee,.44,10.66,.56),f(b,a.brass,7.78,1.42,ee,.58,.12,.76),f(b,a.brass,7.62,3.18,ee,.12,1.04,.2,0,0,0,!1),f(b,a.glow,7.55,3.18,ee,.12,.85,.13,0,0,0,!1);for(let ee=0;ee<6;ee++){let fe=ee*5-12.5,ye=7.65,ue=2.03;for(let xe of[-1,1])f(b,a.plaster,8.18,6.1,fe+xe*2.265,.36,9.4,.47);let oe=new ui;for(let xe=0;xe<=20;xe++){let ke=xe*et/20,at=fe+ue*Math.cos(ke),xt=ye+ue*Math.sin(ke);xe===0?oe.moveTo(at,xt):oe.lineTo(at,xt)}oe.lineTo(fe-ue,10.8),oe.lineTo(fe+ue,10.8),oe.closePath();let Ae=new Di(oe,{depth:.36,bevelEnabled:!1});Ae.translate(0,0,-.18),Ae.rotateY(-et/2),Ae.translate(8.18,0,0),b.add(new Ye(Ae,a.plaster));for(let xe=-2;xe<=2;xe++){let ke=xe*ue/2.2,at=ye+Math.sqrt(Math.max(0,ue*ue-ke*ke)),xt=at-1.52,nt=(at+1.52)*.5;f(b,a.alum,7.93,nt,fe+ke,.085,xt,.065),f(b,a.pa66,8.015,nt,fe+ke,.048,xt,.056),f(b,a.alum,8.085,nt,fe+ke,.072,xt,.068)}for(let xe=1.52;xe<=ye+.02;xe+=(ye-1.52)/5)f(b,a.alum,7.96,xe,fe,.14,.055,2*ue);let Ge=f(b,a.glass,8.06,(ye+1.52)*.5,fe,.018,ye-1.52,2*ue,0,0,0,!1),tt=f(b,a.glass,7.97,(ye+1.52)*.5,fe,.018,ye-1.52,2*ue,0,0,0,!1);re.push({outer:Ge,inner:tt,baseX:8.015});for(let xe=0;xe<5;xe++){let ke=1.55+xe*((ye-1.55)/5),at=(ye-1.55)/5,xt=new Bt({color:1029531,transparent:!0,opacity:0,side:St,depthWrite:!1,clippingPlanes:s}),nt=new Ye(new $t(2*ue-.06,at-.02),xt);nt.rotation.y=-et/2,nt.position.set(7.91,ke+at*.5,fe),b.add(nt),Q.push({mesh:nt,mat:xt,y:ke+at*.5,z:fe,edge:xe===0||xe===4?.22:.1})}}let q=new wt;q.position.set(8.02,4.6,0);let F=new Ye(new At(.14,1.4,.22),a.alum);F.position.set(.16,0,0),q.add(F);let B=new Ye(new At(.11,1.4,.042),a.pa66);B.position.set(.035,0,.072);let V=new Ye(new At(.11,1.4,.042),a.pa66);V.position.set(.035,0,-.072);let N=new sn({color:1029531});B.add(new Cn(new Pn(B.geometry),N)),V.add(new Cn(new Pn(V.geometry),N)),q.add(B,V);let J=new Ye(new At(.18,1.4,.22),a.alum);J.position.set(-.11,0,0),q.add(J),b.add(q),he.detailGroup=q;let W=Wu(),pe=new Bt({map:W.texture,side:St,transparent:!0,opacity:.96}),ce=new Ye(new $t(2.75,1.72),pe);ce.position.set(6.35,4.65,0),ce.rotation.y=-.22,ce.visible=!1;let Re=new Cn(new Pn(new $t(2.77,1.74)),new sn({color:1029531}));ce.add(Re);let D=new hi(new gt().setFromPoints([new C(7.92,4.65,0),new C(7.62,4.65,0)]),new sn({color:1029531}));D.visible=!1,t.add(ce,D),he.canvas=W.canvas,he.texture=W.texture,he.plane=ce,he.leader=D}let Y=[],_e=null;{let b=_.glazing,q=16;for(let W=0;W<q;W++){let pe=W*et/q,ce=(W+1)*et/q,[Re,D]=Un(pe),[ee,fe]=Un(ce),ye=Math.hypot(ee-Re,fe-D),ue=Math.atan2(fe-D,ee-Re),oe=(Re+ee)*.5,Ae=(D+fe)*.5;f(b,a.glass,oe,Ae+.02,0,ye,.032,30,0,0,ue,!1);for(let Ge of[-10,0,10]){let tt=new Bt({color:1029531,transparent:!0,opacity:0,side:St,depthWrite:!1,clippingPlanes:s}),xe=new Ye(new $t(ye-.04,9.8),tt);xe.position.set(oe*.99,Ae-.04,Ge),xe.rotation.order="ZYX",xe.rotation.x=et/2,xe.rotation.z=ue,b.add(xe),Y.push({mesh:xe,mat:tt,y:Ae,z:Ge,edge:Ae>13?.3:.18})}}let F=new gt,B=[],V=[],N=28,J=12;for(let W=0;W<=J;W++){let pe=-15.1+30.2*W/J;for(let ce=0;ce<=N;ce++){let Re=et*(.12+.76*(ce/N)),[D,ee]=Un(Re,8.2,3.52,10.81);B.push(D,ee,pe)}}for(let W=0;W<J;W++)for(let pe=0;pe<N;pe++){let ce=W*(N+1)+pe,Re=ce+1,D=ce+(N+1),ee=D+1;V.push(ce,Re,ee,ce,ee,D)}F.setAttribute("position",new ot(B,3)),F.setIndex(V),F.computeVertexNormals(),_e=new Ye(F,a.snow),_e.userData.basePositions=new Float32Array(B),b.add(_e)}let be=[],Se=[];{let b=_.louvers,q=[.24*et,.36*et,.48*et,.56*et,.68*et,.78*et];for(let F=0;F<6;F++){let B=F*5-12.5;for(let V=0;V<q.length;V++){let N=q[V],[J,W]=Un(N,7.64,3.12,10.81),pe=new wt;pe.position.set(J,W,B);let ce=Math.atan2(3.12*Math.cos(N),-7.64*Math.sin(N));pe.userData.baseSlope=ce;let Re=new Ye(new At(.76,.036,4.58),a.louver);Re.castShadow=!0,Re.receiveShadow=!0,Re.userData.draggable="louver",Re.userData.partId="louvers",pe.add(Re);let D=new Ye(new At(.04,.045,4.6),a.brass);D.position.set(.36,0,0),pe.add(D),b.add(pe),be.push(pe),Se.push(Re)}}}let Ne=[];{let b=_.skylights;for(let q=0;q<6;q++){let F=q*5-12.5,B=new wt;B.position.set(-.92,14.18,F);let V=new Ye(new At(1.88,.09,3.85),a.alum);V.position.set(.94,.05,0),V.userData.draggable="skylight",V.userData.partId="skylights";let N=new Ye(new At(1.66,.04,3.56),a.glass);N.position.set(.94,.06,0),N.userData.draggable="skylight",N.userData.partId="skylights";let J=new Ye(new At(.08,.11,3.88),a.brass);J.position.set(1.86,.05,0),B.add(V,N,J),b.add(B),Ne.push(B),Se.push(V,N)}}let Xe=new wt,Be=null;{let b=_.probe;d(b,a.duplex,[7.76,1.5,0],[7.76,10.81,0],.022,.022,8,!1);let q=[7.76,10.81,0];for(let J=1;J<=12;J++){let W=J*et/24,pe=[7.76*Math.cos(W),10.81+3.24*Math.sin(W),0];d(b,a.duplex,q,pe,.02,.02,8,!1),q=pe}let F=new Ye(new Ii(.14,.16,.44,16),a.duplex);F.rotation.z=et/2,F.userData.draggable="probe",F.userData.partId="probe",Be=new di({color:1029531,emissive:1029531,emissiveIntensity:2.2,roughness:.2,metalness:.2});let B=new Ye(new Ms(.24,.045,12,24),Be);B.rotation.y=et/2,B.userData.draggable="probe",B.userData.partId="probe";let V=new Ye(new Ui(.11,14,12),Be);V.position.set(.24,0,0),V.userData.draggable="probe",V.userData.partId="probe";let N=new Ye(new Ui(.55,10,8),new Bt({visible:!1}));N.userData.draggable="probe",N.userData.partId="probe",Xe.add(F,B,V,N),b.add(Xe),Se.push(F,B,V,N)}let Ve=new wt,le=new Bt({color:16770216,transparent:!0,opacity:.075,side:St,depthWrite:!1,blending:Ts});for(let b=0;b<6;b++){let q=b*5-12.5,F=new Ye(new $t(11.5,3.1),le);F.position.set(3.4,4.9,q),F.rotation.set(0,0,.52),Ve.add(F)}t.add(Ve);let de=new wt,Ce=[],De=[],Le=[];for(let b of[-10,-5,0,5,10]){let q=[new C(7.55,.15,b),new C(7.72,2.8,b),new C(7.74,6.4,b),new C(7.64,10.2,b),new C(5.6,12.6,b),new C(1.5,13.7,b),new C(-3.4,12.8,b),new C(-4.9,8.8,b),new C(-4.6,4.2,b),new C(-1.2,2.7,b),new C(4.5,2.2,b)],F=new vs(q);Le.push(F);let B=new gr(F,56,.042,6,!1),V=new Bt({color:16752714,transparent:!0,opacity:.58,depthWrite:!1}),N=new Ye(B,V);de.add(N),Ce.push({mesh:N,mat:V});for(let J=0;J<7;J++){let W=new Bt({color:16760427,transparent:!0,opacity:.92}),pe=new Ye(new gs(.13,.42,8),W);de.add(pe),De.push({mesh:pe,mat:W,curve:F,t:J/7,speed:.13+J%3*.015})}}let X=document.createElement("canvas");X.width=256,X.height=192;let Te=new fn(X);Te.colorSpace=_t;let E=new Ye(new $t(15.6,13.6),new Bt({map:Te,transparent:!0,opacity:.46,side:St,depthWrite:!1}));E.position.set(0,7,0),E.visible=!1,de.add(E),de.visible=!1,t.add(de);function $(b,q,F=null){let B=X.getContext("2d"),V=X.width,N=X.height;B.clearRect(0,0,V,N);let J=F?.walljet_cfd?.field_slice_36x30;if(J&&Array.isArray(J.temp_c)&&J.temp_c.length>0&&b.V_jet>.15){let W=J.temp_c.length,pe=J.temp_c[0].length,ce=V/pe,Re=N/W;for(let D=0;D<W;D++)for(let ee=0;ee<pe;ee++){if(J.fluid_mask&&!J.fluid_mask[D]?.[ee])continue;let fe=J.temp_c[D][ee],ye=Math.max(0,Math.min(1,(fe-26)/10.5)),[ue,oe,Ae]=Lr(ye);B.fillStyle=`rgba(${ue},${oe},${Ae},0.78)`,B.fillRect(ee*ce,(W-1-D)*Re,ce+.8,Re+.8)}}else{let W=B.createLinearGradient(0,N,V,0);b.V_jet>.2?(W.addColorStop(0,"rgba(56,189,248,0.45)"),W.addColorStop(.55,"rgba(15,181,155,0.42)"),W.addColorStop(.85,"rgba(245,158,11,0.68)"),W.addColorStop(1,"rgba(239,68,68,0.82)")):(W.addColorStop(0,"rgba(15,181,155,0.35)"),W.addColorStop(.7,"rgba(56,189,248,0.55)"),W.addColorStop(1,"rgba(37,99,235,0.85)")),B.fillStyle=W,B.fillRect(0,0,V,N)}B.strokeStyle="rgba(255,255,255,0.42)",B.lineWidth=1.5;for(let W=24;W<N;W+=28)B.beginPath(),B.moveTo(0,W),B.bezierCurveTo(V*.35,W+10,V*.72,W-16,V,W-(b.V_jet>.2?26:-18)),B.stroke();B.fillStyle="#ffffff",B.font="bold 12px monospace",B.fillText(`T_in ${b.T_in.toFixed(1)}\xB0C  RH ${b.RH_in.toFixed(0)}%`,12,22),B.fillText(b.V_jet>.1?`Coanda \u5C04\u6D41 ${b.V_jet.toFixed(1)} m/s @ ${b.T_sup.toFixed(0)}\xB0C`:"\u5C04\u6D41\u5173\u95ED \xB7 \u4E1C\u7ACB\u9762\u51B7\u7A7A\u6C14\u4E0B\u6C89",12,40),B.fillText(`\u6C34\u9762 1.5m \u98CE\u901F ${q.v_pool_1p5m.toFixed(2)} m/s`,12,N-14),Te.needsUpdate=!0}let z=new wt,Z=[];{let b=new sn({color:3718648,transparent:!0,opacity:.85}),q=new Bt({color:1029531});for(let F=0;F<7;F++){let B=-15+F*5,V=[];for(let D=0;D<=32;D++){let[ee,fe]=Un(D*et/32);V.push(new C(ee,fe,B))}z.add(new hi(new gt().setFromPoints(V),b));for(let D of[-1,1]){let ee=new Ye(new _r(.24,0),q);ee.position.set(D*8.05,10.81,B),z.add(ee),z.add(new hi(new gt().setFromPoints([new C(D>0?8.02:-5.73,0,B),new C(D>0?8.02:-5.73,10.81,B)]),b))}let N=32,J=new gt,W=new Float32Array((N+1)*2*3),pe=[];for(let D=0;D<N;D++){let ee=D*2,fe=ee+1,ye=ee+2,ue=ee+3;pe.push(ee,fe,ue,ee,ue,ye)}J.setAttribute("position",new Ot(W,3)),J.setIndex(pe);let ce=new Bt({color:16096779,transparent:!0,opacity:.36,side:St,depthWrite:!1}),Re=new Ye(J,ce);z.add(Re),Z.push({geo:J,pos:W,z:B,nM:N})}}z.visible=!1,t.add(z);function K(b,q,F=null){let B=(b.snow_load+.68)*.42,V=Math.pow(b.wind_speed/20,2)*.65;for(let N of Z){for(let J=0;J<=N.nM;J++){let W=J*et/N.nM,[pe,ce]=Un(W),Re=Math.cos(W),D=Math.sin(W),ee=F?.arch_fea?.arch_profile,fe;if(Array.isArray(ee)&&ee.length>4){let ue=Math.min(ee.length-1,Math.round(J/N.nM*(ee.length-1))),oe=ee[ue];fe=(q?.isAsymWind?oe.uls_asym_wind_moment_knm:oe.uls_sym_moment_knm)/68*(b.snow_load/1.5)*1.35}else fe=(B*Math.sin(W)*(.45+.55*Math.sin(2*W)*Math.sin(2*W))+V*Math.sin(2*W))*1.15;let ye=J*6;N.pos[ye+0]=pe,N.pos[ye+1]=ce,N.pos[ye+2]=N.z,N.pos[ye+3]=pe+Re*fe,N.pos[ye+4]=ce+D*fe,N.pos[ye+5]=N.z}N.geo.attributes.position.needsUpdate=!0}}let me=new wt;{let b=new sn({color:2278750,transparent:!0,opacity:.72});for(let[q,F,B,V,N,J]of[[0,12.4,0,15.8,3.2,29.8],[0,14.3,0,2.2,.9,28.6],[7.7,7.6,0,.9,12.6,28.5]]){let W=new Cn(new Pn(new At(V,N,J)),b);W.position.set(q,F,B),me.add(W)}}me.visible=!1,t.add(me);let ae=new Cn(new Pn(new $t(31,18)),new sn({color:1029531,transparent:!0,opacity:.8}));ae.visible=!1,t.add(ae);let ve=new wt;t.add(ve);let we=null;function Ue(b){if(b===we)return;for(we=b;ve.children.length>0;){let N=ve.children.pop();N.geometry&&N.geometry.dispose()}if(!b||!_[b])return;let q=_[b];q.updateWorldMatrix(!0,!0);let F=new sn({color:1029531,transparent:!0,opacity:.92,depthTest:!0}),B=new sn({color:15463665,transparent:!0,opacity:.45,depthTest:!0}),V=0;q.traverse(N=>{if(!N.isMesh||!N.geometry||!N.visible||V>80||N.material&&N.material.visible===!1)return;V++;let J=new Pn(N.geometry,26),W=new Cn(J,V%3===0?B:F);W.applyMatrix4(N.matrixWorld),ve.add(W)})}function R(b,q,F=null){let B=b.louver_angle*et/180;for(let xe of be)xe.rotation.z=xe.userData.baseSlope+(et/2-B)*.92;let V=b.skylight_open/100*(46*et/180);for(let xe of Ne)xe.rotation.z=V;let N=Ic(b.probe_height,b.probe_z);Xe.position.copy(N),Be&&(q.probe_margin<0?(Be.color.setHex(15680580),Be.emissive.setHex(15680580)):q.probe_margin<1.8?(Be.color.setHex(16096779),Be.emissive.setHex(16096779)):(Be.color.setHex(1029531),Be.emissive.setHex(1029531)));let J=Math.max(.015,.14-(b.U_glass-.7)*.055);for(let xe of re)xe.outer.position.x=xe.baseX+J*.5,xe.inner.position.x=xe.baseX-J*.5;if(_e){let xe=Math.max(0,Math.min(1,(b.snow_load-.35)/2.15));_e.visible=!b.summer_solar&&b.snow_load>.45&&b.assembly_step>=78,a.snow.opacity=.22+.72*xe;let ke=_e.geometry.attributes.position,at=_e.userData.basePositions,xt=Math.min(.45,(b.wind_speed-8)*.018);for(let nt=0;nt<ke.count;nt++){let Qn=at[nt*3+0],ei=at[nt*3+1],yi=at[nt*3+2],On=Math.max(.15,(ei-10.81)/3.52),Nr=1+xt*(-Qn/8.2),qi=xe*.42*On*Math.max(.4,Nr);ke.setXYZ(nt,Qn,ei+qi,yi)}ke.needsUpdate=!0}let W=b.overlay==="fea",pe=.82+b.snow_load/2.5*.48,ce=W?q.arch_deflection_mm/1e3*24:q.arch_deflection_mm/1e3*2.5,Re=b.wind_speed/25*.45;for(let xe of j){xe.mesh.scale.set(1,pe,1);let ke=-ce*Math.sin(xe.theta),at=-ce*Re*Math.sin(2*xe.theta);if(xe.mesh.position.set(xe.baseX+at,xe.baseY+ke,xe.baseZ),W){let xt=.55+.45*Math.abs(Math.sin(2*xe.theta))+.25*Re*Math.cos(xe.theta),nt=q.arch_von_mises_mpa*Math.min(1.1,xt),Qn=Math.max(.08,Math.min(1,nt/260)),[ei,yi,On]=Lr(Qn);xe.mat.color.setRGB(ei/255,yi/255,On/255),xe.mat.emissive.setRGB(ei/255*.45,yi/255*.45,On/255*.45),xe.mat.emissiveIntensity=.85}else xe.mat.color.setHex(2896950),xe.mat.emissive.setHex(0),xe.mat.emissiveIntensity=0}let D=b.overlay==="condensation"||q.condensation_alarm,ee=xe=>{for(let ke of xe){if(!D){ke.mat.opacity=0,ke.mesh.visible=!1;continue}ke.mesh.visible=!0;let xt=Rc(b,ke.y,ke.z,ke.edge,F)-q.T_dp;if(xt<0){let nt=Math.min(1,Math.abs(xt)/6);ke.mat.color.setRGB(.94,.22-.1*nt,.24-.08*nt),ke.mat.opacity=b.overlay==="condensation"?.54+.16*nt:.38+.18*nt}else if(xt<1.8)ke.mat.color.setHex(16096779),ke.mat.opacity=b.overlay==="condensation"?.42:.16;else{let nt=Math.min(1,(xt-1.8)/5);ke.mat.color.setRGB(.06,.72+.15*nt,.6-.1*nt),ke.mat.opacity=b.overlay==="condensation"?.36:0}}};ee(Q),ee(Y);let fe=b.V_jet>.15;a.diffuserGlow.emissive.setHex(fe?16749128:3718648),a.diffuserGlow.emissiveIntensity=fe?.55+Math.min(1.1,b.V_jet*.32):.12;let ye=b.overlay==="airflow"||b.avatar||b.overlay==="condensation"&&fe;de.visible=ye&&b.streamlines,E.visible=b.overlay==="airflow",E.visible&&$(b,q,F);let ue=fe?16751946:3718648;for(let xe of Ce)xe.mat.color.setHex(ue),xe.mat.opacity=fe?.56:.32;for(let xe of De)xe.mat.color.setHex(fe?16765058:6333946);let oe=b.overlay==="bridge";he.plane.visible=oe,he.leader.visible=oe,oe&&Xu(he.canvas,he.texture,b,q,F);let Ae=Math.max(.14,1-.82*Math.sin(B));b.summer_solar?(l.color.setHex(16773572),l.intensity=3.1*(.45+.55*Ae),l.position.set(17,25,6),le.color.setHex(16769154),le.opacity=.16*Ae):(l.color.setHex(16770754),l.intensity=2.15*(.65+.35*Ae),l.position.set(22,18.5,9.5),le.color.setHex(16768926),le.opacity=.075*Ae),A.uSunIntensity.value=b.summer_solar?1.35*Ae:.95,A.uTempNorm.value=(b.T_water-26)/5,M.opacity=Math.min(.45,Math.max(.05,(q.evap_kg_h-18)/140)),z.visible=b.avatar||b.overlay==="fea",z.visible&&K(b,q,F),me.visible=b.collision_proxy;let Ge=b.explode/100;for(let xe of Xi){let ke=_[xe.id],at=b.assembly_step>=xe.stepMin;ke.visible=at;let xt=at?Math.max(0,(1-Math.min(1,(b.assembly_step-xe.stepMin)/12))*2.4):0;ke.position.copy(ke.userData.explodeDir).multiplyScalar(Ge),ke.position.y+=xt}let tt=b.mode==="section";if(i.localClippingEnabled=tt,ae.visible=tt,tt){let xe=b.section_pos;if(b.section_axis==="x"){let ke=-8.2+xe*16.8;n.set(new C(-1,0,0),ke),ae.rotation.set(0,et/2,0),ae.position.set(ke,6.5,0)}else if(b.section_axis==="y"){let ke=-2.2+xe*16.8;n.set(new C(0,-1,0),ke),ae.rotation.set(et/2,0,0),ae.position.set(0,ke,0)}else{let ke=-15.2+xe*30.8;n.set(new C(0,0,-1),ke),ae.rotation.set(0,0,0),ae.position.set(0,6.5,ke)}}else n.set(new C(-1,0,0),100);Ue(b.selected_part)}let x=new C,O=new C,ne=new C(0,1,0);function ge(b,q,F,B){A.uTime.value=q;let V=L.geometry.attributes.position;for(let N=0;N<w;N++){let J=V.getY(N)+b*(.22+B.evap_kg_h/180);J>2.3&&(J=.04),V.setY(N,J)}if(V.needsUpdate=!0,de.visible){let N=F.V_jet>.15?1:-.35,J=F.V_jet>.15?Math.max(.45,F.V_jet/2.2):.4;for(let W of De)W.t=(W.t+b*W.speed*J*N+1)%1,W.curve.getPointAt(W.t,x),W.curve.getTangentAt(W.t,O),N<0&&O.negate(),W.mesh.position.copy(x),W.mesh.quaternion.setFromUnitVectors(ne,O.normalize())}Be&&B.probe_margin<0&&(Be.emissiveIntensity=1.6+1.4*Math.abs(Math.sin(q*5)))}return{scene:e,root:t,partGroups:_,draggableMeshes:Se,probeGroup:Xe,thermalBridgeNodes:he,syncFromState:R,tick:ge}}var Dt={main:{label:"\u6CF3\u5385\u4E3B\u89C6\u89D2",pos:[-4.4,3.6,13.8],target:[1.6,4.4,-1.5]},curtain:{label:"\u4E1C\u4FA7\u5E55\u5899\u5168\u666F",pos:[-3.8,5.2,8.8],target:[7.6,5.6,-1]},bridge:{label:"\u5E55\u5899\u65AD\u6865\u8282\u70B9",pos:[3.2,4.85,3.6],target:[7.55,4.62,0]},diffuser:{label:"\u5730\u69FD\u70ED\u98CE\u53E3",pos:[1.8,2.3,6.2],target:[7.5,2.6,-1.5]},vault:{label:"\u5C4B\u76D6\u94A2\u62F1\u9876",pos:[-5.2,7.6,12.2],target:[.8,11.4,-2]},exterior_fea:{label:"\u94A2\u62F1 FEA \u9E1F\u77B0",pos:[14.5,16.2,17.5],target:[0,9.6,0]}};function Xa(i,e=null){let t=i.match(/[-+]?\d+(?:\.\d+)?/);return t?parseFloat(t[0]):e}function Yu(i){function e(n={}){if(!n||typeof n!="object")return i.getLiveState();let s={},r=["T_out","T_in","RH_in","T_water","U_glass","V_jet","T_sup","snow_load","wind_speed","louver_angle","skylight_open","probe_height","probe_z","explode","section_pos","assembly_step"];for(let a of r)typeof n[a]=="number"&&Number.isFinite(n[a])&&(s[a]=n[a]);let o=["summer_solar","thermal_break","avatar","streamlines","collision_proxy","sim_playing"];for(let a of o)typeof n[a]=="boolean"&&(s[a]=n[a]);return typeof n.overlay=="string"&&(s.overlay=n.overlay),typeof n.section_axis=="string"&&["x","y","z"].includes(n.section_axis.toLowerCase())&&(s.section_axis=n.section_axis.toLowerCase()),"selected_part"in n&&(s.selected_part=n.selected_part),typeof n.mode=="string"&&i.setMode(n.mode,{silent:!0}),i.applyPatch(s),n.camera&&Dt[n.camera]?i.flyTo(Dt[n.camera]):Array.isArray(n.cameraPos)&&Array.isArray(n.cameraTarget)&&i.flyTo({pos:n.cameraPos,target:n.cameraTarget}),n.toast&&i.showToast(n.toast,n.toastTone||"info"),i.getLiveState()}function t(n){let s=String(n||"").trim();if(!s)return i.getLiveState();let r=s.toLowerCase();if(/断桥|pa66|冷桥|立柱.*剖|剖.*立柱|二维温度梯度|温度梯度/.test(s)||r.includes("thermal")&&r.includes("bridge")){i.setMode("section",{silent:!0}),i.applyPatch({T_out:-10,RH_in:60,U_glass:.85,V_jet:2.4,T_sup:38,summer_solar:!1,thermal_break:!/取消断桥|无断桥|移除断桥/.test(s),section_axis:"x",section_pos:.968,overlay:"bridge",explode:0,selected_part:"curtain"}),i.flyTo(Dt.bridge);let o=i.getPhysics();return i.showToast(`\u5DF2\u6CBF X=8.06m \u5256\u5207\u4E1C\u7ACB\u9762\u65AD\u6865\u7ACB\u67F1 \xB7 34 mm PA66-GF25 \u65AD\u6865\u9694\u70ED\u540E\u5185\u8868 ${o.bridge_T_in_al.toFixed(1)}\xB0C > \u9732\u70B9 ${o.T_dp.toFixed(1)}\xB0C`,"ok"),i.getLiveState()}if(/结露.*告警|红灯告警|关闭.*风口|关.*除湿|停.*热风|关闭.*射流/.test(s)||/严寒|冬季/.test(s)&&/关闭|结露|告警/.test(s)){let o=s.match(/-\s*\d+(?:\.\d+)?/),a=o?parseFloat(o[0].replace(/\s+/g,"")):-10;i.setMode("orbit",{silent:!0}),i.applyPatch({T_out:Math.max(-20,Math.min(10,a)),RH_in:60,U_glass:2.65,V_jet:0,T_sup:26,summer_solar:!1,thermal_break:!1,overlay:"condensation",explode:0,probe_height:8.4,probe_z:2.5}),i.flyTo(Dt.curtain);let c=i.getPhysics();return i.showToast(`\u7ED3\u9732\u7EA2\u706F\u544A\u8B66! \u5BA4\u5916 ${i.state.T_out.toFixed(0)}\xB0C \u4E14\u5730\u69FD\u98CE\u53E3\u5173\u95ED \u2192 \u73BB\u7483\u6700\u4F4E\u6E29 ${c.T_si_min.toFixed(2)}\xB0C < \u9732\u70B9 ${c.T_dp.toFixed(2)}\xB0C (\u98CE\u9669\u9762\u79EF ${c.riskAreaPct.toFixed(0)}%)`,"danger"),i.getLiveState()}if(/贴附热风|热风射流|开启.*热风|安全余量云图|防结露|coanda|coandă/.test(r)||/38\s*度|38\s*°c/.test(r)&&/射流|热风|幕墙/.test(s)){let o=s.match(/(\d{2}(?:\.\d+)?)\s*(?:度|°c|c)/i),a=o?Math.max(30,Math.min(45,parseFloat(o[1]))):38;i.setMode("orbit",{silent:!0}),i.applyPatch({T_out:-10,RH_in:60,U_glass:.85,V_jet:2.4,T_sup:a,summer_solar:!1,thermal_break:!0,overlay:"condensation",streamlines:!0,explode:0,probe_height:6.2,probe_z:0}),i.flyTo(Dt.curtain);let c=i.getPhysics();return i.showToast(`\u5DF2\u5F00\u542F ${a.toFixed(0)}\xB0C Coand\u0103 \u8D34\u9644\u70ED\u98CE (${i.state.V_jet.toFixed(1)} m/s) \xB7 \u6700\u4F4E\u6E29 ${c.T_si_min.toFixed(2)}\xB0C (\u9732\u70B9\u5B89\u5168\u4F59\u91CF +${c.cond_margin.toFixed(2)}\xB0C\uFF0C\u544A\u8B66\u89E3\u9664)`,"ok"),i.getLiveState()}if(/夏季|午后|强日照|遮阳百叶|太阳得热|拉合.*百叶|闭合.*百叶/.test(s)){let o=s.match(/(\d{1,2})\s*(?:度|°)/),a=o?Math.max(0,Math.min(85,parseFloat(o[1]))):85;i.setMode("orbit",{silent:!0}),i.applyPatch({T_out:35,RH_in:60,U_glass:.85,V_jet:1.6,T_sup:24,snow_load:0,summer_solar:!0,louver_angle:a,skylight_open:45,overlay:"none",explode:0,selected_part:"louvers"}),i.flyTo(Dt.vault);let c=i.getPhysics();return i.showToast(`\u590F\u5B63\u5348\u540E\u5F3A\u65E5\u7167 \xB7 \u906E\u9633\u767E\u53F6\u5408\u62E2\u81F3 ${a.toFixed(0)}\xB0 \u2192 \u592A\u9633\u5F97\u70ED ${c.Q_solar_unshaded.toFixed(1)} kW \u964D\u81F3 ${c.Q_solar_net.toFixed(1)} kW (\u964D\u5E45 -${c.solar_drop_pct.toFixed(2)}%)`,"ok"),i.getLiveState()}if(/大雪|雪荷载|横风|钢拱挠度|von\s*mises|屈曲|应力云图|fea/i.test(s)){let o=s.match(/(\d+(?:\.\d+)?)\s*(?:kn|kpa)/i),a=s.match(/(\d+(?:\.\d+)?)\s*(?:m\/s|米\/秒)/i),c=o?Math.max(.5,Math.min(2.5,parseFloat(o[1]))):1.5,l=a?Math.max(0,Math.min(35,parseFloat(a[1]))):25;i.setMode("orbit",{silent:!0}),i.applyPatch({T_out:-10,RH_in:60,U_glass:.85,V_jet:2.4,T_sup:38,louver_angle:18,skylight_open:0,snow_load:c,wind_speed:l,summer_solar:!1,overlay:"fea",avatar:!0,explode:0,selected_part:"arches"}),i.flyTo(Dt.exterior_fea);let h=i.getPhysics();return i.showToast(`CalculiX Q355D \u94A2\u62F1 FEA: \u96EA\u8F7D ${c.toFixed(2)} kN/m\xB2 + \u6A2A\u98CE ${l.toFixed(0)} m/s \u2192 \u6320\u5EA6 ${h.arch_deflection_mm.toFixed(2)} mm (L/${Math.round(h.deflection_ratio)}) \xB7 VM ${h.arch_von_mises_mpa.toFixed(2)} MPa (SF ${h.arch_sf_yield.toFixed(2)}) \xB7 BLF_IP ${h.buckling_sf_ip.toFixed(2)}`,h.structural_alarm?"danger":"ok"),i.getLiveState()}if(/恢复默认|重置|复位|reset/i.test(s))return i.setMode("orbit",{silent:!0}),i.applyPatch({...an}),i.flyTo(Dt.main),i.showToast("\u5DF2\u6062\u590D Solarium \u51AC\u5B63\u6807\u51C6\u5DE5\u51B5\u4E0E\u9ED8\u8BA4\u89C6\u89D2","info"),i.getLiveState();if(/爆炸|拆解|explode/i.test(s)){let o=Xa(s,55),a=Math.max(0,Math.min(100,o));return i.setMode("explode",{silent:!0}),i.applyPatch({explode:a}),i.showToast(`\u5DF2\u5207\u6362\u7206\u70B8\u62C6\u89E3\u6A21\u5F0F (${a.toFixed(0)}%)`,"info"),i.getLiveState()}if(/剖切|剖视|section/i.test(s)){let o=/y/i.test(s)?"y":/z/i.test(s)?"z":"x";return i.setMode("section",{silent:!0}),i.applyPatch({section_axis:o,section_pos:.5}),i.showToast(`\u5DF2\u5F00\u542F\u5B9E\u65F6\u5256\u5207 (${o.toUpperCase()} \u8F74\u4E2D\u5256\u9762)`,"info"),i.getLiveState()}if(/骨架|弯矩|avatar|流线/i.test(s)){let o=!i.state.avatar;return i.applyPatch({avatar:o,streamlines:!0}),i.showToast(o?"\u5DF2\u663E\u793A\u7ED3\u6784\u9AA8\u67B6\u3001\u62F1\u808B\u5F2F\u77E9\u56FE\u4E0E\u5BA4\u5185\u70ED\u6E7F\u5BF9\u6D41\u6D41\u7EBF":"\u5DF2\u9690\u85CF\u9AA8\u67B6\u4E0E\u5F2F\u77E9\u53E0\u52A0","info"),i.getLiveState()}if(/气流|温湿度切片|切片|流场/.test(s))return i.applyPatch({overlay:"airflow",streamlines:!0}),i.flyTo(Dt.main),i.showToast("\u5DF2\u663E\u793A\u8D34\u9644\u70ED\u98CE\u6D41\u7EBF\u4E0E\u5BA4\u5185\u6E29\u6E7F\u5EA6\u7EB5\u5256\u5207\u7247","info"),i.getLiveState();if(/天窗/.test(s)){let o=/关|闭/.test(s)?0:Xa(s,75);return i.applyPatch({skylight_open:Math.max(0,Math.min(100,o))}),i.flyTo(Dt.vault),i.showToast(`\u5DF2\u8C03\u8282\u5C4B\u810A\u6392\u6E7F\u5929\u7A97\u5F00\u5EA6\u81F3 ${i.state.skylight_open.toFixed(0)}%`,"info"),i.getLiveState()}if(/百叶/.test(s)){let o=/开|展开/.test(s)?5:Xa(s,72);return i.applyPatch({louver_angle:Math.max(0,Math.min(85,o))}),i.flyTo(Dt.vault),i.showToast(`\u5DF2\u8C03\u8282\u9876\u90E8\u7535\u52A8\u906E\u9633\u767E\u53F6\u503E\u89D2\u81F3 ${i.state.louver_angle.toFixed(0)}\xB0`,"info"),i.getLiveState()}if(/探针/.test(s)){let o=Xa(s,11.2);i.applyPatch({probe_height:Math.max(1.5,Math.min(14.2,o)),selected_part:"probe"});let a=i.getPhysics();return i.showToast(`\u9732\u70B9\u63A2\u9488\u79FB\u81F3 y=${i.state.probe_height.toFixed(1)}m \xB7 T_si=${a.T_probe.toFixed(1)}\xB0C (\u0394T ${a.probe_margin>=0?"+":""}${a.probe_margin.toFixed(1)}\xB0C)`,"info"),i.getLiveState()}return i.showToast(`\u5DF2\u89E3\u6790\u6307\u4EE4\u300C${s.slice(0,26)}\u300D\xB7 \u53EF\u8BD5\u8BD5\u300C\u51AC\u5B63\u7ED3\u9732\u544A\u8B66\u300D\u300C38\xB0C \u70ED\u98CE\u5C04\u6D41\u300D\u300C\u5927\u96EA\u6A2A\u98CE FEA\u300D\u300C\u65AD\u6865\u7ACB\u67F1\u5256\u5207\u300D`,"info"),i.getLiveState()}return{execNaturalLanguage:t,applyControlSignal:e}}function x0(i){if(i.size&&typeof i.size=="string")return i.size;if(i.size_human)return i.size_human;let e=i.size_bytes??i.bytes;return typeof e=="number"&&e>0?e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:e>=1024?`${(e/1024).toFixed(1)} KB`:`${e} B`:"\u2014"}function v0(i){let e=i?.downloads||i?.files||i?.artifacts;return!Array.isArray(e)||e.length===0?Pc:e.map(t=>{let n=t.url||t.href||t.path||"#",s=n.startsWith("./")||n.startsWith("../")||n.startsWith("http")?n:`./${n.replace(/^\/+/,"")}`,r=(t.format||t.ext||t.type||s.split(".").pop()||"FILE").toUpperCase();return{title:t.title||t.name||t.label||s.split("/").pop(),format:r,badge:t.badge||t.category||r.slice(0,4),size:x0(t),url:s}})}function y0(i,e,t){let n=null;return Array.isArray(i)?n=i:Array.isArray(i?.items)&&i.items.length?n=i.items:Array.isArray(i?.subassemblies)&&i.subassemblies.length?n=i.subassemblies.flatMap(s=>Array.isArray(s.items)?s.items:[]):Array.isArray(t?.parts)&&t.parts.length?n=t.parts:Array.isArray(i?.parts)?n=i.parts:Array.isArray(i?.bom)?n=i.bom:Array.isArray(e?.bom)?n=e.bom:Array.isArray(e?.parts)&&(n=e.parts),!n||n.length===0?Cc:n.map((s,r)=>({id:s.bom_id||s.id||s.part_no||s.code||`SOL-${String(r+1).padStart(2,"0")}`,name:s.name||s.part_name||s.title||"\u5EFA\u7B51\u6784\u4EF6",material:s.material||s.mat||"Q355D / 6063-T6",qty:Number(s.qty??s.quantity??1),mass_kg:Number(s.total_mass_kg??s.mass_kg??(s.unit_mass_kg?s.unit_mass_kg*(s.qty||1):s.mass_g?s.mass_g/1e3:0)),process:s.process||s.mfg_process||s.category||"\u7CBE\u5BC6\u5EFA\u7B51\u52A0\u5DE5"}))}function $u(i){let{state:e,getPhysics:t,applyPatch:n,setMode:s,flyTo:r,nlEngine:o}=i,a=0,c=Cc,l=Pc,h=null,u=72,p=64,m="",_=null,v=!1,f=document.getElementById("kpi-cond"),d=document.getElementById("kpi-cond-pill"),A=document.getElementById("kpi-evap"),y=document.getElementById("kpi-sf"),g=document.getElementById("kpi-sf-pill"),P=document.getElementById("ce-drawer"),w=document.getElementById("ce-drawer-body"),I=document.getElementById("btn-drawer"),U=document.getElementById("btn-reset"),S=Array.from(document.querySelectorAll(".ce-mode-btn")),M=Array.from(document.querySelectorAll(".ce-tab")),L=document.getElementById("mode-extra"),k=document.getElementById("nl-toast"),j=document.getElementById("nl-toast-text"),te=document.getElementById("nl-toast-close"),re=document.getElementById("nl-form"),Q=document.getElementById("nl-input"),he=document.getElementById("alarm-hud"),Y=document.getElementById("legend-hud"),_e=window.innerWidth>820;function be(){_e?(P.classList.remove("collapsed"),document.documentElement.style.setProperty("--ce-drawer-offset",window.innerWidth>820?"176px":"0px"),I.setAttribute("aria-expanded","true")):(P.classList.add("collapsed"),document.documentElement.style.setProperty("--ce-drawer-offset","0px"),I.setAttribute("aria-expanded","false"))}be(),window.addEventListener("resize",()=>{window.innerWidth<=820&&_e?document.documentElement.style.setProperty("--ce-drawer-offset","0px"):be()}),I.addEventListener("click",()=>{_e=!_e,be()}),U.addEventListener("click",()=>{o.execNaturalLanguage("\u6062\u590D\u9ED8\u8BA4")}),S.forEach(X=>{X.addEventListener("click",()=>{let Te=X.dataset.mode;Te==="avatar"?(n({avatar:!e.avatar}),Se(e.avatar?"\u9AA8\u67B6 Avatar \u5DF2\u5F00\u542F\uFF1A\u663E\u793A\u94A2\u62F1\u5F2F\u77E9\u56FE\u4E0E\u70ED\u6E7F\u5BF9\u6D41\u6D41\u7EBF":"\u9AA8\u67B6 Avatar \u5DF2\u5173\u95ED","info")):s(Te)})}),M.forEach(X=>{X.addEventListener("click",()=>{a=Number(X.dataset.tab||0),M.forEach(Te=>{let E=Number(Te.dataset.tab)===a;Te.classList.toggle("active",E),Te.setAttribute("aria-selected",E?"true":"false")}),de()})}),re.addEventListener("submit",X=>{X.preventDefault();let Te=Q.value.trim();Te&&(o.execNaturalLanguage(Te),Q.value="")}),document.querySelectorAll(".ce-nl-pill").forEach(X=>{X.addEventListener("click",()=>{let Te=X.dataset.nl||X.textContent;o.execNaturalLanguage(Te)})}),te.addEventListener("click",()=>{k.classList.remove("show")});function Se(X,Te="info"){j.textContent=X,k.dataset.tone=Te,k.classList.add("show"),_&&clearTimeout(_),_=setTimeout(()=>{k.classList.remove("show")},6500)}function Ne(){if(e.mode==="explode"){L.className="ce-mode-extra show",L.innerHTML=`
        <span class="ce-inline-label">\u7206\u70B8\u62C6\u89E3\u8FDB\u5EA6</span>
        <input id="inline-explode" type="range" min="0" max="100" step="1" value="${Math.round(e.explode)}" />
        <span class="ce-num ce-inline-val">${Math.round(e.explode)}%</span>
      `;let X=L.querySelector("#inline-explode");X.addEventListener("input",()=>n({explode:Number(X.value)}))}else if(e.mode==="section"){L.className="ce-mode-extra show",L.innerHTML=`
        <div class="ce-axis-group">
          <button type="button" class="ce-mini-btn ${e.section_axis==="x"?"active":""}" data-axis="x">X</button>
          <button type="button" class="ce-mini-btn ${e.section_axis==="y"?"active":""}" data-axis="y">Y</button>
          <button type="button" class="ce-mini-btn ${e.section_axis==="z"?"active":""}" data-axis="z">Z</button>
        </div>
        <input id="inline-sec" type="range" min="0" max="100" step="0.5" value="${(e.section_pos*100).toFixed(1)}" />
        <span class="ce-num ce-inline-val">${(e.section_pos*100).toFixed(0)}%</span>
      `,L.querySelectorAll("[data-axis]").forEach(Te=>{Te.addEventListener("click",()=>n({section_axis:Te.dataset.axis}))});let X=L.querySelector("#inline-sec");X.addEventListener("input",()=>n({section_pos:Number(X.value)/100}))}else e.mode==="drag"?(L.className="ce-mode-extra show",L.innerHTML='<span class="ce-inline-hint">\u96F6\u4EF6\u62D6\u62FD\u5DF2\u6FC0\u6D3B\uFF1A\u76F4\u63A5\u62D6\u79FB 3D \u4E2D\u7684<strong>\u906E\u9633\u767E\u53F6</strong>\u3001<strong>\u5C4B\u810A\u5929\u7A97</strong>\u6216<strong>\u53D1\u5149\u9732\u70B9\u63A2\u9488</strong></span>'):e.mode==="6dof"?(L.className="ce-mode-extra show",L.innerHTML='<span class="ce-inline-hint">\u6574\u673A 6-DoF \u6F2B\u6E38\uFF1A\u5DE6\u952E\u73AF\u89C6 / \u53F3\u952E\u5E73\u79FB / <span class="ce-num">WASD + Q/E</span> \u7A7F\u884C\u5927\u5385</span>'):(L.className="ce-mode-extra",L.innerHTML="")}function Xe(X){X.condensation_alarm?(he.className="ce-alarm-hud show danger",he.innerHTML=`<span class="ce-dot-pulse"></span><strong>\u7ED3\u9732\u7EA2\u706F\u544A\u8B66</strong> \xB7 \u73BB\u7483\u6700\u4F4E\u6E29 <span class="ce-num">${X.T_si_min.toFixed(1)}\xB0C</span> &lt; \u9732\u70B9 <span class="ce-num">${X.T_dp.toFixed(1)}\xB0C</span> (\u98CE\u9669\u9762\u79EF <span class="ce-num">${X.riskAreaPct.toFixed(0)}%</span>)`):X.structural_alarm?(he.className="ce-alarm-hud show danger",he.innerHTML=`<span class="ce-dot-pulse"></span><strong>\u94A2\u62F1\u5C48\u66F2\u9884\u8B66</strong> \xB7 BLF <span class="ce-num">${X.buckling_sf.toFixed(2)}</span> &lt; 2.50 \xB7 \u6320\u5EA6 <span class="ce-num">${X.arch_deflection_mm.toFixed(1)} mm</span>`):(he.className="ce-alarm-hud",he.innerHTML=""),e.overlay==="condensation"?(Y.className="ce-legend show",Y.innerHTML=`
        <div class="ce-legend-title">\u73BB\u7483\u7ED3\u9732\u5B89\u5168\u4F59\u91CF \u0394T = T_si \u2212 T_dp (${X.T_dp.toFixed(1)}\xB0C)</div>
        <div class="ce-grad-bar cond"></div>
        <div class="ce-legend-ticks ce-num"><span>&lt;0\xB0C \u7ED3\u9732</span><span>+1.8\xB0C \u8B66\u6212</span><span>\u2265+4\xB0C \u5B89\u5168</span></div>
      `):e.overlay==="fea"?(Y.className="ce-legend show",Y.innerHTML=`
        <div class="ce-legend-title">\u94A2\u62F1 Von Mises \u5E94\u529B\u4E91\u56FE (Q355D \u5C48\u670D 355 MPa)</div>
        <div class="ce-grad-bar fea"></div>
        <div class="ce-legend-ticks ce-num"><span>20 MPa</span><span>130 MPa</span><span>260 MPa</span></div>
      `):e.overlay==="airflow"?(Y.className="ce-legend show",Y.innerHTML=`
        <div class="ce-legend-title">Coand\u0103 \u8D34\u9644\u70ED\u98CE\u6D41\u7EBF\u4E0E\u6E29\u6E7F\u5EA6\u573A</div>
        <div class="ce-grad-bar air"></div>
        <div class="ce-legend-ticks ce-num"><span>\u51B7\u533A 18\xB0C</span><span>\u5BA4\u5185 30\xB0C</span><span>\u5C04\u6D41 ${e.T_sup.toFixed(0)}\xB0C</span></div>
      `):e.overlay==="bridge"?(Y.className="ce-legend show",Y.innerHTML=`
        <div class="ce-legend-title">Al 6063-T6 + PA66-GF25 \u65AD\u6865 2D \u6E29\u5EA6\u68AF\u5EA6</div>
        <div class="ce-grad-bar fea"></div>
        <div class="ce-legend-ticks ce-num"><span>\u5BA4\u5916 ${e.T_out.toFixed(0)}\xB0C</span><span>\u9732\u70B9 ${X.T_dp.toFixed(1)}\xB0C</span><span>\u5BA4\u5185 ${e.T_in.toFixed(0)}\xB0C</span></div>
      `):(Y.className="ce-legend",Y.innerHTML="")}function Be(X){let Te=X.cond_margin>=0?"+":"";f.textContent=`${X.T_si_min.toFixed(1)}\xB0C \xB7 ${Te}${X.cond_margin.toFixed(1)}\xB0C`,d.classList.toggle("danger",X.condensation_alarm),d.classList.toggle("ok",!X.condensation_alarm&&X.gates.cond_safe),A.textContent=`${X.evap_kg_h.toFixed(2)} kg/h \xB7 HRU ${X.hru_eff.toFixed(1)}%`,y.textContent=`${X.buckling_sf_ip.toFixed(2)} \xB7 0 \u7A7F\u6A21`,g.classList.toggle("danger",X.structural_alarm),S.forEach(E=>{let $=E.dataset.mode,z=$==="avatar"?e.avatar:e.mode===$;E.classList.toggle("active",z),E.setAttribute("aria-pressed",z?"true":"false")}),Ne(),Xe(X)}function Ve(X,Te){if(!X)return;let E=X.getContext("2d"),$=X.width,z=X.height;E.fillStyle="#091115",E.fillRect(0,0,$,z),E.strokeStyle="rgba(176,212,204,0.08)",E.lineWidth=1;for(let O=0;O<$;O+=20)E.beginPath(),E.moveTo(O,0),E.lineTo(O,z),E.stroke();for(let O=0;O<z;O+=20)E.beginPath(),E.moveTo(0,O),E.lineTo($,O),E.stroke();let Z=(Te*.2).toFixed(1),K=24,me=20,ae=$-48,ve=z-44;E.strokeStyle="#38bdf8",E.lineWidth=2,E.strokeRect(K,me+12,ae*.3,ve-24),E.strokeRect(K+ae*.64,me+12,ae*.36,ve-24),E.strokeStyle="rgba(56,189,248,0.34)",E.lineWidth=1;let we=Te%8*3;for(let O=-ve;O<ae;O+=10)E.beginPath(),E.moveTo(K+Math.max(0,O+we),me+14),E.lineTo(K+Math.min(ae*.3,O+24+we),me+ve-14),E.stroke();E.fillStyle="rgba(15,181,155,0.22)",E.strokeStyle="#0fb59b",E.lineWidth=2.2,E.fillRect(K+ae*.3,me+18,ae*.34,18),E.strokeRect(K+ae*.3,me+18,ae*.34,18),E.fillRect(K+ae*.3,me+ve-36,ae*.34,18),E.strokeRect(K+ae*.3,me+ve-36,ae*.34,18);let Ue=Te%28/28,R=K+ae*.3+Ue*ae*.34,x=Te%2===0?me+27:me+ve-27;E.fillStyle="#f59e0b",E.beginPath(),E.arc(R,x,4.5,0,Math.PI*2),E.fill(),E.fillStyle="#ebf4f1",E.font="bold 10.5px ui-monospace, monospace",E.fillText(`Layer ${Te}/140  Z=${Z} mm  PETG-CF / PA66 1:2`,10,z-8)}function le(X,Te){if(!X)return;let E=X.getContext("2d"),$=X.width,z=X.height;E.fillStyle="#091115",E.fillRect(0,0,$,z);let Z=$*.5,K=z*.52;E.strokeStyle="rgba(176,212,204,0.22)",E.setLineDash([4,3]),E.strokeRect(24,14,$-48,z-36),E.setLineDash([]),E.strokeStyle="#9eb2b8",E.lineWidth=2,E.beginPath(),E.moveTo(Z-88,K+36),E.lineTo(Z+88,K+36),E.lineTo(Z+52,K-10),E.arc(Z,K-10,42,0,Math.PI,!0),E.lineTo(Z-88,K+36),E.stroke(),E.beginPath(),E.arc(Z,K-10,18,0,Math.PI*2),E.stroke();let me=42,ae=Math.max(2,Math.floor(Te/100*me));E.strokeStyle="#0fb59b",E.lineWidth=1.4,E.beginPath();let ve=Z,we=K-10;for(let Ue=0;Ue<=ae;Ue++){let R=Ue/me*Math.PI*6,x=10+Ue/me*38,O=Z+Math.cos(R)*x,ne=K-10+Math.sin(R)*x*.78;Ue===0?E.moveTo(O,ne):E.lineTo(O,ne),ve=O,we=ne}E.stroke(),E.fillStyle="#f59e0b",E.beginPath(),E.arc(ve,we,4,0,Math.PI*2),E.fill(),E.fillStyle="#ebf4f1",E.font="bold 10.5px ui-monospace, monospace",E.fillText(`Duplex 2205 \u8033\u677F CNC \xB7 \u8FDB\u7ED9 ${Te}% \xB7 \xD855 H7 \u9500\u5B54`,10,z-8)}function de(){let X=t();if(a===0){let Te=Xi.map($=>{let z=e.selected_part===$.id?"selected":"";return`<button type="button" class="ce-part-row ${z}" data-part="${$.id}">
          <span>${$.label}</span><span class="ce-part-tag">${z?"\u5DF2\u9009":"\u5B9A\u4F4D"}</span>
        </button>`}).join(""),E=Object.entries(Dt).filter(([$])=>["main","bridge","diffuser","vault"].includes($)).map(([$,z])=>`<button type="button" class="ce-chip-btn" data-cam="${$}">${z.label}</button>`).join("");w.innerHTML=`
        <div class="ce-card">
          <div class="ce-card-title">\u53EF\u52A8\u673A\u6784\u4E0E\u9732\u70B9\u63A2\u9488\u64CD\u63A7</div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u7535\u52A8\u906E\u9633\u767E\u53F6\u5F00\u5408</span><strong class="ce-num" id="v-louver">${e.louver_angle.toFixed(0)}\xB0</strong></div>
            <input id="sl-louver" type="range" min="0" max="85" step="1" value="${e.louver_angle}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5C4B\u810A\u6392\u6E7F\u5929\u7A97\u5F00\u542F</span><strong class="ce-num" id="v-sky">${e.skylight_open.toFixed(0)}%</strong></div>
            <input id="sl-sky" type="range" min="0" max="100" step="1" value="${e.skylight_open}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5E55\u5899\u9732\u70B9\u63A2\u9488\u9AD8\u5EA6</span><strong class="ce-num" id="v-probe">${e.probe_height.toFixed(1)} m</strong></div>
            <input id="sl-probe" type="range" min="1.5" max="14.2" step="0.1" value="${e.probe_height}" />
          </div>
          <div class="ce-probe-box ${X.probe_margin<0?"danger":"ok"}">
            <div><small>\u63A2\u9488\u5185\u8868 T_si</small><strong class="ce-num" id="pr-tsi">${X.T_probe.toFixed(1)}\xB0C</strong></div>
            <div><small>\u5BA4\u5185\u9732\u70B9 T_dp</small><strong class="ce-num" id="pr-tdp">${X.T_dp.toFixed(1)}\xB0C</strong></div>
            <div><small>\u7ED3\u9732\u4F59\u91CF \u0394T</small><strong class="ce-num" id="pr-dt">${X.probe_margin>=0?"+":""}${X.probe_margin.toFixed(1)}\xB0C</strong></div>
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">6-DoF \u5EFA\u7B51\u89C6\u89D2\u9884\u8BBE</div>
          <div class="ce-chip-grid">${E}</div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u9AA8\u67B6\u3001\u6D41\u7EBF\u4E0E\u78B0\u649E\u5305\u7EDC <span class="ce-badge-ok">BVH 0 \u7A7F\u6A21</span></div>
          <div class="ce-toggle-list">
            <label class="ce-toggle"><input id="tg-avatar" type="checkbox" ${e.avatar?"checked":""} /><span>\u7ED3\u6784\u9AA8\u67B6\u4E0E\u94A2\u62F1\u5F2F\u77E9\u56FE M(\u03B8)</span></label>
            <label class="ce-toggle"><input id="tg-stream" type="checkbox" ${e.streamlines?"checked":""} /><span>Coand\u0103 \u8D34\u9644\u70ED\u98CE\u4E0E\u5BF9\u6D41\u6D41\u7EBF</span></label>
            <label class="ce-toggle"><input id="tg-bvh" type="checkbox" ${e.collision_proxy?"checked":""} /><span>\u767E\u53F6 / \u5929\u7A97 / \u63A2\u9488 BVH \u95F4\u9699\u5305\u7EDC</span></label>
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u5EFA\u7B51\u5206\u90E8\u4E0E\u6784\u4EF6\u9009\u4E2D (\u4EC5\u8FB9\u7F18\u9AD8\u4EAE)</div>
          <div class="ce-part-list">${Te}</div>
        </div>
      `,w.querySelector("#sl-louver").addEventListener("input",$=>n({louver_angle:Number($.target.value)})),w.querySelector("#sl-sky").addEventListener("input",$=>n({skylight_open:Number($.target.value)})),w.querySelector("#sl-probe").addEventListener("input",$=>n({probe_height:Number($.target.value),selected_part:"probe"})),w.querySelector("#tg-avatar").addEventListener("change",$=>n({avatar:$.target.checked})),w.querySelector("#tg-stream").addEventListener("change",$=>n({streamlines:$.target.checked})),w.querySelector("#tg-bvh").addEventListener("change",$=>n({collision_proxy:$.target.checked})),w.querySelectorAll("[data-cam]").forEach($=>{$.addEventListener("click",()=>{let z=$.dataset.cam;Dt[z]&&r(Dt[z])})}),w.querySelectorAll("[data-part]").forEach($=>{$.addEventListener("click",()=>{let z=$.dataset.part,Z=e.selected_part===z?null:z;n({selected_part:Z})})})}else if(a===1)w.innerHTML=`
        <div class="ce-card">
          <div class="ce-card-title">\u5EFA\u7B51\u70ED\u6E7F\u4E0E\u7ED3\u6784\u53C2\u6570\u5316\u9A71\u52A8</div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5BA4\u5916\u51AC\u5B63\u6C14\u6E29 <code>T_out</code></span><strong class="ce-num" id="p-tout">${e.T_out.toFixed(1)} \xB0C</strong></div>
            <input id="sl-p-tout" type="range" min="-20" max="10" step="0.5" value="${Math.max(-20,Math.min(10,e.T_out))}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5BA4\u5185\u76F8\u5BF9\u6E7F\u5EA6 <code>RH_in</code></span><strong class="ce-num" id="p-rh">${e.RH_in.toFixed(0)} %</strong></div>
            <input id="sl-p-rh" type="range" min="45" max="75" step="1" value="${e.RH_in}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u6CF3\u6C60\u6052\u6E29\u6C34\u6E29 <code>T_water</code></span><strong class="ce-num" id="p-tw">${e.T_water.toFixed(1)} \xB0C</strong></div>
            <input id="sl-p-tw" type="range" min="26" max="31" step="0.5" value="${e.T_water}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5E55\u5899\u73BB\u7483\u4F20\u70ED <code>U_glass</code></span><strong class="ce-num" id="p-ug">${e.U_glass.toFixed(2)} W/m\xB2K</strong></div>
            <input id="sl-p-ug" type="range" min="0.70" max="2.80" step="0.05" value="${e.U_glass}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5C4B\u76D6\u8BBE\u8BA1\u96EA\u8377\u8F7D <code>snow_load</code></span><strong class="ce-num" id="p-snow">${e.snow_load.toFixed(2)} kN/m\xB2</strong></div>
            <input id="sl-p-snow" type="range" min="0.50" max="2.50" step="0.05" value="${Math.max(.5,e.snow_load)}" />
          </div>
          <button type="button" id="btn-param-reset" class="ce-action-btn">\u4E00\u952E\u6062\u590D\u9ED8\u8BA4\u5C3A\u5BF8\u4E0E\u8FB9\u754C</button>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u5B9E\u65F6\u91CD\u7B97\u5173\u952E\u5DE5\u7A0B\u6307\u6807</div>
          <div class="ce-metric-grid">
            <div class="ce-metric ${X.riskAreaPct>0?"danger":"ok"}">
              <span>\u7ED3\u9732\u98CE\u9669\u9762\u79EF\u6BD4</span>
              <strong class="ce-num" id="pm-risk">${X.riskAreaPct.toFixed(1)} %</strong>
            </div>
            <div class="ce-metric">
              <span>\u6BCF\u5C0F\u65F6\u9664\u6E7F\u8D1F\u8377 (\u5360\u7528)</span>
              <strong class="ce-num" id="pm-evap">${X.evap_kg_h.toFixed(2)} kg/h</strong>
            </div>
            <div class="ce-metric ${X.buckling_sf<2.5?"danger":"ok"}">
              <span>\u94A2\u62F1\u9762\u5185\u5C48\u66F2 BLF</span>
              <strong class="ce-num" id="pm-blf">BLF ${X.buckling_sf_ip.toFixed(2)}</strong>
            </div>
            <div class="ce-metric">
              <span>\u592A\u9633\u5F97\u70ED\u51C0\u8D1F\u8377</span>
              <strong class="ce-num" id="pm-solar">${X.Q_solar_net.toFixed(1)} kW (-${X.solar_drop_pct.toFixed(0)}%)</strong>
            </div>
          </div>
        </div>
      `,w.querySelector("#sl-p-tout").addEventListener("input",Te=>n({T_out:Number(Te.target.value),summer_solar:!1})),w.querySelector("#sl-p-rh").addEventListener("input",Te=>n({RH_in:Number(Te.target.value)})),w.querySelector("#sl-p-tw").addEventListener("input",Te=>n({T_water:Number(Te.target.value)})),w.querySelector("#sl-p-ug").addEventListener("input",Te=>n({U_glass:Number(Te.target.value)})),w.querySelector("#sl-p-snow").addEventListener("input",Te=>n({snow_load:Number(Te.target.value),summer_solar:!1})),w.querySelector("#btn-param-reset").addEventListener("click",()=>{n({T_out:an.T_out,RH_in:an.RH_in,T_water:an.T_water,U_glass:an.U_glass,snow_load:an.snow_load,wind_speed:an.wind_speed,V_jet:an.V_jet,T_sup:an.T_sup,summer_solar:!1,thermal_break:!0}),Se("\u5DF2\u6062\u590D\u9ED8\u8BA4\u53C2\u6570\u5316\u8FB9\u754C\u6761\u4EF6\u4E0E\u51E0\u4F55\u914D\u7F6E","info")});else if(a===2){let E=[{id:"none",label:"\u5173\u95ED\u4E91\u56FE (PBR)"},{id:"condensation",label:"\u73BB\u7483\u7ED3\u9732\u5B89\u5168\u4F59\u91CF"},{id:"airflow",label:"\u8D34\u9644\u70ED\u98CE\u4E0E\u6E29\u6E7F\u5EA6\u5207\u7247"},{id:"fea",label:"\u94A2\u62F1\u6320\u5EA6\u4E0E Von Mises \u5E94\u529B"},{id:"bridge",label:"\u5E55\u5899\u65AD\u6865 2D \u6E29\u5EA6\u68AF\u5EA6"}].map(Z=>`<button type="button" class="ce-ov-btn ${e.overlay===Z.id?"active":""}" data-ov="${Z.id}">${Z.label}</button>`).join(""),$=X.condensation_alarm||X.structural_alarm?`
        <div class="ce-alarm-banner">
          <strong>${X.condensation_alarm?"\u7EA2\u706F\u544A\u8B66\uFF1A\u5E55\u5899\u5185\u8868\u9762\u7ED3\u9732\u98CE\u9669":"\u7EA2\u706F\u544A\u8B66\uFF1A\u94A2\u62F1\u7ED3\u6784\u95E8\u9650\u8D85\u6807"}</strong>
          <div>${X.condensation_alarm?`\u6700\u4F4E\u5185\u8868\u6E29 ${X.T_si_min.toFixed(1)}\xB0C < \u9732\u70B9 ${X.T_dp.toFixed(1)}\xB0C\uFF0C\u8BF7\u5F00\u542F \u22652.4 m/s \u8D34\u9644\u70ED\u98CE\u5C04\u6D41\u6216\u964D\u4F4E U_glass\u3002`:`BLF=${X.buckling_sf.toFixed(2)} \u6216\u6320\u5EA6\u8D85\u9650\uFF0C\u8BF7\u6838\u67E5\u96EA\u8F7D\u4E0E\u6A2A\u98CE\u7EC4\u5408\u3002`}</div>
        </div>
      `:"",z=(Z,K,me,ae)=>`
        <div class="ce-gate-row">
          <span>${Z}</span>
          <span class="ce-num ${ae?"pass":"fail"}">${K} <small>(${me})</small></span>
        </div>
      `;w.innerHTML=`
        ${$}
        <div class="ce-card">
          <div class="ce-card-title">3D \u7269\u7406\u573A\u4E91\u56FE\u53E0\u52A0 <span class="ce-badge-info">${h?"\u5DF2\u52A0\u8F7D sim_bundle":"\u5B9E\u65F6\u89E3\u6790\u6C42\u89E3"}</span></div>
          <div class="ce-ov-grid">${E}</div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u8FB9\u754C\u6761\u4EF6\u4E0E\u77AC\u6001\u4EFF\u771F\u63A7\u5236</div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5BA4\u5916\u6C14\u6E29 <code>T_out</code></span><strong class="ce-num" id="s-tout">${e.T_out.toFixed(1)} \xB0C</strong></div>
            <input id="sl-s-tout" type="range" min="-20" max="10" step="0.5" value="${Math.max(-20,Math.min(10,e.T_out))}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5730\u69FD\u9001\u98CE\u98CE\u901F <code>V_jet</code></span><strong class="ce-num" id="s-vjet">${e.V_jet.toFixed(1)} m/s</strong></div>
            <input id="sl-s-vjet" type="range" min="0" max="4.5" step="0.1" value="${e.V_jet}" />
          </div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span>\u5C4B\u76D6\u96EA\u8377\u8F7D <code>snow_load</code></span><strong class="ce-num" id="s-snow">${e.snow_load.toFixed(2)} kN/m\xB2</strong></div>
            <input id="sl-s-snow" type="range" min="0.5" max="2.5" step="0.05" value="${Math.max(.5,e.snow_load)}" />
          </div>
          <div class="ce-btn-row">
            <button type="button" id="btn-sim-play" class="ce-action-btn">${e.sim_playing?"\u6682\u505C\u6D41\u52A8\u4EFF\u771F":"\u7EE7\u7EED\u6D41\u52A8\u4EFF\u771F"}</button>
            <button type="button" id="btn-tb-toggle" class="ce-chip-btn">${e.thermal_break?"34mm PA66 \u65AD\u6865: \u5F00":"34mm PA66 \u65AD\u6865: \u5173"}</button>
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u5178\u578B\u9A8C\u8BC1\u5DE5\u51B5\u4E00\u952E\u5207\u6362</div>
          <div class="ce-chip-grid">
            <button type="button" class="ce-chip-btn" data-sc="\u5207\u6362\u5230\u51AC\u5B63\u5BA4\u5916 -10 \u5EA6\u4E25\u5BD2\u5DE5\u51B5\u5173\u95ED\u5730\u69FD\u9664\u6E7F\u98CE\u53E3\u89E6\u53D1\u73BB\u7483\u5185\u8868\u9762\u5927\u9762\u79EF\u7ED3\u9732\u7EA2\u706F\u544A\u8B66">\u51AC\u5B63\u7ED3\u9732\u544A\u8B66</button>
            <button type="button" class="ce-chip-btn" data-sc="\u5F00\u542F 38 \u5EA6\u6CBF\u73BB\u7483\u5E55\u5899\u8D34\u9644\u70ED\u98CE\u5C04\u6D41\u5E76\u663E\u793A\u5185\u8868\u9762\u6E29\u5EA6\u9AD8\u4E8E 20.5 \u5EA6\u9732\u70B9\u5B89\u5168\u4F59\u91CF\u4E91\u56FE">38\xB0C \u70ED\u98CE\u9632\u7ED3\u9732</button>
            <button type="button" class="ce-chip-btn" data-sc="\u6A21\u62DF\u590F\u5B63\u5348\u540E\u5F3A\u65E5\u7167\u62C9\u5408\u9876\u90E8\u7535\u52A8\u906E\u9633\u767E\u53F6\u5BF9\u6BD4\u592A\u9633\u5F97\u70ED\u964D\u5E45">\u590F\u5B63\u767E\u53F6\u906E\u9633</button>
            <button type="button" class="ce-chip-btn" data-sc="\u65BD\u52A0 1.5 kN/m^2 \u5927\u96EA\u8377\u8F7D\u53E0\u52A0 25 m/s \u6A2A\u98CE\u67E5\u770B\u5F27\u5F62\u94A2\u62F1\u6320\u5EA6\u4E0E Von Mises \u5E94\u529B\u4E91\u56FE">\u5927\u96EA\u6A2A\u98CE FEA</button>
            <button type="button" class="ce-chip-btn" data-sc="\u5256\u5F00\u94DD\u5408\u91D1\u5E55\u5899\u7ACB\u67F1\u5C55\u793A PA66 \u65AD\u6865\u9694\u70ED\u6761\u6291\u5236\u51B7\u6865\u7ED3\u9732\u7684\u4E8C\u7EF4\u6E29\u5EA6\u68AF\u5EA6">\u65AD\u6865\u7ACB\u67F1\u5256\u5207</button>
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u591A\u7269\u7406\u573A\u5DE5\u7A0B\u95E8\u9650\u5B9E\u65F6\u6838\u9A8C</div>
          <div class="ce-gate-list">
            ${z("\u6700\u4F4E\u5185\u8868\u6E29 vs \u9732\u70B9 (34mm PA66)",`${X.T_si_min.toFixed(2)} / ${X.T_dp.toFixed(2)}\xB0C`,"\u0394T\u22650",X.gates.cond)}
            ${z("\u6C34\u9762 1.5m \u4EBA\u5458\u98CE\u901F (P95)",`${X.v_pool_1p5m.toFixed(3)} m/s`,"\u22640.15",X.gates.vpool)}
            ${z("\u5E55\u5899\u8D34\u9644\u5C04\u6D41\u5747\u901F",`${X.v_wall_attached.toFixed(3)} m/s`,"\u22650.80",X.gates.vwall)}
            ${z("\u53CC\u7EA7 HRU \u5E74\u56DE\u6536 / \u8F83 v1 \u8282\u80FD",`${X.hru_eff.toFixed(2)}% \xB7 -${X.hru_saving_vs_v1_pct.toFixed(1)}%`,"\u226555%",X.gates.hru)}
            ${z("\u94A2\u62F1 SLS \u6320\u5EA6 ("+X.load_case_label+")",`${X.arch_deflection_mm.toFixed(2)} mm (L/${Math.round(X.deflection_ratio)})`,"\u2264L/300",X.gates.defl)}
            ${z("Q355D ULS \u5E94\u529B / \u5C48\u670D SF",`${X.arch_von_mises_mpa.toFixed(2)} MPa \xB7 SF ${X.arch_sf_yield.toFixed(2)}`,"\u22651.50",X.gates.stress)}
            ${z("\u5C48\u66F2 BLF (\u9762\u5185 / \u9762\u5916 / \u65E0\u6491)",`${X.buckling_sf_ip.toFixed(2)} / ${X.buckling_sf_oop.toFixed(1)} / ${X.buckling_sf_unbraced.toFixed(2)}`,"\u22652.50",X.gates.blf)}
          </div>
        </div>
      `,w.querySelectorAll("[data-ov]").forEach(Z=>{Z.addEventListener("click",()=>{let K=Z.dataset.ov;K==="bridge"?o.execNaturalLanguage("\u5256\u5F00\u94DD\u5408\u91D1\u5E55\u5899\u7ACB\u67F1\u5C55\u793A PA66 \u65AD\u6865\u9694\u70ED\u6761\u6291\u5236\u51B7\u6865\u7ED3\u9732\u7684\u4E8C\u7EF4\u6E29\u5EA6\u68AF\u5EA6"):n({overlay:K})})}),w.querySelector("#sl-s-tout").addEventListener("input",Z=>n({T_out:Number(Z.target.value),summer_solar:!1})),w.querySelector("#sl-s-vjet").addEventListener("input",Z=>n({V_jet:Number(Z.target.value)})),w.querySelector("#sl-s-snow").addEventListener("input",Z=>n({snow_load:Number(Z.target.value),summer_solar:!1})),w.querySelector("#btn-sim-play").addEventListener("click",()=>n({sim_playing:!e.sim_playing})),w.querySelector("#btn-tb-toggle").addEventListener("click",()=>n({thermal_break:!e.thermal_break})),w.querySelectorAll("[data-sc]").forEach(Z=>{Z.addEventListener("click",()=>o.execNaturalLanguage(Z.dataset.sc))})}else{let Te=[[0,"\u6C60\u4F53\u57FA\u5751\u4E0E\u6DF7\u51DD\u571F\u6C34\u6C60"],[20,"\u6D1E\u77F3\u7532\u677F\u4E0E Coand\u0103 \u5730\u69FD\u98CE\u53E3"],[32,"\u897F\u4FA7\u53CC\u5C42\u67F1\u5ECA\u4E0E\u5C71\u5899\u95E8\u5ECA"],[55,"7\u6980\u692D\u5706\u94A2\u62F1\u4E0E Duplex 2205 \u94F0\u652F\u5EA7"],[68,"\u4E1C\u7ACB\u9762 6063-T6 / PA66 \u65AD\u6865\u5E55\u5899"],[78,"\u7A79\u9876\u4E09\u73BB Low-E \u5B89\u5168\u91C7\u5149\u73BB\u7483"],[86,"\u9876\u90E8\u7535\u52A8\u767E\u53F6\u3001\u6392\u6E7F\u5929\u7A97\u4E0E\u9732\u70B9\u63A2\u9488"]],E=Te[0][1];for(let[we,Ue]of Te)e.assembly_step>=we&&(E=Ue);let $=m.trim().toLowerCase(),z=c.filter(we=>!$||we.id.toLowerCase().includes($)||we.name.toLowerCase().includes($)||we.material.toLowerCase().includes($)),Z=c.reduce((we,Ue)=>we+(Number(Ue.mass_kg)||0),0),K=z.map(we=>`
        <tr>
          <td class="ce-num">${we.id}</td>
          <td><strong>${we.name}</strong><div class="ce-bom-sub">${we.material}</div></td>
          <td class="ce-num">${we.qty}</td>
          <td class="ce-num">${we.mass_kg?we.mass_kg.toLocaleString():"\u2014"}</td>
        </tr>
      `).join(""),me=l.map(we=>`
        <a class="ce-dl-row" href="${we.url}" ${we.url.endsWith(".html")?"":"download"}>
          <span class="ce-dl-badge">${we.badge}</span>
          <span class="ce-dl-meta"><strong>${we.title}</strong><small>${we.format} \xB7 ${we.size}</small></span>
          <span class="ce-dl-icon">\u2193</span>
        </a>
      `).join("");w.innerHTML=`
        <div class="ce-card">
          <div class="ce-card-title">\u5206\u6B65\u5EFA\u9020\u4E0E\u88C5\u914D\u52A8\u753B</div>
          <div class="ce-slider-row">
            <div class="ce-slider-head"><span id="asm-stage">${E}</span><strong class="ce-num">${Math.round(e.assembly_step)}%</strong></div>
            <input id="sl-asm" type="range" min="0" max="100" step="1" value="${Math.round(e.assembly_step)}" />
          </div>
          <button type="button" id="btn-asm-play" class="ce-action-btn">${v?"\u6682\u505C\u5EFA\u9020\u6F14\u793A":"\u64AD\u653E\u4ECE\u57FA\u7840\u5230\u7A79\u9876\u5206\u6B65\u642D\u5EFA"}</button>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">1:2 \u65AD\u6865\u8282\u70B9 3D \u6253\u5370\u5207\u7247\u5C42\u9884\u89C8</div>
          <canvas id="cv-slice" width="300" height="118" class="ce-mini-canvas"></canvas>
          <div class="ce-slider-row" style="margin-top:6px;">
            <div class="ce-slider-head"><span>\u5207\u7247\u5C42\u8FDB\u5EA6</span><strong class="ce-num" id="v-layer">Layer ${u}/140</strong></div>
            <input id="sl-layer" type="range" min="1" max="140" step="1" value="${u}" />
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">Duplex 2205 \u62F1\u811A\u8033\u677F CNC \u5200\u8DEF</div>
          <canvas id="cv-cnc" width="300" height="118" class="ce-mini-canvas"></canvas>
          <div class="ce-slider-row" style="margin-top:6px;">
            <div class="ce-slider-head"><span>\u4E94\u8F74\u94E3\u524A\u8FDB\u5EA6</span><strong class="ce-num" id="v-cnc">${p}%</strong></div>
            <input id="sl-cnc" type="range" min="5" max="100" step="1" value="${p}" />
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u5DE5\u7A0B BOM \u7269\u6599\u6E05\u5355 <span class="ce-num ce-muted-sm">\u603B\u91CD ${(Z/1e3).toFixed(1)} t</span></div>
          <input id="bom-search" class="ce-search-input" type="search" placeholder="\u7B5B\u9009\u7F16\u53F7\u3001\u6784\u4EF6\u6216\u6750\u6599\u2026" value="${m}" />
          <div class="ce-bom-wrap">
            <table class="ce-bom-table">
              <thead><tr><th>\u7F16\u53F7</th><th>\u6784\u4EF6 / \u6750\u6599</th><th>\u6570</th><th>kg</th></tr></thead>
              <tbody>${K||'<tr><td colspan="4">\u65E0\u5339\u914D\u6784\u4EF6</td></tr>'}</tbody>
            </table>
          </div>
        </div>

        <div class="ce-card">
          <div class="ce-card-title">\u5DE5\u7A0B\u6A21\u578B\u4E0E\u5236\u9020\u6587\u4EF6\u4E0B\u8F7D</div>
          <div class="ce-dl-list">${me}</div>
        </div>
      `;let ae=w.querySelector("#cv-slice"),ve=w.querySelector("#cv-cnc");Ve(ae,u),le(ve,p),w.querySelector("#sl-asm").addEventListener("input",we=>{v=!1,n({assembly_step:Number(we.target.value)})}),w.querySelector("#btn-asm-play").addEventListener("click",()=>{v=!v,v&&e.assembly_step>=99&&n({assembly_step:5}),de()}),w.querySelector("#sl-layer").addEventListener("input",we=>{u=Number(we.target.value),w.querySelector("#v-layer").textContent=`Layer ${u}/140`,Ve(ae,u)}),w.querySelector("#sl-cnc").addEventListener("input",we=>{p=Number(we.target.value),w.querySelector("#v-cnc").textContent=`${p}%`,le(ve,p)}),w.querySelector("#bom-search").addEventListener("input",we=>{m=we.target.value,de();let Ue=w.querySelector("#bom-search");Ue&&(Ue.focus(),Ue.setSelectionRange(m.length,m.length))})}}function Ce(X,Te=!1){Be(X);let E=document.activeElement;if(!(E&&E.tagName==="INPUT"&&w.contains(E))||Te)de();else{let z=(Z,K)=>{let me=w.querySelector("#"+Z);me&&(me.textContent=K)};z("v-louver",`${e.louver_angle.toFixed(0)}\xB0`),z("v-sky",`${e.skylight_open.toFixed(0)}%`),z("v-probe",`${e.probe_height.toFixed(1)} m`),z("pr-tsi",`${X.T_probe.toFixed(1)}\xB0C`),z("pr-tdp",`${X.T_dp.toFixed(1)}\xB0C`),z("pr-dt",`${X.probe_margin>=0?"+":""}${X.probe_margin.toFixed(1)}\xB0C`),z("p-tout",`${e.T_out.toFixed(1)} \xB0C`),z("p-rh",`${e.RH_in.toFixed(0)} %`),z("p-tw",`${e.T_water.toFixed(1)} \xB0C`),z("p-ug",`${e.U_glass.toFixed(2)} W/m\xB2K`),z("p-snow",`${e.snow_load.toFixed(2)} kN/m\xB2`),z("pm-risk",`${X.riskAreaPct.toFixed(1)} %`),z("pm-evap",`${X.evap_kg_h.toFixed(2)} kg/h`),z("pm-blf",`BLF ${X.buckling_sf_ip.toFixed(2)}`),z("pm-solar",`${X.Q_solar_net.toFixed(1)} kW (-${X.solar_drop_pct.toFixed(0)}%)`),z("s-tout",`${e.T_out.toFixed(1)} \xB0C`),z("s-vjet",`${e.V_jet.toFixed(1)} m/s`),z("s-snow",`${e.snow_load.toFixed(2)} kN/m\xB2`)}}async function De(){let X=async Z=>{try{let K=await fetch(Z,{cache:"no-cache"});return K.ok?await K.json():null}catch{return null}},[Te,E,$,z]=await Promise.all([X("./data/sim_bundle.json"),X("./data/mfg_bundle.json"),X("./data/bom.json"),X("./data/parts.json")]);return Te&&(h=Te),E&&(l=v0(E)),($||E||z)&&(c=y0($,E,z)),de(),{simJson:Te,mfgJson:E,bomJson:$}}function Le(X){if(!v)return;let Te=e.assembly_step+X*16;Te>=100?(v=!1,n({assembly_step:100})):n({assembly_step:Te})}return{syncUI:Ce,renderDrawerTab:de,showToast:Se,hydrateDataBundles:De,tickAssembly:Le,setDrawerOpen(X){_e=!!X,be()}}}var vi=document.getElementById("stage"),Ur=document.getElementById("callout-svg"),M0=document.getElementById("callout-line"),Zu=document.getElementById("callout-dot"),Jn=document.getElementById("callout-label"),Nn=new ka({canvas:vi,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});Nn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Nn.setSize(window.innerWidth,window.innerHeight);Nn.shadowMap.enabled=!0;Nn.shadowMap.type=Go;Nn.toneMapping=jo;Nn.toneMappingExposure=1.12;Nn.outputColorSpace=_t;var jt=new Ut(50,window.innerWidth/window.innerHeight,.15,180);jt.position.set(...Dt.main.pos);var Gt=new Va(jt,vi);Gt.enableDamping=!0;Gt.dampingFactor=.07;Gt.target.set(...Dt.main.target);Gt.minDistance=1.6;Gt.maxDistance=48;Gt.maxPolarAngle=Math.PI*.62;Gt.update();var st={...an},Fs=null,je=Ga(st,null),Ya=!1,mn=qu(Nn),Fn=null;function ju(i,e=.72){Fn={startPos:jt.position.clone(),endPos:new C(...i.pos),startTarget:Gt.target.clone(),endTarget:new C(...i.target),elapsed:0,duration:e}}var Sn=null;function Kn(i={}){Object.assign(st,i),je=Ga(st,Fs),mn.syncFromState(st,je,Fs),Sn&&Sn.syncUI(je)}function Fc(i,e={}){let n=["orbit","6dof","drag","explode","section","avatar"].includes(i)?i:"orbit";if(n==="avatar"){Kn({avatar:!st.avatar});return}let s={mode:n};if(n==="explode"&&st.explode<1&&(s.explode=45),n!=="explode"&&st.explode>0&&!e.keepExplode&&(s.explode=0),Kn(s),Gt.enabled=!0,!e.silent&&Sn){let r={orbit:"\u8F68\u9053\u89C6\u89D2\u6A21\u5F0F","6dof":"\u6574\u673A 6-DoF \u5EFA\u7B51\u6F2B\u6E38\u6A21\u5F0F (WASD+QE / \u9F20\u6807)",drag:"\u96F6\u4EF6\u62D6\u62FD\u6A21\u5F0F\uFF1A\u53EF\u76F4\u63A5\u62D6\u79FB\u906E\u9633\u767E\u53F6\u3001\u5C4B\u810A\u5929\u7A97\u4E0E\u9732\u70B9\u63A2\u9488",explode:"\u7206\u70B8\u62C6\u89E3\u6A21\u5F0F",section:"\u5B9E\u65F6\u5256\u5207\u6A21\u5F0F (\u652F\u6301 X/Y/Z \u8F74)"};Sn.showToast(r[n]||n,"info")}}function Ku(){return{params:{...st},physics:{T_dp:Number(je.T_dp.toFixed(2)),T_si_min:Number(je.T_si_min.toFixed(2)),cond_margin:Number(je.cond_margin.toFixed(2)),risk_area_pct:Number(je.riskAreaPct.toFixed(1)),evap_kg_h:Number(je.evap_kg_h.toFixed(2)),hru_eff_pct:Number(je.hru_eff.toFixed(1)),v_pool_1p5m:Number(je.v_pool_1p5m.toFixed(3)),v_wall_attached:Number(je.v_wall_attached.toFixed(2)),Q_solar_unshaded_kw:Number(je.Q_solar_unshaded.toFixed(1)),Q_solar_net_kw:Number(je.Q_solar_net.toFixed(1)),solar_drop_pct:Number(je.solar_drop_pct.toFixed(1)),arch_deflection_mm:Number(je.arch_deflection_mm.toFixed(2)),arch_von_mises_mpa:Number(je.arch_von_mises_mpa.toFixed(1)),arch_sf_yield:Number(je.arch_sf_yield.toFixed(2)),buckling_sf:Number(je.buckling_sf_ip.toFixed(2)),buckling_sf_ip:Number(je.buckling_sf_ip.toFixed(2)),buckling_sf_oop:Number(je.buckling_sf_oop.toFixed(2)),buckling_sf_unbraced:Number(je.buckling_sf_unbraced.toFixed(2)),load_case:je.load_case_label,bridge_T_in_al:Number(je.bridge_T_in_al.toFixed(1)),T_probe:Number(je.T_probe.toFixed(2)),probe_margin:Number(je.probe_margin.toFixed(2)),condensation_alarm:je.condensation_alarm,structural_alarm:je.structural_alarm,gates:{...je.gates}},camera:{pos:jt.position.toArray().map(i=>Number(i.toFixed(2))),target:Gt.target.toArray().map(i=>Number(i.toFixed(2)))}}}function b0(i){Ya=!!i,document.body.classList.toggle("ce-cover-mode",Ya),Ya&&(Ur.style.opacity="0",Jn.style.display="none")}var Uc=Yu({state:st,getPhysics:()=>je,applyPatch:Kn,setMode:Fc,flyTo:ju,showToast:(i,e)=>Sn&&Sn.showToast(i,e),getLiveState:Ku});Sn=$u({state:st,getPhysics:()=>je,applyPatch:Kn,setMode:Fc,flyTo:ju,nlEngine:Uc});window.CANTUS_ENG={execNaturalLanguage:i=>Uc.execNaturalLanguage(i),applyControlSignal:i=>Uc.applyControlSignal(i),getLiveState:Ku,setMode:i=>Fc(i),hideUIForCover:b0};mn.syncFromState(st,je,Fs);Sn.syncUI(je,!0);Sn.hydrateDataBundles().then(({simJson:i})=>{i&&(Fs=i,je=Ga(st,Fs),mn.syncFromState(st,je,Fs),Sn.syncUI(je,!0))});var $a=new Sr,Za=new Me,ln=null,Fr=null;function Qu(i){let e=vi.getBoundingClientRect();Za.x=(i.clientX-e.left)/e.width*2-1,Za.y=-((i.clientY-e.top)/e.height)*2+1}vi.addEventListener("pointerdown",i=>{if(i.button!==0)return;Fr=[i.clientX,i.clientY],Qu(i),$a.setFromCamera(Za,jt);let e=$a.intersectObjects(mn.draggableMeshes,!1);if(e.length>0&&(st.mode==="drag"||e[0].object.userData.draggable==="probe")){let t=e[0].object.userData.draggable;ln={kind:t,startX:i.clientX,startY:i.clientY,startVal:t==="louver"?st.louver_angle:t==="skylight"?st.skylight_open:st.probe_height,startZ:st.probe_z},Gt.enabled=!1,vi.setPointerCapture(i.pointerId),Kn({selected_part:e[0].object.userData.partId}),i.stopPropagation()}});vi.addEventListener("pointermove",i=>{if(!ln)return;let e=i.clientX-ln.startX,t=i.clientY-ln.startY;if(ln.kind==="louver"){let n=Math.max(0,Math.min(85,ln.startVal+t*.35+e*.15));Kn({louver_angle:n})}else if(ln.kind==="skylight"){let n=Math.max(0,Math.min(100,ln.startVal-t*.45));Kn({skylight_open:n})}else if(ln.kind==="probe"){let n=Math.max(1.5,Math.min(14.2,ln.startVal-t*.032)),s=Math.max(-14,Math.min(14,ln.startZ-e*.04));Kn({probe_height:n,probe_z:s})}});vi.addEventListener("pointerup",i=>{if(ln){ln=null,Gt.enabled=!0;try{vi.releasePointerCapture(i.pointerId)}catch{}return}if(Fr&&Math.hypot(i.clientX-Fr[0],i.clientY-Fr[1])<5){Qu(i),$a.setFromCamera(Za,jt);let e=$a.intersectObjects(mn.root.children,!0),t=null;for(let n of e){let s=n.object;for(;s&&s!==mn.root;){if(s.userData&&s.userData.partId){t=s.userData.partId;break}s=s.parent}if(t)break}t&&Kn({selected_part:st.selected_part===t?null:t})}Fr=null});var jn=new Set;window.addEventListener("keydown",i=>{i.target&&["INPUT","TEXTAREA"].includes(i.target.tagName)||jn.add(i.key.toLowerCase())});window.addEventListener("keyup",i=>jn.delete(i.key.toLowerCase()));var Dr=new C,Lc=new An;function S0(){if(Ya)return;let i=null,e="",t="accent";if(st.selected_part==="probe"||st.mode==="drag"||st.overlay==="condensation"){i=Ic(st.probe_height,st.probe_z),mn.partGroups.probe&&i.add(mn.partGroups.probe.position);let h=je.probe_margin>=0?"+":"";e=`\u9732\u70B9\u63A2\u9488 y=${st.probe_height.toFixed(1)}m \xB7 T_si ${je.T_probe.toFixed(1)}\xB0C (\u0394T ${h}${je.probe_margin.toFixed(1)}\xB0C)`,t=je.probe_margin<0?"danger":je.probe_margin<1.8?"warn":"accent"}else if(st.selected_part&&mn.partGroups[st.selected_part]){let h=mn.partGroups[st.selected_part];if(Lc.setFromObject(h),!Lc.isEmpty()){i=Lc.getCenter(new C);let u=Xi.find(p=>p.id===st.selected_part);e=u?u.label:st.selected_part}}if(!i){Ur.style.opacity="0",Jn.style.display="none";return}if(Dr.copy(i).project(jt),Dr.z>1||Dr.z<-1){Ur.style.opacity="0",Jn.style.display="none";return}let n=window.innerWidth,s=window.innerHeight,r=(Dr.x*.5+.5)*n,o=(-Dr.y*.5+.5)*s,a=n>820?n-380:n-24;if(r<16||r>a||o<56||o>s-120){Ur.style.opacity="0",Jn.style.display="none";return}let c=r>a*.58?r-96:r+74,l=Math.max(66,o-38);Ur.style.opacity="1",Zu.setAttribute("cx",r.toFixed(1)),Zu.setAttribute("cy",o.toFixed(1)),M0.setAttribute("d",`M ${r.toFixed(1)} ${o.toFixed(1)} L ${((r+c)*.5).toFixed(1)} ${l.toFixed(1)} L ${c.toFixed(1)} ${l.toFixed(1)}`),Jn.style.display="block",Jn.dataset.tone=t,Jn.textContent=e,Jn.style.left=`${Math.max(12,Math.min(a-210,c-(r>a*.58?190:0)))}px`,Jn.style.top=`${l-13}px`}window.addEventListener("resize",()=>{jt.aspect=window.innerWidth/window.innerHeight,jt.updateProjectionMatrix(),Nn.setSize(window.innerWidth,window.innerHeight)});var Ju=new br,qa=new C,Dc=new C;function ed(){requestAnimationFrame(ed);let i=Math.min(.05,Ju.getDelta()),e=Ju.elapsedTime;if(Fn){Fn.elapsed+=i;let t=Math.min(1,Fn.elapsed/Fn.duration),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;jt.position.lerpVectors(Fn.startPos,Fn.endPos,n),Gt.target.lerpVectors(Fn.startTarget,Fn.endTarget,n),t>=1&&(Fn=null)}if(st.mode==="6dof"&&jn.size>0){let t=7.5*i;jt.getWorldDirection(qa),Dc.crossVectors(qa,jt.up).normalize();let n=new C;jn.has("w")&&n.addScaledVector(qa,t),jn.has("s")&&n.addScaledVector(qa,-t),jn.has("d")&&n.addScaledVector(Dc,t),jn.has("a")&&n.addScaledVector(Dc,-t),jn.has("e")&&(n.y+=t),jn.has("q")&&(n.y-=t),jt.position.add(n),Gt.target.add(n)}Gt.update(),st.sim_playing&&mn.tick(i,e,st,je),Sn.tickAssembly(i),S0(),Nn.render(mn.scene,jt)}ed();
