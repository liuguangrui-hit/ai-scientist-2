(()=>{var Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lu=0,Nc=1,Du=2;var Uc=1,Fu=2,oi=3,xi=0,_n=1,Pt=2,Ti=0,yi=1,ai=2,Oc=3,kc=4,Nu=5,Oi=100,Uu=101,Ou=102,ku=103,Bu=104,zu=200,Vu=201,Gu=202,Hu=203,la=204,ca=205,Wu=206,Xu=207,qu=208,Yu=209,$u=210,Ku=211,Zu=212,ju=213,Ju=214,Oa=0,ka=1,Ba=2,ls=3,za=4,Va=5,Ga=6,Ha=7,Bc=0,Qu=1,ed=2,wi=0,td=1,nd=2,id=3,Wa=4,sd=5,rd=6,od=7;var zc=300,gs=301,xs=302,hr=303,Xa=304,mo=306,Ks=1e3,Ui=1001,ha=1002,Sn=1003,ad=1004;var _o=1005;var $n=1006,qa=1007;var Xi=1008,Vc=1008,Qn=1009,Gc=1010,Hc=1011,ur=1012,Ya=1013,qi=1014,li=1015,Ai=1016,$a=1017,Ka=1018,dr=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Tn=1023,Zs=1026,fr=1027,$c=1028,Za=1029,Kc=1030,ja=1031;var Ja=1033,go=33776,xo=33777,yo=33778,vo=33779,Qa=35840,el=35841,tl=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,_l=37818,gl=37819,xl=37820,yl=37821,vl=36492,bl=36494,Ml=36495,Sl=36283,Tl=36284,wl=36285,Al=36286;var Or=2300,ua=2301,aa=2302,Mc=2400,Sc=2401,Tc=2402;var ld=3200,cd=3201;var Zc=0,hd=1,Ei="",en="srgb",cs="srgb-linear",kr="linear",vt="srgb";var os=7680;var wc=519,ud=512,dd=513,fd=514,jc=515,pd=516,md=517,_d=518,gd=519,Ac=35044;var Jc="300 es",Yn=2e3,Br=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Ys=Math.PI/180,js=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function gp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xp(i,e,t){return i!==e?(t-i)/(e-i):0}function Fr(i,e,t){return(1-t)*i+t*e}function yp(i,e,t,n){return Fr(i,e,1-Math.exp(-t*n))}function vp(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tp(i,e){return i+Math.random()*(e-i)}function wp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(eu=i);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(i){return i*Ys}function Cp(i){return i*js}function Rp(i){return(i&i-1)===0&&i!==0}function Pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var eh={DEG2RAD:Ys,RAD2DEG:js,generateUUID:ys,clamp:it,euclideanModulo:Qc,mapLinear:gp,inverseLerp:xp,lerp:Fr,damp:yp,pingpong:vp,smoothstep:bp,smootherstep:Mp,randInt:Sp,randFloat:Tp,randFloatSpread:wp,seededRandom:Ap,degToRad:Ep,radToDeg:Cp,isPowerOfTwo:Rp,ceilPowerOfTwo:Pp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Lp,normalize:dn,denormalize:qs},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==m){let _=1-a,p=l*d+c*f+h*m+u*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,p*v);_=Math.sin(_*M)/T,a=Math.sin(a*M)/T}let x=a*v;if(l=l*_+d*x,c=c*_+f*x,h=h*_+m*x,u=u*_+g*x,_===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new D,tu=new Vn,st=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],_=s[3],p=s[6],v=s[1],y=s[4],x=s[7],T=s[2],M=s[5],E=s[8];return r[0]=o*g+a*v+l*T,r[3]=o*_+a*y+l*M,r[6]=o*p+a*x+l*E,r[1]=c*g+h*v+u*T,r[4]=c*_+h*y+u*M,r[7]=c*p+h*x+u*E,r[2]=d*g+f*v+m*T,r[5]=d*_+f*y+m*M,r[8]=d*p+f*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new st;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=zr("canvas");return i.style.display="block",i}var nu={};function Js(i){i in nu||(nu[i]=!0,console.warn(i))}function yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var iu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ft=Dp();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=zr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fp=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Np=0,Jl=new D,fn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=$n,o=Xi,a=Tn,l=Qn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ys(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=zc;fn.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],g=l[2],_=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,M=(h+d)/4,E=(u+g)/4,R=(m+_)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=E/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((_-m)*(_-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Fo.subVectors(this.max,Cr),Ns.subVectors(e.a,Cr),Us.subVectors(e.b,Cr),Os.subVectors(e.c,Cr),Pi.subVectors(Us,Ns),Ii.subVectors(Os,Us),ns.subVectors(Ns,Os);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ns.z,ns.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ns.z,0,-ns.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ns.y,ns.x,0];return!Ql(t,Ns,Us,Os,Fo)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,Ns,Us,Os,Fo))?!1:(No.crossVectors(Pi,Ii),t=[No.x,No.y,No.z],Ql(t,Ns,Us,Os,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,Do=new Kn,Ns=new D,Us=new D,Os=new D,Pi=new D,Ii=new D,ns=new D,Cr=new D,Fo=new D,No=new D,is=new D;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Up=new Kn,Rr=new D,ec=new D,ki=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(ec)),this.expandByPoint(Rr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new D,tc=new D,Uo=new D,Li=new D,nc=new D,Oo=new D,ic=new D,vi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Li.dot(this.direction),l=-Li.dot(Uo),c=Li.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(Uo,d),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){nc.subVectors(t,e),Oo.subVectors(n,e),ic.crossVectors(nc,Oo);let o=this.direction.dot(ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let l=a*this.direction.dot(Oo.crossVectors(Li,Oo));if(l<0)return null;let c=a*this.direction.dot(nc.cross(Li));if(c<0||l+c>o)return null;let h=-a*Li.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,g,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,g,_)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,g,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d+g*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,g=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,kp)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Di.crossVectors(n,In),Di.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Di.crossVectors(n,In)),Di.normalize(),ko.crossVectors(In,Di),s[0]=Di.x,s[4]=ko.x,s[8]=In.x,s[1]=Di.y,s[5]=ko.y,s[9]=In.y,s[2]=Di.z,s[6]=ko.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],_=n[10],p=n[14],v=n[3],y=n[7],x=n[11],T=n[15],M=s[0],E=s[4],R=s[8],w=s[12],S=s[1],P=s[5],F=s[9],G=s[13],U=s[2],O=s[6],k=s[10],$=s[14],V=s[3],se=s[7],me=s[11],de=s[15];return r[0]=o*M+a*S+l*U+c*V,r[4]=o*E+a*P+l*O+c*se,r[8]=o*R+a*F+l*k+c*me,r[12]=o*w+a*G+l*$+c*de,r[1]=h*M+u*S+d*U+f*V,r[5]=h*E+u*P+d*O+f*se,r[9]=h*R+u*F+d*k+f*me,r[13]=h*w+u*G+d*$+f*de,r[2]=m*M+g*S+_*U+p*V,r[6]=m*E+g*P+_*O+p*se,r[10]=m*R+g*F+_*k+p*me,r[14]=m*w+g*G+_*$+p*de,r[3]=v*M+y*S+x*U+T*V,r[7]=v*E+y*P+x*O+T*se,r[11]=v*R+y*F+x*k+T*me,r[15]=v*w+y*G+x*$+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],_=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+_*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],_=e[14],p=e[15],v=u*_*c-g*d*c+g*l*f-a*_*f-u*l*p+a*d*p,y=m*d*c-h*_*c-m*l*f+o*_*f+h*l*p-o*d*p,x=h*g*c-m*u*c+m*a*f-o*g*f-h*a*p+o*u*p,T=m*u*l-h*g*l-m*a*d+o*g*d+h*a*_-o*u*_,M=t*v+n*y+s*x+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=v*E,e[1]=(g*d*r-u*_*r-g*s*f+n*_*f+u*s*p-n*d*p)*E,e[2]=(a*_*r-g*l*r+g*s*c-n*_*c-a*s*p+n*l*p)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,e[4]=y*E,e[5]=(h*_*r-m*d*r+m*s*f-t*_*f-h*s*p+t*d*p)*E,e[6]=(m*l*r-o*_*r-m*s*c+t*_*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=x*E,e[9]=(m*u*r-h*g*r-m*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(o*g*r-m*a*r+m*n*c-t*g*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*E,e[12]=T*E,e[13]=(h*g*s-m*u*s+m*n*d-t*g*d-h*n*_+t*u*_)*E,e[14]=(m*a*s-o*g*s-m*n*l+t*g*l+o*n*_-t*a*_)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,g=o*h,_=o*u,p=a*u,v=l*c,y=l*h,x=l*u,T=n.x,M=n.y,E=n.z;return s[0]=(1-(g+p))*T,s[1]=(f+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+p))*M,s[6]=(_+v)*M,s[7]=0,s[8]=(m+y)*E,s[9]=(_-v)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Br)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===Yn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Br)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new D,Xn=new Ct,Op=new D(0,0,0),kp=new D(1,1,1),Di=new D,ko=new D,In=new D,ru=new Ct,ou=new Vn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bp=0,au=new D,Bs=new Vn,di=new Ct,Bo=new D,Pr=new D,zp=new D,Vp=new Vn,lu=new D(1,0,0),cu=new D(0,1,0),hu=new D(0,0,1),uu={type:"added"},Gp={type:"removed"},zs={type:"childadded",child:null},sc={type:"childremoved",child:null},Kt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Zn,n=new Vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new st}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Pr,Bo,this.up):di.lookAt(Bo,Pr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(di),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new D(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new D,fi=new D,rc=new D,pi=new D,Vs=new D,Gs=new D,du=new D,oc=new D,ac=new D,lc=new D,cc=new Nt,hc=new Nt,uc=new Nt,mi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),fi.subVectors(n,t),rc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(fi),l=qn.dot(rc),c=fi.dot(fi),h=fi.dot(rc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),fi.subVectors(e,t),qn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),qn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Gs.subVectors(r,n),oc.subVectors(e,n);let l=Vs.dot(oc),c=Gs.dot(oc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,s);let h=Vs.dot(ac),u=Gs.dot(ac);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Vs,o);lc.subVectors(e,r);let f=Vs.dot(lc),m=Gs.dot(lc);if(m>=0&&f<=m)return t.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Gs,a);let _=h*m-f*u;if(_<=0&&u-h>=0&&f-m>=0)return du.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(du,a);let p=1/(_+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Qc(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ft.workingToColorSpace(an.copy(this),e),Math.round(it(an.r*255,0,255))*65536+Math.round(it(an.g*255,0,255))*256+Math.round(it(an.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=en){ft.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(zo);let n=Fr(Fi.h,zo.h,t),s=Fr(Fi.s,zo.s,t),r=Fr(Fi.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new je;je.NAMES=vd;var Hp=0,ri=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=yi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_i=Wp();function Wp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Xp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=it(i,-65504,65504),_i.floatView[0]=i;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function qp(i){let e=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(i&1023)]+_i.exponentTable[e],_i.floatView[0]}var Gr=class{static toHalfFloat(e){return Xp(e)}static fromHalfFloat(e){return qp(e)}},Vt=new D,Vo=new we,Yp=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}};var Hr=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=0,zn=new Ct,fc=new Kt,Hs=new D,Ln=new Kn,Ir=new Kn,Yt=new D,ct=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Ln.min,Ir.min),Ln.expandByPoint(Yt),Yt.addVectors(Ln.max,Ir.max),Ln.expandByPoint(Yt)):(Ln.expandByPoint(Ir.min),Ln.expandByPoint(Ir.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),Yt.add(Hs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,d=new we,f=new we,m=new we,g=new D,_=new D;function p(R,w,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(g),a[w].add(g),a[S].add(g),l[R].add(_),l[w].add(_),l[S].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){let S=v[R],P=S.start,F=S.count;for(let G=P,U=P+F;G<U;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new D,x=new D,T=new D,M=new D;function E(R){T.fromBufferAttribute(s,R),M.copy(T);let w=a[R];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(M,w);let P=x.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,w=v.length;R<w;++R){let S=v[R],P=S.start,F=S.count;for(let G=P,U=P+F;G<U;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new Ct,ss=new vi,Go=new ki,pu=new D,Ho=new D,Wo=new D,Xo=new D,pc=new D,qo=new D,mu=new D,Yo=new D,Be=class extends Kt{constructor(e=new ct,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pc.fromBufferAttribute(u,e),o?qo.addScaledVector(pc,h):qo.addScaledVector(pc.sub(t),h))}t.add(qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Go.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Go,pu)===null||ss.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=o[_.materialIndex],v=Math.max(_.start,f.start),y=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){let M=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);s=$o(this,p,e,n,c,h,u,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let v=a.getX(_),y=a.getX(_+1),x=a.getX(_+2);s=$o(this,o,e,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=o[_.materialIndex],v=Math.max(_.start,f.start),y=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){let M=x,E=x+1,R=x+2;s=$o(this,p,e,n,c,h,u,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let v=_,y=_+1,x=_+2;s=$o(this,o,e,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Kp(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:i}}function $o(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ho),i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo);let h=Kp(i,e,t,n,Ho,Wo,Xo,mu);if(h){let u=new D;mi.getBarycoord(mu,Ho,Wo,Xo,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,u,new we)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new we)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};mi.getNormal(Ho,Wo,Xo,d.normal),h.face=d,h.barycoord=u}return h}var nn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(g,_,p,v,y,x,T,M,E,R,w){let S=x/E,P=T/R,F=x/2,G=T/2,U=M/2,O=E+1,k=R+1,$=0,V=0,se=new D;for(let me=0;me<k;me++){let de=me*P-G;for(let pe=0;pe<O;pe++){let he=pe*S-F;se[g]=he*v,se[_]=de*y,se[p]=U,c.push(se.x,se.y,se.z),se[g]=0,se[_]=0,se[p]=M>0?1:-1,h.push(se.x,se.y,se.z),u.push(pe/E),u.push(1-me/R),$+=1}}for(let me=0;me<R;me++)for(let de=0;de<E;de++){let pe=d+de+O*me,he=d+de+O*(me+1),ve=d+(de+1)+O*(me+1),ue=d+(de+1)+O*me;l.push(pe,he,ue),l.push(he,ve,ue),V+=6}a.addGroup(f,V,w),f+=V,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var bd={clone:vs,merge:hn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new D,_u=new we,gu=new we,$t=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,_u,gu),t.subVectors(gu,_u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,ma=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let o=new $t(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let a=new $t(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let l=new $t(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qr=class extends fn{constructor(e=[],t=gs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=$n),new ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_t=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),p=this._getHandJoint(c,g);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Yr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $r=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Sn,h=Sn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mc=new D,em=new D,tm=new st,ln=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mc.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tm.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ki,nm=new we(.5,.5),Ko=new D,nr=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],_=r[10],p=r[11],v=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,p-m,T-v).normalize(),s[1].setComponents(c+o,f+h,p+m,T+v).normalize(),s[2].setComponents(c+a,f+u,p+g,T+y).normalize(),s[3].setComponents(c-a,f-u,p-g,T-y).normalize(),n)s[4].setComponents(l,d,_,x).normalize(),s[5].setComponents(c-l,f-d,p-_,T-x).normalize();else if(s[4].setComponents(c-l,f-d,p-_,T-x).normalize(),t===Yn)s[5].setComponents(c+l,f+d,p+_,T+x).normalize();else if(t===Br)s[5].setComponents(l,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=nm.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zt=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ga=new D,xa=new D,xu=new Ct,Lr=new vi,Zo=new ki,_c=new D,yu=new D,ir=class extends Kt{constructor(e=new ct,t=new Zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ga.fromBufferAttribute(t,s-1),xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ga.distanceTo(xa);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;xu.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,_=m-1;g<_;g+=c){let p=h.getX(g),v=h.getX(g+1),y=jo(this,e,Lr,l,p,v,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(m-1),_=h.getX(f),p=jo(this,e,Lr,l,g,_,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=f,_=m-1;g<_;g+=c){let p=jo(this,e,Lr,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=jo(this,e,Lr,l,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ga.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),t.distanceSqToSegment(ga,xa,_c,yu)>n)return;_c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_c);if(!(c<e.near||c>e.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vu=new D,bu=new D,pn=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vu.fromBufferAttribute(t,s),bu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(bu);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hs=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mu=new Ct,Ec=new vi,Jo=new ki,Qo=new D,us=class extends Kt{constructor(e=new ct,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Mu.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let _=c.getX(m);Qo.fromBufferAttribute(u,_),Su(Qo,_,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Qo.fromBufferAttribute(u,m),Su(Qo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Su(i,e,t,n,s,r,o){let a=Ec.distanceSqToPoint(i);if(a<t){let l=new D;Ec.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ds=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kr=class extends fn{constructor(e,t,n=qi,s,r,o,a=Sn,l=Sn,c,h=Zs,u=1){if(h!==Zs&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],_=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function v(){let x=new D,T=new D,M=0,E=(t-e)/n;for(let R=0;R<=r;R++){let w=[],S=R/r,P=S*(t-e)+e;for(let F=0;F<=s;F++){let G=F/s,U=G*l+a,O=Math.sin(U),k=Math.cos(U);T.x=P*O,T.y=-S*n+_,T.z=P*k,u.push(T.x,T.y,T.z),x.set(O,E,k).normalize(),d.push(x.x,x.y,x.z),f.push(G,1-S),w.push(m++)}g.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let S=g[w][R],P=g[w+1][R],F=g[w+1][R+1],G=g[w][R+1];(e>0||w!==0)&&(h.push(S,P,G),M+=3),(t>0||w!==r-1)&&(h.push(P,F,G),M+=3)}c.addGroup(p,M,0),p+=M}function y(x){let T=m,M=new we,E=new D,R=0,w=x===!0?e:t,S=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,_*S,0),d.push(0,S,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let U=F/s*l+a,O=Math.cos(U),k=Math.sin(U);E.x=w*k,E.y=_*S,E.z=w*O,u.push(E.x,E.y,E.z),d.push(0,S,0),M.x=O*.5+.5,M.y=k*.5*S+.5,f.push(M.x,M.y),m++}for(let F=0;F<s;F++){let G=T+F,U=P+F;x===!0?h.push(U,U+1,G):h.push(U+1,U,G),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new D,x=new D,T=new D;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],x),f(t[M+2],T),l(y,x,T,v)}function l(v,y,x,T){let M=T+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let w=v.clone().lerp(x,R/M),S=y.clone().lerp(x,R/M),P=M-R;for(let F=0;F<=P;F++)F===0&&R===M?E[R][F]=w:E[R][F]=w.clone().lerp(S,F/P)}for(let R=0;R<M;R++)for(let w=0;w<2*(M-R)-1;w++){let S=Math.floor(w/2);w%2===0?(d(E[R][S+1]),d(E[R+1][S]),d(E[R][S])):(d(E[R][S+1]),d(E[R+1][S+1]),d(E[R+1][S]))}}function c(v){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=_(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(x,1-T)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],T=o[v+4],M=Math.max(y,x,T),E=Math.min(y,x,T);M>.9&&E<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let v=new D,y=new D,x=new D,T=new D,M=new we,E=new we,R=new we;for(let w=0,S=0;w<r.length;w+=9,S+=6){v.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),M.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),T.copy(v).add(y).add(x).divideScalar(3);let P=_(T);g(M,S+0,v,P),g(E,S+2,y,P),g(R,S+4,x,P)}}function g(v,y,x,T){T<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ea=new D,ta=new D,gc=new D,na=new mi,bi=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ys*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:_,c:p}=na;if(g.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),na.getNormal(gc),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,x=u[v],T=u[y],M=na[h[v]],E=na[h[y]],R=`${x}_${T}`,w=`${T}_${x}`;w in d&&d[w]?(gc.dot(d[w].normal)<=r&&(f.push(M.x,M.y,M.z),f.push(E.x,E.y,E.z)),d[w]=null):R in d||(d[R]={index0:c[v],index1:c[y],normal:gc.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:_}=d[m];ea.fromBufferAttribute(a,g),ta.fromBufferAttribute(a,_),f.push(ea.x,ea.y,ea.z),f.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new Je(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ct;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends sr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ia=new D,xc=new ih,yc=new ih,vc=new ih,mn=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),_<1e-4&&(_=g),xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,_),yc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,_),vc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,_)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xc.calc(l),yc.calc(l),vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function im(i,e){let t=1-i;return t*t*e}function sm(i,e){return 2*(1-i)*i*e}function rm(i,e){return i*i*e}function Nr(i,e,t,n){return im(i,e)+sm(i,t)+rm(i,n)}function om(i,e){let t=1-i;return t*t*t*e}function am(i,e){let t=1-i;return 3*t*t*i*e}function lm(i,e){return 3*(1-i)*i*i*e}function cm(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return om(i,e)+am(i,t)+lm(i,n)+cm(i,s)}var jr=class extends Dn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Dn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y),Ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends Dn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Dn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,l.x,c.x,h.x,u.x),Tu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:mn,CubicBezierCurve:jr,CubicBezierCurve3:ba,EllipseCurve:sr,LineCurve:Jr,LineCurve3:Ma,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:eo,SplineCurve:to}),Ta=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},no=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jr(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qr(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jr(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new sr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends no{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}};function hm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Md(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=mm(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return io(r,o,t,a,l,c,0),o}function Md(i,e,t,n,s){let r;if(s===Am(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=wu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wu(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(ro(r),r=r.next),r}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dm(i,n,s,r):um(i)){e.push(l.i,i.i,c.i),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fm(ps(i),e),io(i,e,t,n,s,r,2)):o===2&&pm(i,e,t,n,s,r):io(ps(i),e,t,n,s,r,1);break}}}function um(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Dr(s,a,r,l,o,c,m.x,m.y)&&Ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),g=Math.max(a,l,c),_=Math.max(h,u,d),p=Cc(f,m,e,t,n),v=Cc(g,_,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=m&&y.y<=_&&y!==s&&y!==o&&Dr(a,h,l,u,c,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=g&&x.y>=m&&x.y<=_&&x!==s&&x!==o&&Dr(a,h,l,u,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=g&&y.y>=m&&y.y<=_&&y!==s&&y!==o&&Dr(a,h,l,u,c,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=_&&x!==s&&x!==o&&Dr(a,h,l,u,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function fm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rr(n,s)&&Td(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return ps(t)}function pm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let l=wd(o,a);o=ps(o,o.next),l=ps(l,l.next),io(o,e,t,n,s,r,0),io(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Md(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mm(c))}s.sort(_m);for(let r=0;r<s.length;r++)t=gm(s[r],t);return t}function _m(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gm(i,e){let t=xm(i,e);if(!t)return e;let n=wd(t,i);return ps(n,n.next),ps(t,t.next)}function xm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ym(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ym(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function vm(i,e,t,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sd(i,e,t,n,s,r,o,a)}function Sm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tm(i,e)&&(so(i,e)&&so(e,i)&&wm(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||rr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function Td(i,e,t,n){let s=ra(Ft(i,e,t)),r=ra(Ft(i,e,n)),o=ra(Ft(t,n,i)),a=ra(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&sa(i,t,e)||r===0&&sa(i,n,e)||o===0&&sa(t,i,n)||a===0&&sa(t,e,n))}function sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function Tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function wm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wd(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wu(i,e,t,n){let s=Rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pc=class{static triangulate(e,t,n=2){return hm(e,t,n)}},as=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Au(e),Eu(n,e);let o=e.length;t.forEach(Au);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Eu(n,t[l]);let a=Pc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ms=class i extends ct{constructor(e=new Bi([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Em,y,x=!1,T,M,E,R;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),M=new D,E=new D,R=new D),d||(_=0,f=0,m=0,g=0);let w=a.extractPoints(c),S=w.shape,P=w.holes;if(!as.isClockWise(S)){S=S.reverse();for(let J=0,Q=P.length;J<Q;J++){let te=P[J];as.isClockWise(te)&&(P[J]=te.reverse())}}function G(J){let te=10000000000000001e-36,Z=J[0];for(let oe=1;oe<=J.length;oe++){let ae=oe%J.length,ee=J[ae],Ae=ee.x-Z.x,be=ee.y-Z.y,A=Ae*Ae+be*be,b=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Z.x),Math.abs(Z.y)),N=te*b*b;if(A<=N){J.splice(ae,1),oe--;continue}Z=ee}}G(S),P.forEach(G);let U=P.length,O=S;for(let J=0;J<U;J++){let Q=P[J];S=S.concat(Q)}function k(J,Q,te){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Q,te)}let $=S.length;function V(J,Q,te){let Z,oe,ae,ee=J.x-Q.x,Ae=J.y-Q.y,be=te.x-J.x,A=te.y-J.y,b=ee*ee+Ae*Ae,N=ee*A-Ae*be;if(Math.abs(N)>Number.EPSILON){let z=Math.sqrt(b),q=Math.sqrt(be*be+A*A),W=Q.x-Ae/z,Se=Q.y+ee/z,le=te.x-A/q,ye=te.y+be/q,Ee=((le-W)*A-(ye-Se)*be)/(ee*A-Ae*be);Z=W+ee*Ee-J.x,oe=Se+Ae*Ee-J.y;let ce=Z*Z+oe*oe;if(ce<=2)return new we(Z,oe);ae=Math.sqrt(ce/2)}else{let z=!1;ee>Number.EPSILON?be>Number.EPSILON&&(z=!0):ee<-Number.EPSILON?be<-Number.EPSILON&&(z=!0):Math.sign(Ae)===Math.sign(A)&&(z=!0),z?(Z=-Ae,oe=ee,ae=Math.sqrt(b)):(Z=ee,oe=Ae,ae=Math.sqrt(b/2))}return new we(Z/ae,oe/ae)}let se=[];for(let J=0,Q=O.length,te=Q-1,Z=J+1;J<Q;J++,te++,Z++)te===Q&&(te=0),Z===Q&&(Z=0),se[J]=V(O[J],O[te],O[Z]);let me=[],de,pe=se.concat();for(let J=0,Q=U;J<Q;J++){let te=P[J];de=[];for(let Z=0,oe=te.length,ae=oe-1,ee=Z+1;Z<oe;Z++,ae++,ee++)ae===oe&&(ae=0),ee===oe&&(ee=0),de[Z]=V(te[Z],te[ae],te[ee]);me.push(de),pe=pe.concat(de)}let he;if(_===0)he=as.triangulateShape(O,P);else{let J=[],Q=[];for(let te=0;te<_;te++){let Z=te/_,oe=f*Math.cos(Z*Math.PI/2),ae=m*Math.sin(Z*Math.PI/2)+g;for(let ee=0,Ae=O.length;ee<Ae;ee++){let be=k(O[ee],se[ee],ae);ge(be.x,be.y,-oe),Z===0&&J.push(be)}for(let ee=0,Ae=U;ee<Ae;ee++){let be=P[ee];de=me[ee];let A=[];for(let b=0,N=be.length;b<N;b++){let z=k(be[b],de[b],ae);ge(z.x,z.y,-oe),Z===0&&A.push(z)}Z===0&&Q.push(A)}}he=as.triangulateShape(J,Q)}let ve=he.length,ue=m+g;for(let J=0;J<$;J++){let Q=d?k(S[J],pe[J],ue):S[J];x?(E.copy(T.normals[0]).multiplyScalar(Q.x),M.copy(T.binormals[0]).multiplyScalar(Q.y),R.copy(y[0]).add(E).add(M),ge(R.x,R.y,R.z)):ge(Q.x,Q.y,0)}for(let J=1;J<=h;J++)for(let Q=0;Q<$;Q++){let te=d?k(S[Q],pe[Q],ue):S[Q];x?(E.copy(T.normals[J]).multiplyScalar(te.x),M.copy(T.binormals[J]).multiplyScalar(te.y),R.copy(y[J]).add(E).add(M),ge(R.x,R.y,R.z)):ge(te.x,te.y,u/h*J)}for(let J=_-1;J>=0;J--){let Q=J/_,te=f*Math.cos(Q*Math.PI/2),Z=m*Math.sin(Q*Math.PI/2)+g;for(let oe=0,ae=O.length;oe<ae;oe++){let ee=k(O[oe],se[oe],Z);ge(ee.x,ee.y,u+te)}for(let oe=0,ae=P.length;oe<ae;oe++){let ee=P[oe];de=me[oe];for(let Ae=0,be=ee.length;Ae<be;Ae++){let A=k(ee[Ae],de[Ae],Z);x?ge(A.x,A.y+y[h-1].y,y[h-1].x+te):ge(A.x,A.y,u+te)}}}X(),j();function X(){let J=s.length/3;if(d){let Q=0,te=$*Q;for(let Z=0;Z<ve;Z++){let oe=he[Z];xe(oe[2]+te,oe[1]+te,oe[0]+te)}Q=h+_*2,te=$*Q;for(let Z=0;Z<ve;Z++){let oe=he[Z];xe(oe[0]+te,oe[1]+te,oe[2]+te)}}else{for(let Q=0;Q<ve;Q++){let te=he[Q];xe(te[2],te[1],te[0])}for(let Q=0;Q<ve;Q++){let te=he[Q];xe(te[0]+$*h,te[1]+$*h,te[2]+$*h)}}n.addGroup(J,s.length/3-J,0)}function j(){let J=s.length/3,Q=0;fe(O,Q),Q+=O.length;for(let te=0,Z=P.length;te<Z;te++){let oe=P[te];fe(oe,Q),Q+=oe.length}n.addGroup(J,s.length/3-J,1)}function fe(J,Q){let te=J.length;for(;--te>=0;){let Z=te,oe=te-1;oe<0&&(oe=J.length-1);for(let ae=0,ee=h+_*2;ae<ee;ae++){let Ae=$*ae,be=$*(ae+1),A=Q+Z+Ae,b=Q+oe+Ae,N=Q+oe+be,z=Q+Z+be;Ie(A,b,N,z)}}}function ge(J,Q,te){l.push(J),l.push(Q),l.push(te)}function xe(J,Q,te){We(J),We(Q),We(te);let Z=s.length/3,oe=v.generateTopUV(n,s,Z-3,Z-2,Z-1);L(oe[0]),L(oe[1]),L(oe[2])}function Ie(J,Q,te,Z){We(J),We(Q),We(Z),We(Q),We(te),We(Z);let oe=s.length/3,ae=v.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);L(ae[0]),L(ae[1]),L(ae[3]),L(ae[1]),L(ae[2]),L(ae[3])}function We(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function L(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],g=e[r*3],_=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(d,1-m),new we(g,1-p)]:[new we(a,1-l),new we(h,1-u),new we(f,1-m),new we(_,1-p)]}};function Cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var or=class i extends ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jn=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],g=[],_=[];for(let p=0;p<h;p++){let v=p*d-o;for(let y=0;y<c;y++){let x=y*u-r;m.push(x,-v,0),g.push(0,0,1),_.push(y/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,x=v+c*(p+1),T=v+1+c*(p+1),M=v+1+c*p;f.push(y,x,M),f.push(x,T,M)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jn=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,m=new we;for(let g=0;g<=s;g++){for(let _=0;_<=n;_++){let p=r+_/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let _=g*(n+1);for(let p=0;p<n;p++){let v=p+_,y=v,x=v+n+1,T=v+n+2,M=v+1;a.push(y,x,M),a.push(x,T,M)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mi=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],g=[],_=[];for(let p=0;p<=n;p++){let v=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let M=T/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),_.push(M+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],x=h[p][v],T=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(y,x,M),(p!==n-1||l<Math.PI)&&f.push(x,T,M)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,_=f/n*Math.PI*2;u.x=(e+t*Math.cos(_))*Math.cos(g),u.y=(e+t*Math.cos(_))*Math.sin(g),u.z=t*Math.sin(_),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,_=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;o.push(g,_,v),o.push(_,p,v)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Si=class i extends ct{constructor(e=new eo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new we,h=new D,u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function g(){for(let y=0;y<t;y++)_(y);_(r===!1?t:0),v(),p()}function _(y){h=e.getPointAt(y/t,h);let x=o.normals[y],T=o.binormals[y];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);l.x=w*x.x+R*T.x,l.y=w*x.y+R*T.y,l.z=w*x.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),E=(s+1)*y+x,R=(s+1)*(y-1)+x;m.push(T,M,R),m.push(M,E,R)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var jt=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var ao=class extends Zt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:r=e,a=2*t-n;break;case Tc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=e,l=2*n-t;break;case Tc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),g=m*m,_=g*m,p=-d*_+2*d*g-d*m,v=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-f)*_+(1.5+f)*g+.5*m,x=f*_-f*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[c+T]+y*o[l+T]+x*o[u+T];return r}},Ca=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ra=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ua;var Vi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Or;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var Ia=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="number";var La=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Or;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ad=new Fa,Na=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ho=class extends co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bc=new Ct,Cu=new D,Ru=new D,Ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var uo=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Ic{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ua=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sh="\\[\\]\\.:\\/",Pm=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Im="[^"+sh.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",rh),Dm=/(WCOD+)?/.source.replace("WCOD",Im),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Um=new RegExp("^"+Lm+Dm+Fm+Nm+"$"),Om=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pm,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Dc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var Pu=new Ct,fo=class{constructor(e,t,n=0,s=1/0){this.ray=new vi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(e,t=!0,n=[]){return Fc(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fc(e[s],this,n,t);return n.sort(Iu),n}};function Iu(i,e){return i.distance-e.distance}function Fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fc(r[o],e,t,!0)}}var lr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cr=class extends pn{constructor(e=10,t=10,n=4473924,s=8947848){n=new je(n),s=new je(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=t;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let g=d===r?n:s;g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3}let h=new ct;h.setAttribute("position",new Je(l,3)),h.setAttribute("color",new Je(c,3));let u=new Zt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var po=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function oh(i,e,t,n){let s=km(n);switch(t){case qc:return i*e;case $c:return i*e/s.components*s.byteLength;case Za:return i*e/s.components*s.byteLength;case Kc:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vl:case bl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(i){switch(i){case Qn:case Gc:return{byteLength:1,components:1};case ur:case Hc:case Ai:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case qi:case Ya:case li:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,B0=`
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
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
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,dg=`#define TOON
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:zm,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:Zm,beginnormal_vertex:jm,bsdfs:Jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:_0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:y0,envmap_pars_fragment:v0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:I0,lights_toon_fragment:D0,lights_toon_pars_fragment:F0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:O0,lights_physical_pars_fragment:k0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:$0,map_particle_pars_fragment:K0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:j0,morphinstance_vertex:J0,morphcolor_vertex:Q0,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:o_,normal_vertex:a_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:d_,opaque_fragment:f_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:__,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:T_,skinbase_vertex:w_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:I_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:F_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:O_,worldpos_vertex:k_,background_vert:B_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:H_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distanceRGBA_vert:Y_,distanceRGBA_frag:$_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:j_,linedashed_frag:J_,meshbasic_vert:Q_,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:_g,sprite_vert:gg,sprite_frag:xg},Fe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ci={basic:{uniforms:hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([Fe.points,Fe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([Fe.common,Fe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([Fe.sprite,Fe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:hn([Fe.common,Fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:hn([Fe.lights,Fe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ci.physical={uniforms:hn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var El={r:0,b:0,g:0},bs=new Zn,yg=new Ct;function vg(i,e,t,n,s,r,o){let a=new je(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function g(y){let x=!1,T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,x){let T=m(x);T&&(T.isCubeTexture||T.mapping===mo)?(h===void 0&&(h=new Be(new nn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:vs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(x.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(bs)),h.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Be(new jn(2,2),new cn({name:"BackgroundMaterial",uniforms:vs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(El,nh(i)),n.buffers.color.setClear(El.r,El.g,El.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:_,dispose:v}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,P,F,G,U){let O=!1,k=u(G,F,P);r!==k&&(r=k,c(r.object)),O=f(S,G,F,U),O&&m(S,G,F,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(S,P,F,G),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,F){let G=F.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let O=U[P.id];O===void 0&&(O={},U[P.id]=O);let k=O[G];return k===void 0&&(k=d(l()),O[G]=k),k}function d(S){let P=[],F=[],G=[];for(let U=0;U<t;U++)P[U]=0,F[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:G,object:S,attributes:{},index:null}}function f(S,P,F,G){let U=r.attributes,O=P.attributes,k=0,$=F.getAttributes();for(let V in $)if($[V].location>=0){let me=U[V],de=O[V];if(de===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),me===void 0||me.attribute!==de||de&&me.data!==de.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function m(S,P,F,G){let U={},O=P.attributes,k=0,$=F.getAttributes();for(let V in $)if($[V].location>=0){let me=O[V];me===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(me=S.instanceColor));let de={};de.attribute=me,me&&me.data&&(de.data=me.data),U[V]=de,k++}r.attributes=U,r.attributesNum=k,r.index=G}function g(){let S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function _(S){p(S,0)}function p(S,P){let F=r.newAttributes,G=r.enabledAttributes,U=r.attributeDivisors;F[S]=1,G[S]===0&&(i.enableVertexAttribArray(S),G[S]=1),U[S]!==P&&(i.vertexAttribDivisor(S,P),U[S]=P)}function v(){let S=r.newAttributes,P=r.enabledAttributes;for(let F=0,G=P.length;F<G;F++)P[F]!==S[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(S,P,F,G,U,O,k){k===!0?i.vertexAttribIPointer(S,P,F,U,O):i.vertexAttribPointer(S,P,F,G,U,O)}function x(S,P,F,G){g();let U=G.attributes,O=F.getAttributes(),k=P.defaultAttributeValues;for(let $ in O){let V=O[$];if(V.location>=0){let se=U[$];if(se===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){let me=se.normalized,de=se.itemSize,pe=e.get(se);if(pe===void 0)continue;let he=pe.buffer,ve=pe.type,ue=pe.bytesPerElement,X=ve===i.INT||ve===i.UNSIGNED_INT||se.gpuType===Ya;if(se.isInterleavedBufferAttribute){let j=se.data,fe=j.stride,ge=se.offset;if(j.isInstancedInterleavedBuffer){for(let xe=0;xe<V.locationSize;xe++)p(V.location+xe,j.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<V.locationSize;xe++)_(V.location+xe);i.bindBuffer(i.ARRAY_BUFFER,he);for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe,de/V.locationSize,ve,me,fe*ue,(ge+de/V.locationSize*xe)*ue,X)}else{if(se.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,se.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let j=0;j<V.locationSize;j++)_(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,he);for(let j=0;j<V.locationSize;j++)y(V.location+j,de/V.locationSize,ve,me,de*ue,de/V.locationSize*j*ue,X)}}else if(k!==void 0){let me=k[$];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(V.location,me);break;case 3:i.vertexAttrib3fv(V.location,me);break;case 4:i.vertexAttrib4fv(V.location,me);break;default:i.vertexAttrib1fv(V.location,me)}}}}v()}function T(){R();for(let S in n){let P=n[S];for(let F in P){let G=P[F];for(let U in G)h(G[U].object),delete G[U];delete P[F]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let F in P){let G=P[F];for(let U in G)h(G[U].object),delete G[U];delete P[F]}delete n[S.id]}function E(S){for(let P in n){let F=n[P];if(F[S.id]===void 0)continue;let G=F[S.id];for(let U in G)h(G[U].object),delete G[U];delete F[S.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:_,disableUnusedAttributes:v}}function Mg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:M}}function Tg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,_=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!_)r?h(null):c();else{let v=r?0:n,y=v*4,x=p.clippingState||null;l.value=x,x=h(m,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,_=null;if(g!==0){if(_=l.value,m!==!0||_===null){let p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<p)&&(_=new Float32Array(p));for(let y=0,x=f;y!==g;++y,x+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(_,x),_[x+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}function wg(i){let e=new WeakMap;function t(o,a){return a===hr?o.mapping=gs:a===Xa&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hr||a===Xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _a(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mr=4,Ed=[.125,.215,.35,.446,.526,.582],Ts=20,ah=new uo,Cd=new je,lh=null,ch=0,hh=0,uh=!1,Ss=(1+Math.sqrt(5))/2,pr=1/Ss,Rd=[new D(-Ss,pr,0),new D(Ss,pr,0),new D(-pr,0,Ss),new D(pr,0,Ss),new D(0,Ss,-pr),new D(0,Ss,pr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ag=new D,gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ag}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Ai,format:Tn,colorSpace:cs,depthBuffer:!1},s=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Cg(r,e,t)}return s}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Cd),u.toneMapping=wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new tn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),_=new Be(new nn,g),p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Cd),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Cl(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Cl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(s-r-1)%Rd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),g=r/m,_=isFinite(r)?1+Math.floor(h*g):Ts;_>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ts}`);let p=[],v=0;for(let E=0;E<Ts;++E){let R=E/g,w=Math.exp(-R*R/2);p.push(w),E===0?v+=w:E<_&&(v+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-mr?s-y+mr:0),M=4*(this._cubeSize-x);Cl(t,T,M,3*x,2*x),l.setRenderTarget(t),l.render(u,ah)}};function Eg(i){let e=[],t=[],n=[],s=i,r=i-mr+1+Ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-mr?l=Ed[o-i+mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,_=2,p=1,v=new Float32Array(g*m*f),y=new Float32Array(_*m*f),x=new Float32Array(p*m*f);for(let M=0;M<f;M++){let E=M%3*2/3-1,R=M>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(w,g*m*M),y.set(d,_*m*M);let S=[M,M,M,M,M,M];x.set(S,p*m*M)}let T=new ct;T.setAttribute("position",new Rt(v,g)),T.setAttribute("uv",new Rt(y,_)),T.setAttribute("faceIndex",new Rt(x,p)),e.push(T),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pd(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cg(i,e,t){let n=new Float32Array(Ts),s=new D(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Id(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ld(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function Rg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hr||l===Xa,h=l===gs||l===xs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let y=0,x=v.length;y<x;y+=3){let T=v[y+0],M=v[y+1],E=v[y+2];d.push(T,M,M,E,E,T)}}else if(m!==void 0){let v=m.array;g=m.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let T=y+0,M=y+1,E=y+2;d.push(T,M,M,E,E,T)}}else return;let _=new(th(d)?Wr:Hr)(d,1);_.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,_)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Lg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let _=0;for(let p=0;p<m;p++)_+=f[p];t.update(_,n,1)}function u(d,f,m,g){if(m===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*g[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*T*4*u),E=new Vr(M,x,T,u);E.type=li,E.needsUpdate=!0;let R=y*4;for(let S=0;S<u;S++){let P=_[S],F=p[S],G=v[S],U=x*T*4*S;for(let O=0;O<P.count;O++){let k=O*R;f===!0&&(s.fromBufferAttribute(P,O),M[U+k+0]=s.x,M[U+k+1]=s.y,M[U+k+2]=s.z,M[U+k+3]=0),m===!0&&(s.fromBufferAttribute(F,O),M[U+k+4]=s.x,M[U+k+5]=s.y,M[U+k+6]=s.z,M[U+k+7]=0),g===!0&&(s.fromBufferAttribute(G,O),M[U+k+8]=s.x,M[U+k+9]=s.y,M[U+k+10]=s.z,M[U+k+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new we(x,T)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ng(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var jd=new fn,Dd=new Kr(1,1),Jd=new Vr,Qd=new pa,ef=new qr,Fd=[],Nd=[],Ud=new Float32Array(16),Od=new Float32Array(9),kd=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Wt(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Wt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),Wt(t,n)}}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=jc,r=Dd):r=jd,t.setTexture2D(e||r,s)}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qd,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ef,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function tx(i){switch(i){case 5126:return Ug;case 35664:return Og;case 35665:return kg;case 35666:return Bg;case 35674:return zg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return $g;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(i,e){i.uniform1fv(this.addr,e)}function ix(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function sx(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function rx(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function ox(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ax(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cx(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function ux(i,e){i.uniform3iv(this.addr,e)}function dx(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function px(i,e){i.uniform2uiv(this.addr,e)}function mx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function gx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jd,r[o])}function xx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qd,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ef,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jd,r[o])}function bx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function Mx(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(t,c===void 0?new fh(a,i,e):new ph(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mh(a),Bd(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Mx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sx=37297,Tx=0;function wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vd=new st;function Ax(i){ft._getMatrix(Vd,ft.workingColorSpace,i);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(e),a)}else return r}function Ex(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cx(i,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case Wa:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new D;function Rx(){ft.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bo(i){return i!==""}function Hd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(Dx,Nx)}var Fx=new Map;function Nx(i,e){let t=ot[e];if(t===void 0){let n=Fx.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Ux,Ox)}function Ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Bx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function Vx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qu:e="ENVMAP_BLENDING_MIX";break;case ed:e="ENVMAP_BLENDING_ADD";break}return e}function Gx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=kx(t),c=Bx(t),h=zx(t),u=Vx(t),d=Gx(t),f=Px(t),m=Ix(r),g=s.createProgram(),_,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(_=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?ot.tonemapping_pars_fragment:"",t.toneMapping!==wi?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=_h(o),o=Hd(o,t),o=Wd(o,t),a=_h(a),a=Hd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+_+o,x=v+p+a,T=zd(s,s.VERTEX_SHADER,y),M=zd(s,s.FRAGMENT_SHADER,x);s.attachShader(g,T),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(M)||"",O=F.trim(),k=G.trim(),$=U.trim(),V=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,M);else{let me=Gd(s,T,"vertex"),de=Gd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+me+`
`+de)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||$==="")&&(se=!1);se&&(P.diagnostics={runnable:V,programLog:O,vertexShader:{log:k,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(T),s.deleteShader(M),R=new _r(s,g),w=Lx(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Sx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=M,this}var Wx=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(i,e,t,n,s,r,o){let a=new er,l=new gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function _(w,S,P,F,G){let U=F.fog,O=G.geometry,k=w.isMeshStandardMaterial?F.environment:null,$=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),V=$&&$.mapping===mo?$.image.height:null,se=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let me=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,de=me!==void 0?me.length:0,pe=0;O.morphAttributes.position!==void 0&&(pe=1),O.morphAttributes.normal!==void 0&&(pe=2),O.morphAttributes.color!==void 0&&(pe=3);let he,ve,ue,X;if(se){let dt=ci[se];he=dt.vertexShader,ve=dt.fragmentShader}else he=w.vertexShader,ve=w.fragmentShader,l.update(w),ue=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let j=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ge=G.isInstancedMesh===!0,xe=G.isBatchedMesh===!0,Ie=!!w.map,We=!!w.matcap,L=!!$,J=!!w.aoMap,Q=!!w.lightMap,te=!!w.bumpMap,Z=!!w.normalMap,oe=!!w.displacementMap,ae=!!w.emissiveMap,ee=!!w.metalnessMap,Ae=!!w.roughnessMap,be=w.anisotropy>0,A=w.clearcoat>0,b=w.dispersion>0,N=w.iridescence>0,z=w.sheen>0,q=w.transmission>0,W=be&&!!w.anisotropyMap,Se=A&&!!w.clearcoatMap,le=A&&!!w.clearcoatNormalMap,ye=A&&!!w.clearcoatRoughnessMap,Ee=N&&!!w.iridescenceMap,ce=N&&!!w.iridescenceThicknessMap,Me=z&&!!w.sheenColorMap,ke=z&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,De=!!w.specularColorMap,Ye=!!w.specularIntensityMap,B=q&&!!w.transmissionMap,Ce=q&&!!w.thicknessMap,Le=!!w.gradientMap,Oe=!!w.alphaMap,Te=w.alphaTest>0,_e=!!w.alphaHash,Ue=!!w.extensions,Ke=wi;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let ut={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:ve,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:xe,batchingColor:xe&&G._colorsTexture!==null,instancing:ge,instancingColor:ge&&G.instanceColor!==null,instancingMorph:ge&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:cs,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:We,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:V,aoMap:J,lightMap:Q,bumpMap:te,normalMap:Z,displacementMap:d&&oe,emissiveMap:ae,normalMapObjectSpace:Z&&w.normalMapType===hd,normalMapTangentSpace:Z&&w.normalMapType===Zc,metalnessMap:ee,roughnessMap:Ae,anisotropy:be,anisotropyMap:W,clearcoat:A,clearcoatMap:Se,clearcoatNormalMap:le,clearcoatRoughnessMap:ye,dispersion:b,iridescence:N,iridescenceMap:Ee,iridescenceThicknessMap:ce,sheen:z,sheenColorMap:Me,sheenRoughnessMap:ke,specularMap:Ve,specularColorMap:De,specularIntensityMap:Ye,transmission:q,transmissionMap:B,thicknessMap:Ce,gradientMap:Le,opaque:w.transparent===!1&&w.blending===yi&&w.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Te,alphaHash:_e,combine:w.combine,mapUv:Ie&&g(w.map.channel),aoMapUv:J&&g(w.aoMap.channel),lightMapUv:Q&&g(w.lightMap.channel),bumpMapUv:te&&g(w.bumpMap.channel),normalMapUv:Z&&g(w.normalMap.channel),displacementMapUv:oe&&g(w.displacementMap.channel),emissiveMapUv:ae&&g(w.emissiveMap.channel),metalnessMapUv:ee&&g(w.metalnessMap.channel),roughnessMapUv:Ae&&g(w.roughnessMap.channel),anisotropyMapUv:W&&g(w.anisotropyMap.channel),clearcoatMapUv:Se&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(w.sheenRoughnessMap.channel),specularMapUv:Ve&&g(w.specularMap.channel),specularColorMapUv:De&&g(w.specularColorMap.channel),specularIntensityMapUv:Ye&&g(w.specularIntensityMap.channel),transmissionMapUv:B&&g(w.transmissionMap.channel),thicknessMapUv:Ce&&g(w.thicknessMap.channel),alphaMapUv:Oe&&g(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Z||be),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(Ie||Oe),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:G.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pt,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ue&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&w.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(S,w),y(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function y(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=m[w.type],P;if(S){let F=ci[S];P=bd.clone(F.uniforms)}else P=w.uniforms;return P}function T(w,S){let P;for(let F=0,G=h.length;F<G;F++){let U=h[F];if(U.cacheKey===S){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Hx(i,S,w,r),h.push(P)),P}function M(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function R(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:R}}function qx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,g,_){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:_},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=_),e++,p}function a(u,d,f,m,g,_){let p=o(u,d,f,m,g,_);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,g,_){let p=o(u,d,f,m,g,_);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Yx),n.length>1&&n.sort(d||Yd),s.length>1&&s.sort(d||Yd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $d,i.set(n,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jx=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qx(i){let e=new Kx,t=Zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,g=0,_=0,p=0,v=0,y=0,x=0,T=0,M=0,E=0;c.sort(Jx);for(let w=0,S=c.length;w<S;w++){let P=c[w],F=P.color,G=P.intensity,U=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],G);E++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,V=t.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=k,f++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(G),k.distance=U,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[g]=k;let $=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[g]=$.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=O,x++}g++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(F).multiplyScalar(G),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=k,_++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let $=P.shadow,V=t.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(G),k.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=k,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==_||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=_,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=g,R.rectAreaLength=_,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=E,n.version=jx++)}function l(c,h){let u=0,d=0,f=0,m=0,g=0,_=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),f++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),d++}else if(y.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function Kd(i){let e=new Qx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ey(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kd(i),e.set(s,[a])):r>=o.length?(a=new Kd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`;function iy(i,e,t){let n=new nr,s=new we,r=new we,o=new Nt,a=new wa({depthPacking:cd}),l=new Aa,c={},h=t.maxTextureSize,u={[xi]:_n,[_n]:xi,[Pt]:Pt},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(M,E,R){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==oi&&this.type===oi,U=p===oi&&this.type!==oi;for(let O=0,k=M.length;O<k;O++){let $=M[O],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||G===!0||U===!0){let de=this.type!==oi?{minFilter:Sn,magFilter:Sn}:{};V.map!==null&&V.map.dispose(),V.map=new Gn(s.x,s.y,de),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let me=V.getViewportCount();for(let de=0;de<me;de++){let pe=V.getViewport(de);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),F.viewport(o),V.updateMatrices($,de),n=V.getFrustum(),x(E,R,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===oi&&v(V,R),V.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(w,S,P)};function v(M,E){let R=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,R,f,g,null)}function y(M,E,R,w){let S=null,P=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=S.uuid,G=E.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let O=U[G];O===void 0&&(O=S.clone(),U[G]=O,E.addEventListener("dispose",T)),S=O}if(S.visible=E.visible,S.wireframe=E.wireframe,w===oi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=R}return S}function x(M,E,R,w,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===oi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let G=e.update(M),U=M.material;if(Array.isArray(U)){let O=G.groups;for(let k=0,$=O.length;k<$;k++){let V=O[k],se=U[V.materialIndex];if(se&&se.visible){let me=y(M,se,w,S);M.onBeforeShadow(i,M,E,R,G,me,V),i.renderBufferDirect(R,null,G,me,M,V),M.onAfterShadow(i,M,E,R,G,me,V)}}}else if(U.visible){let O=y(M,U,w,S);M.onBeforeShadow(i,M,E,R,G,O,null),i.renderBufferDirect(R,null,G,O,M,null),M.onAfterShadow(i,M,E,R,G,O,null)}}let F=M.children;for(let G=0,U=F.length;G<U;G++)x(F[G],E,R,w,S)}function T(M){M.target.removeEventListener("dispose",T);for(let R in c){let w=c[R],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var sy={[Oa]:ka,[Ba]:Ga,[za]:Ha,[ls]:Va,[ka]:Oa,[Ga]:Ba,[Ha]:za,[Va]:ls};function ry(i,e){function t(){let B=!1,Ce=new Nt,Le=null,Oe=new Nt(0,0,0,0);return{setMask:function(Te){Le!==Te&&!B&&(i.colorMask(Te,Te,Te,Te),Le=Te)},setLocked:function(Te){B=Te},setClear:function(Te,_e,Ue,Ke,ut){ut===!0&&(Te*=Ke,_e*=Ke,Ue*=Ke),Ce.set(Te,_e,Ue,Ke),Oe.equals(Ce)===!1&&(i.clearColor(Te,_e,Ue,Ke),Oe.copy(Ce))},reset:function(){B=!1,Le=null,Oe.set(-1,0,0,0)}}}function n(){let B=!1,Ce=!1,Le=null,Oe=null,Te=null;return{setReversed:function(_e){if(Ce!==_e){let Ue=e.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Ce=_e;let Ke=Te;Te=null,this.setClear(Ke)}},getReversed:function(){return Ce},setTest:function(_e){_e?j(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(_e){Le!==_e&&!B&&(i.depthMask(_e),Le=_e)},setFunc:function(_e){if(Ce&&(_e=sy[_e]),Oe!==_e){switch(_e){case Oa:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=_e}},setLocked:function(_e){B=_e},setClear:function(_e){Te!==_e&&(Ce&&(_e=1-_e),i.clearDepth(_e),Te=_e)},reset:function(){B=!1,Le=null,Oe=null,Te=null,Ce=!1}}}function s(){let B=!1,Ce=null,Le=null,Oe=null,Te=null,_e=null,Ue=null,Ke=null,ut=null;return{setTest:function(dt){B||(dt?j(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(dt){Ce!==dt&&!B&&(i.stencilMask(dt),Ce=dt)},setFunc:function(dt,On,ii){(Le!==dt||Oe!==On||Te!==ii)&&(i.stencilFunc(dt,On,ii),Le=dt,Oe=On,Te=ii)},setOp:function(dt,On,ii){(_e!==dt||Ue!==On||Ke!==ii)&&(i.stencilOp(dt,On,ii),_e=dt,Ue=On,Ke=ii)},setLocked:function(dt){B=dt},setClear:function(dt){ut!==dt&&(i.clearStencil(dt),ut=dt)},reset:function(){B=!1,Ce=null,Le=null,Oe=null,Te=null,_e=null,Ue=null,Ke=null,ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,v=null,y=null,x=null,T=null,M=null,E=new je(0,0,0),R=0,w=!1,S=null,P=null,F=null,G=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let se=null,me={},de=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),he=new Nt().fromArray(de),ve=new Nt().fromArray(pe);function ue(B,Ce,Le,Oe){let Te=new Uint8Array(4),_e=i.createTexture();i.bindTexture(B,_e),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Le;Ue++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Ce+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return _e}let X={};X[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ls),te(!1),Z(Nc),j(i.CULL_FACE),J(Ti);function j(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function fe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ge(B,Ce){return u[B]!==Ce?(i.bindFramebuffer(B,Ce),u[B]=Ce,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function xe(B,Ce){let Le=f,Oe=!1;if(B){Le=d.get(Ce),Le===void 0&&(Le=[],d.set(Ce,Le));let Te=B.textures;if(Le.length!==Te.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ue=Te.length;_e<Ue;_e++)Le[_e]=i.COLOR_ATTACHMENT0+_e;Le.length=Te.length,Oe=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Le)}function Ie(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let We={[Oi]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};We[ku]=i.MIN,We[Bu]=i.MAX;let L={[zu]:i.ZERO,[Vu]:i.ONE,[Gu]:i.SRC_COLOR,[la]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function J(B,Ce,Le,Oe,Te,_e,Ue,Ke,ut,dt){if(B===Ti){g===!0&&(fe(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),B!==Nu){if(B!==_||dt!==w){if((p!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,x=Oi),dt)switch(B){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,T=null,M=null,E.set(0,0,0),R=0,_=B,w=dt}return}Te=Te||Ce,_e=_e||Le,Ue=Ue||Oe,(Ce!==p||Te!==x)&&(i.blendEquationSeparate(We[Ce],We[Te]),p=Ce,x=Te),(Le!==v||Oe!==y||_e!==T||Ue!==M)&&(i.blendFuncSeparate(L[Le],L[Oe],L[_e],L[Ue]),v=Le,y=Oe,T=_e,M=Ue),(Ke.equals(E)===!1||ut!==R)&&(i.blendColor(Ke.r,Ke.g,Ke.b,ut),E.copy(Ke),R=ut),_=B,w=!1}function Q(B,Ce){B.side===Pt?fe(i.CULL_FACE):j(i.CULL_FACE);let Le=B.side===_n;Ce&&(Le=!Le),te(Le),B.blending===yi&&B.transparent===!1?J(Ti):J(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Oe=B.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function Z(B){B!==Lu?(j(i.CULL_FACE),B!==P&&(B===Nc?i.cullFace(i.BACK):B===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),P=B}function oe(B){B!==F&&(k&&i.lineWidth(B),F=B)}function ae(B,Ce,Le){B?(j(i.POLYGON_OFFSET_FILL),(G!==Ce||U!==Le)&&(i.polygonOffset(Ce,Le),G=Ce,U=Le)):fe(i.POLYGON_OFFSET_FILL)}function ee(B){B?j(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ae(B){B===void 0&&(B=i.TEXTURE0+O-1),se!==B&&(i.activeTexture(B),se=B)}function be(B,Ce,Le){Le===void 0&&(se===null?Le=i.TEXTURE0+O-1:Le=se);let Oe=me[Le];Oe===void 0&&(Oe={type:void 0,texture:void 0},me[Le]=Oe),(Oe.type!==B||Oe.texture!==Ce)&&(se!==Le&&(i.activeTexture(Le),se=Le),i.bindTexture(B,Ce||X[B]),Oe.type=B,Oe.texture=Ce)}function A(){let B=me[se];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(B){he.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),he.copy(B))}function ke(B){ve.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function Ve(B,Ce){let Le=c.get(Ce);Le===void 0&&(Le=new WeakMap,c.set(Ce,Le));let Oe=Le.get(B);Oe===void 0&&(Oe=i.getUniformBlockIndex(Ce,B.name),Le.set(B,Oe))}function De(B,Ce){let Oe=c.get(Ce).get(B);l.get(Ce)!==Oe&&(i.uniformBlockBinding(Ce,Oe,B.__bindingPointIndex),l.set(Ce,Oe))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,me={},u={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,v=null,y=null,x=null,T=null,M=null,E=new je(0,0,0),R=0,w=!1,S=null,P=null,F=null,G=null,U=null,he.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:fe,bindFramebuffer:ge,drawBuffers:xe,useProgram:Ie,setBlending:J,setMaterial:Q,setFlipSided:te,setCullFace:Z,setLineWidth:oe,setPolygonOffset:ae,setScissorTest:ee,activeTexture:Ae,bindTexture:be,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:N,texImage2D:Ee,texImage3D:ce,updateUBOMapping:Ve,uniformBlockBinding:De,texStorage2D:le,texStorage3D:ye,texSubImage2D:z,texSubImage3D:q,compressedTexSubImage2D:W,compressedTexSubImage3D:Se,scissor:Me,viewport:ke,reset:Ye}}function oy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return f?new OffscreenCanvas(A,b):zr("canvas")}function g(A,b,N){let z=1,q=be(A);if((q.width>N||q.height>N)&&(z=N/Math.max(q.width,q.height)),z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(z*q.width),Se=Math.floor(z*q.height);u===void 0&&(u=m(W,Se));let le=b?m(W,Se):u;return le.width=W,le.height=Se,le.getContext("2d").drawImage(A,0,0,W,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+W+"x"+Se+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),A;return A}function _(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,N,z,q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=b;if(b===i.RED&&(N===i.FLOAT&&(W=i.R32F),N===i.HALF_FLOAT&&(W=i.R16F),N===i.UNSIGNED_BYTE&&(W=i.R8)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.R8UI),N===i.UNSIGNED_SHORT&&(W=i.R16UI),N===i.UNSIGNED_INT&&(W=i.R32UI),N===i.BYTE&&(W=i.R8I),N===i.SHORT&&(W=i.R16I),N===i.INT&&(W=i.R32I)),b===i.RG&&(N===i.FLOAT&&(W=i.RG32F),N===i.HALF_FLOAT&&(W=i.RG16F),N===i.UNSIGNED_BYTE&&(W=i.RG8)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RG8UI),N===i.UNSIGNED_SHORT&&(W=i.RG16UI),N===i.UNSIGNED_INT&&(W=i.RG32UI),N===i.BYTE&&(W=i.RG8I),N===i.SHORT&&(W=i.RG16I),N===i.INT&&(W=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGB8UI),N===i.UNSIGNED_SHORT&&(W=i.RGB16UI),N===i.UNSIGNED_INT&&(W=i.RGB32UI),N===i.BYTE&&(W=i.RGB8I),N===i.SHORT&&(W=i.RGB16I),N===i.INT&&(W=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),N===i.UNSIGNED_INT&&(W=i.RGBA32UI),N===i.BYTE&&(W=i.RGBA8I),N===i.SHORT&&(W=i.RGBA16I),N===i.INT&&(W=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),b===i.RGBA){let Se=q?kr:ft.getTransfer(z);N===i.FLOAT&&(W=i.RGBA32F),N===i.HALF_FLOAT&&(W=i.RGBA16F),N===i.UNSIGNED_BYTE&&(W=Se===vt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(A,b){let N;return A?b===null||b===qi||b===dr?N=i.DEPTH24_STENCIL8:b===li?N=i.DEPTH32F_STENCIL8:b===ur&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===dr?N=i.DEPTH_COMPONENT24:b===li?N=i.DEPTH_COMPONENT32F:b===ur&&(N=i.DEPTH_COMPONENT16),N}function T(A,b){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Sn&&A.minFilter!==$n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){let b=A.target;b.removeEventListener("dispose",M),R(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),S(b)}function R(A){let b=n.get(A);if(b.__webglInit===void 0)return;let N=A.source,z=d.get(N);if(z){let q=z[b.__cacheKey];q.usedTimes--,q.usedTimes===0&&w(A),Object.keys(z).length===0&&d.delete(N)}n.remove(A)}function w(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let N=A.source,z=d.get(N);delete z[b.__cacheKey],o.memory.textures--}function S(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(b.__webglFramebuffer[z]))for(let q=0;q<b.__webglFramebuffer[z].length;q++)i.deleteFramebuffer(b.__webglFramebuffer[z][q]);else i.deleteFramebuffer(b.__webglFramebuffer[z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[z])}else{if(Array.isArray(b.__webglFramebuffer))for(let z=0;z<b.__webglFramebuffer.length;z++)i.deleteFramebuffer(b.__webglFramebuffer[z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let z=0;z<b.__webglColorRenderbuffer.length;z++)b.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let N=A.textures;for(let z=0,q=N.length;z<q;z++){let W=n.get(N[z]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(N[z])}n.remove(A)}let P=0;function F(){P=0}function G(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function U(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function O(A,b){let N=n.get(A);if(A.isVideoTexture&&ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let z=A.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,A,b);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function k(A,b){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){X(N,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b)}function $(A,b){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){X(N,A,b);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)}function V(A,b){let N=n.get(A);if(A.version>0&&N.__version!==A.version){j(N,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let se={[Ks]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},me={[Sn]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},de={[ud]:i.NEVER,[gd]:i.ALWAYS,[dd]:i.LESS,[jc]:i.LEQUAL,[fd]:i.EQUAL,[_d]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function pe(A,b){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$n||b.magFilter===qa||b.magFilter===_o||b.magFilter===Xi||b.minFilter===$n||b.minFilter===qa||b.minFilter===_o||b.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,se[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,me[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,me[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Sn||b.minFilter!==_o&&b.minFilter!==Xi||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function he(A,b){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));let z=b.source,q=d.get(z);q===void 0&&(q={},d.set(z,q));let W=U(b);if(W!==A.__cacheKey){q[W]===void 0&&(q[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),q[W].usedTimes++;let Se=q[A.__cacheKey];Se!==void 0&&(q[A.__cacheKey].usedTimes--,Se.usedTimes===0&&w(b)),A.__cacheKey=W,A.__webglTexture=q[W].texture}return N}function ve(A,b,N){return Math.floor(Math.floor(A/N)/b)}function ue(A,b,N,z){let W=A.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,N,z,b.data);else{W.sort((ce,Me)=>ce.start-Me.start);let Se=0;for(let ce=1;ce<W.length;ce++){let Me=W[Se],ke=W[ce],Ve=Me.start+Me.count,De=ve(ke.start,b.width,4),Ye=ve(Me.start,b.width,4);ke.start<=Ve+1&&De===Ye&&ve(ke.start+ke.count-1,b.width,4)===De?Me.count=Math.max(Me.count,ke.start+ke.count-Me.start):(++Se,W[Se]=ke)}W.length=Se+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ce=0,Me=W.length;ce<Me;ce++){let ke=W[ce],Ve=Math.floor(ke.start/4),De=Math.ceil(ke.count/4),Ye=Ve%b.width,B=Math.floor(Ve/b.width),Ce=De,Le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ye,B,Ce,Le,N,z,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function X(A,b,N){let z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(z=i.TEXTURE_3D);let q=he(A,b),W=b.source;t.bindTexture(z,A.__webglTexture,i.TEXTURE0+N);let Se=n.get(W);if(W.version!==Se.__version||q===!0){t.activeTexture(i.TEXTURE0+N);let le=ft.getPrimaries(ft.workingColorSpace),ye=b.colorSpace===Ei?null:ft.getPrimaries(b.colorSpace),Ee=b.colorSpace===Ei||le===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ce=g(b.image,!1,s.maxTextureSize);ce=Ae(b,ce);let Me=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),Ve=y(b.internalFormat,Me,ke,b.colorSpace,b.isVideoTexture);pe(z,b);let De,Ye=b.mipmaps,B=b.isVideoTexture!==!0,Ce=Se.__version===void 0||q===!0,Le=W.dataReady,Oe=T(b,ce);if(b.isDepthTexture)Ve=x(b.format===fr,b.type),Ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ve,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ce.width,ce.height,0,Me,ke,null));else if(b.isDataTexture)if(Ye.length>0){B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ve,Ye[0].width,Ye[0].height);for(let Te=0,_e=Ye.length;Te<_e;Te++)De=Ye[Te],B?Le&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,De.width,De.height,Me,ke,De.data):t.texImage2D(i.TEXTURE_2D,Te,Ve,De.width,De.height,0,Me,ke,De.data);b.generateMipmaps=!1}else B?(Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ve,ce.width,ce.height),Le&&ue(b,ce,Me,ke)):t.texImage2D(i.TEXTURE_2D,0,Ve,ce.width,ce.height,0,Me,ke,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Ve,Ye[0].width,Ye[0].height,ce.depth);for(let Te=0,_e=Ye.length;Te<_e;Te++)if(De=Ye[Te],b.format!==Tn)if(Me!==null)if(B){if(Le)if(b.layerUpdates.size>0){let Ue=oh(De.width,De.height,b.format,b.type);for(let Ke of b.layerUpdates){let ut=De.data.subarray(Ke*Ue/De.data.BYTES_PER_ELEMENT,(Ke+1)*Ue/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Ke,De.width,De.height,1,Me,ut)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,De.width,De.height,ce.depth,Me,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,Ve,De.width,De.height,ce.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,De.width,De.height,ce.depth,Me,ke,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,Ve,De.width,De.height,ce.depth,0,Me,ke,De.data)}else{B&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ve,Ye[0].width,Ye[0].height);for(let Te=0,_e=Ye.length;Te<_e;Te++)De=Ye[Te],b.format!==Tn?Me!==null?B?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,Ve,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Le&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,De.width,De.height,Me,ke,De.data):t.texImage2D(i.TEXTURE_2D,Te,Ve,De.width,De.height,0,Me,ke,De.data)}else if(b.isDataArrayTexture)if(B){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Ve,ce.width,ce.height,ce.depth),Le)if(b.layerUpdates.size>0){let Te=oh(ce.width,ce.height,b.format,b.type);for(let _e of b.layerUpdates){let Ue=ce.data.subarray(_e*Te/ce.data.BYTES_PER_ELEMENT,(_e+1)*Te/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,ce.width,ce.height,1,Me,ke,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ce.width,ce.height,ce.depth,0,Me,ke,ce.data);else if(b.isData3DTexture)B?(Ce&&t.texStorage3D(i.TEXTURE_3D,Oe,Ve,ce.width,ce.height,ce.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ce.width,ce.height,ce.depth,0,Me,ke,ce.data);else if(b.isFramebufferTexture){if(Ce)if(B)t.texStorage2D(i.TEXTURE_2D,Oe,Ve,ce.width,ce.height);else{let Te=ce.width,_e=ce.height;for(let Ue=0;Ue<Oe;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Ve,Te,_e,0,Me,ke,null),Te>>=1,_e>>=1}}else if(Ye.length>0){if(B&&Ce){let Te=be(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Oe,Ve,Te.width,Te.height)}for(let Te=0,_e=Ye.length;Te<_e;Te++)De=Ye[Te],B?Le&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Me,ke,De):t.texImage2D(i.TEXTURE_2D,Te,Ve,Me,ke,De);b.generateMipmaps=!1}else if(B){if(Ce){let Te=be(ce);t.texStorage2D(i.TEXTURE_2D,Oe,Ve,Te.width,Te.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Me,ke,ce);_(b)&&p(z),Se.__version=W.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function j(A,b,N){if(b.image.length!==6)return;let z=he(A,b),q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let W=n.get(q);if(q.version!==W.__version||z===!0){t.activeTexture(i.TEXTURE0+N);let Se=ft.getPrimaries(ft.workingColorSpace),le=b.colorSpace===Ei?null:ft.getPrimaries(b.colorSpace),ye=b.colorSpace===Ei||Se===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Me=[];for(let _e=0;_e<6;_e++)!Ee&&!ce?Me[_e]=g(b.image[_e],!0,s.maxCubemapSize):Me[_e]=ce?b.image[_e].image:b.image[_e],Me[_e]=Ae(b,Me[_e]);let ke=Me[0],Ve=r.convert(b.format,b.colorSpace),De=r.convert(b.type),Ye=y(b.internalFormat,Ve,De,b.colorSpace),B=b.isVideoTexture!==!0,Ce=W.__version===void 0||z===!0,Le=q.dataReady,Oe=T(b,ke);pe(i.TEXTURE_CUBE_MAP,b);let Te;if(Ee){B&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ye,ke.width,ke.height);for(let _e=0;_e<6;_e++){Te=Me[_e].mipmaps;for(let Ue=0;Ue<Te.length;Ue++){let Ke=Te[Ue];b.format!==Tn?Ve!==null?B?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Ke.width,Ke.height,Ve,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Ye,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Ke.width,Ke.height,Ve,De,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Ye,Ke.width,Ke.height,0,Ve,De,Ke.data)}}}else{if(Te=b.mipmaps,B&&Ce){Te.length>0&&Oe++;let _e=be(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ye,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ce){B?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Me[_e].width,Me[_e].height,Ve,De,Me[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ye,Me[_e].width,Me[_e].height,0,Ve,De,Me[_e].data);for(let Ue=0;Ue<Te.length;Ue++){let ut=Te[Ue].image[_e].image;B?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,ut.width,ut.height,Ve,De,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Ye,ut.width,ut.height,0,Ve,De,ut.data)}}else{B?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ve,De,Me[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ye,Ve,De,Me[_e]);for(let Ue=0;Ue<Te.length;Ue++){let Ke=Te[Ue];B?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,Ve,De,Ke.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Ye,Ve,De,Ke.image[_e])}}}_(b)&&p(i.TEXTURE_CUBE_MAP),W.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function fe(A,b,N,z,q,W){let Se=r.convert(N.format,N.colorSpace),le=r.convert(N.type),ye=y(N.internalFormat,Se,le,N.colorSpace),Ee=n.get(b),ce=n.get(N);if(ce.__renderTarget=b,!Ee.__hasExternalTextures){let Me=Math.max(1,b.width>>W),ke=Math.max(1,b.height>>W);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,W,ye,Me,ke,b.depth,0,Se,le,null):t.texImage2D(q,W,ye,Me,ke,0,Se,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,q,ce.__webglTexture,0,oe(b)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,q,ce.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let z=b.depthTexture,q=z&&z.isDepthTexture?z.type:null,W=x(b.stencilBuffer,q),Se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=oe(b);ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,W,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,W,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,W,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{let z=b.textures;for(let q=0;q<z.length;q++){let W=z[q],Se=r.convert(W.format,W.colorSpace),le=r.convert(W.type),ye=y(W.internalFormat,Se,le,W.colorSpace),Ee=oe(b);N&&ae(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ye,b.width,b.height):ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(b.depthTexture);z.__renderTarget=b,(!z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let q=z.__webglTexture,W=oe(b);if(b.depthTexture.format===Zs)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(b.depthTexture.format===fr)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ie(A){let b=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let z=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),z){let q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,z.removeEventListener("dispose",q)};z.addEventListener("dispose",q),b.__depthDisposeCallback=q}b.__boundDepthTexture=z}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let z=A.texture.mipmaps;z&&z.length>0?xe(b.__webglFramebuffer[0],A):xe(b.__webglFramebuffer,A)}else if(N){b.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[z]),b.__webglDepthbuffer[z]===void 0)b.__webglDepthbuffer[z]=i.createRenderbuffer(),ge(b.__webglDepthbuffer[z],A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,W)}}else{let z=A.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ge(b.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(A,b,N){let z=n.get(A);b!==void 0&&fe(z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ie(A)}function L(A){let b=A.texture,N=n.get(A),z=n.get(b);A.addEventListener("dispose",E);let q=A.textures,W=A.isWebGLCubeRenderTarget===!0,Se=q.length>1;if(Se||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=b.version,o.memory.textures++),W){N.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer[le]=[];for(let ye=0;ye<b.mipmaps.length;ye++)N.__webglFramebuffer[le][ye]=i.createFramebuffer()}else N.__webglFramebuffer[le]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)N.__webglFramebuffer[le]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Se)for(let le=0,ye=q.length;le<ye;le++){let Ee=n.get(q[le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ae(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let le=0;le<q.length;le++){let ye=q[le];N.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[le]);let Ee=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),Me=y(ye.internalFormat,Ee,ce,ye.colorSpace,A.isXRRenderTarget===!0),ke=oe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,N.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),pe(i.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)fe(N.__webglFramebuffer[le][ye],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ye);else fe(N.__webglFramebuffer[le],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);_(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,ye=q.length;le<ye;le++){let Ee=q[le],ce=n.get(Ee),Me=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),pe(Me,Ee),fe(N.__webglFramebuffer,A,Ee,i.COLOR_ATTACHMENT0+le,Me,0),_(Ee)&&p(Me)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),pe(le,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)fe(N.__webglFramebuffer[ye],A,b,i.COLOR_ATTACHMENT0,le,ye);else fe(N.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,le,0);_(b)&&p(le),t.unbindTexture()}A.depthBuffer&&Ie(A)}function J(A){let b=A.textures;for(let N=0,z=b.length;N<z;N++){let q=b[N];if(_(q)){let W=v(A),Se=n.get(q).__webglTexture;t.bindTexture(W,Se),p(W),t.unbindTexture()}}}let Q=[],te=[];function Z(A){if(A.samples>0){if(ae(A)===!1){let b=A.textures,N=A.width,z=A.height,q=i.COLOR_BUFFER_BIT,W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),le=b.length>1;if(le)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let ce=n.get(b[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,N,z,0,0,N,z,q,i.NEAREST),l===!0&&(Q.length=0,te.length=0,Q.push(i.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Q.push(W),te.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let ce=n.get(b[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function oe(A){return Math.min(s.maxSamples,A.samples)}function ae(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ee(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ae(A,b){let N=A.colorSpace,z=A.format,q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==cs&&N!==Ei&&(ft.getTransfer(N)===vt?(z!==Tn||q!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),b}function be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=We,this.setupRenderTarget=L,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ae}function ay(i,e){function t(n,s=Ei){let r,o=ft.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Zs)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Kc)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===go||n===xo||n===yo||n===vo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===_l||n===gl||n===xl||n===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===bl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===Tl||n===wl||n===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",_=new yh,p={},v=t.getContextAttributes(),y=null,x=null,T=[],M=[],E=new we,R=null,w=new $t;w.viewport=new Nt;let S=new $t;S.viewport=new Nt;let P=[w,S],F=new Ua,G=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=T[X];return j===void 0&&(j=new tr,T[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=T[X];return j===void 0&&(j=new tr,T[X]=j),j.getGripSpace()},this.getHand=function(X){let j=T[X];return j===void 0&&(j=new tr,T[X]=j),j.getHandSpace()};function O(X){let j=M.indexOf(X.inputSource);if(j===-1)return;let fe=T[j];fe!==void 0&&(fe.update(X.inputSource,X.frame,c||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let X=0;X<T.length;X++){let j=M[X];j!==null&&(M[X]=null,T[X].disconnect(j))}G=null,U=null,_.reset();for(let X in p)delete p[X];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ge=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?fr:Zs,ge=v.stencil?dr:qi);let Ie={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Gn(d.textureWidth,d.textureHeight,{format:Tn,type:Qn,depthTexture:new Kr(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(X){for(let j=0;j<X.removed.length;j++){let fe=X.removed[j],ge=M.indexOf(fe);ge>=0&&(M[ge]=null,T[ge].disconnect(fe))}for(let j=0;j<X.added.length;j++){let fe=X.added[j],ge=M.indexOf(fe);if(ge===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=M.length){M.push(fe),ge=Ie;break}else if(M[Ie]===null){M[Ie]=fe,ge=Ie;break}if(ge===-1)break}let xe=T[ge];xe&&xe.connect(fe)}}let V=new D,se=new D;function me(X,j,fe){V.setFromMatrixPosition(j.matrixWorld),se.setFromMatrixPosition(fe.matrixWorld);let ge=V.distanceTo(se),xe=j.projectionMatrix.elements,Ie=fe.projectionMatrix.elements,We=xe[14]/(xe[10]-1),L=xe[14]/(xe[10]+1),J=(xe[9]+1)/xe[5],Q=(xe[9]-1)/xe[5],te=(xe[8]-1)/xe[0],Z=(Ie[8]+1)/Ie[0],oe=We*te,ae=We*Z,ee=ge/(-te+Z),Ae=ee*-te;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ae),X.translateZ(ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xe[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let be=We+ee,A=L+ee,b=oe-Ae,N=ae+(ge-Ae),z=J*L/A*be,q=Q*L/A*be;X.projectionMatrix.makePerspective(b,N,z,q,be,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function de(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,fe=X.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),F.near=S.near=w.near=j,F.far=S.far=w.far=fe,(G!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,U=F.far),F.layers.mask=X.layers.mask|6,w.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let ge=X.parent,xe=F.cameras;de(F,ge);for(let Ie=0;Ie<xe.length;Ie++)de(xe[Ie],ge);xe.length===2?me(F,w,S):F.projectionMatrix.copy(w.projectionMatrix),pe(X,F,ge)};function pe(X,j,fe){fe===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let he=null;function ve(X,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ge=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,ge=!0);for(let L=0;L<fe.length;L++){let J=fe[L],Q=null;if(f!==null)Q=f.getViewport(J);else{let Z=u.getViewSubImage(d,J);Q=Z.viewport,L===0&&(e.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(x))}let te=P[L];te===void 0&&(te=new $t,te.layers.enable(L),te.viewport=new Nt,P[L]=te),te.matrix.fromArray(J.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(J.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(F.matrix.copy(te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ge===!0&&F.cameras.push(te)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(fe[0]);L&&L.isValid&&L.texture&&_.init(L,s.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<fe.length;L++){let J=fe[L].camera;if(J){let Q=p[J];Q||(Q=new Zr,p[J]=Q);let te=u.getCameraImage(J);Q.sourceTexture=te}}}}for(let fe=0;fe<T.length;fe++){let ge=M[fe],xe=T[fe];ge!==null&&xe!==void 0&&xe.update(ge,j,c||o)}he&&he(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let ue=new Zd;ue.setAnimationLoop(ve),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},Ms=new Zn,hy=new Ct;function uy(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,nh(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),u(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),d(_,p),p.isMeshPhysicalMaterial&&f(_,p,x)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),g(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,v,y):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===_n&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===_n&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(_.envMap.value=y,Ms.copy(x),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),_.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Ms)),_.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,v,y){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*v,_.scale.value=y*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,v){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function g(_,p){let v=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(m(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",_));let T=y.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let x=i.createBuffer(),T=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],x=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,E=x.length;M<E;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let w=0,S=R.length;w<S;w++){let P=R[w];if(f(P,M,w,T)===!0){let F=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],U=0;for(let O=0;O<G.length;O++){let k=G[O],$=g(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+U,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,x,T){let M=v.value,E=y+"_"+x;if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:T[E]=M.clone(),!0;{let R=T[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function m(v){let y=v.uniforms,x=0,T=16;for(let E=0,R=y.length;E<R;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,P=w.length;S<P;S++){let F=w[S],G=Array.isArray(F.value)?F.value:[F.value];for(let U=0,O=G.length;U<O;U++){let k=G[U],$=g(k),V=x%T,se=V%$.boundary,me=V+se;x+=se,me!==0&&T-me<$.storage&&(x+=T-me),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=$.storage}}}let M=x%T;return M>0&&(x+=T-M),v.__size=x,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function _(v){let y=v.target;y.removeEventListener("dispose",_);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Pl=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=en;let M=0,E=0,R=null,w=-1,S=null,P=new Nt,F=new Nt,G=null,U=new je(0),O=0,k=t.width,$=t.height,V=1,se=null,me=null,de=new Nt(0,0,k,$),pe=new Nt(0,0,k,$),he=!1,ve=new nr,ue=!1,X=!1,j=new Ct,fe=new D,ge=new Nt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function We(){return R===null?V:1}let L=n;function J(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){let Y="webgl2";if(L=J(Y,I),L===null)throw J(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,te,Z,oe,ae,ee,Ae,be,A,b,N,z,q,W,Se,le,ye,Ee,ce,Me,ke,Ve,De,Ye;function B(){Q=new Pg(L),Q.init(),Ve=new ay(L,Q),te=new Sg(L,Q,e,Ve),Z=new ry(L,Q),te.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),oe=new Dg(L),ae=new qx,ee=new oy(L,Q,Z,ae,te,Ve,oe),Ae=new wg(x),be=new Rg(x),A=new Bm(L),De=new bg(L,A),b=new Ig(L,A,oe,De),N=new Ng(L,b,A,oe),ce=new Fg(L,te,ee),le=new Tg(ae),z=new Xx(x,Ae,be,Q,te,De,le),q=new uy(x,ae),W=new $x,Se=new ey(Q),Ee=new vg(x,Ae,be,Z,N,f,l),ye=new iy(x,N,te),Ye=new dy(L,oe,te,Z),Me=new Mg(L,Q,oe),ke=new Lg(L,Q,oe),oe.programs=z.programs,x.capabilities=te,x.extensions=Q,x.properties=ae,x.renderLists=W,x.shadowMap=ye,x.state=Z,x.info=oe}B();let Ce=new vh(x,L);this.xr=Ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(k,$,!1))},this.getSize=function(I){return I.set(k,$)},this.setSize=function(I,Y,ne=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,$=Y,t.width=Math.floor(I*V),t.height=Math.floor(Y*V),ne===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(k*V,$*V).floor()},this.setDrawingBufferSize=function(I,Y,ne){k=I,$=Y,V=ne,t.width=Math.floor(I*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(de)},this.setViewport=function(I,Y,ne,ie){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,Y,ne,ie),Z.viewport(P.copy(de).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(pe)},this.setScissor=function(I,Y,ne,ie){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,Y,ne,ie),Z.scissor(F.copy(pe).multiplyScalar(V).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(I){Z.setScissorTest(he=I)},this.setOpaqueSort=function(I){se=I},this.setTransparentSort=function(I){me=I},this.getClearColor=function(I){return I.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ne=!0){let ie=0;if(I){let K=!1;if(R!==null){let Re=R.texture.format;K=Re===Ja||Re===ja||Re===Za}if(K){let Re=R.texture.type,Ne=Re===Qn||Re===qi||Re===ur||Re===dr||Re===$a||Re===Ka,He=Ee.getClearColor(),ze=Ee.getClearAlpha(),Qe=He.r,tt=He.g,$e=He.b;Ne?(m[0]=Qe,m[1]=tt,m[2]=$e,m[3]=ze,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=Qe,g[1]=tt,g[2]=$e,g[3]=ze,L.clearBufferiv(L.COLOR,0,g))}else ie|=L.COLOR_BUFFER_BIT}Y&&(ie|=L.DEPTH_BUFFER_BIT),ne&&(ie|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ee.dispose(),W.dispose(),Se.dispose(),ae.dispose(),Ae.dispose(),be.dispose(),N.dispose(),De.dispose(),Ye.dispose(),z.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ii),Ce.removeEventListener("sessionend",$h),es.stop()};function Le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=oe.autoReset,Y=ye.enabled,ne=ye.autoUpdate,ie=ye.needsUpdate,K=ye.type;B(),oe.autoReset=I,ye.enabled=Y,ye.autoUpdate=ne,ye.needsUpdate=ie,ye.type=K}function Te(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function _e(I){let Y=I.target;Y.removeEventListener("dispose",_e),Ue(Y)}function Ue(I){Ke(I),ae.remove(I)}function Ke(I){let Y=ae.get(I).programs;Y!==void 0&&(Y.forEach(function(ne){z.releaseProgram(ne)}),I.isShaderMaterial&&z.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,ne,ie,K,Re){Y===null&&(Y=xe);let Ne=K.isMesh&&K.matrixWorld.determinant()<0,He=up(I,Y,ne,ie,K);Z.setMaterial(ie,Ne);let ze=ne.index,Qe=1;if(ie.wireframe===!0){if(ze=b.getWireframeAttribute(ne),ze===void 0)return;Qe=2}let tt=ne.drawRange,$e=ne.attributes.position,lt=tt.start*Qe,Mt=(tt.start+tt.count)*Qe;Re!==null&&(lt=Math.max(lt,Re.start*Qe),Mt=Math.min(Mt,(Re.start+Re.count)*Qe)),ze!==null?(lt=Math.max(lt,0),Mt=Math.min(Mt,ze.count)):$e!=null&&(lt=Math.max(lt,0),Mt=Math.min(Mt,$e.count));let kt=Mt-lt;if(kt<0||kt===1/0)return;De.setup(K,ie,He,ne,ze);let At,Tt=Me;if(ze!==null&&(At=A.get(ze),Tt=ke,Tt.setIndex(At)),K.isMesh)ie.wireframe===!0?(Z.setLineWidth(ie.wireframeLinewidth*We()),Tt.setMode(L.LINES)):Tt.setMode(L.TRIANGLES);else if(K.isLine){let Ze=ie.linewidth;Ze===void 0&&(Ze=1),Z.setLineWidth(Ze*We()),K.isLineSegments?Tt.setMode(L.LINES):K.isLineLoop?Tt.setMode(L.LINE_LOOP):Tt.setMode(L.LINE_STRIP)}else K.isPoints?Tt.setMode(L.POINTS):K.isSprite&&Tt.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Tt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ze=K._multiDrawStarts,Lt=K._multiDrawCounts,pt=K._multiDrawCount,Rn=ze?A.get(ze).bytesPerElement:1,Ds=ae.get(ie).currentProgram.getUniforms();for(let Pn=0;Pn<pt;Pn++)Ds.setValue(L,"_gl_DrawID",Pn),Tt.render(Ze[Pn]/Rn,Lt[Pn])}else if(K.isInstancedMesh)Tt.renderInstances(lt,kt,K.count);else if(ne.isInstancedBufferGeometry){let Ze=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Lt=Math.min(ne.instanceCount,Ze);Tt.renderInstances(lt,kt,Lt)}else Tt.render(lt,kt)};function ut(I,Y,ne){I.transparent===!0&&I.side===Pt&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,Lo(I,Y,ne),I.side=xi,I.needsUpdate=!0,Lo(I,Y,ne),I.side=Pt):Lo(I,Y,ne)}this.compile=function(I,Y,ne=null){ne===null&&(ne=I),p=Se.get(ne),p.init(Y),y.push(p),ne.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),I!==ne&&I.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ie=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Re=K.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){let He=Re[Ne];ut(He,ne,K),ie.add(He)}else ut(Re,ne,K),ie.add(Re)}),p=y.pop(),ie},this.compileAsync=function(I,Y,ne=null){let ie=this.compile(I,Y,ne);return new Promise(K=>{function Re(){if(ie.forEach(function(Ne){ae.get(Ne).currentProgram.isReady()&&ie.delete(Ne)}),ie.size===0){K(I);return}setTimeout(Re,10)}Q.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let dt=null;function On(I){dt&&dt(I)}function ii(){es.stop()}function $h(){es.start()}let es=new Zd;es.setAnimationLoop(On),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(I){dt=I,Ce.setAnimationLoop(I),I===null?es.stop():es.start()},Ce.addEventListener("sessionstart",ii),Ce.addEventListener("sessionend",$h),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Y),Y=Ce.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Y,R),p=Se.get(I,y.length),p.init(Y),y.push(p),j.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ve.setFromProjectionMatrix(j,Yn,Y.reversedDepth),X=this.localClippingEnabled,ue=le.init(this.clippingPlanes,X),_=W.get(I,v.length),_.init(),v.push(_),Ce.enabled===!0&&Ce.isPresenting===!0){let Re=x.xr.getDepthSensingMesh();Re!==null&&Yl(Re,Y,-1/0,x.sortObjects)}Yl(I,Y,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(se,me),Ie=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ie&&Ee.addToRenderList(_,I),this.info.render.frame++,ue===!0&&le.beginShadows();let ne=p.state.shadowsArray;ye.render(ne,I,Y),ue===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=_.opaque,K=_.transmissive;if(p.setupLights(),Y.isArrayCamera){let Re=Y.cameras;if(K.length>0)for(let Ne=0,He=Re.length;Ne<He;Ne++){let ze=Re[Ne];Zh(ie,K,I,ze)}Ie&&Ee.render(I);for(let Ne=0,He=Re.length;Ne<He;Ne++){let ze=Re[Ne];Kh(_,I,ze,ze.viewport)}}else K.length>0&&Zh(ie,K,I,Y),Ie&&Ee.render(I),Kh(_,I,Y);R!==null&&E===0&&(ee.updateMultisampleRenderTarget(R),ee.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(x,I,Y),De.resetDefaultState(),w=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ue===!0&&le.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?_=v[v.length-1]:_=null};function Yl(I,Y,ne,ie){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ve.intersectsSprite(I)){ie&&ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ne=N.update(I),He=I.material;He.visible&&_.push(I,Ne,He,ne,ge.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ve.intersectsObject(I))){let Ne=N.update(I),He=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ge.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ge.copy(Ne.boundingSphere.center)),ge.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(He)){let ze=Ne.groups;for(let Qe=0,tt=ze.length;Qe<tt;Qe++){let $e=ze[Qe],lt=He[$e.materialIndex];lt&&lt.visible&&_.push(I,Ne,lt,ne,ge.z,$e)}}else He.visible&&_.push(I,Ne,He,ne,ge.z,null)}}let Re=I.children;for(let Ne=0,He=Re.length;Ne<He;Ne++)Yl(Re[Ne],Y,ne,ie)}function Kh(I,Y,ne,ie){let K=I.opaque,Re=I.transmissive,Ne=I.transparent;p.setupLightsView(ne),ue===!0&&le.setGlobalState(x.clippingPlanes,ne),ie&&Z.viewport(P.copy(ie)),K.length>0&&Io(K,Y,ne),Re.length>0&&Io(Re,Y,ne),Ne.length>0&&Io(Ne,Y,ne),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Zh(I,Y,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Gn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ai:Qn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Re=p.state.transmissionRenderTarget[ie.id],Ne=ie.viewport||P;Re.setSize(Ne.z*x.transmissionResolutionScale,Ne.w*x.transmissionResolutionScale);let He=x.getRenderTarget(),ze=x.getActiveCubeFace(),Qe=x.getActiveMipmapLevel();x.setRenderTarget(Re),x.getClearColor(U),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Ie&&Ee.render(ne);let tt=x.toneMapping;x.toneMapping=wi;let $e=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),ue===!0&&le.setGlobalState(x.clippingPlanes,ie),Io(I,ne,ie),ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re),Q.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Mt=0,kt=Y.length;Mt<kt;Mt++){let At=Y[Mt],Tt=At.object,Ze=At.geometry,Lt=At.material,pt=At.group;if(Lt.side===Pt&&Tt.layers.test(ie.layers)){let Rn=Lt.side;Lt.side=_n,Lt.needsUpdate=!0,jh(Tt,ne,ie,Ze,Lt,pt),Lt.side=Rn,Lt.needsUpdate=!0,lt=!0}}lt===!0&&(ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re))}x.setRenderTarget(He,ze,Qe),x.setClearColor(U,O),$e!==void 0&&(ie.viewport=$e),x.toneMapping=tt}function Io(I,Y,ne){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Re=I.length;K<Re;K++){let Ne=I[K],He=Ne.object,ze=Ne.geometry,Qe=Ne.group,tt=Ne.material;tt.allowOverride===!0&&ie!==null&&(tt=ie),He.layers.test(ne.layers)&&jh(He,Y,ne,ze,tt,Qe)}}function jh(I,Y,ne,ie,K,Re){I.onBeforeRender(x,Y,ne,ie,K,Re),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(x,Y,ne,ie,I,Re),K.transparent===!0&&K.side===Pt&&K.forceSinglePass===!1?(K.side=_n,K.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,K,I,Re),K.side=xi,K.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,K,I,Re),K.side=Pt):x.renderBufferDirect(ne,Y,ie,K,I,Re),I.onAfterRender(x,Y,ne,ie,K,Re)}function Lo(I,Y,ne){Y.isScene!==!0&&(Y=xe);let ie=ae.get(I),K=p.state.lights,Re=p.state.shadowsArray,Ne=K.state.version,He=z.getParameters(I,K.state,Re,Y,ne),ze=z.getProgramCacheKey(He),Qe=ie.programs;ie.environment=I.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(I.isMeshStandardMaterial?be:Ae).get(I.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",_e),Qe=new Map,ie.programs=Qe);let tt=Qe.get(ze);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===Ne)return Qh(I,He),tt}else He.uniforms=z.getUniforms(I),I.onBeforeCompile(He,x),tt=z.acquireProgram(He,ze),Qe.set(ze,tt),ie.uniforms=He.uniforms;let $e=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($e.clippingPlanes=le.uniform),Qh(I,He),ie.needsLights=fp(I),ie.lightsStateVersion=Ne,ie.needsLights&&($e.ambientLightColor.value=K.state.ambient,$e.lightProbe.value=K.state.probe,$e.directionalLights.value=K.state.directional,$e.directionalLightShadows.value=K.state.directionalShadow,$e.spotLights.value=K.state.spot,$e.spotLightShadows.value=K.state.spotShadow,$e.rectAreaLights.value=K.state.rectArea,$e.ltc_1.value=K.state.rectAreaLTC1,$e.ltc_2.value=K.state.rectAreaLTC2,$e.pointLights.value=K.state.point,$e.pointLightShadows.value=K.state.pointShadow,$e.hemisphereLights.value=K.state.hemi,$e.directionalShadowMap.value=K.state.directionalShadowMap,$e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$e.spotShadowMap.value=K.state.spotShadowMap,$e.spotLightMatrix.value=K.state.spotLightMatrix,$e.spotLightMap.value=K.state.spotLightMap,$e.pointShadowMap.value=K.state.pointShadowMap,$e.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function Jh(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=_r.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Qh(I,Y){let ne=ae.get(I);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function up(I,Y,ne,ie,K){Y.isScene!==!0&&(Y=xe),ee.resetTextureUnits();let Re=Y.fog,Ne=ie.isMeshStandardMaterial?Y.environment:null,He=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cs,ze=(ie.isMeshStandardMaterial?be:Ae).get(ie.envMap||Ne),Qe=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),$e=!!ne.morphAttributes.position,lt=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,kt=wi;ie.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=x.toneMapping);let At=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Tt=At!==void 0?At.length:0,Ze=ae.get(ie),Lt=p.state.lights;if(ue===!0&&(X===!0||I!==S)){let un=I===S&&ie.id===w;le.setState(ie,I,un)}let pt=!1;ie.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Lt.state.version||Ze.outputColorSpace!==He||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==ze||ie.fog===!0&&Ze.fog!==Re||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==le.numPlanes||Ze.numIntersection!==le.numIntersection)||Ze.vertexAlphas!==Qe||Ze.vertexTangents!==tt||Ze.morphTargets!==$e||Ze.morphNormals!==lt||Ze.morphColors!==Mt||Ze.toneMapping!==kt||Ze.morphTargetsCount!==Tt)&&(pt=!0):(pt=!0,Ze.__version=ie.version);let Rn=Ze.currentProgram;pt===!0&&(Rn=Lo(ie,Y,K));let Ds=!1,Pn=!1,Er=!1,Dt=Rn.getUniforms(),kn=Ze.uniforms;if(Z.useProgram(Rn.program)&&(Ds=!0,Pn=!0,Er=!0),ie.id!==w&&(w=ie.id,Pn=!0),Ds||S!==I){Z.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(L,"projectionMatrix",I.projectionMatrix),Dt.setValue(L,"viewMatrix",I.matrixWorldInverse);let Mn=Dt.map.cameraPosition;Mn!==void 0&&Mn.setValue(L,fe.setFromMatrixPosition(I.matrixWorld)),te.logarithmicDepthBuffer&&Dt.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Dt.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Pn=!0,Er=!0)}if(K.isSkinnedMesh){Dt.setOptional(L,K,"bindMatrix"),Dt.setOptional(L,K,"bindMatrixInverse");let un=K.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Dt.setValue(L,"boneTexture",un.boneTexture,ee))}K.isBatchedMesh&&(Dt.setOptional(L,K,"batchingTexture"),Dt.setValue(L,"batchingTexture",K._matricesTexture,ee),Dt.setOptional(L,K,"batchingIdTexture"),Dt.setValue(L,"batchingIdTexture",K._indirectTexture,ee),Dt.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&Dt.setValue(L,"batchingColorTexture",K._colorsTexture,ee));let Bn=ne.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ce.update(K,ne,Rn),(Pn||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,Dt.setValue(L,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(kn.envMap.value=ze,kn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(kn.envMapIntensity.value=Y.environmentIntensity),Pn&&(Dt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&dp(kn,Er),Re&&ie.fog===!0&&q.refreshFogUniforms(kn,Re),q.refreshMaterialUniforms(kn,ie,V,$,p.state.transmissionRenderTarget[I.id]),_r.upload(L,Jh(Ze),kn,ee)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(_r.upload(L,Jh(Ze),kn,ee),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Dt.setValue(L,"center",K.center),Dt.setValue(L,"modelViewMatrix",K.modelViewMatrix),Dt.setValue(L,"normalMatrix",K.normalMatrix),Dt.setValue(L,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let un=ie.uniformsGroups;for(let Mn=0,$l=un.length;Mn<$l;Mn++){let ts=un[Mn];Ye.update(ts,Rn),Ye.bind(ts,Rn)}}return Rn}function dp(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function fp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,Y,ne){let ie=ae.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ae.get(I.texture).__webglTexture=Y,ae.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let ne=ae.get(I);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0};let pp=L.createFramebuffer();this.setRenderTarget=function(I,Y=0,ne=0){R=I,M=Y,E=ne;let ie=!0,K=null,Re=!1,Ne=!1;if(I){let ze=ae.get(I);if(ze.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),ie=!1;else if(ze.__webglFramebuffer===void 0)ee.setupRenderTarget(I);else if(ze.__hasExternalTextures)ee.rebindTextures(I,ae.get(I.texture).__webglTexture,ae.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $e=I.depthTexture;if(ze.__boundDepthTexture!==$e){if($e!==null&&ae.has($e)&&(I.width!==$e.image.width||I.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);let tt=ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?K=tt[Y][ne]:K=tt[Y],Re=!0):I.samples>0&&ee.useMultisampledRTT(I)===!1?K=ae.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?K=tt[ne]:K=tt,P.copy(I.viewport),F.copy(I.scissor),G=I.scissorTest}else P.copy(de).multiplyScalar(V).floor(),F.copy(pe).multiplyScalar(V).floor(),G=he;if(ne!==0&&(K=pp),Z.bindFramebuffer(L.FRAMEBUFFER,K)&&ie&&Z.drawBuffers(I,K),Z.viewport(P),Z.scissor(F),Z.setScissorTest(G),Re){let ze=ae.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ze.__webglTexture,ne)}else if(Ne){let ze=Y;for(let Qe=0;Qe<I.textures.length;Qe++){let tt=ae.get(I.textures[Qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,ne,ze)}}else if(I!==null&&ne!==0){let ze=ae.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,ne)}w=-1},this.readRenderTargetPixels=function(I,Y,ne,ie,K,Re,Ne,He=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){Z.bindFramebuffer(L.FRAMEBUFFER,ze);try{let Qe=I.textures[He],tt=Qe.format,$e=Qe.type;if(!te.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ie&&ne>=0&&ne<=I.height-K&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+He),L.readPixels(Y,ne,ie,K,Ve.convert(tt),Ve.convert($e),Re))}finally{let Qe=R!==null?ae.get(R).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ne,ie,K,Re,Ne,He=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze)if(Y>=0&&Y<=I.width-ie&&ne>=0&&ne<=I.height-K){Z.bindFramebuffer(L.FRAMEBUFFER,ze);let Qe=I.textures[He],tt=Qe.format,$e=Qe.type;if(!te.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.bufferData(L.PIXEL_PACK_BUFFER,Re.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+He),L.readPixels(Y,ne,ie,K,Ve.convert(tt),Ve.convert($e),0);let Mt=R!==null?ae.get(R).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Mt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yd(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Re),L.deleteBuffer(lt),L.deleteSync(kt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,ne=0){let ie=Math.pow(2,-ne),K=Math.floor(I.image.width*ie),Re=Math.floor(I.image.height*ie),Ne=Y!==null?Y.x:0,He=Y!==null?Y.y:0;ee.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,ne,0,0,Ne,He,K,Re),Z.unbindTexture()};let mp=L.createFramebuffer(),_p=L.createFramebuffer();this.copyTextureToTexture=function(I,Y,ne=null,ie=null,K=0,Re=null){Re===null&&(K!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=K,K=0):Re=0);let Ne,He,ze,Qe,tt,$e,lt,Mt,kt,At=I.isCompressedTexture?I.mipmaps[Re]:I.image;if(ne!==null)Ne=ne.max.x-ne.min.x,He=ne.max.y-ne.min.y,ze=ne.isBox3?ne.max.z-ne.min.z:1,Qe=ne.min.x,tt=ne.min.y,$e=ne.isBox3?ne.min.z:0;else{let Bn=Math.pow(2,-K);Ne=Math.floor(At.width*Bn),He=Math.floor(At.height*Bn),I.isDataArrayTexture?ze=At.depth:I.isData3DTexture?ze=Math.floor(At.depth*Bn):ze=1,Qe=0,tt=0,$e=0}ie!==null?(lt=ie.x,Mt=ie.y,kt=ie.z):(lt=0,Mt=0,kt=0);let Tt=Ve.convert(Y.format),Ze=Ve.convert(Y.type),Lt;Y.isData3DTexture?(ee.setTexture3D(Y,0),Lt=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ee.setTexture2DArray(Y,0),Lt=L.TEXTURE_2D_ARRAY):(ee.setTexture2D(Y,0),Lt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let pt=L.getParameter(L.UNPACK_ROW_LENGTH),Rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ds=L.getParameter(L.UNPACK_SKIP_PIXELS),Pn=L.getParameter(L.UNPACK_SKIP_ROWS),Er=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,At.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$e);let Dt=I.isDataArrayTexture||I.isData3DTexture,kn=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Bn=ae.get(I),un=ae.get(Y),Mn=ae.get(Bn.__renderTarget),$l=ae.get(un.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let ts=0;ts<ze;ts++)Dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(I).__webglTexture,K,$e+ts),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(Y).__webglTexture,Re,kt+ts)),L.blitFramebuffer(Qe,tt,Ne,He,lt,Mt,Ne,He,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||I.isRenderTargetTexture||ae.has(I)){let Bn=ae.get(I),un=ae.get(Y);Z.bindFramebuffer(L.READ_FRAMEBUFFER,mp),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,_p);for(let Mn=0;Mn<ze;Mn++)Dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,K,$e+Mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,K),kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,Re,kt+Mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,Re),K!==0?L.blitFramebuffer(Qe,tt,Ne,He,lt,Mt,Ne,He,L.COLOR_BUFFER_BIT,L.NEAREST):kn?L.copyTexSubImage3D(Lt,Re,lt,Mt,kt+Mn,Qe,tt,Ne,He):L.copyTexSubImage2D(Lt,Re,lt,Mt,Qe,tt,Ne,He);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else kn?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Lt,Re,lt,Mt,kt,Ne,He,ze,Tt,Ze,At.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,Re,lt,Mt,kt,Ne,He,ze,Tt,At.data):L.texSubImage3D(Lt,Re,lt,Mt,kt,Ne,He,ze,Tt,Ze,At):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Re,lt,Mt,Ne,He,Tt,Ze,At.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Re,lt,Mt,At.width,At.height,Tt,At.data):L.texSubImage2D(L.TEXTURE_2D,Re,lt,Mt,Ne,He,Tt,Ze,At);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ds),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Er),Re===0&&Y.generateMipmaps&&L.generateMipmap(Lt),Z.unbindTexture()},this.initRenderTarget=function(I){ae.get(I).__webglFramebuffer===void 0&&ee.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ee.setTextureCube(I,0):I.isData3DTexture?ee.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ee.setTexture2DArray(I,0):ee.setTexture2D(I,0),Z.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,Z.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var tf={type:"change"},Th={type:"start"},sf={type:"end"},Ll=new vi,nf=new ln,fy=Math.cos(70*eh.DEG2RAD),Xt=new D,wn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6,Dl=class extends po{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lr,this._sphericalDelta=new lr,this._scale=1,this._panOffset=new D,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new D,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=my.bind(this),this._onPointerDown=py.bind(this),this._onPointerUp=_y.bind(this),this._onContextMenu=Sy.bind(this),this._onMouseWheel=yy.bind(this),this._onKeyDown=vy.bind(this),this._onTouchStart=by.bind(this),this._onTouchMove=My.bind(this),this._onMouseDown=gy.bind(this),this._onMouseMove=xy.bind(this),this._interceptControlDown=Ty.bind(this),this._interceptControlUp=wy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tf),this.update(),this.state=St.NONE}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<fy?this.object.lookAt(this.target):(nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(nf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function py(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function my(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _y(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sf),this.state=St.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Th)}function xy(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yy(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sf))}function vy(i){this.enabled!==!1&&this._handleKeyDown(i)}function by(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Th)}function My(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function Sy(i){this.enabled!==!1&&i.preventDefault()}function Ty(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var{sin:xt,cos:gn,PI:Xe,abs:Jt,sqrt:of,pow:af,exp:Mo,min:lf,max:ws}=Math,Pe=(i,e,t)=>i+(e-i)*t,cf=(i,e=0,t=1)=>lf(t,ws(e,i));function at(i,e,t){let n=cf((t-i)/(e-i));return n*n*(3-2*n)}function Ki(i,e){let t=i.length,n=i.map((r,o)=>(e[o+1]-e[o])/(i[o+1]-r)),s=i.map((r,o)=>{if(!o)return n[0];if(o===t-1)return n[o-1];let a=n[o-1],l=n[o];return a*l<=0?0:2*a*l/(a+l)});return r=>{if(r<=i[0])return e[0];if(r>=i[t-1])return e[t-1];let o=0;for(;i[o+1]<r;)o++;let a=i[o+1]-i[o],l=(r-i[o])/a;return Pe(e[o],e[o+1],l*l*(3-2*l))+l*(1-l)*a*((1-l)*s[o]-l*s[o+1])}}function nt(i,e){let t=new _t;return t.name=e,i.add(t),t}function yr(i,e,t,n){let s=new Be(t,n);return s.name=e,i.add(s),s}var mt=(i,e,t,n,s={})=>new oo({name:i,color:e,metalness:t,roughness:n,side:Pt,...s});function et(i,e,t,n,s,r,o=!1){let a=new ct,l=[],c=[],h=[];for(let u=0;u<=s;u++)for(let d=0;d<=n;d++){let f=d/n,m=u/s;l.push(...r(f,m)),c.push(f,m);let g=u*(n+1)+d,_=g+1,p=_+n+1,v=p-1;d<n&&u<s&&(o?h.push(g,v,_,_,v,p):h.push(g,_,v,v,_,p))}return a.setAttribute("position",new Je(l,3)),a.setAttribute("uv",new Je(c,2)),a.setIndex(h),a.computeVertexNormals(),yr(i,e,a,t)}function wt(i,e,t,n,s,r=0,o=8,a=!1){let l=new mn(s.map(c=>new D(...c)),a);return yr(i,e,new Si(l,r||ws(8,s.length*2),n,o,a),t)}function Nn(i,e,t,n,s){let r=yr(i,e,new Mi(1,32,18),t);return r.position.set(...n),r.scale.set(...s),r}function rt(i,e,t,n,s){let r=yr(i,e,new nn(...s),t);return r.position.set(...n),r}var Gt=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i,n));function $i(i,e,t,n=null){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new ds(s);return o.colorSpace=en,o.anisotropy=8,n&&(o.wrapS=o.wrapT=Ks,o.repeat.set(...n)),o}function hf(){let i=mt("Rosso Rubino \u2022 2K clear",9177638,.61,.266,{clearcoat:1,clearcoatRoughness:.068}),e=mt("Smoked canopy",460557,.62,.123,{clearcoat:.8,clearcoatRoughness:.061}),t=mt("Satin composite",1052949,.18,.38),n=mt("Panel gaps",394761,.06,.52),s=mt("Ivory enamel",16315890,.12,.29,{clearcoat:.94,clearcoatRoughness:.105}),r=mt("Copper pinstripe",16742712,.25,.29,{clearcoat:1,clearcoatRoughness:.13}),o=mt("Brushed titanium",9343902,.9,.22),a=mt("Inside duct",197381,.08,.85),l=mt("Daytime running light",15399679,.05,.22,{emissive:13956863,emissiveIntensity:4}),c=mt("Twill 2x2 \u2022 lacquered carbon",11382195,.74,.33,{clearcoat:.19,clearcoatRoughness:.23,map:$i(128,128,(u,d,f)=>{for(let m=0;m<16;m++)for(let g=0;g<16;g++){let _=(m+g)%4<2,p=m*8,v=g*8,y=u.createLinearGradient(p,v,p+(_?8:0),v+(_?0:8));y.addColorStop(0,"#101014"),y.addColorStop(.48,_?"#34363a":"#232427"),y.addColorStop(1,"#161619"),u.fillStyle=y,u.fillRect(p,v,8,8)}},[9,4])}),h=mt("Expanded honeycomb",16777215,.65,.58,{specularIntensity:.08,map:$i(512,444,u=>{u.fillStyle="#060608",u.fillRect(0,0,512,444),u.lineWidth=3,u.strokeStyle="#34353b";for(let d=-1;d<18;d++)for(let f=-1;f<10;f++){u.beginPath();for(let m=0;m<=6;m++){let g=m*Xe/3;u.lineTo(32*d+64/3*gn(g),55.5*(f+d%2*.5)+18.5*xt(g))}u.stroke()}},[1.8,1.6])});return{paint:i,glass:e,black:t,seam:n,white:s,orange:r,alloy:o,dark:a,led:l,carbon:c,meshMat:h}}var rf=[[-2.29,.879,.883,.89,.903,.921,.934,.938,.927,.901,.858],[-2.1,.912,.915,.925,.935,.95,.967,.972,.963,.929,.866],[-1.7,.949,.949,.947,.942,.962,.994,1,.983,.946,.871],[-1.37,.973,.966,.954,.94,.952,.992,1.003,.983,.948,.88],[-1.06,1.017,1.009,.971,.929,.929,.958,.967,.95,.913,.861],[-.78,1.075,1.054,1.011,.954,.902,.901,.904,.888,.858,.809],[-.54,1.136,1.122,1.074,.996,.907,.878,.868,.855,.827,.776],[-.3,1.206,1.183,1.138,1.045,.927,.875,.861,.846,.819,.77],[0,1.232,1.211,1.15,1.038,.921,.868,.851,.837,.813,.766],[.21,1.208,1.181,1.102,.997,.895,.858,.846,.835,.811,.765],[.45,1.127,1.088,1.021,.935,.865,.851,.847,.836,.813,.773],[.71,.998,.964,.915,.86,.84,.851,.856,.849,.826,.788],[.95,.856,.832,.808,.807,.844,.873,.882,.872,.844,.802],[1.19,.783,.765,.752,.777,.849,.903,.914,.9,.865,.813],[1.43,.725,.704,.693,.744,.843,.912,.925,.9,.863,.806],[1.64,.653,.643,.637,.692,.794,.858,.873,.853,.813,.757],[1.87,.567,.555,.565,.604,.682,.739,.748,.732,.703,.66],[2.06,.467,.477,.499,.522,.554,.58,.592,.586,.565,.545],[2.17,.405,.417,.435,.457,.481,.498,.511,.503,.488,.47],[2.23,.337,.365,.388,.403,.426,.444,.451,.438,.425,.406]],uf=[0,.26,.43,.56,.68,.78,.86,.93,.98,1],Ay=uf.map((i,e)=>Ki(rf.map(t=>t[0]),rf.map(t=>t[e+1]))),qt=Ki([-2.29,-2.04,-1.58,-1.31,-1.09,-.75,-.3,.12,.58,.92,1.24,1.52,1.78,1.99,2.23],[.987,1.035,1.059,1.054,1.041,1.004,.957,.948,.963,1.004,1.034,1.038,1.025,.995,.938]),df=i=>-2.29+.14*i**4,Fl=i=>2.27-.211*(of(45e-5+i*i)-.021213)-.081*i**4;function As(i,e){let t=at(2.151,2.23,i);return i+at(-1.85,-2.29,i)*.14*e**4+at(1.635,2.23,i)*(Fl(e)-2.23)+.015*t*(1-t)}function Zi(i,e){let t=Jt(e)/qt(i),n=Ay.map(c=>c(i)),s=Ki([-.26,...uf],[n[1],...n])(t),r=.017*at(1.56,1.99,i)*at(2.23,2.05,i)*at(.52,.94,t),o=at(2.12,2.23,i)*(.017*at(.25,0,Jt(e))-.023*at(.16,.55,Jt(e))),a=-.048*Mo(-(((i-1.26)/.31)**2))*at(.55,.18,t),l=.036*Mo(-(((i-2.02)/.145)**2))*at(.75,.33,t);return s+r-o+a+l-.014*at(2.17,2.23,i)**2-.018*at(-2.21,-2.29,i)**2}function ff(i,e){let t=i;for(let n=0;n<6;n++)t+=i-As(t,e);return Zi(t,e)}var yt=(i,e,t=0)=>[As(i,e),Zi(i,e)+t,e],So=i=>.143+.046*at(-1.35,-2.29,i)+.02*at(1.68,2.23,i);function pf(i){let e=Jt(Jt(i)-1.46),t=.396;return e<=t?.368+of(ws(0,t*t-e*e)):.368-.25*at(t,t+.043,e)}function Ey(i,e){return at(-1.022,-.89,i)*at(-.3,-.44,i)*at(.213,.31,e)*at(.768,.655,e)}function Qt(i,e,t=1,n=0){let s=Zi(i,qt(i)),r=cf((s-e)/(s-So(i))),o=at(1.21,.78,Jt(i)),a=at(.98,1.27,Jt(i))*at(2.13,1.83,Jt(i)),l=qt(i)+.008*xt(lf(1,r*7)*Xe)-(.028+.062*o)*xt(r*Xe)**1.5*(1-.85*a);return l-=.034*at(.8,1,r)*(1-o)+.108*Ey(i,e),l+=.007*Mo(-((r-.235)**2)/.003)*o,[As(i,qt(i)),e,t*(l+n)]}function mf(i,e){let{paint:t,black:n,carbon:s,dark:r,seam:o,meshMat:a,alloy:l}=e,c=nt(i,"01  |  Carbon monocoque & coachwork");et(c,"K1 \u2022 crown / fenders",t,236,128,(h,u)=>{let d=Pe(-2.29,2.23,h);return yt(d,(2*u-1)*qt(d))},!0);for(let h of[-1,1]){let f=function(y,x){let T=As(y,qt(y)),M=Pe(ws(So(y),pf(T)),Zi(y,qt(y)),x);return Qt(y,M,h)},u=nt(c,h>0?"Starboard":"Port"),d=y=>Pe(-2.29,2.23,y);et(u,"Rolled quarter / waist",t,560,40,(y,x)=>f(d(y),x),h<0),et(u,"Sill return and wheel liners",n,560,8,(y,x)=>{let[T,M,E]=f(d(y),0),R=at(.46,.388,Jt(Jt(T)-1.46));return[T,M-.008*x,Pe(E,(.656+.052*R)*h,x)]},h>0);for(let y of[-1.46,1.46]){et(u,"Inner wheelhouse",r,72,5,(T,M)=>{let E=(.5-T)*Xe*1.46,R=.388-.387*M;return[y+R*xt(E),.368+R*gn(E),h*.702]},h>0);let x=Gt(140,T=>{let M=y-.448+.896*T;for(let E=0;E<8;E++)M+=y-.448+.896*T-As(M,qt(M));return f(M,0)});wt(u,"Wheel opening \u2022 rolled lip",t,.006,x,160)}et(u,"Aero sill",s,58,10,(y,x)=>{let T=Pe(-1.02,1.02,y),M=x*2*Xe;return[T,.123+.032*xt(M),h*(qt(T)-.024+.058*gn(M))]},h<0),et(u,"Rocker / knife edge",n,56,4,(y,x)=>[Pe(-1.017,1.017,y),.094+.009*x,h*(.795+(.196+.04*(y-.5)**2)*x+.028*(2*y-1)**2)],h>0);for(let y of[!0,!1]){let x=E=>y?.737+.062*at(.16,.58,E):-.311-.069*at(.17,.5,E)-.086*at(.51,.81,E),T=Gt(48,E=>{let R=Pe(.163,.766,E);return Qt(x(R),R,h,.002)}),M=x(.766);T=T.concat(Gt(22,E=>yt(M-(y?.03:.13)*E,h*qt(M-(y?.03:.13)*E)*(1-.185*E),.0018))),wt(u,"Vertical door shut",o,.0029,T)}wt(u,"Sill shut",o,.003,Gt(48,y=>Qt(Pe(-.312,.738,y),.163,h,.002)));let m=Qt(-.07,.767,h,.006);Nn(u,"Handle gasket",o,m,[.113,.018,.009]),Nn(u,"Flush pull",t,[m[0],m[1],m[2]+h*.003],[.106,.014,.009]);let g=Ki([0,.45,1],[.305,.222,.282]),_=Ki([0,.31,.84,1],[.468,.717,.693,.548]),p=(y,x,T)=>{let M=Pe(-1.003,-.37,y),E=Pe(g(y),_(y),x);return Qt(M,E,h,T)};et(u,"Side intake \u2022 core",a,54,30,(y,x)=>p(y,x,.005),h<0);for(let y of[0,1])et(u,"Inlet return",s,54,6,(x,T)=>p(x,y+(.44-y)*.22*T,.007+.031*T*xt(Xe*x)),h<0);let v=(y,x)=>{let T=Pe(-1.007,-.364,y),M=.385+.128*y+.006*xt(y*Xe),E=Pe(1.015,.889,y)+.017*xt(y*Xe);return[T,M+.004*x,h*Pe(Jt(Qt(T,M,h)[2])-.014,E,x)]};et(u,"Inlet splitter plane",n,45,10,v,h>0),wt(u,"Intake vane \u2022 painted edge",t,.009,Gt(40,y=>v(y,1))),et(u,"Front wheel extractor",r,20,14,(y,x)=>Qt(.842+.182*y,.42+.207*x-.032*y,h,.005),h<0);for(let y=0;y<3;y++)et(u,"Extractor vane",s,16,5,(x,T)=>Qt(.845+.176*x,.441+y*.06+.032*T-.031*x,h,.009+.021*T),h<0)}rt(c,"Tub \u2022 dark undertray",n,[0,.143,0],[4.08,.092,1.23]),rt(c,"Carbon floor \u2022 flat diffuser feed",s,[0,.118,0],[2.034,.048,1.78]);for(let h of[-1,1]){let u=h>0?2.23:-2.29;et(c,h>0?"Nose \u2022 pointed bumper":"Transom",t,132,30,(d,f)=>{let m=2*d-1,g=m*qt(u),_=Qt(u,Pe(So(u),Zi(u,qt(u)),f)),p=at(.79,1,Jt(m)),v=.017*xt(Xe*f**5)-.028*(1-f)**2;return[As(u,g)+h*v*(1-p),Pe(So(u),Zi(u,g),f),g+m*(_[2]-qt(u))*p]},h>0)}}function _f(i,e){let{paint:t,glass:n,seam:s,carbon:r,black:o,alloy:a,dark:l}=e,c=nt(i,"02  |  Glazing / roof / mirrors"),h=(m,g)=>{let _=2*m-1,p=Jt(_),v=_*(.404+.112*g)*(.971+.029*xt(Xe*g));return yt(Pe(.146+.032*p**4,.965-.242*p**3.7,g),v,.004)};et(c,"Panoramic laminated windscreen",n,68,52,h);for(let m of[0,1])wt(c,"Screen seal",s,.004,Gt(62,g=>h(g,m)));for(let m of[0,1])wt(c,"A-pillar trim",s,.004,Gt(32,g=>h(m,g)));wt(c,"Wiper pivot arm",o,.005,Gt(24,m=>yt(.812-.114*m,.059+.4*m,.016))),wt(c,"Aero wiper",s,.006,Gt(30,m=>yt(.682+.046*xt(Xe*m),.154+.348*m,.022))),Nn(c,"Washer spindle",o,yt(.812,.059,.018),[.024,.008,.022]);let u=Ki([0,.08,.23,.38,.53,.7,.87,1],[.692,.585,.494,.464,.468,.504,.548,.645]),d=Ki([0,.08,.23,.38,.53,.7,.87,1],[.694,.751,.78,.792,.793,.788,.759,.647]);for(let m of[-1,1]){let g=(v,y)=>{let x=.5-.5*gn(Xe*v),T=.142*xt(Xe*v)*Math.exp(-x*17)+.127*xt(Xe*v)*Math.exp((x-1)*20);return yt(Pe(-.623,.733,x),m*Pe(u(x)-T,d(x)+T,y),.0045)};et(c,"Side glass \u2022 teardrop",n,86,28,g,m>0);for(let v of[0,1])wt(c,"Window seal",s,.004,Gt(64,y=>g(y,v)),110);let _=yt(.506,m*.882,.001);wt(c,"Mirror blade stem",r,.011,[_,[.513,.868,m*.934],[.532,.951,m*1.094]],20),Nn(c,"Mirror plinth",o,_,[.047,.013,.029]),Nn(c,"Mirror housing",t,[.53,.968,m*1.104],[.092,.038,.093]),Nn(c,"Mirror lower shell",o,[.527,.954,m*1.104],[.091,.031,.094]);let p=Nn(c,"Mirror insert",a,[.461,.962,m*1.107],[.026,.026,.073]);p.rotation.y=m*.11;for(let v=0;v<5;v++){let y=1.08+v*.065;et(c,"Wheel arch louvre",l,7,26,(x,T)=>yt(y+.021*x-.024*T,m*(.753+.169*T),.003),m>0)}for(let v=0;v<7;v++){let y=-1.72+.107*v;et(c,"Powertrain cooling slot",l,6,26,(x,T)=>yt(y+.042*x+.035*T,m*(.411+.302*T),.003+.009*xt(Xe*x)),m>0)}wt(c,"Decklid split",s,.003,Gt(48,v=>yt(-1-.032*v,m*.775*v,.003)))}let f=(m,g)=>{let _=Pe(-.987,.046,m),p=(g*2-1)*(.238-.091*m);return yt(_,p,.002+(.005+.043*m)*(1-(2*g-1)**4))};et(c,"Roof airbox",t,48,28,f,!0),wt(c,"Ram air rolled lip",t,.006,Gt(44,m=>f(1,m))),et(c,"Airbox mouth",l,32,4,(m,g)=>{let _=f(1,m);return _[1]=Pe(Zi(_[0],_[2]),_[1],g),_},!0);for(let m of[-1,1])et(c,"Rear quarter glazing",n,38,18,(g,_)=>yt(Pe(-.988+.021*_,-.509-.046*_,g),m*Pe(.284-.042*g,.514-.052*g,_),.005),m>0)}function gf(i,e){let{paint:t,black:n,glass:s,carbon:r,dark:o,seam:a,meshMat:l,alloy:c,led:h}=e,u=nt(i,"03  |  Projectors / ducts / front aero"),d=(g,_,p=0)=>[Fl(g)-.022*(1-at(.14,.38,_))+p,_,g],f=mt("Sapphire optics",4741765,.55,.11,{emissive:11193343,emissiveIntensity:.77,clearcoat:1}),m=(g,_,p)=>{let v=(g*2-1)*(.98+.046*(1-_));return[Pe(1.898,2.379-.264*v*v-.154*v**6,_),p+.034*Jt(v)**4+.007*_,v]};for(let g of[.092,.118])et(u,"Splitter \u2022 twill",r,100,12,(_,p)=>m(_,p,g),g<.11);et(u,"Splitter \u2022 polished leading edge",n,100,2,(g,_)=>m(g,1,.092+.026*_)),et(u,"Splitter \u2022 inlet floor",o,86,6,(g,_)=>d((g*2-1)*.883,Pe(.11,.178,_),-.012),!0);for(let g of[-1,1]){let _=nt(u,g>0?"Right projector module":"Left projector module"),p=(E,R,w=0)=>{let S=(1-gn(E*Xe))/2,P=.093*af(ws(0,xt(Xe*S)),.57)+8e-4,F=Pe(2.007,1.774,S)+.069*xt(Xe*S)+(R*2-1)*P,G=.357+.641*S+(R*2-1)*.023*xt(S*Xe);return yt(F,G*g,.006+.009*xt(Xe*R)*xt(S*Xe)+w)};et(_,"Obsidian lamp bucket",s,62,12,p,g<0);for(let E of[0,1])wt(_,"Lamp shadow line",a,.004,Gt(55,R=>p(R,E)),92);wt(_,"LED blade",h,.0062,Gt(46,E=>p(.108+.8*E,.932,.003)),74);for(let[E,R]of[.309,.488,.655].entries()){let w=p(R,.54,.013),S=new D(.77,.59,.21*g).normalize(),P=nt(_,"Bi-LED "+(E+1));P.position.set(...w),P.quaternion.setFromUnitVectors(new D(0,0,1),S);for(let[F,G]of[.026,.022,.02].entries()){let U=new Be(new zi(G,.0037,7,30),F===0?n:c);U.position.z=F*.003,U.name="Retainer",P.add(U)}Nn(P,"Projector lens",f,[0,0,.007],[.0185,.0185,.012])}let v=(E,R)=>yt(Pe(1.339+.061*E,1.721-.052*E,R),g*(.252+.034*R+E*(.258-.106*R)),.004);et(u,"Bonnet \u2022 recessed radiator",l,28,32,v,g>0);for(let E of[0,.485,1])wt(u,"Hood vent divider",t,.006,Gt(32,R=>v(E,R)));for(let E of[0,1])wt(u,"Vent trim",n,.003,Gt(24,R=>v(R,E)));let y=[[.994,0],[.984,.38],[.963,.523],[1.29,.561],[1.62,.503],[1.844,.346],[1.937,.195],[1.977,0]],x=new mn(y.map(([E,R])=>new D(E,R,0)));wt(u,"Bonnet shut",a,.00255,x.getPoints(94).map(E=>yt(E.x,E.y*g,.003)));let T=(E,R)=>d(g*(.003+(.371+.065*R)*E),Pe(.138,.267+.055*xt(Xe*E)+.011*E,R),.025);et(u,"Central air dam",l,44,15,T,g<0),wt(u,"Mouth rim",n,.007,Gt(48,E=>T(E,1))),et(u,"Brake duct",o,40,16,(E,R)=>d(g*(.51+.111*R+E*(.396-.117*R)),Pe(.151,.254+.103*xt(Xe*E*.78),R),.023),g<0);for(let E=0;E<2;E++){let R=.712+.052*E;et(u,"Duct \u2022 flying blade",r,20,6,(w,S)=>d(g*(R+.142*w),.302-.058*E+.014*w+.018*S,.029+.063*S),g<0),wt(u,"Dive plane \u2022 edge",n,.007,Gt(18,w=>d(g*(R+.142*w),.32-.058*E+.014*w,.093)))}for(let E of[.394,.645]){let R=Fl(E),w=E>.5?.18:.113,S=(P,F,G)=>[R-.058+P*w+.04*F,.121+.097*(1-P)*F,g*(E+.041*P+G)];for(let P of[-.006,.006])et(u,"Splitter strake",r,8,2,(F,G)=>S(F,G,P),g*P<0);et(u,"Strake cap",r,8,2,(P,F)=>S(P,1,Pe(-.006,.006,F)))}et(u,"Splitter end plate",r,16,4,(E,R)=>m(g>0?1:0,E,.092+R*.027))}}function xf(i,e){let{white:t,orange:n,paint:s}=e,r=nt(i,"04  |  Kestrel Racing \u2022 N\xBA 07"),o=(M,E)=>mt(M,16777215,.18,.29,{map:E,alphaTest:.38,clearcoat:.88,clearcoatRoughness:.112}),a=o("Endurance 07",$i(512,512,(M,E,R)=>{M.translate(256,256);for(let[w,S]of[[250,"#eee9e2"],[243,"#16161b"],[228,"#f7f5f3"]])M.fillStyle=S,M.beginPath(),M.arc(0,0,w,0,Xe*2),M.fill();M.transform(.94,0,-.156,1,0,0),M.textAlign="center",M.textBaseline="middle",M.fillStyle="#111017",M.font="1000 378px Impact, Arial Black, sans-serif",M.fillText("07",0,5,380)})),l=(M,E="#faf7ee",R="bold 100px Arial",w=null)=>o(M,$i(1024,128,(S,P,F)=>{w&&(S.fillStyle=w,S.fillRect(0,0,P,F)),S.fillStyle=E,S.font=R,S.textAlign="center",S.textBaseline="middle";let G=P*.946/S.measureText(M).width;S.scale(G,1),S.fillText(M,P*.5/G,F*.546)})),c=o("Peregrine roundel",$i(256,256,(M,E,R)=>{M.translate(128,128);for(let[w,S]of[[124,"#dedada"],[114,"#1b1c21"],[98,"#77767b"],[94,"#15151a"]])M.fillStyle=S,M.beginPath(),M.arc(0,0,w,0,2*Xe),M.fill();M.fillStyle="#f0eae6",M.beginPath();for(let[w,S]of[[-75,38],[-7,-8],[-24,-72],[17,-16],[77,1],[20,10],[-21,39],[1,10]])M.lineTo(w,S);M.fill()})),h=l("K E S T R E L","#f9f8f4","bold 107px Arial"),u=l("KESTREL","#f6f3ed","italic 107px Arial"),d=l("C A R B O N   M O N O C O Q U E   \xB7   1 , 6 0 0   H P   \xB7   0 \u2013 1 0 0   I N   2 . 1   S","#eeeeee","700 96px Arial"),f=l("VOLTEX","#171619","900 96px Arial","#f9f5f1"),m=l("APEX OIL","#ede7e1","italic bold 104px Arial"),g=l("A.  VOSS","#ffffff","italic 900 100px Arial"),_=l("2 . 5  BAR","#ffffff","bold 100px Arial"),p=l("RESCUE","#ffffff","bold 104px Arial"),v=l("VELEX","#15110d","900 100px Arial","#e0732c"),y=(M,E,R,w,S,P=.009)=>et(r,M.name,M,26,28,(F,G)=>yt(E+S*(.5-G),R+w*(.5-F),P));y(a,1.226,0,.267,.261,.01),y(c,2.066,0,.079,.074,.01),y(h,.236,0,.433,.077,.012);let x=o("Telemetry blocks",$i(1024,128,(M,E,R)=>{for(let w=0;w<9;w++){M.fillStyle=[1,5,8].includes(w)?"#ee6c32":"#f4eee5";let S=49+w*115,P=97-w*8;M.beginPath(),M.moveTo(S,14),M.lineTo(S+P,14),M.lineTo(S+P-35,112),M.lineTo(S-35,112),M.fill()}})),T=o("Directional chevrons",$i(512,256,(M,E,R)=>{M.fillStyle="#ff7231";for(let w=0;w<3;w++){M.beginPath();for(let[S,P]of[[0,0],[59,0],[148,128],[59,256],[0,256],[86,128]])M.lineTo(170*w+S,P);M.fill()}}));for(let M of[-1,1]){let E=(R,w,S,P,F,G=.005,U=!1)=>et(r,R.name,R,Math.max(8,Math.ceil(P*86)),Math.max(8,Math.ceil(F*120)),(O,k)=>{let $=w+P*(U?1-2*O:2*O-1)*(U?1:M)*.5,V=S+(k-.5)*F;return Qt($,V,M,G)},U?M>0:!1);E(a,.206,.446,.268,.251),E(u,.35,.253,.366,.063),E(T,-.15,.271,.222,.103,.006,!0),E(x,-1.514,.804,.888,.062,.004,!0),E(f,-2.047,.596,.171,.037),E(m,-1.985,.343,.154,.037),E(_,1.247,.788,.088,.019),E(_,-1.446,.851,.089,.018),et(r,g.name,g,15,5,(R,w)=>yt(.57+M*.099*(R-.5),M*(.986-.012*w),.006),!1),E(p,.556,.726,.067,.017),E(v,2.137,.451,.112,.034),et(r,"Sill \u2022 specification",d,58,5,(R,w)=>{let S=.096+.582*(R-.5)*M;return[S,.124+.024*(w-.5),M*(qt(S)+.037)]});for(let[R,w,S]of[[t,.622,.035],[n,.594,.006]])et(r,"Door \u2022 speed flash",R,66,6,(P,F)=>Qt(Pe(-.328,.786,P)+.016*F,w+S*F+.022*(2*P-1)**2,M,.005),M<0);for(let[R,w,S]of[[t,.058,.137],[n,.205,.012]]){for(let[P,F]of[[.845,2.23],[-2.29,-.986],[.05,.159]])et(r,"Twin stripe \u2022 "+R.name,R,Math.max(12,Math.round((F-P)*83)),10,(G,U)=>{let O=Pe(P,F,G);return yt(O,M*(w+U*S)*(1-.3*at(2.105,2.23,O)),.0035)},M>0);et(r,"Airbox stripe",R,52,9,(P,F)=>{let G=Pe(-.987,.002,P),U=w+S*F,O=.238-.091*P;return yt(G,U*M,.005+(.005+.043*P)*Math.max(0,1-(U/O)**4))},M>0)}}}var Es=2*Math.PI,vf=Math.cos,wh=Math.sin,Mr=(i,e,t)=>[i*vf(e),i*wh(e),t];function To(i,e,t,n){let s=t?new Be(t,n):new _t;return s.name=e,i.add(s),s}function wo(){let i=[],e=[],t=[],n=[];function s(a){return i.push(...a),i.length/3-1}function r(a,l,c,h){e.push(a,l,h,l,c,h)}function o(){let a=new ct,l=(c,h,u)=>a.setAttribute(c,new Je(h,u));return l("position",i,3),t.length&&l("uv",t,2),n.length&&l("color",n,3),a.setIndex(e),a.computeVertexNormals(),a}return{vertex:s,quad:r,mesh:o,tri:e,uv:t,colors:n}}function vr(i,e=96,t=0){let n=wo();for(let[s,r]of i)for(let o=0;o<e;++o){let a=Mr(s,o*Es/e,r);n.vertex(a),t&&n.uv.push(.5+a[0]/t,.5+a[1]/t)}for(let s=0;s<i.length;++s)for(let r=0;r<e;++r){let o=s*e,a=(s+1)%i.length*e,l=(r+1)%e;n.quad(o+r,o+l,a+l,a+r)}return n.mesh()}function Cy(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#16171a",e.fillRect(0,0,1024,1024),e.translate(512,512);function t(s,r,o,a,l,c){e.fillStyle=c,e.font="900 "+a+"px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";for(let h=0;h<s.length;++h)e.save(),e.rotate(r+(h-(s.length-1)/2)*o),e.fillText(s[h],0,-l),e.restore()}for(let s=0;s<2;++s){let r=s*Math.PI;t("KESTREL CORSA",r,.071,31,454,"#e7e6de"),t("RACING ONLY   \u2022   K1  /  07",r+1.57,.032,14,449,"#57575b")}for(let s of[417,423,477,480])e.beginPath(),e.arc(0,0,s,0,Es),e.strokeStyle="#242529",e.lineWidth=1.4,e.stroke();let n=new ds(i);return n.name="Kestrel Corsa | sidewall mould",n.colorSpace=en,n.anisotropy=8,n}function Ry(i){let e=[[.287,i-.025],[.287,i-.011],[.292,i-.008],[.299,i-.006],[.307,i-.004],[.319,i-.001],[.33,i],[.343,i-.001],[.351,i-.004],[.359,i-.01],[.364,i-.018],[.367,i-.026],[.368,i-.036]],t=e.map(([n,s])=>[n,-s]);for(let n of[-.47*i,0,.47*i])t.push([.368,n-.007],[.368,n-.0045],[.362,n-.0035],[.362,n+.0035],[.368,n+.0045],[.368,n+.007]);return t.push(...e.reverse()),vr(t,112,.736)}function Py(i){let e=wo(),t=[[1,-.018,.04],[1,-.005,.055],[.904,-.002,.1],[.69,-45e-5,.48],[.54,0,.16],[.19,45e-5,.079],[-.73,-4e-4,.055],[-.94,-.002,.087],[-1,-.004,.04],[-1,-.018,.028],[-.8,-.022,.026],[.81,-.022,.026]],n=t.length,s=15;for(let r=0;r<7;r++)for(let o of[-1,1]){let a;for(let c=0;c<=s;++c){let h=c/s,u=.056+.229*h,d=.135+r*Es/7+o*(.097+.105*h*h)+.021*wh(h*Math.PI),f=.0069-.00155*(1-h)**8+.0032*h**6,m=i-.035+.029*(1-(1-h)**2)-.003*h**6;for(let g=0;g<n;g++){let[_,p,v]=t[g],y=e.vertex(Mr(u,d+_*o*f/u,m+p+_*.0014*h));if(e.colors.push(v*.97,v,v*1.055),!c&&!g&&(a=y),c){let x=g+1===n?y+1-n:y+1;o>0?e.quad(y-n,x-n,x,y):e.quad(y-n,y,x,x-n)}}}let l=a+s*n;for(let c=1;c<n-1;++c){let h=c+(o>0?1:0),u=c+(o<0?1:0);e.tri.push(a,a+h,a+u,l,l+u,l+h)}}return e.mesh()}function Iy(i){let e=wo(),t=26,n=Es/t,s=.031,r=i-.108,o=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];function a(l,c){let h=.121+s*l,u=n*c+.089*l;return Mr(h,u,r)}for(let l=0;l<3;l++)for(let c=0;c<t;++c){let _=function(y,x){for(let T=0;T<8;T++){let M=(T+1)%8;e.quad(y[T],y[M],x[M],x[T])}},[h,u]=a(l+.5,c+.5),d=n*(c+.5)+.089*(l+.5),f=o.map(([y,x])=>a(l+.5+y*.5,c+.5+x*.5)),m=y=>o.map((x,T)=>[h+y*vf(d+(T-3)*Es/8),u+y*wh(d+(T-3)*Es/8)]),g=(y,x)=>y.map(([T,M])=>e.vertex([T,M,r-x])),p=m(.0051),v=m(.004);_(g(f,0),g(p,0)),_(g(p,0),g(v,.0012)),_(g(v,.0012),g(v,.031)),_(g(v,.031),g(f,.031));for(let y of l===0?[6,7]:l===2?[2,3]:[]){let x=f[y],T=f[(y+1)%8];e.quad(e.vertex(T),e.vertex(x),e.vertex([x[0],x[1],r-.031]),e.vertex([T[0],T[1],r-.031]))}}return e.mesh()}function Nl(i,e,t,n,s,r,o){let a=wo(),l=30;for(let c=0;c<=l;c++){let h=c/l,u=i+(h-.5)*e,d=Math.max(0,1-Math.min(h,1-h)*10)**2,f=t+d*o,m=n-d*o,g=r-d*o,_=[[f,s+o],[f,g-o],[f+o,g],[m-o,g],[m,g-o],[m,s+o],[m-o,s],[f+o,s]],p=_.length;for(let v=0;v<p;v++){let[y,x]=_[v],T=a.vertex(Mr(y,u,x)),M=v===p-1?T+1-p:T+1;c&&a.quad(T-p,M-p,M,T)}if(!c||c===l)for(let v=1;v<p-1;v++){let y=c*p;c?a.tri.push(y,y+v,y+v+1):a.tri.push(y,y+v+1,y+v)}}return a.mesh()}function br(i,e,t,n,s,r){return new gt(i,i,e,t).rotateX(Math.PI/2).translate(n,s,r)}function yf(i,e,t,n,s,r=0){let o=wo();for(let a=0;a<i;++a){let l=r+Es*a/i,c=Mr(e,l,t),h=br(n,s,6,...c),u=h.attributes.position,d=o.vertex([u.getX(0),u.getY(0),u.getZ(0)]);for(let f=1;f<u.count;f++)o.vertex([u.getX(f),u.getY(f),u.getZ(f)]);for(let f of h.index.array)o.tri.push(d+f);h.dispose()}return o.mesh()}function bf(i){let e=(u,d,f,m,g={})=>new jt({name:u,color:d,metalness:f,roughness:m,...g}),t=e("Corsa | vulcanized rubber",16777215,.01,.76,{map:Cy()}),n=e("Wheel | black oxide",1513758,.65,.36),s=e("Wheel | smoked titanium",4343372,.88,.24),r=e("Wheel | diamond cut",14408929,.94,.145),o=e("Wheel | machined graphite",16777215,.87,.205,{vertexColors:!0}),a=e("Brake | carbon ceramic",3552311,.74,.46),l=e("Wheel | anthracite barrel",2105637,.86,.38),c=e("Brake | vermilion",15874062,.36,.28),h=e("Wheel | recess",526347,.12,.7);for(let u of[!0,!1]){let d=u?.148:.163,f=u?1.46:-1.46,m=[["Corsa tyre",Ry(d),t],["Rim barrel",vr([[.287,-d+.011],[.287,-d+.025],[.287,d-.025],[.287,d-.012],[.293,d-.011],[.293,d-.006],[.286,d-.005],[.281,d-.01],[.281,d-.025],[.276,d-.038],[.276,-d+.025],[.28,-d+.012]]),l],["Bright lip",vr([[.29,d-.009],[.294,d-.008],[.294,d-.0055],[.292,d-.004],[.288,d-.004],[.286,d-.005],[.286,d-.007]],112),r],["Split seven forging",Py(d),o],["Centre bell",vr([[.043,d-.11],[.06,d-.102],[.068,d-.072],[.07,d-.046],[.066,d-.033],[.059,d-.03],[.043,d-.03],[.04,d-.034],[.04,d-.103]],56),n],["Lock washer",vr([[.04,d-.039],[.045,d-.034],[.045,d-.026],[.041,d-.022],[.029,d-.022],[.029,d-.037]],48),s],["Hex centre lock",br(.039,.027,6,0,0,d-.012),r],["Socket",br(.026,.002,6,0,0,d+.0019),n],["Spindle",br(.015,.002,24,0,0,d+.003),s],["Drive key",br(.01,.001,3,0,0,d+.004),h],["CCM drilled rotor",Iy(d),a],["Rotor bell",vr([[.028,d-.147],[.1215,d-.14],[.1215,d-.107],[.114,d-.103],[.074,d-.101],[.068,d-.093],[.028,d-.092]],52),n],["Rotor bobbins",yf(13,.107,d-.102,.0058,.008),s],["Rim fasteners",yf(28,.284,d-.008,.0028,.004,.035),r]];for(let g of[1,-1]){let _=(u?"F":"R")+(g>0?"R":"L"),p=To(i,"Wheel_"+_);p.position.set(f,.368,g*(u?.878:.89)),g<0&&(p.rotation.y=Math.PI);let v=To(p,"WheelSpin_"+_),y=To(p,"Caliper_"+_);v.userData={axis:"Z",radius:.368,side:g,width:2*d};for(let[M,E,R]of m)To(v,M+" "+_,E,R);let x=g>0?2.57:Math.PI-2.57,T=(M,E,R)=>To(y,M+" "+_,E,R);T("Outer caliper",Nl(x,1.36,.134,.239,d-.103,d-.063,.009),c),T("Inner caliper",Nl(x,1.31,.14,.237,d-.178,d-.144,.007),c),T("Bridge",Nl(x,1.27,.217,.241,d-.152,d-.087,.004),c),T("Pads",Nl(x,1.23,.142,.209,d-.1078,d-.098,.002),n);for(let M of[-1,1]){let[E,R]=Mr(.191,x+.535*M,0);T("Bleed screw "+M,br(.006,.008,6,E,R,d-.064),s)}}}}function Mf(i,{paint:e,carbon:t,black:n,top:s,rearX:r}){let o=Math.PI,a=2*o,l=[-1,1],c=(A,b,N)=>new D(A,b,N),h=(A,b)=>{let N=new _t;return N.name=b,A.add(N),N},u=h(i,"K1 \u2022 Rear assembly"),d=h(u,"01 \u2022 Rear aero bridge"),f=h(d,"K1 \u2022 Wing incidence pivot Z"),m=h(f,"Inverted aerofoil and end fences");f.position.set(-2.245,1.285,0),m.position.copy(f.position).negate();let g=h(u,"02 \u2022 Tail panel and cooling"),_=h(u,"03 \u2022 Light guides"),p=h(u,"04 \u2022 Titanium four-port exhaust"),v=h(u,"05 \u2022 Underfloor and strakes");function y(A,b,N,z,q={}){return new jt({name:A,color:b,metalness:N,roughness:z,...q})}let x=y("Aero | graphite satin",2237225,.59,.28),T=y("Aero | gloss woven laminate",t.map?15198186:2500138,.55,.195,{map:t.map||null}),M=y("Aero | inside duct",526346,.05,.8),E=y("Aero | anodised alloy grille",3421500,.64,.34,{side:Pt}),R=y("Aero | brushed steel",12697014,.93,.21),w=y("Aero | titanium temper gradient",16777215,.94,.21,{vertexColors:!0}),S=y("Aero | technical graphics",15657701,.12,.39),P=y("Aero | copper pinline",12611134,.6,.35),F=y("Aero | oxblood lens",6751243,.36,.18,{emissive:5046276,emissiveIntensity:.65}),G=y("Aero | rear light pipe",16760502,.12,.22,{emissive:16730422,emissiveIntensity:5.8});function U(A,b,N,z,q=0,W=0,Se=0){let le=new Be(N,z);return le.name=b,le.position.set(q,W,Se),A.add(le),le}function O(A,b,N,z){let q=new ct;return q.setAttribute("position",new Je(A,3)),N&&q.setAttribute("uv",new Je(N,2)),z&&q.setAttribute("color",new Je(z,3)),q.setIndex(b),q.computeVertexNormals(),q}function k(A,b,N,z,q,W,Se=!1,le=[1,1]){let ye=[],Ee=[],ce=[];for(let Me=0;Me<=q;Me++)for(let ke=0;ke<=z;ke++){let Ve=ke/z,De=Me/q,Ye=Me*(z+1)+ke,B=Ye+z+1;ye.push(...W(Ve,De)),ce.push(Ve*le[0],De*le[1]),ke<z&&Me<q&&(Se?Ee.push(Ye,B,Ye+1,Ye+1,B,B+1):Ee.push(Ye,Ye+1,B,Ye+1,B+1,B))}return U(A,b,O(ye,Ee,ce),N)}function $(A,b,N,z,q,W,Se=.0016){let le=new Bi;N.forEach(([Ee,ce],Me)=>Me?le.lineTo(Ee,ce):le.moveTo(Ee,ce)),le.closePath();let ye=new ms(le,{depth:q-2*Se,bevelSize:Se,bevelThickness:Se,bevelSegments:2,steps:1,curveSegments:8,bevelEnabled:Se>0});return U(A,b,ye,W,0,0,z-q*.5+Se)}function V(A,b,N,z,q,W,Se,le,ye="x",Ee=32){let ce=U(A,b,new gt(z,z,q,Ee),N,W,Se,le);return ye==="x"&&(ce.rotation.z=o/2),ye==="z"&&(ce.rotation.x=o/2),ce}function se(A,b,N,z,q,W,Se,le,ye){return U(A,b,new nn(Se,le,ye),N,z,q,W)}let me={K:"00 09|04 99|35 90",E:"99 09 00 90|04 74",S:"99 19 08 06 15 85 94 91 80 00",T:"09 99|49 40",R:"00 09 89 98 96 85 05|55 90",L:"09 00 90",A:"00 07 29 79 97 90|04 94",C:"99 29 07 02 20 90",I:"49 40",V:"09 40 50 99",U:"09 02 20 70 92 99",B:"00 09 79 88 86 75 05|75 94 91 80 00",O:"20 02 07 29 79 97 92 70 20",Q:"20 02 07 29 79 97 92 70 20|53 90",D:"00 09 69 97 92 60 00",0:"20 02 07 29 79 97 92 70 20",1:"17 49 40",6:"99 29 07 02 20 70 92 94 75 05",7:"09 99 30","-":"14 84","\xB7":"44 54"};function de(A,b,N,z,q,W=.085,Se=.47,le=S){let ye=[],Ee=[],ce=[],Me=N/(b.length+(b.length-1)*Se);for(let ke=0;ke<b.length;ke++){let Ve=me[b[ke]];if(Ve)for(let De of Ve.split("|")){let Ye=De.split(" ").map(B=>[Me*(ke*(1+Se)+Number(B[0])/9)-N/2,(Number(B[1])/9-.5)*z]);for(let B=1;B<Ye.length;B++){let[Ce,Le]=Ye[B-1],[Oe,Te]=Ye[B],_e=z*W*.5/Math.hypot(Oe-Ce,Te-Le),Ue=(Oe-Ce)*_e,Ke=(Te-Le)*_e,ut=ye.length/3;for(let[dt,On]of[[Ce-Ue+Ke,Le-Ke-Ue],[Oe+Ue+Ke,Te+Ke-Ue],[Oe+Ue-Ke,Te+Ke+Ue],[Ce-Ue-Ke,Le-Ke+Ue]])ye.push(...q(dt,On)),ce.push(.5+dt/N,.5+On/z);Ee.push(ut,ut+1,ut+2,ut,ut+2,ut+3)}}}return U(A,"Inlay \u2022 "+b,O(ye,Ee,ce),le)}let pe=.946;function he(A,b,N=1,z=0){let q=.018*(b/pe)**2,W=1.3+.053*A*A-.008*Math.sin(o*A)+.009*(1-(b/pe)**2),Se=.0185*Math.sqrt(Math.max(0,4*A*(1-A)))*(1.32-.76*A);return[-2.047-.552*A-q,W+N*Se+z,b]}k(m,"Pressure and suction skins",T,96,32,(A,b)=>he(.5-.5*Math.cos(a*A),pe*(2*b-1),A<.5?1:-1),!1,[2.2,3.8]),k(m,"Body-colour Gurney strip",e,14,32,(A,b)=>he(.907+.093*A,pe*(2*b-1),1,.00115)),k(m,"Trailing edge",e,1,32,(A,b)=>he(1,pe*(2*b-1),1,.00115-.014*A)),de(m,"KESTREL",1.05,.112,(A,b)=>he(.4-b/.552,A,1,.0014),.069,.5);for(let A of l){let b=A>0?"R":"L",N=A*pe,z=$(m,"End fence "+b,[[-2.035,1.312],[-2.047,1.319],[-2.437,1.376],[-2.532,1.378],[-2.592,1.371],[-2.616,1.361],[-2.623,1.343],[-2.616,1.31],[-2.591,1.209],[-2.579,1.19],[-2.552,1.177],[-2.505,1.171],[-2.283,1.178],[-2.177,1.19],[-2.092,1.209],[-2.045,1.241],[-2.035,1.262]],N,.014,t,.0024);z.userData.part="wing endplate";let q=(ye,Ee)=>(ce,Me)=>[ye+A*ce,Ee+Me,N+A*.0078];de(m,"KESTREL",.24,.023,q(-2.341,1.292),.077,.28),de(m,"K1 \xB7 ACTIVE AERO",.222,.012,q(-2.341,1.241),.148,.72),k(m,"Copper index "+b,P,1,1,(ye,Ee)=>q(-2.341,1.266)((ye-.5)*.302,(Ee-.5)*.003));let W=.435*A,Se=ye=>s(ye,W),le=Se(-1.69);$(d,"Swan pylon "+b,[[-1.542,Se(-1.542)-.014],[-1.785,Se(-1.785)-.02],[-2.299,1.249],[-2.306,1.294],[-2.178,1.298],[-2.133,1.256],[-1.792,le+.039]],W,.024,t,.0027),k(d,"Pylon gasket "+b,x,16,6,(ye,Ee)=>{let ce=-1.524-.3*ye,Me=W+.023*(2*Ee-1);return[ce,s(ce,Me)+.002,Me]});for(let ye of[-1.55,-1.801])V(d,"Anchor "+b,R,.006,.004,ye,Se(ye)+.003,W,"y",8);V(d,"Incidence spindle "+b,x,.019,.052,-2.245,1.285,W,"z");for(let ye of l)V(d,"Spindle retainer "+b,R,.01,.005,-2.245,1.285,W+ye*.027,"z",8);for(let ye of[.12,.8]){let[Ee,ce,Me]=he(ye,W);V(m,"Countersunk rivet "+b,x,.006,.002,Ee,ce,Me,"y",12)}}let ve=[],ue=A=>-.88-1.13*A,X=A=>Math.max(s(ue(A),0)+.014,1.132+.04*A+.023*A*A);for(let A=0;A<=12;A++)ve.push([ue(A/12),X(A/12)]);for(let A=36;A>=0;A--)ve.push([ue(A/36),s(ue(A/36),0)-.012]);$(d,"Central stabiliser",ve,0,.012,t,.001);let j=(X(.75)+s(ue(.75),0))*.5;for(let A of l)de(d,"07",.083,.075,(b,N)=>[ue(.822)+A*b,j+.034+N,A*.0067],.16,.61);let fe=A=>.014*(A/.895)**4;function ge(A,b,N,z,q,W,Se,le,ye,Ee=!1){return k(A,b,N,72,1,(ce,Me)=>{let ke=z+(q-z)*ce;return[r(ke)-le-(ye-le)*Me,W+(Se-W)*Me+fe(ke),ke]},Ee)}ge(g,"Cooling cavity",M,-.918,.918,.454,.79,.013,.013),ge(g,"Upper shut line",x,-.918,.918,.793,.805,.045,-.004),ge(g,"Top border",t,-.918,.918,.745,.793,.043,.045),ge(g,"Lower sill",t,-.918,.918,.442,.471,.037,.041),ge(g,"Return under sill",x,-.918,.918,.431,.442,-.003,.037),ge(g,"Lower pin stripe",P,-.78,.78,.441,.443,.038,.038),ge(g,"Exhaust surround",x,-.199,.199,.459,.759,.046,.046);for(let A of l){let b=A>0?"R":"L",N=.9*A,z=r(N)-.021;se(g,"Side closeout "+b,n,z,.633,N,.048,.354,.04),se(g,"Outer lens "+b,F,z-.017,.634,N,.019,.265,.024);for(let q of[.523,.651])ge(g,"Louvre "+b,x,A>0?.197:-.871,A>0?.871:-.197,q,q+.015,.022,.032);for(let q=0;q<2;q++){let W=A*(.751+.013*q);V(g,"Flush lock "+b,q?F:x,q?.017:.025,q?.012:.021,r(W)-.04,.547,W)}}let xe=[],Ie=[],We=[];for(let A of l)for(let b=0;b<10;b++)for(let N=0;N<24;N++){let q=.485+b*1.5*.0165,W=A*(.215+Math.sqrt(3)*.0165*(N+.5*(b%2)));if(Math.abs(W)>.866)continue;let Se=xe.length/3;for(let[le,ye]of[[.0165,.039],[.0165-.00195,.039],[.0165-.00195,.03]])for(let Ee=0;Ee<6;Ee++){let ce=o/6+Ee*o/3,Me=W+le*Math.cos(ce),ke=q+le*Math.sin(ce);xe.push(r(Me)-ye,ke+fe(Me),Me),We.push(Me,ke)}for(let le=0;le<6;le++)for(let ye=0;ye<2;ye++){let Ee=Se+6*ye+le,ce=Se+6*ye+(le+1)%6;Ie.push(Ee,ce,ce+6,Ee,ce+6,Ee+6)}}U(g,"Hexagonal alloy guard",O(xe,Ie,We),E);let L=[];for(let A=0;A<2;A++){let b=A?1:-1,N=[];for(let z=0;z<=8;z++)N.push([b*.896,.515+.221*z/8]);for(let z=1;z<=8;z++){let q=o*.5*z/8;N.push([b*(.88+.016*Math.cos(q)),.736+.016*Math.sin(q)])}if(A?L.push(...N.reverse()):L.push(...N),!A)for(let z=1;z<64;z++)L.push([.88*(2*z/64-1),.752])}for(let[A,b,N,z]of[["Smoked perimeter",F,.015,.047],["Tail LED",G,.0078,.058]]){let q=new mn(L.map(([W,Se])=>c(r(W)-z,Se+fe(W),W)));U(_,A,new Si(q,160,N,10,!1),b)}let J=[[.041,.068,5326423],[.057,.069,5461886],[.079,.071,6641800],[.094,.071,9797793],[.108,.071,13087385],[.115,.071,14407371],[.118,.07,14802133],[.119,.0685,15723488],[.118,.0665,14605269],[.115,.066,12894137],[.096,.065,11248536],[.072,.062,8221548],[.058,.059,3485224],[.047,.058,1512983]],Q=[],te=[],Z=[],oe=[];for(let[A,[b,N,z]]of J.entries()){let q=new je(z);for(let W=0;W<=56;W++){let Se=a*W/56,le=A*57+W;Q.push(-b,N*Math.cos(Se),N*Math.sin(Se)),Z.push(W/56,A/(J.length-1)),oe.push(q.r,q.g,q.b),A>0&&W>0&&te.push(le-58,le-1,le,le-58,le,le-57)}}let ae=O(Q,te,Z,oe);for(let A of l)for(let b=0;b<2;b++){let N=.0785*A,z=.522+b*.15,q=r(N);U(p,"Rolled titanium tip "+(A>0?"R":"L")+(b+1),ae,w,q,z,N),V(p,"Recessed bore",M,.062,.0015,q-.048,z,N,"x",48)}ge(g,"Badge plinth",t,-.785,.785,.316,.442,.03,.034),ge(g,"Valance lower bevel",x,-.785,.785,.291,.316,.011,.03);let ee=(A,b)=>(N,z)=>[r(A+N)-.035,b+z+fe(A+N),A+N];de(g,"KESTREL",.508,.038,ee(0,.388),.077,.89),de(g,"K1",.043,.041,ee(-.606,.388),.157,.82),de(g,"V16 QUAD-TURBO",.198,.017,ee(.621,.388),.136,.66);let Ae=A=>r(A)-.083,be=(A,b)=>.102+.121*A*A+.018*b*b;for(let[A,b,N]of[["Ramp",0,!0],["Lower skin",-.012,!1]])k(v,A,t,44,18,(z,q)=>{let W=(2*z-1)*(.76+.157*q);return[-1.91+(Ae(W)+1.91)*q,be(q,W)+b,W]},N);k(v,"Diffuser exit",x,44,1,(A,b)=>{let N=(2*A-1)*.917;return[Ae(N),be(1,N)-.012+.012*b,N]}),ge(v,"Diffuser throat",n,-.78,.78,.199,.291,.009,.011);for(let A of l)for(let[b,N]of[.116,.33,.54,.739,.904].entries()){let z=A*N,q=Ae(z)-.011,W=b===4?-2.135:-1.912;$(v,"Strake "+(A>0?"R":"L")+(b+1),[[W,b===4?.18:.108],[b===4?-2.195:-2.109,b===4?.21:.144],[q+.036,.286],[q,.292],[q,.182],[q+.056,.146],[Math.max(W-.097,q+.106),.099],[W,.089]],z,.012,t,.0013)}se(_,"Rain light bezel",x,Ae(0)+.007,.21,0,.047,.075,.075),se(_,"Rain light lens",F,Ae(0)-.019,.21,0,.009,.059,.059);for(let A=-1;A<=1;A++)se(_,"Rain LED",G,Ae(0)-.025,.21+.0175*A,0,.004,.0165,.052);return u}function Sf(i,e){let s=new Uint16Array(2097152),r=(p,v,y)=>at(v+y,v,Jt(p));for(let p=0;p<512;p++){let v=(p/512-.5)*Xe,y=xt(v);for(let x=0;x<1024;x++){let T=(x/1024-.5)*Xe*2,M=gn(T)*gn(v),E=xt(T)*gn(v),R=M/Math.max(y,.001),w=E/Math.max(y,.001),S=.011+.079*at(-.1,.67,y);y>0&&(S+=14*r(w-.54,.034,.009)*r(R+.15,1.73,.08),S+=15*r(w+1.19,.051,.016)*r(R,1.99,.1),S+=3*r(R-.85,.098,.027)*r(w,.49,.019),S+=6*r(R+1.53,.052,.019)*r(w,.72,.12),S+=.22*Mo(-.42*(R*R+w*w))),S+=1.9*r(y-.24,.043,.014)*r(M+.1,.65,.045),S+=1.8*r(y+.23,.025,.014)*r(M-.36,.53,.13),S+=.34*r(y-.43,.14,.09)*r(E-.53,.135,.09),S+=.14*r(y+.15,.054,.023)*r(E,.83,.06),S+=1.56*r(M+.78,.018,.009)*r(y,.28,.14),S+=.84*r(M-.79,.024,.016)*r(y,.32,.11);let P=(x+1024*p)*4;for(let F=0;F<4;F++)s[P+F]=Gr.toHalfFloat(F===3?1:S*[1,.99,1.04][F])}}let o=new $r(s,1024,512,Tn,Ai);o.mapping=hr,o.needsUpdate=!0;let a=new gr(i);e.environment=a.fromEquirectangular(o).texture,e.environmentIntensity=.62,o.dispose(),a.dispose();let l=new ar(16774380,.94);l.position.set(3,7,4),e.add(l);let c=new ar(14543103,1.02);c.position.set(-3,5,-4),e.add(c);let h=new ho(16382719,4867664,.12);e.add(h);let u=new Gn(768,512,{generateMipmaps:!0,minFilter:Vc,type:Ai}),d=new $t,f={mir:{value:u.texture},px:{value:new we},gain:{value:1}},m=new Be(new jn(300,300),new cn({uniforms:f,side:Pt,vertexShader:"varying vec3 p; void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p; uniform sampler2D mir; uniform vec2 px; uniform float gain;
  float disk(vec2 q,vec2 r){return exp(-dot(q/r,q/r));}
  void main(){
    vec2 q=p.xz; vec2 a=abs(q);
    float hot=exp(-dot(q,q)*.053);
    float shadow=1.-.87*exp(-pow(length(max(a-vec2(1.55,.55),0.)/vec2(.78,.54)),2.));
    shadow*=1.-.94*disk(a-vec2(1.46,.9),vec2(.27,.19));
    shadow*=1.-.55*disk(q,vec2(2.27,.98));
    vec3 col=mix(vec3(.013,.016,.019),vec3(.031,.036,.041),hot);
    col+=.009*disk(q+vec2(2.,3.),vec2(4.3,5.));
    col*=shadow;
    vec2 uv=gl_FragCoord.xy/px;
    float m=clamp(1.05+length(max(a-vec2(1.8,1.1),0.))*.79,1.05,3.1);
    vec2 uv2=vec2(1.-uv.x,uv.y);
    vec2 blur=exp2(m)*.88/vec2(textureSize(mir,0));
    vec3 refl=.28*textureLod(mir,uv2,m).rgb;
    for(int i=0;i<6;i++){
      float a=1.04719755*float(i);
      refl+=.12*textureLod(mir,uv2+blur*vec2(cos(a),sin(a)),m-.42).rgb;
    }
    float fresnel=1.-abs(normalize(cameraPosition-p).y);
    col+=min(refl,vec3(.98))*(.047+.124*fresnel*fresnel)*mix(.12,1.,shadow)*gain;
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.0392157,.0470588,.0588235),smoothstep(7.,35.,length(q)));
  }`}));m.name="Polished studio stage",m.rotation.x=-Xe/2,m.position.y=-.001,e.add(m),e.background=new je(658447);let g=new D,_=new D;return function(v,y=!0){if(m.visible=v.position.y>0,f.gain.value=y&&m.visible?1:0,y&&m.visible){i.getDrawingBufferSize(f.px.value);let x=f.px.value,T=Math.min(.72,1080/x.x);u.setSize(Math.round(x.x*T),Math.round(x.y*T)),d.copy(v),d.position.y*=-1,v.getWorldDirection(_),_.y*=-1,g.set(0,1,0).applyQuaternion(v.quaternion),g.y*=-1,d.up.copy(g),d.lookAt(_.add(d.position));let M=e.background;e.background=null,m.visible=!1,i.setRenderTarget(u),i.render(e,d),i.setRenderTarget(null),m.visible=!0,e.background=M}i.render(e,v)}}var It=Math.PI/180,Ah=180/Math.PI,Ge=Object.freeze({wheelbase_m:2.92,front_track_m:1.756,rear_track_m:1.78,tyre_radius_m:.368,front_tyre_half_w_m:.148,rear_tyre_half_w_m:.163,mass_kg:1180,cog_height_m:.385,front_weight_dist:.44,body_datum_lift_m:.03,dive_pitch_pivot_x_m:.62,static_camber_front_deg:-1.8,static_camber_rear_deg:-1.5,limits:Object.freeze({bump_manual_min_mm:-28,bump_manual_max_mm:28,bump_phys_min_mm:-72,bump_phys_max_mm:28,steer_center_max_deg:16.92,steer_wheel_ratio:15.95,rack_max_mm:48,drs_min_pct:0,drs_max_pct:100,drs_closed_deg:-14,drs_open_deg:18,door_max_deg:62,decklid_max_deg:54,bonnet_max_deg:42,roll_max_deg:2,pitch_min_deg:-2,pitch_max_deg:1.5,speed_min_kmh:0,speed_max_kmh:320,whole_y_min_m:0,whole_y_max_m:1.5,whole_xz_max_m:3.5})}),xn=["FL","FR","RL","RR"];function Ul(i){let e=i[0]==="F",t=i[1]==="R"?1:-1,n=e?1.46:-1.46,s=t*(e?.878:.89);return e?{corner:i,isFront:e,s:t,hub0:[n,.368,s],uca_f:[1.615,.502,t*.365],uca_r:[1.265,.498,t*.365],lca_f:[1.645,.222,t*.315],lca_r:[1.245,.222,t*.315],ubj0:[1.446,.526,t*.742],lbj0:[1.466,.224,t*.768],rack_in0:[1.318,.305,t*.335],tie_out0:[1.348,.31,t*.746],pushrod_lca_t:.78,rocker_pivot:[1.455,.562,t*.355],rocker_push_arm:[0,.038,t*.088],rocker_damp_arm:[0,.052,-t*.062],damper_chassis:[1.455,.614,t*.052],arb_chassis:[1.552,.562,t*.345]}:{corner:i,isFront:e,s:t,hub0:[n,.368,s],uca_f:[-1.255,.504,t*.352],uca_r:[-1.635,.5,t*.352],lca_f:[-1.225,.222,t*.308],lca_r:[-1.655,.222,t*.308],ubj0:[-1.452,.528,t*.748],lbj0:[-1.468,.222,t*.774],rack_in0:[-1.59,.305,t*.325],tie_out0:[-1.568,.308,t*.752],cv_in:[-1.46,.368,t*.24],cv_out0:[-1.46,.368,t*.785],pushrod_lca_t:.78,rocker_pivot:[-1.455,.576,t*.342],rocker_push_arm:[0,.036,t*.09],rocker_damp_arm:[0,.05,-t*.064],damper_chassis:[-1.455,.626,t*.052],arb_chassis:[-1.36,.576,t*.335]}}var ei=Object.freeze({FL:Ul("FL"),FR:Ul("FR"),RL:Ul("RL"),RR:Ul("RR")});function re(i,e,t){return Math.min(t,Math.max(e,i))}function Ly(i){let e=re(i,-Ge.limits.steer_center_max_deg,Ge.limits.steer_center_max_deg),t=Ge.wheelbase_m,n=Ge.front_track_m;if(Math.abs(e)<1e-4)return{center_deg:0,fl_deg:0,fr_deg:0,inner_deg:0,outer_deg:0,rack_mm:0,steering_wheel_deg:0,ackermann_residual:0};let s=Math.sign(e),r=Math.abs(e)*It,o=t/Math.tan(r),a=Math.atan(t/(o-n*.5))*Ah,l=Math.atan(t/(o+n*.5))*Ah,c=s>0?a:-l,h=s>0?l:-a,d=Math.tan(e*It)/Math.tan(Ge.limits.steer_center_max_deg*It)*Ge.limits.rack_max_mm,f=1/Math.tan(l*It)-1/Math.tan(a*It);return{center_deg:+e.toFixed(3),fl_deg:+c.toFixed(3),fr_deg:+h.toFixed(3),inner_deg:+(s*a).toFixed(3),outer_deg:+(s*l).toFixed(3),rack_mm:+d.toFixed(2),steering_wheel_deg:+(e*Ge.limits.steer_wheel_ratio).toFixed(1),ackermann_residual:+(f-n/t).toFixed(6)}}function Dy(i,e,t=0){let n=ei[i],s=n.s,r=re(e,Ge.limits.bump_phys_min_mm,Ge.limits.bump_phys_max_mm)/1e3,o=.5*(n.uca_f[1]+n.uca_r[1]),a=.5*(Math.abs(n.uca_f[2])+Math.abs(n.uca_r[2])),l=.5*(n.lca_f[1]+n.lca_r[1]),c=.5*(Math.abs(n.lca_f[2])+Math.abs(n.lca_r[2])),h=n.ubj0[1],u=Math.abs(n.ubj0[2]),d=n.lbj0[1],f=Math.abs(n.lbj0[2]),m=Math.hypot(u-a,h-o),g=Math.hypot(f-c,d-l),_=Math.hypot(u-f,h-d),p=d+r,v=re(p-l,-g*.92,g*.92),y=c+Math.sqrt(Math.max(1e-6,g*g-v*v)),x=y-a,T=p-o,M=Math.hypot(x,T),E=(m*m-_*_+M*M)/(2*Math.max(1e-6,M)),R=Math.sqrt(Math.max(1e-8,m*m-E*E)),w=a+E*x/M,S=o+E*T/M,P=-T*(R/M),F=x*(R/M),G=[w+P,S+F],U=[w-P,S-F],[O,k]=G[1]>=U[1]?G:U,$=Math.atan2(f-u,h-d),V=Math.atan2(y-O,k-p),se=-(V-$)*Ah,de=(n.isFront?Ge.static_camber_front_deg:Ge.static_camber_rear_deg)+se,pe=.5*(u+f),he=.5*(h+d),ve=.5*(O+y),ue=.5*(k+p),X=Math.abs(n.hub0[2])-pe,j=n.hub0[1]-he,fe=V-$,ge=ve+X*Math.cos(fe)-j*Math.sin(fe),xe=ue+X*Math.sin(fe)+j*Math.cos(fe),We=r*.82,L=s*(r/.092),J=n.pushrod_lca_t,Q=.5*(n.lca_f[0]+n.lca_r[0]),te=[Q+J*(n.lbj0[0]-Q),l+J*(p-l)+.022,s*(c+J*(y-c))],Z=(ye,Ee)=>{let ce=Math.cos(Ee),Me=Math.sin(Ee);return[ye[0],ye[1]*ce-ye[2]*Me,ye[1]*Me+ye[2]*ce]},oe=n.rocker_pivot,ae=Z(n.rocker_push_arm,L),ee=Z(n.rocker_damp_arm,L),Ae=[oe[0]+ae[0],oe[1]+ae[1],oe[2]+ae[2]],be=[oe[0]+ee[0],oe[1]+ee[1],oe[2]+ee[2]],A=(n.isFront?t:0)*It,b=.5*(n.ubj0[0]+n.lbj0[0]),N=s*ve,z=n.tie_out0[0]-b,q=n.tie_out0[2]-s*pe,W=Math.cos(A),Se=Math.sin(A),le=[b+z*W+q*Se,n.tie_out0[1]+(xe-n.hub0[1]),N-z*Se+q*W];return{corner:i,bump_mm:+(r*1e3).toFixed(2),ubj:[n.ubj0[0],k,s*O],lbj:[n.lbj0[0],p,s*y],hub:[n.hub0[0],xe,s*ge],pushLow:te,pushHigh:Ae,dampOut:be,tieOut:le,rockerAngleRad:L,damperCompressionM:We,camber_gain_deg:+se.toFixed(3),camber_deg:+de.toFixed(2),steer_deg:+(n.isFront?t:0)}}function Eh(i){let e=Ly(i.steer_center_deg||0),t=re(i.pitch_deg||0,Ge.limits.pitch_min_deg,Ge.limits.pitch_max_deg),n=re(i.roll_deg||0,-Ge.limits.roll_max_deg,Ge.limits.roll_max_deg),s=t*It,r=n*It,o=t<-.05?Ge.dive_pitch_pivot_x_m:0,a=(i.heave_mm||0)/1e3,l={},c={};for(let Z of xn){let oe=ei[Z],ae=oe.hub0[0]-o,ee=oe.hub0[2],Ae=-(a+ae*Math.sin(s)-ee*Math.sin(r)),be=re(i.manual_bump_mm?.[Z]||0,Ge.limits.bump_manual_min_mm,Ge.limits.bump_manual_max_mm),A=re(Ae*1e3+be,Ge.limits.bump_phys_min_mm,Ge.limits.bump_phys_max_mm),b=Z==="FL"?e.fl_deg:Z==="FR"?e.fr_deg:0;l[Z]=Dy(Z,A,b),c[Z]=.368+be/1e3}let h=re(i.speed_kmh??250,Ge.limits.speed_min_kmh,Ge.limits.speed_max_kmh),u=h/3.6,d=1.225,f=2.02,m=re((i.drs_pct||0)/100,0,1),g=i.solver_aero||null,_=g?.cd_closed??.72,p=g?.cd_open??.56,v=g?.cl_closed??2.38,y=g?.cl_open??1.72,x=g?.front_balance_closed??.445,T=g?.front_balance_open??.515,M=_+(p-_)*m,E=v+(y-v)*m,R=x+(T-x)*m,w=.5*d*u*u,S=w*f*E,P=w*f*M,F=S*R,G=S*(1-R),U=i.lateral_g??+(n/1).toFixed(2),O=i.longitudinal_g??+(t<-.1?t*1.05:0).toFixed(2),k=9.81,$=Ge.mass_kg*k,V=$*Ge.front_weight_dist,se=$*(1-Ge.front_weight_dist),me=Ge.mass_kg*-O*k*Ge.cog_height_m/Ge.wheelbase_m,de=Ge.mass_kg*U*k*Ge.cog_height_m/Ge.front_track_m,pe=.54,he=Math.max(400,V+F+me),ve=Math.max(400,se+G-me),ue={FL:Math.round(Math.max(250,he*.5-de*pe)),FR:Math.round(Math.max(250,he*.5+de*pe)),RL:Math.round(Math.max(250,ve*.5-de*(1-pe))),RR:Math.round(Math.max(250,ve*.5+de*(1-pe)))},j=(i.solver_thermal||null)?.peak_temp_c??892,fe=re(Math.max(i.overlays?.thermal?.92:0,Math.max(0,-O)/2,i.brake_heat_override??0),0,1),ge=Math.round(95+(j-95)*fe),xe=i.solver_fea||null,Ie=xe?.peak_von_mises_mpa??264.5,We=xe?.yield_strength_mpa??503,L=re(Math.max(ue.FL,ue.FR)/5200,.45,1.35),J=+(Ie*(.72+.28*L)).toFixed(1),Q=+(We/Math.max(1,J)).toFixed(2),te=Ge.limits.drs_closed_deg+(Ge.limits.drs_open_deg-Ge.limits.drs_closed_deg)*m;return{ackermann:e,corners:l,bumpWorldY:c,sprungBody:{liftY:Ge.body_datum_lift_m+a,pivotX:o,pitchRad:s,rollRad:r,pitch_deg:+t.toFixed(2),roll_deg:+n.toFixed(2)},drs:{pct:Math.round(m*100),open:m>=.5,flap_angle_deg:+te.toFixed(1)},telemetry:{speed_kmh:Math.round(h),cd:+M.toFixed(3),cl:+E.toFixed(3),ld_ratio:+(E/Math.max(.01,M)).toFixed(2),downforce_total_n:Math.round(S),downforce_front_n:Math.round(F),downforce_rear_n:Math.round(G),drag_n:Math.round(P),aero_balance_front_pct:+(R*100).toFixed(1),drs_open:m>=.5,drs_pct:Math.round(m*100),lateral_g:+U.toFixed(2),longitudinal_g:+O.toFixed(2),pitch_deg:+t.toFixed(2),roll_deg:+n.toFixed(2),wheel_loads_n:ue,camber_deg:{FL:l.FL.camber_deg,FR:l.FR.camber_deg,RL:l.RL.camber_deg,RR:l.RR.camber_deg},travel_mm:{FL:l.FL.bump_mm,FR:l.FR.bump_mm,RL:l.RL.bump_mm,RR:l.RR.bump_mm},ackermann:{center_deg:e.center_deg,fl_deg:e.fl_deg,fr_deg:e.fr_deg,inner_deg:e.inner_deg,outer_deg:e.outer_deg,rack_mm:e.rack_mm,steering_wheel_deg:e.steering_wheel_deg},brake_peak_temp_c:ge,brake_intensity:+fe.toFixed(2),wishbone_peak_stress_mpa:J,wishbone_safety_factor:Q}}}var Tf=new D(0,1,0);function wf(i,e,t){let n=Array.isArray(e)?new D(...e):e,s=Array.isArray(t)?new D(...t):t,r=s.clone().sub(n),o=r.length();o<1e-6||(i.position.copy(n).add(s).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Tf,r.divideScalar(o)),i.scale.set(1,o,1))}function Af(i){return{cncAlu:mt("7075-T6 Billet Aluminum",13225686,.92,.22),tiRod:mt("Ti-6Al-4V Pushrod",9410210,.88,.26),anodRed:mt("Anodized 7075 Crimson",13114661,.78,.24,{clearcoat:.6}),anodGold:mt("Ohlins Anodized Gold",13935160,.86,.2,{clearcoat:.5}),springYellow:mt("Spring Steel High-Rate",15054894,.45,.28,{clearcoat:.7}),chrome:mt("Hard Chrome Shaft",15659767,.98,.08),carbonTub:i.carbon,matteCarbon:mt("Autoclave Monocoque Carbon",1908516,.35,.44),castAlu:mt("V16 Sand-Cast Billet Block",8159884,.84,.34),valveCover:mt("Kestrel V16 Red Crinkle",10162462,.42,.38),exhaustHot:mt("Inconel 718 Exhaust Manifold",11763294,.88,.26,{emissive:3871236,emissiveIntensity:.38}),turboComp:mt("Billet Compressor Scroll",13817823,.94,.16),radiatorCore:mt("Brazed Aluminum Core",10397102,.82,.38),alcantara:mt("Alcantara Charcoal",1513500,.05,.88),harnessRed:mt("FIA 6-Point Harness",14033956,.08,.68),dashGlow:mt("OLED Telemetry Cluster",726562,.1,.2,{emissive:1619711,emissiveIntensity:1.4}),feaDefault:mt("Wishbone 7075-T6 (FEA Ready)",13225686,.88,.24)}}function Ef(i,e){let t=[];i.traverse(s=>{if(s.isMesh&&(s.name==="Inner wheelhouse"&&(s.visible=!1,s.userData.replacedByEngineering=!0,t.push(s)),s.name==="Sill return and wheel liners")){let r=s.geometry.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=r.getZ(o),h=Math.sign(c)||1,u=Math.abs(c),d=Math.abs(a-1.46),f=Math.abs(a+1.46),m=Math.min(d,f);if(m<.48){let g=at(.48,.36,m),_=at(.955,.71,u),v=d<f?.545:.6,y=Pe(u,v,g*_*.92),x=l+g*_*.068;r.setXYZ(o,a,x,h*y)}}r.needsUpdate=!0,s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}});let n=nt(i,"01b | Engineered Recessed Wheelhouse Tubs");for(let s of[-1,1])for(let[r,o,a,l]of[["Front",1.46,.535,.445],["Rear",-1.46,.59,.44]])et(n,`Carbon inner wheelhouse ${r} ${s>0?"R":"L"}`,e.dark,48,6,(c,h)=>{let u=(.5-c)*Xe*1.38,d=l*(1-.88*h);return[o+d*xt(u),.368+d*gn(u),s*a]},s>0);return{tubs:n,replacedCount:t.length}}function Cf(i,e,t){let n=nt(i,"07 | Carbon Monocoque & Cockpit");rt(n,"Monocoque Survival Cell Floor",t.matteCarbon,[.12,.195,0],[2.42,.055,.96]);for(let u of[-1,1]){let d=u>0?"R":"L";rt(n,`Monocoque Side Sill ${d}`,t.carbonTub,[.1,.34,u*.49],[1.72,.26,.095]),rt(n,`Front Suspension Bulkhead Rail ${d}`,t.carbonTub,[1.44,.36,u*.31],[.56,.34,.085]),wt(n,`Carbon A-Pillar Frame ${d}`,t.carbonTub,.022,[[.86,.62,u*.47],[.56,.88,u*.44],[.16,1.11,u*.38],[-.36,1.08,u*.38]],24,8)}let s=new Be(new gt(.085,.21,.52,16),t.carbonTub);s.name="FIA Front Carbon Crash Box",s.rotation.z=-Xe/2,s.position.set(1.91,.31,0),s.scale.set(1,1,1.35),n.add(s),rt(n,"Front Bulkhead Transverse Bridge",t.cncAlu,[1.455,.58,0],[.11,.09,.72]),rt(n,"Front Footwell Bulkhead",t.matteCarbon,[1.14,.42,0],[.06,.44,.84]),rt(n,"Rear Carbon Firewall",t.matteCarbon,[-.52,.54,0],[.07,.68,.94]),wt(n,"FIA Titanium Roll Hoop",t.tiRod,.024,[[-.46,.55,-.4],[-.46,.98,-.32],[-.44,1.12,0],[-.46,.98,.32],[-.46,.55,.4]],32,10);for(let u of[-1,1]){let d=nt(n,u<0?"Driver Carbon Bucket Seat":"Passenger Carbon Bucket Seat"),f=u*.255;rt(d,"Seat Base",t.alcantara,[-.04,.26,f],[.46,.07,.36]);let m=rt(d,"Seat Backrest",t.alcantara,[-.31,.52,f],[.08,.54,.36]);m.rotation.z=.36;let g=rt(d,"Carbon Seat Shell",t.carbonTub,[-.35,.51,f],[.03,.56,.39]);g.rotation.z=.36;for(let _ of[-1,1]){let p=rt(d,"Seat Bolster",t.alcantara,[-.14,.36,f+_*.175],[.42,.15,.055]);p.rotation.z=.14;let v=rt(d,"Racing Harness",t.harnessRed,[-.26,.55,f+_*.08],[.015,.46,.042]);v.rotation.z=.36}}rt(n,"Carbon Center Spine Console",t.carbonTub,[.22,.38,0],[1.18,.22,.13]),rt(n,"Dashboard Carbon Cowl",t.matteCarbon,[.68,.64,0],[.34,.14,.88]);let r=rt(n,"Digital Telemetry Dash",t.dashGlow,[.62,.69,-.255],[.02,.1,.22]);r.rotation.z=-.25;let o=nt(n,"Billet Racing Pedal Box");rt(o,"Pedal Box Floor Mount",t.cncAlu,[.98,.25,-.255],[.16,.04,.26]);for(let[u,[d,f]]of[["Clutch",-.075],["Brake",0],["Throttle",.075]].entries()){let m=rt(o,`${d} Pedal`,t.cncAlu,[.95,.37,-.255+f],[.014,.16,.042]);m.rotation.z=.24}let a=new Be(new gt(.018,.022,.58,12),t.tiRod);a.name="Collapsible Steering Column",a.rotation.z=Xe/2-.3,a.position.set(.68,.6,-.255),n.add(a);let l=nt(n,"SteeringWheel_Pivot");l.position.set(.41,.68,-.255),l.rotation.z=-.3;let c=nt(l,"GT3 Carbon Steering Wheel");c.userData.interactivePart="steering_wheel";let h=rt(c,"Steering Center Plate",t.carbonTub,[0,0,0],[.022,.125,.25]);h.userData.interactivePart="steering_wheel",rt(c,"Steering Telemetry Screen",t.dashGlow,[-.014,.022,0],[.008,.048,.088]);for(let u of[-1,1]){let d=new Be(new gt(.017,.017,.145,12),t.alcantara);d.name=u>0?"Steering Grip R":"Steering Grip L",d.position.set(-.005,0,u*.132),d.userData.interactivePart="steering_wheel",c.add(d),rt(c,`Shift Paddle ${u>0?"Up":"Down"}`,t.anodRed,[.022,.015,u*.095],[.006,.068,.042])}return rt(c,"Top Rim Bar",t.carbonTub,[-.004,.068,0],[.018,.02,.24]),rt(c,"Top Center Marker",t.anodRed,[-.006,.068,0],[.021,.022,.018]),{group:n,steeringWheelPivot:l}}function Rf(i,e,t){let n=nt(i,"08 | V16 Quad-Turbo Powertrain & Cooling");rt(n,"V16 Billet Engine Block",t.castAlu,[-.97,.36,0],[.74,.26,.3]),rt(n,"Dry-Sump Carbon Oil Pan",t.matteCarbon,[-.97,.21,0],[.72,.06,.28]);for(let r of[-1,1]){let o=r>0?"R":"L",a=nt(n,`V16 Bank ${o}`);a.position.set(-.97,.44,r*.14),a.rotation.x=r*.56,rt(a,`Cylinder Head ${o}`,t.castAlu,[0,.06,0],[.72,.11,.15]),rt(a,`Valve Cover ${o}`,t.valveCover,[0,.135,0],[.7,.045,.14]);let l=new Be(new gt(.052,.058,.68,16),t.carbonTub);l.name=`Carbon Intake Plenum ${o}`,l.rotation.z=Xe/2,l.position.set(-.97,.66,r*.1),n.add(l);for(let h=0;h<8;h++){let u=-1.27+h*.086,d=new Be(new gt(.015,.015,.14,10),t.cncAlu);d.name=`Intake Runner ${o}${h+1}`,d.position.set(u,.57,r*.13),d.rotation.x=-r*.32,n.add(d)}for(let[h,u]of[-.82,-1.16].entries()){let d=nt(n,`Turbocharger ${o}${h+1}`);d.position.set(u,.51,r*.31);let f=new Be(new zi(.054,.024,10,20),t.turboComp);f.rotation.y=Xe/2,f.position.set(.025,0,0),f.name=`Compressor Scroll ${o}${h+1}`,d.add(f);let m=new Be(new zi(.048,.021,10,20),t.exhaustHot);m.rotation.y=Xe/2,m.position.set(-.028,0,0),m.name=`Turbine Housing ${o}${h+1}`,d.add(m),wt(n,`Inconel Header ${o}${h+1}`,t.exhaustHot,.019,[[u+.08,.44,r*.24],[u+.02,.42,r*.32],[u-.03,.51,r*.31]],14,8)}wt(n,`Titanium Exhaust Downpipe ${o}`,t.exhaustHot,.03,[[-1.18,.51,r*.3],[-1.48,.54,r*.26],[-1.88,.58,r*.16],[-2.18,.59,r*.085]],24,10);let c=nt(n,`Sidepod Radiator ${o}`);c.position.set(-.62,.44,r*.68),c.rotation.y=r*.32,c.rotation.z=-.22,rt(c,`Radiator Core ${o}`,t.radiatorCore,[0,0,0],[.46,.29,.065]),rt(c,`Radiator End Tank Top ${o}`,t.cncAlu,[0,.16,0],[.48,.035,.075]),rt(c,`Radiator End Tank Bot ${o}`,t.cncAlu,[0,-.16,0],[.48,.035,.075]),wt(n,`Charge Air Pipe ${o}`,t.cncAlu,.024,[[-.64,.56,r*.58],[-.72,.66,r*.36],[-.78,.67,r*.14]],16,8)}let s=new Be(new gt(.125,.175,.62,16),t.matteCarbon);return s.name="7-Speed Sequential Transaxle",s.rotation.z=Xe/2,s.position.set(-1.62,.37,0),s.scale.set(1.15,1,1.35),n.add(s),rt(n,"Rear Transaxle Suspension Bulkhead",t.cncAlu,[-1.455,.44,0],[.16,.38,.62]),rt(n,"FIA Rear Carbon Crash Structure",t.carbonTub,[-2.04,.34,0],[.28,.13,.22]),{group:n}}function Fy(i=.025,e=.0046,t=8.5,n=96){let s=[];for(let a=0;a<=80;a++){let l=a/80,c=l*t*2*Xe;s.push(new D(i*gn(c),l-.5,i*xt(c)))}let o=new mn(s);return new Si(o,n,e,8,!1)}function Pf(i,e){let t=nt(i,"09 | 4-Corner Double-Wishbone Pushrod Suspension"),n=new gt(1,1,1,12),s=Fy(.026,.0048,8.5,92);function r(_,p,v,y,x=null){let T=new Be(n,y);return T.name=p,x&&(T.userData.interactivePart=x),_.add(T),{mesh:T,r:v}}function o(_,p,v){let y=Array.isArray(p)?new D(...p):p,x=Array.isArray(v)?new D(...v):v,T=x.clone().sub(y),M=T.length();M<1e-6||(_.mesh.position.copy(y).add(x).multiplyScalar(.5),_.mesh.quaternion.setFromUnitVectors(Tf,T.divideScalar(M)),_.mesh.scale.set(_.r,M,_.r))}let a=nt(t,"Front Steering Rack & Pinion"),l=new Be(new gt(.026,.026,.56,16),e.anodRed);l.name="Steering Rack Billet Housing",l.rotation.x=Xe/2,l.position.set(1.318,.305,0),a.add(l);let c=new Be(new gt(.022,.026,.14,12),e.cncAlu);c.name="Steering Pinion Housing",c.position.set(1.29,.35,-.255),c.rotation.z=-.35,a.add(c);let h=new Be(new gt(.012,.012,.7,12),e.chrome);h.name="Steering Rack Translating Shaft",h.rotation.x=Xe/2,h.position.set(1.318,.305,0),a.add(h);let u=new Be(new gt(.01,.01,.7,12),e.anodRed);u.name="Front Anti-Roll Bar",u.rotation.x=Xe/2,u.position.set(1.552,.562,0),t.add(u);let d=new Be(new gt(.01,.01,.68,12),e.anodRed);d.name="Rear Anti-Roll Bar",d.rotation.x=Xe/2,d.position.set(-1.36,.576,0),t.add(d);let f={},m=[];for(let _ of xn){let p=ei[_],v=p.s,y=nt(t,`Suspension_${_}`),x=p.isFront?e.feaDefault.clone():e.cncAlu;p.isFront&&(x.name=`Wishbone_LCA_${_}_Mat`);let T=r(y,`UCA_FrontArm_${_}`,.0105,e.cncAlu),M=r(y,`UCA_RearArm_${_}`,.0105,e.cncAlu),E=r(y,`LCA_FrontArm_${_}`,.0135,x),R=r(y,`LCA_RearArm_${_}`,.0135,x),w=r(y,`LCA_CrossBrace_${_}`,.0095,x),S=r(y,`Pushrod_${_}`,.0095,e.tiRod),P=r(y,p.isFront?`Steering_TieRod_${_}`:`Rear_ToeLink_${_}`,.0085,e.tiRod),F=p.isFront?null:r(y,`Rear_CV_DriveAxle_${_}`,.017,e.matteCarbon),G=r(y,`ARB_DropLink_${_}`,.0055,e.tiRod);p.isFront&&m.push(E.mesh,R.mesh,w.mesh);let U=Nn(y,`UBJ_${_}`,e.anodGold,p.ubj0,[.016,.016,.016]),O=Nn(y,`LBJ_${_}`,e.anodGold,p.lbj0,[.018,.018,.018]),k=nt(y,`RockerBellcrank_${_}`);k.position.set(...p.rocker_pivot);let $=new Bi;$.moveTo(0,0),$.lineTo(v*.095,.042),$.lineTo(-v*.068,.058),$.closePath();let V=new ms($,{depth:.022,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2});V.rotateY(Xe/2),V.translate(-.011,0,0);let se=yr(k,`Bellcrank_Plate_${_}`,V,e.anodRed),me=new Be(new gt(.01,.01,.036,12),e.chrome);me.rotation.z=Xe/2,me.name=`Bellcrank_PivotBolt_${_}`,k.add(me);let de=r(y,`Coilover_Body_${_}`,.018,e.anodGold),pe=r(y,`Coilover_Shaft_${_}`,.008,e.chrome),he=new Be(s,e.springYellow);he.name=`Coilover_HelicalSpring_${_}`,y.add(he);let ve=nt(y,`Upright_Knuckle_${_}`),ue=-v*.115;rt(ve,`Upright_MainBody_${_}`,e.cncAlu,[0,0,ue],[.072,.285,.046]);let X=new Be(new gt(.056,.062,.095,18),e.cncAlu);X.name=`Upright_HubBoss_${_}`,X.rotation.x=Xe/2,X.position.set(0,0,ue+v*.052),ve.add(X);let j=(p.isFront,-.105);rt(ve,`Upright_SteerArm_${_}`,e.cncAlu,[j*.55,-.058,ue-v*.012],[.115,.028,.026]),rt(ve,`Upright_UpperClevis_${_}`,e.anodRed,[-.012,.15,ue-v*.014],[.042,.032,.036]),rt(ve,`Upright_LowerClevis_${_}`,e.anodRed,[.006,-.144,ue+v*.005],[.044,.032,.038]),f[_]={group:y,hp:p,ucaF:T,ucaR:M,lcaF:E,lcaR:R,lcaCross:w,pushrod:S,tieRod:P,cvShaft:F,arbDrop:G,ubjSphere:U,lbjSphere:O,rockerPivot:k,damperBody:de,damperShaft:pe,coilSpring:he,upright:ve,lcaMat:x}}function g(_){let p=(_.ackermann.rack_mm||0)/1e3;h.position.z=p;for(let v of xn){let y=f[v],x=y.hp,T=_.corners[v];o(y.ucaF,x.uca_f,T.ubj),o(y.ucaR,x.uca_r,T.ubj),o(y.lcaF,x.lca_f,T.lbj),o(y.lcaR,x.lca_r,T.lbj);let M=x.lca_f.map((U,O)=>Pe(U,T.lbj[O],.65)),E=x.lca_r.map((U,O)=>Pe(U,T.lbj[O],.65));o(y.lcaCross,M,E),y.ubjSphere.position.set(...T.ubj),y.lbjSphere.position.set(...T.lbj),y.rockerPivot.rotation.x=T.rockerAngleRad,o(y.pushrod,T.pushLow,T.pushHigh);let R=x.damper_chassis,w=T.dampOut,S=R.map((U,O)=>Pe(U,w[O],.58));o(y.damperBody,R,S),o(y.damperShaft,R,w);let P=R.map((U,O)=>Pe(U,w[O],.14)),F=R.map((U,O)=>Pe(U,w[O],.88));wf(y.coilSpring,P,F),o(y.arbDrop,x.arb_chassis,T.pushHigh);let G=x.isFront?[x.rack_in0[0],x.rack_in0[1],x.rack_in0[2]+p]:x.rack_in0;o(y.tieRod,G,T.tieOut),y.cvShaft&&o(y.cvShaft,x.cv_in,[T.hub[0],T.hub[1],x.s*(Math.abs(T.hub[2])-.095)]),y.upright.position.set(...T.hub),y.upright.rotation.set(x.s*T.camber_deg*It,T.steer_deg*It,0,"YXZ")}}return{group:t,cornerRigs:f,wishboneFeaMeshes:m,updateSuspension:g}}function If(i,e,t){let n=i.getObjectByName("K1 \u2022 Wing incidence pivot Z"),s=new _t;s.name="DRS_Active_Flap_Pivot",s.position.set(-.25,.117,0),n?n.add(s):i.add(s);let r=.914,o=et(s,"DRS Active Upper Flap",e.carbon,36,20,(x,T)=>{let M=x*2*Xe,E=.5-.5*gn(M),R=x<.5?1:-1,w=Pe(.132,-.015,E),S=.014*xt(Xe*E)+.008*(1-E),P=.0095*Math.sqrt(Math.max(0,4*E*(1-E)))*(1.2-.55*E),F=r*(2*T-1);return[w,S+R*P,F]},!1);o.userData.interactivePart="drs_flap";let a=rt(s,"DRS Flap Gurney Strip",e.paint,[-.014,.008,0],[.008,.014,r*2]);a.userData.interactivePart="drs_flap";let l=nt(n||i,"DRS Hydraulic Actuator Pod"),c=rt(l,"DRS Actuator Fairing",t.matteCarbon,[-.04,.088,0],[.22,.052,.056]);c.userData.interactivePart="drs_flap";let h=rt(l,"DRS Actuator Endcap",t.anodRed,[-.155,.088,0],[.018,.036,.042]);h.userData.interactivePart="drs_flap";let u=new Be(new gt(.0055,.0055,1,10),t.chrome);u.name="DRS Hydraulic Pushrod",l.add(u);let d=nt(i,"10 | Articulated Doors & Hatches"),f={};for(let x of[-1,1]){let T=x>0?"R":"L",M=nt(d,`ButterflyDoor_Pivot_${T}`);M.position.set(.73,.77,x*.86);let E=nt(M,`ButterflyDoor_Panel_${T}`),R=et(E,`Butterfly Door Outer Skin ${T}`,e.paint,26,16,(P,F)=>{let G=Pe(-.3,.72,P),U=Pe(.185,.755,F),O=Qt(G,U,x,.012);return[O[0]-.73,O[1]-.77,O[2]-x*.86]},x<0);R.userData.interactivePart=`door_${T.toLowerCase()}`;let w=et(E,`Butterfly Door Carbon Liner ${T}`,t.carbonTub,22,14,(P,F)=>{let G=Pe(-.27,.69,P),U=Pe(.21,.735,F),O=Qt(G,U,x,-.022);return[O[0]-.73,O[1]-.77,O[2]-x*.86]},x>0);w.userData.interactivePart=`door_${T.toLowerCase()}`;let S=new Be(new gt(.008,.008,.34,8),t.chrome);S.name=`Door Strut ${T}`,S.position.set(-.16,-.18,x*.04),S.rotation.z=.65,E.add(S),M.visible=!1,f[T]=M}let m=nt(d,"EngineDecklid_Pivot");m.position.set(-.98,1.025,0);let g=et(m,"Carbon Engine Decklid Hatch",t.carbonTub,24,18,(x,T)=>{let M=Pe(-1.74,-.99,x),E=Pe(-.46,.46,T),R=yt(M,E,.014);return[R[0]+.98,R[1]-1.025,R[2]]},!0);g.userData.interactivePart="decklid";let _=et(m,"Lexan V16 Viewing Window",e.glass,16,10,(x,T)=>{let M=Pe(-1.66,-1.06,x),E=Pe(-.24,.24,T),R=yt(M,E,.019);return[R[0]+.98,R[1]-1.025,R[2]]},!0);_.userData.interactivePart="decklid",m.visible=!1;let p=nt(d,"FrontBonnet_Pivot");p.position.set(1.74,.655,0);let v=et(p,"Front Service Bonnet Cover",t.carbonTub,18,16,(x,T)=>{let M=Pe(1.24,1.73,x),E=Pe(-.44,.44,T),R=yt(M,E,.014);return[R[0]-1.74,R[1]-.655,R[2]]},!0);v.userData.interactivePart="bonnet",p.visible=!1;function y(x,T){let M=T.drs.flap_angle_deg*It;s.rotation.z=M;let E=new D(.085,.018,0).applyAxisAngle(new D(0,0,1),M).add(s.position);wf(u,new D(-.15,.088,0),E);let R=Math.max(0,Math.min(Ge.limits.door_max_deg,x.door_open_deg||0)),w=R>.5;for(let F of[-1,1]){let G=f[F>0?"R":"L"];if(G.visible=w,w){let U=R*It;G.rotation.set(-F*U*.72,F*U*.55,-U*.35,"YXZ")}}let S=Math.max(0,Math.min(Ge.limits.decklid_max_deg,x.decklid_open_deg||0));m.visible=S>.5,m.visible&&(m.rotation.z=-S*It);let P=Math.max(0,Math.min(Ge.limits.bonnet_max_deg,x.bonnet_open_deg||0));p.visible=P>.5,p.visible&&(p.rotation.z=-P*It)}return{drsFlapPivot:s,drsPod:l,doorPivots:f,decklidPivot:m,bonnetPivot:p,updateArticulated:y}}function Lf(i,e){let t=nt(i,"Chassis_Avatar_Skeleton");t.visible=!1;let n=48,s=new Float32Array(n*2*3),r=new Float32Array(n*2*3),o=new ct;o.setAttribute("position",new Rt(s,3)),o.setAttribute("color",new Rt(r,3));let a=new Zt({vertexColors:!0,transparent:!0,opacity:.94,depthTest:!1,blending:ai}),l=new pn(o,a);l.renderOrder=15,l.name="Avatar_Kinematic_Wireframe",t.add(l);let c=new tn({color:61695,depthTest:!1,transparent:!0,opacity:.92}),h=new Mi(.018,10,8),u=[];for(let p=0;p<20;p++){let v=new Be(h,c);v.renderOrder=16,t.add(v),u.push(v)}let d=new Be(new or(.055,0),new tn({color:61695,wireframe:!0,depthTest:!1}));d.name="CoG_Marker",d.position.set(-.175,Ge.cog_height_m,0),d.renderOrder=17,t.add(d);let f=new Be(new or(.048,0),new tn({color:16750592,wireframe:!0,depthTest:!1}));f.name="CoP_Marker",f.position.set(-.16,.52,0),f.renderOrder=17,t.add(f);let m=nt(e,"Wheel_Vertical_Load_Vectors");m.visible=!1;let g={};for(let p of xn){let v=ei[p],y=nt(m,`LoadVector_${p}`);y.position.set(v.hub0[0],.008,v.hub0[2]);let x=new tn({color:58879,transparent:!0,opacity:.92,depthTest:!1}),T=new Be(new gt(.012,.012,1,10),x);T.position.y=.5,T.renderOrder=18;let M=new Be(new fs(.036,.095,12),x);M.position.y=1.04,M.renderOrder=18;let E=new Be(new Jn(.07,.095,24),x);E.rotation.x=-Xe/2,E.renderOrder=18,y.add(T,M,E),g[p]={group:y,shaft:T,head:M,ring:E,mat:x}}function _(p,v){if(t.visible=v,m.visible=v,!v)return;let y=0,x=(w,S,P,F,G)=>{if(y>=n)return;let U=y*6;s[U]=w[0],s[U+1]=w[1],s[U+2]=w[2],s[U+3]=S[0],s[U+4]=S[1],s[U+5]=S[2],r[U]=P,r[U+1]=F,r[U+2]=G,r[U+3]=P,r[U+4]=F,r[U+5]=G,y++};x([1.46,.36,0],[-1.46,.36,0],0,.92,1),x([1.318,.305,-.335+p.ackermann.rack_mm/1e3],[1.318,.305,.335+p.ackermann.rack_mm/1e3],1,.85,.15);let T=0;for(let w of xn){let S=ei[w],P=p.corners[w];x(S.uca_f,P.ubj,0,.9,1),x(S.uca_r,P.ubj,0,.9,1),x(S.lca_f,P.lbj,.1,.7,1),x(S.lca_r,P.lbj,.1,.7,1),x(P.lbj,P.ubj,1,1,1),x(P.pushLow,P.pushHigh,1,.58,.12),x(P.dampOut,S.damper_chassis,1,.84,.2);let F=S.isFront?[S.rack_in0[0],S.rack_in0[1],S.rack_in0[2]+p.ackermann.rack_mm/1e3]:S.rack_in0;x(F,P.tieOut,.45,1,.35);let G=[Math.sin(P.steer_deg*It)*.22,0,Math.cos(P.steer_deg*It)*.22];x([P.hub[0]-G[0],P.hub[1],P.hub[2]-G[2]],[P.hub[0]+G[0],P.hub[1],P.hub[2]+G[2]],.95,.28,.55),T+3<u.length&&(u[T++].position.set(...P.ubj),u[T++].position.set(...P.lbj),u[T++].position.set(...P.hub),u[T++].position.set(...P.pushHigh))}o.setDrawRange(0,y*2),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0;let M=p.telemetry.aero_balance_front_pct/100;f.position.x=Pe(-1.46,1.46,M);let E=p.telemetry.wheel_loads_n,R=new je;for(let w of xn){let S=E[w]||3e3,P=Math.min(1,Math.max(0,(S-1200)/7e3)),F=.18+P*.85,G=g[w];G.shaft.scale.set(1,F,1),G.shaft.position.y=F*.5,G.head.position.y=F+.045,P<.5?R.setHex(58879).lerp(new je(16757504),P*2):R.setHex(16757504).lerp(new je(16723541),(P-.5)*2),G.mat.color.copy(R)}}return{skelSprung:t,loadArrowsGroup:m,updateAvatar:_}}function Ao(i){let e=re(i,0,1),t=re(.1357+e*(4.6153+e*(-42.6603+e*(132.131+e*(-152.9423+e*59.2863)))),0,1),n=re(.0914+e*(2.2641+e*(-14.0195+e*(32.2156+e*(-28.6787+e*8.1518)))),0,1),s=re(.1066+e*(12.7519+e*(-60.582+e*(110.3627+e*(-89.9031+e*27.3482)))),0,1);return[t,n,s]}function Ny(i){let e=re((i-120)/800,0,1);if(e<.25){let n=e/.25;return[Pe(.14,.55,n),Pe(.12,.04,n),Pe(.15,.02,n)]}if(e<.55){let n=(e-.25)/.3;return[Pe(.55,.96,n),Pe(.04,.24,n),Pe(.02,.02,n)]}if(e<.82){let n=(e-.55)/.27;return[Pe(.96,1,n),Pe(.24,.72,n),Pe(.02,.12,n)]}let t=(e-.82)/.18;return[1,Pe(.72,.96,t),Pe(.12,.62,t)]}async function Df(i="../sim/results"){let e={aero:`${i}/aero_field.json`,fea:`${i}/wishbone_fea_cloud.json`,thermal:`${i}/brake_thermal_cloud.json`,dynamics:`${i}/suspension_dynamics.json`},t={status:{aero:"calibrated_fallback",fea:"calibrated_fallback",thermal:"calibrated_fallback",dynamics:"calibrated_fallback"},aero:null,fea:null,thermal:null,dynamics:null};async function n(l,c){try{let h=await fetch(c,{cache:"no-store"});if(!h.ok)return null;let u=await h.json();if(u&&typeof u=="object")return t.status[l]="live_solver",u}catch{}return null}let[s,r,o,a]=await Promise.all([n("aero",e.aero),n("fea",e.fea),n("thermal",e.thermal),n("dynamics",e.dynamics)]);return s&&(t.aero=Uy(s)),r&&(t.fea=Oy(r)),o&&(t.thermal=ky(o)),a&&(t.dynamics=a),t}function Uy(i){let e=i.drs_closed||i.closed||i.baseline||i,t=i.drs_open||i.open||i,n=(f,m)=>typeof f=="number"&&Number.isFinite(f)?f:m,s=n(e.cd??e.Cd??i.cd_closed,.72),r=n(t.cd??t.Cd??i.cd_open,s*.78),o=Math.abs(n(e.cl??e.Cl??e.cl_downforce??i.cl_closed,2.38)),a=Math.abs(n(t.cl??t.Cl??t.cl_downforce??i.cl_open,o*.72)),l=re(n(e.front_balance??e.aero_balance_front??i.front_balance_closed,.445),.25,.65),c=re(n(t.front_balance??t.aero_balance_front??i.front_balance_open,.515),.25,.65),h=i.surface_cp||i.cp_cloud||e.cp_points||e.surface_cp||e.points||i.points||null,u=e.streamlines||i.streamlines_closed||i.streamlines||null,d=t.streamlines||i.streamlines_open||null;return{cd_closed:s,cd_open:r,cl_closed:o,cl_open:a,front_balance_closed:l>1?l/100:l,front_balance_open:c>1?c/100:c,surface_points:Array.isArray(h)&&h.length>20?h:null,streamlines_closed:Array.isArray(u)&&u.length>0?u:null,streamlines_open:Array.isArray(d)&&d.length>0?d:null,solver_name:i.solver||i.metadata?.solver||"Panel+VLM Aero"}}function Oy(i){let e=(a,l)=>typeof a=="number"&&Number.isFinite(a)?a:l,t=i.active_summary||i.summary||{},n=e(t.max_vm_MPa??t.peak_von_mises_mpa??i.peak_von_mises_mpa??i.max_von_mises_mpa,102.63),s=e(i.meta?.material?.yield_strength_MPa??i.material?.yield_strength_mpa??i.yield_strength_mpa,503),r=e(t.safety_factor??i.safety_factor,+(s/Math.max(1,n)).toFixed(2)),o=i.points||i.nodes||i.cloud||i.stress_cloud||null;return{peak_von_mises_mpa:n,yield_strength_mpa:s,safety_factor:r,points:Array.isArray(o)&&o.length>10?o:null,solver_name:i.meta?.solver||i.solver||"CalculiX CCX 2.21"}}function ky(i){let e=(r,o)=>typeof r=="number"&&Number.isFinite(r)?r:o,t=i.active_summary||i.summary||{},n=e(t.peak_surface_temp_C??i.iteration_2_optimized?.peak_surface_temp_C??i.peak_temp_c??i.max_temp_c??i.peak_rotor_temp_c,741.7),s=e(i.ambient_temp_c??i.min_temp_c,30);return{peak_temp_c:n,ambient_temp_c:s,radial_profile:i.rotor_points||i.radial_profile||i.nodes||i.points||null,solver_name:i.meta?.solver||i.solver||"Crank-Nicolson FVM"}}function Ff(i){let e=new _t;e.name="Overlay_Aero_CFD",e.visible=!1,i.add(e);let t=new cn({transparent:!0,depthWrite:!1,blending:yi,uniforms:{uSize:{value:14},uOpacity:{value:.78}},vertexShader:`
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uSize;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(uSize * (6.2 / max(1.0, -mv.z)), 3.0, 26.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      uniform float uOpacity;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        float alpha = smoothstep(0.25, 0.04, r2) * uOpacity;
        gl_FragColor = vec4(vColor, alpha);
      }
    `}),n=[];function s(U,O,k){let $=-.18;$+=1.15*Math.exp(-(((U-2.25)/.24)**2+(k/.65)**2)),U>1.85&&O<.22&&($+=.85*Math.exp(-(((U-2.28)/.22)**2))),$-=.72*Math.exp(-(((U-1.48)/.42)**2+((Math.abs(k)-.72)/.35)**2)),$+=.68*Math.exp(-(((U-.88)/.24)**2+(k/.52)**2)),$-=.58*Math.exp(-(((U+.05)/.52)**2+(k/.48)**2)),$-=.62*Math.exp(-(((U+1.85)/.42)**2));let V=$,se=$;return U<-1.95&&O>1.18&&(V=O>1.32?.65:-1.55,se=O>1.32?.2:-.52),[re(V,-1.6,1.05),re(se,-1.6,1.05)]}for(let U=0;U<=42;U++){let O=Pe(-2.26,2.21,U/42),k=qt(O)*.96;for(let $=-7;$<=7;$++){let V=$/7*k,se=yt(O,V,.024),[me,de]=s(se[0],se[1],se[2]);n.push({x:se[0],y:se[1],z:se[2],cpClosed:me,cpOpen:de})}}for(let U of[-1,1])for(let O=0;O<=26;O++){let k=Pe(-2.15,2.05,O/26);for(let $=0;$<4;$++){let V=Pe(.24,.76,$/3),se=Qt(k,V,U,.022),[me,de]=s(se[0],se[1],se[2]);n.push({x:se[0],y:se[1],z:se[2],cpClosed:me,cpOpen:de})}}for(let U=0;U<=10;U++){let O=Pe(-2.59,-2.06,U/10);for(let k=-9;k<=9;k++){let $=k/9*.9;n.push({x:O,y:1.365,z:$,cpClosed:.72,cpOpen:.18}),n.push({x:O,y:1.285,z:$,cpClosed:-1.55,cpOpen:-.48})}}let r=new ct,o=new us(r,t);o.name="Aero_Cp_Surface_Cloud",e.add(o);function a(U){let O=U.length,k=new Float32Array(O*3),$=new Float32Array(O*3);for(let V=0;V<O;V++)k[V*3]=U[V].x,k[V*3+1]=U[V].y,k[V*3+2]=U[V].z;return r.dispose(),r=new ct,r.setAttribute("position",new Rt(k,3)),r.setAttribute("color",new Rt($,3)),o.geometry=r,U}let l=a(n);function c(U,O=1){let k=r.attributes.color,$=k.array;for(let V=0;V<l.length;V++){let se=Pe(l[V].cpClosed,l[V].cpOpen,U)*O,me=re((se+1.5)/2.5,0,1),[de,pe,he]=Ao(me);$[V*3]=de,$[V*3+1]=pe,$[V*3+2]=he}k.needsUpdate=!0}c(0,1);let h=new _t;h.name="Aero_Velocity_Streamlines",e.add(h);let u=[-.82,-.58,-.34,-.14,.14,.34,.58,.82],d=[.075,.24],f=[];function m(U,O,k){let $=[],V=[2.95,2.45,2.05,1.55,.95,.35,-.25,-.85,-1.45,-1.98,-2.36,-2.72,-3.25,-3.85],se=Math.abs(U);for(let me of V){let de;if(me>2.25)de=.26+O*.95+(me-2.25)*.04;else if(me>=-2.25){let he=qt(re(me,-2.28,2.22)),ve=re(U,-he*.95,he*.95);de=yt(re(me,-2.28,2.22),ve,0)[1]+O+.045*Math.sin(re((me+2.25)/4.5,0,1)*Xe)}else{let he=-2.25-me,ve=se<.92?1.38+O*.72:.92+O,ue=k?.085*he:.34*he,X=k?.015*Math.sin(he*4):.055*Math.sin(he*5.2+se*3);de=ve+ue+X}let pe=me<-2.25?k?.96:.88:me>.2&&me<1.2?1.04:1;$.push(new D(me,de,U*pe))}return new mn($)}let g=10,_=u.length*d.length,p=new Float32Array(_*g*3),v=new Float32Array(_*g*3),y=new ct;y.setAttribute("position",new Rt(p,3)),y.setAttribute("color",new Rt(v,3));let x=new hs({size:.048,vertexColors:!0,transparent:!0,opacity:.95,blending:ai,depthWrite:!1}),T=new us(y,x);T.name="Aero_Flow_Particles",h.add(T);for(let U of u)for(let O of d){let k=m(U,O,!1),$=m(U,O,!0),V=44,se=new Float32Array((V+1)*3),me=new Float32Array((V+1)*3),de=new ct;de.setAttribute("position",new Rt(se,3)),de.setAttribute("color",new Rt(me,3));let pe=new Zt({vertexColors:!0,transparent:!0,opacity:.62,blending:ai,depthWrite:!1}),he=new ir(de,pe);h.add(he),f.push({curveClosed:k,curveOpen:$,line:he,segs:V,phase:Math.random()})}let M=-1,E=-1;function R(U,O){let k=new D,$=new D;for(let V of f){let se=V.line.geometry.attributes.position.array,me=V.line.geometry.attributes.color.array;for(let de=0;de<=V.segs;de++){let pe=de/V.segs;V.curveClosed.getPoint(pe,k),V.curveOpen.getPoint(pe,$),se[de*3]=Pe(k.x,$.x,U),se[de*3+1]=Pe(k.y,$.y,U),se[de*3+2]=Pe(k.z,$.z,U);let he=re((.24+.5*Math.sin(pe*Xe)+(pe>.72?U*.24-.1:0))*(.65+.45*O),.1,.98),[ve,ue,X]=Ao(he);me[de*3]=ve,me[de*3+1]=ue,me[de*3+2]=X}V.line.geometry.attributes.position.needsUpdate=!0,V.line.geometry.attributes.color.needsUpdate=!0}}R(0,.85);let w=0,S=new D,P=new D;function F(U){if(U){if(U.surface_points&&U.surface_points.length>20){let O=[];for(let k of U.surface_points){let $=k.x??k[0],V=k.y??k[1],se=k.z??k[2];if(!Number.isFinite($)||!Number.isFinite(V)||!Number.isFinite(se))continue;let me=k.cp_closed??k.cp??k[3]??0,de=k.cp_open??($<-1.9&&V>1.15?me*.45:me);O.push({x:$,y:V,z:se,cpClosed:me,cpOpen:de})}O.length>20&&(l=a(O),M=-1)}if(U.streamlines_closed&&U.streamlines_closed.length>=4){let O=U.streamlines_closed,k=U.streamlines_open||O;for(let $=0;$<Math.min(f.length,O.length);$++){let V=de=>{let pe=de.map(he=>new D(he.x??he[0],he.y??he[1],he.z??he[2])).filter(he=>Number.isFinite(he.x));return pe.length>=3?new mn(pe):null},se=V(O[$]),me=V(k[$%k.length]);se&&(f[$].curveClosed=se),me&&(f[$].curveOpen=me)}M=-1}}}function G(U,O,k,$){if(e.visible=O,!O)return;let V=re(($||250)/300,.2,1.15),se=re(.68+.38*(($||250)/250),.55,1.25);t.uniforms.uOpacity.value=re(.45+.4*V,.45,.88),(Math.abs(k-M)>.005||Math.abs(se-E)>.015)&&(M=k,E=se,c(k,se),R(k,V));let me=.2+$/250*.68;w+=U*me;let de=0;for(let pe of f)for(let he=0;he<g;he++){let ve=(w+pe.phase+he/g)%1;pe.curveClosed.getPoint(ve,S),pe.curveOpen.getPoint(ve,P),p[de*3]=Pe(S.x,P.x,k),p[de*3+1]=Pe(S.y,P.y,k),p[de*3+2]=Pe(S.z,P.z,k);let ue=re((.32+.5*Math.sin(ve*Xe)+k*.14)*(.7+.35*V),.1,1),[X,j,fe]=Ao(ue);v[de*3]=X,v[de*3+1]=j,v[de*3+2]=fe,de++}y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0}return{group:e,applySolverData:F,update:G}}function Nf(i){let e=[],t=()=>new cn({transparent:!0,depthWrite:!1,side:Pt,blending:ai,uniforms:{uPeakTemp:{value:741.7},uIntensity:{value:.95},uTime:{value:0}},vertexShader:`
      varying vec2 vXY;
      void main() {
        vXY = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vXY;
      uniform float uPeakTemp;
      uniform float uIntensity;
      uniform float uTime;
      vec3 blackbody(float tempC) {
        float t = clamp((tempC - 120.0) / 800.0, 0.0, 1.0);
        vec3 c0 = vec3(0.18, 0.05, 0.02);
        vec3 c1 = vec3(0.88, 0.10, 0.02);
        vec3 c2 = vec3(1.00, 0.48, 0.05);
        vec3 c3 = vec3(1.00, 0.94, 0.58);
        if (t < 0.35) return mix(c0, c1, t / 0.35);
        if (t < 0.72) return mix(c1, c2, (t - 0.35) / 0.37);
        return mix(c2, c3, (t - 0.72) / 0.28);
      }
      void main() {
        float r = length(vXY);
        float rn = clamp((r - 0.121) / (0.214 - 0.121), 0.0, 1.0);
        float radProf = smoothstep(0.0, 0.35, rn) * (1.0 - 0.18 * pow(max(0.0, rn - 0.78) / 0.22, 2.0));
        float ang = atan(vXY.y, vXY.x);
        float band = 0.94 + 0.06 * sin(ang * 26.0) * sin(rn * 18.0) + 0.04 * sin(ang * 2.0 - uTime * 3.0);
        float localTemp = mix(115.0, uPeakTemp, radProf * band * uIntensity);
        vec3 col = blackbody(localTemp) * (1.05 + 0.55 * uIntensity);
        float alpha = smoothstep(0.0, 0.12, rn) * smoothstep(1.0, 0.92, rn) * (0.38 + 0.58 * uIntensity);
        gl_FragColor = vec4(col, alpha);
      }
    `});for(let r of xn){let o=r[0]==="F",a=o?.148:.163,l=i[r].pivot.getObjectByName(`WheelSpin_${r}`);if(!l)continue;let c=new _t;c.name=`Overlay_BrakeThermal_${r}`,c.visible=!1,l.add(c);let h=t(),u=new Jn(.12,.215,64,8),d=new Be(u,h);d.position.z=a-.1055,d.renderOrder=10;let f=new Be(u,h);f.position.z=a-.1415,f.renderOrder=10;let m=new tn({color:16734740,transparent:!0,opacity:.28,blending:ai,depthWrite:!1,side:Pt}),g=new Be(new Jn(.135,.235,48),m);g.position.z=a-.102,g.renderOrder=11,c.add(d,f,g),e.push({corner:r,isFront:o,grp:c,mat:h,haloMat:m})}let n=0;function s(r,o,a,l){n+=r;for(let c of e){if(c.grp.visible=o,!o)continue;let h=c.isFront?a:Math.max(120,a*.84),u=c.isFront?l:l*.82;c.mat.uniforms.uPeakTemp.value=h,c.mat.uniforms.uIntensity.value=re(u,.25,1),c.mat.uniforms.uTime.value=n;let[d,f,m]=Ny(h);c.haloMat.color.setRGB(d,f,m),c.haloMat.opacity=.14+.3*re(u,0,1)}}return{rotorOverlays:e,update:s}}function Uf(i,e){let t=new _t;t.name="Overlay_Wishbone_FEA",t.visible=!1,e.add(t);let n={},s=24;function r(v,y){let x=new gt(y,y,1,14,s,!1),T=x.attributes.position,M=new Float32Array(T.count*3);x.setAttribute("color",new Rt(M,3));let E=new jt({vertexColors:!0,roughness:.28,metalness:.18,emissive:1118481,emissiveIntensity:.38}),R=new Be(x,E);return R.name=v,t.add(R),R}function o(v,y,x=1){let T=v.geometry.attributes.position,M=v.geometry.attributes.color;for(let E=0;E<T.count;E++){let R=re(T.getY(E)+.5,0,1),w=re(y(R)*x,.04,1),[S,P,F]=Ao(w);M.setXYZ(E,S,P,F)}M.needsUpdate=!0}let a=new D(0,1,0);function l(v,y,x){let T=new D(...y),M=new D(...x),E=M.clone().sub(T),R=E.length();R<1e-6||(v.position.copy(T).add(M).multiplyScalar(.5),v.quaternion.setFromUnitVectors(a,E.divideScalar(R)),v.scale.set(1,R,1))}let c=v=>.18+.28*Math.exp(-Math.pow((v-.08)/.14,2))+.62*Math.exp(-Math.pow((v-.8)/.16,2)),h=v=>.15+.24*Math.exp(-Math.pow((v-.1)/.15,2))+.56*Math.exp(-Math.pow((v-.84)/.18,2)),u=v=>.32+.38*Math.sin(v*Xe);for(let v of["FL","FR"]){let y=r(`FEA_LCA_Front_${v}`,.0165),x=r(`FEA_LCA_Rear_${v}`,.0165),T=r(`FEA_LCA_Cross_${v}`,.012),M=new Be(new Mi(.025,14,12),new tn({color:16347926,transparent:!0,opacity:.78,depthTest:!1}));M.name=`FEA_PeakStress_Hotspot_${v}`,M.renderOrder=16,t.add(M),n[v]={frontArm:y,rearArm:x,crossArm:T,beacon:M}}let d=-1;function f(v,y=503){let x=re(v/(y*.48),.18,1.35);if(Math.abs(x-d)<.015)return;d=x;let T=v>y/2;for(let M of["FL","FR"]){let E=n[M];o(E.frontArm,c,x),o(E.rearArm,h,x),o(E.crossArm,u,x),E.beacon.material.color.setHex(T?16719426:x>.65?16347926:3718648)}}f(102.6,503);let m=null;function g(v){if(!v?.points||v.points.length<10)return;let y=v.points[0],x=y.x??y[0];if(!Number.isFinite(x)||Math.abs(x)>3)return;let T=Math.abs(x)>10?.001:1,M=v.peak_von_mises_mpa||102.6,E=[],R=[];for(let w of v.points){let S=(w.x??w[0])*T,P=(w.y??w[1])*T,F=(w.z??w[2])*T,G=w.von_mises_mpa??w.stress_mpa??w.vm??w[3]??0;if(!(!Number.isFinite(S)||!Number.isFinite(P)||!Number.isFinite(F))&&S>1&&S<1.9&&P>.05&&P<.85&&Math.abs(F)<1){let[U,O,k]=Ao(re(G/Math.max(1,M),0,1));E.push(S,P,F),R.push(U,O,k),F>.15&&(E.push(S,P,-F),R.push(U,O,k))}}if(E.length>30){let w=new ct;w.setAttribute("position",new Je(E,3)),w.setAttribute("color",new Je(R,3));let S=new hs({size:.015,vertexColors:!0,transparent:!0,opacity:.88});m&&t.remove(m),m=new us(w,S),m.name="CalculiX_Wishbone_NodalCloud",t.add(m)}}let _=0;function p(v,y,x,T=null,M=503){if(t.visible=y,!y)return;T!==null&&Number.isFinite(T)&&f(T,M);let E=(T||102.6)>M/2;_+=v*(E?7.5:4.2);let R=(E?1.05:.85)+(E?.35:.22)*Math.sin(_);for(let w of["FL","FR"]){let S=ei[w],P=x.corners[w],F=n[w];l(F.frontArm,S.lca_f,P.lbj),l(F.rearArm,S.lca_r,P.lbj);let G=S.lca_f.map((O,k)=>Pe(O,P.lbj[k],.65)),U=S.lca_r.map((O,k)=>Pe(O,P.lbj[k],.65));l(F.crossArm,G,U),F.beacon.position.set(...P.pushLow),F.beacon.scale.setScalar(R)}}return{group:t,applySolverData:g,update:p}}function Of(i,e){let t=new ln(new D(-1,0,0),0),n=new _t;n.name="SectionPlane_Helper",n.visible=!1,i.add(n);let s=new Be(new jn(1,1),new tn({color:3718648,transparent:!0,opacity:.085,side:Pt,depthWrite:!1})),r=new bi(new jn(1,1)),o=new pn(r,new Zt({color:3718648,transparent:!0,opacity:.92})),a=[-.5,0,0,.5,0,0,0,-.5,0,0,.5,0,-.5,.42,0,-.42,.42,0,.42,.42,0,.5,.42,0,-.5,-.42,0,-.42,-.42,0,.42,-.42,0,.5,-.42,0],l=new ct;l.setAttribute("position",new Je(a,3));let c=new pn(l,new Zt({color:8246268,transparent:!0,opacity:.4}));n.add(s,o,c);let h=new Map;function u(){e.traverse(_=>{if(!_.isMesh||!_.material||_.name.startsWith("Overlay_")||_.name.startsWith("Aero_")||_.name.startsWith("IK_Handle")||_.name.startsWith("FEA_")||_.name==="__selection_edge_rim__")return;let p=Array.isArray(_.material)?_.material:[_.material];for(let v of p)!v||v.isShaderMaterial||h.has(v)||h.set(v,{origSide:v.side})})}u();let d="off",f=0,m=1;function g(_="off",p=0,v=1){if(u(),d=_,f=p,m=v>=0?1:-1,_==="off"){n.visible=!1;for(let[x,T]of h.entries())x.clippingPlanes&&x.clippingPlanes.length>0&&(x.clippingPlanes=[],x.side=T.origSide,x.needsUpdate=!0);return}let y=m;_==="x"?(t.set(new D(-1*y,0,0),p*y),n.position.set(p,.72,0),n.rotation.set(0,Math.PI/2,0),n.scale.set(2.45,1.56,1)):_==="z"?(t.set(new D(0,0,-1*y),p*y),n.position.set(-.08,.72,p),n.rotation.set(0,0,0),n.scale.set(5.35,1.56,1)):_==="y"&&(t.set(new D(0,-1*y,0),p*y),n.position.set(-.08,p,0),n.rotation.set(Math.PI/2,0,0),n.scale.set(5.35,2.45,1)),n.visible=!0;for(let[x]of h.entries())(!x.clippingPlanes||x.clippingPlanes[0]!==t)&&(x.clippingPlanes=[t],x.clipShadows=!0,x.side=Pt,x.needsUpdate=!0)}return{plane:t,group:n,apply:g,getState:()=>({axis:d,pos:f,flip:m})}}function kf(i){let e=new _t;e.name="MFG_Stage_Preview",e.visible=!1,i.add(e);let t=new _t;t.name="MFG_Print_Preview",e.add(t);let n=2.56,s=new Be(new nn(n+.14,.045,n+.14),new jt({color:1382946,roughness:.45,metalness:.65}));s.position.set(0,.024,0);let r=new Be(new jn(n,n),new jt({color:1975858,roughness:.72,metalness:.25}));r.rotation.x=-Math.PI/2,r.position.set(0,.048,0);let o=new cr(n,16,3718648,2503751);o.position.set(0,.05,0);let a=new pn(new bi(new nn(n,.004,n)),new Zt({color:3718648,transparent:!0,opacity:.85}));a.position.set(0,.052,0),t.add(s,r,o,a);let l=new _t;l.position.set(0,.055,0),t.add(l);let c=new _t,h=new Be(new fs(.032,.08,12),new jt({color:16096779,roughness:.3,metalness:.85,emissive:14251782,emissiveIntensity:.35}));h.rotation.x=Math.PI,h.position.y=.04;let u=new Be(new nn(.11,.07,.09),new jt({color:9741240,roughness:.35,metalness:.8}));u.position.y=.115,c.add(h,u),l.add(c);let d=new _t;d.name="MFG_CNC_Preview",e.add(d);let f=new Be(new nn(4.4,.08,2.2),new jt({color:1646634,roughness:.38,metalness:.72}));f.position.set(0,.04,0);let m=new cr(4.2,21,3359061,1976635);m.scale.set(1,1,.5),m.position.set(0,.082,0),d.add(f,m);let g=new _t;g.position.set(0,.09,0),d.add(g);let _=new _t,p=new Be(new gt(.016,.016,.18,12),new jt({color:16498468,roughness:.2,metalness:.92,emissive:16096779,emissiveIntensity:.45}));p.position.y=.09;let v=new Be(new gt(.065,.042,.18,16),new jt({color:13358561,roughness:.25,metalness:.85}));v.position.y=.27;let y=new Be(new Jn(.025,.055,24),new tn({color:3718648,transparent:!0,opacity:.85,side:Pt}));y.rotation.x=-Math.PI/2,y.position.y=.005,_.add(p,v,y),g.add(_);function x(pe,he){for(let ve=pe.children.length-1;ve>=0;ve--){let ue=pe.children[ve];ue!==he&&(pe.remove(ue),ue.traverse(X=>{X.geometry&&X.geometry.dispose(),X.material&&(Array.isArray(X.material)?X.material.forEach(j=>j.dispose()):X.material.dispose())}))}}let T=null,M=[],E=1,R=.65,w=0;function S(pe){let he=pe.bounds_mm||{x:[40,216],y:[30,226],z:[0,80]},ve=(he.x[0]+he.x[1])*.5,ue=(he.y[0]+he.y[1])*.5,X=(he.x[1]-he.x[0])*.5,j=(he.y[1]-he.y[0])*.5,fe=he.z[1]||pe.z_max_mm||60,ge=48,xe=[],Ie=pe.shape||"nose";for(let We=0;We<ge;We++){let L=We/(ge-1),J=L*fe,Q=[],te=Ie==="nose"?1-.52*L*L:Ie==="canopy"?.45+.55*Math.sin(re(L*.92+.08,0,1)*Math.PI):Ie==="rear"?1-.35*L:Ie==="cage"?.75+.25*Math.cos(L*Math.PI*.8):1-.08*L,Z=Math.max(8,X*te),oe=Math.max(12,j*(Ie==="wing"?1:.82+.18*te)),ae=36,ee=[];for(let Ae=0;Ae<=ae;Ae++){let be=Ae/ae*Math.PI*2,A=Math.cos(be)*Z,b=Math.sin(be)*oe;if(Ie==="nose")b*=A>0?.72+.28*(1-A/Z):1;else if(Ie==="wing")A=Math.cos(be)*Z,b=Math.sin(be)*oe*(.28+.42*Math.abs(Math.cos(be)));else if(Ie==="wishbone"){let N=.55+.45*Math.cos(3*be);A*=N,b*=.7+.3*Math.sin(2*be)}else Ie==="diffuser"&&(b*=.86+.14*Math.cos(6*be));ee.push([ve+A,ue+b])}if(Q.push(ee),Ie==="cage"){let Ae=ee.map(([be,A])=>[Pe(ve,be,.78),Pe(ue,A,.78)]);Q.push(Ae)}else{let Ae=ee.map(([A,b])=>[Pe(ve,A,.88),Pe(ue,b,.88)]);Q.push(Ae);let be=5;for(let A=-be;A<=be;A+=2){let b=A/(be+1),N=ve+b*Z*.76,z=Math.sqrt(Math.max(.05,1-b*b))*oe*.74;Q.push([[N,ue-z],[N,ue+z]])}}xe.push({z_mm:J,paths:Q})}return xe}function P(pe){let he=pe.slice_layers;if(Array.isArray(he)&&he.length>0){let ve=[];for(let ue of he){let X=ue.z_mm??ue.z??0,j=ue.paths||ue.polylines||ue.contours||ue.segments||[],fe=[];for(let ge of j)if(Array.isArray(ge)&&ge.length>=2)if(typeof ge[0]=="number"){let xe=[];for(let Ie=0;Ie+1<ge.length;Ie+=2)xe.push([ge[Ie],ge[Ie+1]]);xe.length>=2&&fe.push(xe)}else Array.isArray(ge[0])&&fe.push(ge);fe.length>0&&ve.push({z_mm:X,paths:fe})}if(ve.length>0)return ve}return S(pe)}function F(pe){if(!pe||T===pe.id)return;T=pe.id,x(l,c),M=[];let he=P(pe);E=he.length;let ve=.01,ue=1/0,X=-1/0,j=1/0,fe=-1/0;for(let Ie of he)for(let We of Ie.paths)for(let L of We)L[0]<ue&&(ue=L[0]),L[0]>X&&(X=L[0]),L[1]<j&&(j=L[1]),L[1]>fe&&(fe=L[1]);let ge=Number.isFinite(ue)?(ue+X)*.5:128,xe=Number.isFinite(j)?(j+fe)*.5:128;for(let Ie=0;Ie<he.length;Ie++){let We=he[Ie],L=We.z_mm*ve,J=[],Q=[];for(let ae of We.paths)for(let ee=0;ee<ae.length-1;ee++){let Ae=(ae[ee][0]-ge)*ve,be=(ae[ee][1]-xe)*ve,A=(ae[ee+1][0]-ge)*ve,b=(ae[ee+1][1]-xe)*ve;J.push(Ae,L,be,A,L,b),Q.length<40&&Q.push([Ae,L,be])}if(J.length<6)continue;let te=new ct;te.setAttribute("position",new Je(J,3));let Z=new Zt({color:3718648,transparent:!0,opacity:.72}),oe=new pn(te,Z);l.add(oe),M.push({line:oe,mat:Z,yWorld:L,zMm:We.z_mm,samplePts:Q})}G(R)}function G(pe){R=re(pe,.02,1);let he=M.length;if(he===0)return;let ve=re(Math.floor(R*(he-1)),0,he-1);for(let X=0;X<he;X++){let j=M[X];if(j.line.visible=X<=ve,X===ve)j.mat.color.setHex(16347926),j.mat.opacity=1;else if(X>=ve-3)j.mat.color.setHex(16498468),j.mat.opacity=.85;else{let fe=X/Math.max(1,he-1);j.mat.color.setHSL(.55-fe*.08,.82,.52),j.mat.opacity=.56}}let ue=M[ve];if(ue&&ue.samplePts.length>0){let X=ue.samplePts[0];c.position.set(X[0],X[1],X[2])}}let U=null,O=[],k=.35;function $(pe){let[he,ve,ue]=pe.stock_mm||[425,160,2.5],[X,j,fe]=pe.part_mm||[412,148,2.5],ge=[],xe=14,Ie=-X*.45,We=0,L=xe;function J(Q,te,Z,oe){ge.push({type:Q,x0:Ie,y0:We,z0:L,x1:te,y1:Z,z1:oe}),Ie=te,We=Z,L=oe}if(pe.id.includes("wishbone")){let Q=[[23.6,0,4.8],[-24.3,-17,4.8],[-24.3,17,4.8],[3.6,0,3.25]];for(let[Z,oe,ae]of Q){J("rapid",Z,oe,xe);let ee=Math.max(.6,ae*.5-1.2);for(let Ae=0;Ae<=16;Ae++){let be=Ae/16*Math.PI*4;J("drill",Z+Math.cos(be)*ee,oe+Math.sin(be)*ee,-fe*(Ae/16))}J("rapid",Z,oe,xe)}for(let Z of[-2.2,-4.4,-6.2])for(let oe of[.55,.82]){let ae=[[-16*oe,-10*oe],[10*oe,0],[-16*oe,10*oe],[-16*oe,-10*oe]];J("rapid",ae[0][0],ae[0][1],xe),J("pocket",ae[0][0],ae[0][1],Z);for(let ee=1;ee<ae.length;ee++)J("pocket",ae[ee][0],ae[ee][1],Z);J("rapid",Ie,We,xe)}let te=[[-27,-20],[26,-4],[28,0],[26,4],[-27,20],[-29,14],[-29,-14],[-27,-20]];for(let Z of[-3.2,-6.4]){J("rapid",te[0][0],te[0][1],xe),J("contour",te[0][0],te[0][1],Z);for(let oe=1;oe<te.length;oe++)J("contour",te[oe][0],te[oe][1],Z);J("rapid",Ie,We,xe)}}else{let Q=X*.5,te=j*.5,Z=pe.id.includes("tower")?8:10,oe=[];for(let Ae=0;Ae<Z;Ae++){let be=Pe(-Q*.86,Q*.86,Ae/(Z-1));oe.push([be,-te*.72],[be,te*.72])}for(let[Ae,be]of oe)J("rapid",Ae,be,xe),J("drill",Ae,be,-fe-.1),J("rapid",Ae,be,xe);let ae=pe.id.includes("tower")?2:6;for(let Ae=0;Ae<ae;Ae++){let be=Pe(-Q*.65,Q*.65,Ae/Math.max(1,ae-1)),A=Q*.14,b=te*.42;for(let N of[-fe*.45,-fe])J("rapid",be-A,-b,xe),J("pocket",be-A,-b,N),J("pocket",be+A,-b,N),J("pocket",be+A,b,N),J("pocket",be-A,b,N),J("pocket",be-A,-b,N),J("rapid",Ie,We,xe)}let ee=[];for(let Ae=0;Ae<=40;Ae++){let be=Ae/40*Math.PI*2,A=Math.cos(be),b=Math.sin(be),N=Math.sign(A)*Math.pow(Math.abs(A),.45)*Q,z=1-.14*Math.exp(-Math.pow(N/Q,2)*3.5),q=Math.sign(b)*Math.pow(Math.abs(b),.55)*te*z;ee.push([N,q])}for(let Ae of[-fe*.4,-fe*.8,-fe-.1]){J("rapid",ee[0][0],ee[0][1],xe),J("contour",ee[0][0],ee[0][1],Ae);for(let be=1;be<ee.length;be++)J("contour",ee[be][0],ee[be][1],Ae);J("rapid",Ie,We,xe)}}return ge}function V(pe){let he=pe.toolpaths;if(!he)return $(pe);let ve=[];if(Array.isArray(he))for(let ue of he){if(!ue)continue;let X=ue.rapid?"rapid":String(ue.type||ue.op||"contour").toLowerCase(),j=X.includes("rapid")?"rapid":X.includes("drill")||X.includes("bore")?"drill":X.includes("pocket")||X.includes("rough")?"pocket":"contour",fe=Array.isArray(ue.pts)?ue.pts:Array.isArray(ue.points)?ue.points:null;if(fe&&fe.length>=2)for(let ge=0;ge<fe.length-1;ge++){let xe=fe[ge],Ie=fe[ge+1];ve.push({type:j,x0:xe[0],y0:xe[1],z0:xe[2]??0,x1:Ie[0],y1:Ie[1],z1:Ie[2]??0})}else ue.x0!==void 0&&ue.x1!==void 0?ve.push({type:j,x0:ue.x0,y0:ue.y0,z0:ue.z0??0,x1:ue.x1,y1:ue.y1,z1:ue.z1??0}):Array.isArray(ue.from)&&Array.isArray(ue.to)&&ve.push({type:j,x0:ue.from[0],y0:ue.from[1],z0:ue.from[2]??0,x1:ue.to[0],y1:ue.to[1],z1:ue.to[2]??0})}else if(typeof he=="object")for(let[ue,X]of Object.entries(he)){if(!Array.isArray(X))continue;let j=ue.toLowerCase(),fe=j.includes("rapid")?"rapid":j.includes("drill")||j.includes("bore")?"drill":j.includes("pocket")||j.includes("rough")?"pocket":"contour";for(let ge of X)if(Array.isArray(ge)&&ge.length>=2&&Array.isArray(ge[0]))for(let xe=0;xe<ge.length-1;xe++){let Ie=ge[xe],We=ge[xe+1];ve.push({type:fe,x0:Ie[0],y0:Ie[1],z0:Ie[2]??0,x1:We[0],y1:We[1],z1:We[2]??0})}}return ve.length>5?ve:$(pe)}function se(pe){if(!pe||U===pe.id)return;U=pe.id,x(g,_),O=[];let he=V(pe),[ve,ue,X]=pe.stock_mm||[425,160,2.5],j=Math.min(3.5/Math.max(40,ve),1.65/Math.max(30,ue)),fe=Math.min(Math.max(j*2.2,.018),.035),ge=1/0,xe=-1/0,Ie=1/0,We=-1/0;for(let ee of he)ee.type!=="rapid"&&(ge=Math.min(ge,ee.x0,ee.x1),xe=Math.max(xe,ee.x0,ee.x1),Ie=Math.min(Ie,ee.y0,ee.y1),We=Math.max(We,ee.y0,ee.y1));let L=Number.isFinite(ge)?(ge+xe)*.5:0,J=Number.isFinite(Ie)?(Ie+We)*.5:0,Q=Math.max(.03,X*fe),te=new Be(new nn(ve*j,Q,ue*j),new jt({color:pe.id.includes("wishbone")?9741240:2042167,roughness:.45,metalness:.55,transparent:!0,opacity:.32}));te.position.set(0,Q*.5,0);let Z=new pn(new bi(new nn(ve*j,Q,ue*j)),new Zt({color:6583435,transparent:!0,opacity:.72}));Z.position.set(0,Q*.5,0),g.add(te,Z);let oe={drill:[],pocket:[],contour:[],rapid:[]};for(let ee of he){let Ae=(ee.x0-L)*j,be=-(ee.y0-J)*j,A=Q+re(ee.z0,-X*1.5,22)*fe,b=(ee.x1-L)*j,N=-(ee.y1-J)*j,z=Q+re(ee.z1,-X*1.5,22)*fe;(oe[ee.type]||oe.contour).push(Ae,A,be,b,z,N),ee.type!=="rapid"&&O.push({x:b,y:z,z:N,type:ee.type})}let ae={drill:3732991,pocket:16761147,contour:2278750,rapid:9741240};for(let[ee,Ae]of Object.entries(oe)){if(Ae.length<6)continue;let be=new ct;be.setAttribute("position",new Je(Ae,3));let A=ee==="rapid"?new ao({color:ae[ee],dashSize:.06,gapSize:.04,transparent:!0,opacity:.45}):new Zt({color:ae[ee],transparent:!0,opacity:.94,depthTest:!1}),b=new pn(be,A);ee==="rapid"&&b.computeLineDistances(),b.name=`CNC_Path_${ee}`,g.add(b)}me(k)}function me(pe){if(k=re(pe,0,1),O.length===0)return;let he=re(Math.floor(k*(O.length-1)),0,O.length-1),ve=O[he];_.position.set(ve.x,ve.y,ve.z);let ue=ve.type==="drill"?3718648:ve.type==="pocket"?16096779:2278750;y.material.color.setHex(ue)}function de(pe,he,ve,ue,X=!0){if(e.visible=he!=="off",t.visible=he==="print",d.visible=he==="cnc",he==="print"&&ve){if(F(ve),G(ue),X&&M.length>0){w+=pe*14;let j=re(Math.floor(R*(M.length-1)),0,M.length-1),fe=M[j].samplePts;if(fe&&fe.length>1){let ge=Math.floor(w)%fe.length;c.position.set(fe[ge][0],fe[ge][1],fe[ge][2])}}}else he==="cnc"&&ve&&(se(ve),X&&(k=(k+pe*.08)%1,p.rotation.y+=pe*18),me(X?k:ue))}return{root:e,update:de,resetCache:()=>{T=null,U=null},getProgress:()=>k}}function Cs(i,e,t=null){for(let n of e){let s=i.match(n);if(s&&s[1]!==void 0){let r=parseFloat(s[1]);if(Number.isFinite(r))return r}}return t}function Ch(i,e){let t=String(i||"").trim(),n=t.toLowerCase(),s=Ge.limits,r={schema_version:"cantus.control_signal.v1",source_text:t,timestamp:new Date().toISOString(),intent:"custom_adjustment",is_relative:!1,reset_all:!1,mode:null,camera_hint:null,targets:{},overlays:{},clamped_notes:[]};if(!t)return r;if(/^(复位|重置|恢复默认|reset|restore|default)$/i.test(t)||/(全部复位|一键复位|恢复初始|reset all)/i.test(n))return r.intent="reset_vehicle",r.reset_all=!0,r.mode="orbit",r.camera_hint="hero",r;if(/(左|left)/.test(n)&&/(打满|满舵|full)/.test(n)&&/(方向|转向|steer)/.test(n)||/(压弯|过弯|右倾|侧倾|cornering|roll)/.test(n)&&/\d+(\.\d+)?\s*g/i.test(n)){r.intent="cornering_load_transfer";let c=Cs(n,[/(\d+(?:\.\d+)?)\s*g/i],1.8),u=/(向右打满|右转|左倾|right\s+steer|left\s+roll)/.test(n)?-1:1,d=u*Math.min(s.roll_max_deg,c);return Math.abs(c)>s.roll_max_deg&&r.clamped_notes.push(`roll clamped from ${c}\xB0 to \xB1${s.roll_max_deg}\xB0 (BVH zero-clash)`),r.targets.steer_center_deg=u*s.steer_center_max_deg,r.targets.roll_deg=+d.toFixed(2),r.targets.lateral_g=+(u*c).toFixed(2),r.targets.pitch_deg=0,r.targets.longitudinal_g=0,r.overlays.skeleton=!0,r.camera_hint="hero",r}if(/(drs|尾翼|低阻|直道)/.test(n)&&/(开启|打开|进入|open|active|低阻|直道)/.test(n)&&!/(关闭|收起|close)/.test(n)){r.intent="drs_low_drag_straight";let c=Cs(n,[/(\d+(?:\.\d+)?)\s*(公里|km\/?h|kph)/i],null);return r.targets.drs_pct=100,c!==null?(r.targets.speed_kmh=re(c,s.speed_min_kmh,s.speed_max_kmh),c>s.speed_max_kmh&&r.clamped_notes.push(`speed clamped to ${s.speed_max_kmh} km/h`)):/(直道|低阻|straight)/.test(n)&&(r.targets.speed_kmh=260),/(直道|低阻|straight|模式)/.test(n)&&(r.targets.steer_center_deg=0,r.targets.roll_deg=0,r.targets.pitch_deg=0,r.targets.lateral_g=0,r.targets.longitudinal_g=0,r.overlays.aero=!0,r.camera_hint="rear"),r}if(/(重刹|急刹|刹车点头|点头|braking|brake dive)/.test(n)||/(刹车盘|制动盘|brake)/.test(n)&&/(热力|热云图|温度|thermal|heat)/.test(n))return r.intent="heavy_braking_thermal",r.targets.pitch_deg=-1.9,r.targets.longitudinal_g=-2,r.targets.roll_deg=0,r.targets.lateral_g=0,r.targets.steer_center_deg=0,r.targets.brake_heat_override=1,r.overlays.thermal=!0,/(热力|热云图|thermal|heat)/.test(n)?r.camera_hint="wheel":r.camera_hint="side",r;if(/(掀开|隐藏|剥离|透明|透视|peel|hide|strip)/.test(n)&&/(蒙皮|车身|外壳|车壳|skin|body)/.test(n)||/(双叉臂|底盘骨架|内部结构|底盘透视)/.test(n)&&/(展示|显示|查看|show)/.test(n))return r.intent="chassis_xray_skeleton",r.targets.skin_peeled=!0,r.overlays.skeleton=!0,r.camera_hint="chassis",r;let o=!1,l=[["FL",/(左前|前左|\bfl\b|front[- ]?left)/i],["FR",/(右前|前右|\bfr\b|front[- ]?right)/i],["RL",/(左后|后左|\brl\b|rear[- ]?left)/i],["RR",/(右后|后右|\brr\b|rear[- ]?right)/i]].filter(([,c])=>c.test(n)).map(([c])=>c);if(l.length>0&&/(压低|压缩|降低|下压|抬高|拉长|升高|回弹|悬架|轮|bump|droop|lower|raise|compress)/i.test(n)){let c=Cs(n,[/([+-]?\d+(?:\.\d+)?)\s*(毫米|mm)/i,/([+-]?\d+(?:\.\d+)?)/],10),h=/(再|继续|增加|减少|多|more|further|by\s)/i.test(n)||!/(到|设为|set\s+to|=)/i.test(n),d=/(抬高|升高|拉长|回弹|伸长|raise|droop|extend|lift)/i.test(n)?-Math.abs(c):Math.abs(c);r.intent="corner_suspension_adjust",r.is_relative=h,r.targets.manual_bump_mm={...e.manual_bump_mm||{FL:0,FR:0,RL:0,RR:0}};for(let f of l){let m=r.targets.manual_bump_mm[f]||0,g=h?m+d:d,_=re(g,s.bump_manual_min_mm,s.bump_manual_max_mm);_!==g&&r.clamped_notes.push(`${f} bump clamped from ${g.toFixed(1)} mm to ${_.toFixed(1)} mm (BVH \xB128 mm limit)`),r.targets.manual_bump_mm[f]=+_.toFixed(2)}o=!0}if(/(回正|转向|方向|打方向|steer)/i.test(n)){let c=Cs(n,[/([+-]?\d+(?:\.\d+)?)\s*(度|deg|°)/i],null),h=e.steer_center_deg||0;if(/(完全回正|回正方向|方向回正|center\s+steer|straighten)/i.test(n)&&c===null)r.intent="steering_center",r.targets.steer_center_deg=0,r.targets.roll_deg=0,r.targets.lateral_g=0,o=!0;else if(c!==null){let u=/(向右|右转|右回|right)/i.test(n),d=/(向左|左转|左回|left)/i.test(n),f=/(再|回正|加|减|by|back|return|turn)/i.test(n),m=h;f?(r.is_relative=!0,u?m=h-Math.abs(c):d?m=h+Math.abs(c):m=h-Math.sign(h||1)*Math.abs(c)):m=u?-Math.abs(c):Math.abs(c);let g=re(m,-s.steer_center_max_deg,s.steer_center_max_deg);g!==m&&r.clamped_notes.push(`steer center clamped to \xB1${s.steer_center_max_deg}\xB0 (Ackermann \xB118.5\xB0/15.6\xB0 BVH limit)`),r.intent="steering_adjust",r.targets.steer_center_deg=+g.toFixed(2),o=!0}}if(/(drs|尾翼)/i.test(n)&&(/(关闭|收起|闭合|close|off|0%)/i.test(n)?(r.intent="drs_close",r.is_relative=!0,r.targets.drs_pct=0,o=!0):/(打开|开启|展开|open|on)/i.test(n)&&(r.intent="drs_open",r.is_relative=!0,r.targets.drs_pct=100,o=!0)),/(应力|摆臂|fea|von\s*mises|结构强度)/i.test(n)){let c=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=c?"fea_overlay_off":"wishbone_fea_overlay",r.is_relative=!0,r.overlays.fea=!c,c||(r.targets.skin_peeled=!0,r.camera_hint="suspension"),o=!0}if(/(气动|流线|风洞|压力云图|cfd|cp|streamline|aero)/i.test(n)){let c=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=c?"aero_overlay_off":"aero_cfd_overlay",r.is_relative=!0,r.overlays.aero=!c,o=!0}if(/(骨架|线框|载荷矢量|avatar|skeleton)/i.test(n)){let c=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=c?"skeleton_off":"skeleton_on",r.is_relative=!0,r.overlays.skeleton=!c,o=!0}if(/(恢复|盖上|合上|显示|show|restore)/i.test(n)&&/(蒙皮|车身|外壳|车壳|skin|body)/i.test(n)&&(r.intent="restore_skin",r.is_relative=!0,r.targets.skin_peeled=!1,o=!0),/(爆炸|拆解|分解|explode|teardown)/i.test(n)){let c=/(合拢|关闭|恢复|组装|collapse|assemble|0%)/i.test(n),h=Cs(n,[/(\d+(?:\.\d+)?)\s*%/],c?0:78);r.intent=c?"collapse_assembly":"explode_teardown",r.mode=c?"orbit":"explode",r.targets.exploded_ratio=re(h/100,0,1),o=!0}if(/(车门|蝴蝶门|引擎盖|发动机盖|机舱盖|前盖|door|decklid|bonnet|hatch)/i.test(n)){let c=/(关闭|合上|关上|close|shut)/i.test(n);r.intent=c?"close_panels":"open_panels",r.is_relative=!0;let h=/(车门|蝴蝶门|door)/i.test(n)&&/(引擎盖|发动机盖|机舱盖|decklid|bonnet)/i.test(n);(/(车门|蝴蝶门|door)/i.test(n)||h)&&(r.targets.door_open_deg=c?0:60),(/(引擎盖|发动机盖|机舱盖|decklid)/i.test(n)||h)&&(r.targets.decklid_open_deg=c?0:52),(/(前盖|引擎盖|bonnet)/i.test(n)||h)&&(r.targets.bonnet_open_deg=c?0:40),o=!0}if(/(速度|车速|时速|speed|km\/?h|公里)/i.test(n)){let c=Cs(n,[/(\d+(?:\.\d+)?)\s*(公里|km\/?h|kph)?/i],null);c!==null&&(r.intent=r.intent==="custom_adjustment"?"speed_adjust":r.intent,r.is_relative=!0,r.targets.speed_kmh=re(c,s.speed_min_kmh,s.speed_max_kmh),o=!0)}if(/(剖切|纵剖|横剖|水平剖|切面|clip|section)/i.test(n)){let c=/(关闭|取消|清除|off|hide|none)/i.test(n),h=Cs(n,[/([+-]?\d+(?:\.\d+)?)\s*(m|米)/i],null);r.intent=c?"section_plane_off":"section_plane_adjust",r.is_relative=!0,c?r.targets.section_plane={axis:"off",pos:0}:/(水平|y轴|y\s*剖|horizontal)/i.test(n)?r.targets.section_plane={axis:"y",pos:h!==null?re(h,0,1.4):.72}:/(横剖|中线|z轴|z\s*剖|sagittal)/i.test(n)?r.targets.section_plane={axis:"z",pos:h!==null?re(h,-1.2,1.2):0}:r.targets.section_plane={axis:"x",pos:h!==null?re(h,-2.6,2.4):.2},o=!0}return o||(r.intent="unrecognized_noop"),r}var Ol="1.1.0";function An(i,e,t){return Math.max(e,Math.min(t,i))}function yn(i,e,t){return i+(e-i)*t}function qe(i,e=0){return typeof i=="number"&&Number.isFinite(i)?i:e}function Rh(i,e,t,n){if(!Array.isArray(i)||i.length===0)return null;let s=[...i].sort((o,a)=>(o[e]??0)-(a[e]??0));if(t<=s[0][e]){let o={};for(let a of n)o[a]=s[0][a];return o}let r=s[s.length-1];if(t>=r[e]){let o={};for(let a of n)o[a]=r[a];return o}for(let o=0;o<s.length-1;o++){let a=s[o],l=s[o+1],c=a[e],h=l[e];if(t>=c&&t<=h){let u=h===c?0:(t-c)/(h-c),d={};for(let f of n)typeof a[f]=="number"&&typeof l[f]=="number"?d[f]=yn(a[f],l[f],u):d[f]=u<.5?a[f]:l[f];return d}}return null}function By(){let i=[],e=[],t=[],n=[],s=[],r=[],o=[],a=[];for(let g=0;g<=120;g++){let _=+(g*.008).toFixed(3);i.push(_);let p=_>=.08&&_<=.42?37.9*Math.sin(An((_-.08)/.16,0,1)*Math.PI)*(_<.24?1:.35*Math.exp(-(_-.24)*9)):_>.42?-4.2*Math.exp(-(_-.42)*14)*Math.sin((_-.42)*34):0,v=_>=.17&&_<=.52?31.82*Math.sin(An((_-.17)/.16,0,1)*Math.PI)*(_<.33?1:.32*Math.exp(-(_-.33)*9)):_>.52?-3.4*Math.exp(-(_-.52)*14)*Math.sin((_-.52)*32):0,y=-.18*p,x=-.16*v,T=-(p*.036+v*.022),M=1+Math.max(0,p/37.9)*1.76+Math.max(0,v/31.82)*.82,E=4400+Math.max(0,p)*1595;e.push(+p.toFixed(2)),t.push(+v.toFixed(2)),n.push(+y.toFixed(2)),s.push(+x.toFixed(2)),r.push(+T.toFixed(3)),o.push(+M.toFixed(3)),a.push(Math.round(E))}let l=[],c=[],h=[],u=[],d=[368,525,628,696,741.7],f=[215,338,418,470,506.6],m=[52,74,94,112,129.5];for(let g=0;g<5;g++){let _=g*24.67,p=g===0?35:d[g-1]*.62,v=g===0?35:f[g-1]*.86,y=g===0?35:m[g-1]*.94;for(let x=0;x<24;x++){let T=x/23,M=+(_+T*24.67).toFixed(2);if(l.push(M),T<=.14){let E=T/.14;c.push(+yn(p,d[g],Math.sqrt(E)).toFixed(1)),h.push(+yn(v,f[g],E).toFixed(1)),u.push(+yn(y,m[g],E*.55).toFixed(1))}else{let E=(T-.14)/.86;c.push(+yn(d[g],d[g]*.62,1-Math.exp(-2.4*E)).toFixed(1)),h.push(+yn(f[g],f[g]*.86,E).toFixed(1)),u.push(+yn(yn(y,m[g],.55),m[g],E).toFixed(1))}}}return{source:"calibrated_fallback",aero:{solver:"3D Hess-Smith Panel + Multi-Element VLM",rho:1.225,a_ref:1.98,cd_closed:.909,cd_open:.673,cl_closed:2.781,cl_open:1.655,front_balance_closed:43.98,front_balance_open:54.4,sweep:[120,150,180,210,250,260,280,300].map(g=>{let _=g/3.6,p=.5*1.225*_*_*1.98;return{speed_kmh:g,closed_downforce_N:+(p*2.781).toFixed(1),closed_drag_N:+(p*.909).toFixed(1),closed_front_N:+(p*2.781*.4398).toFixed(1),closed_rear_N:+(p*2.781*.5602).toFixed(1),closed_cd:.909,closed_cl:2.781,open_downforce_N:+(p*1.655).toFixed(1),open_drag_N:+(p*.673).toFixed(1),open_front_N:+(p*1.655*.544).toFixed(1),open_rear_N:+(p*1.655*.456).toFixed(1),open_cd:.673,open_cl:1.655}}),surface_points:null,streamlines_closed:null,streamlines_open:null},cornering:{solver:"MuJoCo 3.x 12-DOF Double-Wishbone Pushrod",ssf:2.238,sweep:[0,.4,.8,1.2,1.5,1.8,2,2.2].map(g=>{let _=+(g*.59).toFixed(3),p=+(-1.8+g*((1.8-1.749)/1.8)).toFixed(3),v=Math.max(120,+(4427.5-g*((4427.5-1622.5)/1.8)).toFixed(1)),y=v,x=+(4427.5+(4427.5-v)).toFixed(1),T=Math.max(250,+(5813.8-g*((5813.8-2610.3)/1.8)).toFixed(1)),M=+(5813.8+(5813.8-T)).toFixed(1);return{lat_g:g,roll_deg:_,outer_camber_deg:p,min_inner_load_N:v,wheel_loads_N:{FL:y,FR:x,RL:T,RR:M}}})},fea:{solver:"CalculiX ccx 2.21 (C3D10 Quadratic Tetrahedra)",material:"7075-T6 Billet Aluminum",yield_mpa:503,locked_impact_g:2.5,baseline_vm_mpa_at_2p5g:102.63,baseline_disp_mm_at_2p5g:.7254,sweep:[1,1.5,2,2.5,3,4,5,6,6.5].map(g=>{let _=g/2.5,p=+(102.63*_).toFixed(2),v=+(.7254*_).toFixed(3);return{impact_g:g,max_vm_MPa:p,max_disp_mm:v,safety_factor:+(503/Math.max(1,p)).toFixed(2)}}),points:null},thermal:{solver:"2D Axisymmetric Crank-Nicolson FVM + Caliper Network",material:"C/SiC Carbon-Ceramic (428 x 31 mm)",target_surf_max_c:950,fluid_boil_warn_c:240,fluid_srf_boil_c:310,baseline_entry_kmh:250,stops:[{stop:1,T_surface_C:368.2,T_core_C:215.4,T_fluid_C:52.1},{stop:2,T_surface_C:524.8,T_core_C:338.2,T_fluid_C:74.3},{stop:3,T_surface_C:628.4,T_core_C:418.1,T_fluid_C:94},{stop:4,T_surface_C:696.1,T_core_C:469.7,T_fluid_C:112.4},{stop:5,T_surface_C:741.7,T_core_C:506.6,T_fluid_C:129.5}]},timeseries:{kerb:{label:"40 mm \u8DEF\u80A9\u51B2\u51FB @ 120 km/h (MuJoCo)",unit:"mm",time_s:i,primary_label:"FR \u538B\u7F29\u884C\u7A0B (mm)",primary:e,secondary_label:"RR \u538B\u7F29\u884C\u7A0B (mm)",secondary:t,FL_mm:n,RL_mm:s,roll_deg:r,az_G:o,pushrod_N:a},thermal:{label:"5 \u6B21 250\u219280 km/h \u8FDE\u7EED\u91CD\u5239\u6E29\u5347 (FVM)",unit:"\xB0C",time_s:l,primary_label:"\u76D8\u9762\u6E29\u5EA6 (\xB0C)",primary:c,secondary_label:"\u5236\u52A8\u6DB2\u6E29\u5EA6 (\xB0C)",secondary:u,core_C:h}},g19_locked_parameters:[{domain:"\u6574\u8F66\u52A8\u529B\u5B66 (MuJoCo)",parameter:"\u6574\u5907\u8D28\u91CF / \u8F74\u8DDD / \u91CD\u5FC3\u9AD8\u5EA6",locked_value:"1180 kg \xB7 2.92 m \xB7 0.385 m",status:"LOCKED (G19)"},{domain:"\u6574\u8F66\u52A8\u529B\u5B66 (MuJoCo)",parameter:"1.8G \u7A33\u6001\u8FC7\u5F2F\u4FA7\u5411\u8F7D\u8377",locked_value:"17.658 m/s\xB2 @ 250 km/h (SSF=2.238)",status:"LOCKED (G19)"},{domain:"\u6574\u8F66\u52A8\u529B\u5B66 (MuJoCo)",parameter:"\u8DEF\u80A9\u51B2\u51FB\u5DE5\u51B5",locked_value:"40 mm \u9AD8\u5EA6 @ 120 km/h\uFF0C\u884C\u7A0B\u4E0A\u9650 55 mm",status:"LOCKED (G19)"},{domain:"\u7ED3\u6784\u6709\u9650\u5143 (CalculiX)",parameter:"\u524D\u4E0B\u6446\u81C2\u590D\u5408\u5DE5\u51B5\u8F7D\u8377",locked_value:"2.5G \u51B2\u51FB + 1.8G \u8FC7\u5F2F + 1.6G \u5236\u52A8 (LBJ \u5408\u529B 19,461 N)",status:"LOCKED (G19)"},{domain:"\u7ED3\u6784\u6709\u9650\u5143 (CalculiX)",parameter:"\u6750\u6599\u5C48\u670D\u5F3A\u5EA6 (7075-T6)",locked_value:"\u03C3_y = 503.0 MPa, E = 71.7 GPa, \u76EE\u6807 SF \u2265 2.0",status:"LOCKED (G19)"},{domain:"\u70ED\u7BA1\u7406 (FVM)",parameter:"\u8FDE\u7EED 5 \u6B21\u8D5B\u9053\u91CD\u5239\u5FAA\u73AF",locked_value:"5\xD7 (250\u219280 km/h @ 1.8G, \u95F4\u9694 22 s, \u5355\u76D8 3.717 MJ)",status:"LOCKED (G19)"},{domain:"\u70ED\u7BA1\u7406 (FVM)",parameter:"\u70ED\u5B89\u5168\u8FB9\u754C",locked_value:"\u76D8\u9762 < 950 \xB0C \xB7 \u6C27\u5316 < 1100 \xB0C \xB7 \u5236\u52A8\u6DB2 < 240/310 \xB0C",status:"LOCKED (G19)"},{domain:"\u7A7A\u6C14\u52A8\u529B\u5B66 (Panel+VLM)",parameter:"\u6807\u51C6\u5DE5\u51B5\u4E0E\u53C2\u8003\u6295\u5F71\u9762\u79EF",locked_value:"250 / 260 km/h, \u03C1 = 1.225 kg/m\xB3, A_ref = 1.98 m\xB2",status:"LOCKED (G19)"}],claim_audit_summary:[{subsystem:"\u524D\u4E0B\u6446\u81C2\u7ED3\u6784 FEA (CalculiX C3D10)",iter1:"FAIL \xB7 \u03C3_vm = 308.17 MPa (SF = 1.63 < 2.0), \u6320\u5EA6 4.52 mm",design_change:"\u4FDD\u6301 19,461 N \u8F7D\u8377\u96F6\u524A\u51CF\uFF0C\u6539\u578B\u6DF1\u8179\u5DE5\u5B57\u6881\u622A\u9762 (36\xD743 mm) \u4E0E\u52A0\u957F\u4E09\u89D2\u52A0\u5F3A\u7B4B (z=0.47 m)",iter2:"PASS \xB7 \u03C3_vm = 102.63 MPa (SF = 4.90), \u6320\u5EA6 0.725 mm, \u4E00\u9636\u6A21\u6001 374 Hz",anti_cheat:"\u8F7D\u8377\u672A\u7F29\u6C34 (19,461.3 N \u6052\u5B9A) \xB7 \u4EC5\u5347\u7EA7\u51E0\u4F55\u7ED3\u6784"},{subsystem:"1.8G \u7A33\u6001\u8FC7\u5F2F\u60AC\u67B6 (MuJoCo 12-DOF)",iter1:"FAIL \xB7 \u4FA7\u503E\u89D2 2.29\xB0 (> 2.20\xB0 \u76EE\u6807\u4E0A\u9650), \u5916\u524D\u8F6E\u538B\u7F29 55.06 mm",design_change:"\u4FDD\u6301 1.8G / 250 km/h \u5DE5\u51B5\u4E0D\u53D8\uFF0C\u5347\u7EA7\u8D5B\u9053\u7EA7\u87BA\u65CB\u5F39\u7C27 (96/116 kN/m) \u4E0E\u9AD8\u521A\u5EA6\u9632\u503E\u6746 (56/48 kNm/rad)",iter2:"PASS \xB7 \u4FA7\u503E\u89D2 1.062\xB0 (\u2264 2.2\xB0), \u5916\u524D\u8F6E\u4FDD\u6301 -1.749\xB0 \u8D1F\u5916\u503E, \u6700\u5C0F\u5185\u8F6E\u8F7D\u8377 1,622.5 N",anti_cheat:"\u4FA7\u5411\u52A0\u901F\u5EA6 1.8G \u6052\u5B9A \xB7 \u96F6\u653E\u5BBD\u9A8C\u6536\u9608\u503C"},{subsystem:"428 mm CCM \u5236\u52A8\u70ED\u7BA1\u7406 (Crank-Nicolson FVM)",iter1:"MARGINAL \xB7 \u76D8\u9762 790.5 \xB0C, \u5236\u52A8\u6DB2 199.2 \xB0C (\u5E38\u89C4\u51B7\u5374\u98CE\u9053)",design_change:"\u4FDD\u6301 5 \u6B21 250\u219280 km/h (3.717 MJ/\u76D8) \u80FD\u91CF\u4E0D\u53D8\uFF0C\u589E\u52A0\u9F3B\u9525\u51B2\u538B\u8FDB\u6C14\u98CE\u9053 + 36 \u66F2\u9762\u6563\u70ED\u53F6\u7247 + \u949B\u9676\u74F7\u9694\u70ED\u7247",iter2:"PASS \xB7 \u76D8\u9762\u5CF0\u503C 741.7 \xB0C (\u88D5\u5EA6 208 \xB0C), \u5236\u52A8\u6DB2 129.5 \xB0C (\u88D5\u5EA6 180.5 \xB0C)",anti_cheat:"\u603B\u5236\u52A8\u80FD 3.717 MJ \u96F6\u5220\u51CF \xB7 \u4EC5\u4F18\u5316\u6563\u70ED\u6D41\u9053"},{subsystem:"\u6574\u8F66\u8FD0\u52A8\u5B66 BVH \u590D\u5408\u5E72\u6D89\u5BA1\u8BA1",iter1:"CHECK \xB7 \u5168\u5411\u8F6C\u5411 + \u538B\u5F2F + \u5236\u52A8\u4FEF\u4EF0\u590D\u5408\u8FB9\u754C\u626B\u63CF",design_change:"\u6807\u5B9A +30 mm \u8D5B\u9053\u57FA\u51C6\u9AD8\u5EA6\u4E0E\u53CD\u4FEF\u4EF0\u8F74\u5FC3 (x=0.62 m)\uFF0C\u9501\u5B9A Ackermann \xB118.51\xB0/\xB115.57\xB0 \u9650\u4F4D",iter2:"PASS \xB7 7 \u7EC4\u590D\u5408\u59FF\u6001\u5168\u7F51\u683C BVH \u96F6\u7A7F\u6A21 (0 Clashes, 646 Meshes, 608,148 Tris)",anti_cheat:"\u4FDD\u7559\u539F\u7248\u5916\u5F62\u7F51\u683C \xB7 \u771F\u5B9E\u51E0\u4F55\u78B0\u649E\u76D2\u9A8C\u8BC1"}]}}function zy(){return{source:"calibrated_fallback",assembly_steps:[{step:1,title:"CNC 2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8\u6574\u5907\u4E0E\u5C01\u8FB9",title_en:"CNC Carbon Fiber Chassis Deck Preparation",parts:["K1-CF-001 (412\xD7148\xD72.5mm CF Deck)"],torque_nm:null,clearance:"\u6838\u9A8C 40\xD7\xD83.2mm M3 \u5B54\u4E0E 8\xD7\xD82.2mm M2 \u5B54\uFF0C400 \u76EE\u6E7F\u78E8\u5E76\u4EE5\u7A00 CA \u80F6\u5C01\u8FB9\u9632\u5206\u5C42\u3002",layers:{chassis:1,susp:0,wheels:0,powertrain:0,aero:0,canopy:0,body:0},explode:0},{step:2,title:"3D \u6253\u5370\u673A\u8EAB\u6A21\u5757\u70ED\u7194\u9EC4\u94DC\u87BA\u6BCD\u9884\u57CB",title_en:"Heat-Set Brass Insert Installation",parts:["24\xD7 M3\xD75 \u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD (K1-HDW-001)","\u4E09\u6BB5\u5F0F ASA \u5916\u58F3"],torque_nm:null,clearance:"240\xB0C \u6052\u6E29\u70D9\u94C1\u5782\u76F4\u538B\u5165 \xD84.6mm \u76F2\u5B54\u81F3\u9F50\u5E73\uFF0C\u51B7\u5374 60s \u540E\u901A\u7259\u68C0\u67E5\u3002",layers:{chassis:1,susp:0,wheels:0,powertrain:0,aero:0,canopy:0,body:.35},explode:.55},{step:3,title:"\u524D\u540E 7075-T6 \u94DD\u5408\u91D1\u9694\u677F\u3001\u5DEE\u901F\u5668\u4E0E 3.0mm \u78B3\u7EA4\u907F\u9707\u5854",title_en:"Aluminum Bulkheads, Diffs & Shock Towers",parts:["2\xD7 7075-T6 \u9694\u677F (K1-SUS-001)","3.0mm \u907F\u9707\u5854 (K1-CF-002)","\u524D\u540E\u5BC6\u5C01\u5DEE\u901F\u5668"],torque_nm:.85,clearance:"\u94DD\u5408\u91D1\u87BA\u7EB9\u6D82\u62B9\u4E50\u6CF0 242 \u84DD\u80F6\uFF0C\u786E\u4FDD 292.0mm \u7CBE\u786E\u8F74\u8DDD\u4E0E\u987A\u7545\u4F1E\u9F7F\u556E\u5408\u3002",layers:{chassis:1,susp:.45,wheels:0,powertrain:.3,aero:0,canopy:0,body:0},explode:.4},{step:4,title:"\u53CC\u53C9\u81C2\u63A8\u6746\u60AC\u67B6\u3001\u7403\u5934\u4E0E\u8F6E\u6BC2\u603B\u6210\u88C5\u914D",title_en:"Double-Wishbone Suspension & Hubs",parts:["8\xD7 PA-CF \u6446\u81C2 (K1-3DP-008)","16\xD7 M3 \u94A2\u5236\u7403\u5934","8\xD7 6700-2RS \u8F74\u627F"],torque_nm:.5,clearance:"\u6838\u9A8C \xD84.55mm \u7403\u5934\u4E0E \xD84.80mm PA-CF \u7403\u7A9D 0.25mm \u914D\u5408\u95F4\u9699\uFF0C\u60AC\u67B6\u91CD\u529B\u4E0B\u81EA\u7531\u5782\u843D\u65E0\u5361\u6EDE\u3002",layers:{chassis:1,susp:1,wheels:0,powertrain:.3,aero:0,canopy:0,body:0},explode:.32},{step:5,title:"65mm \u6CB9\u538B\u7EDE\u7259\u907F\u9707\u4E0E\u8F6C\u5411\u6447\u81C2/25kg \u8235\u673A\u5B89\u88C5",title_en:"Coilover Shocks & Steering Servo",parts:["4\xD7 65mm \u6CB9\u538B\u907F\u9707 (K1-SUS-002)","25kg \u91D1\u5C5E\u8235\u673A (K1-ELC-001)","12\xD7 MR105 \u8F74\u627F"],torque_nm:.65,clearance:"\u6CE8\u6EE1 45WT \u7845\u6CB9\u6392\u7A7A\uFF1B1500\u03BCs \u8235\u673A\u5F52\u4E2D\uFF0C\u9A8C\u8BC1\u5168\u8F6C\u5411\u626B\u63A0\u4E0E\u8F6E\u62F1\u96F6\u5E72\u6D89\u3002",layers:{chassis:1,susp:1,wheels:.35,powertrain:.5,aero:0,canopy:0,body:0},explode:.28},{step:6,title:"3660 \u65E0\u5237\u52A8\u529B\u3001120A \u7535\u8C03\u3001\u63A5\u6536\u673A\u4E0E 3S \u7535\u6C60\u88C5\u673A",title_en:"Brushless Powertrain & 3S LiPo Harness",parts:["3660 3300KV \u7535\u673A","120A \u9632\u6C34\u7535\u8C03","3S 5000mAh LiPo","2.4G \u9065\u6D4B\u63A5\u6536\u673A"],torque_nm:.75,clearance:"22T \u94A2\u9F7F\u4E0E 64T \u5927\u9F7F\u7528 0.10mm \u7EB8\u7247\u5B9A\u9F7F\u9699\uFF1B\u7535\u6C60\u9B54\u672F\u8D34\u7A7F\u8FC7\u5E95\u76D8 4 \u5904 22\xD74.2mm \u69FD\u53E3\u3002",layers:{chassis:1,susp:1,wheels:.6,powertrain:1,aero:0,canopy:0,body:0},explode:.22},{step:7,title:"\u524D\u7A7A\u6C14\u52A8\u529B\u524D\u94F2\u4E0E\u540E 12.5\xB0 \u6587\u4E18\u91CC\u6269\u6563\u5668\u7D27\u56FA",title_en:"Front Splitter & Rear Venturi Diffuser",parts:["PETG-CF \u524D\u94F2 (K1-3DP-004)","PETG-CF \u6269\u6563\u5668 (K1-3DP-005)"],torque_nm:.45,clearance:"6\xD7 M3 \u6C89\u5934\u87BA\u9489\u5B8C\u5168\u9F50\u5E73\u4FDD\u8BC1 9.2mm \u5E95\u90E8\u987A\u6ED1\u6C14\u6D41\uFF1B\u6269\u6563\u5668\u9CCD\u7247\u8DDD\u540E\u80CE \u2265 6mm\u3002",layers:{chassis:1,susp:1,wheels:.85,powertrain:1,aero:.7,canopy:0,body:0},explode:.18},{step:8,title:"PA-CF \u5185\u90E8\u7BA1\u72B6\u9632\u6EDA\u67B6\u4E0E\u5EA7\u8231\u7ED3\u6784\u9501\u5B9A",title_en:"Internal PA-CF Tubular Roll Cage",parts:["PA-CF \u9632\u6EDA\u67B6 (K1-3DP-007)","6\xD7 M3\xD710 \u9632\u677E\u87BA\u6BCD"],torque_nm:.5,clearance:"6 \u5904\u5E95\u5EA7\u6CD5\u5170\u5E73\u8D34 2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8\uFF0C\u786E\u8BA4\u4E0D\u5E72\u6D89\u7535\u6C60\u62C6\u88C5\u4E0E\u8F6C\u5411\u8FDE\u6746\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:.85,canopy:.7,body:0},explode:.14},{step:9,title:"\u4E09\u6BB5\u71D5\u5C3E\u69AB\u4E92\u9501\u8F66\u8EAB\u5916\u58F3\u4E0E\u5EA7\u8231\u7F69\u5408\u88C5",title_en:"3-Module Interlocking Aero Body Shell",parts:["\u524D\u9F3B\u9525 (ASA)","\u4E2D\u6BB5\u5EA7\u8231 (ASA)","\u540E\u5F15\u64CE\u76D6 (ASA)"],torque_nm:.45,clearance:"\u8BD5\u62FC 6 \u5904\u71D5\u5C3E\u69AB\u63A5\u5934 (0.25mm \u6253\u5370\u95F4\u9699) \u540E\u4EE5 4\xD7 M3 \u9694\u677F\u87BA\u6813\u62C9\u7D27\uFF0C\u590D\u67E5\u56DB\u8F6E\u5168\u8DF3\u52A8\u8F6E\u62F1\u4F59\u91CF\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:.9,canopy:1,body:.88},explode:.08},{step:10,title:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u673A\u6784\u3001GT \u8D5B\u80CE\u5B89\u88C5\u4E0E\u6574\u8F66\u6807\u5B9A",title_en:"Active DRS Rear Wing, Wheels & Final Bench Calibration",parts:["PETG-CF \u4E3B\u52A8 DRS \u5C3E\u7FFC","9g \u91D1\u5C5E\u8235\u673A","4\xD7 \xD873.6mm GT \u5149\u5934\u80CE"],torque_nm:1.4,clearance:"\u590D\u6838 \xD83.0mm \u94F0\u94FE\u9500 0.25mm \u95F4\u9699\u5B9E\u73B0 Ch3 \u4E00\u952E 0\xB0\u2192-22\xB0 DRS \u5207\u6362\uFF1BM4 \u8F6E\u6BC2\u9632\u677E\u87BA\u6BCD 1.4 N\xB7m\uFF1B\u6574\u8F66 2.47 kg \u6807\u5B9A\u5B8C\u6210\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},explode:0}],print_jobs:[{id:"body_front_nose",name:"\u524D\u9F3B\u9525\u5916\u58F3 (body_front_nose)",material:"ASA",layers:512,z_max_mm:90.4,filament_g:370.85,print_time:"1d 5h 42m",bounds_mm:{x:[30.2,225.8],y:[17.1,238.9],z:[0,90.4]},shape:"nose",slice_layers:null},{id:"body_center_canopy",name:"\u4E2D\u6BB5\u5EA7\u8231\u7F69 (body_center_canopy)",material:"ASA",layers:754,z_max_mm:115.2,filament_g:453.83,print_time:"1d 10h 33m",bounds_mm:{x:[38.9,217.1],y:[21.5,234.5],z:[0,115.2]},shape:"canopy",slice_layers:null},{id:"body_rear_engine_deck",name:"\u540E\u5F15\u64CE\u8231\u76D6 (body_rear_engine_deck)",material:"ASA",layers:617,z_max_mm:89.6,filament_g:398.45,print_time:"1d 6h 04m",bounds_mm:{x:[52,204.1],y:[12.7,243.3],z:[0,89.6]},shape:"rear",slice_layers:null},{id:"aero_front_splitter",name:"\u524D\u6C14\u52A8\u5206\u6D41\u94F2 (aero_front_splitter)",material:"PETG-CF",layers:56,z_max_mm:11.2,filament_g:27.39,print_time:"2h 16m",bounds_mm:{x:[88.7,167.2],y:[23.3,233.4],z:[0,11.2]},shape:"splitter",slice_layers:null},{id:"aero_rear_diffuser",name:"\u540E\u6587\u4E18\u91CC\u6269\u6563\u5668 (aero_rear_diffuser)",material:"PETG-CF",layers:133,z_max_mm:26.6,filament_g:45.68,print_time:"3h 33m",bounds_mm:{x:[90.6,165.4],y:[32.6,223.4],z:[0,26.6]},shape:"diffuser",slice_layers:null},{id:"aero_drs_rear_wing_assembly",name:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u603B\u6210 (aero_drs_rear_wing)",material:"PETG-CF",layers:60,z_max_mm:12,filament_g:51.64,print_time:"4h 27m",bounds_mm:{x:[30.1,226],y:[52.8,206.8],z:[0,12]},shape:"wing",slice_layers:null},{id:"chassis_roll_cage",name:"\u5185\u90E8\u7BA1\u72B6\u9632\u6EDA\u67B6 (chassis_roll_cage)",material:"PA-CF",layers:467,z_max_mm:93.4,filament_g:124.34,print_time:"11h 34m",bounds_mm:{x:[25.6,230.4],y:[54.7,201.4],z:[0,93.4]},shape:"cage",slice_layers:null},{id:"suspension_wishbone_set",name:"\u53CC\u53C9\u81C2\u60AC\u67B6\u5957\u4EF6 (suspension_wishbone_set)",material:"PA-CF",layers:31,z_max_mm:6.2,filament_g:30.98,print_time:"3h 23m",bounds_mm:{x:[50.1,205.8],y:[32.6,223.4],z:[0,6.2]},shape:"wishbone",slice_layers:null}],cnc_jobs:[{id:"cf_main_chassis",name:"1:10 \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 2.5mm",material:"3K Twill Carbon Fiber (2.5 mm)",tool:"\xD82.0 mm 2\u5203\u91D1\u521A\u77F3\u7389\u7C73\u94E3\u5200 \xB7 18,000 RPM \xB7 F600",stock_mm:[425,160,2.5],part_mm:[412,148,2.5],cycle_time_min:43.87,gcode_lines:3535,holes:48,pockets:12,tabs:6,toolpaths:null},{id:"wishbone_7075",name:"7075-T6 \u524D\u4E0B\u6446\u81C2 (CNC \u7CBE\u94E3)",material:"7075-T6 Aerospace Aluminum Billet",tool:"\xD83.0 mm 3\u5203 ZrN \u7ACB\u94E3\u5200 + \xD84.0 mm 90\xB0 \u5012\u89D2\u5200 \xB7 14,000 RPM",stock_mm:[65,50,10],part_mm:[57.1,43,6.2],cycle_time_min:29.37,gcode_lines:8565,holes:4,pockets:2,tabs:0,toolpaths:null},{id:"cf_shock_towers",name:"1:10 \u78B3\u7EA4\u7EF4\u524D\u540E\u907F\u9707\u5854 3.0mm",material:"3K Twill Carbon Fiber (3.0 mm)",tool:"\xD82.0 mm 2\u5203\u91D1\u521A\u77F3\u7389\u7C73\u94E3\u5200 \xB7 18,000 RPM \xB7 F560",stock_mm:[240,70,3],part_mm:[228,58,3],cycle_time_min:25.82,gcode_lines:1208,holes:48,pockets:2,tabs:8,toolpaths:null}],bom:[{pn:"K1-3DP-001",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u524D\u9F3B\u9525\u5916\u58F3 (Body Front Nose)",mat:"ASA",qty:1,mass_g:151.6,cost_usd:14.85},{pn:"K1-3DP-002",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u4E2D\u6BB5\u5EA7\u8231\u7F69 (Body Center Canopy)",mat:"ASA",qty:1,mass_g:194.6,cost_usd:17.84},{pn:"K1-3DP-003",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u540E\u5F15\u64CE\u8231\u76D6 (Body Rear Engine Deck)",mat:"ASA",qty:1,mass_g:194.7,cost_usd:15.84},{pn:"K1-3DP-004",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u524D\u6C14\u52A8\u5206\u6D41\u94F2 (Aero Front Splitter)",mat:"PETG-CF",qty:1,mass_g:26.9,cost_usd:2.73},{pn:"K1-3DP-005",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u540E\u6587\u4E18\u91CC\u6269\u6563\u5668 (Aero Rear Diffuser)",mat:"PETG-CF",qty:1,mass_g:45.2,cost_usd:3.56},{pn:"K1-3DP-006",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u603B\u6210 (Aero DRS Wing)",mat:"PETG-CF",qty:1,mass_g:51.1,cost_usd:3.82},{pn:"K1-3DP-007",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u7BA1\u72B6\u9632\u6EDA\u67B6 (Chassis Roll Cage)",mat:"PA-CF",qty:1,mass_g:38.3,cost_usd:11.2},{pn:"K1-3DP-008",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u53CC\u53C9\u81C2\u60AC\u67B6\u5957\u4EF6 (8\xD7 Wishbone Set)",mat:"PA-CF",qty:1,mass_g:30.5,cost_usd:3.92},{pn:"K1-CF-001",cat:"CNC\u78B3\u677F",name:"2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 (412\xD7148mm)",mat:"3K Twill CF",qty:1,mass_g:179.5,cost_usd:38},{pn:"K1-CF-002",cat:"CNC\u78B3\u677F",name:"3.0mm \u78B3\u7EA4\u7EF4\u524D\u540E\u907F\u9707\u5854 (1\u5BF9)",mat:"3K Twill CF",qty:1,mass_g:31.8,cost_usd:22},{pn:"K1-PWR-001",cat:"\u52A8\u529B\u7535\u63A7",name:"3660 3300KV \u65E0\u5237\u7535\u673A (\xD85mm \u8F74)",mat:"6061/NdFeB",qty:1,mass_g:198,cost_usd:42},{pn:"K1-PWR-002",cat:"\u52A8\u529B\u7535\u63A7",name:"120A \u9632\u6C34\u65E0\u5237\u7535\u8C03 (\u542B\u98CE\u6247/XT60)",mat:"PCB/Alu",qty:1,mass_g:92,cost_usd:48},{pn:"K1-PWR-003",cat:"\u52A8\u529B\u7535\u63A7",name:"3S 11.1V 5000mAh 60C \u786C\u58F3\u7535\u6C60",mat:"LiPo/ABS",qty:1,mass_g:348,cost_usd:49},{pn:"K1-ELC-001",cat:"\u52A8\u529B\u7535\u63A7",name:"25 kg\xB7cm \u77EE\u8EAB\u91D1\u5C5E\u65E0\u5237\u8F6C\u5411\u8235\u673A",mat:"Alu/Ti Gear",qty:1,mass_g:52,cost_usd:34},{pn:"K1-ELC-002",cat:"\u52A8\u529B\u7535\u63A7",name:"25T CNC \u94DD\u5408\u91D1\u5939\u7D27\u8235\u673A\u81C2",mat:"7075-T6",qty:1,mass_g:5.5,cost_usd:5.5},{pn:"K1-ELC-003",cat:"\u52A8\u529B\u7535\u63A7",name:"2.4 GHz 4\u901A\u9053\u5FAE\u578B\u9065\u6D4B\u63A5\u6536\u673A",mat:"ABS/PCB",qty:1,mass_g:9.5,cost_usd:18},{pn:"K1-ELC-004",cat:"\u52A8\u529B\u7535\u63A7",name:"9g \u91D1\u5C5E\u9F7F\u5FAE\u578B DRS \u5C3E\u7FFC\u8235\u673A",mat:"Metal Gear",qty:1,mass_g:11,cost_usd:11},{pn:"K1-DRV-001",cat:"\u52A8\u529B\u7535\u63A7",name:"\u524D\u540E\u5BC6\u5C01\u4F1E\u9F7F\u5DEE\u901F\u5668 + \u4E2D\u4F20 + 4\xD7CVD",mat:"Chromoly",qty:1,mass_g:196,cost_usd:58},{pn:"K1-SUS-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"\u524D\u540E CNC \u94DD\u5408\u91D1\u60AC\u67B6\u9694\u677F + \u7535\u673A\u5EA7",mat:"7075-T6",qty:2,mass_g:116,cost_usd:52},{pn:"K1-SUS-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"65mm \u5168\u91D1\u5C5E\u6CB9\u538B\u7EDE\u7259\u907F\u9707 (45WT)",mat:"6061-T6",qty:4,mass_g:84,cost_usd:46},{pn:"K1-SUS-003",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"CNC \u94DD\u5408\u91D1\u8F6C\u5411\u8282\u4E0E\u540E\u8F6E\u5EA7 (4\u89D2)",mat:"7075-T6",qty:4,mass_g:48,cost_usd:38},{pn:"K1-WHL-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"1:10 GT \u5149\u5934\u8D5B\u80CE \xD873.6mm \u542B7\u8F90\u8F6E\u6BC2",mat:"Rubber/Nylon",qty:4,mass_g:232,cost_usd:40},{pn:"K1-BRG-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"10\xD715\xD74mm \u80F6\u76D6\u8F6E\u6BC2\u8F74\u627F (6700-2RS)",mat:"GCr15 Steel",qty:8,mass_g:20,cost_usd:10},{pn:"K1-BRG-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"5\xD710\xD74mm \u8F6C\u5411/\u6447\u81C2\u8F74\u627F (MR105-2RS)",mat:"GCr15 Steel",qty:12,mass_g:14.4,cost_usd:11.4},{pn:"K1-HDW-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3\xD75 \u6EDA\u82B1\u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD (\xD84.6mm)",mat:"C36000 Brass",qty:24,mass_g:12,cost_usd:4.32},{pn:"K1-HDW-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3 \u94A2\u5236\u7403\u5934 + \u7403\u5934\u6263 + \u8C03\u957F\u62C9\u6746",mat:"Steel/Nylon",qty:16,mass_g:24,cost_usd:17.6},{pn:"K1-HDW-003",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3 \u949B\u5408\u91D1/304 \u7D27\u56FA\u4EF6\u5957\u88C5 + \xD83mm \u9500",mat:"Ti-6Al-4V",qty:1,mass_g:46,cost_usd:24},{pn:"K1-HDW-004",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"LiPo \u7535\u6C60\u9B54\u672F\u8D34\u7ED1\u5E26 + 12AWG \u7845\u80F6\u7EBF",mat:"Nylon/Cu",qty:1,mass_g:18,cost_usd:8.5}],bom_totals:{items:28,mass_g:2470.6,cost_usd:651.08},downloads:[{id:"cad_cam",name:"1:10 CAD/CAM \u5168\u5957\u5DE5\u7A0B\u5305 (STEP/DXF/CNC NC)",file:"./downloads/kestrel_1_10_cad_cam_pack.zip",badge:"CAD + CNC",size_label:"ZIP \u5305"},{id:"print_pack",name:"1:10 3D \u6253\u5370\u5207\u7247\u5305 (8\xD7 STL/3MF + \u62A5\u544A)",file:"./downloads/kestrel_1_10_print_pack.zip",badge:"3D PRINT",size_label:"ZIP \u5305"},{id:"urdf",name:"\u6574\u8F66\u8FD0\u52A8\u5B66\u63CF\u8FF0\u6587\u4EF6 (URDF \u673A\u5668\u4EBA\u6A21\u578B)",file:"./downloads/kestrel_k1.urdf",badge:"URDF",size_label:"44 KB"},{id:"bom_csv",name:"28 \u9879\u591A\u7EA7\u7269\u6599\u6E05\u5355 (BOM CSV)",file:"./downloads/bom_full.csv",badge:"BOM",size_label:"5.5 KB"},{id:"chassis_dxf",name:"2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 CNC \u5207\u5272\u56FE\u7EB8 (DXF)",file:"./downloads/kestrel_1_10_cf_main_chassis_2p5mm.dxf",badge:"DXF",size_label:"61 KB"}]}}function Vy(i){return!Number.isFinite(i)||i<=0?"":i<1024?`${i} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function Gy(i){let e=String(i||"").toLowerCase();return e.includes("3d")||e.includes("print")||e.includes("\u6253\u5370")?"3D\u6253\u5370\u6C14\u52A8\u4EF6":e.includes("carbon")||e.includes("cnc")||e.includes("\u78B3")?"CNC\u78B3\u677F":e.includes("drive")||e.includes("elec")||e.includes("power")||e.includes("\u52A8\u529B")||e.includes("\u7535\u63A7")?"\u52A8\u529B\u7535\u63A7":"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6"}function Hy(i,e){if(!i||typeof i!="object")return e;let t=structuredClone(e);t.source="sim_bundle_live";let n=i.aero||i.aero_cfd||i.aerodynamics;if(n&&typeof n=="object"){n.solver&&(t.aero.solver=n.solver);let h=n.sweep||n.speed_sweep||i.aero_sweep;if(Array.isArray(h)&&h.length>=2)t.aero.sweep=h.map(m=>{let g=qe(m.speed_kmh??m.v_kmh,250),_=Math.abs(qe(m.closed_cl??m.cl_closed??m.drs_closed?.Cl??m.drs_closed?.cl,t.aero.cl_closed)),p=qe(m.closed_cd??m.cd_closed??m.drs_closed?.Cd??m.drs_closed?.cd,t.aero.cd_closed),v=Math.abs(qe(m.open_cl??m.cl_open??m.drs_open?.Cl??m.drs_open?.cl,t.aero.cl_open)),y=qe(m.open_cd??m.cd_open??m.drs_open?.Cd??m.drs_open?.cd,t.aero.cd_open),x=Math.abs(qe(m.closed_downforce_N??m.downforce_closed_N??m.drs_closed?.downforce_N,0)),T=Math.abs(qe(m.closed_drag_N??m.drag_closed_N??m.drs_closed?.drag_N,0)),M=Math.abs(qe(m.open_downforce_N??m.downforce_open_N??m.drs_open?.downforce_N,0)),E=Math.abs(qe(m.open_drag_N??m.drag_open_N??m.drs_open?.drag_N,0)),R=An(qe(m.closed_front_balance_pct??m.drs_closed?.front_balance_pct,44.5),25,65),w=An(qe(m.open_front_balance_pct??m.drs_open?.front_balance_pct,51.5),25,65);return{speed_kmh:g,closed_cd:p,closed_cl:_,closed_downforce_N:x||.5*1.225*(g/3.6)**2*1.98*_,closed_drag_N:T||.5*1.225*(g/3.6)**2*1.98*p,closed_front_N:Math.abs(qe(m.closed_front_N,0))||(x||0)*R/100,closed_rear_N:Math.abs(qe(m.closed_rear_N,0))||(x||0)*(1-R/100),open_cd:y,open_cl:v,open_downforce_N:M||.5*1.225*(g/3.6)**2*1.98*v,open_drag_N:E||.5*1.225*(g/3.6)**2*1.98*y,open_front_N:Math.abs(qe(m.open_front_N,0))||(M||0)*w/100,open_rear_N:Math.abs(qe(m.open_rear_N,0))||(M||0)*(1-w/100)}});else if(n.drs_closed&&n.drs_open){let m=n.drs_closed,g=n.drs_open,_=qe(m.Cd??m.cd,t.aero.cd_closed),p=Math.abs(qe(m.Cl??m.cl,t.aero.cl_closed)),v=qe(g.Cd??g.cd,t.aero.cd_open),y=Math.abs(qe(g.Cl??g.cl,t.aero.cl_open)),x=An(qe(m.front_balance_pct,44.5),25,65),T=An(qe(g.front_balance_pct,51.5),25,65);t.aero.cd_closed=_,t.aero.cl_closed=p,t.aero.cd_open=v,t.aero.cl_open=y,t.aero.front_balance_closed=x,t.aero.front_balance_open=T,t.aero.sweep=[120,150,180,210,250,260,280,300].map(M=>{let E=.6125*(M/3.6)**2*qe(n.A_ref_m2,1.98);return{speed_kmh:M,closed_cd:_,closed_cl:p,closed_downforce_N:+(E*p).toFixed(1),closed_drag_N:+(E*_).toFixed(1),closed_front_N:+(E*p*x/100).toFixed(1),closed_rear_N:+(E*p*(1-x/100)).toFixed(1),open_cd:v,open_cl:y,open_downforce_N:+(E*y).toFixed(1),open_drag_N:+(E*v).toFixed(1),open_front_N:+(E*y*T/100).toFixed(1),open_rear_N:+(E*y*(1-T/100)).toFixed(1)}})}let u=n.cp_points||n.surface_cp||n.drs_closed?.cp_points;Array.isArray(u)&&u.length>20&&(t.aero.surface_points=u);let d=n.streamlines_closed||n.drs_closed?.streamlines||n.streamlines,f=n.streamlines_open||n.drs_open?.streamlines;Array.isArray(d)&&d.length>0&&(t.aero.streamlines_closed=d),Array.isArray(f)&&f.length>0&&(t.aero.streamlines_open=f)}let s=i.dynamics||i.suspension_dynamics||i.cornering||i.mbd;if(s&&typeof s=="object"){s.solver&&(t.cornering.solver=s.solver),qe(s.ssf,0)>0&&(t.cornering.ssf=s.ssf);let h=s.cornering_sweep||s.cornering_g_sweep||s.lat_g_sweep||s.sweep||i.cornering_sweep;Array.isArray(h)&&h.length>=2&&(t.cornering.sweep=h.map(d=>({lat_g:qe(d.lat_g??d.a_lat_G??d.g,0),roll_deg:qe(d.roll_deg??d.steady_roll_angle_deg,0),outer_camber_deg:qe(d.outer_camber_deg??d.outer_front_camber_deg,-1.8),min_inner_load_N:qe(d.min_inner_load_N??d.min_inner_wheel_load_N,1622.5),wheel_loads_N:d.wheel_loads_N||d.wheel_vertical_loads_N||null})));let u=s.kerb_timeseries||s.kerb_impact?.timeseries||i.timeseries?.kerb;u&&Array.isArray(u.time_s)&&u.time_s.length>10&&(t.timeseries.kerb={label:"40 mm \u8DEF\u80A9\u51B2\u51FB @ 120 km/h (MuJoCo \u5B9E\u7B97)",unit:"mm",time_s:u.time_s,primary_label:"FR \u538B\u7F29\u884C\u7A0B (mm)",primary:u.FR_compression_mm||u.fr_mm||u.primary||t.timeseries.kerb.primary,secondary_label:"RR \u538B\u7F29\u884C\u7A0B (mm)",secondary:u.RR_compression_mm||u.rr_mm||u.secondary||t.timeseries.kerb.secondary,FL_mm:u.FL_compression_mm||u.fl_mm||u.time_s.map(()=>0),RL_mm:u.RL_compression_mm||u.rl_mm||u.time_s.map(()=>0),roll_deg:u.roll_deg||u.time_s.map(()=>0),az_G:u.chassis_az_G||u.az_G||u.time_s.map(()=>1),pushrod_N:u.FR_pushrod_N||u.time_s.map(()=>4500)})}let r=i.fea||i.wishbone_fea||i.structural;if(r&&typeof r=="object"){r.solver&&(t.fea.solver=r.solver),qe(r.yield_mpa??r.yield_strength_MPa,0)>0&&(t.fea.yield_mpa=qe(r.yield_mpa??r.yield_strength_MPa,503));let h=r.impact_sweep||r.impact_g_sweep||r.load_sweep||r.sweep||i.fea_sweep;Array.isArray(h)&&h.length>=2&&(t.fea.sweep=h.map(d=>{let f=qe(d.max_vm_MPa??d.von_mises_MPa??d.vm_MPa,102.63);return{impact_g:qe(d.impact_g??d.g_load??d.g,2.5),max_vm_MPa:f,max_disp_mm:qe(d.max_disp_mm??d.deflection_mm??d.disp_mm,.725),safety_factor:qe(d.safety_factor??d.sf,+(t.fea.yield_mpa/Math.max(1,f)).toFixed(2))}}));let u=r.points||r.nodal_cloud;Array.isArray(u)&&u.length>10&&(t.fea.points=u)}let o=i.thermal||i.brake_thermal;if(o&&typeof o=="object"){o.solver&&(t.thermal.solver=o.solver);let h=o.stops||o.stop_sweep||o.stops_250kmh||o.sweep||i.thermal_sweep;Array.isArray(h)&&h.length>=2&&(t.thermal.stops=h.map((d,f)=>({stop:qe(d.stop??d.stop_idx,f+1),T_surface_C:qe(d.T_surface_C??d.peak_surface_temp_C??d.surface_C,741.7),T_core_C:qe(d.T_core_C??d.peak_core_temp_C??d.core_C,506.6),T_fluid_C:qe(d.T_fluid_C??d.peak_fluid_temp_C??d.fluid_C,129.5)})));let u=o.timeseries||i.timeseries?.thermal;u&&Array.isArray(u.time_s)&&u.time_s.length>10&&(t.timeseries.thermal={label:"5 \u6B21\u8FDE\u7EED\u91CD\u5239 FVM \u6E29\u5347\u6F14\u8FDB (\u5B9E\u7B97)",unit:"\xB0C",time_s:u.time_s,primary_label:"\u76D8\u9762\u6E29\u5EA6 (\xB0C)",primary:u.T_surface_C||u.surface_C||u.primary||t.timeseries.thermal.primary,secondary_label:"\u5236\u52A8\u6DB2\u6E29\u5EA6 (\xB0C)",secondary:u.T_fluid_C||u.fluid_C||u.secondary||t.timeseries.thermal.secondary,core_C:u.T_core_C||u.core_C||u.time_s.map(()=>300)})}let a=i.g19_locked_parameters||i.g19_parameters||i.locked_parameters;Array.isArray(a)&&a.length>0?t.g19_locked_parameters=a.map(h=>({domain:h.domain||h.subsystem||h.module||"\u7269\u7406\u57FA\u7EBF",parameter:h.parameter||h.name||h.key||"",locked_value:h.locked_value??h.value??h.spec??"",status:h.status||"LOCKED (G19)"})):a&&typeof a=="object"&&(t.g19_locked_parameters=Object.entries(a).map(([h,u])=>({domain:"G19 \u57FA\u7EBF",parameter:h,locked_value:typeof u=="object"?JSON.stringify(u):String(u),status:"LOCKED (G19)"})));let l=i.claim_audit_summary||i.claim_audit||i.iterations_audit,c=Array.isArray(l?.iterations_executed)?l.iterations_executed:l;return Array.isArray(c)&&c.length>0?t.claim_audit_summary=c.map(h=>({subsystem:h.subsystem||h.domain||h.claim||"\u5B50\u7CFB\u7EDF\u6838\u67E5",iter1:h.iter1||h.iteration_1||h.baseline||"",design_change:h.design_change||h.design_fix||h.engineering_fix||h.action||"",iter2:h.iter2||h.iteration_2||h.optimized||"",anti_cheat:h.anti_cheat||h.load_integrity||"G19 \u8F7D\u8377\u6052\u5B9A\u96F6\u7F29\u6C34"})):c&&typeof c=="object"&&(t.claim_audit_summary=Object.entries(c).map(([h,u])=>({subsystem:h,iter1:u?.iter1||u?.iteration_1||u?.baseline||JSON.stringify(u),design_change:u?.design_change||u?.fix||"\u7ED3\u6784\u4E0E\u53C2\u6570\u6B63\u5411\u5347\u7EA7",iter2:u?.iter2||u?.iteration_2||u?.result||"PASS",anti_cheat:u?.anti_cheat||"G19 \u8F7D\u8377\u6052\u5B9A\u96F6\u7F29\u6C34"}))),t}function Wy(i){if(!Number.isFinite(i)||i<=0)return"\u2014";if(i>=1440){let n=Math.floor(i/1440),s=Math.floor(i%1440/60);return`${n}d ${s}h`}let e=Math.floor(i/60),t=Math.round(i%60);return e>0?`${e}h ${t}m`:`${t}m`}function Xy(i){return!Number.isFinite(i)||i<=0?"":i>=1024?`${(i/1024).toFixed(2)} MB`:`${i.toFixed(1)} KB`}function qy(i,e){if(!i||typeof i!="object")return e;let t=structuredClone(e);t.source="mfg_bundle_live";let n=i.assembly_steps||i.assembly?.steps||i.steps;Array.isArray(n)&&n.length>=5&&(t.assembly_steps=n.map((l,c)=>{let h=e.assembly_steps[Math.min(c,e.assembly_steps.length-1)],u=h.layers;if(l.explode_map&&typeof l.explode_map=="object"){let d=l.explode_map,f=m=>An(1-qe(d[m],0),0,1);u={chassis:f("chassis"),susp:f("suspension"),wheels:f("wheels"),powertrain:f("powertrain"),aero:f("aero"),canopy:f("canopy"),body:f("body")}}else l.layers&&(u=l.layers);return{step:qe(l.step,c+1),title:l.title_zh||l.title||h.title,title_en:l.title||h.title_en,parts:Array.isArray(l.parts)?l.parts:Array.isArray(l.part_groups)?l.part_groups:h.parts,torque_nm:l.torque_nm??null,torque_or_clearance:l.torque_or_clearance||(l.torque_nm?`\u7D27\u56FA\u529B\u77E9 ${l.torque_nm} N\xB7m`:""),clearance:l.description||l.clearance_zh||l.clearance_check||h.clearance,layers:u,explode:typeof l.explode=="number"?l.explode:0}}));let s=i.print_parts||i.print_jobs||i.print_slices||i.slicing?.parts;if(s){let l=Array.isArray(s)?s.map(c=>[c.id||c.part_id||c.name,c]):Object.entries(s);l.length>0&&(t.print_jobs=l.map(([c,h])=>{let u=e.print_jobs.find(m=>m.id===c)||e.print_jobs[0],d=h.preview_layers||h.layers_polylines||h.slice_layers||h.contours||(Array.isArray(h.layers)?h.layers:null),f=qe(h.z_max_mm??(Array.isArray(h.bbox_mm)?h.bbox_mm[2]:void 0)??h.gcode_bounds_mm?.z?.[1]??h.bounds_mm?.z?.[1],u?.z_max_mm||50);return{id:c,name:h.name||h.label||h.display_name||u?.name||c,material:h.material||u?.material||"ASA",layers:qe(h.layers_total??h.layer_count??(typeof h.layers=="number"?h.layers:void 0),d?.length||u?.layers||100),z_max_mm:f,filament_g:qe(h.filament_g,u?.filament_g||50),print_time:h.print_time_str||(typeof h.print_time_min=="number"?Wy(h.print_time_min):h.print_time||u?.print_time||"3h"),bounds_mm:h.gcode_bounds_mm||h.bounds_mm||u?.bounds_mm,shape:u?.shape||"nose",slice_layers:d}}))}let r=i.cnc_jobs||i.cnc_toolpaths||i.cam?.jobs||i.cnc;if(r){let l=Array.isArray(r)?r.map(c=>[c.id||c.job_id||c.name,c]):Object.entries(r).filter(([,c])=>c&&typeof c=="object");l.length>0&&(t.cnc_jobs=l.map(([c,h])=>{let u=e.cnc_jobs.find(f=>f.id===c||c.includes(f.id)||f.id.includes(c))||e.cnc_jobs[0],d=h.toolpath_segments||h.toolpaths||h.segments||h.paths||h.moves||null;return{id:c,name:h.name||h.label||h.display_name||h.title||u?.name||c,material:h.material||u?.material||"3K Carbon Fiber",tool:h.tool_summary||(typeof h.tool=="string"?`${h.tool}${h.spindle_rpm?` \xB7 ${h.spindle_rpm} RPM`:""}${h.feed_mm_min?` \xB7 F${h.feed_mm_min}`:""}`:null)||u?.tool||"\xD82.0mm Carbide",stock_mm:h.stock_mm||u?.stock_mm||[425,160,2.5],part_mm:h.part_extents_mm||h.part_mm||u?.part_mm||[412,148,2.5],cycle_time_min:qe(h.cycle_time_min??h.simulation?.cycle_time_min,u?.cycle_time_min||35),cutting_length_mm:qe(h.cutting_length_mm??h.simulation?.cutting_length_mm,0),gcode_lines:qe(h.gcode_lines??h.simulation?.gcode_lines,u?.gcode_lines||0),g17_warning:h.g17_warning||"\u4EC5\u4F5C\u5DE5\u827A\u4EFF\u771F\u4E0E\u6821\u9A8C\uFF0C\u672A\u83B7\u4EBA\u5DE5\u88C5\u5939\u3001\u5BF9\u5200\u4E0E\u5DE5\u827A\u590D\u6838\u4E25\u7981\u76F4\u63A5\u4E0A\u771F\u673A\u5207\u524A\uFF01",toolpaths:d}}))}let o=i.bom?.items||i.bom_items||(Array.isArray(i.bom)?i.bom:null);if(Array.isArray(o)&&o.length>0){t.bom=o.filter(h=>String(h.bom_level||h.part_number||h.id||"").toUpperCase()!=="TOTAL").map(h=>({pn:h.part_number||h.pn||h.id||"",cat:Gy(h.category||h.subsystem),name:h.name||h.description||"",mat:h.spec||h.material_spec||h.material||h.mat||"",qty:qe(h.qty,1),mass_g:qe(h.total_mass_g??h.mass_g,0),cost_usd:qe(h.est_usd??h.ext_cost_usd??h.cost_usd,0)}));let l=i.dfm_summary?.rtr_mass_g??i.bom?.total_mass_g??t.bom.reduce((h,u)=>h+u.mass_g,0),c=i.dfm_summary?.bom_total_usd??i.bom?.total_cost_usd??t.bom.reduce((h,u)=>h+u.cost_usd,0);t.bom_totals={items:t.bom.length,mass_g:+l.toFixed(1),cost_usd:+c.toFixed(2)}}let a=i.downloads||i.download_packages;return Array.isArray(a)&&a.length>0&&(t.downloads=a.map((l,c)=>{let h=e.downloads.find(f=>(l.file||l.href||"").endsWith(f.file.split("/").pop()))||e.downloads[c]||{},u=l.href||l.path||l.file||h.file||"#",d=u.startsWith("./downloads/")?u:`./downloads/${u.split("/").pop()}`;return{id:l.id||h.id||`dl_${c}`,name:l.label||l.title||l.name||h.name||d.split("/").pop(),file:d,badge:l.badge||h.badge||d.split(".").pop().toUpperCase(),size_label:l.size_label||l.size_human||(l.size_kb?Xy(l.size_kb):l.size_bytes?Vy(l.size_bytes):h.size_label||""),contents:l.contents||""}})),t}async function Bf(){let i=By(),e=zy();async function t(r){for(let o of r)try{let a=await fetch(o,{cache:"no-cache"});if(!a.ok)continue;let l=await a.json();if(l&&typeof l=="object")return l}catch{}return null}let[n,s]=await Promise.all([t([`./data/sim_bundle.json?v=${Ol}`,`../site/data/sim_bundle.json?v=${Ol}`]),t([`./data/mfg_bundle.json?v=${Ol}`,`../site/data/mfg_bundle.json?v=${Ol}`])]);return{sim:Hy(n,i),mfg:qy(s,e)}}function Ph(i,e){let t=An(qe(e.speed_kmh,250),0,320),n=An(qe(e.drs_pct,0)/100,0,1),s=An(qe(e.lat_g,0),0,2.5),r=An(qe(e.impact_g,2.5),1,6.5),o=An(Math.round(qe(e.brake_stop,5)),1,5),a=An(qe(e.brake_entry_kmh,250),180,310),l=Rh(i.aero.sweep,"speed_kmh",An(t,120,300),["closed_downforce_N","closed_drag_N","closed_front_N","closed_rear_N","closed_cd","closed_cl","open_downforce_N","open_drag_N","open_front_N","open_rear_N","open_cd","open_cl"]),c=t<120?(t/120)**2:1,h=yn(l.closed_cd,l.open_cd,n),u=yn(l.closed_cl,l.open_cl,n),d=yn(l.closed_downforce_N,l.open_downforce_N,n)*c,f=yn(l.closed_drag_N,l.open_drag_N,n)*c,m=yn(l.closed_front_N,l.open_front_N,n)*c,g=yn(l.closed_rear_N,l.open_rear_N,n)*c,_=f*(t/3.6)/1e3,p=u/Math.max(.01,h),v=d>1?m/d*100:yn(44.5,51.5,n),y=Rh(i.cornering.sweep,"lat_g",s,["roll_deg","outer_camber_deg","min_inner_load_N"]),x=s>2||y.roll_deg>2.2,T=Rh(i.fea.sweep,"impact_g",r,["max_vm_MPa","max_disp_mm","safety_factor"]),M=i.fea.yield_mpa/Math.max(1,T.max_vm_MPa),E=M<2,R=i.thermal.stops.find($=>$.stop===o)||i.thermal.stops[i.thermal.stops.length-1],P=Math.max(1e3,a*a-6400)/56100,F=30,G=F+(R.T_surface_C-F)*P,U=F+(R.T_core_C-F)*P,O=F+(R.T_fluid_C-F)*(.45+.55*P),k=G>950||O>240;return{aero:{speed_kmh:Math.round(t),drs_pct:Math.round(n*100),downforce_total_N:Math.round(d),downforce_front_N:Math.round(m),downforce_rear_N:Math.round(g),drag_N:Math.round(f),cd:+h.toFixed(3),cl:+u.toFixed(3),ld_ratio:+p.toFixed(2),aero_power_kW:+_.toFixed(1),front_balance_pct:+v.toFixed(1)},cornering:{lat_g:+s.toFixed(2),roll_deg:+y.roll_deg.toFixed(2),outer_camber_deg:+y.outer_camber_deg.toFixed(2),min_inner_load_N:Math.round(y.min_inner_load_N),ssf:i.cornering.ssf,alert:x},fea:{impact_g:+r.toFixed(2),max_vm_MPa:+T.max_vm_MPa.toFixed(1),max_disp_mm:+T.max_disp_mm.toFixed(3),safety_factor:+M.toFixed(2),yield_mpa:i.fea.yield_mpa,alert:E},thermal:{brake_stop:o,brake_entry_kmh:Math.round(a),T_surface_C:+G.toFixed(1),T_core_C:+U.toFixed(1),T_fluid_C:+O.toFixed(1),alert:k}}}var H=i=>document.getElementById(i),Co=new Yr,sn=new Pl({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});sn.localClippingEnabled=!0;sn.toneMapping=Wa;sn.toneMappingExposure=.86;document.body.prepend(sn.domElement);var bn=new $t(26,window.innerWidth/Math.max(1,window.innerHeight),.04,180),ht=new Dl(bn,sn.domElement);ht.enablePan=!0;ht.enableDamping=!0;ht.dampingFactor=.11;ht.rotateSpeed=.72;ht.zoomSpeed=.88;ht.minDistance=1.6;ht.maxDistance=16;ht.minPolarAngle=.08;ht.maxPolarAngle=Math.PI*.485;var Yf=Sf(sn,Co),En=nt(Co,"KESTREL_K1_DIGITAL_TWIN"),Lh=nt(En,"ChassisSprungPivot"),Ri=nt(Lh,"ChassisSprungInner"),Ps=nt(Ri,"CoachworkGroup");Ps.position.y=Ge.body_datum_lift_m;var Hn=hf(),Gl=Af(Hn),Eo=nt(Ps,"Layer_OuterSkin"),Dh=nt(Ps,"Layer_Glazing"),Bl=nt(Ps,"Layer_FrontAero"),zl=nt(Ps,"Layer_RearAero");mf(Eo,Hn);xf(Eo,Hn);_f(Dh,Hn);gf(Bl,Hn);Mf(zl,{...Hn,top:ff,rearX:df});Ef(Eo,Hn);var $f=[];Bl.traverse(i=>{i.isMesh&&!i.name.toLowerCase().includes("splitter")&&!i.name.toLowerCase().includes("strake")&&$f.push(i)});var Yy=Cf(Ri,Hn,Gl),zf=Rf(Ri,Hn,Gl),Fh=Pf(Ri,Gl),$y=If(Ps,Hn,Gl);zl.traverse(i=>{i.isMesh&&(i.name.includes("Pressure and suction")||i.name.includes("Gurney")||i.name.includes("DRS"))&&(i.userData.interactivePart="drs_flap")});var Kf=nt(Ri,"Layer_Wheels"),Zf=new _t;bf(Zf);var Bh={};for(let i of xn){let e=nt(Kf,`WheelKnucklePivot_${i}`),t=Zf.getObjectByName(`Wheel_${i}`);t.position.set(0,0,0),t.traverse(s=>{s.isMesh&&(s.userData.interactivePart=`wheel_${i.toLowerCase()}`)}),e.add(t);let n=t.getObjectByName(`WheelSpin_${i}`);Bh[i]={pivot:e,origWheel:t,spinNode:n}}var Ky=Lf(Ri,En),Nh=Ff(Ps),Zy=Nf(Bh),Uh=Uf(Fh,Ri),Oh=Of(Co,En),jf=kf(Co),Ci=nt(Ri,"IK_Drag_Handles");Ci.visible=!1;var Jf=[];function Qi(i,e,t,n,s,r=[0,0,0]){let o=new tn({color:n,transparent:!0,opacity:.85,side:Pt,depthTest:!1}),a=new Be(new Jn(t*.78,t,32),o);return a.name=i,a.position.set(...s),a.rotation.set(...r),a.renderOrder=19,a.userData.interactivePart=e,a.userData.isIkHandle=!0,Ci.add(a),Jf.push({mesh:a,partKey:e,basePos:[...s]}),a}Qi("IK_Handle_FL","wheel_fl",.2,3718648,[1.46,.368,-1.06]);Qi("IK_Handle_FR","wheel_fr",.2,3718648,[1.46,.368,1.06]);Qi("IK_Handle_RL","wheel_rl",.2,3718648,[-1.46,.368,-1.08]);Qi("IK_Handle_RR","wheel_rr",.2,3718648,[-1.46,.368,1.08]);Qi("IK_Handle_DRS","drs_flap",.14,16347926,[-2.46,1.46,0],[0,Math.PI/2,0]);Qi("IK_Handle_DoorL","door_l",.13,2278750,[.18,.62,-1.04]);Qi("IK_Handle_DoorR","door_r",.13,2278750,[.18,.62,1.04]);Qi("IK_Handle_Decklid","decklid",.13,11032055,[-1.36,1.06,0],[Math.PI/2,0,0]);var ti=null,Qf=null;function Is(){ti&&ti.parent&&(ti.parent.remove(ti),ti.geometry.dispose(),ti.material.dispose()),ti=null,Qf=null,C.selected_part_id=null,H("part-badge").classList.remove("show")}function ep(i){if(Is(),!i||!i.isMesh||!i.geometry)return;Qf=i,C.selected_part_id=i.name||"Engineering Component";let e=new bi(i.geometry,28),t=new Zt({color:3718648,transparent:!0,opacity:.92,depthTest:!1});ti=new pn(e,t),ti.name="__selection_edge_rim__",ti.renderOrder=20,i.add(ti),H("pb-name").textContent=i.name||"Engineering Component",H("pb-mat").textContent=i.material?.name||"Composite / Billet Alloy";let n=i.userData.interactivePart;H("pb-hint").textContent=n?`\u53EF\u4EA4\u4E92\u90E8\u4EF6 (${n}) \xB7 \u5207\u6362\u81F3\u201C\u90E8\u4EF6 IK\u201D\u53EF\u76F4\u63A5\u62D6\u62FD`:"VQA-02 \u7EAF\u8F6E\u5ED3\u9AD8\u4EAE \xB7 \u4FDD\u6301\u539F\u59CB PBR \u6750\u8D28",H("part-badge").classList.add("show"),Bt("user_ui")}function jy(){return{revision:1,updated_by:"init",active_tab:"control",clean_mode:!1,interaction_mode:"orbit",show_telemetry_overlay:!0,overlays:{aero:!1,thermal:!1,fea:!1,skeleton:!1},layers:{glass:!0,aero:!0,powertrain:!0,susp:!0,wheels:!0},paint_index:0,skin_peeled:!1,exploded_ratio:0,section_plane:{axis:"off",pos:0,flip:1},steer_center_deg:0,manual_bump_mm:{FL:0,FR:0,RL:0,RR:0},pitch_deg:0,roll_deg:0,heave_mm:0,lateral_g:0,longitudinal_g:0,drs_pct:0,door_open_deg:0,decklid_open_deg:0,bonnet_open_deg:0,speed_kmh:250,brake_heat_override:0,whole_body_transform:{x:0,y:0,z:0,yaw_deg:0,pitch_deg:0,roll_deg:0},selected_part_id:null,sim:{speed_kmh:250,drs_pct:0,lat_g:0,impact_g:2.5,brake_stop:5,brake_entry_kmh:250},sim_playback:{playing:!1,scenario:"kerb",tRatio:0},assembly:{active:!1,step:10,playing:!1,timer:0,curWeights:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},targetWeights:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1}},mfg_preview:{mode:"off",print_job_id:"body_front_nose",print_layer_ratio:.65,cnc_job_id:"cf_main_chassis",cnc_ratio:.35},bom_filter:{cat:"\u5168\u90E8",q:""},solver_aero:null,solver_fea:null,solver_thermal:null,solver_dynamics:null,solver_status:{aero:"calibrated_fallback",fea:"calibrated_fallback",thermal:"calibrated_fallback",dynamics:"calibrated_fallback"}}}var C=jy(),vn=null,Ut=null,zt=null,tp=Eh(C),Hl={status:"Ready"},Un=null,Sr=null,rn=!0;function Bt(i="api"){C.revision++,C.updated_by=i,rn=!0}var Vf={hero:[.84,.24,7.6,-.05,.54,0,27],front:[Math.PI/2,.16,6.2,0,.56,0,25],side:[0,.1,8.8,-.05,.56,0,24],rear:[-Math.PI/2-.34,.22,6.4,-.45,.68,0,26],top:[0,1.48,9.2,-.08,.55,0,25],suspension:[.46,.22,2.35,1.44,.42,.62,28],wheel:[.34,.14,2.55,1.46,.39,.86,26],chassis:[.72,.56,5.9,-.1,.48,0,27],mfg_print:[.62,.62,5.1,0,.42,0,30],mfg_cnc:[.18,.88,5.6,0,.12,0,30]},zh=27;function Vh(i){zh=i;let e=Math.max(.45,window.innerWidth/Math.max(1,window.innerHeight)),t=e<1?Math.min(1.85,1.18/e):Math.max(1,1.5/e);bn.fov=re(2*Math.atan(Math.tan(i*Math.PI/360)*t)*180/Math.PI,20,62),bn.updateProjectionMatrix()}function Gh(){ht.target.y=re(ht.target.y,.12,2.2),ht.target.x=re(ht.target.x,-3.2,3.2),ht.target.z=re(ht.target.z,-2.5,2.5),bn.position.y<.14&&(bn.position.y=.14)}function ni(i,e=!1){let t=Vf[i]||Vf.hero,[n,s,r,o,a,l,c=26]=t,h=new D(o,Math.max(.12,a),l),u=re(r,ht.minDistance,ht.maxDistance),d=re(Math.PI/2-s,ht.minPolarAngle,ht.maxPolarAngle);if(document.querySelectorAll("[data-cam]").forEach(f=>f.classList.toggle("active",f.dataset.cam===i)),e)Sr=null,ht.target.copy(h),Vh(c),bn.position.setFromSphericalCoords(u,d,n).add(h),Gh(),ht.update(),rn=!0;else{let f=ht.getAzimuthalAngle(),m=Math.atan2(Math.sin(n-f),Math.cos(n-f));Sr={start:performance.now(),dur:600,a0:f,diff:m,pol0:ht.getPolarAngle(),pol1:d,r0:ht.getDistance(),r1:u,t0:ht.target.clone(),t1:h,f0:zh,f1:c},rn=!0}}var Gf=[9177638,1190030,11119537,2302760,10215205],Jy=[.61,.58,.77,.65,.38];function Hh(i){let e=re(Math.round(i),0,Gf.length-1);C.paint_index=e,Hn.paint.color.setHex(Gf[e]),Hn.paint.metalness=Jy[e],document.querySelectorAll(".paint-dot").forEach(t=>t.setAttribute("aria-pressed",String(+t.dataset.paint===e))),rn=!0}var np={x:{min:-2.6,max:2.4,def:.25,label:"X \u7EB5\u5256"},z:{min:-1.2,max:1.2,def:0,label:"Z \u6A2A\u5256"},y:{min:0,max:1.4,def:.72,label:"Y \u6C34\u5E73\u5256"}};function Tr(i="off",e=void 0,t=void 0){let n=["off","x","y","z"].includes(String(i).toLowerCase())?String(i).toLowerCase():"off";if(n!=="off"&&C.mfg_preview.mode!=="off"&&Cn("off"),C.section_plane.axis=n,t!==void 0&&(C.section_plane.flip=t>=0?1:-1),n==="off")C.section_plane.pos=0;else{let s=np[n],r=typeof e=="number"&&Number.isFinite(e)?e:s.def;C.section_plane.pos=+re(r,s.min,s.max).toFixed(3)}return Oh.apply(C.section_plane.axis,C.section_plane.pos,C.section_plane.flip),Qy(),Bt("user_ui"),rn=!0,{...C.section_plane}}function Qy(){let{axis:i,pos:e}=C.section_plane;document.querySelectorAll("[data-clip]").forEach(s=>{let r=s.dataset.clip===i;s.classList.toggle("active",r),s.setAttribute("aria-pressed",String(r))});let t=H("sl-clip-pos"),n=H("val-clip-pos");if(i==="off")t.disabled=!0,n.textContent="\u5173\u95ED";else{let s=np[i];t.disabled=!1,t.min=String(s.min),t.max=String(s.max),t.value=String(e),n.textContent=`${s.label} ${e>=0?"+":""}${e.toFixed(2)} m`}}var ev={control:"\u6A21\u5757 A/B \xB7 \u5B9E\u65F6\u4E09\u7EF4\u64CD\u63A7\u3001\u5256\u5207\u4E0E\u9AA8\u67B6",sim:"\u6A21\u5757 C \xB7 \u591A\u7269\u7406\u573A\u4EA4\u4E92\u4EFF\u771F\u5DE5\u4F5C\u53F0",mfg:"\u6A21\u5757 D \xB7 3D \u88C5\u914D\u3001\u5207\u7247\u4E0E CNC \u5236\u9020\u4E2D\u5FC3"};function Wh(i){H("drawer").classList.toggle("collapsed",!i);let t=H("btn-drawer");t.setAttribute("aria-pressed",String(i)),t.classList.toggle("active",!i),t.textContent=i?"\u6E05\u5C4F/\u6536\u8D77":"\u5C55\u5F00\u9762\u677F"}function ip(i){let e=["control","sim","mfg"].includes(i)?i:"control";C.active_tab=e,document.querySelectorAll("[data-workspace]").forEach(t=>{let n=t.dataset.workspace===e;t.classList.toggle("active",n),t.setAttribute("aria-pressed",String(n))});for(let t of["control","sim","mfg"])H("panel-"+t).classList.toggle("hidden",t!==e);return H("drawer-heading").textContent=ev[e],Wh(!0),e!=="mfg"&&C.mfg_preview.mode!=="off"&&Cn("off"),e==="sim"&&Ro(),Bt("user_ui"),e}function sp(i){return C.clean_mode=!!i,document.body.classList.toggle("clean-mode",C.clean_mode),C.clean_mode&&(Is(),C.mfg_preview.mode!=="off"&&Cn("off")),rn=!0,C.clean_mode}function Ls(i,e){let t=Number(e);if(!Number.isFinite(t))return zt;let n=String(i).toLowerCase();if(n==="speed_kmh"||n==="speed")C.sim.speed_kmh=re(t,120,300),C.speed_kmh=C.sim.speed_kmh;else if(n==="drs"||n==="drs_pct"){let s=t>0&&t<=1?t*100:t;C.sim.drs_pct=re(s,0,100),C.drs_pct=C.sim.drs_pct}else if(n==="lat_g"||n==="cornering_g")if(C.sim.lat_g=re(t,0,2.2),C.lateral_g=C.sim.lat_g,vn){let s=Ph(vn,C.sim);C.roll_deg=re(s.cornering.roll_deg,-Ge.limits.roll_max_deg,Ge.limits.roll_max_deg)}else C.roll_deg=re(C.sim.lat_g*.59,0,Ge.limits.roll_max_deg);else n==="impact_g"?C.sim.impact_g=re(t,1,6.5):n==="brake_stop"||n==="stop"?(C.sim.brake_stop=re(Math.round(t),1,5),C.brake_heat_override=re(C.sim.brake_stop/5,.25,1)):(n==="brake_entry_kmh"||n==="entry_kmh")&&(C.sim.brake_entry_kmh=re(t,180,310),C.brake_heat_override=re((C.sim.brake_entry_kmh-140)/150,.3,1));return Bt("sim_param"),Ot(0),zt}function Wl(i="play",e=void 0){e&&["kerb","thermal","aero"].includes(e)&&(C.sim_playback.scenario=e,H("sim-scenario-sel").value=e);let t=C.sim_playback.scenario;return i==="play"?(C.mfg_preview.mode!=="off"&&Cn("off"),C.sim_playback.playing=!0,t==="thermal"?(C.overlays.thermal=!0,ni("wheel")):t==="aero"?(C.overlays.aero=!0,ni("rear")):(C.overlays.skeleton=!0,ni("suspension"))):i==="pause"?C.sim_playback.playing=!1:i==="reset"&&(C.sim_playback.playing=!1,C.sim_playback.tRatio=0,C.manual_bump_mm={FL:0,FR:0,RL:0,RR:0},C.roll_deg=0,C.lateral_g=0,C.sim.lat_g=0,Ot(0)),rp(),Ro(),rn=!0,{...C.sim_playback}}function rp(){H("btn-sim-play").classList.toggle("active",C.sim_playback.playing),H("btn-sim-play").textContent=C.sim_playback.playing?"\u25CF \u56DE\u653E\u4E2D...":"\u25B6 \u64AD\u653E\u56DE\u653E"}function tv(i){if(!C.sim_playback.playing||!vn)return!1;let e=C.sim_playback.scenario,t=e==="kerb"?.28:e==="thermal"?.12:.16;C.sim_playback.tRatio=(C.sim_playback.tRatio+i*t)%1;let n=C.sim_playback.tRatio;if(e==="kerb"){let s=vn.timeseries.kerb,r=re(Math.floor(n*(s.time_s.length-1)),0,s.time_s.length-1),o=Ge.limits;C.manual_bump_mm.FR=re((s.primary[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),C.manual_bump_mm.RR=re((s.secondary[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),C.manual_bump_mm.FL=re((s.FL_mm?.[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),C.manual_bump_mm.RL=re((s.RL_mm?.[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),C.roll_deg=re(s.roll_deg?.[r]||0,-o.roll_max_deg,o.roll_max_deg),H("spark-readout").textContent=`t=${s.time_s[r].toFixed(2)}s \xB7 FR ${(s.primary[r]||0).toFixed(1)}mm`}else if(e==="thermal"){let s=vn.timeseries.thermal,r=re(Math.floor(n*(s.time_s.length-1)),0,s.time_s.length-1),o=s.primary[r]||35;C.sim.brake_stop=re(Math.ceil(n*5),1,5),C.brake_heat_override=re((o-35)/720,.1,1),C.pitch_deg=n*5%1<.16?-1.6:0,H("spark-readout").textContent=`t=${s.time_s[r].toFixed(1)}s \xB7 ${o.toFixed(0)}\xB0C`}else if(e==="aero"){let s=Math.round(120+n*180),r=n>.55?re((n-.55)/.18*100,0,100):0;C.sim.speed_kmh=s,C.speed_kmh=s,C.sim.drs_pct=Math.round(r),C.drs_pct=C.sim.drs_pct,H("spark-readout").textContent=`${s} km/h \xB7 DRS ${Math.round(r)}%`}return Ro(),!0}function Ro(){let i=H("spark-svg");if(!i||!vn)return;let e=C.sim_playback.scenario,t=[],n=[],s=[],r="";if(e==="kerb"){let g=vn.timeseries.kerb;t=g.time_s,n=g.primary,s=g.secondary,r=`${g.primary_label} / ${g.secondary_label}`}else if(e==="thermal"){let g=vn.timeseries.thermal;t=g.time_s,n=g.primary,s=g.secondary,r=`${g.primary_label} / ${g.secondary_label}`}else{let g=vn.aero.sweep;t=g.map(_=>_.speed_kmh),n=g.map(_=>_.closed_downforce_N),s=g.map(_=>_.open_downforce_N),r="\u4E0B\u538B\u529B (N): DRS \u95ED vs DRS \u5F00"}if(H("spark-title").textContent=r,t.length<2)return;let o=296,a=74,l=6,c=[...n,...s||[]],h=Math.min(0,...c),u=Math.max(1,...c),d=g=>g.map((_,p)=>{let v=l+p/(g.length-1)*(o-l*2),y=a-l-(_-h)/Math.max(1e-6,u-h)*(a-l*2);return`${v.toFixed(1)},${y.toFixed(1)}`}).join(" "),f=l+re(C.sim_playback.tRatio,0,1)*(o-l*2),m=a-l-(0-h)/Math.max(1e-6,u-h)*(a-l*2);i.innerHTML=`
    <line x1="${l}" y1="${m.toFixed(1)}" x2="${o-l}" y2="${m.toFixed(1)}" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3,3"/>
    <polyline fill="none" stroke="#38bdf8" stroke-width="1.8" points="${d(n)}"/>
    ${s&&s.length?`<polyline fill="none" stroke="#f97316" stroke-width="1.4" opacity="0.88" points="${d(s)}"/>`:""}
    <line x1="${f.toFixed(1)}" y1="2" x2="${f.toFixed(1)}" y2="${a-2}" stroke="#fde047" stroke-width="1.2"/>
  `}function nv(){let i=H("g19-modal-body");if(!i||!vn)return;i.innerHTML="";let e=document.createElement("div");e.className="sec-title",e.innerHTML='<span>\u4E00\u3001G19 \u51BB\u7ED3\u57FA\u7EBF\u5DE5\u51B5\u4E0E\u7269\u7406\u53C2\u6570\u8868 (Iteration 1 \u2192 Iteration 2 \u5168\u7A0B\u96F6\u5220\u51CF)</span><span class="solver-tag">G19 LOCKED</span>',i.appendChild(e);let t=document.createElement("table");t.className="audit-table",t.innerHTML="<thead><tr><th>\u5B50\u7CFB\u7EDF</th><th>\u9501\u5B9A\u53C2\u6570</th><th>\u51BB\u7ED3\u6570\u503C</th><th>\u72B6\u6001</th></tr></thead>";let n=document.createElement("tbody");for(let r of vn.g19_locked_parameters||[]){let o=document.createElement("tr"),a=document.createElement("td");a.textContent=r.domain;let l=document.createElement("td");l.textContent=r.parameter;let c=document.createElement("td");c.style.fontFamily="var(--mono)",c.textContent=r.locked_value;let h=document.createElement("td");h.innerHTML=`<span class="solver-tag">${String(r.status||"LOCKED").replace(/</g,"")}</span>`,o.append(a,l,c,h),n.appendChild(o)}t.appendChild(n),i.appendChild(t);let s=document.createElement("div");s.className="sec-title",s.style.marginTop="6px",s.innerHTML='<span>\u4E8C\u3001\u9632\u4F5C\u5F0A\u4E3B\u5F20\u6838\u67E5\u8BB0\u5F55 (\u6B63\u5411\u7ED3\u6784\u5347\u7EA7\uFF0C\u7981\u6B62\u4EE5\u524A\u51CF\u8F7D\u8377\u6362\u53D6\u901A\u8FC7)</span><span class="solver-tag">ZERO LOAD REDUCTION</span>',i.appendChild(s);for(let r of vn.claim_audit_summary||[]){let o=document.createElement("div");o.className="audit-card";let a=document.createElement("div");a.className="audit-card-title";let l=document.createElement("span");l.textContent=r.subsystem;let c=document.createElement("span");c.className="solver-tag",c.textContent=r.anti_cheat,a.append(l,c);let h=document.createElement("div");h.className="audit-line",h.innerHTML="<strong>Iter 1 \u57FA\u7EBF\uFF1A</strong>";let u=document.createElement("span");u.className="audit-fail",u.textContent=r.iter1,h.appendChild(u);let d=document.createElement("div");d.className="audit-line";let f=document.createElement("strong");f.textContent="\u5DE5\u7A0B\u6539\u8FDB\uFF1A",d.append(f,document.createTextNode(r.design_change));let m=document.createElement("div");m.className="audit-line",m.innerHTML="<strong>Iter 2 \u590D\u6838\uFF1A</strong>";let g=document.createElement("span");g.className="audit-pass",g.textContent=r.iter2,m.appendChild(g),o.append(a,h,d,m),i.appendChild(o)}}function Po(i=!0){return i&&nv(),H("g19-modal").classList.toggle("hidden",!i),!!i}function Ji(i){if(!Ut)return null;let e=Ut.assembly_steps.length,t=re(Math.round(i),1,e);C.mfg_preview.mode!=="off"&&Cn("off"),C.assembly.active=t<e,C.assembly.step=t;let n=Ut.assembly_steps[t-1];return C.assembly.targetWeights={...n.layers},C.exploded_ratio=n.explode??0,H("sl-asm-step").value=String(t),H("tag-asm-step").textContent=`\u6B65\u9AA4 ${t} / ${e}`,H("asm-title").textContent=`${t}. ${n.title}`,H("asm-meta").textContent=n.torque_or_clearance||`${n.torque_nm?`\u7D27\u56FA\u529B\u77E9 ${n.torque_nm} N\xB7m \xB7 `:""}${(n.parts||[]).slice(0,2).join(" + ")}`,H("asm-desc").textContent=n.clearance,Bt("assembly_step"),Ot(0),rn=!0,n}function wr(i="play"){return i==="play"?(C.mfg_preview.mode!=="off"&&Cn("off"),C.assembly.step>=10&&Ji(1),C.assembly.playing=!0,C.assembly.timer=0):i==="pause"?C.assembly.playing=!1:i==="reset"&&(C.assembly.playing=!1,C.assembly.timer=0,Ji(10)),H("btn-asm-play").classList.toggle("active",C.assembly.playing),H("btn-asm-play").textContent=C.assembly.playing?"\u23F8 \u6682\u505C\u88C5\u914D":"\u25B6 \u81EA\u52A8\u88C5\u914D",rn=!0,{playing:C.assembly.playing,step:C.assembly.step}}function Cn(i="off",e=void 0,t=void 0){let n=["off","print","cnc"].includes(i)?i:"off";return C.mfg_preview.mode=n,n==="print"?(e&&(C.mfg_preview.print_job_id=e),typeof t=="number"&&Number.isFinite(t)&&(C.mfg_preview.print_layer_ratio=re(t>1?t/100:t,.02,1)),C.assembly.playing=!1,C.sim_playback.playing=!1,ni("mfg_print")):n==="cnc"?(e&&(C.mfg_preview.cnc_job_id=e),typeof t=="number"&&Number.isFinite(t)&&(C.mfg_preview.cnc_ratio=re(t>1?t/100:t,0,1)),C.assembly.playing=!1,C.sim_playback.playing=!1,ni("mfg_cnc")):ni("hero"),En.visible=n==="off",n!=="off"?(Oh.apply("off",0,1),Is()):C.section_plane.axis!=="off"&&Oh.apply(C.section_plane.axis,C.section_plane.pos,C.section_plane.flip),Xl(),Bt("mfg_preview"),Ot(0),rn=!0,{...C.mfg_preview}}function Xl(){let i=C.mfg_preview.mode;document.querySelectorAll("[data-mfg-mode]").forEach(t=>{let n=t.dataset.mfgMode===i;t.classList.toggle("active",n),t.setAttribute("aria-pressed",String(n))}),H("mfg-print-controls").classList.toggle("hidden",i!=="print"),H("mfg-cnc-controls").classList.toggle("hidden",i!=="cnc");let e=H("mfg-banner");if(!Ut||i==="off"){e.classList.remove("show");return}if(e.classList.add("show"),i==="print"){let t=Ut.print_jobs.find(n=>n.id===C.mfg_preview.print_job_id)||Ut.print_jobs[0];if(t){C.mfg_preview.print_job_id=t.id,H("sel-print-job").value=t.id;let n=Math.round(C.mfg_preview.print_layer_ratio*100);H("sl-print-layer").value=String(n);let s=Math.max(1,Math.round(t.layers*C.mfg_preview.print_layer_ratio)),r=(t.z_max_mm*C.mfg_preview.print_layer_ratio).toFixed(1);H("val-print-layer").textContent=`Layer ${s} / ${t.layers} (Z=${r}mm)`,H("pr-mat").textContent=t.material,H("pr-mass").textContent=`${t.filament_g.toFixed(1)} g`,H("pr-time").textContent=t.print_time,H("mfg-banner-title").textContent=`3D \u6253\u5370\u5207\u7247\u5C42\u7EB9\u9884\u89C8 \xB7 ${t.name}`,H("mfg-banner-sub").textContent=`256\xD7256 mm \u6210\u578B\u5E73\u53F0 \xB7 ${t.material} \xB7 ${t.filament_g.toFixed(1)} g \xB7 ${t.print_time}`}}else if(i==="cnc"){let t=Ut.cnc_jobs.find(n=>n.id===C.mfg_preview.cnc_job_id)||Ut.cnc_jobs[0];t&&(C.mfg_preview.cnc_job_id=t.id,H("sel-cnc-job").value=t.id,H("cnc-stock").textContent=`${t.stock_mm[0]}\xD7${t.stock_mm[1]}mm`,H("cnc-time").textContent=`${t.cycle_time_min.toFixed(1)} min`,H("cnc-lines").textContent=t.cutting_length_mm>0?`${(t.cutting_length_mm/1e3).toFixed(1)} m`:`${t.gcode_lines} \u884C`,H("mfg-banner-title").textContent=`3 \u8F74 CNC \u5200\u8DEF\u8F68\u8FF9\u4EFF\u771F \xB7 ${t.name}`,H("mfg-banner-sub").textContent=`${t.tool} \xB7 \u26A0 G17 \u4E25\u7981\u672A\u7ECF\u590D\u6838\u76F4\u63A5\u4E0A\u673A`)}}function iv(){if(!Ut)return;let i=H("sel-print-job");i.innerHTML="";for(let t of Ut.print_jobs){let n=document.createElement("option");n.value=t.id,n.textContent=`${t.name} (${t.material}, ${t.filament_g.toFixed(0)}g)`,i.appendChild(n)}let e=H("sel-cnc-job");e.innerHTML="";for(let t of Ut.cnc_jobs){let n=document.createElement("option");n.value=t.id,n.textContent=`${t.name} (${t.cycle_time_min.toFixed(1)} min)`,e.appendChild(n)}Xh(),sv(),Ji(C.assembly.step),Xl()}function Xh(){if(!Ut)return;let i=H("bom-tbody"),e=C.bom_filter.cat,t=C.bom_filter.q.trim().toLowerCase(),n=Ut.bom.filter(o=>!(e!=="\u5168\u90E8"&&o.cat!==e||t&&!`${o.pn} ${o.name} ${o.mat} ${o.cat}`.toLowerCase().includes(t))),s=n.reduce((o,a)=>o+a.mass_g,0),r=n.reduce((o,a)=>o+a.cost_usd,0);H("bom-summary-badge").textContent=`${n.length} \u9879 \xB7 ${s.toFixed(1)} g \xB7 $${r.toFixed(2)}`,i.innerHTML="";for(let o of n){let a=document.createElement("tr"),l=document.createElement("td"),c=document.createElement("span");c.className="bom-pn",c.textContent=`${o.pn} \xB7 ${o.mat}`,l.append(c,document.createTextNode(o.name));let h=document.createElement("td");h.className="num",h.textContent=String(o.qty);let u=document.createElement("td");u.className="num",u.textContent=`${o.mass_g.toFixed(1)}g`;let d=document.createElement("td");d.className="num",d.textContent=`$${o.cost_usd.toFixed(2)}`,a.append(l,h,u,d),i.appendChild(a)}}function sv(){if(!Ut)return;let i=H("dl-list");i.innerHTML="";for(let e of Ut.downloads){let t=document.createElement("a");t.className="dl-card",t.href=e.file,t.setAttribute("download",e.file.split("/").pop());let n=document.createElement("div"),s=document.createElement("div");s.className="dl-name",s.textContent=e.name;let r=document.createElement("div");r.className="dl-sub",r.textContent=`${e.file.split("/").pop()}${e.size_label?` \xB7 ${e.size_label}`:""}`,n.append(s,r);let o=document.createElement("span");o.className="dl-badge",o.textContent=`\u2193 ${e.badge}`,t.append(n,o),i.appendChild(t)}}function Ot(i=.016){C.sim.speed_kmh=re(C.speed_kmh,0,320),C.sim.drs_pct=re(C.drs_pct,0,100),vn&&(zt=Ph(vn,C.sim));let e=Eh(C);tp=e;let t=C.whole_body_transform;En.position.set(re(t.x,-Ge.limits.whole_xz_max_m,Ge.limits.whole_xz_max_m),re(t.y,Ge.limits.whole_y_min_m,Ge.limits.whole_y_max_m),re(t.z,-Ge.limits.whole_xz_max_m,Ge.limits.whole_xz_max_m)),En.rotation.set(t.roll_deg*It,t.yaw_deg*It,t.pitch_deg*It,"YXZ");let n=e.sprungBody;Lh.position.set(n.pivotX,.368+(C.heave_mm||0)/1e3,0),Lh.rotation.set(n.rollRad,0,n.pitchRad,"ZXY"),Ri.position.set(-n.pivotX,-.368,0);let s=C.assembly.curWeights,r=C.assembly.targetWeights;if(i>0){let v=re(i*6.5,0,1);for(let y of Object.keys(s))s[y]+=(r[y]-s[y])*v}else Object.assign(s,r);let o=re(C.exploded_ratio||0,0,1),a=(1-s.body)*1.15,l=(1-s.canopy)*1.45,c=(1-s.aero)*.85,h=(1-s.powertrain)*.65,u=(1-s.wheels)*.55;Eo.position.set(0,o*1.18+a,0),Dh.position.set(0,o*1.72+l,0),Bl.position.set(o*.85+c,-o*.1,0),zl.position.set(-o*.96-c,o*.36+c*.3,0),zf.group.position.set(-o*.42-h*.4,o*.56+h,0);let d=!!C.skin_peeled,f=C.assembly.active;Eo.visible=!d&&(!f||s.body>.04),Dh.visible=C.layers.glass&&!d&&(!f||s.canopy>.04);for(let v of $f)v.visible=!d&&(!f||s.body>.04);Bl.visible=C.layers.aero&&(!f||s.aero>.04),zl.visible=C.layers.aero&&(!f||s.aero>.04),zf.group.visible=C.layers.powertrain&&(!f||s.powertrain>.04),Fh.group.visible=C.layers.susp&&(!f||s.susp>.04),Kf.visible=C.layers.wheels&&(!f||s.wheels>.04),Yy.steeringWheelPivot.rotation.x=-e.ackermann.steering_wheel_deg*It,Fh.updateSuspension(e);for(let v of xn){let y=ei[v],x=e.corners[v],T=Bh[v];if(T.pivot.position.set(x.hub[0],x.hub[1],x.hub[2]+y.s*(o*.58+u)),T.pivot.rotation.set(y.s*x.camber_deg*It,x.steer_deg*It,0,"YXZ"),C.overlays.aero&&C.speed_kmh>5&&T.spinNode){let M=C.speed_kmh/3.6/Ge.tyre_radius_m;T.spinNode.rotation.z-=y.s*M*i*.14}}if(Ci.visible=C.interaction_mode==="drag_part_ik"&&C.mfg_preview.mode==="off",Ci.visible){for(let v of Jf)if(v.partKey.startsWith("wheel_")){let y=v.partKey.slice(6).toUpperCase(),x=e.corners[y],T=ei[y].s;v.mesh.position.set(x.hub[0],x.hub[1],x.hub[2]+T*(.19+o*.58+u))}}$y.updateArticulated(C,e),Ky.updateAvatar(e,!!C.overlays.skeleton),Nh.update(i,!!C.overlays.aero,C.drs_pct/100,C.speed_kmh);let m=zt?zt.thermal.T_surface_C:e.telemetry.brake_peak_temp_c,g=re((m-90)/720,.25,1);Zy.update(i,!!C.overlays.thermal,m,Math.max(e.telemetry.brake_intensity,g));let _=zt?zt.fea.max_vm_MPa:e.telemetry.wishbone_peak_stress_mpa,p=zt?zt.fea.yield_mpa:503;if(Uh.update(i,!!C.overlays.fea,e,_,p),Ut){let v=C.mfg_preview.mode,y=v==="print"?Ut.print_jobs.find(x=>x.id===C.mfg_preview.print_job_id)||Ut.print_jobs[0]:v==="cnc"?Ut.cnc_jobs.find(x=>x.id===C.mfg_preview.cnc_job_id)||Ut.cnc_jobs[0]:null;jf.update(i,v,y,v==="print"?C.mfg_preview.print_layer_ratio:C.mfg_preview.cnc_ratio,!0)}rv(e)}function rv(i){let e=i.telemetry;if(H("sl-steer").value=String(C.steer_center_deg),H("val-steer").textContent=`${C.steer_center_deg.toFixed(1)}\xB0`,H("sl-drs").value=String(Math.round(C.drs_pct)),H("val-drs").textContent=`${Math.round(C.drs_pct)}%`,H("sl-door").value=String(Math.round(C.door_open_deg)),H("val-door").textContent=`${Math.round(C.door_open_deg)}\xB0`,H("sl-decklid").value=String(Math.round(C.decklid_open_deg)),H("val-decklid").textContent=`${Math.round(C.decklid_open_deg)}\xB0`,H("sl-explode").value=String(Math.round(C.exploded_ratio*100)),H("val-explode").textContent=`${Math.round(C.exploded_ratio*100)}%`,H("tel-fl").textContent=`${e.camber_deg.FL}\xB0\xB7${Math.round(e.travel_mm.FL)}`,H("tel-fr").textContent=`${e.camber_deg.FR}\xB0\xB7${Math.round(e.travel_mm.FR)}`,H("tel-rl").textContent=`${e.camber_deg.RL}\xB0\xB7${Math.round(e.travel_mm.RL)}`,H("tel-rr").textContent=`${e.camber_deg.RR}\xB0\xB7${Math.round(e.travel_mm.RR)}`,H("tel-ack").textContent=`${e.ackermann.inner_deg.toFixed(1)}\xB0 / ${e.ackermann.outer_deg.toFixed(1)}\xB0`,H("tel-att").textContent=`${e.ackermann.rack_mm.toFixed(0)}mm \xB7 ${e.pitch_deg}\xB0 / ${e.roll_deg}\xB0`,H("ov-skeleton").setAttribute("aria-pressed",String(!!C.overlays.skeleton)),H("ov-skeleton-sim").setAttribute("aria-pressed",String(!!C.overlays.skeleton)),H("ov-aero").setAttribute("aria-pressed",String(!!C.overlays.aero)),H("ov-thermal").setAttribute("aria-pressed",String(!!C.overlays.thermal)),H("ov-fea").setAttribute("aria-pressed",String(!!C.overlays.fea)),H("ly-peel").setAttribute("aria-pressed",String(!!C.skin_peeled)),H("ly-glass").setAttribute("aria-pressed",String(!!C.layers.glass)),H("ly-aero").setAttribute("aria-pressed",String(!!C.layers.aero)),H("ly-powertrain").setAttribute("aria-pressed",String(!!C.layers.powertrain)),H("ly-susp").setAttribute("aria-pressed",String(!!C.layers.susp)),H("ly-wheels").setAttribute("aria-pressed",String(!!C.layers.wheels)),document.querySelectorAll("[data-mode]").forEach(n=>{let s=n.dataset.mode===C.interaction_mode;n.classList.toggle("active",s),n.setAttribute("aria-pressed",String(s))}),sn.domElement.className=C.interaction_mode==="drag_part_ik"?"mode-ik":C.interaction_mode==="drag_whole"?"mode-whole":"",zt){let n=zt.aero,s=zt.cornering,r=zt.fea,o=zt.thermal;H("sl-sim-speed").value=String(re(n.speed_kmh,120,300)),H("val-sim-speed").textContent=`${n.speed_kmh} km/h`,H("tag-aero").textContent=`${n.speed_kmh} km/h`,H("sl-sim-drs").value=String(n.drs_pct),H("val-sim-drs").textContent=`${n.drs_pct}%`,H("sim-df").textContent=`${n.downforce_total_N} N (${n.downforce_front_N}/${n.downforce_rear_N})`,H("sim-drag").textContent=`${n.drag_N} N \xB7 ${n.aero_power_kW} kW`,H("sim-coeff").textContent=`${n.cd.toFixed(2)} / ${n.cl.toFixed(2)} / ${n.ld_ratio.toFixed(2)}`,H("sim-bal").textContent=`${n.front_balance_pct}% F \xB7 ${n.drs_pct>=50?"DRS \u5F00":"DRS \u95ED"}`,H("sl-sim-latg").value=String(s.lat_g),H("val-sim-latg").textContent=`${s.lat_g.toFixed(2)} G`,H("sim-roll").textContent=`${s.roll_deg.toFixed(2)}\xB0`,H("sim-roll").className="v "+(s.alert?"bad":""),H("sim-camber").textContent=`${s.outer_camber_deg.toFixed(2)}\xB0`,H("sim-inner").textContent=`${s.min_inner_load_N} N`,H("sim-inner").className="v "+(s.alert?"bad":"ok"),H("alert-corner").classList.toggle("show",s.alert),H("tag-corner-state").textContent=s.alert?"\u8FC7\u8F7D\u544A\u8B66":`SSF ${s.ssf}`,H("tag-corner-state").className="solver-tag"+(s.alert?" alert":""),H("sl-sim-impact").value=String(r.impact_g),H("val-sim-impact").textContent=`${r.impact_g.toFixed(2)} G`,H("sim-vm").textContent=`${r.max_vm_MPa} MPa`,H("sim-vm").className="v "+(r.alert?"bad":"hi"),H("sim-disp").textContent=`${r.max_disp_mm} mm`,H("sim-sf").textContent=`${r.safety_factor.toFixed(2)}`,H("sim-sf").className="v "+(r.alert?"bad":"ok"),H("alert-fea").classList.toggle("show",r.alert),H("tag-fea-state").textContent=r.alert?"SF < 2.0 \u544A\u8B66":`\u57FA\u7EBF 2.5G \xB7 SF ${r.safety_factor.toFixed(2)}`,H("tag-fea-state").className="solver-tag"+(r.alert?" alert":""),H("sl-sim-stop").value=String(o.brake_stop),H("val-sim-stop").textContent=`\u7B2C ${o.brake_stop} \u6B21`,H("sl-sim-entry").value=String(o.brake_entry_kmh),H("val-sim-entry").textContent=`${o.brake_entry_kmh} km/h`,H("sim-tsurf").textContent=`${o.T_surface_C} \xB0C`,H("sim-tsurf").className="v "+(o.alert?"bad":"hot"),H("sim-tcore").textContent=`${o.T_core_C} \xB0C`,H("sim-tfluid").textContent=`${o.T_fluid_C} \xB0C`,H("sim-tfluid").className="v "+(o.T_fluid_C>240?"bad":"ok"),H("alert-thermal").classList.toggle("show",o.alert),H("tag-th-state").textContent=o.alert?"\u70ED\u8870\u9000/\u6CB8\u817E\u544A\u8B66":"\u70ED\u88D5\u5EA6\u6B63\u5E38",H("tag-th-state").className="solver-tag"+(o.alert?" alert":"")}let t=H("colorbar");if(C.mfg_preview.mode!=="off")t.classList.remove("show");else if(C.overlays.thermal){let n=Math.round(zt?zt.thermal.T_surface_C:e.brake_peak_temp_c);t.classList.add("show"),H("cb-label").textContent="CCM \u78B3\u9676\u5236\u52A8\u76D8\u70ED\u529B\u573A",H("cb-unit").textContent="\xB0C",H("cb-grad").className="cb-bar thermal",H("cb-min").textContent="100\xB0C",H("cb-mid").textContent=`${Math.round(n*.55)}\xB0C`,H("cb-max").textContent=`${n}\xB0C`}else if(C.overlays.fea){let n=zt?zt.fea.max_vm_MPa:e.wishbone_peak_stress_mpa,s=zt?zt.fea.safety_factor:e.wishbone_safety_factor;t.classList.add("show"),H("cb-label").textContent="7075-T6 \u524D\u4E0B\u6446\u81C2 Von Mises",H("cb-unit").textContent="MPa",H("cb-grad").className="cb-bar turbo",H("cb-min").textContent="0",H("cb-mid").textContent=`${Math.round(n*.5)}`,H("cb-max").textContent=`${n} (SF ${s})`}else C.overlays.aero?(t.classList.add("show"),H("cb-label").textContent=`\u6C14\u52A8\u8868\u9762\u538B\u529B\u7CFB\u6570 Cp (${e.drs_open?"DRS \u5F00":"DRS \u95ED"})`,H("cb-unit").textContent="Cp",H("cb-grad").className="cb-bar turbo",H("cb-min").textContent="-1.50 (\u5438\u529B)",H("cb-mid").textContent="0.00",H("cb-max").textContent="+1.00 (\u6EDE\u6B62)"):t.classList.remove("show");H("rev-badge").textContent=`rev ${C.revision} \xB7 ${C.updated_by}`,H("nl-json-details")?.open&&(H("json-signal").textContent=JSON.stringify(Hl,null,2))}var Hf=["steer_center_deg","pitch_deg","roll_deg","heave_mm","lateral_g","longitudinal_g","drs_pct","door_open_deg","decklid_open_deg","bonnet_open_deg","speed_kmh","exploded_ratio","brake_heat_override"];function ql(i,e=650,t=!1){if(t||e<=0){Un=null;for(let c of Hf)i[c]!==void 0&&(C[c]=i[c]);if(i.manual_bump_mm)for(let c of xn)i.manual_bump_mm[c]!==void 0&&(C.manual_bump_mm[c]=i.manual_bump_mm[c]);i.whole_body_transform&&Object.assign(C.whole_body_transform,i.whole_body_transform),Ot(0);return}let n={},s={};for(let c of Hf)i[c]!==void 0&&(n[c]=C[c],s[c]=i[c]);let r={...C.manual_bump_mm},o=i.manual_bump_mm?{...C.manual_bump_mm,...i.manual_bump_mm}:null,a={...C.whole_body_transform},l=i.whole_body_transform?{...C.whole_body_transform,...i.whole_body_transform}:null;Un={start:performance.now(),dur:e,from:n,to:s,fromBump:r,toBump:o,fromWhole:a,toWhole:l},rn=!0}function ov(i){if(!Un)return!1;let e=Un,t=re((i-e.start)/e.dur,0,1),n=t*t*t*(10+t*(-15+6*t));for(let s of Object.keys(e.to))C[s]=e.from[s]+(e.to[s]-e.from[s])*n;if(e.toBump)for(let s of xn)C.manual_bump_mm[s]=e.fromBump[s]+(e.toBump[s]-e.fromBump[s])*n;if(e.toWhole)for(let s of Object.keys(e.toWhole))C.whole_body_transform[s]=e.fromWhole[s]+(e.toWhole[s]-e.fromWhole[s])*n;return t>=1&&(Un=null),!0}var ji=new fo,Vl=new we,kh=new ln(new D(0,1,0),0),bt=null;function op(i){let e=sn.domElement.getBoundingClientRect();Vl.x=(i.clientX-e.left)/e.width*2-1,Vl.y=-((i.clientY-e.top)/e.height)*2+1}var kl=new Kn,Ih=new D,Wf=new Kn;function av(i,e="click"){if(C.mfg_preview.mode!=="off")return null;if(op(i),ji.setFromCamera(Vl,bn),e==="whole"){Wf.setFromObject(En);let a=ji.ray.intersectBox(Wf,Ih.clone());return a?{mesh:En,partKey:"whole_body",point:a}:null}if(C.interaction_mode==="drag_part_ik"||e==="ik"){let a=Ci.visible;Ci.visible=!0;let l=ji.intersectObjects(Ci.children,!0);if(Ci.visible=a,l.length>0)return{mesh:l[0].object,partKey:l[0].object.userData.interactivePart,point:l[0].point};let c=null,h=1/0;for(let u of Ci.children){if(!u.userData?.interactivePart)continue;kl.setFromObject(u).expandByScalar(.16);let d=ji.ray.intersectBox(kl,Ih.clone());if(d){let f=d.distanceToSquared(bn.position);f<h&&(h=f,c={mesh:u,partKey:u.userData.interactivePart,point:d})}}if(c)return c;if(e==="ik")return null}let t=null,n=1/0;if(En.traverse(a=>{if(!a.isMesh||!a.visible||a.name==="__selection_edge_rim__"||a.name.startsWith("Overlay_")||a.name.startsWith("Aero_")||a.name.startsWith("IK_Handle_"))return;a.geometry.boundingBox||a.geometry.computeBoundingBox(),kl.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld);let l=ji.ray.intersectBox(kl,Ih);if(l){let c=l.distanceToSquared(bn.position);c<n&&(n=c,t={mesh:a,point:l.clone()})}}),!t)return null;let s=t.mesh,r=s.userData.interactivePart||null,o=s;for(;!r&&o&&o!==En;)o.userData?.interactivePart&&(r=o.userData.interactivePart),o=o.parent;return{mesh:s,partKey:r,point:t.point}}sn.domElement.addEventListener("pointerdown",i=>{if(i.button!==0)return;let e=i.clientX,t=i.clientY;if(C.interaction_mode==="orbit"||C.interaction_mode==="explode"){bt={type:"click_inspect",startX:e,startY:t,moved:!1,hitMesh:null,deferEvent:{clientX:e,clientY:t}};return}let n=av(i,C.interaction_mode==="drag_whole"?"whole":"ik");if(C.interaction_mode==="drag_whole"&&n){Un=null,ht.enabled=!1;let s=new D;kh.setFromNormalAndCoplanarPoint(new D(0,1,0),n.point),ji.ray.intersectPlane(kh,s),bt={type:"whole",startX:e,startY:t,moved:!1,shift:i.shiftKey,alt:i.altKey,startGround:s.clone(),startTransform:{...C.whole_body_transform},hitMesh:n.mesh},sn.domElement.setPointerCapture(i.pointerId);return}if(C.interaction_mode==="drag_part_ik"&&n&&n.partKey){Un=null,ht.enabled=!1,bt={type:"part_ik",partKey:n.partKey,startX:e,startY:t,moved:!1,startSteer:C.steer_center_deg,startBump:{...C.manual_bump_mm},startDrs:C.drs_pct,startDoor:C.door_open_deg,startDecklid:C.decklid_open_deg,startBonnet:C.bonnet_open_deg,hitMesh:n.mesh},sn.domElement.setPointerCapture(i.pointerId);return}bt={type:"click_inspect",startX:e,startY:t,moved:!1,hitMesh:n?.mesh||null}});sn.domElement.addEventListener("pointermove",i=>{if(!bt)return;let e=i.clientX-bt.startX,t=i.clientY-bt.startY;if(Math.hypot(e,t)>4&&(bt.moved=!0),bt.type==="whole"){let n=Ge.limits;if(bt.shift||i.shiftKey)C.whole_body_transform.yaw_deg=bt.startTransform.yaw_deg+e*.32,C.whole_body_transform.pitch_deg=re(bt.startTransform.pitch_deg-t*.08,-12,12);else if(bt.alt||i.altKey)C.whole_body_transform.y=re(bt.startTransform.y-t*.004,n.whole_y_min_m,n.whole_y_max_m);else{op(i),ji.setFromCamera(Vl,bn);let s=new D;if(ji.ray.intersectPlane(kh,s)){let r=s.sub(bt.startGround);C.whole_body_transform.x=re(bt.startTransform.x+r.x,-n.whole_xz_max_m,n.whole_xz_max_m),C.whole_body_transform.z=re(bt.startTransform.z+r.z,-n.whole_xz_max_m,n.whole_xz_max_m)}}Bt("user_drag"),Ot(0);return}if(bt.type==="part_ik"){let n=Ge.limits,s=bt.partKey;if(s.startsWith("wheel_")){let r=s.slice(6).toUpperCase();r[0]==="F"&&Math.abs(e)>Math.abs(t)*1.15?C.steer_center_deg=re(bt.startSteer-e*.12,-n.steer_center_max_deg,n.steer_center_max_deg):C.manual_bump_mm[r]=re(bt.startBump[r]-t*.28,n.bump_manual_min_mm,n.bump_manual_max_mm)}else s==="steering_wheel"?C.steer_center_deg=re(bt.startSteer-e*.14,-n.steer_center_max_deg,n.steer_center_max_deg):s==="drs_flap"?C.drs_pct=re(bt.startDrs-t*.75+e*.45,0,100):s==="door_l"||s==="door_r"?C.door_open_deg=re(bt.startDoor-t*.45+e*.25,0,n.door_max_deg):s==="decklid"?C.decklid_open_deg=re(bt.startDecklid-t*.42,0,n.decklid_max_deg):s==="bonnet"&&(C.bonnet_open_deg=re(bt.startBonnet-t*.35,0,n.bonnet_max_deg));Bt("user_drag"),Ot(0)}});sn.domElement.addEventListener("pointerup",i=>{if(!bt)return;let e=bt;bt=null,ht.enabled=!0,sn.domElement.hasPointerCapture(i.pointerId)&&sn.domElement.releasePointerCapture(i.pointerId),e.moved||(e.hitMesh&&!e.hitMesh.userData?.isIkHandle?ep(e.hitMesh):e.hitMesh||Is())});function Rs(){let i=tp;return{schema_version:"cantus.live_state.v1.1",revision:C.revision,updated_by:C.updated_by,active_tab:C.active_tab,clean_mode:C.clean_mode,interaction_mode:C.interaction_mode,show_avatar_skeleton:!!C.overlays.skeleton,show_telemetry_overlay:!!C.show_telemetry_overlay,overlays:{...C.overlays},section_plane:{...C.section_plane},active_pose_joints:{steer_center_deg:+C.steer_center_deg.toFixed(3),steer_fl_deg:i.ackermann.fl_deg,steer_fr_deg:i.ackermann.fr_deg,rack_mm:i.ackermann.rack_mm,steering_wheel_deg:i.ackermann.steering_wheel_deg,bump_fl_mm:i.corners.FL.bump_mm,bump_fr_mm:i.corners.FR.bump_mm,bump_rl_mm:i.corners.RL.bump_mm,bump_rr_mm:i.corners.RR.bump_mm,manual_bump_mm:{...C.manual_bump_mm},pitch_deg:+C.pitch_deg.toFixed(2),roll_deg:+C.roll_deg.toFixed(2),heave_mm:+C.heave_mm.toFixed(2),drs_pct:Math.round(C.drs_pct),drs_flap_angle_deg:i.drs.flap_angle_deg,door_open_deg:+C.door_open_deg.toFixed(1),decklid_open_deg:+C.decklid_open_deg.toFixed(1),bonnet_open_deg:+C.bonnet_open_deg.toFixed(1)},whole_body_transform:{...C.whole_body_transform},exploded_ratio:+C.exploded_ratio.toFixed(3),skin_peeled:!!C.skin_peeled,selected_part_id:C.selected_part_id,sim_params:{...C.sim},sim_eval:zt,sim_playback:{...C.sim_playback},assembly_step:C.assembly.step,mfg_preview:{...C.mfg_preview},telemetry:i.telemetry,solver_status:{...C.solver_status}}}function ap(i){return["orbit","drag_whole","drag_part_ik","explode"].includes(i)?(C.mfg_preview.mode!=="off"&&Cn("off"),C.interaction_mode=i,i==="explode"&&C.exploded_ratio<.05&&ql({exploded_ratio:.72},650,!1),Bt("user_ui"),Ot(0),!0):!1}function Ar(i,e){return i in C.overlays?(e&&C.mfg_preview.mode!=="off"&&Cn("off"),C.overlays[i]=!!e,i==="thermal"&&e&&C.brake_heat_override<.85&&(C.brake_heat_override=.92),Bt("user_ui"),Ot(0),!0):!1}function lv(i,e={}){let t=Ge.limits;Un=null,C.mfg_preview.mode!=="off"&&Cn("off");let n=String(i||"").toLowerCase();if(n==="whole_body")C.whole_body_transform.x=re(C.whole_body_transform.x+(e.dx||0),-t.whole_xz_max_m,t.whole_xz_max_m),C.whole_body_transform.y=re(C.whole_body_transform.y+(e.dy||0),t.whole_y_min_m,t.whole_y_max_m),C.whole_body_transform.z=re(C.whole_body_transform.z+(e.dz||0),-t.whole_xz_max_m,t.whole_xz_max_m),C.whole_body_transform.yaw_deg+=e.dYawDeg||0,C.whole_body_transform.pitch_deg=re(C.whole_body_transform.pitch_deg+(e.dPitchDeg||0),-12,12),C.whole_body_transform.roll_deg=re(C.whole_body_transform.roll_deg+(e.dRollDeg||0),-12,12);else if(n.startsWith("wheel_")){let s=n.slice(6).toUpperCase();if(xn.includes(s)){if(e.dyMm!==void 0||e.bumpDeltaMm!==void 0){let r=e.dyMm??e.bumpDeltaMm??0;C.manual_bump_mm[s]=re(C.manual_bump_mm[s]+r,t.bump_manual_min_mm,t.bump_manual_max_mm)}if(s[0]==="F"&&(e.steerDeg!==void 0||e.steerDeltaDeg!==void 0)){let r=e.steerDeg??e.steerDeltaDeg??0;C.steer_center_deg=re(C.steer_center_deg+r,-t.steer_center_max_deg,t.steer_center_max_deg)}}}else if(n==="steering_wheel"){let s=e.steerDeg??e.steerDeltaDeg??0;C.steer_center_deg=re(C.steer_center_deg+s,-t.steer_center_max_deg,t.steer_center_max_deg)}else n==="drs_flap"?C.drs_pct=re(C.drs_pct+(e.deltaPct??e.drsPct??0),0,100):n==="door_l"||n==="door_r"||n==="doors"?C.door_open_deg=re(C.door_open_deg+(e.deltaDeg??0),0,t.door_max_deg):n==="decklid"?C.decklid_open_deg=re(C.decklid_open_deg+(e.deltaDeg??0),0,t.decklid_max_deg):n==="bonnet"&&(C.bonnet_open_deg=re(C.bonnet_open_deg+(e.deltaDeg??0),0,t.bonnet_max_deg));return Bt("user_drag"),Ot(0),Rs()}function qh(i={}){let e=!!i.instant;return Is(),C.sim_playback.playing=!1,C.sim_playback.tRatio=0,C.assembly.playing=!1,C.assembly.active=!1,C.assembly.step=10,C.assembly.targetWeights={chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},C.mfg_preview.mode!=="off"&&(C.mfg_preview.mode="off",En.visible=!0,Xl()),Tr("off",0,1),C.interaction_mode="orbit",C.skin_peeled=!1,C.overlays={aero:!1,thermal:!1,fea:!1,skeleton:!1},C.layers={glass:!0,aero:!0,powertrain:!0,susp:!0,wheels:!0},C.sim={speed_kmh:250,drs_pct:0,lat_g:0,impact_g:2.5,brake_stop:5,brake_entry_kmh:250},ql({steer_center_deg:0,manual_bump_mm:{FL:0,FR:0,RL:0,RR:0},pitch_deg:0,roll_deg:0,heave_mm:0,lateral_g:0,longitudinal_g:0,drs_pct:0,door_open_deg:0,decklid_open_deg:0,bonnet_open_deg:0,speed_kmh:250,exploded_ratio:0,brake_heat_override:0,whole_body_transform:{x:0,y:0,z:0,yaw_deg:0,pitch_deg:0,roll_deg:0}},650,e),ni("hero",e),rp(),Bt("user_ui"),H("nl-status").textContent="\u5DF2\u5F52\u96F6\u81F3\u6807\u51C6\u9759\u6001\u8F66\u59FF \xB7 BVH \u96F6\u5E72\u6D89\u9A8C\u8BC1",Rs()}function lp(i,e={}){let t=i;if(i&&i.payload&&!i.targets){if(i.natural_language)t=Ch(i.natural_language,C),t.command_id=i.command_id||t.command_id;else if(i.payload.joint_targets){let o=i.payload.joint_targets;t={schema_version:i.schema_version||"1.0",command_id:i.command_id,intent:"external_joint_targets",targets:{steer_center_deg:re(((o.fl_steer_knuckle_joint||0)+(o.fr_steer_knuckle_joint||0))*.5*(180/Math.PI),-Ge.limits.steer_center_max_deg,Ge.limits.steer_center_max_deg),drs_pct:o.drs_rear_wing_flap_joint!==void 0?re((1-o.drs_rear_wing_flap_joint/.314159)*100,0,100):C.drs_pct,door_open_deg:o.door_left_hinge_joint!==void 0?re(o.door_left_hinge_joint*(180/Math.PI),0,Ge.limits.door_max_deg):C.door_open_deg,decklid_open_deg:o.rear_decklid_hinge_joint!==void 0?re(o.rear_decklid_hinge_joint*(180/Math.PI),0,Ge.limits.decklid_max_deg):C.decklid_open_deg},overlays:{}}}}let n=!!e.instant;if(Hl=t,C.mfg_preview.mode!=="off"&&Cn("off"),t.reset_all)return qh({instant:n}),{ok:!0,command:t,liveState:Rs()};if(t.mode&&(C.interaction_mode=t.mode),t.overlays)for(let[o,a]of Object.entries(t.overlays))o in C.overlays&&(C.overlays[o]=!!a);t.targets?.skin_peeled!==void 0&&(C.skin_peeled=!!t.targets.skin_peeled),t.targets?.section_plane&&Tr(t.targets.section_plane.axis,t.targets.section_plane.pos),t.targets?.lateral_g!==void 0&&(C.sim.lat_g=re(Math.abs(t.targets.lateral_g),0,2.2));let s={...t.targets};delete s.skin_peeled,delete s.section_plane,ql(s,e.durationMs??650,n),t.camera_hint&&!e.keepCamera&&ni(t.camera_hint,n),Bt("nl_command"),Ot(0);let r=t.clamped_notes?.length?` \xB7 \u9650\u4F4D\u94B3\u5236: ${t.clamped_notes.join("; ")}`:"";return H("nl-status").textContent=`\u5DF2\u6267\u884C [${t.intent}]${t.is_relative?" (\u4FDD\u7559\u5DF2\u6709\u624B\u52A8\u59FF\u6001)":""}${r}`,H("json-signal").textContent=JSON.stringify(t,null,2),{ok:t.intent!=="unrecognized_noop",command:t,liveState:Rs()}}function Yh(i,e={}){let t=Ch(i,C);return lp(t,e)}document.querySelectorAll(".paint-dot").forEach(i=>i.addEventListener("click",()=>Hh(+i.dataset.paint)));document.querySelectorAll("[data-mode]").forEach(i=>i.addEventListener("click",()=>ap(i.dataset.mode)));document.querySelectorAll("[data-cam]").forEach(i=>i.addEventListener("click",()=>ni(i.dataset.cam)));document.querySelectorAll("[data-workspace]").forEach(i=>i.addEventListener("click",()=>ip(i.dataset.workspace)));Wh(window.innerWidth>900);H("btn-drawer").addEventListener("click",()=>Wh(H("drawer").classList.contains("collapsed")));document.querySelectorAll("[data-clip]").forEach(i=>{i.addEventListener("click",()=>Tr(i.dataset.clip))});H("sl-clip-pos").addEventListener("input",i=>{C.section_plane.axis!=="off"&&Tr(C.section_plane.axis,+i.target.value)});H("btn-clip-flip").addEventListener("click",()=>{C.section_plane.axis!=="off"&&Tr(C.section_plane.axis,C.section_plane.pos,-C.section_plane.flip)});H("sl-steer").addEventListener("input",i=>{Un=null,C.steer_center_deg=+i.target.value,Bt("user_ui"),Ot(0)});H("sl-drs").addEventListener("input",i=>{Un=null,C.drs_pct=+i.target.value,Bt("user_ui"),Ot(0)});H("sl-door").addEventListener("input",i=>{Un=null,C.door_open_deg=+i.target.value,Bt("user_ui"),Ot(0)});H("sl-decklid").addEventListener("input",i=>{Un=null,C.decklid_open_deg=+i.target.value,Bt("user_ui"),Ot(0)});H("sl-explode").addEventListener("input",i=>{Un=null,C.assembly.active=!1,C.exploded_ratio=+i.target.value/100,Bt("user_ui"),Ot(0)});H("ov-skeleton").addEventListener("click",()=>Ar("skeleton",!C.overlays.skeleton));H("ov-skeleton-sim").addEventListener("click",()=>Ar("skeleton",!C.overlays.skeleton));H("ov-aero").addEventListener("click",()=>Ar("aero",!C.overlays.aero));H("ov-thermal").addEventListener("click",()=>Ar("thermal",!C.overlays.thermal));H("ov-fea").addEventListener("click",()=>Ar("fea",!C.overlays.fea));H("ly-peel").addEventListener("click",()=>{C.skin_peeled=!C.skin_peeled,Bt("user_ui"),Ot(0)});for(let[i,e]of[["ly-glass","glass"],["ly-aero","aero"],["ly-powertrain","powertrain"],["ly-susp","susp"],["ly-wheels","wheels"]])H(i).addEventListener("click",()=>{C.layers[e]=!C.layers[e],Bt("user_ui"),Ot(0)});H("btn-reset-top").addEventListener("click",()=>qh());H("pb-close").addEventListener("click",Is);H("nl-json-details").addEventListener("toggle",()=>{H("nl-json-details").open&&(H("json-signal").textContent=JSON.stringify(Hl,null,2))});H("sl-sim-speed").addEventListener("input",i=>{Ls("speed_kmh",+i.target.value)});H("sl-sim-drs").addEventListener("input",i=>{Ls("drs",+i.target.value)});H("sl-sim-latg").addEventListener("input",i=>{Ls("lat_g",+i.target.value)});H("sl-sim-impact").addEventListener("input",i=>{Ls("impact_g",+i.target.value)});H("sl-sim-stop").addEventListener("input",i=>{Ls("brake_stop",+i.target.value)});H("sl-sim-entry").addEventListener("input",i=>{Ls("brake_entry_kmh",+i.target.value)});H("sim-scenario-sel").addEventListener("change",i=>{C.sim_playback.scenario=i.target.value,C.sim_playback.tRatio=0,Ro()});H("btn-sim-play").addEventListener("click",()=>Wl(C.sim_playback.playing?"pause":"play"));H("btn-sim-pause").addEventListener("click",()=>Wl("pause"));H("btn-sim-reset").addEventListener("click",()=>Wl("reset"));H("btn-g19-modal").addEventListener("click",()=>Po(!0));H("btn-g19-close").addEventListener("click",()=>Po(!1));H("g19-modal").addEventListener("click",i=>{i.target===H("g19-modal")&&Po(!1)});window.addEventListener("keydown",i=>{i.key==="Escape"&&Po(!1)});H("btn-asm-prev").addEventListener("click",()=>{wr("pause"),Ji(C.assembly.step-1)});H("btn-asm-next").addEventListener("click",()=>{wr("pause"),Ji(C.assembly.step+1)});H("btn-asm-play").addEventListener("click",()=>wr(C.assembly.playing?"pause":"play"));H("sl-asm-step").addEventListener("input",i=>{wr("pause"),Ji(+i.target.value)});document.querySelectorAll("[data-mfg-mode]").forEach(i=>{i.addEventListener("click",()=>Cn(i.dataset.mfgMode))});H("sel-print-job").addEventListener("change",i=>Cn("print",i.target.value,C.mfg_preview.print_layer_ratio));H("sl-print-layer").addEventListener("input",i=>{C.mfg_preview.print_layer_ratio=re(+i.target.value/100,.02,1),Xl(),rn=!0});H("sel-cnc-job").addEventListener("change",i=>Cn("cnc",i.target.value));document.querySelectorAll("[data-bom-cat]").forEach(i=>{i.addEventListener("click",()=>{C.bom_filter.cat=i.dataset.bomCat,document.querySelectorAll("[data-bom-cat]").forEach(e=>e.classList.toggle("active",e===i)),Xh()})});H("bom-search").addEventListener("input",i=>{C.bom_filter.q=i.target.value,Xh()});H("nl-form").addEventListener("submit",i=>{i.preventDefault();let e=H("nl-input").value.trim();e&&Yh(e)});document.querySelectorAll(".nl-chip").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.nl;H("nl-input").value=e,Yh(e)})});Bf().then(({sim:i,mfg:e})=>{vn=i,Ut=e,i.source==="sim_bundle_live"&&(C.solver_status={aero:"live_solver",fea:"live_solver",thermal:"live_solver",dynamics:"live_solver"},C.solver_aero={cd_closed:i.aero.cd_closed,cd_open:i.aero.cd_open,cl_closed:i.aero.cl_closed,cl_open:i.aero.cl_open,front_balance_closed:i.aero.front_balance_closed/100,front_balance_open:i.aero.front_balance_open/100},H("tag-sim-src").textContent="LIVE SOLVER DATA",H("tag-sim-src").className="solver-tag"),(i.aero.surface_points||i.aero.streamlines_closed)&&Nh.applySolverData({surface_points:i.aero.surface_points,streamlines_closed:i.aero.streamlines_closed,streamlines_open:i.aero.streamlines_open}),i.fea.points&&Uh.applySolverData({peak_von_mises_mpa:i.fea.baseline_vm_mpa_at_2p5g,points:i.fea.points}),e.source==="mfg_bundle_live"&&(H("tag-mfg-src").textContent="LIVE G-CODE / CNC",H("tag-mfg-src").className="solver-tag"),jf.resetCache(),iv(),Ro(),Ot(0),i.source!=="sim_bundle_live"&&Df("../sim/results").then(t=>{t.aero&&(C.solver_aero=t.aero,Nh.applySolverData(t.aero)),t.fea&&(C.solver_fea=t.fea,Uh.applySolverData(t.fea)),t.thermal&&(C.solver_thermal=t.thermal),t.dynamics&&(C.solver_dynamics=t.dynamics),Ot(0)})});function cp(){bn.aspect=window.innerWidth/Math.max(1,window.innerHeight),Vh(zh),sn.setPixelRatio(Math.min(2,window.devicePixelRatio||1,2400/Math.max(1,window.innerWidth))),sn.setSize(window.innerWidth,window.innerHeight),rn=!0}window.addEventListener("resize",cp);ht.addEventListener("change",()=>{Gh(),rn=!0});ht.addEventListener("start",()=>{Sr=null});var Xf=performance.now();function hp(i){let e=Math.min(.05,Math.max(.001,(i-Xf)/1e3));Xf=i;let t=!1;ov(i)&&(t=!0),tv(e)&&(t=!0),C.assembly.playing&&Ut&&(C.assembly.timer+=e,C.assembly.timer>=2.2&&(C.assembly.timer=0,C.assembly.step<Ut.assembly_steps.length?Ji(C.assembly.step+1):wr("pause")),t=!0);let n=!1;for(let r of Object.keys(C.assembly.curWeights))if(Math.abs(C.assembly.curWeights[r]-C.assembly.targetWeights[r])>.002){n=!0;break}if(n&&(t=!0),Sr){let r=Sr,o=re((i-r.start)/r.dur,0,1),a=o*o*(3-2*o);ht.target.lerpVectors(r.t0,r.t1,a),Vh(r.f0+(r.f1-r.f0)*a);let l=r.r0+(r.r1-r.r0)*a,c=r.pol0+(r.pol1-r.pol0)*a,h=r.a0+r.diff*a;bn.position.setFromSphericalCoords(l,c,h).add(ht.target),o>=1&&(Sr=null),t=!0}let s=!!(C.overlays.aero||C.overlays.thermal||C.overlays.fea||C.mfg_preview.mode!=="off");(t||s)&&(Ot(e),rn=!0),ht.update(),Gh(),rn&&(Yf(bn,!0),rn=!1),requestAnimationFrame(hp)}var qf=new URLSearchParams(window.location.search);(qf.get("clean")==="1"||qf.get("clean")==="true")&&sp(!0);cp();Hh(0);ni("hero",!0);Ot(0);Yf(bn,!0);requestAnimationFrame(hp);window.CANTUS_ENG={execNaturalLanguage:Yh,applyControlSignal:lp,getLiveState:Rs,setMode:ap,setOverlay:Ar,dragMechanism:lv,setCameraPreset:ni,setSkinPeeled:i=>(C.skin_peeled=!!i,Bt("api"),Ot(0),Rs()),setExploded:(i,e=!0)=>(C.assembly.active=!1,ql({exploded_ratio:re(i,0,1)},650,e),Bt("api"),Rs()),setPaint:Hh,selectPart:i=>{let e=En.getObjectByName(i);return e&&e.isMesh?(ep(e),!0):!1},clearSelection:Is,reset:qh,getLastControlSignal:()=>Hl,getSceneStats:()=>{let i=0,e=0;return En.traverse(t=>{if(!t.isMesh||!t.geometry)return;i++;let n=t.geometry;e+=(n.index?n.index.count:n.attributes.position.count)/3}),{meshes:i,triangles:Math.round(e),three_revision:"180",solver_status:{...C.solver_status}}},setActiveTab:ip,setSectionPlane:Tr,setSimParam:Ls,simPlayback:Wl,setAssemblyStep:Ji,assemblyPlayback:wr,setMfgPreview:Cn,setCleanMode:sp,openG19AuditModal:Po,_debug:{scene:Co,camera:bn,controls:ht,carRoot:En,state:C}};})();
