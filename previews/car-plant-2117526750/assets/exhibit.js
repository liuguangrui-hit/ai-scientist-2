(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ju=0,sh=1,Ku=2;var rh=1,tc=2,ai=3,Si=0,an=1,En=2,Ei=0,as=1,Sa=2,ah=3,oh=4,Yu=5,Bi=100,Ju=101,Zu=102,Qu=103,$u=104,ef=200,tf=201,nf=202,sf=203,Mo=204,So=205,rf=206,af=207,of=208,cf=209,lf=210,hf=211,uf=212,ff=213,df=214,nc=0,ic=1,sc=2,os=3,rc=4,ac=5,oc=6,cc=7,ch=0,pf=1,mf=2,Ti=0,gf=1,bf=2,xf=3,lc=4,vf=5,yf=6,_f=7;var lh=300,ds=301,ps=302,hc=303,uc=304,ms=306,wo=1e3,Oi=1001,Eo=1002,fn=1003,Mf=1004;var wa=1005;var Zt=1006,fc=1007;var Xi=1008;var Qn=1009,hh=1010,uh=1011,ur=1012,dc=1013,qi=1014,$n=1015,oi=1016,pc=1017,mc=1018,fr=1020,fh=35902,dh=35899,ph=1021,mh=1022,pn=1023,Ks=1026,dr=1027,gc=1028,bc=1029,gh=1030,xc=1031;var vc=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,yc=35840,_c=35841,Mc=35842,Sc=35843,wc=36196,Ec=37492,Tc=37496,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Dc=37812,Ic=37813,Lc=37814,Fc=37815,Uc=37816,Nc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Vc=36492,Gc=36494,Hc=36495,Wc=36283,Xc=36284,qc=36285,jc=36286;var qr=2300,To=2301,_o=2302,Yl=2400,Jl=2401,Zl=2402;var Sf=3200,wf=3201;var bh=0,Ef=1,Ai="",jt="srgb",cs="srgb-linear",jr="linear",ft="srgb";var rs=7680;var Ql=519,Tf=512,Af=513,Rf=514,xh=515,Cf=516,Pf=517,Df=518,If=519,Ao=35044,Ca=35048;var vh="300 es",Jn=2e3,Kr=2001;var ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Gr=Math.PI/180,Ys=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function tp(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function np(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function ip(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(fu=i);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(i){return i*Gr}function up(i){return i*Ys}function fp(i){return(i&i-1)===0&&i!==0}function dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _h={DEG2RAD:Gr,RAD2DEG:Ys,generateUUID:_i,clamp:Je,euclideanModulo:yh,mapLinear:ep,inverseLerp:tp,lerp:Hr,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:cp,seededRandom:lp,degToRad:hp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:dp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:ut,denormalize:Yn},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==d||l!==p||h!==g){let m=1-o,u=c*d+l*p+h*g+f*b,y=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,u*y);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let v=o*y;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,f=f*m+b*v,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*p-l*d,e[t+1]=c*g+h*d+l*f-o*p,e[t+2]=l*g+h*p+o*d-c*f,e[t+3]=h*g-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"YZX":this._x=d*h*f+l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f-d*p*g;break;case"XZY":this._x=d*h*f-l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new I,du=new Fn,Ze=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],b=s[0],m=s[3],u=s[6],y=s[1],_=s[4],v=s[7],A=s[2],E=s[5],P=s[8];return r[0]=a*b+o*y+c*A,r[3]=a*m+o*_+c*E,r[6]=a*u+o*v+c*P,r[1]=l*b+h*y+f*A,r[4]=l*m+h*_+f*E,r[7]=l*u+h*v+f*P,r[2]=d*b+p*y+g*A,r[5]=d*m+p*_+g*E,r[8]=d*u+p*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ze;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=Yr("canvas");return i.style.display="block",i}var pu={};function Js(i){i in pu||(pu[i]=!0,console.warn(i))}function Ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var nt=gp();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Yr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,wl=new I,rn=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Zt,a=Xi,o=pn,c=Qn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=_i(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=lh;rn.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],b=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,A=(u+1)/2,E=(h+d)/4,P=(f+b)/4,L=(g+m)/4;return _>v&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=P/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-b)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ka.subVectors(this.max,Dr),Ds.subVectors(e.a,Dr),Is.subVectors(e.b,Dr),Ls.subVectors(e.c,Dr),Di.subVectors(Is,Ds),Ii.subVectors(Ls,Is),ts.subVectors(Ds,Ls);let t=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-ts.y,ts.x,0];return!El(t,Ds,Is,Ls,Ka)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Ds,Is,Ls,Ka))?!1:(Ya.crossVectors(Di,Ii),t=[Ya.x,Ya.y,Ya.z],El(t,Ds,Is,Ls,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,ja=new si,Ds=new I,Is=new I,Ls=new I,Di=new I,Ii=new I,ts=new I,Dr=new I,Ka=new I,Ya=new I,ns=new I;function El(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vp=new si,Ir=new I,Tl=new I,Nn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Tl)),this.expandByPoint(Ir.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new I,Al=new I,Ja=new I,Li=new I,Rl=new I,Za=new I,Cl=new I,wi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Al.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Li.dot(this.direction),c=-Li.dot(Ja),l=Li.lengthSq(),h=Math.abs(1-a*a),f,d,p,g;if(h>0)if(f=a*c-o,d=a*o-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let b=1/h;f*=b,d*=b,p=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Al).addScaledVector(Ja,d),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){Rl.subVectors(t,e),Za.subVectors(n,e),Cl.crossVectors(Rl,Za);let a=this.direction.dot(Cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,e);let c=o*this.direction.dot(Za.crossVectors(Li,Za));if(c<0)return null;let l=o*this.direction.dot(Rl.cross(Li));if(l<0||c+l>a)return null;let h=-o*Li.dot(Cl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,d,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,d,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,f,d,p,g,b,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=b,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,g=o*h,b=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,g=l*h,b=l*f;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,g=l*h,b=l*f;t[0]=d-b*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*f,g=o*h,b=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*f,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=d-b*f}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+b,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,_p)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(n,yn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(n,yn)),Fi.normalize(),Qa.crossVectors(yn,Fi),s[0]=Fi.x,s[4]=Qa.x,s[8]=yn.x,s[1]=Fi.y,s[5]=Qa.y,s[9]=yn.y,s[2]=Fi.z,s[6]=Qa.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],b=n[6],m=n[10],u=n[14],y=n[3],_=n[7],v=n[11],A=n[15],E=s[0],P=s[4],L=s[8],S=s[12],M=s[1],U=s[5],N=s[9],V=s[13],W=s[2],ee=s[6],J=s[10],de=s[14],Q=s[3],pe=s[7],me=s[11],se=s[15];return r[0]=a*E+o*M+c*W+l*Q,r[4]=a*P+o*U+c*ee+l*pe,r[8]=a*L+o*N+c*J+l*me,r[12]=a*S+o*V+c*de+l*se,r[1]=h*E+f*M+d*W+p*Q,r[5]=h*P+f*U+d*ee+p*pe,r[9]=h*L+f*N+d*J+p*me,r[13]=h*S+f*V+d*de+p*se,r[2]=g*E+b*M+m*W+u*Q,r[6]=g*P+b*U+m*ee+u*pe,r[10]=g*L+b*N+m*J+u*me,r[14]=g*S+b*V+m*de+u*se,r[3]=y*E+_*M+v*W+A*Q,r[7]=y*P+_*U+v*ee+A*pe,r[11]=y*L+_*N+v*J+A*me,r[15]=y*S+_*V+v*de+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],u=e[15];return g*(+r*c*f-s*l*f-r*o*d+n*l*d+s*o*p-n*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*f-t*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+u*(-s*o*h-t*c*f+t*o*d+s*a*f-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],u=e[15],y=f*m*l-b*d*l+b*c*p-o*m*p-f*c*u+o*d*u,_=g*d*l-h*m*l-g*c*p+a*m*p+h*c*u-a*d*u,v=h*b*l-g*f*l+g*o*p-a*b*p-h*o*u+a*f*u,A=g*f*c-h*b*c-g*o*d+a*b*d+h*o*m-a*f*m,E=t*y+n*_+s*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=y*P,e[1]=(b*d*r-f*m*r-b*s*p+n*m*p+f*s*u-n*d*u)*P,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*u+n*c*u)*P,e[3]=(f*c*r-o*d*r-f*s*l+n*d*l+o*s*p-n*c*p)*P,e[4]=_*P,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*u+t*d*u)*P,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*u-t*c*u)*P,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*P,e[8]=v*P,e[9]=(g*f*r-h*b*r-g*n*p+t*b*p+h*n*u-t*f*u)*P,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*u+t*o*u)*P,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*p-t*o*p)*P,e[12]=A*P,e[13]=(h*b*s-g*f*s+g*n*d-t*b*d-h*n*m+t*f*m)*P,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*P,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,p=r*h,g=r*f,b=a*h,m=a*f,u=o*f,y=c*l,_=c*h,v=c*f,A=n.x,E=n.y,P=n.z;return s[0]=(1-(b+u))*A,s[1]=(p+v)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+u))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+_)*P,s[9]=(m-y)*P,s[10]=(1-(d+b))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let l=1/r,h=1/a,f=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Kr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===Jn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Kr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new I,jn=new Ye,yp=new I(0,0,0),_p=new I(1,1,1),Fi=new I,Qa=new I,yn=new I,bu=new Ye,xu=new Fn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,vu=new I,Us=new Fn,gi=new Ye,$a=new I,Lr=new I,Sp=new I,wp=new Fn,yu=new I(1,0,0),_u=new I(0,1,0),Mu=new I(0,0,1),Su={type:"added"},Ep={type:"removed"},Ns={type:"childadded",child:null},Pl={type:"childremoved",child:null},Lt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Zn,n=new Fn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ze}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Lr,$a,this.up):gi.lookAt($a,Lr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(gi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new I,bi=new I,Dl=new I,xi=new I,Os=new I,Bs=new I,wu=new I,Il=new I,Ll=new I,Fl=new I,Ul=new at,Nl=new at,Ol=new at,vi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),bi.subVectors(n,t),Dl.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(bi),c=Kn.dot(Dl),l=bi.dot(bi),h=bi.dot(Dl),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ul.setScalar(0),Nl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),bi.subVectors(e,t),Kn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Kn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),Il.subVectors(e,n);let c=Os.dot(Il),l=Bs.dot(Il);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,s);let h=Os.dot(Ll),f=Bs.dot(Ll);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Os,a);Fl.subVectors(e,r);let p=Os.dot(Fl),g=Bs.dot(Fl);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Bs,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return wu.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(wu,o);let u=1/(m+b+d);return a=b*u,o=d*u,t.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=yh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return nt.workingToColorSpace(Jt.copy(this),e),Math.round(Je(Jt.r*255,0,255))*65536+Math.round(Je(Jt.g*255,0,255))*256+Math.round(Je(Jt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=jt){nt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(eo);let n=Hr(Ui.h,eo.h,t),s=Hr(Ui.s,eo.s,t),r=Hr(Ui.l,eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ge;Ge.NAMES=Uf;var Tp=0,On=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=as,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yi=Ap();function Ap(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Rp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Je(i,-65504,65504),yi.floatView[0]=i;let e=yi.uint32View[0],t=e>>23&511;return yi.baseTable[t]+((e&8388607)>>yi.shiftTable[t])}function Cp(i){let e=i>>10;return yi.uint32View[0]=yi.mantissaTable[yi.offsetTable[e]+(i&1023)]+yi.exponentTable[e],yi.floatView[0]}var Zr=class{static toHalfFloat(e){return Rp(e)}static fromHalfFloat(e){return Cp(e)}},Nt=new I,to=new Ae,Pp=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ao&&(e.usage=this.usage),e}};var Qr=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $r=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dp=0,Ln=new Ye,zl=new Lt,zs=new I,_n=new si,Fr=new si,Xt=new I,Mt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?$r:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(_n.min,Fr.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,Fr.max),_n.expandByPoint(Xt)):(_n.expandByPoint(Fr.min),_n.expandByPoint(Fr.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(e,l),Xt.add(zs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new I,c[L]=new I;let l=new I,h=new I,f=new I,d=new Ae,p=new Ae,g=new Ae,b=new I,m=new I;function u(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),p.sub(d),g.sub(d);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(U),o[L].add(b),o[S].add(b),o[M].add(b),c[L].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){let M=y[L],U=M.start,N=M.count;for(let V=U,W=U+N;V<W;V+=3)u(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new I,v=new I,A=new I,E=new I;function P(L){A.fromBufferAttribute(s,L),E.copy(A);let S=o[L];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(E,S);let U=v.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,U)}for(let L=0,S=y.length;L<S;++L){let M=y[L],U=M.start,N=M.count;for(let V=U,W=U+N;V<W;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let u=0;u<h;u++)d[g++]=l[p++]}return new ot(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new Ye,is=new wi,no=new Nn,Tu=new I,io=new I,so=new I,ro=new I,kl=new I,ao=new I,Au=new I,oo=new I,ct=class extends Lt{constructor(e=new Mt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(kl.fromBufferAttribute(f,e),a?ao.addScaledVector(kl,h):ao.addScaledVector(kl.sub(t),h))}t.add(ao)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(no.containsPoint(is.origin)===!1&&(is.intersectSphere(no,Tu)===null||is.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),is.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],u=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,A=_;v<A;v+=3){let E=o.getX(v),P=o.getX(v+1),L=o.getX(v+2);s=co(this,u,e,n,l,h,f,E,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=co(this,a,e,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],u=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,A=_;v<A;v+=3){let E=v,P=v+1,L=v+2;s=co(this,u,e,n,l,h,f,E,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let y=m,_=m+1,v=m+2;s=co(this,a,e,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,a,o){let c;if(e.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Si,o),c===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:i}}function co(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,io),i.getVertexPosition(c,so),i.getVertexPosition(l,ro);let h=Ip(i,e,t,n,io,so,ro,Au);if(h){let f=new I;vi.getBarycoord(Au,io,so,ro,f),s&&(h.uv=vi.getInterpolatedAttribute(s,o,c,l,f,new Ae)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,c,l,f,new Ae)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};vi.getNormal(io,so,ro,d.normal),h.face=d,h.barycoord=f}return h}var dn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2));function g(b,m,u,y,_,v,A,E,P,L,S){let M=v/P,U=A/L,N=v/2,V=A/2,W=E/2,ee=P+1,J=L+1,de=0,Q=0,pe=new I;for(let me=0;me<J;me++){let se=me*U-V;for(let he=0;he<ee;he++){let be=he*M-N;pe[b]=be*y,pe[m]=se*_,pe[u]=W,l.push(pe.x,pe.y,pe.z),pe[b]=0,pe[m]=0,pe[u]=E>0?1:-1,h.push(pe.x,pe.y,pe.z),f.push(he/P),f.push(1-me/L),de+=1}}for(let me=0;me<L;me++)for(let se=0;se<P;se++){let he=d+se+ee*me,be=d+se+ee*(me+1),Se=d+(se+1)+ee*(me+1),le=d+(se+1)+ee*me;c.push(he,be,le),c.push(be,Se,le),Q+=6}o.addGroup(p,Q,S),p+=Q,d+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Kc={clone:gs,merge:$t},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ea=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new I,Ru=new Ae,Cu=new Ae,kt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,Vs=1,Do=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(ks,Vs,e,t);s.layers=this.layers,this.add(s);let r=new kt(ks,Vs,e,t);r.layers=this.layers,this.add(r);let a=new kt(ks,Vs,e,t);a.layers=this.layers,this.add(a);let o=new kt(ks,Vs,e,t);o.layers=this.layers,this.add(o);let c=new kt(ks,Vs,e,t);c.layers=this.layers,this.add(c);let l=new kt(ks,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ta=class extends rn{constructor(e=[],t=ds,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ei});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Zt),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ot=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),u=this._getHandJoint(l,b);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new I,er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},tr=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,Ur=new I,Hs=new I,Ws=new I,Xs=new Ae,Nr=new Ae,Nf=new Ye,lo=new I,Or=new I,ho=new I,Pu=new Ae,Vl=new Ae,Du=new Ae,ra=class extends Lt{constructor(e=new tr){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new er(n,3,0,!1)),Gs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new Ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(lo.set(-.5,-.5,0),Ws,a,Hs,s,r),uo(Or.set(.5,-.5,0),Ws,a,Hs,s,r),uo(ho.set(.5,.5,0),Ws,a,Hs,s,r),Pu.set(0,0),Vl.set(1,0),Du.set(1,1);let o=e.ray.intersectTriangle(lo,Or,ho,!1,Ur);if(o===null&&(uo(Or.set(-.5,.5,0),Ws,a,Hs,s,r),Vl.set(0,1),o=e.ray.intersectTriangle(lo,ho,Or,!1,Ur),o===null))return;let c=e.ray.origin.distanceTo(Ur);c<e.near||c>e.far||t.push({distance:c,point:Ur.clone(),uv:vi.getInterpolation(Ur,lo,Or,ho,Pu,Vl,Du,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function uo(i,e,t,n,s,r){Xs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*Xs.x-s*Xs.y,Nr.y=s*Xs.x+r*Xs.y):Nr.copy(Xs),i.copy(e),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Nf)}var zi=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=fn,h=fn,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new Ye,Iu=new Ye,fo=[],Lu=new si,Op=new Ye,Br=new ct,zr=new Nn,ri=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Lu.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),zr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Iu.multiplyMatrices(n,qs),Br.matrixWorld=Iu,Br.raycast(e,fo);for(let a=0,o=fo.length;a<o;a++){let c=fo[a];c.instanceId=r,c.object=this,t.push(c)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,gc,$n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new I,Bp=new I,zp=new Ze,un=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Nn,kp=new Ae(.5,.5),po=new I,ir=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],b=r[9],m=r[10],u=r[11],y=r[12],_=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,p-h,u-g,A-y).normalize(),s[1].setComponents(l+a,p+h,u+g,A+y).normalize(),s[2].setComponents(l+o,p+f,u+b,A+_).normalize(),s[3].setComponents(l-o,p-f,u-b,A-_).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,p-d,u-m,A-v).normalize();else if(s[4].setComponents(l-c,p-d,u-m,A-v).normalize(),t===Jn)s[5].setComponents(l+c,p+d,u+m,A+v).normalize();else if(t===Kr)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=kp.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ki=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lo=new I,Fo=new I,Fu=new Ye,kr=new wi,mo=new Nn,Hl=new I,Uu=new I,Uo=class extends Lt{constructor(e=new Mt,t=new ki){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Lo.fromBufferAttribute(t,s-1),Fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(Fo);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;Fu.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let u=h.getX(b),y=h.getX(b+1),_=go(this,e,kr,c,u,y,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),u=go(this,e,kr,c,b,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let u=go(this,e,kr,c,b,b+1,b);u&&t.push(u)}if(this.isLineLoop){let b=go(this,e,kr,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function go(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Lo.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),t.distanceSqToSegment(Lo,Fo,Hl,Uu)>n)return;Hl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:Uu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nu=new I,Ou=new I,ls=class extends Uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),Ou.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(Ou);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sr=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bu=new Ye,$l=new wi,bo=new Nn,xo=new I,aa=class extends Lt{constructor(e=new Mt,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Bu.copy(s).invert(),$l.copy(e.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=l.getX(g);xo.fromBufferAttribute(f,m),zu(xo,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,b=p;g<b;g++)xo.fromBufferAttribute(f,g),zu(xo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(i,e,t,n,s,r,a){let o=$l.distanceSqToPoint(i);if(o<t){let c=new I;$l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bn=class extends rn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},oa=class extends rn{constructor(e,t,n=qi,s,r,a,o=fn,c=fn,l,h=Ks,f=1){if(h!==Ks&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ca=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qt=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,b=[],m=n/2,u=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function y(){let v=new I,A=new I,E=0,P=(t-e)/n;for(let L=0;L<=r;L++){let S=[],M=L/r,U=M*(t-e)+e;for(let N=0;N<=s;N++){let V=N/s,W=V*c+o,ee=Math.sin(W),J=Math.cos(W);A.x=U*ee,A.y=-M*n+m,A.z=U*J,f.push(A.x,A.y,A.z),v.set(ee,P,J).normalize(),d.push(v.x,v.y,v.z),p.push(V,1-M),S.push(g++)}b.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=b[S][L],U=b[S+1][L],N=b[S+1][L+1],V=b[S][L+1];(e>0||S!==0)&&(h.push(M,U,V),E+=3),(t>0||S!==r-1)&&(h.push(U,N,V),E+=3)}l.addGroup(u,E,0),u+=E}function _(v){let A=g,E=new Ae,P=new I,L=0,S=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let U=g;for(let N=0;N<=s;N++){let W=N/s*c+o,ee=Math.cos(W),J=Math.sin(W);P.x=S*J,P.y=m*M,P.z=S*ee,f.push(P.x,P.y,P.z),d.push(0,M,0),E.x=ee*.5+.5,E.y=J*.5*M+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){let V=A+N,W=U+N;v===!0?h.push(W,W+1,V):h.push(W+1,W,V),L+=3}l.addGroup(u,L,v===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class i extends qt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ha=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new I,v=new I,A=new I;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],v),p(t[E+2],A),c(_,v,A,y)}function c(y,_,v,A){let E=A+1,P=[];for(let L=0;L<=E;L++){P[L]=[];let S=y.clone().lerp(v,L/E),M=_.clone().lerp(v,L/E),U=E-L;for(let N=0;N<=U;N++)N===0&&L===E?P[L][N]=S:P[L][N]=S.clone().lerp(M,N/U)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){let M=Math.floor(S/2);S%2===0?(d(P[L][M+1]),d(P[L+1][M]),d(P[L][M])):(d(P[L][M+1]),d(P[L+1][M+1]),d(P[L+1][M]))}}function l(y){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,A=u(y)/Math.PI+.5;a.push(v,1-A)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],A=a[y+4],E=Math.max(_,v,A),P=Math.min(_,v,A);E>.9&&P<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new I,_=new I,v=new I,A=new I,E=new Ae,P=new Ae,L=new Ae;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),P.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),A.copy(y).add(_).add(v).divideScalar(3);let U=m(A);b(E,M+0,y,U),b(P,M+2,_,U),b(L,M+4,v,U)}}function b(y,_,v,A){A<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ae:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new Ye;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ua=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends ua{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vo=new I,Wl=new wh,Xl=new wh,ql=new wh,rr=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),l=vo);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Wl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,b,m),Xl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,b,m),ql.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Xl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),ql.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ku(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Vp(i,e){let t=1-i;return t*t*e}function Gp(i,e){return 2*(1-i)*i*e}function Hp(i,e){return i*i*e}function Wr(i,e,t,n){return Vp(i,e)+Gp(i,t)+Hp(i,n)}function Wp(i,e){let t=1-i;return t*t*t*e}function Xp(i,e){let t=1-i;return 3*t*t*i*e}function qp(i,e){return 3*(1-i)*i*i*e}function jp(i,e){return i*i*i*e}function Xr(i,e,t,n,s){return Wp(i,e)+Xp(i,t)+qp(i,n)+jp(i,s)}var Oo=class extends Sn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Sn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Sn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends Sn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Sn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends Sn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ku(o,c.x,l.x,h.x,f.x),ku(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:rr,CubicBezierCurve:Oo,CubicBezierCurve3:Bo,EllipseCurve:ua,LineCurve:zo,LineCurve3:ar,QuadraticBezierCurve:ko,QuadraticBezierCurve3:or,SplineCurve:Vo}),fa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vu[s.type]().fromJSON(s))}return this}};var hs=class i extends ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var da=class i extends ha{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,p=[],g=[],b=[],m=[];for(let u=0;u<h;u++){let y=u*d-a;for(let _=0;_<l;_++){let v=_*f-r;g.push(v,-y,0),b.push(0,0,1),m.push(_/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let _=y+l*u,v=y+l*(u+1),A=y+1+l*(u+1),E=y+1+l*u;p.push(_,v,E),p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(b,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},pa=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,d=(t-e)/s,p=new I,g=new Ae;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let u=r+m/n*a;p.x=f*Math.cos(u),p.y=f*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let u=0;u<n;u++){let y=u+m,_=y,v=y+n+1,A=y+n+2,E=y+1;o.push(_,v,E),o.push(v,A,E)}}this.setIndex(o),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var us=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new I,d=new I,p=[],g=[],b=[],m=[];for(let u=0;u<=n;u++){let y=[],_=u/n,v=0;u===0&&a===0?v=.5/t:u===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let E=A/t;f.x=-e*Math.cos(s+E*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(E+v,1-_),y.push(l++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<t;y++){let _=h[u][y+1],v=h[u][y],A=h[u+1][y],E=h[u+1][y+1];(u!==0||a>0)&&p.push(_,v,E),(u!==n-1||c<Math.PI)&&p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(b,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ma=class extends On{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Vt=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ga=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wo=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case Zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,c=2*n-t;break;case Zl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,u=-d*m+2*d*b-d*g,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let A=0;A!==o;++A)r[A]=u*a[h+A]+y*a[l+A]+_*a[c+A]+v*a[f+A];return r}},Xo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},qo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Kp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=To;var Vi=class extends wn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=qr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var Ko=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var Yo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ba=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends wn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=qr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="vector";var Zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Of=new Zo,Qo=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xa=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new Ye,Gu=new I,Hu=new I,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wu=new Ye,Vr=new I,Kl=new I,eh=class extends $o{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),Kl.copy(n.position),Kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kl),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,n.coordinateSystem,n.reversedDepth)}},va=class extends cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ya=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends $o{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ec=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Eh="\\[\\]\\.:\\/",Yp=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",Jp="[^"+Eh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",Th),Qp=/(WCOD+)?/.source.replace("WCOD",Jp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),tm=new RegExp("^"+Zp+Qp+$p+em+"$"),nm=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=nh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Xu=new Ye,_a=class{constructor(e,t,n=0,s=1/0){this.ray=new wi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return ih(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ih(e[s],this,n,t);return n.sort(qu),n}};function qu(i,e){return i.distance-e.distance}function ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ih(r[a],e,t,!0)}}var hr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ma=class extends ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ah(i,e,t,n){let s=im(n);switch(t){case ph:return i*e;case gc:return i*e/s.components*s.byteLength;case bc:return i*e/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case xc:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case vc:return i*e*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case wc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case Qn:case hh:return{byteLength:1,components:1};case ur:case uh:case oi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case qi:case dc:case $n:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function od(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cm(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,I0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,U0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,B0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:_m,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Dm,common:Im,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:tg,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:Ym,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:$m,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:bg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:_g,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:zg,dithering_fragment:kg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:Yg,skinning_vertex:Jg,skinnormal_vertex:Zg,specularmap_fragment:Qg,specularmap_pars_fragment:$g,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:c0,background_frag:l0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distanceRGBA_vert:g0,distanceRGBA_frag:b0,equirect_vert:x0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:_0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:w0,meshlambert_frag:E0,meshmatcap_vert:T0,meshmatcap_frag:A0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:P0,meshphong_frag:D0,meshphysical_vert:I0,meshphysical_frag:L0,meshtoon_vert:F0,meshtoon_frag:U0,points_vert:N0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:k0,sprite_frag:V0},Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ci={basic:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:$t([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:$t([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:$t([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:$t([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:$t([Re.points,Re.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:$t([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:$t([Re.common,Re.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:$t([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:$t([Re.sprite,Re.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:$t([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:$t([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ci.physical={uniforms:$t([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Yc={r:0,b:0,g:0},bs=new Zn,G0=new Ye;function H0(i,e,t,n,s,r,a){let o=new Ge(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function b(_){let v=!1,A=g(_);A===null?u(o,c):A&&A.isColor&&(u(A,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===ms)?(h===void 0&&(h=new ct(new dn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:gs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(v.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(bs)),h.material.toneMapped=nt.getTransfer(A.colorSpace)!==ft,(f!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ct(new Qt(2,2),new Mn({name:"BackgroundMaterial",uniforms:gs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=nt.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function u(_,v){_.getRGB(Yc,Sh(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(o,c)},render:b,addToRenderList:m,dispose:y}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,U,N,V,W){let ee=!1,J=f(V,N,U);r!==J&&(r=J,l(r.object)),ee=p(M,V,N,W),ee&&g(M,V,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,v(M,U,N,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,U,N){let V=N.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let ee=W[U.id];ee===void 0&&(ee={},W[U.id]=ee);let J=ee[V];return J===void 0&&(J=d(c()),ee[V]=J),J}function d(M){let U=[],N=[],V=[];for(let W=0;W<t;W++)U[W]=0,N[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,U,N,V){let W=r.attributes,ee=U.attributes,J=0,de=N.getAttributes();for(let Q in de)if(de[Q].location>=0){let me=W[Q],se=ee[Q];if(se===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),me===void 0||me.attribute!==se||se&&me.data!==se.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function g(M,U,N,V){let W={},ee=U.attributes,J=0,de=N.getAttributes();for(let Q in de)if(de[Q].location>=0){let me=ee[Q];me===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));let se={};se.attribute=me,me&&me.data&&(se.data=me.data),W[Q]=se,J++}r.attributes=W,r.attributesNum=J,r.index=V}function b(){let M=r.newAttributes;for(let U=0,N=M.length;U<N;U++)M[U]=0}function m(M){u(M,0)}function u(M,U){let N=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;N[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),W[M]!==U&&(i.vertexAttribDivisor(M,U),W[M]=U)}function y(){let M=r.newAttributes,U=r.enabledAttributes;for(let N=0,V=U.length;N<V;N++)U[N]!==M[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function _(M,U,N,V,W,ee,J){J===!0?i.vertexAttribIPointer(M,U,N,W,ee):i.vertexAttribPointer(M,U,N,V,W,ee)}function v(M,U,N,V){b();let W=V.attributes,ee=N.getAttributes(),J=U.defaultAttributeValues;for(let de in ee){let Q=ee[de];if(Q.location>=0){let pe=W[de];if(pe===void 0&&(de==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),de==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){let me=pe.normalized,se=pe.itemSize,he=e.get(pe);if(he===void 0)continue;let be=he.buffer,Se=he.type,le=he.bytesPerElement,k=Se===i.INT||Se===i.UNSIGNED_INT||pe.gpuType===dc;if(pe.isInterleavedBufferAttribute){let z=pe.data,re=z.stride,ye=pe.offset;if(z.isInstancedInterleavedBuffer){for(let _e=0;_e<Q.locationSize;_e++)u(Q.location+_e,z.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let _e=0;_e<Q.locationSize;_e++)m(Q.location+_e);i.bindBuffer(i.ARRAY_BUFFER,be);for(let _e=0;_e<Q.locationSize;_e++)_(Q.location+_e,se/Q.locationSize,Se,me,re*le,(ye+se/Q.locationSize*_e)*le,k)}else{if(pe.isInstancedBufferAttribute){for(let z=0;z<Q.locationSize;z++)u(Q.location+z,pe.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let z=0;z<Q.locationSize;z++)m(Q.location+z);i.bindBuffer(i.ARRAY_BUFFER,be);for(let z=0;z<Q.locationSize;z++)_(Q.location+z,se/Q.locationSize,Se,me,se*le,se/Q.locationSize*z*le,k)}}else if(J!==void 0){let me=J[de];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(Q.location,me);break;case 3:i.vertexAttrib3fv(Q.location,me);break;case 4:i.vertexAttrib4fv(Q.location,me);break;default:i.vertexAttrib1fv(Q.location,me)}}}}y()}function A(){L();for(let M in n){let U=n[M];for(let N in U){let V=U[N];for(let W in V)h(V[W].object),delete V[W];delete U[N]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let U=n[M.id];for(let N in U){let V=U[N];for(let W in V)h(V[W].object),delete V[W];delete U[N]}delete n[M.id]}function P(M){for(let U in n){let N=n[U];if(N[M.id]===void 0)continue;let V=N[M.id];for(let W in V)h(V[W].object),delete V[W];delete N[M.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function X0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==pn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Qn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$n&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function j0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,v=u.clippingState||null;c.value=v,v=h(g,d,_,p);for(let A=0;A!==_;++A)v[A]=t[A];u.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let u=p+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,v=p;_!==b;++_,v+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function K0(i){let e=new WeakMap;function t(a,o){return o===hc?a.mapping=ds:o===uc&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hc||o===uc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Io(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mr=4,Bf=[.125,.215,.35,.446,.526,.582],ys=20,Rh=new ya,zf=new Ge,Ch=null,Ph=0,Dh=0,Ih=!1,vs=(1+Math.sqrt(5))/2,pr=1/vs,kf=[new I(-vs,pr,0),new I(vs,pr,0),new I(-pr,0,vs),new I(pr,0,vs),new I(0,vs,-pr),new I(0,vs,pr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Y0=new I,Qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y0}=r;Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ph,Dh),this._renderer.xr.enabled=Ih,e.scissorTest=!1,Jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:oi,format:pn,colorSpace:cs,depthBuffer:!1},s=Vf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(r)),this._blurMaterial=Z0(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(zf),f.toneMapping=Ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let b=new It({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new ct(new dn,b),u=!1,y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,u=!0):(b.color.copy(zf),u=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Jc(s,v*A,_>2?A:0,A,A),f.setRenderTarget(s),u&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Jc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ct(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let u=[],y=0;for(let P=0;P<ys;++P){let L=P/b,S=Math.exp(-L*L/2);u.push(S),P===0?y+=S:P<m&&(y+=2*S)}for(let P=0;P<u.length;P++)u[P]=u[P]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],A=3*v*(s>_-mr?s-_+mr:0),E=4*(this._cubeSize-v);Jc(t,A,E,3*v,2*v),c.setRenderTarget(t),c.render(f,Rh)}};function J0(i){let e=[],t=[],n=[],s=i,r=i-mr+1+Bf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-mr?c=Bf[a-i+mr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,b=3,m=2,u=1,y=new Float32Array(b*g*p),_=new Float32Array(m*g*p),v=new Float32Array(u*g*p);for(let E=0;E<p;E++){let P=E%3*2/3-1,L=E>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];y.set(S,b*g*E),_.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,u*g*E)}let A=new Mt;A.setAttribute("position",new ot(y,b)),A.setAttribute("uv",new ot(_,m)),A.setAttribute("faceIndex",new ot(v,u)),e.push(A),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vf(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=ms,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z0(i,e,t){let n=new Float32Array(ys),s=new I(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Gf(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Hf(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Q0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===hc||c===uc,h=c===ds||c===ps;if(l||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Qc(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qc(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eb(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let _=0,v=y.length;_<v;_+=3){let A=y[_+0],E=y[_+1],P=y[_+2];d.push(A,E,E,P,P,A)}}else if(g!==void 0){let y=g.array;b=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let A=_+0,E=_+1,P=_+2;d.push(A,E,E,P,P,A)}}else return;let m=new(Mh(d)?$r:Qr)(d,1);m.version=b;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function tb(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/a,p[u],b[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*b[y];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function nb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ib(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let v=o.attributes.position.count*_,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*f),P=new Jr(E,v,A,f);P.type=$n,P.needsUpdate=!0;let L=_*4;for(let M=0;M<f;M++){let U=m[M],N=u[M],V=y[M],W=v*A*4*M;for(let ee=0;ee<U.count;ee++){let J=ee*L;p===!0&&(s.fromBufferAttribute(U,ee),E[W+J+0]=s.x,E[W+J+1]=s.y,E[W+J+2]=s.z,E[W+J+3]=0),g===!0&&(s.fromBufferAttribute(N,ee),E[W+J+4]=s.x,E[W+J+5]=s.y,E[W+J+6]=s.z,E[W+J+7]=0),b===!0&&(s.fromBufferAttribute(V,ee),E[W+J+8]=s.x,E[W+J+9]=s.y,E[W+J+10]=s.z,E[W+J+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new Ae(v,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sb(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var cd=new rn,Wf=new oa(1,1),ld=new Jr,hd=new Po,ud=new ta,Xf=[],qf=[],jf=new Float32Array(16),Kf=new Float32Array(9),Yf=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),Ht(t,n)}}function hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Kf.set(n),i.uniformMatrix3fv(this.addr,!1,Kf),Ht(t,n)}}function ub(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),Ht(t,n)}}function fb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function gb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function yb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wf.compareFunction=xh,r=Wf):r=cd,t.setTexture2D(e||r,s)}function _b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hd,s)}function Mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ud,s)}function Sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ld,s)}function wb(i){switch(i){case 5126:return rb;case 35664:return ab;case 35665:return ob;case 35666:return cb;case 35674:return lb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return bb;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}function Eb(i,e){i.uniform1fv(this.addr,e)}function Tb(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function Ab(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function Rb(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function Cb(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pb(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Db(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ib(i,e){i.uniform1iv(this.addr,e)}function Lb(i,e){i.uniform2iv(this.addr,e)}function Fb(i,e){i.uniform3iv(this.addr,e)}function Ub(i,e){i.uniform4iv(this.addr,e)}function Nb(i,e){i.uniform1uiv(this.addr,e)}function Ob(i,e){i.uniform2uiv(this.addr,e)}function Bb(i,e){i.uniform3uiv(this.addr,e)}function zb(i,e){i.uniform4uiv(this.addr,e)}function kb(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||cd,r[a])}function Vb(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hd,r[a])}function Gb(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ud,r[a])}function Hb(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function Wb(i){switch(i){case 5126:return Eb;case 35664:return Tb;case 35665:return Ab;case 35666:return Rb;case 35674:return Cb;case 35675:return Pb;case 35676:return Db;case 5124:case 35670:return Ib;case 35667:case 35671:return Lb;case 35668:case 35672:return Fb;case 35669:case 35673:return Ub;case 5125:return Nb;case 36294:return Ob;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Hb}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wb(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wb(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Jf(i,e){i.seq.push(e),i.map[e.id]=e}function Xb(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Jf(t,l===void 0?new Fh(o,i,e):new Uh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Nh(o),Jf(t,f)),t=f}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Xb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qb=37297,jb=0;function Kb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qf=new Ze;function Yb(i){nt._getMatrix(Qf,nt.workingColorSpace,i);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kb(i.getShaderSource(e),o)}else return r}function Jb(i,e){let t=Yb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zb(i,e){let t;switch(e){case gf:t="Linear";break;case bf:t="Reinhard";break;case xf:t="Cineon";break;case lc:t="ACESFilmic";break;case yf:t="AgX";break;case _f:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new I;function Qb(){nt.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $b(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pa(i){return i!==""}function ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,e){let t=Qe[e];if(t===void 0){let n=ix.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(rx,ax)}function ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ox(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function cx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case ms:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function hx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case pf:e="ENVMAP_BLENDING_MIX";break;case mf:e="ENVMAP_BLENDING_ADD";break}return e}function ux(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ox(t),l=cx(t),h=lx(t),f=hx(t),d=ux(t),p=$b(t),g=ex(r),b=s.createProgram(),m,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),u.length>0&&(u+=`
`)):(m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),u=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ti?Zb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Jb("linearToOutputTexel",t.outputColorSpace),Qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Oh(a),a=ed(a,t),a=td(a,t),o=Oh(o),o=ed(o,t),o=td(o,t),a=nd(a),o=nd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=y+m+a,v=y+u+o,A=Zf(s,s.VERTEX_SHADER,_),E=Zf(s,s.FRAGMENT_SHADER,v);s.attachShader(b,A),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function P(U){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(b)||"",V=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(E)||"",ee=N.trim(),J=V.trim(),de=W.trim(),Q=!0,pe=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,A,E);else{let me=$f(s,A,"vertex"),se=$f(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+ee+`
`+me+`
`+se)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(J===""||de==="")&&(pe=!1);pe&&(U.diagnostics={runnable:Q,programLog:ee,vertexShader:{log:J,prefix:m},fragmentShader:{log:de,prefix:u}})}s.deleteShader(A),s.deleteShader(E),L=new gr(s,b),S=tx(s,b)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,qb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=E,this}var dx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(i,e,t,n,s,r,a){let o=new Qs,c=new Bh,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,U,N,V){let W=N.fog,ee=V.geometry,J=S.isMeshStandardMaterial?N.environment:null,de=(S.isMeshStandardMaterial?t:e).get(S.envMap||J),Q=de&&de.mapping===ms?de.image.height:null,pe=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let me=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,se=me!==void 0?me.length:0,he=0;ee.morphAttributes.position!==void 0&&(he=1),ee.morphAttributes.normal!==void 0&&(he=2),ee.morphAttributes.color!==void 0&&(he=3);let be,Se,le,k;if(pe){let ze=ci[pe];be=ze.vertexShader,Se=ze.fragmentShader}else be=S.vertexShader,Se=S.fragmentShader,c.update(S),le=c.getVertexShaderID(S),k=c.getFragmentShaderID(S);let z=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ye=V.isInstancedMesh===!0,_e=V.isBatchedMesh===!0,Ce=!!S.map,ke=!!S.matcap,D=!!de,Be=!!S.aoMap,Te=!!S.lightMap,Ue=!!S.bumpMap,Pe=!!S.normalMap,$e=!!S.displacementMap,Fe=!!S.emissiveMap,j=!!S.metalnessMap,ue=!!S.roughnessMap,we=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,Y=S.sheen>0,ae=S.transmission>0,ne=we&&!!S.anisotropyMap,De=T&&!!S.clearcoatMap,oe=T&&!!S.clearcoatNormalMap,ge=T&&!!S.clearcoatRoughnessMap,Ee=B&&!!S.iridescenceMap,fe=B&&!!S.iridescenceThicknessMap,xe=Y&&!!S.sheenColorMap,R=Y&&!!S.sheenRoughnessMap,F=!!S.specularMap,O=!!S.specularColorMap,X=!!S.specularIntensityMap,C=ae&&!!S.transmissionMap,K=ae&&!!S.thicknessMap,Z=!!S.gradientMap,ce=!!S.alphaMap,ie=S.alphaTest>0,q=!!S.alphaHash,Me=!!S.extensions,Le=Ti;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Le=i.toneMapping);let je={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:be,fragmentShader:Se,defines:S.defines,customVertexShaderID:le,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:_e,batchingColor:_e&&V._colorsTexture!==null,instancing:ye,instancingColor:ye&&V.instanceColor!==null,instancingMorph:ye&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:cs,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:ke,envMap:D,envMapMode:D&&de.mapping,envMapCubeUVHeight:Q,aoMap:Be,lightMap:Te,bumpMap:Ue,normalMap:Pe,displacementMap:d&&$e,emissiveMap:Fe,normalMapObjectSpace:Pe&&S.normalMapType===Ef,normalMapTangentSpace:Pe&&S.normalMapType===bh,metalnessMap:j,roughnessMap:ue,anisotropy:we,anisotropyMap:ne,clearcoat:T,clearcoatMap:De,clearcoatNormalMap:oe,clearcoatRoughnessMap:ge,dispersion:x,iridescence:B,iridescenceMap:Ee,iridescenceThicknessMap:fe,sheen:Y,sheenColorMap:xe,sheenRoughnessMap:R,specularMap:F,specularColorMap:O,specularIntensityMap:X,transmission:ae,transmissionMap:C,thicknessMap:K,gradientMap:Z,opaque:S.transparent===!1&&S.blending===as&&S.alphaToCoverage===!1,alphaMap:ce,alphaTest:ie,alphaHash:q,combine:S.combine,mapUv:Ce&&b(S.map.channel),aoMapUv:Be&&b(S.aoMap.channel),lightMapUv:Te&&b(S.lightMap.channel),bumpMapUv:Ue&&b(S.bumpMap.channel),normalMapUv:Pe&&b(S.normalMap.channel),displacementMapUv:$e&&b(S.displacementMap.channel),emissiveMapUv:Fe&&b(S.emissiveMap.channel),metalnessMapUv:j&&b(S.metalnessMap.channel),roughnessMapUv:ue&&b(S.roughnessMap.channel),anisotropyMapUv:ne&&b(S.anisotropyMap.channel),clearcoatMapUv:De&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:R&&b(S.sheenRoughnessMap.channel),specularMapUv:F&&b(S.specularMap.channel),specularColorMapUv:O&&b(S.specularColorMap.channel),specularIntensityMapUv:X&&b(S.specularIntensityMap.channel),transmissionMapUv:C&&b(S.transmissionMap.channel),thicknessMapUv:K&&b(S.thicknessMap.channel),alphaMapUv:ce&&b(S.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(Pe||we),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ee.attributes.uv&&(Ce||ce),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:V.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:Fe&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===En,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&S.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function u(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)M.push(U),M.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let M=g[S.type],U;if(M){let N=ci[M];U=Kc.clone(N.uniforms)}else U=S.uniforms;return U}function A(S,M){let U;for(let N=0,V=h.length;N<V;N++){let W=h[N];if(W.cacheKey===M){U=W,++U.usedTimes;break}}return U===void 0&&(U=new fx(i,M,S,r),h.push(U)),U}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:L}}function mx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,p,g,b,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=b,u.group=m),e++,u}function o(f,d,p,g,b,m){let u=a(f,d,p,g,b,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function c(f,d,p,g,b,m){let u=a(f,d,p,g,b,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||gx),n.length>1&&n.sort(d||sd),s.length>1&&s.sort(d||sd)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rd,i.set(n,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yx=0;function _x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mx(i){let e=new xx,t=vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ye,a=new Ye;function o(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,b=0,m=0,u=0,y=0,_=0,v=0,A=0,E=0,P=0;l.sort(_x);for(let S=0,M=l.length;S<M;S++){let U=l[S],N=U.color,V=U.intensity,W=U.distance,ee=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=N.r*V,f+=N.g*V,d+=N.b*V;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],V);P++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let de=U.shadow,Q=t.get(U);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=U.shadow.matrix,y++}n.directional[p]=J,p++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(N).multiplyScalar(V),J.distance=W,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[b]=J;let de=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,de.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[b]=de.matrix,U.castShadow){let Q=t.get(U);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=ee,v++}b++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(N).multiplyScalar(V),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=J,m++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let de=U.shadow,Q=t.get(U);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,Q.shadowCameraNear=de.camera.near,Q.shadowCameraFar=de.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=U.shadow.matrix,_++}n.point[g]=J,g++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(V),J.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[u]=J,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,L.directionalLength=p,L.pointLength=g,L.spotLength=b,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=P,n.version=yx++)}function c(l,h){let f=0,d=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let _=l[u];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function ad(i){let e=new Mx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ad(i),e.set(s,[o])):r>=a.length?(o=new ad(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`;function Tx(i,e,t){let n=new ir,s=new Ae,r=new Ae,a=new at,o=new Go({depthPacking:wf}),c=new Ho,l={},h=t.maxTextureSize,f={[Si]:an,[an]:Si,[En]:En},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:wx,fragmentShader:Ex}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let u=this.type;this.render=function(E,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ei),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=u!==ai&&this.type===ai,W=u===ai&&this.type!==ai;for(let ee=0,J=E.length;ee<J;ee++){let de=E[ee],Q=de.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let pe=Q.getFrameExtents();if(s.multiply(pe),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,Q.mapSize.y=r.y)),Q.map===null||V===!0||W===!0){let se=this.type!==ai?{minFilter:fn,magFilter:fn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Un(s.x,s.y,se),Q.map.texture.name=de.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let me=Q.getViewportCount();for(let se=0;se<me;se++){let he=Q.getViewport(se);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),N.viewport(a),Q.updateMatrices(de,se),n=Q.getFrustum(),v(P,L,Q.camera,de,this.type)}Q.isPointLightShadow!==!0&&this.type===ai&&y(Q,L),Q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,U)};function y(E,P){let L=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Un(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,L,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,L,p,b,null)}function _(E,P,L,S){let M=null,U=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)M=U;else if(M=L.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=M.uuid,V=P.uuid,W=l[N];W===void 0&&(W={},l[N]=W);let ee=W[V];ee===void 0&&(ee=M.clone(),W[V]=ee,P.addEventListener("dispose",A)),M=ee}if(M.visible=P.visible,M.wireframe=P.wireframe,S===ai?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=L}return M}function v(E,P,L,S,M){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ai)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let V=e.update(E),W=E.material;if(Array.isArray(W)){let ee=V.groups;for(let J=0,de=ee.length;J<de;J++){let Q=ee[J],pe=W[Q.materialIndex];if(pe&&pe.visible){let me=_(E,pe,S,M);E.onBeforeShadow(i,E,P,L,V,me,Q),i.renderBufferDirect(L,null,V,me,E,Q),E.onAfterShadow(i,E,P,L,V,me,Q)}}}else if(W.visible){let ee=_(E,W,S,M);E.onBeforeShadow(i,E,P,L,V,ee,null),i.renderBufferDirect(L,null,V,ee,E,null),E.onAfterShadow(i,E,P,L,V,ee,null)}}let N=E.children;for(let V=0,W=N.length;V<W;V++)v(N[V],P,L,S,M)}function A(E){E.target.removeEventListener("dispose",A);for(let L in l){let S=l[L],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Ax={[nc]:ic,[sc]:oc,[rc]:cc,[os]:ac,[ic]:nc,[oc]:sc,[cc]:rc,[ac]:os};function Rx(i,e){function t(){let C=!1,K=new at,Z=null,ce=new at(0,0,0,0);return{setMask:function(ie){Z!==ie&&!C&&(i.colorMask(ie,ie,ie,ie),Z=ie)},setLocked:function(ie){C=ie},setClear:function(ie,q,Me,Le,je){je===!0&&(ie*=Le,q*=Le,Me*=Le),K.set(ie,q,Me,Le),ce.equals(K)===!1&&(i.clearColor(ie,q,Me,Le),ce.copy(K))},reset:function(){C=!1,Z=null,ce.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,Z=null,ce=null,ie=null;return{setReversed:function(q){if(K!==q){let Me=e.get("EXT_clip_control");q?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),K=q;let Le=ie;ie=null,this.setClear(Le)}},getReversed:function(){return K},setTest:function(q){q?z(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(q){Z!==q&&!C&&(i.depthMask(q),Z=q)},setFunc:function(q){if(K&&(q=Ax[q]),ce!==q){switch(q){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=q}},setLocked:function(q){C=q},setClear:function(q){ie!==q&&(K&&(q=1-q),i.clearDepth(q),ie=q)},reset:function(){C=!1,Z=null,ce=null,ie=null,K=!1}}}function s(){let C=!1,K=null,Z=null,ce=null,ie=null,q=null,Me=null,Le=null,je=null;return{setTest:function(ze){C||(ze?z(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(ze){K!==ze&&!C&&(i.stencilMask(ze),K=ze)},setFunc:function(ze,gt,At){(Z!==ze||ce!==gt||ie!==At)&&(i.stencilFunc(ze,gt,At),Z=ze,ce=gt,ie=At)},setOp:function(ze,gt,At){(q!==ze||Me!==gt||Le!==At)&&(i.stencilOp(ze,gt,At),q=ze,Me=gt,Le=At)},setLocked:function(ze){C=ze},setClear:function(ze){je!==ze&&(i.clearStencil(ze),je=ze)},reset:function(){C=!1,K=null,Z=null,ce=null,ie=null,q=null,Me=null,Le=null,je=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,b=!1,m=null,u=null,y=null,_=null,v=null,A=null,E=null,P=new Ge(0,0,0),L=0,S=!1,M=null,U=null,N=null,V=null,W=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,de=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Q)[1]),J=de>=1):Q.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),J=de>=2);let pe=null,me={},se=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),be=new at().fromArray(se),Se=new at().fromArray(he);function le(C,K,Z,ce){let ie=new Uint8Array(4),q=i.createTexture();i.bindTexture(C,q),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Z;Me++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(K+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return q}let k={};k[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(os),Ue(!1),Pe(sh),z(i.CULL_FACE),Be(Ei);function z(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function re(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ye(C,K){return f[C]!==K?(i.bindFramebuffer(C,K),f[C]=K,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function _e(C,K){let Z=p,ce=!1;if(C){Z=d.get(K),Z===void 0&&(Z=[],d.set(K,Z));let ie=C.textures;if(Z.length!==ie.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let q=0,Me=ie.length;q<Me;q++)Z[q]=i.COLOR_ATTACHMENT0+q;Z.length=ie.length,ce=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ce=!0);ce&&i.drawBuffers(Z)}function Ce(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let ke={[Bi]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};ke[Qu]=i.MIN,ke[$u]=i.MAX;let D={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(C,K,Z,ce,ie,q,Me,Le,je,ze){if(C===Ei){b===!0&&(re(i.BLEND),b=!1);return}if(b===!1&&(z(i.BLEND),b=!0),C!==Yu){if(C!==m||ze!==S){if((u!==Bi||v!==Bi)&&(i.blendEquation(i.FUNC_ADD),u=Bi,v=Bi),ze)switch(C){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}y=null,_=null,A=null,E=null,P.set(0,0,0),L=0,m=C,S=ze}return}ie=ie||K,q=q||Z,Me=Me||ce,(K!==u||ie!==v)&&(i.blendEquationSeparate(ke[K],ke[ie]),u=K,v=ie),(Z!==y||ce!==_||q!==A||Me!==E)&&(i.blendFuncSeparate(D[Z],D[ce],D[q],D[Me]),y=Z,_=ce,A=q,E=Me),(Le.equals(P)===!1||je!==L)&&(i.blendColor(Le.r,Le.g,Le.b,je),P.copy(Le),L=je),m=C,S=!1}function Te(C,K){C.side===En?re(i.CULL_FACE):z(i.CULL_FACE);let Z=C.side===an;K&&(Z=!Z),Ue(Z),C.blending===as&&C.transparent===!1?Be(Ei):Be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(C){M!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),M=C)}function Pe(C){C!==ju?(z(i.CULL_FACE),C!==U&&(C===sh?i.cullFace(i.BACK):C===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),U=C}function $e(C){C!==N&&(J&&i.lineWidth(C),N=C)}function Fe(C,K,Z){C?(z(i.POLYGON_OFFSET_FILL),(V!==K||W!==Z)&&(i.polygonOffset(K,Z),V=K,W=Z)):re(i.POLYGON_OFFSET_FILL)}function j(C){C?z(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function ue(C){C===void 0&&(C=i.TEXTURE0+ee-1),pe!==C&&(i.activeTexture(C),pe=C)}function we(C,K,Z){Z===void 0&&(pe===null?Z=i.TEXTURE0+ee-1:Z=pe);let ce=me[Z];ce===void 0&&(ce={type:void 0,texture:void 0},me[Z]=ce),(ce.type!==C||ce.texture!==K)&&(pe!==Z&&(i.activeTexture(Z),pe=Z),i.bindTexture(C,K||k[C]),ce.type=C,ce.texture=K)}function T(){let C=me[pe];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Y(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ae(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function oe(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ge(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ee(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xe(C){be.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),be.copy(C))}function R(C){Se.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Se.copy(C))}function F(C,K){let Z=l.get(K);Z===void 0&&(Z=new WeakMap,l.set(K,Z));let ce=Z.get(C);ce===void 0&&(ce=i.getUniformBlockIndex(K,C.name),Z.set(C,ce))}function O(C,K){let ce=l.get(K).get(C);c.get(K)!==ce&&(i.uniformBlockBinding(K,ce,C.__bindingPointIndex),c.set(K,ce))}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,me={},f={},d=new WeakMap,p=[],g=null,b=!1,m=null,u=null,y=null,_=null,v=null,A=null,E=null,P=new Ge(0,0,0),L=0,S=!1,M=null,U=null,N=null,V=null,W=null,be.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:re,bindFramebuffer:ye,drawBuffers:_e,useProgram:Ce,setBlending:Be,setMaterial:Te,setFlipSided:Ue,setCullFace:Pe,setLineWidth:$e,setPolygonOffset:Fe,setScissorTest:j,activeTexture:ue,bindTexture:we,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:Ee,texImage3D:fe,updateUBOMapping:F,uniformBlockBinding:O,texStorage2D:oe,texStorage3D:ge,texSubImage2D:Y,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:De,scissor:xe,viewport:R,reset:X}}function Cx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Yr("canvas")}function b(T,x,B){let Y=1,ae=we(T);if((ae.width>B||ae.height>B)&&(Y=B/Math.max(ae.width,ae.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ne=Math.floor(Y*ae.width),De=Math.floor(Y*ae.height);f===void 0&&(f=g(ne,De));let oe=x?g(ne,De):f;return oe.width=ne,oe.height=De,oe.getContext("2d").drawImage(T,0,0,ne,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+De+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,x,B,Y,ae=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=x;if(x===i.RED&&(B===i.FLOAT&&(ne=i.R32F),B===i.HALF_FLOAT&&(ne=i.R16F),B===i.UNSIGNED_BYTE&&(ne=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.R8UI),B===i.UNSIGNED_SHORT&&(ne=i.R16UI),B===i.UNSIGNED_INT&&(ne=i.R32UI),B===i.BYTE&&(ne=i.R8I),B===i.SHORT&&(ne=i.R16I),B===i.INT&&(ne=i.R32I)),x===i.RG&&(B===i.FLOAT&&(ne=i.RG32F),B===i.HALF_FLOAT&&(ne=i.RG16F),B===i.UNSIGNED_BYTE&&(ne=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RG8UI),B===i.UNSIGNED_SHORT&&(ne=i.RG16UI),B===i.UNSIGNED_INT&&(ne=i.RG32UI),B===i.BYTE&&(ne=i.RG8I),B===i.SHORT&&(ne=i.RG16I),B===i.INT&&(ne=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),B===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),B===i.UNSIGNED_INT&&(ne=i.RGB32UI),B===i.BYTE&&(ne=i.RGB8I),B===i.SHORT&&(ne=i.RGB16I),B===i.INT&&(ne=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),B===i.UNSIGNED_INT&&(ne=i.RGBA32UI),B===i.BYTE&&(ne=i.RGBA8I),B===i.SHORT&&(ne=i.RGBA16I),B===i.INT&&(ne=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),x===i.RGBA){let De=ae?jr:nt.getTransfer(Y);B===i.FLOAT&&(ne=i.RGBA32F),B===i.HALF_FLOAT&&(ne=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ne=De===ft?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(T,x){let B;return T?x===null||x===qi||x===fr?B=i.DEPTH24_STENCIL8:x===$n?B=i.DEPTH32F_STENCIL8:x===ur&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qi||x===fr?B=i.DEPTH_COMPONENT24:x===$n?B=i.DEPTH_COMPONENT32F:x===ur&&(B=i.DEPTH_COMPONENT16),B}function A(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==fn&&T.minFilter!==Zt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function E(T){let x=T.target;x.removeEventListener("dispose",E),L(x),x.isVideoTexture&&h.delete(x)}function P(T){let x=T.target;x.removeEventListener("dispose",P),M(x)}function L(T){let x=n.get(T);if(x.__webglInit===void 0)return;let B=T.source,Y=d.get(B);if(Y){let ae=Y[x.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(T),Object.keys(Y).length===0&&d.delete(B)}n.remove(T)}function S(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let B=T.source,Y=d.get(B);delete Y[x.__cacheKey],a.memory.textures--}function M(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let ae=0;ae<x.__webglFramebuffer[Y].length;ae++)i.deleteFramebuffer(x.__webglFramebuffer[Y][ae]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=T.textures;for(let Y=0,ae=B.length;Y<ae;Y++){let ne=n.get(B[Y]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(T)}let U=0;function N(){U=0}function V(){let T=U;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),U+=1,T}function W(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ee(T,x){let B=n.get(T);if(T.isVideoTexture&&j(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function J(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){k(B,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function de(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){k(B,T,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function Q(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){z(B,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let pe={[wo]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},me={[fn]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[fc]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},se={[Tf]:i.NEVER,[If]:i.ALWAYS,[Af]:i.LESS,[xh]:i.LEQUAL,[Rf]:i.EQUAL,[Df]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function he(T,x){if(x.type===$n&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Zt||x.magFilter===fc||x.magFilter===wa||x.magFilter===Xi||x.minFilter===Zt||x.minFilter===fc||x.minFilter===wa||x.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,pe[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,pe[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,pe[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,me[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==wa&&x.minFilter!==Xi||x.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function be(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",E));let Y=x.source,ae=d.get(Y);ae===void 0&&(ae={},d.set(Y,ae));let ne=W(x);if(ne!==T.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ae[ne].usedTimes++;let De=ae[T.__cacheKey];De!==void 0&&(ae[T.__cacheKey].usedTimes--,De.usedTimes===0&&S(x)),T.__cacheKey=ne,T.__webglTexture=ae[ne].texture}return B}function Se(T,x,B){return Math.floor(Math.floor(T/B)/x)}function le(T,x,B,Y){let ne=T.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,Y,x.data);else{ne.sort((fe,xe)=>fe.start-xe.start);let De=0;for(let fe=1;fe<ne.length;fe++){let xe=ne[De],R=ne[fe],F=xe.start+xe.count,O=Se(R.start,x.width,4),X=Se(xe.start,x.width,4);R.start<=F+1&&O===X&&Se(R.start+R.count-1,x.width,4)===O?xe.count=Math.max(xe.count,R.start+R.count-xe.start):(++De,ne[De]=R)}ne.length=De+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let fe=0,xe=ne.length;fe<xe;fe++){let R=ne[fe],F=Math.floor(R.start/4),O=Math.ceil(R.count/4),X=F%x.width,C=Math.floor(F/x.width),K=O,Z=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,X,C,K,Z,B,Y,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function k(T,x,B){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let ae=be(T,x),ne=x.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+B);let De=n.get(ne);if(ne.version!==De.__version||ae===!0){t.activeTexture(i.TEXTURE0+B);let oe=nt.getPrimaries(nt.workingColorSpace),ge=x.colorSpace===Ai?null:nt.getPrimaries(x.colorSpace),Ee=x.colorSpace===Ai||oe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let fe=b(x.image,!1,s.maxTextureSize);fe=ue(x,fe);let xe=r.convert(x.format,x.colorSpace),R=r.convert(x.type),F=_(x.internalFormat,xe,R,x.colorSpace,x.isVideoTexture);he(Y,x);let O,X=x.mipmaps,C=x.isVideoTexture!==!0,K=De.__version===void 0||ae===!0,Z=ne.dataReady,ce=A(x,fe);if(x.isDepthTexture)F=v(x.format===dr,x.type),K&&(C?t.texStorage2D(i.TEXTURE_2D,1,F,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,F,fe.width,fe.height,0,xe,R,null));else if(x.isDataTexture)if(X.length>0){C&&K&&t.texStorage2D(i.TEXTURE_2D,ce,F,X[0].width,X[0].height);for(let ie=0,q=X.length;ie<q;ie++)O=X[ie],C?Z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,xe,R,O.data):t.texImage2D(i.TEXTURE_2D,ie,F,O.width,O.height,0,xe,R,O.data);x.generateMipmaps=!1}else C?(K&&t.texStorage2D(i.TEXTURE_2D,ce,F,fe.width,fe.height),Z&&le(x,fe,xe,R)):t.texImage2D(i.TEXTURE_2D,0,F,fe.width,fe.height,0,xe,R,fe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){C&&K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,F,X[0].width,X[0].height,fe.depth);for(let ie=0,q=X.length;ie<q;ie++)if(O=X[ie],x.format!==pn)if(xe!==null)if(C){if(Z)if(x.layerUpdates.size>0){let Me=Ah(O.width,O.height,x.format,x.type);for(let Le of x.layerUpdates){let je=O.data.subarray(Le*Me/O.data.BYTES_PER_ELEMENT,(Le+1)*Me/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Le,O.width,O.height,1,xe,je)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,fe.depth,xe,O.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,F,O.width,O.height,fe.depth,0,O.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,fe.depth,xe,R,O.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,F,O.width,O.height,fe.depth,0,xe,R,O.data)}else{C&&K&&t.texStorage2D(i.TEXTURE_2D,ce,F,X[0].width,X[0].height);for(let ie=0,q=X.length;ie<q;ie++)O=X[ie],x.format!==pn?xe!==null?C?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,xe,O.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,F,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?Z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,xe,R,O.data):t.texImage2D(i.TEXTURE_2D,ie,F,O.width,O.height,0,xe,R,O.data)}else if(x.isDataArrayTexture)if(C){if(K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,F,fe.width,fe.height,fe.depth),Z)if(x.layerUpdates.size>0){let ie=Ah(fe.width,fe.height,x.format,x.type);for(let q of x.layerUpdates){let Me=fe.data.subarray(q*ie/fe.data.BYTES_PER_ELEMENT,(q+1)*ie/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,fe.width,fe.height,1,xe,R,Me)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,xe,R,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,fe.width,fe.height,fe.depth,0,xe,R,fe.data);else if(x.isData3DTexture)C?(K&&t.texStorage3D(i.TEXTURE_3D,ce,F,fe.width,fe.height,fe.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,xe,R,fe.data)):t.texImage3D(i.TEXTURE_3D,0,F,fe.width,fe.height,fe.depth,0,xe,R,fe.data);else if(x.isFramebufferTexture){if(K)if(C)t.texStorage2D(i.TEXTURE_2D,ce,F,fe.width,fe.height);else{let ie=fe.width,q=fe.height;for(let Me=0;Me<ce;Me++)t.texImage2D(i.TEXTURE_2D,Me,F,ie,q,0,xe,R,null),ie>>=1,q>>=1}}else if(X.length>0){if(C&&K){let ie=we(X[0]);t.texStorage2D(i.TEXTURE_2D,ce,F,ie.width,ie.height)}for(let ie=0,q=X.length;ie<q;ie++)O=X[ie],C?Z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,xe,R,O):t.texImage2D(i.TEXTURE_2D,ie,F,xe,R,O);x.generateMipmaps=!1}else if(C){if(K){let ie=we(fe);t.texStorage2D(i.TEXTURE_2D,ce,F,ie.width,ie.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,R,fe)}else t.texImage2D(i.TEXTURE_2D,0,F,xe,R,fe);m(x)&&u(Y),De.__version=ne.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function z(T,x,B){if(x.image.length!==6)return;let Y=be(T,x),ae=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let ne=n.get(ae);if(ae.version!==ne.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let De=nt.getPrimaries(nt.workingColorSpace),oe=x.colorSpace===Ai?null:nt.getPrimaries(x.colorSpace),ge=x.colorSpace===Ai||De===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,fe=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let q=0;q<6;q++)!Ee&&!fe?xe[q]=b(x.image[q],!0,s.maxCubemapSize):xe[q]=fe?x.image[q].image:x.image[q],xe[q]=ue(x,xe[q]);let R=xe[0],F=r.convert(x.format,x.colorSpace),O=r.convert(x.type),X=_(x.internalFormat,F,O,x.colorSpace),C=x.isVideoTexture!==!0,K=ne.__version===void 0||Y===!0,Z=ae.dataReady,ce=A(x,R);he(i.TEXTURE_CUBE_MAP,x);let ie;if(Ee){C&&K&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,X,R.width,R.height);for(let q=0;q<6;q++){ie=xe[q].mipmaps;for(let Me=0;Me<ie.length;Me++){let Le=ie[Me];x.format!==pn?F!==null?C?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me,0,0,Le.width,Le.height,F,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me,X,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me,0,0,Le.width,Le.height,F,O,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me,X,Le.width,Le.height,0,F,O,Le.data)}}}else{if(ie=x.mipmaps,C&&K){ie.length>0&&ce++;let q=we(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,X,q.width,q.height)}for(let q=0;q<6;q++)if(fe){C?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,xe[q].width,xe[q].height,F,O,xe[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,X,xe[q].width,xe[q].height,0,F,O,xe[q].data);for(let Me=0;Me<ie.length;Me++){let je=ie[Me].image[q].image;C?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me+1,0,0,je.width,je.height,F,O,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me+1,X,je.width,je.height,0,F,O,je.data)}}else{C?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,F,O,xe[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,X,F,O,xe[q]);for(let Me=0;Me<ie.length;Me++){let Le=ie[Me];C?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me+1,0,0,F,O,Le.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me+1,X,F,O,Le.image[q])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),ne.__version=ae.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function re(T,x,B,Y,ae,ne){let De=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),ge=_(B.internalFormat,De,oe,B.colorSpace),Ee=n.get(x),fe=n.get(B);if(fe.__renderTarget=x,!Ee.__hasExternalTextures){let xe=Math.max(1,x.width>>ne),R=Math.max(1,x.height>>ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,ge,xe,R,x.depth,0,De,oe,null):t.texImage2D(ae,ne,ge,xe,R,0,De,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ae,fe.__webglTexture,0,$e(x)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ae,fe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let Y=x.depthTexture,ae=Y&&Y.isDepthTexture?Y.type:null,ne=v(x.stencilBuffer,ae),De=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=$e(x);Fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ne,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ne,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ne,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,T)}else{let Y=x.textures;for(let ae=0;ae<Y.length;ae++){let ne=Y[ae],De=r.convert(ne.format,ne.colorSpace),oe=r.convert(ne.type),ge=_(ne.internalFormat,De,oe,ne.colorSpace),Ee=$e(x);B&&Fe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ge,x.width,x.height):Fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ge,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ee(x.depthTexture,0);let ae=Y.__webglTexture,ne=$e(x);if(x.depthTexture.format===Ks)Fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(x.depthTexture.format===dr)Fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ce(T){let x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let ae=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",ae)};Y.addEventListener("dispose",ae),x.__depthDisposeCallback=ae}x.__boundDepthTexture=Y}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=T.texture.mipmaps;Y&&Y.length>0?_e(x.__webglFramebuffer[0],T):_e(x.__webglFramebuffer,T)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),ye(x.__webglDepthbuffer[Y],T,!1);else{let ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}else{let Y=T.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ye(x.__webglDepthbuffer,T,!1);else{let ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(T,x,B){let Y=n.get(T);x!==void 0&&re(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ce(T)}function D(T){let x=T.texture,B=n.get(T),Y=n.get(x);T.addEventListener("dispose",P);let ae=T.textures,ne=T.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),ne){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let ge=0;ge<x.mipmaps.length;ge++)B.__webglFramebuffer[oe][ge]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(De)for(let oe=0,ge=ae.length;oe<ge;oe++){let Ee=n.get(ae[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Fe(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){let ge=ae[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Ee=r.convert(ge.format,ge.colorSpace),fe=r.convert(ge.type),xe=_(ge.internalFormat,Ee,fe,ge.colorSpace,T.isXRRenderTarget===!0),R=$e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),he(i.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)re(B.__webglFramebuffer[oe][ge],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge);else re(B.__webglFramebuffer[oe],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(x)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let oe=0,ge=ae.length;oe<ge;oe++){let Ee=ae[oe],fe=n.get(Ee),xe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,fe.__webglTexture),he(xe,Ee),re(B.__webglFramebuffer,T,Ee,i.COLOR_ATTACHMENT0+oe,xe,0),m(Ee)&&u(xe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),he(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)re(B.__webglFramebuffer[ge],T,x,i.COLOR_ATTACHMENT0,oe,ge);else re(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,oe,0);m(x)&&u(oe),t.unbindTexture()}T.depthBuffer&&Ce(T)}function Be(T){let x=T.textures;for(let B=0,Y=x.length;B<Y;B++){let ae=x[B];if(m(ae)){let ne=y(T),De=n.get(ae).__webglTexture;t.bindTexture(ne,De),u(ne),t.unbindTexture()}}}let Te=[],Ue=[];function Pe(T){if(T.samples>0){if(Fe(T)===!1){let x=T.textures,B=T.width,Y=T.height,ae=i.COLOR_BUFFER_BIT,ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(T),oe=x.length>1;if(oe)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let ge=T.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let fe=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,ae,i.NEAREST),c===!0&&(Te.length=0,Ue.length=0,Te.push(i.COLOR_ATTACHMENT0+Ee),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Te.push(ne),Ue.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let fe=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function $e(T){return Math.min(s.maxSamples,T.samples)}function Fe(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function j(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function ue(T,x){let B=T.colorSpace,Y=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==cs&&B!==Ai&&(nt.getTransfer(B)===ft?(Y!==pn||ae!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=ee,this.setTexture2DArray=J,this.setTexture3D=de,this.setTextureCube=Q,this.rebindTextures=ke,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Fe}function Px(i,e){function t(n,s=Ai){let r,a=nt.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===pn)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===_c||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ec||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ec)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Dc||n===Ic||n===Lc||n===Fc||n===Uc||n===Nc||n===Oc||n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Gc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Dx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new kh,u={},y=t.getContextAttributes(),_=null,v=null,A=[],E=[],P=new Ae,L=null,S=new kt;S.viewport=new at;let M=new kt;M.viewport=new at;let U=[S,M],N=new ec,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let z=A[k];return z===void 0&&(z=new $s,A[k]=z),z.getTargetRaySpace()},this.getControllerGrip=function(k){let z=A[k];return z===void 0&&(z=new $s,A[k]=z),z.getGripSpace()},this.getHand=function(k){let z=A[k];return z===void 0&&(z=new $s,A[k]=z),z.getHandSpace()};function ee(k){let z=E.indexOf(k.inputSource);if(z===-1)return;let re=A[z];re!==void 0&&(re.update(k.inputSource,k.frame,l||a),re.dispatchEvent({type:k.type,data:k.inputSource}))}function J(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",de);for(let k=0;k<A.length;k++){let z=E[k];z!==null&&(E[k]=null,A[k].disconnect(z))}V=null,W=null,m.reset();for(let k in u)delete u[k];e.setRenderTarget(_),p=null,d=null,f=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",J),s.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ye=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?dr:Ks,ye=y.stencil?fr:qi);let Ce={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Un(d.textureWidth,d.textureHeight,{format:pn,type:Qn,depthTexture:new oa(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Un(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(k){for(let z=0;z<k.removed.length;z++){let re=k.removed[z],ye=E.indexOf(re);ye>=0&&(E[ye]=null,A[ye].disconnect(re))}for(let z=0;z<k.added.length;z++){let re=k.added[z],ye=E.indexOf(re);if(ye===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=E.length){E.push(re),ye=Ce;break}else if(E[Ce]===null){E[Ce]=re,ye=Ce;break}if(ye===-1)break}let _e=A[ye];_e&&_e.connect(re)}}let Q=new I,pe=new I;function me(k,z,re){Q.setFromMatrixPosition(z.matrixWorld),pe.setFromMatrixPosition(re.matrixWorld);let ye=Q.distanceTo(pe),_e=z.projectionMatrix.elements,Ce=re.projectionMatrix.elements,ke=_e[14]/(_e[10]-1),D=_e[14]/(_e[10]+1),Be=(_e[9]+1)/_e[5],Te=(_e[9]-1)/_e[5],Ue=(_e[8]-1)/_e[0],Pe=(Ce[8]+1)/Ce[0],$e=ke*Ue,Fe=ke*Pe,j=ye/(-Ue+Pe),ue=j*-Ue;if(z.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ue),k.translateZ(j),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),_e[10]===-1)k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let we=ke+j,T=D+j,x=$e-ue,B=Fe+(ye-ue),Y=Be*D/T*we,ae=Te*D/T*we;k.projectionMatrix.makePerspective(x,B,Y,ae,we,T),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function se(k,z){z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let z=k.near,re=k.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(re=m.depthFar)),N.near=M.near=S.near=z,N.far=M.far=S.far=re,(V!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,W=N.far),N.layers.mask=k.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let ye=k.parent,_e=N.cameras;se(N,ye);for(let Ce=0;Ce<_e.length;Ce++)se(_e[Ce],ye);_e.length===2?me(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),he(k,N,ye)};function he(k,z,re){re===null?k.matrix.copy(z.matrixWorld):(k.matrix.copy(re.matrixWorld),k.matrix.invert(),k.matrix.multiply(z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ys*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(k){return u[k]};let be=null;function Se(k,z){if(h=z.getViewerPose(l||a),g=z,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ye=!1;re.length!==N.cameras.length&&(N.cameras.length=0,ye=!0);for(let D=0;D<re.length;D++){let Be=re[D],Te=null;if(p!==null)Te=p.getViewport(Be);else{let Pe=f.getViewSubImage(d,Be);Te=Pe.viewport,D===0&&(e.setRenderTargetTextures(v,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(v))}let Ue=U[D];Ue===void 0&&(Ue=new kt,Ue.layers.enable(D),Ue.viewport=new at,U[D]=Ue),Ue.matrix.fromArray(Be.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Be.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Te.x,Te.y,Te.width,Te.height),D===0&&(N.matrix.copy(Ue.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ye===!0&&N.cameras.push(Ue)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let D=f.getDepthInformation(re[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<re.length;D++){let Be=re[D].camera;if(Be){let Te=u[Be];Te||(Te=new ca,u[Be]=Te);let Ue=f.getCameraImage(Be);Te.sourceTexture=Ue}}}}for(let re=0;re<A.length;re++){let ye=E[re],_e=A[re];ye!==null&&_e!==void 0&&_e.update(ye,z,l||a)}be&&be(k,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let le=new od;le.setAnimationLoop(Se),this.setAnimationLoop=function(k){be=k},this.dispose=function(){}}},xs=new Zn,Lx=new Ye;function Fx(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Sh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,_,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),b(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,y,_):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===an&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===an&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,xs.copy(v),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(xs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,y,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===an&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function b(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let _=f();y.__bindingPointIndex=_;let v=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,P=v.length;E<P;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,M=L.length;S<M;S++){let U=L[S];if(p(U,E,S,A)===!0){let N=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],W=0;for(let ee=0;ee<V.length;ee++){let J=V[ee],de=b(J);typeof J=="number"||typeof J=="boolean"?(U.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,N+W,U.__data)):J.isMatrix3?(U.__data[0]=J.elements[0],U.__data[1]=J.elements[1],U.__data[2]=J.elements[2],U.__data[3]=0,U.__data[4]=J.elements[3],U.__data[5]=J.elements[4],U.__data[6]=J.elements[5],U.__data[7]=0,U.__data[8]=J.elements[6],U.__data[9]=J.elements[7],U.__data[10]=J.elements[8],U.__data[11]=0):(J.toArray(U.__data,W),W+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,v,A){let E=y.value,P=_+"_"+v;if(A[P]===void 0)return typeof E=="number"||typeof E=="boolean"?A[P]=E:A[P]=E.clone(),!0;{let L=A[P];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return A[P]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(y){let _=y.uniforms,v=0,A=16;for(let P=0,L=_.length;P<L;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let M=0,U=S.length;M<U;M++){let N=S[M],V=Array.isArray(N.value)?N.value:[N.value];for(let W=0,ee=V.length;W<ee;W++){let J=V[W],de=b(J),Q=v%A,pe=Q%de.boundary,me=Q+pe;v+=pe,me!==0&&A-me<de.storage&&(v+=A-me),N.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=de.storage}}}let E=v%A;return E>0&&(v+=A-E),y.__size=v,y.__cache={},this}function b(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var $c=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,u=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=jt;let E=0,P=0,L=null,S=-1,M=null,U=new at,N=new at,V=null,W=new Ge(0),ee=0,J=t.width,de=t.height,Q=1,pe=null,me=null,se=new at(0,0,J,de),he=new at(0,0,J,de),be=!1,Se=new ir,le=!1,k=!1,z=new Ye,re=new I,ye=new at,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ke(){return L===null?Q:1}let D=n;function Be(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",ie,!1),D===null){let G="webgl2";if(D=Be(G,w),D===null)throw Be(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Te,Ue,Pe,$e,Fe,j,ue,we,T,x,B,Y,ae,ne,De,oe,ge,Ee,fe,xe,R,F,O,X;function C(){Te=new $0(D),Te.init(),F=new Px(D,Te),Ue=new q0(D,Te,e,F),Pe=new Rx(D,Te),Ue.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),$e=new nb(D),Fe=new mx,j=new Cx(D,Te,Pe,Fe,Ue,F,$e),ue=new K0(v),we=new Q0(v),T=new cm(D),O=new W0(D,T),x=new eb(D,T,$e,O),B=new sb(D,x,T,$e),fe=new ib(D,Ue,j),oe=new j0(Fe),Y=new px(v,ue,we,Te,Ue,O,oe),ae=new Fx(v,Fe),ne=new bx,De=new Sx(Te),Ee=new H0(v,ue,we,Pe,B,p,c),ge=new Tx(v,B,Ue),X=new Ux(D,$e,Ue,Pe),xe=new X0(D,Te,$e),R=new tb(D,Te,$e),$e.programs=Y.programs,v.capabilities=Ue,v.extensions=Te,v.properties=Fe,v.renderLists=ne,v.shadowMap=ge,v.state=Pe,v.info=$e}C();let K=new Vh(v,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(J,de,!1))},this.getSize=function(w){return w.set(J,de)},this.setSize=function(w,G,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,de=G,t.width=Math.floor(w*Q),t.height=Math.floor(G*Q),$===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(J*Q,de*Q).floor()},this.setDrawingBufferSize=function(w,G,$){J=w,de=G,Q=$,t.width=Math.floor(w*$),t.height=Math.floor(G*$),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(se)},this.setViewport=function(w,G,$,te){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,G,$,te),Pe.viewport(U.copy(se).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(he)},this.setScissor=function(w,G,$,te){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,G,$,te),Pe.scissor(N.copy(he).multiplyScalar(Q).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(w){Pe.setScissorTest(be=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,$=!0){let te=0;if(w){let H=!1;if(L!==null){let ve=L.texture.format;H=ve===vc||ve===xc||ve===bc}if(H){let ve=L.texture.type,Ie=ve===Qn||ve===qi||ve===ur||ve===fr||ve===pc||ve===mc,Oe=Ee.getClearColor(),Ne=Ee.getClearAlpha(),qe=Oe.r,Ke=Oe.g,He=Oe.b;Ie?(g[0]=qe,g[1]=Ke,g[2]=He,g[3]=Ne,D.clearBufferuiv(D.COLOR,0,g)):(b[0]=qe,b[1]=Ke,b[2]=He,b[3]=Ne,D.clearBufferiv(D.COLOR,0,b))}else te|=D.COLOR_BUFFER_BIT}G&&(te|=D.DEPTH_BUFFER_BIT),$&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ee.dispose(),ne.dispose(),De.dispose(),Fe.dispose(),ue.dispose(),we.dispose(),B.dispose(),O.dispose(),X.dispose(),Y.dispose(),K.dispose(),K.removeEventListener("sessionstart",At),K.removeEventListener("sessionend",cn),Pt.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=$e.autoReset,G=ge.enabled,$=ge.autoUpdate,te=ge.needsUpdate,H=ge.type;C(),$e.autoReset=w,ge.enabled=G,ge.autoUpdate=$,ge.needsUpdate=te,ge.type=H}function ie(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function q(w){let G=w.target;G.removeEventListener("dispose",q),Me(G)}function Me(w){Le(w),Fe.remove(w)}function Le(w){let G=Fe.get(w).programs;G!==void 0&&(G.forEach(function($){Y.releaseProgram($)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,$,te,H,ve){G===null&&(G=_e);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Oe=Rr(w,G,$,te,H);Pe.setMaterial(te,Ie);let Ne=$.index,qe=1;if(te.wireframe===!0){if(Ne=x.getWireframeAttribute($),Ne===void 0)return;qe=2}let Ke=$.drawRange,He=$.attributes.position,et=Ke.start*qe,bt=(Ke.start+Ke.count)*qe;ve!==null&&(et=Math.max(et,ve.start*qe),bt=Math.min(bt,(ve.start+ve.count)*qe)),Ne!==null?(et=Math.max(et,0),bt=Math.min(bt,Ne.count)):He!=null&&(et=Math.max(et,0),bt=Math.min(bt,He.count));let Dt=bt-et;if(Dt<0||Dt===1/0)return;O.setup(H,te,Oe,$,Ne);let St,_t=xe;if(Ne!==null&&(St=T.get(Ne),_t=R,_t.setIndex(St)),H.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*ke()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(H.isLine){let We=te.linewidth;We===void 0&&(We=1),Pe.setLineWidth(We*ke()),H.isLineSegments?_t.setMode(D.LINES):H.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else H.isPoints?_t.setMode(D.POINTS):H.isSprite&&_t.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let We=H._multiDrawStarts,Rt=H._multiDrawCounts,rt=H._multiDrawCount,xn=Ne?T.get(Ne).bytesPerElement:1,Cs=Fe.get(te).currentProgram.getUniforms();for(let vn=0;vn<rt;vn++)Cs.setValue(D,"_gl_DrawID",vn),_t.render(We[vn]/xn,Rt[vn])}else if(H.isInstancedMesh)_t.renderInstances(et,Dt,H.count);else if($.isInstancedBufferGeometry){let We=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,We);_t.renderInstances(et,Dt,Rt)}else _t.render(et,Dt)};function je(w,G,$){w.transparent===!0&&w.side===En&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Xn(w,G,$),w.side=Si,w.needsUpdate=!0,Xn(w,G,$),w.side=En):Xn(w,G,$)}this.compile=function(w,G,$=null){$===null&&($=w),u=De.get($),u.init(G),_.push(u),$.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),w!==$&&w.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let te=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ve=H.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let Oe=ve[Ie];je(Oe,$,H),te.add(Oe)}else je(ve,$,H),te.add(ve)}),u=_.pop(),te},this.compileAsync=function(w,G,$=null){let te=this.compile(w,G,$);return new Promise(H=>{function ve(){if(te.forEach(function(Ie){Fe.get(Ie).currentProgram.isReady()&&te.delete(Ie)}),te.size===0){H(w);return}setTimeout(ve,10)}Te.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ze=null;function gt(w){ze&&ze(w)}function At(){Pt.stop()}function cn(){Pt.start()}let Pt=new od;Pt.setAnimationLoop(gt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(w){ze=w,K.setAnimationLoop(w),w===null?Pt.stop():Pt.start()},K.addEventListener("sessionstart",At),K.addEventListener("sessionend",cn),this.render=function(w,G){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(w,G,this);if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,G,L),u=De.get(w,_.length),u.init(G),_.push(u),z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Se.setFromProjectionMatrix(z,Jn,G.reversedDepth),k=this.localClippingEnabled,le=oe.init(this.clippingPlanes,k),m=ne.get(w,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&zt(ve,G,-1/0,v.sortObjects)}zt(w,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(pe,me),Ce=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ce&&Ee.addToRenderList(m,w),this.info.render.frame++,le===!0&&oe.beginShadows();let $=u.state.shadowsArray;ge.render($,w,G),le===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,H=m.transmissive;if(u.setupLights(),G.isArrayCamera){let ve=G.cameras;if(H.length>0)for(let Ie=0,Oe=ve.length;Ie<Oe;Ie++){let Ne=ve[Ie];Hn(te,H,w,Ne)}Ce&&Ee.render(w);for(let Ie=0,Oe=ve.length;Ie<Oe;Ie++){let Ne=ve[Ie];ln(m,w,Ne,Ne.viewport)}}else H.length>0&&Hn(te,H,w,G),Ce&&Ee.render(w),ln(m,w,G);L!==null&&P===0&&(j.updateMultisampleRenderTarget(L),j.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,G),O.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],le===!0&&oe.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function zt(w,G,$,te){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Se.intersectsSprite(w)){te&&ye.setFromMatrixPosition(w.matrixWorld).applyMatrix4(z);let Ie=B.update(w),Oe=w.material;Oe.visible&&m.push(w,Ie,Oe,$,ye.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Se.intersectsObject(w))){let Ie=B.update(w),Oe=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ye.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ye.copy(Ie.boundingSphere.center)),ye.applyMatrix4(w.matrixWorld).applyMatrix4(z)),Array.isArray(Oe)){let Ne=Ie.groups;for(let qe=0,Ke=Ne.length;qe<Ke;qe++){let He=Ne[qe],et=Oe[He.materialIndex];et&&et.visible&&m.push(w,Ie,et,$,ye.z,He)}}else Oe.visible&&m.push(w,Ie,Oe,$,ye.z,null)}}let ve=w.children;for(let Ie=0,Oe=ve.length;Ie<Oe;Ie++)zt(ve[Ie],G,$,te)}function ln(w,G,$,te){let H=w.opaque,ve=w.transmissive,Ie=w.transparent;u.setupLightsView($),le===!0&&oe.setGlobalState(v.clippingPlanes,$),te&&Pe.viewport(U.copy(te)),H.length>0&&bn(H,G,$),ve.length>0&&bn(ve,G,$),Ie.length>0&&bn(Ie,G,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Hn(w,G,$,te){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[te.id]===void 0&&(u.state.transmissionRenderTarget[te.id]=new Un(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?oi:Qn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ve=u.state.transmissionRenderTarget[te.id],Ie=te.viewport||U;ve.setSize(Ie.z*v.transmissionResolutionScale,Ie.w*v.transmissionResolutionScale);let Oe=v.getRenderTarget(),Ne=v.getActiveCubeFace(),qe=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(W),ee=v.getClearAlpha(),ee<1&&v.setClearColor(16777215,.5),v.clear(),Ce&&Ee.render($);let Ke=v.toneMapping;v.toneMapping=Ti;let He=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),u.setupLightsView(te),le===!0&&oe.setGlobalState(v.clippingPlanes,te),bn(w,$,te),j.updateMultisampleRenderTarget(ve),j.updateRenderTargetMipmap(ve),Te.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let bt=0,Dt=G.length;bt<Dt;bt++){let St=G[bt],_t=St.object,We=St.geometry,Rt=St.material,rt=St.group;if(Rt.side===En&&_t.layers.test(te.layers)){let xn=Rt.side;Rt.side=an,Rt.needsUpdate=!0,Wn(_t,$,te,We,Rt,rt),Rt.side=xn,Rt.needsUpdate=!0,et=!0}}et===!0&&(j.updateMultisampleRenderTarget(ve),j.updateRenderTargetMipmap(ve))}v.setRenderTarget(Oe,Ne,qe),v.setClearColor(W,ee),He!==void 0&&(te.viewport=He),v.toneMapping=Ke}function bn(w,G,$){let te=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ve=w.length;H<ve;H++){let Ie=w[H],Oe=Ie.object,Ne=Ie.geometry,qe=Ie.group,Ke=Ie.material;Ke.allowOverride===!0&&te!==null&&(Ke=te),Oe.layers.test($.layers)&&Wn(Oe,G,$,Ne,Ke,qe)}}function Wn(w,G,$,te,H,ve){w.onBeforeRender(v,G,$,te,H,ve),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,G,$,te,w,ve),H.transparent===!0&&H.side===En&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,v.renderBufferDirect($,G,te,H,w,ve),H.side=Si,H.needsUpdate=!0,v.renderBufferDirect($,G,te,H,w,ve),H.side=En):v.renderBufferDirect($,G,te,H,w,ve),w.onAfterRender(v,G,$,te,H,ve)}function Xn(w,G,$){G.isScene!==!0&&(G=_e);let te=Fe.get(w),H=u.state.lights,ve=u.state.shadowsArray,Ie=H.state.version,Oe=Y.getParameters(w,H.state,ve,G,$),Ne=Y.getProgramCacheKey(Oe),qe=te.programs;te.environment=w.isMeshStandardMaterial?G.environment:null,te.fog=G.fog,te.envMap=(w.isMeshStandardMaterial?we:ue).get(w.envMap||te.environment),te.envMapRotation=te.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",q),qe=new Map,te.programs=qe);let Ke=qe.get(Ne);if(Ke!==void 0){if(te.currentProgram===Ke&&te.lightsStateVersion===Ie)return Pn(w,Oe),Ke}else Oe.uniforms=Y.getUniforms(w),w.onBeforeCompile(Oe,v),Ke=Y.acquireProgram(Oe,Ne),qe.set(Ne,Ke),te.uniforms=Oe.uniforms;let He=te.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=oe.uniform),Pn(w,Oe),te.needsLights=vl(w),te.lightsStateVersion=Ie,te.needsLights&&(He.ambientLightColor.value=H.state.ambient,He.lightProbe.value=H.state.probe,He.directionalLights.value=H.state.directional,He.directionalLightShadows.value=H.state.directionalShadow,He.spotLights.value=H.state.spot,He.spotLightShadows.value=H.state.spotShadow,He.rectAreaLights.value=H.state.rectArea,He.ltc_1.value=H.state.rectAreaLTC1,He.ltc_2.value=H.state.rectAreaLTC2,He.pointLights.value=H.state.point,He.pointLightShadows.value=H.state.pointShadow,He.hemisphereLights.value=H.state.hemi,He.directionalShadowMap.value=H.state.directionalShadowMap,He.directionalShadowMatrix.value=H.state.directionalShadowMatrix,He.spotShadowMap.value=H.state.spotShadowMap,He.spotLightMatrix.value=H.state.spotLightMatrix,He.spotLightMap.value=H.state.spotLightMap,He.pointShadowMap.value=H.state.pointShadowMap,He.pointShadowMatrix.value=H.state.pointShadowMatrix),te.currentProgram=Ke,te.uniformsList=null,Ke}function Pi(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=gr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Pn(w,G){let $=Fe.get(w);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Rr(w,G,$,te,H){G.isScene!==!0&&(G=_e),j.resetTextureUnits();let ve=G.fog,Ie=te.isMeshStandardMaterial?G.environment:null,Oe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:cs,Ne=(te.isMeshStandardMaterial?we:ue).get(te.envMap||Ie),qe=te.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),He=!!$.morphAttributes.position,et=!!$.morphAttributes.normal,bt=!!$.morphAttributes.color,Dt=Ti;te.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=St!==void 0?St.length:0,We=Fe.get(te),Rt=u.state.lights;if(le===!0&&(k===!0||w!==M)){let nn=w===M&&te.id===S;oe.setState(te,w,nn)}let rt=!1;te.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Rt.state.version||We.outputColorSpace!==Oe||H.isBatchedMesh&&We.batching===!1||!H.isBatchedMesh&&We.batching===!0||H.isBatchedMesh&&We.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&We.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&We.instancing===!1||!H.isInstancedMesh&&We.instancing===!0||H.isSkinnedMesh&&We.skinning===!1||!H.isSkinnedMesh&&We.skinning===!0||H.isInstancedMesh&&We.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&We.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&We.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&We.instancingMorph===!1&&H.morphTexture!==null||We.envMap!==Ne||te.fog===!0&&We.fog!==ve||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==Ke||We.morphTargets!==He||We.morphNormals!==et||We.morphColors!==bt||We.toneMapping!==Dt||We.morphTargetsCount!==_t)&&(rt=!0):(rt=!0,We.__version=te.version);let xn=We.currentProgram;rt===!0&&(xn=Xn(te,G,H));let Cs=!1,vn=!1,Pr=!1,Ct=xn.getUniforms(),Dn=We.uniforms;if(Pe.useProgram(xn.program)&&(Cs=!0,vn=!0,Pr=!0),te.id!==S&&(S=te.id,vn=!0),Cs||M!==w){Pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(D,"projectionMatrix",w.projectionMatrix),Ct.setValue(D,"viewMatrix",w.matrixWorldInverse);let hn=Ct.map.cameraPosition;hn!==void 0&&hn.setValue(D,re.setFromMatrixPosition(w.matrixWorld)),Ue.logarithmicDepthBuffer&&Ct.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ct.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,vn=!0,Pr=!0)}if(H.isSkinnedMesh){Ct.setOptional(D,H,"bindMatrix"),Ct.setOptional(D,H,"bindMatrixInverse");let nn=H.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ct.setValue(D,"boneTexture",nn.boneTexture,j))}H.isBatchedMesh&&(Ct.setOptional(D,H,"batchingTexture"),Ct.setValue(D,"batchingTexture",H._matricesTexture,j),Ct.setOptional(D,H,"batchingIdTexture"),Ct.setValue(D,"batchingIdTexture",H._indirectTexture,j),Ct.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(D,"batchingColorTexture",H._colorsTexture,j));let In=$.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&fe.update(H,$,xn),(vn||We.receiveShadow!==H.receiveShadow)&&(We.receiveShadow=H.receiveShadow,Ct.setValue(D,"receiveShadow",H.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Dn.envMap.value=Ne,Dn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&G.environment!==null&&(Dn.envMapIntensity.value=G.environmentIntensity),vn&&(Ct.setValue(D,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&Cr(Dn,Pr),ve&&te.fog===!0&&ae.refreshFogUniforms(Dn,ve),ae.refreshMaterialUniforms(Dn,te,Q,de,u.state.transmissionRenderTarget[w.id]),gr.upload(D,Pi(We),Dn,j)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(gr.upload(D,Pi(We),Dn,j),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ct.setValue(D,"center",H.center),Ct.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(D,"normalMatrix",H.normalMatrix),Ct.setValue(D,"modelMatrix",H.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let nn=te.uniformsGroups;for(let hn=0,yl=nn.length;hn<yl;hn++){let es=nn[hn];X.update(es,xn),X.bind(es,xn)}}return xn}function Cr(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function vl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,G,$){let te=Fe.get(w);te.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=G,Fe.get(w.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:$,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let $=Fe.get(w);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};let Zd=D.createFramebuffer();this.setRenderTarget=function(w,G=0,$=0){L=w,E=G,P=$;let te=!0,H=null,ve=!1,Ie=!1;if(w){let Ne=Fe.get(w);if(Ne.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(D.FRAMEBUFFER,null),te=!1;else if(Ne.__webglFramebuffer===void 0)j.setupRenderTarget(w);else if(Ne.__hasExternalTextures)j.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ie=!0);let Ke=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?H=Ke[G][$]:H=Ke[G],ve=!0):w.samples>0&&j.useMultisampledRTT(w)===!1?H=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?H=Ke[$]:H=Ke,U.copy(w.viewport),N.copy(w.scissor),V=w.scissorTest}else U.copy(se).multiplyScalar(Q).floor(),N.copy(he).multiplyScalar(Q).floor(),V=be;if($!==0&&(H=Zd),Pe.bindFramebuffer(D.FRAMEBUFFER,H)&&te&&Pe.drawBuffers(w,H),Pe.viewport(U),Pe.scissor(N),Pe.setScissorTest(V),ve){let Ne=Fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,$)}else if(Ie){let Ne=G;for(let qe=0;qe<w.textures.length;qe++){let Ke=Fe.get(w.textures[qe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,$,Ne)}}else if(w!==null&&$!==0){let Ne=Fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(w,G,$,te,H,ve,Ie,Oe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){Pe.bindFramebuffer(D.FRAMEBUFFER,Ne);try{let qe=w.textures[Oe],Ke=qe.format,He=qe.type;if(!Ue.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-te&&$>=0&&$<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(G,$,te,H,F.convert(Ke),F.convert(He),ve))}finally{let qe=L!==null?Fe.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,G,$,te,H,ve,Ie,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne)if(G>=0&&G<=w.width-te&&$>=0&&$<=w.height-H){Pe.bindFramebuffer(D.FRAMEBUFFER,Ne);let qe=w.textures[Oe],Ke=qe.format,He=qe.type;if(!Ue.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(G,$,te,H,F.convert(Ke),F.convert(He),0);let bt=L!==null?Fe.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,bt);let Dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ff(D,Dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(et),D.deleteSync(Dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,$=0){let te=Math.pow(2,-$),H=Math.floor(w.image.width*te),ve=Math.floor(w.image.height*te),Ie=G!==null?G.x:0,Oe=G!==null?G.y:0;j.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Ie,Oe,H,ve),Pe.unbindTexture()};let Qd=D.createFramebuffer(),$d=D.createFramebuffer();this.copyTextureToTexture=function(w,G,$=null,te=null,H=0,ve=null){ve===null&&(H!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=H,H=0):ve=0);let Ie,Oe,Ne,qe,Ke,He,et,bt,Dt,St=w.isCompressedTexture?w.mipmaps[ve]:w.image;if($!==null)Ie=$.max.x-$.min.x,Oe=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,qe=$.min.x,Ke=$.min.y,He=$.isBox3?$.min.z:0;else{let In=Math.pow(2,-H);Ie=Math.floor(St.width*In),Oe=Math.floor(St.height*In),w.isDataArrayTexture?Ne=St.depth:w.isData3DTexture?Ne=Math.floor(St.depth*In):Ne=1,qe=0,Ke=0,He=0}te!==null?(et=te.x,bt=te.y,Dt=te.z):(et=0,bt=0,Dt=0);let _t=F.convert(G.format),We=F.convert(G.type),Rt;G.isData3DTexture?(j.setTexture3D(G,0),Rt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(j.setTexture2DArray(G,0),Rt=D.TEXTURE_2D_ARRAY):(j.setTexture2D(G,0),Rt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let rt=D.getParameter(D.UNPACK_ROW_LENGTH),xn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cs=D.getParameter(D.UNPACK_SKIP_PIXELS),vn=D.getParameter(D.UNPACK_SKIP_ROWS),Pr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);let Ct=w.isDataArrayTexture||w.isData3DTexture,Dn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let In=Fe.get(w),nn=Fe.get(G),hn=Fe.get(In.__renderTarget),yl=Fe.get(nn.__renderTarget);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,hn.__webglFramebuffer),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let es=0;es<Ne;es++)Ct&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,H,He+es),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,ve,Dt+es)),D.blitFramebuffer(qe,Ke,Ie,Oe,et,bt,Ie,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Fe.has(w)){let In=Fe.get(w),nn=Fe.get(G);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,Qd),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,$d);for(let hn=0;hn<Ne;hn++)Ct?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,H,He+hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,H),Dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,ve,Dt+hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,ve),H!==0?D.blitFramebuffer(qe,Ke,Ie,Oe,et,bt,Ie,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):Dn?D.copyTexSubImage3D(Rt,ve,et,bt,Dt+hn,qe,Ke,Ie,Oe):D.copyTexSubImage2D(Rt,ve,et,bt,qe,Ke,Ie,Oe);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Dn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Rt,ve,et,bt,Dt,Ie,Oe,Ne,_t,We,St.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Rt,ve,et,bt,Dt,Ie,Oe,Ne,_t,St.data):D.texSubImage3D(Rt,ve,et,bt,Dt,Ie,Oe,Ne,_t,We,St):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,et,bt,Ie,Oe,_t,We,St.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,et,bt,St.width,St.height,_t,St.data):D.texSubImage2D(D.TEXTURE_2D,ve,et,bt,Ie,Oe,_t,We,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cs),D.pixelStorei(D.UNPACK_SKIP_ROWS,vn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pr),ve===0&&G.generateMipmaps&&D.generateMipmap(Rt),Pe.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&j.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?j.setTextureCube(w,0):w.isData3DTexture?j.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?j.setTexture2DArray(w,0):j.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){E=0,P=0,L=null,Pe.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var fd={type:"change"},Wh={type:"start"},pd={type:"end"},tl=new wi,dd=new un,Nx=Math.cos(70*_h.DEG2RAD),Wt=new I,mn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hh=1e-6,nl=class extends Ma{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Fn,this._lastTargetPosition=new I,this._quat=new Fn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hr,this._sphericalDelta=new hr,this._scale=1,this._panOffset=new I,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new I,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bx.bind(this),this._onPointerDown=Ox.bind(this),this._onPointerUp=zx.bind(this),this._onContextMenu=qx.bind(this),this._onMouseWheel=Gx.bind(this),this._onKeyDown=Hx.bind(this),this._onTouchStart=Wx.bind(this),this._onTouchMove=Xx.bind(this),this._onMouseDown=kx.bind(this),this._onMouseMove=Vx.bind(this),this._interceptControlDown=jx.bind(this),this._interceptControlUp=Kx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Wt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<Nx?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hh||this._lastTargetPosition.distanceToSquared(this.target)>Hh?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ox(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Bx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Wh)}function Vx(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Gx(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(Wh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pd))}function Hx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Wh)}function Xx(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function qx(i){this.enabled!==!1&&i.preventDefault()}function jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Da=class i extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;let n=this,s=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new un,f=new I,d=new I,p=new I,g=new Ye,b=new I(0,0,-1),m=new at,u=new I,y=new I,_=new at,v=new Ye,A=this.camera,E=new Un(r,a,{samples:l,type:oi}),P=new Mn({name:c.name!==void 0?c.name:"unspecified",uniforms:Kc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=E.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=v,this.material=P,this.onBeforeRender=function(L,S,M){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),u.subVectors(d,p),u.dot(f)>0===!0&&this.forceUpdate===!1)return;u.reflect(f).negate(),u.add(d),g.extractRotation(M.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(p),y.subVectors(d,b),y.reflect(f).negate(),y.add(d),A.position.copy(u),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(f),A.lookAt(y),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;_.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],_.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],_.z=-1,_.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(_)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-o,N.elements[14]=m.w,n.visible=!1;let V=L.getRenderTarget(),W=L.xr.enabled,ee=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(E),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(S,A),L.xr.enabled=W,L.shadowMap.autoUpdate=ee,L.setRenderTarget(V);let J=M.viewport;J!==void 0&&L.state.viewport(J),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};Da.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var md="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";var Xh=Math.PI,Yx=(...i)=>new I(...i);async function Jx(){let i=new Blob([Uint8Array.from(atob(md),o=>o.charCodeAt(0))]),e=new Uint8Array(await new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t=384*512,n=new Uint16Array(t*4),s=Zr.toHalfFloat,r=Array.from({length:256},(o,c)=>(2**(c/24)-1)/64);if(e.length!==2*t)throw Error("Invalid lighting data");for(let o=1;o<e.length;o++)e[o]+=e[o-1];for(let o=0;o<t;o++){let c=r[e[o]],l=(e[o+t]-5)/220;n[4*o]=s(.752294*c+l),n[4*o+1]=s(.87156*c+.2095*l),n[4*o+2]=s(c),n[4*o+3]=15360}let a=new zi(n,384,512,pn,oi);return a.mapping=ms,a.minFilter=a.magFilter=Zt,a.generateMipmaps=!1,a.needsUpdate=!0,a}var xd=Jx();function vd(i,e){let t=new Ot;i.add(t);let n=new Map,s=new Map,r=[new Map,new Map],a=new Ot,o=[new Ot,new Ot],c=new Lt,l=new dn,h=new qt(1,1,1,10);function f(he,be=.4,Se=.44,le=0){return le?new It({color:new Ge(he).multiplyScalar(le)}):new Vt({color:he,metalness:be,roughness:Se})}let d=f(2568508),p=f(4477026),g=f(13261086),b=f(7373721,.74,.34),m=f(1186594),u=f(16297780,.24,.47),y=f(12176596,.15,.65),_=f(14939391,0,0,3),v=f(6482431,0,0,2),A=f(16743190,0,0,2.8),E=f(724757),P=Array.from({length:4},()=>new Ot),L=P.map(()=>new Map);t.add(...P,a,...o);let S=n;function M(he,be,Se,le,k,z,re,ye,_e=0,Ce=0,ke=0){S.has(be)||S.set(be,new Map);let D=S.get(be);D.has(he)||D.set(he,[]),c.position.set(Se,le,k),c.rotation.set(_e,Ce,ke,"YXZ"),c.scale.set(z,re,ye),c.updateMatrix(),D.get(he).push(c.matrix.clone())}function U(...he){M(l,...he)}let N=document.createElement("canvas");N.width=1024,N.height=256;let V=N.getContext("2d");V.fillStyle="#131d25",V.fillRect(0,0,1024,256),V.fillStyle="#e96920",V.fillRect(0,0,305,256),V.font="bold 186px Arial",V.fillStyle="white",V.fillText("C4",32,196),V.font="bold 78px Arial",V.fillText("BODY  SHOP",360,126),V.font="39px Consolas",V.fillStyle="#abbdc6",V.fillText("ASSEMBLY   /   LINE 03",362,201);let W=new Bn(N);W.colorSpace=jt,W.anisotropy=4;let ee=new It({map:W});for(let he=0;he<4;he++){S=L[he];let be=Xh/2*he,Se=he%2?6:8,le=he%2?8:6,k=(z,re,ye,_e,Ce,ke,D)=>U(z,re*Math.cos(be)+(_e-le)*Math.sin(be),ye,(_e-le)*Math.cos(be)-re*Math.sin(be),Ce,ke,D,0,be);k(p,0,2.95,0,Se*2,6,.24),k(m,0,.64,.14,Se*2,1.32,.09);for(let z=-Se;z<=Se;z+=.25)k(d,z,3.45,.13,.02,4.35,.04);for(let z=-Se;z<=Se;z+=4)if(k(d,z,2.94,.3,.34,5.9,.35),k(b,z,2.8,.49,.31,5.6,.04),k(E,z,.64,.56,.42,1.28,.24),k(g,z,.52,.71,.33,.95,.09),k(_,z,2.46,.54,.062,2.06,.055),!(z>=Se)){k(m,z+2,1.77,.27,3.32,3.55,.15),k(p,z+2,1.58,.38,2.95,3.15,.1);for(let re=0;re<24;re++)k(d,z+2,.1+re*.13,.445,2.93,.035,.02);for(let re of[-1,1])k(E,z+2+re*1.51,1.62,.43,.13,3.25,.19),k(b,z+2+re*1.38,1.62,.49,.035,3.23,.08),k(A,z+2+re*1.5,1.43,.54,.03,.74,.02);if(k(g,z+2,3.21,.47,3.16,.08,.08),k(_,z+2,3.36,.45,2.4,.047,.03),k(E,z+2,1.34,.48,2.95,.22,.025),(z+Se)%8===0&&he%2===0){let re=new ct(new Qt(1.68,.42),ee);re.position.set((z+2)*Math.cos(be)+(.54-le)*Math.sin(be),2.54,(.54-le)*Math.cos(be)-(z+2)*Math.sin(be)),re.rotation.y=be,P[he].add(re)}else for(let re=0;re<7;re++)k(b,z+1.5+re*.16,1.34,.497,.075,.2,.01);k(v,z+2.99,1.34,.506,.22,.04,.018)}for(let z of[3.69,4.33,5.3])k(d,0,z,.52,2*Se,.21,.32);for(let z=0;z<4;z++)k(z===0?g:b,0,3.88+z*.1,.46,2*Se,.062,.05);for(let z of[0,1])k(_,0,4.67+z*.32,.21,2*Se,.12,.08)}S=s,U(d,0,6.12,0,16,.24,12);for(let he=-3;he<=3;he++){let be=he*2.38;for(let Se of[5.47,5.91])U(E,be,Se,0,.14,.16,12);for(let Se=-5.5;Se<6;Se++)U(b,be,5.69,Se,.054,.06,1.11,(Se+.5)%2?.44:-.44);for(let Se of[-4,0,4]){U(m,be,5.32,Se,.5,.18,3.66);for(let le of[-1,1])U(_,be+.105*le,5.21,Se,.142,.055,3.49)}}S=n;for(let he of[-1,1]){for(let be of[2.9,3.11])U(be<3?u:b,0,.003,he*be,14,.006,.04);S=r[he===1?1:0];for(let be=-3;be<=3;be++){let Se=be*1.45;U(m,Se,.06,he*4.1,.23,.12,.23),U(u,Se,.52,he*4.1,.064,1.04,.064),U(E,Se,.77,he*4.1,.067,.12,.067)}for(let be of[.52,.98])M(h,u,0,be,he*4.1,.028,8.76,.028,0,0,Xh/2);S=n;for(let be=-5;be<=5;be++)if(U(b,be*1.18,.004,he*3.52,.21,.006,.035),Math.abs(be)>3)for(let Se=0;Se<5;Se++)U(u,be*1.18+Se*.21,.005,he*2.73,.106,.005,.24,0,.48);for(let be of[-3.58,3.58]){U(E,be,.004,he*1.44,.32,.009,2.88);for(let Se=0;Se<14;Se++)U(u,be,.01,he*(Se*.2+.1),.3,.01,.092,0,.51)}}for(let[he,be]of[...L.map((Se,le)=>[Se,P[le]]),[n,t],[s,a],[r[0],o[0]],[r[1],o[1]]])for(let[Se,le]of he)for(let[k,z]of le){let re=new ri(k,Se,z.length);z.forEach((ye,_e)=>re.setMatrixAt(_e,ye)),be.add(re)}let J=new Da(new Qt(17,13),{textureWidth:320,textureHeight:208,multisample:0,clipBias:.001});J.rotation.x=-Xh/2,J.position.y=-.004;let de=J.material;de.vertexShader=`varying vec2 coord;
`+de.vertexShader.replace("vUv =","coord=position.xy;vUv ="),de.fragmentShader=`varying vec2 coord;
`+de.fragmentShader.replace("vec4( blendOverlay( base.rgb, color ), 1.0 )","vec4( surface(),1. )").replace("void main() {",`
 float hash2(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec3 surface(){
  vec2 uv=vUv.xy/vUv.w;
  float noise=hash2(floor(coord*420.))-.5;
  vec2 st=abs(fract(coord/1.48+.5)-.5);
  vec2 fw=fwidth(coord/1.48);
  vec2 seams=smoothstep(vec2(.001),max(fw*1.4,vec2(.004)),st);
  float occ=1.-.35*exp(-.12*dot(coord,coord));
  float r=.0035+.003*noise;
  vec3 ref=vec3(0);
  for(int j=0;j<9;j++){
    float a=float(j)*2.4;
    ref+=texture2D(tDiffuse,uv+vec2(cos(a),sin(a)*2.3)*sqrt(float(j))*r).rgb;
  }
  float light=.65+.28*exp(-.23*abs(coord.y+1.))+.3*pow(abs(sin(coord.x*.9)),12.);
  return (vec3(.128,.165,.20)*light+min(ref/9.,vec3(2.))*vec3(.125,.15,.175))*(.69+.31*min(seams.x,seams.y))*(1.+noise*.12)*occ;
 }
 void main() {`);let Q=J.onBeforeRender,pe=new Ye,me=-1;J.onBeforeRender=function(he,be,Se,...le){let k=performance.now();k-me<94&&pe.equals(Se.matrixWorld)||(pe.copy(Se.matrixWorld),me=k,Q.call(this,he,be,Se,...le))},t.add(J);let se=new na(2307141,11,26);return(he,be,Se)=>{let le=be.position.distanceTo(Yx(0,1,0));a.visible=be.position.y<4.9,o[1].visible=be.position.z<1.25,o[0].visible=be.position.z>-1.25,se.near=le-.1,se.far=le+11;let{x:k,z}=be.position;P[0].visible=z>-5.08,P[2].visible=z<5.08,P[1].visible=k>-7.08,P[3].visible=k<7.08,t.visible=he!==5&&!Se&&be.position.y>.04,i.fog=t.visible?se:null}}var Ia=new I;function zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ia.copy(e),Ia[n]=0,Ia.normalize();let l=.5*a/(a+o),h=1-Ia.angleTo(i)/c;return Math.sign(Ia[t])===1?h*l:o/(a+o)+l+l*(1-h)}var xr=class i extends dn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,b=new I,m=.5/a;for(let u=0,y=0;u<f.length;u+=3,y+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,d[u+0]=l.x,d[u+1]=l.y,d[u+2]=l.z,Math.floor(u/g)){case 0:b.set(1,0,0),p[y+0]=zn(b,l,"z","y",r,n),p[y+1]=1-zn(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),p[y+0]=1-zn(b,l,"z","y",r,n),p[y+1]=1-zn(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),p[y+0]=1-zn(b,l,"x","z",r,e),p[y+1]=zn(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),p[y+0]=1-zn(b,l,"x","z",r,e),p[y+1]=1-zn(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),p[y+0]=1-zn(b,l,"x","y",r,e),p[y+1]=1-zn(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),p[y+0]=zn(b,l,"x","y",r,e),p[y+1]=1-zn(b,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var La=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var y=new Uint8Array(u.length),_=0;_<u.length;++_){var v=u.charCodeAt(_);y[_]=v>96?v-97:v>64?v-39:v+4}for(var A=0,_=0;_<u.length;++_)y[A++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,A)}function c(u,y,_,v,A,E,P){var L=u.exports.sbrk,S=v+3&-4,M=L(S*A),U=L(E.length),N=new Uint8Array(u.exports.memory.buffer);N.set(E,U);var V=y(M,v,A,U,E.length);if(V==0&&P&&P(M,S,A),_.set(N.subarray(M,M+v*A)),L(M-L(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(u){var y={object:new Worker(u),pending:0,requests:{}};return y.object.onmessage=function(_){var v=_.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(u){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(_),A=f.length;A<u;++A)f[A]=p(v);for(var A=u;A<f.length;++A)f[A].object.postMessage({});f.length=u,URL.revokeObjectURL(v)}function b(u,y,_,v,A){for(var E=f[0],P=1;P<f.length;++P)f[P].pending<E.pending&&(E=f[P]);return new Promise(function(L,S){var M=new Uint8Array(_),U=++d;E.pending+=u,E.requests[U]={resolve:L,reject:S},E.object.postMessage({id:U,count:u,size:y,source:M,mode:v,filter:A},[M.buffer])})}function m(u){var y=u.data;if(!y.id)return self.close();self.ready.then(function(_){try{var v=new Uint8Array(y.count*y.size);c(_,_.exports[y.mode],v,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(u){g(u)},decodeVertexBuffer:function(u,y,_,v,A){c(r,r.exports.meshopt_decodeVertexBuffer,u,y,_,v,r.exports[l[A]])},decodeIndexBuffer:function(u,y,_,v){c(r,r.exports.meshopt_decodeIndexBuffer,u,y,_,v)},decodeIndexSequence:function(u,y,_,v){c(r,r.exports.meshopt_decodeIndexSequence,u,y,_,v)},decodeGltfBuffer:function(u,y,_,v,A,E){c(r,r.exports[h[A]],u,y,_,v,r.exports[l[E]])},decodeGltfBufferAsync:function(u,y,_,v,A){return f.length>0?b(u,y,_,h[v],l[A]):a.then(function(){var E=new Uint8Array(u*y);return c(r,r.exports[h[v]],E,u,y,_,r.exports[l[A]]),E})}}})();/*!
MIT License
Copyright (c) 2016-2025 Arseny Kapoulkine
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
SOFTWARE.
*/async function yd(i){new Uint8Array(i)[0]===31&&(i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),await La.ready;let t=new DataView(i).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),s=4+t;function r(o){let c=new Uint8Array(i,s,o);return s+=o,c}let a={};for(let[o,c,l,h,f,d,p,g]of n){let b=new Uint8Array(c*8),m=new Uint16Array(b.buffer),u=new Int8Array(c*3),y=new Float32Array(c*3);La.decodeVertexBuffer(b,c,8,r(d));let _=new Int8Array(b.buffer);for(let E=0,P=0;E<c;E++,P+=3){for(let N=0;N<3;N++)y[P+N]=m[E*4+N]*f[N]+h[N];let L=_[E*8+6],S=_[E*8+7],M=127-Math.abs(L)-Math.abs(S);M<0&&(L+=L>=0?M:-M,S+=S>=0?M:-M);let U=127/Math.sqrt(L*L+S*S+M*M);u[P]=Math.round(L*U),u[P+1]=Math.round(S*U),u[P+2]=Math.round(M*U)}let v=new Mt;if(v.name=o,v.setAttribute("position",new ot(y,3)),v.setAttribute("normal",new ot(u,3,!0)),p){let E=new Uint8Array(c*4),P=new Uint8Array(c*3);La.decodeVertexBuffer(E,c,4,r(p));for(let L=0,S=0;L<c*4;L+=4)P[S++]=E[L],P[S++]=E[L+1],P[S++]=E[L+2];v.setAttribute("color",new ot(P,3,!0))}let A=c>65535?new Uint32Array(l):new Uint16Array(l);La.decodeIndexBuffer(new Uint8Array(A.buffer),l,A.BYTES_PER_ELEMENT,r(g)),v.setIndex(new ot(A,1)),v.computeBoundingBox(),v.computeBoundingSphere(),a[o]=v}if(s!==i.byteLength)throw Error("Incorrect model length");return a}var _s=(...i)=>new I(...i),qh=new Vt({color:1053978,metalness:.23,roughness:.38}),Zx=new Vt({color:10464693,metalness:.8,roughness:.28}),Qx=new Vt({color:1331586,metalness:.28,roughness:.34}),$x=new qt(.039,.039,.018,16).rotateX(Math.PI/2),ev=new qt(.048,.048,.012,24).rotateX(Math.PI/2);function _d(i,e,t){let n=28,s=6,r=(n+1)*s,a=new Mt,o=new ot(new Float32Array(r*3),3),c=new ot(new Float32Array(r*3),3);a.setAttribute("position",o),a.setAttribute("normal",c);let l=[];for(let y=0;y<n;y++)for(let _=0;_<s;_++){let v=y*s+_,A=y*s+(_+1)%s;l.push(v,A,v+s,v+s,A,A+s)}a.setIndex(l);let h=new ct(a,t);h.frustumCulled=!1,i.add(h);let f=new rr,d=_s(),p=_s(),g=_s(),b=_s(),m=_s(),u=_s();return y=>{f.points=y,p.set(0,0,1);for(let _=0;_<=n;_++){f.getPoint(_/n,m),d.subVectors(f.getPoint(Math.min(1,(_+.15)/n),g),f.getPoint(Math.max(0,(_-.15)/n),b)).normalize(),g.crossVectors(d,p).normalize(),p.crossVectors(g,d).normalize();for(let v=0;v<s;v++){let A=v*Math.PI*2/s,E=_*s+v;u.copy(p).multiplyScalar(Math.cos(A)).addScaledVector(g,Math.sin(A)),o.setXYZ(E,m.x+u.x*e,m.y+u.y*e,m.z+u.z*e),c.setXYZ(E,u.x,u.y,u.z)}}o.needsUpdate=c.needsUpdate=!0}}function Md(i,e){let t=[_d(i,.021,qh),_d(i,.0105,Qx)],n=(s,r,a,o,c,l)=>{let h=new ct(r,a);s.add(h),h.position.set(o,c,l)};for(let s of[-1,1])for(let[r,a,o,c]of[[1,.044,.972,.077],[3,.092,1.408,.08]])n(e[r],ev,Zx,a,o,s*c),n(e[r],$x,qh,a,o,s*(c+.01));for(let s of[.215,.51,.76])n(e[3],new qt(.058,.058,.03,16).rotateZ(Math.PI/2),qh,s,1.422,0);return s=>{for(let r=0;r<2;r++){let a=.092+r*.024,o=(c,l,h,f=a)=>_s(l,h,f).applyMatrix4(s[c]);t[r]([o(0,-.096,.699,.063),o(0,-.146,.762,.11),o(0,-.136,.942,.129),o(2,-.055,1.09),o(2,.053,1.235),o(2,.034,1.414),o(2,.093,1.54,.08+r*.04),o(3,.213,1.518),o(3,.349,1.475,.047+r*.026),o(3,.536,1.46,.03+r*.024),o(3,.746,1.441,.032)])}}}function Sd(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,"#ffffff"],[.09,"#eeffff"],[.18,"#75bbffbf"],[.41,"#539fff60"],[1,"#2677ff00"]])t.addColorStop(s,r);return e.fillStyle=t,e.fillRect(0,0,128,128),new ra(new tr({map:new Bn(i),blending:Sa,depthWrite:!1,toneMapped:!1}))}function il(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Mt,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=wd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let b=0;b<a[h].length;++b)p.push(a[h][b][d]);let g=wd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ot(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let b=h.getComponent(d,g);o.setComponent(d+f,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ms=Math.PI,I1=2*Ms,{sin:tv,cos:nv,atan2:L1,acos:F1,sqrt:U1,hypot:N1,abs:O1,max:iv,min:sv,floor:rv}=Math,sl=()=>new Ye;var Xe=(i,e,t,n=0)=>sl().makeRotationY(n).setPosition(i,e,t),av=i=>sl().makeRotationZ(i),Fa=(i,e=i,t=i)=>sl().makeScale(i,e,t),Ua=(i,...e)=>e.reduce((t,n)=>t.multiply(n),i.clone()),Tn=(i,e)=>(i%e+e)%e,li=i=>sv(1,iv(0,i)),lt=i=>li(i)**2*(3-2*li(i)),Kh=(i,e,t)=>i+(e-i)*t;var Ed={concrete:[13289151,.84,.02],wall:[13881548,.83,0],asphalt:[3552824,.94,0],grass:[5797949,1,0],leaf:[6520886,1,0],trunk:[6441527,.98,0],steel:[9475481,.36,.65],charcoal:[1382687,.49,.45],black:[921878,.57,.22],silver:[10264483,.35,.76],roll:[7237747,.32,.74],yellow:[16761891,.4,.25],white:[16185075,.69,.02],blue:[3036292,.53,.32],red:[12002849,.39,.38],teal:[2201210,.58,.09],glass:[10468812,.18,.21,.27],paint:[16777215,.31,.65],machine:[16777215,.33,.3],power:[16777215,.34,.68],orange:[15889952,.3,.25],rubber:[1513755,.82,0],seat:[1777702,.82,0],chrome:[13751253,.22,.88],glow:[16774091,.3,0,1,3],cyan:[5693398,.3,0,1,.35],mesh:[1250329,.7,0,.76]},Td=[[27,13],...Array.from({length:6},(i,e)=>[34+8.6*e,13]),[89,13],[89,4.5],[89,-4],...Array.from({length:6},(i,e)=>[77-8.6*e,-4]),[27,-4]],Ri=Array.from({length:7},(i,e)=>-39+e*13);function Ad(i,e){return[-82+(i%2?7-e:e)*6.5,Ri[i],i%2?Ms:0]}var jh=[[-113,-39,0],[-103,-39,0],[-92,-39,0]];for(let i=0;i<7;i++){for(let e=0;e<8;e++)jh.push(Ad(i,e));if(i<6){let e=i%2?-92:-26.5;jh.push([e,Ri[i],i%2?Ms:0],[e,Ri[i]+6.5,-Ms/2],[e,Ri[i]+13,i%2?0:Ms])}}jh.push([-26.5,39,0]);function Rd(i){i.box=new dn,i.cyl=new qt(.5,.5,1,12),i.ball=new us(1,10,6),i.canopy=new hs(1,1);let e=(n,s)=>{i[n]=il(s.map(([r,a])=>i[r].clone().applyMatrix4(a)))},t=(n,s,r,a,o,c,l=0)=>["box",Ua(Xe(n,s,r),av(l),Fa(a,o,c))];e("wires",[...Array.from({length:28},(n,s)=>t(0,.15+s*.077,0,6.5,.007,.009)),...Array.from({length:40},(n,s)=>t(s*.1625-3.18,1.18,0,.0045,2.12,.0045)),t(0,.1,0,6.5,.07,.052),t(0,2.25,0,6.5,.07,.052)]),e("pickets",[-3.25,-1.625,0,1.625].map(n=>t(n,1.16,0,.076,2.32,.08))),e("rollers6",Array.from({length:25},(n,s)=>["cyl",Ua(Xe((s-12)*.26,.575,0),sl().makeRotationX(Ms/2),Fa(.09,1.95,.09))])),e("truss",[t(0,.39,0,12,.086,.11),t(0,-.39,0,12,.086,.11),...Array.from({length:12},(n,s)=>t(s-5.5,0,0,1.28,.067,.067,(s%2?1:-1)*.67))]),e("skid",[-1,1].flatMap(n=>[t(0,.125,n*1.055,6,.21,.55),t(2.9*n,.108,0,.2,.19,2.45),t(2.82*n,.29,-1.2,.1,.12,.11),t(2.82*n,.29,1.2,.1,.12,.11)])),e("tape",[-1,1].map(n=>t(0,.214,1.338*n,5.98,.035,.022)));for(let[n,s]of Object.entries({stand:[.19,.195,.44,.19],shaft:[.12,.12,.72,.65],shoe:[.22,.24,.083,1.03]})){let[r,a,o,c]=s;e(n,[-1,1].flatMap(l=>[-1,1].map(h=>t(l*1.09,c+.235,h*.71,r,o,a))))}for(let[n,s]of Object.entries(i))s.name=n;return i}function Cd(i){let e=(o,c,l,h,f,d,p,g,b,m=0)=>i(o,c,"box",l,Ua(Xe(h,f,d,m),Fa(p,g,b))),t=(...o)=>e(0,"Hall",...o),n=(...o)=>e(2,"Spray cabins",...o),s=(...o)=>e(3,"Assembly floor",...o);t("grass",30,-.58,0,1200,.6,1200),t("asphalt",43,-.235,0,310,.2,116),t("concrete",0,-.07,0,192,.14,96),t("wall",0,5.54,-48,192,11.1,.32);for(let[o,c,l]of[[-96,-46,4],[-96,7,82],[96,-37,22],[96,15,66]])t("wall",o,5.55,c,.35,11.1,l);for(let o=-4;o<=4;o++){for(let c=0;c<8;c++)i(0,"Roof trusses","truss","charcoal",Xe(o*21,10.62,-42+c*12,Ms/2));for(let c of[-47,-19.5,19.5])(o%2===0||c===-47)&&t("wall",21*o,5.5,c,.6,11,.65)}for(let o of[-46.2,46.2])t("teal",0,.009,o,191,.013,.51);for(let o of[-21,19])t("teal",o,.01,0,.45,.012,92);for(let o=-4;o<=4;o++)t("concrete",o*20,.001,0,.013,.001,96);for(let o=0;o<7;o++){let c=Ri[o],l="Line "+String.fromCharCode(65+o),h=(...f)=>e(1,l,...f);for(let f=-1;f<9;f++){let d=-82+6.5*f;i(1,l,"rollers6","roll",Xe(d,0,c));for(let p of[-1,1])f>=0&&f<8&&(i(1,l,"wires","mesh",Xe(d,0,c+p*4.6)),i(1,l,"pickets","yellow",Xe(d,0,c+p*4.6))),h("black",d,.403,c+p*.95,6.5,.29,.136),h("charcoal",d,.23,c+p*.94,.125,.46,.125)}for(let f of[-1,1])h("yellow",-59.25,.01,c+f*4.61,53,.015,.115),h("charcoal",-59.25,2.17,c+f*4.6,52,.075,.09);for(let f of[-92,-26.5])h("black",f,.28,c,6.9,.52,2.25);o<6&&h("black",o%2?-92:-26.5,.24,c+6.5,2.3,.48,10.8)}for(let o of[39,26,13]){let c=o===26?"wall":"glass";for(let l of[-1,1]){n(c,-1,2.93,o+l*3.7,26,5.82,.09);for(let h=0;h<=9;h++)n("white",-14+h*26/9,2.91,o+l*3.7,.155,5.82,.175);for(let h of[.22,4.72,5.75])n("white",-1,h,o+l*3.7,26,.24,.2);n("black",-1,.45,o+l*.94,26,.28,.17);for(let h=-12;h<=11;h+=4)n("steel",h,1,o+l*2.3,.26,2,.26),n("orange",h,2,o+l*1.84,.18,.18,1.07);for(let h of[-14,12])n("white",h,2.86,o+l*2.71,.14,5.72,2.04)}n(c,-1,5.8,o,26,.13,7.4);for(let l=-14;l<=12;l+=2.6)n("white",l,5.9,o,.13,.13,7.4);for(let l of[-14,12])n("white",l,4.8,o,.18,2,7.4)}for(let o of[15,-17]){let c=o>0?32.5:19.5;n("steel",o,.22,c,2.04,.41,13);for(let l of[-6.5,6.5])n("steel",o+Math.sign(o)*-1.1,.22,c+l,4.18,.41,2.1)}for(let o of[13,-4]){for(let c of[-1,1])s("yellow",57,.012,o+c*1.85,64,.014,.075);for(let c=0;c<6;c++){let l=34+8.6*c;for(let h of[-1,1])s("white",l+3.95*h,.006,o,.08,.009,3.5),s("teal",l+h*1.7,.012,o,1.05,.012,.085)}}for(let o of[34,51.2,70.5,77]){for(let c of[10.36,15.64])s("yellow",o,2.18,c,.22,4.37,.22);s("yellow",o,4.36,13,.25,.26,5.5)}for(let o=0;o<6;o++)for(let c=0;c<2;c++){let l=52.8+o*2.3,h=4.6-c*2.15;i(6,"Powertrain buffer","pallet_steel","machine",Xe(l,0,h)),i(6,"Powertrain buffer","v6_far","power",Xe(l,.14,h)),i(6,"Powertrain buffer","trans","power",Xe(l-.88,.14,h))}for(let[o,c,l,h]of[["lift",43,-28,1.57],["lift",81,-36,0],["rollers",48,-22,0],["changer",68.5,-9,0],["toolcab",55,23.5,0],["diagcart",65,17.8,0],["cart_tier",43,9.7,1.57],["ibc",21,-26,0],["drum",22,-26,0],["amr",37,7,1],["amr",15,2,2],["extinguisher",71,10.8,0]])i(6,o,o,"machine",Xe(c,0,l,h));for(let o of[65,67,69]){for(let c of[-1,1])e(4,"Optical test","white",o,1.7,-22+c*2,.15,3.4,.25);e(4,"Optical test","steel",o,3.45,-22,.22,.22,4.36)}for(let o of[-1,1])e(4,"Test lane","white",62,.006,-22+o*2.45,68,.01,.115);for(let o of[-44,-37,-30,-23,-16,28,36,44]){let c=o<0?-18:26,l=o<0?o<-36?67:12:82;for(let h=c;h<l;h+=3.58)i(6,"Pallet racks","rack_far","machine",Xe(h,0,o))}for(let o=0;o<6;o++){let c=120+o*13;for(let l=0;l<=22;l++)e(5,"Lot "+(o+1),"white",c,-.128,-34.5+l*3,5.82,.01,.091);e(5,"Lot "+(o+1),"white",c+2.9,-.127,-1.5,.09,.012,66);for(let l of[-28,-7,14,32])for(let h of[-1,1])e(5,"Road","white",c-6.5+h*.33,-.123,l,1,.015,.25,h*.72)}let r=311,a=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;for(let o=0;o<335;o++){let c=a()*420-156,l=(o%2?1:-1)*(65+a()*105),h=3+a()*7;i(7,"Grove","cyl","trunk",Ua(Xe(c,h*.31,l),Fa(.33,h*.62,.32)));for(let f=0;f<6;f++)i(7,"Grove","canopy","leaf",Ua(Xe(c+tv(2*f)*1.4,h*(.6+a()*.33),l+nv(2*f)*1.4,a()*5),Fa(h*(.13+.18*a()),h*(.11+.18*a()),h*.26)),[3425564,2570777,5268775,3229217,6452529][rv(a()*5)])}}var Yh=Math.PI,vt=[-1,1],Pd=[11254470,942990,11542568,3488579],Kt=(i,e)=>{let t=new Ot;return t.name=e,i.add(t),t},Ss=(i,e,t,n=!1)=>new Vt({color:i,metalness:e,roughness:t,vertexColors:n}),hi=1580581,An=922392,on=10267316,ws=16759818,rl=5003620,Id=Ss(16777215,.28,.37,!0),ti=Ss(16777215,.76,.28,!0),Jh=new It({vertexColors:!0,toneMapped:!1}),Dd=new It({color:3426397,wireframe:!0,transparent:!0,opacity:.3});function Ld(i){return(e,t,n)=>{let s=new Map;function r(c,l,h,f,d,p){s.has(p)||s.set(p,[]);let g=c.index?c.toNonIndexed():c;g.translate(h,f,d);let b=new Ge(l),m=new Float32Array(g.attributes.position.count*3);for(let u=0;u<m.length;u+=3)b.toArray(m,u);g.setAttribute("color",new ot(m,3)),s.get(p).push(g)}function a(c,l,h,f,d,p,g,b=0,m=0,u=Id){let y=b?new xr(d,p,g,1,Math.min(b,.48*p,.48*g,.48*d)):new dn(d,p,g);m&&y.rotateZ(m),r(y,c,l,h,f,u)}function o(c,l,h,f,d,p,g="y",b=ti,m=12){let u=new qt(d,d,p,m);g==="x"&&u.rotateZ(Yh/2),g==="z"&&u.rotateX(Yh/2),r(u,c,l,h,f,b)}n(a,o);for(let[c,l]of s){let h=i(il(l),c,e,t);c===Jh&&(h.castShadow=!1)}}}var Es=.888,Na=.747,ov=.3475,al=(i,e)=>i<0?e<0?.226:.2253:e<0?.2254:.227;function Fd(i,e){let t=Ld(e),n=Kt(i,"Weld fixture shoes"),s=Kt(i,"Weld fixture risers");return t(i,"\u8F93\u9001\u8F8A\u9053",r=>{for(let a of vt)r(hi,0,.633,a*Na,2.42,.026,.115,.005)}),t(s,"\u8F93\u9001\u8F8A\u9053",r=>{for(let a of vt)for(let o of vt)r(on,a*Es,.5,o*Na,.128,1,.094,0,0,ti)}),t(n,"\u8F93\u9001\u8F8A\u9053",(r,a)=>{for(let o of vt)for(let c of vt){let l=o*Es,h=c*Na;r(ws,l,.176,h,.24,.028,.084,.004),r(An,l,(al(o,c)+.19)/2,h,.198,al(o,c)-.19,.059),a(on,l,.175,h+c*.042,.009,.008,"z")}}),s.position.y=.646,r=>{n.position.y=r,s.scale.y=r+.162-.646}}function cv(i,e,t,n){let s=Kt(i,"Paired AGV rails"),r=Kt(i,"Pillar sleeves"),a=Kt(i,"Telescoping pillars"),o=Kt(i,"Rocker saddles"),c=Kt(t,"Lift pistons"),l="\u8FD0\u8F93\u8F66",h="\u4E3E\u5347\u53F0";n(s,l,(d,p)=>{for(let g of vt){let b=g*1.145;d(hi,0,.121,b,5.79,.188,.394,.032),d(rl,0,.22,b,5.62,.014,.36,.006),d(ws,0,.206,g*1.343,5.7,.025,.008),d(An,0,.092,g*1.343,5.67,.048,.01);for(let m of vt){g>0&&d(An,2.815*m,.113,0,.147,.152,1.97,.016),d(hi,2.805*m,.257,b,.096,.09,.128,.012),d(on,2.805*m,.301,b,.077,.013,.094,.005,0,ti),d(An,2.89*m,.119,b,.044,.117,.34,.016),d(7076596,2.914*m,.137,b,.009,.036,.245,.004,0,Jh);for(let u=0;u<5;u++)d(ws,(2.23+u*.115)*m,.136,g*1.345,.056,.089,.009,0,m*.55);for(let u of[-.105,.105])p(An,2.11*m,.067,b+u,.067,.073,"z",Id),p(on,2.11*m,.067,b+u,.042,.078,"z");d(An,1.63*m,.138,g*1.346,.47,.083,.015,.006);for(let u=0;u<6;u++)d(7964822,(1.495+.051*u)*m,.14,g*1.357,.014,.042,.008,0,.24,ti);for(let u of[-.13,.13])for(let y of[.13,1.39,2.56])p(on,y*m,.231,b+u,.012,.009,"y",ti,6)}d(3489352,0,.138,g*1.35,.63,.073,.014,.006),d(6549975,0,.14,g*1.358,.51,.019,.004,0,0,Jh);for(let m of vt){let u=m*Es;d(rl,u,.238,g*1.076,.4,.028,.382,.011);for(let y of vt)for(let _ of vt)p(on,u+y*.161,.26,g*1.076+_*.15,.016,.019,"y",ti,6)}}}),n(r,l,(d,p)=>{for(let g of vt)for(let b of vt){let m=b*Es,u=g*1.058;d(ws,m,.47,u,.244,.94,.241,.016),d(15507206,m,.91,u,.256,.092,.254,.009),d(An,m,.978,u,.232,.044,.23,.006),d(hi,m,.43,u+g*.121,.104,.22,.006);for(let y of vt)p(on,m+y*.079,.77,u+g*.12,.012,.018,"z",ti,6)}}),n(a,l,d=>{for(let p of vt)for(let g of vt){let b=g*Es,m=p*1.058;d(on,b,.5,m,.147,1,.155,.009,0,ti),d(4674915,b,.485,m+p*.078,.018,.9,.003)}}),n(o,l,(d,p)=>{for(let g of vt)for(let b of vt){let m=b*Es,u=g*1.058;d(hi,m,.084,u,.186,.071,.19,.009),d(An,m,.108,g*.922,.21,.068,.454,.009),d(rl,m,.145,g*Na,.23,.02,.107,.004),d(An,m,(.155+al(b,g))*.5,g*Na,.198,al(b,g)-.155,.059),p(on,m,.103,g*1.151,.025,.013,"z")}}),n(t,h,(d,p)=>{d(hi,0,.058,0,3.05,.116,1.1,.023);for(let g of vt){d(on,0,.124,g*.493,2.86,.023,.045,.006,0,ti);for(let b of vt)p(ws,g*.97,.196,b*.245,.135,.157),p(An,g*.97,.278,b*.245,.122,.019)}}),n(c,h,(d,p)=>{for(let g of vt)for(let b of vt)p(on,b*.97,.5,g*.245,.081,1)}),n(e,h,(d,p)=>{d(ws,0,-.015,0,4.31,.1,1.218,.014);for(let g of vt){d(14188546,0,-.043,g*.609,4.15,.017,.004),d(hi,0,-.086,g*.282,3.1,.042,.156,.006);for(let m of vt)p(on,m*1.985,.037,g*.526,.019,.006);for(let m of[-1.3,1.3])for(let u=0;u<4;u++)d(An,m+u*.083,-.004,g*.609,.04,.061,.006,0,.58);let b=g<0?-.506:.386;d(2831424,1.4,.106,b,.31,.142,.124,.011),d(on,1.4,.1883,b,.29,.0226,.113,.004,0,ti)}d(hi,.752,.11,0,.28,.15,.25,.014),d(on,.752,.193,0,.26,.016,.23,.003,0,ti);for(let g of[-1.46,-1.035])d(An,g,.0476,0,.139,.0252,.28,.004)});let f=[];for(let d of vt)for(let p of vt){let g=Kt(t,"Lift cross-brace");n(g,h,b=>b(p>0?hi:rl,0,0,0,1,.076,.043,.008)),g.position.z=d*(.45+p*.028),f.push({bar:g,flip:p})}return(d,p)=>{let g=Math.min(1,(d+.024)/.4);s.scale.y=g;let b=.252*g,m=d+.05,u=m-b,y=Math.min(.39,u*.68);if(r.position.y=b,r.scale.y=y,a.position.y=b+y-.003,a.scale.y=u-y+.005,o.position.y=d,t.visible){e.position.y=p,c.position.y=.28,c.scale.y=p-.364;let _=.136,v=p-.091;for(let{bar:A,flip:E}of f)A.position.y=(_+v)*.5,A.rotation.z=E*Math.atan2(v-_,2.14),A.scale.x=Math.hypot(v-_,2.14)}}}function lv(i,e){let t=Kt(i,"Retracting transfer rollers");return e(t,"\u8FD0\u8F93\u8F66",(n,s)=>{for(let r=0;r<22;r++){let a=-2.87+r*.203;Math.abs(Math.abs(a)-Es)>.163&&s(on,a,.561,0,.059,1.82,"z")}for(let r of vt){n(hi,-.76,.446,r*.629,4.4,.15,.077),n(ws,-.76,.455,r*.67,4.35,.036,.015);for(let a of[-2.24,.1,1.16])n(An,a,.185,r*.58,.16,.37,.17)}}),t}function ol(i,e,{register:t=null}={}){let n=Kt(i,"Body carrier origin"),s=Kt(i,"AGV 04"),r=Kt(n,"Cabin"),a=Kt(n,"Power pack"),o=Kt(n,"Wheels"),c=Kt(s,"Lift"),l=Kt(c,"Engine pallet"),h=[],f=[],d=[],p=Ss(11254470,.91,.235),g=Ss(1382684,.03,.75),b=Ss(2500651,.08,.62),m=Ss(16777215,.53,.34,!0),u=Ss(8556187,.9,.205),y=null,_=null,v=null,A=!1,E=!1;function P(N,V,W,ee,J=0,de=0,Q=0){let pe=new ct(N,E?Dd:V);return pe.position.set(J,de,Q),pe.castShadow=pe.receiveShadow=!0,pe.userData={label:ee,mat:V},W.add(pe),h.push(pe),t&&t(pe),pe}let L=Ld(P);function S(N){if(!y&&e.body&&(y=P(e.body,p,n,"\u767D\u8F66\u8EAB",0,.13,0)),N>=1&&!_&&(_=cv(s,l,c,L)),N>=2&&!A&&e.v6){A=!0,P(e.dash,b,r,"\u4EEA\u8868\u53F0",.75,.62,0),P(e.steer,g,r,"\u4EEA\u8868\u53F0",.42,.93,-.38).rotation.z=.94;for(let V of vt)f.push(P(e.seat_far,b,r,"\u524D\u6392\u5EA7\u6905",-.05,.3,.38*V));f.push(P(e.rear_far,b,r,"\u540E\u6392\u5EA7\u6905",-.95,.3,0)),P(e.v6,m,a,"\u53D1\u52A8\u673A",1.55,.2,0),P(e.trans,m,a,"\u53D8\u901F\u5668",.72,.2,0),P(e.exhaust,u,a,"\u6392\u6C14\u7BA1",-.75,.06,0);for(let V of[-1.45,1.62])for(let W of vt){let ee=Kt(o,"Wheel hub");ee.position.set(V,ov,W*.78),P(e.tire_far,g,ee,"\u8F6E\u80CE",0,-.347,0);let J=P(e.rim_far,u,ee,"\u8F6E\u8F8B",0,-.2525,.065*W);J.rotation.y=-W*Yh/2,d.push({wh:ee,rim:J,j:W})}}}function M(N){if(N!==E){E=N;for(let V of h)V.material=N?Dd:V.userData.mat}}function U({height:N=.49,paint:V=0,seats:W=0,engine:ee=!1,gap:J=0,wheels:de=!1,spread:Q=0,spin:pe=0,carrier:me=!1,hoist:se=!1,time:he,worldX:be=0,worldZ:Se=-13,heading:le=0,roadY:k=0,inspect:z=!1}={}){let re=Number.isFinite(he),ye=me||se||re;if(S(W>0||ee||de?2:ye?1:0),n.position.y=N,p.color.setHex(Pd[V]??Pd[0]),p.metalness=V===0?.91:.72,r.visible=W>0,a.visible=ee,o.visible=de,a.position.y=ee?-J:0,A&&!z){let ke=1-lt(W/.33);r.children[0].position.y=.62+1.22*ke,r.children[1].position.y=.93+1.22*ke;for(let D=0;D<3;D++){let Be=1-lt((W-.13*(D+1))/.61),Te=f[D];Te.position.y=.3+Be*(D===2?1.64:1.1),Te.position.z=D===2?0:(D===0?-1:1)*(.38+Be*.97)}for(let{wh:D,j:Be}of d)D.position.z=Be*(.78+Q),D.rotation.z=pe}if(s.visible=ye,!ye)return;let _e=N,Ce=N-J;if(c.visible=se,re){let D=(he<9.2?-26.5:he>=34?61:be)-be,Be=-13-Se,Te=Math.cos(le),Ue=Math.sin(le);s.position.set(Te*D-Ue*Be,-k,Ue*D+Te*Be),s.rotation.y=-le,v||(v=lv(s,L)),v.visible=he<9.5,v.scale.y=1-.998*lt((he-9.2)/.3),he<9.2&&(_e=.24+.25*lt((he-9.02)/.18)),he>=34&&(_e=0),se?c.scale.y=1:(c.visible=he>20.96&&he<27.96,Ce=he<22.48?.48:1.53-1.05*lt((he-26.3)/1.15),c.scale.y=Math.min(lt((he-20.96)/.63),lt((27.96-he)/.6)))}if(_(_e,Math.max(.4,Ce)),re&&he>=34){let ke=lt((he-34)/.25);s.scale.y=1-.91*ke}else s.scale.y=1}return e.body&&S(e.v6?2:0),{car:n,skid:s,interior:r,power:a,tires:o,deck:l,lift:c,chairs:f,wheels:d,prepare:S,update:U,style:M}}var{PI:Zh,sin:hv,cos:uv,hypot:cl,atan2:Oa,abs:j1,acos:fv,min:dv,max:Ud,floor:K1}=Math,Bd=(...i)=>new I(...i),pv=(i,e=i,t=i)=>new Ye().makeScale(i,e,t),Nd=i=>new Ye().makeRotationZ(i),Od=(i,...e)=>e.reduce((t,n)=>t.multiply(n),i.clone()),mv=i=>Bd().setFromMatrixPosition(i);var gv=[[[1.22,.81],[1.43,.64],[1.64,.69],[1.21,.53],[1.01,1.02],[1.24,.72],[1.76,.48],[1.51,.74]],[[0,.18],[0,.88],[.12,.74],[-.44,.22],[.05,1.11],[.15,.66],[-.12,.96],[.45,.14],[-.25,.2],[-.04,1.16]],[[-1.19,.91],[-1.45,.66],[-1.48,.87],[-1.3,.53],[-1.54,.83],[-1.06,.79],[-1.72,.66],[-1.32,1.02]]];function vr(i){let e=i.attributes.position,t=i.index.array,n=new Set(t),s=[];for(let r of[-1,1])for(let a of gv)s.push(a.map(([o,c])=>{let l=1/0,h=-1;for(let f of n){let d=e.getX(f)-o,p=e.getY(f)-c,g=e.getZ(f)*r-.92;if(g<-.27||Math.abs(d)>.32)continue;let b=d*d+p*p+g*g*.72;b<l&&(l=b,h=f)}if(h<0)throw Error("missing contact");return Bd().fromBufferAttribute(e,h)}));return s}function yr(i,e,t,n=1.45){let s=mv(i),r=e.clone().sub(s),a=-Oa(r.z,r.x)+Math.asin(t.z*n/Ud(.1,cl(r.x,r.z))),o=Xe(s.x,s.y,s.z,a).multiply(pv(n)),c=e.clone().applyMatrix4(o.clone().invert()),l=.044265,h=.972024,f=.092317,d=1.407842,p=cl(f-l,d-h),g=cl(t.x-f,t.y-d),b=c.x-l,m=c.y-h,u=cl(b,m),y=Oa(m,b)+fv(dv(1,Ud(-1,(u*u+p*p-g*g)/(2*u*p)))),_=y-Oa(d-h,f-l),v=Oa(m-p*hv(y),b-p*uv(y))-Oa(t.y-d,t.x-f)-_,A=Od(o,Xe(l,h,0),Nd(_),Xe(-l,-h,0)),E=Od(A,Xe(f,d,0),Nd(v),Xe(-f,-d,0));return[o,o,A,E]}var bv=Td.map(([i,e],t)=>[i,e,t<7?0:t<9?-Zh/2:Zh]);bv.push([27,-4,Zh]);var xv=(...i)=>new I(...i),Ts=Math.PI,ui={},ll={};async function Qh(i){return ll[i]||(ll[i]=(async()=>{let e=await fetch(i==="weld"?document.querySelector("link[rel=preload]").href:"assets/"+i+".bin?v=52e");if(!e.ok)throw Error(i);Object.assign(ui,await yd(await e.arrayBuffer()))})().catch(e=>{throw delete ll[i],e})),ll[i]}function zd(i){let e=le=>{let k=new Ot;return le.add(k),k},t=e(i),n=e(i),s=[],r=[],a=ol(i,ui,{register:le=>s.push(le)}),{car:o,skid:c,chairs:l,wheels:h,power:f,deck:d,tires:p,interior:g}=a;function b(le,k=.35,z=.38,re=!1){return new Vt({color:le,metalness:k,roughness:z,vertexColors:re})}let m=b(8556187,.9,.205),u=b(2105894,.42,.39),y=b(16343832,.28,.32),_=new ga({color:16758656,vertexColors:!0,roughness:.27,metalness:.26,clearcoat:.72,clearcoatRoughness:.19}),v=new It({color:3426397,wireframe:!0,transparent:!0,opacity:.3});function A(le,k,z,re,ye=0,_e=0,Ce=0){let ke=new ct(le,k);return ke.position.set(ye,_e,Ce),ke.castShadow=ke.receiveShadow=!0,ke.userData={label:re,mat:k},z.add(ke),s.push(ke),ke}function E(le,k,z,re,ye,_e,Ce,ke,D,Be=.018){return A(new xr(Ce,ke,D,2,Math.min(Be,ke*.38,D*.38,Ce*.38)),k,le,z,re,ye,_e)}let P=document.createElement("canvas");P.width=P.height=256;let L=P.getContext("2d"),S=L.createRadialGradient(128,128,0,128,128,128);for(let[le,k]of[[0,.47],[.46,.29],[.77,.086],[1,0]])S.addColorStop(le,"rgba(41,32,25,"+k+")");L.fillStyle=S,L.fillRect(0,0,256,256);let M=new Bn(P);function U(le,k,z,re,ye,_e,Ce=1){let ke=new ct(new Qt(ye,_e),new It({map:M,transparent:!0,depthWrite:!1,opacity:Ce,toneMapped:!1}));return ke.position.set(k,z,re),ke.rotation.x=-Ts/2,le.add(ke),ke}let N=new ct(new Qt(24,24),new ma({opacity:.48}));N.rotation.x=-Ts/2,N.position.y=1e-4,N.receiveShadow=!0,i.add(N);let V=U(i,0,.005,0,7.7,3.6,.69),W,ee,J,de=!1,Q="",pe=!1;function me(){ee=vr(ui.body);let le=ui["cobot.3"].attributes.position;W=xv(-1/0,0,0);for(let k of ui["cobot.3"].index.array)le.getX(k)>W.x&&W.fromBufferAttribute(le,k)}function se(){J=Fd(t,A),me();for(let re of[-1,1]){E(t,u,"\u8F93\u9001\u8F8A\u9053",0,.303,re*.888,5.95,.36,.172,.036),E(t,y,"\u8F93\u9001\u8F8A\u9053",0,.338,re*.98,5.86,.041,.012);for(let ye of[-2.58,-1.28,0,1.28,2.58])E(t,u,"\u8F93\u9001\u8F8A\u9053",ye,.095,re*.888,.24,.19,.24)}let le=new qt(.079,.079,1.83,22);for(let re=-13;re<=13;re++)A(le,m,t,"\u8F93\u9001\u8F8A\u9053",re*.222,.541,0).rotation.x=Ts/2;let k=new qt(.063,.063,.03,18);for(let re=-13;re<=13;re++)for(let ye of[-1,1])A(k,u,t,"\u8F93\u9001\u8F8A\u9053",re*.222,.541,ye*.919).rotation.x=Ts/2;let z=new It({color:16773830,toneMapped:!1});for(let re=0;re<6;re++){let ye=[1.45,0,-1.45][re%3],_e=re<3?-1:1,Ce=e(t),ke=s.length;E(Ce,u,"\u710A\u63A5\u673A\u68B0\u81C2",0,.067,0,.87,.13,.87,.046),E(Ce,u,"\u710A\u63A5\u673A\u68B0\u81C2",0,.185,0,.64,.13,.64,.038),E(Ce,y,"\u710A\u63A5\u673A\u68B0\u81C2",0,.137,0,.633,.018,.633);for(let j of[-1,1])for(let ue of[-1,1])A(new qt(.031,.031,.025,6),m,Ce,"\u710A\u63A5\u673A\u68B0\u81C2",.36*j,.138,.36*ue);U(Ce,0,.004,0,1.74,1.82);let D=Array.from({length:4},(j,ue)=>{let we=A(ui["cobot."+ue],_,t,"\u710A\u63A5\u673A\u68B0\u81C2");return we.matrixAutoUpdate=!1,we}),Be=e(t);Be.add(new ct(new us(.037,10,6),z));let Te=new Mt,Ue=new ot(new Float32Array(96),3);Te.setAttribute("position",Ue);let Pe=new ls(Te,new ki({color:16756290,transparent:!0,opacity:.91,toneMapped:!1}));Pe.frustumCulled=!1,Be.add(Pe);let $e=Md(t,D),Fe=Sd();Be.add(Fe);for(let j=ke;j<s.length;j++)s[j].userData.armIndex=re;r.push({x:ye,side:_e,foot:Ce,links:D,fx:Be,p:Ue,harness:$e,arc:Fe,progress:0})}}function he(le,k,z,re,ye){let _e=le===5,Ce=k%1;if(V.visible=o.visible=!_e,N.visible=!_e&&!re,t.visible=le===0,_e){c.visible=!1;return}let ke=Math.max(z,1-lt((Ce-.05)/.51)+lt((Ce-.87)/.13)),D=[.49+.57*z,.49,.49,1.53,.41][le];a.update({inspect:!0,height:D,paint:ye,seats:le>=2?1:0,engine:le>=3,gap:le===3?1.05*ke:0,wheels:le===4,carrier:le>0,hoist:le===3}),c.rotation.y=o.rotation.y=le===1?.145*Math.sin(Ce*Ts*2):0,V.rotation.z=-o.rotation.y,le===0&&J(D),le===0&&r.forEach(({x:Be,side:Te,foot:Ue,links:Pe,fx:$e,p:Fe,harness:j,arc:ue},we)=>{let T=ee[we],x=Ce*T.length+.38*we+1,B=x%1,Y=Math.floor(x)%T.length;r[we].progress=B,r[we].spot=Y+1,r[we].total=T.length;let ae=T[Y].clone().lerp(T[(Y+1)%T.length],lt((B-.52)/.48));ae.z+=Te*(.12*Math.sin(Ts*lt((B-.52)/.48))+.8*z),ae.y+=.62+.1*z;let ne=Te*(2+z*.98);Ue.position.set(Be,0,ne);let De=yr(Xe(Be,-.6,ne),ae,W);if(Pe.forEach((oe,ge)=>{oe.matrix.copy(De[ge]),oe.matrixWorldNeedsUpdate=!0}),j(De),ue.scale.setScalar(.46+.23*Math.sin(75*B+we)),$e.position.copy(ae),$e.visible=!re&&z<.01&&B<.52,$e.visible)for(let oe=0;oe<16;oe++){let ge=oe*17.58+we*32.3,Ee=Tn(B*7+ge*.817,1);for(let fe=0;fe<2;fe++){let xe=Math.max(0,Ee-fe*.112)*.48;Fe.setXYZ(2*oe+fe,xe*Math.cos(ge),xe*(1.2*Math.sin(ge*1.8)+.4)-1.6*xe*xe,Te*xe*(.6+.42*Math.cos(ge*3)))}}Fe.needsUpdate=!0}),l.length&&(g.position.y=le===2?.08*z:0,l.forEach((Be,Te)=>{let Ue=le===2?Math.max(z,1-lt((Ce-.12*Te)/.42)+lt((Ce-.86)/.14)):0;Be.position.y=.3+Ue*(Te===2?1.68:1.21),Be.position.z=Te===2?0:(Te===0?-1:1)*(.38+Ue*.84)}),h.forEach(({wh:Be,j:Te,rim:Ue})=>{Be.position.z=Te*(.78+ke*.78),Be.rotation.z=-Ts*4*Ce,Ue.position.z=(.065+z*.49)*Te}))}function be(le="",k=-1){Q=le;let z=le==="\u524D\u8231"||le==="\u8F66\u8EAB\u7ACB\u67F1"?"\u767D\u8F66\u8EAB":le;for(let re of s){let ye=re.userData;le&&ye.label===z&&(k<0||ye.armIndex===k)?(ye.hot||(ye.hot=ye.mat.clone(),ye.hot.emissive&&(ye.hot.emissive.setHex(16404234),ye.hot.emissiveIntensity=.83),ye.hot.color.lerp(new Ge(16741665),.62)),re.material=ye.hot):re.material=pe?v:ye.mat}}function Se(le){let k=le.intersectObjects(s.filter(ye=>{if(!ye.userData.label)return!1;for(let _e=ye;_e;_e=_e.parent)if(!_e.visible)return!1;return!0}),!1)[0];if(!k)return null;let{label:z,armIndex:re=-1}=k.object.userData;return{label:z,armIndex:re}}return{async load(le){return await Qh("weld"),W||se(),le>=2&&await Qh("assembly"),a.prepare(le),le===5&&(await Qh("plant"),ui.rollers6||Rd(ui)),ui},high:()=>de,highlight:be,selected:()=>Q,update:he,car:o,arms:r,chairs:l,power:f,tires:p,deck:d,factory:n,wheels:h,skid:c,geo:ui,style(le){pe=le,be(Q)},identify:Se,pick(le){return Se(le)?.label??null}}}function kd(i,e){let{PI:t,cos:n,sin:s,abs:r,floor:a,min:o,max:c}=Math,l=t/2,h=(...R)=>new I(...R),f=(R,F,O,X)=>R.scale(h(F,O,X)),d=(R,F,O,X,C,K,Z=0)=>f(Xe(R,F,O,Z),X,C,K),p=325199,g=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,b=16381421,m=1807499,u=16760587,y=16742166,_=2435378,v=5990517,A=[14541027,1466269,11147041,3422277,14207412,672887,7808297],E=R=>String(R).padStart(2,"0"),P=new Map,L=[],S=[],M=new Map,U=[];function N(R,F,O,X,C){let K={id:R,p:h(F,O,X),title:R,task:C,progress:0};return M.set(R,K),K}let V=(R={})=>new It({toneMapped:!1,...R}),W=(R,F=0,O={})=>new Vt({roughness:R,metalness:F,...O}),ee={paint:W(.26,.59),shell:W(.31,.71),iron:W(.45,.47),matte:W(.74,.08),ground:W(.94),flr:W(.77,.02,{emissive:2367774}),arm:W(.3,.27,{vertexColors:!0,emissive:5379328}),asset:W(.51,.2,{vertexColors:!0}),glass:W(.24,.33,{transparent:!0,opacity:.33,depthWrite:!1}),led:V(),foliage:W(.94,.01),wire:V({color:3561843,wireframe:!0,transparent:!0,opacity:.49})},J=new Uint8Array(1024*4);for(let R=0;R<1024;R++){let F=(R%32-15.5)/16,O=(a(R/32)-15.5)/16;J.set([255,255,255,Math.round(144*lt(1-Math.pow(F*F+O*O,.81)))],4*R)}let de=new zi(J,32,32);de.needsUpdate=!0,de.magFilter=Zt,de.minFilter=Zt,ee.shade=V({map:de,transparent:!0,depthWrite:!1});let Q={shadow:new Qt(1,1).rotateX(-l),crown:new hs(1,0),pine:new la(1,1.8,7),glow:new da(.13,0)},pe=(R,F,O,X=!1)=>{let C=R+"/"+F+"/"+O+(X?"/moving":"");return P.has(C)||P.set(C,{sector:R,key:F,m:O,dynamic:X,stamps:[],ids:[]}),P.get(C)};function me(R,F,O,X,C,K="",Z=!1){let ce=pe(R,F,O,Z);ce.ids.push(K);let ie=ce.stamps.push([X,C])-1;return Z?[ce,ie]:null}let se=(R,F,O,X,C,K,Z,ce,ie=0,q="matte")=>me(R,"box",q,d(O,X,C,K,Z,ce,ie),F),he=(R,F,O,X,C,K,Z=0,ce=2367782)=>me(R,"shadow","shade",d(F,O,X,C,1,K,Z),ce),be=(R,F,O,X,C)=>me(R,F,O,new Ye,X,C,!0),Se=([R,F],O)=>R.o.setMatrixAt(F,O);function le(){let R=new Ge;for(let F of P.values()){let O=Q[F.key]||e[F.key];if(!O)throw Error("Unknown plant geometry "+F.key);let X=F.o=new ri(O,ee[F.m],F.stamps.length);if(X.name="Plant | "+F.sector+" / "+F.key,F.stamps.forEach(([C,K],Z)=>{X.setMatrixAt(Z,C),X.setColorAt(Z,R.set(K))}),F.ids.some(Boolean)&&(S.push(X),X.userData.ids=F.ids),F.dynamic){L.push(F),X.instanceMatrix.setUsage(Ca);let C=F.sector==="line";X.boundingSphere=new Nn(C?h(-59,1,0):h(58,1,4),C?58:40)}F.m==="flr"&&(X.receiveShadow=!0),F.m==="shade"&&(X.renderOrder=1),F.stamps=null,i.add(X),U.push(F)}}se("grounds",8561758,44,-.51,0,1500,.46,1500,0,"ground");for(let R=-10;R<=10;R++)se("grounds",R%2?8628574:8430684,44,-.31,14*R,545,.07,14,0,"ground");se("grounds",4277063,43,-.235,0,310,.2,116,0,"ground"),se("floor",b,0,-.07,0,192,.14,96,0,"flr"),me("floor","box","ground",f(Xe(97.499,-.102,-22).multiply(new Ye().makeRotationZ(-Math.atan(.135/3))),3.008,.069,8),12567231);for(let R of[-1,1]){se("grounds",11184288,43,-.15,58*R,310,.33,.37),se("grounds",14473677,43,-.12,56.52*R,310,.09,2.7),se("grounds",b,43,-.12,R*54.94,307,.015,.09);for(let F=-106;F<191;F+=7)se("grounds",13816007,F,-.123,51.6*R,3,.012,.123);se("floor",m,0,.008,R*46.2,191,.014,.51)}for(let R of[-21,19])se("floor",m,R,.008,20,.45,.012,52);for(let R=-15;R<=15;R++)se("floor",13289664,R*6,.001,0,.024,.002,96);for(let R=-7;R<=7;R++)se("floor",13882057,0,.001,R*6,192,.002,.024);for(let R of[-111.8,197.8])se("grounds",12236716,R,-.16,0,.37,.35,116);for(let R=0;R<6;R++){let F=120+R*13;for(let O=0;O<=22;O++)se("yard",16184813,F,-.122,-34.5+O*3,5.82,.014,.093);se("yard",b,F+2.9,-.121,-1.5,.09,.014,66);for(let O of[-29,-11,7,25])for(let X of[-1,1])se("yard",14277077,F-6.46+X*.31,-.123,O,.96,.014,.21,X*.75)}se("yard",3235675,133,-.115,-30,5.74,.009,2.87);for(let R of[-1,1])se("yard",7469019,133,-.106,-30+R*1.49,5.86,.011,.106,0,"led"),se("yard",7469019,133+R*2.88,-.106,-30,.115,.012,3.05,0,"led");for(let R=0;R<18;R++)se("yard",14934745,103+R*5,-.118,-44,2.2,.012,.117);for(let R of[-46,41])for(let F of[110,149,188])if(!(F<130&&R<0)){se("yard",15261386,F,-.015,R,1.78,.22,1.78),se("yard",v,F,3.99,R,.14,8,.14),se("yard",v,F,7.97,R,2.34,.145,.34);for(let O of[-1,1])se("yard",b,F+O*.93,7.865,R,.63,.08,.31,0,"led");he("yard",F,-.113,R,3.7,3.6)}let k=[4746549,6390852,7901758,4353854,7642966,6587210,3564096];function z(R,F,O,X){let C=g()<.22,K=k[a(g()*k.length)],Z=g()*t,ce=O*(.21+g()*.085);if(he(X,R+.19*O,-.264,F+.19*O,ce*4.2,ce*2.8,-.8,1518875),he(X,R,-.263,F,ce*2.8,ce*2,0,1651997),me(X,"cyl","ground",d(R,O*.3-.25,F,O*.052,O*.65,O*.05),5851961),C)for(let ie=0;ie<3;ie++){let q=ce*(1.14-.23*ie);me(X,"pine","foliage",d(R,O*(.49+.145*ie)-.26,F,q,O*(.33-.036*ie),q,Z+.4*ie),[2708793,3829836,4948054][ie])}else for(let ie=0;ie<7;ie++){let q=Z+2.4*ie,Me=ie<6?ce*(.42+g()*.21):.05,Le=ce*(.59+.22*g()),je=O*(ie<6?.53+ie*.041:.84),ze=new Ge(K).multiplyScalar(.68+.083*ie+.11*g()),gt=Xe(R+n(q)*Me,je-.2,F+s(q)*Me,q);gt.multiply(new Ye().makeRotationZ(.09+g()*.52)),me(X,"crown","foliage",f(gt,Le,Le*(1.1+.45*g()),Le*1.1),ze)}}for(let R of[-1,1]){for(let F=-132;F<=219;F+=6+g()*5){let O=R>0?"southGrove":"northGrove";z(F,R*(62+g()*7),4.2+g()*4.7,O);for(let X=0;X<2;X++)z(F+g()*8,R*(73+g()*46),5+g()*7,O)}for(let F=-63;F<=63;F+=4+g()*4){let O=R>0?205:-118;z(O+R*g()*4,F,5.5+g()*4.6,"avenue"),z(O+R*(8+g()*13),F+g()*6,5+g()*5,"avenue")}}se("north",15329247,0,5.5,-48,192,11,.43),se("west",15395040,-96,5.5,0,.43,11,96);for(let R=-92;R<=92;R+=8){se("north",10006973,R,7.5,-47.72,7.7,3.53,.14),se("north",5860467,R,7.5,-47.57,7.72,.115,.14);for(let F of[-1.94,0,1.94])se("north",11648963,R+F,7.5,-47.62,.11,3.54,.12);se("north",9805728,R-4,5.55,-47.49,.35,11,.42),se("north",y,R-4,.64,-47.48,.42,1.28,.5)}for(let R of[1.1,5.73,9.27,10.97])se("north",R>10?_:11909557,0,R,-47.65,192,.17,.26);for(let R=-45;R<=45;R+=6)se("west",9611440,-95.7,7.46,R,.14,3.4,5.72),se("west",12305089,-95.6,7.46,R,.11,.12,5.75),se("west",11055023,-95.6,5.52,R+2.93,.29,11.04,.28);for(let[R,F]of[[-37,22],[15,66]]){se("east",14935004,96,5.47,R,.42,10.94,F),se("east",v,96,.71,R,.49,1.42,F),se("east",m,96,1.54,R,.49,.21,F);for(let O=0;O<F-4;O+=5.5)se("east",10268083,96,7,R-F/2+O+2.76,.48,3.44,5.18)}for(let R of[-1,1]){let F=-22+R*4;se("east",v,96,4.85,F,1,9.7,.5);for(let O=0;O<6;O++)se("east",O%2?_:u,96,.255+.51*O,F,1.04,.5,.54)}se("east",b,96,8.13,-22,.51,5.68,8),se("east",v,96,5.22,-22,1.03,.33,8.36),se("east",6549438,96,5.01,-22,.99,.082,7.44,0,"led");for(let R=-4;R<=4;R++){for(let F=0;F<8;F++)me("beams","truss","iron",Xe(R*21,10.62,-42+F*12,l),5595242);R%2===0&&se("beams",11647414,R*21,5.3,19.7,.38,10.6,.48);for(let F of[-36,-24,-12,0,12,24,36])se("beams",b,R*21,10.21,F,.24,.09,3.8,0,"led")}Cd((R,F,O,X,C)=>{if(!R||R===7||R===5||F==="Line C")return;let K=C.elements[12],Z=C.elements[14];if(R===6&&Z>=-18&&Z<=-8||F==="Powertrain buffer"&&O==="trans"||O==="rack_far"&&Math.round((K-(Z<0?-18:26))/3.58)%4!==0||R===1&&O==="wires"||R===1&&O==="box"&&[.24,.28].includes(C.elements[13])||R===3&&C.elements[13]>2)return;let ce={teal:m,white:b,yellow:u,wall:14869470,glass:10403265,blue:5269370,roll:10397878}[X]??Ed[X][0],ie=R===1?"westLine":R===2?"booth":R===3?"assembly":R===4?"test":"supply",q=X==="glass"?"glass":e[O].attributes.color?"asset":["steel","roll"].includes(X)?"iron":"matte";me(ie,O,q,C,ce)});for(let R of[-44,-37,-30,-23,28,36,44]){let F=R<0?-18:26,O=R<0?R<-36?67:12:82;he("supply",(O+F)/2,.009,R,O-F+6,3.42);for(let X=F;X<O;X+=3.58){se("supply",2449552,X-1.7,1.5,R-.44,.085,3,.085),se("supply",2449552,X-1.7,1.5,R+.48,.085,3,.085);for(let C=0;C<3;C++)se("supply",15561518,X,.29+1.11*C,R+.535,3.53,.116,.062),g()>.25&&se("supply",[7110541,11903888,6582649][C],X,.62+C*1.11,R,2.99,.54,.87)}}for(let R of[-4,13]){he("assembly",58,.012,R,72,3.36,0,9473928);for(let F of[34,51.2,68.4,77]){for(let O of[-1,1]){let X=R+O*2.75;se("gantry",u,F,2.16,X,.32,4.32,.32),se("gantry",_,F,.21,X,.48,.42,.52),se("gantry",_,F,4.35,X,.4,.24,.43)}se("gantry",u,F,4.35,R,.36,.38,5.58),se("gantry",_,F,4.08,R,.66,.36,.91),se("gantry",6813401,F,3.84,R,.69,.11,.65,0,"led")}for(let F=29;F<87;F+=2.78)se("assembly",3913895,F,.019,R,1.47,.014,.14)}for(let R of[13,26,39]){he("booth",0,.012,R,32,8.91);for(let F=0;F<4;F++){let O=-10.8+6.5*F;me("booth","body_xfar","paint",Xe(O,.563,R),A[(F+R)%A.length]),se("booth",_,O,.52,R,5,.15,1.8)}}for(let R of[-26,22])for(let F of[12,25,38])for(let O=0;O<6;O++)se("booth",b,R,.009,F-1.6+.56*O,4.5,.015,.32);let re=new Ye().makeRotationX(l),ye=.347;for(let R=0;R<6;R++)for(let F=0;F<22;F++){if(R===1&&[1,2,3,4,5].includes(F))continue;let O=120+R*13,X=-33+F*3,K="SD5-"+(23001+R*22+F),Z="yard"+a(R/2),ce=N(K,O,1.58,X,"\u5DF2\u5165\u5E93 \xB7 "+String.fromCharCode(65+R)+E(F+1));ce.progress=1;let ie=R===1&&F===0?15330798:A[(R*3+F*2+a(g()*3))%A.length];if(me(Z,"body_xfar","paint",Xe(O,-.005,X),ie,K),he(Z,O,-.126,X,6.88,3.38),se(Z,_,O,.115,X,4.27,.148,1.52),R<2&&F<8){let q=(Me,Le,je,ze,gt,At,cn=0)=>{let Pt=Xe(O+Me,Le,X+je).multiply(new Ye().makeRotationZ(cn));me(Z,"box","matte",f(Pt,ze,gt,At),3420981,K)};q(.75,.582,0,.46,.254,1.48,-.15);for(let Me of[-1,1])q(-.147,.55,Me*.38,.15,.645,.48,.21),q(-.212,.924,Me*.38,.165,.173,.236,.21),q(.049,.275,Me*.38,.51,.18,.49,-.104);q(-1,.521,0,.207,.49,1.317,.21)}for(let q of[-1.45,1.62])for(let Me of[-1,1]){let Le=Xe(O+q,ye-.135,X+Me*.78).multiply(re);me(Z,"cyl","matte",f(Le.clone(),.694,.252,.694),1184790,K),me(Z,"cyl","iron",f(Le,.472,.261,.472),11581115,K)}}let _e=vr(e.body),Ce=h(-1,0,0),ke=e["arm_xfar.3"],D=ke.attributes.position;for(let R of ke.index.array)D.getX(R)>Ce.x&&Ce.fromBufferAttribute(D,R);let Be=120,Te=.62,Ue=_e.map((R,F)=>{let O=F<3?-1:1,X=[1.45,0,-1.45][F%3],C=Xe(X,-.6,2*O);return Array.from({length:Be},(K,Z)=>{let ce=Z/Be,ie=o(1,ce/Te),q=c(lt((ce-Te+.12)/.12),1-lt(ce/.09)),Me=ie*4+F*.287,Le=a(Me),je=Me-Le,ze=R[Le%R.length].clone().lerp(R[(Le+1)%R.length],lt((je-.49)/.51));ze.y+=.718+q*.94,ze.z+=O*(q*.88+.1*s(t*lt((je-.49)/.51)));let gt=yr(C,ze,Ce),At=Ce.clone().applyMatrix4(gt[3]);return{joints:gt,end:At,hot:!q&&je<.49&&Z%5!==0}})}),Pe=[],$e=-87.4,Fe=-30,j=6.5;for(let R of[0,3,5])for(let F of[-1,1]){let O=Ri[R]+j,X=F>0?Fe:$e;for(let C=0;C<20;C++){let K=t*(C+.5)/20,Z=F*s(K),ce=-F*n(K);se("westLine",_,X+j*Z,.367,O+j*ce,1.24,.445,2.01,K),se("westLine",8423829,X+j*Z,.601,O+j*ce,1.21,.038,1.85,K,"iron"),se("westLine",u,X+(j+1)*Z,.433,O+(j+1)*ce,1.19,.07,.08,K),C%4===1&&se("westLine",_,X+j*Z,.097,O+j*ce,.47,.194,1.81,K)}}for(let R of[0,1,3,4,5,6]){let F=Ri[R],O=String.fromCharCode(65+R),X=[],C=[],K=[0,3,5].includes(R)?1:-1;he("westLine",-59.25,.011,F,76,4.17);for(let Z=0;Z<12;Z++){let ce="SD5-"+(21001+R*20+Z),ie=N(ce,0,2.42,F,"\u7B49\u5F85\u710A\u63A5");C.push({body:ie,skin:be("line","body_xfar","shell",14279142,ce),base:be("line","box","iron",_,ce)})}for(let Z=0;Z<8;Z++){let ce=-82+6.5*Z,ie=O+(Z+1);for(let q=0;q<6;q++){let Me=q<3?-1:1,Le=ce+[1.45,0,-1.45][q%3],je=F+Me*2,ze=ie+"-"+(q+1),gt=N(ze,Le,1.88,je,ie+" \u5355\u5143");me("westLine","box","iron",d(Le,.075,je,.912,.15,.912),1316376,ze),me("westLine","box","iron",d(Le,.186,je,.63,.132,.63),y,ze),he("westLine",Le,.009,je,2.23,2.23);let At=Array.from({length:4},(Pt,zt)=>be("line","arm_xfar."+zt,"arm",16767638,ze)),cn=be("line","glow","led",q%2?16765812:16776947,"");X.push({i:Z,j:q,x:ce,parts:At,status:gt,flash:cn})}}if(Pe.push({line:R,z:F,station:O,direction:K,robots:X,bodies:C}),K<0){let Z=Pe.at(-2).bodies.concat(C);Pe.at(-2).pair=Pe.at(-1).pair=Z}}let ue=[];for(let R=0;R<16;R++){let F=R+(R>=3?2:1),O="AGV "+E(F),X="SD5-"+(22e3+F),C=[],K=(Z,ce,ie,q,Me=0,Le=0,je=O)=>{C.push({ref:be("agvs",Z,ce,ie,je),local:q,lift:Me,stretch:Le})};K("shadow","shade",2434610,d(0,.021,0,8.4,1,4.4),0,0,""),K("skid","iron",_,Xe(0,0,0)),K("tape","matte",u,Xe(0,0,0));for(let Z of[-1,1]){K("box","matte",u,d(0,.246,1.05*Z,5.94,.047,.48)),K("box","led",3794368,d(3.016,.142,.93*Z,.032,.11,.43)),K("box","iron",v,d(0,.162,.701*Z,5.18,.09,.256));for(let ce of[-1.02,.82])K("box","matte",u,d(ce,.3,.737*Z,.25,.32,.234)),K("box","iron",15199215,d(ce,.461,.737*Z,.152,.227,.152),.5,1),K("box","matte",_,d(ce,.614,.737*Z,.365,.12,.261),1)}K("box","matte",y,d(0,.246,0,4.18,.088,1.15)),K("body_xfar","paint",A[(3*R+1)%A.length],Xe(0,.565,0),1,0,X),ue.push({parts:C,agv:N(O,0,0,0,""),car:N(X,0,0,0,"")})}let we=8.5,T=42,x=t*we,B=2*(T+x);function Y(R){let F=Tn(R,1)*B;if(F<T)return Xe(37+F,0,13);if(F-=T,F<x){let X=F/we;return Xe(79+we*s(X),0,4.5+we*n(X),X)}if(F-=x,F<T)return Xe(79-F,0,-4,t);let O=(F-T)/we;return Xe(37-we*s(O),0,4.5-we*n(O),t+O)}let ae=new Ye;function ne(R,F,O){let X=R/4.1,C=a(X),K=X-C,Z=C+lt((K-.36)/.64);ue.forEach(({parts:ce,agv:ie,car:q},Me)=>{let Le=Tn((Z+Me)/16,1),je=Y(Le),ze=je.elements[12],gt=je.elements[14],At=O&&F.y<3.05&&Math.abs(ze-F.x)<5&&Math.abs(gt-F.z)<3.7,Pt=ze>49&&ze<58&&gt>10?.91*lt(K/.13)*(1-lt((K-.22)/.13)):0;for(let ln=0;ln<ce.length;ln++){let{local:Hn,lift:bn,stretch:Wn,ref:Xn}=ce[ln];ae.multiplyMatrices(je,Hn),Pt&&(ae.elements[13]+=Pt*bn,ae.elements[5]+=Pt*Wn),At&&(ae.elements[13]-=9),Se(Xn,ae)}ie.p.set(2.55,.55,1.06).applyMatrix4(je),q.p.set(ze,2.22+Pt,gt);let zt=Pt?"\u4E3E\u5347 "+Math.round(Pt*1e3)+" mm":K>.36?"\u8FD0\u9001\u8F66\u8EAB":"\u5DE5\u4F4D\u5BF9\u63A5";ie.task=zt+" \xB7 "+q.title,ie.progress=K,q.task=ie.title+" \xB7 "+zt,q.progress=Le})}function De({line:R,z:F,direction:O,robots:X,bodies:C,pair:K},Z){let ce=O>0?R:R-1,ie=Z/4.4+ce*.187,q=a(ie),Me=ie-q,Le=lt((Me-Te)/(1-Te));for(let ze=0;ze<C.length;ze++){let{skin:gt,base:At,body:cn}=C[ze],Pt=Tn(ze+(O<0?12:0)+q,24),zt=Pt%12,ln=Pt<12,Hn=ln?1:-1,bn=ln?ce:ce+1,Wn=String.fromCharCode(65+bn),Xn=ln?zt:9-zt,Pi=Xn+Hn*Le,Pn=zt>=9?t*(zt-9+Le)/3:0,Rr=zt>=9?(ln?Fe:$e)+Hn*j*s(Pn):Pi<1?$e+(-82-$e)*Pi:-82+(Pi-1)*6.5,Cr=Ri[bn]+Hn*j*(1-n(Pn)),vl=(ln?0:t)+Pn;ae.makeRotationY(vl).setPosition(Rr,.718,Cr),Se(gt,ae),ae.scale(h(4.47,.128,1.78)).setPosition(Rr,.681,Cr),Se(At,ae),cn.p.set(Rr,2.42,Cr),cn.task=Me>=Te?Wn+" \u7EBF \xB7 \u5DE5\u4F4D\u8F6C\u8FD0":zt===0||zt>=9?Wn+" \u7EBF \xB7 \u63A5\u9A73":Wn+Xn+" \xB7 \u8F66\u8EAB\u70B9\u710A",cn.progress=Me>=Te?Le:Me/Te}let je=o(Be-1,a(Me*Be));for(let ze=0;ze<X.length;ze++){let{i:gt,j:At,x:cn,parts:Pt,status:zt,flash:ln}=X[ze],{joints:Hn,end:bn,hot:Wn}=Ue[O===1?At:5-At][je];for(let Pn=0;Pn<4;Pn++)O===1?ae.copy(Hn[Pn]):ae.makeRotationY(t).multiply(Hn[Pn]),ae.elements[12]+=cn,ae.elements[14]+=F,Se(Pt[Pn],ae);Se(ln,ae.makeTranslation(cn+O*bn.x,Wn?bn.y:-5,F+O*bn.z));let Xn=K[Tn((O===1?gt+1:20-gt)-q,24)].body,Pi=Me>=Te?"\u8BA9\u884C":Wn?"\u70B9\u710A":"\u79FB\u67AA";zt.task=Pi+" \xB7 "+Xn.title,zt.progress=Me>=Te?Le:Me/Te}}le();let oe=null,ge=!1;function Ee(R,F,O){for(let X of U){let C=!0;X.sector==="beams"&&(C=!O&&F.y>32),X.sector==="gantry"&&(C=!(O&&F.z<0&&F.x>14)),X.sector==="north"&&(C=F.z>-48),X.sector==="west"&&(C=F.x>-96),X.sector==="east"&&(C=O?F.x<87||F.x>103:F.x<96),X.m==="shade"&&ge&&(C=!1),X.o.visible=C}if(R!==oe){oe=R;for(let X of Pe)De(X,R);ne(R,F,O);for(let X of L)X.o.instanceMatrix.needsUpdate=!0}}function fe(R){let F=R.intersectObjects(S,!1);for(let O=0;O<F.length;O++){let X=F[O],C=X.object.userData.ids[X.instanceId];if(C&&X.object.visible)return C}return null}function xe(R){ge=R;for(let{m:F,o:O,sector:X}of U){let C=X==="grounds"||X==="floor"||F==="shade";O.material=R&&!C?ee.wire:ee[F],F==="shade"&&(O.visible=!R)}}return Ee(0,h(49,180,190),!1),{update:Ee,pick:fe,focus:R=>M.get(R)||null,style:xe}}var yt="SD5-20287",kn="AGV 04",_r=52,it=-13,za=(i,e,t)=>lt((i-e)/(t-e)),ka=new fa,ul=new I(61,0,it);function Va(i,e){let t=new I(i,0,e);ka.add(new ar(ul,t)),ul=t}function Mr(i,e,t,n){let s=new I(t,0,n);ka.add(new or(ul,new I(i,0,e),s)),ul=s}Va(71,it);Mr(75,-13,79,-17.5);Mr(83,-22,87,-22);Va(100,-22);Mr(106,-22,106,-28);Va(106,-34);Mr(106,-39,111,-39);Va(122,-39);Mr(126.5,-39,126.5,-34.5);Mr(126.5,-30,131,-30);Va(133,-30);var Ba=ka.getLength(),Vd=[[0,0,"\u8F66\u8EAB\u710A\u88C5","C6 \u5355\u5143 \xB7 \u8F66\u8EAB\u70B9\u710A"],[3.3,0,"\u8F66\u8EAB\u710A\u88C5","\u8F8A\u9053\u79FB\u9001\u81F3 C7"],[4.6,0,"\u8F66\u8EAB\u710A\u88C5","C7 \u5355\u5143 \xB7 \u8865\u710A"],[6.4,1,"\u767D\u8F66\u8EAB\u8F6C\u8FD0","\u767D\u8F66\u8EAB\u9A76\u79BB\u710A\u88C5\u7EBF"],[9.2,1,"\u8F66\u8EAB\u6D82\u88C5","AGV 04 \u63A5\u9A73"],[11.7,1,"\u8F66\u8EAB\u6D82\u88C5","\u6D82\u88C5\u8231 \xB7 \u8D64\u7EA2\u9762\u6F06"],[13.5,2,"\u5EA7\u8231\u88C5\u914D","\u8F6C\u8FD0\u81F3\u5EA7\u8231\u5DE5\u4F4D"],[15.5,2,"\u5EA7\u8231\u88C5\u914D","\u4EEA\u8868\u53F0\u4E0E\u5EA7\u6905\u88C5\u914D"],[18.5,3,"\u52A8\u529B\u5408\u88C5","\u8F6C\u8FD0\u81F3\u5408\u88C5\u5DE5\u4F4D"],[21,3,"\u52A8\u529B\u5408\u88C5","\u56DB\u67F1\u4E3E\u5347\u8F66\u8EAB"],[22.5,3,"\u52A8\u529B\u5408\u88C5","\u52A8\u529B\u603B\u6210\u4E3E\u5347"],[26.3,3,"\u52A8\u529B\u5408\u88C5","\u88C5\u914D\u9501\u5B9A \xB7 \u56DE\u843D"],[28,4,"\u8F66\u8F6E\u5B89\u88C5","\u8F6C\u8FD0\u81F3\u8F66\u8F6E\u5DE5\u4F4D"],[30.5,4,"\u8F66\u8F6E\u5B89\u88C5","\u8F66\u8F6E\u5B9A\u4F4D\u4E0E\u7D27\u56FA"],[32.5,4,"\u8F66\u8F6E\u5B89\u88C5","\u8F66\u8F6E\u843D\u5730 \xB7 \u89E3\u9664\u6258\u67B6"],[34,5,"\u6574\u8F66\u68C0\u6D4B","\u9A76\u5165\u68C0\u6D4B\u7EBF"],[37,5,"\u51FA\u5382\u68C0\u6D4B","\u5149\u5B66\u68C0\u6D4B\u901A\u8FC7 \xB7 \u524D\u5F80\u4E1C\u95E8"],[39.3,5,"\u9A76\u5411\u505C\u8F66\u573A","\u5DF2\u51FA\u5382 \xB7 \u9A76\u5411 B \u6392"],[46,5,"\u9A76\u5411\u505C\u8F66\u573A","\u8F6C\u5165 B \u6392 02 \u53F7\u4F4D"],[49.5,5,"\u8F66\u8F86\u5165\u5E93","\u5DF2\u505C\u5165 B \u6392 02 \u53F7\u4F4D"]];function Ga(i){i=Math.min(_r,Math.max(0,i));let e=(u,y)=>za(i,u,y),t=-49.5+6.5*e(3.3,4.6)+16.5*e(6.4,9.2)+52*e(9.2,15.5)+19.5*e(18.5,21)+16*e(28,30.5),n=it,s=0,r=0;if(i>34){let u=i-34;r=Ba/13.5*(u<1.5?u*u/3:u<13?u-.75:13.5-(15.5-u)**2/5),u>15.5&&(r=Ba);let _=ka.getPoint(Math.min(1,r/Ba)),v=ka.getTangent(Math.min(1,r/Ba));t=_.x,n=_.z,s=Math.atan2(-v.z,v.x)}let a=-.135*za(t,96,99),o=.49+1.04*(e(21,22.5)-e(26.3,28))-.49*e(32.5,34),c=e(15.5,18.45),l=1.05*(1-e(22.5,26.3)),h=.79*(1-e(30.5,32.5)),f={height:o,paint:i>=12.44?2:0,seats:c,engine:i>=22.48,gap:l,wheels:i>=30.5,spread:h,spin:-r/.3475,carrier:i>=9.2&&i<34,hoist:i>=22.48&&i<26.3},d=Vd.findLastIndex(u=>u[0]<=i);i>34&&(d=r>=Ba-1e-5?19:t>=122?18:t>=96?17:t>=74?16:15);let[p,g,b,m]=Vd[d];return{t:i,x:t,z:n,y:a,heading:s,opt:f,step:g,title:b,task:m,i:d,progress:li(i/49.5),parked:d===19,dist:r}}var hl=[[0,1.05,.29,14.6,1.06],[3.7,.99,.29,11.5,.99],[6,.64,.4,10.9,1.04],[8.8,.45,.63,14.5,.93],[11.7,.24,.51,14,1.05],[13.5,.43,.58,14.6,1],[15.7,.65,.54,11,1.12],[18.6,.34,.46,10.6,1.15],[21.5,.18,.19,10.4,1.35],[23,-.29,.18,10.3,1.5],[26,-.63,.19,10.3,1.46],[28,.14,.31,12.3,1.14],[31,.62,.32,11.8,1.15],[33.5,.57,.29,10.8,.82],[36,.17,.39,12,.85],[38,.14,.7,15.2,1],[40.6,.05,.47,13,.79],[42.4,.09,.51,13.5,.89],[45,.1,.89,17.5,.62],[47.5,.28,1.18,19,.44],[50,.43,1.08,16,.65],[52,.5,.84,13.8,.68]];function Gd(i,e){let t=Math.min(hl.length-2,Math.max(0,hl.findLastIndex(f=>f[0]<=i))),n=hl[t],s=hl[t+1],r=za(i,n[0],s[0]),[a,o,c,l,h]=n.map((f,d)=>Kh(f,s[d],r));return{az:o,el:c,d:l*Math.max(1,1.27/e),h}}var ji=(...i)=>new I(...i),Ha=Math.PI;function vv(i,e,t,n=512){let s=document.createElement("canvas");s.width=n,s.height=128;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,n,128),r.font="bold 78px Arial",r.fillStyle=t,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,69,n-40);let a=new Bn(s);return a.colorSpace=jt,a.anisotropy=4,new It({map:a,toneMapped:!1,side:En})}function yv(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,1,64,64,64);return t.addColorStop(0,"#100d0bd0"),t.addColorStop(.48,"#0c152489"),t.addColorStop(.7,"#1014164c"),t.addColorStop(1,"#13141400"),e.fillStyle=t,e.fillRect(0,0,128,128),new It({map:new Bn(i),transparent:!0,depthWrite:!1,toneMapped:!1})}function _v(i){for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0}function Hd(i,e){let t=new Ot;i.add(t);let n=kd(t,e),s=new Ot;t.add(s);let r=ol(s,e),a=[],o=new Map,c=new Map,l=(j,ue=.25,we=.45)=>new Vt({color:j,metalness:ue,roughness:we}),h=l(1383457),f=l(10333108,.79,.24),d=l(16759070),p=l(15593195),g=l(16013589),b=l(2052966),m=l(1742735),u=l(5069410),y=new It({color:16775131,toneMapped:!1}),_=yv(),v=new Qt(1,1).rotateX(-Ha/2),A=(j,ue,we,T)=>{let x=c.get(ue);x||c.set(ue,x=new Map);let B=x.get(j);B||x.set(j,B=[]),B.push([we,T])};function E(j,ue,we,T,x,B,Y,ae){A(e.box,j,Xe(ue,we,T).scale(ji(x,B,Y)),ae)}let P=(j,ue,we,T)=>A(v,_,Xe(j,.023,ue).scale(ji(we,1,T))),L=(j,ue,we,T,x,B,Y=0,ae="#1c323d",ne="white")=>{let De=new ct(new Qt(x,B),vv(j,ae,ne));return De.rotation.y=Y,De.position.set(ue,we,T),t.add(De),De},S=new ct(v,_);S.scale.set(7.44,1,3.66),S.position.y=.032,s.add(S);for(let j=0;j<9;j++){let ue=-84.75+j*6.5;A(e.rollers6,f,Xe(ue,0,it));for(let T of[-1,1]){E(h,ue,.385,it+T*.94,6.5,.31,.14),E(g,ue,.416,it+T*1.014,6.5,.035,.012);for(let x of[-2,0,2])E(h,ue+x,.13,it+T*.94,.13,.26,.16);E(d,ue,.012,it+T*4.5,6.48,.019,.095)}let we=it-4.5;A(e.pickets,d,Xe(ue,0,we)),A(e.wires,h,Xe(ue,0,we)),E(h,ue,2.32,we,6.51,.073,.083),j>0&&L("C"+j+"   /   WELD",ue,1.86,we+.055,2.15,.52)}for(let j of[-1,1]){E(d,25,.015,it+j*2.45,101,.01,.096);for(let ue=-26;ue<74;ue+=3)E(m,ue,.018,it+j*1.62,1.92,.013,.08);for(let ue of[-6,-3,0,3,6]){let we=it+j*2.5;E(p,ue,2.17,we,.25,4.34,.24),E(b,ue,.47,we,.32,.94,.32),E(f,ue,2.2,we-j*.13,.19,.12,.47),E(g,ue,2.2,we-j*.42,.26,.27,.22),E(y,ue,2.04,we-j*.19,.047,3.47,.044)}for(let ue of[71,73,75])E(u,ue,1.85,it+j*2.25,.18,3.7,.22),E(b,ue,.37,it+j*2.25,.23,.74,.29),E(y,ue,1.8,it+j*2.1,.055,3,.07);for(let ue of[100,104])E(d,ue,-.115,-22+j*3.7,4,.01,.095)}for(let j of[-6,-3,0,3,6])E(p,j,4.35,it,.25,.27,5.24),E(y,j,4.19,it,.12,.06,4);for(let j of[71,73,75])E(u,j,3.7,it,.22,.21,4.7);for(let[j,ue]of[[-25,"TRANSFER"],[0,"01  PAINT"],[25.5,"02  CABIN"],[45,"03  LIFT"],[61,"04  WHEELS"],[73,"05  TEST"]]){E(p,j,.002,it,6.7,.002,4.39);for(let we of[-1,1])E(u,j+2.15*we,1.83,it-3.45,.16,3.66,.18),E(d,j+2.15*we,.41,it-3.45,.22,.82,.24),E(f,j,3.56,it-3.46,4.5,.1,.22),E(m,j+2.77*we,.035,it,.149,.008,2.86);L(ue,j,3.23,it-3.32,4.2,.81),E(g,j,2.8,it-3.31,4.17,.07,.15)}for(let j=0;j<4;j++){let ue=36.4+j*2.36;A(e.pallet_steel,f,Xe(ue,0,-16.19)),A(e.v6_far,M(),Xe(ue,.14,-16.19)),P(ue,-16.2,2.45,2)}function M(){return new Vt({vertexColors:!!e.v6_far.attributes.color,metalness:.57,roughness:.35})}let U=L("B  /  02",133,-.084,-30,4.23,1.35,0,"#127368");U.rotation.x=-Ha/2;for(let j of[-18.25,-25.75])for(let ue=0;ue<6;ue++)E(ue%2?h:d,96,ue*.36+.18,j,.51,.36,.5);let N=L("EXIT   >",96,3.93,-22,4,.8,-Ha/2,"#157362");for(let j of[83,88,93])for(let ue of[-1,1])E(p,j,.025,-22+ue*2.86,3.5,.02,.14);let V=e["arm_far.3"],W=V.attributes.position,ee=ji(-1/0,0,0);for(let j of V.index.array)W.getX(j)>ee.x&&ee.fromBufferAttribute(W,j);let J=vr(e.body),de=(j,ue,we)=>{let T=new ri(j,ue,we);return T.instanceMatrix.setUsage(Ca),T.frustumCulled=!1,T.userData.ids=[],t.add(T),a.push(T),T},Q=l(12042441,.82,.275),pe=l(16755815,.31,.26);pe.vertexColors=!!V.attributes.color;let me=de(e.body_far,Q,10),se=Array.from({length:4},(j,ue)=>de(e["arm_far."+ue],pe,48)),he=de(e.ball,y,48);he.userData.skip=!0;let be=[];for(let j=0;j<8;j++)for(let ue=0;ue<6;ue++){let we=ue<3?-1:1,T=-82+6.5*j,x=T+1.45*(1-ue%3),B=it+2*we,Y="C"+(j+1)+"-"+(ue+1);E(h,x,.074,B,.85,.148,.85,Y),E(g,x,.18,B,.618,.104,.618,Y),E(h,x,.244,B,.59,.034,.59,Y),P(x,B,1.64,1.64),be.push({i:j,j:ue,side:we,x:T,id:Y,base:Xe(x,-.6,B),p:ji(x,1.86,B)})}let Se=new Mt,le=new ot(new Float32Array(528*6),3);Se.setAttribute("position",le);let k=new ls(Se,new ki({color:16756003,toneMapped:!1,transparent:!0,opacity:.96,depthWrite:!1}));k.frustumCulled=!1,t.add(k);for(let[j,ue]of c)for(let[we,T]of ue){let x=new ri(we,j,T.length);T.forEach(([B],Y)=>x.setMatrixAt(Y,B)),x.userData.ids=T.map(B=>B[1]),x.userData.skip=!T.some(B=>B[1]),a.push(x),t.add(x)}let z=new ct(new pa(.953,1,80),new It({color:3598026,side:En,toneMapped:!1,transparent:!0,opacity:.94,depthWrite:!1}));z.rotation.x=-Ha/2,t.add(z);let re=new va(16725537,0,6);t.add(re),re.position.set(0,2.8,it);let ye=new Mt,_e=new ot(new Float32Array(600),3);ye.setAttribute("position",_e);let Ce=new aa(ye,new sr({size:.051,color:16732473,transparent:!0,opacity:.49,depthWrite:!1}));Ce.frustumCulled=!1,t.add(Ce);let ke,D=!1;function Be(j,ue,we,T,x=j){let B={id:j,p:ue,title:x,task:we,progress:T};return o.set(j,B),B}function Te(j,ue){let we=Math.floor(ue/4.8),T=Tn(ue,4.8),x=5+we+za(T,3.3,4.6),B=Array(8).fill(null),Y=0,ae=(oe,ge)=>{let Ee=Math.round((oe+82)/6.5);return Ee>=0&&Ee<8&&Math.abs(oe+82-6.5*Ee)<.12&&(B[Ee]=ge),B[Ee]===ge};j<10&&ae(ke.x,yt);for(let oe=Math.max(1,we-4);oe<=we+7;oe++){let ge=-82+(x-oe)*6.5;if(ge<-85.8||ge>-32||Math.abs(ge-ke.x)<5.2)continue;let Ee="SD5-"+(20288+oe%620);me.setMatrixAt(Y,Xe(ge,.62,it)),me.userData.ids[Y++]=Ee;let fe=ae(ge,Ee);Be(Ee,ji(ge,2,it),fe?"C \u7EBF \xB7 \u70B9\u710A\u4E2D":"C \u7EBF \xB7 \u8F8A\u9053\u8F6C\u8FD0",li((ge+86)/55))}me.count=Y,me.instanceMatrix.needsUpdate=!0,me.boundingSphere=null;let ne=0,De=0;for(let oe=0;oe<be.length;oe++){let ge=be[oe],Ee=J[ge.j],fe=ue*1.75+ge.j*.46+ge.i*.281,xe=Tn(fe,1),R=Math.floor(fe)%Ee.length,F=B[ge.i],O=!!F&&xe<.58&&!D,X=Ee[R].clone().lerp(Ee[(R+1)%Ee.length],lt((xe-.58)/.42));if(X.x+=ge.x,X.y+=.62,F||(X.z+=ge.side*.39,X.y+=.36),X.z+=it+ge.side*.12*Math.sin(Ha*lt((xe-.58)/.42)),yr(ge.base,X,ee).forEach((K,Z)=>{se[Z].setMatrixAt(oe,K),se[Z].userData.ids[oe]=ge.id}),Be(ge.id,ge.p,F?(O?"\u70B9\u710A":"\u79FB\u5411\u4E0B\u4E00\u70B9")+" \xB7 "+(R+1)+" / "+Ee.length:"\u907F\u8BA9 \xB7 \u8F8A\u9053\u79FB\u9001",fe%Ee.length/Ee.length),O){he.setMatrixAt(De++,Xe(X.x,X.y,X.z).scale(ji(.052,.052,.052)));for(let K=0;K<11;K++){let Z=K*21.268+oe*4.714,ce=Tn(ue*3.35+oe*.12+K*.521,1);for(let ie of[0,.119]){let q=Math.max(0,ce-ie)*.57;le.setXYZ(ne++,X.x+q*Math.cos(Z),X.y+q*(.84+Math.sin(Z*1.71))-.96*q*q,X.z+ge.side*q*(.82+.6*Math.sin(Z)))}}}}he.count=De,he.instanceMatrix.needsUpdate=!0;for(let oe of se)oe.instanceMatrix.needsUpdate=!0,oe.boundingSphere=null;le.needsUpdate=!0,Se.setDrawRange(0,ne)}function Ue(j){return o.get(j)||n.focus(j)}function Pe(j,ue,we,T,x){ke=Ga(j),o.clear();let{x:B,y:Y,z:ae,opt:ne,heading:De,task:oe,progress:ge}=ke;s.position.set(B,Y,ae),s.rotation.y=De,r.update({...ne,time:j,worldX:B,worldZ:ae,roadY:Y,heading:De}),S.position.y=.042,S.visible=!D,N.visible=we.x<89||we.x>101||we.y>8,Be(yt,ji(B,ne.height+1.75+Y,ae),oe,ge);let Ee=j<9.2?"\u63A5\u9A73\u4F4D\u5F85\u547D":j<21?"\u8FD0\u9001\u8F66\u8EAB":j<22.5?"\u56DB\u67F1\u4E3E\u5347":j<26.3?"\u52A8\u529B\u53F0\u4E0A\u5347 \xB7 "+Math.round((1.05-ne.gap)*1e3)+" mm":j<28?"\u6258\u67B6\u56DE\u843D":j<32.5?"\u9001\u5F80\u8F66\u8F6E\u5DE5\u4F4D":j<34?"\u4EA4\u4ED8\u6574\u8F66":"\u5DF2\u4EA4\u4ED8 \xB7 \u8F66\u8F6E\u5DE5\u4F4D";if(Be(kn,ji(Math.max(-26.5,Math.min(61,B)),.53,it+1.05),Ee,li((j-9.2)/24.8)),Ce.visible=!D&&Math.abs(B)<9,re.intensity=Ce.visible?5:0,Ce.visible)for(let xe=0;xe<200;xe++){let R=Tn(ue*1.7+xe*.137,1);_e.setXYZ(xe,(xe%5-2)*3+.5*R*Math.cos(xe*11),2.15-R*(1.03-.76*Math.sin(xe*2.46)),it+(xe%2?1:-1)*(2.03-1.46*R))}_e.needsUpdate=!0,Te(j,ue),n.update(ue,we,T);let fe=x&&Ue(x);return z.visible=!!fe&&!D,fe&&(z.position.set(fe.p.x,(x===yt?Y:fe.p.x>97?-.135:0)+.06,fe.p.z-(x===kn?1.05:0)),z.scale.setScalar(x===kn?3.45:x.startsWith("SD5")?3.04:1.05)),ke}function $e(j){let ue=B=>j.intersectObjects(B.children,!0).filter(Y=>_v(Y.object)&&Y.object.isMesh)[0],we=ue(r.car),T=ue(r.skid),x=j.intersectObjects(a.filter(B=>!B.userData.skip&&B.visible),!1)[0];return we&&(!x||x.distance>we.distance)&&(!T||T.distance>we.distance)?yt:T&&(!x||x.distance>T.distance)?kn:x?x.object.userData.ids[x.instanceId]:n.pick(j)}function Fe(j){D=j,n.style(j),r.style(j);for(let ue of a)ue.material!==_&&(ue.material.wireframe=j)}return{root:t,hero:s,update:Pe,pick:$e,focus:Ue,style:Fe}}var Ve=i=>document.querySelector(i),Wa=i=>Array.from(document.querySelectorAll(i)),tn=(i,e)=>Ve(i).onclick=e,Mv={info:"M12 11v6M12 7h.01|12 12 9",expand:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",plus:"M5 12h14M12 5v14",minus:"M5 12h14",reset:"M4 5v6h6M4.5 11a8 8 0 1 1 1.3 6",split:"M4 8l8-4 8 4-8 4zM4 12l8 4 8-4M4 16l8 4 8-4",pin:"M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z|12 9 2.3",wire:"M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M12 2v10M3 17l9-5 9 5",orbit:"M2 12a10 5 0 1 0 20 0a10 5 0 1 0-20 0M11 3l4 4-4 4",close:"M6 6l12 12M6 18L18 6",next:"M9 5l7 7-7 7",prev:"M15 5l-7 7 7 7",tour:"M3 10a9 9 0 0 1 16-4l2 4m0-5v5h-5M21 14a9 9 0 0 1-16 4l-2-4m0 5v-5h5",pause:"M8 6v12M16 6v12",play:"M7 5l11 7-11 7z"};function ru(i){let[e,t]=Mv[i].split("|");return'<svg width="18" height="18" viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(i==="pause"?3.7:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+e+'"/>'+(t?'<circle cx="'+t.split(" ")[0]+'" cy="'+t.split(" ")[1]+'" r="'+t.split(" ")[2]+'"/>':"")+"</svg>"}Wa("i[data-icon]").forEach(i=>i.innerHTML=ru(i.dataset.icon));var Xa=[["\u8F66\u8EAB\u710A\u88C5","SPOT WELDING","\u4E24\u4FA7\u673A\u68B0\u81C2\u8F6E\u6D41\u628A\u710A\u67AA\u9001\u5230\u8F66\u8EAB\u63A5\u7F1D\u3002\u89C2\u5BDF\u67AA\u5C16\u7684\u95EA\u5149\uFF0C\u518D\u8F6C\u5230\u8F66\u9876\u4E0A\u65B9\uFF0C\u770B\u770B\u516D\u53F0\u673A\u68B0\u81C2\u600E\u6837\u5206\u5DE5\u3002","\u5355\u5143\u673A\u68B0\u81C2","6 \u53F0"],["\u767D\u8F66\u8EAB","BODY IN WHITE","\u710A\u540E\u7684\u8F66\u8EAB\u8FD8\u6CA1\u6709\u8F66\u95E8\u3001\u8F66\u7A97\u548C\u5185\u9970\u3002\u6CBF\u7740\u95E8\u6D1E\u89C2\u5BDF\u7ACB\u67F1\u3001\u95E8\u69DB\u6881\u548C\u8F66\u9876\u7EB5\u6881\u5982\u4F55\u8FDE\u6210\u6846\u67B6\u3002","\u8F66\u8EAB\u957F\u5EA6","4.93 m"],["\u5EA7\u8231\u88C5\u914D","INTERIOR","\u524D\u6392\u5EA7\u6905\u4E0E\u540E\u6392\u957F\u6905\u4F9D\u6B21\u8FDB\u5165\u58F3\u4F53\u3002\u5207\u6362\u62C6\u89E3\u89C6\u56FE\uFF0C\u53EF\u4EE5\u5BF9\u7167\u4EEA\u8868\u53F0\u3001\u65B9\u5411\u76D8\u548C\u4E58\u5458\u5EA7\u6905\u7684\u5B89\u88C5\u4F4D\u7F6E\u3002","\u5206\u7EC4","\u4EEA\u8868\u53F0 \xB7 \u5EA7\u6905"],["\u52A8\u529B\u5408\u88C5","POWERTRAIN","\u8F66\u8EAB\u843D\u5728\u56DB\u4E2A\u6258\u5EA7\u4E0A\u3002\u4E2D\u592E\u5E73\u53F0\u72EC\u7ACB\u4E3E\u5347\uFF0C\u5C06\u53D1\u52A8\u673A\u3001\u53D8\u901F\u5668\u548C\u6392\u6C14\u7BA1\u9001\u5165\u8F66\u8EAB\u5E95\u90E8\u3002\u5207\u5230\u4FA7\u89C6\u67E5\u770B\u6258\u5EA7\u3002","\u4E3E\u5347\u884C\u7A0B","1.05 m"],["\u8F66\u8F6E\u5B89\u88C5","WHEEL ASSEMBLY","\u56DB\u4E2A\u8F66\u8F6E\u4ECE\u4E24\u4FA7\u9760\u8FD1\u8F6E\u62F1\u3002\u62C6\u5F00\u6A21\u578B\u540E\uFF0C\u5BF9\u7167\u8F6E\u80CE\u5916\u5708\u3001\u91D1\u5C5E\u8F6E\u8F8B\u548C\u8F66\u8F74\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002","\u524D\u540E\u8F74\u8DDD","3.07 m"],["\u5168\u5382\u5E03\u5C40","PLANT LAYOUT","\u4ECE\u5DE6\u4FA7\u7684\u710A\u88C5\u7EBF\uFF0C\u7ECF\u4E2D\u95F4\u7684\u6D82\u88C5\u8231\uFF0C\u5230\u53F3\u4FA7\u603B\u88C5\u7EBF\u4E0E\u505C\u8F66\u573A\u3002\u70B9\u51FB\u6807\u6CE8\uFF0C\u5B9A\u4F4D\u5404\u533A\u57DF\u3002","\u8F66\u95F4\u5360\u5730","192 \xD7 96 m"]],Wd={\u767D\u8F66\u8EAB:"\u5185\u677F\u548C\u5916\u677F\u5171\u540C\u6784\u6210\u4E58\u5458\u8231\u4E0E\u524D\u540E\u8231\u7684\u9AA8\u67B6\u3002\u70B9\u9009\u7EBF\u6846\uFF0C\u53EF\u4EE5\u770B\u5230\u95E8\u6D1E\u548C\u8F6E\u62F1\u5468\u56F4\u7684\u7F51\u683C\u3002",\u710A\u63A5\u673A\u68B0\u81C2:"\u5E95\u5EA7\u8D1F\u8D23\u8F6C\u5411\uFF0C\u4E0A\u81C2\u548C\u524D\u81C2\u5171\u540C\u8C03\u6574\u67AA\u5C16\u4F4D\u7F6E\u3002\u6BCF\u53F0\u673A\u68B0\u81C2\u8D1F\u8D23\u8F66\u8EAB\u7684\u4E00\u6BB5\u533A\u57DF\u3002",\u8F93\u9001\u8F8A\u9053:"\u4E00\u6392\u5706\u67F1\u6EDA\u8F6E\u6CBF\u4EA7\u7EBF\u94FA\u5F00\uFF0C\u627F\u8F7D\u767D\u8F66\u8EAB\u8FDB\u5165\u710A\u63A5\u5355\u5143\u3002",\u524D\u6392\u5EA7\u6905:"\u4E24\u5F20\u72EC\u7ACB\u5EA7\u6905\u5206\u522B\u4F4D\u4E8E\u9A7E\u9A76\u4F4D\u548C\u524D\u6392\u4E58\u5BA2\u4F4D\u7F6E\u3002",\u540E\u6392\u5EA7\u6905:"\u540E\u6392\u91C7\u7528\u6A2A\u5411\u957F\u6905\uFF0C\u4F4D\u4E8E\u524D\u6392\u5EA7\u6905\u4E0E\u540E\u8F6E\u62F1\u4E4B\u95F4\u3002",\u4EEA\u8868\u53F0:"\u4EEA\u8868\u53F0\u6A2A\u8DE8\u8F66\u8EAB\u524D\u90E8\uFF0C\u65B9\u5411\u76D8\u4F4D\u4E8E\u9A7E\u9A76\u5458\u4E00\u4FA7\u3002",\u53D1\u52A8\u673A:"V6 \u53D1\u52A8\u673A\u4F4D\u4E8E\u524D\u8231\uFF0C\u548C\u53D8\u901F\u5668\u3001\u6392\u6C14\u7CFB\u7EDF\u4E00\u8D77\u4ECE\u8F66\u8EAB\u4E0B\u65B9\u5408\u88C5\u3002",\u53D8\u901F\u5668:"\u53D8\u901F\u5668\u8FDE\u63A5\u53D1\u52A8\u673A\u8F93\u51FA\u7AEF\uFF0C\u6539\u53D8\u9A71\u52A8\u7CFB\u7EDF\u7684\u8F6C\u901F\u4E0E\u626D\u77E9\u3002",\u6392\u6C14\u7BA1:"\u6392\u6C14\u7CFB\u7EDF\u6CBF\u5E95\u677F\u4E0B\u65B9\u5411\u8F66\u5C3E\u5EF6\u4F38\u3002",\u8F6E\u8F8B:"\u91D1\u5C5E\u8F6E\u8F8B\u652F\u6491\u8F6E\u80CE\uFF0C\u4E2D\u5FC3\u4F4D\u7F6E\u4E0E\u8F66\u8F74\u5BF9\u9F50\u3002",\u8F6E\u80CE:"\u6A61\u80F6\u8F6E\u80CE\u5305\u8986\u8F6E\u8F8B\u5916\u7F18\uFF0C\u4E0E\u8DEF\u9762\u63A5\u89E6\u3002",\u4E3E\u5347\u53F0:"\u53F0\u9762\u6CBF\u7AD6\u76F4\u65B9\u5411\u8FD0\u52A8\uFF0C\u628A\u52A8\u529B\u603B\u6210\u9001\u5165\u8F66\u8EAB\u4E0B\u65B9\u7684\u88C5\u914D\u4F4D\u7F6E\u3002",\u8F66\u8EAB\u7ACB\u67F1:"\u95E8\u6D1E\u95F4\u7684\u7ACB\u67F1\u5C06\u8F66\u9876\u7EB5\u6881\u4E0E\u4FA7\u56F4\u4E0B\u65B9\u7684\u95E8\u69DB\u6881\u8FDE\u63A5\u8D77\u6765\u3002",\u524D\u8231:"\u8F66\u8EAB\u524D\u90E8\u4E3A\u52A8\u529B\u603B\u6210\u548C\u524D\u8F6E\u60AC\u67B6\u7559\u51FA\u7A7A\u95F4\u3002",\u710A\u88C5\u7EBF:"\u4E03\u6761\u710A\u88C5\u7EBF\u5404\u6709\u516B\u4E2A\u5355\u5143\uFF0C\u6BCF\u4E2A\u5355\u5143\u516D\u53F0\u710A\u63A5\u673A\u68B0\u81C2\u3002",\u6D82\u88C5\u8231:"\u767D\u8F66\u8EAB\u4ECE\u710A\u88C5\u7EBF\u8FDB\u5165\u8FDE\u7EED\u7684\u6D82\u88C5\u533A\uFF0C\u518D\u88AB\u9001\u81F3\u603B\u88C5\u7EBF\u3002",\u603B\u88C5\u7EBF:"\u8FD0\u8F93\u8F66\u627F\u8F7D\u8F66\u8EAB\u5728\u603B\u88C5\u5DE5\u4F4D\u4E4B\u95F4\u79FB\u52A8\uFF0C\u5B8C\u6210\u5EA7\u8231\u3001\u52A8\u529B\u4E0E\u8F66\u8F6E\u5B89\u88C5\u3002",\u505C\u8F66\u573A:"\u8F66\u8F86\u901A\u8FC7\u68C0\u6D4B\u4E4B\u540E\uFF0C\u7ECF\u4E1C\u4FA7\u51FA\u53E3\u5230\u8FBE\u505C\u8F66\u533A\u3002",\u68C0\u6D4B\u7EBF:"\u8F66\u8F86\u4EA4\u4ED8\u524D\u7ECF\u8FC7\u6EDA\u7B52\u4E0E\u5149\u5B66\u68C0\u6D4B\u5DE5\u4F4D\u3002",\u7269\u6D41\u533A:"\u6599\u67B6\u5E03\u7F6E\u5728\u88C5\u914D\u7EBF\u5916\u4FA7\uFF0C\u4E3A\u5DE5\u4F4D\u63D0\u4F9B\u96F6\u4EF6\u3002"},Rn=(...i)=>new I(...i);var Ki=0,mt=0,Bt=0,Vn=!0,en=!1,As=!1,Sr=0,gn=!1,Yi=!1,pl=0,fl=0,wr=!1,$h=performance.now(),Cn=0;var Sv=[12,7,9,9,8,13],ni=Ve(".view"),Zi=Ve("#world"),Ji=new ia,ht=new kt(33,1,.025,1e3),fi=new $c({canvas:Zi,alpha:!0,antialias:!0,powerPreference:"high-performance"});fi.toneMapping=lc;fi.toneMappingExposure=.95;fi.shadowMap.enabled=!0;fi.shadowMap.type=tc;var tt=new nl(ht,Zi);tt.enableDamping=!0;tt.dampingFactor=.105;tt.enablePan=!1;tt.rotateSpeed=.69;tt.zoomSpeed=.95;tt.minDistance=1.7;tt.maxDistance=33;var wv=vd(Ji,fi),Qi=new lr(16774884,2.35),Xd=new lr(12180735,1.36);Qi.position.set(-2.8,8,-3.8);Qi.castShadow=!0;Xd.position.set(4.5,3,3.5);Ji.add(Qi,Xd,new xa(16776698,9146784,.45));Object.assign(Qi.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22});Qi.shadow.camera.updateProjectionMatrix();Qi.shadow.mapSize.set(1536,1536);Qi.shadow.bias=-17e-5;Qi.shadow.normalBias=.005;var pt=zd(Ji),qa=(i,e)=>Ve(i).setAttribute("aria-pressed",String(e)),Ev=Ve("#line"),eu=Ve("#title"),tu=Ve("#chapter");Wd.\u8FD0\u8F93\u8F66="\u56DB\u89D2\u627F\u6258\u57AB\u652F\u6491\u8F66\u8EAB\u95E8\u69DB\u3002\u5408\u88C5\u65F6\uFF0C\u4E2D\u5FC3\u52A8\u529B\u53F0\u5355\u72EC\u5347\u8D77\uFF0C\u6258\u67B6\u4FDD\u6301\u539F\u4F4D\u3002";var Ut=null,Ft="",Tt="",dt,Rs=0,Ci=!1,Gn=!1,Er="",nu="",ml=-1,st=()=>mt===5,Tv=()=>st()?1.395:1.47,Av=i=>{ht.position.add(i).sub(tt.target),tt.target.copy(i)},au=()=>st()?_r:Sv[mt],qd=i=>Math.max(tt.minDistance,Math.min(tt.maxDistance,i));function iu(i,e,t,n){tt.target.copy(n),ht.position.copy(n).add(Rn(Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e)).multiplyScalar(t)),ht.lookAt(n),tt.update()}function jd(){let i=ht.aspect,e=i<1.2,t=e?.78:.069,n=e?1.24:.89,s=Rn(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)),r=Rn(Math.cos(t),0,-Math.sin(t)),a=Rn().crossVectors(s,r),o=0;for(let c of[-149,149])for(let l of[-51,51])for(let h of[0,9]){let f=Rn(c,h,l);o=Math.max(o,f.dot(s)+Math.abs(f.dot(r))/(i*.296*.922),f.dot(s)+Math.abs(f.dot(a))/(.296*.857))}return{az:t,el:n,d:o,h:0}}function ou(){if(st())return Tt?Math.max(11.5,14/ht.aspect):jd().d;let i=[9.7,8.9,10.2,10.9,10.4][mt],e=[7.15,6.3,6.56,6.84,7.45][mt];return Math.max(i,e/(.592*ht.aspect))*(As?1.19:1)}function Kd(){tt.autoRotate=!1;let i=tt.enableDamping;tt.enableDamping=!1,tt.update(),tt.enableDamping=i,Ki=0,Ve("#camera").textContent="\u4FEF\u89C6",Cn=0}function Tr(){if(tt.minDistance=st()?5.5:3.55,tt.maxDistance=st()?880:24,tt.maxPolarAngle=Tv(),tt.minPolarAngle=.005,Kd(),Ci=!1,st()){if(Tt){su(!0);return}let{az:s,el:r,d:a}=jd();iu(s,r,a,Rn(46,0,0));return}let i=[.73,.72,-.72,1,.65][mt],e=[.315,.29,.5,.21,.27][mt],t=ou(),n=[.94,1.07,1.45,1.48,1.08][mt];iu(i,e,t,Rn(0,n,0))}function su(i=!1){if(!Ut||!Tt)return;let e=Ut.focus(Tt);if(!e||!e.p)return;let t=Tt===yt,n=t?Gd(Bt,ht.aspect):{az:.82,el:.4,d:Math.max(11,12.2/ht.aspect),h:.95},s=e.p.clone();s.y=t?dt.y+n.h:Math.max(.65,s.y*.66),!Ci||i?iu(n.az,n.el,n.d,s):Av(s)}function cu(){let i=ni.clientWidth,e=ni.clientHeight;fi.setPixelRatio(Math.min(devicePixelRatio,st()?1.28:1.6)),fi.setSize(i,e,!1),ht.aspect=i/e,ht.updateProjectionMatrix(),Tr()}new ResizeObserver(cu).observe(ni);cu();function gl(){qa("#tour",en),Ve("#tour span").textContent=en?"\u505C\u6B62\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8",Ve("#tour").title=en?"\u505C\u6B62\u8DDF\u8F66\u5E76\u4FDD\u7559\u5F53\u524D\u4F4D\u7F6E":"\u8DDF\u968F SD5-20287 \u4ECE\u710A\u88C5\u7EBF\u5230 B \u6392 02 \u53F7\u8F66\u4F4D",ni.classList.toggle("tracking",!!Tt),Ve("#overview").hidden=!st()||!Tt}function bl(){en=!1,gl()}function $i(i){Vn=i,Ve("#play").innerHTML=ru(Vn?"pause":"play"),Ve("#play").setAttribute("aria-label",Vn?"\u6682\u505C":"\u64AD\u653E"),Ve("#status").textContent=Gn?"\u5DF2\u5165\u5E93":Vn?en?"\u8DDF\u8F66\u4E2D":"\u6F14\u793A\u4E2D":"\u5DF2\u6682\u505C"}function lu(i){As=i&&mt!==5&&mt!==1,qa("#explode",As),Ve("#explode span").textContent=As?"\u5408\u62E2":"\u62C6\u89E3",st()||(Cn=ou())}function Ar(i="",e=-1){ml=e,pt.highlight(i,e),Ve("#selection").hidden=!i,Ve("#selection").textContent=i?i+"  \xD7":"";for(let t of Ve("#labels").children)t.setAttribute("aria-pressed",String(t.textContent===i));Ve("#number").textContent=i||Xa[mt][1],Ve("#desc").textContent=Wd[i]||Xa[mt][2]}function xl(){Gn&&(Gn=!1,$i(!0)),Tt="",Ft="",Ci=!1,bl(),Tr(),Er="",uu(!0)}function hu(i){if(!i){xl();return}if(Ft=i,i===yt&&Bt===_r&&!en){di(5,!0);return}en||(Tt=i,Tr(),Gn||$i(!0)),Er="",gl(),uu(!0)}var Rv=[yt,"C4-5",kn];for(let[i,e]of Rv.entries()){let t=document.createElement("button");t.innerHTML='<span class="nameplate"><strong></strong><em></em></span><small></small><span class="pct"></span>',t.dataset.id=e,t.onclick=()=>hu(t.dataset.id),Ve("#fleet").append(t)}function uu(i=!1){if(!st()){let a=pt.selected(),o=!!a&&["\u767D\u8F66\u8EAB","\u710A\u63A5\u673A\u68B0\u81C2","\u8FD0\u8F93\u8F66","\u4E3E\u5347\u53F0"].includes(a);if(Ve("#detail").hidden=!o,o){let c=a==="\u767D\u8F66\u8EAB"?yt:a==="\u710A\u63A5\u673A\u68B0\u81C2"?"C4-"+(1+Math.max(ml,0)):kn,l=Math.max(0,ml),h=Bt/au(),f=pt.arms[l],d=f?.total||(l%3===1?10:8),p=(f?.spot-1||0)+(f?.progress||0),g=Math.floor(p)%d,b=a==="\u710A\u63A5\u673A\u68B0\u81C2"?p%d/d:a==="\u4E3E\u5347\u53F0"?li((pt.deck.position.y-.48)/1.05):h,m=a==="\u710A\u63A5\u673A\u68B0\u81C2"?(p%1<.52?"\u70B9\u710A ":"\u79FB\u67AA ")+(g+1)+" / "+d:a==="\u4E3E\u5347\u53F0"?"\u4E3E\u5347 "+Math.round(b*1050)+" mm":Xa[mt][0];Ve("#detail").textContent=c+"  \xB7  "+m+"  "+Math.floor(100*b)+"%"}return}if(Ve("#detail").hidden=!0,!dt||!Ut)return;let e=Ut.focus(Ft||yt),t=!!Tt||!!Ft,n=[Math.floor(Rs*9),dt.i,t,Ft,Vn].join("|");if(!i&&Er===n)return;Er=n,t?(tu.textContent=en||!Ft||Ft===yt?yt+"   /   "+Math.floor(100*dt.progress)+"%":e?.title||Ft,eu.textContent=en||Ft===yt?dt.title:e?.task||"\u5168\u5382\u5E03\u5C40",Ve("#task").textContent=en||Ft===yt?dt.task:e?Math.floor(e.progress*100)+"%":""):(tu.textContent="STEP 06  /  06",eu.textContent="\u5168\u5382\u5E03\u5C40",Ve("#task").textContent=""),Ve("#task").hidden=!t,Ve("#status").textContent=Gn?"\u5DF2\u5165\u5E93":Vn?en?"\u8DDF\u8F66\u4E2D":"\u6F14\u793A\u4E2D":"\u5DF2\u6682\u505C";let s=Ft&&Ft!==yt?Ft:null,r=[yt,s&&!s.startsWith("AGV")?s:"C4-5",s&&s.startsWith("AGV")?s:kn];for(let a=0;a<3;a++){let o=r[a],c=Ve("#fleet").children[a],l=Ut.focus(o);c.dataset.id=o,c.querySelector("strong").textContent=o,c.querySelector("em").textContent=Math.floor((l?.progress||0)*100)+"%",c.querySelector("small").textContent=l?.task||"\u5F85\u547D",c.style.setProperty("--pct",(l?.progress||0)*100+"%"),c.classList.toggle("current",o===(Ft||Tt))}Ve("#spot").textContent=dt.parked?"\u5DF2\u5165\u5E93 \xB7 B \u6392 02 \u53F7":dt.i>=16?"\u68C0\u6D4B\u901A\u8FC7 \u2192 B \u6392 02 \u53F7":"\u76EE\u6807\u8F66\u4F4D \xB7 B \u6392 02 \u53F7",Ve("#partno").textContent=Tt?String(dt.step+1).padStart(2,"0")+" / 06":"06 / 06",Wa("nav button").forEach((a,o)=>a.classList.toggle("active",o===(Tt===yt?dt.step:5)))}var Cv=[[["\u710A\u63A5\u673A\u68B0\u81C2",()=>pt.arms[5].foot,[0,1,0]],["\u767D\u8F66\u8EAB",()=>pt.car,[.39,1.4,0]],["\u8F93\u9001\u8F8A\u9053",()=>Ji,[2.84,.44,0]]],[["\u8F66\u8EAB\u7ACB\u67F1",()=>pt.car,[-.04,1,.77]],["\u524D\u8231",()=>pt.car,[1.86,.58,0]]],[["\u524D\u6392\u5EA7\u6905",()=>pt.chairs[1],[0,.76,0]],["\u540E\u6392\u5EA7\u6905",()=>pt.chairs[2],[0,.72,0]],["\u4EEA\u8868\u53F0",()=>pt.car,[.75,.95,-.2]]],[["\u53D1\u52A8\u673A",()=>pt.power,[1.6,.88,0]],["\u6392\u6C14\u7BA1",()=>pt.power,[-1,.14,.29]],["\u4E3E\u5347\u53F0",()=>pt.deck,[-.83,.01,.56]]],[["\u8F6E\u8F8B",()=>pt.wheels[3].rim,[0,.25,0]],["\u8F6E\u80CE",()=>pt.wheels[1].wh,[0,.32,0]]],["\u710A\u88C5\u7EBF","\u6D82\u88C5\u8231","\u603B\u88C5\u7EBF","\u505C\u8F66\u573A"].map((i,e)=>[i,()=>pt.factory,[[-63,2,0],[-2,5,28],[56,2,-4],[143,0,0]][e]])];function Yd(){let i=Ve("#labels");if(i.replaceChildren(),qa("#pins",Yi),!Yi||!wr)return;let e=st(),t=e?[[yt,()=>Ut.focus(yt)?.p],["C4-5",()=>Ut.focus("C4-5")?.p],[kn,()=>Ut.focus(kn)?.p],["B 02",()=>Rn(133,.22,-30)]]:Cv[mt].map(([n,s,r])=>[n,()=>s().localToWorld(Rn(...r))]);!e&&mt>0&&t.push(["\u8FD0\u8F93\u8F66",()=>pt.skid.localToWorld(Rn(0,.44,1.14))]);for(let[n,s]of t){let r=document.createElement("button");r.textContent=n,r.onclick=()=>{if(e){if(n==="B 02"){Bt=_r,dt=Ga(Bt),Gn=!0,$i(!1),bl(),Ft=Tt=yt,Kd(),Ci=!1,gl(),Er="";return}hu(n)}else Ar(pt.selected()===n?"":n,n==="\u710A\u63A5\u673A\u68B0\u81C2"?5:-1)},r.locate=()=>{let a=s();if(!a){r.hidden=!0;return}let o=a.clone().project(ht),c=(1+o.x)*.5*ni.clientWidth,l=(1-o.y)*.5*ni.clientHeight;r.hidden=o.z>1||o.z<0||c<2||c>ni.clientWidth-8||l<30||l>ni.clientHeight-56,r.style.left=Math.min(ni.clientWidth-(n===yt?112:79),Math.max(12,c-(e?n===yt?50:33:0)))+"px",r.style.top=l+(e?n===yt?-42:n==="B 02"?-8:20:0)+"px"},i.append(r)}}async function di(i,e=!1){let t=++fl;wr=!1,mt=(i+6)%6,Bt=0,Rs=0,Sr=0,Cn=0,Gn=!1,nu="",Er="",en=e,Ft=Tt=e?yt:"",dt=null,e&&(Vn=!0,gn=!1,Yi=!1,qa("#wire",!1)),st()&&(Vn=!0),lu(!1),gl();let n=Xa[mt],s="0"+(mt+1);ni.classList.toggle("clear",st()||gn),Ve(".board").classList.toggle("map",st()),tu.textContent="STEP "+s+"  /  06",eu.textContent=n[0],Ve("#partno").textContent=s+" / 06",Ar(),Ve("#task").hidden=!0,Ve("#detail").hidden=!0,Ve("#fact").innerHTML="<span>"+n[3]+"</span><strong>"+n[4]+"</strong>",Wa("nav button").forEach((r,a)=>{r.classList.toggle("active",a===mt),r.setAttribute("aria-current",a===mt?"step":"false")}),Ve("#explode").disabled=mt===1||st(),Ve("#labels").replaceChildren(),Ve("#loading b").textContent=["\u6B63\u5728\u52A0\u8F7D\u8F66\u8EAB\u4E0E\u710A\u81C2","\u6B63\u5728\u52A0\u8F7D\u767D\u8F66\u8EAB","\u6B63\u5728\u52A0\u8F7D\u5185\u9970","\u6B63\u5728\u52A0\u8F7D\u52A8\u529B\u603B\u6210","\u6B63\u5728\u52A0\u8F7D\u8F66\u8F6E","\u6B63\u5728\u52A0\u8F7D\u52A8\u6001\u4EA7\u7EBF"][mt],Ve("#loading").hidden=!1;try{let[r]=await Promise.all([xd,pt.load(mt)]);if(Ji.environment=r,t!==fl)return;st()&&!Ut&&(Ut=Hd(Ji,pt.geo))}catch(r){t===fl&&(Ve("#loading b").textContent="\u6A21\u578B\u8F7D\u5165\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5",Ve("#loading").onclick=()=>di(mt,e),console.error(r));return}Ut&&(Ut.root.visible=st()),st()&&(Ut.style(gn),dt=Ut.update(Bt,Rs,ht.position,!!Tt,Ft)),Ji.environmentIntensity=st()?.91:1.03,fi.shadowMap.enabled=!st(),wr=!0,cu(),Yd(),pt.style(gn),Ve("#loading").hidden=!0,$h=performance.now(),$i(Vn)}Xa.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<span>0"+(e+1)+"</span>"+i[0]+'<i data-icon="next">'+ru("next")+"</i>",t.onclick=()=>di(e),Ve("nav").append(t)});tn("#play",()=>{if(Gn&&st()&&Tt===yt){di(5,!0);return}$i(!Vn)});tn("#next",()=>di(mt+1));tn("#prev",()=>di(mt-1));tn("#tour",()=>{if(en){bl(),$i(!1);return}di(5,!0)});tn("#overview",xl);tn("#explode",()=>lu(!As));tn("#wire",()=>{gn=!gn,ni.classList.toggle("clear",st()||gn),qa("#wire",gn),pt.style(gn),st()&&Ut&&Ut.style(gn)});tn("#pins",()=>{Yi=!Yi,Yd(),!Yi&&!st()&&Ar()});tn("#reset",()=>{st()?en?Tr():xl():(lu(!1),Tr(),Ar())});tn("#selection",()=>Ar());tn("#camera",()=>{if(Ki=(Ki+1)%4,!Ki){Tr();return}Ci=!0,Ve("#camera").textContent=["\u4FEF\u89C6","\u4FA7\u89C6","\u6B63\u89C6","\u659C\u89C6"][Ki];let i=[null,Rn(0,1,.006),Rn(0,st()?.28:.107,1),Rn(1,st()?.25:.107,0)][Ki];ht.position.copy(tt.target).add(i.normalize().multiplyScalar(ou()*(Ki===1?1.14:1))),Cn=0,tt.update()});tn("#plus",()=>{Ci=!0,Cn=qd((Cn||tt.getDistance())*.74)});tn("#minus",()=>{Ci=!0,Cn=qd((Cn||tt.getDistance())/.74)});tn("#about",()=>Ve("#credit").showModal());tn("#close",()=>Ve("#credit").close());tn("#full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("immersive")}});Wa("[data-color]").forEach((i,e)=>i.onclick=()=>{pl=e,Wa("[data-color]").forEach((t,n)=>t.setAttribute("aria-pressed",e===n)),st()&&di(1)});Ve("#time").oninput=i=>{$i(!1),Bt=+i.target.value/1e3*au(),st()&&(Rs=Bt,Gn=Bt===_r,Ci=!1)};tt.addEventListener("start",()=>{Ci=!0,Cn=0});Zi.ondblclick=()=>Ve("#reset").click();var dl;Zi.onpointerdown=i=>{dl=[i.clientX,i.clientY]};Zi.onpointerup=i=>{if(!wr||!dl||Math.hypot(i.clientX-dl[0],i.clientY-dl[1])>5)return;let e=Zi.getBoundingClientRect(),t=new _a;if(t.setFromCamera({x:(i.clientX-e.x)*2/e.width-1,y:1-(i.clientY-e.y)*2/e.height},ht),st()){let a=Ut.pick(t);a?hu(a):!en&&Ft&&xl();return}let n=pt.identify?.(t),s=n?.label||pt.pick(t),r=n?.armIndex??-1;Ar(s===pt.selected()&&ml===r?"":s,r)};addEventListener("keydown",i=>{if(Ve("#credit").open||i.ctrlKey||i.altKey||i.metaKey||i.target===document.activeElement&&i.target.tagName==="INPUT"&&i.key!==" ")return;let e=i.key.toLowerCase(),t={" ":"play",arrowleft:"prev",arrowright:"next",w:"wire",e:"explode",l:"pins",t:"tour",r:"reset"}[e];t?(i.preventDefault(),Ve("#"+t).click()):/^[1-6]$/.test(e)&&di(+e-1)});function Jd(i){requestAnimationFrame(Jd);let e=Math.max(0,Math.min(.38,(i-$h)*.001));if($h=i,!wr)return;let t=au(),n=st();Vn&&!Ve("#credit").open&&(Rs+=e,Bt+=e,Bt>=t&&(n?(Bt=t,Tt===yt&&!Gn&&(Gn=!0,bl(),$i(!1))):Bt%=t));let s=Bt/t;if(Sr+=((As?1:0)-Sr)*(1-Math.exp(-e*6.8)),n&&(dt=Ga(Bt),Tt&&su()),Cn){let a=tt.getDistance(),o=a+(Cn-a)*(1-Math.exp(-e*11));ht.position.sub(tt.target).setLength(o).add(tt.target),Math.abs(a-Cn)<.02&&(Cn=0)}tt.autoRotate=!1,tt.update(e);let r=[mt,fl,gn,Yi,pt.selected(),pl,Math.round(Sr*2e3),Bt,Rs,Ft,Tt,Zi.width,Zi.height,ht.position.x.toFixed(5),ht.position.y.toFixed(5),ht.position.z.toFixed(5)].join("/");if(r!==nu){if(pt.update(mt,s,Sr,gn,pl),wv(mt,ht,gn),n){dt=Ut.update(Bt,Rs,ht.position,!!Tt,Ft||Tt),Tt&&su();let a=tt.getDistance();ht.near=a>64?.7:.065,ht.far=1250,ht.updateProjectionMatrix()}else ht.near!==.025&&(ht.near=.025,ht.far=1e3,ht.updateProjectionMatrix());fi.render(Ji,ht),nu=r}uu();for(let a of Ve("#labels").children)a.locate();Ev.style.setProperty("--p",s*100+"%"),Ve("#time").value=s*1e3,Ve("#seconds").textContent="00:"+String(Math.floor(Bt)).padStart(2,"0")}window.plantDemo={stats:()=>({stage:mt,eye:ht.position.toArray(),target:tt.target.toArray(),triangles:fi.info.render.triangles,explode:As,pins:Yi,wire:gn,ready:wr,t:Bt,playing:Vn,paint:pl,angle:Ki,tour:en,open:Sr,selected:st()?Ft:pt.selected(),distance:tt.getDistance(),follow:Tt,done:Gn,journey:dt&&st()?{id:yt,t:dt.t,x:dt.x,z:dt.z,y:dt.y,heading:dt.heading,task:dt.task,step:dt.step,progress:dt.progress,paint:dt.opt.paint,height:dt.opt.height,gap:dt.opt.gap,carrier:dt.opt.carrier,parked:dt.parked,slot:"B02",agv:Ut.focus(kn)?.p.toArray(),line:Ut.focus("SD5-21001")?.p.toArray(),shuttle:Ut.focus("AGV 01")?.p.toArray()}:null})};di(0);requestAnimationFrame(Jd);})();
