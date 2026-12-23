/*! meshoptimizer 1.1 | MIT License | Copyright (C) 2016-2026, by Arseny Kapoulkine (arseny.kapoulkine@gmail.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE. */
var Im=0,Nd=1,Cm=2;var rc=1,Pm=2,kr=3,Zi=0,Dn=1,cn=2,Ts=0,Hr=1,Pa=2,Ld=3,Dd=4,Nm=5;var Na=100,Lm=101,Dm=102,Um=103,Fm=104,Om=200,Bm=201,km=202,Hm=203,Ud=204,Fd=205,zm=206,Vm=207,Gm=208,Wm=209,Xm=210,jm=211,qm=212,Ym=213,Km=214,Cl=0,Pl=1,Nl=2,xr=3,Ll=4,Dl=5,Ul=6,Fl=7,ah=0,Jm=1,Zm=2,$i=0,oc=1,cc=2,lc=3,hc=4,La=5,uc=6,Da=7,gd="attached",$m="detached",Od=300,Ua=301,zr=302,rh=303,oh=304,Gs=1e3,yi=1001,yr=1002,on=1003,ch=1004;var Fa=1005;var xn=1006,Vr=1007;var Ei=1008;var ai=1009,Bd=1010,kd=1011,Gr=1012,lh=1013,Fi=1014,Kn=1015,mn=1016,hh=1017,uh=1018,Oa=1020,Hd=35902,zd=35899,Vd=1021,Gd=1022,ri=1023,gs=1026,ws=1027,dh=1028,fh=1029,Qs=1030,ph=1031;var mh=1033,dc=33776,fc=33777,pc=33778,mc=33779,gh=35840,bh=35841,xh=35842,yh=35843,_h=36196,Mh=37492,vh=37496,Sh=37488,Eh=37489,gc=37490,Th=37491,wh=37808,Ah=37809,Rh=37810,Ih=37811,Ch=37812,Ph=37813,Nh=37814,Lh=37815,Dh=37816,Uh=37817,Fh=37818,Oh=37819,Bh=37820,kh=37821,Hh=36492,zh=36494,Vh=36495,Gh=36283,Wh=36284,bc=36285,Xh=36286;var Ma=2300,va=2301,Rl=2302,bd=2303,xd=2400,yd=2401,_d=2402,Qm=2500;var Wd=0,xc=1,Wr=2,e0=3200;var yc=0,t0=1,As="",nn="srgb",Yn="srgb-linear",wo="linear",Ht="srgb";var Il=7680;var n0=519,i0=512,s0=513,a0=514,Xd=515,r0=516,o0=517,jd=518,qd=519,Yd=35044;var Kd="300 es",_i=2e3,_r=2001;function hb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ub(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=Mr("canvas");return i.style.display="block",i}var Lp={},vr=null;function Ao(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function l0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=l0(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=l0(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _a(...i){let e=i.join(" ");e in Lp||(Lp[e]=!0,rt(...i))}function h0(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var u0={[Cl]:Cl,[Nl]:Ul,[Ll]:Ll,[xr]:Dl,[Pl]:Pl,[Ul]:Nl,[Fl]:Fl,[Dl]:xr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,vo=Math.PI/180,Sa=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Jd(i,e){return(i%e+e)%e}function db(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fb(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function pb(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function mb(i,e=1){return e-Math.abs(Jd(i,e*2)-e)}function gb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yb(i,e){return i+Math.random()*(e-i)}function _b(i){return i*(.5-Math.random())}function Mb(i){i!==void 0&&(Dp=i);let e=Dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vb(i){return i*vo}function Sb(i){return i*Sa}function Eb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wb(i,e,t,n,s){let a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),d=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qd(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xr={DEG2RAD:vo,RAD2DEG:Sa,generateUUID:Oi,clamp:Nt,euclideanModulo:Jd,mapLinear:db,inverseLerp:fb,lerp:So,damp:pb,pingpong:mb,smoothstep:gb,smootherstep:bb,randInt:xb,randFloat:yb,randFloatSpread:_b,seededRandom:Mb,degToRad:vb,radToDeg:Sb,isPowerOfTwo:Eb,ceilPowerOfTwo:Tb,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:wb,normalize:Qd,denormalize:$d},rf=class rf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rf.prototype.isVector2=!0;var me=rf,Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),d=c(n/2),f=c(s/2),p=c(a/2);switch(r){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},of=class of{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),h=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};of.prototype.isVector3=!0;var R=of,Vu=new R,Up=new Bt,cf=class cf{constructor(e,t,n,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],b=s[4],_=s[7],S=s[2],v=s[5],M=s[8];return a[0]=r*x+o*y+c*S,a[3]=r*g+o*b+c*v,a[6]=r*m+o*_+c*M,a[1]=l*x+h*y+u*S,a[4]=l*g+h*b+u*v,a[7]=l*m+h*_+u*M,a[2]=d*x+f*y+p*S,a[5]=d*g+f*b+p*v,a[8]=d*m+f*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*r-o*l,d=o*c-h*a,f=l*a-r*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*r)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return _a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return _a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return _a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cf.prototype.isMatrix3=!0;var vt=cf,Gu=new vt,Fp=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ab(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ht&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ht&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Ct=Ab();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qa,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qa===void 0&&(Qa=Mr("canvas")),Qa.width=e.width,Qa.height=e.height;let s=Qa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ms(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rb=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Wu(s[r].image)):a.push(Wu(s[r]))}else a=Wu(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Ib=0,Xu=new R,yn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,a=xn,r=Ei,o=ri,c=ai,l=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Oi(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Od;yn.DEFAULT_ANISOTROPY=1;var lf=class lf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(f+1)/2,S=(m+1)/2,v=(h+d)/4,M=(u+x)/4,E=(p+g)/4;return b>_&&b>S?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=v/n,a=M/n):_>S?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=v/s,a=E/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=M/a,s=E/a),this.set(n,s,a,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lf.prototype.isVector4=!0;var jt=lf,Bl=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new yn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sh=class sh{constructor(e,t,n,s,a,r,o,c,l,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,h,u,d,f,p,x,g)}set(e,t,n,s,a,r,o,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),a=1/er.setFromMatrixColumn(e,1).length(),r=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,f=r*u,p=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d-x*o,t[4]=-r*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=x-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,f=r*u,p=o*h,x=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,f=r*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=r*c,f=r*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,Pb)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Os.crossVectors(n,hi),Os.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Os.crossVectors(n,hi)),Os.normalize(),$c.crossVectors(hi,Os),s[0]=Os.x,s[4]=$c.x,s[8]=hi.x,s[1]=Os.y,s[5]=$c.y,s[9]=hi.y,s[2]=Os.z,s[6]=$c.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],b=n[7],_=n[11],S=n[15],v=s[0],M=s[4],E=s[8],I=s[12],C=s[1],T=s[5],N=s[9],O=s[13],L=s[2],D=s[6],H=s[10],P=s[14],X=s[3],B=s[7],z=s[11],q=s[15];return a[0]=r*v+o*C+c*L+l*X,a[4]=r*M+o*T+c*D+l*B,a[8]=r*E+o*N+c*H+l*z,a[12]=r*I+o*O+c*P+l*q,a[1]=h*v+u*C+d*L+f*X,a[5]=h*M+u*T+d*D+f*B,a[9]=h*E+u*N+d*H+f*z,a[13]=h*I+u*O+d*P+f*q,a[2]=p*v+x*C+g*L+m*X,a[6]=p*M+x*T+g*D+m*B,a[10]=p*E+x*N+g*H+m*z,a[14]=p*I+x*O+g*P+m*q,a[3]=y*v+b*C+_*L+S*X,a[7]=y*M+b*T+_*D+S*B,a[11]=y*E+b*N+_*H+S*z,a[15]=y*I+b*O+_*P+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=c*f-l*d,b=o*f-l*u,_=o*d-c*u,S=r*f-l*h,v=r*d-c*h,M=r*u-o*h;return t*(x*y-g*b+m*_)-n*(p*y-g*S+m*v)+s*(p*b-x*S+m*M)-a*(p*_-x*v+g*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(a*h-o*c)+s*(a*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*o-n*r,b=t*c-s*r,_=t*l-a*r,S=n*c-s*o,v=n*l-a*o,M=s*l-a*c,E=h*x-u*p,I=h*g-d*p,C=h*m-f*p,T=u*g-d*x,N=u*m-f*x,O=d*m-f*g,L=y*O-b*N+_*T+S*C-v*I+M*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(o*O-c*N+l*T)*D,e[1]=(s*N-n*O-a*T)*D,e[2]=(x*M-g*v+m*S)*D,e[3]=(d*v-u*M-f*S)*D,e[4]=(c*C-r*O-l*I)*D,e[5]=(t*O-s*C+a*I)*D,e[6]=(g*_-p*M-m*b)*D,e[7]=(h*M-d*_+f*b)*D,e[8]=(r*N-o*C+l*E)*D,e[9]=(n*C-t*N-a*E)*D,e[10]=(p*v-x*_+m*y)*D,e[11]=(u*_-h*v-f*y)*D,e[12]=(o*I-r*T-c*E)*D,e[13]=(t*T-n*I+s*E)*D,e[14]=(x*b-p*S-g*y)*D,e[15]=(h*S-u*b+d*y)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,u=o+o,d=a*l,f=a*h,p=a*u,x=r*h,g=r*u,m=o*u,y=c*l,b=c*h,_=c*u,S=n.x,v=n.y,M=n.z;return s[0]=(1-(x+m))*S,s[1]=(f+_)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(p+b)*M,s[9]=(g-y)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),c=er.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Pi.copy(this);let l=1/r,h=1/o,u=1/c;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,s,a,r,o=_i,c=!1){let l=this.elements,h=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(c)p=a/(r-a),x=r*a/(r-a);else if(o===_i)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===_r)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=_i,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(c)p=1/(r-a),x=r/(r-a);else if(o===_i)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===_r)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};sh.prototype.isMatrix4=!0;var Be=sh,er=new R,Pi=new Be,Cb=new R(0,0,0),Pb=new R(1,1,1),Os=new R,$c=new R,hi=new R,Bp=new Be,kp=new Bt,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nb=0,Hp=new R,tr=new Bt,os=new Be,Qc=new R,co=new R,Lb=new R,Db=new Bt,zp=new R(1,0,0),Vp=new R(0,1,0),Gp=new R(0,0,1),Wp={type:"added"},Ub={type:"removed"},nr={type:"childadded",child:null},ju={type:"childremoved",child:null},Zt=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Mi,n=new Bt,s=new R(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new vt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(zp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qc.copy(e):Qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(co,Qc,this.up):os.lookAt(Qc,co,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(os),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wp),nr.child=e,this.dispatchEvent(nr),nr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ub),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wp),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,Lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Db,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new R(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var st=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fb={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},el={h:0,s:0,l:0};function qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=Jd(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=qu(r,a,e+1/3),this.g=qu(r,a,e),this.b=qu(r,a,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(a){a!==void 0&&parseFloat(a)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=d0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Ct.workingToColorSpace(Hn.copy(this),e),Math.round(Nt(Hn.r*255,0,255))*65536+Math.round(Nt(Hn.g*255,0,255))*256+Math.round(Nt(Hn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,a=Hn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=nn){Ct.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(el);let n=So(Bs.h,el.h,t),s=So(Bs.s,el.s,t),a=So(Bs.l,el.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new qe;qe.NAMES=d0;var Ws=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new R,cs=new R,Yu=new R,ls=new R,ir=new R,sr=new R,Xp=new R,Ku=new R,Ju=new R,Zu=new R,$u=new jt,Qu=new jt,ed=new jt,fs=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Ni.subVectors(s,t),cs.subVectors(n,t),Yu.subVectors(e,t);let r=Ni.dot(Ni),o=Ni.dot(cs),c=Ni.dot(Yu),l=cs.dot(cs),h=cs.dot(Yu),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(r*h-o*c)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ls.x),c.addScaledVector(r,ls.y),c.addScaledVector(o,ls.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return $u.setScalar(0),Qu.setScalar(0),ed.setScalar(0),$u.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector($u,a.x),r.addScaledVector(Qu,a.y),r.addScaledVector(ed,a.z),r}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),cs.subVectors(e,t),Ni.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ni.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;ir.subVectors(s,n),sr.subVectors(a,n),Ku.subVectors(e,n);let c=ir.dot(Ku),l=sr.dot(Ku);if(c<=0&&l<=0)return t.copy(n);Ju.subVectors(e,s);let h=ir.dot(Ju),u=sr.dot(Ju);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(ir,r);Zu.subVectors(e,a);let f=ir.dot(Zu),p=sr.dot(Zu);if(p>=0&&f<=p)return t.copy(a);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(sr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Xp.subVectors(a,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Xp,o);let m=1/(g+x+d);return r=x*m,o=d*m,t.copy(n).addScaledVector(ir,r).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Li):Li.fromBufferAttribute(a,r),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),nl.subVectors(this.max,lo),ar.subVectors(e.a,lo),rr.subVectors(e.b,lo),or.subVectors(e.c,lo),ks.subVectors(rr,ar),Hs.subVectors(or,rr),ga.subVectors(ar,or);let t=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-ga.z,ga.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,ga.z,0,-ga.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-ga.y,ga.x,0];return!td(t,ar,rr,or,nl)||(t=[1,0,0,0,1,0,0,0,1],!td(t,ar,rr,or,nl))?!1:(il.crossVectors(ks,Hs),t=[il.x,il.y,il.z],td(t,ar,rr,or,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new R,new R,new R,new R,new R,new R,new R,new R],Li=new R,tl=new pn,ar=new R,rr=new R,or=new R,ks=new R,Hs=new R,ga=new R,lo=new R,nl=new R,il=new R,ba=new R;function td(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ba.fromArray(i,a);let o=s.x*Math.abs(ba.x)+s.y*Math.abs(ba.y)+s.z*Math.abs(ba.z),c=e.dot(ba),l=t.dot(ba),h=n.dot(ba);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fn=new R,sl=new me,Ob=0,Yt=class extends qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ob++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var Io=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bb=new pn,ho=new R,nd=new R,ni=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bb.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(nd)),this.expandByPoint(ho.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kb=0,xi=new Be,id=new Zt,cr=new R,ui=new pn,uo=new pn,Rn=new R,It=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hb(e)?Co:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new vt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];ui.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(ui.min,uo.min),ui.expandByPoint(Rn),Rn.addVectors(ui.max,uo.max),ui.expandByPoint(Rn)):(ui.expandByPoint(uo.min),ui.expandByPoint(uo.max))}ui.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Rn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rn.fromBufferAttribute(o,l),c&&(cr.fromBufferAttribute(e,l),Rn.add(cr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new R,c[I]=new R;let h=new R,u=new R,d=new R,f=new me,p=new me,x=new me,g=new R,m=new R;function y(I,C,T){l[I]=l[C]=l[T]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),f.fromBufferAttribute(a,I),p.fromBufferAttribute(a,C),x.fromBufferAttribute(a,T),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[I].add(g),o[C].add(g),o[T].add(g),c[I].add(m),c[C].add(m),c[T].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,C=b.length;I<C;++I){let T=b[I],N=T.start,O=T.count;for(let L=N,D=N+O;L<D;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new R,S=new R,v=new R,M=new R;function E(I){v.fromBufferAttribute(s,I),M.copy(v);let C=o[I];_.copy(C),_.sub(v.multiplyScalar(v.dot(C))).normalize(),S.crossVectors(M,C);let N=S.dot(c[I])<0?-1:1;r.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,C=n.count;I<C;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,a=new R,r=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Yt(d,h,u)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yd,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new R,Xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},sd=new R,Hb=new R,zb=new vt,Di=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sd.subVectors(n,t).cross(Hb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sd),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zb.getNormalMatrix(e),s=this.coplanarPoint(sd).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vb=0,In=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Hr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ud,this.blendDst=Fd,this.blendEquation=Na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wr=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,fo=new R,hr=new R,ur=new R,dr=new me,po=new me,f0=new Be,al=new R,mo=new R,rl=new R,qp=new me,ad=new me,Yp=new me,Po=class extends Zt{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Xs(n,3,0,!1)),lr.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),f0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;ol(al.set(-.5,-.5,0),ur,r,hr,s,a),ol(mo.set(.5,-.5,0),ur,r,hr,s,a),ol(rl.set(.5,.5,0),ur,r,hr,s,a),qp.set(0,0),ad.set(1,0),Yp.set(1,1);let o=e.ray.intersectTriangle(al,mo,rl,!1,fo);if(o===null&&(ol(mo.set(-.5,.5,0),ur,r,hr,s,a),ad.set(0,1),o=e.ray.intersectTriangle(al,rl,mo,!1,fo),o===null))return;let c=e.ray.origin.distanceTo(fo);c<e.near||c>e.far||t.push({distance:c,point:fo.clone(),uv:fs.getInterpolation(fo,al,mo,rl,qp,ad,Yp,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ol(i,e,t,n,s,a){dr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(po.x=a*dr.x-s*dr.y,po.y=s*dr.x+a*dr.y):po.copy(dr),i.copy(e),i.x+=po.x,i.y+=po.y,i.applyMatrix4(f0)}var us=new R,rd=new R,cl=new R,ll=new R,js=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rd.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(rd);let a=e.distanceTo(t)*.5,r=-this.direction.dot(cl),o=ll.dot(this.direction),c=-ll.dot(cl),l=ll.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*c-o,d=r*o-c,p=a*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rd).addScaledVector(cl,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,g=t.z-r.z,m=n.x-r.x,y=n.y-r.y,b=n.z-r.z,_=Math.abs(c),S=Math.abs(l),v=Math.abs(h),M,E,I,C,T,N,O,L,D,H,P,X;if(_>=S&&_>=v?(I=c,N=u,D=p,X=m,c>=0?(M=l,E=h,C=d,T=f,O=x,L=g,H=y,P=b):(M=h,E=l,C=f,T=d,O=g,L=x,H=b,P=y)):S>=v?(I=l,N=d,D=x,X=y,l>=0?(M=h,E=c,C=f,T=u,O=g,L=p,H=b,P=m):(M=c,E=h,C=u,T=f,O=p,L=g,H=m,P=b)):(I=h,N=f,D=g,X=b,h>=0?(M=c,E=l,C=u,T=d,O=p,L=x,H=m,P=y):(M=l,E=c,C=d,T=u,O=x,L=p,H=y,P=m)),I===0)return null;let B=M/I,z=E/I,q=1/I,Q=C-B*N,ce=T-z*N,W=O-B*D,re=L-z*D,xe=H-B*X,Le=P-z*X,fe=xe*re-Le*W,Fe=Q*Le-ce*xe,St=W*ce-re*Q;if(s){if(fe<0||Fe<0||St<0)return null}else if((fe<0||Fe<0||St<0)&&(fe>0||Fe>0||St>0))return null;let je=fe+Fe+St;if(je===0)return null;let dt=q*(fe*N+Fe*D+St*X);return(je>0?dt<0:dt>0)?null:this.at(dt/je,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kp=new Be,xa=new js,hl=new ni,Jp=new R,ul=new R,dl=new R,fl=new R,od=new R,pl=new R,Zp=new R,ml=new R,zt=class extends Zt{constructor(e=new It,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){pl.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(od.fromBufferAttribute(u,e),r?pl.addScaledVector(od,h):pl.addScaledVector(od.sub(t),h))}t.add(pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(a),xa.copy(e.ray).recast(e.near),!(hl.containsPoint(xa.origin)===!1&&(xa.intersectSphere(hl,Jp)===null||xa.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Kp.copy(a).invert(),xa.copy(e.ray).applyMatrix4(Kp),!(n.boundingBox!==null&&xa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xa)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let v=o.getX(_),M=o.getX(_+1),E=o.getX(_+2);s=gl(this,m,e,n,l,h,u,v,M,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=gl(this,r,e,n,l,h,u,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let v=_,M=_+1,E=_+2;s=gl(this,m,e,n,l,h,u,v,M,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,b=g+1,_=g+2;s=gl(this,r,e,n,l,h,u,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Gb(i,e,t,n,s,a,r,o){let c;if(e.side===Dn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===Zi,o),c===null)return null;ml.copy(o),ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ml);return l<t.near||l>t.far?null:{distance:l,point:ml.clone(),object:i}}function gl(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,ul),i.getVertexPosition(c,dl),i.getVertexPosition(l,fl);let h=Gb(i,e,t,n,ul,dl,fl,Zp);if(h){let u=new R;fs.getBarycoord(Zp,ul,dl,fl,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,c,l,u,new me)),a&&(h.uv1=fs.getInterpolatedAttribute(a,o,c,l,u,new me)),r&&(h.normal=fs.getInterpolatedAttribute(r,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};fs.getNormal(ul,dl,fl,d.normal),h.face=d,h.barycoord=u}return h}var go=new jt,$p=new jt,Qp=new jt,Wb=new jt,em=new Be,bl=new R,cd=new ni,tm=new Be,ld=new js,No=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gd,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cd.copy(this.boundingSphere),cd.applyMatrix4(s),e.ray.intersectsSphere(cd)!==!1&&(tm.copy(s).invert(),ld.copy(e.ray).applyMatrix4(tm),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new jt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$m?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$p.fromBufferAttribute(s.attributes.skinIndex,e),Qp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(go.copy(t),t.set(0,0,0,0)):(go.set(t.x,t.y,t.z,1),t.set(0,0,0)),go.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Qp.getComponent(a);if(r!==0){let o=$p.getComponent(a);em.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Wb.copy(go).applyMatrix4(em),r)}}return t.isVector4&&(t.w=go.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends yn{constructor(e=null,t=1,n=1,s,a,r,o,c,l=on,h=on,u,d){super(null,r,o,c,l,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nm=new Be,Xb=new Be,Lo=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:Xb;nm.multiplyMatrices(o,t[a]),nm.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qs(t,e,e,ri,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let a=e.bones[n],r=t[a];r===void 0&&(rt("Skeleton: No bone found with UUID:",a),r=new Ar),this.bones.push(r),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vi=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new Be,im=new Be,xl=[],sm=new pn,jb=new Be,bo=new zt,xo=new ni,bs=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),sm.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),xo.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,fr),im.multiplyMatrices(n,fr),bo.matrixWorld=im,bo.raycast(e,xl);for(let r=0,o=xl.length;r<o;r++){let c=xl[r];c.instanceId=a,c.object=this,t.push(c)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,dh,Kn));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;return a[c]=o,a.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ya=new ni,qb=new me(.5,.5),yl=new R,Ys=class{constructor(e=new Di,t=new Di,n=new Di,s=new Di,a=new Di,r=new Di){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],x=a[9],g=a[10],m=a[11],y=a[12],b=a[13],_=a[14],S=a[15];if(s[0].setComponents(l-r,f-h,m-p,S-y).normalize(),s[1].setComponents(l+r,f+h,m+p,S+y).normalize(),s[2].setComponents(l+o,f+u,m+x,S+b).normalize(),s[3].setComponents(l-o,f-u,m-x,S-b).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,m-g,S-_).normalize();else if(s[4].setComponents(l-c,f-d,m-g,S-_).normalize(),t===_i)s[5].setComponents(l+c,f+d,m+g,S+_).normalize();else if(t===_r)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ya.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ya.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ya)}intersectsSprite(e){ya.center.set(0,0,0);let t=qb.distanceTo(e.center);return ya.radius=.7071067811865476+t,ya.applyMatrix4(e.matrixWorld),this.intersectsSphere(ya)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yl.x=s.normal.x>0?e.max.x:e.min.x,yl.y=s.normal.y>0?e.max.y:e.min.y,yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},am=new Be,Hl=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];am.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(am,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Rr=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new R,Vl=new R,rm=new Be,yo=new js,_l=new ni,hd=new R,om=new R,Ta=class extends Zt{constructor(e=new It,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)zl.fromBufferAttribute(t,s-1),Vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zl.distanceTo(Vl);e.setAttribute("lineDistance",new ut(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=a,e.ray.intersectsSphere(_l)===!1)return;rm.copy(s).invert(),yo.copy(e.ray).applyMatrix4(rm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),b=Ml(this,e,yo,c,m,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Ml(this,e,yo,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=l){let m=Ml(this,e,yo,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ml(this,e,yo,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ml(i,e,t,n,s,a,r){let o=i.geometry.attributes.position;if(zl.fromBufferAttribute(o,s),Vl.fromBufferAttribute(o,a),t.distanceSqToSegment(zl,Vl,hd,om)>n)return;hd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(hd);if(!(l<e.near||l>e.far))return{distance:l,point:om.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var cm=new R,lm=new R,Do=class extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)cm.fromBufferAttribute(t,s),lm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cm.distanceTo(lm);e.setAttribute("lineDistance",new ut(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uo=class extends Ta{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hm=new Be,Md=new js,vl=new ni,Sl=new R,Fo=class extends Zt{constructor(e=new It,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=a,e.ray.intersectsSphere(vl)===!1)return;hm.copy(s).invert(),Md.copy(e.ray).applyMatrix4(hm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);Sl.fromBufferAttribute(u,g),um(Sl,g,c,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,x=f;p<x;p++)Sl.fromBufferAttribute(u,p),um(Sl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function um(i,e,t,n,s,a,r){let o=Md.distanceSqToPoint(i);if(o<t){let c=new R;Md.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Oo=class extends yn{constructor(e=[],t=Ua,n,s,a,r,o,c,l,h){super(e,t,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends yn{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xs=class extends yn{constructor(e,t,n=Fi,s,a,r,o=on,c=on,l,h=gs,u=1){if(h!==gs&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends xs{constructor(e,t=Fi,n=Ua,s,a,r=on,o=on,c,l=gs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class i extends It{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function p(x,g,m,y,b,_,S,v,M,E,I){let C=_/M,T=S/E,N=_/2,O=S/2,L=v/2,D=M+1,H=E+1,P=0,X=0,B=new R;for(let z=0;z<H;z++){let q=z*T-O;for(let Q=0;Q<D;Q++){let ce=Q*C-N;B[x]=ce*y,B[g]=q*b,B[m]=L,l.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[m]=v>0?1:-1,h.push(B.x,B.y,B.z),u.push(Q/M),u.push(1-z/E),P+=1}}for(let z=0;z<E;z++)for(let q=0;q<M;q++){let Q=d+q+D*z,ce=d+q+D*(z+1),W=d+(q+1)+D*(z+1),re=d+(q+1)+D*z;c.push(Q,ce,re),c.push(ce,W,re),X+=6}o.addGroup(f,X,I),f+=X,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cr=class i extends It{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+a,x=s+1,g=new R,m=new R;for(let y=0;y<=p;y++){let b=0,_=0,S=0,v=0;if(y<=n){let I=y/n,C=I*Math.PI/2;_=-h-e*Math.cos(C),S=e*Math.sin(C),v=-e*Math.cos(C),b=I*u}else if(y<=n+a){let I=(y-n)/a;_=-h+I*t,S=e,v=0,b=u+I*d}else{let I=(y-n-a)/n,C=I*Math.PI/2;_=h+e*Math.sin(C),S=e*Math.cos(C),v=e*Math.sin(C),b=u+d+I*u}let M=Math.max(0,Math.min(1,b/f)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let I=0;I<=s;I++){let C=I/s,T=C*Math.PI*2,N=Math.sin(T),O=Math.cos(T);m.x=-S*O,m.y=_,m.z=S*N,o.push(m.x,m.y,m.z),g.set(-S*O,v,S*N),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+E,M)}if(y>0){let I=(y-1)*x;for(let C=0;C<s;C++){let T=I+C,N=I+C+1,O=y*x+C,L=y*x+C+1;r.push(T,N,O),r.push(N,L,O)}}}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Pr=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],c=[],l=new R,h=new me;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class i extends It{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function y(){let _=new R,S=new R,v=0,M=(t-e)/n;for(let E=0;E<=a;E++){let I=[],C=E/a,T=C*(t-e)+e;for(let N=0;N<=s;N++){let O=N/s,L=O*c+o,D=Math.sin(L),H=Math.cos(L);S.x=T*D,S.y=-C*n+g,S.z=T*H,u.push(S.x,S.y,S.z),_.set(D,M,H).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-C),I.push(p++)}x.push(I)}for(let E=0;E<s;E++)for(let I=0;I<a;I++){let C=x[I][E],T=x[I+1][E],N=x[I+1][E+1],O=x[I][E+1];(e>0||I!==0)&&(h.push(C,T,O),v+=3),(t>0||I!==a-1)&&(h.push(T,N,O),v+=3)}l.addGroup(m,v,0),m+=v}function b(_){let S=p,v=new me,M=new R,E=0,I=_===!0?e:t,C=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let T=p;for(let N=0;N<=s;N++){let L=N/s*c+o,D=Math.cos(L),H=Math.sin(L);M.x=I*H,M.y=g*C,M.z=I*D,u.push(M.x,M.y,M.z),d.push(0,C,0),v.x=D*.5+.5,v.y=H*.5*C+.5,f.push(v.x,v.y),p++}for(let N=0;N<s;N++){let O=S+N,L=T+N;_===!0?h.push(L,L+1,O):h.push(L+1,L,O),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends kt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new me:new R);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],a=[],r=[],o=new R,c=new Be;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}a[0]=new R,r[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Nt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Nt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends di{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends Nr{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){let r=a*a,o=r*a;return i+e*a+t*r+n*o}}}var dm=new R,fm=new R,ud=new ef,dd=new ef,fd=new ef,ii=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(fm.subVectors(s[0],s[1]).add(s[0]),l=fm);let u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(dm.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=dm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ud.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),dd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),fd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),dd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),fd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ud.calc(c),dd.calc(c),fd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pm(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*o+a*i+t}function Yb(i,e){let t=1-i;return t*t*e}function Kb(i,e){return 2*(1-i)*i*e}function Jb(i,e){return i*i*e}function Eo(i,e,t,n){return Yb(i,e)+Kb(i,t)+Jb(i,n)}function Zb(i,e){let t=1-i;return t*t*t*e}function $b(i,e){let t=1-i;return 3*t*t*i*e}function Qb(i,e){return 3*(1-i)*i*i*e}function ex(i,e){return i*i*i*e}function To(i,e,t,n,s){return Zb(i,e)+$b(i,t)+Qb(i,n)+ex(i,s)}var zo=class extends di{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(To(e,s.x,a.x,r.x,o.x),To(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends di{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(To(e,s.x,a.x,r.x,o.x),To(e,s.y,a.y,r.y,o.y),To(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends di{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends di{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends di{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Eo(e,s.x,a.x,r.x),Eo(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends di{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Eo(e,s.x,a.x,r.x),Eo(e,s.y,a.y,r.y),Eo(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(pm(o,c.x,l.x,h.x,u.x),pm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:ii,CubicBezierCurve:zo,CubicBezierCurve3:Wl,EllipseCurve:Nr,LineCurve:Vo,LineCurve3:Xl,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Wo,SplineCurve:Xo}),ql=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ks=class extends ql{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vo(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new Go(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let o=new zo(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,a,r,o,c),this}absellipse(e,t,n,s,a,r,o,c){let l=new Nr(e,t,n,s,a,r,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Js=class extends Ks{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}};function tx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=p0(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,c,l;if(n&&(a=rx(i,e,a,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return jo(a,r,t,o,c,l,0),r}function p0(i,e,t,n,s){let a;if(s===bx(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=mm(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=mm(r/n|0,i[r],i[r+1],a);return a&&Lr(a,a.next)&&(Yo(a),a=a.next),a}function Aa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||sn(t.prev,t,t.next)===0)){if(Yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jo(i,e,t,n,s,a,r){if(!i)return;!r&&a&&ux(i,n,s,a);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(a?ix(i,n,s,a):nx(i)){e.push(c.i,i.i,l.i),Yo(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=sx(Aa(i),e),jo(i,e,t,n,s,a,2)):r===2&&ax(i,e,t,n,s,a):jo(Aa(i),e,t,n,s,a,1);break}}}function nx(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,a,r),u=Math.min(o,c,l),d=Math.max(s,a,r),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_o(s,o,a,c,r,l,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ix(i,e,t,n){let s=i.prev,a=i,r=i.next;if(sn(s,a,r)>=0)return!1;let o=s.x,c=a.x,l=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=vd(f,p,e,t,n),y=vd(x,g,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==r&&_o(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&_o(o,h,c,u,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==r&&_o(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&_o(o,h,c,u,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lr(n,s)&&g0(n,t,t.next,s)&&qo(n,s)&&qo(s,n)&&(e.push(n.i,t.i,s.i),Yo(t),Yo(t.next),t=i=s),t=t.next}while(t!==i);return Aa(t)}function ax(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&px(r,o)){let c=b0(r,o);r=Aa(r,r.next),c=Aa(c,c.next),jo(r,e,t,n,s,a,0),jo(c,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function rx(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,c=a<r-1?e[a+1]*n:i.length,l=p0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(fx(l))}s.sort(ox);for(let a=0;a<s.length;a++)t=cx(s[a],t);return t}function ox(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cx(i,e){let t=lx(i,e);if(!t)return e;let n=b0(t,i);return Aa(n,n.next),Aa(t,t.next)}function lx(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&m0(s<l?n:a,s,c,l,s<l?a:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);qo(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&hx(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function hx(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function ux(i,e,t,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,c--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function vd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function m0(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function _o(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&m0(i,e,t,n,s,a,r,o)}function px(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mx(i,e)&&(qo(i,e)&&qo(e,i)&&gx(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Lr(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function g0(i,e,t,n){let s=Tl(sn(i,e,t)),a=Tl(sn(i,e,n)),r=Tl(sn(t,n,i)),o=Tl(sn(t,n,e));return!!(s!==a&&r!==o||s===0&&El(i,t,e)||a===0&&El(i,n,e)||r===0&&El(t,i,n)||o===0&&El(t,e,n))}function El(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tl(i){return i>0?1:i<0?-1:0}function mx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&g0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qo(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function gx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function b0(i,e){let t=Sd(i.i,i.x,i.y),n=Sd(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function mm(i,e,t,n){let s=Sd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var Ed=class{static triangulate(e,t,n=2){return tx(e,t,n)}},ps=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];gm(e),bm(n,e);let r=e.length;t.forEach(gm);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,bm(n,t[c]);let o=Ed.triangulate(n,s);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function gm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ra=class i extends It{constructor(e=new Js([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];r(l)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(a,2)),this.computeVertexNormals();function r(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:xx,b,_=!1,S,v,M,E;if(m){b=m.getSpacedPoints(h),_=!0,d=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,Y),v=new R,M=new R,E=new R}d||(g=0,f=0,p=0,x=0);let I=o.extractPoints(l),C=I.shape,T=I.holes;if(!ps.isClockWise(C)){C=C.reverse();for(let Y=0,oe=T.length;Y<oe;Y++){let de=T[Y];ps.isClockWise(de)&&(T[Y]=de.reverse())}}function O(Y){let de=10000000000000001e-36,be=Y[0];for(let ge=1;ge<=Y.length;ge++){let He=ge%Y.length,Ge=Y[He],tt=Ge.x-be.x,mt=Ge.y-be.y,bt=tt*tt+mt*mt,G=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(be.x),Math.abs(be.y)),Vt=de*G*G;if(bt<=Vt){Y.splice(He,1),ge--;continue}be=Ge}}O(C),T.forEach(O);let L=T.length,D=C;for(let Y=0;Y<L;Y++){let oe=T[Y];C=C.concat(oe)}function H(Y,oe,de){return oe||gt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(oe,de)}let P=C.length;function X(Y,oe,de){let be,ge,He,Ge=Y.x-oe.x,tt=Y.y-oe.y,mt=de.x-Y.x,bt=de.y-Y.y,G=Ge*Ge+tt*tt,Vt=Ge*bt-tt*mt;if(Math.abs(Vt)>Number.EPSILON){let xt=Math.sqrt(G),wt=Math.sqrt(mt*mt+bt*bt),we=oe.x-tt/xt,Ot=oe.y+Ge/xt,Ke=de.x-bt/wt,ht=de.y+mt/wt,U=((Ke-we)*bt-(ht-Ot)*mt)/(Ge*bt-tt*mt);be=we+Ge*U-Y.x,ge=Ot+tt*U-Y.y;let w=be*be+ge*ge;if(w<=2)return new me(be,ge);He=Math.sqrt(w/2)}else{let xt=!1;Ge>Number.EPSILON?mt>Number.EPSILON&&(xt=!0):Ge<-Number.EPSILON?mt<-Number.EPSILON&&(xt=!0):Math.sign(tt)===Math.sign(bt)&&(xt=!0),xt?(be=-tt,ge=Ge,He=Math.sqrt(G)):(be=Ge,ge=tt,He=Math.sqrt(G/2))}return new me(be/He,ge/He)}let B=[];for(let Y=0,oe=D.length,de=oe-1,be=Y+1;Y<oe;Y++,de++,be++)de===oe&&(de=0),be===oe&&(be=0),B[Y]=X(D[Y],D[de],D[be]);let z=[],q,Q=B.concat();for(let Y=0,oe=L;Y<oe;Y++){let de=T[Y];q=[];for(let be=0,ge=de.length,He=ge-1,Ge=be+1;be<ge;be++,He++,Ge++)He===ge&&(He=0),Ge===ge&&(Ge=0),q[be]=X(de[be],de[He],de[Ge]);z.push(q),Q=Q.concat(q)}let ce;if(g===0)ce=ps.triangulateShape(D,T);else{let Y=[],oe=[];for(let de=0;de<g;de++){let be=de/g,ge=f*Math.cos(be*Math.PI/2),He=p*Math.sin(be*Math.PI/2)+x;for(let Ge=0,tt=D.length;Ge<tt;Ge++){let mt=H(D[Ge],B[Ge],He);Fe(mt.x,mt.y,-ge),be===0&&Y.push(mt)}for(let Ge=0,tt=L;Ge<tt;Ge++){let mt=T[Ge];q=z[Ge];let bt=[];for(let G=0,Vt=mt.length;G<Vt;G++){let xt=H(mt[G],q[G],He);Fe(xt.x,xt.y,-ge),be===0&&bt.push(xt)}be===0&&oe.push(bt)}}ce=ps.triangulateShape(Y,oe)}let W=ce.length,re=p+x;for(let Y=0;Y<P;Y++){let oe=d?H(C[Y],Q[Y],re):C[Y];_?(M.copy(S.normals[0]).multiplyScalar(oe.x),v.copy(S.binormals[0]).multiplyScalar(oe.y),E.copy(b[0]).add(M).add(v),Fe(E.x,E.y,E.z)):Fe(oe.x,oe.y,0)}for(let Y=1;Y<=h;Y++)for(let oe=0;oe<P;oe++){let de=d?H(C[oe],Q[oe],re):C[oe];_?(M.copy(S.normals[Y]).multiplyScalar(de.x),v.copy(S.binormals[Y]).multiplyScalar(de.y),E.copy(b[Y]).add(M).add(v),Fe(E.x,E.y,E.z)):Fe(de.x,de.y,u/h*Y)}for(let Y=g-1;Y>=0;Y--){let oe=Y/g,de=f*Math.cos(oe*Math.PI/2),be=p*Math.sin(oe*Math.PI/2)+x;for(let ge=0,He=D.length;ge<He;ge++){let Ge=H(D[ge],B[ge],be);Fe(Ge.x,Ge.y,u+de)}for(let ge=0,He=T.length;ge<He;ge++){let Ge=T[ge];q=z[ge];for(let tt=0,mt=Ge.length;tt<mt;tt++){let bt=H(Ge[tt],q[tt],be);_?Fe(bt.x,bt.y+b[h-1].y,b[h-1].x+de):Fe(bt.x,bt.y,u+de)}}}xe(),Le();function xe(){let Y=s.length/3;if(d){let oe=0,de=P*oe;for(let be=0;be<W;be++){let ge=ce[be];St(ge[2]+de,ge[1]+de,ge[0]+de)}oe=h+g*2,de=P*oe;for(let be=0;be<W;be++){let ge=ce[be];St(ge[0]+de,ge[1]+de,ge[2]+de)}}else{for(let oe=0;oe<W;oe++){let de=ce[oe];St(de[2],de[1],de[0])}for(let oe=0;oe<W;oe++){let de=ce[oe];St(de[0]+P*h,de[1]+P*h,de[2]+P*h)}}n.addGroup(Y,s.length/3-Y,0)}function Le(){let Y=s.length/3,oe=0;fe(D,oe),oe+=D.length;for(let de=0,be=T.length;de<be;de++){let ge=T[de];fe(ge,oe),oe+=ge.length}n.addGroup(Y,s.length/3-Y,1)}function fe(Y,oe){let de=Y.length;for(;--de>=0;){let be=de,ge=de-1;ge<0&&(ge=Y.length-1);for(let He=0,Ge=h+g*2;He<Ge;He++){let tt=P*He,mt=P*(He+1),bt=oe+be+tt,G=oe+ge+tt,Vt=oe+ge+mt,xt=oe+be+mt;je(bt,G,Vt,xt)}}}function Fe(Y,oe,de){c.push(Y),c.push(oe),c.push(de)}function St(Y,oe,de){dt(Y),dt(oe),dt(de);let be=s.length/3,ge=y.generateTopUV(n,s,be-3,be-2,be-1);ft(ge[0]),ft(ge[1]),ft(ge[2])}function je(Y,oe,de,be){dt(Y),dt(oe),dt(be),dt(oe),dt(de),dt(be);let ge=s.length/3,He=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);ft(He[0]),ft(He[1]),ft(He[3]),ft(He[1]),ft(He[2]),ft(He[3])}function dt(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function ft(Y){a.push(Y.x),a.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yx(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,e.options)}},xx={generateTopUV:function(i,e,t,n,s){let a=e[t*3],r=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new me(a,r),new me(o,c),new me(l,h)]},generateSideWallUV:function(i,e,t,n,s,a){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new me(r,1-c),new me(l,1-u),new me(d,1-p),new me(x,1-m)]:[new me(o,1-c),new me(h,1-u),new me(f,1-p),new me(g,1-m)]}};function yx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dr=class i extends It{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let a=[],r=[],o=[],c=[],l=[],h=1/t,u=new R,d=new me,f=new R,p=new R,x=new R,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let b=n+y*h*s,_=Math.sin(b),S=Math.cos(b);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*_,u.y=e[v].y,u.z=e[v].x*S,r.push(u.x,u.y,u.z),d.x=y/t,d.y=v/(e.length-1),o.push(d.x,d.y);let M=c[3*v+0]*_,E=c[3*v+1],I=c[3*v+0]*S;l.push(M,E,I)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,S=_,v=_+e.length,M=_+e.length+1,E=_+1;a.push(S,v,E),a.push(M,E,v)}this.setIndex(a),this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zs=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-r;for(let b=0;b<l;b++){let _=b*u-a;p.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let b=y+l*m,_=y+l*(m+1),S=y+1+l*(m+1),v=y+1+l*m;f.push(b,_,v),f.push(_,S,v)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ko=class i extends It{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new R,p=new me;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=a+g/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,b=y,_=y+n+1,S=y+n+2,v=y+1;o.push(b,_,v),o.push(_,S,v)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var en=class i extends It{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,h=[],u=new R,d=new R,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],b=m/n,_=r+b*o,S=e*Math.cos(_),v=Math.sqrt(e*e-S*S),M=0;m===0&&r===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let I=E/t,C=s+I*a;u.x=-v*Math.cos(C),u.y=S,u.z=v*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(I+M,1-b),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let b=h[m][y+1],_=h[m][y],S=h[m+1][y],v=h[m+1][y+1];(m!==0||r>0)&&f.push(b,_,v),(m!==n-1||c<Math.PI)&&f.push(_,S,v)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class i extends It{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new R,f=new R,p=new R;for(let x=0;x<=n;x++){let g=r+x/n*o;for(let m=0;m<=s;m++){let y=m/s*a;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,_=(s+1)*x+g;c.push(m,y,_),c.push(y,b,_)}this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ui=class i extends It{constructor(e=new Wo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new R,c=new R,l=new me,h=new R,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function x(){for(let b=0;b<t;b++)g(b);g(a===!1?t:0),y(),m()}function g(b){h=e.getPointAt(b/t,h);let _=r.normals[b],S=r.binormals[b];for(let v=0;v<=s;v++){let M=v/s*Math.PI*2,E=Math.sin(M),I=-Math.cos(M);c.x=I*_.x+E*S.x,c.y=I*_.y+E*S.y,c.z=I*_.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let S=(s+1)*(b-1)+(_-1),v=(s+1)*b+(_-1),M=(s+1)*b+_,E=(s+1)*(b-1)+_;p.push(S,v,E),p.push(v,M,E)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ba(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xm(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xm(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Ba(i[t]);for(let s in n)e[s]=n[s]}return e}function xm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _x(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Rs={clone:Ba,merge:zn},Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ba(e.uniforms),this.uniformsGroups=_x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ur=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _a('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_a('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jo=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sx(i){function e(s,a){return i[s]-i[a]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ym(i,e,t){let n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){let o=t[a]*e;for(let c=0;c!==e;++c)s[r++]=i[o+c]}return s}function Ex(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case yd:a=e,o=2*t-n;break;case _d:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yd:r=e,c=2*n-t;break;case _d:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let S=0;S!==o;++S)a[S]=m*r[h+S]+y*r[l+S]+b*r[c+S]+_*r[u+S];return a}},Zl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[l+d]*u+r[c+d]*h;return a}},$l=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ql=class extends Yi{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)a[g]=r[l+g]*x+r[c+g]*p;return a}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=r[l+p],g=r[c+p],m=f*d+p*2,y=u[m],b=u[m+1],_=e*d+p*2,S=h[_],v=h[_+1],M=wx(n,t,y,S,s);a[p]=x0(M,x,b,v,g)}return a}};function x0(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Tx(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function wx(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=x0(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Tx(a,e,t,n,s);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var si=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mo(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mo(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mo(this.settings)&&(Mm(this.settings.inTangents,e),Mm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){gt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){gt("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&ub(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){gt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let u=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=va;var ys=class extends si{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ma;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="color";var _s=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};_s.prototype.ValueTypeName="number";var eh=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bt.slerpFlat(a,0,r,l-o,r,l,c);return a}},Ms=class extends si{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends si{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ma;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends si{constructor(e,t,n,s){super(e,t,n,s)}};$s.prototype.ValueTypeName="vector";var $o=class{constructor(e="",t=-1,n=[],s=Qm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Rx(n[r]).scale(s));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(si.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);let h=Sx(c);c=ym(c,1,h),l=ym(l,1,h),!s&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new _s(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(a);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let r=[];for(let o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ax(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return Zo;case"quaternion":return Ms;case"bool":case"boolean":return ys;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ax(i.type);if(i.times===void 0){let n=[],s=[];Ex(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Mo(i.settings)&&(t.settings={inTangents:Vs(i.settings.inTangents,Float32Array),outTangents:Vs(i.settings.outTangents,Float32Array)}),t}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var th=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new th,Ki=class{constructor(e){this.manager=e!==void 0?e:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},Td=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends Ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=ji.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:s});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ds[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:_})=>{if(b)m.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let v=0,M=h.length;v<M;v++){let E=h[v];E.onProgress&&E.onProgress(S)}m.enqueue(_),y()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Td(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{ji.add(`file:${e}`,l);let h=ds[e];delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ds[e];if(h===void 0)throw this.manager.itemError(e),l;delete ds[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,nh=class extends Ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=ji.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=pr.get(r);u===void 0&&(u=[],pr.set(r,u)),u.push({onLoad:t,onError:s})}return r}let o=Mr("img");function c(){h(),t&&t(this);let u=pr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}pr.delete(this),a.manager.itemEnd(e)}function l(u){h(),s&&s(u),ji.remove(`image:${e}`);let d=pr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}pr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Qo=class extends Ki{constructor(e){super(e)}load(e,t,n,s){let a=new yn,r=new nh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}},Ia=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ec=class extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pd=new Be,Sm=new R,Em=new R,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sm),Em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pd,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new R,Al=new Bt,Xi=new R,tc=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Al,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wl,Al,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new R,Tm=new me,wm=new me,bn=class extends tc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,wm),t.subVectors(wm,Tm)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wd=class extends Or{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nc=class extends Ia{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new wd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ad=class extends Or{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Ji=class extends Ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends tc{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rd=class extends Or{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Es=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var md=new WeakMap,ic=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=ji.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{md.has(r)===!0?(s&&s(md.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),md.set(c,l),ji.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,c),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,Br=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(mr,gr,e,t);s.layers=this.layers,this.add(s);let a=new bn(mr,gr,e,t);a.layers=this.layers,this.add(a);let r=new bn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new bn(mr,gr,e,t);o.layers=this.layers,this.add(o);let c=new bn(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new bn(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ih=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ix.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ix(){this._document.hidden===!1&&this.reset()}var nf="\\[\\]\\.:\\/",Cx=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",Px="[^"+nf.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",sf),Lx=/(WCOD+)?/.source.replace("WCOD",Px),Dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),Fx=new RegExp("^"+Nx+Lx+Dx+Ux+"$"),Ox=["material","materials","bones","map"],Id=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cx,"")}static parseTrackName(e){let t=Fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Ox.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Id;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var US=new Float32Array(1);var Am=new Be,ac=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Am),this}intersectObject(e,t=!0,n=[]){return Cd(e,this,n,t),n.sort(Rm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)Cd(e[s],this,n,t);return n.sort(Rm),n}};function Rm(i,e){return i.distance-e.distance}function Cd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)Cd(a[r],e,t,!0)}}var hf=class hf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};hf.prototype.isMatrix2=!0;var Pd=hf;function af(i,e,t,n){let s=Bx(n);switch(t){case Vd:return i*e;case dh:return i*e/s.components*s.byteLength;case fh:return i*e/s.components*s.byteLength;case Qs:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bh:case yh:return Math.max(i,16)*Math.max(e,8)/4;case gh:case xh:return Math.max(i,8)*Math.max(e,8)/2;case _h:case Mh:case Sh:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vh:case gc:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hh:case zh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bc:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bx(i){switch(i){case ai:case Bd:return{byteLength:1,components:1};case Gr:case kd:case mn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Fi:case lh:case Kn:return{byteLength:4,components:1};case Hd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function z0(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Hx(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ty=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hy=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,uy=`vec3 transformedNormal = objectNormal;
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
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",by=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ay=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Py=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,By=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ky=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,H_=`varying vec2 vUv;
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
}`,G_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,K_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,J_=`varying vec3 vWorldDirection;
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
}`,$_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,sM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,rM=`#define NORMAL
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
}`,oM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cM=`#define PHONG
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
}`,lM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,hM=`#define STANDARD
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
}`,uM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,dM=`#define TOON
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
}`,fM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,pM=`uniform float size;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#include <common>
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
}`,bM=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,xM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:zx,alphahash_pars_fragment:Vx,alphamap_fragment:Gx,alphamap_pars_fragment:Wx,alphatest_fragment:Xx,alphatest_pars_fragment:jx,aomap_fragment:qx,aomap_pars_fragment:Yx,batching_pars_vertex:Kx,batching_vertex:Jx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Qx,iridescence_fragment:ey,bumpmap_pars_fragment:ty,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ay,color_fragment:ry,color_pars_fragment:oy,color_pars_vertex:cy,color_vertex:ly,common:hy,defaultnormal_vertex:uy,displacementmap_pars_vertex:dy,displacementmap_vertex:fy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:gy,colorspace_pars_fragment:by,envmap_fragment:xy,envmap_common_pars_fragment:yy,envmap_pars_fragment:_y,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ny,envmap_vertex:vy,fog_vertex:Sy,fog_pars_vertex:Ey,fog_fragment:Ty,fog_pars_fragment:wy,gradientmap_pars_fragment:Ay,lightmap_pars_fragment:Ry,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Cy,lights_pars_begin:Py,lights_toon_fragment:Ly,lights_toon_pars_fragment:Dy,lights_phong_fragment:Uy,lights_phong_pars_fragment:Fy,lights_physical_fragment:Oy,lights_physical_pars_fragment:By,lights_fragment_begin:ky,lights_fragment_maps:Hy,lights_fragment_end:zy,lightprobes_pars_fragment:Vy,logdepthbuf_fragment:Gy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:jy,map_fragment:qy,map_pars_fragment:Yy,map_particle_fragment:Ky,map_particle_pars_fragment:Jy,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:$y,morphinstance_vertex:Qy,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:a_,normal_pars_fragment:r_,normal_pars_vertex:o_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:b_,dithering_fragment:x_,dithering_pars_fragment:y_,roughnessmap_fragment:__,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:S_,shadowmap_vertex:E_,shadowmask_pars_fragment:T_,skinbase_vertex:w_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:I_,specularmap_fragment:C_,specularmap_pars_fragment:P_,tonemapping_fragment:N_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:O_,uv_vertex:B_,worldpos_vertex:k_,background_vert:H_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:X_,depth_vert:j_,depth_frag:q_,distance_vert:Y_,distance_frag:K_,equirect_vert:J_,equirect_frag:Z_,linedashed_vert:$_,linedashed_frag:Q_,meshbasic_vert:eM,meshbasic_frag:tM,meshlambert_vert:nM,meshlambert_frag:iM,meshmatcap_vert:sM,meshmatcap_frag:aM,meshnormal_vert:rM,meshnormal_frag:oM,meshphong_vert:cM,meshphong_frag:lM,meshphysical_vert:hM,meshphysical_frag:uM,meshtoon_vert:dM,meshtoon_frag:fM,points_vert:pM,points_frag:mM,shadow_vert:gM,shadow_frag:bM,sprite_vert:xM,sprite_frag:yM},Ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},es={basic:{uniforms:zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:zn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:zn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:zn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:zn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:zn([Ve.points,Ve.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:zn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:zn([Ve.common,Ve.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:zn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:zn([Ve.sprite,Ve.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:zn([Ve.common,Ve.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:zn([Ve.lights,Ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};es.physical={uniforms:zn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var qh={r:0,b:0,g:0},_M=new Be,V0=new vt;V0.set(-1,0,0,0,1,0,0,0,1);function MM(i,e,t,n,s,a){let r=new qe(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(y){let b=!1,_=f(y);_===null?g(r,o):_&&_.isColor&&(g(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,b){let _=f(b);_&&_.isCubeTexture?(l===void 0&&(l=new zt(new Si(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ba(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(V0),l.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ht,(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new zt(new Zs(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ba(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,b){y.getRGB(qh,tf(i)),t.buffers.color.setClear(qh.r,qh.g,qh.b,b,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,b=1){r.set(y),o=b,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(r,o)},render:p,addToRenderList:x,dispose:m}}function vM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(T,N,O,L,D){let H=!1,P=u(T,L,O,N);a!==P&&(a=P,l(a.object)),H=f(T,L,O,D),H&&p(T,L,O,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(T,N,O,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,N,O,L){let D=L.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let P=T.isInstancedMesh===!0?T.id:0,X=H[P];X===void 0&&(X={},H[P]=X);let B=X[O.id];B===void 0&&(B={},X[O.id]=B);let z=B[D];return z===void 0&&(z=d(c()),B[D]=z),z}function d(T){let N=[],O=[],L=[];for(let D=0;D<t;D++)N[D]=0,O[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:L,object:T,attributes:{},index:null}}function f(T,N,O,L){let D=a.attributes,H=N.attributes,P=0,X=O.getAttributes();for(let B in X)if(X[B].location>=0){let q=D[B],Q=H[B];if(Q===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;P++}return a.attributesNum!==P||a.index!==L}function p(T,N,O,L){let D={},H=N.attributes,P=0,X=O.getAttributes();for(let B in X)if(X[B].location>=0){let q=H[B];q===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),D[B]=Q,P++}a.attributes=D,a.attributesNum=P,a.index=L}function x(){let T=a.newAttributes;for(let N=0,O=T.length;N<O;N++)T[N]=0}function g(T){m(T,0)}function m(T,N){let O=a.newAttributes,L=a.enabledAttributes,D=a.attributeDivisors;O[T]=1,L[T]===0&&(i.enableVertexAttribArray(T),L[T]=1),D[T]!==N&&(i.vertexAttribDivisor(T,N),D[T]=N)}function y(){let T=a.newAttributes,N=a.enabledAttributes;for(let O=0,L=N.length;O<L;O++)N[O]!==T[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function b(T,N,O,L,D,H,P){P===!0?i.vertexAttribIPointer(T,N,O,D,H):i.vertexAttribPointer(T,N,O,L,D,H)}function _(T,N,O,L){x();let D=L.attributes,H=O.getAttributes(),P=N.defaultAttributeValues;for(let X in H){let B=H[X];if(B.location>=0){let z=D[X];if(z===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let q=z.normalized,Q=z.itemSize,ce=e.get(z);if(ce===void 0)continue;let W=ce.buffer,re=ce.type,xe=ce.bytesPerElement,Le=re===i.INT||re===i.UNSIGNED_INT||z.gpuType===lh;if(z.isInterleavedBufferAttribute){let fe=z.data,Fe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,St=z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let je=0;je<B.locationSize;je++)m(B.location+je,fe.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let je=0;je<B.locationSize;je++)g(B.location+je);i.bindBuffer(i.ARRAY_BUFFER,W);for(let je=0;je<B.locationSize;je++)b(B.location+je,Q/B.locationSize,re,q,Fe*xe,(St+Q/B.locationSize*je)*xe,Le)}else{if(z.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe,z.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let fe=0;fe<B.locationSize;fe++)g(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let fe=0;fe<B.locationSize;fe++)b(B.location+fe,Q/B.locationSize,re,q,Q*xe,Q/B.locationSize*fe*xe,Le)}}else if(P!==void 0){let q=P[X];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}y()}function S(){I();for(let T in n){let N=n[T];for(let O in N){let L=N[O];for(let D in L){let H=L[D];for(let P in H)h(H[P].object),delete H[P];delete L[D]}}delete n[T]}}function v(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let O in N){let L=N[O];for(let D in L){let H=L[D];for(let P in H)h(H[P].object),delete H[P];delete L[D]}}delete n[T.id]}function M(T){for(let N in n){let O=n[N];for(let L in O){let D=O[L];if(D[T.id]===void 0)continue;let H=D[T.id];for(let P in H)h(H[P].object),delete H[P];delete D[T.id]}}}function E(T){for(let N in n){let O=n[N],L=T.isInstancedMesh===!0?T.id:0,D=O[L];if(D!==void 0){for(let H in D){let P=D[H];for(let X in P)h(P[X].object),delete P[X];delete D[H]}delete O[L],Object.keys(O).length===0&&delete n[N]}}}function I(){C(),r=!0,a!==s&&(a=s,l(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function SM(i,e,t){let n;function s(c){n=c}function a(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function EM(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==ri&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let E=M===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ai&&M!==Kn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(rt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:v}}function TM(i){let e=this,t=null,n=0,s=!1,a=!1,r=new Di,o=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):l();else{let y=a?0:n,b=y*4,_=m.clippingState||null;c.value=_,_=h(p,d,b,f);for(let S=0;S!==b;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=f;b!==x;++b,_+=4)r.copy(u[b]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var vc=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),a=new Cn({name:"CubemapFromEquirect",uniforms:Ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ts});a.uniforms.tEquirect.value=t;let r=new zt(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=xn),new Br(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},_0=256,wM=3,AM=20,G0=256,W0=16,RM=3,IM=new R,CM=new qe,qr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new zt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=IM}=a,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(CM));let g=new Br(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_0,Zd(e))}_fromTexture(e,t){e.mapping===Ua||e.mapping===zr?this._setSize(e.image.length===0?_0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=M0(e,!1,!1),n=Math.log2(e)-wM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=M0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ua||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PM(),this._integrationMaterial=NM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/W0);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-RM)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(G0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LM());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}};function M0(i,e,t){return new vc(i,{minFilter:Ei,generateMipmaps:e,type:mn,colorSpace:Yn,depthBuffer:t})}function Sc(i,e,t){return new Cn({name:i,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:Dn,blending:Ts,depthTest:!1,depthWrite:!1})}function PM(){return Sc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function NM(){return Sc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LM(){return Sc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function v0(){return Sc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function S0(){return Sc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function DM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===rh||f===oh)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new vc(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===rh||f===oh,x=f===Ua||f===zr;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===rh?d.mapping=Ua:f===oh&&(d.mapping=zr),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function UM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_a("WebGLRenderer: "+n+" extension not supported."),s}}}function FM(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let x=a.get(p);x&&(e.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?Co:Io,_=new b(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){let M=x.array;m=x.version;for(let E=0,I=0;E<y;E+=3){let C=M[E+0],T=M[E+1],N=M[E+2];S[I++]=C,S[I++]=T,S[I++]=T,S[I++]=N,S[I++]=N,S[I++]=C}}else{m=g.version;for(let M=0,E=0;M<y;M+=3){let I=M+0,C=M+1,T=M+2;S[E++]=I,S[E++]=C,S[E++]=C,S[E++]=T,S[E++]=T,S[E++]=I}}_.version=m;let v=a.get(p);v&&e.remove(v),a.set(p,_)}function d(p){let x=a.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return a.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function OM(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function BM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:gt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kM(i,e,t){let n=new WeakMap,s=new jt;function a(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*S*4*u),M=new Ro(v,_,S,u);M.type=Kn,M.needsUpdate=!0;let E=b*4;for(let C=0;C<u;C++){let T=g[C],N=m[C],O=y[C],L=_*S*4*C;for(let D=0;D<T.count;D++){let H=D*E;f===!0&&(s.fromBufferAttribute(T,D),v[L+H+0]=s.x,v[L+H+1]=s.y,v[L+H+2]=s.z,v[L+H+3]=0),p===!0&&(s.fromBufferAttribute(N,D),v[L+H+4]=s.x,v[L+H+5]=s.y,v[L+H+6]=s.z,v[L+H+7]=0),x===!0&&(s.fromBufferAttribute(O,D),v[L+H+8]=s.x,v[L+H+9]=s.y,v[L+H+10]=s.z,v[L+H+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new me(_,S)},n.set(o,d),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function HM(i,e,t,n,s){let a=new WeakMap;function r(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var zM={[oc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[La]:"CUSTOM_TONE_MAPPING"};function VM(i,e,t,n,s,a){let r=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new It;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new zt(h,u),f=new Ss(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,b=[],_=!1;this.setSize=function(S,v){r.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let M=0;M<b.length;M++){let E=b[M];E.setSize&&E.setSize(S,v)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let v=r.width,M=r.height;b.length>0&&o===null&&(o=new rn(v,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new rn(v,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(I=>I.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&l===null&&(l=new xs(v,M),a===!0&&(l.format=ws,l.type=Oa)),r.dispose(),r.depthTexture=E?l:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let I=0;I<b.length;I++){let C=b[I];C.setSize&&C.setSize(v,M),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,v){if(g||S.toneMapping===$i&&b.length===0)return!1;if(y=v,v!==null){let M=v.width,E=v.height;(r.width!==M||r.height!==E)&&this.setSize(M,E)}return _===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=$i,!0},this.hasRenderPass=function(){return _},this.end=function(S,v){S.toneMapping=m,g=!0;let M=r,E=o;for(let I=0;I<b.length;I++){let C=b[I];C.enabled!==!1&&(C.render(S,E,M,v),C.needsSwap!==!1&&(M=E,E=E===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ct.getTransfer(p)===Ht&&(u.defines.SRGB_TRANSFER="");let I=zM[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(y),S.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var X0=new yn,j0=new xs(1,1),q0=new Bo(1),Y0=new Ro,K0=new kl,J0=new Oo,E0=[],T0=[],w0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=E0[s];if(a===void 0&&(a=new Float32Array(s),E0[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jh(i,e){let t=T0[e];t===void 0&&(t=new Int32Array(e),T0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function qM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(Mn(t,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),vn(t,n)}}function YM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(Mn(t,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),vn(t,n)}}function KM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(Mn(t,n))return;w0.set(n),i.uniformMatrix4fv(this.addr,!1,w0),vn(t,n)}}function JM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Zh(i){return i.version===0&&(i.compareFunction=qd,i.needsUpdate=!0),i}function sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Zh(j0):a=X0,t.setTexture2D(e||a,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||K0,s)}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zh(q0):a=J0,t.setTextureCube(e||a,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y0,s)}function cv(i){switch(i){case 5126:return GM;case 35664:return WM;case 35665:return XM;case 35666:return jM;case 35674:return qM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return JM;case 35667:case 35671:return ZM;case 35668:case 35672:return $M;case 35669:case 35673:return QM;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(i,e){i.uniform1fv(this.addr,e)}function hv(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function uv(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function dv(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function fv(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pv(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mv(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gv(i,e){i.uniform1iv(this.addr,e)}function bv(i,e){i.uniform2iv(this.addr,e)}function xv(i,e){i.uniform3iv(this.addr,e)}function yv(i,e){i.uniform4iv(this.addr,e)}function _v(i,e){i.uniform1uiv(this.addr,e)}function Mv(i,e){i.uniform2uiv(this.addr,e)}function vv(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function Ev(i,e,t){let n=this.cache,s=e.length,a=Jh(t,s);Mn(n,a)||(i.uniform1iv(this.addr,a),vn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Zh(j0):r=X0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Tv(i,e,t){let n=this.cache,s=e.length,a=Jh(t,s);Mn(n,a)||(i.uniform1iv(this.addr,a),vn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||K0,a[r])}function wv(i,e,t){let n=this.cache,s=e.length,a=Jh(t,s);Mn(n,a)||(i.uniform1iv(this.addr,a),vn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zh(q0):r=J0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function Av(i,e,t){let n=this.cache,s=e.length,a=Jh(t,s);Mn(n,a)||(i.uniform1iv(this.addr,a),vn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Y0,a[r])}function Rv(i){switch(i){case 5126:return lv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return bv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return vv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Av}}var ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rv(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},uf=/(\w+)(\])?(\[|\.)?/g;function I0(i,e){i.seq.push(e),i.map[e.id]=e}function Iv(i,e,t){let n=i.name,s=n.length;for(uf.lastIndex=0;;){let a=uf.exec(n),r=uf.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){I0(t,l===void 0?new ff(o,i,e):new pf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new mf(o),I0(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Iv(o,c,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function C0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cv=37297,Pv=0;function Nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var P0=new vt;function Lv(i){Ct._getMatrix(P0,Ct.workingColorSpace,i);let e=`mat3( ${P0.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function N0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Nv(i.getShaderSource(e),o)}else return a}function Dv(i,e){let t=Lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[oc]:"Linear",[cc]:"Reinhard",[lc]:"Cineon",[hc]:"ACESFilmic",[uc]:"AgX",[Da]:"Neutral",[La]:"Custom"};function Fv(i,e){let t=Uv[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yh=new R;function Ov(){Ct.getLuminanceCoefficients(Yh);let i=Yh.x.toFixed(4),e=Yh.y.toFixed(4),t=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Mc(i){return i!==""}function L0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(i){return i.replace(zv,Vv)}function Vv(i,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(Gv,Wv)}function Wv(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function F0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xv={[rc]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function jv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qv={[zr]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kv={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Jm]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kv[i.combine]||"ENVMAP_BLENDING_NONE"}function Zv(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=jv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(t),u=Jv(t),d=Bv(t),f=kv(a),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mc).join(`
`),g.length>0&&(g+=`
`)):(x=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),g=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?At.tonemapping_pars_fragment:"",t.toneMapping!==$i?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),r=gf(r),r=L0(r,t),r=D0(r,t),o=gf(o),o=L0(o,t),o=D0(o,t),r=U0(r),o=U0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+r,b=m+g+o,_=C0(s,s.VERTEX_SHADER,y),S=C0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(C){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",L=T.trim(),D=N.trim(),H=O.trim(),P=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{let B=N0(s,_,"vertex"),z=N0(s,S,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+z)}else L!==""?rt("WebGLProgram: Program Info Log:",L):(D===""||H==="")&&(X=!1);X&&(C.diagnostics={runnable:P,programLog:L,vertexShader:{log:D,prefix:x},fragmentShader:{log:H,prefix:g}})}s.deleteShader(_),s.deleteShader(S),M=new jr(s,p),E=Hv(s,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Cv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var $v=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xf(e),t.set(e,n)),n}},xf=class{constructor(e){this.id=$v++,this.code=e,this.usedTimes=0}};function Qv(i){return i===Qs||i===gc||i===bc}function e1(i,e,t,n,s,a){let r=new Er,o=new bf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,E,I,C,T,N){let O=C.fog,L=T.geometry,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,P=e.get(M.envMap||D,H),X=d[M.type],B=n.precision;M.precision!==null&&(B=n.getMaxPrecision(M.precision),B!==M.precision&&rt("WebGLProgram.getParameters:",M.precision,"not supported, using",B,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=z!==void 0?z.length:0,Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let ce,W,re,xe;if(X){let ke=es[X];ce=ke.vertexShader,W=ke.fragmentShader}else{ce=M.vertexShader,W=M.fragmentShader;let ke=o.getVertexShaderStage(M),Ft=o.getFragmentShaderStage(M);o.update(M,ke,Ft),re=ke.id,xe=Ft.id}let Le=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Fe=T.isInstancedMesh===!0,St=T.isBatchedMesh===!0,je=!!M.map,dt=!!M.matcap,ft=!!P,Y=ft&&P.isPMREMTexture===!0,oe=!!M.aoMap,de=!!M.lightMap,be=!!M.bumpMap&&M.wireframe===!1,ge=!!M.normalMap,He=!!M.displacementMap,Ge=!!M.emissiveMap,tt=!!M.metalnessMap,mt=!!M.roughnessMap,bt=M.anisotropy>0,G=M.clearcoat>0,Vt=M.diffuseRoughness>0,xt=M.dispersion>0,wt=M.retroreflectivity>0,we=M.iridescence>0,Ot=M.sheen>0,Ke=M.transmission>0,ht=bt&&!!M.anisotropyMap,U=G&&!!M.clearcoatMap,w=G&&!!M.clearcoatNormalMap,J=G&&!!M.clearcoatRoughnessMap,ye=Vt&&!!M.diffuseRoughnessMap,pe=we&&!!M.iridescenceMap,Ne=we&&!!M.iridescenceThicknessMap,De=Ot&&!!M.sheenColorMap,le=Ot&&!!M.sheenRoughnessMap,he=!!M.specularMap,Ee=!!M.specularColorMap,k=!!M.specularIntensityMap,ue=Ke&&!!M.transmissionMap,ae=Ke&&!!M.thicknessMap,Ae=!!M.gradientMap,ve=!!M.alphaMap,Re=M.alphaTest>0,nt=!!M.alphaHash,Rt=!!M.extensions,_e=$i;M.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(_e=i.toneMapping);let lt=Y?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Mt={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:W,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:B,batching:St,batchingColor:St&&T._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&T.instanceColor!==null,instancingMorph:Fe&&T.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:dt,envMap:ft,envMapMode:ft&&P.mapping,envMapPMREM:Y,envMapMaxLod:Y?lt.length-1:null,envMapSize:Y?lt[0].width:null,aoMap:oe,lightMap:de,bumpMap:be,normalMap:ge,displacementMap:He,emissiveMap:Ge,normalMapObjectSpace:ge&&M.normalMapType===t0,normalMapTangentSpace:ge&&M.normalMapType===yc,packedNormalMap:ge&&M.normalMapType===yc&&Qv(M.normalMap.format),metalnessMap:tt,roughnessMap:mt,anisotropy:bt,anisotropyMap:ht,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Vt,diffuseRoughnessMap:ye,dispersion:xt,retroreflection:wt,iridescence:we,iridescenceMap:pe,iridescenceThicknessMap:Ne,sheen:Ot,sheenColorMap:De,sheenRoughnessMap:le,specularMap:he,specularColorMap:Ee,specularIntensityMap:k,transmission:Ke,transmissionMap:ue,thicknessMap:ae,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===Hr&&M.alphaToCoverage===!1,alphaMap:ve,alphaTest:Re,alphaHash:nt,combine:M.combine,mapUv:je&&f(M.map.channel),aoMapUv:oe&&f(M.aoMap.channel),lightMapUv:de&&f(M.lightMap.channel),bumpMapUv:be&&f(M.bumpMap.channel),normalMapUv:ge&&f(M.normalMap.channel),displacementMapUv:He&&f(M.displacementMap.channel),emissiveMapUv:Ge&&f(M.emissiveMap.channel),metalnessMapUv:tt&&f(M.metalnessMap.channel),roughnessMapUv:mt&&f(M.roughnessMap.channel),anisotropyMapUv:ht&&f(M.anisotropyMap.channel),clearcoatMapUv:U&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(M.sheenRoughnessMap.channel),specularMapUv:he&&f(M.specularMap.channel),specularColorMapUv:Ee&&f(M.specularColorMap.channel),specularIntensityMapUv:k&&f(M.specularIntensityMap.channel),transmissionMapUv:ue&&f(M.transmissionMap.channel),thicknessMapUv:ae&&f(M.thicknessMap.channel),alphaMapUv:ve&&f(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||bt),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(je||ve),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(ke=>ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ge&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===cn,flipSided:M.side===Dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Rt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&M.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function x(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)E.push(I),E.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(g(E,M),m(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function m(M,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let E=d[M.type],I;if(E){let C=es[E];I=Rs.clone(C.uniforms)}else I=M.uniforms;return I}function b(M,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new Zv(i,E,M,s),l.push(I),h.set(E,I)),I}function _(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:v}}function t1(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function n1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function O0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function B0(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function c(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let b=o(d,f,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||n1),n.length>1&&n.sort(f||O0),s.length>1&&s.sort(f||O0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:l,finish:u,sort:h}}function i1(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new B0,i.set(n,[r])):s>=a.length?(r=new B0,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function s1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function a1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r1=0;function o1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c1(i){let e=new s1,t=a1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,a=new Be,r=new Be;function o(l){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,b=0,_=0,S=0,v=0,M=0,E=0,I=0,C=0;l.sort(o1);for(let N=0,O=l.length;N<O;N++){let L=l[N],D=L.color,H=L.intensity,P=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Qs?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=D.r*H,u+=D.g*H,d+=D.b*H;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],H);C++}else if(L.isSunLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,q=t.get(L);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=X;let Q=z.getViewportCount();for(let ce=0;ce<Q;ce++)n.sunShadowMatrix[x+ce]=z.getMatrix(ce),n.sunShadowCascade[x+ce]=z._cascadeData[ce];x+=Q,p++}n.sun[f]=B,f++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,q=t.get(L);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=B,g++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(D).multiplyScalar(H),B.distance=P,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[y]=B;let z=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[y]=z.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=X,M++}y++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(D).multiplyScalar(H),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=B,b++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let z=L.shadow,q=t.get(L);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=L.shadow.matrix,v++}n.point[m]=B,m++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(H),B.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[_]=B,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==b||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==v||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=b,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=v,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=C,n.version=r1++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let _=l[y];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function k0(i){let e=new c1(i),t=[],n=[],s=[];function a(u){h.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function l1(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new k0(i),e.set(s,[o])):a>=r.length?(o=new k0(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],f1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],H0=new Be,_c=new R,df=new R;function p1(i,e,t){let n=new Ys,s=new me,a=new me,r=new jt,o=new Yl,c=new Kl,l={},h=t.maxTextureSize,u={[Zi]:Dn,[Dn]:Zi,[cn]:cn},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:h1,fragmentShader:u1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let m=this.type;this.render=function(v,M,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Pm&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rc);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ts),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=v.length;L<D;L++){let H=v[L],P=H.shadow;if(P===void 0){rt("WebGLShadowMap:",H,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let X=P.getFrameExtents();s.multiply(X),a.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/X.x),s.x=a.x*X.x,P.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/X.y),s.y=a.y*X.y,P.mapSize.y=a.y));let B=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=B,P.map===null||O===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===kr){if(H.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new rn(s.x,s.y,{format:Qs,type:mn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),P.map.texture.name=H.name+".shadowMap",P.map.depthTexture=new xs(s.x,s.y,Kn),P.map.depthTexture.name=H.name+".shadowMapDepth",P.map.depthTexture.format=gs,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=on,P.map.depthTexture.magFilter=on}else H.isPointLight?(P.map=new vc(s.x),P.map.depthTexture=new Bo(s.x,Fi)):(P.map=new rn(s.x,s.y),P.map.depthTexture=new xs(s.x,s.y,Fi)),P.map.depthTexture.name=H.name+".shadowMap",P.map.depthTexture.format=gs,this.type===rc?(P.map.depthTexture.compareFunction=B?jd:Xd,P.map.depthTexture.minFilter=xn,P.map.depthTexture.magFilter=xn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=on,P.map.depthTexture.magFilter=on);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let z=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();H.isPointLight!==!0&&P.updateMatrices(H,E);let q=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:E.layers;for(let Q=0;Q<z;Q++){let ce=P.getCamera(Q);if(H.isPointLight){let W=P.camera,re=P.matrix,xe=H.distance||W.far;xe!==W.far&&(W.far=xe,W.updateProjectionMatrix()),_c.setFromMatrixPosition(H.matrixWorld),W.position.copy(_c),df.copy(W.position),df.add(d1[Q]),W.up.copy(f1[Q]),W.lookAt(df),W.updateMatrixWorld(),re.makeTranslation(-_c.x,-_c.y,-_c.z),H0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),P._frustum.setFromProjectionMatrix(H0,W.coordinateSystem,W.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(P.map),i.clear());let W=P.getViewport(Q);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),N.viewport(r)}n=P.getFrustum(Q),_(M,E,ce,H,q,this.type)}P.isPointLightShadow!==!0&&this.type===kr&&y(P,E),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,T)};function y(v,M){let E=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new rn(s.x,s.y,{format:Qs,type:mn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(M,null,E,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(M,null,E,f,x,null)}function b(v,M,E,I){let C=null,T=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)C=T;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=C.uuid,O=M.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let D=L[O];D===void 0&&(D=C.clone(),L[O]=D,M.addEventListener("dispose",S)),C=D}if(C.visible=M.visible,C.wireframe=M.wireframe,I===kr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=E}return C}function _(v,M,E,I,C,T){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===kr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let L=e.update(v),D=v.material;if(Array.isArray(D)){let H=L.groups;for(let P=0,X=H.length;P<X;P++){let B=H[P],z=D[B.materialIndex];if(z&&z.visible){let q=b(v,z,I,T);v.onBeforeShadow(i,v,M,E,L,q,B),i.renderBufferDirect(E,null,L,q,v,B),v.onAfterShadow(i,v,M,E,L,q,B)}}}else if(D.visible){let H=b(v,D,I,T);v.onBeforeShadow(i,v,M,E,L,H,null),i.renderBufferDirect(E,null,L,H,v,null),v.onAfterShadow(i,v,M,E,L,H,null)}}let O=v.children;for(let L=0,D=O.length;L<D;L++)_(O[L],M,E,I,C,T)}function S(v){v.target.removeEventListener("dispose",S);for(let E in l){let I=l[E],C=v.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function m1(i,e){function t(){let k=!1,ue=new jt,ae=null,Ae=new jt(0,0,0,0);return{setMask:function(ve){ae!==ve&&!k&&(i.colorMask(ve,ve,ve,ve),ae=ve)},setLocked:function(ve){k=ve},setClear:function(ve,Re,nt,Rt,_e){_e===!0&&(ve*=Rt,Re*=Rt,nt*=Rt),ue.set(ve,Re,nt,Rt),Ae.equals(ue)===!1&&(i.clearColor(ve,Re,nt,Rt),Ae.copy(ue))},reset:function(){k=!1,ae=null,Ae.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,ae=null,Ae=null,ve=null;return{setReversed:function(Re){if(ue!==Re){let nt=e.get("EXT_clip_control");Re?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ue=Re;let Rt=ve;ve=null,this.setClear(Rt)}},getReversed:function(){return ue},setTest:function(Re){Re?fe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!k&&(i.depthMask(Re),ae=Re)},setFunc:function(Re){if(ue&&(Re=u0[Re]),Ae!==Re){switch(Re){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Re}},setLocked:function(Re){k=Re},setClear:function(Re){ve!==Re&&(ve=Re,ue&&(Re=1-Re),i.clearDepth(Re))},reset:function(){k=!1,ae=null,Ae=null,ve=null,ue=!1}}}function s(){let k=!1,ue=null,ae=null,Ae=null,ve=null,Re=null,nt=null,Rt=null,_e=null;return{setTest:function(lt){k||(lt?fe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(lt){ue!==lt&&!k&&(i.stencilMask(lt),ue=lt)},setFunc:function(lt,Mt,ke){(ae!==lt||Ae!==Mt||ve!==ke)&&(i.stencilFunc(lt,Mt,ke),ae=lt,Ae=Mt,ve=ke)},setOp:function(lt,Mt,ke){(Re!==lt||nt!==Mt||Rt!==ke)&&(i.stencilOp(lt,Mt,ke),Re=lt,nt=Mt,Rt=ke)},setLocked:function(lt){k=lt},setClear:function(lt){_e!==lt&&(i.clearStencil(lt),_e=lt)},reset:function(){k=!1,ue=null,ae=null,Ae=null,ve=null,Re=null,nt=null,Rt=null,_e=null}}}let a=new t,r=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,_=null,S=null,v=null,M=null,E=new qe(0,0,0),I=0,C=!1,T=null,N=null,O=null,L=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=X>=2);let z=null,q={},Q=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),W=new jt().fromArray(Q),re=new jt().fromArray(ce);function xe(k,ue,ae,Ae){let ve=new Uint8Array(4),Re=i.createTexture();i.bindTexture(k,Re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ae;nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ue+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Re}let Le={};Le[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),r.setFunc(xr),be(!1),ge(Nd),fe(i.CULL_FACE),oe(Ts);function fe(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Fe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function St(k,ue){return d[k]!==ue?(i.bindFramebuffer(k,ue),d[k]=ue,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function je(k,ue){let ae=p,Ae=!1;if(k){ae=f.get(ue),ae===void 0&&(ae=[],f.set(ue,ae));let ve=k.textures;if(ae.length!==ve.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,nt=ve.length;Re<nt;Re++)ae[Re]=i.COLOR_ATTACHMENT0+Re;ae.length=ve.length,Ae=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ae)}function dt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let ft={[Na]:i.FUNC_ADD,[Lm]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};ft[Um]=i.MIN,ft[Fm]=i.MAX;let Y={[Om]:i.ZERO,[Bm]:i.ONE,[km]:i.SRC_COLOR,[Ud]:i.SRC_ALPHA,[Xm]:i.SRC_ALPHA_SATURATE,[Gm]:i.DST_COLOR,[zm]:i.DST_ALPHA,[Hm]:i.ONE_MINUS_SRC_COLOR,[Fd]:i.ONE_MINUS_SRC_ALPHA,[Wm]:i.ONE_MINUS_DST_COLOR,[Vm]:i.ONE_MINUS_DST_ALPHA,[jm]:i.CONSTANT_COLOR,[qm]:i.ONE_MINUS_CONSTANT_COLOR,[Ym]:i.CONSTANT_ALPHA,[Km]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(k,ue,ae,Ae,ve,Re,nt,Rt,_e,lt){if(k===Ts){g===!0&&(Fe(i.BLEND),g=!1);return}if(g===!1&&(fe(i.BLEND),g=!0),k!==Nm){if(k!==m||lt!==C){if((y!==Na||S!==Na)&&(i.blendEquation(i.FUNC_ADD),y=Na,S=Na),lt)switch(k){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",k);break}else switch(k){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ld:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",k);break}b=null,_=null,v=null,M=null,E.set(0,0,0),I=0,m=k,C=lt}return}ve=ve||ue,Re=Re||ae,nt=nt||Ae,(ue!==y||ve!==S)&&(i.blendEquationSeparate(ft[ue],ft[ve]),y=ue,S=ve),(ae!==b||Ae!==_||Re!==v||nt!==M)&&(i.blendFuncSeparate(Y[ae],Y[Ae],Y[Re],Y[nt]),b=ae,_=Ae,v=Re,M=nt),(Rt.equals(E)===!1||_e!==I)&&(i.blendColor(Rt.r,Rt.g,Rt.b,_e),E.copy(Rt),I=_e),m=k,C=!1}function de(k,ue){k.side===cn?Fe(i.CULL_FACE):fe(i.CULL_FACE);let ae=k.side===Dn;ue&&(ae=!ae),be(ae),k.blending===Hr&&k.transparent===!1?oe(Ts):oe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);let Ae=k.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ge(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){T!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),T=k)}function ge(k){k!==Im?(fe(i.CULL_FACE),k!==N&&(k===Nd?i.cullFace(i.BACK):k===Cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),N=k}function He(k){k!==O&&(P&&i.lineWidth(k),O=k)}function Ge(k,ue,ae){k?(fe(i.POLYGON_OFFSET_FILL),(L!==ue||D!==ae)&&(L=ue,D=ae,r.getReversed()&&(ue=-ue,ae=-ae),i.polygonOffset(ue,ae))):Fe(i.POLYGON_OFFSET_FILL)}function tt(k){k?fe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function mt(k){k===void 0&&(k=i.TEXTURE0+H-1),z!==k&&(i.activeTexture(k),z=k)}function bt(k,ue,ae){ae===void 0&&(z===null?ae=i.TEXTURE0+H-1:ae=z);let Ae=q[ae];Ae===void 0&&(Ae={type:void 0,texture:void 0},q[ae]=Ae),(Ae.type!==k||Ae.texture!==ue)&&(z!==ae&&(i.activeTexture(ae),z=ae),i.bindTexture(k,ue||Le[k]),Ae.type=k,Ae.texture=ue)}function G(){let k=q[z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(k){gt("WebGLState:",k)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(k){gt("WebGLState:",k)}}function wt(){try{i.texSubImage2D(...arguments)}catch(k){gt("WebGLState:",k)}}function we(){try{i.texSubImage3D(...arguments)}catch(k){gt("WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(k){gt("WebGLState:",k)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(k){gt("WebGLState:",k)}}function ht(){try{i.texStorage2D(...arguments)}catch(k){gt("WebGLState:",k)}}function U(){try{i.texStorage3D(...arguments)}catch(k){gt("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){gt("WebGLState:",k)}}function J(){try{i.texImage3D(...arguments)}catch(k){gt("WebGLState:",k)}}function ye(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function pe(k,ue){u[k]!==ue&&(i.pixelStorei(k,ue),u[k]=ue)}function Ne(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function De(k){re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function le(k,ue){let ae=l.get(ue);ae===void 0&&(ae=new WeakMap,l.set(ue,ae));let Ae=ae.get(k);Ae===void 0&&(Ae=i.getUniformBlockIndex(ue,k.name),i.uniformBlockBinding(ue,Ae,Ae),ae.set(k,Ae))}function he(k,ue,ae){let ve=l.get(ue).get(k);c[ve]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ae),c[ve]=ae)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,q={},d={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,_=null,S=null,v=null,M=null,E=new qe(0,0,0),I=0,C=!1,T=null,N=null,O=null,L=null,D=null,W.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:fe,disable:Fe,bindFramebuffer:St,drawBuffers:je,useProgram:dt,setBlending:oe,setMaterial:de,setFlipSided:be,setCullFace:ge,setLineWidth:He,setPolygonOffset:Ge,setScissorTest:tt,activeTexture:mt,bindTexture:bt,unbindTexture:G,compressedTexImage2D:Vt,compressedTexImage3D:xt,texImage2D:w,texImage3D:J,pixelStorei:pe,getParameter:ye,updateUBOMapping:le,uniformBlockBinding:he,texStorage2D:ht,texStorage3D:U,texSubImage2D:wt,texSubImage3D:we,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ke,scissor:Ne,viewport:De,reset:Ee}}function g1(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,w){return g?new OffscreenCanvas(U,w):Mr("canvas")}function y(U,w,J){let ye=1,pe=ht(U);if((pe.width>J||pe.height>J)&&(ye=J/Math.max(pe.width,pe.height)),ye<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ne=Math.floor(ye*pe.width),De=Math.floor(ye*pe.height);d===void 0&&(d=m(Ne,De));let le=w?m(Ne,De):d;return le.width=Ne,le.height=De,le.getContext("2d").drawImage(U,0,0,Ne,De),rt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ne+"x"+De+")."),le}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function b(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(U,w,J,ye,pe,Ne=!1){if(U!==null){if(i[U]!==void 0)return i[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let De;ye&&(De=e.get("EXT_texture_norm16"),De||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===i.RED&&(J===i.FLOAT&&(le=i.R32F),J===i.HALF_FLOAT&&(le=i.R16F),J===i.UNSIGNED_BYTE&&(le=i.R8),J===i.UNSIGNED_SHORT&&De&&(le=De.R16_EXT),J===i.SHORT&&De&&(le=De.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.R8UI),J===i.UNSIGNED_SHORT&&(le=i.R16UI),J===i.UNSIGNED_INT&&(le=i.R32UI),J===i.BYTE&&(le=i.R8I),J===i.SHORT&&(le=i.R16I),J===i.INT&&(le=i.R32I)),w===i.RG&&(J===i.FLOAT&&(le=i.RG32F),J===i.HALF_FLOAT&&(le=i.RG16F),J===i.UNSIGNED_BYTE&&(le=i.RG8),J===i.UNSIGNED_SHORT&&De&&(le=De.RG16_EXT),J===i.SHORT&&De&&(le=De.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RG8UI),J===i.UNSIGNED_SHORT&&(le=i.RG16UI),J===i.UNSIGNED_INT&&(le=i.RG32UI),J===i.BYTE&&(le=i.RG8I),J===i.SHORT&&(le=i.RG16I),J===i.INT&&(le=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RGB8UI),J===i.UNSIGNED_SHORT&&(le=i.RGB16UI),J===i.UNSIGNED_INT&&(le=i.RGB32UI),J===i.BYTE&&(le=i.RGB8I),J===i.SHORT&&(le=i.RGB16I),J===i.INT&&(le=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),J===i.UNSIGNED_INT&&(le=i.RGBA32UI),J===i.BYTE&&(le=i.RGBA8I),J===i.SHORT&&(le=i.RGBA16I),J===i.INT&&(le=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&De&&(le=De.RGB16_EXT),J===i.SHORT&&De&&(le=De.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),w===i.RGBA){let he=Ne?wo:Ct.getTransfer(pe);J===i.FLOAT&&(le=i.RGBA32F),J===i.HALF_FLOAT&&(le=i.RGBA16F),J===i.UNSIGNED_BYTE&&(le=he===Ht?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&De&&(le=De.RGBA16_EXT),J===i.SHORT&&De&&(le=De.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function M(U,w){let J;return U?w===null||w===Fi||w===Oa?J=i.DEPTH24_STENCIL8:w===Kn?J=i.DEPTH32F_STENCIL8:w===Gr&&(J=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===Oa?J=i.DEPTH_COMPONENT24:w===Kn?J=i.DEPTH_COMPONENT32F:w===Gr&&(J=i.DEPTH_COMPONENT16),J}function E(U,w){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function I(U){let w=new WeakRef(U);n.get(U).__ref=w,p.add(w),x.register(U,w,w)}function C(U){let w=n.get(U).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function T(U){O(U.target)}function N(U){L(U.target)}function O(U){U.removeEventListener("dispose",T),C(U),H(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function L(U){U.removeEventListener("dispose",N),C(U),X(U)}function D(){for(let U of p){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):O(w))}p.clear(),u.clear()}function H(U){let w=n.get(U);if(w.__webglInit===void 0)return;let J=U.source,ye=f.get(J);if(ye){let pe=ye[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&P(U),Object.keys(ye).length===0&&f.delete(J)}n.remove(U)}function P(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let J=U.source,ye=f.get(J);delete ye[w.__cacheKey],r.memory.textures--}function X(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&O(J),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let Ne=0;Ne<w.__webglFramebuffer[pe].length;Ne++)i.deleteFramebuffer(w.__webglFramebuffer[pe][Ne]);else i.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[pe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ye=U.textures;for(let pe=0,Ne=ye.length;pe<Ne;pe++){let De=n.get(ye[pe]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),r.memory.textures--),n.remove(ye[pe])}n.remove(U)}let B=0;function z(){B=0}function q(){return B}function Q(U){B=U}function ce(){let U=B;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function W(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function re(U,w){let J=n.get(U);if(U.isVideoTexture&&Ot(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let ye=U.image;if(ye===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(J,U,w);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function xe(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){de(J,U,w);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function Le(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){de(J,U,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function fe(U,w){let J=n.get(U);if(U.version>0&&J.__version!==U.version){be(J,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let Fe={[Gs]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},St={[on]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},je={[i0]:i.NEVER,[qd]:i.ALWAYS,[s0]:i.LESS,[Xd]:i.LEQUAL,[a0]:i.EQUAL,[jd]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function dt(U,w){if(w.type===Kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===Vr||w.magFilter===Fa||w.magFilter===Ei||w.minFilter===xn||w.minFilter===Vr||w.minFilter===Fa||w.minFilter===Ei)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,St[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,St[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==Fa&&w.minFilter!==Ei||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(U,w){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",T),I(w));let ye=w.source,pe=f.get(ye);pe===void 0&&(pe={},f.set(ye,pe));let Ne=W(w);if(Ne!==U.__cacheKey){pe[Ne]===void 0&&(pe[Ne]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),pe[Ne].usedTimes++;let De=pe[U.__cacheKey];De!==void 0&&(pe[U.__cacheKey].usedTimes--,De.usedTimes===0&&P(w)),U.__cacheKey=Ne,U.__webglTexture=pe[Ne].texture}return J}function Y(U,w,J){return Math.floor(Math.floor(U/J)/w)}function oe(U,w,J,ye){let Ne=U.updateRanges;if(Ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,ye,w.data);else{Ne.sort((k,ue)=>k.start-ue.start);let De=0;for(let k=1;k<Ne.length;k++){let ue=Ne[De],ae=Ne[k],Ae=ue.start+ue.count,ve=Y(ae.start,w.width,4),Re=Y(ue.start,w.width,4);ae.start<=Ae+1&&ve===Re&&Y(ae.start+ae.count-1,w.width,4)===ve?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++De,Ne[De]=ae)}Ne.length=De+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,ue=Ne.length;k<ue;k++){let ae=Ne[k],Ae=Math.floor(ae.start/4),ve=Math.ceil(ae.count/4),Re=Ae%w.width,nt=Math.floor(Ae/w.width),Rt=ve,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,nt),t.texSubImage2D(i.TEXTURE_2D,0,Re,nt,Rt,_e,J,ye,w.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function de(U,w,J){let ye=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ye=i.TEXTURE_3D);let pe=ft(U,w),Ne=w.source;t.bindTexture(ye,U.__webglTexture,i.TEXTURE0+J);let De=n.get(Ne);if(Ne.version!==De.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=Ct.getPrimaries(Ct.workingColorSpace),lt=w.colorSpace===As?null:Ct.getPrimaries(w.colorSpace),Mt=w.colorSpace===As||_e===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let he=y(w.image,!1,s.maxTextureSize);he=Ke(w,he);let Ee=a.convert(w.format,w.colorSpace),k=a.convert(w.type),ue=v(w.internalFormat,Ee,k,w.normalized,w.colorSpace,w.isVideoTexture);dt(ye,w);let ae,Ae=w.mipmaps,ve=w.isVideoTexture!==!0,Re=De.__version===void 0||pe===!0,nt=Ne.dataReady,Rt=E(w,he);if(w.isDepthTexture)ue=M(w.format===ws,w.type),Re&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ue,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ue,he.width,he.height,0,Ee,k,null));else if(w.isDataTexture)if(Ae.length>0){ve&&Re&&t.texStorage2D(i.TEXTURE_2D,Rt,ue,Ae[0].width,Ae[0].height);for(let _e=0,lt=Ae.length;_e<lt;_e++)ae=Ae[_e],ve?nt&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,Ee,k,ae.data):t.texImage2D(i.TEXTURE_2D,_e,ue,ae.width,ae.height,0,Ee,k,ae.data);w.generateMipmaps=!1}else ve?(Re&&t.texStorage2D(i.TEXTURE_2D,Rt,ue,he.width,he.height),nt&&oe(w,he,Ee,k)):t.texImage2D(i.TEXTURE_2D,0,ue,he.width,he.height,0,Ee,k,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ue,Ae[0].width,Ae[0].height,he.depth);for(let _e=0,lt=Ae.length;_e<lt;_e++)if(ae=Ae[_e],w.format!==ri)if(Ee!==null)if(ve){if(nt)if(w.layerUpdates.size>0){let Mt=af(ae.width,ae.height,w.format,w.type);for(let ke of w.layerUpdates){let Ft=ae.data.subarray(ke*Mt/ae.data.BYTES_PER_ELEMENT,(ke+1)*Mt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ke,ae.width,ae.height,1,Ee,Ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,he.depth,Ee,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ue,ae.width,ae.height,he.depth,0,ae.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?nt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,he.depth,Ee,k,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ue,ae.width,ae.height,he.depth,0,Ee,k,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Re&&t.texStorage2D(i.TEXTURE_2D,Rt,ue,Ae[0].width,Ae[0].height);for(let _e=0,lt=Ae.length;_e<lt;_e++)ae=Ae[_e],w.format!==ri?Ee!==null?ve?nt&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,Ee,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ue,ae.width,ae.height,0,ae.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?nt&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,Ee,k,ae.data):t.texImage2D(i.TEXTURE_2D,_e,ue,ae.width,ae.height,0,Ee,k,ae.data)}else if(w.isDataArrayTexture)if(ve){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ue,he.width,he.height,he.depth),nt)if(w.layerUpdates.size>0){let _e=af(he.width,he.height,w.format,w.type);for(let lt of w.layerUpdates){let Mt=he.data.subarray(lt*_e/he.data.BYTES_PER_ELEMENT,(lt+1)*_e/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,he.width,he.height,1,Ee,k,Mt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,k,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,he.width,he.height,he.depth,0,Ee,k,he.data);else if(w.isData3DTexture)ve?(Re&&t.texStorage3D(i.TEXTURE_3D,Rt,ue,he.width,he.height,he.depth),nt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,k,he.data)):t.texImage3D(i.TEXTURE_3D,0,ue,he.width,he.height,he.depth,0,Ee,k,he.data);else if(w.isFramebufferTexture){if(Re)if(ve)t.texStorage2D(i.TEXTURE_2D,Rt,ue,he.width,he.height);else{let _e=he.width,lt=he.height;for(let Mt=0;Mt<Rt;Mt++)t.texImage2D(i.TEXTURE_2D,Mt,ue,_e,lt,0,Ee,k,null),_e>>=1,lt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),he.parentNode!==_e){_e.appendChild(he),u.add(w),_e.onpaint=lt=>{let Mt=lt.changedElements;for(let ke of u)Mt.includes(ke.image)&&(ke.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Mt=i.RGBA,ke=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Mt,ke,Ft,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(ve&&Re){let _e=ht(Ae[0]);t.texStorage2D(i.TEXTURE_2D,Rt,ue,_e.width,_e.height)}for(let _e=0,lt=Ae.length;_e<lt;_e++)ae=Ae[_e],ve?nt&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee,k,ae):t.texImage2D(i.TEXTURE_2D,_e,ue,Ee,k,ae);w.generateMipmaps=!1}else if(ve){if(Re){let _e=ht(he);t.texStorage2D(i.TEXTURE_2D,Rt,ue,_e.width,_e.height)}nt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,k,he)}else t.texImage2D(i.TEXTURE_2D,0,ue,Ee,k,he);b(w)&&w.mipmapsAutoUpdate===!0&&_(ye),De.__version=Ne.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function be(U,w,J){if(w.image.length!==6)return;let ye=ft(U,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let Ne=n.get(pe);if(pe.version!==Ne.__version||ye===!0){t.activeTexture(i.TEXTURE0+J);let De=Ct.getPrimaries(Ct.workingColorSpace),le=w.colorSpace===As?null:Ct.getPrimaries(w.colorSpace),he=w.colorSpace===As||De===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let ke=0;ke<6;ke++)!Ee&&!k?ue[ke]=y(w.image[ke],!0,s.maxCubemapSize):ue[ke]=k?w.image[ke].image:w.image[ke],ue[ke]=Ke(w,ue[ke]);let ae=ue[0],Ae=a.convert(w.format,w.colorSpace),ve=a.convert(w.type),Re=v(w.internalFormat,Ae,ve,w.normalized,w.colorSpace),nt=w.isVideoTexture!==!0,Rt=Ne.__version===void 0||ye===!0,_e=pe.dataReady,lt=E(w,ae);dt(i.TEXTURE_CUBE_MAP,w);let Mt;if(w.isDepthTexture){if(Re=M(w.format===ws,w.type),Rt)if(nt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ae.width,ae.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,ae.width,ae.height,0,Ae,ve,null)}else if(Ee){nt&&Rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Re,ae.width,ae.height);for(let ke=0;ke<6;ke++){Mt=ue[ke].mipmaps;for(let Ft=0;Ft<Mt.length;Ft++){let un=Mt[Ft];w.format!==ri?Ae!==null?nt?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft,0,0,un.width,un.height,Ae,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft,Re,un.width,un.height,0,un.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft,0,0,un.width,un.height,Ae,ve,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft,Re,un.width,un.height,0,Ae,ve,un.data)}}}else{if(Mt=w.mipmaps,nt&&Rt){Mt.length>0&&lt++;let ke=ht(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Re,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(k){nt?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ue[ke].width,ue[ke].height,Ae,ve,ue[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,ue[ke].width,ue[ke].height,0,Ae,ve,ue[ke].data);for(let Ft=0;Ft<Mt.length;Ft++){let Wi=Mt[Ft].image[ke].image;nt?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft+1,0,0,Wi.width,Wi.height,Ae,ve,Wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft+1,Re,Wi.width,Wi.height,0,Ae,ve,Wi.data)}}else{nt?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ae,ve,ue[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Re,Ae,ve,ue[ke]);for(let Ft=0;Ft<Mt.length;Ft++){let un=Mt[Ft];nt?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft+1,0,0,Ae,ve,un.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ft+1,Re,Ae,ve,un.image[ke])}}}b(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ne.__version=pe.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function ge(U,w,J,ye,pe,Ne){let De=a.convert(J.format,J.colorSpace),le=a.convert(J.type),he=v(J.internalFormat,De,le,J.normalized,J.colorSpace),Ee=n.get(w),k=n.get(J);if(k.__renderTarget=w,!Ee.__hasExternalTextures){let ue=Math.max(1,w.width>>Ne),ae=Math.max(1,w.height>>Ne);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ne,he,ue,ae,w.depth,0,De,le,null):t.texImage2D(pe,Ne,he,ue,ae,0,De,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),we(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,pe,k.__webglTexture,0,wt(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,pe,k.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(U,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let ye=w.depthTexture,pe=ye&&ye.isDepthTexture?ye.type:null,Ne=M(w.stencilBuffer,pe),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),Ne,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),Ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,U)}else{let ye=w.textures;for(let pe=0;pe<ye.length;pe++){let Ne=ye[pe],De=a.convert(Ne.format,Ne.colorSpace),le=a.convert(Ne.type),he=v(Ne.internalFormat,De,le,Ne.normalized,Ne.colorSpace);we(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),he,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(U,w,J){let ye=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(w.depthTexture);pe.__renderTarget=w;let Ne=ye?w.depthTexture.image[0]:w.depthTexture.image;(!pe.__webglTexture||Ne.width!==w.width||Ne.height!==w.height)&&(Ne.width=w.width,Ne.height=w.height,w.depthTexture.needsUpdate=!0),ye?fe(w.depthTexture,0):re(w.depthTexture,0);let De=pe.__webglTexture,le=wt(w),he=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ee=w.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===gs)we(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,he,De,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,he,De,0);else if(w.depthTexture.format===ws)we(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,he,De,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,he,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(U){let w=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let ye=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ye){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ye.removeEventListener("dispose",pe)};ye.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=ye}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)Ge(w.__webglFramebuffer[ye],U,ye);else U.texture.mipmaps.length>0?Ge(w.__webglFramebuffer[0],U,0):Ge(w.__webglFramebuffer,U,0);else if(J){w.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ye]),w.__webglDepthbuffer[ye]===void 0)w.__webglDepthbuffer[ye]=i.createRenderbuffer(),He(w.__webglDepthbuffer[ye],U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=w.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ne)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),He(w.__webglDepthbuffer,U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(U,w,J){let ye=n.get(U);w!==void 0&&ge(ye.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&tt(U)}function bt(U){let w=U.texture,J=n.get(U),ye=n.get(w);U.addEventListener("dispose",N),I(U);let pe=U.textures,Ne=U.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=w.version,r.memory.textures++),Ne){J.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){J.__webglFramebuffer[le]=[];for(let he=0;he<w.mipmaps.length;he++)J.__webglFramebuffer[le][he]=i.createFramebuffer()}else J.__webglFramebuffer[le]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)J.__webglFramebuffer[le]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(De)for(let le=0,he=pe.length;le<he;le++){let Ee=n.get(pe[le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(U.samples>0&&we(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let le=0;le<pe.length;le++){let he=pe[le];J.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[le]);let Ee=a.convert(he.format,he.colorSpace),k=a.convert(he.type),ue=v(he.internalFormat,Ee,k,he.normalized,he.colorSpace,U.isXRRenderTarget===!0),ae=wt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ue,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,J.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),He(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),dt(i.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ge(J.__webglFramebuffer[le][he],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else ge(J.__webglFramebuffer[le],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);b(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(De){for(let le=0,he=pe.length;le<he;le++){let Ee=pe[le],k=n.get(Ee),ue=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,k.__webglTexture),dt(ue,Ee),ge(J.__webglFramebuffer,U,Ee,i.COLOR_ATTACHMENT0+le,ue,0),b(Ee)&&_(ue)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ye.__webglTexture),dt(le,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ge(J.__webglFramebuffer[he],U,w,i.COLOR_ATTACHMENT0,le,he);else ge(J.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,le,0);b(w)?_(le):w.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&tt(U)}function G(U){let w=U.textures;for(let J=0,ye=w.length;J<ye;J++){let pe=w[J];if(b(pe)&&pe.mipmapsAutoUpdate===!0){let Ne=S(U),De=n.get(pe).__webglTexture;t.bindTexture(Ne,De),_(Ne),t.unbindTexture()}}}let Vt=[];function xt(U){if(U.samples>0){if(we(U)===!1){let w=U.textures,J=U.width,ye=U.height,pe=i.COLOR_BUFFER_BIT,Ne=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(U),le=w.length>1;if(le)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let k=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,J,ye,0,0,J,ye,pe,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Vt.push(Ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let k=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(U){return Math.min(s.maxSamples,U.samples)}function we(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ot(U){let w=r.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function Ke(U,w){let J=U.colorSpace,ye=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Yn&&J!==As&&(Ct.getTransfer(J)===Ht?(ye!==ri||pe!==ai)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",J)),w}function ht(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=z,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=re,this.setTexture2DArray=xe,this.setTexture3D=Le,this.setTextureCube=fe,this.rebindTextures=mt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=we,this.dispose=D}function b1(i,e){function t(n,s=As){let a,r=Ct.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bd)return i.BYTE;if(n===kd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Vd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===ri)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===dh)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===dc||n===fc||n===pc||n===mc)if(r===Ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===bh||n===xh||n===yh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===gh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===Mh||n===vh||n===Sh||n===Eh||n===gc||n===Th)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===_h||n===Mh)return r===Ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sh)return a.COMPRESSED_R11_EAC;if(n===Eh)return a.COMPRESSED_SIGNED_R11_EAC;if(n===gc)return a.COMPRESSED_RG11_EAC;if(n===Th)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wh||n===Ah||n===Rh||n===Ih||n===Ch||n===Ph||n===Nh||n===Lh||n===Dh||n===Uh||n===Fh||n===Oh||n===Bh||n===kh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===wh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ch)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return r===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===zh||n===Vh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Hh)return r===Ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===Wh||n===bc||n===Xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Gh)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:x1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends qi{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new yf,m={},y=t.getContextAttributes(),b=null,_=null,S=[],v=[],M=new me,E=null,I=null,C=new bn;C.viewport=new jt;let T=new bn;T.viewport=new jt;let N=[C,T],O=new ih,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let re=S[W];return re===void 0&&(re=new Tr,S[W]=re),re.getTargetRaySpace()},this.getControllerGrip=function(W){let re=S[W];return re===void 0&&(re=new Tr,S[W]=re),re.getGripSpace()},this.getHand=function(W){let re=S[W];return re===void 0&&(re=new Tr,S[W]=re),re.getHandSpace()};function H(W){let re=v.indexOf(W.inputSource);if(re===-1)return;let xe=S[re];xe!==void 0&&(xe.update(W.inputSource,W.frame,l||r),xe.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",X);for(let W=0;W<S.length;W++){let re=v[W];re!==null&&(v[W]=null,S[W].disconnect(re))}L=null,D=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",P),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Le=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?ws:gs,Le=y.stencil?Oa:Fi);let Fe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new rn(d.textureWidth,d.textureHeight,{format:ri,type:ai,depthTexture:new xs(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new rn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(W){for(let re=0;re<W.removed.length;re++){let xe=W.removed[re],Le=v.indexOf(xe);Le>=0&&(v[Le]=null,S[Le].disconnect(xe))}for(let re=0;re<W.added.length;re++){let xe=W.added[re],Le=v.indexOf(xe);if(Le===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=v.length){v.push(xe),Le=Fe;break}else if(v[Fe]===null){v[Fe]=xe,Le=Fe;break}if(Le===-1)break}let fe=S[Le];fe&&fe.connect(xe)}}function B(W,re){re===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(re.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let re=W.near,xe=W.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),O.near=T.near=C.near=re,O.far=T.far=C.far=xe,(L!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,D=O.far),O.layers.mask=W.layers.mask|6,C.layers.mask=O.layers.mask&-5,T.layers.mask=O.layers.mask&-3;let Le=W.parent,fe=O.cameras;B(O,Le);for(let Fe=0;Fe<fe.length;Fe++)B(fe[Fe],Le);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),z(W,O,Le)};function z(W,re,xe){xe===null?W.matrix.copy(re.matrixWorld):(W.matrix.copy(xe.matrixWorld),W.matrix.invert(),W.matrix.multiply(re.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let q=null;function Q(W,re){if(h=re.getViewerPose(l||r),p=re,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Le=!1;xe.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let je=0;je<xe.length;je++){let dt=xe[je],ft=null;if(f!==null)ft=f.getViewport(dt);else{let oe=u.getViewSubImage(d,dt);ft=oe.viewport,je===0&&(e.setRenderTargetTextures(_,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(_))}let Y=N[je];Y===void 0&&(Y=new bn,Y.layers.enable(je),Y.viewport=new jt,N[je]=Y),Y.matrix.fromArray(dt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(dt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ft.x,ft.y,ft.width,ft.height),je===0&&(O.matrix.copy(Y.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(Y)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let je=u.getDepthInformation(xe[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<xe.length;je++){let dt=xe[je].camera;if(dt){let ft=m[dt];ft||(ft=new ko,m[dt]=ft);let Y=u.getCameraImage(dt);ft.sourceTexture=Y}}}}for(let xe=0;xe<S.length;xe++){let Le=v[xe],fe=S[xe];Le!==null&&fe!==void 0&&fe.update(Le,re,l||r)}q&&q(W,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let ce=new z0;ce.setAnimationLoop(Q),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},_1=new Be,Z0=new vt;Z0.set(-1,0,0,0,1,0,0,0,1);function M1(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Z0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v1(i,e,t,n){let s={},a={};function r(y,b){let _=b.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(p(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let v=e.render.frame;a[y.id]!==v&&(l(y),a[y.id]=v)}function c(y){let b=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,M=_.length;v<M;v++){let E=_[v];if(Array.isArray(E))for(let I=0,C=E.length;I<C;I++)h(E[I],v,I,S);else h(E,v,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,_,S){if(d(y,b,_,S)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let E=0;for(let I=0;I<M.length;I++){let C=M[I],T=x(C,!0);u(C,y.__data,E),E+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function u(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function d(y,b,_,S){let v=y.value,M=b+"_"+_;if(Array.isArray(v)){S[M]===void 0&&(S[M]=[]);let E=S[M],I=!1;for(let C=0;C<v.length;C++)f(v[C],E,C)===!0&&(I=!0);return I}return f(v,S,M)}function f(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let S=b[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,_=0,S=16;for(let M=0,E=b.length;M<E;M++){let I=Array.isArray(b[M])?b[M]:[b[M]];for(let C=0,T=I.length;C<T;C++){let N=I[C],O=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(b[M])||Array.isArray(N.value),D=_;for(let P=0,X=O.length;P<X;P++){let B=O[P],z=x(B,L),q=_%S,Q=q%z.boundary,ce=q+Q;_+=Q,ce!==0&&S-ce<z.storage&&(_+=S-ce),P===0&&(D=_),_+=z.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((_-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}let v=_%S;return v>0&&(_+=S-v),y.__size=_,y.__cache={},this}function x(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:m}}var S1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function E1(){return Qi===null&&(Qi=new qs(S1,16,16,Qs,mn),Qi.name="DFG_LUT",Qi.minFilter=xn,Qi.magFilter=xn,Qi.wrapS=yi,Qi.wrapT=yi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Kh=class{constructor(e={}){let{canvas:t=c0(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ai}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=f,g=new Set([mh,ph,fh]),m=new Set([ai,Fi,Gr,Oa,hh,uh]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,v=null,M=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,N=null,O=null,L=null,D=null;this._outputColorSpace=nn;let H=0,P=0,X=null,B=-1,z=null,q=new jt,Q=new jt,ce=null,W=new qe(0),re=0,xe=t.width,Le=t.height,fe=1,Fe=null,St=null,je=new jt(0,0,xe,Le),dt=new jt(0,0,xe,Le),ft=!1,Y=new Ys,oe=new Hl,de=!1,be=!1,ge=new Be,He=new R,Ge=new jt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function bt(){return X===null?fe:1}let G=n;function Vt(A,V){return t.getContext(A,V)}let xt,wt,we,Ot,Ke,ht,U,w,J,ye,pe,Ne,De,le,he,Ee,k,ue,ae,Ae,ve,Re,nt;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),G===null){let V="webgl2";if(G=Vt(V,A),G===null)throw Vt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(A){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),gt("WebGLRenderer: "+A.message),A}function Rt(){xt=new UM(G),xt.init(),ve=new b1(G,xt),wt=new EM(G,xt,e,ve),we=new m1(G,xt),wt.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),O=G.createFramebuffer(),L=G.createFramebuffer(),D=G.createFramebuffer(),Ot=new BM(G),Ke=new t1,ht=new g1(G,xt,we,Ke,wt,ve,Ot),U=new DM(C),w=new Hx(G),Re=new vM(G,w),J=new FM(G,w,Ot,Re),ye=new HM(G,J,w,Re,Ot),ue=new kM(G,wt,ht),he=new TM(Ke),pe=new e1(C,U,xt,wt,Re,he),Ne=new M1(C,Ke),De=new i1,le=new l1(xt),k=new MM(C,U,we,ye,p,c),Ee=new p1(C,ye,wt),nt=new v1(G,Ot,wt,we),ae=new SM(G,xt,Ot),Ae=new OM(G,xt,Ot),Ot.programs=pe.programs,C.capabilities=wt,C.extensions=xt,C.properties=Ke,C.renderLists=De,C.shadowMap=Ee,C.state=we,C.info=Ot}x!==ai&&(I=new VM(x,t.width,t.height,o,s,a));let _e=new _f(C,G);this.xr=_e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(xe,Le,!1))},this.getSize=function(A){return A.set(xe,Le)},this.setSize=function(A,V,te=!0){if(_e.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Le=V,t.width=Math.floor(A*fe),t.height=Math.floor(V*fe),te===!0&&(t.style.width=A+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(xe*fe,Le*fe).floor()},this.setDrawingBufferSize=function(A,V,te){xe=A,Le=V,fe=te,t.width=Math.floor(A*te),t.height=Math.floor(V*te),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===ai){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(je)},this.setViewport=function(A,V,te,Z){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,V,te,Z),we.viewport(q.copy(je).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,V,te,Z){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,V,te,Z),we.scissor(Q.copy(dt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){we.setScissorTest(ft=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,te=!0){let Z=0;if(A){let $=!1;if(X!==null){let Se=X.texture.format;$=g.has(Se)}if($){let Se=X.texture.type,Je=m.has(Se),Ie=k.getClearColor(),ze=k.getClearAlpha(),$e=Ie.r,yt=Ie.g,Ut=Ie.b;Je?(y[0]=$e,y[1]=yt,y[2]=Ut,y[3]=ze,G.clearBufferuiv(G.COLOR,0,y)):(b[0]=$e,b[1]=yt,b[2]=Ut,b[3]=ze,G.clearBufferiv(G.COLOR,0,b))}else Z|=G.COLOR_BUFFER_BIT}V&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),k.dispose(),De.dispose(),le.dispose(),ht.dispose(),Ke.dispose(),U.dispose(),ye.dispose(),J.dispose(),Re.dispose(),nt.dispose(),pe.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ya),_e.removeEventListener("sessionend",ha),ti.stop()};function lt(A){A.preventDefault(),Ao("WebGLRenderer: Context Lost."),T=!0}function Mt(){Ao("WebGLRenderer: Context Restored."),T=!1;let A=Ot.autoReset,V=Ee.enabled,te=Ee.autoUpdate,Z=Ee.needsUpdate,$=Ee.type;Rt(),Ot.autoReset=A,Ee.enabled=V,Ee.autoUpdate=te,Ee.needsUpdate=Z,Ee.type=$}function ke(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){let V=A.target;V.removeEventListener("dispose",Ft),un(V)}function un(A){Wi(A),Ke.remove(A)}function Wi(A){let V=Ke.get(A).programs;V!==void 0&&(V.forEach(function(te){pe.releaseProgram(te)}),A.isShaderMaterial&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,te,Z,$,Se){V===null&&(V=tt);let Je=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ie=Fs(A,V,te,Z,$);we.setMaterial(Z,Je);let ze=te.index,$e=1;if(Z.wireframe===!0){if(ze=J.getWireframeAttribute(te),ze===void 0)return;$e=2}let yt=te.drawRange,Ut=te.attributes.position,F=yt.start*$e,j=(yt.start+yt.count)*$e;Se!==null&&(F=Math.max(F,Se.start*$e),j=Math.min(j,(Se.start+Se.count)*$e)),ze!==null?(F=Math.max(F,0),j=Math.min(j,ze.count)):Ut!=null&&(F=Math.max(F,0),j=Math.min(j,Ut.count));let ne=j-F;if(ne<0||ne===1/0)return;Re.setup($,Z,Ie,te,ze);let ee,ie=ae;if(ze!==null&&(ee=w.get(ze),ie=Ae,ie.setIndex(ee)),$.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*bt()),ie.setMode(G.LINES)):ie.setMode(G.TRIANGLES);else if($.isLine){let se=Z.linewidth;se===void 0&&(se=1),we.setLineWidth(se*bt()),$.isLineSegments?ie.setMode(G.LINES):$.isLineLoop?ie.setMode(G.LINE_LOOP):ie.setMode(G.LINE_STRIP)}else $.isPoints?ie.setMode(G.POINTS):$.isSprite&&ie.setMode(G.TRIANGLES);if($.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let se=$._multiDrawStarts,K=$._multiDrawCounts,Ue=$._multiDrawCount,Ce=ze?w.get(ze).bytesPerElement:1,Ye=Ke.get(Z).currentProgram.getUniforms();for(let Oe=0;Oe<Ue;Oe++)Ye.setValue(G,"_gl_DrawID",Oe),ie.render(se[Oe]/Ce,K[Oe])}else if($.isInstancedMesh)ie.renderInstances(F,ne,$.count);else if(te.isInstancedBufferGeometry){let se=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,K=Math.min(te.instanceCount,se);ie.renderInstances(F,ne,K)}else ie.render(F,ne)};function Wt(A,V,te,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),de===!0&&he.setState(A,te,!1),A.transparent===!0&&A.side===cn&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,rs(A,V,Z),A.side=Zi,A.needsUpdate=!0,rs(A,V,Z),A.side=cn):rs(A,V,Z)}this.compile=function(A,V,te=null){te===null&&(te=A),N!==null&&N.renderStart(A,V,te),v=le.get(te),v.init(V),E.push(v),te.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),A!==te&&A.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),be=this.localClippingEnabled,de=he.init(this.clippingPlanes,be),de===!0&&he.setGlobalState(this.clippingPlanes,V),N!==null&&Ee.render(v.state.shadowsArray,te,V);let Z=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Se=$.material;if(Se)if(Array.isArray(Se))for(let Je=0;Je<Se.length;Je++){let Ie=Se[Je];Wt(Ie,te,V,$),Z.add(Ie)}else Wt(Se,te,V,$),Z.add(Se)}),v=E.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,V,te=null){let Z=this.compile(A,V,te);return new Promise($=>{function Se(){if(Z.forEach(function(Je){let ze=Ke.get(Je).currentProgram;(ze===void 0||ze.isReady())&&Z.delete(Je)}),Z.size===0){$(A);return}setTimeout(Se,10)}xt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let la=null;function Pu(A){la&&la(A)}function Ya(){ti.stop()}function ha(){ti.start()}let ti=new z0;ti.setAnimationLoop(Pu),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(A){la=A,_e.setAnimationLoop(A),A===null?ti.stop():ti.start()},_e.addEventListener("sessionstart",Ya),_e.addEventListener("sessionend",ha),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;N!==null&&N.renderStart(A,V);let te=_e.enabled===!0&&_e.isPresenting===!0,Z=I!==null&&(X===null||te)&&I.begin(C,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,V,X),v=le.get(A,E.length),v.init(V),v.state.textureUnits=ht.getTextureUnits(),E.push(v),ge.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?oe.setFromArrayCamera(V):Y.setFromProjectionMatrix(ge,_i,V.reversedDepth),be=this.localClippingEnabled,de=he.init(this.clippingPlanes,be),S=De.get(A,M.length),S.init(),M.push(S),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Je=C.xr.getDepthSensingMesh();Je!==null&&Ka(Je,V,-1/0,C.sortObjects)}Ka(A,V,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(v.state.lightsArray),C.sortObjects===!0&&S.sort(Fe,St),mt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,mt&&k.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&he.beginShadows();let $=v.state.shadowsArray;if(Ee.render($,A,V),de===!0&&he.endShadows(),(Z&&I.hasRenderPass())===!1){let Je=S.opaque,Ie=S.transmissive;if(v.setupLights(),V.isArrayCamera){let ze=V.cameras;if(Ie.length>0)for(let $e=0,yt=ze.length;$e<yt;$e++){let Ut=ze[$e];qc(Je,Ie,A,Ut)}mt&&k.render(A);for(let $e=0,yt=ze.length;$e<yt;$e++){let Ut=ze[$e];Nu(S,A,Ut,Ut.viewport)}}else Ie.length>0&&qc(Je,Ie,A,V),mt&&k.render(A),Nu(S,A,V)}X!==null&&P===0&&(ht.updateMultisampleRenderTarget(X),ht.updateRenderTargetMipmap(X)),Z&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,V),Re.resetDefaultState(),B=-1,z=null,E.pop(),E.length>0?(v=E[E.length-1],ht.setTextureUnits(v.state.textureUnits),de===!0&&he.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,N!==null&&N.renderEnd()};function Ka(A,V,te,Z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Je=V.isArrayCamera?oe:Y;if(!A.frustumCulled||A.intersectsFrustum(Je)){Z&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let Ie=ye.update(A),ze=A.material;ze.visible&&S.push(A,Ie,ze,te,Ge.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Je=V.isArrayCamera?oe:Y;if(!A.frustumCulled||A.intersectsFrustum(Je)){let Ie=ye.update(A),ze=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ge.copy(Ie.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(ze)){let $e=Ie.groups;for(let yt=0,Ut=$e.length;yt<Ut;yt++){let F=$e[yt],j=ze[F.materialIndex];j&&j.visible&&S.push(A,Ie,j,te,Ge.z,F,V)}}else ze.visible&&S.push(A,Ie,ze,te,Ge.z,null,V)}}}let Se=A.children;for(let Je=0,Ie=Se.length;Je<Ie;Je++)Ka(Se[Je],V,te,Z)}function Nu(A,V,te,Z){let{opaque:$,transmissive:Se,transparent:Je}=A;v.setupLightsView(te),de===!0&&he.setGlobalState(C.clippingPlanes,te),Z&&we.viewport(q.copy(Z)),$.length>0&&ua($,V,te),Se.length>0&&ua(Se,V,te),Je.length>0&&ua(Je,V,te),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function qc(A,V,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let F=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new rn(1,1,{generateMipmaps:!0,type:F?mn:ai,minFilter:Ei,samples:Math.max(4,wt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Se=v.state.transmissionRenderTarget[Z.id],Je=Z.viewport||q;Se.setSize(Je.z*C.transmissionResolutionScale,Je.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),ze=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(W),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),mt&&k.render(te);let yt=C.toneMapping;C.toneMapping=$i;let Ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),de===!0&&he.setGlobalState(C.clippingPlanes,Z),ua(A,te,Z),ht.updateMultisampleRenderTarget(Se),ht.updateRenderTargetMipmap(Se),xt.has("WEBGL_multisampled_render_to_texture")===!1){let F=!1;for(let j=0,ne=V.length;j<ne;j++){let ee=V[j],{object:ie,geometry:se,material:K,group:Ue}=ee;if(K.side===cn&&ie.layers.test(Z.layers)){let Ce=K.side;K.side=Dn,K.needsUpdate=!0,as(ie,te,Z,se,K,Ue),K.side=Ce,K.needsUpdate=!0,F=!0}}F===!0&&(ht.updateMultisampleRenderTarget(Se),ht.updateRenderTargetMipmap(Se))}C.setRenderTarget(Ie,ze,$e),C.setClearColor(W,re),Ut!==void 0&&(Z.viewport=Ut),C.toneMapping=yt}function ua(A,V,te){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Se=A.length;$<Se;$++){let Je=A[$],{object:Ie,geometry:ze,group:$e}=Je,yt=Je.material;yt.allowOverride===!0&&Z!==null&&(yt=Z),Ie.layers.test(te.layers)&&as(Ie,V,te,ze,yt,$e)}}function as(A,V,te,Z,$,Se){N!==null&&$.isNodeMaterial&&N.setObject(A,$),A.onBeforeRender(C,V,te,Z,$,Se),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,V,te,Z,A,Se),$.transparent===!0&&$.side===cn&&$.forceSinglePass===!1?($.side=Dn,$.needsUpdate=!0,C.renderBufferDirect(te,V,Z,$,A,Se),$.side=Zi,$.needsUpdate=!0,C.renderBufferDirect(te,V,Z,$,A,Se),$.side=cn):C.renderBufferDirect(te,V,Z,$,A,Se),A.onAfterRender(C,V,te,Z,$,Se)}function Us(A){let V=0;for(let te of A)te.texture!==null&&V++;return V}function rs(A,V,te){V.isScene!==!0&&(V=tt);let Z=Ke.get(A),$=v.state.lights,Se=v.state.shadowsArray,Je=$.state.version,Ie=pe.getParameters(A,$.state,Se,V,te,v.state.lightProbeGridArray),ze=pe.getProgramCacheKey(Ie),$e=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=U.get(A.envMap||Z.environment,yt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",Ft),$e=new Map,Z.programs=$e,Z.programVariants=new Map);let Ut=$e.get(ze);if(Ut!==void 0){if(Z.currentProgram===Ut&&Z.lightsStateVersion===Je)return da(A,Ie),Ut}else Ie.uniforms=pe.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,te,Ie),A.onBeforeCompile(Ie,C),Ut=pe.acquireProgram(Ie,ze),$e.set(ze,Ut),Z.uniforms=Ie.uniforms;let F=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(F.clippingPlanes=he.uniform),da(A,Ie),Z.needsLights=pa(A),Z.lightsStateVersion=Je,Z.needsLights&&(F.ambientLightColor.value=$.state.ambient,F.lightProbe.value=$.state.probe,F.sunLights.value=$.state.sun,F.sunLightShadows.value=$.state.sunShadow,F.directionalLights.value=$.state.directional,F.directionalLightShadows.value=$.state.directionalShadow,F.spotLights.value=$.state.spot,F.spotLightShadows.value=$.state.spotShadow,F.rectAreaLights.value=$.state.rectArea,F.ltc_1.value=$.state.rectAreaLTC1,F.ltc_2.value=$.state.rectAreaLTC2,F.pointLights.value=$.state.point,F.pointLightShadows.value=$.state.pointShadow,F.hemisphereLights.value=$.state.hemi,F.sunShadowMatrix.value=$.state.sunShadowMatrix,F.sunShadowCascade.value=$.state.sunShadowCascade,F.directionalShadowMatrix.value=$.state.directionalShadowMatrix,F.spotLightMatrix.value=$.state.spotLightMatrix,F.spotLightMap.value=$.state.spotLightMap,F.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Us(v.state.lightProbeGridArray),Z.currentProgram=Ut,Z.uniformsList=null,Ut}function Ja(A,V,te,Z,$){let Se=Ke.get(A),Je=Se.currentProgram.id+","+Z+","+$,Ie=Se.programVariants.get(Je);return Ie===void 0?(Ie=rs(A,V,te),Se.programVariants.set(Je,Ie)):(Se.currentProgram=Ie,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=$),Ie}function Lu(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=jr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function da(A,V){let te=Ke.get(A);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Fs(A,V,te,Z,$){V.isScene!==!0&&(V=tt),ht.resetTextureUnits();let Se=V.fog,Je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ie=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ct.workingColorSpace,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,$e=U.get(Z.envMap||Je,ze),yt=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ut=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),F=!!te.morphAttributes.position,j=!!te.morphAttributes.normal,ne=!!te.morphAttributes.color,ee=$i;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ee=C.toneMapping);let ie=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,se=ie!==void 0?ie.length:0,K=Ke.get(Z),Ue=v.state.lights;if(de===!0&&(be===!0||A!==z)){let it=A===z&&Z.id===B;he.setState(Z,A,it)}let Ce=!1,Ye=!1;Z.version===K.__version?K.needsLights&&K.lightsStateVersion!==Ue.state.version||$.isBatchedMesh&&K.batching===!1||!$.isBatchedMesh&&K.batching===!0||$.isBatchedMesh&&K.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&K.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&K.instancing===!1||!$.isInstancedMesh&&K.instancing===!0||$.isSkinnedMesh&&K.skinning===!1||!$.isSkinnedMesh&&K.skinning===!0||$.isInstancedMesh&&K.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&K.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&K.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&K.instancingMorph===!1&&$.morphTexture!==null||K.envMap!==$e||Z.fog===!0&&K.fog!==Se||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==he.numPlanes||K.numIntersection!==he.numIntersection)||K.vertexAlphas!==yt||K.vertexTangents!==Ut||K.morphTargets!==F||K.morphNormals!==j||K.morphColors!==ne||K.morphTargetsCount!==se||K.numLightProbeGrids!==Us(v.state.lightProbeGridArray)?Ce=!0:(K.outputColorSpace!==Ie||K.toneMapping!==ee)&&(Ye=!0):(Ce=!0,K.__version=Z.version);let Oe=K.currentProgram;(Ce===!0||Ye===!0)&&(Oe=Ye===!0?Ja(Z,V,$,Ie,ee):rs(Z,V,$),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,Oe,K));let pt=!1,Xe=!1,ot=!1,We=Oe.getUniforms(),ct=K.uniforms;if(we.useProgram(Oe.program)&&(pt=!0,Xe=!0,ot=!0),Z.id!==B&&(B=Z.id,Xe=!0),pt||z!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),We.setValue(G,"projectionMatrix",A.projectionMatrix),We.setValue(G,"viewMatrix",A.matrixWorldInverse);let _t=We.map.cameraPosition;_t!==void 0&&_t.setValue(G,He.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&We.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&We.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Xe=!0,ot=!0)}if(K.needsLights&&(Ue.state.sunShadowMap.length>0&&We.setValue(G,"sunShadowMap",Ue.state.sunShadowMap,ht),Ue.state.directionalShadowMap.length>0&&We.setValue(G,"directionalShadowMap",Ue.state.directionalShadowMap,ht),Ue.state.spotShadowMap.length>0&&We.setValue(G,"spotShadowMap",Ue.state.spotShadowMap,ht),Ue.state.pointShadowMap.length>0&&We.setValue(G,"pointShadowMap",Ue.state.pointShadowMap,ht)),$.isSkinnedMesh){We.setOptional(G,$,"bindMatrix"),We.setOptional(G,$,"bindMatrixInverse");let it=$.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),We.setValue(G,"boneTexture",it.boneTexture,ht))}$.isBatchedMesh&&(We.setOptional(G,$,"batchingTexture"),We.setValue(G,"batchingTexture",$._matricesTexture,ht),We.setOptional(G,$,"batchingIdTexture"),We.setValue(G,"batchingIdTexture",$._indirectTexture,ht),We.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&We.setValue(G,"batchingColorTexture",$._colorsTexture,ht));let at=te.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&ue.update($,te,Oe),(Xe||K.receiveShadow!==$.receiveShadow)&&(K.receiveShadow=$.receiveShadow,We.setValue(G,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(ct.envMapIntensity.value=V.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=E1()),Xe){if(We.setValue(G,"toneMappingExposure",C.toneMappingExposure),K.needsLights&&fa(ct,ot),Se&&Z.fog===!0&&Ne.refreshFogUniforms(ct,Se),Ne.refreshMaterialUniforms(ct,Z,fe,Le,v.state.transmissionRenderTarget[A.id]),K.needsLights&&K.numLightProbeGrids>0){let it=_,_t=0;for(let qt of v.state.lightProbeGridArray)qt.texture!==null&&(it.textures[_t]=qt.texture,it.min[_t]=qt.boundingBox.min,it.max[_t]=qt.boundingBox.max,it.resolution[_t]=qt.resolution,_t++);for(let qt in it)it[qt].length=_t;ct.probesSH.value=it.textures,ct.probesMin.value=it.min,ct.probesMax.value=it.max,ct.probesResolution.value=it.resolution}jr.upload(G,Lu(K),ct,ht)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(jr.upload(G,Lu(K),ct,ht),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&We.setValue(G,"center",$.center),We.setValue(G,"modelViewMatrix",$.modelViewMatrix),We.setValue(G,"normalMatrix",$.normalMatrix),We.setValue(G,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let it=Z.uniformsGroups;for(let _t=0,qt=it.length;_t<qt;_t++){let Me=it[_t];nt.update(Me,Oe),nt.bind(Me,Oe)}}return Oe}function fa(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function pa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,V,te){let Z=Ke.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ke.get(A.texture).__webglTexture=V,Ke.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let te=Ke.get(A);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,te=0){X=A,H=V,P=te;let Z=null,$=!1,Se=!1;if(A){let Ie=Ke.get(A);if(Ie.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest,we.viewport(q),we.scissor(Q),we.setScissorTest(ce),B=-1;return}else if(Ie.__webglFramebuffer===void 0)ht.setupRenderTarget(A);else if(Ie.__hasExternalTextures)ht.rebindTextures(A,Ke.get(A.texture).__webglTexture,Ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let yt=A.depthTexture;if(Ie.__boundDepthTexture!==yt){if(yt!==null&&Ke.has(yt)&&(A.width!==yt.image.width||A.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Se=!0);let $e=Ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?Z=$e[V][te]:Z=$e[V],$=!0):A.samples>0&&ht.useMultisampledRTT(A)===!1?Z=Ke.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?Z=$e[te]:Z=$e,q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest}else q.copy(je).multiplyScalar(fe).floor(),Q.copy(dt).multiplyScalar(fe).floor(),ce=ft;if(te!==0&&(Z=O),we.bindFramebuffer(G.FRAMEBUFFER,Z)&&we.drawBuffers(A,Z),we.viewport(q),we.scissor(Q),we.setScissorTest(ce),$){let Ie=Ke.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ie.__webglTexture,te)}else if(Se){let Ie=V;for(let ze=0;ze<A.textures.length;ze++){let $e=Ke.get(A.textures[ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ze,$e.__webglTexture,te,Ie)}}else if(A!==null&&te!==0){let Ie=Ke.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,te)}B=-1};function Yc(A){let V=Ke.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=wt.textureFormatReadable(A.format),V.__typeReadable=wt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,te,Z,$,Se,Je,Ie=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je],Array.isArray(ze)&&(ze=ze[0])),ze){we.bindFramebuffer(G.FRAMEBUFFER,ze);try{let $e=A.textures[Ie],yt=$e.format,Ut=$e.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let F=Yc($e);if(F.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(F.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Z&&te>=0&&te<=A.height-$&&G.readPixels(V,te,Z,$,ve.convert(yt),ve.convert(Ut),Se)}finally{let $e=X!==null?Ke.get(X).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,V,te,Z,$,Se,Je,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je],Array.isArray(ze)&&(ze=ze[0])),ze)if(V>=0&&V<=A.width-Z&&te>=0&&te<=A.height-$){we.bindFramebuffer(G.FRAMEBUFFER,ze);let $e=A.textures[Ie],yt=$e.format,Ut=$e.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let F=Yc($e);if(F.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(F.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let j=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,j),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(V,te,Z,$,ve.convert(yt),ve.convert(Ut),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let ne=X!==null?Ke.get(X).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,ne);let ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await h0(G,ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,j),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(j),G.deleteSync(ee),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,te=0){let Z=Math.pow(2,-te),$=Math.floor(A.image.width*Z),Se=Math.floor(A.image.height*Z),Je=V!==null?V.x:0,Ie=V!==null?V.y:0;ht.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,te,0,0,Je,Ie,$,Se),we.unbindTexture()},this.copyTextureToTexture=function(A,V,te=null,Z=null,$=0,Se=0){let Je,Ie,ze,$e,yt,Ut,F,j,ne,ee=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(te!==null)Je=te.max.x-te.min.x,Ie=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,yt=te.min.y,Ut=te.isBox3?te.min.z:0;else{let We=Math.pow(2,-$);Je=Math.floor(ee.width*We),Ie=Math.floor(ee.height*We),A.isDataArrayTexture?ze=ee.depth:A.isData3DTexture?ze=Math.floor(ee.depth*We):ze=1,$e=0,yt=0,Ut=0}Z!==null?(F=Z.x,j=Z.y,ne=Z.z):(F=0,j=0,ne=0);let ie=ve.convert(V.format),se=ve.convert(V.type),K;V.isData3DTexture?(ht.setTexture3D(V,0),K=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ht.setTexture2DArray(V,0),K=G.TEXTURE_2D_ARRAY):(ht.setTexture2D(V,0),K=G.TEXTURE_2D),we.activeTexture(G.TEXTURE0),we.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),we.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),we.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Ue=we.getParameter(G.UNPACK_ROW_LENGTH),Ce=we.getParameter(G.UNPACK_IMAGE_HEIGHT),Ye=we.getParameter(G.UNPACK_SKIP_PIXELS),Oe=we.getParameter(G.UNPACK_SKIP_ROWS),pt=we.getParameter(G.UNPACK_SKIP_IMAGES);we.pixelStorei(G.UNPACK_ROW_LENGTH,ee.width),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ee.height),we.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),we.pixelStorei(G.UNPACK_SKIP_ROWS,yt),we.pixelStorei(G.UNPACK_SKIP_IMAGES,Ut);let Xe=A.isDataArrayTexture||A.isData3DTexture,ot=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let We=Ke.get(A),ct=Ke.get(V),at=Ke.get(We.__renderTarget),it=Ke.get(ct.__renderTarget);we.bindFramebuffer(G.READ_FRAMEBUFFER,at.__webglFramebuffer),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let _t=0;_t<ze;_t++)Xe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(A).__webglTexture,$,Ut+_t),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(V).__webglTexture,Se,ne+_t)),G.blitFramebuffer($e,yt,$e+Je,yt+Ie,F,j,F+Je,j+Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ke.has(A)){let We=Ke.get(A),ct=Ke.get(V);we.bindFramebuffer(G.READ_FRAMEBUFFER,L),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let at=0;at<ze;at++)Xe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.__webglTexture,$,Ut+at):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,We.__webglTexture,$),ot?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ct.__webglTexture,Se,ne+at):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ct.__webglTexture,Se),$!==0?G.blitFramebuffer($e,yt,$e+Je,yt+Ie,F,j,F+Je,j+Ie,G.COLOR_BUFFER_BIT,G.NEAREST):ot?G.copyTexSubImage3D(K,Se,F,j,ne+at,$e,yt,Je,Ie):G.copyTexSubImage2D(K,Se,F,j,$e,yt,Je,Ie);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ot?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(K,Se,F,j,ne,Je,Ie,ze,ie,se,ee.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(K,Se,F,j,ne,Je,Ie,ze,ie,ee.data):G.texSubImage3D(K,Se,F,j,ne,Je,Ie,ze,ie,se,ee):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,F,j,Je,Ie,ie,se,ee.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,F,j,ee.width,ee.height,ie,ee.data):G.texSubImage2D(G.TEXTURE_2D,Se,F,j,Je,Ie,ie,se,ee);we.pixelStorei(G.UNPACK_ROW_LENGTH,Ue),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce),we.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),we.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),we.pixelStorei(G.UNPACK_SKIP_IMAGES,pt),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(K),we.unbindTexture()},this.initRenderTarget=function(A){Ke.get(A).__webglFramebuffer===void 0&&ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ht.setTextureCube(A,0):A.isData3DTexture?ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ht.setTexture2DArray(A,0):ht.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){H=0,P=0,X=null,we.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var $h=class extends Ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Si;e.deleteAttribute("uv");let t=new $t({side:Dn}),n=new $t,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new zt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new bs(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let c=new zt(e,Kr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new zt(e,Kr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new zt(e,Kr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new zt(e,Kr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new zt(e,Kr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new zt(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(i){return new Jo({color:0,emissive:16777215,emissiveIntensity:i})}var Qe=Math.PI*2,Pe=Math.PI/180,Vn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ze=(i,e,t)=>i+(e-i)*t,ea=i=>(i=Vn(i),i*i*i*(i*(i*6-15)+10));var $0=i=>1-Math.pow(1-Vn(i),3);var Mf=i=>(i=Vn(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function Pn(i=1){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Lt=(i,e,t)=>ea((i-e)/(t-e)),vf=new Bt,Qh=class{constructor({reach:e=.62,seed:t=9}={}){this.reach=e,this.parts=[],this.debris=[],this.rand=Pn(t)}add(e,{dir:t=[0,1,0],dist:n=.5,s=0,f:a=1,spin:r=null,rate:o=0,raxis:c=[0,1,0],layer:l="body",name:h="",count:u=1}={}){return this.parts.push({obj:e,layer:l,name:h||e.name||l,count:u,dir:new R(...t).normalize(),dist:n,s,f:a,rate:o,raxis:new R(...c).normalize(),spin:r?{axis:new R(...r.axis).normalize(),ang:r.ang}:null,home:e.position.clone(),q0:e.quaternion.clone()}),e}addDebris(e,t,n){let s=this.rand;return e.rotation.set(s()*6.28,s()*6.28,s()*6.28),this.debris.push({obj:e,home:e.position.clone(),q0:e.quaternion.clone(),dir:new R(s()*2-1,s()*1.6-.5,s()*2-1).normalize(),dist:t+(n-t)*s(),spin:new R(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15}),e}freeze(){for(let e of this.parts)e.home.copy(e.obj.position),e.q0.copy(e.obj.quaternion);for(let e of this.debris)e.home.copy(e.obj.position),e.q0.copy(e.obj.quaternion);return this.total=this.parts.reduce((e,t)=>e+t.count,0),this}pose(e,t=0){e=Vn(e);let n=this.reach,s=0,a={};for(let r of this.parts){let o=Lt(e,r.s,r.f);r.obj.position.copy(r.home).addScaledVector(r.dir,r.dist*o*n),(r.spin||r.rate)&&(r.obj.quaternion.copy(r.q0),r.spin&&r.obj.quaternion.multiply(vf.setFromAxisAngle(r.spin.axis,r.spin.ang*o)),r.rate&&r.obj.quaternion.multiply(vf.setFromAxisAngle(r.raxis,r.rate*t))),a[r.layer]??={placed:0,total:0},a[r.layer].total+=r.count,o<.02&&(s+=r.count,a[r.layer].placed+=r.count)}for(let r of this.debris){let o=Math.pow(Lt(e,r.s,.95),.75);r.obj.position.copy(r.home).addScaledVector(r.dir,r.dist*o*n),r.obj.quaternion.copy(r.q0).multiply(vf.setFromAxisAngle(r.spin,r.ang*o+.9*t*o));let c=Lt(e,r.s*.5,r.s*.5+.1);r.obj.scale.setScalar(Math.max(1e-4,c)),r.obj.visible=c>.001}return{placed:s,total:this.total,perLayer:a}}};function Q0(i,e,t=330){let n=i+.2,s=e+1.5;return a=>{if(a<=n)return 0;let r=.6,o=s-n,c=t/(o-r),l=Math.min(a,s)-n;if(l<r)return c*l*l/(2*r);if(l<o-r)return c*(l-r/2);let h=l-(o-r);return c*(o-1.5*r)+c*h-c*h*h/(2*r)}}function eg(i,e){let t=.004166666666666667,n=[0];for(let s=1;s*t<=e+1;s++)n.push(n[s-1]+(1+5*i((s-.5)*t))*t);return s=>{if(s<0)return s;let a=Math.max(0,Math.min(n.length-2,s/t)),r=Math.floor(a);return n[r]+(n[r+1]-n[r])*(a-r)}}var ag=0,rg=24.5,Cs=rg/12,Sf=Cs/4,T1=[{t:Cs,act:"drop"},{t:2*Cs,act:"build"},{t:5*Cs,act:"power"},{t:5*Cs+3*Sf,act:"eye"},{t:7*Cs,act:"shell"},{t:8*Cs+Sf,act:"exploded"},{t:9*Cs+2*Sf,act:"assemble"},{t:10*Cs,act:"hero"}];var w1=1;var Bi={windows:{core:[0,1],frame:[.95,1.35],shell:[1.3,2.1],eyes:[2.05,2.6],palps:[2.55,2.9],legs:[2.85,4.25],claws:[4.15,4.55],fan:[4.45,5.75]},durs:{core:.55,frame:.45,shell:.5,eyes:.45,palps:.42,legs:.5,claws:.4,fan:.5},end:5.9,fall:.3,collapse:1.4,hold:.6,lead:.1},A1=Bi.fall+Bi.collapse+Bi.hold,tg={eye:{open:[.35,1.5],close:[2.2,2.6]},shell:{open:[.3,1.45],close:[2.15,2.6]},leg:{open:[.3,1.7],close:[2.25,2.7]}},R1=2.75,ka=1e6,eu=i=>[12+5*i,24,Ze(37.5,38.5,Math.min(1,i/4)),0,.2,.4,0,12],ng=i=>i&&i.flat?[4,86,i.flat.dist,i.flat.x,i.flat.y-ag,i.flat.z,50,-21]:eu(0),ig=i=>{let e=Lt(i,3.6,6);return[30+4*i,Ze(38,26,e),Ze(23,37.5,e),0,Ze(.5,.2,e),Ze(-.3,.4,e),0,Ze(8,12,e)]},Ef=(i,e,t)=>i.map((n,s)=>typeof n=="number"?Ze(n,e[s],t):n),sg={idle:i=>{let e=Lt(i,0,2.2);return[Ze(32.4,14,e),24,Ze(38.5,37.5,e),0,.2,.4,0,12]},drop:(i,e)=>Ef(eu(i),ng(e),Lt(i,.45,1.75)),build:(i,e)=>Ef(ng(e),ig(i),Lt(i,.2,1.9)),power:i=>Ef(ig(Bi.end+i),eu(i),Lt(i,0,1.2)),eye:i=>[-6+5*i,16,Ze(10.2,9.2,Lt(i,0,1.6)),0,0,0,0,0,"eye"],shell:i=>[62+8*i,46,Ze(17,15.5,Lt(i,0,1.6)),.35,.35,-1.3,0,18],leg:i=>[70-6*i,16,Ze(14,13,Lt(i,0,1.6)),2.4,0,2.6,0,0,"knee"],exploded:i=>[30+6*i,28,Ze(34,39,Lt(i,0,2)),0,.6,0,0,0],hero:eu,hold:i=>[14+5*i,24,37.5,0,.2,.4,0,12]};function I1(i,e){let t=.008333333333333333,n=[0];for(let s=1;s*t<=e+1;s++)n.push(n[s-1]+i((s-.5)*t)*t);return s=>{let a=Math.max(0,Math.min(n.length-2,s/t)),r=Math.floor(a);return n[r]+(n[r+1]-n[r])*(a-r)}}function C1({script:i=T1,duration:e=rg,manual:t=!1}={}){let n=[...i].sort((T,N)=>T.t-N.t),s=T=>n.filter(N=>N.act===T).map(N=>N.t),a=s("build").pop(),r=null;if(a!==void 0){let T=s("drop").filter(D=>D<=a).pop(),N=T??a,O=[N+Bi.fall,N+Bi.fall+Bi.collapse],L=T!==void 0?Math.max(a+Bi.lead,O[1]):a+A1;r={t:N,press:a,a0:L,collapse:O,windows:Object.fromEntries(Object.entries(Bi.windows).map(([D,[H,P]])=>[D,[L+H,L+P]])),durs:Bi.durs,end:L+Bi.end}}let o=r?s("power").find(T=>T>=r.end)??r.end+.25:-ka,c=T=>!r||T<r.t?1:Math.max(1-Lt(T,r.t,r.t+.5),Lt(T,o,o+.7)),l=T=>!r||T<r.t?1:Math.max(1-Lt(T,r.t,r.t+.35),Lt(T,o+.3,o+1.4)),h=T=>!r||T<r.t?0:Math.min(Lt(T,r.t,r.t+.45),1-Lt(T,o+.1,o+.9)),u=T=>!r||T<r.t?1:Math.max(1-Lt(T,r.t,r.t+.6),Lt(T,o+.15,o+1.1)),d=T=>u(T)*(1-.8*f("shell",T)),f=(T,N)=>{let O=tg[T],L=0;for(let D of s(T))L=Math.max(L,Lt(N,D+O.open[0],D+O.open[1])*(1-Lt(N,D+O.close[0],D+O.close[1])));return L},p=T=>{let N=0;for(let O of s("hero")){let L=t?O+3.2:e-.15;N=Math.max(N,Lt(T,O+.15,O+.75)*(1-Lt(T,L-.7,L)))}return N},x=[];for(let T of n){let N=x[x.length-1];T.act==="exploded"&&!(N&&N.A===ka)&&x.push({T:T.t,A:ka}),T.act==="assemble"&&N&&N.A===ka&&(N.A=T.t)}let g=T=>{let N=0;for(let{T:O,A:L}of x)N=Math.max(N,Lt(T,O+.2,O+1.8)*(1-Lt(T,L,L+1)));return N},m=!t&&x.length===1&&x[0].A!==ka?Q0(x[0].T,x[0].A,330):I1(T=>{let N=0;for(let{T:O,A:L}of x)N=Math.max(N,Lt(T,O+.2,O+.8)*(1-Lt(T,L+.2,L+1.5)));return 70*N},e),y=T=>Math.max(f("eye",T),f("shell",T),f("leg",T),g(T),.6*p(T)),b=eg(T=>y(T)*c(T),e),_=T=>{let N=l(T),O=p(T),L=(1-Math.min(1,g(T)*2.5))*N,D=.025*Math.sin(T*2.9)*L-.3*h(T)+.06*O*Math.abs(Math.sin(Math.PI*1.4*T)),H=m(T)+5*O*Math.sin(2*Math.PI*.7*T),P=3*O*Math.sin(2*Math.PI*1.4*T);return{pos:{x:0,y:D,z:0},yaw:H,pitch:-2*h(T),roll:P,calm:L}},S=[{t:-1,key:t?"hold":"idle"}];n.forEach((T,N)=>{let O=n[N+1]?.t??ka;if(T.act==="drop")S.push({t:T.t,key:"drop"});else if(T.act==="build")!r||T.t!==r.press?S.push({t:T.t,key:t?"hold":"hero"}):r.t<T.t?S.push({t:T.t,key:"build"}):S.push({t:T.t,key:"drop"},{t:r.a0-.1,key:"build"}),t&&r&&T.t===r.press&&o<O&&S.push({t:o,key:"power"});else{let L=T.act==="assemble"?"exploded":T.act==="hero"?t?"hold":"hero":T.act;if(S.push({t:T.t,key:L}),t){let D=tg[T.act]?T.t+R1:T.act==="assemble"?T.t+1.4:null;D!==null&&D<O&&S.push({t:D,key:"hold"})}}}),S.sort((T,N)=>T.t-N.t);let v=T=>{let N=0;for(;N<S.length-1&&S[N+1].t<=T;)N++;return N},M=(T,N,O)=>sg[T.key](N-(T.t<0?0:T.t),O),E=(T,N,O={})=>{let L=v(T),D=M(S[L],T,O);if(S[L].key==="exploded"&&L>0&&S[L-1].key==="exploded")D=M(S[L-1],T,O);else if(L>0){let B=Lt(T,S[L].t,S[L].t+.85);if(B<1){let z=M(S[L-1],T,O),q=((D[0]-z[0])%360+540)%360-180,Q=D.map((ce,W)=>typeof ce=="number"?Ze(z[W]??ce,ce,B):ce);Q[0]=z[0]+q*B,Q[2]+=1.2*Math.sin(Math.PI*B),D=Q}}let H=[D[3],ag+D[4]+.5*N.pos.y,D[5]],P=B=>B&&sg[B.key](0,O)[8],X=[S[L],S[L-1]].find(B=>P(B));if(X&&O[P(X)]){let B=O[P(X)],z=X===S[L]?Lt(T,S[L].t,S[L].t+.85):1-Lt(T,S[L].t,S[L].t+.85);H=H.map((q,Q)=>Ze(q,B[Q],z))}return{az:D[0]*Pe,el:D[1]*Pe,dist:D[2],target:H,shift:[D[6],D[7]]}},I=T=>!r||T<r.t?null:T<r.collapse[0]?"down":T<r.collapse[1]?"drop":T<r.a0?"flat":T<r.end?"build":T<o?"check":T<o+.9?"power":null;return{duration:e,events:n,state:T=>{let N=_(T),O=g(T),L=v(T),D=x.find(({T:z,A:q})=>T>=z&&T<q+1.2),H=c(T),X=r&&(T>r.t&&T<r.t+.5||T>o&&T<o+.7)?.7+.3*Math.sin(T*60):1,B=!r||T<r.t?1:T<r.end?1-Lt(T,r.t,r.t+.3):Lt(T,o+.2,o+.5);return{t:T,body:N,apart:O,spinT:b(T),turn:(m(T)%360+360)%360,motor:(1+5*y(T))*H,life:N.calm,glow:H*X*(.75+.25*Math.sin(T*2.2)),eyes:.9*Math.min(H,B)*X,power:H,eye:f("eye",T),shell:f("shell",T),leg:f("leg",T),legIndex:w1,dance:p(T),fan:d(T),sink:h(T),view:S[L].key,torn:!!(D&&D.A===ka),reassembling:!!(D&&T>=D.A&&O>.02),build:I(T),snap:!!(r&&T>=r.press-.02&&T<o+.9),plan:r}},camAt:E,keys:S,plan:r,tPower:o}}var tu=C1();var Jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},P1=new Ss(-1,1,1,-1,0,1),Tf=class extends It{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}},N1=new Tf,ta=class{constructor(e){this._mesh=new zt(N1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nu=class extends fi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rs.clone(e.uniforms),this.material=new Cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ta(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ec=class extends fi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},iu=class extends fi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var su=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(Jr),this.copyPass.material.blending=Ts,this.timer=new sc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ec!==void 0&&(r instanceof Ec?n=!0:r instanceof iu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var au=class extends fi{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var og={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zr=class i extends fi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(a,r,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new rn(a,r,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new rn(a,r,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}let o=og;this.highPassUniforms=Rs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new me(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(Jr.uniforms),this.blendMaterial=new Cn({uniforms:this.copyUniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,premultipliedAlpha:!0,blending:Pa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Ln,this._fsQuad=new ta(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let s=[],a=[];for(let r=1;r<e;r+=2){let o=t[r],c=r+1<e?t[r+1]:0,l=o+c;s.push((r*o+(r+1)*c)/l),a.push(l)}return new Cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Zr.BlurDirectionX=new me(1,0);Zr.BlurDirectionY=new me(0,1);var Tc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var wc=class extends fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Rs.clone(Tc.uniforms),this.material=new Ur({name:Tc.name,uniforms:this.uniforms,vertexShader:Tc.vertexShader,fragmentShader:Tc.fragmentShader}),this._fsQuad=new ta(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===La&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ru=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(s(i),{}).then(function(y){t=y.instance,t.exports.__wasm_call_ctors()});function s(y){for(var b=new Uint8Array(y.length),_=0;_<y.length;++_){var S=y.charCodeAt(_);b[_]=S>96?S-97:S>64?S-39:S+4}for(var v=0,_=0;_<y.length;++_)b[v++]=b[_]<60?e[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,v)}function a(y){if(!y)throw new Error("Assertion failed")}function r(y){return new Uint8Array(y.buffer,y.byteOffset,y.byteLength)}function o(y,b,_,S){var v=t.exports.sbrk,M=v(_*4),E=v(_*S*4),I=new Uint8Array(t.exports.memory.buffer);I.set(r(b),E),y(M,E,_,S*4),I=new Uint8Array(t.exports.memory.buffer);var C=new Uint32Array(_);return new Uint8Array(C.buffer).set(I.subarray(M,M+_*4)),v(M-v(0)),C}function c(y,b,_){var S=t.exports.sbrk,v=S(b.length*4),M=S(_*4),E=new Uint8Array(t.exports.memory.buffer),I=r(b);E.set(I,v);var C=y(M,v,b.length,_);E=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(_);new Uint8Array(T.buffer).set(E.subarray(M,M+_*4)),S(v-S(0));for(var N=0;N<b.length;++N)b[N]=T[b[N]];return[T,C]}function l(y){for(var b=0,_=0;_<y.length;++_){var S=y[_];b=b<S?S:b}return b}function h(y,b,_,S,v,M,E,I,C){var T=t.exports.sbrk,N=T(4),O=T(_*4),L=T(v*M),D=T(_*4),H=new Uint8Array(t.exports.memory.buffer);H.set(r(S),L),H.set(r(b),D);var P=y(O,D,_,L,v,M,E,I,C,N);H=new Uint8Array(t.exports.memory.buffer);var X=new Uint32Array(P);r(X).set(H.subarray(O,O+P*4));var B=new Float32Array(1);return r(B).set(H.subarray(N,N+4)),T(N-T(0)),[X,B[0]]}function u(y,b,_,S,v,M,E,I,C,T,N,O,L){var D=t.exports.sbrk,H=D(4),P=D(_*4),X=D(v*M),B=D(v*I),z=D(C.length*4),q=D(_*4),Q=T?D(v):0,ce=new Uint8Array(t.exports.memory.buffer);ce.set(r(S),X),ce.set(r(E),B),ce.set(r(C),z),ce.set(r(b),q),T&&ce.set(r(T),Q);var W=y(P,q,_,X,v,M,B,I,z,C.length,Q,N,O,L,H);ce=new Uint8Array(t.exports.memory.buffer);var re=new Uint32Array(W);r(re).set(ce.subarray(P,P+W*4));var xe=new Float32Array(1);return r(xe).set(ce.subarray(H,H+4)),D(H-D(0)),[re,xe[0]]}function d(y,b,_,S,v,M,E,I,C,T,N,O,L){var D=t.exports.sbrk,H=D(4),P=D(v*M),X=D(v*I),B=D(C.length*4),z=D(_*4),q=T?D(v):0,Q=new Uint8Array(t.exports.memory.buffer);Q.set(r(S),P),Q.set(r(E),X),Q.set(r(C),B),Q.set(r(b),z),T&&Q.set(r(T),q);var ce=y(z,_,P,v,M,X,I,B,C.length,q,N,O,L,H);Q=new Uint8Array(t.exports.memory.buffer),r(b).set(Q.subarray(z,z+ce*4)),r(S).set(Q.subarray(P,P+v*M)),r(E).set(Q.subarray(X,X+v*I));var W=new Float32Array(1);return r(W).set(Q.subarray(H,H+4)),D(H-D(0)),[ce,W[0]]}function f(y,b,_,S){var v=t.exports.sbrk,M=v(_*S),E=new Uint8Array(t.exports.memory.buffer);E.set(r(b),M);var I=y(M,_,S);return v(M-v(0)),I}function p(y,b,_,S,v,M,E,I){var C=t.exports.sbrk,T=C(I*4),N=C(_*S),O=v?C(_*M):0,L=new Uint8Array(t.exports.memory.buffer);L.set(r(b),N),v&&L.set(r(v),O);var D=y(T,N,_,S,O,M,E,I);L=new Uint8Array(t.exports.memory.buffer);var H=new Uint32Array(D);return r(H).set(L.subarray(T,T+D*4)),C(T-C(0)),H}function x(y,b,_,S,v,M,E,I,C){var T=t.exports.sbrk,N=T(4),O=T(_*4),L=T(v*M),D=T(_*4),H=E?T(v):0,P=new Uint8Array(t.exports.memory.buffer);P.set(r(S),L),P.set(r(b),D),E&&P.set(r(E),H);var X=y(O,D,_,L,v,M,H,I,C,N);P=new Uint8Array(t.exports.memory.buffer);var B=new Uint32Array(X);r(B).set(P.subarray(O,O+X*4));var z=new Float32Array(1);return r(z).set(P.subarray(N,N+4)),T(N-T(0)),[B,z[0]]}function g(y,b,_,S,v,M,E){var I=t.exports.sbrk,C=I(_*4),T=I(v*M),N=I(_*4),O=new Uint8Array(t.exports.memory.buffer);O.set(r(S),T),O.set(r(b),N);var L=y(C,N,_,T,v,M,E);O=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(L);return r(D).set(O.subarray(C,C+L*4)),I(C-I(0)),D}var m={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(y){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0);var b=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),_=c(t.exports.meshopt_optimizeVertexFetchRemap,b,l(y)+1);if(y!==b)for(var S=0;S<b.length;++S)y[S]=b[S];return _},generatePositionRemap:function(y,b){return a(y instanceof Float32Array),a(y.length%b==0),a(b>=3),o(t.exports.meshopt_generatePositionRemap,y,y.length/b,b)},simplify:function(y,b,_,S,v,M){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0),a(b instanceof Float32Array),a(b.length%_==0),a(_>=3),a(S>=0&&S<=y.length),a(S%3==0),a(v>=0);for(var E=0,I=0;I<(M?M.length:0);++I)a(M[I]in m),E|=m[M[I]];var C=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),T=h(t.exports.meshopt_simplify,C,y.length,b,b.length/_,_*4,S,v,E);return T[0]=y instanceof Uint32Array?T[0]:new y.constructor(T[0]),T},simplifyWithAttributes:function(y,b,_,S,v,M,E,I,C,T){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0),a(b instanceof Float32Array),a(b.length%_==0),a(_>=3),a(S instanceof Float32Array),a(S.length==v*(b.length/_)),a(v>=0),a(E==null||E instanceof Uint8Array),a(E==null||E.length==b.length/_),a(I>=0&&I<=y.length),a(I%3==0),a(C>=0),a(Array.isArray(M)),a(v>=M.length),a(M.length<=32);for(var N=0;N<M.length;++N)a(M[N]>=0);for(var O=0,N=0;N<(T?T.length:0);++N)a(T[N]in m),O|=m[T[N]];var L=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),D=u(t.exports.meshopt_simplifyWithAttributes,L,y.length,b,b.length/_,_*4,S,v*4,new Float32Array(M),E,I,C,O);return D[0]=y instanceof Uint32Array?D[0]:new y.constructor(D[0]),D},simplifyWithUpdate:function(y,b,_,S,v,M,E,I,C,T){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0),a(b instanceof Float32Array),a(b.length%_==0),a(_>=3),a(S instanceof Float32Array),a(S.length==v*(b.length/_)),a(v>=0),a(E==null||E instanceof Uint8Array),a(E==null||E.length==b.length/_),a(I>=0&&I<=y.length),a(I%3==0),a(C>=0),a(Array.isArray(M)),a(v>=M.length),a(M.length<=32);for(var N=0;N<M.length;++N)a(M[N]>=0);for(var O=0,N=0;N<(T?T.length:0);++N)a(T[N]in m),O|=m[T[N]];var L=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),D=d(t.exports.meshopt_simplifyWithUpdate,L,y.length,b,b.length/_,_*4,S,v*4,new Float32Array(M),E,I,C,O);if(y!==L)for(var N=0;N<D[0];++N)y[N]=L[N];return D},getScale:function(y,b){return a(y instanceof Float32Array),a(y.length%b==0),a(b>=3),f(t.exports.meshopt_simplifyScale,y,y.length/b,b*4)},simplifyPoints:function(y,b,_,S,v,M){return a(y instanceof Float32Array),a(y.length%b==0),a(b>=3),a(_>=0&&_<=y.length/b),S?(a(S instanceof Float32Array),a(S.length%v==0),a(v>=3),a(y.length/b==S.length/v),p(t.exports.meshopt_simplifyPoints,y,y.length/b,b*4,S,v*4,M||0,_)):p(t.exports.meshopt_simplifyPoints,y,y.length/b,b*4,void 0,0,0,_)},simplifySloppy:function(y,b,_,S,v,M){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0),a(b instanceof Float32Array),a(b.length%_==0),a(_>=3),a(S==null||S instanceof Uint8Array),a(S==null||S.length==b.length/_),a(v>=0&&v<=y.length),a(v%3==0),a(M>=0);var E=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),I=x(t.exports.meshopt_simplifySloppy,E,y.length,b,b.length/_,_*4,S,v,M);return I[0]=y instanceof Uint32Array?I[0]:new y.constructor(I[0]),I},simplifyPrune:function(y,b,_,S){a(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),a(y.length%3==0),a(b instanceof Float32Array),a(b.length%_==0),a(_>=3),a(S>=0);var v=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),M=g(t.exports.meshopt_simplifyPrune,v,y.length,b,b.length/_,_*4,S);return M=y instanceof Uint32Array?M:new y.constructor(M),M}}})();var na=[],wf=[],cg=!1;function L1(){if(cg)return;cg=!0;let i=document.getElementById("view");if(!ru.supported){i.dataset.lod="unsupported",na.length=0;return}let e=t=>setTimeout(()=>{try{t()}catch(n){i.dataset.lod="error",na.length=0,console.warn(n)}},14);ru.ready.then(()=>{function t(){let n=performance.now();do{let s=na[0];if(!s)break;let{objects:a,geo:r,mesh:o,index:c}=s,l=a[s.i++].geometry,h=l.attributes.position,u=l.index?.array||null,d=u?.length||h.count,f=s.offset,p=s.into;if(u&&d>1500&&h.array instanceof Float32Array){let[x]=ru.simplify(u,h.array,3,3*Math.floor(d*.055),.0016);d=x.length;for(let g=0;g<d;g++)c[p+g]=x[g]+f}else for(let x=0;x<d;x++)c[p+x]=f+(u?u[x]:x);if(s.into+=d,s.offset+=h.count,s.i===a.length){if(s.into<r.index.count*.94){let x=new It;for(let g in r.attributes)x.setAttribute(g,r.attributes[g]);x.setIndex(new Yt(c.slice(0,s.into),1)),wf.push([o,r,x])}na.shift()}}while(na.length&&performance.now()-n<6);na.length?e(t):document.getElementById("view").dataset.lod=String(wf.length)}e(t)}).catch(()=>{na.length=0,i.dataset.lod="unsupported"})}function lg(i,e,t){let n=new Map,s=[],a=[];e.traverse(l=>{let h=l.material;if(!l.isMesh||l.isInstancedMesh||!l.geometry||h.transparent||Array.isArray(h)||h.onBeforeCompile!==In.prototype.onBeforeCompile||l.matrixWorld.determinant()<0)return;let u=h.uuid,d=l.geometry;n.has(u)||n.set(u,[]),n.get(u).push(l)});let r=new Float32Array(256*4*32),o=new qs(r,256,32,ri,Kn),c=new Be().makeScale(0,0,0);for(let l of n.values()){if(l.length<2)continue;let h=l[0].material,u=0,d=0;for(let E of l){let I=E.geometry;u+=I.attributes.position.count,d+=I.index?.count||I.attributes.position.count}let f=new Float32Array(u*3),p=new Float32Array(u*3),x=new Float32Array(u*2),g=new Uint16Array(u),m=u>65534?new Uint32Array(d):new Uint16Array(d),y=h.vertexColors?new Float32Array(u*3):null,b=0,_=0;for(let E of l){let I=E.geometry,{position:C,normal:T,uv:N,color:O}=I.attributes;if(f.set(C.array,b*3),T&&p.set(T.array,b*3),N&&x.set(N.array,b*2),y&&O&&y.set(O.array,b*3),g.fill(s.length,b,b+C.count),s.push(E),I.index)for(let L of I.index.array)m[_++]=L+b;else for(let L=0;L<C.count;L++)m[_++]=L+b;E.layers.set(2),b+=C.count}let S=new It;S.setIndex(new Yt(m,1));for(let[E,I,C]of[["position",f,3],["normal",p,3],["uv",x,2],["partID",g,1],["color",y,3]])I&&S.setAttribute(E,new Yt(I,C));let v=h.clone();a.push([v,h]),v.customProgramCacheKey=()=>"mr8-palette-v2",v.onBeforeCompile=E=>{E.uniforms.poses={value:o},E.vertexShader=E.vertexShader.replace("#include <batching_pars_vertex>","attribute float partID; uniform highp sampler2D poses;").replace("#include <batching_vertex>",`
#define USE_BATCHING
    int x=(int(partID)%64)*4;int y=int(partID)/64;
    mat4 batchingMatrix=mat4(texelFetch(poses,ivec2(x,y),0),texelFetch(poses,ivec2(x+1,y),0),texelFetch(poses,ivec2(x+2,y),0),texelFetch(poses,ivec2(x+3,y),0));
    `)};let M=new zt(S,v);M.frustumCulled=!1,i.add(M),l.some(E=>E.geometry.index?.count>1500)&&na.push({objects:l,geo:S,mesh:M,index:new m.constructor(d),i:0,offset:0,into:0})}if(s.length>2048)throw Error("transform table capacity exceeded");return()=>{for(let l=0;l<s.length;l++){let h=s[l],u=h;for(;u&&u.visible;)u=u.parent;(u?c:h.matrixWorld).toArray(r,l*16)}o.needsUpdate=!0;for(let[l,h]of a)l.emissiveIntensity=h.emissiveIntensity,l.opacity=h.opacity}}function hg(i,e,t){At.tonemapping_pars_fragment=At.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { vec3 x=clamp((c-0.8)/0.45,0.,1.); return mix(c,1.-.2*(1.-x)*(1.-x),step(.8,c)); }"),i.toneMapping=La,i.info.autoReset=!1;let n=new rn(1,1,{type:mn,samples:2}),s=new su(i,n),a=[];e.traverse(d=>{if(d.isMesh&&d.layers.isEnabled(0)&&d.material.transmission>0){let f=d.material,p=new Gt({color:f.color,emissive:f.emissive,roughness:f.roughness,transparent:!0,opacity:.33,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});p.onBeforeCompile=f.onBeforeCompile,p.customProgramCacheKey=f.customProgramCacheKey,a.push([d,f,p])}});let r=new Zr(new me(320,180),.32,.4,2);s.addPass(new au(e,t)),s.addPass(r),s.addPass(new wc);let o=new rn(1,1,{type:mn}),c=new wc;c.renderToScreen=!0;let l=0,h=0,u=!1;return d=>{i.info.reset();let f=i.domElement;if(f.width!==l||f.height!==h){l=f.width,h=f.height,s.setSize(l,h);let p=Math.min(1,Math.sqrt(605e3/(l*h)));o.setSize(Math.round(l*p),Math.round(h*p))}if(d||!u){for(let[p,x,g]of a)g.emissiveIntensity=x.emissiveIntensity,p.material=g;u||(i.compile(e,t),u=!0)}if(!d)for(let[p,x]of a)p.material=x;for(let[p,x,g]of wf)p.geometry=d?g:x;d?(i.setRenderTarget(o),i.render(e,t),i.setRenderTarget(null),c.render(i,null,o)):(s.render(),L1()),f.dataset.draws=i.info.render.calls,f.dataset.triangles=i.info.render.triangles}}function ki(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new It;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in a){let u=ug(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);let p=ug(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function ug(i){let e,t,n,s=-1,a=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let r=new e(a),o=new Yt(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Af(i,e){if(e===Wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wr||e===xc){let t=i.getIndex();if(t===null){let a=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var dg={cyan:{accent:"#22c6e3",glow:"#4ceffe",deep:"#1999b6"},magenta:{accent:"#ff1f8e",glow:"#c040ff",deep:"#c4126a"},violet:{accent:"#7b2cff",glow:"#a46bff",deep:"#5418c9"},cobalt:{accent:"#1f4dff",glow:"#5a85ff",deep:"#1636b8"},lime:{accent:"#bff21a",glow:"#d8ff3c",deep:"#7fae00"}};function fg(i,{darkEnv:e=null}={}){let t=a=>new Gt(a),n=a=>new $t(a),s={color:"#eef1f6",roughness:.42,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,side:cn,clearcoat:1,clearcoatRoughness:.06,iridescence:.3,iridescenceIOR:1.3};return{pal:i,shell:t({color:"#eceef1",roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06}),shellIn:t({color:"#dfe2e7",roughness:.55,metalness:0,clearcoat:.3,clearcoatRoughness:.3}),accent:t({color:i.accent,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.06}),anodized:t({color:i.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),glow:n({color:"#000000",emissive:i.glow,emissiveIntensity:2.2}),graphite:n({color:"#2b2f36",roughness:.38,metalness:.7}),gunmetal:n({color:"#4d545e",roughness:.28,metalness:.9}),black:t({color:"#0b0c0f",roughness:.3,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,envMap:e}),steel:n({color:"#c3c9d1",roughness:.2,metalness:1}),rubber:n({color:"#17181b",roughness:.78,metalness:0}),pcb:n({color:"#121a26",roughness:.55,metalness:.15}),lens:t({color:"#020203",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:e,envMapIntensity:1.4}),glass:t({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.45,specularIntensity:.7,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1}),frost:t(s),frostTint:t({...s,color:"#ffffff",vertexColors:!0}),jelly:t({color:i.accent,roughness:.22,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,side:cn,clearcoat:1,clearcoatRoughness:.08,emissive:i.accent,emissiveIntensity:.05}),jellyEdge:n({color:i.deep,emissive:i.accent,emissiveIntensity:.5,roughness:.3}),clearPlastic:t({color:"#f4fbff",roughness:.12,metalness:0,transparent:!0,opacity:.45,depthWrite:!1,side:cn,clearcoat:1,clearcoatRoughness:.04}),chrome:n({color:"#e9edf2",roughness:.12,metalness:1}),deep:t({color:i.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12})}}function ou(i,e=.03,{ribs:t=40,depth:n=.18,seg:s=null,radial:a=10}={}){let r=new ii(i.map(f=>f.isVector3?f:new R(...f))),o=r.getLength(),c=s??Math.max(24,Math.round(o*t*4)),l=new Ui(r,c,e,a,!1),h=l.attributes.position,u=new R,d=new R;for(let f=0;f<=c;f++){r.getPointAt(f/c,u);let p=1+n*Math.sin(f/c*o*t*Math.PI*2);for(let x=0;x<=a;x++){let g=f*(a+1)+x;d.fromBufferAttribute(h,g).sub(u).multiplyScalar(p).add(u),h.setXYZ(g,d.x,d.y,d.z)}}return l.computeVertexNormals(),l}function cu(i,e,t,n=32,s=10){let a=new ii(i.map(h=>h.isVector3?h:new R(...h))),r=new Ui(a,n,1,s,!1),o=r.attributes.position,c=new R,l=new R;for(let h=0;h<=n;h++){a.getPointAt(h/n,c);let u=e+(t-e)*Math.pow(h/n,.8);for(let d=0;d<=s;d++){let f=h*(s+1)+d;l.fromBufferAttribute(o,f).sub(c).multiplyScalar(u).add(c),o.setXYZ(f,l.x,l.y,l.z)}}return r.computeVertexNormals(),r}function Te(i,e,{cast:t=!0,receive:n=!0}={}){let s=new zt(i,e);return s.castShadow=t,s.receiveShadow=n,s}var Ac=i=>ki(i.map(e=>e.index?e.toNonIndexed():e),!1);function Ti(i,{u:e=[0,1,16],v:t=[0,1,16],thick:n=.02}={}){let[s,a,r]=e,[o,c,l]=t,h=(v,M)=>i(s+(a-s)*(v/r),o+(c-o)*(M/l)),u=Math.abs(a-s)*.001,d=Math.abs(c-o)*.001,f=(v,M,E)=>Math.max(Math.min(M,E),v),p=(v,M,E)=>Math.min(Math.max(M,E),v),x=(v,M)=>{let E=s+(a-s)*(v/r),I=o+(c-o)*(M/l),C=Math.sign(a-s)||1,T=Math.sign(c-o)||1,N=i(p(E+C*u,s,a),I).sub(i(f(E-C*u,s,a),I)).multiplyScalar(C),O=i(E,p(I+T*d,o,c)).sub(i(E,f(I-T*d,o,c))).multiplyScalar(T);return N.cross(O).normalize()},g=[],m=[],y=v=>{let M=g.length/3;for(let E=0;E<=l;E++)for(let I=0;I<=r;I++){let C=h(I,E).addScaledVector(x(I,E),v*n/2);g.push(C.x,C.y,C.z)}for(let E=0;E<l;E++)for(let I=0;I<r;I++){let C=M+E*(r+1)+I,T=C+1,N=C+(r+1),O=N+1;v>0?m.push(C,T,O,C,O,N):m.push(C,O,T,C,N,O)}};y(1),y(-1);let b=v=>{let M=g.length/3;for(let[E,I]of v){let C=h(E,I),T=x(E,I),N=C.clone().addScaledVector(T,n/2),O=C.clone().addScaledVector(T,-n/2);g.push(N.x,N.y,N.z,O.x,O.y,O.z)}for(let E=0;E<v.length-1;E++){let I=M+E*2;m.push(I,I+1,I+3,I,I+3,I+2)}},_=v=>Array.from({length:v+1},(M,E)=>E);b(_(r).map(v=>[v,0])),b(_(r).map(v=>[v,l]).reverse()),b(_(l).map(v=>[0,v]).reverse()),b(_(l).map(v=>[r,v]));let S=new It;return S.setAttribute("position",new ut(g,3)),S.setIndex(m),S.computeVertexNormals(),S}function Ps({teeth:i=24,r:e=.3,depth:t=null,thick:n=.04,hole:s=null,spokes:a=0}={}){t=t??e*.09;let r=new Js,o=i*4;for(let h=0;h<=o;h++){let u=h/o*Math.PI*2,d=h%4,f=d===1||d===2?e:e-t,p=Math.cos(u)*f,x=Math.sin(u)*f;h===0?r.moveTo(p,x):r.lineTo(p,x)}let c=s??e*.32;if(c>0){let h=new Ks;h.absarc(0,0,c,0,Math.PI*2,!0),r.holes.push(h)}if(a>0){let h=e-t*2.6;for(let u=0;u<a;u++){let d=u/a*Math.PI*2+.22,f=(u+1)/a*Math.PI*2-.22,p=new Ks;p.absarc(0,0,h,d,f,!1),p.absarc(0,0,c*1.6,f,d,!0),r.holes.push(p)}}let l=new Ra(r,{depth:n,bevelEnabled:!0,bevelThickness:n*.12,bevelSize:n*.1,bevelSegments:1,curveSegments:6});return l.translate(0,0,-n/2),l.rotateX(-Math.PI/2),l}function pg(i=.018,e=.012,t=.03){let n=new kt(i,i,e,6).translate(0,e/2,0),s=new kt(i*.55,i*.62,e*.35,16).translate(0,e+e*.17,0),a=new kt(i*.42,i*.42,t,10).translate(0,-t/2,0);return Ac([n,s,a])}function Rc(i,e=.012,t=48,n=8){let s=new ii(i.map(a=>a.isVector3?a:new R(...a)));return new Ui(s,t,e,n,!1)}var Rf=new R(0,1,0),Ic=new Be,lu=new Be,oA=new Be,cA=new R,lA=new Bt,D1=new R,U1=new Bt,F1=new R;function O1(i,e=4e3){i.updateWorldMatrix(!0,!0),lu.copy(i.matrixWorld).invert();let t=[],n=new R,s=0;i.traverse(r=>{r.isMesh&&(s+=r.geometry.attributes.position.count)});let a=Math.max(1,Math.floor(s/e));return i.traverse(r=>{if(!r.isMesh)return;Ic.multiplyMatrices(lu,r.matrixWorld);let o=r.geometry.attributes.position;for(let c=0;c<o.count;c+=a)t.push(n.fromBufferAttribute(o,c).applyMatrix4(Ic).clone())}),t}function B1(i){let e=new R;for(let s of i)e.add(s);e.divideScalar(i.length);let t=[[0,0,0],[0,0,0],[0,0,0]];for(let s of i){let a=[s.x-e.x,s.y-e.y,s.z-e.z];for(let r=0;r<3;r++)for(let o=0;o<3;o++)t[r][o]+=a[r]*a[o]}let n=[[1,0,0],[0,1,0],[0,0,1]];for(let s=0;s<24;s++)for(let[a,r]of[[0,1],[0,2],[1,2]]){if(Math.abs(t[a][r])<1e-12)continue;let o=.5*Math.atan2(2*t[a][r],t[r][r]-t[a][a]),c=Math.cos(o),l=Math.sin(o);for(let h=0;h<3;h++){let u=t[h][a],d=t[h][r];t[h][a]=c*u-l*d,t[h][r]=l*u+c*d}for(let h=0;h<3;h++){let u=t[a][h],d=t[r][h];t[a][h]=c*u-l*d,t[r][h]=l*u+c*d}for(let h=0;h<3;h++){let u=n[h][a],d=n[h][r];n[h][a]=c*u-l*d,n[h][r]=l*u+c*d}}return[0,1,2].map(s=>({val:t[s][s],dir:new R(n[0][s],n[1][s],n[2][s]).normalize()})).sort((s,a)=>s.val-a.val)}function k1(i,e){let t=O1(i).map(x=>x.multiply(e)),[n,s,a]=B1(t),r=t.reduce((x,g)=>x+g.dot(n.dir),0)/t.length,o=t.reduce((x,g)=>x+(g.dot(n.dir)-r)**3,0),c=n.dir.clone().multiplyScalar(o<0?-1:1),l=a.dir.clone().sub(c.clone().multiplyScalar(a.dir.dot(c))).normalize(),h=new R().crossVectors(l,c).normalize(),u=new Be().set(l.x,l.y,l.z,0,c.x,c.y,c.z,0,h.x,h.y,h.z,0,0,0,0,1),d=new Bt().setFromRotationMatrix(u),f=new pn;for(let x of t)f.expandByPoint(x.clone().applyQuaternion(d));let p=f.getSize(new R);return{quat:d,box:f,w:p.x,h:p.y,d:p.z}}var H1=(i,e,t,n,s,a)=>{let r=1-a;return i.set(0,0,0).addScaledVector(e,r*r*r).addScaledVector(t,3*r*r*a).addScaledVector(n,3*r*a*a).addScaledVector(s,a*a*a)},hu=class{constructor({floorY:e=-1.5,gap:t=.05,shelfGap:n=.12}={}){this.floorY=e,this.gap=t,this.shelfGap=n,this.parts=[]}add(e,{layer:t,from:n=[0,1,0],dist:s=.35,spin:a=0,group:r=null,cols:o=null,seq:c=null,name:l="",count:h=1}={}){return this.parts.push({obj:e,layer:t,from:new R(...n).normalize(),dist:s,spin:a,count:h,group:r??`${t}#${this.parts.length}`,cols:o,seq:c,name:l||e.name||t}),e}byLayer(e){return this.parts.filter(t=>t.layer===e)}freeze({root:e,layers:t,center:n=[0,0],width:s=7,plan:a={}}){this.root=e,this.layers=t,e.updateWorldMatrix(!0,!0);let r=new Map(t.map((m,y)=>[m,y])),o=new Map;for(let m of[...this.parts].sort((y,b)=>(r.get(y.layer)??99)-(r.get(b.layer)??99)))o.has(m.group)||o.set(m.group,[]),o.get(m.group).push(m);for(let m of this.parts){let y=m.obj;m.homeLocal={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.clone()},m.homeScale=new R,y.matrixWorld.decompose(new R,new Bt,m.homeScale),m.lay=k1(y,m.homeScale);let b=(a[m.group]?.rot??0)+(a[m.group]?.flip?180:0);if(b){let _=new Bt().setFromAxisAngle(Rf,b*Math.PI/180);m.lay.quat.premultiply(_),m.lay.box.applyMatrix4(new Be().makeRotationFromQuaternion(_));let S=m.lay.box.getSize(new R);m.lay.w=S.x,m.lay.d=S.z}}let c=(m,y,b)=>{let _=m.lay.box.getCenter(new R);m.flat={pos:new R(y-_.x,this.floorY-m.lay.box.min.y+.002,b-_.z),quat:m.lay.quat.clone()}},l=new pn,h=(m,y={})=>{if(y.chain){let E=y.gap??.004,I=y.flip?[...m].reverse():m;return{items:I,chain:!0,g:E,w:I.reduce((C,T)=>C+T.lay.w,0)+E*(I.length-1),d:Math.max(...I.map(C=>C.lay.d))}}let b=Math.max(1,Math.min(y.cols??m[0].cols??m.length,m.length)),_=Math.max(...m.map(E=>E.lay.w)),S=Math.max(...m.map(E=>E.lay.d)),v=y.gap??Math.max(.012,Math.min(this.gap,.35*Math.max(_,S)));y.w&&b>1&&(v=Math.max(.004,(y.w-b*_)/(b-1)));let M=Math.ceil(m.length/b);return{items:m,cols:b,cw:_,cd:S,g:v,w:b*_+(b-1)*v,d:M*S+(M-1)*v}},u=(m,y,b)=>{if(m.chain){let _=y;for(let S of m.items)c(S,_+S.lay.w/2,b+m.d/2),_+=S.lay.w+m.g}else m.items.forEach((_,S)=>c(_,y+S%m.cols*(m.cw+m.g)+m.cw/2,b+Math.floor(S/m.cols)*(m.cd+m.g)+m.cd/2));l.expandByPoint(new R(y,this.floorY,b)),l.expandByPoint(new R(y+m.w,this.floorY,b+m.d))},d=[];for(let[m,y]of o){let b=a[m];b?u(h(y,b),b.x,b.z):d.push(h(y))}let f=[],p=null;for(let m of d){let y=Math.max(this.gap*1.6,m.g*3);!p||p.w+y+m.w>s?(p={blocks:[],w:0,d:0},f.push(p)):p.w+=y,m.x=p.w,p.w+=m.w,p.d=Math.max(p.d,m.d),p.blocks.push(m)}let x=f.reduce((m,y)=>m+y.d,0)+this.shelfGap*Math.max(0,f.length-1),g=l.isEmpty()?n[1]-x/2:l.max.z+this.shelfGap*2;for(let m of f){let y=n[0]-m.w/2;for(let b of m.blocks)u(b,y+b.x,g+(m.d-b.d)/2);g+=m.d+this.shelfGap}return this.floorBox=l,this.total=this.parts.reduce((m,y)=>m+y.count,0),this}schedule({collapse:e=null,windows:t,dur:n=.8,durs:s={}}){let a=Pn(7);for(let r of this.parts)if(r.c0=r.c1=-1,e){let[o,c]=e,l=Math.min(.9,(c-o)*.7);r.c0=o+a()*(c-o-l),r.c1=r.c0+l}for(let r of this.layers){let o=t[r],c=this.byLayer(r);if(!o){for(let d of c)d.a0=d.a1=-1;continue}let l=s[r]??n,h=[...new Set(c.map((d,f)=>d.seq??f))].sort((d,f)=>d-f),u=Math.max(0,o[1]-o[0]-l);c.forEach((d,f)=>{let p=h.indexOf(d.seq??f);d.a0=o[0]+(h.length>1?u*(p/(h.length-1)):0),d.a1=d.a0+l})}return this.events=this.parts.filter(r=>r.a1>0).map(r=>({t:r.a1,layer:r.layer,part:r})).sort((r,o)=>r.t-o.t),this.landings=this.parts.filter(r=>r.c1>0).map(r=>r.c1).sort((r,o)=>r-o),this}phase(e,t){return e.c0>=0&&t<e.c0?["home",1]:e.c0>=0&&t<e.c1?["collapse",(t-e.c0)/(e.c1-e.c0)]:e.a0<0||t<e.a0?e.c0>=0||e.a0>=0?["floor",0]:["home",1]:t<e.a1?["build",(t-e.a0)/(e.a1-e.a0)]:["home",1]}restore(){for(let e of this.parts)e.obj.position.copy(e.homeLocal.pos),e.obj.quaternion.copy(e.homeLocal.quat),e.obj.scale.copy(e.homeLocal.scale)}at(e,t,n,s,a,r){let o=n.pos.clone().addScaledVector(s,e.dist),c=.78;if(t<c){let l=Mf(t/c),h=.5+.12*e.flat.pos.distanceTo(o),u=e.flat.pos.clone().addScaledVector(Rf,h),d=o.clone().addScaledVector(s,e.dist*.9).addScaledVector(Rf,.15);H1(a,e.flat.pos,u,d,o,l),r.slerpQuaternions(e.flat.quat,n.quat,ea((t/c-.05)/.85))}else{let l=$0((t-c)/(1-c));a.copy(o).lerp(n.pos,l),r.copy(n.quat),e.spin&&r.premultiply(U1.setFromAxisAngle(s,e.spin*Math.PI*2*(1-l)))}}apply(e){this.root.updateWorldMatrix(!0,!0);let t=this.root.getWorldQuaternion(new Bt),n=new R,s=new Bt,a={pos:new R,quat:new Bt},r=new R,o=0,c={};for(let l of this.parts){let[h,u]=this.phase(l,e);if(c[l.layer]??={placed:0,total:0},c[l.layer].total+=l.count,h==="home"){o+=l.count,c[l.layer].placed+=l.count;continue}let d=l.obj;h==="floor"?(n.copy(l.flat.pos),s.copy(l.flat.quat)):(d.updateWorldMatrix(!0,!1),d.matrixWorld.decompose(a.pos,a.quat,D1),r.copy(l.from).applyQuaternion(t),this.at(l,h==="collapse"?1-Mf(u):u,a,r,n,s)),Ic.compose(n,s,l.homeScale),lu.copy(d.parent.matrixWorld).invert(),Ic.premultiply(lu),Ic.decompose(d.position,d.quaternion,F1),d.updateMatrixWorld(!0)}return{placed:o,total:this.total,perLayer:c}}};var wi=(i,e,t)=>new Be().makeTranslation(i,e,t);function z1(i){let e=(n,s,a=14)=>new kt(n,n,s,a),t=(n,s,a)=>new Si(n,s,a);return[(n,s)=>[[e(.016*n,.07*n).applyMatrix4(wi(0,.035*n,0)),i.black],[e(.006*n,.03*n,8).applyMatrix4(wi(0,.08*n,0)),i.steel]],(n,s)=>{let a=.07*n,r=s()<.5?i.graphite:i.black;return[[Rc([[-a,.004,0],[-a*.3,.035*n,a*.2],[a*.4,.03*n,a*.3],[a,.004,a*.1]],.007*n,20,6),r]]},(n,s)=>{let a=[[t(.1*n,.008,.066*n).applyMatrix4(wi(0,.004,0)),i.pcb]];for(let r=0;r<3;r++)a.push([t(.02*n,.009,.018*n).applyMatrix4(wi((-.03+r*.03)*n,.012,(s()-.5)*.03*n)),r===1?i.accent:i.black]);return a},(n,s)=>[[t(.06*n,.03*n,.04*n).applyMatrix4(wi(0,.015*n,0)),s()<.5?i.graphite:i.black],[e(.008*n,.012*n,10).applyMatrix4(wi(.012*n,.035*n,0)),i.steel]],(n,s)=>[[Ps({teeth:10+Math.floor(s()*6),r:.032*n,thick:.01*n}).applyMatrix4(wi(0,.012*n,0)),i.graphite],[e(.01*n,.024*n,12).applyMatrix4(wi(0,.012*n,0)),i.gunmetal]],(n,s)=>{let a=[],r=3+Math.floor(s()*2);for(let o=0;o<r;o++){let c=(o-(r-1)/2)*.011*n;a.push([Rc([[-.08*n,.006,c],[-.02*n,.022*n,c*1.4],[.04*n,.018*n,c*1.2],[.09*n,.006,c]],.0045*n,18,6),o%3===2?i.accent:i.black])}return a},(n,s)=>[[t(.04*n,.03*n,.034*n).applyMatrix4(wi(0,.015*n,0)),i.black],[e(.007*n,.01*n,6).applyMatrix4(wi(.006*n,.035*n,.004*n)),i.steel]],(n,s)=>[[e(.02*n,.012*n,16).applyMatrix4(wi(0,.006*n,0)),i.black],[e(.014*n,.03*n,16).applyMatrix4(wi(0,.02*n,0)),i.steel]]]}function If(i,{count:e=120,place:t,seed:n=5,size:s=[.9,1.5]}){let a=Pn(n),r=z1(i),o=[],c=new R(0,1,0);for(let l=0;l<e;l++){let{pos:h,normal:u}=t(a,l),d=s[0]+a()*(s[1]-s[0]),f=Math.floor(a()*r.length),p=new Map;for(let[g,m]of r[f](d,a))p.has(m)||p.set(m,[]),p.get(m).push(g);let x=new st;for(let[g,m]of p)x.add(Te(Ac(m),g));x.quaternion.setFromUnitVectors(c,u.clone().normalize()),x.rotateY(a()*Math.PI*2),x.position.copy(h),x.userData.kind=f,o.push(x)}return o}var Nc=1,aa=(i,e=6)=>Math.max(e,Math.round(i*Nc)),Et=(i,e,t)=>new Be().makeTranslation(i,e,t),Eg=i=>new Be().makeRotationX(i),fu=i=>new Be().makeRotationY(i),Tg=i=>new Be().makeRotationZ(i),Wn=(...i)=>i.reduce((e,t)=>e.multiply(t),new Be),ia=()=>Tg(-Math.PI/2),wg=()=>Tg(Math.PI/2),mg=()=>Eg(Math.PI/2),V1=()=>new Be().set(0,1,0,0,0,0,-1,0,-1,0,0,0,0,0,0,1),Cf=()=>Eg(Math.PI/2);function Ag(i,e=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,a=s/3,r=new Float64Array(a*3),o=new Float64Array(a*3);for(let p=0;p<a;p++){let x=p*9,g=n[x+3],m=n[x+4],y=n[x+5],b=n[x+6]-g,_=n[x+7]-m,S=n[x+8]-y,v=n[x]-g,M=n[x+1]-m,E=n[x+2]-y,I=_*E-S*M,C=S*v-b*E,T=b*M-_*v,N=Math.hypot(I,C,T);r[p*3]=I,r[p*3+1]=C,r[p*3+2]=T,N>0&&(o[p*3]=I/N,o[p*3+1]=C/N,o[p*3+2]=T/N)}let c=1e5,l=new Map,h=new Array(s);for(let p=0;p<s;p++){let x=`${Math.round(n[p*3]*c)},${Math.round(n[p*3+1]*c)},${Math.round(n[p*3+2]*c)}`;h[p]=x;let g=l.get(x);g?g.push(p/3|0):l.set(x,[p/3|0])}let u=Math.cos(e*Pe),d=new Float32Array(s*3);for(let p=0;p<s;p++){let x=p/3|0,g=o[x*3],m=o[x*3+1],y=o[x*3+2],b=0,_=0,S=0;for(let M of l.get(h[p]))g*o[M*3]+m*o[M*3+1]+y*o[M*3+2]>=u&&(b+=r[M*3],_+=r[M*3+1],S+=r[M*3+2]);let v=Math.hypot(b,_,S)||1;d[p*3]=b/v,d[p*3+1]=_/v,d[p*3+2]=S/v}let f=new It;return f.setAttribute("position",new Yt(new Float32Array(n),3)),f.setAttribute("normal",new Yt(d,3)),f}function pu(i){let e=i.index?i.toNonIndexed():i,t=new It;return t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),t}function Pf(i,e,t,n){let s=t[0]-e[0],a=t[1]-e[1],r=t[2]-e[2],o=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=a*l-r*c,u=r*o-s*l,d=s*c-a*o;h*h+u*u+d*d<1e-18||i.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])}var ts=(i,e,t,n,s)=>{Pf(i,e,t,n),Pf(i,e,n,s)};function Df(i,e){let t=new It;return t.setAttribute("position",new ut(i,3)),Ag(t,e)}function Gn(i,{bottom:e=!1,topOnly:t=!1}={}){let n=[];for(let[s,a,r,o,c,l]of i){let h=o-s/2,u=o+s/2,d=c-a/2,f=c+a/2,p=l-r/2,x=l+r/2;ts(n,[h,f,x],[u,f,x],[u,f,p],[h,f,p]),!t&&(ts(n,[u,d,x],[u,d,p],[u,f,p],[u,f,x]),ts(n,[h,d,p],[h,d,x],[h,f,x],[h,f,p]),ts(n,[h,d,x],[u,d,x],[u,f,x],[h,f,x]),ts(n,[u,d,p],[h,d,p],[h,f,p],[u,f,p]),e&&ts(n,[h,d,p],[u,d,p],[u,d,x],[h,d,x]))}return Df(n,30)}function Uf(i,e=!0,t=30){let n=[],s=i.length;for(let a=0;a<(e?s:s-1);a++){let r=i[a],o=i[(a+1)%s];for(let c=0;c<r.length-1;c++)ts(n,r[c],o[c],o[c+1],r[c+1])}return Df(n,t)}var Rg=(i,e=0)=>Array.from({length:i},(t,n)=>e+n/i*Qe);function Ff(i,e,t=30){return Uf(i.map((n,s)=>e(n,s).map(([a,r])=>[a*Math.cos(n),r,-a*Math.sin(n)])),!0,t)}var Tt=(i,e=16,t=30)=>Ff(Rg(aa(e,6)),()=>i,t),gg=(i,e,t,n)=>[[t,n-e],[i+.045,n-e],[i+.045,n-e+.02],[i,n-.02],[i,n+.02],[i+.045,n+e-.02],[i+.045,n+e],[t,n+e]];function mu(i,e,t=16,n=6,s=!1){let a=new ii(i.map(r=>r.isVector3?r:new R(...r)),s,"catmullrom",.5);return pu(new Ui(a,aa(t,6),e,aa(n,4),s))}function Ig(i,e,t,n,s=10,{endPitch:a=0,phase:r=0}={}){let o=Math.round(n*s),c=[];for(let p=0;p<o;p++){let x=(p+.5)/s;c.push(a>0?ea(Math.min(x,n-x)/.9):1)}let l=t-e,h=c.reduce((p,x)=>p+x,0),u=a>0?a+(l*s-o*a)/h:l/n,d=[[e,i*Math.cos(r),i*Math.sin(r)]],f=e;for(let p=0;p<o;p++){f+=(a>0?a+(u-a)*c[p]:u)/s;let x=r+(p+1)/s*Qe;d.push([f,i*Math.cos(x),i*Math.sin(x)])}return d}var Jn=(i,e,t=0,n=0)=>[t+i*Math.cos(e),n+i*Math.sin(e)],Ha=(i,e,t=0)=>[i*Math.cos(e),t,-i*Math.sin(e)],Zn=(i,e=16,t=0,n=0,s=0)=>{let a=aa(e,6);return Array.from({length:a},(r,o)=>Jn(i,s+o/a*Qe,t,n))};function Cc(i,e,t,n=2,s=0,a=0){let r=[],o=[[i/2-t,e/2-t,0],[-i/2+t,e/2-t,.5],[-i/2+t,-e/2+t,1],[i/2-t,-e/2+t,1.5]];for(let[c,l,h]of o)for(let u=0;u<=n;u++)r.push(Jn(t,(h+.5*u/n)*Math.PI,s+c,a+l));return r}function bg(i){let e=0;for(let t=0;t<i.length;t++){let[n,s]=i[t],[a,r]=i[(t+1)%i.length];e+=n*r-a*s}return e}function xg(i){let e=[];for(let t of i){let n=e[e.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>1e-7)&&e.push(t)}for(;e.length>2&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<1e-7;)e.pop();return e}function Cg(i){let e=[...i].sort((a,r)=>a[0]-r[0]||a[1]-r[1]),t=(a,r,o)=>(r[0]-a[0])*(o[1]-a[1])-(r[1]-a[1])*(o[0]-a[0]),n=[];for(let a of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],a)<=0;)n.pop();n.push(a)}let s=[];for(let a=e.length-1;a>=0;a--){let r=e[a];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],r)<=0;)s.pop();s.push(r)}return n.slice(0,-1).concat(s.slice(0,-1))}function Pg(i,e,t,n,s=3){let a=[],r=aa(s,2);for(let c=0;c<=r;c++)a.push(Jn(e,Ze(t,n,c/r)));let o=Math.max(1,Math.round(r*i/e));for(let c=0;c<=o;c++)a.push(Jn(i,Ze(n,t,c/o)));return a}function G1(i,e,t,n,s=6){let a=Math.asin(Vn((n-e)/t,-1,1)),r=aa(s,4),o=Array.from({length:r+1},(c,l)=>Jn(t,-a-l/r*(Math.PI-2*a),0,n));return[[-i,0],[i,0],[i,e],...o,[-i,e]]}function yg(i,e){let t=i.length;return i.map((n,s)=>{let a=i[(s-1+t)%t],r=i[(s+1)%t],o=n[0]-a[0],c=n[1]-a[1],l=r[0]-n[0],h=r[1]-n[1],u=Math.hypot(o,c)||1,d=Math.hypot(l,h)||1,f=-c/u,p=o/u,x=-h/d,g=l/d,m=f+x,y=p+g,b=Math.hypot(m,y);b<1e-9?(m=f,y=p):(m/=b,y/=b);let _=e/Math.max(.35,m*f+y*p);return[n[0]+m*_,n[1]+y*_]})}function _g(i,e,t,n){let s=o=>o.map(([c,l])=>new me(c,l)),a=e.flat(),r=ps.triangulateShape(s(e[0]),e.slice(1).map(s));for(let[o,c,l]of r){let h=a[o],u=a[c],d=a[l],f=(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0])>0,[p,x,g]=f===n?[h,u,d]:[h,d,u];Pf(i,[p[0],t,-p[1]],[x[0],t,-x[1]],[g[0],t,-g[1]])}}function Xn(i,e=[],t=.1,{bevel:n=0,back:s=0,holeBevel:a=!0,bottom:r=!0,deg:o=30}={}){i=xg(i),bg(i)<0&&i.reverse(),e=e.map(xg).map(x=>bg(x)>0?x.reverse():x);let c=[i,...e],l=x=>x===0||a?n:0,h=x=>x===0||a?s:0,u=c.map((x,g)=>l(g)>0?yg(x,l(g)):x),d=c.map((x,g)=>h(g)>0?yg(x,h(g)):x),f=(x,g)=>[x[0],g,-x[1]],p=[];return c.forEach((x,g)=>{let m=h(g),y=t-l(g);for(let b=0;b<x.length;b++){let _=(b+1)%x.length;ts(p,f(x[b],m),f(x[_],m),f(x[_],y),f(x[b],y)),l(g)>0&&ts(p,f(x[b],y),f(x[_],y),f(u[g][_],t),f(u[g][b],t)),h(g)>0&&ts(p,f(d[g][b],0),f(d[g][_],0),f(x[_],m),f(x[b],m))}}),_g(p,u,t,!0),r&&_g(p,d,0,!1),Df(p,o)}var sa=.8,Lc=1;function Pc(i,e,{internal:t=!1,phase:n=0}={}){let s=e*i/2,a=s*Math.cos(20*Pe),r=t?s-sa*e:s+sa*e,o=t?s+Lc*e:s-Lc*e,c=Math.tan(20*Pe)-20*Pe,l=f=>{let p=Math.acos(a/Math.max(f,a));return Math.PI/(2*i)+c-(Math.tan(p)-p)},h=(t?.14:.04)*e,u=f=>(t?Math.PI/i-l(f):l(f))-h/f,d=[];for(let f=0;f<i;f++){let p=n+f/i*Qe;d.push(Jn(o,p-u(o)),Jn(r,p-u(r)),Jn(r,p+u(r)),Jn(o,p+u(o)))}return d}var Nf=(i,e,t,n)=>n+Math.PI+i/t*(n-e)-Math.PI/t,W1=(i,e,t,n)=>n+i/t*(e-n)-Math.PI/t;function Lf(i,e,t,n,{style:s="holes",n:a=4,bore:r=.1,hub:o=.22,shaft:c=.06,lift:l=0,mat:h,hubMat:u,phase:d=0,bottom:f=!0}={}){let p=t*(e/2-Lc),x=Math.min(.028,.28*t,n*.22),g=[Zn(r,8)],m=o+.02,y=p-Math.max(.9*t,.05);if(s!=="solid"&&a>0&&y-m>.1){let _=(m+y)/2;if(s==="spokes"){let S=Math.min(.6,.11/_);for(let v=0;v<a;v++)g.push(Pg(m+.01,y,d+v/a*Qe+S/2,d+(v+1)/a*Qe-S/2,2))}else{let S=Math.min((y-m)*.36,Math.PI*_/a*.55);for(let v=0;v<a;v++)g.push(Zn(S,8,...Jn(_,d+(v+.5)/a*Qe)))}}i.add(h,Xn(Pc(e,t,{phase:d}),g,n,{bevel:x,holeBevel:!1,bottom:f}));let b=n+.045;i.add(u,Tt([[o,n-.005],[o-.03,b],[c,b],[c,b+.05],[c-.016,b+.066],[0,b+.066]],8)),l>0&&i.add(u,Tt([[c,-l],[c,0]],6))}function Dc(i,e,{top:t=30,bot:n=0,hole:s=0,k:a=1,bottom:r=!0}={}){let o=i/Math.sqrt(3),c=i/2*.97,l=Math.tan(t*Pe),h=Math.tan(n*Pe),u=[];for(let d=0;d<6;d++){let f=Jn(o,d/6*Qe),p=Jn(o,(d+1)/6*Qe);for(let x=0;x<a;x++){let g=Ze(f[0],p[0],x/a),m=Ze(f[1],p[1],x/a),y=Math.hypot(g,m),b=g/y,_=-m/y,S=n?Math.max(0,y-c)*h:0,v=e-(t?Math.max(0,y-c)*l:0),M=n?Math.min(c,y):y,E=t?Math.min(c,y):y,I=[[g,S,-m],[g,v,-m],[E*b,e,E*_],[s*b,e,s*_]],C=r?[[s*b,0,s*_],[M*b,0,M*_],...I]:I;s&&r&&C.push([s*b,0,s*_]),u.push(C)}}return Uf(u,!0,24)}function X1(i=1,e=1.1,{sock:t=.5,depth:n=.5}={}){let s=t*i*Math.cos(Math.PI/6),a=.1*i,r=Math.PI/3;return Ff(Rg(12),o=>{let c=s/Math.cos((o%r+r)%r-r/2);return[[i,0],[i,e-a],[i-a,e],[c,e],[0,e-n*e]]},40)}function j1(i=1,e=.7,{arm:t=.12,len:n=.54,depth:s=.55}={}){let a=Math.atan2(t,n),r=Math.PI/4,o=[0,1,2,3].flatMap(l=>[0,a,r,Math.PI/2-a].map(h=>h+l*Math.PI/2)),c=l=>{let h=l%(Math.PI/2);return h>r&&(h=Math.PI/2-h),h<=a+1e-6?n/Math.cos(h):t/Math.sin(h)};return Ff(o,l=>{let h=c(l)*i;return[[i,0],[.9*i,.72*e],[h,e-.05*e],[0,e-s*e]]},50)}var Hi=(i,e)=>Dc(i,e,{top:30,bottom:!1}),du=class{constructor(){this.m=new Map}add(e,t,n=null){return n&&t.applyMatrix4(n),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(t),this}},Sn=class{constructor(e){this.mats=e,this.root=new st,this.bags=new Map([[this.root,new du]]),this.spinners=[],this.slides=[],this.feet=[]}get B(){return this.bags.get(this.root)}node(e,t=this.root){let n=new st;return n.name=e,t.add(n),this.bags.set(n,new du),n}bag(e){return this.bags.get(e)}spin(e,t,n){this.spinners.push({name:e.name,axis:t,rate:n})}slide(e,t,n){this.slides.push({name:e.name,axis:t,travel:n})}done(){let{glow:e,glass:t}=this.mats;for(let[n,s]of this.bags)for(let[a,r]of s.m){let o=r.length===1?r[0]:ki(r,!1),c=a===e||a===t,l=Te(o,a,{cast:!c,receive:!c});a===t&&(l.userData.clear=!0),n.add(l)}return this}};function Of(i,e,t,n){i.add(e,Tt([[t*.78,-n],[t,-n+.14],[t,.02]],6))}var Un={};Un.hexBolt=(i,e)=>{let{M:t}=i,n=new Sn(i),s=e()<.35?t.graphite:t.chrome;return n.B.add(t.chrome,Tt([[1,0],[1,.1],[.55,.16]],12,40)),n.B.add(s,Dc(1.3,.52,{top:30,bottom:!1}),Et(0,.14,0)),Of(n.B,s,.4,1.1),n};Un.capScrew=(i,e)=>{let{M:t}=i,n=new Sn(i),s=e()<.55?t.graphite:t.chrome;return n.B.add(s,X1(1,.95)),Of(n.B,s,.6,1.2),n};Un.panScrew=(i,e)=>{let{M:t}=i,n=new Sn(i),s=e()<.75?t.chrome:t.graphite;return n.B.add(s,j1(1,.7)),Of(n.B,s,.5,1.1),n};Un.spurGear=(i,e,{lift:t=.22}={})=>{let{M:n}=i,s=new Sn(i),a=10+Math.floor(e()*5),r=2/(a+2*sa),o=e()<.45,c=s.node("spin0");return c.position.y=t,Lf(s.bag(c),a,r,.2,{style:["solid","spokes","holes"][Math.floor(e()*3)],n:4,bore:.09,hub:.22,shaft:.07,lift:t,mat:o?n.chrome:n.gunmetal,hubMat:n.chrome}),s.B.add(n.black,Tt([[.24,0],[.24,.05],[.2,.07],[.09,.07]],10)),s.spin(c,[0,1,0],1),s};Un.gearPair=(i,e)=>{let{M:t}=i,n=new Sn(i),s=[[18,10],[16,10],[16,11],[16,12],[15,10],[17,11]],[a,r]=s[Math.floor(e()*s.length)],o=.08,c=2*(1-o)/(a+r+2*sa),l=c*(a+2*sa)/2,h=c*(r+2*sa)/2,u=-(1-o)+l,d=u+c*(a+r)/2,f=.15,p=.11;n.B.add(t.black,Xn(Cg([...Zn(l+o*.75,14,u,0),...Zn(h+o*.75,10,d,0)]),[],.07,{bevel:.02,bottom:!1}));let x=(u+l+d-h)/2;for(let b of[1,-1])n.B.add(t.chrome,Hi(.07,.03),Et(x,.07,b*Math.min(l,h)*1.02));let g=e()<.5,m=n.node("spin0");m.position.set(u,p,0),Lf(n.bag(m),a,c,f,{style:e()<.5?"spokes":"holes",n:4,bore:.07,hub:.17,shaft:.06,lift:p-.07,mat:g?t.chrome:t.gunmetal,hubMat:t.chrome});let y=n.node("spin1");return y.position.set(d,p,0),y.rotation.y=Nf(a,0,r,0),Lf(n.bag(y),r,c,f,{style:"solid",bore:.055,hub:.12,shaft:.048,lift:p-.07,mat:g?t.gunmetal:t.chrome,hubMat:g?t.gunmetal:t.chrome}),n.spin(m,[0,1,0],1),n.spin(y,[0,1,0],-a/r),n.feet=[[u,0],[d,0]],n};Un.planetary=(i,e)=>{let{M:t,glow:n}=i,s=new Sn(i),[a,r]=e()<.6?[12,9]:[15,9],o=a+2*r,c=1/(o/2+Lc+2.6),l=c*(a+r)/2,h=.18,u=c*(o/2+Lc),d=Math.min(.026,.26*c),f=Nf(a,0,r,0),p=W1(r,f,o,0);s.B.add(t.graphite,Xn(Zn(1,16),[Pc(o,c,{internal:!0,phase:p})],h+.06,{bevel:.03,holeBevel:!1,bottom:!1}));let x=(u+1)/2,g=Math.min(.09,(1-u)*.62);for(let v=0;v<6;v++)s.B.add(t.graphite,Hi(g,g*.45),Et(...Ha(x,(v+.5)/6*Qe+p,h+.06)));let m=s.node("sun");m.position.y=.07,s.bag(m).add(t.chrome,Xn(Pc(a,c),[],h,{bevel:d,bottom:!1})),s.bag(m).add(t.chrome,Tt([[.06,h],[.06,h+.09],[.045,h+.105],[0,h+.105]],8)),s.bag(m).add(t.chrome,Dc(.15,.04,{hole:.06,bottom:!1}),Et(0,h+.02,0));let y=a/(a+o),b=s.node("carrier");b.position.y=.03;let _=s.bag(b),S=Math.min(c*(o/2-sa)-.02,l+c*r*.4);_.add(t.gunmetal,Tt([[S,0],[S,.03],[S-.012,.04],[.07,.04]],16)),s.B.add(n,Tt([[l+.014,.072],[l-.014,.072]],16));for(let v=0;v<3;v++){let M=v/3*Qe,E=s.node(`planet${v}`,b);E.position.set(...Ha(l,M,.04)),E.rotation.y=Nf(a,0,r,M),s.bag(E).add(t.gunmetal,Xn(Pc(r,c),[],h,{bevel:d,bottom:!1})),_.add(t.gunmetal,Tt([[.046,.04],[.046,h+.1],[.032,h+.115],[0,h+.115]],6),Et(...Ha(l,M,0))),s.spin(E,[0,1,0],-(1-y)*(a/r))}return s.spin(m,[0,1,0],1),s.spin(b,[0,1,0],y),s.feet=[0,1,2].map(v=>Ha(.82,(v+.25)/3*Qe)).map(([v,,M])=>[v,M]),s};function Ng(i,e,t,{w:n=.5,sweep:s=.3,pitch:a=[38,24],y:r=0,camber:o=.02,thick:c=.02,phase:l=0}={}){let h=[];for(let u=0;u<i;u++){let d=l+u/i*Qe;h.push(Ag(Ti((f,p)=>{let x=Ze(e,t,p),g=Ze(n,n*.78,p),m=d+s*p+(f-.5)*g,y=Ze(a[0],a[1],p)*Pe,b=r+(f-.5)*g*x*Math.tan(y)+o*Math.sin(Math.PI*f);return new R(x*Math.cos(m),b,-x*Math.sin(m))},{u:[0,1,2],v:[0,1,Nc<1?2:3],thick:c}),35))}return ki(h,!1)}Un.rotor=(i,e)=>{let{M:t,glow:n}=i,s=new Sn(i);s.B.add(t.black,Tt([[1,0],[1,.27],[.975,.3],[.915,.3],[.9,.285],[.9,.06],[0,.06]],20)),s.B.add(n,Tt([[.8,.066],[.36,.066]],20)),s.B.add(n,Tt([[.892,.235],[.892,.255],[.88,.255]],20));let a=[];for(let u=0;u<5;u++)a.push(Gn([[.48,.045,.035,.6,.085,0]]).applyMatrix4(fu(u/5*Qe+.2)));s.B.add(t.black,ki(a,!1)),s.B.add(t.black,Tt([[.16,.06],[.16,.1],[.14,.12],[0,.12]],10));let r=s.node("spin0"),o=s.bag(r),c=7+Math.floor(e()*3);o.add(t.graphite,Ng(c,.2,.76,{w:.48,sweep:.22,pitch:[40,26],y:.185,camber:.012,thick:.022}));let l=24,h=2*.875/(l+2*sa);return o.add(t.graphite,Xn(Pc(l,h),[Zn(.74,16)],.11,{bevel:.02,holeBevel:!1,bottom:!1}),Et(0,.13,0)),o.add(t.chrome,Tt([[.22,.13],[.22,.21],[.19,.24],[.12,.26],[.1,.275],[0,.275]],12)),o.add(t.chrome,Hi(.13,.03),Et(0,.272,0)),s.spin(r,[0,1,0],1),s.feet=[0,1,2].map(u=>Ha(.72,(u+.5)/3*Qe)).map(([u,,d])=>[u,d]),s};Un.glowCoil=(i,e)=>{let{M:t,glow:n,glass:s}=i,a=new Sn(i),r=.37;for(let l of[1,-1])a.B.add(t.black,Xn(G1(.43,r-.06,.335,r),[],.15,{bevel:.018,bottom:!1}),Wn(Et(l*.62-.075,0,0),V1())),a.B.add(t.chrome,Hi(.08,.04),Et(l*.62,r-.06,l*.38));let o=[[0,0],[.31,0],[.33,.02],[.33,.2],[.31,.22],[.15,.22],[.13,.25],[0,.25]];for(let l of[1,-1]){let h=u=>Wn(Et(l*.58,r,0),l>0?ia():wg(),u||new Be);a.B.add(t.chrome,Tt(o,12),h());for(let u=0;u<2;u++)a.B.add(t.chrome,Hi(.07,.035),h(Et(...Ha(.225,u*Math.PI+Math.PI/2,.22))))}a.B.add(s,Tt([[.245,-.58],[.245,.58]],14),Wn(Et(0,r,0),ia())),a.B.add(s,Tt([[.215,.58],[.215,-.58]],14),Wn(Et(0,r,0),ia())),a.B.add(t.chrome,Tt([[.032,-.6],[.032,.6]],6),Wn(Et(0,r,0),ia()));let c=a.node("spin0");return c.position.y=r,a.bag(c).add(n,mu(Ig(.15,-.54,.54,4.5,12),.038,54,5)),a.spin(c,[1,0,0],1),a.feet=[[-.62,0],[.62,0]],a};Un.spring=(i,e)=>{let{M:t,glow:n}=i,s=new Sn(i),a=.33,r=.042,o=6;s.B.add(t.chrome,mu(Ig(.21,-.58,.58,o,8,{endPitch:r*2.15}),r,o*8,4),Et(0,a,0)),s.B.add(n,Tt([[.065,-.66],[.065,.66]],8),Wn(Et(0,a,0),ia()));let c=[[.07,0],[.275,0],[.275,.07],[.17,.09],[.17,.21],[.07,.23]];for(let l of[1,-1])s.B.add(t.chrome,Tt(c,8),Wn(Et(l*.6,a,0),l>0?ia():wg())),s.B.add(t.black,Gn([[.12,a-.12,.34,l*.72,(a-.12)/2,0]]));return s.feet=[[-.72,0],[.72,0]],s};Un.piston=(i,e)=>{let{M:t}=i,n=new Sn(i),s=.27,a=c=>Wn(Et(0,s,0),ia(),c||new Be);n.B.add(t.graphite,Tt([[.19,-.61],[.19,.19]],12),a()),n.B.add(t.graphite,Tt([[0,-.76],[.21,-.76],[.235,-.735],[.235,-.625],[.215,-.6],[.19,-.6]],12),a()),n.B.add(t.graphite,Tt([[.19,.18],[.235,.2],[.235,.29],[.215,.31],[.09,.31],[.072,.325]],12),a());for(let c of[-.42,-.12])n.B.add(t.chrome,Tt([[.19,c-.03],[.205,c-.02],[.205,c+.02],[.19,c+.03]],12),a());let r=n.node("rod"),o=n.bag(r);o.add(t.chrome,Tt([[.068,.3],[.068,.79],[.095,.79],[.095,.85],[.085,.86],[0,.86]],10),a()),o.add(t.chrome,Xn([...Array.from({length:6},(c,l)=>Jn(.1,-Math.PI/2+l/5*Math.PI,.93,0)),[.83,.1],[.83,-.1]],[Zn(.035,6,.93,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),Wn(Et(0,s,-.04),Cf())),o.add(t.chrome,Tt([[0,-.085],[.03,-.075],[.03,.075],[0,.085]],8),Wn(Et(.93,s,0),mg())),n.slide(r,[1,0,0],.16),n.B.add(t.graphite,Xn([...Array.from({length:6},(c,l)=>Jn(.1,Math.PI/2+l/5*Math.PI,-.86,0)),[-.76,-.1],[-.76,.1]],[Zn(.035,6,-.86,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),Wn(Et(0,s,-.04),Cf()));for(let c of[-.075,.075]){let l=[[-.98,0],[-.74,0],[-.74,.06],...Array.from({length:6},(h,u)=>Jn(.11,u/5*Math.PI,-.86,s))];n.B.add(t.black,Xn(l,[Zn(.035,6,-.86,s)],.035,{bevel:.01,holeBevel:!1,bottom:!1}),Wn(Et(0,0,c+(c>0?0:-.035)),Cf()))}n.B.add(t.chrome,Tt([[0,-.14],[.03,-.13],[.03,.13],[0,.14]],8),Wn(Et(-.86,s,0),mg()));for(let[c,l]of[[-.68,1],[.245,-1]])n.B.add(t.chrome,Hi(.09,.05),Et(c,s+.235,0)),n.B.add(t.black,mu([[c,s+.28,0],[c,s+.36,0],[c+l*.06,s+.41,.03],[c+l*.2,s+.43,.08]],.034,8,5)),n.B.add(t.chrome,Tt([[0,0],[.046,.01],[.046,.06],[.036,.075],[0,.075]],6),Wn(Et(c+l*.2,s+.43,.08),fu(l>0?-.36:Math.PI+.36),ia()));return n.feet=[[-.86,0],[.245,0]],n};Un.hose=(i,e)=>{let{M:t}=i,n=new Sn(i),s=(e()-.5)*.7,a=.5+e()*.22;for(let l of[-.72,.72])n.B.add(t.chrome,Dc(.2,.09,{top:30,bottom:!1}),Et(l,0,0)),n.B.add(t.chrome,Tt([[.085,.09],[.098,.1],[.098,.2],[.085,.225],[.07,.225]],8),Et(l,0,0));let r=[[-.72,.19,0],[-.72,.3,0],[-.68,.42*a/.6,s*.3],[-.45,a,s*.85],[0,a+.02,s],[.45,a,s*.85],[.68,.42*a/.6,s*.3],[.72,.3,0],[.72,.19,0]],o=new ii(r.map(l=>new R(...l))),c=Math.round(10*Math.sqrt(Nc));return n.B.add(t.rubber,pu(ou(r,.07,{ribs:c/o.getLength(),depth:.18,seg:c*4,radial:aa(5,4)}))),n};Un.cables=(i,e)=>{let{M:t,glow:n}=i,s=new Sn(i),a=3+Math.floor(e()*2),r=Math.floor(e()*a),o=(e()-.5)*.6,c=new ii([[-.7,.07,0],[-.4,.1,o*.4],[0,.14,o],[.4,.1,o*.5],[.7,.07,0]].map(u=>new R(...u))),l=.088;for(let u=0;u<a;u++){let d=(u-(a-1)/2)*l,f=[];for(let p=0;p<=6;p++){let x=p/6,g=c.getPointAt(x),m=c.getTangentAt(x);f.push(g.addScaledVector(new R(-m.z,0,m.x).normalize(),d))}s.B.add(u===r?n:t.black,mu(f,.038,10,4))}let h=a*l+.06;for(let u of[1,-1])s.B.add(t.black,Gn([[.2,.15,h,u*.82,.075,0]])),s.B.add(n,Gn([[.04,.02,.04,u*.86,.16,h*.3]],{topOnly:!1}));for(let u of[.3,.7]){let d=c.getPointAt(u),f=c.getTangentAt(u),p=Math.atan2(-f.z,f.x),x=d.y+.06,g=Wn(Et(d.x,0,d.z),fu(p+Math.PI/2));s.B.add(t.graphite,Gn([[h+.04,.03,.05,0,x-.015,0],[.025,x-.03,.05,-(h/2+.008),(x-.03)/2,0],[.025,x-.03,.05,h/2+.008,(x-.03)/2,0],[.11,.02,.09,h/2+.07,.01,0]]).applyMatrix4(g)),s.B.add(t.chrome,Hi(.05,.02).applyMatrix4(Wn(g,Et(h/2+.08,.02,0))))}return s};Un.board=(i,e,{lift:t=.14}={})=>{let{M:n,glow:s}=i,a=new Sn(i),r=1.48,o=1,c=.05,l=[[r/2-.09,o/2-.09],[-r/2+.09,o/2-.09],[-r/2+.09,-o/2+.09],[r/2-.09,-o/2+.09]];a.B.add(n.pcb,Xn(Cc(r,o,.07,2),l.map(([b,_])=>Zn(.035,4,b,_,Math.PI/4)),c,{bevel:.01,holeBevel:!1}),Et(0,t,0));let h=t+c;a.B.add(n.chrome,Gn(l.map(([b,_])=>[.06,t,.06,b,t/2,-_])));for(let[b,_]of l)a.B.add(n.chrome,Hi(.09,.03),Et(b,h,-_));let u=-.2+e()*.1,d=-.05;a.B.add(n.black,Xn(Cc(.4,.4,.03,1),[],.06,{bevel:.016,bottom:!1}),Et(u,h,d));let f=[];for(let b=0;b<4;b++)for(let _=0;_<4;_++){let S=(_-1.5)*.08,[v,,M]=new R(.225,0,S).applyAxisAngle(new R(0,1,0),b*Math.PI/2).toArray();f.push(b%2?[.026,.016,.06,u+v,h+.012,d+M]:[.06,.016,.026,u+v,h+.012,d+M])}let p=.36,x=.22;for(let b of[1,-1])for(let _=0;_<3;_++)f.push([.03,.014,.04,p-.07+_*.07,h+.01,x+b*.085]);a.B.add(n.chrome,Gn(f)),e()<.5&&a.B.add(n.black,Gn([[.34,.03,.34,u,h+.075,d],...Array.from({length:5},(b,_)=>[.026,.09,.32,u-.13+_*.065,h+.135,d])])),a.B.add(n.black,Xn(Cc(.26,.14,.012,1),[],.045,{bevel:.012,bottom:!1}),Et(p,h,x));for(let[b,_]of[[.42,-.25],[.6,-.08]])a.B.add(n.black,Tt([[.075,0],[.075,.19],[.066,.2],[0,.2]],8),Et(b,h,_)),a.B.add(n.chrome,Gn([[.1,.004,.014,b,h+.2,_],[.014,.004,.1,b,h+.2,_]],{topOnly:!0}));let g=[],m=[];for(let b=0;b<4;b++){let _=.12+b%2*.14,S=-.36+Math.floor(b/2)*.09;g.push([.05,.03,.035,_,h+.015,S]);for(let v of[1,-1])m.push([.016,.032,.037,_+v*.032,h+.016,S])}a.B.add(n.black,Gn(g)),a.B.add(n.chrome,Gn(m)),a.B.add(s,Gn(Array.from({length:4},(b,_)=>[.045,.025,.03,-.62+_*.07,h+.0125,.4]))),a.B.add(n.black,Gn([[.07,.06,.4,-.6,h+.03,.02]])),a.B.add(n.chrome,Gn(Array.from({length:5},(b,_)=>[.02,.1,.02,-.6,h+.08,-.14+_*.07])));let y=[];for(let b=0;b<4;b++)y.push([u-.26+.54,.004,.012,(u-.26-.54)/2,h+.002,d-.09+b*.06]);for(let b=0;b<3;b++)y.push([.012,.004,.18,u-.06+b*.06,h+.002,d+.32]);return a.B.add(n.accent,Gn(y,{topOnly:!0})),a.feet=l.map(([b,_])=>[b,-_]),a};Un.motor=(i,e)=>{let{M:t}=i,n=new Sn(i),s=-.47,a=.5,r=.12,o=.25,c=.06;n.B.add(t.black,Xn(Cc(1.86,.84,.1,2),[],c,{bevel:.016,bottom:!1}));for(let[y,b]of[[-.85,.34],[.85,-.34]])n.B.add(t.chrome,Hi(.07,.03),Et(y,c,b));let l=[[.33,c],[.345,c+.03],[.345,.14],[.41,.15],[.41,.19],[.345,.2],[.345,.23],[.41,.24],[.41,.28],[.345,.29],[.345,.43],[.36,.45],[.36,.64],[.345,.66],[.345,.7],[.32,.72]];n.B.add(t.graphite,Tt(l,14),Et(s,0,0)),n.B.add(t.accent,Tt([[.362,.535],[.362,.55]],14),Et(s,0,0));let h=Array.from({length:4},(y,b)=>Pg(.14,.25,b/4*Qe+.2,(b+1)/4*Qe-.2,3));n.B.add(t.graphite,Xn(Zn(.32,16),h,.05,{bevel:.014,holeBevel:!1,bottom:!1}),Et(s,.72,0)),n.B.add(t.black,Tt([[.32,.72],[0,.72]],8),Et(s,0,0)),n.B.add(t.chrome,Tt([[.1,.77],[.1,.8],[.085,.815],[0,.815]],10),Et(s,0,0));for(let y of[Math.PI/4,5*Math.PI/4])n.B.add(t.chrome,Hi(.06,.025),Et(s+.285*Math.cos(y),.77,-.285*Math.sin(y)));let u=.92,d=n.node("spin0");d.position.x=s,n.bag(d).add(t.chrome,Tt([...gg(r,.07,.045,u).slice(0,-1),[.075,u+.07],[.075,u+.11],[.06,u+.12],[.045,u+.12],[.045,u+.14],[0,u+.14]],10)),n.bag(d).add(t.chrome,Tt([[.045,.8],[.045,u-.07]],6));let f=n.node("spin1");f.position.x=a,n.bag(f).add(t.chrome,Tt([...gg(o,.07,o-.05,u),[o-.05,u+.025],[.085,u+.025],[.085,u+.06],[.07,u+.075],[.04,u+.075],[.04,u+.09],[0,u+.09]],14)),n.B.add(t.graphite,Tt([[.2,c],[.2,c+.05],[.11,c+.08],[.1,u-.12],[.12,u-.1],[.12,u-.07]],12),Et(a,0,0));let p=Cg([...Zn(r,10,s,0),...Zn(o,14,a,0)]),x=.05,g=.035,m=p.map((y,b)=>{let _=p[(b-1+p.length)%p.length],S=p[(b+1)%p.length],v=S[0]-_[0],M=S[1]-_[1],E=Math.hypot(v,M),I=M/E,C=-v/E,T=(N,O)=>[y[0]+I*N,O,-(y[1]+C*N)];return[T(.005,u-x/2),T(g,u-x/2),T(g,u+x/2),T(.005,u+x/2)]});return n.B.add(t.black,Uf(m,!0,40)),n.spin(d,[0,1,0],1),n.spin(f,[0,1,0],r/o),n.feet=[[s,0],[a,0]],n};Un.bearing=(i,e)=>{let{M:t}=i,n=new Sn(i),s=.34,a=s/2,r=.1,o=.633;n.B.add(t.chrome,Tt([[1,0],[1,s-.03],[.97,s],[.735,s],[.72,s-.02],[.72,.04]],14));let c=n.node("spin0");n.bag(c).add(t.chrome,Tt([[.545,.04],[.545,s-.02],[.53,s],[.32,s],[.3,s-.02],[.3,0]],16));let l=n.node("spin1"),h=8,u=[];for(let d=0;d<h;d++)u.push(pu(new en(r,aa(6,5),3).translate(...Ha(o,d/h*Qe,a))));return n.bag(l).add(t.chrome,ki(u,!1)),n.bag(l).add(t.chrome,Tt([[.695,a+.035],[.575,a+.035]],14)),n.spin(c,[0,1,0],1),n.spin(l,[0,1,0],.53/(.53+.737)),n};Un.fan=(i,e)=>{let{M:t,glow:n}=i,s=new Sn(i),a=.7,r=.24,o=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[u*(a-.09),d*(a-.09)]);s.B.add(t.black,Xn(Cc(2*a,2*a,.1,2),[Zn(.625,24),...o.map(([u,d])=>Zn(.04,4,u,d,Math.PI/4))],r,{bevel:.025,holeBevel:!1,bottom:!1}));for(let[u,d]of o)s.B.add(t.chrome,Hi(.1,.035),Et(u,r,-d));let c=[];for(let u=0;u<4;u++)c.push(Gn([[.42,.035,.05,.42,.03,0]]).applyMatrix4(fu(u/4*Qe+Math.PI/4)));s.B.add(t.black,ki(c,!1)),s.B.add(t.black,Tt([[.215,.01],[.215,.06],[.2,.07],[0,.07]],12)),s.B.add(n,Tt([[.215,.205],[.215,.214],[.17,.214]],16));let l=s.node("spin0"),h=s.bag(l);return h.add(t.graphite,Ng(7,.2,.6,{w:.62,sweep:.42,pitch:[42,28],y:.14,camber:.016,thick:.016})),h.add(t.graphite,Tt([[.2,.07],[.2,.19],[.185,.21],[.05,.21],[.04,.222],[0,.222]],14)),s.spin(l,[0,1,0],1),s.feet=o.map(([u,d])=>[u,-d]),s};var q1={spurGear:1.2,gearPair:1.2,planetary:1.6,rotor:3,glowCoil:2.5,motor:4,bearing:2,fan:7},Mg=new WeakMap;function uu(i,e,t){let n=Mg.get(e.M);n||Mg.set(e.M,n=new Map);let s=`${i}|${e.glow.uuid}|${e.glass.uuid}|${JSON.stringify(t)}`,a=n.get(s);if(a)return a;Nc=Vn(t.detail??1,.3,1.5);let r;try{r=Un[i](e,Pn((t.seed??1)*2654435761>>>0),t).done()}finally{Nc=1}r.root.updateMatrixWorld(!0);let o=new pn().setFromObject(r.root,!0),c=0;return r.root.traverse(l=>{l.isMesh&&(c+=l.geometry.attributes.position.count/3)}),a={root:r.root,spinners:r.spinners,slides:r.slides,feet:r.feet,box:o,h:o.max.y,tris:Math.round(c)},n.set(s,a),a}function Y1(i,e,t,n){let s=e.root.clone(!0);s.traverse(r=>{r!==s&&(r.position.multiplyScalar(t),r.isMesh&&r.scale.setScalar(t))}),s.name=i;let a=[];return s.traverse(r=>{r.isMesh&&r.userData.clear&&a.push(r)}),s.userData={kind:i,size:t,h:e.h*t,tris:e.tris,feet:e.feet.map(([r,o])=>[r*t,o*t]),spinners:e.spinners.map(r=>({obj:s.getObjectByName(r.name),axis:[...r.axis],rate:r.rate*n})),slides:e.slides.map(r=>({obj:s.getObjectByName(r.name),axis:[...r.axis],travel:r.travel*t})),clear:a},s}function K1(i,{points:e,h:t,r:n=.012}){let s=new Sn(i);for(let[o,c]of e)s.B.add(i.M.graphite,Dc(n*2,t,{top:30,bottom:!1}),Et(o,0,c));s.done();let a=s.root;a.name="standoffs";let r=0;return a.traverse(o=>{o.isMesh&&(r+=o.geometry.attributes.position.count/3)}),a.userData={kind:"standoffs",size:0,h:t,tris:Math.round(r),feet:[],spinners:[],slides:[],clear:[]},a}function J1(i){let e=i.box,t=Math.max(-e.min.x,e.max.x),n=Math.max(-e.min.z,e.max.z);if(t>1.3*n||n>1.3*t){let s=t>n,a=s?t:n,r=s?n:t,o=1+2*Math.ceil((a-r)/(1.3*r));return Array.from({length:o},(c,l)=>{let h=o>1?Ze(-(a-r),a-r,l/(o-1)):0;return s?[h,0,r]:[0,h,r]})}return[[0,0,Math.max(t,n)]]}var vg=["gearPair","planetary","rotor","glowCoil"],Z1=[["spurGear",1.2,[.3,.4]],["bearing",.7,[.24,.32]],["spring",1,[.4,.52]],["piston",1,[.4,.52]],["motor",.7,[.36,.46]],["fan",.7,[.3,.38]],["rotor",.4,[.3,.38]],["glowCoil",.6,[.38,.48]]],$1=[["hexBolt",3,[.07,.1]],["capScrew",2.4,[.06,.085]],["panScrew",2.4,[.06,.085]],["hose",1.1,[.3,.42]],["cables",1.1,[.32,.46]],["board",.8,[.24,.32]],["bearing",.3,[.13,.19]],["spurGear",.3,[.14,.21]]],Sg=(i,e)=>{let t=i.reduce((s,a)=>s+a[1],0),n=e()*t;for(let s of i)if((n-=s[1])<=0)return s;return i[i.length-1]};function Lg({M:i,glow:e,glass:t,radius:n=.25,seed:s=1,depth:a=.25,density:r=1,detail:o=1}={}){let c={M:i,glow:e,glass:t},l=n,h=Pn(s*7919+17>>>0),u=new st;u.name="mech-window";let d=[],f=[],p=[],x=-a,g=-.025*l,m=()=>1+Math.floor(h()*5),y=(P,X,B,z,q)=>J1(P).map(([Q,ce,W])=>{let re=Math.cos(q),xe=Math.sin(q);return[B+(Q*re+ce*xe)*X,z+(-Q*xe+ce*re)*X,W*X]}),b=(P,X,B)=>P.every(([z,q,Q])=>Math.hypot(z,q)+Q<=l*X)&&P.every(([z,q,Q])=>p.every(([ce,W,re])=>Math.hypot(z-ce,q-W)>=(Q+re)*B)),_=(P,X,{lim:B=1,slack:z=.92,tries:q=40,maxD:Q=l}={})=>{let ce=null;for(let W=0;W<q;W++){let re=h()*Qe,xe=Math.sqrt(h())*Q,Le=xe*Math.cos(re),fe=xe*Math.sin(re),Fe=h()*Qe,St=y(P,X,Le,fe,Fe);if(!b(St,B,z))continue;let je=1/0;for(let[dt,ft,Y]of St)for(let[oe,de,be]of p)je=Math.min(je,Math.hypot(dt-oe,ft-de)-Y-be);(!ce||je>ce.gap)&&(ce={x:Le,z:fe,yaw:Fe,cs:St,gap:je})}return ce},S=(P,X,B,z,q,Q)=>{let ce=uu(X,c,B),W=Y1(X,ce,z,(q1[X]??1)*(.7+.6*h())*(h()<.5?-1:1));return W.position.set(q.x,Q,q.z),W.rotation.y=q.yaw,u.add(W),P.push(W),p.push(...q.cs),W},v=(P,X,B,z)=>{if(z-x<.06*l||!P.feet.length)return;let q=Math.cos(B.yaw),Q=Math.sin(B.yaw),ce=P.feet.map(([re,xe])=>[B.x+(re*q+xe*Q)*X,B.z+(-re*Q+xe*q)*X]),W=K1(c,{points:ce,h:z-x,r:Math.max(.005,.075*X)});W.position.y=x,u.add(W),f.push(W)},M=()=>({seed:m(),detail:o});{let P=vg[Math.floor(h()*vg.length)],X=M(),B=uu(P,c,X),z=l*Ze(.66,.82,h());z=Math.min(z,a*.92/B.h);let q=null;for(let Q=0;Q<6&&!q;Q++)q=_(B,z,{lim:1.03,maxD:l*.3,tries:30}),q||(z*=.92);if(q){let Q=g-B.h*z;S(d,P,X,z,q,Q),v(B,z,q,Q)}}if(h()<.55+.4*Math.min(1,r)){let[P,,[X,B]]=Sg(Z1,h),z=M(),q=uu(P,c,z),Q=l*Ze(X,B,h());Q=Math.min(Q,a*.8/q.h);let ce=null;for(let W=0;W<5&&!ce;W++)ce=_(q,Q,{lim:1.03}),ce||(Q*=.85);if(ce){let W=g-a*Ze(.06,.3,h()),re=q.h*Q>.45*a?x:Math.max(x,W-q.h*Q);S(d,P,z,Q,ce,re),v(q,Q,ce,re)}}let E=Math.max(2,Math.round(Ze(7,14,h())*r));for(let P=0;P<E;P++){let[X,,[B,z]]=Sg($1,h),q=M(),Q=uu(X,c,q),ce=l*Ze(B,z,h());ce=Math.min(ce,a*.85/Q.h);let W=null;for(let re=0;re<3&&!W;re++)W=_(Q,ce,{lim:1.06,slack:.9,tries:24}),W||(ce*=.82);W&&S(f,X,q,ce,W,x)}u.updateMatrixWorld(!0);let I=new Map,C=0,T=P=>{let X=P.material===i.rubber?i.black:P.material===i.accent?e:P.material;I.has(X)||I.set(X,[]),I.get(X).push(pu(P.geometry.clone().applyMatrix4(P.matrixWorld)))},N=[];for(let P of f)if(C++,!P.userData.spinners.length&&!P.userData.slides.length)P.traverse(X=>{X.isMesh&&T(X)}),u.remove(P);else{for(let X of[...P.children])X.isMesh&&(T(X),P.remove(X));N.push(P)}let O=[...d,...N];if(I.size){let P=new st;P.name="cluster";let X=0,B=x;for(let[z,q]of I){let Q=ki(q,!1);Q.computeBoundingBox(),B=Math.max(B,Q.boundingBox.max.y),X+=Q.attributes.position.count/3;let ce=z===e||z===t;P.add(Te(Q,z,{cast:!ce,receive:!ce}))}P.userData={kind:"cluster",size:l,h:B-x,tris:Math.round(X),count:C,feet:[],spinners:[],slides:[],clear:[]},u.add(P),O.push(P)}let L=O.flatMap(P=>P.userData.spinners),D=O.flatMap(P=>P.userData.slides),H=O.flatMap(P=>P.userData.clear);return{group:u,parts:O,spinners:L,slides:D,clear:H}}var Bf=1,bu=(i,e=6)=>Math.max(e,Math.round(i*Bf));var Ai=(i,e,t)=>new Be().makeTranslation(i,e,t),kg=i=>new Be().makeRotationX(i);var Q1=i=>new Be().makeRotationZ(i),za=(...i)=>i.reduce((e,t)=>e.multiply(t),new Be),ra=()=>kg(Math.PI/2),kf=()=>kg(-Math.PI/2),eS=()=>Q1(-Math.PI/2);function tS(i,e=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,a=s/3,r=new Float64Array(a*3),o=new Float64Array(a*3);for(let p=0;p<a;p++){let x=p*9,g=n[x+3],m=n[x+4],y=n[x+5],b=n[x+6]-g,_=n[x+7]-m,S=n[x+8]-y,v=n[x]-g,M=n[x+1]-m,E=n[x+2]-y,I=_*E-S*M,C=S*v-b*E,T=b*M-_*v,N=Math.hypot(I,C,T);r[p*3]=I,r[p*3+1]=C,r[p*3+2]=T,N>0&&(o[p*3]=I/N,o[p*3+1]=C/N,o[p*3+2]=T/N)}let c=1e5,l=new Map,h=new Array(s);for(let p=0;p<s;p++){let x=`${Math.round(n[p*3]*c)},${Math.round(n[p*3+1]*c)},${Math.round(n[p*3+2]*c)}`;h[p]=x;let g=l.get(x);g?g.push(p/3|0):l.set(x,[p/3|0])}let u=Math.cos(e*Pe),d=new Float32Array(s*3);for(let p=0;p<s;p++){let x=p/3|0,g=o[x*3],m=o[x*3+1],y=o[x*3+2],b=0,_=0,S=0;for(let M of l.get(h[p]))g*o[M*3]+m*o[M*3+1]+y*o[M*3+2]>=u&&(b+=r[M*3],_+=r[M*3+1],S+=r[M*3+2]);let v=Math.hypot(b,_,S)||1;d[p*3]=b/v,d[p*3+1]=_/v,d[p*3+2]=S/v}let f=new It;return f.setAttribute("position",new Yt(new Float32Array(n),3)),f.setAttribute("normal",new Yt(d,3)),f}function nS(i){let e=i.index?i.toNonIndexed():i,t=new It;return t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),t}function xu(i,e,t,n){let s=t[0]-e[0],a=t[1]-e[1],r=t[2]-e[2],o=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=a*l-r*c,u=r*o-s*l,d=s*c-a*o;h*h+u*u+d*d<1e-18||i.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])}var $n=(i,e,t,n,s)=>{xu(i,e,t,n),xu(i,e,n,s)};function Dg(i,e,t,n,s,a){let r=n[0]-t[0],o=n[1]-t[1],c=n[2]-t[2],l=s[0]-t[0],h=s[1]-t[1],u=s[2]-t[2];(o*u-c*h)*e[0]+(c*l-r*u)*e[1]+(r*h-o*l)*e[2]>=0?$n(i,t,n,s,a):$n(i,t,a,s,n)}function Fc(i,e){let t=new It;return t.setAttribute("position",new ut(i,3)),tS(t,e)}function Qr(i){let e=[];for(let[t,n,s,a,r,o]of i){let c=a-t/2,l=a+t/2,h=r-n/2,u=r+n/2,d=o-s/2,f=o+s/2;$n(e,[c,u,f],[l,u,f],[l,u,d],[c,u,d]),$n(e,[l,h,f],[l,h,d],[l,u,d],[l,u,f]),$n(e,[c,h,d],[c,h,f],[c,u,f],[c,u,d]),$n(e,[c,h,f],[l,h,f],[l,u,f],[c,u,f]),$n(e,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),$n(e,[c,h,d],[l,h,d],[l,h,f],[c,h,f])}return Fc(e,30)}var $r=(i,e,t)=>Qr([[i,e,t,0,0,0]]);function iS(i,e=!0,t=30){let n=[],s=i.length;for(let a=0;a<(e?s:s-1);a++){let r=i[a],o=i[(a+1)%s];for(let c=0;c<r.length-1;c++)$n(n,r[c],o[c],o[c+1],r[c+1])}return Fc(n,t)}var sS=(i,e=0)=>Array.from({length:i},(t,n)=>e+n/i*Qe);function Qt(i,e=16,t=30,n=0,s=6){let a=bu(e,s),r=sS(a,n);return iS(r.map(o=>i.map(([c,l])=>[c*Math.cos(o),l,-c*Math.sin(o)])),!0,Math.max(t,360/a+5))}function aS(i,e,t,n,s,a,r=3){let o=[],c=(h,u,d)=>[h*Math.cos(u),d,-h*Math.sin(u)],l=bu(r,2);for(let h=0;h<l;h++){let u=Ze(s,a,h/l),d=Ze(s,a,(h+1)/l);$n(o,c(e,u,t),c(e,d,t),c(e,d,n),c(e,u,n)),$n(o,c(e,u,n),c(e,d,n),c(i,d,n),c(i,u,n)),$n(o,c(i,u,n),c(i,d,n),c(i,d,t),c(i,u,t))}return Dg(o,[Math.sin(s),0,Math.cos(s)],c(i,s,t),c(e,s,t),c(e,s,n),c(i,s,n)),Dg(o,[-Math.sin(a),0,-Math.cos(a)],c(i,a,t),c(e,a,t),c(e,a,n),c(i,a,n)),Fc(o,40)}function Uc(i,e,t=16,n=6){let s=new ii(i.map(a=>a.isVector3?a:new R(...a)),!1,"catmullrom",.5);return nS(new Ui(s,bu(t,4),e,bu(n,4),!1))}function rS(i,e,t,n,s=8,a=0){let r=Math.round(n*s),o=[];for(let c=0;c<=r;c++){let l=a+c/s*Qe;o.push([i*Math.cos(l),Ze(e,t,c/r),-i*Math.sin(l)])}return o}function gu(i,e,t=!1){let n=i/Math.sqrt(3),s=[],a=[];for(let c=0;c<6;c++){let l=c/6*Qe+Math.PI/6;a.push([n*Math.cos(l),-n*Math.sin(l)])}let r=t?e*.68:e,o=t?.74:1;for(let c=0;c<6;c++){let[l,h]=a[c],[u,d]=a[(c+1)%6];$n(s,[l,0,h],[u,0,d],[u,r,d],[l,r,h]),t&&$n(s,[l,r,h],[u,r,d],[u*o,e,d*o],[l*o,e,h*o]),xu(s,[l*o,e,h*o],[u*o,e,d*o],[0,e*.6,0])}return Fc(s,40)}function oS(i,e,t,n){let s=[],a=[],r=Qe/i;for(let c=0;c<i;c++){let l=c*r;a.push([e,l-.29*r],[t,l-.15*r],[t,l+.15*r],[e,l+.29*r])}let o=([c,l],h)=>[c*Math.cos(l),h,-c*Math.sin(l)];for(let c=0;c<a.length;c++){let l=a[c],h=a[(c+1)%a.length];$n(s,o(l,0),o(h,0),o(h,n),o(l,n)),xu(s,o(l,n),o(h,n),[0,n,0])}return Fc(s,30)}var yu=class{constructor(){this.m=new Map}add(e,t,n=null){return n&&t.applyMatrix4(n),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(t),this}},eo=class{constructor(e){this.mats=e,this.root=new st,this.bags=new Map([[this.root,new yu]]),this.spinners=[],this.slides=[]}get B(){return this.bags.get(this.root)}node(e,t=this.root){let n=new st;return n.name=e,t.add(n),this.bags.set(n,new yu),n}bag(e){return this.bags.get(e)}spin(e,t,n){this.spinners.push({name:e.name,axis:t,rate:n})}slide(e,t,n){this.slides.push({name:e.name,axis:t,travel:n})}done(){let{glow:e,glass:t}=this.mats;for(let[n,s]of this.bags)for(let[a,r]of s.m){let o=r.length===1?r[0]:ki(r,!1),c=a===e||a===t,l=Te(o,a,{cast:!c,receive:!c});a===t&&(l.userData.clear=!0),n.add(l)}return this}};function Hf(i,e,{y0:t,y1:n,r:s,rc:a=.8*s,n:r=3,lit:o=-1,segs:c=12,ends:l=!0}){let{M:h,glow:u}=e,d=(n-t)/(r-.32),f=.68*d;l&&(i.add(h.black,Qt([[.5*a,t],[a,t]],c)),i.add(h.black,Qt([[a,n],[.5*a,n]],c)));for(let p=0;p<r;p++){let x=t+p*d,g=x+f;if(i.add(h.black,Qt([[a,x],[s,x+.24*f],[s,g-.3*f]],c)),i.add(h.chrome,Qt([[s,g-.3*f],[a,g]],c)),p<r-1){let m=p===o;i.add(m?u:h.black,Qt([[a*(m?1.015:1),g],[a*(m?1.015:1),x+d]],c))}}}var Oc={};Oc.jointCap=(i,e,t)=>{let{M:n,glow:s,glass:a}=i,r=new eo(i),o=t.r,c=t.w??.5*o,l=t.faces===1?[1]:[1,-1],h=t.screws??5,u=e()*Qe,d=16;r.B.add(n.graphite,Qt([[.78*o,-c],[.95*o,-c],[o,-c+.05*o],[o,c-.05*o],[.95*o,c],[.78*o,c]],d,30,0,10),ra()),l.length===1&&(r.B.add(n.graphite,Qt([[0,-c],[.78*o,-c]],d),ra()),r.B.add(n.chrome,Qt([[0,-c-.06*o],[.2*o,-c-.06*o],[.26*o,-c]],10),ra())),r.B.add(n.chrome,Qt([[o,-.035*o],[1.025*o,0],[o,.035*o]],d,30,0,10),ra());let f=r.node("lens"),p=r.bag(f),x=[[.8*o,c-.01*o],...[0,1,2,3].map(g=>{let m=g/3*Math.PI;return[.6825*o+.1175*o*Math.cos(m),c+.07*o*Math.sin(m)]}),[.565*o,c-.09*o]];for(let g of l){let m=y=>y?za(g>0?ra():kf(),y):g>0?ra():kf();r.B.add(n.chrome,Qt(x,d,65,0,10),m());for(let y=0;y<h;y++){let b=u+(y+.5)/h*Qe;r.B.add(n.chrome,gu(.085*o,.045*o,!1),m(Ai(.875*o*Math.cos(b),c,-.875*o*Math.sin(b))))}r.B.add(n.accent,Qt([[.6*o,c-.08*o],[0,c-.08*o]],d),m()),r.B.add(s,Qt([[.355*o,c-.072*o],[.305*o,c-.072*o]],d),m()),r.B.add(s,Qt([[.09*o,c-.072*o],[0,c-.05*o]],10),m()),r.B.add(a,Qt([[.6*o,c-.05*o],[.3*o,c-.022*o],[0,c-.015*o]],d),m()),p.add(n.black,Qt([[.25*o,c-.006*o],[.165*o,c-.006*o]],d),m());for(let y=0;y<3;y++){let b=u+y/3*Qe+.22,_=u+(y+1)/3*Qe-.22;p.add(n.black,aS(.42*o,.54*o,c-.045*o,c-.012*o,b,_,2),m())}}return r.spin(f,[0,0,1],1),r};Oc.segmentMech=(i,e,t)=>{let{M:n,glow:s}=i,a=new eo(i),r=a.B,o=t.len,c=t.r,l=t.r1??.82*c,h=D=>Ze(c,l,Vn(D/o)),u=o*(t.t0??.05),d=o*(t.t1??.95),f=D=>Ze(u,d,D),p=h((u+d)/2),x=t.core?[t.core[0]*o,t.core[1]*o]:null,g=t.coreR??.72*c,m=e()<.5?1:-1,y=()=>(e()-.5)*.06,b=.075*c,_=D=>D>0?ra():kf(),S=(D,H,P)=>r.add(n.black,Qt([[0,D],[P*h(D),D],[P*h(H),H],[0,H]],10)),v=(D,H,P,X,B=!0)=>{r.add(n.graphite,$r((P-H)*p,b,2*X*p),Ai((H+P)/2*p,D,0)),B&&r.add(n.chrome,$r(.035*p,b*.7,1.8*X*p),Ai((P+.0175)*p,D,0))},M=(D,H,P,X)=>{let B=P/p+.03,z=B+.13;v(D,-.1,.45,.58,!1);let q=.45*p,Q=X+.08*p;r.add(n.chrome,Qr([[.15*p,b*.9,.3*p,X,D,.57*p],[.15*p,b*.9,.3*p,X,D,-.57*p]]));let ce=(B+z)/2*p,W=(z-B)*p;r.add(n.graphite,Qr([[Q-q,b,W,(q+Q)/2,D,ce],[Q-q,b,W,(q+Q)/2,D,-ce]])),r.add(n.chrome,Qr([[.03*p,b*.7,W*.85,Q+.015*p,D,ce],[.03*p,b*.7,W*.85,Q+.015*p,D,-ce]])),r.add(n.chrome,Qt([[0,-(z+.03)*p],[.05*c,-(z+.03)*p],[.05*c,(z+.03)*p],[0,(z+.03)*p]],8),za(Ai(H,D,0),ra()))},E=(D,H,P,X,B,z=!1)=>{let q=Math.sign(X);r.add(n.graphite,$r(1.5*B,b,Math.abs(X-P)),Ai(H,D,(P+X)/2)),r.add(n.chrome,gu(.075*c,.04*c),za(Ai(H,D,X),_(q))),z&&r.add(s,$r(.3*B,.45*b,.02*c),Ai(H-.5*B,D,X+q*.01*c))},I=(D,H,P,X,B=[.18,.76],z=10,q=n.graphite)=>{let Q=new R(...D),ce=new R(...H).sub(Q),W=ce.length();ce.normalize();let re=new Bt().setFromUnitVectors(new R(0,1,0),ce),xe=()=>new Be().compose(Q,re,new R(1,1,1)),Le=.58*W,fe=.16*P;r.add(q,Qt([[.5*P,0],[P-fe,0],[P,fe],[P,Le-fe],[P-fe,Le],[.56*P,Le],[.56*P,Le+.55*P],[.36*P,Le+.65*P]],z),xe());for(let dt of B)r.add(n.chrome,Qt([[P,dt*Le-.09*P],[1.09*P,dt*Le],[P,dt*Le+.09*P]],z),xe());r.add(n.graphite,$r(.95*P,.36*P,.95*P),za(xe(),Ai(0,-.18*P,0)));let Fe=.085*W,St=W-Fe,je=a.node(X);a.bag(je).add(n.chrome,Qt([[.3*P,Le-1.4*Fe],[.3*P,St-.45*P],[.5*P,St-.36*P],[.5*P,St],[0,St]],8),xe()),a.slide(je,ce.toArray(),Fe)},C=(D,H)=>r.add(n.black,Uc(D,H,12,5)),T=(D,H,P,X,B)=>{let z=.045*p;r.add(n.graphite,Qr([[z,.08*c,2*P,B,D,H],[B-X,.08*c,z,(X+B)/2,D,H+P-z/2],[B-X,.08*c,z,(X+B)/2,D,H-P+z/2]])),r.add(n.chrome,gu(.06*c,.03*c),za(Ai(B+z/2,D,H+.45*P*m),eS()))},N=(D,H,P,X)=>{for(let B=0;B<H;B++){let z=(B-(H-1)/2)*X;r.add(B===1?n.gunmetal:n.black,Uc(D.map(([q,Q,ce])=>[q+z,Q,ce]),P,8,4))}},O=(D,H,P,X,B,z=!1)=>{let q=Math.sign(P),Q=P+q*.07*c;r.add(n.graphite,Qr([[B,.07*c,.035*c,D,H,Q],[.04*c,.07*c,Math.abs(Q-X),D-B/2,H,(Q+X)/2]])),r.add(n.chrome,gu(.055*c,.03*c),za(Ai(D+.22*B,H,Q+q*.0175*c),_(q))),z&&r.add(s,$r(.05*c,.035*c,.02*c),Ai(D-.18*B,H,Q+q*.0275*c))},L=(D,H,P,X,B,z,q,Q,ce,W=0)=>{let re=q*(z+1.6)/2,xe=q*(z-2)/2,Le=.06*c,fe=a.node(D);fe.position.set(H,P,X),fe.rotation.z=W;let Fe=a.bag(fe);Fe.add(Q,oS(z,xe,re,Le),_(B)),Fe.add(Q,Qt([[.34*re,Le-.005],[.12*re,Le+.04*c],[0,Le+.045*c]],7),_(B)),r.add(n.black,Qt([[.2*re,-.18*c],[.2*re,.005]],8),za(Ai(H,P,X),_(B))),a.spin(fe,[0,0,1],ce*B)};if(x){let D=[u+b/2,d-b/2];x[0]-u>.03&&S(u,x[0]-.01,.36),d-x[1]>.03&&S(x[1]+.01,d,.36),v(D[0],-.1,.92,.2),v(D[1],-.1,.92,.2);let H=.12*c,P=.78*p,X=m*.6*p;I([P,D[0]+b/2,X],[P,D[1]-b/2,X],H,"rod"),E(D[0],P,m*.18*p,m*.8*p,H),E(D[1],P,m*.18*p,m*.8*p,H);let B=.07*c,z=g+.05*c+B,q=-m*.14*p;C([D[0],x[0]-.02*o,(x[0]+x[1])/2,x[1]+.02*o,D[1]].map((ce,W)=>[W===0||W===4?.6*p:z+(W===2?.01*c:0),ce,q*[.6,.95,1,.95,.6][W]]),B),r.add(s,Uc([[z-.01*c,f(.1),m*.1*p],[z-.01*c,f(.9),m*.1*p]],.032*c,1,6));for(let ce of[x[0]+.035*o,x[1]-.035*o])T(ce,-m*.02*p,.28*p,g,z+B+.03*c);let Q=m*.9*p;N([0,.33,.66,1].map((ce,W)=>[[.46,.5,.5,.46][W]*p,f(ce),Q]),2,.042*c,.09*c);for(let ce of[.33,.66])O(.5*p,f(ce),Q,m*.8*p,.3*c);L("gear",.55*p,f(.84),-m*.62*p,-m,10,.035*c,n.gunmetal,1.2)}else{S(u,d,.36);let D=.3*c,H=W=>Ze(1.1,.7,W)*p,P=[f(0)+b/2,f(.35+y()),f(.66+y()),f(1)-b/2],X=W=>H(W)+.26*p;M(P[0],H(0),D,X(0)),M(P[3],H(1),D,X(1)),v(P[1],-.1,.38,.58,!1),v(P[2],-.1,.38,.58,!1),r.add(s,Uc([[.6*p,f(.04),0],[.41*p,f(.8),0]],.03*c,1,6)),I([H(0),P[0]+b/2,0],[H(1),P[3]-b/2,0],D,"rod",[.12,.5,.86],12);let B=.07*c;for(let W of[1,-1])C([0,.33,.66,1].map((re,xe)=>[X(re)+[0,.02,.025,0][xe]*p,Ze(P[0],P[3],re),W*(.6+[0,.02,.02,0][xe]*W*m)*p]),B);T(f(.5),0,.72*p,H(.5)-.05*p,H(.5)+.39*p);let z=.45*p,q=-m*.82*p,Q=.12*c;I([z,P[3]-b/2,q],[z,P[1]+b/2,q],Q,"rod2",[.18,.76],10,n.gunmetal),E(P[3],z,-m*.5*p,-m*.97*p,Q,!0),E(P[1],z,-m*.5*p,-m*.97*p,Q,!0);let ce=m*.8*p;N([0,.3,.6,.74].map((W,re)=>[[.48,.54,.54,.48][re]*p,f(W),ce]),3,.042*c,.088*c);for(let W of[P[1],P[2]])O(.52*p,W,ce,m*.55*p,.34*c,!0);{let W=f(.84),re=m*.74*p,xe=.042*c,Le=11,fe=8;L("gearA",.74*p,W,re,m,Le,xe,n.gunmetal,1);let Fe=xe*(Le+fe)/2,St=-.3,je=Math.atan2(Math.cos(St),Math.sin(St));L("gearB",.74*p+Fe*Math.sin(St),W+Fe*Math.cos(St),re,m,fe,xe,n.chrome,-Le/fe,je+Math.PI+Le/fe*je-Math.PI/fe)}L("gearC",.76*p,f(.18),-m*.74*p,-m,10,.04*c,n.gunmetal,1.3)}return a};Oc.glassRam=(i,e,t)=>{let{M:n,glow:s,glass:a}=i,r=new eo(i),o=t.len,c=t.r,l=Math.min(.13*o,.75*c),h=1.2*c;Hf(r.B,i,{y0:0,y1:l,r:h,rc:.9*h,n:2,segs:12}),Hf(r.B,i,{y0:o-l,y1:o,r:h,rc:.9*h,n:2,segs:12}),r.B.add(a,Qt([[c,l-.01*o],[c,o-l+.01*o]],18)),r.B.add(n.black,Qt([[.36*c,.5*l],[.36*c,o-.5*l]],10));let u=l+.015*o,d=o-l-.015*o,f=Vn(Math.round((d-u)/(.4*c)),5,14);r.B.add(n.black,Uc(rS(.66*c,u,d,f,5,e()*Qe),.085*c,f*5,4));let p=d-u,x=u+.06*p,g=x+.3*p,m=(x+g)/2,y=r.node("sleeve");return r.bag(y).add(n.graphite,Qt([[.36*c,x],[.43*c,x],[.5*c,x+.06*c],[.5*c,g-.06*c],[.43*c,g],[.36*c,g]],12)),r.bag(y).add(s,Qt([[.51*c,m-.05*c],[.51*c,m+.05*c]],12)),r.slide(y,[0,1,0],.58*p),r};Oc.ribbedNeck=(i,e,t)=>{let n=new eo(i),s=t.n??3;return Hf(n.B,i,{y0:0,y1:t.len,r:t.r,rc:.8*t.r,n:s,lit:t.lit??Math.min(1,s-2),segs:12}),n};var Ug=new WeakMap,cS=i=>JSON.stringify(i,(e,t)=>typeof t=="number"?Math.round(t*1e4)/1e4:t);function lS(i,e,t){let n=Ug.get(e.M);n||Ug.set(e.M,n=new Map);let s=`${i}|${e.glow.uuid}|${e.glass.uuid}|${cS(t)}`,a=n.get(s);if(a)return a;Bf=Vn(t.detail??1,.3,1.5);let r;try{r=Oc[i](e,Pn((t.seed??1)*2654435761>>>0),t).done()}finally{Bf=1}let o=0,c=0;r.root.traverse(h=>{h.isMesh&&(o+=h.geometry.attributes.position.count/3,c++)}),r.root.updateMatrixWorld(!0);let l=new pn().setFromObject(r.root,!0).getCenter(new R).toArray();return a={root:r.root,spinners:r.spinners,slides:r.slides,tris:Math.round(o),meshes:c,center:l},n.set(s,a),a}function hS(i,e,t,n=1){let s=e.root.clone(!0);s.name=i;let a=[];s.traverse(c=>{c.isMesh&&c.userData.clear&&a.push(c)});let r=e.spinners.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],rate:c.rate*n,rest:l.quaternion.clone(),ax:new R(...c.axis)}}),o=e.slides.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],travel:c.travel,rest:l.position.clone(),ax:new R(...c.axis)}});return s.userData={kind:i,r:t.r,len:t.len??0,tris:e.tris,meshes:e.meshes,center:[...e.center],spinners:r,slides:o,clear:a},s}function _u(i,e,t,n){return hS(i,lS(i,e,t),t,n)}function Fg(i,{r:e=.32,w:t=null,seed:n=1,detail:s=1,faces:a=2,screws:r=5,rate:o=1}={}){return _u("jointCap",i,{r:e,w:t??.5*e,seed:n,detail:s,faces:a,screws:r},o)}function Og(i,{len:e=1.75,r:t=.32,r1:n=null,t0:s=.05,t1:a=.95,seed:r=1,detail:o=1,core:c=null,coreR:l=null,rate:h=1}={}){return _u("segmentMech",i,{len:e,r:t,r1:n??.82*t,t0:s,t1:a,seed:r,detail:o,core:c,coreR:l??.72*t},h)}function uS(i,{len:e=.65,r:t=.18,seed:n=1,detail:s=1}={}){return _u("glassRam",i,{len:e,r:t,seed:n,detail:s})}function Bg(i,{len:e=.15,r:t=.19,n=3,seed:s=1,detail:a=1,lit:r=null}={}){return _u("ribbedNeck",i,{len:e,r:t,n,seed:s,detail:a,lit:r??Math.min(1,n-2)})}function Hg(i,{lens:e,r:t=1.6,seed:n=1,detail:s=1,faces:a=2}={}){let{lf:r,lt:o,ls:c}=e,l=t,h=.2*l,u=Fg(i,{r:.21*l,w:.2*l,seed:n,detail:.85*s,faces:a}),d=Fg(i,{r:h,w:.19*l,seed:n+1,detail:s,faces:a}),f=Og(i,{len:r,r:.2*l,r1:.165*l,t0:.05,t1:1-(h+.14)/r,seed:n,detail:s}),p=Og(i,{len:o,r:.185*l,r1:.16*l,t0:(h+.08)/o,t1:.95,core:[.31,.68],coreR:.14*l,seed:n+2,detail:s}),x=uS(i,{len:.37*o,r:.115*l,seed:n,detail:s});x.position.y=.31*o;let g=Bg(i,{len:.1*c,r:.13*l,n:2,seed:n,detail:s,lit:-1}),m=Bg(i,{len:.11*c,r:.1*l,n:3,seed:n,detail:s});m.position.y=.39*c;let y=[{bone:"coxa",name:"HIP JOINT",obj:u},{bone:"femur",name:"FEMUR MECHANISM",obj:f},{bone:"tibia",name:"KNEE JOINT",obj:d},{bone:"tibia",name:"TIBIA MECHANISM",obj:p},{bone:"tibia",name:"GLASS RAM",obj:x},{bone:"tarsus",name:"ANKLE",obj:g},{bone:"tarsus",name:"NECK",obj:m}];for(let _ of y)_.center=new R(..._.obj.userData.center).add(_.obj.position).toArray();let b=_=>y.flatMap(S=>S.obj.userData[_]);return{coxa:[u],femur:[f],tibia:[d,p,x],tarsus:[g,m],pieces:y,spinners:b("spinners"),slides:b("slides"),clear:b("clear"),tris:y.reduce((_,S)=>_+S.obj.userData.tris,0),meshes:y.reduce((_,S)=>_+S.obj.userData.meshes,0)}}var dS=new Bt;function zg(i,e,t=.5-.5*Math.cos(e)){let n=i.isObject3D?i.userData:i;for(let s of n.spinners)s.obj.quaternion.copy(s.rest).multiply(dS.setFromAxisAngle(s.ax,s.rate*e));for(let s of n.slides)s.obj.position.copy(s.rest).addScaledVector(s.ax,s.travel*t)}var zi={head:{c:[0,.16,1.2],r:[1.47,.97,1.23]},abd:{c:[0,.6,-1.74],r:[1.6,1.36,1.6],pitch:18},leg:{lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:26,tht:-70,thick:1.6},eyes:[{a:17.7,e:16,r:.41},{a:-17.7,e:16,r:.41},{a:47,e:18,r:.235},{a:-47,e:18,r:.235},{a:64,e:24,r:.17},{a:-64,e:24,r:.17}],mask:{k:1.03,a0:-72,a1:72,e0:-20,e1:30,thick:.085},headPlates:{psi0:44,psi1:-64,phi:40,w:.07,k:1.06,thick:.05},headSides:{phi0:58,phi1:96,psi0:4,psi1:-58,k:1.05,thick:.045},bands:{phi:[0,40,-40,80,-80],w0:4.5,wTop:5,psi0:-76,psi1:64,k:1,thick:.1},shells:{coxa_shell:{y0:.04,y1:.46,r0:.2827,r1:.2678,arc:140,thick:.034,grooves:[.5]},tibia_top:{y0:.119,y1:.4314,r0:.2723,r1:.2576,arc:128,thick:.038,grooves:[.5]},tibia_cuff:{y0:1.0561,y1:1.4875,r0:.2604,r1:.2306,arc:128,thick:.038,bulge:.06,grooves:[.35,.7]},tarsus_cuff:{y0:.125,y1:.475,r0:.2128,r1:.1854,arc:170,thick:.032,grooves:[.5]},femur_shell_a:{y0:.07,y1:.8225,r0:.2944,r1:.2696,arc:118,thick:.042,bulge:.1,grooves:[.5]},femur_shell_b:{y0:.9275,y1:1.6275,r0:.2659,r1:.2429,arc:118,thick:.042,bulge:.1,grooves:[.35,.7]}},claw:{len:.625,r0:.16},palp:{a:35,e:-36,k:.84,out:.16,down:.8,fwd:.6,scale:2.4,len:.6,r:.145,r0:.03,wrap:.78,thick:.03,hairs:320,hairLen:[.1,.2],hairR:.015,hood:.74}};var zc=["core","frame","shell","eyes","palps","legs","claws","fan"];var pS=new R(1,0,0),ei=new R(0,1,0),Va=new R(0,0,1);function qg(i,e,t=0){let n=new Bt().setFromAxisAngle(new R(1,0,0),t),s=(a,r,o=1)=>new R(e.x*o*Math.cos(r)*Math.sin(a),e.y*o*Math.cos(r)*Math.cos(a),e.z*o*Math.sin(r));return{c:i,R:e,q:n,pitch:t,local:s,point:(a,r,o=1)=>s(a,r,o).applyQuaternion(n).add(i),normal:(a,r)=>{let o=s(a,r);return new R(o.x/(e.x*e.x),o.y/(e.y*e.y),o.z/(e.z*e.z)).applyQuaternion(n).normalize()},localNormal:(a,r)=>{let o=s(a,r);return new R(o.x/(e.x*e.x),o.y/(e.y*e.y),o.z/(e.z*e.z)).normalize()}}}var tn=qg(new R(...zi.head.c),new R(...zi.head.r)),ln=qg(new R(...zi.abd.c),new R(...zi.abd.r),zi.abd.pitch*Pe),Hc=(i,e,t=1)=>new R(tn.R.x*t*Math.cos(e)*Math.sin(i),tn.R.y*t*Math.sin(e),tn.R.z*t*Math.cos(e)*Math.cos(i)).add(tn.c),Vg=(i,e)=>{let t=Hc(i,e).sub(tn.c);return new R(t.x/tn.R.x**2,t.y/tn.R.y**2,t.z/tn.R.z**2).normalize()},Kt={lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:14*Pe,tht:-70*Pe,thick:1.6},mS=[{psi:0,foot:{L:[1.44,8.6],R:[-1.32,7.95]},bend:{L:.95,R:.93}},{psi:-26,foot:{L:[4.01,5.57],R:[-2.55,3.83]},bend:{L:.9,R:.74}},{psi:-53,foot:{L:[5.49,3.66],R:[-4.2,2.1]},bend:{L:.9,R:.86}},{psi:-80,foot:{L:[5.48,.99],R:[-4.3,-.5]},bend:{L:.9,R:.86}}],zf=[[1.46,-.6,1.68],[1.55,-.55,.92],[1.55,-.5,.2],[1.25,-.45,-.32]],gS=[1.3,1.17,1.06,1],Mu=new R(0,.3,0),Vf=-14.5*Pe,bS=20*Pe,Bc=13,vu=100*Pe,Gf=22*Pe,ns=1.8,xS=[112,125,138];function Qn(i,e,t){i.computeBoundingBox();let n=i.boundingBox.getCenter(new R);i.translate(-n.x,-n.y,-n.z);let s=Te(i,e,t);return s.position.copy(n),s}function Yf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new wa(n);return s.colorSpace=nn,s.anisotropy=8,s}function Wf({rings:i,ticks:e=0,tickR:t=[.55,.62],dots:n=0,dotR:s=.86,core:a=.2,halo:r=!0,base:o="#000"}){return Yf(256,256,(c,l)=>{let h=l/2;if(c.fillStyle=o,c.fillRect(0,0,l,l),r){let u=c.createRadialGradient(h,h,h*.35,h,h,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.8,"rgba(40,190,235,0.35)"),u.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=u,c.fillRect(0,0,l,l)}for(let[u,d,f,p]of i)c.globalAlpha=p??1,c.strokeStyle=f,c.lineWidth=d,c.beginPath(),c.arc(h,h,u*h,0,Qe),c.stroke();c.globalAlpha=.9,c.strokeStyle="#5beaff",c.lineWidth=2.2;for(let u=0;u<e;u++){let d=u/e*Qe;c.beginPath(),c.moveTo(h+t[0]*h*Math.cos(d),h+t[0]*h*Math.sin(d)),c.lineTo(h+t[1]*h*Math.cos(d),h+t[1]*h*Math.sin(d)),c.stroke()}c.fillStyle="#8ff6ff";for(let u=0;u<n;u++){let d=u/n*Qe;c.beginPath(),c.arc(h+s*h*Math.cos(d),h+s*h*Math.sin(d),3.2,0,Qe),c.fill()}if(a>0){let u=c.createRadialGradient(h,h,0,h,h,a*h);u.addColorStop(0,"#ffffff"),u.addColorStop(.35,"#a6fbff"),u.addColorStop(1,"rgba(0,0,0,0)"),c.globalAlpha=1,c.fillStyle=u,c.beginPath(),c.arc(h,h,a*h,0,Qe),c.fill()}c.globalAlpha=1})}var Gg=i=>i<.7?.16+.84*Math.pow(Math.sin(Math.PI/2*(i/.7)),.9):Math.sqrt(Math.max(0,1-((i-.7)/.3)**2));function Xf(i,e,t=.1,n=14,s=30){let a=[],r=[],o=[];for(let l=0;l<=s;l++){let h=l/s,u=Gg(h)*e/2;for(let d=0;d<=n;d++){let f=d/n*2-1,p=f*u;a.push(p,h*i,t*e*f*f*Gg(h)),r.push((f+1)/2,h)}}for(let l=0;l<s;l++)for(let h=0;h<n;h++){let u=l*(n+1)+h;o.push(u,u+1,u+n+1,u+1,u+n+2,u+n+1)}let c=new It;return c.setAttribute("position",new ut(a,3)),c.setAttribute("uv",new ut(r,2)),c.setIndex(o),c.computeVertexNormals(),c}var Wg=(i=1)=>Yf(128,256,(e,t,n)=>{let s=h=>Math.min(1,h*i),a=e.createLinearGradient(0,n,0,0);a.addColorStop(0,`rgba(5,34,42,${s(1)})`),a.addColorStop(.26,`rgba(10,82,98,${s(1)})`),a.addColorStop(.5,`rgba(19,149,171,${s(.98)})`),a.addColorStop(.8,`rgba(38,207,224,${s(.96)})`),a.addColorStop(1,`rgba(112,224,236,${s(.95)})`),e.fillStyle=a,e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,t,0);r.addColorStop(.28,"rgba(120,240,255,0)"),r.addColorStop(.5,`rgba(160,246,255,${s(.38)})`),r.addColorStop(.72,"rgba(120,240,255,0)"),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle="#e8feff";for(let h=1;h<18;h++){let u=h/18*t;e.globalAlpha=h===9?.95:.5,e.lineWidth=h===9?2.4:.9,e.beginPath(),e.moveTo(u,n*.95),e.lineTo(u,2),e.stroke()}let o=Pn(9);e.lineWidth=1,e.globalAlpha=.42;for(let h=0;h<12;h++){let u=n*(.05+.05*o()),d=h/12*t,f=(h+1)/12*t;for(;u<n*.9;)e.beginPath(),e.moveTo(d,u),e.quadraticCurveTo((d+f)/2,u-3-4*o(),f,u+(o()-.5)*6),e.stroke(),u+=n*(.08+.08*o())}e.globalAlpha=1;let c=(h,u)=>{let d=e.createLinearGradient(h,0,u,0);d.addColorStop(0,"rgba(232,255,255,1)"),d.addColorStop(1,"rgba(120,235,255,0)"),e.fillStyle=d,e.fillRect(Math.min(h,u),0,Math.abs(u-h),n)};c(2,11),c(t-2,t-11);let l=e.createLinearGradient(0,2,0,18);l.addColorStop(0,"rgba(232,255,255,1)"),l.addColorStop(1,"rgba(120,235,255,0)"),e.fillStyle=l,e.fillRect(0,2,t,16),e.fillStyle="rgba(6,44,54,0.95)",e.fillRect(0,0,2.5,n),e.fillRect(t-2.5,0,2.5,n),e.fillRect(0,0,t,2.5)}),yS=()=>Yf(128,128,(i,e)=>{let t=e/2,n=i.createRadialGradient(t,t,0,t,t,t);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.12,"rgba(210,252,255,0.85)"),n.addColorStop(.4,"rgba(90,225,255,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,e,e),i.globalCompositeOperation="lighter";for(let[s,a]of[[1,0],[0,1]]){let r=i.createLinearGradient(t-s*t,t-a*t,t+s*t,t+a*t);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,s?i.fillRect(0,t-2.5,e,5):i.fillRect(t-2.5,0,5,e)}});function kc(i,e,t,n,s=230*Pe,a=.022,r=24,o=16,c=0){return Ti((l,h)=>{let u=Ze(i,e,h),d=Math.pow(Math.abs(2*h-1),6),f=Ze(t,n,h)*(1+c*Math.sin(Math.PI*h))*(1-.16*d),p=Math.PI+l*s/2;return new R(f*Math.cos(p),u,f*Math.sin(p))},{u:[-1,1,r],v:[0,1,o],thick:a})}function jf(i,e,t=-15*Pe,n=195*Pe,s=.035,a=.02){let r=new Js;r.absarc(0,0,i,t,n,!1),r.absarc(0,a,e,n,t,!0);let o=new Ra(r,{depth:s,bevelEnabled:!0,bevelThickness:s*.3,bevelSize:s*.3,bevelSegments:2,curveSegments:24});return o.translate(0,0,-s/2),o}function qf(i,e,t,n){let s=[];for(let a=0;a<n;a++){let r=Ze(e,t,n>1?a/(n-1):.5);s.push(new _n(i,i*.16,8,32).rotateX(Math.PI/2).translate(0,r,0))}return s.push(new kt(i*.88,i*.88,t-e+i*.3,24).translate(0,(e+t)/2,0)),Ac(s)}var Su={uTime:{value:0},uAmp:{value:.02}};function Xg(i){let e=new $t({color:"#26CFE0",emissive:"#26CFE0",emissiveIntensity:.2,roughness:.32,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.uTime=Su.uTime,t.uniforms.uAmp=Su.uAmp,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh;
attribute vec3 aDir;
uniform float uTime;
uniform float uAmp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float hh = position.y * position.y;
transformed += aDir * hh * uAmp * ( 0.65 * sin( uTime * 5.1 + aPh ) + 0.35 * sin( uTime * 8.7 + aPh * 1.7 ) );`)},e.customProgramCacheKey=()=>"spider-hair",e}function jg(i,e,t,n=.0065){let s=new Ho(n,1,3,3,!0).translate(0,.5,0),a=e.length,r=new Float32Array(a),o=new Float32Array(a*3),c=new bs(s,i,a),l=new Bt,h=new Be,u=new R,d=new R;return e.forEach((f,p)=>{l.setFromUnitVectors(ei,f.dir),u.set(1,f.len,1),h.compose(f.p,l,u),c.setMatrixAt(p,h),d.copy(t).applyQuaternion(l.clone().invert()),d.y=0,d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize(),o.set([d.x,0,d.z],p*3),r[p]=f.ph}),s.setAttribute("aPh",new vi(r,1)),s.setAttribute("aDir",new vi(o,3)),c.castShadow=!1,c.receiveShadow=!1,c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),c}var _S={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"};function Yg(i,{bodyY:e=0,floorY:t=-1.3,lib:n=null}={}){let s=_S;i=Object.assign({},i,{graphite:new Gt({color:s.graphite,metalness:.85,roughness:.3}),gunmetal:new Gt({color:s.metal,metalness:.85,roughness:.3}),black:new Gt({color:s.deepBlack,metalness:.6,roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),accent:new Gt({color:s.cyan,roughness:.2,clearcoat:1,clearcoatRoughness:.05,emissive:s.cyan,emissiveIntensity:.15})});let a=(F,j)=>n&&n.get(F)||j(),r=new st;r.name="maratus",r.position.y=e;let o=t-e,c=new Qh({reach:.85}),l=new hu({floorY:t,gap:.05,shelfGap:.14}),h=[],u=Pn(77),d=Pn(4),f={shell:[.05,.85],eyes:[.12,.92],palps:[.1,.9],legs:[.08,.95],claws:[.12,1],fan:[.15,.95],frame:[.3,1],core:[.3,1]},p={shell:1.5,eyes:1.4,palps:1.3,legs:1.25,claws:1.7,fan:1.45,frame:.7,core:.85},x={shell:.5,eyes:2,palps:1.2,legs:.9,claws:1.6,fan:.6,frame:.2,core:1.2},g=ln.c.clone().sub(Mu).applyAxisAngle(ei,Vf).add(Mu),m=new Bt,y=new R,b=(F,j,ne=r)=>{ne.add(F),ne.updateWorldMatrix(!0,!1);let ee=new R(...j.from).normalize(),ie=ee.clone();if(j.layer==="core"&&!j.keepDir){F.updateWorldMatrix(!0,!1);let pt=F.getWorldPosition(y).sub(r.position).sub(g);pt.lengthSq()>1e-4&&(ie=pt.normalize().lerp(ee,.3).normalize())}ne.getWorldQuaternion(m).invert();let se=ie.clone().applyQuaternion(m),K=/BOLT|SCREW|RIVET/.test(j.name||""),[Ue,Ce]=f[j.layer],Ye=null,Oe=j.spinAmt??x[j.layer];return Oe&&(Ye={axis:new R().crossVectors(se,Math.abs(se.y)<.9?ei:Va).normalize().toArray(),ang:Oe*(u()<.5?-1:1)}),j.noFlat||l.add(F,{layer:j.layer,from:j.from,dist:j.dist??.35,spin:j.spin||0,group:j.group,cols:j.cols,seq:j.seq,name:j.name,count:j.count??1}),c.add(F,{dir:se.toArray(),dist:(j.xdist??p[j.layer])*(K?1.3:.85+.3*u()),s:Ue+(K?.04:0),f:Ce,spin:Ye,rate:F.userData.rate||0,raxis:F.userData.raxis||[0,1,0],layer:j.layer,name:j.name,count:j.count??1})},_=new $t({color:"#000000",emissive:s.cyanGlow,emissiveIntensity:2.4}),S=new $t({color:"#000000",emissive:s.cyanGlow,emissiveIntensity:2.4}),v=new $t({color:"#000000",emissive:s.cyan,emissiveIntensity:2}),M=new $t({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.7,5,s.cyan],[.88,2,s.cyanDark,.5],[.5,2,s.cyanDark,.4]],ticks:60,tickR:[.76,.82],core:.15,halo:!1,base:s.deepBlack}),emissiveIntensity:1.2,roughness:.6}),E=new $t({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.55,7,s.cyanGlow],[.93,2,s.cyanDark,.7],[.36,2,s.cyanDark,.45]],ticks:36,tickR:[.62,.68],core:.12,halo:!0,base:s.graphite}),emissiveIntensity:1.3,roughness:.6}),I=.53,C=new Gt({color:s.deepBlack,roughness:.1,metalness:.1,clearcoat:1,clearcoatRoughness:.05,emissive:s.cyanDark,emissiveIntensity:.55}),T=new $t({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.95,5,s.cyan],[.84,9,s.cyanDark,.9],[.66,3,s.cyanGlow],[.5,6,s.cyan],[.34,2,s.cyanGlow]],ticks:72,tickR:[.72,.8],dots:24,dotR:.9,core:.14}),emissiveIntensity:1.2,roughness:.5}),N=new Gt({color:s.cyanGlass,roughness:.08,metalness:0,transmission:.9,thickness:.18,ior:1.45,clearcoat:1,clearcoatRoughness:.04,emissive:s.cyan,emissiveIntensity:.6,side:cn,attenuationColor:new qe(s.cyanDark),attenuationDistance:.6}),O=new Gt({color:s.cyan,roughness:.1,metalness:.35,clearcoat:1,clearcoatRoughness:.03,emissive:s.cyan,emissiveIntensity:.3}),L=new Gt({color:"#020809",roughness:.03,metalness:0,transparent:!0,opacity:.5,clearcoat:1,clearcoatRoughness:.02,envMap:i.lens.envMap,envMapIntensity:.55,depthWrite:!1}),D=new Gt({color:"#ffffff",map:Wg(1),emissive:"#26CFE0",emissiveMap:Wg(.8),emissiveIntensity:.3,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.08,transparent:!0,depthWrite:!1,side:cn}),H=D.clone();H.emissiveIntensity=.75;let P=D.clone();P.opacity=.62,P.emissiveIntensity=.12;let X=Xg(i),B=Xg(i);B.color.set(s.cyan);let z=new Gt({color:s.armor,roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.62}),q=z.clone();q.color.set(s.armor),q.clearcoat=.35,q.clearcoatRoughness=.3;let Q=D.clone();Q.emissiveIntensity=.65;for(let F of[D,Q,H])F.color.set(s.cyanGlass);P.color.set(s.armorLight);let ce=new Gt({color:s.graphite,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.03,emissive:s.cyan,emissiveIntensity:.9}),W=yS(),re=new st;r.add(re);let xe=new st;xe.position.copy(Mu),xe.rotation.y=Vf,r.add(xe);let Le=new st;Le.position.copy(Mu).negate(),xe.add(Le);let fe=new st;fe.position.copy(ln.c),fe.quaternion.copy(ln.q),Le.add(fe);let Fe=(F,j,ne=1)=>ln.local(F,j,ne),St=[],je=[],dt=4,ft=new st;ft.scale.setScalar(1.5),fe.add(ft);let Y=(F,j,ne)=>Ti((ie,se)=>{let K=Math.PI+ie*(Math.PI/2+.25),Ue=Ze(-80,82,se)*Pe;return ne?F.local(K,Ue,j):F.local(K,Ue,j).add(F.c)},{u:[-1,1,36],v:[0,1,30],thick:.03}),oe=Qn(Y(tn,.9,!1),i.black);b(oe,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"HEAD PAN"},re);let de=Qn(Y(ln,.88,!0),i.black);b(de,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"BELLY PAN"},fe);let be=new st;be.add(Te(new kt(.3,.34,.5,32).rotateX(Math.PI/2),i.black)),be.add(Te(new _n(.31,.035,10,40),i.accent)),be.add(Te(new _n(.32,.016,8,40).translate(0,0,.14),_,{cast:!1})),be.position.set(0,.3,-.02),b(be,{layer:"frame",from:[0,-1,0],dist:.4,group:"waist",name:"WAIST JOINT"});let ge=Te(new kt(.27,.27,.46,48).rotateX(Math.PI/2),i.black);b(ge,{layer:"core",from:[0,1,0],dist:.6,seq:0,group:"engine",name:"ENGINE DRUM"},ft);let He=new st;He.add(Te(new kt(.21,.21,.03,48).rotateX(Math.PI/2),T,{cast:!1})),He.add(Te(new _n(.22,.018,10,48),i.chrome)),He.position.set(0,0,.245),He.userData.rate=1.6,He.userData.raxis=[0,0,1],b(He,{layer:"core",from:[0,0,1],dist:.5,seq:1,group:"engine",name:"CORE DISC"},ft);let Ge=[];for(let F=0;F<6;F++){let j=F/6*Qe+Qe/12,ne=new R(Math.cos(j),Math.sin(j),0),ee=new st;ee.add(Te(new kt(.075,.075,.22,24).translate(0,.11,0),i.gunmetal));for(let se=0;se<5;se++)ee.add(Te(new kt(.1,.1,.012,24).translate(0,.04+se*.035,0),i.black));ee.add(Te(new kt(.06,.08,.05,24).translate(0,.245,0),F%2?i.accent:i.chrome)),ee.position.copy(ne.clone().multiplyScalar(.26)),ee.quaternion.setFromUnitVectors(ei,ne),b(ee,{layer:"core",from:tt(ne),dist:.4,seq:2,group:"cylinders",cols:6,name:"CYLINDER"},ft);let ie=Te(new kt(.03,.03,.2,16).translate(0,.1,0),i.chrome);ie.position.copy(ne.clone().multiplyScalar(.33)),ie.quaternion.copy(ee.quaternion),ie.userData.out=ne.clone(),ie.userData.ph=F*1.05,b(ie,{layer:"core",from:tt(ne),dist:.35,seq:3,group:"pistons",cols:6,name:"PISTON ROD"},ft),Ge.push(ie)}function tt(F){return F.clone().applyQuaternion(ln.q).applyAxisAngle(ei,Vf).toArray()}let mt=[];[[.21,30,5,0,0,-.27,i.graphite,.9],[.13,18,0,.27,.12,-.27,i.gunmetal,-1.45],[.11,16,0,-.25,-.1,-.26,i.deep,-1.7]].forEach(([F,j,ne,ee,ie,se,K,Ue],Ce)=>{let Ye=Te(Ps({teeth:j,r:F,thick:.035,spokes:ne}).rotateX(Math.PI/2),K);Ye.position.set(ee,ie,se),Ye.userData.rate=Ue,Ye.userData.raxis=[0,0,1],b(Ye,{layer:"core",from:tt(new R(0,0,-1)),dist:.4,seq:4,group:"gears",cols:3,name:"GEAR"},ft),mt.push(Ye)}),[[0,.33,.05,22,.1,i.anodized,1.2],[.12,.36,-.12,14,.065,i.chrome,-1.9],[-.13,.35,.14,14,.065,i.graphite,-1.9]].forEach(([F,j,ne,ee,ie,se,K])=>{let Ue=Te(Ps({teeth:ee,r:ie,thick:.03}),se);Ue.position.set(F,j,ne),Ue.userData.rate=K,b(Ue,{layer:"core",from:tt(ei),dist:.35,seq:5,group:"gear-train",cols:3,name:"TRAIN GEAR"},ft)});for(let F=0;F<6;F++){let j=F/6*Qe+Qe/12,ne=j+Qe/6,ee=[];for(let ie=0;ie<=8;ie++){let se=Ze(j,ne,ie/8),K=.5+.06*Math.sin(Math.PI*ie/8);ee.push(new R(K*Math.cos(se),K*Math.sin(se),.06*Math.sin(Math.PI*ie/8)))}b(Qn(ou(ee,.024,{ribs:30,depth:.2}),F%2?_:i.black),{layer:"core",from:tt(new R(Math.cos(j+.5),Math.sin(j+.5),0)),dist:.35,seq:6,group:"hoses",cols:6,name:"HOSE"},ft)}let bt=[];for(let F of[1,-1]){let j=F*100*Pe,ne=2*Pe,ee=new st;ee.add(Te(new kt(.42,.42,.04,64).rotateX(Math.PI/2),T,{cast:!1})),ee.add(Te(Ps({teeth:56,r:.47,thick:.05,hole:.41}).rotateX(Math.PI/2),i.graphite)),ee.add(Te(new _n(.435,.016,8,72),i.chrome)),ee.add(Te(new kt(.1,.1,.1,32).rotateX(Math.PI/2),i.gunmetal)),ee.position.copy(Fe(j,ne,.93)),ee.quaternion.setFromUnitVectors(Va,ln.localNormal(j,ne)),ee.userData.rate=1.1*F,ee.userData.raxis=[0,0,1],b(ee,{layer:"core",from:tt(ln.localNormal(j,ne)),dist:.5,seq:7,group:"turbines",cols:2,name:"TURBINE",keepDir:!0},fe),bt.push(ee)}let G=[];for(let F=0;F<4;F++){let j=[-62,-34,34,62][F]*Pe,ne=-44*Pe,ee=new st;ee.add(Te(new en(.16,32,16,0,Qe,0,Math.PI/2),ce)),ee.add(Te(new _n(.16,.022,10,36).rotateX(Math.PI/2),i.chrome)),ee.position.copy(Fe(j,ne,.95)),ee.quaternion.setFromUnitVectors(ei,ln.localNormal(j,ne)),b(ee,{layer:"core",from:tt(ln.localNormal(j,ne)),dist:.4,seq:8,group:"bulbs",cols:4,name:"GLOW BULB",keepDir:!0},fe),G.push(ee)}If(i,{count:150,seed:31,size:[1.9,3.2],place:F=>{let j=(F()*2-1)*118*Pe,ne=Ze(-70,60,F())*Pe;return{pos:Fe(j,ne,.84),normal:ln.localNormal(j,ne)}}}).forEach((F,j)=>b(F,{layer:"core",from:tt(F.position.clone().normalize()),dist:.3,seq:9+Math.floor(j/15),group:`mech-${F.userData.kind}`,cols:12,name:"MECH"},fe)),If(i,{count:140,seed:41,size:[1.6,2.6],place:F=>{let j=(F()*2-1)*105*Pe,ne=Ze(-60,46,F())*Pe;return{pos:tn.point(j,ne,.97),normal:tn.normal(j,ne)}}}).forEach((F,j)=>b(F,{layer:"core",from:F.position.clone().sub(tn.c).normalize().toArray(),dist:.3,seq:9+Math.floor(j/15),group:`mech-${F.userData.kind}`,cols:12,name:"MECH",keepDir:!0},re));let wt=new st,we=0,Ot=-8*Pe;wt.add(Te(new kt(.4,.4,.04,64),T,{cast:!1})),wt.add(Te(Ps({teeth:52,r:.45,thick:.05,hole:.4}),i.graphite)),wt.add(Te(new _n(.415,.016,8,72).rotateX(Math.PI/2).translate(0,.025,0),i.chrome)),wt.position.copy(tn.point(we,Ot,.97)),wt.quaternion.setFromUnitVectors(ei,tn.normal(we,Ot)),wt.userData.rate=.7,b(wt,{layer:"core",from:[0,1,0],dist:.5,seq:1,group:"crown",name:"CROWN DISC",keepDir:!0},re);let Ke=1.03,ht=(F,j,ne)=>{let ee=a(F<0?"mask_L":"mask_R",()=>Ti((se,K)=>Hc(Ze(F,j,se),Ze(-28,46,K)*Pe,Ke),{u:[0,1,30],v:[0,1,22],thick:.085})),ie=Qn(ee,z);return b(ie,{layer:"shell",from:[Math.sign(F+j)*.4,0,1],dist:.5,group:"mask",cols:2,name:ne,count:1},re),ie},U=ht(-72*Pe,0,"FACE MASK L"),w=ht(0,72*Pe,"FACE MASK R"),J=[];for(let F of[1,-1]){let j=a(F>0?"headplate_R":"headplate_L",()=>Ti((se,K)=>{let Ue=Ze(44,-64,K)*Pe,Ce=.15*Math.sqrt(Math.max(.05,1-Math.pow(Math.abs(2*K-1),8)));return tn.point(F*40*Pe+se*Ce,Ue,1.06)},{u:[-1,1,8],v:[0,1,30],thick:.05})),ne=Qn(j,z);b(ne,{layer:"shell",from:[F*.4,1,0],dist:.45,group:"head-plates",cols:2,name:"HEAD PLATE"},re),ne.userData.hinge=tn.point(F*40*Pe,44*Pe,1.06).sub(ne.position),ne.userData.axis=new R(1,0,0),ne.userData.sign=1,J.push(ne);let ee=a(F>0?"headside_R":"headside_L",()=>Ti((se,K)=>tn.point(F*Ze(58,96,se)*Pe,Ze(4,-58,K)*Pe,1.05),{u:[0,1,10],v:[0,1,24],thick:.045})),ie=Qn(ee,z);b(ie,{layer:"shell",from:[F,.3,0],dist:.45,group:"head-plates",cols:2,name:"SIDE PLATE"},re),J.push(ie),ie.userData.hinge=tn.point(F*96*Pe,-27*Pe,1.05).sub(ie.position),ie.userData.axis=new R(0,0,1),ie.userData.sign=-F}let ye=[];zi.bands.phi.forEach((F,j)=>{let ne=F*Pe,ee=(j===0?zi.bands.wTop:zi.bands.w0)*Pe,ie=(Ue,Ce)=>{let Ye=Ze(-76,64,Ce)*Pe,Oe=ee*Math.sqrt(Math.max(.3,1-Math.pow(Math.abs(2*Ce-1),12)));return Fe(ne+Ue*Oe,Ye,1)},se=Qn(a(`band_${j}`,()=>Ti(ie,{u:[-1,1,8],v:[0,1,44],thick:.1})),z);for(let Ue=0;Ue<3;Ue++){let Ce=.22+Ue*.28,Ye=ie(0,Ce).add(ln.localNormal(ne,Ze(-76,64,Ce)*Pe).multiplyScalar(.06)).sub(se.position),Oe=Te(new en(.03,12,8),i.accent,{cast:!1});Oe.position.copy(Ye),se.add(Oe)}let K=ln.localNormal(ne,0);b(se,{layer:"shell",from:tt(K),dist:.5,seq:j,group:"bands",cols:5,name:"ABDOMEN PLATE",count:4},fe),se.userData.hinge=ie(0,0).sub(se.position),se.userData.axis=new R().crossVectors(Va,K).normalize(),se.userData.out=K.clone(),se.userData.k=j,ye.push(se)});let Ne=[],De=[20,-20,60,-60,100,-100];De.forEach((F,j)=>{let ne=F*Pe,ee=[];for(let se=0;se<=40;se++)ee.push(Fe(ne,Ze(-66,56,se/40)*Pe,.8));let ie=Te(Rc(ee,.03,80,8),_,{cast:!1});if(b(ie,{layer:"core",from:tt(ln.localNormal(ne,0)),dist:.3,seq:12,group:"glow-strips",cols:6,name:"GLOW STRIP",keepDir:!0},fe),Ne.push(ie),!(Math.abs(F)>90))for(let se of[dt*Pe]){let K=new st;K.add(Te(new kt(.29,.29,.03,48).rotateX(Math.PI/2),T,{cast:!1})),K.add(Te(Ps({teeth:44,r:.33,thick:.04,hole:.29}).rotateX(Math.PI/2),i.graphite)),K.add(Te(new _n(.3,.016,8,56),i.chrome)),K.add(Te(new kt(.06,.06,.07,24).rotateX(Math.PI/2),i.gunmetal)),K.position.copy(Fe(ne,se,.95)),K.quaternion.setFromUnitVectors(Va,ln.localNormal(ne,se)),K.userData.rate=(j%2?-1:1)*1.3,K.userData.raxis=[0,0,1],b(K,{layer:"core",from:tt(ln.localNormal(ne,se)),dist:.35,seq:12,group:"glow-discs",cols:6,name:"REACTOR PORT",keepDir:!0},fe)}});let le={...i,chrome:new $t({color:"#d2d9dc",roughness:.3,metalness:1}),steel:new $t({color:"#aab3b8",roughness:.36,metalness:1}),gunmetal:new $t({color:"#2b3537",roughness:.4,metalness:.7}),graphite:new $t({color:"#111717",roughness:.45,metalness:.5}),black:new $t({color:"#050707",roughness:.5,metalness:.2})},he=[-50,-24,dt,30,52],Ee=0;for(let F of De)for(let j of he){let ne=Math.abs(F)>90;if(j===dt||ne&&(j===-50||j===52))continue;let ee=F*Pe,ie=j*Pe,se=ln.localNormal(ee,ie),K=Fe(ee-15*Pe,ie).distanceTo(Fe(ee+15*Pe,ie))/2,Ue=Fe(ee,ie-13*Pe).distanceTo(Fe(ee,ie+13*Pe))/2,Ce=Vn(Math.min(K,Ue)*1.3,.2,.52),Ye=Lg({M:le,glow:_,glass:N,radius:Ce,seed:301+Ee,depth:.28,density:1,detail:ne?.7:1}),Oe=Ye.group;Oe.position.copy(Fe(ee,ie,.965)),Oe.quaternion.setFromUnitVectors(ei,se),Oe.rotateY(Ee*2.39),fe.add(Oe);let pt=tt(se);Ye.parts.forEach(Xe=>{b(Xe,{layer:"core",from:pt,dist:.28,seq:1+Ee%8,group:`win-${Xe.userData.kind||"stand"}`,cols:14,name:String(Xe.userData.kind||"standoff").toUpperCase(),spinAmt:.6,noFlat:!0,keepDir:!0},Oe)}),l.add(Oe,{layer:"core",from:pt,dist:.3,group:"window-units",cols:12,seq:Ee%8,name:"MECH UNIT",count:Ye.parts.length});for(let Xe of Ye.spinners)Xe.obj&&St.push({obj:Xe.obj,ax:new R(...Xe.axis),rate:Xe.rate,rest:Xe.obj.quaternion.clone()});for(let Xe of Ye.slides)Xe.obj&&je.push({obj:Xe.obj,ax:new R(...Xe.axis),travel:Xe.travel,rest:Xe.obj.position.clone(),ph:je.length*1.7});h.push(...Ye.clear),Oe.traverse(Xe=>{Xe.isMesh&&(Xe.receiveShadow=!1)}),Ee++}let k=new $t({color:"#000000",emissive:s.cyan,emissiveIntensity:1.1}),ue=Te(new en(.42,32,20),k,{cast:!1});b(ue,{layer:"core",from:tt(ei),dist:.4,seq:0,group:"engine",name:"REACTOR CORE",keepDir:!0},fe);let ae=new Ln({color:new qe(.004,.035,.045),transparent:!0,opacity:.96,depthWrite:!1}),Ae=Te(new en(1,64,40).scale(ln.R.x*.84,ln.R.y*.84,ln.R.z*.84),ae,{cast:!1,receive:!1});fe.add(Ae),h.push(Ae);let ve=Te(new en(1,48,32).scale(tn.R.x*.8,tn.R.y*.8,tn.R.z*.8).translate(tn.c.x,tn.c.y,tn.c.z),ae,{cast:!1,receive:!1});re.add(ve),ve.visible=!1,h.push(ve);let Re=new Ji(i.pal.glow,30,4.5,2);fe.add(Re);let nt=new Ji(i.pal.glow,12,2.6,2);nt.position.copy(tn.point(0,-8*Pe,.6)),re.add(nt);let Rt=Qn(Ti((F,j)=>Fe(F*Qe,Ze(-90,-72,j)*Pe,1.01),{u:[0,1,40],v:[0,1,6],thick:.05}),z);b(Rt,{layer:"shell",from:tt(new R(0,0,-1)),dist:.4,group:"caps",name:"TAIL CAP"},fe);let _e=Qn(Ti((F,j)=>Fe(F*Qe,Ze(74,90,j)*Pe,1),{u:[0,1,40],v:[0,1,6],thick:.05}),i.graphite);b(_e,{layer:"shell",from:[0,-.5,1],dist:.3,group:"caps",name:"WAIST CAP"},fe);let lt=zi.eyes,Mt=[];lt.forEach((F,j)=>{let ne=F.a*Pe,ee=F.e*Pe,ie=Vg(ne,ee),se=new st;se.position.copy(Hc(ne,ee,Ke)).addScaledVector(ie,.03),se.quaternion.setFromUnitVectors(Va,ie),re.add(se);let K=F.r,Ue=[[K*.95,-.25*K],[K*1.1,-.25*K],[K*1.1,.1*K],[K*1.07,.24*K],[K*1,.27*K],[K*.97,.18*K],[K*.96,-.1*K]].map(([ct,at])=>new me(ct,at)),Ce=Te(new Dr(Ue,64).rotateX(Math.PI/2),i.chrome);b(Ce,{layer:"eyes",from:ie.toArray(),dist:.4,seq:j,group:"bezels",cols:4,name:"EYE BEZEL"},se);let Ye=Te(new en(K*.99,32,16,0,Qe,Math.PI/2,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.6),i.black);b(Ye,{layer:"eyes",from:ie.toArray(),dist:.3,seq:j,group:"eye-cups",cols:4,name:"EYE CUP"},se);let Oe=new st,pt=Te(new Pr(K*.96,56),M,{cast:!1});pt.position.z=0;let Xe=Te(new en(K*.98,40,20,0,Qe,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.5),L,{cast:!1}),ot=Te(new _n(K*.7,K*.022,8,56),S,{cast:!1});ot.position.z=.06*K;let We=Te(new en(K*.12,16,10),S,{cast:!1});We.position.z=K*.42,Oe.add(pt,ot,Xe,We),Oe.position.z=.08*K,Oe.userData.layersZ=Oe.children.map(ct=>ct.position.z),b(Oe,{layer:"eyes",from:ie.toArray(),dist:.45,seq:8+j,group:"eyeballs",cols:4,name:"EYEBALL",count:4},se),h.push(Xe);for(let ct of[-1,1]){let at=Te(pg(.016,.011,.026),i.chrome);at.position.set(ct*K*.73,K*.73,.25*K),at.quaternion.setFromUnitVectors(ei,Va),b(at,{layer:"eyes",from:ie.toArray(),dist:.2,spin:3,seq:16+j,group:"eye-screws",cols:16,name:"EYE SCREW"},se)}Mt.push({anchor:se,ball:Oe,base:se.position.clone(),n:ie,k:j,R:K})});let ke=-30*Pe,Ft=new st;Ft.position.copy(Hc(0,ke,.93)),Ft.quaternion.setFromUnitVectors(Va,Vg(0,ke)),re.add(Ft);let un=Te(new en(1,48,28).scale(.66,.36,.34),i.black);b(un,{layer:"frame",from:[0,-.6,1],dist:.4,group:"jaw",name:"JAW"},Ft);for(let F=0;F<5;F++){let j=.17-F*.08,ne=.92*Math.sqrt(Math.max(.1,1-(j/.36)**2)),ee=Te(new Cr(.026,ne,4,14).rotateZ(Math.PI/2),F%2?i.graphite:i.gunmetal);if(ee.position.set(0,j,.3*Math.sqrt(Math.max(.05,1-(j/.36)**2))+.012),b(ee,{layer:"frame",from:[0,-.4,1],dist:.35,seq:F,group:"jaw-ribs",cols:5,name:"JAW RIB"},Ft),F<4){let ie=j-.04,se=.8*Math.sqrt(Math.max(.1,1-(ie/.36)**2)),K=Te(new Si(se,.016,.012),_,{cast:!1});K.position.set(0,ie,.3*Math.sqrt(Math.max(.05,1-(ie/.36)**2))-.006),b(K,{layer:"core",from:[0,-.4,1],dist:.3,seq:13,group:"jaw-lights",cols:4,name:"JAW LIGHT",keepDir:!0},Ft)}}let Wi=[];for(let F of[1,-1]){let j=new st;j.add(Te(cu([[0,0,0],[0,-.15,.05],[0,-.3,.02]],.06,.006,20,12),i.black)),j.add(Te(new en(.016,10,8).translate(0,-.3,.02),_,{cast:!1})),j.add(Te(qf(.07,-.02,.04,2),i.gunmetal)),j.position.set(F*.15,-.12,.26),b(j,{layer:"palps",from:[F*.2,-1,.6],dist:.3,group:"fangs",cols:2,name:"FANG",count:3},Ft),Wi.push(j)}let Wt=zi.palp,la=F=>Wt.r0+Wt.r*Math.sqrt(Math.sin(Math.PI*(.15+.85*F)))*(1-.6*F),Pu=F=>.075*(1-.45*F),Ya=[];for(let F of[1,-1]){let j=new st;j.position.copy(Hc(F*Wt.a*Pe,Wt.e*Pe,Wt.k)),j.quaternion.setFromUnitVectors(new R(0,-1,0),new R(F*Wt.out,-Wt.down,Wt.fwd).normalize()),j.scale.setScalar(Wt.scale),re.add(j);let ne=new st;ne.add(Te(new en(.085,24,16),i.gunmetal)),ne.add(Te(new _n(.075,.016,10,32).rotateX(Math.PI/2).translate(0,-.04,0),i.chrome)),b(ne,{layer:"palps",from:[F*.3,-.4,1],dist:.3,group:"palp-joints",cols:2,name:"PALP JOINT",count:2},j);let ee=new st;ee.add(Te(qf(.075,-Wt.len+.06,-.06,11),i.black)),ee.add(Te(new kt(.018,.018,Wt.len*.8,10).translate(0,-Wt.len*.45,-.05),_,{cast:!1})),b(ee,{layer:"palps",from:[F*.3,-.6,1],dist:.35,group:"palp-cores",cols:2,name:"PALP CORE",count:10},j);let ie=Qn(a("palp_hood",()=>Ti((ot,We)=>{let ct=-.04-Wt.len*We,at=la(We),it=Math.PI/2+ot*Wt.wrap;return new R(at*Math.cos(it),ct,at*Math.sin(it)+.04*We)},{u:[-1,1,22],v:[0,1,26],thick:Wt.thick})),z);for(let[ot,We]of[[.22,-.5],[.22,.5],[.5,0],[.75,-.35],[.75,.35]]){let ct=Te(new en(.012,10,8),i.accent,{cast:!1}),at=Math.PI/2+We*Wt.wrap,it=la(ot)+Wt.thick*.6;ct.position.set(it*Math.cos(at),-.04-Wt.len*ot,it*Math.sin(at)+.04*ot).sub(ie.position),ie.add(ct)}b(ie,{layer:"palps",from:[F*.3,-.2,1],dist:.4,group:"palp-hoods",cols:2,name:"PALP HOOD",count:6},j);let se=[],K=Pn(60+F);for(let ot=0;ot<Wt.hairs;ot++){let We=.08+.86*K(),ct=K()*Qe,at=Math.cos(ct-Math.PI/2)>Math.cos(Wt.wrap*.8);if(at)continue;let it=Pu(We)+.02,_t=new R(it*Math.cos(ct),-.04-Wt.len*We,it*Math.sin(ct)+(at?.04*We:0)),qt=new R(Math.cos(ct),-.6-.35*K(),Math.sin(ct)).normalize(),Me=(Wt.hairLen[0]+(Wt.hairLen[1]-Wt.hairLen[0])*K())*(at?.75:1.15)*(.7+.45*Math.sin(Math.PI*Math.min(1,We*1.1)));se.push({p:_t,dir:qt,len:Me,ph:3*We+K()})}let Ue=new st;Ue.add(jg(B,se,new R(0,-1,0),Wt.hairR)),b(Ue,{layer:"palps",from:[F*.3,-.6,1],dist:.4,group:"palp-tufts",cols:2,name:"BRISTLE TUFT",count:Wt.hairs},j),h.push(Ue.children[0]);let Ce=Te(cu([[0,0,0],[0,-.12,.035],[0,-.25,.1]],.055,.004,24,14),O);Ce.position.set(0,-.04-Wt.len+.02,la(1)+.02),b(Ce,{layer:"claws",from:[F*.2,-1,.5],dist:.3,group:"palp-claws",cols:2,name:"PALP CLAW"},j);let Ye=[],Oe=new R,pt=new Be;j.updateWorldMatrix(!0,!0);let Xe=j.matrixWorld.clone().invert();j.traverse(ot=>{if(!ot.isMesh)return;let We=Xe.clone().multiply(ot.matrixWorld),ct=ot.geometry.attributes.position;for(let at=0;at<(ot.isInstancedMesh?ot.count:1);at++){let it=We.clone();ot.isInstancedMesh&&(ot.getMatrixAt(at,pt),it.multiply(pt));for(let _t=0;_t<ct.count;_t++)Oe.fromBufferAttribute(ct,_t).applyMatrix4(it),Oe.y<-.28&&Ye.push(Oe.x,Oe.y,Oe.z)}}),Ya.push({anchor:j,base:j.quaternion.clone(),s:F,support:Float32Array.from(Ye)})}let ha=new st;ha.add(Te(new en(1,56,24).scale(1.52,.36,1.62).translate(0,-.5,.78),i.black));for(let[F,j]of[[1,-.27],[.72,-.24]])ha.add(Te(new _n(F,.022,8,64).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,j,.78),i.chrome));ha.add(Te(new _n(.86,.012,8,64).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,-.25,.78),_,{cast:!1})),b(ha,{layer:"frame",from:[0,-1,.2],dist:.45,group:"sternum",name:"STERNUM",count:4},re);let ti=[],Ka=[],Nu=Kt.thick,qc={M:i,glow:_,glass:N},ua=[],as=(F,j,ne,ee=1)=>{let ie=n&&n.get(F);return ie?((ne!==1||ee!==1)&&ie.scale(ee,ne,ee),ie):j()};for(let F=0;F<4;F++)for(let j of[1,-1]){let ne=mS[F],ee=j>0?"L":"R",ie=gS[F],se=Kt.thick*ie,K=new R(j*zf[F][0],zf[F][1],zf[F][2]),Ue=ne.foot[ee],Ce=new R(Ue[0],o,Ue[1]),Ye=Ce.clone().sub(K).setY(0).normalize(),Oe=V(K,Ce,ne.bend[ee]),pt=Kt.lf*Oe,Xe=Kt.lt*Oe,ot=Kt.ls*(.6+.4*Oe),We=new st;We.position.copy(K),We.rotation.y=Math.atan2(-Ye.z,Ye.x),re.add(We);let ct=new st;We.add(ct);let at=new st;at.position.y=Kt.lc,ct.add(at);let it=new st;it.position.y=pt,at.add(it);let _t=new st;_t.position.y=Xe,it.add(_t);let qt={i:F,s:j,hip:K,out:Ye,legRoot:We,coxa:ct,femur:at,tibia:it,tarsus:_t,rest:Ce.clone(),pieces:[],len:{lc:Kt.lc,lf:pt,lt:Xe,ls:ot}};ti.push(qt),te(qt,Ce),We.updateWorldMatrix(!0,!0);let Me=new R(Ye.x,.25,Ye.z).normalize(),Pt=0,Xt=(bi,ao,$a)=>{let ro=ei.clone().applyQuaternion(ao.getWorldQuaternion(new Bt)),oo=Me.clone().addScaledVector(ro,.55).normalize();return bi.userData.order=Pt,b(bi,{...$a,from:oo.toArray(),xdist:($a.xdist??.9)+.16*Pt,seq:Pt,group:$a.group,cols:$a.cols??8},ao),qt.pieces.push(bi),Pt++,bi},Tn=100+F*10+(j>0?0:5),dn=Hg(qc,{lens:{lc:Kt.lc,lf:pt,lt:Xe,ls:ot},r:se,seed:Tn,detail:j<0&&F>1?.65:1}),li={coxa:at,femur:at,tibia:it,tarsus:_t},Nn={"HIP JOINT":"hip-joints","FEMUR MECHANISM":"femur-mech","KNEE JOINT":"knee-joints","TIBIA MECHANISM":"tibia-mech","GLASS RAM":"glass-tubes",ANKLE:"ankles",NECK:"ankles"};dn.pieces[0].obj.scale.z=.62,dn.pieces[2].obj.scale.z=.72;for(let bi of dn.pieces)Xt(bi.obj,li[bi.bone],{layer:"legs",name:bi.name,group:Nn[bi.name],count:Math.max(1,Math.round(bi.obj.userData.meshes/2))});ua.push(dn),h.push(...dn.clear);let Bn=Qn(as("coxa_shell",()=>kc(.04,Kt.lc+.04,.177*se,.167*se,140*Pe,.034),1,ie),z);Us(Bn,.04,Kt.lc+.04,.177*se,.167*se,[.5],0,.6),Xt(Bn,ct,{layer:"legs",name:"COXA PLATE",group:"coxa-plates",count:3});for(let[bi,ao,$a,ro,oo]of[["femur_shell_a",.04,.47,.2,.183],["femur_shell_b",.53,.93,.181,.165]]){let Hu=ao*pt,zu=$a*pt,Zc=Qn(as(bi,()=>kc(Hu,zu,.92*ro*se,.92*oo*se,118*Pe,.042,20,16,.1),Oe,ie),z);Us(Zc,Hu,zu,.92*ro*se,.92*oo*se,[.3,.75],.1,.55),Zc.add(Ja(Zc,Hu+.03,zu-.03,.92*ro*se,.92*oo*se,118*Pe,60,.14,.26,Tn+(ao>.5?7:0),.1)),Xt(Zc,at,{layer:"legs",name:"FEMUR SHELL",group:"femur-shells",count:64})}let wn=.08*Xe,An=.29*Xe,ma=Qn(as("tibia_top",()=>kc(wn,An,.17*se,.161*se,128*Pe,.038),Oe,ie),z);Us(ma,wn,An,.17*se,.161*se,[.5],0,.6),ma.add(Ja(ma,wn+.02,An-.02,.17*se,.161*se,128*Pe,30,.12,.22,Tn+1)),Xt(ma,it,{layer:"legs",name:"TIBIA PLATE",group:"tibia-plates",count:32});let cb=.31*Xe,lb=.68*Xe,Du=new st;Du.add(rs(cb+.06,lb-.06,.125*se,.125*se,250*Pe,56,.12,.2,Tn+2)),h.push(Du.children[0]),Xt(Du,it,{layer:"legs",name:"BRISTLE STRIP",group:"bristle-strips",count:70});let Uu=.71*Xe,Fu=Xe,Kc=Qn(as("tibia_cuff",()=>kc(Uu,Fu,.163*se,.144*se,128*Pe,.038,24,16,.06),Oe,ie),z);Us(Kc,Uu,Fu,.163*se,.144*se,[.3,.7],.06,.6),Kc.add(Ja(Kc,Uu+.02,Fu-.03,.163*se,.144*se,128*Pe,40,.14,.24,Tn+3,.06)),Xt(Kc,it,{layer:"legs",name:"TIBIA CUFF",group:"tibia-cuffs",count:44});let Ou=.1*ot,Bu=.38*ot,Jc=Qn(as("tarsus_cuff",()=>kc(Ou,Bu,.133*se,.116*se,170*Pe,.032),ot/Kt.ls,ie),z);Us(Jc,Ou,Bu,.133*se,.116*se,[.5]),Jc.add(Ja(Jc,Ou+.02,Bu-.02,.133*se,.116*se,170*Pe,28,.1,.18,Tn+4)),Xt(Jc,_t,{layer:"legs",name:"TARSUS CUFF",group:"tarsus-cuffs",count:30});let Np=.5*ot,ku=ot-Np,Za=Te(as("claw",()=>cu([[0,0,0],[.01,ku*.45,0],[.045,ku,0]],.1*se,.004,32,18),ot/Kt.ls,ie),O);Za.position.y=Np;let so=new Po(new wr({map:W,color:new qe(2.4,3.2,3.4),blending:Pa,depthWrite:!1,transparent:!0}));so.position.set(.04,ku-.05,0),so.scale.setScalar(.08),Za.add(so),h.push(so),Ka.push({sp:so,ph:u()*Qe,w:.17+.09*u()}),Xt(Za,_t,{layer:"claws",name:"CLAW",group:"claws",cols:8,xdist:1.2}),Za.updateMatrix(),qt.blade=Za,qt.bladeHome=Za.matrix.clone()}function Us(F,j,ne,ee,ie,se,K=0,Ue=.7){for(let Ce of se)for(let Ye of[-Ue,Ue]){let Oe=Math.PI+Ye*1.6,pt=Ze(ee,ie,Ce)*(1+K*Math.sin(Math.PI*Ce))+.034,Xe=Te(new en(.018,10,8),i.accent,{cast:!1});Xe.position.set(pt*Math.cos(Oe),Ze(j,ne,Ce),pt*Math.sin(Oe)).sub(F.position),F.add(Xe)}}function rs(F,j,ne,ee,ie,se,K,Ue,Ce,Ye=0){let Oe=Pn(Ce),pt=[],Xe=Math.round(se*.69);for(let ot=0;ot<Xe;ot++){let We=(ot+Oe())/Xe,ct=Oe()<.7,at=ct?(Oe()<.5?-1:1)*(.8+.18*Oe()):(Oe()*2-1)*.9,it=Math.PI+at*ie/2,_t=Ze(ne,ee,We)*(1+Ye*Math.sin(Math.PI*We))+.03,qt=new R(_t*Math.cos(it),Ze(F,j,We),_t*Math.sin(it)),Me=new R(Math.cos(it),0,Math.sin(it)),Pt=(38+18*Oe())*Pe,Xt=Me.multiplyScalar(Math.cos(Pt)).addScaledVector(ei,Math.sin(Pt)).normalize();pt.push({p:qt,dir:Xt,len:Ze(K,Ue,Oe())*(ct?1:.6),ph:9*qt.y+Oe()*.8})}return jg(X,pt,ei,.015)}function Ja(F,j,ne,ee,ie,se,K,Ue,Ce,Ye,Oe=0){let pt=rs(j,ne,ee,ie,se,K,Ue,Ce,Ye,Oe);return pt.position.copy(F.position).negate(),h.push(pt),pt}function Lu(F,j,ne,ee,ie,se,K,Ue,Ce,Ye=0){let Oe=rs(j,ne,ee,ie,250*Pe,se,K,Ue,Ce,Ye);return Oe.position.copy(F.position).negate(),h.push(Oe),Oe}let da=new st;da.position.copy(ln.point(0,-52*Pe,.96)).add(new R(0,-.05,0)),da.rotation.y=bS;let Fs=new st;da.add(Fs),Le.add(da);let fa=new st;fa.add(Te(new kt(.29,.32,.28,40).rotateX(Math.PI/2),i.gunmetal)),fa.add(Te(new _n(.31,.045,12,48),i.graphite)),fa.add(Te(new kt(.14,.14,.3,24).rotateX(Math.PI/2),_,{cast:!1})),fa.add(Te(Ps({teeth:32,r:.39,thick:.05,hole:.31}).rotateX(Math.PI/2).translate(0,0,-.08),i.graphite)),b(fa,{layer:"fan",from:[0,1,-.4],dist:.4,group:"fan-hub",name:"FAN HUB",spinAmt:.4,count:4},Fs);let pa=new st;pa.add(Te(new Pr(1.15*ns,64,-.45,Math.PI+.9).translate(0,0,-.16),i.graphite,{cast:!1})),pa.add(Te(new Ko(1.1*ns,1.17*ns,64,1,-.45,Math.PI+.9).translate(0,0,-.15),i.black,{cast:!1}));for(let F=0;F<9;F++){let j=F/8*Math.PI;pa.add(Te(new en(.07,14,10).translate(.78*ns*Math.cos(j),.78*ns*Math.sin(j),-.12),ce,{cast:!1}))}b(pa,{layer:"fan",from:[0,1,-.5],dist:.35,group:"fan-hub",name:"FAN BASE",count:10},Fs);let Yc=pa,A=[];for(let F=0;F<Bc;F++){let j=Ze(-vu,vu,F/(Bc-1)),ne=ns*(1.98+.42*Math.pow(Math.max(0,Math.cos(j*.92)),1.2))*(F%2?.8:1.06),ee=new st;ee.rotation.z=-j,Fs.add(ee),ee.updateWorldMatrix(!0,!1);let se=new R(Math.sin(j),Math.cos(j),0).applyAxisAngle(new R(1,0,0),-Gf).clone().add(new R(0,0,.35)).normalize().toArray(),K=F%2?-.03:0,Ue=new st;if(Ue.add(Te(new en(.09,22,16),i.chrome)),Ue.add(Te(new kt(.05,.05,.12,16).translate(0,-.08,0),i.gunmetal)),F%2===0){let at=Te(jf(.21,.13,-40*Pe,220*Pe,.12,0),q);at.position.set(0,.2,.04),Ue.add(at)}let Ce=Te(new en(.03,12,8),i.accent,{cast:!1});Ce.position.set(0,.36,.11),Ue.add(Ce),Ue.position.y=.42,b(Ue,{layer:"fan",from:se,dist:.3,seq:0,group:"fan-joints",cols:13,name:"SPOKE JOINT",count:3},ee);let Ye=new st,Oe=.075+K,pt=ne*.96*.8-.1;Ye.add(Te(new kt(.034,.042,pt,14).translate(0,.32+pt/2,Oe),i.graphite)),Ye.add(Te(new kt(.052,.058,.26*ne,18).translate(0,.42+.13*ne,Oe),i.gunmetal));for(let at of[.36,.55,.74])Ye.add(Te(new kt(.055,.055,.035,18).translate(0,.32+at*pt,Oe),i.chrome)),Ye.add(Te(qf(.05,.32+at*pt+.03,.32+at*pt+.09,2).translate(0,0,Oe),i.black));b(Ye,{layer:"fan",from:se,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"SPOKE",count:3},ee);let Xe=Te(Xf(ne*.96,.9*ns,-.07),D,{cast:!1});Xe.position.set(0,.34,-.06+K),Xe.renderOrder=1,b(Xe,{layer:"fan",from:se,dist:.5,seq:2,group:"fan-feathers",cols:13,name:"FEATHER",spinAmt:.25},ee),h.push(Xe);let ot=Te(Xf(ne*.58,.68*ns,-.06),Q,{cast:!1});ot.position.set(0,.32,.03+K),ot.renderOrder=2,b(ot,{layer:"fan",from:se,dist:.45,seq:3,group:"fan-middle",cols:13,name:"MID FEATHER",spinAmt:.25},ee),h.push(ot);let We=new st;if(We.add(Te(jf(.26,.16,-4*Pe,184*Pe,.07,.05),q)),We.add(Te(new en(.045,14,10).translate(0,-.03,.02),_,{cast:!1})),We.position.set(0,.32+ne*.58-.24,.1+K),b(We,{layer:"fan",from:se,dist:.45,seq:5,group:"fan-crescents",cols:13,name:"CRESCENT",count:2},ee),F<Bc-1&&F>0&&F<Bc-2){let at=Ze(-vu,vu,(F+.5)/(Bc-1)),it=new st;it.rotation.z=-(at-j);let _t=Te(new en(.25,32,16,0,Qe,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1.2,.45),C,{cast:!1});_t.position.set(0,.3+.27*ne,0),it.add(_t);let qt=Te(new _n(.25,.016,8,48).scale(1,1.2,1),_,{cast:!1});qt.position.copy(_t.position),it.add(qt),b(it,{layer:"fan",from:se,dist:.4,seq:4,group:"fan-domes",cols:10,name:"GLASS DOME",count:2,spinAmt:.25},ee)}let ct=null;if(F%2===0){ct=new st,ct.add(Te(new kt(I,I,.04,64).rotateX(Math.PI/2),E,{cast:!1})),ct.add(Te(new _n(I*1.01,.03,10,64),i.chrome));let at=Te(jf(I*1.26,I*1.05,0*Pe,180*Pe,.08,.05),q);at.position.z=.012,ct.add(at),ct.position.set(0,.34+ne*.96*.76,.06+K),b(ct,{layer:"fan",from:se,dist:.55,seq:7,group:"eye-spots",cols:7,name:"EYE SPOT",count:3},ee)}A.push({spoke:ee,g0:j,L:ne,spot:ct,spotR:I})}for(let F of[1,-1])xS.forEach((j,ne)=>{let ee=F*j*Pe,ie=ns*(1.25-.14*ne),se=new st;se.rotation.z=-ee,Fs.add(se);let Ue=new R(Math.sin(ee),Math.cos(ee),0).applyAxisAngle(new R(1,0,0),-Gf).clone().add(new R(0,0,.35)).normalize().toArray(),Ce=Te(Xf(ie,.82*ns,-.05),P,{cast:!1});Ce.position.set(0,.3,-.1-.02*ne),Ce.renderOrder=0,b(Ce,{layer:"fan",from:Ue,dist:.45,seq:2,group:"fan-lobes",cols:6,name:"FROSTED LOBE",spinAmt:.25},se),h.push(Ce);let Ye=Te(new kt(.03,.04,ie*.8,12).translate(0,.3+ie*.4,-.02),q);b(Ye,{layer:"fan",from:Ue,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"LOBE RIB"},se),A.push({spoke:se,g0:ee,L:ie,spot:null,spotR:I})});function V(F,j,ne){let ee=Math.hypot(j.x-F.x,j.z-F.z),ie=j.y-F.y,se=Ce=>{let Ye=Kt.ls*(.6+.4*Ce),Oe=ee-Ye*Math.cos(Kt.tht)-Kt.lc*Math.cos(Kt.thc),pt=ie-Ye*Math.sin(Kt.tht)-Kt.lc*Math.sin(Kt.thc);return Math.hypot(Oe,pt)-ne*(Kt.lf+Kt.lt)*Ce},K=.5,Ue=3.5;for(let Ce=0;Ce<40;Ce++){let Ye=(K+Ue)/2;se(Ye)>0?K=Ye:Ue=Ye}return(K+Ue)/2}function te(F,j){let ne=F.len,ee=j.x-F.hip.x,ie=j.z-F.hip.z;F.legRoot.rotation.y=Math.atan2(-ie,ee);let se=Math.hypot(ee,ie),K=j.y-F.hip.y,Ue=ne.lc*Math.cos(Kt.thc),Ce=ne.lc*Math.sin(Kt.thc),Ye=se-ne.ls*Math.cos(Kt.tht),Oe=K-ne.ls*Math.sin(Kt.tht),pt=Ye-Ue,Xe=Oe-Ce,ot=Math.hypot(pt,Xe),We=ne.lf+ne.lt-.001;ot>We&&(pt*=We/ot,Xe*=We/ot,ot=We);let ct=Math.atan2(Xe,pt),at=Vn((ne.lf*ne.lf+ot*ot-ne.lt*ne.lt)/(2*ne.lf*ot),-1,1),it=ct+Math.acos(at),_t=Ue+ne.lf*Math.cos(it),qt=Ce+ne.lf*Math.sin(it),Me=Math.atan2(Ce+Xe-qt,Ue+pt-_t);F.coxa.rotation.z=Kt.thc-Math.PI/2,F.femur.rotation.z=it-Kt.thc,F.tibia.rotation.z=Me-it,F.tarsus.rotation.z=Kt.tht-Me}let Z=lt.map((F,j)=>{let ne=Pn(500+j),ee=[],ie=-2;for(;ie<70;)ee.push({t:ie,yaw:(ne()*2-1)*.5,pitch:(ne()*2-1)*.32}),ie+=.45+ne()*1.2;return ee}),$=(F,j)=>{let ne=Z[F],ee=(j%60+60)%60,ie=0;for(;ie<ne.length-1&&ne[ie+1].t<=ee;)ie++;let se=ne[Math.max(0,ie-1)],K=ne[ie],Ue=ea(Vn((ee-K.t)/.12));return{yaw:Ze(se.yaw,K.yaw,Ue),pitch:Ze(se.pitch,K.pitch,Ue)}};c.freeze();let Se=new Bt,Je=new R,Ie=new Mi,ze=new Be,$e=new Be,yt=({t:F=0,turn:j=0,life:ne=0,power:ee=1,glow:ie=.5,eyes:se=.8,eye:K=0,shell:Ue=0,leg:Ce=0,legIndex:Ye=1,apart:Oe=0,spinT:pt=0,dance:Xe=0,fan:ot=1,sink:We=0,rootInv:ct=null}={})=>{_.emissiveIntensity=ee*(2+1*Math.max(ie,.7*Ue)),v.emissiveIntensity=ee*(1.6+.8*ie),S.emissiveIntensity=.2*ee+4*se,M.emissiveIntensity=.1+1.1*se,E.emissiveIntensity=ee*(1.2+1.3*ie+.8*Xe),T.emissiveIntensity=ee*(.6+1*ie+.6*Ue),ce.emissiveIntensity=ee*(.4+1.1*ie),N.emissiveIntensity=.12+ee*(.4+.25*ie),D.emissiveIntensity=.15+ee*(.6+.2*Xe),Q.emissiveIntensity=.15+ee*(.65+.2*Xe),H.emissiveIntensity=.08+ee*(.35+.25*Xe),X.emissiveIntensity=.04+.1*ee,B.emissiveIntensity=.12+.3*ee,Su.uTime.value=F,Su.uAmp.value=.012+.03*ne+.05*Xe+.03*Ce;let at=0;Ka.forEach((Me,Pt)=>{let Xt=Math.pow(Math.max(0,Math.sin(Qe*Me.w*F+Me.ph)),70)*ee,Tn=Math.pow(Math.max(0,Math.sin(Qe*(Me.w*.5)*F+Me.ph*1.7)),12)*.25*ee,dn=Math.max(Xt,Tn);Me.sp.scale.setScalar(.04+.42*dn),Me.sp.material.rotation=.6*F+Me.ph,Me.sp.material.opacity=Math.min(1,.15+1.2*dn)*(1-Oe*.5),at=Math.max(at,Xt)}),O.emissiveIntensity=.15+.35*ee+.6*at,ct&&ze.copy(ct),re.updateWorldMatrix(!0,!1),$e.copy(re.matrixWorld).invert();for(let Me of ti){let Pt=Me.rest.clone().applyAxisAngle(ei,j*Pe).add(new R(0,e,0)),Xt=.35*We;if(Pt.addScaledVector(Me.out,Xt),Me.i===2){let An=Xe*(1.15+.25*Math.sin(Qe*1.4*F+(Me.s>0?0:Math.PI)));Pt.y+=An,Pt.addScaledVector(Me.out,-.35*Xe)}if(Me.i===0){let An=(F*.55+(Me.s>0?0:.5))%1,ma=ne*(An<.16?Math.sin(Math.PI*An/.16):0);Pt.y+=.22*ma,Pt.addScaledVector(Me.out,.08*ma)}Me.i===Ye&&Me.s>0&&(Pt.y+=.9*Ce,Pt.addScaledVector(Me.out,.25*Ce));let Tn=Pt.y,dn=Pt.applyMatrix4($e);te(Me,dn),Me.tarsus.updateWorldMatrix(!0,!1);let li=new Be().multiplyMatrices(Me.tarsus.matrixWorld,Me.bladeHome).elements,Nn=Me.blade.geometry.attributes.position,Bn=1/0;for(let An=0;An<Nn.count;An++)Bn=Math.min(Bn,li[1]*Nn.getX(An)+li[5]*Nn.getY(An)+li[9]*Nn.getZ(An)+li[13]);let wn=Tn-Bn;if(Math.abs(wn)<.06){let An=$e.elements;dn.x+=An[4]*wn,dn.y+=An[5]*wn,dn.z+=An[6]*wn,te(Me,dn)}}for(let Me of ti){let Pt=Me.i===Ye&&Me.s>0?Ce:0;if(!(Pt<=0))for(let Xt of Me.pieces)Xt.position.y+=.07*Xt.userData.order*Pt}let it=Xe*Math.sin(Qe*.7*F);Fs.rotation.set(-Gf-.25*(1-ot)+.12*Xe*Math.sin(Qe*1.4*F),.32*it,0),Yc.scale.set(.12+.88*ot,.12+.88*ot,1),A.forEach((Me,Pt)=>{let Xt=ne*.025*Math.sin(Qe*.6*F+Pt*.5)+Xe*.05*Math.sin(Qe*2.1*F+Pt*.7);Me.spoke.rotation.z=-(Me.g0*(.08+.92*ot)+Xt)}),Mt.forEach((Me,Pt)=>{let Xt=$(Pt,F+Pt*3.7),Tn=Math.max(ne,.3)*(1+.6*K);Ie.set(-Xt.pitch*Tn,Xt.yaw*Tn,0),Me.ball.quaternion.multiply(Se.setFromEuler(Ie)),Me.anchor.position.copy(Me.base).addScaledVector(Me.n,.32*K*(Pt<2?1:.75));let dn=[0,.05,.2,.3];Me.ball.children.forEach((Nn,Bn)=>{Nn.position.z=Me.ball.userData.layersZ[Bn]+(dn[Bn]??0)*K*(Me.R/.165)});let li=1+.07*Math.sin(Qe*.9*F+Pt)*ne;Me.ball.children[0].scale.setScalar(li)}),U.position.x-=.28*K,w.position.x+=.28*K;let _t=new R;ye.forEach(Me=>{let Pt=Me.userData.k,Xt=Lt(Ue,.03*Pt,.7+.03*Pt);Xt<1e-4||(Se.setFromAxisAngle(Me.userData.axis,1.05*Xt),_t.copy(Me.userData.hinge),Me.position.add(_t).sub(_t.clone().applyQuaternion(Se)),Me.quaternion.premultiply(Se),Me.position.addScaledVector(Me.userData.out,.1*Xt))}),Re.intensity=ee*(8+5*ie+22*Ue)*(1-.5*Oe),nt.intensity=ee*(2+2*ie);let qt=ee*(1-Lt(Ue,.05,.5))*(1-Lt(Oe,0,.25));ae.opacity=.92*qt,Ae.visible=qt>.01,ae.color.setRGB(.004,.035*(.85+.3*ie),.045*(.85+.3*ie)),ue.scale.setScalar(1+.06*Math.sin(Qe*1.1*F)*ee),k.emissiveIntensity=ee*(.8+.4*ie+.9*Ue),J.forEach(Me=>{let Pt=Lt(Ue,.1,.8);Pt<1e-4||(Se.setFromAxisAngle(Me.userData.axis,Me.userData.sign*.9*Pt),_t.copy(Me.userData.hinge),Me.position.add(_t).sub(_t.clone().applyQuaternion(Se)),Me.quaternion.premultiply(Se))}),wt.position.y+=.18*Lt(Ue,.2,.9),Ge.forEach(Me=>Me.position.addScaledVector(Me.userData.out,.035*Math.sin(pt*9+Me.userData.ph)*ee));for(let Me of St)Me.obj.quaternion.copy(Me.rest).multiply(Se.setFromAxisAngle(Me.ax,Me.rate*pt));for(let Me of ua)zg(Me,pt,(.5-.5*Math.cos(pt*4))*ee);for(let Me of je)Me.obj.position.copy(Me.rest).addScaledVector(Me.ax,Me.travel*(.5+.5*Math.sin(pt*6+Me.ph))*ee);return Ya.forEach((Me,Pt)=>{Ie.set(ne*.1*Math.sin(Qe*.8*F+Pt*1.9)+.12*Xe*Math.sin(Qe*1.4*F+Pt),0,ne*.04*Math.sin(Qe*.5*F+Pt)),Me.anchor.quaternion.copy(Me.base).multiply(Se.setFromEuler(Ie));let Xt=Me.anchor.quaternion.clone(),Tn=Me.support,dn=li=>{Me.anchor.quaternion.setFromAxisAngle(pS,-li).multiply(Xt),Me.anchor.updateWorldMatrix(!0,!1);let Nn=Me.anchor.matrixWorld.elements,Bn=1/0;for(let wn=0;wn<Tn.length;wn+=3)Bn=Math.min(Bn,Tn[wn]*Nn[1]+Tn[wn+1]*Nn[5]+Tn[wn+2]*Nn[9]+Nn[13]);return Bn-t-.018-.05*ne*(1-Math.sin(Qe*.8*F+Pt*1.9))};if(dn(0)<0){let li=0,Nn=.84;for(let Bn=0;Bn<11;Bn++){let wn=(li+Nn)/2;dn(wn)<0?li=wn:Nn=wn}dn(Nn)}}),{}};yt();let Ut={eye:Mt[0].ball,engine:He,crown:wt,turbine:bt[0],spot:A[6].spot,claw:ti[0].pieces[ti[0].pieces.length-1],gears:mt[0]};return{root:r,head:re,ex:c,fp:l,clear:h,pose:yt,eyes:Mt,legs:ti,palps:Ya,spokes:A,anchors:Ut,materials:{coreGlow:_,eyeGlow:S,irisMat:M,spotMat:E}}}function Kg(i){let e=new Map,t=new Map,n=i.clone();return Jg(i,n,function(s,a){e.set(a,s),t.set(s,a)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(c){return t.get(c)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Jg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Jg(i.children[n],e.children[n],t)}var Eu=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Tu(t,Dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tu(t,Dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new mp(t)})}load(e,t,n,s){let a=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Es.extractUrlBase(e);r=Es.resolveURL(l,this.path)}else r=Es.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Fr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a,r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tb){try{r[Dt.KHR_BINARY_GLTF]=new gp(e)}catch(u){s&&s(u);return}a=JSON.parse(r[Dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Sp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case Dt.KHR_MATERIALS_UNLIT:r[u]=new Qf;break;case Dt.KHR_DRACO_MESH_COMPRESSION:r[u]=new bp(a,this.dracoLoader);break;case Dt.KHR_TEXTURE_TRANSFORM:r[u]=new xp;break;case Dt.KHR_MESH_QUANTIZATION:r[u]=new yp;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}};function MS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function an(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$f=class{constructor(e){this.parser=e,this.name=Dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],l,h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Yn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ca(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ji(h),l.distance=u;break;case"spot":l=new nc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),is(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Qf=class{constructor(){this.name=Dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Yn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,nn))}return Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},tp=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(s)}},np=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},sp=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ap=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,nn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],Yn),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lp=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],Yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,nn)),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=Dt.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},up=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},dp=class{constructor(e){this.parser=e,this.name=Dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}},fp=class{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=s.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},pp=class{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=s.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Tu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},mp=class{constructor(e){this.name=Dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ri.TRIANGLES&&l.mode!==Ri.TRIANGLE_STRIP&&l.mode!==Ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],c={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let x=new Be,g=new R,m=new Bt,y=new R(1,1,1),b=new bs(p.geometry,p.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&y.fromBufferAttribute(c.SCALE,S),b.setMatrixAt(S,x.compose(g,m,y));let _=null;for(let S in c)if(S==="_COLOR_0"){let v=c[S];b.instanceColor=new vi(v.array,v.itemSize,v.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let M=b.geometry;_=new It,_.name=M.name;for(let E in M.attributes)_.setAttribute(E,M.attributes[E]);for(let E in M.morphAttributes)_.morphAttributes[E]=M.morphAttributes[E];M.index!==null&&_.setIndex(M.index),_.morphTargetsRelative=M.morphTargetsRelative;for(let E of M.groups)_.addGroup(E.start,E.count,E.materialIndex);M.boundingBox!==null&&(_.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(_.boundingSphere=M.boundingSphere.clone()),_.drawRange.start=M.drawRange.start,_.drawRange.count=M.drawRange.count,_.userData=Object.assign({},M.userData),b.geometry=_}let v=c[S];_.setAttribute(S,new vi(v.array,v.itemSize,v.normalized))}Zt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tb="glTF",Vc=12,Zg={JSON:1313821514,BIN:5130562},gp=class{constructor(e){this.name=Dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tb)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vc,a=new DataView(e,Vc),r=0;for(;r<s;){let o=a.getUint32(r,!0);r+=4;let c=a.getUint32(r,!0);if(r+=4,c===Zg.JSON){let l=new Uint8Array(e,Vc+r,o);this.content=n.decode(l)}else if(c===Zg.BIN){let l=Vc+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(let h in r){let u=Mp[h]||h.toLowerCase();o[u]=r[h]}for(let h in e.attributes){let u=Mp[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=to[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(f)},o,l,Yn,d)})})}},xp=class{constructor(){this.name=Dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},yp=class{constructor(){this.name=Dt.KHR_MESH_QUANTIZATION}},wu=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,x=p-l,g=-2*f+3*d,m=f-d,y=1-g,b=m-d+u;for(let _=0;_!==o;_++){let S=r[x+_+o],v=r[x+_+c]*h,M=r[p+_+o],E=r[p+_]*h;a[_]=y*S+b*v+g*M+m*E}return a}},vS=new Bt,_p=class extends wu{interpolate_(e,t,n,s){let a=super.interpolate_(e,t,n,s);return vS.fromArray(a).normalize().toArray(a),a}},Ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},to={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$g={9728:on,9729:xn,9984:ch,9985:Vr,9986:Fa,9987:Ei},Qg={33071:yi,33648:yr,10497:Gs},Kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},oa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SS={CUBICSPLINE:void 0,LINEAR:va,STEP:Ma},Jf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ES(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zi})),i.DefaultMaterial}function Ga(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function is(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TS(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);let r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function wS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AS(i){let e,t=i.extensions&&i.extensions[Dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zf(t.attributes):e=i.indices+":"+Zf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zf(i.targets[n]);return e}function Zf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var IS=new Be,Sp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ic(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Ga(a,o,s),is(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){let r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),a=(r,o)=>{let c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(let[l,h]of r.children.entries())a(h,o.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(a,r){n.load(Es.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=Kf[s.type],o=to[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new Yt(l,r,c))}let a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){let o=r[0],c=Kf[s.type],l=to[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(y);b||(x=new l(o,m*f,s.count*f/h),b=new Ea(x,f/h),t.cache.add(y,b)),g=new Xs(b,c,d%f/h,p)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),g=new Yt(x,c,p);if(s.sparse!==void 0){let m=Kf.SCALAR,y=to[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new y(r[1],b,s.sparse.count*m),v=new l(r[2],_,s.sparse.count*c);o!==null&&(g=new Yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,E=S.length;M<E;M++){let I=S[M];if(g.setX(I,v[M*c]),c>=2&&g.setY(I,v[M*c+1]),c>=3&&g.setZ(I,v[M*c+2]),c>=4&&g.setW(I,v[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a],o=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[r.sampler]||{};return h.magFilter=$g[d.magFilter]||xn,h.minFilter=$g[d.minFilter]||Ei,h.wrapS=Qg[d.wrapS]||Gs,h.wrapT=Qg[d.wrapT]||Gs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==xn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=s.images[e],o=self.URL||self.webkitURL,c=r.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:r.mimeType});return c=o.createObjectURL(f),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new yn(g);m.needsUpdate=!0,f(m)}),t.load(Es.resolveURL(d,a.path),x,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),is(d,r),d.userData.mimeType=r.mimeType||RS(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[Dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=a.associations.get(r);r=a.extensions[Dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ir,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rr,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $t}loadMaterial(e){let t=this,n=this.json,s=this.extensions,a=n.materials[e],r,o={},c=a.extensions||{},l=[];if(c[Dt.KHR_MATERIALS_UNLIT]){let u=s[Dt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,nn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=cn);let h=a.alphaMode||Jf.OPAQUE;if(h===Jf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Jf.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Ln&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new me(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==Ln&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Ln){let u=a.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],Yn)}return a.emissiveTexture!==void 0&&r!==Ln&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,nn)),Promise.all(l).then(function(){let u=new r(o);return a.name&&(u.name=a.name),is(u,a),t.associations.set(u,{materials:e}),a.extensions&&Ga(s,u,a),u})}createUniqueName(e){let t=Jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[Dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return eb(c,o,t)})}let r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=AS(l),u=s[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[Dt.KHR_DRACO_MESH_COMPRESSION]?d=a(l):d=eb(new It,l,t),l.mode===Ri.TRIANGLE_STRIP?d=d.then(f=>Af(f,xc)):l.mode===Ri.TRIANGLE_FAN&&(d=d.then(f=>Af(f,Wr))),s[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?ES(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=r[f],m,y=l[f];if(g.mode===Ri.TRIANGLES||g.mode===Ri.TRIANGLE_STRIP||g.mode===Ri.TRIANGLE_FAN||g.mode===void 0){let b=a.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&_?new No(x,y):new zt(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Ri.LINES)m=new Do(x,y);else if(g.mode===Ri.LINE_STRIP)m=new Ta(x,y);else if(g.mode===Ri.LINE_LOOP)m=new Uo(x,y);else if(g.mode===Ri.POINTS)m=new Fo(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&wS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),is(m,a),g.extensions&&Ga(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Ga(s,u[0],a),u[0];let d=new st;a.extensions&&Ga(s,d,a),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bn(Xr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),is(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let a=s.pop(),r=s,o=[],c=[];for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u){o.push(u);let d=new Be;a!==null&&d.fromArray(a.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Lo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let b=0,_=d.length;b<_;b++){let S=d[b],v=f[b],M=p[b],E=x[b],I=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,v,M,E,I);if(C)for(let T=0;T<C.length;T++)m.push(C[T])}let y=new $o(a,void 0,m);return is(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){let r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,IS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new R().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(a.isBone===!0?h=new Ar:l.length>1?h=new st:l.length===1?h=l[0]:h=new Zt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(a.name&&(h.userData.name=a.name,h.name=r),is(h,a),a.extensions&&Ga(n,h,a),a.matrix!==void 0){let u=new Be;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,a=new st;n.name&&(a.name=s.createUniqueName(n.name)),is(a,n),n.extensions&&Ga(t,a,n);let r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?a.add(Kg(d)):a.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof In||d instanceof yn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){let r=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}oa[a.path]===oa.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(oa[a.path]){case oa.weights:h=_s;break;case oa.rotation:h=Ms;break;case oa.translation:case oa.scale:h=$s;break;default:n.itemSize===1?h=_s:h=$s;break}let u=s.interpolation!==void 0?SS[s.interpolation]:va,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+oa[a.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vp(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ms?_p:wu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function CS(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=vp(to[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new R,c=new R;for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=vp(to[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let r=new ni;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function eb(i,e,t){let n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(let r in n){let o=Mp[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return Ct.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),is(i,e),CS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?TS(i,e.targets,t):i})}var et=i=>document.getElementById(i),no=R,ca=Math.PI/180,Ci=Xr.clamp,Fn=et("view"),Ep=et("stage"),Gc=[["\u6574\u673A\u6982\u89C8","\u516B\u6761\u6B65\u8DB3\u652F\u6491\u673A\u8EAB\u3002\u5C3E\u6247\u5C55\u5F00\u65F6\uFF0C\u4E03\u679A\u773C\u6591\u6CBF\u5F27\u7EBF\u6392\u5217\u3002",31,24,39,[0,.49,.35]],["\u590D\u773C\u7CFB\u7EDF","\u4E24\u679A\u5927\u53E3\u5F84\u4E3B\u955C\u5934\u671D\u5411\u6B63\u524D\u65B9\u3002\u56DB\u679A\u4FA7\u955C\u5934\u5206\u5E03\u5728\u4E24\u4FA7\uFF0C\u5404\u81EA\u7ED5\u72EC\u7ACB\u8F6C\u8F74\u6446\u52A8\u3002",4,16,13.9,[0,.33,2.28]],["\u6B65\u8DB3\u8FDE\u6746","\u4ECE\u9ACB\u90E8\u5230\u722A\u5C16\uFF0C\u6BCF\u6761\u817F\u90FD\u7531\u591A\u6BB5\u8FDE\u6746\u94F0\u63A5\u3002\u89C2\u5BDF\u62AC\u8D77\u7684\u6B65\u8DB3\uFF0C\u770B\u770B\u5173\u8282\u5982\u4F55\u6539\u53D8\u843D\u70B9\u3002",67,23,23,[2.7,-.25,3.6]],["\u52A8\u529B\u6838\u5FC3","\u8179\u90E8\u7684\u5F27\u5F62\u7532\u7247\u6CBF\u94F0\u94FE\u7FFB\u5F00\uFF0C\u9732\u51FA\u53D1\u5149\u6838\u5FC3\u3001\u516D\u7EC4\u6C14\u7F38\u548C\u5468\u56F4\u7684\u4F20\u52A8\u9F7F\u8F6E\u3002",70,46,19,[.35,.35,-1.3]],["\u5C55\u793A\u5C3E\u6247","\u5341\u4E09\u6839\u4E3B\u8F90\u6761\u56F4\u7ED5\u5E95\u5EA7\u8F6C\u52A8\u3002\u957F\u77ED\u6247\u7247\u4EA4\u9519\u5C55\u5F00\uFF0C\u5176\u4E2D\u4E03\u7247\u9876\u7AEF\u5E26\u6709\u73AF\u5F62\u773C\u6591\u3002",15,14,25,[.57,3.19,-2.45]]],mi=(i,e)=>{let t=et(i);t.textContent!==e&&(t.textContent=e)},Vi=0,Ls=!1,sb=0,jn=!0,Ru=!0,En=0,Ii=0,pi=Cp(0),hn=Cp(0),Wa=0,nb=0,On=1,oi=1,gi=!1,gn=null,Iu=0,ib=!1,ss=[1,0,0,0,0],Ns=new Map;function Cp(i){let[,,e,t,n,s]=Gc[i];return{az:e,el:t,dist:n,target:new no(...s)}}var PS=Gc.map(([i],e)=>{let t=document.createElement("button");return t.innerHTML="<span>0"+(e+1)+"</span><b>"+i+'</b><svg><use href="#forward"/></svg>',t.onclick=()=>Gi(e),et("steps").append(t),t}),Wc=!1,ci=!1,Ds=0,wp=-1e3,Ap=null,Au=!1,NS=["\u52A8\u529B\u6838\u5FC3","\u673A\u67B6","\u7532\u58F3","\u590D\u773C","\u89E6\u80A2","\u6B65\u8DB3","\u722A\u5C16","\u5C3E\u6247"],Tp=zc.map((i,e)=>{let t=document.createElement("div");return t.className="row",t.innerHTML="<span>"+NS[e]+"</span><b></b><i></i>",et("bill").append(t),t}),LS=Array.from({length:8},()=>{let i=document.createElement("i");return et("loads").append(i),i});function ab(i){et("gauges").hidden=!i,document.body.classList.toggle("meters",i),et("panel").setAttribute("aria-pressed",String(i)),wp=-1e3,jn=!0}et("panel").onclick=()=>{Ap=et("gauges").hidden,ab(Ap)};function qa(i){Wc=i,et("turn").setAttribute("aria-pressed",String(i)),jn=!0}et("turn").onclick=()=>{Wc||ja(),qa(!Wc)};et("tags").setAttribute("aria-pressed","true");for(let[i,[e,t,n]]of[["\u51B0\u84DD",0,"#05b5cc"],["\u6731\u6A59",-184,"#fc6829"],["\u9752\u7EFF",-45,"#34bc75"],["\u94B4\u84DD",45,"#516dec"],["\u73AB\u7EA2",143,"#e33d8f"]].entries()){let s=document.createElement("button");s.className="paint",s.title=e,s.setAttribute("aria-label",e),s.style.background=n,s.setAttribute("aria-pressed",String(!i)),s.onclick=()=>{Fn.style.filter=t?"hue-rotate("+t+"deg)":"none";for(let a of et("colors").children)a.setAttribute("aria-pressed",String(a===s))},et("colors").append(s)}function Pp(i){Ls=i,jn=!0,sb=performance.now()-Ds*1e3;let e=Ls?"\u6682\u505C\u5BFC\u89C8":ci?"\u7EE7\u7EED\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8";et("tour").setAttribute("aria-pressed",String(i)),et("tour").setAttribute("aria-label",e),et("tour").title=e,et("tour").querySelector("b").textContent=e,et("tour").querySelector("use").setAttribute("href",Ls?"#pause":"#play"),document.body.classList.toggle("touring",i)}function ja(){Ls&&Pp(!1)}function rb(i){ci=i,et("filmBar").hidden=!i,document.body.classList.toggle("filming",i),Ap===null&&ab(i&&!gi),mi("hint",i?"\u62D6\u52A8\u65F6\u95F4\u8F74\u5B9A\u4F4D  \xB7  \u70B9\u9009\u7AE0\u8282\u9000\u51FA\u5BFC\u89C8":"\u62D6\u52A8\u65CB\u8F6C  \xB7  \u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E")}function ob(i){Vi=i,PS.forEach((e,t)=>{e.classList.toggle("active",t===Vi),e.setAttribute("aria-current",t===Vi?"step":"false")}),mi("index","0"+(i+1)+" / 05"),mi("caption",Gc[i][0]),mi("detail",Gc[i][1])}function Gi(i){ci&&(rb(!1),Ds=0,En=0),Pp(!1),qa(!1),ob((i+5)%5),hn=Cp(Vi),Ii=0,Iu=0,jn=!0}function Rp(){if(Ls)return ja();ci||(Ds=0,rb(!0)),Ds>=24.495&&(Ds=0),qa(!1),Cu=!0,Pp(!0)}var Cu=!1;et("time").oninput=()=>{ja(),Ds=Number(et("time").value),Cu=jn=!0};function Ip(){let i=[18.5,13.5,16,15.5,16][Vi];return Math.max(i,24.5*Ci((-hn.el+12)/61,0,1))}function Xc(i){ja(),qa(!1),hn.dist=Ci(hn.dist*i,Ip(),Math.max(60,pi.dist)),jn=!0}Gi(0);et("tour").onclick=Rp;et("split").oninput=()=>{qa(!1),Ii=Number(et("split").value)/100,jn=!0};et("explode").onclick=()=>{ci&&Gi(0),qa(!1),Ii=Ii>.02?0:1,jn=!0};et("tags").onclick=()=>{Ru=!Ru,et("tags").setAttribute("aria-pressed",String(Ru)),jn=!0};et("zoomIn").onclick=()=>Xc(.8);et("zoomOut").onclick=()=>Xc(1.25);et("resetView").onclick=()=>Gi(0);var jc=!1;function io(i=!1){jc=i;let e=i?"\u9000\u51FA\u7F51\u9875\u5168\u5C4F":document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":document.fullscreenEnabled?"\u5168\u5C4F":"\u7F51\u9875\u5168\u5C4F";document.body.classList.toggle("fit",i),et("full").setAttribute("aria-pressed",String(i||!!document.fullscreenElement)),et("full").title=e,et("full").setAttribute("aria-label",e),jn=!0}io();document.addEventListener("fullscreenchange",()=>io());et("full").onclick=async()=>{if(jc)return io();if(document.fullscreenElement)return document.exitFullscreen().catch(()=>io());if(document.fullscreenEnabled)try{await document.documentElement.requestFullscreen();return}catch{}io(!0)};et("about").onclick=()=>{ja(),et("help").showModal()};et("close").onclick=()=>et("help").close();et("help").onclick=i=>{i.target===et("help")&&i.clientX<et("help").getBoundingClientRect().left&&et("help").close()};addEventListener("keydown",i=>{if(jc&&i.key==="Escape"){io();return}if(!(et("help").open||i.target.tagName==="INPUT"||i.altKey||i.ctrlKey||i.metaKey)){if(i.key.toLowerCase()==="t")Rp();else if(i.key.toLowerCase()==="e")et("explode").click();else if(/^[1-5]$/.test(i.key))Gi(+i.key-1);else if(i.key==="ArrowRight")Gi(Vi+1);else if(i.key==="ArrowLeft")Gi(Vi-1);else if(i.code==="Space"&&i.target.tagName!=="BUTTON")Rp();else if(i.key.toLowerCase()==="r")Gi(0);else if(i.key==="+"||i.key==="=")Xc(.8);else if(i.key==="-")Xc(1.25);else return;i.preventDefault()}});function Xa(i,e,t,n,s){let a=document.createElement("button");a.className="pin",a.innerHTML="<i></i><b>"+e+"</b>",a.onclick=()=>Gi(t),a.setAttribute("aria-label",e),et("labels").append(a);let r=document.createElementNS("http://www.w3.org/2000/svg","g");return r.innerHTML='<path fill="none" stroke="#555e58" stroke-opacity=".66" stroke-width="1"/><circle r="4.5" stroke="#fff" stroke-width="1.8" fill="#f45c2c"/>',et("wires").append(r),(o,c)=>{let l=i.getWorldPosition(new no).project(o),h=(l.x+1)*On/2,u=(1-l.y)*oi/2,d=gi?.36:Ci(On/1440,.62,1.26),f=Ci(h+n*d,gi?38:On*.255,On-(gi?45:118)),p=Ci(u+s*d,gi?oi*.18:52,oi*(gi?.66:.79)),x=c||l.z>1||l.z<-1||h<0||h>On||u<0||u>oi||Math.hypot(h-f,p-u)<35;if(a.style.display=r.style.display=x?"none":"",x)return;a.style.left=f+"px",a.style.top=p+"px",r.firstChild.setAttribute("d","M"+h+","+u+" L"+(f-Math.sign(n)*Math.min(56,Math.abs(f-h)*.48))+","+p+" H"+f);let g=r.lastChild;g.setAttribute("cx",h),g.setAttribute("cy",u)}}async function DS(){let i=fetch(new URL("./shells.bin",import.meta.url)).then(async Y=>{if(!Y.ok)throw Error("shells "+Y.status);let oe=await new Response(Y.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),de=await new Eu().parseAsync(oe,""),be=new Map;return de.scene.updateMatrixWorld(!0),de.scene.traverse(ge=>{ge.isMesh&&be.set(ge.name,ge.geometry.clone().applyMatrix4(ge.matrixWorld))}),{get:ge=>be.get(ge)?.clone()||null,names:()=>[...be.keys()]}}),e=new Kh({canvas:Fn,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.outputColorSpace=nn,e.toneMapping=Da,e.setClearColor(16777215),e.transmissionResolutionScale=.6;let t=new Ws,n=new bn(24,1,.1,600),s=new qr(e),a=new $h;t.environment=s.fromScene(a,.04).texture,t.environmentIntensity=.24,a.dispose();let r=new Ws;r.background=new qe(395788);for(let[Y,oe,de,be,ge]of[[9,4,-3,10,5],[2,9,-10,2,3],[3,3,7,6,7]]){let He=new zt(new Zs(Y,oe),new Ln({color:new qe(5,5,5),side:cn}));He.position.set(de,be,ge),He.lookAt(0,0,0),r.add(He)}let o=s.fromScene(r,.025).texture;s.dispose();let c=fg(dg.cyan,{darkEnv:o}),l=await i,h=Yg(c,{bodyY:0,floorY:-1.6,lib:l}),{root:u,ex:d,legs:f,eyes:p,spokes:x,anchors:g}=h;u.rotation.order="YXZ",t.add(u);for(let[Y,oe,de,be]of[[-4.2,8.6,4.8,.8],[5,1.5,3.5,.55],[2,3.5,-6,.9]]){let ge=new Ca(16777215,be);ge.position.set(Y,oe,de),t.add(ge)}t.add(new ec(15989503,15459802,.45));let m=document.createElement("canvas");m.width=m.height=128;let y=m.getContext("2d"),b=y.createRadialGradient(64,64,0,64,64,64);b.addColorStop(0,"rgba(27,38,44,.8)"),b.addColorStop(.47,"rgba(27,38,44,.34)"),b.addColorStop(1,"rgba(27,38,44,0)"),y.fillStyle=b,y.fillRect(0,0,128,128);let _=new wa(m),S=(Y,oe,de)=>{let be=new zt(new Zs(Y,oe),new Ln({map:_,transparent:!0,depthWrite:!1,opacity:de,toneMapped:!1}));return be.rotation.x=-Math.PI/2,be.position.y=-1.61,t.add(be),be},v=S(11,15,.29);v.position.z=1.5;let M=f.map(()=>S(1.5,1.55,.31)),E=new Map(d.parts.map(Y=>[Y.obj,Y.layer])),I=new ac;I.layers.enable(2);let C=[Xa(p[1].ball,"\u590D\u773C",1,-183,-45),Xa(x[8].spot,"\u5C3E\u6247",4,134,12),Xa(f[2].tibia,"\u6B65\u8DB3",2,185,38)];function T(){On=Ep.clientWidth,oi=Ep.clientHeight,gi=On<=760||On<=1024&&On<oi,e.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(23e5/(On*oi)),2)),e.setSize(On,oi,!1),n.aspect=On/oi,n.updateProjectionMatrix(),jn=!0}T(),new ResizeObserver(T).observe(Ep);function N(Y){let oe=Fn.getBoundingClientRect();I.setFromCamera(new me((Y.clientX-oe.left)/oe.width*2-1,1-(Y.clientY-oe.top)/oe.height*2),n);for(let de of I.intersectObject(u)){let be,ge=de.object,He=!0;for(;ge;)ge.visible||(He=!1),be??=E.get(ge),ge=ge.parent;if(He&&be){Gi({fan:4,legs:2,claws:2,eyes:1,palps:1,shell:3,core:3,frame:3}[be]||0);return}}}function O(){let[Y,oe]=Ns.values();return oe?Math.hypot(Y.x-oe.x,Y.y-oe.y):0}Fn.addEventListener("pointerdown",Y=>{ja(),qa(!1),Fn.setPointerCapture(Y.pointerId),Ns.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),gn={x:Y.clientX,y:Y.clientY,d:O(),m:Ns.size>1?99:0},Fn.style.cursor="grabbing"}),Fn.addEventListener("pointermove",Y=>{if(!gn||!Ns.has(Y.pointerId))return;let oe=Y.clientX-gn.x,de=Y.clientY-gn.y;if(Ns.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),gn.x=Y.clientX,gn.y=Y.clientY,gn.m+=Math.hypot(oe,de),jn=!0,Ns.size>1){let be=O();be>1&&gn.d>1&&(hn.dist=Ci(hn.dist*gn.d/be,Ip(),Math.max(60,pi.dist))),gn.d=be}else hn.az-=oe*210/Math.min(On,oi),hn.el=Ci(hn.el+de*170/Math.min(On,oi),-75,87),hn.dist=Math.max(Ip(),hn.dist)});function L(Y){Ns.delete(Y.pointerId),Ns.size?gn={...[...Ns.values()][0],m:99,d:O()}:(!ci&&Y.type==="pointerup"&&gn&&gn.m<5&&N(Y),gn=null,jn=!0,Fn.style.cursor="grab")}Fn.addEventListener("pointerup",L),Fn.addEventListener("pointercancel",L),Fn.addEventListener("wheel",Y=>{Y.preventDefault(),Xc(Math.exp(Ci(Y.deltaY,-150,150)*.00165))},{passive:!1}),Fn.ondblclick=()=>Gi(0);let{fp:D}=h;function H(){u.position.set(0,0,0),u.rotation.set(0,0,0),u.updateMatrixWorld(!0),D.freeze({root:u,layers:zc,center:[0,0],width:24}),D.schedule(tu.plan)}H();let P=D.floorBox,X=P.getCenter(new no),B=P.getSize(new no),z={x:X.x,y:-1.6,z:X.z,dist:0},q=lg(t,u,e),Q=hg(e,t,n),ce=new no,W=new Be,re=[["\u6574\u673A\u5F85\u673A",0],["\u65AD\u7535\u6536\u6247",2.04],["\u6563\u4EF6\u94FA\u6392",2.34],["\u5206\u5C42\u88C5\u914D",4.185],["\u901A\u7535\u5C55\u5F00",10.19],["\u590D\u773C\u626B\u63CF",11.73],["\u6253\u5F00\u7532\u58F3",14.29],["\u65CB\u8F6C\u62C6\u89E3",16.84],["\u91CD\u65B0\u7EC4\u88C5",19.39],["\u5C55\u793A\u821E",20.42]];function xe(){let Y=Ds,oe=tu.state(Y),de=oe.body;u.position.copy(de.pos),u.rotation.set(de.pitch*ca,de.yaw*ca,de.roll*ca),u.updateMatrixWorld(!0),D.restore();let be=d.pose(oe.apart,oe.spinT);h.pose({...oe,rootInv:W.copy(u.matrixWorld).invert()});let ge=D.apply(Y);be.placed=0;for(let Vt of zc){let xt=be.perLayer[Vt],wt=ge.perLayer[Vt];xt&&(wt&&(xt.placed=Math.min(xt.placed,Math.round(wt.placed/Math.max(1,wt.total)*xt.total))),be.placed+=xt.placed)}Fe(oe,be);let He=re.filter(Vt=>Y>=Vt[1]).at(-1)[0];if(et("phase").textContent!==He){mi("phase",He),Fn.dataset.phase=He;let Vt=Y>=20.42?4:Y>=16.84?0:Y>=14.29?3:Y>=11.73?1:Y>=10.19?4:0;ob(Vt),Vt===0&&(mi("caption",He),mi("detail",Y<2.04?Gc[0][1]:Y<4.185?"\u6B65\u8DB3\u6536\u62E2\uFF0C\u7532\u7247\u4E0E\u8FDE\u6746\u6309\u88C5\u914D\u7EC4\u5E73\u94FA\u3002":Y<10.19?"\u5148\u88C5\u6838\u5FC3\u4E0E\u673A\u67B6\uFF0C\u518D\u88C5\u7532\u58F3\u3001\u590D\u773C\u3001\u6B65\u8DB3\u548C\u5C3E\u6247\u3002":"\u673A\u8EAB\u7ED5\u7AD6\u8F74\u65CB\u8F6C\uFF0C\u5404\u7EC4\u4EF6\u6309\u5C42\u5206\u5F00\uFF0C\u518D\u56DE\u5230\u539F\u4F4D\u3002"))}let Ge=2*Math.tan(12*ca),tt=Math.max(1,(gi?.97:1.38)/n.aspect);z.dist=Math.max((B.z+.4)/(.69*Ge),(B.x+.4)/((gi?.78:.6)*Ge*n.aspect))/tt;let mt=tu.camAt(Y,de,{eye:g.eye.getWorldPosition(ce).toArray(),flat:z}),bt=Ci((mt.dist-40)/Math.max(1,z.dist-40),0,1),G=(gi?1.32:1.15)*(1-bt)+bt;hn={az:mt.az/ca,el:mt.el/ca,dist:mt.dist*G,target:new no(...mt.target)},pi={...hn,target:hn.target.clone()},En=oe.apart,et("time").value=Y,mi("clock",Y.toFixed(1)+" / 24.5 s"),et("meter").style.transform="scaleX("+Y/24.5+")",Fn.dataset.time=Y.toFixed(3)}let Le=null,fe=null;function Fe(Y,oe){Le=Y,fe=oe}function St(Y){if(et("gauges").hidden||Y-wp<86)return;wp=Y;let oe=Le;mi("rpm",Math.round(1300*oe.motor).toLocaleString("en-US")+" rpm"),mi("spread",Math.round(192*oe.fan*(1+.04*oe.dance))+"\xB0"),mi("power",Math.round(oe.power*(97-.06*(oe.t%24.5)))+"%"),f.forEach((de,be)=>{let ge=de.blade,He=ge.matrixWorld.elements,Ge=ge.geometry.attributes.position,tt=1/0;for(let bt=0;bt<Ge.count;bt++)tt=Math.min(tt,He[1]*Ge.getX(bt)+He[5]*Ge.getY(bt)+He[9]*Ge.getZ(bt)+He[13]);let mt=oe.apart>.02||["drop","flat","build"].includes(oe.build)?0:Ci(1-(tt+1.6)/.025,0,1)*(.55+.25*Math.sin(oe.t*3.1+de.i*1.3+(de.s>0?0:1.7))*oe.life+.2*oe.power);LS[be].style.transform="scaleY("+Math.max(.07,mt)+")"}),zc.forEach((de,be)=>{let ge=fe.perLayer[de];if(!ge)return;let He=ge.placed+" / "+ge.total;Tp[be].children[1].textContent!==He&&(Tp[be].children[1].textContent=He,Tp[be].lastChild.style.transform="scaleX("+ge.placed/ge.total+")")})}let je=[null,Xa(p[0].ball,"\u4E3B\u955C\u7247",1,172,-99),Xa(f[2].tibia,"\u819D\u5173\u8282",2,180,-67),Xa(g.engine,"\u52A8\u529B\u6838\u5FC3",3,156,-106),Xa(x[8].spot,"\u773C\u6591",4,141,-66)],dt=-1;function ft(Y){if(requestAnimationFrame(ft),document.hidden||!jn&&!Ls&&!Wc&&!gn&&(ci||Y-dt<21))return;dt=Y;let oe=Math.min(.09,(Y-nb||16)/1e3),de=1-Math.exp(-oe*(gn?26:8));nb=Y,Wa+=oe,Iu+=oe;let be=!1;if(ci&&(Ls||Cu))Ls&&(Ds=Ci((Y-sb)/1e3,0,24.5)),xe(),be=!0,Cu=!1,Au=!0,jn=!1,Ds===24.5&&Ls&&ja();else{Wc&&(hn.az+=oe*19);let Ot=((hn.az-pi.az+540)%360+360)%360-180;if(pi.az+=Ot*de,pi.el+=(hn.el-pi.el)*de,pi.dist+=(hn.dist-pi.dist)*de,pi.target.lerp(hn.target,de),!ci&&(!gn||!fe||Au||En!==Ii)){Au&&(D.restore(),Au=!1,u.rotation.set(0,0,0),et("meter").style.transform="scaleX(0)"),ss.forEach((w,J)=>ss[J]+=((J===Vi?1:0)-w)*de),En+=(Ii-En)*(1-Math.exp(-oe*6)),Math.abs(Ii-En)<.001&&(En=Ii);let Ke=ss[4]*(.55+.45*Math.sin(Iu*2.4))*(1-En);u.position.y=.018*Math.sin(Wa*2.8),u.rotation.set(0,0,Ke*.028*Math.sin(Wa*3.4)),u.updateMatrixWorld(!0);let ht=d.pose(En,Wa),U={t:Wa,rootInv:W.copy(u.matrixWorld).invert(),apart:En,spinT:Wa,life:.75,power:1,glow:.75+.17*Math.sin(Wa*2.4),eyes:.92,eye:ss[1]*(1-En)*.78,shell:ss[3]*(1-En),leg:ss[2]*.26*(1-En),legIndex:1,dance:Ke,fan:1-.8*ss[3]-.42*ss[4]*Math.exp(-1.4*Iu),motor:1+5*Math.max(ss[1],ss[3],Ke*.6)};h.pose(U),Fe(U,ht),be=!0}jn=Math.abs(Ot)>.05||Math.abs(pi.dist-hn.dist)>.01||Math.abs(hn.el-pi.el)>.05||!ci&&En!==Ii||!!gn}if(be){u.updateMatrixWorld(!0),q();let Ot=ci&&["drop","flat","build"].includes(Le.build);v.material.opacity=Ot?.05:.29-.16*En,f.forEach((Ke,ht)=>{let U=Ke.tarsus.localToWorld(ce.set(0,Ke.len.ls,0)),w=M[ht];w.position.x=U.x,w.position.z=U.z,w.material.opacity=Ot?0:.34*(1-En)*Ci(1-(U.y+1.6)*1.7,0,1)})}let{az:ge,el:He,dist:Ge,target:tt}=pi,mt=ge*ca,bt=He*ca,G=(Ge+(ci?0:En*13))*Math.max(1,(gi?.97:1.38)/n.aspect);n.position.set(Math.sin(mt)*Math.cos(bt),Math.sin(bt),Math.cos(mt)*Math.cos(bt)).multiplyScalar(G).add(tt),n.lookAt(tt),n.setViewOffset(On,oi,-On*(jc||gi?0:ci?.028:Vi===0?.066:.099),oi*(jc?0:gi?.083:.058),On,oi);let Vt=performance.now();if(t.matrixWorldAutoUpdate=be,n.updateMatrixWorld(),Q(!!gn),Fn.dataset.cost=(performance.now()-Vt).toFixed(2),Fn.dataset.orbit=[ge.toFixed(2),He.toFixed(2),Ge.toFixed(2)].join(","),Fn.dataset.azimuth=ge.toFixed(2),gn){et("labels").hidden=!0,et("wires").style.display="none";return}et("labels").hidden=!1,et("wires").style.display="";let xt=!Ru||ci||En>.04;C.forEach(Ot=>Ot(n,xt||Vi!==0||Ge<28||He<0)),je.forEach((Ot,Ke)=>{Ot&&Ot(n,xt||Ke!==Vi)});let wt=Math.round(En*100);mi("count",fe.placed.toLocaleString("en-US")),mi("extent",wt+"%"),et("split").style.setProperty("--progress",Ii*100+"%"),et("split").value=Ii*100;let we=Ii>.02?"\u7EC4\u88C5":"\u62C6\u89E3";et("explode").querySelector("b").textContent!==we&&(et("explode").querySelector("b").textContent=we),St(Y),ib||(document.body.classList.add("ready"),ib=!0)}requestAnimationFrame(ft)}DS().catch(i=>{console.error(i),et("load").textContent="\u65E0\u6CD5\u52A0\u8F7D\u4E09\u7EF4\u6A21\u578B\uFF0C\u70B9\u51FB\u91CD\u8BD5",et("load").onclick=()=>location.reload(),et("load").style.pointerEvents="auto"});
