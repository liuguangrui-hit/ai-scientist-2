(()=>{var Nn=["./assets/0.webp?v=6787e637fa4d","./assets/1.webp?v=e2da13075348","./assets/2.webp?v=1f281277c6f6","./assets/3.webp?v=ff1b3c8462a9"];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wl=0,_c=1,Kl=2;var yc=1,Ta=2,Mi=3,Li=0,Bn=1,hn=2,Si=0,Ss=1,vc=2,bc=3,Mc=4,ql=5,is=100,Zl=101,Jl=102,jl=103,$l=104,Ql=200,eh=201,th=202,nh=203,ea=204,ta=205,ih=206,sh=207,rh=208,oh=209,ah=210,fh=211,ch=212,lh=213,hh=214,wa=0,Ea=1,Ia=2,As=3,Ra=4,Ba=5,Pa=6,Da=7,Sc=0,uh=1,dh=2,Gi=0,ph=1,mh=2,gh=3,Fa=4,xh=5,_h=6,yh=7;var Ac=300,Rs=301,Bs=302,La=303,Na=304,Ps=306,yi=1e3,_i=1001,na=1002,Hn=1003,vh=1004;var ho=1005;var rn=1006,Ha=1007;var Gn=1008;var pi=1009,Cc=1010,Tc=1011,dr=1012,Ua=1013,hs=1014,Ai=1015,zi=1016,Oa=1017,Ga=1018,pr=1020,wc=35902,Ec=35899,Ic=1021,Rc=1022,mn=1023,tr=1026,mr=1027,uo=1028,za=1029,ka=1030,Xa=1031;var Va=1033,po=33776,mo=33777,go=33778,xo=33779,Ya=35840,Wa=35841,Ka=35842,qa=35843,Za=36196,Ja=37492,ja=37496,$a=37808,Qa=37809,ef=37810,tf=37811,nf=37812,sf=37813,rf=37814,of=37815,af=37816,ff=37817,cf=37818,lf=37819,hf=37820,uf=37821,df=36492,pf=36494,mf=36495,gf=36283,xf=36284,_f=36285,yf=36286;var Gr=2300,ia=2301,Qo=2302,oc=2400,ac=2401,fc=2402;var bh=3200,Mh=3201;var Bc=0,Sh=1,ki="",Xn="srgb",Cs="srgb-linear",zr="linear",Ot="srgb";var Ms=7680;var cc=519,Ah=512,Ch=513,Th=514,Pc=515,wh=516,Eh=517,Ih=518,Rh=519,lc=35044;var Dc="300 es",li=2e3,kr=2001;function Fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){let i=Xr("canvas");return i.style.display="block",i}var vl={},nr=null;function Lc(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function Mt(...i){let e="THREE."+i.shift();nr?nr("warn",e,...i):console.warn(e,...i)}function Rt(...i){let e="THREE."+i.shift();nr?nr("error",e,...i):console.error(e,...i)}function ir(...i){let e=i.join(" ");e in vl||(vl[e]=!0,Mt(...i))}function Ph(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=1234567,Nr=Math.PI/180,sr=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Nc(i,e){return(i%e+e)%e}function Hu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uu(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Ou(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Gu(i,e=1){return e-Math.abs(Nc(i,e*2)-e)}function zu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ku(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vu(i,e){return i+Math.random()*(e-i)}function Yu(i){return i*(.5-Math.random())}function Wu(i){i!==void 0&&(bl=i);let e=bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ku(i){return i*Nr}function qu(i){return i*sr}function Zu(i){return(i&i-1)===0&&i!==0}function Ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $u(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),c=r((e+n)/2),l=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*l,f*h,f*d,a*c);break;case"YZY":i.set(f*d,a*l,f*h,a*c);break;case"ZXZ":i.set(f*h,f*d,a*l,a*c);break;case"XZX":i.set(a*l,f*g,f*u,a*c);break;case"YXY":i.set(f*u,a*l,f*g,a*c);break;case"ZYZ":i.set(f*g,f*u,a*l,a*c);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xi={DEG2RAD:Nr,RAD2DEG:sr,generateUUID:Ds,clamp:Bt,euclideanModulo:Nc,mapLinear:Hu,inverseLerp:Uu,lerp:Hr,damp:Ou,pingpong:Gu,smoothstep:zu,smootherstep:ku,randInt:Xu,randFloat:Vu,randFloatSpread:Yu,seededRandom:Wu,degToRad:Ku,radToDeg:qu,isPowerOfTwo:Zu,ceilPowerOfTwo:Ju,floorPowerOfTwo:ju,setQuaternionFromProperEuler:$u,normalize:En,denormalize:Qs},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a<=0){e[t+0]=f,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(a>=1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(h!==x||f!==d||c!==u||l!==g){let m=f*d+c*u+l*g+h*x;m<0&&(d=-d,u=-u,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let S=Math.acos(m),M=Math.sin(S);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M,f=f*p+d*a,c=c*p+u*a,l=l*p+g*a,h=h*p+x*a}else{f=f*p+d*a,c=c*p+u*a,l=l*p+g*a,h=h*p+x*a;let S=1/Math.sqrt(f*f+c*c+l*l+h*h);f*=S,c*=S,l*=S,h*=S}}e[t]=f,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],f=n[s+1],c=n[s+2],l=n[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+l*h+f*u-c*d,e[t+1]=f*g+l*d+c*h-a*u,e[t+2]=c*g+l*u+a*d-f*h,e[t+3]=l*g-a*h-f*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,c=a(n/2),l=a(s/2),h=a(r/2),d=f(n/2),u=f(s/2),g=f(r/2);switch(o){case"XYZ":this._x=d*l*h+c*u*g,this._y=c*u*h-d*l*g,this._z=c*l*g+d*u*h,this._w=c*l*h-d*u*g;break;case"YXZ":this._x=d*l*h+c*u*g,this._y=c*u*h-d*l*g,this._z=c*l*g-d*u*h,this._w=c*l*h+d*u*g;break;case"ZXY":this._x=d*l*h-c*u*g,this._y=c*u*h+d*l*g,this._z=c*l*g+d*u*h,this._w=c*l*h-d*u*g;break;case"ZYX":this._x=d*l*h-c*u*g,this._y=c*u*h+d*l*g,this._z=c*l*g-d*u*h,this._w=c*l*h+d*u*g;break;case"YZX":this._x=d*l*h+c*u*g,this._y=c*u*h+d*l*g,this._z=c*l*g-d*u*h,this._w=c*l*h-d*u*g;break;case"XZY":this._x=d*l*h-c*u*g,this._y=c*u*h-d*l*g,this._z=c*l*g+d*u*h,this._w=c*l*h+d*u*g;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],c=t[2],l=t[6],h=t[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-f)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-f)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(f+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(f+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*f,this._y=s*l+o*f+r*a-n*c,this._z=r*l+o*c+n*f-s*a,this._w=o*l-n*a-s*f-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let f=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);f=Math.sin(f*c)/l,t=Math.sin(t*c)/l,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+o*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+f*c+o*h-a*l,this.y=n+f*l+a*c-r*h,this.z=s+f*h+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lf.copy(this).projectOnVector(e),this.sub(Lf)}reflect(e){return this.sub(Lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lf=new k,Ml=new hi,Tt=class i{constructor(e,t,n,s,r,o,a,f,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,c)}set(e,t,n,s,r,o,a,f,c){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=f,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],c=n[1],l=n[4],h=n[7],d=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],M=s[4],C=s[7],I=s[2],E=s[5],P=s[8];return r[0]=o*x+a*S+f*I,r[3]=o*m+a*M+f*E,r[6]=o*p+a*C+f*P,r[1]=c*x+l*S+h*I,r[4]=c*m+l*M+h*E,r[7]=c*p+l*C+h*P,r[2]=d*x+u*S+g*I,r[5]=d*m+u*M+g*E,r[8]=d*p+u*C+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*f+s*r*c-s*o*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8],h=l*o-a*c,d=a*f-l*r,u=c*r-o*f,g=t*h+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-l*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(l*t-s*f)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*f-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let f=Math.cos(r),c=Math.sin(r);return this.set(n*f,n*c,-n*(f*o+c*a)+o+e,-s*c,s*f,-s*(-c*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nf=new Tt,Sl=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Sl,fromXYZ:Al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Sl,fromXYZ:Al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Nt=Qu();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Xr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hf(s[o].image)):r.push(Hf(s[o]))}else r=Hf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}var td=0,Uf=new k,Un=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=rn,o=Gn,a=mn,f=pi,c=i.DEFAULT_ANISOTROPY,l=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ds(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=f,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ac;Un.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,f=e.elements,c=f[0],l=f[4],h=f[8],d=f[1],u=f[5],g=f[9],x=f[2],m=f[6],p=f[10];if(Math.abs(l-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,C=(u+1)/2,I=(p+1)/2,E=(l+d)/4,P=(h+x)/4,H=(g+m)/4;return M>C&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=P/n):C>I?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=E/s,r=H/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=H/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-l)*(d-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(d-l)/S,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Do.subVectors(this.max,Br),ks.subVectors(e.a,Br),Xs.subVectors(e.b,Br),Vs.subVectors(e.c,Br),Ji.subVectors(Xs,ks),ji.subVectors(Vs,Xs),_s.subVectors(ks,Vs);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!Of(t,ks,Xs,Vs,Do)||(t=[1,0,0,0,1,0,0,0,1],!Of(t,ks,Xs,Vs,Do))?!1:(Fo.crossVectors(Ji,ji),t=[Fo.x,Fo.y,Fo.z],Of(t,ks,Xs,Vs,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,Po=new $n,ks=new k,Xs=new k,Vs=new k,Ji=new k,ji=new k,_s=new k,Br=new k,Do=new k,Fo=new k,ys=new k;function Of(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),f=e.dot(ys),c=t.dot(ys),l=n.dot(ys);if(Math.max(-Math.max(f,c,l),Math.min(f,c,l))>a)return!1}return!0}var nd=new $n,Pr=new k,Gf=new k,or=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Gf)),this.expandByPoint(Pr.copy(e.center).sub(Gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new k,zf=new k,Lo=new k,$i=new k,kf=new k,No=new k,Xf=new k,Yr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zf.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(zf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=$i.dot(this.direction),f=-$i.dot(Lo),c=$i.lengthSq(),l=Math.abs(1-o*o),h,d,u,g;if(l>0)if(h=o*f-a,d=o*a-f,g=r*l,h>=0)if(d>=-g)if(d<=g){let x=1/l;h*=x,d*=x,u=h*(h+o*d+2*a)+d*(o*h+d+2*f)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*f)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*f)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-f),r),u=-h*h+d*(d+2*f)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-f),r),u=d*(d+2*f)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-f),r),u=-h*h+d*(d+2*f)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*f)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zf).addScaledVector(Lo,d),u}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,f=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,f=(e.min.z-d.z)*h),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){kf.subVectors(t,e),No.subVectors(n,e),Xf.crossVectors(kf,No);let o=this.direction.dot(Xf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let f=a*this.direction.dot(No.crossVectors($i,No));if(f<0)return null;let c=a*this.direction.dot(kf.cross($i));if(c<0||f+c>o)return null;let l=-a*$i.dot(Xf);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class i{constructor(e,t,n,s,r,o,a,f,c,l,h,d,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,c,l,h,d,u,g,x,m)}set(e,t,n,s,r,o,a,f,c,l,h,d,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=f,p[2]=c,p[6]=l,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),c=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*l,u=o*h,g=a*l,x=a*h;t[0]=f*l,t[4]=-f*h,t[8]=c,t[1]=u+g*c,t[5]=d-x*c,t[9]=-a*f,t[2]=x-d*c,t[6]=g+u*c,t[10]=o*f}else if(e.order==="YXZ"){let d=f*l,u=f*h,g=c*l,x=c*h;t[0]=d+x*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=u*a-g,t[6]=x+d*a,t[10]=o*f}else if(e.order==="ZXY"){let d=f*l,u=f*h,g=c*l,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*l,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){let d=o*l,u=o*h,g=a*l,x=a*h;t[0]=f*l,t[4]=g*c-u,t[8]=d*c+x,t[1]=f*h,t[5]=x*c+d,t[9]=u*c-g,t[2]=-c,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){let d=o*f,u=o*c,g=a*f,x=a*c;t[0]=f*l,t[4]=x-d*h,t[8]=g*h+u,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*f,u=o*c,g=a*f,x=a*c;t[0]=f*l,t[4]=-h,t[8]=c*l,t[1]=d*h+x,t[5]=o*l,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*l,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(id,e,sd)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Qi.crossVectors(n,zn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Qi.crossVectors(n,zn)),Qi.normalize(),Ho.crossVectors(zn,Qi),s[0]=Qi.x,s[4]=Ho.x,s[8]=zn.x,s[1]=Qi.y,s[5]=Ho.y,s[9]=zn.y,s[2]=Qi.z,s[6]=Ho.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],c=n[12],l=n[1],h=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],M=n[7],C=n[11],I=n[15],E=s[0],P=s[4],H=s[8],w=s[12],v=s[1],F=s[5],j=s[9],V=s[13],ce=s[2],ue=s[6],oe=s[10],De=s[14],ge=s[3],Oe=s[7],Xe=s[11],ot=s[15];return r[0]=o*E+a*v+f*ce+c*ge,r[4]=o*P+a*F+f*ue+c*Oe,r[8]=o*H+a*j+f*oe+c*Xe,r[12]=o*w+a*V+f*De+c*ot,r[1]=l*E+h*v+d*ce+u*ge,r[5]=l*P+h*F+d*ue+u*Oe,r[9]=l*H+h*j+d*oe+u*Xe,r[13]=l*w+h*V+d*De+u*ot,r[2]=g*E+x*v+m*ce+p*ge,r[6]=g*P+x*F+m*ue+p*Oe,r[10]=g*H+x*j+m*oe+p*Xe,r[14]=g*w+x*V+m*De+p*ot,r[3]=S*E+M*v+C*ce+I*ge,r[7]=S*P+M*F+C*ue+I*Oe,r[11]=S*H+M*j+C*oe+I*Xe,r[15]=S*w+M*V+C*De+I*ot,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],c=e[13],l=e[2],h=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*f*h-s*c*h-r*a*d+n*c*d+s*a*u-n*f*u)+x*(+t*f*u-t*c*d+r*o*d-s*o*u+s*c*l-r*f*l)+m*(+t*c*h-t*a*u-r*o*h+n*o*u+r*a*l-n*c*l)+p*(-s*a*l-t*f*h+t*a*d+s*o*h-n*o*d+n*f*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8],h=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=h*m*c-x*d*c+x*f*u-a*m*u-h*f*p+a*d*p,M=g*d*c-l*m*c-g*f*u+o*m*u+l*f*p-o*d*p,C=l*x*c-g*h*c+g*a*u-o*x*u-l*a*p+o*h*p,I=g*h*f-l*x*f-g*a*d+o*x*d+l*a*m-o*h*m,E=t*S+n*M+s*C+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=S*P,e[1]=(x*d*r-h*m*r-x*s*u+n*m*u+h*s*p-n*d*p)*P,e[2]=(a*m*r-x*f*r+x*s*c-n*m*c-a*s*p+n*f*p)*P,e[3]=(h*f*r-a*d*r-h*s*c+n*d*c+a*s*u-n*f*u)*P,e[4]=M*P,e[5]=(l*m*r-g*d*r+g*s*u-t*m*u-l*s*p+t*d*p)*P,e[6]=(g*f*r-o*m*r-g*s*c+t*m*c+o*s*p-t*f*p)*P,e[7]=(o*d*r-l*f*r+l*s*c-t*d*c-o*s*u+t*f*u)*P,e[8]=C*P,e[9]=(g*h*r-l*x*r-g*n*u+t*x*u+l*n*p-t*h*p)*P,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*P,e[11]=(l*a*r-o*h*r-l*n*c+t*h*c+o*n*u-t*a*u)*P,e[12]=I*P,e[13]=(l*x*s-g*h*s+g*n*d-t*x*d-l*n*m+t*h*m)*P,e[14]=(g*a*s-o*x*s-g*n*f+t*x*f+o*n*m-t*a*m)*P,e[15]=(o*h*s-l*a*s+l*n*f-t*h*f-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*f,c*f+s*a,0,c*a+s*f,l*a+n,l*f-s*o,0,c*f-s*a,l*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,c=r+r,l=o+o,h=a+a,d=r*c,u=r*l,g=r*h,x=o*l,m=o*h,p=a*h,S=f*c,M=f*l,C=f*h,I=n.x,E=n.y,P=n.z;return s[0]=(1-(x+p))*I,s[1]=(u+C)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(u-C)*E,s[5]=(1-(d+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+M)*P,s[9]=(m-S)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let c=1/r,l=1/o,h=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=li,f=!1){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,x;if(f)g=r/(o-r),x=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li,f=!1){let c=this.elements,l=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,x;if(f)g=1/(o-r),x=o/(o-r);else if(a===li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new k,fi=new en,id=new k(0,0,0),sd=new k(1,1,1),Qi=new k,Ho=new k,zn=new k,Cl=new en,Tl=new hi,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],c=s[5],l=s[9],h=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,wl=new k,Ws=new hi,Bi=new en,Uo=new k,Dr=new k,od=new k,ad=new hi,El=new k(1,0,0),Il=new k(0,1,0),Rl=new k(0,0,1),Bl={type:"added"},fd={type:"removed"},Ks={type:"childadded",child:null},Vf={type:"childremoved",child:null},An=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ui,n=new hi,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Tt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Dr,Uo,this.up):Bi.lookAt(Uo,Dr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),Vf.child=e,this.dispatchEvent(Vf),Vf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let f=a.shapes;if(Array.isArray(f))for(let c=0,l=f.length;c<l;c++){let h=f[c];r(e.shapes,h)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let f=0,c=this.material.length;f<c;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){let a=o(e.geometries),f=o(e.materials),c=o(e.textures),l=o(e.images),h=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let f=[];for(let c in a){let l=a[c];delete l.metadata,f.push(l)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};An.DEFAULT_UP=new k(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new k,Pi=new k,Yf=new k,Di=new k,qs=new k,Zs=new k,Pl=new k,Wf=new k,Kf=new k,qf=new k,Zf=new Kt,Jf=new Kt,jf=new Kt,ns=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Pi.subVectors(n,t),Yf.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Pi),f=ci.dot(Yf),c=Pi.dot(Pi),l=Pi.dot(Yf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*f-a*l)*d,g=(o*l-a*f)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,Di)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,Di.x),f.addScaledVector(o,Di.y),f.addScaledVector(a,Di.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zf.setScalar(0),Jf.setScalar(0),jf.setScalar(0),Zf.fromBufferAttribute(e,t),Jf.fromBufferAttribute(e,n),jf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zf,r.x),o.addScaledVector(Jf,r.y),o.addScaledVector(jf,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Pi.subVectors(e,t),ci.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ci.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Zs.subVectors(r,n),Wf.subVectors(e,n);let f=qs.dot(Wf),c=Zs.dot(Wf);if(f<=0&&c<=0)return t.copy(n);Kf.subVectors(e,s);let l=qs.dot(Kf),h=Zs.dot(Kf);if(l>=0&&h<=l)return t.copy(s);let d=f*h-l*c;if(d<=0&&f>=0&&l<=0)return o=f/(f-l),t.copy(n).addScaledVector(qs,o);qf.subVectors(e,r);let u=qs.dot(qf),g=Zs.dot(qf);if(g>=0&&u<=g)return t.copy(r);let x=u*c-f*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Zs,a);let m=l*g-u*h;if(m<=0&&h-l>=0&&u-g>=0)return Pl.subVectors(r,s),a=(h-l)/(h-l+(u-g)),t.copy(s).addScaledVector(Pl,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(qs,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function $f(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Nt.workingColorSpace){if(e=Nc(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$f(o,r,e+1/3),this.g=$f(o,r,e),this.b=$f(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Nt.workingToColorSpace(Mn.copy(this),e),Math.round(Bt(Mn.r*255,0,255))*65536+Math.round(Bt(Mn.g*255,0,255))*256+Math.round(Bt(Mn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),f,c,l=(a+o)/2;if(a===o)f=0,c=0;else{let h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:f=(s-r)/h+(s<r?6:0);break;case s:f=(r-n)/h+2;break;case r:f=(n-s)/h+4;break}f/=6}return e.h=f,e.s=c,e.l=l,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Xn){Nt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Oo);let n=Hr(es.h,Oo.h,t),s=Hr(es.s,Oo.s,t),r=Hr(es.l,Oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ft;Ft.NAMES=Dh;var cd=0,ss=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Ss,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let f=r[a];delete f.metadata,o.push(f)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new k,Go=new Ye,ld=0,gn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Wr=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Kr=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=0,Jn=new en,Qf=new An,Js=new k,kn=new $n,Fr=new $n,pn=new k,Gt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Kr:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Qf.lookAt(e),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(kn.min,Fr.min),kn.expandByPoint(pn),pn.addVectors(kn.max,Fr.max),kn.expandByPoint(pn)):(kn.expandByPoint(Fr.min),kn.expandByPoint(Fr.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],f=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)pn.fromBufferAttribute(a,c),f&&(Js.fromBufferAttribute(e,c),pn.add(Js)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],f=[];for(let H=0;H<n.count;H++)a[H]=new k,f[H]=new k;let c=new k,l=new k,h=new k,d=new Ye,u=new Ye,g=new Ye,x=new k,m=new k;function p(H,w,v){c.fromBufferAttribute(n,H),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,H),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),l.sub(c),h.sub(c),u.sub(d),g.sub(d);let F=1/(u.x*g.y-g.x*u.y);isFinite(F)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(F),m.copy(h).multiplyScalar(u.x).addScaledVector(l,-g.x).multiplyScalar(F),a[H].add(x),a[w].add(x),a[v].add(x),f[H].add(m),f[w].add(m),f[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let H=0,w=S.length;H<w;++H){let v=S[H],F=v.start,j=v.count;for(let V=F,ce=F+j;V<ce;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new k,C=new k,I=new k,E=new k;function P(H){I.fromBufferAttribute(s,H),E.copy(I);let w=a[H];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),C.crossVectors(E,w);let F=C.dot(f[H])<0?-1:1;o.setXYZW(H,M.x,M.y,M.z,F)}for(let H=0,w=S.length;H<w;++H){let v=S[H],F=v.start,j=v.count;for(let V=F,ce=F+j;V<ce;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,f=new k,c=new k,l=new k,h=new k;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,g),f.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(l),f.add(l),c.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,f){let c=a.array,l=a.itemSize,h=a.normalized,d=new c.constructor(f.length*l),u=0,g=0;for(let x=0,m=f.length;x<m;x++){a.isInterleavedBufferAttribute?u=f[x]*a.data.stride+a.offset:u=f[x]*l;for(let p=0;p<l;p++)d[g++]=c[u++]}return new gn(d,l,h)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let f=s[a],c=e(f,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let f=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let d=c[l],u=e(d,n);f.push(u)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,f=o.length;a<f;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let c=n[f];e.data.attributes[f]=c.toJSON(e.data)}let s={},r=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],l=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];l.push(u.toJSON(e.data))}l.length>0&&(s[f]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],h=r[c];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new en,vs=new Yr,zo=new or,Fl=new k,ko=new k,Xo=new k,Vo=new k,ec=new k,Yo=new k,Ll=new k,Wo=new k,fn=class extends An{constructor(e=new Gt,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let f=0,c=r.length;f<c;f++){let l=a[f],h=r[f];l!==0&&(ec.fromBufferAttribute(h,e),o?Yo.addScaledVector(ec,l):Yo.addScaledVector(ec.sub(t),l))}t.add(Yo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(zo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(zo,Fl)===null||vs.origin.distanceToSquared(Fl)>(e.far-e.near)**2))&&(Dl.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let C=S,I=M;C<I;C+=3){let E=a.getX(C),P=a.getX(C+1),H=a.getX(C+2);s=Ko(this,p,e,n,c,l,h,E,P,H),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),C=a.getX(m+2);s=Ko(this,o,e,n,c,l,h,S,M,C),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,u.start),M=Math.min(f.count,Math.min(m.start+m.count,u.start+u.count));for(let C=S,I=M;C<I;C+=3){let E=C,P=C+1,H=C+2;s=Ko(this,p,e,n,c,l,h,E,P,H),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(f.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let S=m,M=m+1,C=m+2;s=Ko(this,o,e,n,c,l,h,S,M,C),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ud(i,e,t,n,s,r,o,a){let f;if(e.side===Bn?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===Li,a),f===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function Ko(i,e,t,n,s,r,o,a,f,c){i.getVertexPosition(a,ko),i.getVertexPosition(f,Xo),i.getVertexPosition(c,Vo);let l=ud(i,e,t,n,ko,Xo,Vo,Ll);if(l){let h=new k;ns.getBarycoord(Ll,ko,Xo,Vo,h),s&&(l.uv=ns.getInterpolatedAttribute(s,a,f,c,h,new Ye)),r&&(l.uv1=ns.getInterpolatedAttribute(r,a,f,c,h,new Ye)),o&&(l.normal=ns.getInterpolatedAttribute(o,a,f,c,h,new k),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:f,c,normal:new k,materialIndex:0};ns.getNormal(ko,Xo,Vo,d.normal),l.face=d,l.barycoord=h}return l}var xn=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let f=[],c=[],l=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2));function g(x,m,p,S,M,C,I,E,P,H,w){let v=C/P,F=I/H,j=C/2,V=I/2,ce=E/2,ue=P+1,oe=H+1,De=0,ge=0,Oe=new k;for(let Xe=0;Xe<oe;Xe++){let ot=Xe*F-V;for(let pt=0;pt<ue;pt++){let qe=pt*v-j;Oe[x]=qe*S,Oe[m]=ot*M,Oe[p]=ce,c.push(Oe.x,Oe.y,Oe.z),Oe[x]=0,Oe[m]=0,Oe[p]=E>0?1:-1,l.push(Oe.x,Oe.y,Oe.z),h.push(pt/P),h.push(1-Xe/H),De+=1}}for(let Xe=0;Xe<H;Xe++)for(let ot=0;ot<P;ot++){let pt=d+ot+ue*Xe,qe=d+ot+ue*(Xe+1),Ie=d+(ot+1)+ue*(Xe+1),Je=d+(ot+1)+ue*Xe;f.push(pt,qe,Je),f.push(qe,Ie,Je),ge+=6}a.addGroup(u,ge,w),u+=ge,d+=De}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Fh={clone:Fs,merge:Cn},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new k,Nl=new Ye,Hl=new Ye,Sn=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Nl,Hl),t.subVectors(Hl,Nl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/c,s*=o.width/f,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,$s=1,aa=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Sn(js,$s,e,t);r.layers=this.layers,this.add(r);let o=new Sn(js,$s,e,t);o.layers=this.layers,this.add(o);let a=new Sn(js,$s,e,t);a.layers=this.layers,this.add(a);let f=new Sn(js,$s,e,t);f.layers=this.layers,this.add(f);let c=new Sn(js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,f,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zr=class extends Un{constructor(e=[],t=Rs,n,s,r,o,a,f,c,l){super(e,t,n,s,r,o,a,f,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fa=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Si});r.uniforms.tEquirect.value=t;let o=new fn(s,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=rn),new aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},In=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qn=class extends Un{constructor(e=null,t=1,n=1,s,r,o,a,f,c=Hn,l=Hn,h,d){super(null,o,a,f,c,l,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tc=new k,xd=new k,_d=new Tt,xi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new or,yd=new Ye(.5,.5),qo=new k,lr=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],c=r[3],l=r[4],h=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],M=r[13],C=r[14],I=r[15];if(s[0].setComponents(c-o,u-l,p-g,I-S).normalize(),s[1].setComponents(c+o,u+l,p+g,I+S).normalize(),s[2].setComponents(c+a,u+h,p+x,I+M).normalize(),s[3].setComponents(c-a,u-h,p-x,I-M).normalize(),n)s[4].setComponents(f,d,m,C).normalize(),s[5].setComponents(c-f,u-d,p-m,I-C).normalize();else if(s[4].setComponents(c-f,u-d,p-m,I-C).normalize(),t===li)s[5].setComponents(c+f,u+d,p+m,I+C).normalize();else if(t===kr)s[5].setComponents(f,d,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=yd.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jr=class extends Un{constructor(e,t,n=hs,s,r,o,a=Hn,f=Hn,c,l=tr,h=1){if(l!==tr&&l!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,f,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jr=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hi=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],d=[],u=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(u,2));function S(){let C=new k,I=new k,E=0,P=(t-e)/n;for(let H=0;H<=r;H++){let w=[],v=H/r,F=v*(t-e)+e;for(let j=0;j<=s;j++){let V=j/s,ce=V*f+a,ue=Math.sin(ce),oe=Math.cos(ce);I.x=F*ue,I.y=-v*n+m,I.z=F*oe,h.push(I.x,I.y,I.z),C.set(ue,P,oe).normalize(),d.push(C.x,C.y,C.z),u.push(V,1-v),w.push(g++)}x.push(w)}for(let H=0;H<s;H++)for(let w=0;w<r;w++){let v=x[w][H],F=x[w+1][H],j=x[w+1][H+1],V=x[w][H+1];(e>0||w!==0)&&(l.push(v,F,V),E+=3),(t>0||w!==r-1)&&(l.push(F,j,V),E+=3)}c.addGroup(p,E,0),p+=E}function M(C){let I=g,E=new Ye,P=new k,H=0,w=C===!0?e:t,v=C===!0?1:-1;for(let j=1;j<=s;j++)h.push(0,m*v,0),d.push(0,v,0),u.push(.5,.5),g++;let F=g;for(let j=0;j<=s;j++){let ce=j/s*f+a,ue=Math.cos(ce),oe=Math.sin(ce);P.x=w*oe,P.y=m*v,P.z=w*ue,h.push(P.x,P.y,P.z),d.push(0,v,0),E.x=ue*.5+.5,E.y=oe*.5*v+.5,u.push(E.x,E.y),g++}for(let j=0;j<s;j++){let V=I+j,ce=F+j;C===!0?l.push(ce,ce+1,V):l.push(ce+1,ce,V),H+=3}c.addGroup(p,H,C===!0?1:2),p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,f=r-1,c;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);let l=n[s],d=n[s+1]-l,u=(o-l)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new Ye:new k);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,f=new en;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Bt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(f.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Bt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(f.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hr=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new Ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,f=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=f-this.aX,u=c-this.aY;f=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return n.set(f,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,c){s(o,a,c*(a-r),c*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,c,l,h){let d=(o-r)/c-(a-r)/(c+l)+(a-o)/l,u=(a-o)/l-(f-o)/(l+h)+(f-a)/h;d*=l,u*=l,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zo=new k,nc=new Uc,ic=new Uc,sc=new Uc,ei=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),c=Zo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(l),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nc.initNonuniformCatmullRom(c.x,h.x,d.x,l.x,g,x,m),ic.initNonuniformCatmullRom(c.y,h.y,d.y,l.y,g,x,m),sc.initNonuniformCatmullRom(c.z,h.z,d.z,l.z,g,x,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,h.x,d.x,l.x,this.tension),ic.initCatmullRom(c.y,h.y,d.y,l.y,this.tension),sc.initCatmullRom(c.z,h.z,d.z,l.z,this.tension));return n.set(nc.calc(f),ic.calc(f),sc.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ul(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function vd(i,e){let t=1-i;return t*t*e}function bd(i,e){return 2*(1-i)*i*e}function Md(i,e){return i*i*e}function Ur(i,e,t,n){return vd(i,e)+bd(i,t)+Md(i,n)}function Sd(i,e){let t=1-i;return t*t*t*e}function Ad(i,e){let t=1-i;return 3*t*t*i*e}function Cd(i,e){return 3*(1-i)*i*i*e}function Td(i,e){return i*i*i*e}function Or(i,e,t,n,s){return Sd(i,e)+Ad(i,t)+Cd(i,n)+Td(i,s)}var $r=class extends Yn{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Yn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y),Or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends Yn{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Yn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Yn{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Yn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ul(a,f.x,c.x,l.x,h.x),Ul(a,f.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:ei,CubicBezierCurve:$r,CubicBezierCurve3:la,EllipseCurve:hr,LineCurve:Qr,LineCurve3:ha,QuadraticBezierCurve:eo,QuadraticBezierCurve3:to,SplineCurve:no}),da=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],f=a.getLength(),c=f===0?0:1-o/f;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let c=0;c<f.length;c++){let l=f[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},Rn=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new eo(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new $r(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){let c=new hr(e,t,n,s,r,o,a,f);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kt=class extends Rn{constructor(e){super(e),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rn().fromJSON(s))}return this}};function wd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,f,c;if(n&&(r=Pd(i,e,r,t)),i.length>80*t){a=i[0],f=i[1];let l=a,h=f;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<a&&(a=u),g<f&&(f=g),u>l&&(l=u),g>h&&(h=g)}c=Math.max(l-a,h-f),c=c!==0?32767/c:0}return io(r,o,t,a,f,c,0),o}function Lh(i,e,t,n,s){let r;if(s===Xd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ol(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ol(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(ro(r),r=r.next),r}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Hd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let f=i.prev,c=i.next;if(r?Id(i,n,s,r):Ed(i)){e.push(f.i,i.i,c.i),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rd(Ts(i),e),io(i,e,t,n,s,r,2)):o===2&&Bd(i,e,t,n,s,r):io(Ts(i),e,t,n,s,r,1);break}}}function Ed(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,c=n.y,l=Math.min(s,r,o),h=Math.min(a,f,c),d=Math.max(s,r,o),u=Math.max(a,f,c),g=n.next;for(;g!==e;){if(g.x>=l&&g.x<=d&&g.y>=h&&g.y<=u&&Lr(s,a,r,f,o,c,g.x,g.y)&&Qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Id(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,f=r.x,c=o.x,l=s.y,h=r.y,d=o.y,u=Math.min(a,f,c),g=Math.min(l,h,d),x=Math.max(a,f,c),m=Math.max(l,h,d),p=hc(u,g,e,t,n),S=hc(x,m,e,t,n),M=i.prevZ,C=i.nextZ;for(;M&&M.z>=p&&C&&C.z<=S;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,l,f,h,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0||(M=M.prevZ,C.x>=u&&C.x<=x&&C.y>=g&&C.y<=m&&C!==s&&C!==o&&Lr(a,l,f,h,c,d,C.x,C.y)&&Qt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,l,f,h,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;C&&C.z<=S;){if(C.x>=u&&C.x<=x&&C.y>=g&&C.y<=m&&C!==s&&C!==o&&Lr(a,l,f,h,c,d,C.x,C.y)&&Qt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Rd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ur(n,s)&&Hh(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return Ts(t)}function Bd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gd(o,a)){let f=Uh(o,a);o=Ts(o,o.next),f=Ts(f,f.next),io(o,e,t,n,s,r,0),io(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,c=Lh(i,a,f,n,!1);c===c.next&&(c.steiner=!0),s.push(Od(c))}s.sort(Dd);for(let r=0;r<s.length;r++)t=Fd(s[r],t);return t}function Dd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fd(i,e){let t=Ld(i,e);if(!t)return e;let n=Uh(t,i);return Ts(n,n.next),Ts(t,t.next)}function Ld(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,f=o.x,c=o.y,l=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&Nh(s<c?n:r,s,f,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(h<l||h===l&&(t.x>o.x||t.x===o.x&&Nd(o,t)))&&(o=t,l=h)}t=t.next}while(t!==a);return o}function Nd(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Hd(i,e,t,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Od(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Nh(i,e,t,n,s,r,o,a)}function Gd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zd(i,e)&&(so(i,e)&&so(e,i)&&kd(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||ur(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function Hh(i,e,t,n){let s=jo(Qt(i,e,t)),r=jo(Qt(i,e,n)),o=jo(Qt(t,n,i)),a=jo(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Jo(i,t,e)||r===0&&Jo(i,n,e)||o===0&&Jo(t,i,n)||a===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function kd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uh(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ol(i,e,t,n){let s=uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dc=class{static triangulate(e,t,n=2){return wd(e,t,n)}},Vn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gl(e),zl(n,e);let o=e.length;t.forEach(Gl);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,zl(n,t[f]);let a=dc.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}};function Gl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var di=class i extends Gt{constructor(e=new kt([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){let c=e[a];o(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let f=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Vd,M,C=!1,I,E,P,H;p&&(M=p.getSpacedPoints(l),C=!0,d=!1,I=p.computeFrenetFrames(l,!1),E=new k,P=new k,H=new k),d||(m=0,u=0,g=0,x=0);let w=a.extractPoints(c),v=w.shape,F=w.holes;if(!Vn.isClockWise(v)){v=v.reverse();for(let Z=0,y=F.length;Z<y;Z++){let W=F[Z];Vn.isClockWise(W)&&(F[Z]=W.reverse())}}function V(Z){let W=10000000000000001e-36,pe=Z[0];for(let he=1;he<=Z.length;he++){let ae=he%Z.length,Ge=Z[ae],xe=Ge.x-pe.x,be=Ge.y-pe.y,T=xe*xe+be*be,_=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(pe.x),Math.abs(pe.y)),J=W*_*_;if(T<=J){Z.splice(ae,1),he--;continue}pe=Ge}}V(v),F.forEach(V);let ce=F.length,ue=v;for(let Z=0;Z<ce;Z++){let y=F[Z];v=v.concat(y)}function oe(Z,y,W){return y||Rt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(y,W)}let De=v.length;function ge(Z,y,W){let pe,he,ae,Ge=Z.x-y.x,xe=Z.y-y.y,be=W.x-Z.x,T=W.y-Z.y,_=Ge*Ge+xe*xe,J=Ge*T-xe*be;if(Math.abs(J)>Number.EPSILON){let N=Math.sqrt(_),de=Math.sqrt(be*be+T*T),te=y.x-xe/N,rt=y.y+Ge/N,Ee=W.x-T/de,Ne=W.y+be/de,Qe=((Ee-te)*T-(Ne-rt)*be)/(Ge*T-xe*be);pe=te+Ge*Qe-Z.x,he=rt+xe*Qe-Z.y;let we=pe*pe+he*he;if(we<=2)return new Ye(pe,he);ae=Math.sqrt(we/2)}else{let N=!1;Ge>Number.EPSILON?be>Number.EPSILON&&(N=!0):Ge<-Number.EPSILON?be<-Number.EPSILON&&(N=!0):Math.sign(xe)===Math.sign(T)&&(N=!0),N?(pe=-xe,he=Ge,ae=Math.sqrt(_)):(pe=Ge,he=xe,ae=Math.sqrt(_/2))}return new Ye(pe/ae,he/ae)}let Oe=[];for(let Z=0,y=ue.length,W=y-1,pe=Z+1;Z<y;Z++,W++,pe++)W===y&&(W=0),pe===y&&(pe=0),Oe[Z]=ge(ue[Z],ue[W],ue[pe]);let Xe=[],ot,pt=Oe.concat();for(let Z=0,y=ce;Z<y;Z++){let W=F[Z];ot=[];for(let pe=0,he=W.length,ae=he-1,Ge=pe+1;pe<he;pe++,ae++,Ge++)ae===he&&(ae=0),Ge===he&&(Ge=0),ot[pe]=ge(W[pe],W[ae],W[Ge]);Xe.push(ot),pt=pt.concat(ot)}let qe;if(m===0)qe=Vn.triangulateShape(ue,F);else{let Z=[],y=[];for(let W=0;W<m;W++){let pe=W/m,he=u*Math.cos(pe*Math.PI/2),ae=g*Math.sin(pe*Math.PI/2)+x;for(let Ge=0,xe=ue.length;Ge<xe;Ge++){let be=oe(ue[Ge],Oe[Ge],ae);ie(be.x,be.y,-he),pe===0&&Z.push(be)}for(let Ge=0,xe=ce;Ge<xe;Ge++){let be=F[Ge];ot=Xe[Ge];let T=[];for(let _=0,J=be.length;_<J;_++){let N=oe(be[_],ot[_],ae);ie(N.x,N.y,-he),pe===0&&T.push(N)}pe===0&&y.push(T)}}qe=Vn.triangulateShape(Z,y)}let Ie=qe.length,Je=g+x;for(let Z=0;Z<De;Z++){let y=d?oe(v[Z],pt[Z],Je):v[Z];C?(P.copy(I.normals[0]).multiplyScalar(y.x),E.copy(I.binormals[0]).multiplyScalar(y.y),H.copy(M[0]).add(P).add(E),ie(H.x,H.y,H.z)):ie(y.x,y.y,0)}for(let Z=1;Z<=l;Z++)for(let y=0;y<De;y++){let W=d?oe(v[y],pt[y],Je):v[y];C?(P.copy(I.normals[Z]).multiplyScalar(W.x),E.copy(I.binormals[Z]).multiplyScalar(W.y),H.copy(M[Z]).add(P).add(E),ie(H.x,H.y,H.z)):ie(W.x,W.y,h/l*Z)}for(let Z=m-1;Z>=0;Z--){let y=Z/m,W=u*Math.cos(y*Math.PI/2),pe=g*Math.sin(y*Math.PI/2)+x;for(let he=0,ae=ue.length;he<ae;he++){let Ge=oe(ue[he],Oe[he],pe);ie(Ge.x,Ge.y,h+W)}for(let he=0,ae=F.length;he<ae;he++){let Ge=F[he];ot=Xe[he];for(let xe=0,be=Ge.length;xe<be;xe++){let T=oe(Ge[xe],ot[xe],pe);C?ie(T.x,T.y+M[l-1].y,M[l-1].x+W):ie(T.x,T.y,h+W)}}}Y(),_e();function Y(){let Z=s.length/3;if(d){let y=0,W=De*y;for(let pe=0;pe<Ie;pe++){let he=qe[pe];L(he[2]+W,he[1]+W,he[0]+W)}y=l+m*2,W=De*y;for(let pe=0;pe<Ie;pe++){let he=qe[pe];L(he[0]+W,he[1]+W,he[2]+W)}}else{for(let y=0;y<Ie;y++){let W=qe[y];L(W[2],W[1],W[0])}for(let y=0;y<Ie;y++){let W=qe[y];L(W[0]+De*l,W[1]+De*l,W[2]+De*l)}}n.addGroup(Z,s.length/3-Z,0)}function _e(){let Z=s.length/3,y=0;G(ue,y),y+=ue.length;for(let W=0,pe=F.length;W<pe;W++){let he=F[W];G(he,y),y+=he.length}n.addGroup(Z,s.length/3-Z,1)}function G(Z,y){let W=Z.length;for(;--W>=0;){let pe=W,he=W-1;he<0&&(he=Z.length-1);for(let ae=0,Ge=l+m*2;ae<Ge;ae++){let xe=De*ae,be=De*(ae+1),T=y+pe+xe,_=y+he+xe,J=y+he+be,N=y+pe+be;X(T,_,J,N)}}}function ie(Z,y,W){f.push(Z),f.push(y),f.push(W)}function L(Z,y,W){le(Z),le(y),le(W);let pe=s.length/3,he=S.generateTopUV(n,s,pe-3,pe-2,pe-1);se(he[0]),se(he[1]),se(he[2])}function X(Z,y,W,pe){le(Z),le(y),le(pe),le(y),le(W),le(pe);let he=s.length/3,ae=S.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);se(ae[0]),se(ae[1]),se(ae[3]),se(ae[1]),se(ae[2]),se(ae[3])}function le(Z){s.push(f[Z*3+0]),s.push(f[Z*3+1]),s.push(f[Z*3+2])}function se(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,e.options)}},Vd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Ye(r,o),new Ye(a,f),new Ye(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],f=e[t*3+2],c=e[n*3],l=e[n*3+1],h=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new Ye(o,1-f),new Ye(c,1-h),new Ye(d,1-g),new Ye(x,1-p)]:[new Ye(a,1-f),new Ye(l,1-h),new Ye(u,1-g),new Ye(m,1-p)]}};function Yd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ui=class i extends Gt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],o=[],a=[],f=[],c=[],l=1/t,h=new k,d=new Ye,u=new k,g=new k,x=new k,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),f.push(u.x,u.y,u.z);break;case e.length-1:f.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),f.push(u.x,u.y,u.z),x.copy(g)}for(let S=0;S<=t;S++){let M=n+S*l*s,C=Math.sin(M),I=Math.cos(M);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*C,h.y=e[E].y,h.z=e[E].x*I,o.push(h.x,h.y,h.z),d.x=S/t,d.y=E/(e.length-1),a.push(d.x,d.y);let P=f[3*E+0]*C,H=f[3*E+1],w=f[3*E+0]*I;c.push(P,H,w)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){let C=M+S*e.length,I=C,E=C+e.length,P=C+e.length+1,H=C+1;r.push(I,E,H),r.push(P,H,E)}this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var os=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),c=a+1,l=f+1,h=e/a,d=t/f,u=[],g=[],x=[],m=[];for(let p=0;p<l;p++){let S=p*d-o;for(let M=0;M<c;M++){let C=M*h-r;g.push(C,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/f)}}for(let p=0;p<f;p++)for(let S=0;S<a;S++){let M=S+c*p,C=S+c*(p+1),I=S+1+c*(p+1),E=S+1+c*p;u.push(M,C,E),u.push(C,I,E)}this.setIndex(u),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oo=class i extends Gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],f=[],c=[],l=[],h=e,d=(t-e)/s,u=new k,g=new Ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;u.x=h*Math.cos(p),u.y=h*Math.sin(p),f.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,l.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let S=p+m,M=S,C=S+n+1,I=S+n+2,E=S+1;a.push(M,C,E),a.push(C,I,E)}}this.setIndex(a),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ao=class i extends Gt{constructor(e=new kt([new Ye(0,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,f=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,f,l),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(o,2));function c(l){let h=s.length/3,d=l.extractPoints(t),u=d.shape,g=d.holes;Vn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];Vn.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=Vn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];u=u.concat(S)}for(let m=0,p=u.length;m<p;m++){let S=u[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],M=S[0]+h,C=S[1]+h,I=S[2]+h;n.push(M,C,I),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Wd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ws=class i extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(o+a,Math.PI),c=0,l=[],h=new k,d=new k,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],M=p/n,C=0;p===0&&o===0?C=.5/t:p===n&&f===Math.PI&&(C=-.5/t);for(let I=0;I<=t;I++){let E=I/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+C,1-M),S.push(c++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=l[p][S+1],C=l[p][S],I=l[p+1][S],E=l[p+1][S+1];(p!==0||o>0)&&u.push(M,C,E),(p!==n-1||f<Math.PI)&&u.push(C,I,E)}this.setIndex(u),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],f=[],c=[],l=new k,h=new k,d=new k;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),d.subVectors(h,l).normalize(),f.push(d.x,d.y,d.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,S=(s+1)*u+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bi=class i extends Gt{constructor(e=new to(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,f=new k,c=new Ye,l=new k,h=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(u,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),S(),p()}function m(M){l=e.getPointAt(M/t,l);let C=o.normals[M],I=o.binormals[M];for(let E=0;E<=s;E++){let P=E/s*Math.PI*2,H=Math.sin(P),w=-Math.cos(P);f.x=w*C.x+H*I.x,f.y=w*C.y+H*I.y,f.z=w*C.z+H*I.z,f.normalize(),d.push(f.x,f.y,f.z),a.x=l.x+n*f.x,a.y=l.y+n*f.y,a.z=l.z+n*f.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let C=1;C<=s;C++){let I=(s+1)*(M-1)+(C-1),E=(s+1)*M+(C-1),P=(s+1)*M+C,H=(s+1)*(M-1)+C;g.push(I,E,H),g.push(E,P,H)}}function S(){for(let M=0;M<=t;M++)for(let C=0;C<=s;C++)c.x=M/t,c.y=C/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Oi=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pa=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],f=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=e,a=2*t-n;break;case fc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(f===void 0)switch(this.getSettings_().endingEnd){case ac:o=e,f=2*n-t;break;case fc:o=1,f=n+s[1]-s[0];break;default:o=e-1,f=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(f-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=e*a,c=f-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-u)*m+(1.5+u)*x+.5*g,C=u*m-u*x;for(let I=0;I!==a;++I)r[I]=p*o[l+I]+S*o[c+I]+M*o[f+I]+C*o[h+I];return r}},xa=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=e*a,c=f-a,l=(n-t)/(s-t),h=1-l;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[f+d]*l;return r}},_a=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let f=n[a];if(typeof f=="number"&&isNaN(f)){Rt("KeyframeTrack: Time is not a valid number.",this,a,f),e=!1;break}if(o!==null&&o>f){Rt("KeyframeTrack: Out of order keys.",this,a,f,o),e=!1;break}o=f}if(s!==void 0&&Kd(s))for(let a=0,f=s.length;a!==f;++a){let c=s[a];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=e.length-1,o=1;for(let a=1;a<r;++a){let f=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(s)f=!0;else{let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[u+g]){f=!0;break}}}if(f){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,f=o*n,c=0;c!==n;++c)t[f+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=ia;var as=class extends Wn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Gr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var va=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="number";var ba=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=(n-t)/(s-t),c=e*a;for(let l=c+a;c!==l;c+=4)hi.slerpFlat(r,0,o,c-a,o,c,f);return r}},fo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Gr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,f,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return f?f(l):l},this.setURLModifier=function(l){return f=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],g=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oh=new Sa,Aa=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lo=class extends co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new en,kl=new k,Xl=new k,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(kl),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cs=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,f=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends pc{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oc="\\[\\]\\.:\\/",qd=new RegExp("["+Oc+"]","g"),Gc="[^"+Oc+"]",Zd="[^"+Oc.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Gc),jd=/(WCOD+)?/.source.replace("WCOD",Zd),$d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),ep=new RegExp("^"+Jd+jd+$d+Qd+"$"),tp=["material","materials","bones","map"],gc=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let f=n(a.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=gc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);var Vl=new en,ls=class{constructor(e,t,n=0,s=1/0){this.ray=new Yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(Yl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,n,t);return n.sort(Yl),n}};function Yl(i,e){return i.distance-e.distance}function xc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],e,t,!0)}}function zc(i,e,t,n){let s=np(n);switch(t){case Ic:return i*e;case uo:return i*e/s.components*s.byteLength;case za:return i*e/s.components*s.byteLength;case ka:return i*e*2/s.components*s.byteLength;case Xa:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ef:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case of:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case af:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ff:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case df:case pf:case mf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gf:case xf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _f:case yf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case pi:case Cc:return{byteLength:1,components:1};case dr:case Tc:case zi:return{byteLength:2,components:1};case Oa:case Ga:return{byteLength:2,components:4};case hs:case Ua:case Ai:return{byteLength:4,components:1};case wc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){let e=new WeakMap;function t(a,f){let c=a.array,l=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,c,l),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,f,c){let l=f.array,h=f.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,l);else{h.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<h.length;u++){let g=h[d],x=h[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let u=0,g=h.length;u<g;u++){let x=h[u];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,f));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,f),c.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n3=`uniform bool receiveShadow;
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
#endif`,i3=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,s3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f3=`PhysicalMaterial material;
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
#endif`,c3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,l3=`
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
#endif`,h3=`#if defined( RE_IndirectDiffuse )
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
#endif`,u3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v3=`#if defined( USE_POINTS_UV )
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
#endif`,b3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T3=`#ifdef USE_MORPHTARGETS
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
#endif`,w3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D3=`#ifdef USE_NORMALMAP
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
#endif`,F3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z3=`float getShadowMask() {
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
}`,J3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j3=`#ifdef USE_SKINNING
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
#endif`,$3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,D0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,H0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:vp,begin_vertex:bp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Ip,color_fragment:Rp,color_pars_fragment:Bp,color_pars_vertex:Pp,color_vertex:Dp,common:Fp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Hp,displacementmap_vertex:Up,emissivemap_fragment:Op,emissivemap_pars_fragment:Gp,colorspace_fragment:zp,colorspace_pars_fragment:kp,envmap_fragment:Xp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Yp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:i3,envmap_vertex:Kp,fog_vertex:qp,fog_pars_vertex:Zp,fog_fragment:Jp,fog_pars_fragment:jp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Qp,lights_lambert_fragment:e3,lights_lambert_pars_fragment:t3,lights_pars_begin:n3,lights_toon_fragment:s3,lights_toon_pars_fragment:r3,lights_phong_fragment:o3,lights_phong_pars_fragment:a3,lights_physical_fragment:f3,lights_physical_pars_fragment:c3,lights_fragment_begin:l3,lights_fragment_maps:h3,lights_fragment_end:u3,logdepthbuf_fragment:d3,logdepthbuf_pars_fragment:p3,logdepthbuf_pars_vertex:m3,logdepthbuf_vertex:g3,map_fragment:x3,map_pars_fragment:_3,map_particle_fragment:y3,map_particle_pars_fragment:v3,metalnessmap_fragment:b3,metalnessmap_pars_fragment:M3,morphinstance_vertex:S3,morphcolor_vertex:A3,morphnormal_vertex:C3,morphtarget_pars_vertex:T3,morphtarget_vertex:w3,normal_fragment_begin:E3,normal_fragment_maps:I3,normal_pars_fragment:R3,normal_pars_vertex:B3,normal_vertex:P3,normalmap_pars_fragment:D3,clearcoat_normal_fragment_begin:F3,clearcoat_normal_fragment_maps:L3,clearcoat_pars_fragment:N3,iridescence_pars_fragment:H3,opaque_fragment:U3,packing:O3,premultiplied_alpha_fragment:G3,project_vertex:z3,dithering_fragment:k3,dithering_pars_fragment:X3,roughnessmap_fragment:V3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:W3,shadowmap_pars_vertex:K3,shadowmap_vertex:q3,shadowmask_pars_fragment:Z3,skinbase_vertex:J3,skinning_pars_vertex:j3,skinning_vertex:$3,skinnormal_vertex:Q3,specularmap_fragment:e0,specularmap_pars_fragment:t0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:o0,uv_pars_vertex:a0,uv_vertex:f0,worldpos_vertex:c0,background_vert:l0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:x0,distanceRGBA_vert:_0,distanceRGBA_frag:y0,equirect_vert:v0,equirect_frag:b0,linedashed_vert:M0,linedashed_frag:S0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:T0,meshlambert_frag:w0,meshmatcap_vert:E0,meshmatcap_frag:I0,meshnormal_vert:R0,meshnormal_frag:B0,meshphong_vert:P0,meshphong_frag:D0,meshphysical_vert:F0,meshphysical_frag:L0,meshtoon_vert:N0,meshtoon_frag:H0,points_vert:U0,points_frag:O0,shadow_vert:G0,shadow_frag:z0,sprite_vert:k0,sprite_frag:X0},lt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Ci={basic:{uniforms:Cn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Cn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Cn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Cn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Cn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Cn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Cn([lt.points,lt.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Cn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Cn([lt.common,lt.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Cn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Cn([lt.sprite,lt.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Cn([lt.common,lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Cn([lt.lights,lt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Ci.physical={uniforms:Cn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var vf={r:0,b:0,g:0},Ls=new ui,V0=new en;function Y0(i,e,t,n,s,r,o){let a=new Ft(0),f=r===!0?0:1,c,l,h=null,d=0,u=null;function g(M){let C=M.isScene===!0?M.background:null;return C&&C.isTexture&&(C=(M.backgroundBlurriness>0?t:e).get(C)),C}function x(M){let C=!1,I=g(M);I===null?p(a,f):I&&I.isColor&&(p(I,1),C=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,C){let I=g(C);I&&(I.isCubeTexture||I.mapping===Ps)?(l===void 0&&(l=new fn(new xn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Fs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ls.copy(C.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),l.material.uniforms.envMap.value=I,l.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(Ls)),l.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Ot,(h!==I||d!==I.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,d=I.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new fn(new os(2,2),new On({name:"BackgroundMaterial",uniforms:Fs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Ot,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||d!==I.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=I,d=I.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,C){M.getRGB(vf,Hc(i)),n.buffers.color.setClear(vf.r,vf.g,vf.b,C,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),f=C,p(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(M){f=M,p(a,f)},render:x,addToRenderList:m,dispose:S}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,F,j,V,ce){let ue=!1,oe=h(V,j,F);r!==oe&&(r=oe,c(r.object)),ue=u(v,V,j,ce),ue&&g(v,V,j,ce),ce!==null&&e.update(ce,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,C(v,F,j,V),ce!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function f(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function l(v){return i.deleteVertexArray(v)}function h(v,F,j){let V=j.wireframe===!0,ce=n[v.id];ce===void 0&&(ce={},n[v.id]=ce);let ue=ce[F.id];ue===void 0&&(ue={},ce[F.id]=ue);let oe=ue[V];return oe===void 0&&(oe=d(f()),ue[V]=oe),oe}function d(v){let F=[],j=[],V=[];for(let ce=0;ce<t;ce++)F[ce]=0,j[ce]=0,V[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:j,attributeDivisors:V,object:v,attributes:{},index:null}}function u(v,F,j,V){let ce=r.attributes,ue=F.attributes,oe=0,De=j.getAttributes();for(let ge in De)if(De[ge].location>=0){let Xe=ce[ge],ot=ue[ge];if(ot===void 0&&(ge==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),ge==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),Xe===void 0||Xe.attribute!==ot||ot&&Xe.data!==ot.data)return!0;oe++}return r.attributesNum!==oe||r.index!==V}function g(v,F,j,V){let ce={},ue=F.attributes,oe=0,De=j.getAttributes();for(let ge in De)if(De[ge].location>=0){let Xe=ue[ge];Xe===void 0&&(ge==="instanceMatrix"&&v.instanceMatrix&&(Xe=v.instanceMatrix),ge==="instanceColor"&&v.instanceColor&&(Xe=v.instanceColor));let ot={};ot.attribute=Xe,Xe&&Xe.data&&(ot.data=Xe.data),ce[ge]=ot,oe++}r.attributes=ce,r.attributesNum=oe,r.index=V}function x(){let v=r.newAttributes;for(let F=0,j=v.length;F<j;F++)v[F]=0}function m(v){p(v,0)}function p(v,F){let j=r.newAttributes,V=r.enabledAttributes,ce=r.attributeDivisors;j[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),ce[v]!==F&&(i.vertexAttribDivisor(v,F),ce[v]=F)}function S(){let v=r.newAttributes,F=r.enabledAttributes;for(let j=0,V=F.length;j<V;j++)F[j]!==v[j]&&(i.disableVertexAttribArray(j),F[j]=0)}function M(v,F,j,V,ce,ue,oe){oe===!0?i.vertexAttribIPointer(v,F,j,ce,ue):i.vertexAttribPointer(v,F,j,V,ce,ue)}function C(v,F,j,V){x();let ce=V.attributes,ue=j.getAttributes(),oe=F.defaultAttributeValues;for(let De in ue){let ge=ue[De];if(ge.location>=0){let Oe=ce[De];if(Oe===void 0&&(De==="instanceMatrix"&&v.instanceMatrix&&(Oe=v.instanceMatrix),De==="instanceColor"&&v.instanceColor&&(Oe=v.instanceColor)),Oe!==void 0){let Xe=Oe.normalized,ot=Oe.itemSize,pt=e.get(Oe);if(pt===void 0)continue;let qe=pt.buffer,Ie=pt.type,Je=pt.bytesPerElement,Y=Ie===i.INT||Ie===i.UNSIGNED_INT||Oe.gpuType===Ua;if(Oe.isInterleavedBufferAttribute){let _e=Oe.data,G=_e.stride,ie=Oe.offset;if(_e.isInstancedInterleavedBuffer){for(let L=0;L<ge.locationSize;L++)p(ge.location+L,_e.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let L=0;L<ge.locationSize;L++)m(ge.location+L);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let L=0;L<ge.locationSize;L++)M(ge.location+L,ot/ge.locationSize,Ie,Xe,G*Je,(ie+ot/ge.locationSize*L)*Je,Y)}else{if(Oe.isInstancedBufferAttribute){for(let _e=0;_e<ge.locationSize;_e++)p(ge.location+_e,Oe.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let _e=0;_e<ge.locationSize;_e++)m(ge.location+_e);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let _e=0;_e<ge.locationSize;_e++)M(ge.location+_e,ot/ge.locationSize,Ie,Xe,ot*Je,ot/ge.locationSize*_e*Je,Y)}}else if(oe!==void 0){let Xe=oe[De];if(Xe!==void 0)switch(Xe.length){case 2:i.vertexAttrib2fv(ge.location,Xe);break;case 3:i.vertexAttrib3fv(ge.location,Xe);break;case 4:i.vertexAttrib4fv(ge.location,Xe);break;default:i.vertexAttrib1fv(ge.location,Xe)}}}}S()}function I(){H();for(let v in n){let F=n[v];for(let j in F){let V=F[j];for(let ce in V)l(V[ce].object),delete V[ce];delete F[j]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let F=n[v.id];for(let j in F){let V=F[j];for(let ce in V)l(V[ce].object),delete V[ce];delete F[j]}delete n[v.id]}function P(v){for(let F in n){let j=n[F];if(j[v.id]===void 0)continue;let V=j[v.id];for(let ce in V)l(V[ce].object),delete V[ce];delete j[v.id]}}function H(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function K0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];t.update(u,n,1)}function f(c,l,h,d){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],l[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,l,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=l[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==mn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let H=P===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==pi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ai&&!H)}function f(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=f(c);l!==c&&(Mt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:C,vertexTextures:I,maxSamples:E}}function Z0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new Tt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?l(null):c();else{let S=r?0:n,M=S*4,C=p.clippingState||null;f.value=C,C=l(g,d,M,u);for(let I=0;I!==M;++I)C[I]=t[I];p.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,d,u,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=f.value,g!==!0||m===null){let p=u+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,C=u;M!==x;++M,C+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(m,C),m[C+3]=o.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function J0(i){let e=new WeakMap;function t(o,a){return a===La?o.mapping=Rs:a===Na&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===La||a===Na)if(e.has(o)){let f=e.get(o).texture;return t(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let c=new fa(f.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var us=4,Gh=[.125,.215,.35,.446,.526,.582],Hs=20,j0=256,_o=new cs,zh=new Ft,kc=null,Xc=0,Vc=0,Yc=!1,$0=new k,Mf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$0}=r;kc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Xc,Vc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:zi,format:mn,colorSpace:Cs,depthBuffer:!1},s=kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=tm(r,e,t),this._ggxMaterial=em(r,e,t)}return s}_compileMaterial(e){let t=new fn(new Gt,e);this._renderer.compile(t,_o)}_sceneToCubeUV(e,t,n,s,r){let f=new Sn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zh),h.toneMapping=Gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fn(new xn,new rs({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,p=!0):(m.color.copy(zh),p=!0);for(let M=0;M<6;M++){let C=M%3;C===0?(f.up.set(0,c[M],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+l[M],r.y,r.z)):C===1?(f.up.set(0,0,c[M]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+l[M],r.z)):(f.up.set(0,c[M],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+l[M]));let I=this._cubeSize;gr(s,C*I,M>2?I:0,I,I),h.setRenderTarget(s),p&&h.render(x,f),h.render(e,f)}h.toneMapping=u,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let f=this._cubeSize;gr(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,_o)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let f=o.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-l*l),d=.05+c*.95,u=h*d,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-us?n-g+us:0),p=4*(this._cubeSize-x);f.envMap.value=e.texture,f.roughness.value=u,f.mipInt.value=g-t,gr(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(a,_o),f.envMap.value=r.texture,f.roughness.value=0,f.mipInt.value=g-n,gr(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(a,_o)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let f=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Rt("blur direction must be either latitudinal or longitudinal!");let l=3,h=this._lodMeshes[s];h.material=c;let d=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Hs-1),x=r/g,m=isFinite(r)?1+Math.floor(l*x):Hs;m>Hs&&Mt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],S=0;for(let P=0;P<Hs;++P){let H=P/x,w=Math.exp(-H*H/2);p.push(w),P===0?S+=w:P<m&&(S+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let C=this._sizeLods[s],I=3*C*(s>M-us?s-M+us:0),E=4*(this._cubeSize-C);gr(t,I,E,3*C,2*C),f.setRenderTarget(t),f.render(h,_o)}};function Q0(i){let e=[],t=[],n=[],s=i,r=i-us+1+Gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let f=1/a;o>i-us?f=Gh[o-i+us-1]:o===0&&(f=0),t.push(f);let c=1/(a-2),l=-c,h=1+c,d=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*u),M=new Float32Array(m*g*u),C=new Float32Array(p*g*u);for(let E=0;E<u;E++){let P=E%3*2/3-1,H=E>2?0:-1,w=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];S.set(w,x*g*E),M.set(d,m*g*E);let v=[E,E,E,E,E,E];C.set(v,p*g*E)}let I=new Gt;I.setAttribute("position",new gn(S,x)),I.setAttribute("uv",new gn(M,m)),I.setAttribute("faceIndex",new gn(C,p)),n.push(new fn(I,null)),s>us&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function kh(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function em(i,e,t){return new On({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:j0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Af(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function tm(i,e,t){let n=new Float32Array(Hs),s=new k(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Xh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Vh(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Af(){return`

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
	`}function nm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let f=a.mapping,c=f===La||f===Na,l=f===Rs||f===Bs;if(c||l){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Mf(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return c&&u&&u.height>0||l&&u&&s(u)?(t===null&&(t=new Mf(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let f=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&f++;return f===c}function r(a){let f=a.target;f.removeEventListener("dispose",r);let c=e.get(f);c!==void 0&&(e.delete(f),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function f(h){let d=h.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function c(h){let d=[],u=h.index,g=h.attributes.position,x=0;if(u!==null){let S=u.array;x=u.version;for(let M=0,C=S.length;M<C;M+=3){let I=S[M+0],E=S[M+1],P=S[M+2];d.push(I,E,E,P,P,I)}}else if(g!==void 0){let S=g.array;x=g.version;for(let M=0,C=S.length/3-1;M<C;M+=3){let I=M+0,E=M+1,P=M+2;d.push(I,E,E,P,P,I)}}else return;let m=new(Fc(d)?Kr:Wr)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function l(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:f,getWireframeAttribute:l}}function rm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function f(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*o,g),t.update(u,n,g))}function l(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function h(d,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=u[S]*x[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function om(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function am(i,e,t){let n=new WeakMap,s=new Kt;function r(o,a,f){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let C=a.attributes.position.count*M,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let E=new Float32Array(C*I*4*h),P=new Vr(E,C,I,h);P.type=Ai,P.needsUpdate=!0;let H=M*4;for(let v=0;v<h;v++){let F=m[v],j=p[v],V=S[v],ce=C*I*4*v;for(let ue=0;ue<F.count;ue++){let oe=ue*H;u===!0&&(s.fromBufferAttribute(F,ue),E[ce+oe+0]=s.x,E[ce+oe+1]=s.y,E[ce+oe+2]=s.z,E[ce+oe+3]=0),g===!0&&(s.fromBufferAttribute(j,ue),E[ce+oe+4]=s.x,E[ce+oe+5]=s.y,E[ce+oe+6]=s.z,E[ce+oe+7]=0),x===!0&&(s.fromBufferAttribute(V,ue),E[ce+oe+8]=s.x,E[ce+oe+9]=s.y,E[ce+oe+10]=s.z,E[ce+oe+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new Ye(C,I)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",c)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fm(i,e,t,n){let s=new WeakMap;function r(f){let c=n.render.frame,l=f.geometry,h=e.get(f,l);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==c&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,c))),f.isSkinnedMesh){let d=f.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(f){let c=f.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cu=new Un,Yh=new Jr(1,1),lu=new Vr,hu=new oa,uu=new Zr,Wh=[],Kh=[],qh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cf(i,e){let t=Kh[e];t===void 0&&(t=new Int32Array(e),Kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),dn(t,n)}}function pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),dn(t,n)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),dn(t,n)}}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yh.compareFunction=Pc,r=Yh):r=cu,t.setTexture2D(e||r,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hu,s)}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uu,s)}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lu,s)}function Em(i){switch(i){case 5126:return cm;case 35664:return lm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return ym;case 5125:return vm;case 36294:return bm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}function Im(i,e){i.uniform1fv(this.addr,e)}function Rm(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function Bm(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function Pm(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function Dm(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fm(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lm(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nm(i,e){i.uniform1iv(this.addr,e)}function Hm(i,e){i.uniform2iv(this.addr,e)}function Um(i,e){i.uniform3iv(this.addr,e)}function Om(i,e){i.uniform4iv(this.addr,e)}function Gm(i,e){i.uniform1uiv(this.addr,e)}function zm(i,e){i.uniform2uiv(this.addr,e)}function km(i,e){i.uniform3uiv(this.addr,e)}function Xm(i,e){i.uniform4uiv(this.addr,e)}function Vm(i,e,t){let n=this.cache,s=e.length,r=Cf(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cu,r[o])}function Ym(i,e,t){let n=this.cache,s=e.length,r=Cf(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hu,r[o])}function Wm(i,e,t){let n=this.cache,s=e.length,r=Cf(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||uu,r[o])}function Km(i,e,t){let n=this.cache,s=e.length,r=Cf(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lu,r[o])}function qm(i){switch(i){case 5126:return Im;case 35664:return Rm;case 35665:return Bm;case 35666:return Pm;case 35674:return Dm;case 35675:return Fm;case 35676:return Lm;case 5124:case 35670:return Nm;case 35667:case 35671:return Hm;case 35668:case 35672:return Um;case 35669:case 35673:return Om;case 5125:return Gm;case 36294:return zm;case 36295:return km;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Km}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function Zm(i,e,t){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],f=r[2]==="]",c=r[3];if(f&&(a=a|0),c===void 0||c==="["&&o+2===s){jh(t,c===void 0?new Kc(a,i,e):new qc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Zc(a),jh(t,h)),t=h}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jm=37297,jm=0;function $m(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qh=new Tt;function Qm(i){Nt._getMatrix(Qh,Nt.workingColorSpace,i);let e=`mat3( ${Qh.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$m(i.getShaderSource(e),a)}else return r}function eg(i,e){let t=Qm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case Fa:t="ACESFilmic";break;case _h:t="AgX";break;case yh:t="Neutral";break;case xh:t="Custom";break;default:Mt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bf=new k;function ng(){Nt.getLuminanceCoefficients(bf);let i=bf.x.toFixed(4),e=bf.y.toFixed(4),t=bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function sg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function yo(i){return i!==""}function tu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(og,fg)}var ag=new Map;function fg(i,e){let t=It[e];if(t===void 0){let n=ag.get(e);if(n!==void 0)t=It[n],Mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(cg,lg)}function lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function hg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ta?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function ug(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Bs:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case uh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function mg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,f=hg(t),c=ug(t),l=dg(t),h=pg(t),d=mg(t),u=ig(t),g=sg(r),x=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),p.length>0&&(p+=`
`)):(m=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),p=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?It.tonemapping_pars_fragment:"",t.toneMapping!==Gi?tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),o=Jc(o),o=tu(o,t),o=nu(o,t),a=Jc(a),a=tu(a,t),a=nu(a,t),o=iu(o),a=iu(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,C=S+p+a,I=$h(s,s.VERTEX_SHADER,M),E=$h(s,s.FRAGMENT_SHADER,C);s.attachShader(x,I),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(F){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(I)||"",ce=s.getShaderInfoLog(E)||"",ue=j.trim(),oe=V.trim(),De=ce.trim(),ge=!0,Oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ge=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,E);else{let Xe=eu(s,I,"vertex"),ot=eu(s,E,"fragment");Rt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ue+`
`+Xe+`
`+ot)}else ue!==""?Mt("WebGLProgram: Program Info Log:",ue):(oe===""||De==="")&&(Oe=!1);Oe&&(F.diagnostics={runnable:ge,programLog:ue,vertexShader:{log:oe,prefix:m},fragmentShader:{log:De,prefix:p}})}s.deleteShader(I),s.deleteShader(E),H=new xr(s,x),w=rg(s,x)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Jm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var xg=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function _g(i,e,t,n,s,r,o){let a=new ar,f=new jc,c=new Set,l=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,v,F,j,V){let ce=j.fog,ue=V.geometry,oe=w.isMeshStandardMaterial?j.environment:null,De=(w.isMeshStandardMaterial?t:e).get(w.envMap||oe),ge=De&&De.mapping===Ps?De.image.height:null,Oe=g[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&Mt("WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let Xe=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,ot=Xe!==void 0?Xe.length:0,pt=0;ue.morphAttributes.position!==void 0&&(pt=1),ue.morphAttributes.normal!==void 0&&(pt=2),ue.morphAttributes.color!==void 0&&(pt=3);let qe,Ie,Je,Y;if(Oe){let Ct=Ci[Oe];qe=Ct.vertexShader,Ie=Ct.fragmentShader}else qe=w.vertexShader,Ie=w.fragmentShader,f.update(w),Je=f.getVertexShaderID(w),Y=f.getFragmentShaderID(w);let _e=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),ie=V.isInstancedMesh===!0,L=V.isBatchedMesh===!0,X=!!w.map,le=!!w.matcap,se=!!De,Z=!!w.aoMap,y=!!w.lightMap,W=!!w.bumpMap,pe=!!w.normalMap,he=!!w.displacementMap,ae=!!w.emissiveMap,Ge=!!w.metalnessMap,xe=!!w.roughnessMap,be=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,J=w.iridescence>0,N=w.sheen>0,de=w.transmission>0,te=be&&!!w.anisotropyMap,rt=T&&!!w.clearcoatMap,Ee=T&&!!w.clearcoatNormalMap,Ne=T&&!!w.clearcoatRoughnessMap,Qe=J&&!!w.iridescenceMap,we=J&&!!w.iridescenceThicknessMap,Fe=N&&!!w.sheenColorMap,ut=N&&!!w.sheenRoughnessMap,ft=!!w.specularMap,ze=!!w.specularColorMap,ct=!!w.specularIntensityMap,D=de&&!!w.transmissionMap,et=de&&!!w.thicknessMap,$e=!!w.gradientMap,We=!!w.alphaMap,He=w.alphaTest>0,Ce=!!w.alphaHash,nt=!!w.extensions,mt=Gi;w.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(mt=i.toneMapping);let At={shaderID:Oe,shaderType:w.type,shaderName:w.name,vertexShader:qe,fragmentShader:Ie,defines:w.defines,customVertexShaderID:Je,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:L,batchingColor:L&&V._colorsTexture!==null,instancing:ie,instancingColor:ie&&V.instanceColor!==null,instancingMorph:ie&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Cs,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:le,envMap:se,envMapMode:se&&De.mapping,envMapCubeUVHeight:ge,aoMap:Z,lightMap:y,bumpMap:W,normalMap:pe,displacementMap:d&&he,emissiveMap:ae,normalMapObjectSpace:pe&&w.normalMapType===Sh,normalMapTangentSpace:pe&&w.normalMapType===Bc,metalnessMap:Ge,roughnessMap:xe,anisotropy:be,anisotropyMap:te,clearcoat:T,clearcoatMap:rt,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Ne,dispersion:_,iridescence:J,iridescenceMap:Qe,iridescenceThicknessMap:we,sheen:N,sheenColorMap:Fe,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:ze,specularIntensityMap:ct,transmission:de,transmissionMap:D,thicknessMap:et,gradientMap:$e,opaque:w.transparent===!1&&w.blending===Ss&&w.alphaToCoverage===!1,alphaMap:We,alphaTest:He,alphaHash:Ce,combine:w.combine,mapUv:X&&x(w.map.channel),aoMapUv:Z&&x(w.aoMap.channel),lightMapUv:y&&x(w.lightMap.channel),bumpMapUv:W&&x(w.bumpMap.channel),normalMapUv:pe&&x(w.normalMap.channel),displacementMapUv:he&&x(w.displacementMap.channel),emissiveMapUv:ae&&x(w.emissiveMap.channel),metalnessMapUv:Ge&&x(w.metalnessMap.channel),roughnessMapUv:xe&&x(w.roughnessMap.channel),anisotropyMapUv:te&&x(w.anisotropyMap.channel),clearcoatMapUv:rt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(w.sheenRoughnessMap.channel),specularMapUv:ft&&x(w.specularMap.channel),specularColorMapUv:ze&&x(w.specularColorMap.channel),specularIntensityMapUv:ct&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:et&&x(w.thicknessMap.channel),alphaMapUv:We&&x(w.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(pe||be),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ue.attributes.uv&&(X||We),fog:!!ce,useFog:w.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:V.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&Nt.getTransfer(w.map.colorSpace)===Ot,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(w.emissiveMap.colorSpace)===Ot,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&w.extensions.multiDraw===!0||L)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)v.push(F),v.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(S(v,w),M(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function S(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function M(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function C(w){let v=g[w.type],F;if(v){let j=Ci[v];F=Fh.clone(j.uniforms)}else F=w.uniforms;return F}function I(w,v){let F;for(let j=0,V=l.length;j<V;j++){let ce=l[j];if(ce.cacheKey===v){F=ce,++F.usedTimes;break}}return F===void 0&&(F=new gg(i,v,w,r),l.push(F)),F}function E(w){if(--w.usedTimes===0){let v=l.indexOf(w);l[v]=l[l.length-1],l.pop(),w.destroy()}}function P(w){f.remove(w)}function H(){f.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:C,acquireProgram:I,releaseProgram:E,releaseShaderCache:P,programs:l,dispose:H}}function yg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,u,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,u,g,x,m){let p=o(h,d,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function f(h,d,u,g,x,m){let p=o(h,d,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||vg),n.length>1&&n.sort(d||ru),s.length>1&&s.sort(d||ru)}function l(){for(let h=e,d=i.length;h<d;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:l,sort:c}}function bg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ft};break;case"SpotLight":t={position:new k,direction:new k,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ag=0;function Cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tg(i){let e=new Mg,t=Sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new en,o=new en;function a(c){let l=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,S=0,M=0,C=0,I=0,E=0,P=0;c.sort(Cg);for(let w=0,v=c.length;w<v;w++){let F=c[w],j=F.color,V=F.intensity,ce=F.distance,ue=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)l+=j.r*V,h+=j.g*V,d+=j.b*V;else if(F.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(F.sh.coefficients[oe],V);P++}else if(F.isDirectionalLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let De=F.shadow,ge=t.get(F);ge.shadowIntensity=De.intensity,ge.shadowBias=De.bias,ge.shadowNormalBias=De.normalBias,ge.shadowRadius=De.radius,ge.shadowMapSize=De.mapSize,n.directionalShadow[u]=ge,n.directionalShadowMap[u]=ue,n.directionalShadowMatrix[u]=F.shadow.matrix,S++}n.directional[u]=oe,u++}else if(F.isSpotLight){let oe=e.get(F);oe.position.setFromMatrixPosition(F.matrixWorld),oe.color.copy(j).multiplyScalar(V),oe.distance=ce,oe.coneCos=Math.cos(F.angle),oe.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),oe.decay=F.decay,n.spot[x]=oe;let De=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,De.updateMatrices(F),F.castShadow&&E++),n.spotLightMatrix[x]=De.matrix,F.castShadow){let ge=t.get(F);ge.shadowIntensity=De.intensity,ge.shadowBias=De.bias,ge.shadowNormalBias=De.normalBias,ge.shadowRadius=De.radius,ge.shadowMapSize=De.mapSize,n.spotShadow[x]=ge,n.spotShadowMap[x]=ue,C++}x++}else if(F.isRectAreaLight){let oe=e.get(F);oe.color.copy(j).multiplyScalar(V),oe.halfWidth.set(F.width*.5,0,0),oe.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=oe,m++}else if(F.isPointLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),oe.distance=F.distance,oe.decay=F.decay,F.castShadow){let De=F.shadow,ge=t.get(F);ge.shadowIntensity=De.intensity,ge.shadowBias=De.bias,ge.shadowNormalBias=De.normalBias,ge.shadowRadius=De.radius,ge.shadowMapSize=De.mapSize,ge.shadowCameraNear=De.camera.near,ge.shadowCameraFar=De.camera.far,n.pointShadow[g]=ge,n.pointShadowMap[g]=ue,n.pointShadowMatrix[g]=F.shadow.matrix,M++}n.point[g]=oe,g++}else if(F.isHemisphereLight){let oe=e.get(F);oe.skyColor.copy(F.color).multiplyScalar(V),oe.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[p]=oe,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=d;let H=n.hash;(H.directionalLength!==u||H.pointLength!==g||H.spotLength!==x||H.rectAreaLength!==m||H.hemiLength!==p||H.numDirectionalShadows!==S||H.numPointShadows!==M||H.numSpotShadows!==C||H.numSpotMaps!==I||H.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=C+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,H.directionalLength=u,H.pointLength=g,H.spotLength=x,H.rectAreaLength=m,H.hemiLength=p,H.numDirectionalShadows=S,H.numPointShadows=M,H.numSpotShadows=C,H.numSpotMaps=I,H.numLightProbes=P,n.version=Ag++)}function f(c,l){let h=0,d=0,u=0,g=0,x=0,m=l.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let M=c[p];if(M.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(M.isSpotLight){let C=n.spot[u];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let C=n.rectArea[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),x++}}}return{setup:a,setupView:f,state:n}}function au(i){let e=new Tg(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function f(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function wg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new au(i),e.set(s,[a])):r>=o.length?(a=new au(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Rg(i,e,t){let n=new lr,s=new Ye,r=new Ye,o=new Kt,a=new pa({depthPacking:Mh}),f=new ma,c={},l=t.maxTextureSize,h={[Li]:Bn,[Bn]:Li,[hn]:hn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Eg,fragmentShader:Ig}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(E,P,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Si),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let V=p!==Mi&&this.type===Mi,ce=p===Mi&&this.type!==Mi;for(let ue=0,oe=E.length;ue<oe;ue++){let De=E[ue],ge=De.shadow;if(ge===void 0){Mt("WebGLShadowMap:",De,"has no shadow.");continue}if(ge.autoUpdate===!1&&ge.needsUpdate===!1)continue;s.copy(ge.mapSize);let Oe=ge.getFrameExtents();if(s.multiply(Oe),r.copy(ge.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Oe.x),s.x=r.x*Oe.x,ge.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Oe.y),s.y=r.y*Oe.y,ge.mapSize.y=r.y)),ge.map===null||V===!0||ce===!0){let ot=this.type!==Mi?{minFilter:Hn,magFilter:Hn}:{};ge.map!==null&&ge.map.dispose(),ge.map=new jn(s.x,s.y,ot),ge.map.texture.name=De.name+".shadowMap",ge.camera.updateProjectionMatrix()}i.setRenderTarget(ge.map),i.clear();let Xe=ge.getViewportCount();for(let ot=0;ot<Xe;ot++){let pt=ge.getViewport(ot);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),j.viewport(o),ge.updateMatrices(De,ot),n=ge.getFrustum(),C(P,H,ge.camera,De,this.type)}ge.isPointLightShadow!==!0&&this.type===Mi&&S(ge,H),ge.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,F)};function S(E,P){let H=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,H,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,H,u,x,null)}function M(E,P,H,w){let v=null,F=H.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)v=F;else if(v=H.isPointLight===!0?f:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let j=v.uuid,V=P.uuid,ce=c[j];ce===void 0&&(ce={},c[j]=ce);let ue=ce[V];ue===void 0&&(ue=v.clone(),ce[V]=ue,P.addEventListener("dispose",I)),v=ue}if(v.visible=P.visible,v.wireframe=P.wireframe,w===Mi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:h[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,H.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let j=i.properties.get(v);j.light=H}return v}function C(E,P,H,w,v){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld);let V=e.update(E),ce=E.material;if(Array.isArray(ce)){let ue=V.groups;for(let oe=0,De=ue.length;oe<De;oe++){let ge=ue[oe],Oe=ce[ge.materialIndex];if(Oe&&Oe.visible){let Xe=M(E,Oe,w,v);E.onBeforeShadow(i,E,P,H,V,Xe,ge),i.renderBufferDirect(H,null,V,Xe,E,ge),E.onAfterShadow(i,E,P,H,V,Xe,ge)}}}else if(ce.visible){let ue=M(E,ce,w,v);E.onBeforeShadow(i,E,P,H,V,ue,null),i.renderBufferDirect(H,null,V,ue,E,null),E.onAfterShadow(i,E,P,H,V,ue,null)}}let j=E.children;for(let V=0,ce=j.length;V<ce;V++)C(j[V],P,H,w,v)}function I(E){E.target.removeEventListener("dispose",I);for(let H in c){let w=c[H],v=E.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var Bg={[wa]:Ea,[Ia]:Pa,[Ra]:Da,[As]:Ba,[Ea]:wa,[Pa]:Ia,[Da]:Ra,[Ba]:As};function Pg(i,e){function t(){let D=!1,et=new Kt,$e=null,We=new Kt(0,0,0,0);return{setMask:function(He){$e!==He&&!D&&(i.colorMask(He,He,He,He),$e=He)},setLocked:function(He){D=He},setClear:function(He,Ce,nt,mt,At){At===!0&&(He*=mt,Ce*=mt,nt*=mt),et.set(He,Ce,nt,mt),We.equals(et)===!1&&(i.clearColor(He,Ce,nt,mt),We.copy(et))},reset:function(){D=!1,$e=null,We.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,$e=null,We=null,He=null;return{setReversed:function(Ce){if(et!==Ce){let nt=e.get("EXT_clip_control");Ce?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),et=Ce;let mt=He;He=null,this.setClear(mt)}},getReversed:function(){return et},setTest:function(Ce){Ce?_e(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Ce){$e!==Ce&&!D&&(i.depthMask(Ce),$e=Ce)},setFunc:function(Ce){if(et&&(Ce=Bg[Ce]),We!==Ce){switch(Ce){case wa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=Ce}},setLocked:function(Ce){D=Ce},setClear:function(Ce){He!==Ce&&(et&&(Ce=1-Ce),i.clearDepth(Ce),He=Ce)},reset:function(){D=!1,$e=null,We=null,He=null,et=!1}}}function s(){let D=!1,et=null,$e=null,We=null,He=null,Ce=null,nt=null,mt=null,At=null;return{setTest:function(Ct){D||(Ct?_e(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Ct){et!==Ct&&!D&&(i.stencilMask(Ct),et=Ct)},setFunc:function(Ct,zt,Lt){($e!==Ct||We!==zt||He!==Lt)&&(i.stencilFunc(Ct,zt,Lt),$e=Ct,We=zt,He=Lt)},setOp:function(Ct,zt,Lt){(Ce!==Ct||nt!==zt||mt!==Lt)&&(i.stencilOp(Ct,zt,Lt),Ce=Ct,nt=zt,mt=Lt)},setLocked:function(Ct){D=Ct},setClear:function(Ct){At!==Ct&&(i.clearStencil(Ct),At=Ct)},reset:function(){D=!1,et=null,$e=null,We=null,He=null,Ce=null,nt=null,mt=null,At=null}}}let r=new t,o=new n,a=new s,f=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,S=null,M=null,C=null,I=null,E=null,P=new Ft(0,0,0),H=0,w=!1,v=null,F=null,j=null,V=null,ce=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,De=0,ge=i.getParameter(i.VERSION);ge.indexOf("WebGL")!==-1?(De=parseFloat(/^WebGL (\d)/.exec(ge)[1]),oe=De>=1):ge.indexOf("OpenGL ES")!==-1&&(De=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),oe=De>=2);let Oe=null,Xe={},ot=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),qe=new Kt().fromArray(ot),Ie=new Kt().fromArray(pt);function Je(D,et,$e,We){let He=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(D,Ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<$e;nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(et+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ce}let Y={};Y[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(As),W(!1),pe(_c),_e(i.CULL_FACE),Z(Si);function _e(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function G(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function ie(D,et){return h[D]!==et?(i.bindFramebuffer(D,et),h[D]=et,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=et),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=et),!0):!1}function L(D,et){let $e=u,We=!1;if(D){$e=d.get(et),$e===void 0&&($e=[],d.set(et,$e));let He=D.textures;if($e.length!==He.length||$e[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,nt=He.length;Ce<nt;Ce++)$e[Ce]=i.COLOR_ATTACHMENT0+Ce;$e.length=He.length,We=!0}}else $e[0]!==i.BACK&&($e[0]=i.BACK,We=!0);We&&i.drawBuffers($e)}function X(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let le={[is]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[Jl]:i.FUNC_REVERSE_SUBTRACT};le[jl]=i.MIN,le[$l]=i.MAX;let se={[Ql]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(D,et,$e,We,He,Ce,nt,mt,At,Ct){if(D===Si){x===!0&&(G(i.BLEND),x=!1);return}if(x===!1&&(_e(i.BLEND),x=!0),D!==ql){if(D!==m||Ct!==w){if((p!==is||C!==is)&&(i.blendEquation(i.FUNC_ADD),p=is,C=is),Ct)switch(D){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",D);break}S=null,M=null,I=null,E=null,P.set(0,0,0),H=0,m=D,w=Ct}return}He=He||et,Ce=Ce||$e,nt=nt||We,(et!==p||He!==C)&&(i.blendEquationSeparate(le[et],le[He]),p=et,C=He),($e!==S||We!==M||Ce!==I||nt!==E)&&(i.blendFuncSeparate(se[$e],se[We],se[Ce],se[nt]),S=$e,M=We,I=Ce,E=nt),(mt.equals(P)===!1||At!==H)&&(i.blendColor(mt.r,mt.g,mt.b,At),P.copy(mt),H=At),m=D,w=!1}function y(D,et){D.side===hn?G(i.CULL_FACE):_e(i.CULL_FACE);let $e=D.side===Bn;et&&($e=!$e),W($e),D.blending===Ss&&D.transparent===!1?Z(Si):Z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let We=D.stencilWrite;a.setTest(We),We&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(D){v!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),v=D)}function pe(D){D!==Wl?(_e(i.CULL_FACE),D!==F&&(D===_c?i.cullFace(i.BACK):D===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),F=D}function he(D){D!==j&&(oe&&i.lineWidth(D),j=D)}function ae(D,et,$e){D?(_e(i.POLYGON_OFFSET_FILL),(V!==et||ce!==$e)&&(i.polygonOffset(et,$e),V=et,ce=$e)):G(i.POLYGON_OFFSET_FILL)}function Ge(D){D?_e(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function xe(D){D===void 0&&(D=i.TEXTURE0+ue-1),Oe!==D&&(i.activeTexture(D),Oe=D)}function be(D,et,$e){$e===void 0&&(Oe===null?$e=i.TEXTURE0+ue-1:$e=Oe);let We=Xe[$e];We===void 0&&(We={type:void 0,texture:void 0},Xe[$e]=We),(We.type!==D||We.texture!==et)&&(Oe!==$e&&(i.activeTexture($e),Oe=$e),i.bindTexture(D,et||Y[D]),We.type=D,We.texture=et)}function T(){let D=Xe[Oe];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function N(){try{i.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function de(){try{i.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Ee(){try{i.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ne(){try{i.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Qe(){try{i.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function we(){try{i.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Fe(D){qe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qe.copy(D))}function ut(D){Ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ie.copy(D))}function ft(D,et){let $e=c.get(et);$e===void 0&&($e=new WeakMap,c.set(et,$e));let We=$e.get(D);We===void 0&&(We=i.getUniformBlockIndex(et,D.name),$e.set(D,We))}function ze(D,et){let We=c.get(et).get(D);f.get(et)!==We&&(i.uniformBlockBinding(et,We,D.__bindingPointIndex),f.set(et,We))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Oe=null,Xe={},h={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,S=null,M=null,C=null,I=null,E=null,P=new Ft(0,0,0),H=0,w=!1,v=null,F=null,j=null,V=null,ce=null,qe.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:G,bindFramebuffer:ie,drawBuffers:L,useProgram:X,setBlending:Z,setMaterial:y,setFlipSided:W,setCullFace:pe,setLineWidth:he,setPolygonOffset:ae,setScissorTest:Ge,activeTexture:xe,bindTexture:be,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:J,texImage2D:Qe,texImage3D:we,updateUBOMapping:ft,uniformBlockBinding:ze,texStorage2D:Ee,texStorage3D:Ne,texSubImage2D:N,texSubImage3D:de,compressedTexSubImage2D:te,compressedTexSubImage3D:rt,scissor:Fe,viewport:ut,reset:ct}}function Dg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,l=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return u?new OffscreenCanvas(T,_):Xr("canvas")}function x(T,_,J){let N=1,de=be(T);if((de.width>J||de.height>J)&&(N=J/Math.max(de.width,de.height)),N<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let te=Math.floor(N*de.width),rt=Math.floor(N*de.height);h===void 0&&(h=g(te,rt));let Ee=_?g(te,rt):h;return Ee.width=te,Ee.height=rt,Ee.getContext("2d").drawImage(T,0,0,te,rt),Mt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+te+"x"+rt+")."),Ee}else return"data"in T&&Mt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,_,J,N,de=!1){if(T!==null){if(i[T]!==void 0)return i[T];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te=_;if(_===i.RED&&(J===i.FLOAT&&(te=i.R32F),J===i.HALF_FLOAT&&(te=i.R16F),J===i.UNSIGNED_BYTE&&(te=i.R8)),_===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.R8UI),J===i.UNSIGNED_SHORT&&(te=i.R16UI),J===i.UNSIGNED_INT&&(te=i.R32UI),J===i.BYTE&&(te=i.R8I),J===i.SHORT&&(te=i.R16I),J===i.INT&&(te=i.R32I)),_===i.RG&&(J===i.FLOAT&&(te=i.RG32F),J===i.HALF_FLOAT&&(te=i.RG16F),J===i.UNSIGNED_BYTE&&(te=i.RG8)),_===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RG8UI),J===i.UNSIGNED_SHORT&&(te=i.RG16UI),J===i.UNSIGNED_INT&&(te=i.RG32UI),J===i.BYTE&&(te=i.RG8I),J===i.SHORT&&(te=i.RG16I),J===i.INT&&(te=i.RG32I)),_===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RGB8UI),J===i.UNSIGNED_SHORT&&(te=i.RGB16UI),J===i.UNSIGNED_INT&&(te=i.RGB32UI),J===i.BYTE&&(te=i.RGB8I),J===i.SHORT&&(te=i.RGB16I),J===i.INT&&(te=i.RGB32I)),_===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),J===i.UNSIGNED_INT&&(te=i.RGBA32UI),J===i.BYTE&&(te=i.RGBA8I),J===i.SHORT&&(te=i.RGBA16I),J===i.INT&&(te=i.RGBA32I)),_===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),_===i.RGBA){let rt=de?zr:Nt.getTransfer(N);J===i.FLOAT&&(te=i.RGBA32F),J===i.HALF_FLOAT&&(te=i.RGBA16F),J===i.UNSIGNED_BYTE&&(te=rt===Ot?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function C(T,_){let J;return T?_===null||_===hs||_===pr?J=i.DEPTH24_STENCIL8:_===Ai?J=i.DEPTH32F_STENCIL8:_===dr&&(J=i.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hs||_===pr?J=i.DEPTH_COMPONENT24:_===Ai?J=i.DEPTH_COMPONENT32F:_===dr&&(J=i.DEPTH_COMPONENT16),J}function I(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Hn&&T.minFilter!==rn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),H(_),_.isVideoTexture&&l.delete(_)}function P(T){let _=T.target;_.removeEventListener("dispose",P),v(_)}function H(T){let _=n.get(T);if(_.__webglInit===void 0)return;let J=T.source,N=d.get(J);if(N){let de=N[_.__cacheKey];de.usedTimes--,de.usedTimes===0&&w(T),Object.keys(N).length===0&&d.delete(J)}n.remove(T)}function w(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let J=T.source,N=d.get(J);delete N[_.__cacheKey],o.memory.textures--}function v(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(_.__webglFramebuffer[N]))for(let de=0;de<_.__webglFramebuffer[N].length;de++)i.deleteFramebuffer(_.__webglFramebuffer[N][de]);else i.deleteFramebuffer(_.__webglFramebuffer[N]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[N])}else{if(Array.isArray(_.__webglFramebuffer))for(let N=0;N<_.__webglFramebuffer.length;N++)i.deleteFramebuffer(_.__webglFramebuffer[N]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let N=0;N<_.__webglColorRenderbuffer.length;N++)_.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[N]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let J=T.textures;for(let N=0,de=J.length;N<de;N++){let te=n.get(J[N]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(J[N])}n.remove(T)}let F=0;function j(){F=0}function V(){let T=F;return T>=s.maxTextures&&Mt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function ce(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ue(T,_){let J=n.get(T);if(T.isVideoTexture&&Ge(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&J.__version!==T.version){let N=T.image;if(N===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(J,T,_);return}}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+_)}function oe(T,_){let J=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){Y(J,T,_);return}else T.isExternalTexture&&(J.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+_)}function De(T,_){let J=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&J.__version!==T.version){Y(J,T,_);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+_)}function ge(T,_){let J=n.get(T);if(T.version>0&&J.__version!==T.version){_e(J,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+_)}let Oe={[yi]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},Xe={[Hn]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ot={[Ah]:i.NEVER,[Rh]:i.ALWAYS,[Ch]:i.LESS,[Pc]:i.LEQUAL,[Th]:i.EQUAL,[Ih]:i.GEQUAL,[wh]:i.GREATER,[Eh]:i.NOTEQUAL};function pt(T,_){if(_.type===Ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===rn||_.magFilter===Ha||_.magFilter===ho||_.magFilter===Gn||_.minFilter===rn||_.minFilter===Ha||_.minFilter===ho||_.minFilter===Gn)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Oe[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Oe[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Oe[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Xe[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Xe[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ot[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Hn||_.minFilter!==ho&&_.minFilter!==Gn||_.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qe(T,_){let J=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let N=_.source,de=d.get(N);de===void 0&&(de={},d.set(N,de));let te=ce(_);if(te!==T.__cacheKey){de[te]===void 0&&(de[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),de[te].usedTimes++;let rt=de[T.__cacheKey];rt!==void 0&&(de[T.__cacheKey].usedTimes--,rt.usedTimes===0&&w(_)),T.__cacheKey=te,T.__webglTexture=de[te].texture}return J}function Ie(T,_,J){return Math.floor(Math.floor(T/J)/_)}function Je(T,_,J,N){let te=T.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,J,N,_.data);else{te.sort((we,Fe)=>we.start-Fe.start);let rt=0;for(let we=1;we<te.length;we++){let Fe=te[rt],ut=te[we],ft=Fe.start+Fe.count,ze=Ie(ut.start,_.width,4),ct=Ie(Fe.start,_.width,4);ut.start<=ft+1&&ze===ct&&Ie(ut.start+ut.count-1,_.width,4)===ze?Fe.count=Math.max(Fe.count,ut.start+ut.count-Fe.start):(++rt,te[rt]=ut)}te.length=rt+1;let Ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let we=0,Fe=te.length;we<Fe;we++){let ut=te[we],ft=Math.floor(ut.start/4),ze=Math.ceil(ut.count/4),ct=ft%_.width,D=Math.floor(ft/_.width),et=ze,$e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,ct,D,et,$e,J,N,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Qe)}}function Y(T,_,J){let N=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(N=i.TEXTURE_3D);let de=qe(T,_),te=_.source;t.bindTexture(N,T.__webglTexture,i.TEXTURE0+J);let rt=n.get(te);if(te.version!==rt.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let Ee=Nt.getPrimaries(Nt.workingColorSpace),Ne=_.colorSpace===ki?null:Nt.getPrimaries(_.colorSpace),Qe=_.colorSpace===ki||Ee===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let we=x(_.image,!1,s.maxTextureSize);we=xe(_,we);let Fe=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),ft=M(_.internalFormat,Fe,ut,_.colorSpace,_.isVideoTexture);pt(N,_);let ze,ct=_.mipmaps,D=_.isVideoTexture!==!0,et=rt.__version===void 0||de===!0,$e=te.dataReady,We=I(_,we);if(_.isDepthTexture)ft=C(_.format===mr,_.type),et&&(D?t.texStorage2D(i.TEXTURE_2D,1,ft,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,ft,we.width,we.height,0,Fe,ut,null));else if(_.isDataTexture)if(ct.length>0){D&&et&&t.texStorage2D(i.TEXTURE_2D,We,ft,ct[0].width,ct[0].height);for(let He=0,Ce=ct.length;He<Ce;He++)ze=ct[He],D?$e&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ze.width,ze.height,Fe,ut,ze.data):t.texImage2D(i.TEXTURE_2D,He,ft,ze.width,ze.height,0,Fe,ut,ze.data);_.generateMipmaps=!1}else D?(et&&t.texStorage2D(i.TEXTURE_2D,We,ft,we.width,we.height),$e&&Je(_,we,Fe,ut)):t.texImage2D(i.TEXTURE_2D,0,ft,we.width,we.height,0,Fe,ut,we.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ft,ct[0].width,ct[0].height,we.depth);for(let He=0,Ce=ct.length;He<Ce;He++)if(ze=ct[He],_.format!==mn)if(Fe!==null)if(D){if($e)if(_.layerUpdates.size>0){let nt=zc(ze.width,ze.height,_.format,_.type);for(let mt of _.layerUpdates){let At=ze.data.subarray(mt*nt/ze.data.BYTES_PER_ELEMENT,(mt+1)*nt/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,mt,ze.width,ze.height,1,Fe,At)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,ze.width,ze.height,we.depth,Fe,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,He,ft,ze.width,ze.height,we.depth,0,ze.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,ze.width,ze.height,we.depth,Fe,ut,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,He,ft,ze.width,ze.height,we.depth,0,Fe,ut,ze.data)}else{D&&et&&t.texStorage2D(i.TEXTURE_2D,We,ft,ct[0].width,ct[0].height);for(let He=0,Ce=ct.length;He<Ce;He++)ze=ct[He],_.format!==mn?Fe!==null?D?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,He,0,0,ze.width,ze.height,Fe,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,He,ft,ze.width,ze.height,0,ze.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?$e&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ze.width,ze.height,Fe,ut,ze.data):t.texImage2D(i.TEXTURE_2D,He,ft,ze.width,ze.height,0,Fe,ut,ze.data)}else if(_.isDataArrayTexture)if(D){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ft,we.width,we.height,we.depth),$e)if(_.layerUpdates.size>0){let He=zc(we.width,we.height,_.format,_.type);for(let Ce of _.layerUpdates){let nt=we.data.subarray(Ce*He/we.data.BYTES_PER_ELEMENT,(Ce+1)*He/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,we.width,we.height,1,Fe,ut,nt)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Fe,ut,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,we.width,we.height,we.depth,0,Fe,ut,we.data);else if(_.isData3DTexture)D?(et&&t.texStorage3D(i.TEXTURE_3D,We,ft,we.width,we.height,we.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Fe,ut,we.data)):t.texImage3D(i.TEXTURE_3D,0,ft,we.width,we.height,we.depth,0,Fe,ut,we.data);else if(_.isFramebufferTexture){if(et)if(D)t.texStorage2D(i.TEXTURE_2D,We,ft,we.width,we.height);else{let He=we.width,Ce=we.height;for(let nt=0;nt<We;nt++)t.texImage2D(i.TEXTURE_2D,nt,ft,He,Ce,0,Fe,ut,null),He>>=1,Ce>>=1}}else if(ct.length>0){if(D&&et){let He=be(ct[0]);t.texStorage2D(i.TEXTURE_2D,We,ft,He.width,He.height)}for(let He=0,Ce=ct.length;He<Ce;He++)ze=ct[He],D?$e&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,Fe,ut,ze):t.texImage2D(i.TEXTURE_2D,He,ft,Fe,ut,ze);_.generateMipmaps=!1}else if(D){if(et){let He=be(we);t.texStorage2D(i.TEXTURE_2D,We,ft,He.width,He.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,ut,we)}else t.texImage2D(i.TEXTURE_2D,0,ft,Fe,ut,we);m(_)&&p(N),rt.__version=te.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function _e(T,_,J){if(_.image.length!==6)return;let N=qe(T,_),de=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+J);let te=n.get(de);if(de.version!==te.__version||N===!0){t.activeTexture(i.TEXTURE0+J);let rt=Nt.getPrimaries(Nt.workingColorSpace),Ee=_.colorSpace===ki?null:Nt.getPrimaries(_.colorSpace),Ne=_.colorSpace===ki||rt===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Qe=_.isCompressedTexture||_.image[0].isCompressedTexture,we=_.image[0]&&_.image[0].isDataTexture,Fe=[];for(let Ce=0;Ce<6;Ce++)!Qe&&!we?Fe[Ce]=x(_.image[Ce],!0,s.maxCubemapSize):Fe[Ce]=we?_.image[Ce].image:_.image[Ce],Fe[Ce]=xe(_,Fe[Ce]);let ut=Fe[0],ft=r.convert(_.format,_.colorSpace),ze=r.convert(_.type),ct=M(_.internalFormat,ft,ze,_.colorSpace),D=_.isVideoTexture!==!0,et=te.__version===void 0||N===!0,$e=de.dataReady,We=I(_,ut);pt(i.TEXTURE_CUBE_MAP,_);let He;if(Qe){D&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ct,ut.width,ut.height);for(let Ce=0;Ce<6;Ce++){He=Fe[Ce].mipmaps;for(let nt=0;nt<He.length;nt++){let mt=He[nt];_.format!==mn?ft!==null?D?$e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,0,0,mt.width,mt.height,ft,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,ct,mt.width,mt.height,0,mt.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,0,0,mt.width,mt.height,ft,ze,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,ct,mt.width,mt.height,0,ft,ze,mt.data)}}}else{if(He=_.mipmaps,D&&et){He.length>0&&We++;let Ce=be(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ct,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(we){D?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Fe[Ce].width,Fe[Ce].height,ft,ze,Fe[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ct,Fe[Ce].width,Fe[Ce].height,0,ft,ze,Fe[Ce].data);for(let nt=0;nt<He.length;nt++){let At=He[nt].image[Ce].image;D?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,0,0,At.width,At.height,ft,ze,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,ct,At.width,At.height,0,ft,ze,At.data)}}else{D?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ft,ze,Fe[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ct,ft,ze,Fe[Ce]);for(let nt=0;nt<He.length;nt++){let mt=He[nt];D?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,0,0,ft,ze,mt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,ct,ft,ze,mt.image[Ce])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),te.__version=de.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function G(T,_,J,N,de,te){let rt=r.convert(J.format,J.colorSpace),Ee=r.convert(J.type),Ne=M(J.internalFormat,rt,Ee,J.colorSpace),Qe=n.get(_),we=n.get(J);if(we.__renderTarget=_,!Qe.__hasExternalTextures){let Fe=Math.max(1,_.width>>te),ut=Math.max(1,_.height>>te);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,te,Ne,Fe,ut,_.depth,0,rt,Ee,null):t.texImage2D(de,te,Ne,Fe,ut,0,rt,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,de,we.__webglTexture,0,he(_)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,de,we.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(T,_,J){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let N=_.depthTexture,de=N&&N.isDepthTexture?N.type:null,te=C(_.stencilBuffer,de),rt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=he(_);ae(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,te,_.width,_.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,te,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,T)}else{let N=_.textures;for(let de=0;de<N.length;de++){let te=N[de],rt=r.convert(te.format,te.colorSpace),Ee=r.convert(te.type),Ne=M(te.internalFormat,rt,Ee,te.colorSpace),Qe=he(_);J&&ae(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Ne,_.width,_.height):ae(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Ne,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function L(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(_.depthTexture);N.__renderTarget=_,(!N.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ue(_.depthTexture,0);let de=N.__webglTexture,te=he(_);if(_.depthTexture.format===tr)ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(_.depthTexture.format===mr)ae(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function X(T){let _=n.get(T),J=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let N=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),N){let de=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,N.removeEventListener("dispose",de)};N.addEventListener("dispose",de),_.__depthDisposeCallback=de}_.__boundDepthTexture=N}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let N=T.texture.mipmaps;N&&N.length>0?L(_.__webglFramebuffer[0],T):L(_.__webglFramebuffer,T)}else if(J){_.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[N]),_.__webglDepthbuffer[N]===void 0)_.__webglDepthbuffer[N]=i.createRenderbuffer(),ie(_.__webglDepthbuffer[N],T,!1);else{let de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,te)}}else{let N=T.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ie(_.__webglDepthbuffer,T,!1);else{let de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,_,J){let N=n.get(T);_!==void 0&&G(N.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&X(T)}function se(T){let _=T.texture,J=n.get(T),N=n.get(_);T.addEventListener("dispose",P);let de=T.textures,te=T.isWebGLCubeRenderTarget===!0,rt=de.length>1;if(rt||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=_.version,o.memory.textures++),te){J.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(_.mipmaps&&_.mipmaps.length>0){J.__webglFramebuffer[Ee]=[];for(let Ne=0;Ne<_.mipmaps.length;Ne++)J.__webglFramebuffer[Ee][Ne]=i.createFramebuffer()}else J.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ee=0;Ee<_.mipmaps.length;Ee++)J.__webglFramebuffer[Ee]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(rt)for(let Ee=0,Ne=de.length;Ee<Ne;Ee++){let Qe=n.get(de[Ee]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ae(T)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ee=0;Ee<de.length;Ee++){let Ne=de[Ee];J.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ee]);let Qe=r.convert(Ne.format,Ne.colorSpace),we=r.convert(Ne.type),Fe=M(Ne.internalFormat,Qe,we,Ne.colorSpace,T.isXRRenderTarget===!0),ut=he(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Fe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(J.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),pt(i.TEXTURE_CUBE_MAP,_);for(let Ee=0;Ee<6;Ee++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ne=0;Ne<_.mipmaps.length;Ne++)G(J.__webglFramebuffer[Ee][Ne],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ne);else G(J.__webglFramebuffer[Ee],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let Ee=0,Ne=de.length;Ee<Ne;Ee++){let Qe=de[Ee],we=n.get(Qe),Fe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Fe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,we.__webglTexture),pt(Fe,Qe),G(J.__webglFramebuffer,T,Qe,i.COLOR_ATTACHMENT0+Ee,Fe,0),m(Qe)&&p(Fe)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,N.__webglTexture),pt(Ee,_),_.mipmaps&&_.mipmaps.length>0)for(let Ne=0;Ne<_.mipmaps.length;Ne++)G(J.__webglFramebuffer[Ne],T,_,i.COLOR_ATTACHMENT0,Ee,Ne);else G(J.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Ee,0);m(_)&&p(Ee),t.unbindTexture()}T.depthBuffer&&X(T)}function Z(T){let _=T.textures;for(let J=0,N=_.length;J<N;J++){let de=_[J];if(m(de)){let te=S(T),rt=n.get(de).__webglTexture;t.bindTexture(te,rt),p(te),t.unbindTexture()}}}let y=[],W=[];function pe(T){if(T.samples>0){if(ae(T)===!1){let _=T.textures,J=T.width,N=T.height,de=i.COLOR_BUFFER_BIT,te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(T),Ee=_.length>1;if(Ee)for(let Qe=0;Qe<_.length;Qe++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let Ne=T.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Qe=0;Qe<_.length;Qe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Qe]);let we=n.get(_[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,J,N,0,0,J,N,de,i.NEAREST),f===!0&&(y.length=0,W.length=0,y.push(i.COLOR_ATTACHMENT0+Qe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(y.push(te),W.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Qe=0;Qe<_.length;Qe++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Qe]);let we=n.get(_[Qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&f){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function he(T){return Math.min(s.maxSamples,T.samples)}function ae(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ge(T){let _=o.render.frame;l.get(T)!==_&&(l.set(T,_),T.update())}function xe(T,_){let J=T.colorSpace,N=T.format,de=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||J!==Cs&&J!==ki&&(Nt.getTransfer(J)===Ot?(N!==mn||de!==pi)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",J)),_}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=j,this.setTexture2D=ue,this.setTexture2DArray=oe,this.setTexture3D=De,this.setTextureCube=ge,this.rebindTextures=le,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ae}function Fg(i,e){function t(n,s=ki){let r,o=Nt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Rc)return i.RGB;if(n===mn)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===za)return i.RED_INTEGER;if(n===ka)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Wa||n===Ka||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Qa||n===ef||n===tf||n===nf||n===sf||n===rf||n===of||n===af||n===ff||n===cf||n===lf||n===hf||n===uf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ef)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===of)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===af)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ff)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uf)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===df||n===pf||n===mf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===df)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===xf||n===_f||n===yf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_f)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:Lg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",f=1,c=null,l=null,h=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Qc,p={},S=t.getContextAttributes(),M=null,C=null,I=[],E=[],P=new Ye,H=null,w=new Sn;w.viewport=new Kt;let v=new Sn;v.viewport=new Kt;let F=[w,v],j=new Ca,V=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _e=I[Y];return _e===void 0&&(_e=new fr,I[Y]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Y){let _e=I[Y];return _e===void 0&&(_e=new fr,I[Y]=_e),_e.getGripSpace()},this.getHand=function(Y){let _e=I[Y];return _e===void 0&&(_e=new fr,I[Y]=_e),_e.getHandSpace()};function ue(Y){let _e=E.indexOf(Y.inputSource);if(_e===-1)return;let G=I[_e];G!==void 0&&(G.update(Y.inputSource,Y.frame,c||o),G.dispatchEvent({type:Y.type,data:Y.inputSource}))}function oe(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",De);for(let Y=0;Y<I.length;Y++){let _e=E[Y];_e!==null&&(E[Y]=null,I[Y].disconnect(_e))}V=null,ce=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(M),u=null,d=null,h=null,s=null,C=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",De),S.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,ie=null,L=null;S.depth&&(L=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=S.stencil?mr:tr,ie=S.stencil?pr:hs);let X={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(X),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new jn(d.textureWidth,d.textureHeight,{format:mn,type:pi,depthTexture:new Jr(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let G={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),C=new jn(u.framebufferWidth,u.framebufferHeight,{format:mn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(f),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function De(Y){for(let _e=0;_e<Y.removed.length;_e++){let G=Y.removed[_e],ie=E.indexOf(G);ie>=0&&(E[ie]=null,I[ie].disconnect(G))}for(let _e=0;_e<Y.added.length;_e++){let G=Y.added[_e],ie=E.indexOf(G);if(ie===-1){for(let X=0;X<I.length;X++)if(X>=E.length){E.push(G),ie=X;break}else if(E[X]===null){E[X]=G,ie=X;break}if(ie===-1)break}let L=I[ie];L&&L.connect(G)}}let ge=new k,Oe=new k;function Xe(Y,_e,G){ge.setFromMatrixPosition(_e.matrixWorld),Oe.setFromMatrixPosition(G.matrixWorld);let ie=ge.distanceTo(Oe),L=_e.projectionMatrix.elements,X=G.projectionMatrix.elements,le=L[14]/(L[10]-1),se=L[14]/(L[10]+1),Z=(L[9]+1)/L[5],y=(L[9]-1)/L[5],W=(L[8]-1)/L[0],pe=(X[8]+1)/X[0],he=le*W,ae=le*pe,Ge=ie/(-W+pe),xe=Ge*-W;if(_e.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xe),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),L[10]===-1)Y.projectionMatrix.copy(_e.projectionMatrix),Y.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let be=le+Ge,T=se+Ge,_=he-xe,J=ae+(ie-xe),N=Z*se/T*be,de=y*se/T*be;Y.projectionMatrix.makePerspective(_,J,N,de,be,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,_e){_e===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_e.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _e=Y.near,G=Y.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(G=m.depthFar)),j.near=v.near=w.near=_e,j.far=v.far=w.far=G,(V!==j.near||ce!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),V=j.near,ce=j.far),j.layers.mask=Y.layers.mask|6,w.layers.mask=j.layers.mask&3,v.layers.mask=j.layers.mask&5;let ie=Y.parent,L=j.cameras;ot(j,ie);for(let X=0;X<L.length;X++)ot(L[X],ie);L.length===2?Xe(j,w,v):j.projectionMatrix.copy(w.projectionMatrix),pt(Y,j,ie)};function pt(Y,_e,G){G===null?Y.matrix.copy(_e.matrixWorld):(Y.matrix.copy(G.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_e.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_e.projectionMatrix),Y.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(d===null&&u===null))return f},this.setFoveation=function(Y){f=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(Y){return p[Y]};let qe=null;function Ie(Y,_e){if(l=_e.getViewerPose(c||o),g=_e,l!==null){let G=l.views;u!==null&&(e.setRenderTargetFramebuffer(C,u.framebuffer),e.setRenderTarget(C));let ie=!1;G.length!==j.cameras.length&&(j.cameras.length=0,ie=!0);for(let se=0;se<G.length;se++){let Z=G[se],y=null;if(u!==null)y=u.getViewport(Z);else{let pe=h.getViewSubImage(d,Z);y=pe.viewport,se===0&&(e.setRenderTargetTextures(C,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(C))}let W=F[se];W===void 0&&(W=new Sn,W.layers.enable(se),W.viewport=new Kt,F[se]=W),W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Z.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(y.x,y.y,y.width,y.height),se===0&&(j.matrix.copy(W.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ie===!0&&j.cameras.push(W)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let se=h.getDepthInformation(G[0]);se&&se.isValid&&se.texture&&m.init(se,s.renderState)}if(L&&L.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let se=0;se<G.length;se++){let Z=G[se].camera;if(Z){let y=p[Z];y||(y=new jr,p[Z]=y);let W=h.getCameraImage(Z);y.sourceTexture=W}}}}for(let G=0;G<I.length;G++){let ie=E[G],L=I[G];ie!==null&&L!==void 0&&L.update(ie,_e,c||o)}qe&&qe(Y,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Je=new fu;Je.setAnimationLoop(Ie),this.setAnimationLoop=function(Y){qe=Y},this.dispose=function(){}}},Ns=new ui,Hg=new en;function Ug(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,C)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?f(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,C=S.envMapRotation;M&&(m.envMap.value=M,Ns.copy(C),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ns)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function f(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(S,M){let C=M.program;n.uniformBlockBinding(S,C)}function c(S,M){let C=s[S.id];C===void 0&&(g(S),C=l(S),s[S.id]=C,S.addEventListener("dispose",m));let I=M.program;n.updateUBOMapping(S,I);let E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function l(S){let M=h();S.__bindingPointIndex=M;let C=i.createBuffer(),I=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,C),C}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],C=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,P=C.length;E<P;E++){let H=Array.isArray(C[E])?C[E]:[C[E]];for(let w=0,v=H.length;w<v;w++){let F=H[w];if(u(F,E,w,I)===!0){let j=F.__offset,V=Array.isArray(F.value)?F.value:[F.value],ce=0;for(let ue=0;ue<V.length;ue++){let oe=V[ue],De=x(oe);typeof oe=="number"||typeof oe=="boolean"?(F.__data[0]=oe,i.bufferSubData(i.UNIFORM_BUFFER,j+ce,F.__data)):oe.isMatrix3?(F.__data[0]=oe.elements[0],F.__data[1]=oe.elements[1],F.__data[2]=oe.elements[2],F.__data[3]=0,F.__data[4]=oe.elements[3],F.__data[5]=oe.elements[4],F.__data[6]=oe.elements[5],F.__data[7]=0,F.__data[8]=oe.elements[6],F.__data[9]=oe.elements[7],F.__data[10]=oe.elements[8],F.__data[11]=0):(oe.toArray(F.__data,ce),ce+=De.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,M,C,I){let E=S.value,P=M+"_"+C;if(I[P]===void 0)return typeof E=="number"||typeof E=="boolean"?I[P]=E:I[P]=E.clone(),!0;{let H=I[P];if(typeof E=="number"||typeof E=="boolean"){if(H!==E)return I[P]=E,!0}else if(H.equals(E)===!1)return H.copy(E),!0}return!1}function g(S){let M=S.uniforms,C=0,I=16;for(let P=0,H=M.length;P<H;P++){let w=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,F=w.length;v<F;v++){let j=w[v],V=Array.isArray(j.value)?j.value:[j.value];for(let ce=0,ue=V.length;ce<ue;ce++){let oe=V[ce],De=x(oe),ge=C%I,Oe=ge%De.boundary,Xe=ge+Oe;C+=Oe,Xe!==0&&I-Xe<De.storage&&(C+=I-Xe),j.__data=new Float32Array(De.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=C,C+=De.storage}}}let E=C%I;return E>0&&(C+=I-E),S.__size=C,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Mt("WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let C=o.indexOf(M.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:f,update:c,dispose:p}}var Gg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Vi=null;function zg(){return Vi===null&&(Vi=new Qn(Gg,32,32,ka,zi),Vi.minFilter=rn,Vi.magFilter=rn,Vi.wrapS=_i,Vi.wrapT=_i,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Sf=class{constructor(e={}){let{canvas:t=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Set([Va,Xa,za]),x=new Set([pi,hs,dr,pr,Oa,Ga]),m=new Uint32Array(4),p=new Int32Array(4),S=null,M=null,C=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1;this._outputColorSpace=Xn;let H=0,w=0,v=null,F=-1,j=null,V=new Kt,ce=new Kt,ue=null,oe=new Ft(0),De=0,ge=t.width,Oe=t.height,Xe=1,ot=null,pt=null,qe=new Kt(0,0,ge,Oe),Ie=new Kt(0,0,ge,Oe),Je=!1,Y=new lr,_e=!1,G=!1,ie=new en,L=new k,X=new Kt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Z(){return v===null?Xe:1}let y=n;function W(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",nt,!1),y===null){let z="webgl2";if(y=W(z,A),y===null)throw W(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let pe,he,ae,Ge,xe,be,T,_,J,N,de,te,rt,Ee,Ne,Qe,we,Fe,ut,ft,ze,ct,D,et;function $e(){pe=new im(y),pe.init(),ct=new Fg(y,pe),he=new q0(y,pe,e,ct),ae=new Pg(y,pe),he.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Ge=new om(y),xe=new yg,be=new Dg(y,pe,ae,xe,he,ct,Ge),T=new J0(E),_=new nm(E),J=new lp(y),D=new W0(y,J),N=new sm(y,J,Ge,D),de=new fm(y,N,J,Ge),ut=new am(y,he,be),Qe=new Z0(xe),te=new _g(E,T,_,pe,he,D,Qe),rt=new Ug(E,xe),Ee=new bg,Ne=new wg(pe),Fe=new Y0(E,T,_,ae,de,u,f),we=new Rg(E,de,he),et=new Og(y,Ge,he,ae),ft=new K0(y,pe,Ge),ze=new rm(y,pe,Ge),Ge.programs=te.programs,E.capabilities=he,E.extensions=pe,E.properties=xe,E.renderLists=Ee,E.shadowMap=we,E.state=ae,E.info=Ge}$e();let We=new el(E,y);this.xr=We,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(A){A!==void 0&&(Xe=A,this.setSize(ge,Oe,!1))},this.getSize=function(A){return A.set(ge,Oe)},this.setSize=function(A,z,ne=!0){if(We.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Oe=z,t.width=Math.floor(A*Xe),t.height=Math.floor(z*Xe),ne===!0&&(t.style.width=A+"px",t.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ge*Xe,Oe*Xe).floor()},this.setDrawingBufferSize=function(A,z,ne){ge=A,Oe=z,Xe=ne,t.width=Math.floor(A*ne),t.height=Math.floor(z*ne),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(qe)},this.setViewport=function(A,z,ne,re){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,z,ne,re),ae.viewport(V.copy(qe).multiplyScalar(Xe).round())},this.getScissor=function(A){return A.copy(Ie)},this.setScissor=function(A,z,ne,re){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,z,ne,re),ae.scissor(ce.copy(Ie).multiplyScalar(Xe).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(A){ae.setScissorTest(Je=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,ne=!0){let re=0;if(A){let q=!1;if(v!==null){let Ve=v.texture.format;q=g.has(Ve)}if(q){let Ve=v.texture.type,it=x.has(Ve),b=Fe.getClearColor(),R=Fe.getClearAlpha(),U=b.r,K=b.g,ee=b.b;it?(m[0]=U,m[1]=K,m[2]=ee,m[3]=R,y.clearBufferuiv(y.COLOR,0,m)):(p[0]=U,p[1]=K,p[2]=ee,p[3]=R,y.clearBufferiv(y.COLOR,0,p))}else re|=y.COLOR_BUFFER_BIT}z&&(re|=y.DEPTH_BUFFER_BIT),ne&&(re|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",nt,!1),Fe.dispose(),Ee.dispose(),Ne.dispose(),xe.dispose(),T.dispose(),_.dispose(),de.dispose(),D.dispose(),et.dispose(),te.dispose(),We.dispose(),We.removeEventListener("sessionstart",yn),We.removeEventListener("sessionend",Ht),tn.stop()};function He(A){A.preventDefault(),Lc("WebGLRenderer: Context Lost."),P=!0}function Ce(){Lc("WebGLRenderer: Context Restored."),P=!1;let A=Ge.autoReset,z=we.enabled,ne=we.autoUpdate,re=we.needsUpdate,q=we.type;$e(),Ge.autoReset=A,we.enabled=z,we.autoUpdate=ne,we.needsUpdate=re,we.type=q}function nt(A){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function mt(A){let z=A.target;z.removeEventListener("dispose",mt),At(z)}function At(A){Ct(A),xe.remove(A)}function Ct(A){let z=xe.get(A).programs;z!==void 0&&(z.forEach(function(ne){te.releaseProgram(ne)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,ne,re,q,Ve){z===null&&(z=le);let it=q.isMesh&&q.matrixWorld.determinant()<0,b=yt(A,z,ne,re,q);ae.setMaterial(re,it);let R=ne.index,U=1;if(re.wireframe===!0){if(R=N.getWireframeAttribute(ne),R===void 0)return;U=2}let K=ne.drawRange,ee=ne.attributes.position,Se=K.start*U,Re=(K.start+K.count)*U;Ve!==null&&(Se=Math.max(Se,Ve.start*U),Re=Math.min(Re,(Ve.start+Ve.count)*U)),R!==null?(Se=Math.max(Se,0),Re=Math.min(Re,R.count)):ee!=null&&(Se=Math.max(Se,0),Re=Math.min(Re,ee.count));let ht=Re-Se;if(ht<0||ht===1/0)return;D.setup(q,re,b,ne,R);let Ze,je=ft;if(R!==null&&(Ze=J.get(R),je=ze,je.setIndex(Ze)),q.isMesh)re.wireframe===!0?(ae.setLineWidth(re.wireframeLinewidth*Z()),je.setMode(y.LINES)):je.setMode(y.TRIANGLES);else if(q.isLine){let ye=re.linewidth;ye===void 0&&(ye=1),ae.setLineWidth(ye*Z()),q.isLineSegments?je.setMode(y.LINES):q.isLineLoop?je.setMode(y.LINE_LOOP):je.setMode(y.LINE_STRIP)}else q.isPoints?je.setMode(y.POINTS):q.isSprite&&je.setMode(y.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ir("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))je.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ye=q._multiDrawStarts,Ue=q._multiDrawCounts,Ae=q._multiDrawCount,st=R?J.get(R).bytesPerElement:1,bt=xe.get(re).currentProgram.getUniforms();for(let B=0;B<Ae;B++)bt.setValue(y,"_gl_DrawID",B),je.render(ye[B]/st,Ue[B])}else if(q.isInstancedMesh)je.renderInstances(Se,ht,q.count);else if(ne.isInstancedBufferGeometry){let ye=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,ye);je.renderInstances(Se,ht,Ue)}else je.render(Se,ht)};function zt(A,z,ne){A.transparent===!0&&A.side===hn&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,Te(A,z,ne),A.side=Li,A.needsUpdate=!0,Te(A,z,ne),A.side=hn):Te(A,z,ne)}this.compile=function(A,z,ne=null){ne===null&&(ne=A),M=Ne.get(ne),M.init(z),I.push(M),ne.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==ne&&A.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights();let re=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ve=q.material;if(Ve)if(Array.isArray(Ve))for(let it=0;it<Ve.length;it++){let b=Ve[it];zt(b,ne,q),re.add(b)}else zt(Ve,ne,q),re.add(Ve)}),M=I.pop(),re},this.compileAsync=function(A,z,ne=null){let re=this.compile(A,z,ne);return new Promise(q=>{function Ve(){if(re.forEach(function(it){xe.get(it).currentProgram.isReady()&&re.delete(it)}),re.size===0){q(A);return}setTimeout(Ve,10)}pe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Lt=null;function Xt(A){Lt&&Lt(A)}function yn(){tn.stop()}function Ht(){tn.start()}let tn=new fu;tn.setAnimationLoop(Xt),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(A){Lt=A,We.setAnimationLoop(A),A===null?tn.stop():tn.start()},We.addEventListener("sessionstart",yn),We.addEventListener("sessionend",Ht),this.render=function(A,z){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(A,z,this);if(z!==void 0&&z.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(z),z=We.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,z,v),M=Ne.get(A,I.length),M.init(z),I.push(M),ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(ie,li,z.reversedDepth),G=this.localClippingEnabled,_e=Qe.init(this.clippingPlanes,G),S=Ee.get(A,C.length),S.init(),C.push(S),We.enabled===!0&&We.isPresenting===!0){let Ve=E.xr.getDepthSensingMesh();Ve!==null&&wn(Ve,z,-1/0,E.sortObjects)}wn(A,z,0,E.sortObjects),S.finish(),E.sortObjects===!0&&S.sort(ot,pt),se=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,se&&Fe.addToRenderList(S,A),this.info.render.frame++,_e===!0&&Qe.beginShadows();let ne=M.state.shadowsArray;we.render(ne,A,z),_e===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=S.opaque,q=S.transmissive;if(M.setupLights(),z.isArrayCamera){let Ve=z.cameras;if(q.length>0)for(let it=0,b=Ve.length;it<b;it++){let R=Ve[it];Zt(re,q,A,R)}se&&Fe.render(A);for(let it=0,b=Ve.length;it<b;it++){let R=Ve[it];qt(S,A,R,R.viewport)}}else q.length>0&&Zt(re,q,A,z),se&&Fe.render(A),qt(S,A,z);v!==null&&w===0&&(be.updateMultisampleRenderTarget(v),be.updateRenderTargetMipmap(v)),A.isScene===!0&&A.onAfterRender(E,A,z),D.resetDefaultState(),F=-1,j=null,I.pop(),I.length>0?(M=I[I.length-1],_e===!0&&Qe.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?S=C[C.length-1]:S=null};function wn(A,z,ne,re){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){re&&X.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ie);let it=de.update(A),b=A.material;b.visible&&S.push(A,it,b,ne,X.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){let it=de.update(A),b=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),X.copy(A.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),X.copy(it.boundingSphere.center)),X.applyMatrix4(A.matrixWorld).applyMatrix4(ie)),Array.isArray(b)){let R=it.groups;for(let U=0,K=R.length;U<K;U++){let ee=R[U],Se=b[ee.materialIndex];Se&&Se.visible&&S.push(A,it,Se,ne,X.z,ee)}}else b.visible&&S.push(A,it,b,ne,X.z,null)}}let Ve=A.children;for(let it=0,b=Ve.length;it<b;it++)wn(Ve[it],z,ne,re)}function qt(A,z,ne,re){let{opaque:q,transmissive:Ve,transparent:it}=A;M.setupLightsView(ne),_e===!0&&Qe.setGlobalState(E.clippingPlanes,ne),re&&ae.viewport(V.copy(re)),q.length>0&&ke(q,z,ne),Ve.length>0&&ke(Ve,z,ne),it.length>0&&ke(it,z,ne),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Zt(A,z,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[re.id]===void 0&&(M.state.transmissionRenderTarget[re.id]=new jn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?zi:pi,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let Ve=M.state.transmissionRenderTarget[re.id],it=re.viewport||V;Ve.setSize(it.z*E.transmissionResolutionScale,it.w*E.transmissionResolutionScale);let b=E.getRenderTarget(),R=E.getActiveCubeFace(),U=E.getActiveMipmapLevel();E.setRenderTarget(Ve),E.getClearColor(oe),De=E.getClearAlpha(),De<1&&E.setClearColor(16777215,.5),E.clear(),se&&Fe.render(ne);let K=E.toneMapping;E.toneMapping=Gi;let ee=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),M.setupLightsView(re),_e===!0&&Qe.setGlobalState(E.clippingPlanes,re),ke(A,ne,re),be.updateMultisampleRenderTarget(Ve),be.updateRenderTargetMipmap(Ve),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Re=0,ht=z.length;Re<ht;Re++){let Ze=z[Re],{object:je,geometry:ye,material:Ue,group:Ae}=Ze;if(Ue.side===hn&&je.layers.test(re.layers)){let st=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,$(je,ne,re,ye,Ue,Ae),Ue.side=st,Ue.needsUpdate=!0,Se=!0}}Se===!0&&(be.updateMultisampleRenderTarget(Ve),be.updateRenderTargetMipmap(Ve))}E.setRenderTarget(b,R,U),E.setClearColor(oe,De),ee!==void 0&&(re.viewport=ee),E.toneMapping=K}function ke(A,z,ne){let re=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Ve=A.length;q<Ve;q++){let it=A[q],{object:b,geometry:R,group:U}=it,K=it.material;K.allowOverride===!0&&re!==null&&(K=re),b.layers.test(ne.layers)&&$(b,z,ne,R,K,U)}}function $(A,z,ne,re,q,Ve){A.onBeforeRender(E,z,ne,re,q,Ve),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,z,ne,re,A,Ve),q.transparent===!0&&q.side===hn&&q.forceSinglePass===!1?(q.side=Bn,q.needsUpdate=!0,E.renderBufferDirect(ne,z,re,q,A,Ve),q.side=Li,q.needsUpdate=!0,E.renderBufferDirect(ne,z,re,q,A,Ve),q.side=hn):E.renderBufferDirect(ne,z,re,q,A,Ve),A.onAfterRender(E,z,ne,re,q,Ve)}function Te(A,z,ne){z.isScene!==!0&&(z=le);let re=xe.get(A),q=M.state.lights,Ve=M.state.shadowsArray,it=q.state.version,b=te.getParameters(A,q.state,Ve,z,ne),R=te.getProgramCacheKey(b),U=re.programs;re.environment=A.isMeshStandardMaterial?z.environment:null,re.fog=z.fog,re.envMap=(A.isMeshStandardMaterial?_:T).get(A.envMap||re.environment),re.envMapRotation=re.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,U===void 0&&(A.addEventListener("dispose",mt),U=new Map,re.programs=U);let K=U.get(R);if(K!==void 0){if(re.currentProgram===K&&re.lightsStateVersion===it)return _t(A,b),K}else b.uniforms=te.getUniforms(A),A.onBeforeCompile(b,E),K=te.acquireProgram(b,R),U.set(R,K),re.uniforms=b.uniforms;let ee=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Qe.uniform),_t(A,b),re.needsLights=Et(A),re.lightsStateVersion=it,re.needsLights&&(ee.ambientLightColor.value=q.state.ambient,ee.lightProbe.value=q.state.probe,ee.directionalLights.value=q.state.directional,ee.directionalLightShadows.value=q.state.directionalShadow,ee.spotLights.value=q.state.spot,ee.spotLightShadows.value=q.state.spotShadow,ee.rectAreaLights.value=q.state.rectArea,ee.ltc_1.value=q.state.rectAreaLTC1,ee.ltc_2.value=q.state.rectAreaLTC2,ee.pointLights.value=q.state.point,ee.pointLightShadows.value=q.state.pointShadow,ee.hemisphereLights.value=q.state.hemi,ee.directionalShadowMap.value=q.state.directionalShadowMap,ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ee.spotShadowMap.value=q.state.spotShadowMap,ee.spotLightMatrix.value=q.state.spotLightMatrix,ee.spotLightMap.value=q.state.spotLightMap,ee.pointShadowMap.value=q.state.pointShadowMap,ee.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=K,re.uniformsList=null,K}function gt(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=xr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function _t(A,z){let ne=xe.get(A);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function yt(A,z,ne,re,q){z.isScene!==!0&&(z=le),be.resetTextureUnits();let Ve=z.fog,it=re.isMeshStandardMaterial?z.environment:null,b=v===null?E.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Cs,R=(re.isMeshStandardMaterial?_:T).get(re.envMap||it),U=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,K=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),ee=!!ne.morphAttributes.position,Se=!!ne.morphAttributes.normal,Re=!!ne.morphAttributes.color,ht=Gi;re.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(ht=E.toneMapping);let Ze=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,je=Ze!==void 0?Ze.length:0,ye=xe.get(re),Ue=M.state.lights;if(_e===!0&&(G===!0||A!==j)){let Be=A===j&&re.id===F;Qe.setState(re,A,Be)}let Ae=!1;re.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==Ue.state.version||ye.outputColorSpace!==b||q.isBatchedMesh&&ye.batching===!1||!q.isBatchedMesh&&ye.batching===!0||q.isBatchedMesh&&ye.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ye.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ye.instancing===!1||!q.isInstancedMesh&&ye.instancing===!0||q.isSkinnedMesh&&ye.skinning===!1||!q.isSkinnedMesh&&ye.skinning===!0||q.isInstancedMesh&&ye.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ye.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ye.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ye.instancingMorph===!1&&q.morphTexture!==null||ye.envMap!==R||re.fog===!0&&ye.fog!==Ve||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Qe.numPlanes||ye.numIntersection!==Qe.numIntersection)||ye.vertexAlphas!==U||ye.vertexTangents!==K||ye.morphTargets!==ee||ye.morphNormals!==Se||ye.morphColors!==Re||ye.toneMapping!==ht||ye.morphTargetsCount!==je)&&(Ae=!0):(Ae=!0,ye.__version=re.version);let st=ye.currentProgram;Ae===!0&&(st=Te(re,z,q));let bt=!1,B=!1,O=!1,fe=st.getUniforms(),ve=ye.uniforms;if(ae.useProgram(st.program)&&(bt=!0,B=!0,O=!0),re.id!==F&&(F=re.id,B=!0),bt||j!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(y,"projectionMatrix",A.projectionMatrix),fe.setValue(y,"viewMatrix",A.matrixWorldInverse);let Le=fe.map.cameraPosition;Le!==void 0&&Le.setValue(y,L.setFromMatrixPosition(A.matrixWorld)),he.logarithmicDepthBuffer&&fe.setValue(y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&fe.setValue(y,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,B=!0,O=!0)}if(q.isSkinnedMesh){fe.setOptional(y,q,"bindMatrix"),fe.setOptional(y,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),fe.setValue(y,"boneTexture",Be.boneTexture,be))}q.isBatchedMesh&&(fe.setOptional(y,q,"batchingTexture"),fe.setValue(y,"batchingTexture",q._matricesTexture,be),fe.setOptional(y,q,"batchingIdTexture"),fe.setValue(y,"batchingIdTexture",q._indirectTexture,be),fe.setOptional(y,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(y,"batchingColorTexture",q._colorsTexture,be));let Q=ne.morphAttributes;if((Q.position!==void 0||Q.normal!==void 0||Q.color!==void 0)&&ut.update(q,ne,st),(B||ye.receiveShadow!==q.receiveShadow)&&(ye.receiveShadow=q.receiveShadow,fe.setValue(y,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(ve.envMap.value=R,ve.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&z.environment!==null&&(ve.envMapIntensity.value=z.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=zg()),B&&(fe.setValue(y,"toneMappingExposure",E.toneMappingExposure),ye.needsLights&&Pt(ve,O),Ve&&re.fog===!0&&rt.refreshFogUniforms(ve,Ve),rt.refreshMaterialUniforms(ve,re,Xe,Oe,M.state.transmissionRenderTarget[A.id]),xr.upload(y,gt(ye),ve,be)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(xr.upload(y,gt(ye),ve,be),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&fe.setValue(y,"center",q.center),fe.setValue(y,"modelViewMatrix",q.modelViewMatrix),fe.setValue(y,"normalMatrix",q.normalMatrix),fe.setValue(y,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Be=re.uniformsGroups;for(let Le=0,me=Be.length;Le<me;Le++){let Pe=Be[Le];et.update(Pe,st),et.bind(Pe,st)}}return st}function Pt(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Et(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(A,z,ne){let re=xe.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),xe.get(A.texture).__webglTexture=z,xe.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ne,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let ne=xe.get(A);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0};let sn=y.createFramebuffer();this.setRenderTarget=function(A,z=0,ne=0){v=A,H=z,w=ne;let re=!0,q=null,Ve=!1,it=!1;if(A){let R=xe.get(A);if(R.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(y.FRAMEBUFFER,null),re=!1;else if(R.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(R.__hasExternalTextures)be.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(R.__boundDepthTexture!==ee){if(ee!==null&&xe.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let U=A.texture;(U.isData3DTexture||U.isDataArrayTexture||U.isCompressedArrayTexture)&&(it=!0);let K=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(K[z])?q=K[z][ne]:q=K[z],Ve=!0):A.samples>0&&be.useMultisampledRTT(A)===!1?q=xe.get(A).__webglMultisampledFramebuffer:Array.isArray(K)?q=K[ne]:q=K,V.copy(A.viewport),ce.copy(A.scissor),ue=A.scissorTest}else V.copy(qe).multiplyScalar(Xe).floor(),ce.copy(Ie).multiplyScalar(Xe).floor(),ue=Je;if(ne!==0&&(q=sn),ae.bindFramebuffer(y.FRAMEBUFFER,q)&&re&&ae.drawBuffers(A,q),ae.viewport(V),ae.scissor(ce),ae.setScissorTest(ue),Ve){let R=xe.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+z,R.__webglTexture,ne)}else if(it){let R=z;for(let U=0;U<A.textures.length;U++){let K=xe.get(A.textures[U]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+U,K.__webglTexture,ne,R)}}else if(A!==null&&ne!==0){let R=xe.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,R.__webglTexture,ne)}F=-1},this.readRenderTargetPixels=function(A,z,ne,re,q,Ve,it,b=0){if(!(A&&A.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&it!==void 0&&(R=R[it]),R){ae.bindFramebuffer(y.FRAMEBUFFER,R);try{let U=A.textures[b],K=U.format,ee=U.type;if(!he.textureFormatReadable(K)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(ee)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-re&&ne>=0&&ne<=A.height-q&&(A.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+b),y.readPixels(z,ne,re,q,ct.convert(K),ct.convert(ee),Ve))}finally{let U=v!==null?xe.get(v).__webglFramebuffer:null;ae.bindFramebuffer(y.FRAMEBUFFER,U)}}},this.readRenderTargetPixelsAsync=async function(A,z,ne,re,q,Ve,it,b=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&it!==void 0&&(R=R[it]),R)if(z>=0&&z<=A.width-re&&ne>=0&&ne<=A.height-q){ae.bindFramebuffer(y.FRAMEBUFFER,R);let U=A.textures[b],K=U.format,ee=U.type;if(!he.textureFormatReadable(K))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Se),y.bufferData(y.PIXEL_PACK_BUFFER,Ve.byteLength,y.STREAM_READ),A.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+b),y.readPixels(z,ne,re,q,ct.convert(K),ct.convert(ee),0);let Re=v!==null?xe.get(v).__webglFramebuffer:null;ae.bindFramebuffer(y.FRAMEBUFFER,Re);let ht=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Ph(y,ht,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Se),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Ve),y.deleteBuffer(Se),y.deleteSync(ht),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,ne=0){let re=Math.pow(2,-ne),q=Math.floor(A.image.width*re),Ve=Math.floor(A.image.height*re),it=z!==null?z.x:0,b=z!==null?z.y:0;be.setTexture2D(A,0),y.copyTexSubImage2D(y.TEXTURE_2D,ne,0,0,it,b,q,Ve),ae.unbindTexture()};let Jt=y.createFramebuffer(),Yt=y.createFramebuffer();this.copyTextureToTexture=function(A,z,ne=null,re=null,q=0,Ve=null){Ve===null&&(q!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=q,q=0):Ve=0);let it,b,R,U,K,ee,Se,Re,ht,Ze=A.isCompressedTexture?A.mipmaps[Ve]:A.image;if(ne!==null)it=ne.max.x-ne.min.x,b=ne.max.y-ne.min.y,R=ne.isBox3?ne.max.z-ne.min.z:1,U=ne.min.x,K=ne.min.y,ee=ne.isBox3?ne.min.z:0;else{let Q=Math.pow(2,-q);it=Math.floor(Ze.width*Q),b=Math.floor(Ze.height*Q),A.isDataArrayTexture?R=Ze.depth:A.isData3DTexture?R=Math.floor(Ze.depth*Q):R=1,U=0,K=0,ee=0}re!==null?(Se=re.x,Re=re.y,ht=re.z):(Se=0,Re=0,ht=0);let je=ct.convert(z.format),ye=ct.convert(z.type),Ue;z.isData3DTexture?(be.setTexture3D(z,0),Ue=y.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(be.setTexture2DArray(z,0),Ue=y.TEXTURE_2D_ARRAY):(be.setTexture2D(z,0),Ue=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,z.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,z.unpackAlignment);let Ae=y.getParameter(y.UNPACK_ROW_LENGTH),st=y.getParameter(y.UNPACK_IMAGE_HEIGHT),bt=y.getParameter(y.UNPACK_SKIP_PIXELS),B=y.getParameter(y.UNPACK_SKIP_ROWS),O=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ze.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ze.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,U),y.pixelStorei(y.UNPACK_SKIP_ROWS,K),y.pixelStorei(y.UNPACK_SKIP_IMAGES,ee);let fe=A.isDataArrayTexture||A.isData3DTexture,ve=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Q=xe.get(A),Be=xe.get(z),Le=xe.get(Q.__renderTarget),me=xe.get(Be.__renderTarget);ae.bindFramebuffer(y.READ_FRAMEBUFFER,Le.__webglFramebuffer),ae.bindFramebuffer(y.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Pe=0;Pe<R;Pe++)fe&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,q,ee+Pe),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,xe.get(z).__webglTexture,Ve,ht+Pe)),y.blitFramebuffer(U,K,it,b,Se,Re,it,b,y.DEPTH_BUFFER_BIT,y.NEAREST);ae.bindFramebuffer(y.READ_FRAMEBUFFER,null),ae.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||xe.has(A)){let Q=xe.get(A),Be=xe.get(z);ae.bindFramebuffer(y.READ_FRAMEBUFFER,Jt),ae.bindFramebuffer(y.DRAW_FRAMEBUFFER,Yt);for(let Le=0;Le<R;Le++)fe?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Q.__webglTexture,q,ee+Le):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Q.__webglTexture,q),ve?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Be.__webglTexture,Ve,ht+Le):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Be.__webglTexture,Ve),q!==0?y.blitFramebuffer(U,K,it,b,Se,Re,it,b,y.COLOR_BUFFER_BIT,y.NEAREST):ve?y.copyTexSubImage3D(Ue,Ve,Se,Re,ht+Le,U,K,it,b):y.copyTexSubImage2D(Ue,Ve,Se,Re,U,K,it,b);ae.bindFramebuffer(y.READ_FRAMEBUFFER,null),ae.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else ve?A.isDataTexture||A.isData3DTexture?y.texSubImage3D(Ue,Ve,Se,Re,ht,it,b,R,je,ye,Ze.data):z.isCompressedArrayTexture?y.compressedTexSubImage3D(Ue,Ve,Se,Re,ht,it,b,R,je,Ze.data):y.texSubImage3D(Ue,Ve,Se,Re,ht,it,b,R,je,ye,Ze):A.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Ve,Se,Re,it,b,je,ye,Ze.data):A.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Ve,Se,Re,Ze.width,Ze.height,je,Ze.data):y.texSubImage2D(y.TEXTURE_2D,Ve,Se,Re,it,b,je,ye,Ze);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ae),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,st),y.pixelStorei(y.UNPACK_SKIP_PIXELS,bt),y.pixelStorei(y.UNPACK_SKIP_ROWS,B),y.pixelStorei(y.UNPACK_SKIP_IMAGES,O),Ve===0&&z.generateMipmaps&&y.generateMipmap(Ue),ae.unbindTexture()},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){H=0,w=0,v=null,ae.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function Us(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,f=new Gt,c=0;for(let l=0;l<i.length;++l){let h=i[l],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;f.addGroup(c,u,l),c+=u}}if(t){let l=0,h=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+l);l+=i[d].attributes.position.count}f.setIndex(h)}for(let l in r){let h=du(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;f.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[l]=[];for(let d=0;d<h;++d){let u=[];for(let x=0;x<o[l].length;++x)u.push(o[l][x][d]);let g=du(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;f.morphAttributes[l].push(g)}}return f}function du(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let l=i[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let o=new e(r),a=new gn(o,t,n),f=0;for(let c=0;c<i.length;++c){let l=i[c];if(l.isInterleavedBufferAttribute){let h=f/t;for(let d=0,u=l.count;d<u;d++)for(let g=0;g<t;g++){let x=l.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(l.array,f);f+=l.count*t}return s!==void 0&&(a.gpuType=s),a}function pu(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),f={},c={},l=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let S=0,M=a.length;S<M;S++){let C=a[S],I=i.attributes[C];f[C]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let E=i.morphAttributes[C];E&&(c[C]||(c[C]=[]),E.forEach((P,H)=>{let w=new P.array.constructor(P.count*P.itemSize);c[C][H]=new P.constructor(w,P.itemSize,P.normalized)}))}let u=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=u*x;for(let S=0;S<r;S++){let M=n?n.getX(S):S,C="";for(let I=0,E=a.length;I<E;I++){let P=a[I],H=i.getAttribute(P),w=H.itemSize;for(let v=0;v<w;v++)C+=`${~~(H[h[v]](M)*x+m)},`}if(C in t)l.push(t[C]);else{for(let I=0,E=a.length;I<E;I++){let P=a[I],H=i.getAttribute(P),w=i.morphAttributes[P],v=H.itemSize,F=f[P],j=c[P];for(let V=0;V<v;V++){let ce=h[V],ue=d[V];if(F[ue](o,H[ce](M)),w)for(let oe=0,De=w.length;oe<De;oe++)j[oe][ue](o,w[oe][ce](M))}}t[C]=o,l.push(o),o++}}let p=i.clone();for(let S in i.attributes){let M=f[S];if(p.setAttribute(S,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),S in c)for(let C=0;C<c[S].length;C++){let I=c[S][C];p.morphAttributes[S][C]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return p.setIndex(l),p}var nn=Math.PI,yr=nn*2,mu=k;function tl(i){function e(G,ie,L=0,X=0,le=0){let se=new In;return se.name=ie,se.position.set(L,X,le),G&&G.add(se),se}function t(G,ie,L=.49,X=0,le=1){let se=new Oi({name:i+" \xB7 "+G,color:ie,roughness:L,metalness:X});return le<1&&(se.opacity=le,se.transparent=!0,se.depthWrite=!1,se.side=hn,se.forceSinglePass=!0),se}let n=40391,s=new Uint8Array(16384),r=new Uint8Array(512*128);for(let G=0;G<s.length;G++)s[G]=(n=Math.imul(n,1664525)+1013904223>>>0)>>>24;for(let G=0;G<s.length;G++){let ie=(s[G+1&16383]-s[G-1&16383])/340,L=(s[G+128&16383]-s[G-128&16383])/340,X=127/Math.hypot(ie,L,1);r.set([128+X*ie,128+X*L,128+X,255],4*G)}function o(G,ie=.085,L=ie,X=.18){let le=new Qn(r,128,128,mn);return le.wrapS=le.wrapT=yi,le.repeat.set(ie,L),le.magFilter=rn,le.minFilter=Gn,le.generateMipmaps=!0,le.anisotropy=2,le.needsUpdate=!0,G.normalMap=le,G.normalScale.set(X,X),G}let a=t("Graphite ABS",2236966,.46),f=t("Recess",855571,.54),c=t("Nitrile",1908e3,.76),l=t("Nickel plate",10923449,.29,.79),h=t("Black oxide",2565674,.46,.73),d=t("Tin",10923189,.34,.76),u=t("Brass",15049770,.32,.68),g=t("Black laminate",1841435,.79,.57),x=t("Vermilion edge",15485984,.4,.12),m=t("Fire",15933742,.35),p=t("Print",15987438,.48),S=t("Copper traces",13520932,.52,.52),M=t("Cable jacket",1973537,.59),C=t("Acrylic edge",16251647,.2,.18,.44),I=t("Clear polycarbonate",15988730,.24,.1,.067),E=t("Clear side",15068661,.31,.12,.039),P=t("Diffuser",15856630,.29,.1,.39);function H(G,ie,L,X,le=0,se=0,Z=0){let y=new fn(L,X);return y.name=ie,y.position.set(le,se,Z),G.add(y),y.castShadow=!X.transparent,y.receiveShadow=!X.transparent,X.transparent&&(y.renderOrder=X===I?3:X===E?1:2),y}function w(G,ie,L,X,le,se,Z,y,W){return H(G,ie,new xn(Z,y,W),L,X,le,se)}function v(G,ie,L,X,le,se,Z,y,W=32){return H(G,ie,new Hi(Z,Z,y,W),L,X,le,se)}function F(G,ie,L,X,le,se,Z,y,W=40){let pe=H(G,ie,new vi(Z,y,8,W),L,X,le,se);return pe.rotation.x=-nn/2,pe}function j(G,ie,L,X,le,se,Z,y=48){return H(G,ie,new Ui(Z.map(([W,pe])=>new Ye(W,pe)),y),L,X,le,se)}function V(G,ie,L,X,le,se=48,Z=10,y=!1){let W=new ei(X.map(pe=>new mu(...pe)),y,"centripetal");return H(G,ie,new bi(W,se,le,Z,y),L)}function ce(G){let ie=new kt(G.map(([L,X])=>new Ye(L,-X)));return ie.closePath(),ie}function ue(G,ie,L){let X=new Rn;return X.absarc(G,-ie,L,0,yr,!1),X.closePath(),X}function oe(G,ie,L,X=0,le=0){L=Math.max(.002,Math.min(G*.5-.002,ie*.5-.002,L));let se=new kt,Z=X-G*.5,y=X+G*.5,W=-le-ie*.5,pe=-le+ie*.5;return se.moveTo(Z+L,W),se.lineTo(y-L,W),se.absarc(y-L,W+L,L,-nn/2,0,!1),se.lineTo(y,pe-L),se.absarc(y-L,pe-L,L,0,nn/2,!1),se.lineTo(Z+L,pe),se.absarc(Z+L,pe-L,L,nn/2,nn,!1),se.lineTo(Z,W+L),se.absarc(Z+L,W+L,L,nn,1.5*nn,!1),se.closePath(),se}function De(G,ie,L,X,le,se,Z,y,W=0,pe=6){W=Math.min(y*.48,W);let he=new di(X,{depth:y-2*W,bevelEnabled:W>0,bevelSegments:3,bevelSize:W,bevelThickness:W,curveSegments:pe});return he.rotateX(-nn/2),H(G,ie,he,L,le,se+W,Z)}function ge(G,ie,L,X,le,se,Z,y,W,pe,he=0,ae=[]){let Ge=oe(Z-he*2,W-he*2,pe-he);return Ge.holes.push(...ae),De(G,ie,L,Ge,X,le,se,y,he)}function Oe(G,ie,L,X,le,se,Z,y,W,pe,he,ae=0){return ge(G,ie,L,X,le,se,Z,y,W,pe,ae,[oe(Z-2*(he-ae),W-2*(he-ae),pe-he+ae)])}function Xe(G,ie){let L=new Map;for(let X of[...G.children]){if(!X.isMesh||!X.material)continue;X.updateMatrix();let le=X.geometry.index?X.geometry.toNonIndexed():X.geometry.clone();le.applyMatrix4(X.matrix),le.clearGroups(),L.has(X.material)||L.set(X.material,[]),L.get(X.material).push(le),G.remove(X)}for(let[X,le]of L)H(G,ie+" \xB7 "+X.name.split(" \xB7 ").pop(),Us(le),X);return G}function ot(G,ie,L,X,le,se,Z,y=.27,W=.04){let pe=w(G,"Trace",ie,(L+le)/2,Z,(X+se)/2,Math.hypot(le-L,se-X)+y*.3,W,y);pe.rotation.y=-Math.atan2(se-X,le-L)}function pt(G,ie,L,X=.046,le=.29,se=.043){for(let Z=1;Z<L.length;Z++)ot(G,ie,...L[Z-1],...L[Z],X,le,se)}function qe(G,ie,L,X=13){let le=e(G,"Vias and silkscreen"),se=t("Solder mask hatching",4077881,.53),Z=t("Via annulus",13141602,.5,.31),y=()=>(X=X*1664525+1013904223>>>0)/4294967296;for(let W=0;W<4;W++){let pe=y()*.5;for(let he=0;he<46;he++){let ae=-(ie/2-3)+(ie-6)*he/46,Ge=(L-6)*((he/46+pe)%1-.5);y()>.23&&v(le,"Via",W===1?Z:se,ae,.024,Ge,y()*.115+.087,.03,7)}}for(let W=0;W<18;W++){let pe=y()*(ie-10)-(ie-10)/2,he=(y()>.5?1:-1)*(L*.5-2.6);w(le,"SMD ceramic",f,pe,.22,he,1.36,.41,.65);for(let ae of[-1,1])w(le,"Tinned end",l,pe+ae*.62,.23,he,.22,.42,.66)}Oe(le,"Registration line",se,0,.015,0,ie-3,.019,L-3,2.1,.18),Xe(le,"PCB print")}function Ie(G,ie,L,X,le=1.78){let se=e(G,"Phillips M2",ie,L,X);j(se,"Socket head",h,0,0,0,[[0,0],[le*.97,0],[le,.13],[le,.44],[le*.84,.75],[le*.68,.84],[0,.84]],20);for(let Z=0;Z<2;Z++)w(se,"Recess",f,0,.848,0,2.1,.028,.5).rotation.y=nn/2*Z;return se.rotation.y=.32,se}function Je(G,ie,L,X){v(G,"Foot pad",c,ie,L,X,3.2,.94),v(G,"Foot insert",a,ie,L-.43,X,1.84,.21)}function Y(G,ie,L,X,le,se,Z,y){ge(G,"Bottom shell",Z,0,le,0,ie,2.45,L,X,1),ge(G,"Tray floor",t("Tray lining",1184277,.93,.78),0,le+2.44,0,ie-3,.33,L-3,X-1.5,.12),Oe(G,"Return flange",Z,0,le+2.35,0,ie,se-le-2.3,L,X,2.1,.24);let W=Oe(G,"Orange gasket",x,0,se,0,ie+.08,.98,L+.08,X,1.67,.16),pe=Oe(G,"Polished edge",d,0,se+.98,0,ie-.38,.43,L-.38,X-.19,.72,.095);for(let[he,ae]of y){let xe=le+2.68;v(G,"Stand-off",l,he,(-1.61+xe)/2,ae,1.35,-1.61-xe,20),v(G,"Stand-off flange",h,he,xe+.43,ae,2.03,.87,20),v(G,"M2 bore",f,he,-1.61+.006,ae,.58,.019,16)}for(let he of[-1,1])for(let ae of[-1,1])Je(G,he*(ie*.5-7),le-.28,ae*(L*.5-7)),v(G,"Countersunk screw",h,he*(ie*.5-15),le-.045,ae*(L*.5-7),1.64,.12,20),w(G,"Driver slot",f,he*(ie*.5-15),le-.11,ae*(L*.5-7),2.14,.024,.4);ge(G,"Reverse label",f,0,le-.12,0,39,.23,17,1.3,.05);for(let he=0;he<12;he++)w(G,"Serial",l,-14+he*.94,le-.25,2,.2+he%3*.14,.032,5);for(let he=0;he<3;he++)w(G,"Reverse label line",l,6,le-.25,-3+he*2,16-he*2,.035,.43);return he=>{W.material=he?f:x,pe.material=he?Z:d}}function _e(G,ie,L,X,le,se,Z,y=!0){let W=e(G,"Mark \xB7 "+ie,X,le,se),pe=[],he=xe=>new kt(xe.map(([be,T])=>new Ye(be,T))),ae=0;for(let xe of ie){let T=function(N,de=[]){let te=new ao(Object.assign(N,{holes:de}),10);te.translate(ae,0,0),pe.push(te)},_=function(N,de,te,rt){T(he([[N,de],[N+te,de],[N+te,de+rt],[N,de+rt]]))},J=function(N,de,te,rt){let Ee=new kt;return Ee.absellipse(N,de,te,rt,0,yr),Ee},be=.77;if(xe==="A"&&(T(he([[0,0],[.31,1],[.56,1],[.87,0],[.64,0],[.58,.21],[.29,.21],[.23,0]]),[he([[.34,.39],[.43,.77],[.53,.39]])]),be=.87),xe==="T"&&(_(0,.8,.77,.2),_(.28,0,.21,.81)),xe==="B"||xe==="P"){let N=new kt;N.moveTo(0,0),N.lineTo(0,1),N.lineTo(.45,1);let de=[oe(.326,.221,.1,.37,-.707)];xe==="B"?(N.bezierCurveTo(.795,1,.81,.606,.617,.538),N.bezierCurveTo(.883,.455,.82,0,.47,0),de.push(oe(.351,.234,.106,.382,-.294))):(N.bezierCurveTo(.853,1,.854,.39,.44,.39),N.lineTo(.21,.39),N.lineTo(.21,0)),N.closePath(),T(N,de),be=.76}if(xe==="O"&&(T(J(.419,.5,.419,.506),[J(.419,.5,.202,.31)]),be=.838),(xe==="L"||xe==="E")&&(_(0,0,.21,1),_(.21,0,.47,.182),xe==="E"&&(_(.21,.416,.395,.182),_(.21,.818,.47,.182)),be=.68),xe==="C"){let N=new kt;N.moveTo(.797,.66),N.bezierCurveTo(.77,1.12,0,1.18,0,.5),N.bezierCurveTo(0,-.18,.77,-.12,.797,.34),N.lineTo(.588,.34),N.bezierCurveTo(.556,.095,.213,.102,.213,.5),N.bezierCurveTo(.213,.898,.556,.905,.588,.66),N.closePath(),T(N),be=.81}if(xe==="S"){let N=new kt;N.moveTo(.747,.694),N.bezierCurveTo(.71,1.13,.02,1.1,.02,.704),N.bezierCurveTo(.02,.35,.54,.452,.54,.277),N.bezierCurveTo(.54,.124,.218,.133,.213,.31),N.lineTo(.001,.31),N.bezierCurveTo(.006,-.126,.758,-.115,.758,.293),N.bezierCurveTo(.758,.647,.24,.548,.24,.72),N.bezierCurveTo(.24,.861,.517,.873,.534,.694),N.closePath(),T(N),be=.758}if((xe==="I"||xe==="i")&&(_(0,0,.21,xe==="i"?.72:1),xe==="i"&&_(0,.8,.21,.2),be=.21),xe==="R"){let N=new kt;N.moveTo(0,0),N.lineTo(0,1),N.lineTo(.43,1),N.bezierCurveTo(.85,1,.85,.49,.58,.43),N.lineTo(.8,0),N.lineTo(.55,0),N.lineTo(.36,.39),N.lineTo(.21,.39),N.lineTo(.21,0),N.closePath(),T(N,[oe(.31,.25,.1,.368,-.7)]),be=.79}if(xe==="N"&&(T(he([[0,0],[0,1],[.22,1],[.64,.36],[.64,1],[.85,1],[.85,0],[.63,0],[.21,.66],[.21,0]])),be=.85),xe==="n"){let N=new kt;N.moveTo(0,0),N.lineTo(0,.72),N.lineTo(.2,.72),N.lineTo(.2,.63),N.bezierCurveTo(.36,.825,.68,.76,.68,.48),N.lineTo(.68,0),N.lineTo(.47,0),N.lineTo(.47,.435),N.bezierCurveTo(.47,.638,.21,.623,.21,.396),N.lineTo(.21,0),N.closePath(),T(N),be=.68}if(xe==="t"&&(_(.12,.01,.21,.93),_(0,.55,.48,.17),_(.19,.01,.29,.16),be=.48),xe==="e"){let N=new kt;N.moveTo(.71,.31),N.bezierCurveTo(.765,.9,0,.88,0,.36),N.bezierCurveTo(0,-.12,.6,-.13,.697,.205),N.lineTo(.489,.205),N.bezierCurveTo(.395,.075,.21,.15,.21,.31),N.closePath();let de=new Rn;de.moveTo(.21,.44),de.bezierCurveTo(.22,.624,.495,.622,.5,.44),de.closePath(),T(N,[de]),be=.718}(xe==="o"||xe==="d")&&(T(J(.362,.36,.362,.37),[J(.362,.36,.152,.197)]),xe==="d"&&_(.52,0,.21,1),be=.73),ae+=be+.085}let Ge=Us(pe);return Ge.translate(-(ae-.085)/2,-.5,0),Ge.scale(Z,Z,Z),H(W,"Lettering",Ge,L),y&&(W.rotation.x=-nn/2),W}return{group:e,mat:t,ink:a,recess:f,rubber:c,steel:l,blackSteel:h,foil:d,gold:u,pcb:g,orange:x,red:m,white:p,copper:S,cable:M,edge:C,glass:I,haze:E,frost:P,mesh:H,box:w,disk:v,tor:F,lathe:j,tube:V,path:ce,circle:ue,rect:oe,slab:De,rounded:ge,band:Oe,batch:Xe,route:pt,populate:qe,screw:Ie,base:Y,word:_e,stipple:o}}function nl(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:o,foil:a,gold:f,pcb:c,orange:l,red:h,white:d,copper:u,cable:g,edge:x,glass:m,haze:p,frost:S,mesh:M,box:C,disk:I,tor:E,lathe:P,tube:H,path:w,circle:v,rect:F,slab:j,rounded:V,band:ce,batch:ue,route:oe,populate:De,screw:ge,base:Oe,word:Xe,stipple:ot}=tl("CX40"),pt=i(null,"1977 \xB7 Atari CX40"),[qe,Ie,Je,Y,_e,G,ie,L]=["Base","Board","Domes","Shaft","Stick","Cover","Fire","Harness"].map(ke=>i(pt,ke)),X=[[-39,-36],[39,-36],[-39,36],[39,36]],le=95,se=88,Z=9,y=ot(e("Carbon black ABS",2960688,.5),.071,.071,.32),W=ot(e("Smoked bezel",2236964,.42),.068,.068,.21),pe=Oe(qe,le,se,Z,-15.1,-7.2,y,X),he=i(qe,"Fuji emblem",-8,-11.1,se/2+.07);for(let ke of[-1,1])H(he,"Outer arch",d,[[ke*.72,1.9,0],[ke*.79,.03,0],[ke*1.15,-1.39,0],[ke*2.2,-2,0]],.22,10,6);C(he,"Central column",d,0,0,0,.44,4,.1),Xe(qe,"ATARI",d,4,-11,se/2+.07,4.09,!1),V(Ie,"Through-hole PCB",c,0,-1.61,0,90,1.61,83,5,.28,X.map(([ke,$])=>v(ke,$,1.36)));for(let[ke,$]of X)E(Ie,"Plated mount",f,ke,.012,$,1.79,.15);let ae=i(Ie,"Switch copper"),Ge=-30;for(let ke=0;ke<4;ke++)for(let $=0;$<3;$++){let Te=nn/2*ke,gt=Math.cos(Te),_t=Math.sin(Te),yt=($-1)*1.1,Pt=[[16,yt],[24,yt],[29,yt+5],[38,yt+5],[40,yt+7]].map(([Et,sn])=>[Et*gt-sn*_t,Et*_t+sn*gt]);oe(ae,u,Pt,.067,.42)}for(let ke=0;ke<3;ke++)oe(ae,u,[[-40,4+ke],[-35,4+ke],[-25,14+ke],[-21,14+ke],[-16,9+ke],[-16,0+ke]],.067,.29);oe(ae,u,[[-30,-29],[-30,-18],[-25,-13],[-15,-13],[-10,-18],[-2,-18],[-2,-36]],.068,.5),oe(ae,u,[[39,-31],[25,-31],[21,-27],[21,-19],[13,-11],[13,2]],.068,.44),ue(ae,"Track"),De(Ie,90,83),Xe(Ie,"ATARI",d,31,.125,36,3.25);let xe=[],be=i(Y,"Gimbal",0,5.63,0),T=[],_=e("Tempered steel",6116689,.21,.96),J=e("Actuated switch",16738081,.38,.21);J.emissive.set(16728320),J.emissiveIntensity=.74;for(let ke=0;ke<4;ke++){let $=ke*nn/2,Te=Math.cos($)*17.3,gt=Math.sin($)*17.3,_t=i(Je,["Right","Down","Left","Up"][ke]+" contact",Te,.11,gt);I(_t,"Contact disc",o,0,.055,0,5.19,.108),E(_t,"Gold perimeter",f,0,.14,0,4.72,.235),E(_t,"Retention bead",r,0,.22,0,3.98,.14);let yt=P(_t,"Spring dome",_,0,0,0,[[0,.22],[3.98,.22],[3.78,.67],[3.23,1.37],[2.36,2.02],[1.22,2.39],[.01,2.49],[0,2.49]]),Pt=E(_t,"Continuity indicator",J,0,.31,0,4.65,.42),Et=i(be,"Lever "+(ke+1));Et.rotation.y=-$;let sn=I(Et,"Radial axle",o,9.7,0,0,1.72,14.6);sn.rotation.z=nn/2;for(let Yt of[4.6,14.2])I(Et,"Seat",a,Yt,0,0,2.64,.65,24).rotation.z=nn/2;let Jt=Array.from({length:109},(Yt,A)=>[4.93+A/108*8.97,Math.sin(A*yr/12)*2.24,Math.cos(A*yr/12)*2.24]);H(Et,"Nine-turn compression spring",a,Jt,.316,126,7),V(Et,"Pressure shoe",r,17.3,-2.38,0,5.26,4.63,6.83,.78,.29),ge(Et,17.3,2.22,0,1.4),T.push(i(Et,"Pressure centre",17.3,-2.38,0)),xe.push({x:Te,z:gt,dome:_t,cap:yt,led:Pt})}let N=M(be,"Brass ball",new ws(4.58,30,18),f);I(be,"Steel shaft",o,0,2.5,0,2.26,6.24),E(be,"Pivot collar",f,0,3.8,0,3.1,.48);let de=[[-37,24],[37,24],[-14,-36],[37,-27]],te=-31,rt=-27.5,Ee=[v(0,0,11.6),v(te,rt,8.48),...de.map(([ke,$])=>v(ke,$,1.27))];V(G,"Clear deck",m,0,10.65,0,le,1.27,se,Z,.18,Ee),ce(G,"Burnt orange lip",l,0,11.48,0,le+.04,.46,se+.04,Z,.56,.068),ce(G,"Acrylic skirt",p,0,-5.72,0,le-.86,16.4,se-.86,Z-.42,1.08,.079),E(G,"Fire guide",x,te,11.93,rt,8.77,.4);for(let[ke,$]of de)I(G,"Clear stand-off",S,ke,5.43,$,2.21,10.4,20),I(G,"Thread",r,ke,5.9,$,.87,11.5,20),ge(G,ke,11.94,$,2.1);let Ne=i(G,"Transparent inspection shell");for(let ke of[...G.children])ke!==Ne&&Ne.add(ke);let Qe=i(G,"CX40 injection moulding");for(let[ke,$]of de)P(Qe,"Blind fixing post",t,ke,.28,$,[[1.11,0],[2.28,0],[2.39,9.43],[2.8,9.66],[1.11,9.66],[1.11,0]],18);ce(Qe,"Body wall",y,0,-5.79,0,le,15.73,se,Z,1.66,.36),V(Qe,"Textured top",y,0,9.94,0,le,1.98,se,Z,.78,[v(0,0,12.42),v(te,rt,9.09)]),ce(Qe,"Recessed perimeter",t,0,11.93,0,le-5.1,.16,se-5.1,Z-2.48,.42,.073);let we=e("Tangerine screen ink",16742433,.42,.08);P(Qe,"Directional trim",W,0,11.922,0,[[23.16,0],[30.98,0],[31.01,.12],[30.89,.43],[30.48,.74],[29.82,.77],[29.62,.52],[23.99,.52],[23.8,.69],[23.4,.69],[23.16,.44],[23.16,0]],100);let Fe=i(Qe,"Eight-way dial");for(let ke=0;ke<8;ke++){let $=ke*nn/4;M(Fe,"Enamel quadrant",new oo(25.6,28.17,15,1,$+.061,nn/4-.122),we,0,12.46,0).rotation.x=-nn/2,j(Fe,"Direction notch",we,w([[0,-29.36],[1.38,-25.56],[-1.38,-25.56]]),0,12.46,0,.032).rotation.y=$}ue(Fe,"Vitrified ink"),Xe(Qe,"TOP",we,0,11.954,-35.98,3.34),P(Qe,"Fire register",t,te,11.926,rt,[[8.21,0],[10.29,0],[10.29,.23],[10.11,.63],[9.65,.96],[8.69,.96],[8.19,.73],[8.17,.24],[8.21,0]],56),E(Qe,"Fire lip",o,te,12.88,rt,8.82,.095,56);for(let ke of[-1,1]){let $=i(Qe,"Finger rake");for(let Te=0;Te<18;Te++)C($,"Embossed rib",t,ke*47.51,1.24,Te*2.86-24.31,.22,9.69,.47);ue($,"Edge ridges")}let ut=[[11.25,12.03],[22.16,12.03],[22.58,12.25],[22.78,12.66]];for(let ke=0;ke<5;ke++){let $=22.68-2.57*ke,Te=12.63+3.23*ke;ut.push([$+.08,Te+.48],[$-.15,Te+1.05],[$-.78,Te+1.67],[$-2.21,Te+2.17],[$-2.85,Te+2.52],[$-2.95,Te+2.86],[$-2.57,Te+3.23])}ut.push([9.97,29.35],[9.77,29.98],[9.09,30.43],[8.49,30.43],[8.42,30.29],[8.42,28.67],[9.71,25.97],[10.26,19.15],[11.25,12.03]);let ft=P(_e,"Bellows",ot(e("Rubber boot",1776672,.6),9,1.85,.13),0,0,0,ut,72),ze=ft.geometry.attributes.position,ct=ze.array.slice(),D=new mu,et=new hi,$e=ut.map(([,ke])=>Xi.smoothstep(ke,12.95,28.63)),We=NaN,He=NaN;function Ce(ke,$){if(!(We===ke&&He===$)){We=ke,He=$;for(let Te=0;Te<ut.length;Te++){et.identity().slerp(nt.quaternion,$e[Te]);for(let gt=Te;gt<ze.count;gt+=ut.length)D.fromArray(ct,3*gt),D.y-=5.63,D.applyQuaternion(et),D.y+=5.63,ze.setXYZ(gt,D.x,D.y,D.z)}ze.needsUpdate=!0,ft.geometry.computeVertexNormals(),ft.geometry.computeBoundingSphere()}}let nt=i(_e,"Grip pivot",0,5.63,0),mt=P(nt,"Grip",ot(e("Textured elastomer",2500138,.46),3.1,6.45,.34),0,0,0,[[0,5.62],[3.1,5.62],[3.1,11.4],[6.7,14.6],[8.2,18.1],[8.2,24.77],[8.12,25.21],[8.36,25.66],[8.36,27.1],[8.23,27.27],[8.23,28.19],[8.5,29.4],[8.83,33.54],[8.76,66.7],[8.86,81.37],[8.87,84.2],[8.75,85.29],[8.31,86.57],[7.42,87.76],[6.83,88.14],[6.09,88.36],[0,88.36]],96),At=mt.geometry.attributes.position;for(let ke=0;ke<At.count;ke++){D.fromBufferAttribute(At,ke);let $=Math.atan2(D.x,D.z),Te=$-Math.round(4*$/nn)*nn/4,gt=.93/Math.cos(Te),yt=1+Xi.smoothstep(D.y,27,33)*(1-Xi.smoothstep(D.y,85,88.32))*(Math.min(.998,gt)-1);At.setXYZ(ke,D.x*yt,D.y,D.z*yt)}mt.geometry.computeVertexNormals(),E(nt,"Mould seam",s,0,27.72,0,8.218,.082,64),I(nt,"End cap",s,0,88.386,0,5.91,.051),E(nt,"End cap lip",t,0,88.397,0,5.72,.055,60);let Ct=i(nt,"Ribbed thumb rest");for(let ke=-4;ke<=4;ke++)C(Ct,"Fine rib",t,0,88.46,ke*.935,2*Math.sqrt(23-(ke*.935)**2),.112,.238);ue(Ct,"Antislip ribs");let zt=i(ie,"Fire microswitch",te,0,rt);V(zt,"Brass plate",f,0,.1,0,13.4,1.06,13.4,.93,.18),V(zt,"Switch body",o,0,1.16,0,11.3,2.12,11.3,.76,.22),P(zt,"Return cup",r,0,3.27,0,[[2.41,0],[3.1,0],[3.1,1.63],[2.41,1.63],[2.41,0]]);let Lt=i(zt,"Fire cap");I(Lt,"Plunger",t,0,7.74,0,2.33,5.89);let Xt=e("Vermilion resin",14756889,.265);P(Lt,"Red pushbutton",Xt,0,0,0,[[0,10.48],[7.15,10.48],[7.67,10.85],[7.67,16],[7.61,16.73],[7.27,17.38],[6.64,17.81],[6.18,17.94],[5.79,17.88],[4.62,17.54],[3.41,17.25],[1.98,17.07],[0,16.99]],64);let yn=E(Lt,"Reflector",d,0,16.45,0,7.53,.22),Ht=Array.from({length:80},(ke,$)=>[Math.cos($*yr/16)*2.98,$/79*5.34,Math.sin($*yr/16)*2.98]),tn=i(zt,"Fire return spring",0,4.87,0);H(tn,"Compression wire",r,Ht,.2,104,6);function wn(ke=!0){Qe.visible=!!ke,Ne.visible=!ke,yn.visible=!ke,pe(ke)}H(L,"Joystick cord",g,[[13,-9,-43],[13,-9,-53],[1,-9,-60],[-19,-9,-58],[-27,-8,-51],[-13,-8,-45],[0,-7,-52],[-6,-7,-58],[-17,-7,-67]],1.76,90),V(L,"Connector",t,-18,-9.74,-70,11.7,5.85,7.7,1,.41),V(L,"DE-9 collar",r,-18,-8.95,-74.38,9.91,4.12,1.66,.54,.19);for(let ke=0;ke<9;ke++)I(L,"Pin",f,ke%5*1.66-21.4+(ke>4?.8:0),-7.6+(ke>4?1.52:0),-75.57,.39,1.06,10).rotation.x=nn/2;I(L,"Strain relief",s,13,-9,-45.48,2.61,5.89,24).rotation.x=nn/2;let qt=(ke,$,Te)=>(ke=Xi.clamp((ke-$)/(Te-$),0,1),ke*ke*(3-2*ke));function Zt(ke=0,$=.5,Te=0,gt=void 0){let _t=qt(ke,0,.74),yt=qt(ke,.22,1),Pt=qt(ke,.48,1);function Et(q,Ve,it,b=0,R=yt){q.position.set((.792*Ve+.612*b)*R,it*_t,(.612*Ve-.792*b)*R)}Et(qe,-82,-61,13),L.position.copy(qe.position),Et(Ie,-3,0),Je.position.copy(Ie.position),Et(ie,-40,4,4),Et(Y,36,28,4,Pt),Et(_e,72,48,9,Pt),Et(G,107,46.5,63,Pt);let sn=2*$-1,Jt=Math.abs(sn),Yt=Math.sign(sn),A=Yt*(.24*Jt),z=gt??.24*Math.sin(Te*3)*Jt,ne=A*Math.cos(z),re=A*Math.sin(z);be.rotation.set(re*.159,0,-ne*.159),nt.rotation.set(re,0,-ne),Ce(ne,re);for(let q=0;q<4;q++){let{x:Ve,z:it,cap:b,led:R}=xe[q],U=Math.max(0,(ne*Ve+re*it)*.159-.646);b.scale.y=1-1.1*U,b.material=U>.002?J:_,R.scale.setScalar(U>.002?1:1e-4)}Lt.position.y=-1.41*qt($,.72,.99),tn.scale.y=1+Lt.position.y/5.34}return wn(),Zt(),{root:pt,pose:Zt,finish:wn,focus:[31,34,19],anchors:[xe[2].dome,N]}}var Tf=Math.PI;function il(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:o,foil:a,gold:f,pcb:c,orange:l,red:h,white:d,copper:u,cable:g,edge:x,glass:m,haze:p,frost:S,mesh:M,box:C,disk:I,tor:E,lathe:P,tube:H,path:w,circle:v,rect:F,slab:j,rounded:V,band:ce,batch:ue,route:oe,populate:De,screw:ge,base:Oe,word:Xe,stipple:ot}=tl("NES"),pt=i(null,"1985 \xB7 NES controller"),[qe,Ie,Je,Y,_e,G,ie,L,X]=["Base","Board","Chip","Harness","Membrane","D-pad","Action","Menu","Cover"].map($=>i(pt,$)),le=125,se=54,Z=4.26,y=5.5,W=-39,pe=8.25,he=[27.4,45.5],ae=ot(e("Warm grey",13289666,.54),.091,.091,.2),Ge=e("Badge",1513243,.84,.46),xe=e("Legend red",14946599,.68,.32),be=e("Silicone elastomer",16185334,.31,.09,.36),T=e("White rim",16185594,.32,.07,.85),_=e("Conductive carbon",1250070,.62),J=e("Phosphor bronze",14321729,.37,.45),N=e("Active contact",16737056,.35);N.emissive.set(16731406),N.emissiveIntensity=.79;let de=[[-52,-20],[0,-20],[51,-20],[-52,20],[0,20],[51,20]],te=[[-56,-21],[18,-21],[56,-21],[-56,20],[-18,20],[56,20]],rt=Oe(qe,le,se,Z,-10.52,-5.52,ae,de),Ee=e("Ruby silkscreen",15671854,.53),Ne=e("Scarlet keycap",14354716,.265),Qe=ot(e("Carbon face foil",2170915,.58),.09,.09,.18),we=e("Ecru surround",14934233,.45),Fe=e("Smoke print",8749699,.5),ut=ot(e("Satin key",1644827,.42),.097,.097,.18);V(Ie,"Black resin board",c,0,-1.61,0,118,1.61,48,2.01,.29,de.map(([$,Te])=>v($,Te,1.25)));for(let[$,Te]of de)E(Ie,"Annulus",f,$,.004,Te,1.57,.15,24);for(let $ of[-1,1])C(Ie,"Alignment square",l,$*58.07,.061,-15.42,1.65,.11,1.65);De(Ie,118,48,27);let ft=i(Ie,"Parallel bus"),ze=6.7,ct=-11,D=-9;for(let $=0;$<8;$++){let Te=D+1.24*($-3.5);oe(ft,u,[[ze-1.5,Te],[-6,Te],[-17,Te+1.65],[-22.9,Te+1.65]],.062,.42)}for(let $=0;$<4;$++)oe(ft,u,[[-18.6-$*.73,D+1.64*$],[-20.8-$*.72,6.54+$*.83],[-34.2-$,6.54+$*.83]],.064,.38);for(let $=0;$<3;$++){let Te=$*.75;oe(ft,u,[[-3+Te,D],[-3+Te,10.1+Te],[-9,10.1+Te]],.062,.39),oe(ft,u,[[4+Te,D],[5.6+Te,10.1+Te],[9.9,10.1+Te]],.062,.39),oe(ft,u,[[16.4+Te,D],[16.4+Te,10.1+Te],[46,10.1+Te]],.062,.39),oe(ft,u,[[-18.62-Te,D],[-27.6-Te,-15.4],[-34-Te,-15.4],[-37-Te,-20]],.064,.39)}for(let $=0;$<he.length;$++){let Te=he[$];oe(ft,u,[[Te,10.5],[Te,y],[Te+6,y],[Te+6,-6.3],[Te+2,-10.2],[20,-10.2]],.063,.45)}ue(ft,"Copper bus");let et=i(Je,"CD4021B",ze,.11,ct);V(et,"DIP-16 package",t,0,.78,0,19.25,3.47,7.11,.61,.28),I(et,"Orientation dot",n,-7.86,4.27,1.97,.57,.052,18),I(et,"Keying notch",o,-9.12,4.27,0,.77,.055,16);for(let $ of[-1,1])for(let Te=0;Te<8;Te++){let gt=(Te-3.5)*2.35;H(et,"Tin lead "+($===-1?Te+1:16-Te),r,[[gt,2.4,$*3.45],[gt,2.36,$*4.23],[gt,1.9,$*4.66],[gt,.32,$*4.66],[gt,.19,$*4.98]],.234,12,6),I(Ie,"Pin land",a,ze+gt,.14,ct+$*4.96,.55,.2,15),I(Ie,"Through-hole solder",r,ze+gt,-1.68,ct+$*4.96,.51,.15,15)}let $e=i(Y,"Data wire",-37,0,-20);H($e,"Serial lead",l,[[0,.23,0],[4,.29,3],[7.65,.28,4.38],[11,.2,4.38]],.52,24,9),V($e,"Cable clamp",l,0,.17,0,6.41,1.12,6,1,.23);for(let $ of[-2.1,2.1])ge($e,$,1.24,0,.81);H(Y,"Jacket",g,[[-37,.61,-20],[-37,.98,-27.15],[-37,1.54,-38.42],[-32,2,-43.3],[-13,2.67,-43.3],[7,3.49,-38.3],[11,3.5,-33.4],[2,3.13,-29.9],[-12,4.44,-31.5],[-16,6.8,-36.7],[-7,7.5,-47],[12.5,2.5,-58.5],[26.5,2.86,-58.5],[40,2.85,-52.4]],1.71,144,14),V(Y,"Strain relief",s,-37,-.59,-26.6,5.1,3.55,5.65,1.2,.32);let We=i(Y,"Seven-contact plug",40,2.83,-52.4);We.rotation.y=-.49,V(We,"Boot",t,1.28,-2.29,0,4.7,4.58,5.6,.83,.34),V(We,"Plug body",t,7.35,-3.25,0,8.72,6.54,9.45,1.03,.46),V(We,"Plug bezel",o,11.66,-2.81,0,.5,5.63,8.43,.22,.09);for(let $=0;$<7;$++){let gt=$<4?-.96:1.1,_t=-2.84+$%4*1.89;I(We,"Socket",f,12.02,gt,_t,.67,.34,14).rotation.z=Tf/2,I(We,"Pin bore",n,12.02+.19,gt,_t,.43,.048,14).rotation.z=Tf/2}let He=[],Ce=[],nt=[[W-7.8,y],[W,y-7.8],[W+7.8,y],[W,y+7.8],[-pe,y],[pe,y],...he.map($=>[$,y])];for(let[$,[Te,gt]]of nt.entries()){let _t=i(Ie,["Left","Up","Right","Down","Select","Start","B","A"][$]+" contact",Te,.12,gt),yt=V(_t,"Switch pad",J,0,0,0,4.15,.13,4.15,.37,.022);for(let Et=0;Et<5;Et++)C(_t,"Interdigitated finger",_,(Et-2)*.76,.157,Et%2?.36:-.36,.39,.043,3.26);let Pt=i(_e,"Return cup "+($+1),Te,.27,gt);P(Pt,"Silicone cup",be,0,0,0,[[.01,.01],[3.96,.01],[3.96,.65],[3.18,1.15],[2.84,2.94],[2.26,3.07],[.01,3.07]],24),I(Pt,"Conductive pill",_,0,1.17,0,2.23,.74,22),He.push({patch:yt,plunger:Pt})}function mt($=0,Te=0,gt=0){let _t=11.4+gt,yt=3.96+gt;return w([[-yt,-_t],[yt,-_t],[yt,-yt],[_t,-yt],[_t,yt],[yt,yt],[yt,_t],[-yt,_t],[-yt,yt],[-_t,yt],[-_t,-yt],[-yt,-yt]].map(([Pt,Et])=>[Pt+$,Et+Te]))}V(G,"Directional frame",be,W,3.41,y,28.9,4.6,28.9,3.37,.37,[mt(0,0,1.14)]),ce(G,"Frosted trim",T,W,8.015,y,28.5,.66,28.5,3.22,1.25,.17);let At=i(G,"Directional rocker",W,3.52,y),Ct=mt();Ct.holes.push(v(0,0,2.94));let zt=e("Directional engravings",394760,.65);for(let $=0;$<4;$++){let Te=$*Tf/2,gt=(yt,Pt)=>[Math.cos(Te)*yt+Math.sin(Te)*Pt,Math.cos(Te)*Pt-Math.sin(Te)*yt],_t=[gt(0,-10.08),gt(1.94,-7.42),gt(-1.94,-7.42)];Ct.holes.push(w(_t)),j(At,"Arrow groove",zt,w(_t),0,.3,0,8.73);for(let yt=0;yt<2;yt++){let Pt=gt(0,-5.66-yt*.69);V(At,"Grip cleat",ut,Pt[0],9.385,Pt[1],3.47,.133,.31,.14,.05).rotation.y=Te}}j(At,"Cruciform",ut,Ct,0,0,0,9.39,.32),P(At,"Concave pivot",ut,0,0,0,[[0,.38],[2.55,.38],[2.56,9.02],[2.51,9.15],[2.27,9.13],[1.73,8.93],[.88,8.74],[0,8.68]],44);let Lt=[mt(W,y,1.38)];for(let $ of he){V(ie,"AB bezel",be,$,3.42,y,15.52,4.51,15.52,2.6,.31,[v(0,0,6.09)]),ce(ie,"White bezel",T,$,7.93,y,15.37,.72,15.37,2.51,1.12,.23);let Te=i(ie,$<40?"B":"A",$,3.53,y);P(Te,"Concave button",Ne,0,0,0,[[0,0],[4.91,0],[5.3,.32],[5.3,8.84],[5.23,9.31],[5.02,9.74],[4.68,9.96],[4.23,10.02],[3.83,9.94],[3.26,9.76],[2.6,9.57],[1.75,9.42],[.8,9.31],[0,9.29]],64),Lt.push(v($,y,5.96)),Ce.push(Te)}V(L,"Select and Start",be,0,3.42,y,34.39,4.56,10.71,5.34,.39,[-pe,pe].map($=>F(10.94,5.97,2.85,$,0))),ce(L,"Menu rim",T,0,7.98,y,34.22,.62,10.62,5.29,.92,.2);for(let $ of[-pe,pe]){let Te=i(L,$<0?"Select":"Start",$,3.49,y);V(Te,"Elastomer key",ut,0,0,0,9.54,8.72,4.73,2.32,.91);let gt=i(Te,"Rubber texture");for(let _t=-4;_t<=4;_t++)V(gt,"Sipe",t,_t*.69,8.704,0,.24,.098,2.04,.11,.044);ue(gt,"Rubber siping"),Lt.push(F(10.65,5.7,2.82,$,y)),Ce.unshift(Te)}V(X,"Clear face",m,0,8.71,0,le,1.04,se,Z,.134,[...Lt,...te.map(([$,Te])=>v($,Te,1.3))]),ce(X,"Enamel keyline",l,0,9.36,0,le,.43,se,Z,.54,.08);function Xt($){let Te=[[-33.85,-26.625+$]];for(let gt=0;gt<4;gt++)for(let _t=0;_t<=10;_t++){let yt=(gt-1+_t*.1)*Tf/2,Pt=Z-.38-$;Te.push([(gt<2?1:-1)*(le/2-Z)+Pt*Math.cos(yt),(gt===0||gt===3?-1:1)*(se/2-Z)+Pt*Math.sin(yt)])}return Te.push([-40.15,-26.625+$]),Te}j(X,"Notched sidewalls",p,w([...Xt(0),...Xt(1.04).reverse()]),0,-4.12,0,12.83),C(X,"Cable bridge",p,-37,6.01,-26.11,6.3,5.4,1.04);for(let[$,Te]of te)I(X,"Clear pillar",S,$,4.43,Te,1.74,8.52,24),I(X,"Machine thread",r,$,5.35,Te,.97,8.91,20),ge(X,$,9.75,Te,2.02);V(Ie,"Badge back",Ge,35.2,7.43,-12.1,35.15,1.17,8.34,1.25,.16);for(let $ of[24,46])I(Ie,"Badge post",o,$,3.79,-12.1,1.67,7.28,18);Xe(X,"Nintendo",xe,35.25,9.79,-12.1,5.11);let yn=i(X,"Transparent inspection shell");for(let $ of[...X.children])$!==yn&&yn.add($);let Ht=i(X,"NES-004 case");j(Ht,"Rear relief and flanks",ae,w([...Xt(0),...Xt(1.04).reverse()]),0,-4.11,0,12.82),C(Ht,"Cord stay",ae,-37,6.01,-26.11,6.3,5.39,1.04),V(Ht,"Cartridge grey bezel",ae,0,8.71,0,le,1.22,se,Z,.44,[mt(W,y,1.81),...he.map($=>v($,y,6.43)),...[-pe,pe].map($=>F(11.78,6.84,3.39,$,y))]);let tn=F(115.8,45.7,1.97);tn.holes.push(mt(W,y,2.47),...he.map($=>F(15.83,15.83,1.81,$,y)),F(34.72,10.97,5.2,0,y)),j(Ht,"Die-cut face foil",Qe,tn,0,9.937,0,.135,.027);let wn=i(Ht,"Hot-stamped stripes");for(let $ of[-20.51,-14.57,-8.62,14.48,20.42])V(wn,"Grey band",Fe,0,10.084,$,34.66,.035,4.5,1.24,.012);ue(wn,"Smoke print"),j(Ht,"Cross surround",we,Object.assign(mt(W,y,2.39),{holes:[mt(W,y,1.44)]}),0,9.939,0,.188,.045);for(let $ of he)V(Ht,"Key surround",we,$,9.939,y,15.73,.19,15.73,1.77,.048,[v(0,0,5.91)]),E(Ht,"Key chamfer",Fe,$,10.105,y,6.05,.078,44),Xe(Ht,$<40?"B":"A",Ee,$+5.03,10.119,16.98,4.08);V(Ht,"Soft-key surround",we,0,9.939,y,34.59,.36,10.83,5.17,.147,[-pe,pe].map($=>F(10.8,6.1,3.01,$,0))),V(Ht,"Select/Start field",Fe,0,10.084,-2.76,34.65,.044,4.49,1.17,.017),Xe(Ht,"SELECT",Ee,-8.12,10.157,-2.76,2.52),Xe(Ht,"START",Ee,8.22,10.157,-2.76,2.52),Xe(Ht,"Nintendo",Ee,36.54,10.118,-12.56,5.58),E(Ht,"Trademark ring",Ee,54.65,10.149,-14.64,.883,.091,24),Xe(Ht,"R",Ee,54.65,10.153,-14.64,1.18);for(let[$,Te]of te)P(Ht,"Locating boss",ae,$,.43,Te,[[.96,0],[1.78,0],[1.89,7.9],[2.16,8.28],[.96,8.28],[.96,0]],18);function qt($=!0){Ht.visible=!!$,yn.visible=!$,rt($)}let Zt=($,Te,gt)=>($=Xi.clamp(($-Te)/(gt-Te),0,1),$*$*(3-2*$));function ke($=0,Te=.5,gt=0){let _t=Zt($,0,.69),yt=Zt($,.28,1),Pt=Zt($,.47,1);function Et(Yt,A,z,ne=0,re=yt){Yt.position.set((A*.952+ne*.303)*re,z*_t,(A*.303-ne*.952)*re)}Et(qe,-41,-20,0),Et(Ie,-18,0,0),Je.position.copy(Ie.position),Y.position.copy(Ie.position),Et(G,49,30,17,Pt),Et(ie,27,25,4,Pt),Et(L,5.5,8,-2,Pt),Et(X,61,48,7,Pt);let sn=Xi.clamp(Te,0,1)*8,Jt=nt.map((Yt,A)=>Math.max(0,1-Math.abs(A+.5-sn)*2));At.rotation.z=.102*(Jt[0]-Jt[2]),At.rotation.x=.102*(Jt[3]-Jt[1]);for(let Yt=0;Yt<8;Yt++){let{patch:A,plunger:z}=He[Yt],ne=Jt[Yt];z.position.copy(Yt<4?G.position:Yt<6?L.position:ie.position),z.position.x+=nt[Yt][0],z.position.z+=nt[Yt][1],z.position.y+=.27,z.scale.y=1-.245*ne,A.material=ne>.5?N:J}Ce[1].position.y=3.49-.75*Jt[4],Ce[0].position.y=3.49-.75*Jt[5],Ce[2].position.y=3.53-.75*Jt[6],Ce[3].position.y=3.53-.75*Jt[7]}return qt(),ke(),{root:pt,pose:ke,finish:qt,focus:[-6,3,-12],anchors:[$e,et]}}var bo=new k;function ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),f=Math.PI/4;bo.copy(e),bo[n]=0,bo.normalize();let c=.5*o/(o+a),l=1-bo.angleTo(i)/f;return Math.sign(bo[t])===1?l*c:a/(o+a)+c+c*(1-l)}var vr=class i extends xn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let f=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,x=new k,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(f.fromArray(h,p),c.copy(f),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=l.x*Math.sign(f.x)+c.x*r,h[p+1]=l.y*Math.sign(f.y)+c.y*r,h[p+2]=l.z*Math.sign(f.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[S+0]=ti(x,c,"z","y",r,n),u[S+1]=1-ti(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),u[S+0]=1-ti(x,c,"z","y",r,n),u[S+1]=1-ti(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),u[S+0]=1-ti(x,c,"x","z",r,e),u[S+1]=ti(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[S+0]=1-ti(x,c,"x","z",r,e),u[S+1]=1-ti(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[S+0]=1-ti(x,c,"x","y",r,e),u[S+1]=1-ti(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),u[S+0]=ti(x,c,"x","y",r,e),u[S+1]=1-ti(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function sl(){let i=k,e=Math.PI*2,t=Math.PI,n=Math.sin,s=Math.cos,r=new In;r.name="N64 / optical stick";function o(B,O,fe=0,ve=0,Q=0){let Be=new In;return Be.name=O,Be.position.set(fe,ve,Q),B.add(Be),Be}function a(B,O,fe=.55,ve=0,Q={}){return new Oi({name:B,color:O,roughness:fe,metalness:ve,...Q})}let f=(B,O,fe=16251903)=>a(B,fe,.27,.09,{transparent:!0,depthWrite:!1,opacity:O,side:hn}),c=f("N64 / clear polycarbonate",.071),l=f("N64 / smoked edge",.18,14146784),h=f("N64 / frosted guide",.205),d=a("N64 / polished lip",16645114,.31,.12),u=a("N64 / pearl ABS",10920602,.39),g=a("N64 / thumb surface",14802123,.56),x=a("N64 / moulded heel",10197393,.51),m=a("N64 / carbon",1644829,.52),p=a("N64 / graphite",3420984,.41),S=a("N64 / elastomer",1776157,.78),M=a("N64 / lacquer",14694410,.34),C=a("N64 / marking",12395283,.45),I=a("N64 / mask",1907745,.67),E=a("N64 / copper",12142370,.43,.36),P=a("N64 / FPC",13323567,.41,.15),H=a("N64 / zinc",12106686,.32,.69),w=a("N64 / chrome",14869212,.28,.75),v=a("N64 / contact",14986584,.34,.53),F=a("N64 / A",1589690,.265),j=a("N64 / B",33605,.29),V=a("N64 / C",16166407,.285),ce=a("N64 / START",14159383,.29),ue=a("N64 / print blue",2503835,.5),oe=a("N64 / print red",13772350,.5);function De(B,O){let fe=new Uint8Array(B*B);for(let Q=0;Q<fe.length;Q++)O=Math.imul(O,1664525)+1013904223>>>0,fe[Q]=(O>>>23)+(O&255)+(O>>>8&255)>>>2;let ve=new Qn(fe,B,B,uo);return ve.wrapS=ve.wrapT=yi,ve.magFilter=rn,ve.minFilter=Gn,ve.generateMipmaps=!0,ve.needsUpdate=!0,ve}let ge=De(128,96),Oe=De(128,731),Xe=a("N64 / warm grey ABS",11381413,.48,.015,{bumpMap:ge,bumpScale:.052}),ot=a("N64 / shadow grey ABS",9605003,.52,.01,{bumpMap:ge,bumpScale:.047}),pt=a("N64 / joint shadow",2960175,.71),qe=a("N64 / satin shoulders",6710379,.35),Ie=a("N64 / raised bevel",13157821,.39),Je=a("N64 / warm elastomer",13420220,.69,0,{bumpMap:Oe,bumpScale:.086}),Y=a("N64 / knurled thumb rim",9868173,.64,0,{bumpMap:Oe,bumpScale:.067}),_e=a("N64 / rocker ABS",2368555,.35,0,{bumpMap:Oe,bumpScale:.025}),G=a("N64 / embossed legend",4473675,.4),ie=a("N64 / silk screen",3683901,.46),L=a("N64 / key insert",16053483,.38),X=o(r,"Lower case"),le=o(r,"Mainboard"),se=o(r,"D-pad"),Z=o(r,"Optical joystick"),y=o(r,"Keycaps"),W=o(r,"Upper case"),pe=o(r,"Cable"),he=[],ae=[];function Ge(B,O){return(O?he:ae).push(B),B}let xe=Ge(o(W,"Moulded upper housing"),!0),be=Ge(o(X,"Moulded rear housing"),!0),T=Ge(o(W,"Inspection shell"),!1),_=Ge(o(X,"Inspection pan"),!1),J;function N(B=!0){if(B=!!B,J===B)return;J=B;let O=(fe,ve)=>{for(let Q of fe)Q.visible=ve,Q.traverse(Be=>{Be.isMesh&&Be.layers.set(ve?0:31)})};O(he,B),O(ae,!B)}function de(B,O,fe,ve,Q=0,Be=0,Le=0){let me=new fn(fe,ve);return me.name=O,me.position.set(Q,Be,Le),B.add(me),me.castShadow=!ve.transparent,me.receiveShadow=!ve.transparent,ve.transparent&&(me.renderOrder=ve===c?4:3),me}let te=new Map;function rt(B,O){return te.has(B)||te.set(B,O()),te.get(B)}function Ee(B,O,fe,ve,Q,Be,Le,me,Pe,Me=0){let Ke=rt("b"+[Le,me,Pe,Me],()=>Me?new vr(Le,me,Pe,2,Me):new xn(Le,me,Pe));return de(B,O,Ke,fe,ve,Q,Be)}function Ne(B,O,fe,ve,Q,Be,Le,me,Pe=Le,Me=36){let Ke=rt("c"+[Le,me,Pe,Me],()=>new Hi(Pe,Le,me,Me));return de(B,O,Ke,fe,ve,Q,Be)}function Qe(B,O,fe,ve,Q,Be,Le,me,Pe=60){let Me=de(B,O,rt("r"+[Le,me,Pe],()=>new vi(Le,me,7,Pe)),fe,ve,Q,Be);return Me.rotation.x=-t/2,Me}function we(B,O,fe,ve,Q,Be,Le,me=48){let Pe=rt("turned"+[me,...Le],()=>new Ui(Le.map(([Me,Ke])=>new Ye(Me,Ke)),me));return de(B,O,Pe,fe,ve,Q,Be)}function Fe(B){let O=B.geometry,fe=O.getAttribute("position"),ve=new Float32Array(fe.count*2);for(let Q=0;Q<fe.count;Q++)ve[Q*2]=(fe.getX(Q)+fe.getY(Q)*.53)/13,ve[Q*2+1]=(fe.getZ(Q)-fe.getY(Q)*.39)/13;return O.setAttribute("uv",new gn(ve,2)),B}function ut(B,O,fe,ve,Q,Be=40,Le=9){return de(B,O,new bi(new ei(ve.map(me=>new i(...me))),Be,Q,Le,!1),fe)}function ft(B,O=kt){let fe=new O;fe.moveTo(B[0][0],-B[0][1]);for(let[ve,Q]of B.slice(1))fe.lineTo(ve,-Q);return fe.closePath(),fe}let ze=(B,O,fe,ve=48)=>Array.from({length:ve},(Q,Be)=>[B+fe*s(Be*e/ve),O+fe*n(Be*e/ve)]);function ct(B,O,fe,ve,Q,Be,Le=0,me=[]){let Pe=ft(ve);for(let Ke of me)Pe.holes.push(ft(Ke,Rn));let Me=new di(Pe,{depth:Be-2*Le,bevelEnabled:Le>0,bevelSegments:3,bevelSize:Le,bevelThickness:Le,steps:1});return Me.rotateX(-t/2),de(B,O,Me,fe,0,Q+Le,0)}function D(B,O,fe,ve,Q,Be,Le,me,Pe,Me=44){let Ke=ft(ze(0,0,Le,Me));return Ke.holes.push(ft(ze(0,0,Le-me,Me),Rn)),de(B,O,rt("s"+[Le,me,Pe,Me],()=>new di(Ke,{depth:Pe,bevelEnabled:!1}).rotateX(-t/2)),fe,ve,Q,Be)}let et=[[0,-48],[24,-47],[48,-45.5],[61,-43],[72,-36],[79,-24],[82,-9],[81,9],[78,25],[74,36],[67,42],[59,42],[53,37],[48,26],[44,16],[40,10],[35,8],[28,9],[23,14],[20,26],[18.3,41],[15,53],[9,59],[0,60]],We=new ei(et.concat(et.slice(1,-1).reverse().map(([B,O])=>[-B,O])).map(([B,O])=>new i(B,0,O)),!0).getSpacedPoints(228).slice(0,-1);function He(B){return We.map((O,fe,ve)=>{let Q=ve[(fe+1)%ve.length].clone().sub(ve[(fe+ve.length-1)%ve.length]).normalize();return[O.x-B*Q.z,O.z+B*Q.x]})}function Ce(B,O,fe,ve){let Q=new Gt,Be=[],Le=[],me=We.length;for(let Pe=0;Pe<ve.length;Pe++){let[Me,Ke]=ve[Pe];He(Me).forEach(([dt,St],Dt)=>{Be.push(dt,Ke,St);let Vt=Dt+Pe*me,jt=(Dt+1)%me+Pe*me,on=Dt+(Pe+1)%ve.length*me,Er=(Dt+1)%me+(Pe+1)%ve.length*me;Le.push(Vt,on,jt,jt,on,Er)})}return Q.setAttribute("position",new vt(Be,3)),Q.setIndex(Le),Q.computeVertexNormals(),de(B,O,Q,fe)}function nt(B,O,fe,ve,Q,Be){let Le=new ei(He(ve).map(([me,Pe])=>new i(me,Q,Pe)),!0);return de(B,O,new bi(Le,240,Be,6,!0),fe)}let mt=11,At=-49,Ct=-15,zt=[["START",0,-15,5.15,ce],["B",34,-15,5.9,j],["A",47,-7,6.1,F],["C up",59,-33,3.75,V],["C right",67,-25,3.75,V],["C down",59,-17,3.75,V],["C left",51,-25,3.75,V]],Lt=[[-7,32],[7,32],[7,44],[-7,44]];ct(_,"Heel plate",x,He(3.9),-13,5.4,1.65,[Lt]),ct(X,"Graphite liner",m,He(3.8),-7.6,1.3,.25,[Lt]),Ce(_,"Heel perimeter",u,[[4,-12.6],[1.9,-11.5],[.7,-9.4],[.35,-6.3],[.56,-5.9],[1.9,-5.9],[2.5,-8.8],[5,-11.3]]),Ce(_,"Vermilion seal",M,[[.48,-7.1],[.07,-6.9],[.03,-5.3],[.52,-4.9],[1.4,-5],[1.4,-6.6]]),Ce(_,"Lower side wall",l,[[.47,-5],[.06,-.9],[0,.45],[1,.45],[1.72,-5]]),nt(_,"Clear return rim",d,.5,.46,.25);let Xt=[ze(0,mt,16.1,72),ze(At,Ct,14.7,64),...zt.map(([,B,O,fe])=>ze(B,O,fe+.45,36))];ct(T,"Clear face / nine apertures",c,He(2.1),11.9,1.36,.11,Xt),Ce(T,"Curved transparent skirt",c,[[.25,.7],[.03,3.2],[.28,7.5],[.78,10],[1.38,11.9],[2.17,13.24],[2.85,12.24],[2.18,10.8],[1.42,7],[1.22,.7]]),nt(T,"Carmine face outline",C,2.01,13.01,.285),nt(T,"Polished sidewall line",d,.54,.95,.34);function yn(B){let O=B?xe:be,fe=B?Xe:ot,ve=B?13.26:-13,Q=We.length,Be=B?1:-1,Le=B?1.1:.34,me=wt=>wt<=0?0:wt>=1?1:wt*wt*(3-2*wt),Pe=We.map((wt,Ln,vn)=>{let oi=vn[(Ln+1)%Q].clone().sub(vn[(Ln+Q-1)%Q]).normalize();return[-oi.z,oi.x]}),Me=We.map((wt,Ln,vn)=>{let oi=wt.clone().sub(vn[(Ln+Q-1)%Q]),Df=vn[(Ln+1)%Q].clone().sub(wt),xl=oi.angleTo(Df),Ir=.77*oi.length()/Math.max(.001,xl),Ff=me((wt.z+5)/22),Gs=1-me((Math.abs(wt.x)-21)/17),Rr=4.25+1.52*me((wt.z+41)/24)+Ff*(5.45-3.86*Gs);return wt.z<-40&&Math.abs(wt.x)<26&&(Rr=3.2),Math.max(2.7,Math.min(Ir,Rr))});for(let wt=0;wt<3;wt++)Me=Me.map((Ln,vn,oi)=>.5*Ln+.25*(oi[(vn+1)%Q]+oi[(vn+Q-1)%Q]));let Ke=wt=>We.map((Ln,vn)=>[Ln.x+Pe[vn][0]*wt(vn),Ln.z+Pe[vn][1]*wt(vn)]),dt=Ke(wt=>Me[wt]),St=[[-20,-34],[20,-34],[21,-33],[21,-22],[20,-21],[-20,-21],[-21,-22],[-21,-33]];Fe(ct(O,B?"Controller face":"Rear shell inset",fe,dt,B?ve-1.44:ve,1.44,0,B?Xt:[Lt,St]));let Dt=[],Vt=[],jt=11;for(let wt=0;wt<=2*jt+1;wt++){let Ln=wt>jt,vn=(Ln?2*jt+1-wt:wt)*t/(2*jt),oi=Ln?1.32:.025,Df=Le+(ve-Le-Be*(Ln?1.44:0))*n(vn);Ke(Ir=>oi+(Me[Ir]-oi)*(1-s(vn))).forEach(([Ir,Ff],Gs)=>{if(Dt.push(Ir,Df,Ff),wt===jt)return;let Rr=wt===jt*2+1?0:wt+1,_l=wt*Q+Gs,Ro=wt*Q+(Gs+1)%Q,Bo=Rr*Q+Gs,yl=Rr*Q+(Gs+1)%Q;B?Vt.push(_l,Bo,Ro,Ro,Bo,yl):Vt.push(_l,Ro,Bo,Ro,yl,Bo)})}let on=new Gt;on.setAttribute("position",new vt(Dt,3)),on.setIndex(Vt),on.computeVertexNormals();let Er=on.getAttribute("normal");for(let wt=0;wt<Q;wt++)Er.setXYZ(jt*Q+wt,0,Be,0),Er.setXYZ((jt+1)*Q+wt,0,-Be,0),Er.setXYZ(wt,-Pe[wt][0],0,-Pe[wt][1]);Fe(de(O,B?"Swept upper grips":"Swept lower grips",on,fe))}yn(!0),yn(!1),Ce(be,"Recessed shell joint",pt,[[.29,.17],[.29,1.11],[1.28,1.11],[1.28,.17]]),Ee(be,"Accessory connector cavity",m,0,-9.36,-27.5,42.5,2.91,13.48,.65),Ee(be,"Socket tongue",p,0,-11.73,-27.5,37.8,2.08,3.4,.47);let Ht=[];for(let B=0;B<16;B++){let O=new xn(1.03,.18,2.36);O.translate((B-7.5)*2.12,-12.79,-27.5),Ht.push(O)}de(be,"Accessory contacts",Us(Ht),v);for(let B of[-1,1]){for(let[O,fe]of[[57,-23],[61,20],[10,19]])Ne(be,"Rear screw well",pt,O*B,-13.06,fe,2.47,.13,2.51,24),Qe(be,"Washer lip",x,O*B,-13.13,fe,2.43,.16,28),tn(be,O*B,-13.1,fe,!0);for(let O=0;O<3;O++)Ee(be,"Accessory retention rib",qe,B*(24+2.16*O),-13.12,-27.5,.87,.5,11.15,.22)}for(let[,B,O,fe]of zt)we(xe,"Keyway",pt,B,0,O,[[fe+.41,11.7],[fe+.46,12.93],[fe+.49,13.3],[fe+.32,13.38],[fe+.18,13.23],[fe+.18,11.72],[fe+.41,11.7]],36),we(xe,"Keyway fillet",Ie,B,0,O,[[fe+.88,13.24],[fe+.79,13.34],[fe+.55,13.41],[fe+.45,13.35],[fe+.42,13.24]],40);function tn(B,O,fe,ve,Q=!1){let Be=o(B,"Cross recess fastener",O,fe,ve);Q&&(Be.rotation.x=t),Ne(Be,"Countersink",m,0,0,0,1.86,.32,1.7,20),Ne(Be,"Steel cap",H,0,.32,0,1.5,.37,1.31,20);for(let Le=0;Le<2;Le++)Ee(Be,"Phillips recess",S,0,.51,0,1.67,.07,.32).rotation.y=Le*t/2+.34}for(let[B,O]of[[-62,-39],[62,-39],[-37,-44],[37,-44],[-68,0],[68,0],[-18,-4],[18,-4]])tn(T,B,13.21,O),Math.abs(B)>60&&(Ne(X,"Threaded standoff",x,B,-3.35,O,2.25,5.9,1.9,22),Ne(X,"Blind bore",S,B,-.35,O,.91,.18,.91,16),tn(_,B,-13,O,!0));for(let B of[-1,1]){tn(_,64*B,-13,27,!0),tn(_,11*B,-13,22,!0);let O=o(W,B<0?"L bumper":"R bumper",B*52,10,-46.7);O.rotation.y=-B*.152,Ee(O,"Shoulder pad",qe,0,0,0,23,6.8,8.9,2.4);for(let fe=0;fe<5;fe++)Ee(O,"Shoulder anti-slip ridge",G,B*(2.5+1.4*fe),.04,-4.44,.57,3.16,.34,.16);Ee(O,"Shoulder plunger",x,0,-1,5.25,9,3,2.9,.64),Ee(O,"Hinge pin",H,0,-2.7,3,16,1.05,1.1,.3)}let wn={N:[[[0,4],[0,0],[3,4],[3,0]]],I:[[[1.5,0],[1.5,4]]],T:[[[0,0],[3,0]],[[1.5,0],[1.5,4]]],E:[[[3,0],[0,0],[0,4],[3,4]],[[0,2],[2.4,2]]],D:[[[0,0],[2,0],[3,1],[3,3],[2,4],[0,4],[0,0]]],O:[[[.6,0],[2.4,0],[3,.65],[3,3.35],[2.4,4],[.6,4],[0,3.35],[0,.65],[.6,0]]],6:[[[3,0],[.9,0],[0,1],[0,3.25],[.75,4],[2.4,4],[3,3.25],[3,2],[0,2]]],4:[[[2.4,4],[2.4,0],[0,2.75],[3,2.75]]],A:[[[0,4],[1.45,0],[3,4]],[[.8,2.5],[2.3,2.5]]],Z:[[[0,0],[3,0],[0,4],[3,4]]],B:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[2,2],[3,3],[2,4],[0,4]]],S:[[[3,0],[.5,0],[0,.5],[0,1.5],[.5,2],[2.5,2],[3,2.5],[3,3.5],[2.5,4],[0,4]]],R:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[1.5,2],[3,4]]]};function qt(B,O,fe,ve,Q,Be,Le,me=.62){let Pe=[];for(let Me=0;Me<O.length;Me++)for(let Ke of wn[O[Me]])for(let dt=1;dt<Ke.length;dt++){let[St,Dt]=Ke[dt-1],[Vt,jt]=Ke[dt],on=new xn((Math.hypot(Vt-St,jt-Dt)+me*.64)*Le,.075,Le*me);on.rotateY(-Math.atan2(jt-Dt,Vt-St)),on.translate(Le*((St+Vt)/2-1.5+(Me-(O.length-1)/2)*4.45),0,Le*((Dt+jt)/2-2)),Pe.push(on)}return de(B,O,Us(Pe),fe,ve,Q,Be)}let Zt=o(W,"Maker mark",0,0,3.92);qt(Zt,"NINTENDO",ue,-1.46,13.39,-43.8,.77,.87),qt(Zt,"64",oe,13.5,13.4,-44.55,.55,.91),ct(Zt,"Emblem / green",j,[[-4,-40],[-1.45,-40],[-1.45,-34.4],[-4,-34.4]],13.29,.18),ct(Zt,"Emblem / blue",F,[[1.45,-40],[4,-40],[4,-34.4],[1.45,-34.4]],13.29,.18),ct(Zt,"Emblem / red",oe,[[-3.8,-40],[-1.3,-40],[3.8,-34.4],[1.3,-34.4]],13.49,.14),ct(Zt,"Emblem / top",V,[[-4,-40],[-2.74,-40.78],[-.2,-40.78],[-1.45,-40]],13.3,.17),qt(xe,"START",ie,0,13.32,-23.86,.52,.75);let ke=new vi(1.87,.36,6,25,t*1.6);ke.rotateZ(t*.2),ke.rotateX(-t/2),de(xe,"C key group",ke,ie,59,13.29,-25);let $=[[-70,-28],[-61,-38],[61,-38],[71,-27],[71,-4],[67,4],[16,4]];for(let B=1;B<=32;B++){let O=.411+B*(t-.822)/32;$.push([17.46*s(O),mt-17.46*n(O)])}$.push([-66,4],[-70,-5]),ct(le,"FR4 with stick recess",I,$,0,2.12,.25,[ze(65,-6,1.8,18),ze(-65,-6,1.8,18)]);function Te(B,O=2.18,fe=.42,ve=E){for(let Q=1;Q<B.length;Q++){let[Be,Le]=B[Q-1],[me,Pe]=B[Q];Ee(le,"Etched bus",ve,(Be+me)/2,O,(Le+Pe)/2,Math.hypot(Be-me,Le-Pe)+.11,.074,fe).rotation.y=-Math.atan2(Pe-Le,me-Be)}}for(let B=0;B<4;B++){let O=B*1.16;Te([[-52,-8-O],[-14,-8-O],[-10,-17-O],[10,-17-O],[13,-10-O],[33,-10-O],[36,-14-O],[59,-14-O]]),Te([[46,-7-O],[27,-7-O],[23,-11-O],[18,-11-O]]),Te([[22+O,-36],[22+O,-26],[12+O,-23],[12+O,-18]])}Te([[-64,1],[-67,-5],[-67,-27],[-59,-35],[59,-35],[68,-26],[68,-5],[65,1],[20,1]],2.18,.24);for(let B=-9;B<=9;B++)for(let O=0;O<6;O++){let fe=B*6.6,ve=-33+O*6.6;O>3&&Math.abs(fe)<18||(B*43+O*41+1e3)%11<5||Math.abs(fe+49)<14&&ve>-28||Ne(le,"Plated via",E,fe,2.195,ve,.48,.16,.48,10)}let gt=o(le,"Serial converter",-19,2.22,-27);Ee(gt,"Controller IC",m,0,1.28,0,14,2.6,6.2,.35),Ne(gt,"Pin 1",x,-5.1,2.59,-1.8,.52,.1,.52,14);for(let B=0;B<8;B++)for(let O of[-1,1])Ee(gt,"Gull wing leg",H,-5.74+B*1.64,.58,3.6*O,.61,1.11,1.42);for(let B=0;B<3;B++)Ee(le,"Cable contact",v,19+2.75*B,2.32,-35,1.9,.36,4.2);for(let B of[-1,1])Ee(le,"Shoulder switch",p,B*52,4.3,-36,8.3,4.2,5.2,.4);let _t=o(X,"Z return linkage",0,0,38);Ee(_t,"Z button",u,0,-9.2,0,12.8,12.7,10.9,1.85),qt(_t,"Z",p,0,-2.81,0,.93),Ne(_t,"Pivot rod",H,0,-3.4,-4,.77,20.5).rotation.z=t/2;for(let B of[-1,1])Ne(_t,"Axle retaining clip",m,B*8.45,-3.4,-4,2.23,1.6,2.23,24).rotation.z=t/2;ut(_t,"Z spring",w,Array.from({length:117},(B,O)=>[1.46*s(O*e/12),-3.85+1.46*n(O*e/12),5.35+O*.081]),.28,145,6),Ee(le,"Z flex header",m,20,2.81,1.62,7.1,1.1,3.3,.29),Ee(le,"FPC fold",P,20,-1.58,4.88,5.12,8.58,.37,.08),Ee(le,"FPC flange",P,20,2.55,3.89,5.12,.34,2.28),ct(le,"Z flex circuit",P,[[17.44,4.85],[22.56,4.85],[22.56,9.65],[2.56,24.65],[2.56,33],[-2.56,33],[-2.56,22.05],[17.44,7.05]],-6.02,.27);for(let B=0;B<4;B++){let O=B*1.12-1.68;Te([[20+O,5.04],[20+O,8.35+O*.51],[O,23.35+O*.51],[O,32.8]],-5.7,.21,M)}let Pt=o(se,"Directional well",At,0,Ct);Ge(D(Pt,"Acrylic guide",h,0,2.27,0,14.23,.91,12.24),!1),Ge(Qe(Pt,"Rim",d,0,14.46,0,13.8,.44),!1);let Et=o(xe,"Directional recess",At,0,Ct);function sn(B,O){return[[-O,-B],[-B,-B],[-B,-O],[B,-O],[B,-B],[O,-B],[O,B],[B,B],[B,O],[-B,O],[-B,B],[-O,B]]}ct(Et,"Keyed shadow",pt,ze(0,0,14.62,64),10.61,1.45,.04,[sn(4.75,11.38)]),Fe(ct(Et,"D-pad surround",Xe,ze(0,0,14.61,64),12.02,1.26,.08,[sn(5,11.69)])),Qe(Et,"Directional seat",Ie,0,13.27,0,14.6,.24),Ne(Pt,"Central pivot",H,0,6.48,0,2,7.53,2.14);let Jt=o(Pt,"Rocker",0,10,0);ct(Jt,"Cruciform",_e,sn(3.95,10.6),0,6.48,.53),we(Jt,"Centre depression",p,0,0,0,[[0,6.475],[2.51,6.475],[2.65,6.515],[2.41,6.65],[1.97,6.57],[0,6.505]],40);for(let B=0;B<4;B++){let O=o(Pt,"Directional membrane");O.rotation.y=B*t/2,Ne(O,"D-pad plunger",u,0,6.12,-8.25,2.24,6.65),Ne(O,"D-pad pad",S,0,2.61,-8.25,3.3,.84);let fe=o(Jt,"Embossing");fe.rotation.y=B*t/2,ct(fe,"Arrow",G,[[-1.83,-7.19],[0,-9.47],[1.83,-7.19]],6.45,.23,.068);for(let ve=0;ve<2;ve++)Ee(fe,"Finger ridges",G,0,6.5,-5.4-ve*.73,4.14,.235,.31,.09)}for(let B=0;B<zt.length;B++){let[O,fe,ve,Q,Be]=zt[B],Le=o(y,O,fe,0,ve);if(Ne(Le,"Membrane",m,0,2.93,0,Q*.73,1.39,Q*.68),Ne(Le,"Carbon pill",x,0,3.8,0,Q*.52,.55),Ne(Le,"Key stem",u,0,8.52,0,Q*.48,8.88),we(Le,"Retainer",Be,0,0,0,[[0,10.37],[Q+.5,10.37],[Q+.64,10.53],[Q+.64,11.14],[Q+.42,11.32],[0,11.32]],40),we(Le,"Cap",Be,0,0,0,[[0,11.25],[Q,11.25],[Q,15.98],[Q-.05,16.46],[Q-.17,16.85],[Q-.42,17.13],[Q-.74,17.29],[Q-1.08,17.34],[Q-1.47,17.25],[Q*.5,17.19],[0,17.19]],48),B===0)Ge(qt(Le,O,L,0,17.24,0,.32,.68),!1);else if(B<3)qt(Le,O,L,0,17.24,0,1.06,.74);else{let me=o(Le,"C direction");me.rotation.y=-(B-3)*t/2,ct(me,"Arrow",ie,[[-1.72,.91],[0,-1.58],[1.72,.91]],17.18,.17,.04)}}let z=o(Z,"Stick cartridge",0,0,mt),ne=o(z,"Gimbal frame",0,5.76,0);Ge(D(z,"Clear cartridge",h,0,-4,0,15.6,1.02,18.15,64),!1),Ge(Qe(z,"Top edge",d,0,14.1,0,15.11,.45),!1);let re=Ge(o(z,"Octagonal guide"),!0);D(re,"Grey cartridge",qe,0,-4,0,15.6,.97,16.18,64);let q=ze(0,0,10.95,8);ct(re,"Octagonal bezel",Ie,ze(0,0,15.34,64),12.08,2.68,.29,[q]),ct(re,"Guide shadow",pt,ze(0,0,13.2,64),11.39,.77,.09,[ze(0,0,9.32,8)]),Qe(re,"Bezel highlight",Ie,0,14.73,0,14.53,.22,64),Qe(xe,"Bezel joint",qe,0,13.24,mt,15.95,.25,64);let Ve=new Gt,it=[[11.08,14.49,0],[10.64,14.68,0],[9.56,14.96,.09],[6.7,15.1,.43],[4.13,15.18,.88],[2.87,15.24,1],[2.6,15.2,1],[2.53,15.03,1]],b=48,R=[],U=[],K=[];for(let B=0;B<it.length;B++)for(let O=0;O<b;O++){let[fe,ve]=it[B],Q=e*O/b,Be=fe*(B<3?s(t/8)/s(Q%(t/4)-t/8):1);if(K.push(Be*s(Q),ve,Be*n(Q)),U.push(s(Q)*Be/16,n(Q)*Be/16),B>0){let Le=B*b+O,me=B*b+(O+1)%b;R.push(Le-b,Le,me-b,Le,me,me-b)}}let ee=new vt(K,3);Ve.setAttribute("position",ee),Ve.setAttribute("uv",new vt(U,2)),Ve.setIndex(R),de(re,"Floating dust boot",Ve,a("N64 / pivot diaphragm",3881278,.64,0,{side:hn}),0,0,0),Ne(z,"Cartridge floor",x,0,-4.61,0,15.6,1.49,15.6,56),Ne(z,"Socket",S,0,-2,0,14.44,2.94,13.68,56),Ne(z,"Bearing",p,0,.4,0,6.83,2.1,6.32,44),Ne(z,"Ball race",H,0,1.83,0,5.16,1.04,4.62);let Se=o(ne,"Analogue shaft");de(Se,"Spherical pivot",new ws(4.25,36,20),m),Ne(Se,"Shaft",x,0,7.38,0,2.28,10.77,2.1),we(Se,"Stem taper",u,0,0,0,[[0,10.94],[2.42,10.94],[2.66,11.45],[3.27,12.32],[4.56,13.09],[6.87,13.86],[7.21,14.38],[0,14.38]],48);let Re=[[0,14.26],[6.86,14.26],[7.46,14.52],[7.83,14.93],[7.98,15.49],[7.93,16.15],[7.66,16.69],[7.27,17.07],[6.83,17.16],[6.55,17.1]];for(let B of[6.04,4.58,3.12,1.66]){let O=16.43+.0134*B*B;Re.push([B+.41,O+.06],[B+.24,O+.16],[B+.13,O+.28],[B,O+.32],[B-.14,O+.26],[B-.28,O+.072],[B-.44,O-.025])}Re.push([.8,16.44],[0,16.43]),we(Se,"Thumb cap",Je,0,0,0,Re,64),Qe(Se,"Rolled perimeter",Y,0,14.89,0,7.75,.15,64);let ht=[];for(let B=0;B<72;B++){let O=B*e/72,fe=new xn(.21,.8,.145);fe.rotateZ(.23),fe.translate(0,15.62,7.954),fe.rotateY(O),ht.push(fe)}de(Se,"Fluted edge",Us(ht),Y);let Ze=[],je=9.68,ye=24;for(let B=0;B<2;B++){let O=o(ne,B?"Pitch counter":"Roll counter");B&&(O.rotation.y=t/2);let fe=o(O,B?"Pitch bearing":"Slotted wheels",0,0,je),ve=o(fe,B?"Pitch wheel":"Roll wheel"),Q=[];for(let dt=0;dt<ye;dt++){let St=dt*e/ye,Dt=.303*e/ye,Vt=(jt,on)=>[jt*s(on),jt*n(on)];Q.push([Vt(2.62,St-Dt),Vt(4.14,St-Dt),Vt(4.14,St+Dt),Vt(2.62,St+Dt)])}let Be=ct(ve,"24 slotted apertures",m,ze(0,0,4.69,96),-.39,.78,0,Q);Be.rotation.x=t/2,Be.position.set(0,0,-.39),Qe(ve,"Plated perimeter",H,0,0,.41,4.48,.12,56).rotation.x=0,Ne(ve,"Encoder centre",v,0,0,.11,1.82,1.24,1.76,24).rotation.x=t/2,Ne(ve,"Recessed pin",m,0,0,.91,.93,.72,.93,18).rotation.x=t/2,Ee(ve,"Index",M,0,1.89,.46,.46,1.16,.18),Ne(O,"Output spindle",H,0,0,6.93,.79,4.9,.79,22).rotation.x=t/2;let Le=o(O,B?"Pitch yoke":"Roll yoke"),me=B?7.81:5.32,Pe=B?6.75:5.58;for(let dt of[-1,1])Ee(Le,"Fork rail",B?x:p,dt*3.02,me,0,.93,.88,Pe*2,.19),Ee(Le,"End bridge",B?x:p,0,me,Pe*dt,6.86,.87,.98,.19),Ee(Le,"Yoke arm",B?x:p,0,me*.5,Pe*dt,1.54,me,1.01,.19),Ne(Le,"Follower",v,0,0,dt*Pe,1.33,1.72,1.23,18).rotation.x=t/2;let Me=o(O,B?"LED and sensor":"Roll photocell",B?-3.42:3.42,0,je),Ke=a(B?"N64 / pitch LED":"N64 / roll LED",16738852,.22,.03,{emissive:16732928,emissiveIntensity:.76});Ee(Me,"Carrier",p,0,-4.68,0,2.33,2.6,5.32,.12);for(let dt of[-1,1]){let St=o(Me,dt>0?"Receiver":"Emitter",0,0,dt*1.86);Ee(St,"Insulator",m,0,-1.91,0,2.17,5.87,1.62,.21),Ee(St,"Anode",v,0,-3.21,dt*.9,.53,5.71,.25),Ne(St,"Lens",dt<0?Ke:v,0,0,-dt*.91,.77,.66,.71,18).rotation.x=t/2}Ze.push({fork:Le,wheel:ve,lamp:Ke})}let Ue=o(pe,"Three-wire lead",22,4,-44);Ne(Ue,"Strain relief",S,0,0,-.6,3.41,9.53,2.91,28).rotation.x=t/2;for(let B=0;B<4;B++)Qe(Ue,"Cord rib",p,0,0,-1.5-B*1.5,3.16,.36,24).rotation.x=0;ut(Ue,"Lead",S,[[0,0,-3],[0,2,-9],[7,2,-14],[28,1,-14],[47,0,-9],[51,0,-4],[48,0,-1],[32,0,-3],[22,3,-11],[31,5,-20],[43,5,-21],[59,5,-20]],1.85,88,11),Ne(Ue,"Plug barrel",u,65,5,-20,4.1,14.6,5.62,36).rotation.z=-t/2,Ne(Ue,"Plug opening",m,72.4,5,-20,4.73,.43,4.73,36).rotation.z=-t/2;for(let B=-1;B<=1;B++)Ne(Ue,"Plug terminal",v,72.65,5,-20+B*2.12,.54,.57,.54,12).rotation.z=-t/2;let Ae=B=>Math.min(1,Math.max(0,B)),st=B=>(B=Ae(B),B*B*(3-2*B));function bt(B=0,O=.5,fe=0){B=Ae(B),O=Ae(O);let ve=st(B/.55),Q=st((B-.39)/.61),Be=st((B-.16)/.84);X.position.set(-76*Q,-19*ve,4*Q),_t.position.set(12*Q,7*Q,38),le.position.set(-39*Q,0,5*Q),se.position.set(-15*Q,9*Be,4*Q),Z.position.set(21*Q,11*st((B-.105)/.348),-5*Q),y.position.set(0,17*Be,2*Q),W.position.set(52*Q,36*ve,-2*Q);let Le=1-.999*st(B/.26);Ue.scale.setScalar(Le),pe.position.copy(le.position);let me=2*O-1,Pe=.222*me*n(3.62*fe),Me=-.354*me;Se.rotation.set(Pe,0,Me,"ZXY");for(let dt=0;dt<it.length;dt++){let St=(it[dt][1]-5.76)*it[dt][2],Dt=-St*Math.tan(Me),Vt=St*Math.tan(Pe)/s(Me);for(let jt=0;jt<b;jt++){let on=dt*b+jt;ee.setXYZ(on,K[3*on]+Dt,K[3*on+1],K[3*on+2]+Vt)}}ee.needsUpdate=!0,Ve.computeVertexNormals();let Ke=[Me,Pe];Ze.forEach(({fork:dt,wheel:St,lamp:Dt},Vt)=>{dt.rotation.z=Ke[Vt],St.rotation.z=-Ke[Vt]*4.5,Dt.emissiveIntensity=Math.cos(St.rotation.z*ye)>Math.cos(.606*t)?1.3:.08}),Jt.rotation.set(-.025*Pe,0,.025*Me),r.updateMatrixWorld(!0)}return bt(0,.5,0),N(!1),{root:r,pose:bt,finish:N,focus:[21,16.76,6]}}function rl(){let i=Math.PI,e=2*i,t=k,n=new In;n.name="2020 DualSense";let s=[],r=[],o=[],a=new Map,f=(b,R,U=.44,K=.06,ee=1,Se=0)=>{let Re=new Oi({name:b,color:R,roughness:U,metalness:K});return ee<1&&(Re.opacity=ee,Re.transparent=!0,Re.depthWrite=!1,Re.side=hn,Re.forceSinglePass=!0),Se&&(Re.emissive.set(R),Re.emissiveIntensity=Se),Re},c=f("Pearl white ABS",14869995,.41,.025),l=f("White resin edge",16645369,.29),h=f("Anodised charcoal",2368810,.45,.39),d=f("Grip elastomer",1447447,.75,.03),u=f("Graphite thermoplastic",2105638,.39,.13),g=f("Carbon contact",855314,.44),x=f("Slate solder mask",1645601,.66),m=f("Tinned leads",8882832,.36,.7),p=f("Brushed steel",9804187,.28,.78),S=f("Brass reduction gears",13801788,.34,.61),M=f("Copper tracks",11813941,.42,.36),C=f("Vermilion retaining rings",14891541,.37,.16,1,.02),I=f("Status light",16729362,.32,.09,1,.8),E=f("Clear injection moulding",13489374,.33,.1,.045),P=f("Cut polycarbonate edge",15133682,.23,.09,.21),H=f("Optical diffuser",11450308,.35,.21,.15),w=f("Frosted key cap",14934746,.34,.16,.61),v=f("Smoked actuator cover",7500405,.39,.16,.64),F=f("Microtextured thumb grip",2369068,.69,.01),j=f("Knurled thumb rim",2040361,.53,.04),V=f("Midnight satin inlay",1513762,.43,.09),ce=f("Satin nickel accent",6778496,.33,.55),ue=f("Polar white ABS",15330546,.39,.035),oe=f("Opal key inserts",11778766,.32,.12),De=f("Recessed key marking",3356999,.42,.09),ge=f("Blue light guide",1671423,.21,.15,1,1.1),Oe=f("Pearlescent capacitive surface",14541289,.42,.035),Xe=f("Optical resin",15267839,.13,.08,.22),ot=f("Trigger satin graphite",3620168,.32,.21);ot.vertexColors=!0;let pt=new Uint8Array(9216*4),qe=123069;for(let b=0;b<pt.length;b+=4)qe=Math.imul(1664525,qe)+1013904223>>>0,pt[b]=pt[b+1]=pt[b+2]=qe>>>24,pt[b+3]=255;function Ie(b,R,U){let K=new Qn(pt,96,96,mn);K.wrapS=K.wrapT=yi,K.repeat.set(...U),K.magFilter=rn,K.minFilter=Gn,K.generateMipmaps=!0,K.needsUpdate=!0,b.bumpMap=K,b.bumpScale=R}Ie(F,.064,[5,1.75]),Ie(ue,.017,[1,1]),Ie(Oe,.021,[.09,.09]),Ie(V,.024,[1,1]);function Je(b,R,U,K,ee=56){return ie(b,R,G("turn "+[ee,...U.flat()],()=>new Ui(U.map(([Se,Re])=>new Ye(Se,Re)),ee)),K)}function Y(b,R,U=0,K=0,ee=0){let Se=new In;return Se.name=R,Se.position.set(U,K,ee),b.add(Se),Se}function _e(b,R,U,K){let ee=Y(n,b);return s.push([ee,R,U,K]),ee}function G(b,R){return a.has(b)||a.set(b,R()),a.get(b)}function ie(b,R,U,K,ee=0,Se=0,Re=0){let ht=new fn(U,K);return ht.name=R,ht.position.set(ee,Se,Re),ht.castShadow=!K.transparent,ht.receiveShadow=!K.transparent,K.transparent&&(ht.renderOrder=K===E?4:K===P?3:K===w?2:1),b.add(ht),ht}function L(b,R,U,K,ee,Se,Re,ht,Ze,je=0){return ie(b,R,G("box "+[Se,Re,ht,je],()=>je?new vr(Se,Re,ht,1,je):new xn(Se,Re,ht)),Ze,U,K,ee)}function X(b,R,U,K,ee,Se,Re,ht,Ze=32,je=Se){return ie(b,R,G("can "+[Se,Re,Ze,je],()=>new Hi(je,Se,Re,Ze)),ht,U,K,ee)}function le(b,R,U,K,ee,Se,Re,ht,Ze=40,je=6){return ie(b,R,G("ring "+[Se,Re,Ze,je],()=>new vi(Se,Re,je,Ze).rotateX(-i/2)),ht,U,K,ee)}function se(b,R,U,K,ee,Se=!0,Re=!1,ht=0){let Ze=U.map(ye=>new t(...ye)),je=new ei(Ze,Re,Se?"centripetal":"catmullrom",0);return ie(b,R,new bi(je,ht||(Ze.length-(Re?0:1))*(Se?4:1),K,5,Re),ee)}function Z(b){return new kt(b.map(([R,U])=>new Ye(R,U)))}function y(b,R,U,K){let ee=new Rn;ee.absarc(R,U,K,0,e,!0),b.holes.push(ee)}function W(b,R,U,K,ee,Se,Re,ht,Ze=0,je=12){let ye=new di(U,{depth:ht,curveSegments:je,bevelEnabled:!!Ze,bevelSegments:2,bevelSize:Ze,bevelThickness:Ze});return ye.rotateX(i/2).translate(0,ht/2,0),ie(b,R,ye,K,ee,Se,Re)}function pe(b,R,U,K,ee=1){X(b,"Captive screw",R,U,K,ee,.45,m,12),L(b,"Cross recess",R,U+.234,K,1.4*ee,.04,.23*ee,g),L(b,"Recess stem",R,U+.235,K,.23*ee,.042,1.3*ee,g)}function he(b,R,U=0,K=0){let ee=new kt;return ee.moveTo(U-24*R,K-15*R),ee.bezierCurveTo(U-26*R,K-15*R,U-26*R,K-13*R,U-26*R,K-11*R),ee.lineTo(U-21*R,K+10*R),ee.bezierCurveTo(U-20*R,K+14*R,U-18*R,K+15*R,U-14*R,K+15*R),ee.lineTo(U+14*R,K+15*R),ee.bezierCurveTo(U+18*R,K+15*R,U+20*R,K+14*R,U+21*R,K+10*R),ee.lineTo(U+26*R,K-11*R),ee.bezierCurveTo(U+26*R,K-13*R,U+26*R,K-15*R,U+24*R,K-15*R),ee.lineTo(U-24*R,K-15*R),ee}let ae=_e("01 \xB7 White rear housing",-79,-24,35),Ge=_e("02 \xB7 Dual wing circuits",-79,-24,35),xe=_e("03 \xB7 Haptic actuators",-57,-11,29),be=_e("04 \xB7 Logic board and grille",-34,-8,27),T=_e("05 \xB7 Stick gimbals",41,29,14),_=_e("06 \xB7 Adaptive feedback units",-22,26,12),J=_e("07 \xB7 Trigger paddles",-1,38,12),N=_e("08 \xB7 Elastomer keys and lenses",86,49,-31),de=_e("09 \xB7 Polycarbonate face and pad",91,49,-20),te=new kt;te.moveTo(0,-49.2),te.bezierCurveTo(12,-49.2,26,-50,38,-50),te.bezierCurveTo(53,-50,60,-41,65.8,-24),te.bezierCurveTo(73,-4,79.7,17,79.8,35),te.bezierCurveTo(80,51,74,59,65,59),te.bezierCurveTo(55,59,51,53,47,42),te.bezierCurveTo(42,28,40,23,29,21.8),te.bezierCurveTo(21,21,9,21,0,21);let rt=te.getPoints(10),Ee=rt.concat(rt.slice(1,-1).reverse().map(b=>new Ye(-b.x,b.y))),Ne=Ee.length,Qe=Ee.map((b,R)=>{let U=Ee[(R+1)%Ne].clone().sub(Ee[(R+Ne-1)%Ne]).normalize();return new Ye(-U.y,U.x)}),we=b=>Ee.map((R,U)=>[R.x+Qe[U].x*b,R.y+Qe[U].y*b]),Fe=(b,R)=>-8*Math.pow(Math.max(0,R-5)/54,1.55);function ut(b,R,U){let K=[],ee=[];R.forEach(([Re,ht],Ze)=>we(Re).forEach(([je,ye],Ue)=>{if(K.push(je,ht+Fe(je,ye),ye),Ze){let Ae=(Ze-1)*Ne+Ue,st=(Ze-1)*Ne+(Ue+1)%Ne;ee.push(Ae,Ae+Ne,st,st,Ae+Ne,st+Ne)}}));let Se=new Gt;return Se.setAttribute("position",new vt(K,3)),Se.setIndex(ee),Se.computeVertexNormals(),ie(ae,b,Se,U)}let ft=b=>Math.exp(-b*b);function ze(b,R){let U=Math.abs(b),K=54.9+.226*R,ee=16.83-.068*R,Se=11.8*ft((U-K)/ee)*ft((R-15)/35.8),Re=3.1*ft((U-40)/18.6)*ft((R+22)/18),ht=1.91*ft(b/35)*ft((R+12)/26);return-15.4+Fe(b,R)-Se-Re-ht}function ct(b,R){return new t(ze(b+.035,R)-ze(b-.035,R),-2*.035,ze(b,R+.035)-ze(b,R-.035)).normalize()}function D(){let b=[],R=[],U=[],K=new Map,ee=[],Se=[],Re=3.4,ht=Re*Re,Ze=(me,Pe,Me,Ke)=>{let dt=b.length/3;return b.push(me,Pe,Me),R.push(me*.064,Me*.064),Ke&&Se.push([dt,Ke]),dt},je=(me,Pe)=>{let Me=me.x,Ke=me.y,dt=(Math.round(Me*4096)+35e4)*11e5+(Math.round(Ke*4096)+3e5)+(Pe?1e12:0);if(K.has(dt))return K.get(dt);let St=Pe?-12.3+Fe(Me,Ke):ze(Me,Ke),Dt=Pe?new t(0,1,(Fe(Me,Ke-.03)-Fe(Me,Ke+.03))/.06).normalize():ct(Me,Ke),Vt=Ze(Me,St,Ke,Dt);return K.set(dt,Vt),Vt},ye=(me,Pe,Me)=>{let Ke=me.distanceToSquared(Pe),dt=Pe.distanceToSquared(Me),St=Me.distanceToSquared(me);if(Math.max(Ke,dt,St)>ht){dt>=Ke&&dt>=St?[me,Pe,Me]=[Pe,Me,me]:St>Ke&&([me,Pe,Me]=[Me,me,Pe]);let Dt=me.clone().lerp(Pe,.5);ye(me,Dt,Me),ye(Dt,Pe,Me);return}U.push(je(me,!1),je(Pe,!1),je(Me,!1),je(Me,!0),je(Pe,!0),je(me,!0))},Ue=we(9).map(([me,Pe])=>new Ye(me,Pe));Ue[0].x=Ue[Ne/2].x=0;let Ae=Ue.slice(0,Ne/2+1),st=me=>new Ye(-me.x,me.y),bt=[];function B(me,Pe,Me){let Ke=Ae.length;Ae.push(new Ye(Pe,Me)),me.forEach((dt,St)=>bt.push([dt,me[(St+1)%me.length],Ke]))}let O=(me,Pe)=>Array.from({length:Pe-me+1},(Me,Ke)=>me+Ke);B([...O(0,20),...O(59,70)],28,-12),B(O(20,59),54,8);for(let[me,Pe,Me]of bt)ye(Ae[me],Ae[Pe],Ae[Me]),ye(st(Ae[Me]),st(Ae[Pe]),st(Ae[me]));for(let me=0;me<Ne;me++){let Pe=(me+1)%Ne,Me=Math.max(1,2**Math.ceil(Math.log2(Ue[me].distanceTo(Ue[Pe])/Re)));for(let Ke=0;Ke<Me;Ke++){let dt=Ue[me].clone().lerp(Ue[Pe],Ke/Me),St=Ee[me].clone().lerp(Ee[Pe],Ke/Me);ee.push([dt,St])}}let fe=ee.map(([me])=>je(me,!1));function ve(me){for(let Pe=0;Pe<fe.length;Pe++){let Me=(Pe+1)%fe.length;U.push(fe[Pe],me[Pe],fe[Me],fe[Me],me[Pe],me[Me])}fe=me}for(let me=1;me<=13;me++){let Pe=me*i/26,Me=Math.sin(Pe),Ke=1-Math.cos(Pe);ve(ee.map(([dt,St])=>{let Dt=dt.x+(St.x-dt.x)*Me,Vt=dt.y+(St.y-dt.y)*Me,jt=(1-Ke)*ze(Dt,Vt)+Ke*(Fe(Dt,Vt)-1.1);return Ze(Dt,jt,Vt)}))}for(let[me,Pe]of[[0,1],[.32,5],[.95,7.5],[1.6,8.7],[2.4,9],[3,8.8],[3.5,8],[3.6,5],[3.6,0],[4,-5],[5.5,-10],[7,-12]])ve(ee.map(([Me,Ke])=>{let dt=Ke.x+(Me.x-Ke.x)*me/9,St=Ke.y+(Me.y-Ke.y)*me/9;return Ze(dt,Pe+Fe(dt,St),St)}));ve(ee.map(([me])=>je(me,!0)));let Q=new Gt;Q.setAttribute("position",new vt(b,3)),Q.setAttribute("uv",new vt(R,2)),Q.setIndex(U),Q.computeVertexNormals();let Be=Q.attributes.normal;for(let[me,Pe]of Se)Be.setXYZ(me,Pe.x,Pe.y,Pe.z);let Le=f("Satin rear shell",14804202,.47,.025);return Ie(Le,.021,[1,1]),ie(ae,"Swept rear cup",Q,Le)}let et=D();et.updateMatrixWorld(!0),ut("Half-shell joint",[[.055,-1],[-.05,-.85],[-.07,-.45],[.04,-.35]],h),ut("Top sealing land",[[2.3,8.98],[2.5,9.12],[3.15,8.95],[3.6,8]],l);let $e=we(4.1);se(ae,"Inside lip",$e.map(([b,R])=>[b,7.5+Fe(b,R),R]),.36,h,!1,!0);for(let b=0;b<Ne;b+=4){let[R,U]=$e[b];if(Math.abs(R)<30)continue;let K=L(ae,"Moulded strengthening web",R,-3.8+Fe(R,U),U,2.6,14,.64,c);K.rotation.y=-Math.atan2(Qe[b].y,Qe[b].x)}for(let b of[-1,1]){for(let[R,U]of[[29,-45],[61,-23],[69,7],[48,30],[71,49],[29,17]]){let K=Fe(R,U);X(ae,"Tapped spacer",b*R,K-2,U,1.46,20,l,18),pe(ae,b*R,K+8,U,.94)}for(let[R,U]of[[29,-37],[53,-19],[57,12],[61,39]]){let ee=new ls(new t(b*R,-46,U),new t(0,1,0)).intersectObject(et,!1)[0],Se=Y(ae,"Rear fastener",b*R,ee?.point.y??ze(b*R,U),U);Se.quaternion.setFromUnitVectors(new t(0,1,0),ct(b*R,U)),X(Se,"Rear screw socket",0,-.13,0,1.73,.46,h,28),le(Se,"Moulded counterbore",0,.065,0,1.65,.114,De,28,6),X(Se,"Rear recessed fastener",0,.109,0,1.14,.126,m,20);for(let Re of[-1,1])L(Se,"Drive slot",0,.18,0,1.5,.038,.29,g).rotation.y=Re*i/4}}let We=f("Laser mark",9278109,.54);function He(b,R=.112){se(ae,"Rear laser marking",b.map(([U,K])=>[U,ze(U,K)-.072,K]),R,We,!1)}[[[3,0],[.5,0],[0,.55],[0,1.35],[.55,1.91],[2.46,1.91],[3,2.49],[3,3.44],[2.46,4],[0,4]],[[.59,0],[2.4,0],[3,.62],[3,3.4],[2.4,4],[.59,4],[0,3.4],[0,.62],[.59,0]],[[0,4],[0,0],[3,4],[3,0]],[[0,0],[1.5,2.1],[3,0],[1.5,2.1],[1.5,4]]].forEach((b,R)=>He(b.map(([U,K])=>[8.28-R*4.51-U,K-18]),.2));for(let[b,R]of[[-9.7,16],[-8.3,14.8],[-6.9,10.4]])for(let U of[-1,1]){let K=Array.from({length:9},(ee,Se)=>[U*(.87+(R-1)*Se/8),b]);He(K,.11)}let nt=Y(ae,"Pairing reset port",-21.1,ze(-21.1,-12.5),-12.5);nt.quaternion.setFromUnitVectors(new t(0,1,0),ct(-21.1,-12.5)),X(nt,"Reset recess",0,-.077,0,1.01,.34,g,24),le(nt,"Reset lip",0,.087,0,1.04,.145,De,24),X(nt,"Reset pin",0,.12,0,.48,.101,p,16),L(ae,"USB surround",0,0,-49.2,14,6.8,2,h,1),L(ae,"USB opening",0,0,-50.15,11,4.7,1.2,g,.6),L(ae,"Type C tongue",0,0,-50.81,7.6,.8,.91,m),L(ae,"Bottom microphone switch",0,7.7,19.4,10,3.6,4.35,h,1.5),L(ae,"Mute key",0,9.5,19.15,9.5,1.6,4.2,m,.7),X(ae,"Headset ring",0,-3,21,3.05,2,m).rotation.x=i/2,X(ae,"TRRS socket",0,-3,22,1.87,1,g).rotation.x=i/2;let mt=[[27,-44],[43,-44],[52,-40],[59,-28],[64,-12],[68,-2],[73,19],[74,33],[73,45],[69,51],[64,53],[57,49],[53,41],[47,27],[39,16],[26,12],[23,-5],[24,-20]];for(let b of[-1,1]){let R=b<0?"Left ":"Right ",U=Y(Ge,R+"controller PCB"),K=Z(mt.map(([ye,Ue])=>[b*ye,Ue]));for(let[ye,Ue]of[[61,1],[53,18],[56,-25],[46,-38],[65,49]])y(K,b*ye,Ue,1.15);let ee=W(U,"PCB wing",K,x,0,-9.9,0,1.24),Se=ee.geometry.attributes.position;for(let ye=0;ye<Se.count;ye++)Se.setY(ye,Se.getY(ye)+Fe(Se.getX(ye),Se.getZ(ye)));ee.geometry.computeVertexNormals();let Re=Y(U,"Shoulder and front daughterboard",b*47,-1,-18);X(Re,"Contact datum",0,-1,0,17.8,2.1,g,48),X(Re,"Peripheral disk",0,1,0,16.6,2.2,h,48),le(Re,"Key membrane lip",0,2.45,0,15.9,.61,m,48),X(Re,"Membrane",0,3,0,15.35,1.2,v,48);for(let ye=0;ye<4;ye++){let Ue=ye*i/2,Ae=10*Math.sin(Ue),st=-10*Math.cos(Ue);X(Re,"Switch pocket",Ae,3.74,st,b<0?4.2:5.68,.6,g,20),le(Re,"Switch collar",Ae,4.48,st,b<0?3.84:5.52,.34,m,24),X(Re,"Switch dome",Ae,4.2,st,2.31,.82,h,18),X(Re,"Conductive carbon pill",Ae,4.8,st,1.6,.4,b<0?S:g,16),X(Re,"Switch closure",Ae,5.13,st,.83,.28,b<0?p:m,12)}let ht=[[[34,-42],[34,-34],[46,-34],[51,-29],[51,-23]],[[37,-11],[46,-11],[46,2],[54,2],[54,11],[49,11],[49,17],[56,17]],[[58,-24],[62,-24],[62,-10],[64,-10],[64,0],[67,0],[67,15],[70,15],[70,38],[68,38],[68,48],[63,48]],[[56,-12],[56,-3],[60,-3],[60,15],[57,15],[57,22]],[[33,-8],[33,-15],[29,-15],[29,-26]]];for(let ye=0;ye<ht.length;ye++){let Ue=ht[ye],Ae=(st,bt)=>Math.max(-4.4,1.1+Fe(st,bt));for(let st=0;st<Ue.length-1;st++){let[bt,B]=Ue[st],[O,fe]=Ue[st+1],ve=Ae(bt,B),Q=Ae(O,fe),Be=L(U,"Laminated copper track",b*(bt+O)/2,(ve+Q)/2,(B+fe)/2,B===fe?Math.abs(O-bt)+.95:.98,.42,bt===O?Math.hypot(fe-B,Q-ve)+.95:.98,M);B!==fe&&(Be.rotation.x=-Math.atan((Q-ve)/(fe-B)))}for(let[st,bt]of[Ue[0],Ue[Ue.length-1]])X(U,"Track via",b*st,Ae(st,bt),bt,.79,.6,S,12)}for(let ye=0;ye<13;ye++){let Ue=52+4.7*(ye%3),Ae=-1+3.4*Math.floor(ye/3);L(U,"SMD capacitor",b*Ue,-3.5,Ae,3.1,1.3,1.48,u);for(let st of[-1,1])L(U,"SMD solder",b*Ue+st*1.4,-3.4,Ae,.52,1.34,1.5,m)}L(U,"Haptics driver tray",b*57,-4,6.8,15,7.5,17.2,h,.68),L(U,"Haptics IC",b*57,.4,6.8,7.1,2.4,7.6,g,.61);for(let ye of[-1,1]){for(let Ue=0;Ue<6;Ue++)L(U,"Haptics driver pin",b*57+ye*4,.82,3.85+Ue*1.08,1.47,.51,.39,m);L(U,"Stiffening rail",b*57+ye*7.62,1,7.6,.78,2.1,16,m),pe(U,b*57+ye*7.62,2.1,12.87,.81)}L(U,"Motor bridge",b*58,1.5,15.3,17.5,1.8,1.45,p,.39),L(U,"Driver inspection window",b*57,2.35,7,15,.6,15,H),L(U,"Pulse diode",b*60,2.86,2.45,1.48,.53,1.19,I);for(let[ye,Ue]of[[36,-41],[64,-8],[69,13],[42,16],[63,49],[48,17]]){let Ae=3+Fe(ye,Ue);X(U,"PCB standoff",b*ye,Ae-6,Ue,1.27,11.6,h,12),pe(U,b*ye,Ae,Ue,.81)}for(let[ye,Ue,Ae,st]of[[30,-41,33,-28],[48,16,51,29],[66,-10,68,4]])se(U,"Wire sleeve",[[b*ye,3,Ue],[b*Ae,3+Fe(Ae,st),st]],.84,m,!1),se(U,"Return path",[[b*(ye-.72),2.71,Ue],[b*(Ae-.72),2.71+Fe(Ae,st),st]],.39,g,!1);let Ze=Y(xe,R+"linear resonant actuator",b*61.7,-4.5,31.2);Ze.rotation.order="YXZ",Ze.rotation.y=b*.196,Ze.rotation.x=.213;let je=(ye,Ue,Ae,st,bt)=>{let B=X(Ze,bt,0,0,ye,Ue,Ae,st,32);return B.rotation.x=i/2,B};je(0,8.51,16.16,p,"Steel actuator sleeve");for(let ye of[-1,1]){je(ye*7.8,8.78,.77,m,"Swaged end seam"),je(ye*8.98,8.95,1.71,h,"Elastomer cradle"),je(ye*9.82,7.5,.97,p,"End plate"),je(ye*10.38,5.2,.73,h,"Moving magnet assembly"),je(ye*11.1,1.27,1.8,m,"Guide pin");for(let Ue of[-1,1])L(Ze,"Retaining lug",Ue*8.38,1,ye*8.69,2.77,3.24,1.71,h,.43),pe(Ze,Ue*8.38,2.66,ye*8.69,.68)}L(Ze,"Coil connector",0,0,13.5,10,4.9,3.72,u,.6),X(Ze,"Haptic feedback LED",0,2.84,13.6,.82,.79,I,12),se(U,"Actuator winding",[[b*57,1,14],[b*52.7,.43,20],[b*54,-2,35],[b*60,-4,45]],.46,M),se(U,"Actuator ground",[[b*60,1,14],[b*62,1,18],[b*70,-2,29],[b*70,-4,45]],.55,g),L(ae,"L1 / R1 shoulder bumper",b*46,6,-47.65,18,4.86,4.3,u,1.18),L(ae,"Shoulder bearing",b*46,3,-46.4,15,2.1,2.7,p,.6)}let At=he(0,1.003,0,-31.7);W(Ge,"Touch digitizer backing",At,u,0,4.8,0,2.7,.38),se(Ge,"Copper touch electrode",he(0,1.011,0,-31.7).getPoints(6).slice(0,-1).map(b=>[b.x,6.26,b.y]),.55,C,!1,!0),L(Ge,"FFC plug",0,-3,-14,15,1.2,5,h,.36);for(let b=0;b<13;b++)L(Ge,"Flexible contact",b-6,-2.23,-13.6,.41,.36,3.61,S);for(let b of[-1,1]){for(let[R,U]of[[3,-6],[9,11],[19,13],[16,-1],[13,-10]])X(Ge,"Central board support",b*R,-9.6,U,1.08,5.4,c,12),pe(Ge,b*R,-6.87,U,.72);se(Ge,"Antenna return",[[4*b,-10,17.6],[11*b,-10.5,18.1],[21*b,-11,17.6],[28*b,-9,13.6]],.39,m)}L(be,"Audio and microphone controller",0,-3.75,2,17,6.2,31,u,.83),L(be,"Microcontroller",0,.1,6,11,1.71,10,g,.31);for(let b=0;b<8;b++)for(let R of[-1,1])L(be,"Castellated pin",R*5.94,.35,2+b*1.17,1.62,.48,.46,m);for(let b=0;b<4;b++)L(be,"Power bus",0,1.01,12+b,7,.25,.28,M);for(let b of[-1,1])X(be,"Status diode",b*3.8,2.8,-1.51,1.05,.88,I,16);L(be,"Speaker surround",0,4.85,-9,19,4.4,9.73,g,.96);let Ct=Z([[-8.7,-4],[-8.7,4],[8.7,4],[8.7,-4]]);for(let b=0;b<2;b++)for(let R=0;R<5-b;R++)y(Ct,(R-2+b*.5)*2.91,(b-.5)*3.2,.87);W(be,"Perforated speaker grille",Ct,m,0,7.54,-9,.89,.065,7);for(let b of[-1,1]){let R=Y(T,b<0?"Left analogue module":"Right analogue module",b*24.7,0,3.43);L(R,"Gimbal carrier",0,-6.7,0,24,5.44,24,h,1.4),L(R,"Module flex",0,-3.42,0,27,.89,24,M,.57);for(let K=0;K<4;K++){let ee=Y(R,"Encoder bearing");ee.rotation.y=K*i/2,L(ee,"Bushing",0,1,13,6.55,6.75,2.15,m,.71),L(ee,"Potentiometer",0,.24,13.7,4.8,4.5,2.42,h,.39),pe(ee,10.63,-2.7,10.63,.9)}X(R,"Gimbal ring",0,1,0,14.12,4.83,u,48),X(R,"Gimbal shield",0,4.31,0,15.61,1.22,H,48),le(R,"O-ring",0,5.35,0,15.49,.48,P),le(R,"Outer retaining ring",0,6.4,0,13.68,.88,C,48),X(R,"Thumbstick gaiter",0,7.23,0,12.85,4.55,g,48,9.97),X(R,"Pivot spindle",0,11.58,0,6.6,6.36,u),Je(R,"Thumb pad collar",[[0,12.25],[6.8,12.25],[8.3,12.76],[9.83,13.25],[10.14,13.84],[10.05,14.22],[8.82,15.15],[0,15.15]],u),Je(R,"Concave grip",[[0,13.91],[9.64,13.91],[10.41,14.27],[10.86,14.86],[10.93,16.22],[10.74,17.22],[10.22,17.96],[9.38,18.22],[8.6,18.21],[8.1,17.98],[7.65,17.47],[7.36,17.04],[6.85,16.8],[6,16.68],[4.5,16.49],[3,16.35],[1.5,16.29],[0,16.28]],F,64),le(R,"Recessed seat",0,13.65,0,9.96,.126,d,56),le(R,"Inner rubber roll",0,17.2,0,7.4,.139,j,64);let U=G("grip band",()=>{let K=[],ee=[],Re=[[10.82,14.87],[10.96,15.2],[10.974,15.68],[10.965,16.1],[10.92,16.61],[10.79,17.12],[10.51,17.59],[10.24,17.94],[9.96,18.1],[9.55,18.22],[9.1,18.25],[8.68,18.24],[8.4,18.15]];for(let Ze=0;Ze<Re.length;Ze++){let[je,ye]=Re[Ze],Ue=1.57*Math.min(1,Math.max(0,(Ze-3)/6));for(let Ae=0;Ae<144;Ae++){let st=Ae*e/144,bt=Ze!==0&&Ze!==Re.length-1&&(Ae+Ze)%2===1?.158:.012,B=je+Math.cos(Ue)*bt;if(K.push(Math.sin(st)*B,ye+Math.sin(Ue)*bt,Math.cos(st)*B),Ze>0){let O=(Ze-1)*144+Ae,fe=(Ze-1)*144+(Ae+1)%144;(Ae+Ze)%2?ee.push(O,fe,O+144,fe,fe+144,O+144):ee.push(O,fe,fe+144,O,fe+144,O+144)}}}let ht=new Gt;return ht.setAttribute("position",new vt(K,3)),ht.setIndex(ee),ht.computeVertexNormals(),ht.toNonIndexed().deleteAttribute("normal")});U.attributes.normal||U.computeVertexNormals(),ie(R,"Moulded diamond knurl",U,j);for(let K of[-1,1]){let ee=Array.from({length:21},(Se,Re)=>[16.7*Math.cos(Re*i/20),4+K*.5,16.7*Math.sin(Re*i/20)]);se(R,"Semicircular brace",ee,.39,K===1?P:m,!1),L(R,"Pivot fork",16.8*K,4.1,0,1.8,2.59,3.1,m,.4)}}function zt(b,R,U,K,ee,Se,Re,ht){let Ze=.2*Se,je=[];for(let Ae=0;Ae<Se;Ae++)for(let[st,bt]of[[-.5,-.36],[-.315,-.36],[-.135,.31],[.135,.31],[.315,-.36]]){let B=(Ae+st)*e/Se;je.push([Math.cos(B)*(Ze+bt),Math.sin(B)*(Ze+bt)])}let ye=Y(b,R,U,K,ee),Ue=Z(je);if(y(Ue,0,0,.74),ht)for(let Ae=0;Ae<6;Ae++)y(Ue,Math.sin(Ae*i/3)*Ze*.57,Math.cos(Ae*i/3)*Ze*.57,.49);return W(ye,Se+"T spur gear",Ue,S,0,0,0,1.53,0,5),X(ye,"Spindle",0,0,0,.67,3.91,p,16),le(ye,"Axle boss",0,.9,0,.84,.21,S,18),ye.rotation.y=Re,ye}for(let b of[-1,1]){let R=b<0?"L2":"R2",U=Y(_,R+" servo assembly",b*40.8,0,-38.12);L(U,"Bearing web",-b*5.6,1,0,17,1.3,7.34,h,.67),L(U,"Feed-through connector",-b*9.9,-1.5,5.1,6.7,4,2.7,m,.39);let K=Y(U,R+" DC motor"),ee=new t(0,1,0);o.push(Me=>{let Ke=new t(b*(.16+.54*Me),.32,-.95).normalize();K.quaternion.setFromUnitVectors(ee,Ke),K.position.set(-b*11+9*b*Me,.56+Me,4.8*Me).addScaledVector(Ke,-5.02)}),X(K,"Motor housing",0,-2,0,3.29,9.2,p,24);for(let Me of[-1,1])X(K,"End bearing",0,-2+4.54*Me,0,3.56,1.02,h,24);for(let Me of[-1,1])le(K,"Crimped cover",0,-2+3.65*Me,0,3.25,.17,p,24);for(let Me=0;Me<8;Me++){let Ke=Me*i/4;L(K,"Motor vent",3.26*Math.sin(Ke),-4.14,3.26*Math.cos(Ke),.61,1.72,.24,h).rotation.y=Ke}X(U,"Bevel spindle",-b*11,1.23,0,.74,2.71,m,16),X(U,"Mitre drive",-b*11,.4,0,1.46,1.42,S,16,.64),X(K,"Rotor shaft",0,3.12,0,.64,3.8,S,12);let Se=zt(U,R+" gear train",0,3.36,0,18,0,!0),Re=zt(U,R+" idler",-b*6.4,3.36,0,14,i/14,!1),ht=zt(U,R+" pinion",-b*11,3.36,0,9,b<0?i/9:0,!1);L(U,"Resistance lever",0,2.51,-4.63,3.15,1.16,4.42,m,.36);let Ze=Y(U,"Eccentric cam",0,5.1,0);L(Ze,"Cam follower",0,.04,-2.54,1.62,1.3,5.32,S,.29),X(Ze,"Follower bearing",0,.43,-4.61,1.01,1.54,m,18),se(U,"Trigger signal line",[[-b*10,-5,1],[-b*13,-3,4],[-b*10,-1,9],[-b*7,-1,8]],.47,M);let je=Y(J,R+" adaptive trigger",b*43.9,6.26,-45.37);o.push(Me=>{je.position.x=b*(43.9+5*Me)});let ye=X(je,"Trigger pivot",0,0,0,1.58,22.85,m,18);ye.rotation.z=i/2;for(let Me of[-1,1]){let Ke=X(je,"Trigger trunnion",Me*9.33,0,0,2.96,2.8,h,24);Ke.rotation.z=i/2}let Ue=new kt;Ue.moveTo(2.85,1.55),Ue.bezierCurveTo(1.35,6.7,-3.8,8.1,-10.3,7.66),Ue.bezierCurveTo(-14,7.41,-16,6.9,-16.84,4.5),Ue.bezierCurveTo(-18.8,.35,-17.8,-4.81,-15.51,-8.23),Ue.bezierCurveTo(-14.86,-8.91,-13.4,-8.62,-13.51,-7.44),Ue.bezierCurveTo(-14.22,-2.45,-14.4,2.21,-10,3.3),Ue.bezierCurveTo(-6,4.2,-3.5,2.8,-2.12,-.62),Ue.lineTo(2.85,1.55);let Ae=new di(Ue,{depth:19.6,bevelEnabled:!0,bevelSegments:5,bevelThickness:1.16,bevelSize:.58,curveSegments:15});Ae.translate(0,0,-9.8).rotateY(-i/2);let st=Ae.attributes.position;for(let Me=0;Me<st.count;Me++){let Ke=st.getX(Me),dt=st.getY(Me),St=st.getZ(Me),Dt=Ke/11;st.setXYZ(Me,Ke*(1-.065*Math.max(0,Math.min(1,(-St-5)/11))),dt-.82*Dt*Dt,St+1.28*Dt*Dt)}Ae.deleteAttribute("uv"),Ae.deleteAttribute("normal");let bt=pu(Ae,1e-4);bt.computeVertexNormals();let B=bt.attributes.normal,O=[];for(let Me=0;Me<B.count;Me++){let Ke=Math.min(1,1.7*Math.abs(B.getX(Me)));O.push(1+1.64*Ke,1+1.54*Ke,1+1.45*Ke)}bt.setAttribute("color",new vt(O,3));let fe=ie(je,"Crowned adaptive paddle",bt,ot),ve=new ls,Q=(Me,Ke,dt=!1)=>{ve.set(dt?new t(Me,Ke,-32):new t(Me,28,Ke),dt?new t(0,0,1):new t(0,-1,0));let St=ve.intersectObject(fe,!1)[0];return St?St.point.toArray():dt?[Me,Ke,-17]:[Me,8.15,Ke]};for(let Me=0;Me<5;Me++){let Ke=-4.51+1.47*Me,dt=Array.from({length:15},(St,Dt)=>Q((Dt-7)*1.07,Ke,!0));se(je,"Finger contact rib",dt,.146,u,!1)}let Be=Y(je,R+" legend"),Le=Me=>se(Be,"Raised white inlay",Me.map(([Ke,dt])=>Q(Ke*1.16,dt*1.1-7.59)),.221,l,!1);b<0?Le([[-3,-1.54],[-3,1.44],[-.5,1.44]]):(Le([[-3,1.51],[-3,-1.5],[-1.23,-1.5],[-.71,-.93],[-.71,-.32],[-1.23,.21],[-3,.21]]),Le([[-1.97,.21],[-.61,1.53]])),Le([[.23,-.78],[.63,-1.44],[2.33,-1.44],[2.88,-.83],[2.88,-.11],[.33,1.44],[3.04,1.44]]);let me=L(je,"Spring seat",-b*3.5,-1,-3.1,3.26,3.75,4.8,h,.47),Pe=Array.from({length:65},(Me,Ke)=>[-5.6+Ke*.16,2.11*Math.sin(Ke*i/4),2.11*Math.cos(Ke*i/4)]);se(je,"Torsion return spring",Pe,.25,p,!1),r.push(Me=>{let Ke=b*1.46*Me;je.rotation.x=-.24*Me,Se.rotation.y=Ke,Re.rotation.y=i/14-Ke*18/14,ht.rotation.y=(b<0?i/9:0)+2*Ke,Ze.rotation.y=Ke*.24})}let Lt=Y(de,"Transparent inspection moulding"),Xt=Y(de,"Ceramic finish moulding"),yn=[Xt],Ht=[Lt,ae.getObjectByName("Mute key"),ae.getObjectByName("Bottom microphone switch")];function tn(b=!1){for(let R of yn)R.visible=!!b;for(let R of Ht)R.visible=!b;z.scale.setScalar(b?.682:1),z.position.set(0,b?12.21:12.52,b?3.1:-30.4);for(let R of z.children)R.material=b?ce:h}let wn=we(1.04),qt=new Float32Array(27648).fill(100);for(let b=0;b<Ne;b++){let[R,U]=wn[b],[K,ee]=wn[(b+1)%Ne],Se=K-R,Re=ee-U,ht=1/(Se*Se+Re*Re||1),Ze=Math.ceil(Math.max(R,K)+10),je=Math.ceil(Math.max(U,ee)+10);for(let ye=Math.floor(Math.min(U,ee)-10);ye<=je;ye++)for(let Ue=Math.floor(Math.min(R,K)-10);Ue<=Ze;Ue++){let Ae=Math.min(1,Math.max(0,((Ue-R)*Se+(ye-U)*Re)*ht)),st=(ye+71)*192+Ue+94;qt[st]=Math.min(qt[st],(Ue-R-Ae*Se)**2+(ye-U-Ae*Re)**2)}}function Zt(b,R){let U=Math.floor(b),K=Math.floor(R),ee=b-U,Se=R-K,Re=(K+71)*192+U+94,ht=(1-Se)*((1-ee)*qt[Re]+ee*qt[Re+1])+Se*((1-ee)*qt[Re+192]+ee*qt[Re+193]),Ze=Math.min(1,Math.sqrt(ht)/8.7);return 8.78+Fe(b,R)+2.63*Ze*(2-Ze)}function ke(b,R,U,K,ee){let Se=U.extractPoints(14),Re=Vn.triangulateShape(Se.shape,Se.holes),ht=[Se.shape,...Se.holes],Ze=ht.flat(),je=[],ye=[],Ue=[],Ae=[],st=new Map,bt=(ve,Q=!0)=>{let{x:Be,y:Le}=ve,me=Math.round((Be+100)*400)*1e5+Math.round((Le+90)*400)+(Q?0:1e11);if(st.has(me))return st.get(me);let Pe=je.length/3;if(je.push(Be,Zt(Be,Le)+ee-(Q?0:1.35),Le),Q){let Ke=new t(Zt(Be-.17,Le)-Zt(Be+.17,Le),.34,Zt(Be,Le-.17)-Zt(Be,Le+.17)).normalize();Ue.push(Ke.x,Ke.y,Ke.z)}else Ue.push(0,-1,0);return Ae.push(Be*.082,Le*.082),st.set(me,Pe),Pe},B=(ve,Q,Be,Le=0)=>{let me=ve.distanceToSquared(Q),Pe=Q.distanceToSquared(Be),Me=Be.distanceToSquared(ve);if(Math.max(me,Pe,Me)>23&&Le<16){Pe>=Me&&Pe>=me?[ve,Q,Be]=[Q,Be,ve]:Me>=me&&([ve,Q,Be]=[Be,ve,Q]);let Ke=ve.clone().lerp(Q,.5);B(ve,Ke,Be,Le+1),B(Ke,Q,Be,Le+1);return}ye.push(bt(Be),bt(Q),bt(ve),bt(ve,!1),bt(Q,!1),bt(Be,!1))};for(let[ve,Q,Be]of Re)B(Ze[ve],Ze[Q],Ze[Be]);function O(ve,Q){if(ve.distanceToSquared(Q)>23){let me=ve.clone().lerp(Q,.5);O(ve,me),O(me,Q);return}let Be=je.length/3,Le=new t(Q.y-ve.y,0,ve.x-Q.x).normalize();for(let me of[ve,Q]){let Pe=Zt(me.x,me.y)+ee;je.push(me.x,Pe,me.y,me.x,Pe-1.35,me.y),Ue.push(Le.x,0,Le.z,Le.x,0,Le.z),Ae.push(me.x*.09,me.y*.09,me.x*.09,me.y*.09+.1)}ye.push(Be,Be+2,Be+1,Be+1,Be+2,Be+3)}for(let[ve,Q]of ht.entries()){Vn.isClockWise(Q)!==ve>0&&Q.reverse();for(let Be=0;Be<Q.length;Be++)O(Q[Be],Q[(Be+1)%Q.length])}let fe=new Gt;return fe.setAttribute("position",new vt(je,3)),fe.setAttribute("normal",new vt(Ue,3)),fe.setAttribute("uv",new vt(Ae,2)),fe.setIndex(ye),ie(b,R,fe,K)}let $=Z(wn),Te=new kt;Te.moveTo(0,-47.86),Te.bezierCurveTo(11,-48,21,-48.4,26.92,-47.94),Te.bezierCurveTo(27.46,-43,23.46,-27.18,25.21,-21.38),Te.bezierCurveTo(26.26,-16.08,31.91,-13.51,36.81,-8.05),Te.bezierCurveTo(41.79,-2.37,42.82,3.82,44.08,10.81),Te.bezierCurveTo(46.41,23.76,50.93,36.41,59.6,54.91),Te.bezierCurveTo(51.08,50.95,50.01,41.91,45.6,33.14),Te.bezierCurveTo(42.31,26.13,38.26,20.9,30.74,20.1),Te.bezierCurveTo(22.13,19.2,8.19,19.36,0,19.36);let gt=Te.getPoints(10),_t=Z(gt.concat(gt.slice(1,-1).reverse().map(b=>new Ye(-b.x,b.y))).map(b=>[b.x,b.y]));for(let b of[-1,1])y($,b*24.7,3.43,12.88),y(_t,b*24.7,3.43,12.11);for(let b=0;b<4;b++){y($,47+10*Math.sin(b*i/2),-18-10*Math.cos(b*i/2),5.97);let R=new Rn,U=b*i/2;[[-4.69,-12.46],[-3.88,-13.92],[3.88,-13.92],[4.69,-12.46],[4.69,-4.99],[0,-.89],[-4.69,-4.99]].forEach(([ee,Se],Re)=>R[Re?"lineTo":"moveTo"](-47+ee*Math.cos(U)+Se*Math.sin(U),-18-ee*Math.sin(U)+Se*Math.cos(U))),R.closePath(),$.holes.push(R)}ke(Xt,"Twin sculpted grip panels",$,ue,0),ke(Xt,"Satin centre housing",_t,V,.49);for(let b of[-1,1]){let R=gt.slice(9,71).map(ee=>[b*ee.x,Zt(b*ee.x,ee.y)+.402,ee.y]);se(Xt,"Wing seam",R,.216,g,!1);let U=Y(Xt,"Thumbstick seat",b*24.7,0,3.43);Je(U,"Gimbal bellows",[[6.22,8.8],[11.77,8.8],[12.61,9.62],[12.88,10.63],[12.72,11.86],[12.4,12.08],[12.11,12.02],[11.91,11.77],[11.5,11.3],[10.3,10.7],[9.2,10.45],[7.64,10.91],[6.22,11.74],[6.22,8.8]],d),le(U,"Polished thumb bezel",0,12.02,0,12.46,.182,h,64);let K=Y(Xt,b<0?"Create key well":"Menu key well",b*28.71,0,-32.17);K.rotation.y=-b*.16,L(K,"Key seat",0,11.44,0,4.16,.63,7.43,h,.31),L(K,"Satin menu key",0,12.08,0,3.54,1.78,6.85,oe,.82);for(let ee=-1;ee<=1;ee++)L(K,"Menu glyph",b<0?ee*1.44:0,11.54,-6.15+(b>0?ee:0),b<0?.4:3.35,.29,b<0?1.59:.31,De).rotation.y=b<0?ee*.31:0}let yt=he(0,.994);W(Xt,"Touch surface gasket",yt,g,0,11.79,-31.7,.72,.13);let Pt=he(0,.985).getPoints(10).slice(0,-1).map(b=>[b.x,12.23,b.y-31.7]);se(Xt,"Cobalt light guide",Pt,.423,ge,!1,!0),W(Xt,"Ceramic touchpad",he(0,.951),Oe,0,12.39,-31.7,1.24,.48);let Et=Y(Xt,"Speaker matrix",0,11.91,-9.41);for(let b=0;b<3;b++)for(let R=0;R<7-b;R++){let U=(R-3+b*.5)*2.39,K=2.03*(b-1);X(Et,"Speaker perforation",U,.018,K,.684,.128,g,12,.574),le(Et,"Port chamfer",U,.071,K,.628,.072,h,12,4)}L(Xt,"Microphone surround",0,11.8,13.41,10.9,.89,3.56,g,.43),L(Xt,"Microphone rocker",0,12.22,13.36,9.73,.87,2.84,ce,.43),L(Xt,"Indicator slash",0,12.77,13.35,5.9,.14,.49,I,.06);for(let b=0;b<5;b++)L(Xt,"Player indicator",b*2.05-4.1,12.02,-15.17,1.02,.22,.51,b===2?ge:ce,.09);let sn=Z(we(2.1));for(let b of[-1,1])if(y(sn,b*24.7,3.43,15.57),b<0)y(sn,-47,-18,14.87);else for(let R=0;R<4;R++)y(sn,47+10*Math.sin(R*i/2),-18-10*Math.cos(R*i/2),6.22);sn.holes.push(he(0,1,0,-31.7));let Jt=W(Lt,"Clear upper moulding with control openings",sn,E,0,9.45,0,1.19),Yt=Jt.geometry.attributes.position;for(let b=0;b<Yt.count;b++)Yt.setY(b,Yt.getY(b)+Fe(Yt.getX(b),Yt.getZ(b)));Jt.geometry.computeVertexNormals(),se(Lt,"Polished clear perimeter",we(2.1).map(([b,R])=>[b,9.86+Fe(b,R),R]),.48,P,!1,!0);for(let b of[-1,1]){le(Lt,"Analogue stick cut-out",b*24.7,10,3.43,15.54,.46,P,46),L(Lt,b<0?"Create":"Options",b*28.31,10.48,-31.63,3.25,2.39,6.27,h,1.1).rotation.y=-b*.13;for(let R=0;R<3;R++)L(Lt,"Menu tick",b*28.31,11.76,-32.7+R,1.64,.1,.24,c)}let A=W(Lt,"White multi-touch surface",he(0,.975),f("Satin digitizer lens",13292255,.4,.12,.31),0,10.58,-31.7,2.72,.45),z=Y(de,"Graphite emblem",0,12.52,-30.4),ne=new kt;ne.moveTo(-2.1,-6.6),ne.lineTo(-2.1,5.62),ne.lineTo(.84,6.54),ne.lineTo(.84,-3.86),ne.bezierCurveTo(3.05,-3.49,1.92,-1.47,2.24,.57),ne.bezierCurveTo(5.02,1.81,5.9,-.7,5.21,-3.07),ne.bezierCurveTo(4.77,-4.9,1.12,-5.95,-2.1,-6.6),W(z,"P stem",ne,h,0,.14,0,.27,.05);let re=new kt;re.moveTo(-2.61,-.91),re.lineTo(-6.48,.47),re.bezierCurveTo(-9.32,1.36,-8.43,3.26,-2.56,4.09),re.lineTo(-2.56,2.78),re.bezierCurveTo(-6.12,2.34,-5.92,2.06,-2.61,.91),re.lineTo(-2.61,-.91),W(z,"Left sweep",re,h,0,.12,0,.29);let q=new kt;q.moveTo(1.32,2.34),q.bezierCurveTo(3.58,1.43,5.76,.98,7.94,2.24),q.bezierCurveTo(10.06,3.54,8.31,4.09,1.32,6.48),q.lineTo(1.32,5.03),q.bezierCurveTo(7.91,2.97,6.82,2.04,1.32,3.82),q.lineTo(1.32,2.34),W(z,"Right sweep",q,h,0,.1,0,.29);let Ve=Y(N,"Directional cluster",-47,0,-18);o.push(b=>{Ve.position.x=-47-15*b,Ve.position.z=-18-1*b}),X(Ve,"Silicone membrane",0,6.7,0,14.61,2.19,H,44),yn.push(X(Ve,"Directional socket liner",0,8.33,0,14.95,1.29,h,44)),Ht.push(le(Ve,"D-pad bezel",0,9.8,0,14.76,.46,P,48));for(let b=0;b<4;b++){let R=Y(Ve,"Directional key");R.rotation.y=b*i/2;let U=[[-4.1,-12.34],[-3.46,-13.22],[3.46,-13.22],[4.1,-12.34],[4.1,-5.06],[0,-1.89],[-4.1,-5.06]],K=Y(R,"Smoked direction cap"),ee=Y(R,"Opal direction cap");yn.push(ee),Ht.push(K),W(K,"Direction cap",Z(U),v,0,10.62,0,4.85,.33),se(K,"White cap trim",U.map(([Ae,st])=>[Ae,13.37,st]),.53,l,!1,!0);for(let Ae of[-1,1])se(K,"Engraved chevron",[[Ae*1.12,13.42,-8.41],[0,13.42,-9.64]],.16,m,!1);W(ee,"Switch boot",Z(U),h,0,9.45,0,2.26,.48);let Se=W(ee,"Dished cap",Z(U),oe,0,11.95,0,2.91,.38),Re=Se.geometry.attributes.position;for(let Ae=0;Ae<Re.count;Ae++){let st=Re.getX(Ae),bt=Re.getZ(Ae),B=Re.getY(Ae);Re.setY(Ae,B+(B>0?1:.22)*(-.28+(bt+7.35)**2*.019+.009*st*st))}Se.geometry.computeVertexNormals();let ht=Se.geometry.attributes.normal;for(let Ae=0;Ae<Re.count;Ae++)if(ht.getY(Ae)>.92){let st=new t(-.018*Re.getX(Ae),1,-.038*(Re.getZ(Ae)+7.35)).normalize();ht.setXYZ(Ae,st.x,st.y,st.z)}W(ee,"Inlaid direction arrow",Z([[-1.4,-9.68],[0,-11.94],[1.4,-9.68]]),De,0,14.11,0,.12,.036);let Ze=Y(N,["Triangle button","Circle button","Cross button","Square button"][b],47+10*Math.sin(b*i/2),0,-18-10*Math.cos(b*i/2));X(Ze,"Carbon plunger",0,6.7,0,4.11,2.46,h,24);let je=Y(Ze,"Sectioned button"),ye=Y(Ze,"Sealed button");yn.push(ye),Ht.push(je),X(je,"Clear switch body",0,10.13,0,5.44,5.84,H,32),le(je,"Polished lip",0,11.08,0,5.77,.56,p,32),X(je,"Frosted switch cap",0,13.32,0,5.18,1.53,w,32,4.98),le(je,"Key edging",0,14.03,0,4.8,.3,l,32),Je(ye,"Keycup gasket",[[0,7.05],[5.92,7.05],[6.19,8.3],[6.19,10.61],[5.98,11.36],[5.65,11.51],[5.34,11.32],[5.28,8.29],[0,8.29]],h,40),Je(ye,"Frosted switch body",[[0,8.21],[5.21,8.21],[5.39,10.6],[5.35,12.32],[5.18,13.23],[4.83,13.74],[4.34,14.04],[3,14.12],[0,14.13]],oe,48),Je(ye,"Outer meniscus",[[5.22,10.94],[5.55,11.39],[5.59,12.49],[5.41,13.45],[4.96,14.08],[4.32,14.37],[3.24,14.56],[0,14.68]],Xe,48),le(ye,"Clear cap edge",0,13.73,0,4.96,.135,l,40),le(ye,"Cast seam",0,11.61,0,5.53,.12,ce,40);let Ue=(Ae,st)=>{let bt=Z(Ae);bt.holes.push(new Rn(Ae.map(([B,O])=>new Ye(B*st,O*st)))),W(Ze,"Inlaid key marking",bt,De,0,14.25,0,.26,.046)};if(b===0&&Ue([[0,-3.69],[3.42,2.49],[-3.42,2.49]],.61),b===1&&le(Ze,"Graphite circle",0,14.26,0,2.77,.414,De,32),b===2)for(let Ae of[-1,1])L(Ze,"Graphite cross",0,14.23,0,.85,.46,7.18,De,.13).rotation.y=Ae*i/4;b===3&&Ue([[-2.78,-2.78],[2.78,-2.78],[2.78,2.78],[-2.78,2.78]],.73)}function it(b=0,R=0,U=0){for(let[K,ee,Se,Re]of s)K.position.set(ee*b,Se*b,Re*b);for(let K of r)K(R);for(let K of o)K(b)}return it(),tn(!1),{root:n,pose:it,finish:tn,focus:[32.8,29.36,-27.12]}}var gu=[nl,il,sl,rl];var ol=[1977,1985,1996,2020],Pn=[0,5.84,12.34,18.88],Mo=[2.14,9.17,15.59,22.39];var kg=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),cn=(i,e,t)=>{let n=kg((i-e)/(t-e));return n*n*(3-2*n)},br=(i,e,t)=>i+(e-i)*t;function Xg(i,e){let t=e-Pn[i];if(i===0||i===1){let n=i===0?[-1,0,1,1,-1,1,0,0,0,-1,0,1,1,0,-1]:[0,0,0,-1,0,1,0,1,0,1,0,-1,0,0,0,0],s=t*2.85,r=Math.floor(s);return br(n[r-1]||0,n[r]||0,cn(s-r,0,.1))}return i===2?-Math.cos((t-5.46)*3.62+.2)*.98*cn(t,.98,1.32)*(1-cn(t,5.92,6.38)):.81*(.5-.5*Math.cos((t-5.02)*5.54))*cn(t,.9,1.23)*(1-cn(t,7.48,8.11))}function ds(i,e){if(i===1)return Math.max(0,e-Pn[1])*.84%1;let t=Xg(i,e);return i===3?t:.5+.5*t}function Vg(i,e){return(i?1-cn(e,Pn[i]+.52,Pn[i]+1.48):0)+cn(e,Mo[i],Mo[i]+.99)*(i===3?1-cn(e,25.14,26.27):1)}function xu(i){let e=Pn.findLastIndex(s=>s<=i),t=Pn.findIndex((s,r)=>r>0&&Math.abs(i-s)<.56),n=t>0?cn(i,Pn[t]-.56,Pn[t]+.56):0;return{i:e,j:t,blend:n,e:Vg(e,i),u:ds(e,i),year:t>0?Math.round(br(ol[t-1],ol[t],n)):ol[e]}}var So=k,_u=[[[-.66,.51,222,0,33,0],[-.53,.51,301,6,20,-2]],[[-.405,.57,116,1,0,-10],[-.32,.57,210,10,4,-8]],[[-.18,.94,196,0,0,-4],[.17,.89,257,-5,1,-3]],[[.06,1.23,204,6,0,-4],[.22,1.19,306,21,-7,-8]]];function wf(i,e,t){let n=cn(t,0,1),s=_u[i][0].map((g,x)=>br(g,_u[i][1][x],n)),r=cn(e,Mo[i]+.5,Mo[i]+1.5)*(1-cn(e,Pn[i+1]?Pn[i+1]-1.17:24.99,Pn[i+1]?Pn[i+1]-.52:25.65));s[0]+=Math.sin((e-Pn[i])*.83-.65)*[.063,.05,.095,.068][i],s[1]+=.024*Math.sin(e*1.18),s[2]*=1-[.104,.115,.105,.024][i]*r,s[3]+=[0,1,0,1][i]*r,s[4]+=[5,1,3,2][i]*r;let o=[[[1.018,3,14],[1.021,-3,7]],[[1.028,-8,-13],[1.012,-2,6]],[[1.016,-1,6],[1.056,-8,10]],[[1.077,10,-12],[1,-3,-6]]],[a,f,c]=o[i][0].map((g,x)=>br(g,o[i][1][x],n));s[2]/=a;let[l,h,d]=s,u=d/537;return s[3]+=u*(-f*Math.cos(l)-c*Math.sin(l)*Math.sin(h)),s[4]+=u*c*Math.cos(h),s[5]+=u*(f*Math.sin(l)-c*Math.cos(l)*Math.sin(h)),s}function yu(i){let e=new Sf({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0),e.toneMapping=Fa,e.toneMappingExposure=.86,e.shadowMap.enabled=!0,e.shadowMap.type=Ta,e.shadowMap.autoUpdate=!1;let t=new cr,n=new Sn(20,1,1,5e3),s=new So,r=new Uint16Array(336*256*4),o=atob("/wHOf39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/UoCCgoOCg4SDg4GCgYGCgYKBgoGBgYGBgIB/gH9/gH9/fn9+f35+fn19fH19fH18fX18fX17e3p7fHt7fHp5ebx/f39/gH9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/U36BgYOCg4OEg4OBgoGCgYKBgoGCgYGBgIB/gIB/f39/f35/fn5+fn18fX18fXx9fH18fXx6e3t6fHt7e3l5esB/f39/f4B/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/VX1+gYGDg4ODhISCgYKBgoKBgoKBgoGBgICAf4B/f39/f35/fn5+fnx9fH18fXx8fXx9fHt6e3p7e3x7eHl6fMN/f39/f39/f4B/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/WHx9foGCgoOEg4SEgoGCgoGCgoGCgoGBgYB/gIB/f39/f35/fn5+fX18fXx8fH18fH18e3p7ent7e3t4eXp8f8N/f39/f39/f39/f4B+gH9/foB/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/W3x8fX6BgoODg4SEhIGCgoGCgoKCgYKBgYCAgH+Af39/f35+f359fX18fHx9fHx8fH17ent6ent7e3h5eXx/gsF/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f35/f39/f39/f39/f39/X3x8e31+gIKEg4SEhIOCgYKCgoKCgoGCgYF/gIB/f4B+f39+fn59fXx8fXx8fHx8fHx6enp7ent7eHh6fH+ChLx/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f35/f39/f39/f39/f39/f39/f39/Y3x8e3t9fYGCg4SEhISDgoKCgoKCgYKCgYGBf4B/gH9/fn9+fn19fXx8fHx8fXx8fHp6enp6e3p4eHp8gIKEhLd/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/Z3x8e3t7fH2BgoSDhISFg4KCgoKCgoGCgoGBgIB/gH9/fn9+fX19fHx9fHx8fHx8enl6e3p7eXh4eX2Ag4SFhLF/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/bHt8e3t7e3t8goKEg4SFhISCgoKBgoKCgYKBgIGAf39/fn5+fX19fHx8fXx8fHx5enp6ent4eHh5fYGEhIWFg6x/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/cHx8e3t7enp6e4KEg4SEhIWEgoKCgoGCgoGBgYCAgH9+f359fX19fH18fHx8fHl6enp6e3d3eHp9gYWFhoWDhqR/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/c318fHt6enp6eHqChoOEhISEhYOBgoKCgYGBgYCAgH9/fn5+fX18fXx9fHx7eXp6enp6dnh4en2ChoaGhYOGp3x/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/dX59fXt6enp5eXZ6gYWGhISEhISEgoKBgoGBgYCAgH9/fn59fn19fH18fHl6enp6e3d3eHh4fYaGh4aGhIiivj9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/d35+fX16enp5eXd0eYGFh4WEhISEg4SCgYGBgYCAf4B+f35+fX19fXx6enp6e3p5dnh4d3Z+iImHh4eEiKG6twx/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/en59fX19enp5eHl0c3iBhYaHhYSDhIODg4OBgICAgH9/fn5+fn17e3t6e3t6eXd4eHdzd3+KjYiIh4WGmbW4q/8Bzn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f36Af39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f398fn59fX18enl4eHhxcneChYaGh4WDgoODgoKCgYCAgH5/fX18fHx7e3x7eXd4eHlzdXd/ipGJiYiFhYuluLKi/wHOf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/eYKBf4B/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f4B+fX59fXx8eXl3eHRvc3iHhoWGhoWDgoOCgoGBgX+Afn99fX18fHt8e3l4eHl4dHV2eYmQjomKh4OGj6a4rKH/Ac1/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f35vhoKCgYCAf39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/gn5+fn19fHx8eHd3d3BxeYOFhYaHhIOCg4KCgoGBgH9/fn19fHx8fHt7enh4eHl1dHZ+iZKKiomEhIaOpbesn/8BzX9/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/fn9/f1iHiYiDg4GAgIB/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f3+Ffn59fnx9fHx6eHZ3c3B4g4WHh4SDhIODg4KCgYCAf39+f318e3t7e3t6end4d3l0dX6LjouKhoSEhY2jtaqc/wHNf39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f35/f39/f39/PYaMiIiJh4OCgYB/gH9/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f4d+fn59fX18fHt5dnZ2cHiCh4iEhISEhIOEgYCBgIB/f35+fn19e3p6enp6enZ3eHh0fY2KjIiFhISFip+spZQBf39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f35/f39/f39/f39+MYKDhYmLiImJhYOCgICAf39/f39/f39/f39/f39/f4B/f39/f39/f39+f39/f39/f39/f39/f39/f39/fn9/f4p/fn59fX18fHt7d3V1c3eDiIWEhYSFhYKCgYGBgICAfn5+fX19fHx5enl5enl2d3d4fYmMjIWFhISEhZGdl44zf39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f35/f39/LX+AgYODhomMiYmKhIOBf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f41+f359fX18fHt7eXV0dneEhYWFhYaEg4KCgoKBgIF/f359fXx8fHx7enh5eXl5dXZ5foeNiYaEhYSDgoSGhoRyf39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/fn9/f39/f35/L39+f3+AgYOEhouMjo6GgX9/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39+f39/f5B/fn5+fX18fHt6e3Z0dXqChYWGhoWCg4ODg4KBgYCAf319fXx7e3x7e3l4eHl5dnZ4foiNh4WFhYODgIGBgH+Df39/f4B/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/fn9/f39/f39+f39/f39+MX5/f39+f3+AgYSHl5eNg39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/fn9/f5N/f359fn18e3x6enlzdXqChYaGhoSDg4SDhIKBgIB/f35+fXx7ent6e3p5d3h5eXR3fomMhoaFhIOBgYGAgH+Bf39/gH9/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39+f39/f39/fn9/f39+M35/f39+f39+f4CGlJyRhH+Af39/f39/f3+Af39/f39/f39/f39/f39/f35/f39/f39/f39+f39/f39+f39/fpd/f35+fX18fHt7enl0dHuChYeHhISEhISEgoKAgYB/f359fn17enp6enp6d3h4eHd2foqJhoaFhYGBgYCAgIB9gH9/f4B/f39/f3+Af39/f39/f39/f39/gH9/f39/f35/f39/f39/f39/f39+f39/f39+f39/f39+f39/fn9/NH9/f39+f39+f3+GkpySg4B/gH9/f39/f39/gH9/f39/f39/f39/f39/fn9/f39/f39+f39/f39+f39/fn9/fpp/f39+fn18fHt6enl2dHqCh4eFhIWEhYWCgoKBgYB/f359fXx9e3l5enl6eXd3eHl1foqIhoaFg4KBgIGAf4B6gH9/gH9/f3+Af39/f4B/f39/f39/f39/f4B/f39/f35/f39/f39/fn9/f39/f35/f39/f39+f39/fn9/fn9/N39/f39+f39/fn+FkZuShH+Af39/f3+Af39/f39/f39/f39/f39/f39/f39/fn9/f39/fn9/f35/f35/fn9+f55/f39+fn58fHt7eXl4c3qDh4eEhIWGhYSCgoKBgYF/f31+fHx8fHt4eXl5end3d3h4foiHh4aFgoGBgYCAgH92f4B/f4B/gH9/gH9/f4B/f39/f4B/f39/f39/f39/f39/f39+f319fX2Af3+AgH9/gH+Af39/f35/f35/f35/O39/f39+f39/fn+Ej5qTg3+Af3+Af39/f3+Af39/f39/f39/f39/f39+f39/f39+f39/fn9/fn5+f359fn1+fap/f35/fn59fHt7eXl5c3qDh4aFhYWGhYKDg4KCgYCAfn59fHx7fHt5eHl5eXl2d3h4foeIh4aDgoKAgYCAgH9qgYCAgICAgIB/gH+Af4B/gH+Af39/f39/gH9/f39/f39/fn58e3h2d3yBgICBgYGBgoWHgX9/fn9+f35+f359Q39/f39+f39/f3+CjJiPhoF/gH9/gH9/f3+Af39/f39/f39/f39/f39+f39/fn9/fn9+f35+fXx7fH1+fX5+fsJ5fX5/fn5+fHt6enl4dXmEh4WFhYaHg4ODg4OCgYGAfn58fHt7e3t7eHh4eXp1d3d6foaIh4aDgYKAgYCAf4BagH+AgICAgIGAgICAgYCAgoOAf4B/f39/gH9/f39/f39/fXZxdnR1e3+AgH+BgYCBh42LhYB+fn5+fn5+fn59UH9/f39/fn9/f3+BiJSLhICAgIB/gIB/gH+Af3+Af39/f39/f35/f35/fn9+fn9+fn5+fn5+fXx8fX5+f39+f+9rbXp9f35+fHt7eXl5dXmEh4WFhoaGg4OEg4ODgYGAfn19e3t7ent7eHh4eXl3dnd5f4WIiIWDgYGBgYCAf39Rf4B/f4B/f4B/gH+Af4CAg4WCgH+Af4B/gH9/f39/f39/e3Bmdn1/gIGAf35/f39/hI6Ng39+fn5+fn5+fn5+X39/f39/f39/f39/g4eIg4GBgYCAgH+Af4B/gH9/f4B/f39+f39/fn9+f35+f359fn19fn19f4GCgYB/f4B/f/8CMWRjbXt+fn59fHp5eXh3eYOHhYWGh4WDhISDhIKChYl/dHh7e3p6ent5eHd5eXd2d3l/hYiIhYKCgYGAgICAf01/f39/gH9/f39/f39/f39/gICAgH+Af4B/f4B/f39/f398b298gICBgYB/fn9/fn+AhISBfn19fX59fX59fn5/f39+gH9/f39/f399fH6AgoGBgICBgICAgIB/gH+Af39/f39+f35+fn99fn5+fn1+fHx8fH6GjIuGgoB/f4B//wI+Yl9oeX9+fn17e3l5eHd5hIaFhYaHhYOEhISDhIa3oX9cRnZ6enp6e3p3d3l5d3Z3eX6GiIiEg4GBgYGAf4B/T39/f39/f4B/f39+f39/fXd0en+AgICAgIB/gH9/gH9+f316e3+Af4GCgH5/fn9+f318dXh7fH18fXp7e3t8fK1+f36Af4CAf4CAf314en+CgoKCgoKBgICAgIB/gH9/gH5/f35/fn5+fn59fXx8fHx8e3x8f4mVjomCf3+Af3//AkBhX2d6fn5+fXt7eXl4d3mEhoWGhoeEhISEhIODkc6yf0wtbXp6enp6end4eHl4dXd5foaIiIWCgYKAgYCAf39Rf39/f39/f39/f39/f39+dHB2f4KAgICAgIB/gH9/f39/fnx+f4CAgYGAf35/f35+fXdudXd4enl6eHZ3eHV12X19fn+AgYCBgYGBgH5+gYKDg4KBgYCAgYCAgH+Af4B/f39+f35+fn5+fX59fnt8e3x7e3x+iZWPiYCAf39/f/8CQGFfZ3l/fn59e3t5eXh3eYSGhYWHh4SDhISEhIORzrJ/TC1sent6enp6d3h4eXh1d3l+hoiIhIOBgYGBgH+Af1J/f4B/f39/f39/f39/f351cHh/gIGAgICAgIB/f4B/fn9+e31/gH+BgoB/fn9+f359eG50eXh4eXl3dHZ0cHHceXp7gIKEhIWCg4KCgoKDg4OBgYGAgYCBgICAgIB/f39/f39+fn5+fn59fn19fX18e3t7e36Jko+HgX+Af39//wJAYV9neX5+fn18enp4eXZ5hIaFhoaHhISDhISDhIa3on9cRnV6ent6enp3eHh5eHV3eX+FiYeFgoKBgYCAgIB/VH9/f39/f4B/f39/f39/fXhweH+BgIGAgICAgIB/f39/f315fH6AgIGBgH9/fn9+f3x5cXV5e3h4eHl3dHRzbtB4eXx/g4aGhYODg4SDg4SBgYGBgYGBgYCBgICAf4B/f39/fn9+fn59fn1+fX19fX18e3t7fYmPkIWBf39/f3//AkBhX2d5fn5+fHx6enh5dnmDh4WFhoeFg4SDhIODgoWIf3V3e3t7enp7eXd5eHp2dnd6foWJh4WDgYKAgYCAf39Wf4B/f39/f3+Af39/f399enB5f4GBgIGAgICAf4B/f39+fXh6foB/gYKAf35/fn9+fXp0dXl7e3h3eHl3c3Rxx3h5fICEhoWDg4SEg4SDgYGCgYGBgYGBgYCBgICAf3+Afn9/fn5+fn1+fX19fX18fX18fXp9h42QhICAf39/f/8CQGFeZ3l+fn58e3t5eXl1eYOIhIWGhoaEg4ODg4KCgIB+fnx8e3t7e3t4d3l5eXZ2eHl/hYiHhoOBgoCBgIB/gFh/f4B/f39/f3+Af39/f355c3l/gYGBgIGAgIB/gH9/f359dnh+f4CBgoB/fn9+f359enh1eXp7e3h3eHh2c3S+fHl8gISEhISDhYSDgoKBgoGCgYKBgYGBgIGAf3+Af39/f39+f35+fX1+fH19fXx9fHx9fH6EjY6EgIB/f39//wJAYV5meX5+fXx7e3p5eHR6g4eGhIWGhoSDg4OCgoGBf39+fHx8e3t8end5eXl5dXd4en2GiIeGhIGCgIGAgIB/W39/f3+Af39/f4B/f39/fnp1eYCBgYGAgYCAf3+Af39/fn11dn5/gIGBgX5/f35/fn17eHl4ent6enl3d3h1crp7fH2AgoOEhYSEg4KCgoKCgYKCgYKBgYB/gIB/gH9/gH5/f39+fn9+fn58fXx9fHx9fHx8foOOjISAgH9+f3//AkBhXmZ4fn58fHt7enl4c3qDh4eEhIaFhoKDgoKCgYCAfn59fHx8fHt4eXl5end3d3h4foeIh4aEgoGBgYCAf4BdgH9/f4B/f39/gH9/f39+enh5gIKBgICAf4B/gH9/f39/fXV0fn+AgIKAf39+f35/fXt6enp6eXp6e3h3dnh0tHt7foCChISFhYKCgoKDgoKCgoGCgIGAgICAf4CAf39/f39/fn9+fn5+fn59fXx8fHx8fHx+g42LhIB/f39/f/8CQGFdZnh+fXx8e3t5enZ0eoKHiISEhYWFhIKCgoGBgH9/fn19fXx8eXl5eXp6dnd4eXZ+iYeHhoWDgYGAgYB/gGB/gH9/gH9/f4B/f39/f357eHyAgICAgICAf4B/gH9/f359dnN9f3+BgoB/f35/fn99fHp7fHp6eXp6enh2dnewe3t9gIOEhYWDgoKDgoKDgoKCgYCBgICAgICAgH+Af39/f35/fn9+fn1+fn1+fnx8e3x8e36DjYmEgH9/f39//wI/Yl1leHx9fXt7e3p6dHR7goaHhoSEhISFhIKBgYCAgH5+fn19fHp6eXp6enh3eHh3dn6KiIeGhYSBgYGAgIB/ZH+Af3+Af39/gH9/gH9/fnp4fYCAgICBgH+AgH9/gH9/fnx3cnx/f4GCgH9/fn9+f358e3t7fHt5eXp5enh1dq97e32Bg4SGgoKDgoODgoOCgYGBgIGAgYCAgICAf4B/f39/fn9+fn5+fn59fn19fn18e3t8fYOMiISAgH5/f3//Aj9hXWR3fXx9fHt6e3lzdXqChYeGhYSDhISDhIKAgX+Afn9+fXx7enp7ent5d3h4eXV3fomKh4WGhYKBgIGAf4Bnf4B/f4B/f4B/f4B/f39+e3h9gICBgICAgICAf3+Af35/fHVyfH9/gYKBfn9/fn9+fn17fHt8e3t5eXl6eXZ2rnp7fYGDhYODgoODgoODgoGBgYGBgIGAgYCAgIB/gH9/f39+f35+fn5+fX59fX59fX18e3t9hImIhIF/f35/f/8CO2FbaHZ9fXx8e3t6d3R1e4GFhYaHhIODg4ODgoKBgH9/fn18fHt7e3t7enh4eHl3dnd+iI2HhpCPiXp1en6AgGp/gH+Af3+Af3+Af4B/f357eH2AgYCBgICAgIB/gH9/f358dHN7fn+BgoF/fn9+f35+fnx8e3t8e3t4eXl6eXWre3t+gISDgoODg4ODg4KBgYGBgYGBgYCBgICAgIB/f4B+f39+fn5+fn1+fX59fX19fX18e32DiIeFgH9/f35/9F9fcXp9fXx8e3t6dXV1eISFhIaFhoODg4KCgoGBgH9/fn19fHx8e3x6eHl5eXl1dnh+iI2Ji6avnINvYmBse21/gH+Af4B/gH9/gH+Af357eXyBgIGAgYCAgICBgH9/f359dnR4e36AgoF/fn9/fn5/fn18e3t7fHt6eXh5eXimfX19gYGDg4ODg4OEgoGBgYGBgoGAgYGBgICAgICAf39/f35+f359fn1+fX19fX19fXx9fXyDhoiEgH9/f39+0GFxeX19fXx8e3t3dnV0d4SHhIWFhYWDgoKCgYGBf4B+f319fXx8fXp5eXl6enV3d3h+h4yNj7O+qpR9aVxWXFeAf4B/gH+Af4B/gH9/gH57eX2AgYGAgYCBgombjIJ/foB/fnpqV2x9goB/f39+f35/f318e3t7e3t7enh4eXmkfX1+gIGDg4SDg4SCgYGCgYKBgYGBgYGBgIGAf4B/f39/f39+f35+fX1+fX19fH19fH19fH6BhoiFgH9/fn9+q3F8fn19fXx8e3p2dnZxeIKIh4SEhISEhIKBgYGAgH9/fn59fX18enp6enp6d3Z4d3Z9i4uOkbfCs5qJd2hbTiiAf4CAf4B/gH+Af4B/gH57eX2BgYGAgYCBh7G0loF/f39/f3xmQj1zgIB/f39/f39+f358e3t7ent7fHh4eHmjfXx+gYKChIOEhIKBgoGCgYKBgoGBgYGBgIB/gH9/gH9/fn9/fn9+fn59fXx9fXx9fH18fX2Bh4iEgX5/f35/mHx+fn19fXx8e3d3dnVweIOGh4eDg4SDhIODgYCAgH9/fn5+fXt7e3p7ent3d3h4dXV9jI2NlLnDtZ2KfnJkUQl/gIB/gH+AgH9/gH9/f398en2BgYGBgICAkc68k4N/f39/fntpQCdgfYB/gH9/f35/fX59fHp6e3t6e3t4d3mifXx+gYKDg4SEg4GCgYKCgYKCgYKBgYCAgIB/gIB/f39/f39+f35+fn5+fnx9fH18fH18fH6BhomEgH9/fn9+kn5+fX19fXx8eHh3d3FxeoOGhoeFg4ODg4OCgoKAgH9/f318fXt8e3t6e3l3eHh4c3Z8iZGLlLHLtqGNgHVlWv8BvYB/gIB/gH9/gH9/gH9/f316foCCgICAgIGZ0ryVgn9/f39/fGZBJl96f39/f35+fX19fXx9e3p6e3p7e3l4eKF8fX6Ag4OEhIOCgYKCgoKCgYKCgYGAgICAgIB/gH+Af39+f39+fn5/fn1+fnx9fHx8fXx8fYGHiISAf39+f3+Mfn59fn18fHp4eHd1cXV/hYaHh4ODg4ODg4OCgICAf39+f318e3x7ent7e3d3eHh1dHiDjo2MnsfFqZeCd2dc/wHAf3+Af4B/f4B/f4B/f4B+fXx+gYCAgICAgZrSvJWCf39/f397aEEpZHx9fn1+fH18fXx8fXx8e3p6ent7enh3oXx9foCDg4SEgoKCgoKCgoKCgoGBgICAgYCAf4B/gH9/f39/fn5/fn5+fn1+fnx8fHx8fH18gYaJhH9/f39+f4l+fX59fXx6eXl4eHJ2foSHiIOEhISDhIOBgYGAgIB/f35+fn19fXt6ent6ent2d3h4dHiDjYiNpsW9pI98bV7/AcF/gH+Af3+Af3+Af39/f399fX+AgIGAgICAmdK7lYJ/f39/f3toQSxlfX5+fXx9fHx8fHx8fHx9eXp6e3p7eXegfH1+gIOEhIKCgoKCgoKDgoKCgIGAgYCAgX+AgIB/f39/f35/fn5+fn5+fX59fn18e3x8fHyAhYiEgX9/f39+hX5+fX19enp5eXh3dn+Gh4OEhYSEhYKBgoGBgYCBf39/f31+fX19fHx8enl6enp6d3d3eHmBhoiKnr62oY10ZAqAf4B/f4B/f39/f35/f35+f4CAgIGAgICBmNC7lYJ/f39/f3toQi1lfn1+fX58fHx8e3x8fHx9e3p5e3p6e3ege319gYOEg4KCgoKDgoKDgoKAgYGEhYOAgICAf4B/f39/e3p9fn5+fn5+fX59fn19e3x8e3x+gYaFg4GAf4B+gn59fX17enp5eXp4gIaDhIWEhYSCgoKCgoKBgYCBf39/fn5+fXx9fHx8fHx5eXp6enp2d3h6f4OHiJCtr5yFdiGAf39/f39+f35/fn9/f3+AgICBgIGAgICBl9C6lYJ/f39/f3toQi5mfn1+fX59fHx7fHx8e3x8fXp5enp6e3mfe3x+gYOEgoKCgoOCgoOCgoGBgYeYlIV/f39/f39/f39+c2txfX5+fn1+fX59fX59fHx7fHx8foCChIOEgYF/f35+fHt7enp6enyAg4SEhYWFgoKCgoOCgoGCgYCBf39/fn59fX18fHx8fHt8e3l6eXp6eXd3en2DhYeIlZ2Tik5/f35+f31+fX5/f4CBgYGAgYCBgIGAgIGBlc+6lYJ/f39/f3toQi9nfn1+fX1+fXt8fHt8fHt8fHx5enp6enqfe3x+gISDgoKCgoOCg4OCgYGBgpqrmYV/f39/f39/f39+c1hdeH5+fn1+fX59fX19fnx7e3x7fH1/gIGEhISDgH57fHt7ent6foCDhISFhYODgoKDgoKCgoKBgICAf39/f35+fnx9fHt8fHt8fHx5eXp6enp4d3l8goSGhoWKknt+fH19fX5+f4CBgYKDgYGBgIGBgIGAgYCBlc26lYJ/f39/f3toQy9pfX19fn19fX18e3t8fHt8fHx6eXp6enqefXx9gYOCgoKDgoODgoOCgIGBhquzmoV/f39/f39/f39+c1FNc31+fn1+fX1+fX19fX17fHt7fHx8fX6AgoSGiHx8e3t7e3x9gYOEhYSFg4KCg4KCg4KCgoGAgIB/gH9+f35+fn59fHx8e3x7fHx8enl6enp6eXd5fICEhIWEhIt8fH5+f4CBgYKCg4KCgYGBgYGBgIGAgYCCk825lYJ/f39/f3toQzBqfX19fX59fX18e3x7e3x8e3x8eXl6enqefXx+gIKCg4KDgoODg4KBgYGBibK4l4WAf39/f39/f399cFREcH59fn1+fX19fX19fX19e3t7e3x8e319f4GEkH17fHt7fH+Bg4SEhYSCgoOCg4KDgoKCgIGAgIB/f39/f35+fn5+fXx8e3x7fHt8fHt5enp6ent3eXt/g4SEhIV8foCAgYKCg4KDg4OBgYGBgYCBgYGAgYCCksu6lIJ/f39/f3xoQzFrfX19fX19fX19fHt7e3x7fHx8eXp5eXqefX1+gIKCgoOCg4ODg4GBgYGBi7O3mIWAf39/f39/f399cFNDcH59fn1+fX19fX19fX18fHt7e3t8fHt8fH6Ek3x8fHt9f4GDhISEhYKCgoKDgoKDgoKAgYCAgIB/gH9/fn9+fn1+fn18e3x7fHx7fHx8eXp6enp7eXh7foKDhIR8gYKCgoKCg4ODg4KBgYGBgYGBgYGAgYCCkMi6lYF/f39/f3xoQzVsfH59fX19fXx9fXt7e3t8e3x8enp5eXqdfX1/f4KCgoODg4ODgoGBgYKBi7K3mIV/f39/f39/f39+b1RDcX59fn19fX19fX19fX18fXt7e3t7fHt8fHyAlHx8fH1/goODhIWEgYOCgoKCg4KDgYGAgYCAgIB/gH9+f35/fn1+fn19fHx7fHt8fHx8e3p6enp7e3l4e32BhIV/goKCg4KDg4ODg4GBgYGBgoGBgYCBgYCCjMG4lIKAf39+f3tqRTtvfX19fX19fX19fHx7e3t7fHt8fHh5enmefH1/f4KCg4KDg4OEgYGBgoGBi7G3mIV/f39/f39/f39+b1REcn59fn19fX19fXx9fX18fXt7e3t8e3t8fHx/kHx9fYCBg4SDhYOCgoKCgoOCgoKDgIGAgYCAgH+Af39/f35+fn5+fX59fXx7fHx8e3x8fXt6enp6e3t6eXp9gYmAgoKCg4OCg4ODg4GBgYKBgYGBgYGBgYCBh7KxlYF/f39/f3xpTUp0fX19fH19fX19fHx7e3t8e3t8fHl5eXqdfH1/f4KCg4ODg4ODgYGBgoGBjLC2mIV/f39/f39/f39+b1RFc31+fX19fX19fX18fX18fXx7e3t7e3t8fXx/i3x+gIGDg4SEhIKBgoKCgoOCgoKCgIGAgICAgH+Af39/f35+fn5+fn59fXx8fHx7fHx9fHx7enp7ent7e3h6fYyBgYKCg4ODg4ODgoGBgYKBgYGCgYGAgYGAg5ykjoJ/f39/f3xwWWB4fX19fXx9fX18fX17e3t7e3t8fHp5eHqdfXx+gIKCg4ODg4OCgoGBgoGBjK+2l4V/f39/f39/f39+b1VGc359fn19fXx9fX18fXx9fXx7e3t7e3t8fH1/h36AgYODhIOEgoKBgoKCgoKCgoKBgoKBgIB/fn9/f39/fn9+fn5+fn59fnx8fHx8fHx8fXx8e3p6e3t7e3t4e4uAgYKCg4ODg4ODgYKBgYKBgYKBgYGBgYCBgIeSh4B/f39/f351bHV7fX19fX18fX18fX17e3t7e3t8e3t5eXmdfH1+gIGDgoOEg4OCgYKBgYKBi622lIWAf39/f39/f399cVZIc39+fX19fX18fXx9fXx9fH17e3p7fHt8fH1/hX+Cg4ODg4SCgoGCgoKCgYKCgoKEi4iCgIB8dnd9gH9+f39+fn5+fn5+fX18fHx8fH18fHx9fHp7e3p8e3t6eYiAgYKCg4ODg4ODgYGCgYGCgYKBgYGBgYGAf4GCgIB/f35/f359e3x9fXx9fXx9fXx9fXx8e3t7e3t7fHt5eXmdfH1+gIGCg4ODhIOBgoGCgYGCiqmvlYOAf39/f39/f39+c1hNdn5+fn19fXx9fXx9fH18fX17ent7e3t8fH5/hIGDg4ODhIOBgYKCgYKCgYKCgoSUmYqCf394a2d7f39/f35+f35+fn5+fX18fXx8fH18fH18fXt7e3t7e3t8eoN/gYKDgoODhIOCgoGBgoGCgYGCgYGBgYCAgH+Af39/f39/fn5/fn19fXx9fXx9fH19fH18e3p7e3x7e3x5eHqdfH19gIGDg4ODg4OCgYKBgoGCh6Onk4SAf39/f39/f39+cVtbeH9+fn19fH19fH18fXx9fH17e3t6fHt7fX1/hoKDg4ODhIGBgoGCgYKBgoKBhI+pmomAf350Yll2f39/f35/fn5/fn59fn19fHx9fH18fH19fH17e3t7e3t8e39/gYKDg4ODg4SCgYGCgYKBgoGBgoGBgYCAf4B/f4B/f35/fn9+fn19fX19fH18fXx9fXx9ent7e3t7fHt5eXmefH19gIGCg4ODhIOBgYKBgoGCiZSbkIKAf39/f39/f39+dGhne35+fn19fXx9fH18fXx9fH18ent7e3t8fH5/iIKDg4ODgoGCgYGCgYGCgYKDiqSplYWAf310XE9zfn9/f39+fn9+fn5+fn18fX18fXx9fH19fH18e3t7fHt8e31/gYKCg4ODhIOCgYKBgYKBgoGCgYGBgYCAgH+Af39/f39+f35+fn59fXx9fXx9fH18fXx9e3p7e3t7fHx5eXm+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f36Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/gH6Afn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f32Af39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/fn9+fn6Df39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39+gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3yAf39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35+fn9+fn5+fn1+fn2Mf39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f35/f39/gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3x/f39/gH9/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fXx7fX19e3x8fHx8fX6igH9/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3x/f39/f39/f4B/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f35+enNyeX18fXt7fHx8fYC8f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39+f39/g39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3t/f3+Af39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f357b2hqfH1+fX5+fn5/foDKf4B/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39+f39/f39/f35/hH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3p/gH9/f39/f4B/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/fnxyY112g4F/f35/f39/f3/PgH9/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39+f39/f35+hn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3l/f39/f4B/f4B/f39/f4B/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f35/fXZjU2mKiIJ/f39/gH9/f3/NgH9/f39/f4B/f39/f39/f39/gH9/f39/f39/f39/fn9+f35+gIF/f39/f39/f39/f35/f39/f39+f39/fn59iX9/f39/f39/f3+Af39/f39+f4B+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3d+fn5/gIB/gIB/gH+Af3+Af39/f39/gH9/f39/f39/f39/f39/f39/f39/f399eWdVTIeWiYJ/f39/f3+Af3/Lf39/gH9/f3+Af39/f39/f3+Af39/f39/fn9/fn5+fX59e3p9hoaDgH9/f39/f39/fn9/f39/fn9/f39+f317jX9/f39/f39/f4B/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3V8eHl9gYGBgoGCgICAgICAgH+Af4B/f4B/f39/f39/f39/f39/f39/f39/f397bldDYaCZiYJ/f39/f39/f3/Jf3+Af39/gH9/f39/gH9/f39/f3+Afn59fX58e3p6enp7e3h5iJGOhoOAf39/fn9/f39/fn9/f39+f39+f3x4k39/f39/gH9/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3J4dHZ6f4CAgYCCgYGBgoKCgYKCgICAgICAgH+Af3+Af39/f39/f39/f39/f356ZEo6faiZiYJ/f39/f39/f3/Ff4B/f4B/f3+Af39/f4B/f39/f4B/fntydXp7eXl6fHx9fn11dpCWkY6FgoB/fn9/f39+f39/fn9/fn9/fnt3mH9/gH9/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f214dHV1fH9/gICAgICBgYKBgIGBgYKBgoKCgoKBgYF/gYGAf39/f39/f39/f355YkQ8hqmYioJ/f39/f39/f3++gH+AgIB/gH9/f4B/f4B/f39/gH9/fnZoa3p9fn5/f39/f35zbHyKlpePi4eAf39/f35/f35/fn9+fn5+fnt4nn+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f2Z5d3V2fH9/f39/f39/f3+Af4B/gICBgYCCgoGAgYKBhYyGgH9/f39/f35/f354Y0Q+h6qYioJ/f39/f39/f3+xgICAf4CAgICAgH+AgIB/gH+Af4B/fnRna32Af3+Af39/f350and+hIyWmY+Ign5+f35+fn5/fn5+fn5+fX16poB/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1x7end5fX9/f39/f35/f39/f39/f39/f39/f39/gICAiZCOgn9/f39+f39/fn51Y0dBiqqYioJ/f39/f39/f3+ggICAgH+AgICAgICAgH+AgIB/f4B/fnhscn2Af3+Af39/gH10and9fX+HmZ6Ngn5/fn5+fn5+fn5+fn5+fnx8tX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0x+fXx+fn9/f39/f39/f39/f35/f39/f39+f39/fn9/hZCKgX9/f35/f35/fn53Y0dLjaqYioJ/f39/f39/f39/gICAgICBgICBgIGAgYCBgIGCgoGAf3lzeX9/f4B/f3+Af311aXh9fXx+jJyNgX5+fX59fn1+fn1+fn5+foCDyX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fzKEhYSBgH9/f39/f39/f39/f39/f39/fn9/f39+f39/gIiFgH5/f39+f35/fnx2ZEtVlKqYioGAf39/f39+f39Lfn+AgYGBgoKDgoKBgYGBgoaPiYSAgHx5fX9/f3+Af39+f351aXh+fX18gYiFf319fH19e3x7fHx9f3+AhI6P3H9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fxKQkYqEgIB/f39/f39/f39/f39/f39+f39/f39+f39+f319fn9+f35/fn5+fn15ZFRmk6aWi4F/f39+f39/f34ZdXh8f4OGiIiGhoeHhIOEhY+ajoaAgH56fn9/gH9/f3p6f352bXl+fn19fHx8e3p6e3l3d3h4dXd8g4iLkJmb439/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwCbl4uFgX9/f39/f3+Af39/f35/f39/f39/f35/f39+fnx7fn9+f35+fn5+fn14a2Z1h5aQh4F+fn9+fn5+fn4VcGt0gYqSjI2KiImIhIWEho6aj4aBgH9+f4CAf4CAfXFufYF5eHx9fX18fXx7eXl6eXp1dnZzcXR4iIuSkpuc4n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/foB+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwGbl4uFgYB/f39/f39/f39/f39/f39/f39/f35/f39/fnx9fn5/fn5+fn5+fX58d3V6f4SFgX59fX19fX19fX0xb3FygY+MjoqJioaFhYaFhYqYj4aBgIB/gH+Af4B/fm5nfoN9fX19fH18fHx8fHl5eXh6dnR2c3J6hI2Mk5ea339/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwaZlYuGgX9/f4B/f39/f39/f39/f39/f39/f39+f39/fn5+fn9+fn5+fn5+fX59fHx9fn1+fHx7fHx7fHx8enpNc3B4gYqOiYqKhoWGhoWDg4uUkYWAgH+AgH+Af3+AfXBogIF/fn58fXx8e3x8e3x7eHh4eXhzdXd4hIiKkZWX3H9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fwuXlIuFgYB/f39/f3+Af39/f39/f39/f39/f39/fn9/f39/f35/fn5+fn1+fX19fn19fXx9fXx6e3t7e3t8eHhbdXR3gouJioqGhoaGhYOChIuSkIOAgIB/gIB/gH9/fnFogYF/fn59fn18e3x7e3t7e3l4eHh4c3Z6goeMi5WU2X9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fxGUkouGgX+Af39/f39/f4B/f39/f39/f39/f39/f35/gICAf39+f359fn59fX19fX19fX18fX18ent6e3t7enhgdHZ7gYeKioaGh4eDhIODhYqPj4OAgH+AgH+Af4B/fXNngoN+fn59fX59fXx6e3t6e3t6d3d4eHV5gYiIipOT1n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fxWUkIuFgn9/f4B/f39/f39/f39/f4B/f39/f39/fn9/gICBf39+f35/fn59fn18fX19fH18fXx9fHt6e3p6e3pidnV7goiJh4aIhoSDhISEhIeQjIOAgICAgH+Af4B/fXNog4N+fn59fX19fX19e3p6ent6e3d2eHh6gYSHio+U0n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fxiUj4uFgX9/gH9/f39/f39/f39/gH9/f39/f39/f39/f4KBf39/fn5/fn5+fn59fH18fXx9fHx9fHx8enp6enpjeXd7goeHh4iGhISEhISEgoaQi4OAgICAgH+Af4B/fXJphYR+fn1+fXx9fX18fH15enp6enp3d3d7gISHi4uTz39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fxyUjYuFgH9/f4B/f39/f39/f3+Af39/f39/f39/f39/gIKCgH9+fn9+fn5+fn5+fX19fHx8fHx8fXx8fHl6eXpmeHp8goSIiIaEhIWEhYOCgoeQiYOAgICAgIB/gH9/fXJqh4R+fn19fX18fXx8fXx8enp5enl6d3d6gISHiIuSzH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyCSjIuFgH9/f3+Af39/f39/f4B/f39/f39/f3+Af3+AgIOCf39/fn5+f359fn5+fX59fXx8fHt8fHx8fHx5enloeHl9gYaIh4SFhIWFg4KCg4aPiYOAgICAgIB/gIB/fXBsiIN/fn59fXx9fHx8fHx8fHt5eXl5end6f4SHhYuQyn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fySQjIuEgH9/f3+Af39/f39/gH9/f3+Af3+AgIB/gIGAgIGBf39+f35+fn5+fX5+fX59fX57fHx8e3x8fHx7eXlrd3l8goeHhYSFhoWDgoKDgoeNiYOBgICAgH+AgH9/fXBuh4J/fn5+fn18fHx8fHt8fHt7eXl5eXp6f4OEhouNyH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyiOjIuDgH9/f3+Af39/f3+Af4B/gICAgICBgIGAgICAgH+Afn9+f35+fn1+fn1+fX59fX1+fHt8e3x7fHx8e3hqenh9g4eEhYWFhoOCg4KDg4eKioOBgICAgICAf4B/fW5whoN+fn5+fn1+fHx8e3x7e3x7e3h5eXl8f4GEhouLxn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyyMjIqCgH+Af39/f4B/gH+AgICBgIGBgIGAgYCAgH+Af39/fn9+f35+fX5+fX59fX59fX19fX17e3x7fHt8e3toe3t9goSEhoWGhIKDg4ODg4aJioSBgICAf4B/gH9/fm5whoN+fn5+fn1+fX18e3t7e3x7e3p5eHl7f4KDhouIxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzCKi4mBgH9/gH9/gICAgIGBgIGBgYGAgYCBgICAf4B/f39/f35/fn5+fX5+fX19fn19fX19fX19e3t7e3t8e3tpe3t+gYSFhoaEg4ODg4ODhISJi4SAgH+Af4B/gH9/fm9whoN/fn59fn19fn19fHt6e3t7fHt5eHl6f4KEhYiIxH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzKIiIeCgICAgICAgIGBgYGBgYGBgYGAgYGAgIB/f4B/f39/f35/f35+fX59fn19fX19fX19fH19fXt7e3t7e3tqenx+gYSGhoWDg4OEg4OEgoOKi4OAgH+AgH9/gH9/fnBvh4R+fn59fn19fX19fXx7ent7e3t7eHh7foKEhYWGxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzOGhYSCgYKCgYGBgYGBgoGBgYKBgYGAgYCAf4B/gH9/f39/f39+f35/fn59fn19fH19fX18fX18fX17e3p7e3tseXx9goWGhoODhIOEg4SCgYSLioKAgIB/gH+Af3+AfXFuiIR/fn1+fX19fX19fXx8ent6e3t7enh6foKEhYODxn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzSEhIODgoODgYKBgYKBgoGBgoGBgoCAgICAf4CAf3+Af39/fn9/fn5/fn5+fn19fX18fX18fXx9fXx9ent6e3tteXt+goWHhIODhISDhIKCgoSLiYKAgIB/gIB/f4B/fXNuiIR+fn1+fX19fX18fX18e3t6ent6e3p5foOEg4KCxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzaEg4OEg4OCgYKBgoKBgoGCgYKBgICAgICAgH+Af4B/f39/f35/fn9+fn5+fn5+fXx9fH18fH18fXx9fHp7entueXt+goWGg4SDhISEg4KBgoSMiIKAgICAf4B/gH9/fnRvh4N/fX59fX19fXx9fH18fXp6e3p6e3t6fYODgoKCw39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzmDhIOEg4OBgoGCgoGCgoGCgoGAgICAgX+AgIB/gH+Af39/fn9+f35+fn5+fn5+fn18fH18fHx9fHx9fHx6entveXt+goaDhISDhISEgoKBgoWKh4KAgYCAgIB/gIB/fXV0hYB/fn19fX19fH18fXx8fXx6enp6ent8foGCgoOCwH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzuEg4SEg4KBgoKBgoKCgoKCgIGAgICBgICAgH+Af4B/f39/f35/fn9+fn5+fX5+fX59fH18fHx8fH18fH17eXtue3p+g4SEg4SEhIWCgoKBgoSHhoGBgYGAgYCAgICAfnd4gH9/fn59fX18fXx9fHx8fH17enp6enp8foGCg4KDvX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fz2EhISEgoGCgoKCgoKCgoKAgYCBgIGAgICAgICAf3+Af39/fn9+f35+fn5+fX5+fX59fnx8fHx8fHx8fH18eXpufHt+goOEhISEhISCgoKBgoODhIOAgYGAgYCBgICAf3t6fn9+fn9+fX18fH18fHx8fHx9enl6enp8foGCg4OCu39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f0CEhIWCgoGCgoKCgoOCgoGAgYCBgIGAgICBgH+AgH9/gH9+f39+fn5/fX5+fn1+fX59fX58e3x8fHx8fHx9e3ltfHx+gYOEhISFhIKCgoKDgoKCgoKBgYCAgYCAgIB/gH19fn5/fn5+fn18fXx8fHx8fHx8e3p5enp8foGCg4ODuH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f0KFhISCgYKCgoOCgoKDgYCBgYCBgIGAgYCAgICAf4B/f39/f35/fn5+fn59fn1+fX1+fX19fHx8e3x8fHx8fHpse31+gYOEhISFhIKCg4OEg4GCgIGAgIGAgIB/gIB/f39+fn9+fn5+fn59fHx8fHx8fHt8fHp6eXp8foGCg4ODtn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0WEhYKCgoKCgoOCg4KBgYGBgIGBgIGAgYCAgYB/gH+Af39/fn9+fn5+fn59fn1+fX19fn19fXt8fHt8fHx8fHtre3x/gYODhYSFg4KGkpCKgn57cnZ+gIGAgIB/gH+Af39+f35+f359fn59fXx8fHt8fHx8fHp6eXp7foKChIODs39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0eFhIKCgoKCg4KCg4KBgYCBgYGBgIGBgIGAgICAgH9/gH9+f39/fn5+fn19fX1+fX19fX1+fXx7fHt8fHx7fHxqfHx+gYOEhYSFgoabq52MgX10Ylh0gIGAgICAf4B/f39/fn5/fn5+fX59fnx8e3x8e3x8fHt5enl8foGDhIODsX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0mFg4KCgoOCg4KDgoGBgYGBgYGBgIGBgIGAgIF/gIB/f39/gIKDgH9/fnx2eXx9fn19fX19fX18e3t8e3x8fHxqe3x+gYOEhYWEg5W2t52IgX10WkBif4GAgICAf4B/f39/fn9+fn5+fX59fnx8fHt8e3x8fHx5eXp7foKDg4SErn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0uFgoOCgoKDg4KDgYGBgYGBgoCBgYGBgYCBgICAgH9/f39/gpGShH9/fnhmbnh8fX19fX19fX19e3t8e3x7fHxrenx+gYOFhIWEhanItJuHgXxyVTNVf4GAgICAf4B/f39/fn9+fn59fn59fX57fHt8fHt8e3x7eXl7f4GDhISDrX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f02Eg4KCg4KDgoODgYGBgYGBgYGBgYGBgYCBgICAf3+Af39/h6adh4B/fXVfWXB7fX19fX19fH19fHt7fHt8e3xrenx+gYOFhIaDibrJtJmFgHxwUTBNf4CBgIB/gIB/f39+f35+f31+fn1+fX58e3x7fHt8e3x7eXl7f4GEhISCrH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0+Dg4KCg4OCg4OCgYGBgYGBgoGBgYGBgYCBgH+Af4B/f39/j7OhiIB/fnVeS2d5fX18fX19fXx9fXt7e3x7e3xrenx+gYOEhYWDjcLLrpeFf31vTjBMfoGAgICAgH9/gH5/f35+fn5+fX59fn5+fnx7eXl7fHt8eHp7foKEhISCqoB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1GCg4KDgoODg4KCgYGBgYKBgYGCgYGBgYCAgH+Af4B/f3+Ak7ikin9/fnVeSV14fH19fH19fX18fXx7e3t7fHtrenx9gYSEhYWDj8XHrZWEf3xuTi5Sf4CBgIB/gIB/f39/fn5/fn1+fn1+gIeJgn97c21xenx7eXl8foKEhYOCqYB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1KCg4KDgoODg4KBgoGBgYKBgoGBgYKBgICAgH+AgH9/f3+AlLmliIB/fndfR1t3fXx9fXx9fXx9fXx7e3t7fHtrent+gYOEhYWDkMLFqZWDgHxpTjBcgICBgICAf4B/f39/fn9+fn59fn1+iZ+YhYB9c19ZbHp7eXp7f4KEhYOCqH9/gH9/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1OCg4KDg4KEg4GBgYKBgoGBgoGCgYGBgICAgH+AgH9/f3+AkrakioB/fnZhSVx4fH18fXx9fXx9fXx7e3t7fHtrent9gYOEhYWDjru+qY+Df3tqTTxogICBgICAf4B/f39/fn9+fn59fn1/m7OfioF9cV1KUXR7eXp7f4OFhIOBqH9/f3+Af39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1ODgoODgoOEgoKBgYKBgYKBgoGCgYKAgICAgH+AgH9/f3+AjLCiiYB/fnhjUF95fH18fXx9fH19fH17e3t7e3xqent9gYKFhIaDl66xnYyCfnppU011gICBgICAf4B/f39/fn5/fn1+fn2Cr72gi4F9c2JMQlt3eXl9f4OFhIKCp39/f39/gH9/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1SCg4OCg4OEgoGBgoGCgYKBgoKBgYGBgICAf4CAf4B/f39/h6Sci4F/fndqW2R4fH18fXx9fH18fX17e3t7e3z/A5x/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/J4WMjpCMiImJiIiHhYSFgX99fHdzdnV1dnVzbm9xb2j4f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/LHqGjZGRioqJiomIhYKCgH99fHp1dXR1dHVtbW9wZnP/A51/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f383dHqHj5GSioqLiomHg4GAfn18eXR0dHN0b2xtb2Vxh/1/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39HcnJ4h5CTkYuLi4qJhYKAfn17dXR0c3Nva2xtZHGHpdl/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f35/f3+Af39/f39/f4B/f39/f39/f39/f39/f39/f39/fn9Yc3BvdoeRk5OLi4uJh4WBfnt3dnNzc29qa2pjcoujx5N/gH9/f39/f39/f39/f39/f39+f39/f39/f39+f39/f39/f4B/f39/f39/gH9/f39/f39/f39/f39/f35/f39ndnBtbG2MkZSVi4qJiIWBfnt3dnRzbWlrZWN0kaW//wQl/wOcf39/f4B/f39/f39/f39/fn9/f39/f39/f35/f39/f32AgH9/f4B/f39/f39/f4B/f39/f39/f35/f39/f39/cHp3bWlmYYuZk5ORiYeEgX57eXZxa2trXmVyo6iv/wQF/wSi/wOcf39/f39/f39/f39/f39/f39/f39/f39+f39/f35/f3aGgX9/gH9/gH9/f39/f39/f39/f39/f39/f39/f35/e3p4dmlkV1yMnJePjoyIg354dHFvb2BjV3XBvI7Q/wRq9f8Dm39/gH9/f39/f39/f39/f39/f39/f35/f39/fn9/f35VloqFgYB/gH9/f4B/f39/f39/f39/f39/f35/f39/foZ7eXVzZF5Kd5mcj46MiIR9eXNxcGhiYFqf16aG0/8EfeH/A5qAf39/f3+Af39/f39/f39/f35/f39/f35/f39+f39+BZmfoZGHg4F/f4B/f39/f39/f39/f39/f39+f39/fn+RfHl3cm5bU3SfkpSTiYaCfnp3cGprZF5hm8afg8b/BFDR/wOZf4B/f3+Af39/f39/f39/f39/f35/f39+f39+f35/fv8C+IKJkqigo46Df3+Af39/f39/f39/f39/fn9/fn9/fn6dfXt3c25iWHqTmZaNjIiEfXh0cm9kZl9ik66WkZezoy2AgH9/gH9/gH9/f39/f39/f39+f39/fn9+f35/fn9+/wL3fn+Ag4u8xYuAf3+Af39/f39/f39/f35/fn9+f35+fqp+e3hzb2pUepmakpKRh4J+enJsbGphZV6UoZmQhoeGeICAgH+Af4B/f4B/f39/f39/f35/fn9+f35/fn5+fn7/Avp+fn5/g7DWjIF/gH+Af39/f39/f39+f35+fn5+fn19u3x+eXRuaVt5n5SWlouIhH54dG9maWJhZJGemYmGg4FygYGAgICAgH+Af4B/f39/f399fXt/f4B/gH5+fn5+ff8C/X5/fn6Cps2SgYCAf4CAf39/f35/fn5+fn59end5eXv/A+hhenx2bmhgeZyXnJCOi4Z+dHFvaGRnXGeLoJWJhYOATIKDg4OEg4KCgoB/gH9/f396Z2NugoSEi5yIfHx7e3oTf39+f4CPtIyDgoKBgYCAf39+fn19fHx7fHt6fH5+f/8EVS9HeHhuaGN6mJuakZKQln1jbGxsYGZcZoyhkYiFg4Ajf4CAgIGAgYSJgoGBgIB/fmpBd4SCfn6KqYR8eXd4ek1+f4CBgX12hoqFhIODgYF/fn58e3p6eXNzf62ihoCA/wSOHyhxeG5nZXuXnJiWmZb/BNV//wQOXWdsX2VdZYyhj4mFgoAhgH9/f4B+f2ldgISCgoF/f3Z1goaCfX15X2hzbm1wdsJ1d4eIiomFjI2GhoSEgoF/fn17enl4dnBwf7qng4B//wSQICZwd25oZHuXnJmUl5f/BNR//wQOXGdsX2ZcZYyhkIiFg4AngH+Af39/fmxWgYSEg4F/fnd1gYeCfX13V2BkZWBYU/8CxGZ1kJaQkpKIiYeHhoSDgn9+fHt5d3d2dnJ9raKDgH//BJAgJW92bWhiepmam5CRjph+Ym1tamJnW2aMoJKJhYKAMICAgH+Af35yW4KGhISBgH5wa4GGg319eGRgbWViW1f/AtRweoqTlJCLioqKiIaCgYCAfn19e3Z2dHR0fKmbg39//wSQHyNuc2xpXnqdlpqRjoqFfXZycWZlZl1ojJ+WiYWDgDqAgICAgH9/c2eDh4OBgX9+cGF/h4J+fHlsaWprY19Y/wLocHmNlpCMjYyMhoWDg4KBf359fHt5enVycnqnlYN+f/8Ejx8gbW5talh6nZaVloyHg355dWxoamJhYpSenI+IfX5GgICBgICAf3NvgoSEgYF/f29bfoeCfn16cHBtaGlgX/Vueo+Qjo6Pi4aGhoWDgoGAfnx7enl5d3hweZ6Vgn9+/wSIGSRqbm5nV3mXnZCRjouDfndxbm5oYmZnj6fKr3BebE6AgYGAgYB/dXCDhpR5gYp/aVF7g39+fXt1cXBsZmhd53Z8iY+PkYuIh4iGhoSDgYB+fHp5eHh2dnZ7lJaCfn7/BEIZU3Byb19adZeXmI2Kh4N+eXVza2doX5SQlf8EEv8Eo4YeCBiBgYGBgYGAdXKEi5mT25R/fVcJWnN+fX16cG9vaWRp1nZ8ipGSi4qJiYmMhoGCgH98fXx6d3Z1dXV6lJaCfX7iTnR2dGldUHeclpKRjoWCfnt1bmxsYWSToY7/BB3/BM+2Sv8ER/8DdIKBgoGBgX95coaNkvP/BMmdf35d/wP2/wNmZ4B+e3pybW1uZGbUdXyMko6LiouKi4iHgoKBf3l6fHt7d3RzdHmUl4B+faF2eHdvZF9SiJ2VkJCOhYF/e3Rvbm1iYmGYnv8Dz/8EpNlgBv8DfoGBgYCAgX97eYSMkv8ENf8E95uAflz/BCP/A45meHZ1dHRva2xsY9F0fI2Ri4yMjIqHjoyDgYF+dXZ7e3l5eHJydo2Xg39+jHp4c2lmZIeVlJWOioiFgn56d3V0amlrX2R9wf8D7f8Ehp8q/wOEgIGAf39+fn6AhJCQ/wQ8/wT6mn9/Xf8EK/8Dn2d4c3Jyc3Nram1nznJ9joyMjY2MiLbTj4B/fnxMOXV5eXl4dnByeYiOjYKCenJua3KHkpeQjYyLiYaBfnp2dHJycmZpa2B3tNLLlgCAfHp7foOGhYWGko//BED/BPqaf39d/wQv/wOpZXd4cXFxcnBpam7Gd3yKjI2Oj4iQ/wQa+IyAf398O/8DxGV3eHh3d3NwcXR8iJKSc3Fwd4mTloyNjY2KhIKBfnx6d3JxcXFraWxlc6CTrl91e4GHi42Jh4aHkI7/BEH/BPibf39d/wQy/wOyZHZ3dXBwcXJqaW3EeH2HjY6PjImX/wRA8Y9/f399Ov8D0GN1eHd2dndvb3BzeYqfc3N7ipKUi42NjYqFhIGBfnx7eXdxcXFybWpsa22Hk4Z4h4uOjo6HiIeHiIz6/wTmn4B+Wv8EKAhrdnd2cW9wcW5nbMR2fYiNj5GIipv/BEPwjn9/f308/wPVZnR3d3V2dnJub3F2gJl2fYqRk4uLjI2NiISCf4B+fXt6eXRxcnJ0bWttbmuBloCKjY6Qi4iIiIiGicn/BJSbgH9f/wQCLXJ1dnZ1bm9wcWZrw3Z8iI6Pj4mKnP8EQuqOgH9/ez3/A9dpdXd1dXZ1dG5ucXV/jH6KkJKLiouLj5OehnVofH99e3t5d3Nzc3N1bG1vbm2YgYqOj5GIiYiJiIeHj7eMf39wRWZ0dnV2dW9ub3FoasN1fIeOkY2Jipnx4oeAf398QwFud3Z1dXV1dW5ucHV/iYiPkIyJioqMlty3gmMcbn59fHt6eHV0dHR1c21vcG6KgYqOkJCIiYmJiYeFhIaBf317d3J2dXV1dXBub3BqasN1e4aOkI2Ji563tIqBf4B7V0ZyeXZ1dXR1dW5ucHd/jI6OjoiIiYqY0+2qfFf/A/JefHx9fHt4dnV1dnV2cW9wcn2BiY+Qj4iKiYmJiIODgYB/fXx7dXZ0dXV1cG5vcGts/X9/f39/f39/f39/f39/f39/f39/f39/f39/f35/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/fn9/gH9/f39/f39/f39/f39/f39+f39/f39/f39/f36Bf39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f36Af39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/fn9/f39/f3+Af39/f39/fn9/f39/f39/f39/f35/f3+Bf4B/f39/f39/f39/fn9/f39/f39/f39/f39/f39+f35/f3+Af39/f39/f3+Af39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+BgH9/f39/f39/f39/f39+f39/f39/f39/f39/f39/fn5/f39/f4B/f39/f39/f39/gH9/f39/f39+f39/f39/fn9/f4B/f39/f39/f39/f39/f39/f35/f39/f35/f3+Df39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f3x/f4B/f39/f4B/f39/f39/f39/f39/f39/f39/fn9/foB/f39/f39/f3+Af39/fn9/f39/f39/f35/f39/fn+Ef39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f3t/gH9/f3+Af39/f3+Af39/f39/f39/f35/f39+fn57hH+Af39/f4B/f39/f39/f39/f39+f39/f39+f39+f3+Ff39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f3p/f4B/f4B/f39/gH9/f39/f39/f39/f358enx7ent3nX9/gH9/f3+Af39/f39/f39/f39+f39/f35/f35/fn+Hf39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f3h/gH+Af3+Af39/gH9/f39/f39/f39/f3hbYXV2cnaD6IB/f4B/f4B/f39/f39/f39/f39/f35/f35/fn9+fn2Mf39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f3SAf4CAgH+Af3+Af3+Af39/f39/f39+fFYccoB+fX+A/wOPgICAf4B/gH9/gH9/fn59fXt+h4F/fn9+f35/fn58dpl/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/bnl7gYOCgoGBgICAf4B/f4B/f39+f35rBj2phn+Af3//A4eBgICAf4CAgH+AfXRvb25xbXe0pYeAfn5/fn59fnpit39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39jZmB5g4WGh4iIiIiDg4KBgoF/f39+fEL/Apiks4aAf39/8oSCgoOBgoCAgIB6QFR6fn98UnrFvKCCfXx8fHx7dmjNf39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f0RvYXF+f4B/gIGCg4SHhoaan4B/f357PP8Cg7q1h4B/f3+qg4WFhoOCgoKDgnxRbYCAf31PYX6v0YV8fHt4eHl6fvd/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/BYSAf39/f39+f39+f35+fpmagX59fXo8/wJo2LeGf39/fhF4f4WKjY+MjLSggnF7gX93eVRjen6Ke3VtcHN5haXD/wOdf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f/8CuMOmiICAf39/f35/fn9+fnp4fX17e3hHMcSvhHx9fHz/AkpOapqspZyXncWph4CCgH9ManNzdnV1a2doWVttqMzc/wOdf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f/8CntusioCAf39/f39/f35/fnt5fXx7enhybX6BdXR0dXcmWWqeqpyclZS8qIOCgoB+S25+endxcXBvYmRZbqC+0P8DnX9/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3//ArLQqYuAgH9/gH9/f39/f36Agn17enl4d3Z2d3Ftbm9oXVxyn56glJKYsKCEgoKBfk9ygHl3d3VsbG1iYXCStcP/A51/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39//wLFxKiLgIB/gH9/f4B/f39/goV+fXx8eXZ0dXR1c2trbWBleZWjlJWVjrGYhIOCgX1UeIB4dnZ0c25paWJtkai7/wOdf39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8C1LyoiICAf4B/gH9/gH+AgIaIf3x8enp6eHNzcnNzaWtqZHmal5eWjY+qmYWEgoF9Un6Ae3h0cnJxbmZob4yfsf8DnX9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AuS0p4WAf4CAgIGCgoSDhIODgX18e3p6eHh4dXBxcXJpZ259j5mYjo+SoZyGhIGAfk+AgXp5eHRwb3BrZXCIn6f+f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8C9KqhhICBgoOFhoaGhYSDgYB/fHx6eXl3eHZ3dW9wb3JjbX2Tm5CQkY+fnYKCgYB+UoOAenh4dnRubW5pbYeZmP8DnX9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AwCYk4qJhoiIiIiHh4SBgYF/f319fXp3dnZ2dnV1bW5wamx8lpSRkpGLoZiDgoGBfVeDgHl4dnZ1cmttbm2Hj47/A51/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39//wMHkZCSiomJiomKhoODgoGBf399fXx7enh1dHV0dXNsbmxufZORk5SLkJ6PhYSDgX9kfX14d3V1dHRua2xzhIuN/H9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AxCSk46KiouLioWFhIODgoCAfn19e3t6eXlzc3N0dG9taXN+jJOVj5KliHuBhYWEgXN5fXt3dXNzc3RpanKEjY3yf39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8DGZSTiouMjIyGhYWFhIOCgYB+fXx7enl5eHhycnNzc2xmcn6NlZaVs6d+XXWDgoKBfX18enp2c3Nxcm5pcYSPjud/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/BpWOjIyNjYeHhoaFhYSCgYB/gn14dnl5dnZ2cXFycnFicX6Ompv2/wRSoWH/A9I7gIOBgH99fHp6e31xZ29xaHGFkJDcf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fw+VjIyNjoqHh4iGhoaEg4GAhaeUeFNednNzd3NwcXJzYHB8kae9/wRQ/wTamlj/BBMFeYOBgH99e3t5f4Z2XGpxaHGGko3Xf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fxeSjI6OjoeIiIiHh4aEgYGBmf8EYaV8OwNmc3J2dnBwcHNhbnyUrtb/BIb8jVP/BBwBdoOCgH98fHp7iqaBVkZkaXGHk4vTf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fx6PjY6PjIiIiYiIiIWCgYKCq/8Elqt9PP8D11dydHV2cm9wcmFtepSs3/8EeOSNTv8D9SR7g4KAf3x8eoDE95Vc/wO6EmRwiZSKz39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f38jjY6PkImIiYmKiIeDg4GCgqL/BImnfkX/A91VcXV1dXVub3JfbnuSrO3uvIFN/wO/UoKDgoB/fXt9jv8EPP8Ew5ZhE/8DpB1miJGKzX9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f38mjY6PkIiJiomKiYWDg4KBgI/gnYBXLVJtdHV1dW5wcsh/f4B/f39/f39/f39/f38vjZ2Uk5mowYtUQFNoY2R60n9/f39/f39/f39/fn9/f36Af39/gH9/f39/f39/f387iZaVoK3DvYtXPUFQYmaDuH9/f39/f39/f39+f39/f32Af4B/f4B/f39/f39/fn9aio6fprW5qIleT0lQX3eKc39/gH9/f39/fn9/f39+f3uAgICAgH9/f39/f39/fn97jJiZqaSlmIRuZFRcZHWBTX+Af39/f39/f39+f39+fnmBgIGAgH+Af39/f35/f36miZCal5mZiYJ4bmVrbG93OoCAf4B/gH9/fn5/fn5+fniAgYCBgIB/gH9/f39/f4C7io2RioyLiIF5dnN0dnFzMYCAf4B/gH9+f35/fn5+fneAgIGAgICAf4CAf4CAgIDEhoiJh4SEgn9+e3p6d3V3M4CAgH+Af39/f35+fn5+foCAf3+Af39/f39/f39/f387cpKjlZaUjoFxYWZkWme0rn9/f39/f39/f39+f39/fn6AgH9/f4B/f39/f39/fn9HdYubmKWhooNmVlhmYJDKVn+Af39/f39/f35/f39+f3yBgH+Af3+Af39/f35/f39deo2SpaOtoodiV1NdeZqmOX9/f39/f39/f39/fn9/fniCgYCAgIB/f39/f35/f356hI2Zm6egm4JvXl5idoaPNIB/f4B/f39/f35/fn9+fnaCgYGAgICAf39/f35/f36ih4qSnJSVkYJ0a2tub3h9NoCAgH+AgH9+f35+fn5+fnaBgYCBgICAgH9/f39/gH+5hoqPjouKh4B7dnR2c3N3NICAgICAf39/fn9+fn1+fneAgICBgICAgH+AgICAgYDAhYeJiYSDgoB9fHp5dXZ3OYCAgIB/gH9/fn9+fn1+fn6AgH9/gH9/f39/f39/fn9ZZmyUppeWjX5uZWVUbaD/BC3/A5x/gH9/f39/f35/f39/fn97goB/gH9/f4B/f39+f39/YWdzjJ2ZoY5/cltjbYLY5P8DnH9/f3+Af39+f39/f35/fniDgYGAf3+Af39/fn9/fn9pdHqNl6SZl4NpZF10obWt/wObf4B/f39/f39/fn9/fn9+dIKCgoGAgH9/f39/fn9+foJ9hI2YmqCPgnRkZXaKl5QUgICAf4B/f39+fn9+fn5+c4KCgoGBgIB/f39+f35/fqiBhIqTmo+LgXdxb3F6gIAugICAgICAf39+fn5+fX5+dYGBgYGAgYB/gH9/f3+AgLiDh4qPjIiFgXt4dnV0d3g3gYCAgICAf39+fn59fn1+doCAgYCBgICAgICAgIGAgryEhoeIh4OCgH17e3V2d3k+gICBgICAf39+fn59fn1+dIeBf4B/f3+Af35/f39/fnF0WluVqJeLfXBhV0zJ/wP+/wSp/wObgH9/f39/f39/f39+f35/cYeDgYCAf39/f39/f39+fnZxYmqLopmUgWZkV4nL/wQt1P8DmoB/gH9/f39/f35/f35+f26GhIOCgH+Af39+f35+f359cnN1jZWbj4BtZXCOwsek/wOZgH+Af39/f39/fn9+fn99boOEg4OBgX9/f39+fn9+fZd1eoGMl5COgXNud4acn4sCgYCAgICAgH59fn5+fn1+cIKCg4KCgIF/f39+fn9+f7F9f4SJj5OLgHlwc3yDhYEmgYCBgICAf39+fX5+fX19dYGBgYKBgYCAf39/gH+AgLuBg4aJjIqEgHx6dHZ4eno6gIGBgIGAf39+fn19fH19d4CAgIGAgYCAgICBgIGCgriEhIWHh4WCf317eHZ4eHlFgIGBgIGAgH9+fn19fH19Sp2NhICAf4B/f39+f39+foh1a0hPraCUfWVoU3Dy/wRQ/v8DmYCAf3+Af39+f39+f35+flGWioeEgYB/f39/f35/fn2SbmpXa5ihkIFqXGKa+P8EWLj/A5eBgH+Af39/f35/fn9+fn1WjoqIhoKBf39/fn5+fn59pWlrbniPlpCAa2l3otXDkv8DlIGAgIB/f39/fn5/fn5+fV6Jh4aFg4GAf39+f31+fn24c250gI+RiH92b32XpZuH/wOQgYGAgIGBgX18fX5+fX19a4WDg4ODgoCAf35+f35/f8F6en2CiIuIgHh2fIOIhoAkgYGBgYCBf35+fX19fX18dYGBgYKCgYCAgH9/gICAgb+AgIKEh4mFgXp4eHp7e3s9gYGCgYGBgH9+fH17fXx9dn+BgIGBgIGAgIGAgYKCg7WCg4SEhYWDf3x6eHl4enlMgYGCgoKBgH9+fXx7fHx9/wMHiq64m4GAgH9/fn9+fn58rG9tV1StoZR8ZllIgMjhx/8Dk4KAgIB/f39/f35+fn5+exiSl6WVhYCAf39/fn59fnzAaWRgXqGdlX1kXVOS4tGs/wOQgYGAgX+Af359fn5/fn17OYmQmY6GgoB/f35+fX59fddmY2J0i6CTf2ZdcZ7DspD/A4uCgYCBgICAfXx9fn9+fX1OhouOioaCgX9/fn1+fn1+4W1tanaKkop/cmp8mJ6bhAKBgYCBgYGCfHx+fX19fHxlg4WIhoODgX9/f35+f4B/2Xd2d3yDiId/d3d9hYiFgCeBgoGCgoKAfn18e3x8fHx1gYKBgoKCgYB/gH+AgYGBx35+foCDhYOAe3l7fH19e0GBgoODhIOBf316enp7e311gICBgYGBgIGAgYGBg4ODsYKCgoKDg4F/fXp6enl7elSBg4OEg4SBf317enp6e3z/Av2AgrTShIGAf35+fn17e3z/BANFa1ldrqyXfGRNRHqykpBYgoKCgoGAf350d4OFf3x4CoOPrrSJgoB/fn19fX18fP8EGE5aU2uerad8VEpQhqqrhzKCgoGBgYB/fHh3gYR/eXcsh5WWnZCDgH9+fn19fn18/wQcZFFZbJSnpn1WUGKIq5qLF4OCgIGAgYN6eXl9f3x7elaCiI2QjoSBgH5+fX5/fn//BBBxYGVyiJaWfmVnbI6SjoUZgoGCgoKCgH19fHx7enl6aoKEh4mJg4GAf35+f4CBgPV1cXB4gYmJfnNze4KFg38vgoKDg4WGgn96eHh5e3t8dYGDg4KCgoKAf3+AgIGCg81+fHx9gIKCf3p6e31+fXxGgoOFh4iHg4B7d3Z2eHp7dYCAgYGCgYGAgYCCgoOEhKyBgYGBgYGAfn17e3p7e3tdg4SFhoODgX99fHt5eHl6/wL6f4KOrIuEgn99e3l1iISA/wSDBzlaZq6r+37/A9hOQHeqjYIogICBfX+DgHdLgoCPeXN6bn+GlamNioN9eHl7fIKEgP8EazwxTGqovNF+JTlRdZuRgi6CgIB9foN9eGd6gYV7dnpkgYmXmY6Ig357e3t+goKB/wRQW0pMZJu2r35KRVR8kpKFI4KAgICChYeEanF4ent7fW+CiYqMjIiFgHx8fH6BgoL/BDBrZVdth6GafmFaZ4COhoIig4SHg4aIiXx3c3VyeHd6eoGDh4mKh4GAfn1+gIGCgv8EDXlya3KAi4t+cG53gIKBfzaCg4WJjJCIf3hvbnN3enp5gYODg4SDgYB+fn+BgoOE0X17ent+gYF+enl7fX19fUyEhomNiYiFgHp2dnFzd3lzgIGCgoKCgYGAgIGDhISFpYCBgH+Af39+fHx7fHt8fGeEhoWFhoWDgHx5eHl6d3j/AtVrip2akY2HgHlyb2+xm4H/BJ8BJllhrav+fv8D104/d62VeSyBgIBwX7JddW+Fe1pPSWP5c4ebkpOQh354c3F7nJCD/wSLOSFDZai6038kOld3mY+FIIOBfnZ6kIhtiWRja2Jmebp9hI6Vk4iEf3t4eoCGh4T/BGhcQUJfmbeufkpFWISWi30Xg4GAgIaZn31kZGdqZ3B8o4CGjIqMioWAend6f4OFhv8EQmleVmeFoJp+YltshYmDfR6FiIeHkaCUgm9eZmdtdnmHgYSJjIyGgn17e3yAgYOD/wQUeHRocH2Ki31wcHiAgYB9OYOGi5OXk5KBcWlpZW92enyCgoSFhoWCfnx8foCChIXOfXp5eXyAgH56eXx9fX19VYaKjouPj4uBdm9vcnFyd26BgoKEhIOCgH+AgIOEhYWagX+Afn9+f319e3x8fHx8dIWEhoiJiIaAenZ1dnh5ef8C8GaWoZuXk4V8c3ZtaaeRgP8Env8EHSNRVqyslX1lTkSSrpJ2OIKCgXOFnWyCYn1faFlTTvFwjpSZlpCGfHZ1cXaVjYP/BIg4HT5jnqmlfVZMYKDDimQKhYN/eomtsoREWlRXYFlv0HyHk5iQkIl+dXJzfIWHg/8EZFxAQFqPpaR9WFZxqaWHav8DVoWFhoedwLOFU0NOWV5mcbqChIyTl4qEe3ZtcnyEhof/BEBnXlRngZKVfmhrfY6QgXUSiIqJlqm1noRmTlFZYm55i4OIj42NjIN6dHR4fYCDhP8EEnhzZ298hoZ+dXV9g4N/ezqFi5San6CUg25mWWNjcHh7goSHiYqIg314d3t+goWGwX15eXl7f39+e3t8fn19fGGJjouRl5GJgXdzZmtxcnRngoOEhoWFg4B+fn+ChIKDkoCAfn9+fn1+fH18fHx9fH+EhYiLjIyFgHt0cnN1eHn/AxBykKGXkZeIfnBybnCUkH//BGUCOU9SqaOSfWllP77/BFSs/wPv/wNnhYODd5il/wQ/jBcHU3BfVVvTd4uelpeYhn10a211jIyB/wRZNTNDWKOak3loZWfp95Y3/wNjh4SCgprs6ZAvCSpcWV9lzX6Plp6elYl0bGxodYCGg/8ER1JESGSGmpR9ZWmLx7uMXv8DYYiIjo+83ciLSSopSV9na6yDipebnpeEdmRlbnKAhoj/BChpXlppf46IfXRzjZycg24FiomSqLq+pYdfRkFMX2h2ioeLjZSZi4R4cmdweH6ChfB4bWtze4OCfnl7goaFf3k+iJGanqemloNxWVtYZml0dYSHio6NhoJ9eHZ2e4GFh618enl6fH5/fXx8fn5+fXxujImPmJaRjYJ1bW5lbHN2X4OEhoiHg4GAfn1/gIKCgomAf35+fn59fnx9fXx9fXyIhYeJjY+HhIB7eXJxc3Z4/wMscJWcmJqWiHpvc2xpkZF9/SFjSGiopIt+bVtJpP8EUv7/BEL/A3mGgoF9jff/BPuOC/8DpEBoYFhaz3iQmKquqIhtU2RoboWLgf8EDTpJVG6fmJJ2bmJq7f8ETrw4/wNwiISDh7X/BFX/BN2PKv8EBQdPWVpyv4CMoKm1q4VoVFFoa3yEhP8EElJTV3eIkox5bXCNx8aaXv8Da4mMjqHO6NKISB8dP1xjc5yGlJerop+EcVlbYHF9gYP/BApnYGhwhoyBe3J5k5yghnMHh42dqr/BrYVkRTxGVmx6f4WMlZqVk4V0aWtncnuChdVycHN4foKAfHp9g4eFgXpHjJaWqaOnlYRuYFZZY29wa4aKjoyKiIN7dnZ4eoCDhJt8e3p8fX5+fXx9fn9+fX18iIuSmpKUjoJ0bGxraXB2XIWGh4aEg4J/fn1+gIGCg35/f35+fn5+fX19fX19fHuThoiKjouHhIB7eXdwcnV3/wNEc5CcofrPgmD/A7Nib2dwj4qXZ155p6Gah31sZVpbuf8EB4L/A3SCfIiKkv3/BQOMEP8DvEZfY1ZjxnyMor7fwIVjGkRna3KDh8pNZ3WYm5mIeGtoaI/ayXD/A26Cg4uSvv8EaP8E6JEt/wQaDFBdWnS0gZKkvsSwhmVAQlVscn+G3VtieIyXkYB3a257qLmed/8DcIiNkazM68eITCgdP19qeYyKj6OqrZ2HalxOWWl5f4TUam9yho2GfXdydYaWmI55G4iPoq29vaeGZkdASF5se3KIkZiWnY+Cd2hjbWt5gIexdXZ6foOBfnp6e4GFhYF8V4+SmaaloZWDb2ZWYGFvd2GIjIqLi4mCe3V0d3t+goSKfHx8fn5/fnx8fX5+f318iIiNlJWRk46CdW1scGpvdFyGh4WEhIOBgH1+foCAgoNzf39/fn5+fn19fX19fHt8noaIi46HhoSAfHl3dXJ0dv8DUnWOpaX/BF/ZgVf/A9NYZmxeapGTaYSjnKGPgHt1amNgYIS0R3SVnpGT5P8E2ZEa/wPATGZfZma2f5Gi0PTAhWAMMV1rZHCJoGiFlp6ok3BydGhob4WeqA98jJeauPrzizkDI05baoGig5Opx8mpiF89OVFncXmEqmp8kKWckG9rb2tvgZuajRKGjZasxNa/i1Q1KUdfd4d1h5Slr6egg2xXT1pidX6Er295iJGSh3dvc296iZCKgjiJkZ+ttbOmhGhRR09kdoFhipSQmZmMgndtYmpwdoCHlHl8f4SFgnx4eHd9g4SBf2mQjpmhoZ6Qg3NqW2ZjcHdhioiJiouIgnt1dXZ7foGEe319fn+Af358fHx8fH59fJaJjZORkJCLgXdxb3Bwb3RchoSEhISDgX9+fn6AgYKCan9+f39+fn59fX57fHx8fKiGiYqLhoWDgH15eXdzdXb/A15yjqSr/wRVyoFh/wPaXGRqYGSAiYShmKfWpCdrd3NmaGFnaoqCm5yUlKfNjU00W2pbaH+gfpCi0OS5g14eOFxoZmiBkH+WnLjFlkhRcnBoa25ylFd/k5mbqsnJjFEsQldeb5aPgY6wwL6hhWVEQFRicXSEjnyMpKuqiWZWbG1sdH2FkUqEjZipt8CuiVpEQVRnf5ZgiJefrKCcgmxcVF5hcn2EjnqJlZaWh29qbm90fISIiFWJkZymqqybhGxdUlhqfIRei42Rl5SKgXhwZGtyeH+Gf32AhIaHgnt2d3R4foGBgIKLjZedmp2LgXdqZGtpc3hihoaIioqGgnt3dXd7foKDbn5/f4CBf319e3p6fH19fKSIjJKNjY2IgXl0cnRzcHVdg4OEhIODgX9/fn9/gYKCYn5/f39+f31+fXt7fHx9fLGHh4qIhYSDgH16enl1dXcBdYmgt8Kkgmg/Y2ZqYmd+hJqXnenskP8D+VN3c21sbWFjhYaYm5SVko+CcWRkal1lgah8kKO8u6eCZUdPXGdobHyIlJeyyMGLMERwcG1ucWdphYORl5qiop+Da1VcYWZ6n3ODkqqxqJ+CaFZOWmFvdYKFiJiqsp+FX1Jpbm5xdXl9coeMmKOlpqCHZV5RX26Lm1SKlpallpKCcGdbY2VxfIN6h5OWl5WDbmdubnJ3e3+BeomRl56inpeCcmFkX3B/iV2JiY+TkYaBeXFpbnR6f4NtgoeGh4aBe3Z3c3V7fX9+mYiMlJmSlI+CdW1scW11e2CFhoeIiIWBfHh3eXt/gYRjf4CAgYB/fnx6eHp7fH19r4iLj4uKiYaBe3d1dnZzdVyCg4SDg4KCf39/f4CBgoJaf39+f39+fnx8fHt8fXx9uYaHiIeEg4J/fnt7end2dzR/f39/f39/f39/f39/fn+Af39/f39/f39/f39+f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f35/f39+gH9/gH9/f39/f39/f39/fn9/f4B/f39/f35/f39/fn9+f4B/gH9/f39/f39+f39+gH+Af39/gH9/f39+f39+f39/f4B/f39/f39+f39+f358gICAgIB/f39/f35/fn9+gIB/gH9/gH9/f35/fn9+foB/f4B/f39/f39+f35/fn57gICBgIB/gH9/fn9+fn5+gYCAf4B/gH9/f35+f359foN/f39/f35/f39+f35+fn58gICAgICAf39/f35+fn5+gYCAgIB/gH9/fn9+fn5+fot9fn1+f35+f35+f35+fn5/gH+Af4B/f39/f35+f35+gICAgIB/f4B/fn9/fn9+f4t/f39/f39/f39/fn9/f3+Af39/f39/f39/f39/fn9/f39/f4B/f39/f39/f39/f35/gH9/f39/f35/f39/f36AgH9/f39/f39/f39/fn9/foB/f3+Af39/f39/fn9/fn+Af39/f39/f39/f35/f36Af4B/f4B/f39/fn9/f35/foB/f4B/f39/f39/fn9+fn+Af4B/f39/f39/fn9+fn6AgIB/gH+Af39/fn9/fn9+fYCAgH+Af39/f35/fn59foGAf3+Af39/fn9/fn9+fn2AgICAgICAf39/fn9+fn5+foCAgIB/gH9/fn9+fX59foZ+f39+f39/fn9+f35+fn6AgICAgIB/gH9/fn9+fn59foCAgICAf39/f35+fn5+fY59fn1+fn5+fn9+fn5+fn+BgH+AgH9/gH9+f35/fn5+fn+AgICAf39/f39+fn9+f4x/f3+Af39/fn9/f39/fn+Bf3+Afn9/f39/f39/f35/fn+Af39/f4B/f39/fn9/fn+Af39/f39/f39/f35/f36Cf39/f39/f39/f39/f35/fYB/gH9/f39/f39/f35+fYF/gH+Af39/fn9/f35/fn6Df3+Af39/f39/f39+f39+fICAf4B/gH9/fn9+fn5+fYGAgH+Af39/f35/f35+fn6DgIB/gH9/f39/f39+f35+e4CAgIB/gH9/f35+fX19fIWAf3+Af39/fn9/fn5+fn2FgICAgH+Af39/fn9+fn5+eYGAgICAgH9/fn5+fX19fYp+fn9/fn9/fn9+fn5+fn6EgICBgH+Af39/f35+fn59eoCAgIF/gH9/fn99fn1+fpN8fX19fn5+fn5+fn5+fn+Ff4B/gH+Af39/fn9+fn5+e3+AgICAf39/f39+f35/f4x/f4B/f39/f39+f39/fn6DgH9/f39/f35/f39/f39+fICAf3+Af39/f39/fn9+eYV/gH9/f39/f39/f35/fn6Ef3+Af39/fn9/f39/f35/e4CAf4B/f4B/f35+fnx8e4eAgIB/f39/f39+f39+fn2Hf39/f39/f39/f39/fn9/eIF/gICAf39/f35+fHt8e4mAgIB/gH5/f39+f35+fnyKf4B/f4B/f39/fn9/fn9+doCBgICAf4B/fn58fHt8fYqAf4B/f39+f35/fn5+fn2KgICAgH+Af39/fn9+fn5+dIGAgIGAgH9/fn19fH19fY9+fn5+f35/fn5/fn5+fX6KgICAgIB/gH9+f35+fn59dYCBgICAgH9/fn59fn1+fpl8fHx9fX1+fn5+fn5+fn+If4CAf4B/gH9+f35+fn59eX+AgIB/gH9/f35/fn9/f4uAgH9/gH9/fn9/f35/fn2Hf39/f39/f39/fn9/f39/eIGAf4B/gH9/f39+dnV3daCBgH+Af39+f39/f35+fnuKf4B/f39/f39+f39/f39+d4CAgICAgH9/f357dXZ2d6GBgIB/f39+f36Af35+fXuOf39/f3+Afn9/f39/fn9/coGAgIGAgH+Afn55d3d2eZyBgICAf35/fn9/f35+fHyRgH+Af39/f39/f35/f35+b4GAgYCBgIB/fnx6enl4e5iAf39/f39+fn9+f359fn2Sf4CAgH9/f39/f35/fn5+bYGAgYCBgH9/fn17fHx7fJp9fX1+fn5+f35+fn5+fn6PgICAgIB/gH9+f35+fn1+cICAgYCAgH9/fn59fX5+f6B6e3t8fX19fX5+fn5/fn6Mf4CAgH+Af39/fn5+fn59dYCAf4CAf4B/fn9/fn+Af4aBgICAf39+fn+Af35+fXaUf39/f39/f39/fn9/f39/cH+BgoGAgIB/f39yGGp6hf2CgIGAf3x9fYCCgH59fHeXgH9/f39/f39/fn9/f39+bH+AgYKBgYCAgHxwSmh4gtSDgYB/f3x8fn+CgH99e3qaf3+Af39/f39+f39/f35/Z4CAgIGCgYGAf3tyYW95f7mAgYCAf319fX+Bf399fHudgH9/f39/f39/f39+f35/Y4KAgIGBgYF/fnt2bnR6fq1+f39/fn5+fn5/f35+fHydf4CAf4B/f39/fn9+fn5+Y4KCgICBgIB/fnx5d3l8fqp7fH19fn1+fX5+f35+f36VgICAf4B/gH5/f35+fn1+a4CAgICAgH9/fn59fX5+gKl5enp7fHx8fX59f35+f3+OgH+AgIB/f39/fn5+fn1+c39/gIB/gH9/f39/f3+AgHGGgYKBf2FjaYu4iH18d1fJf39/f39/f39/f35/f39/VWNwhomMi4uLg31CB6WAf/WFhYKBfmtqcoaejX55c2vCf39/f39/f39/f35/f39+THV3goaHiImIgnpQPHaAgeKEhoaAfHJyd4KNiIB7dna6gH9/f39/f39/fn9/f35/Sn19gYOEhYWHgHRhYWl7gs9/gYGCfXp3en+Eg398e3u2f39/f4B/f35/f39/fn9+S4GAgYKDg4ODfnRub3Z8gL59fn5+fnt7e31/f399fn6rgIB/gH9/f39/f35+f359VIGBgYKCgoGAfHh3d3t9gLh6e3x8fXx9fX19fn5+fn+egIB/gIB/f39/fn5+fn59Y4CAgYGBgIB/fn17fX5/gbV4eXl6ent8fH1+fn5/f3+QgH+AgIB/f39/fn5+fX5+cX9/f4B/gIB/f39/gH+AgQR/h4mNllt0eEWWtnd1e5D8f39/f39/f39/f39+f39//wMNk4p/f39+f5eFekBPqH17sH+FiYqHcm1ta5CafXh9he5/f39/f39/f39/fn9/f38KiIWCgoGBgomDeFJdg319xn+ChIaDeHVwd42JgH19f9p/f39/f39/f39/fn9/f34lgYGBgYGCg4WAdmhhc3yA0Xt9gIKBfHh3fIGCgH5/gMt/f4B/f39/f35/f39+f340gIGBgoGDg4J9d3F0c3uCznp6fX19e3l6e35/f3+Af7mAf4B/f39/f39/fn9+fn5GgYCBgoGCgoB9eXh4fH6BxXl5e3t8fHt6e3x+fn9/f6SAgICAf3+Afn9/fn5+fX1df4CBgYGCgX9+fXx9f4CCvnh3eHl5ent7fX1+fn9+f5KAf4CAf4B/f35/fn1+fn1wf3+Af4CAgH+Af3+AgIGA/wKURaGytteIgUVuaGNUVLPq/wOdf39/f39/f39/f39+f39//wK33p+CgH9/fn17dGxva2Juk2+FoK2mhHxXanNwanWbrf8DnX9/f39/f39/f39/fn9/f/8C8KeZh4GBf4GAfndpanJpdbB3gYyalIN5aWx4e3l+ipD1f39/f39/f39/f35/f39+/wMYjZCJgYGBgYN8eW1qcnZ9z3h7f4WHgnh1eHh7fYGGg9h/f4B/f39/f39+f39+f34lgoODg4KChIF8eHV2dHuA03p5fH9+e3h2eXt9foCAgcCAf4B/f39/f39/fn9+fn4+gIGCgoODg4J9eXl5fH6Bznh4enp7e3t7eXt8fX5/gKaAgH+Af4B/f35/fn5+fX5agICAgoKDgoB/fnx9f4GCwnl3d3h4eXl7fHx9fn5/f5F/gICAf4B/fn9+fn5+fX5xf39/gICAgYCAf3+AgYCB/wK4V6Our8GKgVJ0bWlUVJ/T/H9/f39/f39/f39/fn9/f/8CztSegYCAgYCJgHh0aWViYHlujKqxr4Z8Y2x1dE9mna3/A51/f39/f39/f39/f35/f3//Au+unoaCg4KBhX54dWpnamygcYGSppmJemxucHBteYqV+H9/f39/f39/f39+f39/fv8DEJOWioSFg4aAgXN0b2pwecl7foKJjIN2cXR2d3d9hYbaf4B/f39/f39/fn9/fn9+H4aGhoSFiISDfnhxdHh6f856fH+Bf3x5c3V4eXx9f4DBgH+Af3+Af35/f35/fn5+PoCCg4WGh4eDfnl2dnp9gdR3eHl7enp6eXt7e3t8fn6jgICAf4B/f39+f35+fn59XoCBgYODgoOBf319fn6AgMN6e3h3d3h5eXt7fX19fn+OgIB/gIB/f39+f35+fX5+c39/gICBgYGBgH+Af4CBgP8C32ecqrSuioFSe3NiYFSQvPJ/f39/f39/f39/f35/f3//AuvCloaIjIuIgnt0cXBnX2hucZWir6aNe190d2ddZ46g939/f39/f39/f39/fn9/f/8DA6SaiomNiYaHd3VwcGlib594hJ6anIR4amp0cWhxhZLsf39/f39/f39/f35/f39+/wMbmJKIi46IioF/dWxub2p0xn2Jj4qFfHVxcXR1dHl9gtZ/f4B/f39/f39+f39+f34mhYeJioyOhISAeXFrcnh90XmAg4OAeXV2eXp1dnh6frqAf4B/f4B/fn9/fn9+fn5GgYSGh4qGhoR/enh4dnuA0Ht4ent7eXd4eXp7e3x9fZmAgIB/gH9/f35/fn5+fn1ogYCBgoOEhIKAfXx8fn+AwHt6e3t3d3h5eXp8e319fouAf4CAf4B/fn9+fn5+fn52gICAgYGCgoGAgH9/gICA/wMDZp2mrq+BgV56cW1XXoKg9X9/f39/f39/f39/fn9/f/8DA6KflJWRiISAfHd1dFxkY3N+pKOtlH53aXNxbV9mgJfwf39/f39/f39/f39+f39//wMRnZmTlJSEhoGAd3BrZWlpo36WrqKFam9ydHRxa296iNt/f39/f39/f39/fn9/f34WkYuPlo6HiImEdWtqaG12w4OOmpKAb2Zyent4a213fsl/f4B/f39/f35/f39+f340hYqLjouKjI2EdGxubHR80X2DiYR/d25zent4d3Z0eauAf4B/f4B/fn9/fn9+fn5Wg4WHhIeIi4mBeHN0eHx/x3t8fH58eXZ3eHl6eXp7fJGAgIB/gH9/f35/fn5+fn1xgIGBg4SGhYSAfXt7fX6AvHp7ent7end4eHp6e3x8fYZ/gIB/gH9/f39+fn5+fn57gIGBgYKCgoKBf39/gH+A/wMXb5zJun9qgXR3eWRdVoGb539/f39/f39/f39/fn9/f/8DFKiZmpWMi4aEhW5scmFkZnaKt9jCXEdqdnx5dGBobIzff39/f39/f39/f39+f39/C5mVm5KOioqVkm5UaGJpcaORrL6oc0pab4KGdmhZcIDQf39/f39/f39/f35/f39+KomPlZGLjZSXkXBaXmxoc8OMnZyWeGFlb4OFeGpra3W1f39/gH9/f35/f39+f35/TIWIiomMjpeOiHZoYW12e8x/hIeFfXVzdXx+eHJydXiXf4CAf4B/f39+f35+f359bIGCg4WIjI+Kgntxb3R7fsR6fH19fHp6eHl5eXd4eXuIgICAf4B/f39/fn5+fn5+eYGBgoOFhoeFgX16e3x+f7Z6e3p6e3t7eHl5eXp7e3yBf4CAf4B/f39/fn5+fn5+gYCBgoGDgoOCgX9/f4B/f/8DL4Kl/wQf/wSk/wQf/wObe316fXtUSoCZ139/f39/f39/f39/fn9/fwmknJuRkJGHlepQFWNoYWt+lOX8yDoLUH6HoYZFQW+F0n9/f39/f39/f39/fn9/fyOOn5eMkI+Qr8JfL0lmZHKwmsHGpGA4TnSZm4JfSV1zvIB/f39/f39/f35/f39+f0OIjJCMj5KWrJxxS05jbnPGk5yijHVcYHmJjX5uX2ZymYB/f39/f39/f39/fn9+f2qAgoSJjJOTl490ZWFlc33IgIaIhHpyc3qAgHx2bW91iICAf4CAf39/fn9+fn5+fnyAgYKEiY2NiIN7dnJyeX+8e3t9fHt7ent8e3h3d3h5foCAgH+Af39/f35+fn5+foOCgYKDhYaHhYB+fHt8fn+ue3p6e3p7e3t6eXl6ent7e3+AgH+Af39/f35+fn5+foeBgYKCgoOCgoGAgH9/f38Gi73/BIPi/wQ+/wOqcX6C1swC/wNDeJPMf39/f39/f39/f39+f39/GZ6fl5STjYev/wSbXf8Dx1BqYGiFr+/3tSgEUoah0Ko8E0N6xX9/f39/f39/f39+f39/fjWMn46Rko+Nv9NpIjVfZHOzrsK9klo1UX+ktI9fQUZppH9/gH9/f39/fn9/f35/f2d9hImNkJKVr6NyUUxUb3jIkaCXh3FcY3ySmIVrYl9oiH+Af39/f39/f39+f35/foJ9foGHjJKQmZF3ZGZkcHzEgYWGgXhzdHyCgn54dG1weoB/gIB/gH9/fn5/fn5+foyAf4CDiI2IiIN8d3d1eX61ent8e3t6e3t9fXx4d3d3dn+AgIB/gH9+f35+f31+fo6BgYKDhIaFgoB/fX1+f3+oenp6ent7e3t8e3l6enp7dYB/gICAf39/f35+fn5+foyBgYKCg4KDgoCAf3+Af38Bi/ninQ88gYeD/wRs1zL/A8MUg8B/f39/f39/f39/fn9/f38ulZyUlZWJhpPWaThGY2Nrh8jZv4o8NF2DuvGyTx4aX66Af39/f39/f39+f39/f35ShI6Ok5OMjaq0ck1GUmpxt7Czo4ZaRV+GrrmaY05FVI1/f39/f39/f39/f35/f36DdnyEjJGPkaeWeWBWV2p5xpOYjoBxX2yAlZuHdGNmYnKAf4B/f39/f39+f35/fn+cd3h9hIuOjpSNe2xpbG98voCCgn53dXd+g4R/eXZ0b2qAgICAf4B/fn9+fn5+fn6dfn1+goaJh4aDfXl4enx/rXp6ent7ent8fX19e3l3eGyAgH+AgH9/f35/fn5+fn2XgYGBg4OEg4GBf35+fn9/pnp6enp7e3t7fHx8enp6enCAgICAf4B/f35/fn5+fn2RgoGCgoKDgYCAgH+Af39/"),a=0,f=0;for(let qe=0;qe<224;qe++){let Ie=qe<128?192:qe<192?96:336;for(let Je=0;Je<Ie;Je++){let Y=o.charCodeAt(a++);f=Y===255?o.charCodeAt(a++)*256+o.charCodeAt(a++):f+Y-127;let _e=4*(qe*336+Je);r[_e]=r[_e+1]=r[_e+2]=f*(qe<128?32:16),r[_e+3]=15360}}let c=new Qn(r,336,256,mn,zi);c.mapping=Ps,c.minFilter=c.magFilter=rn,c.needsUpdate=!0,t.environment=c,t.environmentIntensity=.395,t.add(new lo(16776183,12044001,.3));for(let[qe,Ie,Je,Y,_e]of[[-208,182,53,16775411,2.32],[-95,87,-175,14542847,2.45],[170,45,77,16768197,.5]]){let G=new Is(Y,_e);G.position.set(qe,Ie,Je),Ie===182&&(G.castShadow=!0,Object.assign(G.shadow.camera,{near:5,far:560,left:-210,right:210,bottom:-210,top:210}),G.shadow.mapSize.set(1536,1536),G.shadow.bias=-18e-5,G.shadow.normalBias=.22,G.shadow.intensity=.76),t.add(G)}let l=new Is(16773597,0);l.position.set(-118,-44,34),t.add(l);let h=new Is(13099007,0);h.position.set(42,-24,-104),t.add(h);let d=0,u=0,g=1,x=new ls,m=!1,p=[];function S(qe){if(p[qe])return p[qe];let Ie=gu[qe],Je=Ie();t.add(Je.root),Je.root.visible=!1,Je.sweep={value:new Kt(0,0,1,1)};let Y=new Set;function _e(G){if(!G.isMesh||(G.material.wireframe=m,G.castShadow=!G.material.transparent,G.receiveShadow=G.castShadow,Y.has(G.material)))return;let ie=G.material;Y.add(ie),ie.onBeforeCompile=L=>{L.uniforms.eraCut=Je.sweep,L.fragmentShader=`uniform vec4 eraCut;
`+L.fragmentShader.replace("#include <clipping_planes_fragment>",`
     #include <clipping_planes_fragment>
     float cutDist=9.0;
     if(eraCut.y!=0.0){
      vec2 pt=gl_FragCoord.xy/eraCut.zw;
      float n=fract(sin(dot(floor(pt*vec2(220.,118.)),vec2(37.1,19.93)))*43317.51);
      cutDist=(pt.x-eraCut.x+.155*(pt.y-.5)+(n-.5)*.018)*eraCut.y;
      if(cutDist<0.) discard;
     }`).replace("#include <dithering_fragment>",`
     #include <dithering_fragment>
     if(cutDist<.025){
      float hot=1.-smoothstep(.001,.010,cutDist);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.32,.018),.8*(1.-smoothstep(.002,.025,cutDist)));
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.,.74,.33),hot);
      gl_FragColor.a=max(gl_FragColor.a,hot);
     }`)}}return Je.bind=()=>Je.root.traverse(_e),Je.bind(),Je.layers=Je.root.children.slice(),p[qe]=Je}let M=new cs(-245,245,245,-245,.1,520);M.position.set(0,290,0),M.up.set(0,0,-1),M.lookAt(0,0,0);let C=()=>new jn(512,512,{depthBuffer:!0}),I=C(),E=C(),P=new rs({color:16777215,side:hn}),H=new cr,w=new cs(-1,1,1,-1,0,2),v=new On({depthWrite:!1,uniforms:{src:{value:null},dir:{value:new Ye}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D src;uniform vec2 dir; void main(){float a=0.,d=0.;for(int k=-12;k<=12;k++){float q=float(k);float b=exp(-q*q*.022);d+=b;a+=texture2D(src,v+dir*q).a*b;}gl_FragColor=vec4(0.,0.,0.,a/d);}"});H.add(new fn(new os(2,2),v));let F=new fn(new os(490,490),new rs({color:5652528,transparent:!0,map:I.texture,opacity:.24,depthWrite:!1,toneMapped:!1}));F.rotation.x=-Math.PI/2,F.renderOrder=-10,t.add(F);function j(qe,Ie){let Je=(.95+1.6*qe+(Ie===3?1.4:0))/512;F.visible=!1,t.overrideMaterial=P,e.setRenderTarget(I),e.render(t,M),t.overrideMaterial=null;for(let Y=0;Y<2;Y++)v.uniforms.src.value=Y?E.texture:I.texture,v.uniforms.dir.value.set(Y?0:Je,Y?Je:0),e.setRenderTarget(Y?I:E),e.render(H,w);e.setRenderTarget(null),F.visible=!0,F.material.opacity=.194-qe*.046,F.position.y=[-22,-13,-21,-70][Ie]-qe*[52,42,55,9][Ie]}let V=null,ce=-1,ue,oe,De,ge=(qe=1)=>{d=i.clientWidth,u=i.clientHeight,g=qe,e.setSize(Math.round(d*qe),Math.round(u*qe),!1),n.aspect=d/u,n.updateProjectionMatrix()};function Oe(qe,Ie=null){let Je=Ie||xu(qe),{i:Y,e:_e,u:G,j:ie,blend:L}=Je;oe=Je,ue=S(Y),ue.finish(!!Ie?.solid);let X=wf(Y,qe,_e);if(Ie?.view&&(X=Ie.view.slice()),!Ie&&ie>0){let xe=wf(ie-1,qe,1),be=wf(ie,qe,1);X=xe.map((T,_)=>br(T,be[_],L))}let[le,se,Z,y,W,pe]=X;if(De=X,p.forEach((xe,be)=>{let T=!Ie&&ie>0&&(be===ie-1||be===ie);if(xe.root.visible=be===Y||T,!xe.root.visible)return;let _=Ie?.part;xe.layers.forEach((J,N)=>J.visible=_==null||_<0||_===N),xe.pose(Y===2&&_===6?0:T?1:_e,T?ds(be,qe):G,Ie?.driveTime??qe,Ie?.axis),xe.root.updateMatrixWorld(!0),xe.bind(),xe.sweep.value.set(Ie?.scanX??0,Ie?.side??0,i.width,i.height)}),Y===3)for(let[xe,be]of[[5," servo assembly"],[6," adaptive trigger"]])for(let T of["L2","R2"]){let _=ue.layers[xe].getObjectByName(T+be);_.visible=!Ie?.unit||Ie.part!==xe||T===Ie.unit}if(Ie?.part>=0){let xe=Ie.unit&&Y===3,be=xe?ue.layers[Ie.part].getObjectByName(Ie.unit+(Ie.part===5?" servo assembly":" adaptive trigger")):ue.layers[Ie.part],T=new $n().setFromObject(be,!1);if(!T.isEmpty()&&([y,W,pe]=T.getCenter(s).toArray(),Z=(T.getSize(s).length()*1.09+3)*Ie.scale,xe)){Z=(Ie.part===5?34:36)*Ie.scale;let _=Z*.035;W+=_*Math.cos(se),pe-=_*Math.sin(se)*Math.cos(le),y-=_*Math.sin(se)*Math.sin(le)}}Ie?.framed||(Z*=Math.max(1,(Ie?.part>=0?1.1:[1,1.57,1.35,1.285][Y])/n.aspect));let he=new So(y,W,pe),ae=Z/(2*Math.tan(Math.PI*n.fov/360));n.position.set(Math.sin(le)*Math.cos(se),Math.sin(se),Math.cos(le)*Math.cos(se)).multiplyScalar(ae).add(he),n.up.set(0,1,0);let Ge=Ie&&Y===3&&!(Ie.part>=0)&&_e<.05?Math.min(1,Math.max(0,(-se-.13)/.85)):0;if(Ge>0){let xe=le-.245,be=Ge*Ge*(3-2*Ge),T=new So(Math.sin(.245)*Math.cos(se),Math.sin(se),Math.cos(.245)*Math.cos(se)),_=new So(0,Math.cos(se),-Math.sin(se)).normalize();T.applyAxisAngle(_,xe),n.position.lerp(T.multiplyScalar(ae).add(he),be),n.up.lerp(_,be).normalize()}n.lookAt(he),n.updateMatrixWorld(),F.visible=!1,se>.1&&!(Ie?.part>=0)&&!Ie?.wire&&(!Ie||Ie.shadows!==!1)&&j(_e,Y),l.intensity=Ge*2.15,h.intensity=Ge>0?.56*Ge:Y===3?Je.part>=0?1.8:2.45*_e:.42*_e,e.shadowMap.needsUpdate=ce!==Y||!Ie||!V||V.some((xe,be)=>xe!==[Je.e,Je.u,Je.part,Je.solid,Je.wire,Je.axis][be]),V=[Je.e,Je.u,Je.part,Je.solid,Je.wire,Je.axis],Ie?.side===1&&(e.autoClear=!1,e.clearDepth());try{e.render(t,n)}finally{e.autoClear=!0}return ce=Y,Je}function Xe(){let qe=ue.root;return(ue.anchors||(ce===2?["Slotted wheels","LED and sensor"]:["R2 adaptive trigger","R2 gear train"]).map(Je=>qe.getObjectByName(Je))).filter(Boolean).map(Je=>{let Y=Je.getWorldPosition(new So).project(n);return[251+(1+Y.x)*389,70+(1-Y.y)*268.5]})}function ot(qe,Ie){x.setFromCamera({x:qe,y:Ie},n);let Je=x.intersectObjects(ue.layers.filter(ie=>ie.visible),!0),Y=ie=>{for(let L=ie;L;L=L.parent)if(!L.visible)return!1;return!0},_e=Je.filter(ie=>Y(ie.object)),G=_e.find(ie=>ie.object.material.opacity>.26)?.object||_e[0]?.object;for(;G&&G.parent!==ue.root;)G=G.parent;return ue.layers.indexOf(G)}function pt(qe){m=qe,p.forEach(Ie=>Ie.root.traverse(Je=>{Je.isMesh&&(Je.material.wireframe=qe)}))}return{scene:t,cam:n,r:e,models:p,render:Oe,resize:ge,points:Xe,pick:ot,mesh:pt,prepare:S,view:()=>De.slice(),getRatio:()=>g,defaultView:(qe,Ie)=>wf(qe,Pn[qe]+1.8,Ie)}}var Dn=[{title:"Atari CX40",short:"CX40",brand:"ATARI",date:1977,action:"\u6447\u6746",q:"\u4E00\u6839\u6447\u6746\uFF0C\u600E\u6837\u5206\u8FA8\u56DB\u4E2A\u65B9\u5411\uFF1F",core:3,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u91D1\u5C5E\u5F39\u7247","\u5341\u5B57\u62E8\u67B6","\u63E1\u6746\u4E0E\u9632\u5C18\u7F69","\u900F\u660E\u4E0A\u76D6","\u5F00\u706B\u6309\u94AE","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u673A\u68B0\u56DB\u5411\u6447\u6746","4 + 1","\u63E1\u6746\u5411\u4E00\u4FA7\u503E\u659C\uFF0C\u5E95\u4E0B\u7684\u5341\u5B57\u62E8\u67B6\u8DDF\u7740\u6446\u52A8\u3002\u72EC\u7ACB\u7684\u7EA2\u8272\u6309\u94AE\u8D1F\u8D23\u5F00\u706B\u3002"],["\u5206\u79BB\u5916\u58F3","\u6CBF\u7AD6\u8F74\u62C6\u5F00","8 \u5C42","\u62C9\u5F00\u5916\u58F3\uFF0C\u627E\u5230\u9632\u5C18\u7F69\u4E0B\u9762\u7684\u91D1\u5C5E\u652F\u70B9\u3002\u5341\u5B57\u62E8\u67B6\u7684\u56DB\u7AEF\u5206\u522B\u5BF9\u51C6\u7535\u8DEF\u677F\u4E0A\u7684\u56DB\u679A\u5F39\u7247\u3002"],["\u62E8\u52A8\u652F\u67B6","\u4ECE\u6447\u6746\u5230\u62E8\u67B6","4 \u5411","\u62D6\u52A8\u6447\u6746\u6ED1\u5757\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u652F\u67B6\u5982\u4F55\u7ED5\u4E2D\u5FC3\u94DC\u7403\u503E\u659C\u3002"],["\u63A5\u901A\u4FE1\u53F7","\u6309\u4E0B\u91D1\u5C5E\u5F39\u7247","4 \u7247","\u62E8\u52A8\u5230\u6781\u9650\u65F6\uFF0C\u53D7\u538B\u5F39\u7247\u4EAE\u8D77\u3002\u677E\u5F00\u65B9\u5411\u952E\uFF0C\u652F\u67B6\u56DE\u4E2D\uFF0C\u5F39\u7247\u6062\u590D\u539F\u4F4D\u3002"]]},{title:"NES Controller",short:"NES",brand:"NINTENDO",date:1985,action:"\u6309\u952E",q:"\u516B\u4E2A\u6309\u952E\uFF0C\u5982\u4F55\u5171\u7528\u4E00\u6839\u6570\u636E\u7EBF\uFF1F",core:1,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u79FB\u4F4D\u5BC4\u5B58\u5668","\u6570\u636E\u7EBF","\u5BFC\u7535\u80F6\u57AB","\u5341\u5B57\u952E","\u52A8\u4F5C\u952E","\u83DC\u5355\u952E","\u900F\u660E\u4E0A\u76D6"],steps:[["\u67E5\u770B\u6574\u673A","\u516B\u4F4D\u6309\u952E\u626B\u63CF","8 \u952E","\u5341\u5B57\u952E\u5360\u56DB\u4E2A\u65B9\u5411\uFF0CSelect\u3001Start \u548C\u4E24\u9897\u7EA2\u8272\u52A8\u4F5C\u952E\u518D\u5360\u56DB\u4E2A\u8F93\u5165\u3002"],["\u62C6\u5F00\u6309\u952E","\u6309\u952E\u4E0B\u7684\u89E6\u70B9","9 \u5C42","\u6309\u952E\u3001\u80F6\u57AB\u548C\u7535\u8DEF\u677F\u5206\u5F00\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u6BCF\u4E00\u7EC4\u6309\u952E\u4E0B\u65B9\u72EC\u7ACB\u7684\u5BFC\u7535\u89E6\u70B9\u3002"],["\u89C2\u5BDF\u89E6\u70B9","\u63A5\u89E6\u7535\u8DEF\u677F","8 \u7EC4","\u62D6\u52A8\u6309\u952E\u6ED1\u5757\uFF0C\u8BA9\u516B\u4E2A\u89E6\u70B9\u4F9D\u6B21\u4EAE\u8D77\u3002\u987A\u7740\u94DC\u8272\u8D70\u7EBF\u770B\uFF0C\u5B83\u4EEC\u901A\u5411\u540C\u4E00\u7247\u9ED1\u8272\u82AF\u7247\u3002"],["\u653E\u5927\u82AF\u7247","\u5E76\u884C\u8BFB\u5165\uFF0C\u4E32\u884C\u9001\u51FA","8 BIT","\u79FB\u4F4D\u5BC4\u5B58\u5668\u5148\u8BB0\u4F4F\u516B\u4E2A\u6309\u952E\u7684\u72B6\u6001\uFF0C\u518D\u6309\u987A\u5E8F\u9001\u51FA\u3002"]]},{title:"Nintendo 64",short:"N64",brand:"NINTENDO",date:1996,action:"\u6447\u6746",q:"\u6447\u6746\u503E\u659C\u4E86\u591A\u5C11\uFF0C\u5149\u80FD\u8BFB\u51FA\u6765\u5417\uFF1F",core:3,second:3,layers:["\u4E09\u53C9\u5E95\u58F3","\u4E3B\u7535\u8DEF\u677F","\u5341\u5B57\u952E","\u5149\u5B66\u6447\u6746","\u5F69\u8272\u6309\u952E","\u900F\u660E\u4E0A\u76D6","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u5149\u5B66\u6A21\u62DF\u6447\u6746","2 \u8F74","\u63E1\u4F4F\u4E2D\u95F4\u7684\u624B\u67C4\uFF0C\u62C7\u6307\u5C31\u843D\u5728\u6447\u6746\u4E0A\u3002\u8F7B\u62E8\u4E0E\u63A8\u5230\u5E95\uFF0C\u6E38\u620F\u80FD\u8BFB\u5230\u4E0D\u540C\u7684\u79FB\u52A8\u91CF\u3002"],["\u5206\u79BB\u4E3B\u677F","\u627E\u5230\u6447\u6746\u4ED3","7 \u5C42","\u62AC\u8D77\u900F\u660E\u5916\u58F3\uFF0C\u4E3B\u677F\u4E2D\u95F4\u7684\u5F00\u53E3\u9732\u51FA\u6447\u6746\u4ED3\u3002\u4ED3\u5185\u4E24\u7EC4\u673A\u6784\u5206\u522B\u8BFB\u53D6\u4E24\u4E2A\u65B9\u5411\u7684\u8FD0\u52A8\u3002"],["\u89C2\u5BDF\u62E8\u53C9","\u628A\u503E\u659C\u53D8\u6210\u8F6C\u52A8","2 \u7EC4","\u62E8\u52A8\u6447\u6746\uFF0C\u89C2\u5BDF\u4E24\u6839\u4E92\u76F8\u5782\u76F4\u7684\u62E8\u53C9\u3002\u5B83\u4EEC\u5E26\u52A8\u5404\u81EA\u7684\u5149\u6805\u8F6E\u8F6C\u52A8\u3002"],["\u4FA7\u770B\u5149\u6805","\u628A\u5149\u5207\u6210\u8109\u51B2","2 \xD7 24 \u69FD","\u4ECE\u4FA7\u9762\u89C2\u5BDF\u8F6E\u7F18\u7684\u69FD\u53E3\u3002\u5149\u7EBF\u4EA4\u66FF\u901A\u8FC7\u548C\u88AB\u6321\u4F4F\uFF0C\u63A5\u6536\u5668\u7531\u6B64\u611F\u77E5\u8F6C\u52A8\u3002\u69FD\u6570\u4E3A\u672C\u6A21\u578B\u7684\u793A\u610F\u503C\u3002"]]},{title:"DualSense",short:"DualSense",brand:"SONY",date:2020,action:"\u6273\u673A",q:"\u6273\u673A\u4E3A\u4EC0\u4E48\u80FD\u628A\u624B\u6307\u63A8\u56DE\u6765\uFF1F",core:5,second:6,layers:["\u767D\u8272\u5E95\u58F3","\u4FA7\u7FFC\u7535\u8DEF","\u89E6\u89C9\u6267\u884C\u5668","\u4E3B\u677F\u4E0E\u626C\u58F0\u5B54","\u53CC\u6447\u6746","\u81EA\u9002\u5E94\u4F20\u52A8","\u5DE6\u53F3\u6273\u673A","\u6309\u952E\u7EC4\u4EF6","\u900F\u660E\u9762\u677F"],steps:[["\u67E5\u770B\u6574\u673A","\u81EA\u9002\u5E94\u6273\u673A","L2 + R2","\u63E1\u628A\u91CC\u7684\u6267\u884C\u5668\u8BA9\u624B\u638C\u611F\u5230\u632F\u52A8\u3002\u6273\u673A\u4E0B\u65B9\u8FD8\u6709\u72EC\u7ACB\u7684\u7535\u673A\uFF0C\u8D1F\u8D23\u6539\u53D8\u624B\u6307\u6309\u4E0B\u65F6\u7684\u963B\u529B\u3002"],["\u62C6\u5F00\u624B\u67C4","\u4ECE\u5916\u58F3\u5230\u4F20\u52A8\u673A\u6784","9 \u5C42","\u62C6\u5F00\u9762\u677F\u548C\u6309\u952E\uFF0C\u6CBF\u7740 L2\u3001R2 \u5F80\u4E0B\u770B\u3002\u4E24\u4FA7\u5404\u6709\u4E00\u7EC4\u5C0F\u7535\u673A\u548C\u91D1\u8272\u9F7F\u8F6E\u3002"],["\u653E\u5927\u9F7F\u8F6E","\u8BA9\u7535\u673A\u7684\u529B\u4F20\u5230\u6307\u5C16","2 \u7EC4","\u62D6\u52A8\u6273\u673A\u6ED1\u5757\u6216\u70B9\u300C\u8054\u52A8\u300D\uFF0C\u89C2\u5BDF\u76F8\u90BB\u9F7F\u8F6E\u53CD\u5411\u8F6C\u52A8\u3002\u9F7F\u8F6E\u7EC4\u628A\u7535\u673A\u7684\u626D\u77E9\u4F20\u5230\u6273\u673A\u3002"],["\u6309\u4E0B\u6273\u673A","\u963B\u529B\u5982\u4F55\u6539\u53D8\u624B\u611F","L2 + R2","\u4E24\u53EA\u6273\u673A\u5206\u522B\u7ED5\u81EA\u5DF1\u7684\u8F6C\u8F74\u6446\u52A8\u3002\u6539\u53D8\u4F20\u52A8\u673A\u6784\u65BD\u529B\u7684\u4F4D\u7F6E\uFF0C\u5C31\u80FD\u6A21\u62DF\u5F13\u5F26\u9010\u6E10\u7EF7\u7D27\u7684\u624B\u611F\u3002"]]}];var Yg=[5,8,14,17],Wg=[6,5,3,0],fl=i=>`${Yg[i]} \u952E \xB7 ${Wg[i]} \u7EBF`,Os=i=>document.getElementById(i),ps=161,Ti=new Float32Array(ps),ni,Yi;function al(i,e,t,n){if(i===0){let s=2*e-1,r=n??.24*Math.sin(t*3)*Math.abs(s),o=Math.max(Math.abs(Math.cos(r)),Math.abs(Math.sin(r))),a=17.3*.159*.24*Math.abs(s)*o;return e>=.855?1:a-.646>.002?Math.sign(s):0}if(i===1){let s=e*8%1;return Math.abs(s-.5)<.25?1:0}return i===2?2*e-1:e}function Kg(){let i=document.createElement("div");return i.id="signal",i.setAttribute("role","group"),i.setAttribute("aria-label","\u624B\u67C4\u8F93\u51FA\u4FE1\u53F7"),i.innerHTML=`
    <div class="signalRead"><span id="signalType"></span><output id="signalValue" for="input" aria-live="off"></output></div>
    <svg aria-hidden="true" viewBox="0 0 168 40" preserveAspectRatio="none">
      <path class="signalGrid" d="M3 4H163M3 36H163M3 4V36M43 4V36M83 4V36M123 4V36M163 4V36"/>
      <path class="signalZero" d="M3 20H163"/>
      <path id="signalTrace" vector-effect="non-scaling-stroke"/>
      <circle id="signalHead" cx="163" cy="20" r="2.7"/>
    </svg>
    <span id="signalCounts"></span>`,Os("readout").after(i),[...Os("eras").querySelectorAll(".era")].forEach((t,n)=>{let s=document.createElement("span");s.className="eraStats",s.textContent=fl(n),t.querySelector("span").append(s),t.setAttribute("aria-label",t.getAttribute("aria-label")+"\uFF0C"+fl(n))}),{section:i,type:Os("signalType"),value:Os("signalValue"),counts:Os("signalCounts"),trace:Os("signalTrace"),head:Os("signalHead")}}function vu(i,e,t,n,s){ni||(ni=Kg()),e=Math.max(0,Math.min(1,e));let r=i<2,o=i===0||i===2,a=al(i,e,t,n);if((!Yi||Yi.index!==i)&&(Ti.fill(a),ni.type.textContent=r?"\u6570\u5B57\u8F93\u51FA":"\u6A21\u62DF\u8F93\u51FA",ni.counts.textContent=fl(i),ni.section.dataset.index=i,ni.section.dataset.kind=r?"digital":"analog"),s){for(let d=0;d<ps-1;d++){let u=Math.max(0,t-(ps-1-d)*.008);Ti[d]=al(i,s(i,u),u,n)}Ti[ps-1]=a}else if(Yi?.index===i){let d=t-Yi.clock,u=e-Yi.u;if(!d&&!u&&Yi.axis===n)return;let g=d>0?Math.round(d*84):Math.round(Math.abs(u)*78),x=Math.max(1,Math.min(ps,g));Ti.copyWithin(0,x);for(let m=1;m<x;m++){let p=m/x;Ti[ps-x+m-1]=al(i,Yi.u+u*p,Yi.clock+d*p,n)}Ti[ps-1]=a}Yi={index:i,u:e,clock:t,axis:n};let f=Math.round(100*Math.abs(a)),c=f+"%";ni.value.textContent!==c&&(ni.value.textContent=c),ni.section.dataset.value=f,ni.section.dataset.polarity=Math.sign(a);let l=d=>Math.round((o?20-16*d:36-32*d)*10)/10,h="M3 "+l(Ti[0]);for(let d=1;d<ps;d++){let u=Ti[d],g=Ti[d-1];r?u!==g&&(h+="H"+(3+d)+"V"+l(u)):(u!==g||u!==Ti[d+1])&&(h+="L"+(3+d)+" "+l(u))}r&&(h+="H163"),ni.trace.setAttribute("d",h),ni.head.setAttribute("cy",l(a))}var Ut=null,$t=null,tt=i=>document.getElementById(i),Kn=(i,e,t)=>Math.min(t,Math.max(e,i)),Cr=(i,e,t)=>i+(e-i)*t,ln=tt("gl"),Rf=tt("stage"),Tn;try{Tn=yu(ln)}catch(i){throw tt("loading").textContent="\u9700\u8981 WebGL 2\u3002\u8BF7\u5728\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002",i}var Tr=!0,xs=!1,Mr=!1,xt=3,qn=0,ri=!1,Zn=!1,bu=0,To=0,ms=0,si=!0,wi=1,gi=0,mi=0,Wi=null,Ki,Co=!1,at={i:xt,e:0,u:0,part:-1,view:Tn.defaultView(xt,0),wire:!1},ii=null,Sr=null,Ei=new Map,qg=matchMedia("(prefers-reduced-motion: reduce)").matches,ul=i=>i*i*(3-2*i),If=i=>String(i).padStart(2,"0");function dl(){let i=Rf.clientWidth<620;Tn.resize(Math.min(devicePixelRatio*(i?1.05:1.15),i?1.8:1.65,1900/Rf.clientWidth)),si=!0}new ResizeObserver(dl).observe(Rf);dl();function Fn(){Ru(),Jg(),tt("auto").setAttribute("aria-pressed",String(ri)),tt("auto").querySelector("span").textContent=ri?$t?"\u6682\u505C\u6362\u4EE3":"\u6682\u505C\u6F14\u793A":Ut?$t?"\u7EE7\u7EED\u6362\u4EE3":"\u7EE7\u7EED\u6F14\u793A":"\u81EA\u52A8\u6F14\u793A",tt("motion").setAttribute("aria-pressed",String(Zn)),tt("motion").title=Zn?"\u505C\u6B62\u673A\u6784\u8FD0\u52A8":"\u4FDD\u7559\u5F53\u524D\u955C\u5934\uFF0C\u5FAA\u73AF\u6F14\u793A\u673A\u6784",tt("return").hidden=at.part<0,tt("layers").value=at.part,tt("viewname").textContent=at.part>=0?Dn[xt].layers[at.part]:at.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",Array.from(tt("steps").children).forEach((s,r)=>{s.classList.toggle("active",r===qn),s.setAttribute("aria-current",r===qn?"step":"false")});let[i,e,t,n]=Dn[xt].steps[qn];tt("hint").textContent=e,tt("measure").textContent=t,tt("note").textContent=n,si=!0}function Eo(){ri=!1,Ut=null,$t=null,gs=!1,tt("steps").style.setProperty("--progress","0%"),Fn()}function _n(){xs=!1,Eo(),Wi=null,si=!0}function qi(i){at.part!==i&&!(xt===3&&[5,6].includes(at.part)&&[5,6].includes(i))&&(Ar="R2"),xs=!1,at.part=i,wi=1,gi=mi=0,tt("angle").value=0,(i===Dn[xt].core||i===Dn[xt].second)&&(gi=[.26,-.25,.67,.22][xt],mi=[.32,.68,-.32,.06][xt],xt===2&&qn===3&&(gi=1.44,mi=-.66,wi=1.31),xt===3&&i===6&&(mi=-.54),xt===3&&i===5&&Ar&&(gi=Ar==="R2"?-.5:.05,mi=.015)),Fn()}function Zi(i,e=!1){qn=i,Tr=i===0,xs=!1,bu=performance.now();let t=Dn[xt],n=[-1,-1,t.core,t.second][i],s=i===0?0:1,r=at.e;Zn=i>1&&(xt!==1||i===2),Ki=void 0,i===0&&(at.u=xt===3?0:.5),e||qg||n>=0?(at.e=s,Wi=null):Wi={start:bu,from:r,to:s},qi(n)}function pl(i){xt=(i+4)%4,at.i=xt;let e=Dn[xt];for(let t of["make","name","watermark","date","action"])tt(t).textContent={make:e.brand,name:e.title,watermark:e.date,date:e.date,question:e.q,action:e.action}[t];tt("name").classList.toggle("long",xt===1||xt===2),tt("figure").textContent="FIG. "+If(xt+1),tt("count").textContent=If(xt+1)+"\u3000/\u300004",Array.from(tt("eras").children).forEach((t,n)=>{t.classList.toggle("active",xt===n),t.setAttribute("aria-pressed",String(xt===n))}),tt("steps").innerHTML=e.steps.map(([t],n)=>'<button class="step"><strong>'+If(n+1)+"</strong>"+t+"</button>").join(""),Array.from(tt("steps").children).forEach((t,n)=>t.onclick=()=>{Eo(),Zi(n)}),tt("layers").innerHTML='<option value="-1">\u5168\u90E8\u96F6\u4EF6</option>'+e.layers.map((t,n)=>'<option value="'+n+'">'+t+"</option>").join("")}function wr(i){let e=(i+4)%4,t=xt,n=at.e>.015||at.part>=0||Wi?.to===1;if(_n(),Zn=!1,Ki=void 0,e===t||!n){pl(e),Zi(0,!0);return}let s=at.part>=0?1:at.e;Ut={from:t,to:e,manual:!0,t:0,initial:s,prior:at.u,pre:.22+.55*(1-s)},ri=!0,qi(-1),Tn.prepare(e),Pf(),To=performance.now()}tt("eras").innerHTML=Dn.map((i,e)=>'<button class="era" aria-label="'+i.date+" "+i.title+'"><img alt="" src="'+Nn[e]+'"><span><small>'+i.date+"</small><b>"+["Atari CX40","NES","Nintendo 64","DualSense"][e]+"</b></span></button>").join("");Array.from(tt("eras").children).forEach((i,e)=>i.onclick=()=>wr(e));tt("auto").onclick=Du;tt("motion").onclick=()=>{Eo(),Zn=!Zn,Fn()};tt("layers").onchange=()=>{let i=+tt("layers").value;_n(),qi(i),i<0&&Zi(at.e>.5?1:0,!0)};tt("spread").oninput=()=>{_n(),at.e=+tt("spread").value/100,qn=at.e>.005?1:0,at.part>=0&&qi(-1),Fn()};tt("input").oninput=()=>{_n(),Zn=!1,Ki=void 0,at.u=+tt("input").value/100,Fn()};function Io(){Eo(),Zi(at.e>.5?1:0,!0)}tt("return").onclick=Io;function Bf(){_n();let i=at.part;qi(i)}tt("home").onclick=Bf;function wo(i){_n(),wi=Kn(wi*i,.5,4.7)}tt("more").onclick=()=>wo(1.22);tt("less").onclick=()=>wo(1/1.22);function ll(){Co=!Co,document.body.classList.toggle("max",Co),tt("full").setAttribute("aria-label",Co?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u67E5\u770B"),dl()}tt("full").onclick=ll;tt("help").onclick=()=>{Eo(),tt("guide").showModal()};tt("dismiss").onclick=()=>tt("guide").close();function Cu(){let[i,e]=Array.from(Ei.values());return Math.hypot(i.x-e.x,i.y-e.y)}ln.onpointerdown=i=>{i.button>0||(_n(),ln.setPointerCapture(i.pointerId),Ei.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ei.size===1?ii={x:i.clientX,y:i.clientY,spin:gi,tilt:mi,moved:!1}:Ei.size===2&&(Sr={d:Math.max(1,Cu()),z:wi},ii=null))};ln.onpointermove=i=>{if(Ei.has(i.pointerId)){if(Ei.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ei.size===2&&Sr)wi=Kn(Sr.z*Cu()/Sr.d,.5,4.7);else if(ii){let e=i.clientX-ii.x,t=i.clientY-ii.y;Math.hypot(e,t)>4&&(ii.moved=!0),gi=ii.spin-e*.009;let n=ml()[1];mi=Kn(ii.tilt+t*.009,-1.568-n,1.568-n)}si=!0}};ln.onpointerup=i=>{if(ii&&!ii.moved&&Ei.size===1){let e=ln.getBoundingClientRect(),t=Tn.pick(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height);at.part>=0?Io():t>=0&&qi(t)}Ei.delete(i.pointerId),ii=null,Sr=null};ln.onpointercancel=i=>{Ei.delete(i.pointerId),Sr=null,ii=null};ln.addEventListener("wheel",i=>{i.preventDefault(),wo(Math.exp(-Kn(i.deltaY,-140,140)*.00165))},{passive:!1});function Zg(){qn===3?wr(xt+1):Zi(qn+1)}addEventListener("keydown",i=>{let e=i.key.toLowerCase();if(!tt("guide").open){if(e==="escape"){Co?ll():at.part>=0?Io():Bf();return}i.target.matches("select,input")||(e==="r"&&Bf(),e==="f"&&ll(),e===" "&&!i.target.matches("button")&&(i.preventDefault(),Ut?Du():Zg()),(e==="+"||e==="=")&&wo(1.2),e==="-"&&wo(.83),e.startsWith("arrow")&&(i.preventDefault(),xt===0&&i.target===ln?(_n(),Zn=!1,Ki=["arrowup","arrowdown"].includes(e)?Math.PI/2:0,at.u=["arrowup","arrowleft"].includes(e)?0:1,Fn()):(e==="arrowleft"||e==="arrowright")&&wr(xt+(e==="arrowleft"?-1:1))))}});addEventListener("keyup",i=>{Ki!==void 0&&i.key.startsWith("Arrow")&&(at.u=.5,Ki=void 0,si=!0)});var Ar="R2",Tu=Array.from(tt("detail").children);function wu(){return xt===3&&(at.part===5||at.part===6)}function Jg(){tt("detail").hidden=!wu(),Tu.forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.unit===Ar)))}Tu.forEach(i=>i.onclick=()=>{_n(),Ar=i.dataset.unit,qi(at.part)});function Eu(){at.unit=wu()?Ar:"";let i=ml();i[0]+=gi,i[1]=Kn(i[1]+mi,-1.568,1.568);let e=i[0],t=i[1],n=1;if(i[2]/=wi,xt===3&&at.part<0&&at.e<.05&&t<0){let s=cn(-t,.14,1.28);i[2]*=1+.105*s,i[4]=Cr(i[4],-9,s),i[5]=Cr(i[5],0,s)}if(xt===1&&(i[2]*=1+.35*Math.abs(Math.sin(gi))),xt===0&&at.e<.4&&(i[4]-=Math.min(1,Math.abs(mi))*23),at.solid=Tr&&at.e<.02&&at.part<0,at.shadows=!1,at.view=i,at.scale=1/wi,at.axis=Ki,at.driveTime=ms,at.framed=at.part<0,$t)for(let[s,r]of[[$t.from,-1],[$t.to,1]])Tn.render(ms,{...at,i:s,e:1,u:s===$t.from?$t.a:$t.b,view:Fu(s),solid:!1,scanX:$t.edge,side:r});else Tn.render(ms,at);nx(),ex(),vu(xt,at.u,ms,Ki,Ut&&!Ut.manual?ds:null),ln.dataset.zoom=wi.toFixed(3),ln.dataset.rotation=(gi+mi).toFixed(3);for(let[s,r,o]of[["spread","eout",at.e],["input","uout",at.u]]){let a=Math.round(o*100);tt(s).value=a,tt(s).style.setProperty("--fill",a+"%"),tt(r).textContent=a+"%"}tt("viewname").textContent=at.part>=0?Dn[xt].layers[at.part]:at.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",si=!1}function Iu(i){let e=Kn((i-(To||i))*.001,0,.06);if(To=i,ri&&Ut&&(Ut.t+=e,Pf(),si=!0),Wi){let t=Kn((i-Wi.start)/990,0,1);at.e=Cr(Wi.from,Wi.to,ul(t)),si=!0,t===1&&(Wi=null)}(Zn||ri&&Ut?.manual)&&(ms+=e),xs&&(gi+=e*.65,si=!0),Zn&&(at.u=.5+.5*Math.sin(ms*3.1),si=!0),si&&Eu(),requestAnimationFrame(Iu)}var Ef=(i,e)=>tt(i).setAttribute("aria-pressed",String(e)),jg=[[-.54,.49,178,0,28,0],[-.34,.75,110,0,-10,-10],[-.19,.82,165,0,-11,0],[.245,.725,151,-1,-18,-2]];function ml(){let i=Tn.defaultView(xt,at.e),e=jg[xt];if(at.part<0){let t=e.slice(),n=Fu(xt);t[2]*=Math.max(1,[1,1.57,1.35,1.285][xt]/Tn.cam.aspect),Rf.clientWidth<760&&(t[2]*=[1.01,1.07,1,1.08][xt]),i=n.map((s,r)=>Cr(t[r],s,ul(at.e))),Ut&&!Ut.manual&&(i[0]+=.047*Math.sin(Ut.t*1.5)*(1-at.e),i[2]*=1+.09*(1-at.e))}return i}function Ru(){let i=at.part>=0||qn>0?2:Tr?0:1;["product","clear","open"].forEach((e,t)=>Ef(e,t===i)),tt("count").textContent=If(qn+1)+" / 04",Ef("pins",Mr||gs),Ef("rotate",xs),Ef("mesh",at.wire),tt("ground").style.opacity=at.part>=0?".16":i===2?".45":"1",tt("zoomHint").textContent=innerWidth>840?"\u6EDA\u8F6E\u7F29\u653E":"\u53CC\u6307\u7F29\u653E"}var Bu=[[6,4,2],[5,6,2],[2,3,4],[6,5,2]],Pu=Array.from({length:3},(i,e)=>{let t=document.createElement("button");return t.className="pin",t.hidden=!0,t.onclick=()=>{_n(),Zn=!1,qi(Bu[xt][e])},tt("tags").appendChild(t),t}),$g=new $n,Ao=new k,Qg=Pu.map(()=>{let i=document.createElementNS("http://www.w3.org/2000/svg","g");return i.innerHTML='<polyline/><circle r="3"/>',tt("leaders").append(i),i});function ex(){let i=ln.clientWidth,e=ln.clientHeight,t=i<650,n=at.e>.52,r=t?xt===3&&n?[[.42,.07],[.63,.8],[.28,.876]]:[[.185,.092],[.68,.092],[.675,.855]]:n?[[[.14,.39],[.32,.108],[.77,.81]],[[.16,.25],[.83,.73],[.66,.85]],[[.12,.22],[.8,.8],[.65,.1]],[[.407,.069],[.648,.738],[.648,.865]]][xt]:[[.155,.17],[.805,.195],[.164,.84]];for(let o=0;o<3;o++){let a=Pu[o],f=Qg[o];if(a.hidden=!(Mr||gs)||at.part>=0||!!$t,f.style.display=a.hidden?"none":"",a.hidden)continue;let c=Bu[xt][o],l=Tn.models[xt].layers[c],h=l;if(xt===3){let S=["R2 adaptive trigger","R2 gear train","linear resonant actuator"];o<2?h=l.getObjectByName(S[o])||l:h=l.children.find(M=>M.position.x>0&&M.name.includes(S[o]))||l}$g.setFromObject(h).getCenter(Ao),xt===3&&o===1&&(Ao.x-=3),Ao.project(Tn.cam),a.textContent=Dn[xt].layers[c];let d=Kn(r[o][0]*i,50,i-84),u=Kn(r[o][1]*e,15,e-38);a.style.left=d+"px",a.style.top=u+"px";let g=Kn((1+Ao.x)*i/2+ln.offsetLeft,4,i-5),x=Kn((1-Ao.y)*e/2,4,e-5),m=g>d?1:-1,p=Math.abs(g-d)>100?d+m*60:d;if(xt===3&&n&&o===1){let S=g-.079*i;f.firstChild.setAttribute("points",d+","+u+" "+(S+.028*i)+","+(x+.27*e)+" "+S+","+(x+.115*e)+" "+g+","+x)}else f.firstChild.setAttribute("points",d+","+u+" "+p+","+u+" "+g+","+x);f.lastChild.setAttribute("cx",g),f.lastChild.setAttribute("cy",x)}}tt("product").onclick=()=>{_n(),Zi(0)};tt("clear").onclick=()=>{_n(),Zi(0,!0),Tr=!1,Fn()};tt("open").onclick=()=>{_n(),Zi(1)};tt("pins").onclick=()=>{at.part>=0&&Io(),gs?(gs=!1,gl=!0,Mr=!1):Mr=!Mr,Fn()};tt("rotate").onclick=()=>{let i=!xs;_n(),xs=i,Fn()};tt("mesh").onclick=()=>{at.wire=!at.wire,Tn.mesh(at.wire),Fn()};tt("angle").onchange=()=>{let i=+tt("angle").value;_n(),wi=1;let e=ml(),t=[[e[0],e[1]],[0,1.55],[1.52,.19],[.01,-1.26]][i];gi=t[0]-e[0],mi=t[1]-e[1],si=!0};tt("next").onclick=()=>wr(xt+1);tt("prev").onclick=()=>wr(xt-1);ln.addEventListener("dblclick",()=>{at.part>=0&&Io(),Bf()});window.addEventListener("keydown",i=>{if(i.repeat||i.ctrlKey||i.metaKey||i.altKey||tt("guide").open||i.target.matches("input,select"))return;let e=i.key.toLowerCase();e==="e"&&tt(at.e>.4?"product":"open").click(),e==="t"&&tt("auto").click(),/^[1-9]$/.test(e)&&+e<=Dn[xt].layers.length&&(_n(),qi(at.part===+e-1?-1:+e-1))});window.addEventListener("resize",Ru);var gs=!1,gl=!1;tt("seek").oninput=()=>{Ut&&(ri=!1,Ut.t=+tt("seek").value,Pf(),Fn())};var cl=[5.81,12.38,18.95],Mu=i=>i===3?0:.5;var tx=[2.14,9.17,15.59,22.39],hl=27.4;function Du(){if(Ut){ri=!ri,To=performance.now(),Fn();return}_n(),xs=Zn=Mr=gl=!1,Ki=void 0,pl(0),Zi(0,!0),Ut={t:0,manual:!1},ms=0,ri=!0,Pf(),To=performance.now(),Fn()}function Pf(){let{t:i,manual:e,from:t,to:n,initial:s,pre:r}=Ut,o=!!$t,a=!1,f=e?1.94:1.35,c=e?t:cl.findIndex(M=>i<M+f/2),l=e?t:c<0?3:c,h=e?n:l+1,d=e?r:c<0?1/0:cl[c]-f/2,u=(i-d)/f,g,x,m,p;if($t=null,gs=!1,u>=0&&u<1){let M=(u-.5)*2,C=.5-.38*M-.23*M**3;g=u<.5?l:h,x=1,p=1,$t={from:l,to:h,p:u,edge:C,a:e?Ut.prior:ds(l,i),b:e?Mu(h):ds(h,i)},m=g===l?$t.a:$t.b}else if(e){let M=u<0,C=i-r-f;g=M?t:n,x=M?Cr(s,1,cn(i,0,r)):1-cn(C,.28,1.33),m=M?Ut.prior:Mu(n),p=x>.005?1:0,C>=1.33&&(a=!0,Zn=!0)}else{g=l;let M=g?i-cl[g-1]-f/2:2,C=i-tx[g];x=1-cn(M,.15,1.08)+cn(C,0,.97)*(g===3?1-cn(i,25.15,26.28):1),m=ds(g,i),p=x<.01?0:C<.95?1:C<1.92?2:3,gs=!gl&&x>.97&&C>1&&i<d-.05,i>=hl&&(a=!0,x=0,m=0,p=0)}g!==xt&&pl(g);let S=qn!==p||o!==!!$t;at.e=Kn(x,0,1),at.u=Kn(m,0,1),qn=p,Tr=e||x===0&&i>26.3,a?(ri=!1,Ut=null,$t=null,Tr=!0,gs=!1,qn=0,Fn()):(S||!i)&&Fn(),Ut&&tt("steps").style.setProperty("--progress",Math.round(100*(e?i/(r+f+1.33):i/hl))+"%"),Ut&&!e&&(ms=i),ln.dataset.timeline=Ut?String(i.toFixed(3)):""}function nx(){let i=tt("sweep"),e=tt("generation"),t=$t?.p;if(tt("seekBar").hidden=!Ut,tt("series").classList.toggle("inTour",!!Ut),Ut){let s=Ut.manual?Ut.pre+1.94+1.33:hl;tt("seek").max=(s-.01).toFixed(2),tt("seek").value=Ut.t.toFixed(2),tt("elapsed").value=Ut.t.toFixed(2)+" s",tt("seek").style.setProperty("--fill",100*Ut.t/s+"%")}else ln.dataset.timeline="";let n=!!$t;if(ln.dataset.scan=n?t.toFixed(4):"",tt("stage").classList.toggle("expanded",at.e>.18&&at.part<0),tt("stage").classList.toggle("crossing",n),e.hidden=i.hidden=!n,$t){let s=Dn[$t.from].date,r=Dn[$t.to].date;i.style.left=ln.offsetLeft+ln.clientWidth*$t.edge+"px",i.style.transform="translateX(-50%) skewX("+Math.atan(.155*Tn.cam.aspect)+"rad)",e.textContent=s+"  \u2192  "+r+"    "+(ri?"\u6362\u4EE3\u4E2D":"\u5DF2\u6682\u505C"),tt("watermark").textContent=Math.round(Cr(s,r,ul(t)))}else tt("watermark").textContent!==String(Dn[xt].date)&&(tt("watermark").textContent=Dn[xt].date)}function Fu(i){let e=[[-.53,.51,278,16,20,-2],[-.3,.59,178,16,4,-8],[.15,.91,203,2,3,-6],[.14,1.237,207,14,-7,5]][i].slice(),t=Tn.cam.aspect,n=[1.44,1.67,1.71,1.92][i];return e[2]*=Math.max(1,n/t),e}wr(3);Eu();tt("loading").hidden=!0;requestAnimationFrame(Iu);var Su=[0,1,2];function Au(){let i=Su.shift();Tn.models[i]||Tn.prepare(i),Su.length&&Lu()}function Lu(){window.requestIdleCallback?window.requestIdleCallback(Au,{timeout:1700}):requestAnimationFrame(()=>setTimeout(Au,120))}requestAnimationFrame(()=>requestAnimationFrame(Lu));})();

/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */