(()=>{var Dn=["./assets/0.webp?v=6787e637fa4d","./assets/1.webp?v=e2da13075348","./assets/2.webp?v=1f281277c6f6","./assets/3.webp?v=ff1b3c8462a9"];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bl=0,oc=1,Pl=2;var ac=1,da=2,mi=3,Ri=0,An=1,rn=2,gi=0,ds=1,fc=2,cc=3,lc=4,Dl=5,Ji=100,Fl=101,Ll=102,Nl=103,Hl=104,Ul=200,Ol=201,Gl=202,zl=203,zo=204,ko=205,kl=206,Xl=207,Vl=208,Yl=209,Wl=210,Kl=211,ql=212,Zl=213,Jl=214,pa=0,ma=1,ga=2,ps=3,xa=4,_a=5,ya=6,va=7,hc=0,jl=1,$l=2,Li=0,Ql=1,eh=2,th=3,ba=4,nh=5,ih=6,sh=7;var uc=300,ys=301,vs=302,Ma=303,Sa=304,bs=306,ui=1e3,hi=1001,Xo=1002,In=1003,rh=1004;var to=1005;var jt=1006,Aa=1007;var Pn=1008;var si=1009,dc=1010,pc=1011,nr=1012,Ca=1013,ss=1014,xi=1015,Ni=1016,Ta=1017,wa=1018,ir=1020,mc=35902,gc=35899,xc=1021,_c=1022,ln=1023,Vs=1026,sr=1027,no=1028,Ea=1029,Ia=1030,Ra=1031;var Ba=1033,io=33776,so=33777,ro=33778,oo=33779,Pa=35840,Da=35841,Fa=35842,La=35843,Na=36196,Ha=37492,Ua=37496,Oa=37808,Ga=37809,za=37810,ka=37811,Xa=37812,Va=37813,Ya=37814,Wa=37815,Ka=37816,qa=37817,Za=37818,Ja=37819,ja=37820,$a=37821,Qa=36492,ef=36494,tf=36495,nf=36283,sf=36284,rf=36285,of=36286;var Ir=2300,Vo=2301,Go=2302,qf=2400,Zf=2401,Jf=2402;var oh=3200,ah=3201;var yc=0,fh=1,Hi="",Nn="srgb",ms="srgb-linear",Rr="linear",Nt="srgb";var us=7680;var jf=519,ch=512,lh=513,hh=514,vc=515,uh=516,dh=517,ph=518,mh=519,$f=35044;var bc="300 es",ei=2e3,Br=2001;function Mc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Pr("canvas");return i.style.display="block",i}var rl={},Ys=null;function Sc(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function gt(...i){let e="THREE."+i.shift();Ys?Ys("warn",e,...i):console.warn(e,...i)}function wt(...i){let e="THREE."+i.shift();Ys?Ys("error",e,...i):console.error(e,...i)}function Ws(...i){let e=i.join(" ");e in rl||(rl[e]=!0,gt(...i))}function xh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ol=1234567,Cr=Math.PI/180,Ks=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function gu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xu(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function _u(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function yu(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Su(i,e){return i+Math.random()*(e-i)}function Au(i){return i*(.5-Math.random())}function Cu(i){i!==void 0&&(ol=i);let e=ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tu(i){return i*Cr}function wu(i){return i*Ks}function Eu(i){return(i&i-1)===0&&i!==0}function Iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),f=o(t/2),c=r((e+n)/2),l=o((e+n)/2),h=r((e-n)/2),m=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*l,f*h,f*m,a*c);break;case"YZY":i.set(f*m,a*l,f*h,a*c);break;case"ZXZ":i.set(f*h,f*m,a*l,a*c);break;case"XZX":i.set(a*l,f*x,f*d,a*c);break;case"YXY":i.set(f*d,a*l,f*x,a*c);break;case"ZYZ":i.set(f*x,f*d,a*l,a*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ui={DEG2RAD:Cr,RAD2DEG:Ks,generateUUID:Ms,clamp:Et,euclideanModulo:Ac,mapLinear:gu,inverseLerp:xu,lerp:Tr,damp:_u,pingpong:yu,smoothstep:vu,smootherstep:bu,randInt:Mu,randFloat:Su,randFloatSpread:Au,seededRandom:Cu,degToRad:Tu,radToDeg:wu,isPowerOfTwo:Eu,ceilPowerOfTwo:Iu,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:Bu,normalize:bn,denormalize:ks},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let f=n[s+0],c=n[s+1],l=n[s+2],h=n[s+3],m=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a<=0){e[t+0]=f,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(a>=1){e[t+0]=m,e[t+1]=d,e[t+2]=x,e[t+3]=_;return}if(h!==_||f!==m||c!==d||l!==x){let g=f*m+c*d+l*x+h*_;g<0&&(m=-m,d=-d,x=-x,_=-_,g=-g);let p=1-a;if(g<.9995){let A=Math.acos(g),S=Math.sin(A);p=Math.sin(p*A)/S,a=Math.sin(a*A)/S,f=f*p+m*a,c=c*p+d*a,l=l*p+x*a,h=h*p+_*a}else{f=f*p+m*a,c=c*p+d*a,l=l*p+x*a,h=h*p+_*a;let A=1/Math.sqrt(f*f+c*c+l*l+h*h);f*=A,c*=A,l*=A,h*=A}}e[t]=f,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],f=n[s+1],c=n[s+2],l=n[s+3],h=r[o],m=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+l*h+f*d-c*m,e[t+1]=f*x+l*m+c*h-a*d,e[t+2]=c*x+l*d+a*m-f*h,e[t+3]=l*x-a*h-f*m-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,f=Math.sin,c=a(n/2),l=a(s/2),h=a(r/2),m=f(n/2),d=f(s/2),x=f(r/2);switch(o){case"XYZ":this._x=m*l*h+c*d*x,this._y=c*d*h-m*l*x,this._z=c*l*x+m*d*h,this._w=c*l*h-m*d*x;break;case"YXZ":this._x=m*l*h+c*d*x,this._y=c*d*h-m*l*x,this._z=c*l*x-m*d*h,this._w=c*l*h+m*d*x;break;case"ZXY":this._x=m*l*h-c*d*x,this._y=c*d*h+m*l*x,this._z=c*l*x+m*d*h,this._w=c*l*h-m*d*x;break;case"ZYX":this._x=m*l*h-c*d*x,this._y=c*d*h+m*l*x,this._z=c*l*x-m*d*h,this._w=c*l*h+m*d*x;break;case"YZX":this._x=m*l*h+c*d*x,this._y=c*d*h+m*l*x,this._z=c*l*x-m*d*h,this._w=c*l*h-m*d*x;break;case"XZY":this._x=m*l*h-c*d*x,this._y=c*d*h-m*l*x,this._z=c*l*x+m*d*h,this._w=c*l*h+m*d*x;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],f=t[9],c=t[2],l=t[6],h=t[10],m=n+a+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(l-f)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(l-f)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(f+l)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(f+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,f=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*f,this._y=s*l+o*f+r*a-n*c,this._z=r*l+o*c+n*f-s*a,this._w=o*l-n*a-s*f-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let f=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);f=Math.sin(f*c)/l,t=Math.sin(t*c)/l,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+o*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+r*t,this._w=this._w*f+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,f=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+f*c+o*h-a*l,this.y=n+f*l+a*c-r*h,this.z=s+f*h+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,f=t.z;return this.x=s*f-r*a,this.y=r*o-n*f,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sf=new k,al=new ti,Mt=class i{constructor(e,t,n,s,r,o,a,f,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,c)}set(e,t,n,s,r,o,a,f,c){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=f,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],f=n[6],c=n[1],l=n[4],h=n[7],m=n[2],d=n[5],x=n[8],_=s[0],g=s[3],p=s[6],A=s[1],S=s[4],T=s[7],D=s[2],w=s[5],F=s[8];return r[0]=o*_+a*A+f*D,r[3]=o*g+a*S+f*w,r[6]=o*p+a*T+f*F,r[1]=c*_+l*A+h*D,r[4]=c*g+l*S+h*w,r[7]=c*p+l*T+h*F,r[2]=m*_+d*A+x*D,r[5]=m*g+d*S+x*w,r[8]=m*p+d*T+x*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*f+s*r*c-s*o*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8],h=l*o-a*c,m=a*f-l*r,d=c*r-o*f,x=t*h+n*m+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*c-l*n)*_,e[2]=(a*n-s*o)*_,e[3]=m*_,e[4]=(l*t-s*f)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*f-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let f=Math.cos(r),c=Math.sin(r);return this.set(n*f,n*c,-n*(f*o+c*a)+o+e,-s*c,s*f,-s*(-c*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Af.makeScale(e,t)),this}rotate(e){return this.premultiply(Af.makeRotation(-e)),this}translate(e,t){return this.premultiply(Af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Af=new Mt,fl=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:fl,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:fl,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Pt=Pu();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Pr("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Du=0,qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cf(s[o].image)):r.push(Cf(s[o]))}else r=Cf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Fu=0,Tf=new k,Rn=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=jt,o=Pn,a=ln,f=si,c=i.DEFAULT_ANISOTROPY,l=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ms(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=f,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=uc;Rn.DEFAULT_ANISOTROPY=1;var kt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,f=e.elements,c=f[0],l=f[4],h=f[8],m=f[1],d=f[5],x=f[9],_=f[2],g=f[6],p=f[10];if(Math.abs(l-m)<.01&&Math.abs(h-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(l+m)<.1&&Math.abs(h+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,T=(d+1)/2,D=(p+1)/2,w=(l+m)/4,F=(h+_)/4,O=(x+g)/4;return S>T&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=F/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=O/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=F/r,s=O/r),this.set(n,s,r,t),this}let A=Math.sqrt((g-x)*(g-x)+(h-_)*(h-_)+(m-l)*(m-l));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(h-_)/A,this.z=(m-l)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),vo.subVectors(this.max,vr),Bs.subVectors(e.a,vr),Ps.subVectors(e.b,vr),Ds.subVectors(e.c,vr),Xi.subVectors(Ps,Bs),Vi.subVectors(Ds,Ps),fs.subVectors(Bs,Ds);let t=[0,-Xi.z,Xi.y,0,-Vi.z,Vi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,Vi.z,0,-Vi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-Vi.y,Vi.x,0,-fs.y,fs.x,0];return!wf(t,Bs,Ps,Ds,vo)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,Bs,Ps,Ds,vo))?!1:(bo.crossVectors(Xi,Vi),t=[bo.x,bo.y,bo.z],wf(t,Bs,Ps,Ds,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,yo=new Vn,Bs=new k,Ps=new k,Ds=new k,Xi=new k,Vi=new k,fs=new k,vr=new k,vo=new k,bo=new k,cs=new k;function wf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),f=e.dot(cs),c=t.dot(cs),l=n.dot(cs);if(Math.max(-Math.max(f,c,l),Math.min(f,c,l))>a)return!1}return!0}var Lu=new Vn,br=new k,Ef=new k,Zs=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Ef)),this.expandByPoint(br.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new k,If=new k,Mo=new k,Yi=new k,Rf=new k,So=new k,Bf=new k,Fr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){If.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(If);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=Yi.dot(this.direction),f=-Yi.dot(Mo),c=Yi.lengthSq(),l=Math.abs(1-o*o),h,m,d,x;if(l>0)if(h=o*f-a,m=o*a-f,x=r*l,h>=0)if(m>=-x)if(m<=x){let _=1/l;h*=_,m*=_,d=h*(h+o*m+2*a)+m*(o*h+m+2*f)+c}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*f)+c;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*f)+c;else m<=-x?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-f),r),d=-h*h+m*(m+2*f)+c):m<=x?(h=0,m=Math.min(Math.max(-r,-f),r),d=m*(m+2*f)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-f),r),d=-h*h+m*(m+2*f)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*f)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(If).addScaledVector(Mo,m),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,f=n+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,f,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),l>=0?(r=(e.min.y-m.y)*l,o=(e.max.y-m.y)*l):(r=(e.max.y-m.y)*l,o=(e.min.y-m.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,f=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,f=(e.min.z-m.z)*h),n>f||a>s)||((a>n||n!==n)&&(n=a),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){Rf.subVectors(t,e),So.subVectors(n,e),Bf.crossVectors(Rf,So);let o=this.direction.dot(Bf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let f=a*this.direction.dot(So.crossVectors(Yi,So));if(f<0)return null;let c=a*this.direction.dot(Rf.cross(Yi));if(c<0||f+c>o)return null;let l=-a*Yi.dot(Bf);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(e,t,n,s,r,o,a,f,c,l,h,m,d,x,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,f,c,l,h,m,d,x,_,g)}set(e,t,n,s,r,o,a,f,c,l,h,m,d,x,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=f,p[2]=c,p[6]=l,p[10]=h,p[14]=m,p[3]=d,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),f=Math.cos(s),c=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*l,d=o*h,x=a*l,_=a*h;t[0]=f*l,t[4]=-f*h,t[8]=c,t[1]=d+x*c,t[5]=m-_*c,t[9]=-a*f,t[2]=_-m*c,t[6]=x+d*c,t[10]=o*f}else if(e.order==="YXZ"){let m=f*l,d=f*h,x=c*l,_=c*h;t[0]=m+_*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=d*a-x,t[6]=_+m*a,t[10]=o*f}else if(e.order==="ZXY"){let m=f*l,d=f*h,x=c*l,_=c*h;t[0]=m-_*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*l,t[9]=_-m*a,t[2]=-o*c,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){let m=o*l,d=o*h,x=a*l,_=a*h;t[0]=f*l,t[4]=x*c-d,t[8]=m*c+_,t[1]=f*h,t[5]=_*c+m,t[9]=d*c-x,t[2]=-c,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){let m=o*f,d=o*c,x=a*f,_=a*c;t[0]=f*l,t[4]=_-m*h,t[8]=x*h+d,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=d*h+x,t[10]=m-_*h}else if(e.order==="XZY"){let m=o*f,d=o*c,x=a*f,_=a*c;t[0]=f*l,t[4]=-h,t[8]=c*l,t[1]=m*h+_,t[5]=o*l,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*l,t[10]=_*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nu,e,Hu)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Wi.crossVectors(n,Fn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Wi.crossVectors(n,Fn)),Wi.normalize(),Ao.crossVectors(Fn,Wi),s[0]=Wi.x,s[4]=Ao.x,s[8]=Fn.x,s[1]=Wi.y,s[5]=Ao.y,s[9]=Fn.y,s[2]=Wi.z,s[6]=Ao.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],f=n[8],c=n[12],l=n[1],h=n[5],m=n[9],d=n[13],x=n[2],_=n[6],g=n[10],p=n[14],A=n[3],S=n[7],T=n[11],D=n[15],w=s[0],F=s[4],O=s[8],C=s[12],M=s[1],N=s[5],Z=s[9],z=s[13],ie=s[2],ce=s[6],ne=s[10],Ie=s[14],he=s[3],De=s[7],Le=s[11],Te=s[15];return r[0]=o*w+a*M+f*ie+c*he,r[4]=o*F+a*N+f*ce+c*De,r[8]=o*O+a*Z+f*ne+c*Le,r[12]=o*C+a*z+f*Ie+c*Te,r[1]=l*w+h*M+m*ie+d*he,r[5]=l*F+h*N+m*ce+d*De,r[9]=l*O+h*Z+m*ne+d*Le,r[13]=l*C+h*z+m*Ie+d*Te,r[2]=x*w+_*M+g*ie+p*he,r[6]=x*F+_*N+g*ce+p*De,r[10]=x*O+_*Z+g*ne+p*Le,r[14]=x*C+_*z+g*Ie+p*Te,r[3]=A*w+S*M+T*ie+D*he,r[7]=A*F+S*N+T*ce+D*De,r[11]=A*O+S*Z+T*ne+D*Le,r[15]=A*C+S*z+T*Ie+D*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],f=e[9],c=e[13],l=e[2],h=e[6],m=e[10],d=e[14],x=e[3],_=e[7],g=e[11],p=e[15];return x*(+r*f*h-s*c*h-r*a*m+n*c*m+s*a*d-n*f*d)+_*(+t*f*d-t*c*m+r*o*m-s*o*d+s*c*l-r*f*l)+g*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*l-n*c*l)+p*(-s*a*l-t*f*h+t*a*m+s*o*h-n*o*m+n*f*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],f=e[6],c=e[7],l=e[8],h=e[9],m=e[10],d=e[11],x=e[12],_=e[13],g=e[14],p=e[15],A=h*g*c-_*m*c+_*f*d-a*g*d-h*f*p+a*m*p,S=x*m*c-l*g*c-x*f*d+o*g*d+l*f*p-o*m*p,T=l*_*c-x*h*c+x*a*d-o*_*d-l*a*p+o*h*p,D=x*h*f-l*_*f-x*a*m+o*_*m+l*a*g-o*h*g,w=t*A+n*S+s*T+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/w;return e[0]=A*F,e[1]=(_*m*r-h*g*r-_*s*d+n*g*d+h*s*p-n*m*p)*F,e[2]=(a*g*r-_*f*r+_*s*c-n*g*c-a*s*p+n*f*p)*F,e[3]=(h*f*r-a*m*r-h*s*c+n*m*c+a*s*d-n*f*d)*F,e[4]=S*F,e[5]=(l*g*r-x*m*r+x*s*d-t*g*d-l*s*p+t*m*p)*F,e[6]=(x*f*r-o*g*r-x*s*c+t*g*c+o*s*p-t*f*p)*F,e[7]=(o*m*r-l*f*r+l*s*c-t*m*c-o*s*d+t*f*d)*F,e[8]=T*F,e[9]=(x*h*r-l*_*r-x*n*d+t*_*d+l*n*p-t*h*p)*F,e[10]=(o*_*r-x*a*r+x*n*c-t*_*c-o*n*p+t*a*p)*F,e[11]=(l*a*r-o*h*r-l*n*c+t*h*c+o*n*d-t*a*d)*F,e[12]=D*F,e[13]=(l*_*s-x*h*s+x*n*m-t*_*m-l*n*g+t*h*g)*F,e[14]=(x*a*s-o*_*s-x*n*f+t*_*f+o*n*g-t*a*g)*F,e[15]=(o*h*s-l*a*s+l*n*f-t*h*f-o*n*m+t*a*m)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,f=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*f,c*f+s*a,0,c*a+s*f,l*a+n,l*f-s*o,0,c*f-s*a,l*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,f=t._w,c=r+r,l=o+o,h=a+a,m=r*c,d=r*l,x=r*h,_=o*l,g=o*h,p=a*h,A=f*c,S=f*l,T=f*h,D=n.x,w=n.y,F=n.z;return s[0]=(1-(_+p))*D,s[1]=(d+T)*D,s[2]=(x-S)*D,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(m+p))*w,s[6]=(g+A)*w,s[7]=0,s[8]=(x+S)*F,s[9]=(g-A)*F,s[10]=(1-(m+_))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,l=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=l,$n.elements[5]*=l,$n.elements[6]*=l,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,f=!1){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(f)x=r/(o-r),_=o*r/(o-r);else if(a===ei)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Br)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,f=!1){let c=this.elements,l=2/(t-e),h=2/(n-s),m=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(f)x=1/(o-r),_=o/(o-r);else if(a===ei)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Br)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new k,$n=new Wt,Nu=new k(0,0,0),Hu=new k(1,1,1),Wi=new k,Ao=new k,Fn=new k,ll=new Wt,hl=new ti,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],f=s[1],c=s[5],l=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uu=0,ul=new k,Ls=new ti,Ti=new Wt,Co=new k,Mr=new k,Ou=new k,Gu=new ti,dl=new k(1,0,0),pl=new k(0,1,0),ml=new k(0,0,1),gl={type:"added"},zu={type:"removed"},Ns={type:"childadded",child:null},Pf={type:"childremoved",child:null},_n=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ni,n=new ti,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Mt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Mr,Co,this.up):Ti.lookAt(Co,Mr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zu),Pf.child=e,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let f=a.shapes;if(Array.isArray(f))for(let c=0,l=f.length;c<l;c++){let h=f[c];r(e.shapes,h)}else r(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let f=0,c=this.material.length;f<c;f++)a.push(r(e.materials,this.material[f]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let f=this.animations[a];s.animations.push(r(e.animations,f))}}if(t){let a=o(e.geometries),f=o(e.materials),c=o(e.textures),l=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),f.length>0&&(n.materials=f),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let f=[];for(let c in a){let l=a[c];delete l.metadata,f.push(l)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new k(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new k,wi=new k,Df=new k,Ei=new k,Hs=new k,Us=new k,xl=new k,Ff=new k,Lf=new k,Nf=new k,Hf=new kt,Uf=new kt,Of=new kt,Zi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),wi.subVectors(n,t),Df.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(wi),f=Qn.dot(Df),c=wi.dot(wi),l=wi.dot(Df),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,d=(c*f-a*l)*m,x=(o*l-a*f)*m;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,f){return this.getBarycoord(e,t,n,s,Ei)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,Ei.x),f.addScaledVector(o,Ei.y),f.addScaledVector(a,Ei.z),f)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hf.setScalar(0),Uf.setScalar(0),Of.setScalar(0),Hf.fromBufferAttribute(e,t),Uf.fromBufferAttribute(e,n),Of.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hf,r.x),o.addScaledVector(Uf,r.y),o.addScaledVector(Of,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),wi.subVectors(e,t),Qn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Us.subVectors(r,n),Ff.subVectors(e,n);let f=Hs.dot(Ff),c=Us.dot(Ff);if(f<=0&&c<=0)return t.copy(n);Lf.subVectors(e,s);let l=Hs.dot(Lf),h=Us.dot(Lf);if(l>=0&&h<=l)return t.copy(s);let m=f*h-l*c;if(m<=0&&f>=0&&l<=0)return o=f/(f-l),t.copy(n).addScaledVector(Hs,o);Nf.subVectors(e,r);let d=Hs.dot(Nf),x=Us.dot(Nf);if(x>=0&&d<=x)return t.copy(r);let _=d*c-f*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Us,a);let g=l*x-d*h;if(g<=0&&h-l>=0&&d-x>=0)return xl.subVectors(r,s),a=(h-l)/(h-l+(d-x)),t.copy(s).addScaledVector(xl,a);let p=1/(g+_+m);return o=_*p,a=m*p,t.copy(n).addScaledVector(Hs,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},To={h:0,s:0,l:0};function Gf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Ac(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gf(o,r,e+1/3),this.g=Gf(o,r,e),this.b=Gf(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=_h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Pt.workingToColorSpace(gn.copy(this),e),Math.round(Et(gn.r*255,0,255))*65536+Math.round(Et(gn.g*255,0,255))*256+Math.round(Et(gn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),f,c,l=(a+o)/2;if(a===o)f=0,c=0;else{let h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:f=(s-r)/h+(s<r?6:0);break;case s:f=(r-n)/h+2;break;case r:f=(n-s)/h+4;break}f/=6}return e.h=f,e.s=c,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Nn){Pt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(To);let n=Tr(Ki.h,To.h,t),s=Tr(Ki.s,To.s,t),r=Tr(Ki.l,To.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Rt;Rt.NAMES=_h;var ku=0,ji=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=ds,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=ko,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let f=r[a];delete f.metadata,o.push(f)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new k,wo=new Oe,Xu=0,hn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$f,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ks(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$f&&(e.usage=this.usage),e}};var Lr=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vu=0,kn=new Wt,zf=new _n,Os=new k,Ln=new Vn,Sr=new Vn,cn=new k,Ut=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mc(e)?Nr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Ln.min,Sr.min),Ln.expandByPoint(cn),cn.addVectors(Ln.max,Sr.max),Ln.expandByPoint(cn)):(Ln.expandByPoint(Sr.min),Ln.expandByPoint(Sr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],f=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)cn.fromBufferAttribute(a,c),f&&(Os.fromBufferAttribute(e,c),cn.add(Os)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],f=[];for(let O=0;O<n.count;O++)a[O]=new k,f[O]=new k;let c=new k,l=new k,h=new k,m=new Oe,d=new Oe,x=new Oe,_=new k,g=new k;function p(O,C,M){c.fromBufferAttribute(n,O),l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),m.fromBufferAttribute(r,O),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,M),l.sub(c),h.sub(c),d.sub(m),x.sub(m);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(_.copy(l).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(N),g.copy(h).multiplyScalar(d.x).addScaledVector(l,-x.x).multiplyScalar(N),a[O].add(_),a[C].add(_),a[M].add(_),f[O].add(g),f[C].add(g),f[M].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,C=A.length;O<C;++O){let M=A[O],N=M.start,Z=M.count;for(let z=N,ie=N+Z;z<ie;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new k,T=new k,D=new k,w=new k;function F(O){D.fromBufferAttribute(s,O),w.copy(D);let C=a[O];S.copy(C),S.sub(D.multiplyScalar(D.dot(C))).normalize(),T.crossVectors(w,C);let N=T.dot(f[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,N)}for(let O=0,C=A.length;O<C;++O){let M=A[O],N=M.start,Z=M.count;for(let z=N,ie=N+Z;z<ie;z+=3)F(e.getX(z+0)),F(e.getX(z+1)),F(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new k,r=new k,o=new k,a=new k,f=new k,c=new k,l=new k,h=new k;if(e)for(let m=0,d=e.count;m<d;m+=3){let x=e.getX(m+0),_=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,x),f.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(l),f.add(l),c.add(l),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,f.x,f.y,f.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(m+0,l.x,l.y,l.z),n.setXYZ(m+1,l.x,l.y,l.z),n.setXYZ(m+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,f){let c=a.array,l=a.itemSize,h=a.normalized,m=new c.constructor(f.length*l),d=0,x=0;for(let _=0,g=f.length;_<g;_++){a.isInterleavedBufferAttribute?d=f[_]*a.data.stride+a.offset:d=f[_]*l;for(let p=0;p<l;p++)m[x++]=c[d++]}return new hn(m,l,h)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let f=s[a],c=e(f,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let f=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let m=c[l],d=e(m,n);f.push(d)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,f=o.length;a<f;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let c=n[f];e.data.attributes[f]=c.toJSON(e.data)}let s={},r=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],l=[];for(let h=0,m=c.length;h<m;h++){let d=c[h];l.push(d.toJSON(e.data))}l.length>0&&(s[f]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],h=r[c];for(let m=0,d=h.length;m<d;m++)l.push(h[m].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=new Wt,ls=new Fr,Eo=new Zs,yl=new k,Io=new k,Ro=new k,Bo=new k,kf=new k,Po=new k,vl=new k,Do=new k,tn=class extends _n{constructor(e=new Ut,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let f=0,c=r.length;f<c;f++){let l=a[f],h=r[f];l!==0&&(kf.fromBufferAttribute(h,e),o?Po.addScaledVector(kf,l):Po.addScaledVector(kf.sub(t),l))}t.add(Po)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Eo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Eo,yl)===null||ls.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(_l.copy(r).invert(),ls.copy(e.ray).applyMatrix4(_l),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,f=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let T=A,D=S;T<D;T+=3){let w=a.getX(T),F=a.getX(T+1),O=a.getX(T+2);s=Fo(this,p,e,n,c,l,h,w,F,O),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=a.getX(g),S=a.getX(g+1),T=a.getX(g+2);s=Fo(this,o,e,n,c,l,h,A,S,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),S=Math.min(f.count,Math.min(g.start+g.count,d.start+d.count));for(let T=A,D=S;T<D;T+=3){let w=T,F=T+1,O=T+2;s=Fo(this,p,e,n,c,l,h,w,F,O),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(f.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=g,S=g+1,T=g+2;s=Fo(this,o,e,n,c,l,h,A,S,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yu(i,e,t,n,s,r,o,a){let f;if(e.side===An?f=n.intersectTriangle(o,r,s,!0,a):f=n.intersectTriangle(s,r,o,e.side===Ri,a),f===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function Fo(i,e,t,n,s,r,o,a,f,c){i.getVertexPosition(a,Io),i.getVertexPosition(f,Ro),i.getVertexPosition(c,Bo);let l=Yu(i,e,t,n,Io,Ro,Bo,vl);if(l){let h=new k;Zi.getBarycoord(vl,Io,Ro,Bo,h),s&&(l.uv=Zi.getInterpolatedAttribute(s,a,f,c,h,new Oe)),r&&(l.uv1=Zi.getInterpolatedAttribute(r,a,f,c,h,new Oe)),o&&(l.normal=Zi.getInterpolatedAttribute(o,a,f,c,h,new k),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let m={a,b:f,c,normal:new k,materialIndex:0};Zi.getNormal(Io,Ro,Bo,m.normal),l.face=m,l.barycoord=h}return l}var un=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let f=[],c=[],l=[],h=[],m=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(h,2));function x(_,g,p,A,S,T,D,w,F,O,C){let M=T/F,N=D/O,Z=T/2,z=D/2,ie=w/2,ce=F+1,ne=O+1,Ie=0,he=0,De=new k;for(let Le=0;Le<ne;Le++){let Te=Le*N-z;for(let Pe=0;Pe<ce;Pe++){let He=Pe*M-Z;De[_]=He*A,De[g]=Te*S,De[p]=ie,c.push(De.x,De.y,De.z),De[_]=0,De[g]=0,De[p]=w>0?1:-1,l.push(De.x,De.y,De.z),h.push(Pe/F),h.push(1-Le/O),Ie+=1}}for(let Le=0;Le<O;Le++)for(let Te=0;Te<F;Te++){let Pe=m+Te+ce*Le,He=m+Te+ce*(Le+1),Ge=m+(Te+1)+ce*(Le+1),rt=m+(Te+1)+ce*Le;f.push(Pe,He,rt),f.push(He,Ge,rt),he+=6}a.addGroup(d,he,C),d+=he,m+=Ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Wu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var yh={clone:Ss,merge:yn},Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new k,bl=new Oe,Ml=new Oe,xn=class extends Hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,bl,Ml),t.subVectors(Ml,bl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/f,t-=o.offsetY*n/c,s*=o.width/f,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,zs=1,qo=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Gs,zs,e,t);s.layers=this.layers,this.add(s);let r=new xn(Gs,zs,e,t);r.layers=this.layers,this.add(r);let o=new xn(Gs,zs,e,t);o.layers=this.layers,this.add(o);let a=new xn(Gs,zs,e,t);a.layers=this.layers,this.add(a);let f=new xn(Gs,zs,e,t);f.layers=this.layers,this.add(f);let c=new xn(Gs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,f]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,f,c,l]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(h,m,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ur=class extends Rn{constructor(e=[],t=ys,n,s,r,o,a,f,c,l){super(e,t,n,s,r,o,a,f,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:gi});r.uniforms.tEquirect.value=t;let o=new tn(s,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=jt),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=l.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&m>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return a!==null&&(a.visible=s!==null),f!==null&&(f.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $s=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Yn=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,f,c=In,l=In,h,m){super(null,o,a,f,c,l,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xf=new k,Ju=new k,ju=new Mt,li=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xf.subVectors(n,t).cross(Ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ju.getNormalMatrix(e),s=this.coplanarPoint(Xf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Zs,$u=new Oe(.5,.5),Lo=new k,Qs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],f=r[2],c=r[3],l=r[4],h=r[5],m=r[6],d=r[7],x=r[8],_=r[9],g=r[10],p=r[11],A=r[12],S=r[13],T=r[14],D=r[15];if(s[0].setComponents(c-o,d-l,p-x,D-A).normalize(),s[1].setComponents(c+o,d+l,p+x,D+A).normalize(),s[2].setComponents(c+a,d+h,p+_,D+S).normalize(),s[3].setComponents(c-a,d-h,p-_,D-S).normalize(),n)s[4].setComponents(f,m,g,T).normalize(),s[5].setComponents(c-f,d-m,p-g,D-T).normalize();else if(s[4].setComponents(c-f,d-m,p-g,D-T).normalize(),t===ei)s[5].setComponents(c+f,d+m,p+g,D+T).normalize();else if(t===Br)s[5].setComponents(f,m,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=$u.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends Rn{constructor(e,t,n=ss,s,r,o,a=In,f=In,c,l=Vs,h=1){if(l!==Vs&&l!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:h};super(m,s,r,o,a,f,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gr=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pi=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:f};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],m=[],d=[],x=0,_=[],g=n/2,p=0;A(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(l),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(d,2));function A(){let T=new k,D=new k,w=0,F=(t-e)/n;for(let O=0;O<=r;O++){let C=[],M=O/r,N=M*(t-e)+e;for(let Z=0;Z<=s;Z++){let z=Z/s,ie=z*f+a,ce=Math.sin(ie),ne=Math.cos(ie);D.x=N*ce,D.y=-M*n+g,D.z=N*ne,h.push(D.x,D.y,D.z),T.set(ce,F,ne).normalize(),m.push(T.x,T.y,T.z),d.push(z,1-M),C.push(x++)}_.push(C)}for(let O=0;O<s;O++)for(let C=0;C<r;C++){let M=_[C][O],N=_[C+1][O],Z=_[C+1][O+1],z=_[C][O+1];(e>0||C!==0)&&(l.push(M,N,z),w+=3),(t>0||C!==r-1)&&(l.push(N,Z,z),w+=3)}c.addGroup(p,w,0),p+=w}function S(T){let D=x,w=new Oe,F=new k,O=0,C=T===!0?e:t,M=T===!0?1:-1;for(let Z=1;Z<=s;Z++)h.push(0,g*M,0),m.push(0,M,0),d.push(.5,.5),x++;let N=x;for(let Z=0;Z<=s;Z++){let ie=Z/s*f+a,ce=Math.cos(ie),ne=Math.sin(ie);F.x=C*ne,F.y=g*M,F.z=C*ce,h.push(F.x,F.y,F.z),m.push(0,M,0),w.x=ce*.5+.5,w.y=ne*.5*M+.5,d.push(w.x,w.y),x++}for(let Z=0;Z<s;Z++){let z=D+Z,ie=N+Z;T===!0?l.push(ie,ie+1,z):l.push(ie+1,ie,z),O+=3}c.addGroup(p,O,T===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,f=r-1,c;for(;a<=f;)if(s=Math.floor(a+(f-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);let l=n[s],m=n[s+1]-l,d=(o-l)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),f=t||(o.isVector2?new Oe:new k);return f.copy(a).sub(o).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,f=new Wt;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(f.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(f.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},er=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=f}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,f=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=f-this.aX,d=c-this.aY;f=m*l-d*h+this.aX,c=m*h+d*l+this.aY}return n.set(f,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let i=0,e=0,t=0,n=0;function s(r,o,a,f){i=r,e=a,t=-3*r+3*o-2*a-f,n=2*r-2*o+a+f}return{initCatmullRom:function(r,o,a,f,c){s(o,a,c*(a-r),c*(f-o))},initNonuniformCatmullRom:function(r,o,a,f,c,l,h){let m=(o-r)/c-(a-r)/(c+l)+(a-o)/l,d=(a-o)/l-(f-o)/(l+h)+(f-a)/h;m*=l,d*=l,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var No=new k,Vf=new Tc,Yf=new Tc,Wf=new Tc,Wn=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),f=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:f===0&&a===r-1&&(a=r-2,f=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),c=No);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=No),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(l),d);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Vf.initNonuniformCatmullRom(c.x,h.x,m.x,l.x,x,_,g),Yf.initNonuniformCatmullRom(c.y,h.y,m.y,l.y,x,_,g),Wf.initNonuniformCatmullRom(c.z,h.z,m.z,l.z,x,_,g)}else this.curveType==="catmullrom"&&(Vf.initCatmullRom(c.x,h.x,m.x,l.x,this.tension),Yf.initCatmullRom(c.y,h.y,m.y,l.y,this.tension),Wf.initCatmullRom(c.z,h.z,m.z,l.z,this.tension));return n.set(Vf.calc(f),Yf.calc(f),Wf.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,f=i*a;return(2*t-2*n+r+o)*f+(-3*t+3*n-2*r-o)*a+r*i+t}function Qu(i,e){let t=1-i;return t*t*e}function ed(i,e){return 2*(1-i)*i*e}function td(i,e){return i*i*e}function wr(i,e,t,n){return Qu(i,e)+ed(i,t)+td(i,n)}function nd(i,e){let t=1-i;return t*t*t*e}function id(i,e){let t=1-i;return 3*t*t*i*e}function sd(i,e){return 3*(1-i)*i*i*e}function rd(i,e){return i*i*i*e}function Er(i,e,t,n,s){return nd(i,e)+id(i,t)+sd(i,n)+rd(i,s)}var zr=class extends Un{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Un{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y),Er(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends Un{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Un{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Un{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Un{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y),wr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,f=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Sl(a,f.x,c.x,l.x,h.x),Sl(a,f.y,c.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Wn,CubicBezierCurve:zr,CubicBezierCurve3:jo,EllipseCurve:er,LineCurve:kr,LineCurve3:$o,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:Vr,SplineCurve:Yr}),ea=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],f=a.getLength(),c=f===0?0:1-o/f;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,f=o.getPoints(a);for(let c=0;c<f.length;c++){let l=f[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}},Sn=class extends ea{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xr(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new zr(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+a,t+f,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,f){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,f),this}absellipse(e,t,n,s,r,o,a,f){let c=new er(e,t,n,s,r,o,a,f);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ot=class extends Sn{constructor(e){super(e),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sn().fromJSON(s))}return this}};function od(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,f,c;if(n&&(r=hd(i,e,r,t)),i.length>80*t){a=i[0],f=i[1];let l=a,h=f;for(let m=t;m<s;m+=t){let d=i[m],x=i[m+1];d<a&&(a=d),x<f&&(f=x),d>l&&(l=d),x>h&&(h=x)}c=Math.max(l-a,h-f),c=c!==0?32767/c:0}return Wr(r,o,t,a,f,c,0),o}function vh(i,e,t,n,s){let r;if(s===Md(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Al(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Al(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(qr(r),r=r.next),r}function gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&gd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let f=i.prev,c=i.next;if(r?fd(i,n,s,r):ad(i)){e.push(f.i,i.i,c.i),qr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cd(gs(i),e),Wr(i,e,t,n,s,r,2)):o===2&&ld(i,e,t,n,s,r):Wr(gs(i),e,t,n,s,r,1);break}}}function ad(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,f=t.y,c=n.y,l=Math.min(s,r,o),h=Math.min(a,f,c),m=Math.max(s,r,o),d=Math.max(a,f,c),x=n.next;for(;x!==e;){if(x.x>=l&&x.x<=m&&x.y>=h&&x.y<=d&&Ar(s,a,r,f,o,c,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function fd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,f=r.x,c=o.x,l=s.y,h=r.y,m=o.y,d=Math.min(a,f,c),x=Math.min(l,h,m),_=Math.max(a,f,c),g=Math.max(l,h,m),p=Qf(d,x,e,t,n),A=Qf(_,g,e,t,n),S=i.prevZ,T=i.nextZ;for(;S&&S.z>=p&&T&&T.z<=A;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&Ar(a,l,f,h,c,m,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,T.x>=d&&T.x<=_&&T.y>=x&&T.y<=g&&T!==s&&T!==o&&Ar(a,l,f,h,c,m,T.x,T.y)&&Yt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&Ar(a,l,f,h,c,m,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;T&&T.z<=A;){if(T.x>=d&&T.x<=_&&T.y>=x&&T.y<=g&&T!==s&&T!==o&&Ar(a,l,f,h,c,m,T.x,T.y)&&Yt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function cd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Mh(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),qr(t),qr(t.next),t=i=s),t=t.next}while(t!==i);return gs(t)}function ld(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yd(o,a)){let f=Sh(o,a);o=gs(o,o.next),f=gs(f,f.next),Wr(o,e,t,n,s,r,0),Wr(f,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,f=r<o-1?e[r+1]*n:i.length,c=vh(i,a,f,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)t=dd(s[r],t);return t}function ud(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dd(i,e){let t=pd(i,e);if(!t)return e;let n=Sh(t,i);return gs(n,n.next),gs(t,t.next)}function pd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,f=o.x,c=o.y,l=1/0;t=o;do{if(n>=t.x&&t.x>=f&&n!==t.x&&bh(s<c?n:r,s,f,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(h<l||h===l&&(t.x>o.x||t.x===o.x&&md(o,t)))&&(o=t,l=h)}t=t.next}while(t!==a);return o}function md(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function gd(i,e,t,n){let s=i;do s.z===0&&(s.z=Qf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xd(s)}function xd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let f=t;for(;a>0||f>0&&o;)a!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Qf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _d(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&bh(i,e,t,n,s,r,o,a)}function yd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vd(i,e)&&(Kr(i,e)&&Kr(e,i)&&bd(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||tr(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Mh(i,e,t,n){let s=Uo(Yt(i,e,t)),r=Uo(Yt(i,e,n)),o=Uo(Yt(t,n,i)),a=Uo(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ho(i,t,e)||r===0&&Ho(i,n,e)||o===0&&Ho(t,i,n)||a===0&&Ho(t,e,n))}function Ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function vd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function bd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sh(i,e){let t=ec(i.i,i.x,i.y),n=ec(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Al(i,e,t,n){let s=ec(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tc=class{static triangulate(e,t,n=2){return od(e,t,n)}},Hn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cl(e),Tl(n,e);let o=e.length;t.forEach(Cl);for(let f=0;f<t.length;f++)s.push(o),o+=t[f].length,Tl(n,t[f]);let a=tc.triangulate(n,s);for(let f=0;f<a.length;f+=3)r.push(a.slice(f,f+3));return r}};function Cl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ii=class i extends Ut{constructor(e=new Ot([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,f=e.length;a<f;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let f=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Sd,S,T=!1,D,w,F,O;p&&(S=p.getSpacedPoints(l),T=!0,m=!1,D=p.computeFrenetFrames(l,!1),w=new k,F=new k,O=new k),m||(g=0,d=0,x=0,_=0);let C=a.extractPoints(c),M=C.shape,N=C.holes;if(!Hn.isClockWise(M)){M=M.reverse();for(let Y=0,v=N.length;Y<v;Y++){let V=N[Y];Hn.isClockWise(V)&&(N[Y]=V.reverse())}}function z(Y){let V=10000000000000001e-36,fe=Y[0];for(let $=1;$<=Y.length;$++){let Q=$%Y.length,Ee=Y[Q],ge=Ee.x-fe.x,Ce=Ee.y-fe.y,E=ge*ge+Ce*Ce,y=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(fe.x),Math.abs(fe.y)),K=V*y*y;if(E<=K){Y.splice(Q,1),$--;continue}fe=Ee}}z(M),N.forEach(z);let ie=N.length,ce=M;for(let Y=0;Y<ie;Y++){let v=N[Y];M=M.concat(v)}function ne(Y,v,V){return v||wt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(v,V)}let Ie=M.length;function he(Y,v,V){let fe,$,Q,Ee=Y.x-v.x,ge=Y.y-v.y,Ce=V.x-Y.x,E=V.y-Y.y,y=Ee*Ee+ge*ge,K=Ee*E-ge*Ce;if(Math.abs(K)>Number.EPSILON){let G=Math.sqrt(y),oe=Math.sqrt(Ce*Ce+E*E),ee=v.x-ge/G,qe=v.y+Ee/G,Me=V.x-E/oe,Ne=V.y+Ce/oe,Ve=((Me-ee)*E-(Ne-qe)*Ce)/(Ee*E-ge*Ce);fe=ee+Ee*Ve-Y.x,$=qe+ge*Ve-Y.y;let be=fe*fe+$*$;if(be<=2)return new Oe(fe,$);Q=Math.sqrt(be/2)}else{let G=!1;Ee>Number.EPSILON?Ce>Number.EPSILON&&(G=!0):Ee<-Number.EPSILON?Ce<-Number.EPSILON&&(G=!0):Math.sign(ge)===Math.sign(E)&&(G=!0),G?(fe=-ge,$=Ee,Q=Math.sqrt(y)):(fe=Ee,$=ge,Q=Math.sqrt(y/2))}return new Oe(fe/Q,$/Q)}let De=[];for(let Y=0,v=ce.length,V=v-1,fe=Y+1;Y<v;Y++,V++,fe++)V===v&&(V=0),fe===v&&(fe=0),De[Y]=he(ce[Y],ce[V],ce[fe]);let Le=[],Te,Pe=De.concat();for(let Y=0,v=ie;Y<v;Y++){let V=N[Y];Te=[];for(let fe=0,$=V.length,Q=$-1,Ee=fe+1;fe<$;fe++,Q++,Ee++)Q===$&&(Q=0),Ee===$&&(Ee=0),Te[fe]=he(V[fe],V[Q],V[Ee]);Le.push(Te),Pe=Pe.concat(Te)}let He;if(g===0)He=Hn.triangulateShape(ce,N);else{let Y=[],v=[];for(let V=0;V<g;V++){let fe=V/g,$=d*Math.cos(fe*Math.PI/2),Q=x*Math.sin(fe*Math.PI/2)+_;for(let Ee=0,ge=ce.length;Ee<ge;Ee++){let Ce=ne(ce[Ee],De[Ee],Q);ae(Ce.x,Ce.y,-$),fe===0&&Y.push(Ce)}for(let Ee=0,ge=ie;Ee<ge;Ee++){let Ce=N[Ee];Te=Le[Ee];let E=[];for(let y=0,K=Ce.length;y<K;y++){let G=ne(Ce[y],Te[y],Q);ae(G.x,G.y,-$),fe===0&&E.push(G)}fe===0&&v.push(E)}}He=Hn.triangulateShape(Y,v)}let Ge=He.length,rt=x+_;for(let Y=0;Y<Ie;Y++){let v=m?ne(M[Y],Pe[Y],rt):M[Y];T?(F.copy(D.normals[0]).multiplyScalar(v.x),w.copy(D.binormals[0]).multiplyScalar(v.y),O.copy(S[0]).add(F).add(w),ae(O.x,O.y,O.z)):ae(v.x,v.y,0)}for(let Y=1;Y<=l;Y++)for(let v=0;v<Ie;v++){let V=m?ne(M[v],Pe[v],rt):M[v];T?(F.copy(D.normals[Y]).multiplyScalar(V.x),w.copy(D.binormals[Y]).multiplyScalar(V.y),O.copy(S[Y]).add(F).add(w),ae(O.x,O.y,O.z)):ae(V.x,V.y,h/l*Y)}for(let Y=g-1;Y>=0;Y--){let v=Y/g,V=d*Math.cos(v*Math.PI/2),fe=x*Math.sin(v*Math.PI/2)+_;for(let $=0,Q=ce.length;$<Q;$++){let Ee=ne(ce[$],De[$],fe);ae(Ee.x,Ee.y,h+V)}for(let $=0,Q=N.length;$<Q;$++){let Ee=N[$];Te=Le[$];for(let ge=0,Ce=Ee.length;ge<Ce;ge++){let E=ne(Ee[ge],Te[ge],fe);T?ae(E.x,E.y+S[l-1].y,S[l-1].x+V):ae(E.x,E.y,h+V)}}}q(),de();function q(){let Y=s.length/3;if(m){let v=0,V=Ie*v;for(let fe=0;fe<Ge;fe++){let $=He[fe];U($[2]+V,$[1]+V,$[0]+V)}v=l+g*2,V=Ie*v;for(let fe=0;fe<Ge;fe++){let $=He[fe];U($[0]+V,$[1]+V,$[2]+V)}}else{for(let v=0;v<Ge;v++){let V=He[v];U(V[2],V[1],V[0])}for(let v=0;v<Ge;v++){let V=He[v];U(V[0]+Ie*l,V[1]+Ie*l,V[2]+Ie*l)}}n.addGroup(Y,s.length/3-Y,0)}function de(){let Y=s.length/3,v=0;W(ce,v),v+=ce.length;for(let V=0,fe=N.length;V<fe;V++){let $=N[V];W($,v),v+=$.length}n.addGroup(Y,s.length/3-Y,1)}function W(Y,v){let V=Y.length;for(;--V>=0;){let fe=V,$=V-1;$<0&&($=Y.length-1);for(let Q=0,Ee=l+g*2;Q<Ee;Q++){let ge=Ie*Q,Ce=Ie*(Q+1),E=v+fe+ge,y=v+$+ge,K=v+$+Ce,G=v+fe+Ce;X(E,y,K,G)}}}function ae(Y,v,V){f.push(Y),f.push(v),f.push(V)}function U(Y,v,V){se(Y),se(v),se(V);let fe=s.length/3,$=A.generateTopUV(n,s,fe-3,fe-2,fe-1);re($[0]),re($[1]),re($[2])}function X(Y,v,V,fe){se(Y),se(v),se(fe),se(v),se(V),se(fe);let $=s.length/3,Q=A.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);re(Q[0]),re(Q[1]),re(Q[3]),re(Q[1]),re(Q[2]),re(Q[3])}function se(Y){s.push(f[Y*3+0]),s.push(f[Y*3+1]),s.push(f[Y*3+2])}function re(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ad(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qo[s.type]().fromJSON(s)),new i(n,e.options)}},Sd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],f=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new Oe(r,o),new Oe(a,f),new Oe(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],f=e[t*3+2],c=e[n*3],l=e[n*3+1],h=e[n*3+2],m=e[s*3],d=e[s*3+1],x=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new Oe(o,1-f),new Oe(c,1-h),new Oe(m,1-x),new Oe(_,1-p)]:[new Oe(a,1-f),new Oe(l,1-h),new Oe(d,1-x),new Oe(g,1-p)]}};function Ad(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Di=class i extends Ut{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],o=[],a=[],f=[],c=[],l=1/t,h=new k,m=new Oe,d=new k,x=new k,_=new k,g=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),f.push(d.x,d.y,d.z);break;case e.length-1:f.push(_.x,_.y,_.z);break;default:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),f.push(d.x,d.y,d.z),_.copy(x)}for(let A=0;A<=t;A++){let S=n+A*l*s,T=Math.sin(S),D=Math.cos(S);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*T,h.y=e[w].y,h.z=e[w].x*D,o.push(h.x,h.y,h.z),m.x=A/t,m.y=w/(e.length-1),a.push(m.x,m.y);let F=f[3*w+0]*T,O=f[3*w+1],C=f[3*w+0]*D;c.push(F,O,C)}}for(let A=0;A<t;A++)for(let S=0;S<e.length-1;S++){let T=S+A*e.length,D=T,w=T+e.length,F=T+e.length+1,O=T+1;r.push(D,w,O),r.push(F,O,w)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Qi=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),f=Math.floor(s),c=a+1,l=f+1,h=e/a,m=t/f,d=[],x=[],_=[],g=[];for(let p=0;p<l;p++){let A=p*m-o;for(let S=0;S<c;S++){let T=S*h-r;x.push(T,-A,0),_.push(0,0,1),g.push(S/a),g.push(1-p/f)}}for(let p=0;p<f;p++)for(let A=0;A<a;A++){let S=A+c*p,T=A+c*(p+1),D=A+1+c*(p+1),w=A+1+c*p;d.push(S,T,w),d.push(T,D,w)}this.setIndex(d),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zr=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],f=[],c=[],l=[],h=e,m=(t-e)/s,d=new k,x=new Oe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),f.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,l.push(x.x,x.y)}h+=m}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let A=p+g,S=A,T=A+n+1,D=A+n+2,w=A+1;a.push(S,T,w),a.push(T,D,w)}}this.setIndex(a),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Jr=class i extends Ut{constructor(e=new Ot([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,f=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,f,l),a+=f,f=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(o,2));function c(l){let h=s.length/3,m=l.extractPoints(t),d=m.shape,x=m.holes;Hn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=x.length;g<p;g++){let A=x[g];Hn.isClockWise(A)===!0&&(x[g]=A.reverse())}let _=Hn.triangulateShape(d,x);for(let g=0,p=x.length;g<p;g++){let A=x[g];d=d.concat(A)}for(let g=0,p=d.length;g<p;g++){let A=d[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=_.length;g<p;g++){let A=_[g],S=A[0]+h,T=A[1]+h,D=A[2]+h;n.push(S,T,D),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Cd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xs=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(o+a,Math.PI),c=0,l=[],h=new k,m=new k,d=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){let A=[],S=p/n,T=0;p===0&&o===0?T=.5/t:p===n&&f===Math.PI&&(T=-.5/t);for(let D=0;D<=t;D++){let w=D/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+S*a),x.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),g.push(w+T,1-S),A.push(c++)}l.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let S=l[p][A+1],T=l[p][A],D=l[p+1][A],w=l[p+1][A+1];(p!==0||o>0)&&d.push(S,T,w),(p!==n-1||f<Math.PI)&&d.push(T,D,w)}this.setIndex(d),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],f=[],c=[],l=new k,h=new k,m=new k;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),m.subVectors(h,l).normalize(),f.push(m.x,m.y,m.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,g=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,A=(s+1)*d+x;o.push(_,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class i extends Ut{constructor(e=new Vr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,f=new k,c=new Oe,l=new k,h=[],m=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(d,2));function _(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),A(),p()}function g(S){l=e.getPointAt(S/t,l);let T=o.normals[S],D=o.binormals[S];for(let w=0;w<=s;w++){let F=w/s*Math.PI*2,O=Math.sin(F),C=-Math.cos(F);f.x=C*T.x+O*D.x,f.y=C*T.y+O*D.y,f.z=C*T.z+O*D.z,f.normalize(),m.push(f.x,f.y,f.z),a.x=l.x+n*f.x,a.y=l.y+n*f.y,a.z=l.z+n*f.z,h.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let T=1;T<=s;T++){let D=(s+1)*(S-1)+(T-1),w=(s+1)*S+(T-1),F=(s+1)*S+T,O=(s+1)*(S-1)+T;x.push(D,w,O),x.push(w,F,O)}}function A(){for(let S=0;S<=t;S++)for(let T=0;T<=s;T++)c.x=S/t,c.y=T/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Fi=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ta=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ia=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],f=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zf:r=e,a=2*t-n;break;case Jf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Zf:o=e,f=2*n-t;break;case Jf:o=1,f=n+s[1]-s[0];break;default:o=e-1,f=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(f-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=e*a,c=f-a,l=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,g=_*x,p=-m*g+2*m*_-m*x,A=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*x+1,S=(-1-d)*g+(1.5+d)*_+.5*x,T=d*g-d*_;for(let D=0;D!==a;++D)r[D]=p*o[l+D]+A*o[c+D]+S*o[f+D]+T*o[h+D];return r}},sa=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=e*a,c=f-a,l=(n-t)/(s-t),h=1-l;for(let m=0;m!==a;++m)r[m]=o[c+m]*h+o[f+m]*l;return r}},ra=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let f=n[a];if(typeof f=="number"&&isNaN(f)){wt("KeyframeTrack: Time is not a valid number.",this,a,f),e=!1;break}if(o!==null&&o>f){wt("KeyframeTrack: Out of order keys.",this,a,f,o),e=!1;break}o=f}if(s!==void 0&&Td(s))for(let a=0,f=s.length;a!==f;++a){let c=s[a];if(isNaN(c)){wt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,o=1;for(let a=1;a<r;++a){let f=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(s)f=!0;else{let h=a*n,m=h-n,d=h+n;for(let x=0;x!==n;++x){let _=t[h+x];if(_!==t[m+x]||_!==t[d+x]){f=!0;break}}}if(f){if(a!==o){e[o]=e[a];let h=a*n,m=o*n;for(let d=0;d!==n;++d)t[m+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,f=o*n,c=0;c!==n;++c)t[f+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Vo;var es=class extends On{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ir;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var aa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="number";var fa=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,f=(n-t)/(s-t),c=e*a;for(let l=c+a;c!==l;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,f);return r}},jr=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends On{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ir;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="vector";var la=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,f,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return f?f(l):l},this.setURLModifier=function(l){return f=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,m=c.length;h<m;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new la,ha=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kf=new Wt,wl=new k,El=new k,nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(wl),El.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(El),t.updateMatrixWorld(),Kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ns=class extends Hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,f=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ic=class extends nc{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ua=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wc="\\[\\]\\.:\\/",wd=new RegExp("["+wc+"]","g"),Ec="[^"+wc+"]",Ed="[^"+wc.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Rd=/(WCOD+)?/.source.replace("WCOD",Ed),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),Dd=new RegExp("^"+Id+Rd+Bd+Pd+"$"),Fd=["material","materials","bones","map"],sc=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(e){let t=Dd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let f=n(a.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=sc;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rg=new Float32Array(1);var Il=new Wt,is=class{constructor(e,t,n=0,s=1/0){this.ray=new Fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Il.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Il),this}intersectObject(e,t=!0,n=[]){return rc(e,this,n,t),n.sort(Rl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rc(e[s],this,n,t);return n.sort(Rl),n}};function Rl(i,e){return i.distance-e.distance}function rc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rc(r[o],e,t,!0)}}function Ic(i,e,t,n){let s=Ld(n);switch(t){case xc:return i*e;case no:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case Ia:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Ba:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case La:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case ef:case tf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nf:case sf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rf:case of:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(i){switch(i){case si:case dc:return{byteLength:1,components:1};case nr:case pc:case Ni:return{byteLength:2,components:1};case Ta:case wa:return{byteLength:2,components:4};case ss:case Ca:case xi:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xd(i){let e=new WeakMap;function t(a,f){let c=a.array,l=a.usage,h=c.byteLength,m=i.createBuffer();i.bindBuffer(f,m),i.bufferData(f,c,l),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,f,c){let l=f.array,h=f.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,l);else{h.sort((d,x)=>d.start-x.start);let m=0;for(let d=1;d<h.length;d++){let x=h[m],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,h[m]=_)}h.length=m+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let f=e.get(a);f&&(i.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,f));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,f),c.version=a.version}}return{get:s,remove:r,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,e3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`#ifdef USE_MORPHTARGETS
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
#endif`,o3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u3=`#ifdef USE_NORMALMAP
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
#endif`,d3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E3=`float getShadowMask() {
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
}`,I3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,B3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,D3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,U3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V3=`uniform sampler2D t2D;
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`#include <common>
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
}`,J3=`#if DEPTH_PACKING == 3200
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
}`,j3=`#define DISTANCE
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
}`,$3=`#define DISTANCE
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Vd,alphahash_pars_fragment:Yd,alphamap_fragment:Wd,alphamap_pars_fragment:Kd,alphatest_fragment:qd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:$d,batching_vertex:Qd,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:fp,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:dp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:yp,colorspace_fragment:vp,colorspace_pars_fragment:bp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:Ap,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:wp,fog_pars_vertex:Ep,fog_fragment:Ip,fog_pars_fragment:Rp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Fp,lights_pars_begin:Lp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Up,lights_phong_fragment:Op,lights_phong_pars_fragment:Gp,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Xp,lights_fragment_maps:Vp,lights_fragment_end:Yp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:$p,map_particle_pars_fragment:Qp,metalnessmap_fragment:e3,metalnessmap_pars_fragment:t3,morphinstance_vertex:n3,morphcolor_vertex:i3,morphnormal_vertex:s3,morphtarget_pars_vertex:r3,morphtarget_vertex:o3,normal_fragment_begin:a3,normal_fragment_maps:f3,normal_pars_fragment:c3,normal_pars_vertex:l3,normal_vertex:h3,normalmap_pars_fragment:u3,clearcoat_normal_fragment_begin:d3,clearcoat_normal_fragment_maps:p3,clearcoat_pars_fragment:m3,iridescence_pars_fragment:g3,opaque_fragment:x3,packing:_3,premultiplied_alpha_fragment:y3,project_vertex:v3,dithering_fragment:b3,dithering_pars_fragment:M3,roughnessmap_fragment:S3,roughnessmap_pars_fragment:A3,shadowmap_pars_fragment:C3,shadowmap_pars_vertex:T3,shadowmap_vertex:w3,shadowmask_pars_fragment:E3,skinbase_vertex:I3,skinning_pars_vertex:R3,skinning_vertex:B3,skinnormal_vertex:P3,specularmap_fragment:D3,specularmap_pars_fragment:F3,tonemapping_fragment:L3,tonemapping_pars_fragment:N3,transmission_fragment:H3,transmission_pars_fragment:U3,uv_pars_fragment:O3,uv_pars_vertex:G3,uv_vertex:z3,worldpos_vertex:k3,background_vert:X3,background_frag:V3,backgroundCube_vert:Y3,backgroundCube_frag:W3,cube_vert:K3,cube_frag:q3,depth_vert:Z3,depth_frag:J3,distanceRGBA_vert:j3,distanceRGBA_frag:$3,equirect_vert:Q3,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:f0,meshnormal_vert:c0,meshnormal_frag:l0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:_0,shadow_vert:y0,shadow_frag:v0,sprite_vert:b0,sprite_frag:M0},$e={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},_i={basic:{uniforms:yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:yn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:yn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:yn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:yn([$e.points,$e.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:yn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:yn([$e.common,$e.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:yn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:yn([$e.sprite,$e.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:yn([$e.common,$e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:yn([$e.lights,$e.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};_i.physical={uniforms:yn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var af={r:0,b:0,g:0},As=new ni,S0=new Wt;function A0(i,e,t,n,s,r,o){let a=new Rt(0),f=r===!0?0:1,c,l,h=null,m=0,d=null;function x(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?t:e).get(T)),T}function _(S){let T=!1,D=x(S);D===null?p(a,f):D&&D.isColor&&(p(D,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,T){let D=x(T);D&&(D.isCubeTexture||D.mapping===bs)?(l===void 0&&(l=new tn(new un(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Ss(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),As.copy(T.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),l.material.uniforms.envMap.value=D,l.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(As)),l.material.toneMapped=Pt.getTransfer(D.colorSpace)!==Nt,(h!==D||m!==D.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=D,m=D.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new tn(new Qi(2,2),new Bn({name:"BackgroundMaterial",uniforms:Ss(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(D.colorSpace)!==Nt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||m!==D.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=D,m=D.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,T){S.getRGB(af,Cc(i)),n.buffers.color.setClear(af.r,af.g,af.b,T,o)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),f=T,p(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(S){f=S,p(a,f)},render:_,addToRenderList:g,dispose:A}}function C0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(M,N,Z,z,ie){let ce=!1,ne=h(z,Z,N);r!==ne&&(r=ne,c(r.object)),ce=d(M,z,Z,ie),ce&&x(M,z,Z,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ce||o)&&(o=!1,T(M,N,Z,z),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function f(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function l(M){return i.deleteVertexArray(M)}function h(M,N,Z){let z=Z.wireframe===!0,ie=n[M.id];ie===void 0&&(ie={},n[M.id]=ie);let ce=ie[N.id];ce===void 0&&(ce={},ie[N.id]=ce);let ne=ce[z];return ne===void 0&&(ne=m(f()),ce[z]=ne),ne}function m(M){let N=[],Z=[],z=[];for(let ie=0;ie<t;ie++)N[ie]=0,Z[ie]=0,z[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Z,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,N,Z,z){let ie=r.attributes,ce=N.attributes,ne=0,Ie=Z.getAttributes();for(let he in Ie)if(Ie[he].location>=0){let Le=ie[he],Te=ce[he];if(Te===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),Le===void 0||Le.attribute!==Te||Te&&Le.data!==Te.data)return!0;ne++}return r.attributesNum!==ne||r.index!==z}function x(M,N,Z,z){let ie={},ce=N.attributes,ne=0,Ie=Z.getAttributes();for(let he in Ie)if(Ie[he].location>=0){let Le=ce[he];Le===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(Le=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(Le=M.instanceColor));let Te={};Te.attribute=Le,Le&&Le.data&&(Te.data=Le.data),ie[he]=Te,ne++}r.attributes=ie,r.attributesNum=ne,r.index=z}function _(){let M=r.newAttributes;for(let N=0,Z=M.length;N<Z;N++)M[N]=0}function g(M){p(M,0)}function p(M,N){let Z=r.newAttributes,z=r.enabledAttributes,ie=r.attributeDivisors;Z[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),ie[M]!==N&&(i.vertexAttribDivisor(M,N),ie[M]=N)}function A(){let M=r.newAttributes,N=r.enabledAttributes;for(let Z=0,z=N.length;Z<z;Z++)N[Z]!==M[Z]&&(i.disableVertexAttribArray(Z),N[Z]=0)}function S(M,N,Z,z,ie,ce,ne){ne===!0?i.vertexAttribIPointer(M,N,Z,ie,ce):i.vertexAttribPointer(M,N,Z,z,ie,ce)}function T(M,N,Z,z){_();let ie=z.attributes,ce=Z.getAttributes(),ne=N.defaultAttributeValues;for(let Ie in ce){let he=ce[Ie];if(he.location>=0){let De=ie[Ie];if(De===void 0&&(Ie==="instanceMatrix"&&M.instanceMatrix&&(De=M.instanceMatrix),Ie==="instanceColor"&&M.instanceColor&&(De=M.instanceColor)),De!==void 0){let Le=De.normalized,Te=De.itemSize,Pe=e.get(De);if(Pe===void 0)continue;let He=Pe.buffer,Ge=Pe.type,rt=Pe.bytesPerElement,q=Ge===i.INT||Ge===i.UNSIGNED_INT||De.gpuType===Ca;if(De.isInterleavedBufferAttribute){let de=De.data,W=de.stride,ae=De.offset;if(de.isInstancedInterleavedBuffer){for(let U=0;U<he.locationSize;U++)p(he.location+U,de.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let U=0;U<he.locationSize;U++)g(he.location+U);i.bindBuffer(i.ARRAY_BUFFER,He);for(let U=0;U<he.locationSize;U++)S(he.location+U,Te/he.locationSize,Ge,Le,W*rt,(ae+Te/he.locationSize*U)*rt,q)}else{if(De.isInstancedBufferAttribute){for(let de=0;de<he.locationSize;de++)p(he.location+de,De.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let de=0;de<he.locationSize;de++)g(he.location+de);i.bindBuffer(i.ARRAY_BUFFER,He);for(let de=0;de<he.locationSize;de++)S(he.location+de,Te/he.locationSize,Ge,Le,Te*rt,Te/he.locationSize*de*rt,q)}}else if(ne!==void 0){let Le=ne[Ie];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(he.location,Le);break;case 3:i.vertexAttrib3fv(he.location,Le);break;case 4:i.vertexAttrib4fv(he.location,Le);break;default:i.vertexAttrib1fv(he.location,Le)}}}}A()}function D(){O();for(let M in n){let N=n[M];for(let Z in N){let z=N[Z];for(let ie in z)l(z[ie].object),delete z[ie];delete N[Z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let Z in N){let z=N[Z];for(let ie in z)l(z[ie].object),delete z[ie];delete N[Z]}delete n[M.id]}function F(M){for(let N in n){let Z=n[N];if(Z[M.id]===void 0)continue;let z=Z[M.id];for(let ie in z)l(z[ie].object),delete z[ie];delete Z[M.id]}}function O(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function T0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let x=0;x<h;x++)d+=l[x];t.update(d,n,1)}function f(c,l,h,m){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],l[x],m[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,m,0,h);let x=0;for(let _=0;_<h;_++)x+=l[_]*m[_];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function w0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==ln&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let O=F===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==si&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==xi&&!O)}function f(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=f(c);l!==c&&(gt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:D,maxSamples:w}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new Mt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let d=h.length!==0||m||n!==0||s;return s=m,n=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=l(h,m,0)},this.setState=function(h,m,d){let x=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!g)r?l(null):c();else{let A=r?0:n,S=A*4,T=p.clippingState||null;f.value=T,T=l(x,m,S,d);for(let D=0;D!==S;++D)T[D]=t[D];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,m,d,x){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=f.value,x!==!0||g===null){let p=d+_*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,T=d;S!==_;++S,T+=4)o.copy(h[S]).applyMatrix4(A,a),o.normal.toArray(g,T),g[T+3]=o.constant}f.value=g,f.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function I0(i){let e=new WeakMap;function t(o,a){return a===Ma?o.mapping=ys:a===Sa&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ma||a===Sa)if(e.has(o)){let f=e.get(o).texture;return t(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let c=new Zo(f.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rs=4,Ch=[.125,.215,.35,.446,.526,.582],Ts=20,R0=256,ao=new ns,Th=new Rt,Rc=null,Bc=0,Pc=0,Dc=!1,B0=new k,cf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=B0}=r;Rc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Bc,Pc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Ni,format:ln,colorSpace:ms,depthBuffer:!1},s=wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P0(r)),this._blurMaterial=F0(r,e,t),this._ggxMaterial=D0(r,e,t)}return s}_compileMaterial(e){let t=new tn(new Ut,e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,n,s,r){let f=new xn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(Th),h.toneMapping=Li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tn(new un,new $i({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,p=!1,A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,p=!0):(g.color.copy(Th),p=!0);for(let S=0;S<6;S++){let T=S%3;T===0?(f.up.set(0,c[S],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+l[S],r.y,r.z)):T===1?(f.up.set(0,0,c[S]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+l[S],r.z)):(f.up.set(0,c[S],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+l[S]));let D=this._cubeSize;rr(s,T*D,S>2?D:0,D,D),h.setRenderTarget(s),p&&h.render(_,f),h.render(e,f)}h.toneMapping=d,h.autoClear=m,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let f=this._cubeSize;rr(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(o,ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let f=o.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-l*l),m=.05+c*.95,d=h*m,{_lodMax:x}=this,_=this._sizeLods[n],g=3*_*(n>x-rs?n-x+rs:0),p=4*(this._cubeSize-_);f.envMap.value=e.texture,f.roughness.value=d,f.mipInt.value=x-t,rr(r,g,p,3*_,2*_),s.setRenderTarget(r),s.render(a,ao),f.envMap.value=r.texture,f.roughness.value=0,f.mipInt.value=x-n,rr(e,g,p,3*_,2*_),s.setRenderTarget(e),s.render(a,ao)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let f=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&wt("blur direction must be either latitudinal or longitudinal!");let l=3,h=this._lodMeshes[s];h.material=c;let m=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),_=r/x,g=isFinite(r)?1+Math.floor(l*_):Ts;g>Ts&&gt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],A=0;for(let F=0;F<Ts;++F){let O=F/_,C=Math.exp(-O*O/2);p.push(C),F===0?A+=C:F<g&&(A+=2*C)}for(let F=0;F<p.length;F++)p[F]=p[F]/A;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=x,m.mipInt.value=S-n;let T=this._sizeLods[s],D=3*T*(s>S-rs?s-S+rs:0),w=4*(this._cubeSize-T);rr(t,D,w,3*T,2*T),f.setRenderTarget(t),f.render(h,ao)}};function P0(i){let e=[],t=[],n=[],s=i,r=i-rs+1+Ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let f=1/a;o>i-rs?f=Ch[o-i+rs-1]:o===0&&(f=0),t.push(f);let c=1/(a-2),l=-c,h=1+c,m=[l,l,h,l,h,h,l,l,h,h,l,h],d=6,x=6,_=3,g=2,p=1,A=new Float32Array(_*x*d),S=new Float32Array(g*x*d),T=new Float32Array(p*x*d);for(let w=0;w<d;w++){let F=w%3*2/3-1,O=w>2?0:-1,C=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];A.set(C,_*x*w),S.set(m,g*x*w);let M=[w,w,w,w,w,w];T.set(M,p*x*w)}let D=new Ut;D.setAttribute("position",new hn(A,_)),D.setAttribute("uv",new hn(S,g)),D.setAttribute("faceIndex",new hn(T,p)),n.push(new tn(D,null)),s>rs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function wh(i,e,t){let n=new Xn(i,e,t);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function D0(i,e,t){return new Bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hf(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function F0(i,e,t){let n=new Float32Array(Ts),s=new k(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Eh(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ih(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function L0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let f=a.mapping,c=f===Ma||f===Sa,l=f===ys||f===vs;if(c||l){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new cf(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||l&&d&&s(d)?(t===null&&(t=new cf(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let f=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&f++;return f===c}function r(a){let f=a.target;f.removeEventListener("dispose",r);let c=e.get(f);c!==void 0&&(e.delete(f),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function N0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ws("WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,e,t,n){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function f(h){let m=h.attributes;for(let d in m)e.update(m[d],i.ARRAY_BUFFER)}function c(h){let m=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let S=0,T=A.length;S<T;S+=3){let D=A[S+0],w=A[S+1],F=A[S+2];m.push(D,w,w,F,F,D)}}else if(x!==void 0){let A=x.array;_=x.version;for(let S=0,T=A.length/3-1;S<T;S+=3){let D=S+0,w=S+1,F=S+2;m.push(D,w,w,F,F,D)}}else return;let g=new(Mc(m)?Nr:Lr)(m,1);g.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function l(h){let m=r.get(h);if(m){let d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:f,getWireframeAttribute:l}}function U0(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function f(m,d){i.drawElements(n,d,r,m*o),t.update(d,n,1)}function c(m,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,m*o,x),t.update(d,n,x))}function l(m,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];t.update(g,n,1)}function h(m,d,x,_){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)c(m[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,_,0,x);let p=0;for(let A=0;A<x;A++)p+=d[A]*_[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=f,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function O0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,f){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,m=n.get(a);if(m===void 0||m.count!==h){let C=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",C)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let T=a.attributes.position.count*S,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*D*4*h),F=new Dr(w,T,D,h);F.type=xi,F.needsUpdate=!0;let O=S*4;for(let M=0;M<h;M++){let N=g[M],Z=p[M],z=A[M],ie=T*D*4*M;for(let ce=0;ce<N.count;ce++){let ne=ce*O;d===!0&&(s.fromBufferAttribute(N,ce),w[ie+ne+0]=s.x,w[ie+ne+1]=s.y,w[ie+ne+2]=s.z,w[ie+ne+3]=0),x===!0&&(s.fromBufferAttribute(Z,ce),w[ie+ne+4]=s.x,w[ie+ne+5]=s.y,w[ie+ne+6]=s.z,w[ie+ne+7]=0),_===!0&&(s.fromBufferAttribute(z,ce),w[ie+ne+8]=s.x,w[ie+ne+9]=s.y,w[ie+ne+10]=s.z,w[ie+ne+11]=z.itemSize===4?s.w:1)}}m={count:h,texture:F,size:new Oe(T,D)},n.set(a,m),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=a.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",c)}f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function z0(i,e,t,n){let s=new WeakMap;function r(f){let c=n.render.frame,l=f.geometry,h=e.get(f,l);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),s.get(f)!==c&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,c))),f.isSkinnedMesh){let m=f.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(f){let c=f.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var qh=new Rn,Rh=new Or(1,1),Zh=new Dr,Jh=new Ko,jh=new Ur,Bh=[],Ph=[],Dh=new Float32Array(16),Fh=new Float32Array(9),Lh=new Float32Array(4);function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uf(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),an(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),an(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),an(t,n)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=vc,r=Rh):r=qh,t.setTexture2D(e||r,s)}function sm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function am(i){switch(i){case 5126:return k0;case 35664:return X0;case 35665:return V0;case 35666:return Y0;case 35674:return W0;case 35675:return K0;case 35676:return q0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return j0;case 35669:case 35673:return $0;case 5125:return Q0;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function fm(i,e){i.uniform1fv(this.addr,e)}function cm(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function lm(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function hm(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function um(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dm(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pm(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mm(i,e){i.uniform1iv(this.addr,e)}function gm(i,e){i.uniform2iv(this.addr,e)}function xm(i,e){i.uniform3iv(this.addr,e)}function _m(i,e){i.uniform4iv(this.addr,e)}function ym(i,e){i.uniform1uiv(this.addr,e)}function vm(i,e){i.uniform2uiv(this.addr,e)}function bm(i,e){i.uniform3uiv(this.addr,e)}function Mm(i,e){i.uniform4uiv(this.addr,e)}function Sm(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qh,r[o])}function Am(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jh,r[o])}function Cm(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jh,r[o])}function Tm(i,e,t){let n=this.cache,s=e.length,r=uf(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zh,r[o])}function wm(i){switch(i){case 5126:return fm;case 35664:return cm;case 35665:return lm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return vm;case 36295:return bm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Tm}}var Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wm(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function Em(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),o=Fc.lastIndex,a=r[1],f=r[2]==="]",c=r[3];if(f&&(a=a|0),c===void 0||c==="["&&o+2===s){Nh(t,c===void 0?new Lc(a,i,e):new Nc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Hc(a),Nh(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Em(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],f=n[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Im=37297,Rm=0;function Bm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Uh=new Mt;function Pm(i){Pt._getMatrix(Uh,Pt.workingColorSpace,i);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Oh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bm(i.getShaderSource(e),a)}else return r}function Dm(i,e){let t=Pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,e){let t;switch(e){case Ql:t="Linear";break;case eh:t="Reinhard";break;case th:t="Cineon";break;case ba:t="ACESFilmic";break;case ih:t="AgX";break;case sh:t="Neutral";break;case nh:t="Custom";break;default:gt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ff=new k;function Lm(){Pt.getLuminanceCoefficients(ff);let i=ff.x.toFixed(4),e=ff.y.toFixed(4),t=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Hm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Um(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fo(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(Om,zm)}var Gm=new Map;function zm(i,e){let t=Ct[e];if(t===void 0){let n=Gm.get(e);if(n!==void 0)t=Ct[n],gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(km,Xm)}function Xm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===da?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ym(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case vs:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Km(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case jl:e="ENVMAP_BLENDING_MIX";break;case $l:e="ENVMAP_BLENDING_ADD";break}return e}function qm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zm(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,f=Vm(t),c=Ym(t),l=Wm(t),h=Km(t),m=qm(t),d=Nm(t),x=Hm(r),_=s.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(g=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Li?Fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Dm("linearToOutputTexel",t.outputColorSpace),Lm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=Uc(o),o=Gh(o,t),o=zh(o,t),a=Uc(a),a=Gh(a,t),a=zh(a,t),o=kh(o),a=kh(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+g+o,T=A+p+a,D=Hh(s,s.VERTEX_SHADER,S),w=Hh(s,s.FRAGMENT_SHADER,T);s.attachShader(_,D),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(N){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(D)||"",ie=s.getShaderInfoLog(w)||"",ce=Z.trim(),ne=z.trim(),Ie=ie.trim(),he=!0,De=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,w);else{let Le=Oh(s,D,"vertex"),Te=Oh(s,w,"fragment");wt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ce+`
`+Le+`
`+Te)}else ce!==""?gt("WebGLProgram: Program Info Log:",ce):(ne===""||Ie==="")&&(De=!1);De&&(N.diagnostics={runnable:he,programLog:ce,vertexShader:{log:ne,prefix:g},fragmentShader:{log:Ie,prefix:p}})}s.deleteShader(D),s.deleteShader(w),O=new or(s,_),C=Um(s,_)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let C;this.getAttributes=function(){return C===void 0&&F(this),C};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Im)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}var Jm=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=Jm++,this.code=e,this.usedTimes=0}};function jm(i,e,t,n,s,r,o){let a=new Js,f=new Oc,c=new Set,l=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,M,N,Z,z){let ie=Z.fog,ce=z.geometry,ne=C.isMeshStandardMaterial?Z.environment:null,Ie=(C.isMeshStandardMaterial?t:e).get(C.envMap||ne),he=Ie&&Ie.mapping===bs?Ie.image.height:null,De=x[C.type];C.precision!==null&&(d=s.getMaxPrecision(C.precision),d!==C.precision&&gt("WebGLProgram.getParameters:",C.precision,"not supported, using",d,"instead."));let Le=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Te=Le!==void 0?Le.length:0,Pe=0;ce.morphAttributes.position!==void 0&&(Pe=1),ce.morphAttributes.normal!==void 0&&(Pe=2),ce.morphAttributes.color!==void 0&&(Pe=3);let He,Ge,rt,q;if(De){let bt=_i[De];He=bt.vertexShader,Ge=bt.fragmentShader}else He=C.vertexShader,Ge=C.fragmentShader,f.update(C),rt=f.getVertexShaderID(C),q=f.getFragmentShaderID(C);let de=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ae=z.isInstancedMesh===!0,U=z.isBatchedMesh===!0,X=!!C.map,se=!!C.matcap,re=!!Ie,Y=!!C.aoMap,v=!!C.lightMap,V=!!C.bumpMap,fe=!!C.normalMap,$=!!C.displacementMap,Q=!!C.emissiveMap,Ee=!!C.metalnessMap,ge=!!C.roughnessMap,Ce=C.anisotropy>0,E=C.clearcoat>0,y=C.dispersion>0,K=C.iridescence>0,G=C.sheen>0,oe=C.transmission>0,ee=Ce&&!!C.anisotropyMap,qe=E&&!!C.clearcoatMap,Me=E&&!!C.clearcoatNormalMap,Ne=E&&!!C.clearcoatRoughnessMap,Ve=K&&!!C.iridescenceMap,be=K&&!!C.iridescenceThicknessMap,Be=G&&!!C.sheenColorMap,nt=G&&!!C.sheenRoughnessMap,tt=!!C.specularMap,ze=!!C.specularColorMap,Qe=!!C.specularIntensityMap,L=oe&&!!C.transmissionMap,Ye=oe&&!!C.thicknessMap,Xe=!!C.gradientMap,Ue=!!C.alphaMap,we=C.alphaTest>0,pe=!!C.alphaHash,Ke=!!C.extensions,st=Li;C.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(st=i.toneMapping);let vt={shaderID:De,shaderType:C.type,shaderName:C.name,vertexShader:He,fragmentShader:Ge,defines:C.defines,customVertexShaderID:rt,customFragmentShaderID:q,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:d,batching:U,batchingColor:U&&z._colorsTexture!==null,instancing:ae,instancingColor:ae&&z.instanceColor!==null,instancingMorph:ae&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ms,alphaToCoverage:!!C.alphaToCoverage,map:X,matcap:se,envMap:re,envMapMode:re&&Ie.mapping,envMapCubeUVHeight:he,aoMap:Y,lightMap:v,bumpMap:V,normalMap:fe,displacementMap:m&&$,emissiveMap:Q,normalMapObjectSpace:fe&&C.normalMapType===fh,normalMapTangentSpace:fe&&C.normalMapType===yc,metalnessMap:Ee,roughnessMap:ge,anisotropy:Ce,anisotropyMap:ee,clearcoat:E,clearcoatMap:qe,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ne,dispersion:y,iridescence:K,iridescenceMap:Ve,iridescenceThicknessMap:be,sheen:G,sheenColorMap:Be,sheenRoughnessMap:nt,specularMap:tt,specularColorMap:ze,specularIntensityMap:Qe,transmission:oe,transmissionMap:L,thicknessMap:Ye,gradientMap:Xe,opaque:C.transparent===!1&&C.blending===ds&&C.alphaToCoverage===!1,alphaMap:Ue,alphaTest:we,alphaHash:pe,combine:C.combine,mapUv:X&&_(C.map.channel),aoMapUv:Y&&_(C.aoMap.channel),lightMapUv:v&&_(C.lightMap.channel),bumpMapUv:V&&_(C.bumpMap.channel),normalMapUv:fe&&_(C.normalMap.channel),displacementMapUv:$&&_(C.displacementMap.channel),emissiveMapUv:Q&&_(C.emissiveMap.channel),metalnessMapUv:Ee&&_(C.metalnessMap.channel),roughnessMapUv:ge&&_(C.roughnessMap.channel),anisotropyMapUv:ee&&_(C.anisotropyMap.channel),clearcoatMapUv:qe&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:Me&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:be&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:nt&&_(C.sheenRoughnessMap.channel),specularMapUv:tt&&_(C.specularMap.channel),specularColorMapUv:ze&&_(C.specularColorMap.channel),specularIntensityMapUv:Qe&&_(C.specularIntensityMap.channel),transmissionMapUv:L&&_(C.transmissionMap.channel),thicknessMapUv:Ye&&_(C.thicknessMap.channel),alphaMapUv:Ue&&_(C.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(fe||Ce),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ce.attributes.uv&&(X||Ue),fog:!!ie,useFog:C.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:z.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:X&&C.map.isVideoTexture===!0&&Pt.getTransfer(C.map.colorSpace)===Nt,decodeVideoTextureEmissive:Q&&C.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(C.emissiveMap.colorSpace)===Nt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===rn,flipSided:C.side===An,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ke&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&C.extensions.multiDraw===!0||U)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(C){let M=[];if(C.shaderID?M.push(C.shaderID):(M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID)),C.defines!==void 0)for(let N in C.defines)M.push(N),M.push(C.defines[N]);return C.isRawShaderMaterial===!1&&(A(M,C),S(M,C),M.push(i.outputColorSpace)),M.push(C.customProgramCacheKey),M.join()}function A(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function S(C,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),C.push(a.mask)}function T(C){let M=x[C.type],N;if(M){let Z=_i[M];N=yh.clone(Z.uniforms)}else N=C.uniforms;return N}function D(C,M){let N;for(let Z=0,z=l.length;Z<z;Z++){let ie=l[Z];if(ie.cacheKey===M){N=ie,++N.usedTimes;break}}return N===void 0&&(N=new Zm(i,M,C,r),l.push(N)),N}function w(C){if(--C.usedTimes===0){let M=l.indexOf(C);l[M]=l[l.length-1],l.pop(),C.destroy()}}function F(C){f.remove(C)}function O(){f.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:D,releaseProgram:w,releaseShaderCache:F,programs:l,dispose:O}}function $m(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,f){i.get(o)[a]=f}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,m,d,x,_,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:m,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=m,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,m,d,x,_,g){let p=o(h,m,d,x,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function f(h,m,d,x,_,g){let p=o(h,m,d,x,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,m){t.length>1&&t.sort(h||Qm),n.length>1&&n.sort(m||Vh),s.length>1&&s.sort(m||Vh)}function l(){for(let h=e,m=i.length;h<m;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:f,finish:l,sort:c}}function eg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yh,i.set(n,[o])):s>=r.length?(o=new Yh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Rt};break;case"SpotLight":t={position:new k,direction:new k,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ig=0;function sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rg(i){let e=new tg,t=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Wt,o=new Wt;function a(c){let l=0,h=0,m=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,x=0,_=0,g=0,p=0,A=0,S=0,T=0,D=0,w=0,F=0;c.sort(sg);for(let C=0,M=c.length;C<M;C++){let N=c[C],Z=N.color,z=N.intensity,ie=N.distance,ce=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=Z.r*z,h+=Z.g*z,m+=Z.b*z;else if(N.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(N.sh.coefficients[ne],z);F++}else if(N.isDirectionalLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Ie=N.shadow,he=t.get(N);he.shadowIntensity=Ie.intensity,he.shadowBias=Ie.bias,he.shadowNormalBias=Ie.normalBias,he.shadowRadius=Ie.radius,he.shadowMapSize=Ie.mapSize,n.directionalShadow[d]=he,n.directionalShadowMap[d]=ce,n.directionalShadowMatrix[d]=N.shadow.matrix,A++}n.directional[d]=ne,d++}else if(N.isSpotLight){let ne=e.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(Z).multiplyScalar(z),ne.distance=ie,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,n.spot[_]=ne;let Ie=N.shadow;if(N.map&&(n.spotLightMap[D]=N.map,D++,Ie.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[_]=Ie.matrix,N.castShadow){let he=t.get(N);he.shadowIntensity=Ie.intensity,he.shadowBias=Ie.bias,he.shadowNormalBias=Ie.normalBias,he.shadowRadius=Ie.radius,he.shadowMapSize=Ie.mapSize,n.spotShadow[_]=he,n.spotShadowMap[_]=ce,T++}_++}else if(N.isRectAreaLight){let ne=e.get(N);ne.color.copy(Z).multiplyScalar(z),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=ne,g++}else if(N.isPointLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){let Ie=N.shadow,he=t.get(N);he.shadowIntensity=Ie.intensity,he.shadowBias=Ie.bias,he.shadowNormalBias=Ie.normalBias,he.shadowRadius=Ie.radius,he.shadowMapSize=Ie.mapSize,he.shadowCameraNear=Ie.camera.near,he.shadowCameraFar=Ie.camera.far,n.pointShadow[x]=he,n.pointShadowMap[x]=ce,n.pointShadowMatrix[x]=N.shadow.matrix,S++}n.point[x]=ne,x++}else if(N.isHemisphereLight){let ne=e.get(N);ne.skyColor.copy(N.color).multiplyScalar(z),ne.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[p]=ne,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=m;let O=n.hash;(O.directionalLength!==d||O.pointLength!==x||O.spotLength!==_||O.rectAreaLength!==g||O.hemiLength!==p||O.numDirectionalShadows!==A||O.numPointShadows!==S||O.numSpotShadows!==T||O.numSpotMaps!==D||O.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=F,O.directionalLength=d,O.pointLength=x,O.spotLength=_,O.rectAreaLength=g,O.hemiLength=p,O.numDirectionalShadows=A,O.numPointShadows=S,O.numSpotShadows=T,O.numSpotMaps=D,O.numLightProbes=F,n.version=ig++)}function f(c,l){let h=0,m=0,d=0,x=0,_=0,g=l.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let S=c[p];if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(S.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),_++}}}return{setup:a,setupView:f,state:n}}function Wh(i){let e=new rg(i),t=[],n=[];function s(l){c.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function o(l){n.push(l)}function a(){e.setup(t)}function f(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:f,pushLight:r,pushShadow:o}}function og(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wh(i),e.set(s,[a])):r>=o.length?(a=new Wh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function cg(i,e,t){let n=new Qs,s=new Oe,r=new Oe,o=new kt,a=new ta({depthPacking:ah}),f=new na,c={},l=t.maxTextureSize,h={[Ri]:An,[An]:Ri,[rn]:rn},m=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:ag,fragmentShader:fg}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tn(x,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let p=this.type;this.render=function(w,F,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let C=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(gi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=p!==mi&&this.type===mi,ie=p===mi&&this.type!==mi;for(let ce=0,ne=w.length;ce<ne;ce++){let Ie=w[ce],he=Ie.shadow;if(he===void 0){gt("WebGLShadowMap:",Ie,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;s.copy(he.mapSize);let De=he.getFrameExtents();if(s.multiply(De),r.copy(he.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/De.x),s.x=r.x*De.x,he.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/De.y),s.y=r.y*De.y,he.mapSize.y=r.y)),he.map===null||z===!0||ie===!0){let Te=this.type!==mi?{minFilter:In,magFilter:In}:{};he.map!==null&&he.map.dispose(),he.map=new Xn(s.x,s.y,Te),he.map.texture.name=Ie.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let Le=he.getViewportCount();for(let Te=0;Te<Le;Te++){let Pe=he.getViewport(Te);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),Z.viewport(o),he.updateMatrices(Ie,Te),n=he.getFrustum(),T(F,O,he.camera,Ie,this.type)}he.isPointLightShadow!==!0&&this.type===mi&&A(he,O),he.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,M,N)};function A(w,F){let O=e.update(_);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xn(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(F,null,O,m,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(F,null,O,d,_,null)}function S(w,F,O,C){let M=null,N=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)M=N;else if(M=O.isPointLight===!0?f:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let Z=M.uuid,z=F.uuid,ie=c[Z];ie===void 0&&(ie={},c[Z]=ie);let ce=ie[z];ce===void 0&&(ce=M.clone(),ie[z]=ce,F.addEventListener("dispose",D)),M=ce}if(M.visible=F.visible,M.wireframe=F.wireframe,C===mi?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:h[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Z=i.properties.get(M);Z.light=O}return M}function T(w,F,O,C,M){if(w.visible===!1)return;if(w.layers.test(F.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===mi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let z=e.update(w),ie=w.material;if(Array.isArray(ie)){let ce=z.groups;for(let ne=0,Ie=ce.length;ne<Ie;ne++){let he=ce[ne],De=ie[he.materialIndex];if(De&&De.visible){let Le=S(w,De,C,M);w.onBeforeShadow(i,w,F,O,z,Le,he),i.renderBufferDirect(O,null,z,Le,w,he),w.onAfterShadow(i,w,F,O,z,Le,he)}}}else if(ie.visible){let ce=S(w,ie,C,M);w.onBeforeShadow(i,w,F,O,z,ce,null),i.renderBufferDirect(O,null,z,ce,w,null),w.onAfterShadow(i,w,F,O,z,ce,null)}}let Z=w.children;for(let z=0,ie=Z.length;z<ie;z++)T(Z[z],F,O,C,M)}function D(w){w.target.removeEventListener("dispose",D);for(let O in c){let C=c[O],M=w.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}var lg={[pa]:ma,[ga]:ya,[xa]:va,[ps]:_a,[ma]:pa,[ya]:ga,[va]:xa,[_a]:ps};function hg(i,e){function t(){let L=!1,Ye=new kt,Xe=null,Ue=new kt(0,0,0,0);return{setMask:function(we){Xe!==we&&!L&&(i.colorMask(we,we,we,we),Xe=we)},setLocked:function(we){L=we},setClear:function(we,pe,Ke,st,vt){vt===!0&&(we*=st,pe*=st,Ke*=st),Ye.set(we,pe,Ke,st),Ue.equals(Ye)===!1&&(i.clearColor(we,pe,Ke,st),Ue.copy(Ye))},reset:function(){L=!1,Xe=null,Ue.set(-1,0,0,0)}}}function n(){let L=!1,Ye=!1,Xe=null,Ue=null,we=null;return{setReversed:function(pe){if(Ye!==pe){let Ke=e.get("EXT_clip_control");pe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Ye=pe;let st=we;we=null,this.setClear(st)}},getReversed:function(){return Ye},setTest:function(pe){pe?de(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(pe){Xe!==pe&&!L&&(i.depthMask(pe),Xe=pe)},setFunc:function(pe){if(Ye&&(pe=lg[pe]),Ue!==pe){switch(pe){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=pe}},setLocked:function(pe){L=pe},setClear:function(pe){we!==pe&&(Ye&&(pe=1-pe),i.clearDepth(pe),we=pe)},reset:function(){L=!1,Xe=null,Ue=null,we=null,Ye=!1}}}function s(){let L=!1,Ye=null,Xe=null,Ue=null,we=null,pe=null,Ke=null,st=null,vt=null;return{setTest:function(bt){L||(bt?de(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(bt){Ye!==bt&&!L&&(i.stencilMask(bt),Ye=bt)},setFunc:function(bt,Ft,Bt){(Xe!==bt||Ue!==Ft||we!==Bt)&&(i.stencilFunc(bt,Ft,Bt),Xe=bt,Ue=Ft,we=Bt)},setOp:function(bt,Ft,Bt){(pe!==bt||Ke!==Ft||st!==Bt)&&(i.stencilOp(bt,Ft,Bt),pe=bt,Ke=Ft,st=Bt)},setLocked:function(bt){L=bt},setClear:function(bt){vt!==bt&&(i.clearStencil(bt),vt=bt)},reset:function(){L=!1,Ye=null,Xe=null,Ue=null,we=null,pe=null,Ke=null,st=null,vt=null}}}let r=new t,o=new n,a=new s,f=new WeakMap,c=new WeakMap,l={},h={},m=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,S=null,T=null,D=null,w=null,F=new Rt(0,0,0),O=0,C=!1,M=null,N=null,Z=null,z=null,ie=null,ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,Ie=0,he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(Ie=parseFloat(/^WebGL (\d)/.exec(he)[1]),ne=Ie>=1):he.indexOf("OpenGL ES")!==-1&&(Ie=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),ne=Ie>=2);let De=null,Le={},Te=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),He=new kt().fromArray(Te),Ge=new kt().fromArray(Pe);function rt(L,Ye,Xe,Ue){let we=new Uint8Array(4),pe=i.createTexture();i.bindTexture(L,pe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Xe;Ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Ye,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Ye+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return pe}let q={};q[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(ps),V(!1),fe(oc),de(i.CULL_FACE),Y(gi);function de(L){l[L]!==!0&&(i.enable(L),l[L]=!0)}function W(L){l[L]!==!1&&(i.disable(L),l[L]=!1)}function ae(L,Ye){return h[L]!==Ye?(i.bindFramebuffer(L,Ye),h[L]=Ye,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ye),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ye),!0):!1}function U(L,Ye){let Xe=d,Ue=!1;if(L){Xe=m.get(Ye),Xe===void 0&&(Xe=[],m.set(Ye,Xe));let we=L.textures;if(Xe.length!==we.length||Xe[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ke=we.length;pe<Ke;pe++)Xe[pe]=i.COLOR_ATTACHMENT0+pe;Xe.length=we.length,Ue=!0}}else Xe[0]!==i.BACK&&(Xe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Xe)}function X(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let se={[Ji]:i.FUNC_ADD,[Fl]:i.FUNC_SUBTRACT,[Ll]:i.FUNC_REVERSE_SUBTRACT};se[Nl]=i.MIN,se[Hl]=i.MAX;let re={[Ul]:i.ZERO,[Ol]:i.ONE,[Gl]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Wl]:i.SRC_ALPHA_SATURATE,[Vl]:i.DST_COLOR,[kl]:i.DST_ALPHA,[zl]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Xl]:i.ONE_MINUS_DST_ALPHA,[Kl]:i.CONSTANT_COLOR,[ql]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[Jl]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(L,Ye,Xe,Ue,we,pe,Ke,st,vt,bt){if(L===gi){_===!0&&(W(i.BLEND),_=!1);return}if(_===!1&&(de(i.BLEND),_=!0),L!==Dl){if(L!==g||bt!==C){if((p!==Ji||T!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,T=Ji),bt)switch(L){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",L);break}else switch(L){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",L);break}A=null,S=null,D=null,w=null,F.set(0,0,0),O=0,g=L,C=bt}return}we=we||Ye,pe=pe||Xe,Ke=Ke||Ue,(Ye!==p||we!==T)&&(i.blendEquationSeparate(se[Ye],se[we]),p=Ye,T=we),(Xe!==A||Ue!==S||pe!==D||Ke!==w)&&(i.blendFuncSeparate(re[Xe],re[Ue],re[pe],re[Ke]),A=Xe,S=Ue,D=pe,w=Ke),(st.equals(F)===!1||vt!==O)&&(i.blendColor(st.r,st.g,st.b,vt),F.copy(st),O=vt),g=L,C=!1}function v(L,Ye){L.side===rn?W(i.CULL_FACE):de(i.CULL_FACE);let Xe=L.side===An;Ye&&(Xe=!Xe),V(Xe),L.blending===ds&&L.transparent===!1?Y(gi):Y(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ue=L.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Q(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function fe(L){L!==Bl?(de(i.CULL_FACE),L!==N&&(L===oc?i.cullFace(i.BACK):L===Pl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),N=L}function $(L){L!==Z&&(ne&&i.lineWidth(L),Z=L)}function Q(L,Ye,Xe){L?(de(i.POLYGON_OFFSET_FILL),(z!==Ye||ie!==Xe)&&(i.polygonOffset(Ye,Xe),z=Ye,ie=Xe)):W(i.POLYGON_OFFSET_FILL)}function Ee(L){L?de(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function ge(L){L===void 0&&(L=i.TEXTURE0+ce-1),De!==L&&(i.activeTexture(L),De=L)}function Ce(L,Ye,Xe){Xe===void 0&&(De===null?Xe=i.TEXTURE0+ce-1:Xe=De);let Ue=Le[Xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},Le[Xe]=Ue),(Ue.type!==L||Ue.texture!==Ye)&&(De!==Xe&&(i.activeTexture(Xe),De=Xe),i.bindTexture(L,Ye||q[L]),Ue.type=L,Ue.texture=Ye)}function E(){let L=Le[De];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function G(){try{i.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function oe(){try{i.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Me(){try{i.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ne(){try{i.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Ve(){try{i.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function be(){try{i.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Be(L){He.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),He.copy(L))}function nt(L){Ge.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ge.copy(L))}function tt(L,Ye){let Xe=c.get(Ye);Xe===void 0&&(Xe=new WeakMap,c.set(Ye,Xe));let Ue=Xe.get(L);Ue===void 0&&(Ue=i.getUniformBlockIndex(Ye,L.name),Xe.set(L,Ue))}function ze(L,Ye){let Ue=c.get(Ye).get(L);f.get(Ye)!==Ue&&(i.uniformBlockBinding(Ye,Ue,L.__bindingPointIndex),f.set(Ye,Ue))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},De=null,Le={},h={},m=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,S=null,T=null,D=null,w=null,F=new Rt(0,0,0),O=0,C=!1,M=null,N=null,Z=null,z=null,ie=null,He.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:W,bindFramebuffer:ae,drawBuffers:U,useProgram:X,setBlending:Y,setMaterial:v,setFlipSided:V,setCullFace:fe,setLineWidth:$,setPolygonOffset:Q,setScissorTest:Ee,activeTexture:ge,bindTexture:Ce,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:K,texImage2D:Ve,texImage3D:be,updateUBOMapping:tt,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:G,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:qe,scissor:Be,viewport:nt,reset:Qe}}function ug(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,l=new WeakMap,h,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,y){return d?new OffscreenCanvas(E,y):Pr("canvas")}function _(E,y,K){let G=1,oe=Ce(E);if((oe.width>K||oe.height>K)&&(G=K/Math.max(oe.width,oe.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ee=Math.floor(G*oe.width),qe=Math.floor(G*oe.height);h===void 0&&(h=x(ee,qe));let Me=y?x(ee,qe):h;return Me.width=ee,Me.height=qe,Me.getContext("2d").drawImage(E,0,0,ee,qe),gt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+qe+")."),Me}else return"data"in E&&gt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,K,G,oe=!1){if(E!==null){if(i[E]!==void 0)return i[E];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee=y;if(y===i.RED&&(K===i.FLOAT&&(ee=i.R32F),K===i.HALF_FLOAT&&(ee=i.R16F),K===i.UNSIGNED_BYTE&&(ee=i.R8)),y===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.R8UI),K===i.UNSIGNED_SHORT&&(ee=i.R16UI),K===i.UNSIGNED_INT&&(ee=i.R32UI),K===i.BYTE&&(ee=i.R8I),K===i.SHORT&&(ee=i.R16I),K===i.INT&&(ee=i.R32I)),y===i.RG&&(K===i.FLOAT&&(ee=i.RG32F),K===i.HALF_FLOAT&&(ee=i.RG16F),K===i.UNSIGNED_BYTE&&(ee=i.RG8)),y===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RG8UI),K===i.UNSIGNED_SHORT&&(ee=i.RG16UI),K===i.UNSIGNED_INT&&(ee=i.RG32UI),K===i.BYTE&&(ee=i.RG8I),K===i.SHORT&&(ee=i.RG16I),K===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),K===i.UNSIGNED_INT&&(ee=i.RGB32UI),K===i.BYTE&&(ee=i.RGB8I),K===i.SHORT&&(ee=i.RGB16I),K===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),K===i.UNSIGNED_INT&&(ee=i.RGBA32UI),K===i.BYTE&&(ee=i.RGBA8I),K===i.SHORT&&(ee=i.RGBA16I),K===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let qe=oe?Rr:Pt.getTransfer(G);K===i.FLOAT&&(ee=i.RGBA32F),K===i.HALF_FLOAT&&(ee=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ee=qe===Nt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function T(E,y){let K;return E?y===null||y===ss||y===ir?K=i.DEPTH24_STENCIL8:y===xi?K=i.DEPTH32F_STENCIL8:y===nr&&(K=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ss||y===ir?K=i.DEPTH_COMPONENT24:y===xi?K=i.DEPTH_COMPONENT32F:y===nr&&(K=i.DEPTH_COMPONENT16),K}function D(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==In&&E.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function w(E){let y=E.target;y.removeEventListener("dispose",w),O(y),y.isVideoTexture&&l.delete(y)}function F(E){let y=E.target;y.removeEventListener("dispose",F),M(y)}function O(E){let y=n.get(E);if(y.__webglInit===void 0)return;let K=E.source,G=m.get(K);if(G){let oe=G[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&C(E),Object.keys(G).length===0&&m.delete(K)}n.remove(E)}function C(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let K=E.source,G=m.get(K);delete G[y.__cacheKey],o.memory.textures--}function M(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let oe=0;oe<y.__webglFramebuffer[G].length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[G][oe]);else i.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)i.deleteFramebuffer(y.__webglFramebuffer[G]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let K=E.textures;for(let G=0,oe=K.length;G<oe;G++){let ee=n.get(K[G]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(K[G])}n.remove(E)}let N=0;function Z(){N=0}function z(){let E=N;return E>=s.maxTextures&&gt("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),N+=1,E}function ie(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ce(E,y){let K=n.get(E);if(E.isVideoTexture&&Ee(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&K.__version!==E.version){let G=E.image;if(G===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,E,y);return}}else E.isExternalTexture&&(K.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+y)}function ne(E,y){let K=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&K.__version!==E.version){q(K,E,y);return}else E.isExternalTexture&&(K.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+y)}function Ie(E,y){let K=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&K.__version!==E.version){q(K,E,y);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+y)}function he(E,y){let K=n.get(E);if(E.version>0&&K.__version!==E.version){de(K,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+y)}let De={[ui]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},Le={[In]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Te={[ch]:i.NEVER,[mh]:i.ALWAYS,[lh]:i.LESS,[vc]:i.LEQUAL,[hh]:i.EQUAL,[ph]:i.GEQUAL,[uh]:i.GREATER,[dh]:i.NOTEQUAL};function Pe(E,y){if(y.type===xi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===jt||y.magFilter===Aa||y.magFilter===to||y.magFilter===Pn||y.minFilter===jt||y.minFilter===Aa||y.minFilter===to||y.minFilter===Pn)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,De[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,De[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,De[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Le[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Le[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===In||y.minFilter!==to&&y.minFilter!==Pn||y.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function He(E,y){let K=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",w));let G=y.source,oe=m.get(G);oe===void 0&&(oe={},m.set(G,oe));let ee=ie(y);if(ee!==E.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[ee].usedTimes++;let qe=oe[E.__cacheKey];qe!==void 0&&(oe[E.__cacheKey].usedTimes--,qe.usedTimes===0&&C(y)),E.__cacheKey=ee,E.__webglTexture=oe[ee].texture}return K}function Ge(E,y,K){return Math.floor(Math.floor(E/K)/y)}function rt(E,y,K,G){let ee=E.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,K,G,y.data);else{ee.sort((be,Be)=>be.start-Be.start);let qe=0;for(let be=1;be<ee.length;be++){let Be=ee[qe],nt=ee[be],tt=Be.start+Be.count,ze=Ge(nt.start,y.width,4),Qe=Ge(Be.start,y.width,4);nt.start<=tt+1&&ze===Qe&&Ge(nt.start+nt.count-1,y.width,4)===ze?Be.count=Math.max(Be.count,nt.start+nt.count-Be.start):(++qe,ee[qe]=nt)}ee.length=qe+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let be=0,Be=ee.length;be<Be;be++){let nt=ee[be],tt=Math.floor(nt.start/4),ze=Math.ceil(nt.count/4),Qe=tt%y.width,L=Math.floor(tt/y.width),Ye=ze,Xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Qe,L,Ye,Xe,K,G,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function q(E,y,K){let G=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=i.TEXTURE_3D);let oe=He(E,y),ee=y.source;t.bindTexture(G,E.__webglTexture,i.TEXTURE0+K);let qe=n.get(ee);if(ee.version!==qe.__version||oe===!0){t.activeTexture(i.TEXTURE0+K);let Me=Pt.getPrimaries(Pt.workingColorSpace),Ne=y.colorSpace===Hi?null:Pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===Hi||Me===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let be=_(y.image,!1,s.maxTextureSize);be=ge(y,be);let Be=r.convert(y.format,y.colorSpace),nt=r.convert(y.type),tt=S(y.internalFormat,Be,nt,y.colorSpace,y.isVideoTexture);Pe(G,y);let ze,Qe=y.mipmaps,L=y.isVideoTexture!==!0,Ye=qe.__version===void 0||oe===!0,Xe=ee.dataReady,Ue=D(y,be);if(y.isDepthTexture)tt=T(y.format===sr,y.type),Ye&&(L?t.texStorage2D(i.TEXTURE_2D,1,tt,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,tt,be.width,be.height,0,Be,nt,null));else if(y.isDataTexture)if(Qe.length>0){L&&Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,Qe[0].width,Qe[0].height);for(let we=0,pe=Qe.length;we<pe;we++)ze=Qe[we],L?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ze.width,ze.height,Be,nt,ze.data):t.texImage2D(i.TEXTURE_2D,we,tt,ze.width,ze.height,0,Be,nt,ze.data);y.generateMipmaps=!1}else L?(Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,be.width,be.height),Xe&&rt(y,be,Be,nt)):t.texImage2D(i.TEXTURE_2D,0,tt,be.width,be.height,0,Be,nt,be.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,tt,Qe[0].width,Qe[0].height,be.depth);for(let we=0,pe=Qe.length;we<pe;we++)if(ze=Qe[we],y.format!==ln)if(Be!==null)if(L){if(Xe)if(y.layerUpdates.size>0){let Ke=Ic(ze.width,ze.height,y.format,y.type);for(let st of y.layerUpdates){let vt=ze.data.subarray(st*Ke/ze.data.BYTES_PER_ELEMENT,(st+1)*Ke/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,st,ze.width,ze.height,1,Be,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ze.width,ze.height,be.depth,Be,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,tt,ze.width,ze.height,be.depth,0,ze.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ze.width,ze.height,be.depth,Be,nt,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,tt,ze.width,ze.height,be.depth,0,Be,nt,ze.data)}else{L&&Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,Qe[0].width,Qe[0].height);for(let we=0,pe=Qe.length;we<pe;we++)ze=Qe[we],y.format!==ln?Be!==null?L?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,ze.width,ze.height,Be,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,we,tt,ze.width,ze.height,0,ze.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ze.width,ze.height,Be,nt,ze.data):t.texImage2D(i.TEXTURE_2D,we,tt,ze.width,ze.height,0,Be,nt,ze.data)}else if(y.isDataArrayTexture)if(L){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,tt,be.width,be.height,be.depth),Xe)if(y.layerUpdates.size>0){let we=Ic(be.width,be.height,y.format,y.type);for(let pe of y.layerUpdates){let Ke=be.data.subarray(pe*we/be.data.BYTES_PER_ELEMENT,(pe+1)*we/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,be.width,be.height,1,Be,nt,Ke)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Be,nt,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,be.width,be.height,be.depth,0,Be,nt,be.data);else if(y.isData3DTexture)L?(Ye&&t.texStorage3D(i.TEXTURE_3D,Ue,tt,be.width,be.height,be.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Be,nt,be.data)):t.texImage3D(i.TEXTURE_3D,0,tt,be.width,be.height,be.depth,0,Be,nt,be.data);else if(y.isFramebufferTexture){if(Ye)if(L)t.texStorage2D(i.TEXTURE_2D,Ue,tt,be.width,be.height);else{let we=be.width,pe=be.height;for(let Ke=0;Ke<Ue;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,tt,we,pe,0,Be,nt,null),we>>=1,pe>>=1}}else if(Qe.length>0){if(L&&Ye){let we=Ce(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,tt,we.width,we.height)}for(let we=0,pe=Qe.length;we<pe;we++)ze=Qe[we],L?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Be,nt,ze):t.texImage2D(i.TEXTURE_2D,we,tt,Be,nt,ze);y.generateMipmaps=!1}else if(L){if(Ye){let we=Ce(be);t.texStorage2D(i.TEXTURE_2D,Ue,tt,we.width,we.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,nt,be)}else t.texImage2D(i.TEXTURE_2D,0,tt,Be,nt,be);g(y)&&p(G),qe.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function de(E,y,K){if(y.image.length!==6)return;let G=He(E,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+K);let ee=n.get(oe);if(oe.version!==ee.__version||G===!0){t.activeTexture(i.TEXTURE0+K);let qe=Pt.getPrimaries(Pt.workingColorSpace),Me=y.colorSpace===Hi?null:Pt.getPrimaries(y.colorSpace),Ne=y.colorSpace===Hi||qe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,Be=[];for(let pe=0;pe<6;pe++)!Ve&&!be?Be[pe]=_(y.image[pe],!0,s.maxCubemapSize):Be[pe]=be?y.image[pe].image:y.image[pe],Be[pe]=ge(y,Be[pe]);let nt=Be[0],tt=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),Qe=S(y.internalFormat,tt,ze,y.colorSpace),L=y.isVideoTexture!==!0,Ye=ee.__version===void 0||G===!0,Xe=oe.dataReady,Ue=D(y,nt);Pe(i.TEXTURE_CUBE_MAP,y);let we;if(Ve){L&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Qe,nt.width,nt.height);for(let pe=0;pe<6;pe++){we=Be[pe].mipmaps;for(let Ke=0;Ke<we.length;Ke++){let st=we[Ke];y.format!==ln?tt!==null?L?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,st.width,st.height,tt,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,Qe,st.width,st.height,0,st.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,st.width,st.height,tt,ze,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,Qe,st.width,st.height,0,tt,ze,st.data)}}}else{if(we=y.mipmaps,L&&Ye){we.length>0&&Ue++;let pe=Ce(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Qe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(be){L?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be[pe].width,Be[pe].height,tt,ze,Be[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,Be[pe].width,Be[pe].height,0,tt,ze,Be[pe].data);for(let Ke=0;Ke<we.length;Ke++){let vt=we[Ke].image[pe].image;L?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,vt.width,vt.height,tt,ze,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,Qe,vt.width,vt.height,0,tt,ze,vt.data)}}else{L?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,tt,ze,Be[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,tt,ze,Be[pe]);for(let Ke=0;Ke<we.length;Ke++){let st=we[Ke];L?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,tt,ze,st.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,Qe,tt,ze,st.image[pe])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),ee.__version=oe.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function W(E,y,K,G,oe,ee){let qe=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),Ne=S(K.internalFormat,qe,Me,K.colorSpace),Ve=n.get(y),be=n.get(K);if(be.__renderTarget=y,!Ve.__hasExternalTextures){let Be=Math.max(1,y.width>>ee),nt=Math.max(1,y.height>>ee);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Ne,Be,nt,y.depth,0,qe,Me,null):t.texImage2D(oe,ee,Ne,Be,nt,0,qe,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Q(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,oe,be.__webglTexture,0,$(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,oe,be.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,y,K){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let G=y.depthTexture,oe=G&&G.isDepthTexture?G.type:null,ee=T(y.stencilBuffer,oe),qe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=$(y);Q(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ee,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,E)}else{let G=y.textures;for(let oe=0;oe<G.length;oe++){let ee=G[oe],qe=r.convert(ee.format,ee.colorSpace),Me=r.convert(ee.type),Ne=S(ee.internalFormat,qe,Me,ee.colorSpace),Ve=$(y);K&&Q(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ne,y.width,y.height):Q(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(y.depthTexture);G.__renderTarget=y,(!G.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ce(y.depthTexture,0);let oe=G.__webglTexture,ee=$(y);if(y.depthTexture.format===Vs)Q(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(y.depthTexture.format===sr)Q(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function X(E){let y=n.get(E),K=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",oe)};G.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=G}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let G=E.texture.mipmaps;G&&G.length>0?U(y.__webglFramebuffer[0],E):U(y.__webglFramebuffer,E)}else if(K){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=i.createRenderbuffer(),ae(y.__webglDepthbuffer[G],E,!1);else{let oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}else{let G=E.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ae(y.__webglDepthbuffer,E,!1);else{let oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,y,K){let G=n.get(E);y!==void 0&&W(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&X(E)}function re(E){let y=E.texture,K=n.get(E),G=n.get(y);E.addEventListener("dispose",F);let oe=E.textures,ee=E.isWebGLCubeRenderTarget===!0,qe=oe.length>1;if(qe||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=y.version,o.memory.textures++),ee){K.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(y.mipmaps&&y.mipmaps.length>0){K.__webglFramebuffer[Me]=[];for(let Ne=0;Ne<y.mipmaps.length;Ne++)K.__webglFramebuffer[Me][Ne]=i.createFramebuffer()}else K.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){K.__webglFramebuffer=[];for(let Me=0;Me<y.mipmaps.length;Me++)K.__webglFramebuffer[Me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(qe)for(let Me=0,Ne=oe.length;Me<Ne;Me++){let Ve=n.get(oe[Me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Q(E)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let Ne=oe[Me];K.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Me]);let Ve=r.convert(Ne.format,Ne.colorSpace),be=r.convert(Ne.type),Be=S(Ne.internalFormat,Ve,be,Ne.colorSpace,E.isXRRenderTarget===!0),nt=$(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Be,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,K.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(K.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,y);for(let Me=0;Me<6;Me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)W(K.__webglFramebuffer[Me][Ne],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ne);else W(K.__webglFramebuffer[Me],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Me=0,Ne=oe.length;Me<Ne;Me++){let Ve=oe[Me],be=n.get(Ve),Be=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Be=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,be.__webglTexture),Pe(Be,Ve),W(K.__webglFramebuffer,E,Ve,i.COLOR_ATTACHMENT0+Me,Be,0),g(Ve)&&p(Be)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Me=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,G.__webglTexture),Pe(Me,y),y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)W(K.__webglFramebuffer[Ne],E,y,i.COLOR_ATTACHMENT0,Me,Ne);else W(K.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Me,0);g(y)&&p(Me),t.unbindTexture()}E.depthBuffer&&X(E)}function Y(E){let y=E.textures;for(let K=0,G=y.length;K<G;K++){let oe=y[K];if(g(oe)){let ee=A(E),qe=n.get(oe).__webglTexture;t.bindTexture(ee,qe),p(ee),t.unbindTexture()}}}let v=[],V=[];function fe(E){if(E.samples>0){if(Q(E)===!1){let y=E.textures,K=E.width,G=E.height,oe=i.COLOR_BUFFER_BIT,ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(E),Me=y.length>1;if(Me)for(let Ve=0;Ve<y.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);let Ne=E.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Ve=0;Ve<y.length;Ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ve]);let be=n.get(y[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,K,G,0,0,K,G,oe,i.NEAREST),f===!0&&(v.length=0,V.length=0,v.push(i.COLOR_ATTACHMENT0+Ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(v.push(ee),V.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,v))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Ve=0;Ve<y.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ve]);let be=n.get(y[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&f){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function $(E){return Math.min(s.maxSamples,E.samples)}function Q(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(E){let y=o.render.frame;l.get(E)!==y&&(l.set(E,y),E.update())}function ge(E,y){let K=E.colorSpace,G=E.format,oe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||K!==ms&&K!==Hi&&(Pt.getTransfer(K)===Nt?(G!==ln||oe!==si)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",K)),y}function Ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=Z,this.setTexture2D=ce,this.setTexture2DArray=ne,this.setTexture3D=Ie,this.setTextureCube=he,this.rebindTextures=se,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Q}function dg(i,e){function t(n,s=Hi){let r,o=Pt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===_c)return i.RGB;if(n===ln)return i.RGBA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===Ia)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Da||n===Fa||n===La)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ha||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ha)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===Ga||n===za||n===ka||n===Xa||n===Va||n===Ya||n===Wa||n===Ka||n===qa||n===Za||n===Ja||n===ja||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===ef||n===tf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nf||n===sf||n===rf||n===of)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===of)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",f=1,c=null,l=null,h=null,m=null,d=null,x=null,_=typeof XRWebGLBinding<"u",g=new zc,p={},A=t.getContextAttributes(),S=null,T=null,D=[],w=[],F=new Oe,O=null,C=new xn;C.viewport=new kt;let M=new xn;M.viewport=new kt;let N=[C,M],Z=new ua,z=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let de=D[q];return de===void 0&&(de=new js,D[q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(q){let de=D[q];return de===void 0&&(de=new js,D[q]=de),de.getGripSpace()},this.getHand=function(q){let de=D[q];return de===void 0&&(de=new js,D[q]=de),de.getHandSpace()};function ce(q){let de=w.indexOf(q.inputSource);if(de===-1)return;let W=D[de];W!==void 0&&(W.update(q.inputSource,q.frame,c||o),W.dispatchEvent({type:q.type,data:q.inputSource}))}function ne(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",Ie);for(let q=0;q<D.length;q++){let de=w[q];de!==null&&(w[q]=null,D[q].disconnect(de))}z=null,ie=null,g.reset();for(let q in p)delete p[q];e.setRenderTarget(S),d=null,m=null,h=null,s=null,T=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",Ie),A.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(F),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,ae=null,U=null;A.depth&&(U=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=A.stencil?sr:Vs,ae=A.stencil?ir:ss);let X={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(X),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new Xn(m.textureWidth,m.textureHeight,{format:ln,type:si,depthTexture:new Or(m.textureWidth,m.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let W={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Xn(d.framebufferWidth,d.framebufferHeight,{format:ln,type:si,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ie(q){for(let de=0;de<q.removed.length;de++){let W=q.removed[de],ae=w.indexOf(W);ae>=0&&(w[ae]=null,D[ae].disconnect(W))}for(let de=0;de<q.added.length;de++){let W=q.added[de],ae=w.indexOf(W);if(ae===-1){for(let X=0;X<D.length;X++)if(X>=w.length){w.push(W),ae=X;break}else if(w[X]===null){w[X]=W,ae=X;break}if(ae===-1)break}let U=D[ae];U&&U.connect(W)}}let he=new k,De=new k;function Le(q,de,W){he.setFromMatrixPosition(de.matrixWorld),De.setFromMatrixPosition(W.matrixWorld);let ae=he.distanceTo(De),U=de.projectionMatrix.elements,X=W.projectionMatrix.elements,se=U[14]/(U[10]-1),re=U[14]/(U[10]+1),Y=(U[9]+1)/U[5],v=(U[9]-1)/U[5],V=(U[8]-1)/U[0],fe=(X[8]+1)/X[0],$=se*V,Q=se*fe,Ee=ae/(-V+fe),ge=Ee*-V;if(de.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ge),q.translateZ(Ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),U[10]===-1)q.projectionMatrix.copy(de.projectionMatrix),q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Ce=se+Ee,E=re+Ee,y=$-ge,K=Q+(ae-ge),G=Y*re/E*Ce,oe=v*re/E*Ce;q.projectionMatrix.makePerspective(y,K,G,oe,Ce,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Te(q,de){de===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(de.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let de=q.near,W=q.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(W=g.depthFar)),Z.near=M.near=C.near=de,Z.far=M.far=C.far=W,(z!==Z.near||ie!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),z=Z.near,ie=Z.far),Z.layers.mask=q.layers.mask|6,C.layers.mask=Z.layers.mask&3,M.layers.mask=Z.layers.mask&5;let ae=q.parent,U=Z.cameras;Te(Z,ae);for(let X=0;X<U.length;X++)Te(U[X],ae);U.length===2?Le(Z,C,M):Z.projectionMatrix.copy(C.projectionMatrix),Pe(q,Z,ae)};function Pe(q,de,W){W===null?q.matrix.copy(de.matrixWorld):(q.matrix.copy(W.matrixWorld),q.matrix.invert(),q.matrix.multiply(de.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(de.projectionMatrix),q.projectionMatrixInverse.copy(de.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(m===null&&d===null))return f},this.setFoveation=function(q){f=q,m!==null&&(m.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(q){return p[q]};let He=null;function Ge(q,de){if(l=de.getViewerPose(c||o),x=de,l!==null){let W=l.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ae=!1;W.length!==Z.cameras.length&&(Z.cameras.length=0,ae=!0);for(let re=0;re<W.length;re++){let Y=W[re],v=null;if(d!==null)v=d.getViewport(Y);else{let fe=h.getViewSubImage(m,Y);v=fe.viewport,re===0&&(e.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(T))}let V=N[re];V===void 0&&(V=new xn,V.layers.enable(re),V.viewport=new kt,N[re]=V),V.matrix.fromArray(Y.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Y.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(v.x,v.y,v.width,v.height),re===0&&(Z.matrix.copy(V.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ae===!0&&Z.cameras.push(V)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let re=h.getDepthInformation(W[0]);re&&re.isValid&&re.texture&&g.init(re,s.renderState)}if(U&&U.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let re=0;re<W.length;re++){let Y=W[re].camera;if(Y){let v=p[Y];v||(v=new Gr,p[Y]=v);let V=h.getCameraImage(Y);v.sourceTexture=V}}}}for(let W=0;W<D.length;W++){let ae=w[W],U=D[W];ae!==null&&U!==void 0&&U.update(ae,de,c||o)}He&&He(q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),x=null}let rt=new Kh;rt.setAnimationLoop(Ge),this.setAnimationLoop=function(q){He=q},this.dispose=function(){}}},Cs=new ni,gg=new Wt;function xg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Cc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,S,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),l(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&d(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?f(g,p,A,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===An&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===An&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),S=A.envMap,T=A.envMapRotation;S&&(g.envMap.value=S,Cs.copy(T),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Cs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function f(g,p,A,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _g(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,S){let T=S.program;n.uniformBlockBinding(A,T)}function c(A,S){let T=s[A.id];T===void 0&&(x(A),T=l(A),s[A.id]=T,A.addEventListener("dispose",g));let D=S.program;n.updateUBOMapping(A,D);let w=e.render.frame;r[A.id]!==w&&(m(A),r[A.id]=w)}function l(A){let S=h();A.__bindingPointIndex=S;let T=i.createBuffer(),D=A.__size,w=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,T),T}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let S=s[A.id],T=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,F=T.length;w<F;w++){let O=Array.isArray(T[w])?T[w]:[T[w]];for(let C=0,M=O.length;C<M;C++){let N=O[C];if(d(N,w,C,D)===!0){let Z=N.__offset,z=Array.isArray(N.value)?N.value:[N.value],ie=0;for(let ce=0;ce<z.length;ce++){let ne=z[ce],Ie=_(ne);typeof ne=="number"||typeof ne=="boolean"?(N.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,Z+ie,N.__data)):ne.isMatrix3?(N.__data[0]=ne.elements[0],N.__data[1]=ne.elements[1],N.__data[2]=ne.elements[2],N.__data[3]=0,N.__data[4]=ne.elements[3],N.__data[5]=ne.elements[4],N.__data[6]=ne.elements[5],N.__data[7]=0,N.__data[8]=ne.elements[6],N.__data[9]=ne.elements[7],N.__data[10]=ne.elements[8],N.__data[11]=0):(ne.toArray(N.__data,ie),ie+=Ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,S,T,D){let w=A.value,F=S+"_"+T;if(D[F]===void 0)return typeof w=="number"||typeof w=="boolean"?D[F]=w:D[F]=w.clone(),!0;{let O=D[F];if(typeof w=="number"||typeof w=="boolean"){if(O!==w)return D[F]=w,!0}else if(O.equals(w)===!1)return O.copy(w),!0}return!1}function x(A){let S=A.uniforms,T=0,D=16;for(let F=0,O=S.length;F<O;F++){let C=Array.isArray(S[F])?S[F]:[S[F]];for(let M=0,N=C.length;M<N;M++){let Z=C[M],z=Array.isArray(Z.value)?Z.value:[Z.value];for(let ie=0,ce=z.length;ie<ce;ie++){let ne=z[ie],Ie=_(ne),he=T%D,De=he%Ie.boundary,Le=he+De;T+=De,Le!==0&&D-Le<Ie.storage&&(T+=D-Le),Z.__data=new Float32Array(Ie.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=T,T+=Ie.storage}}}let w=T%D;return w>0&&(T+=D-w),A.__size=T,A.__cache={},this}function _(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):gt("WebGLRenderer: Unsupported uniform value type.",A),S}function g(A){let S=A.target;S.removeEventListener("dispose",g);let T=o.indexOf(S.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:f,update:c,dispose:p}}var yg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Oi=null;function vg(){return Oi===null&&(Oi=new Yn(yg,32,32,Ia,Ni),Oi.minFilter=jt,Oi.magFilter=jt,Oi.wrapS=hi,Oi.wrapT=hi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var lf=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Set([Ba,Ra,Ea]),_=new Set([si,ss,nr,ir,Ta,wa]),g=new Uint32Array(4),p=new Int32Array(4),A=null,S=null,T=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,F=!1;this._outputColorSpace=Nn;let O=0,C=0,M=null,N=-1,Z=null,z=new kt,ie=new kt,ce=null,ne=new Rt(0),Ie=0,he=t.width,De=t.height,Le=1,Te=null,Pe=null,He=new kt(0,0,he,De),Ge=new kt(0,0,he,De),rt=!1,q=new Qs,de=!1,W=!1,ae=new Wt,U=new k,X=new kt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Y(){return M===null?Le:1}let v=n;function V(u,b){return t.getContext(u,b)}try{let u={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),v===null){let b="webgl2";if(v=V(b,u),v===null)throw V(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw u("WebGLRenderer: "+u.message),u}let fe,$,Q,Ee,ge,Ce,E,y,K,G,oe,ee,qe,Me,Ne,Ve,be,Be,nt,tt,ze,Qe,L,Ye;function Xe(){fe=new N0(v),fe.init(),Qe=new dg(v,fe),$=new w0(v,fe,e,Qe),Q=new hg(v,fe),$.reversedDepthBuffer&&m&&Q.buffers.depth.setReversed(!0),Ee=new O0(v),ge=new $m,Ce=new ug(v,fe,Q,ge,$,Qe,Ee),E=new I0(w),y=new L0(w),K=new Xd(v),L=new C0(v,K),G=new H0(v,K,Ee,L),oe=new z0(v,G,K,Ee),nt=new G0(v,$,Ce),Ve=new E0(ge),ee=new jm(w,E,y,fe,$,L,Ve),qe=new xg(w,ge),Me=new eg,Ne=new og(fe),Be=new A0(w,E,y,Q,oe,d,f),be=new cg(w,oe,$),Ye=new _g(v,Ee,$,Q),tt=new T0(v,fe,Ee),ze=new U0(v,fe,Ee),Ee.programs=ee.programs,w.capabilities=$,w.extensions=fe,w.properties=ge,w.renderLists=Me,w.shadowMap=be,w.state=Q,w.info=Ee}Xe();let Ue=new kc(w,v);this.xr=Ue,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let u=fe.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){let u=fe.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(u){u!==void 0&&(Le=u,this.setSize(he,De,!1))},this.getSize=function(u){return u.set(he,De)},this.setSize=function(u,b,R=!0){if(Ue.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}he=u,De=b,t.width=Math.floor(u*Le),t.height=Math.floor(b*Le),R===!0&&(t.style.width=u+"px",t.style.height=b+"px"),this.setViewport(0,0,u,b)},this.getDrawingBufferSize=function(u){return u.set(he*Le,De*Le).floor()},this.setDrawingBufferSize=function(u,b,R){he=u,De=b,Le=R,t.width=Math.floor(u*R),t.height=Math.floor(b*R),this.setViewport(0,0,u,b)},this.getCurrentViewport=function(u){return u.copy(z)},this.getViewport=function(u){return u.copy(He)},this.setViewport=function(u,b,R,P){u.isVector4?He.set(u.x,u.y,u.z,u.w):He.set(u,b,R,P),Q.viewport(z.copy(He).multiplyScalar(Le).round())},this.getScissor=function(u){return u.copy(Ge)},this.setScissor=function(u,b,R,P){u.isVector4?Ge.set(u.x,u.y,u.z,u.w):Ge.set(u,b,R,P),Q.scissor(ie.copy(Ge).multiplyScalar(Le).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(u){Q.setScissorTest(rt=u)},this.setOpaqueSort=function(u){Te=u},this.setTransparentSort=function(u){Pe=u},this.getClearColor=function(u){return u.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(u=!0,b=!0,R=!0){let P=0;if(u){let B=!1;if(M!==null){let j=M.texture.format;B=x.has(j)}if(B){let j=M.texture.type,te=_.has(j),_e=Be.getClearColor(),le=Be.getClearAlpha(),Re=_e.r,xe=_e.g,ye=_e.b;te?(g[0]=Re,g[1]=xe,g[2]=ye,g[3]=le,v.clearBufferuiv(v.COLOR,0,g)):(p[0]=Re,p[1]=xe,p[2]=ye,p[3]=le,v.clearBufferiv(v.COLOR,0,p))}else P|=v.COLOR_BUFFER_BIT}b&&(P|=v.DEPTH_BUFFER_BIT),R&&(P|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Be.dispose(),Me.dispose(),Ne.dispose(),ge.dispose(),E.dispose(),y.dispose(),oe.dispose(),L.dispose(),Ye.dispose(),ee.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",dn),Ue.removeEventListener("sessionend",It),Xt.stop()};function we(u){u.preventDefault(),Sc("WebGLRenderer: Context Lost."),F=!0}function pe(){Sc("WebGLRenderer: Context Restored."),F=!1;let u=Ee.autoReset,b=be.enabled,R=be.autoUpdate,P=be.needsUpdate,B=be.type;Xe(),Ee.autoReset=u,be.enabled=b,be.autoUpdate=R,be.needsUpdate=P,be.type=B}function Ke(u){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function st(u){let b=u.target;b.removeEventListener("dispose",st),vt(b)}function vt(u){bt(u),ge.remove(u)}function bt(u){let b=ge.get(u).programs;b!==void 0&&(b.forEach(function(R){ee.releaseProgram(R)}),u.isShaderMaterial&&ee.releaseShaderCache(u))}this.renderBufferDirect=function(u,b,R,P,B,j){b===null&&(b=se);let te=B.isMesh&&B.matrixWorld.determinant()<0,_e=ut(u,b,R,P,B);Q.setMaterial(P,te);let le=R.index,Re=1;if(P.wireframe===!0){if(le=G.getWireframeAttribute(R),le===void 0)return;Re=2}let xe=R.drawRange,ye=R.attributes.position,ve=xe.start*Re,ke=(xe.start+xe.count)*Re;j!==null&&(ve=Math.max(ve,j.start*Re),ke=Math.min(ke,(j.start+j.count)*Re)),le!==null?(ve=Math.max(ve,0),ke=Math.min(ke,le.count)):ye!=null&&(ve=Math.max(ve,0),ke=Math.min(ke,ye.count));let ct=ke-ve;if(ct<0||ct===1/0)return;L.setup(B,P,_e,R,le);let dt,mt=tt;if(le!==null&&(dt=K.get(le),mt=ze,mt.setIndex(dt)),B.isMesh)P.wireframe===!0?(Q.setLineWidth(P.wireframeLinewidth*Y()),mt.setMode(v.LINES)):mt.setMode(v.TRIANGLES);else if(B.isLine){let Ze=P.linewidth;Ze===void 0&&(Ze=1),Q.setLineWidth(Ze*Y()),B.isLineSegments?mt.setMode(v.LINES):B.isLineLoop?mt.setMode(v.LINE_LOOP):mt.setMode(v.LINE_STRIP)}else B.isPoints?mt.setMode(v.POINTS):B.isSprite&&mt.setMode(v.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ws("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ze=B._multiDrawStarts,at=B._multiDrawCounts,Je=B._multiDrawCount,ht=le?K.get(le).bytesPerElement:1,Lt=ge.get(P).currentProgram.getUniforms();for(let I=0;I<Je;I++)Lt.setValue(v,"_gl_DrawID",I),mt.render(Ze[I]/ht,at[I])}else if(B.isInstancedMesh)mt.renderInstances(ve,ct,B.count);else if(R.isInstancedBufferGeometry){let Ze=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,at=Math.min(R.instanceCount,Ze);mt.renderInstances(ve,ct,at)}else mt.render(ve,ct)};function Ft(u,b,R){u.transparent===!0&&u.side===rn&&u.forceSinglePass===!1?(u.side=An,u.needsUpdate=!0,Ae(u,b,R),u.side=Ri,u.needsUpdate=!0,Ae(u,b,R),u.side=rn):Ae(u,b,R)}this.compile=function(u,b,R=null){R===null&&(R=u),S=Ne.get(R),S.init(b),D.push(S),R.traverseVisible(function(B){B.isLight&&B.layers.test(b.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),u!==R&&u.traverseVisible(function(B){B.isLight&&B.layers.test(b.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),S.setupLights();let P=new Set;return u.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let j=B.material;if(j)if(Array.isArray(j))for(let te=0;te<j.length;te++){let _e=j[te];Ft(_e,R,B),P.add(_e)}else Ft(j,R,B),P.add(j)}),S=D.pop(),P},this.compileAsync=function(u,b,R=null){let P=this.compile(u,b,R);return new Promise(B=>{function j(){if(P.forEach(function(te){ge.get(te).currentProgram.isReady()&&P.delete(te)}),P.size===0){B(u);return}setTimeout(j,10)}fe.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Bt=null;function Tn(u){Bt&&Bt(u)}function dn(){Xt.stop()}function It(){Xt.start()}let Xt=new Kh;Xt.setAnimationLoop(Tn),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(u){Bt=u,Ue.setAnimationLoop(u),u===null?Xt.stop():Xt.start()},Ue.addEventListener("sessionstart",dn),Ue.addEventListener("sessionend",It),this.render=function(u,b){if(b!==void 0&&b.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(b),b=Ue.getCamera()),u.isScene===!0&&u.onBeforeRender(w,u,b,M),S=Ne.get(u,D.length),S.init(b),D.push(S),ae.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),q.setFromProjectionMatrix(ae,ei,b.reversedDepth),W=this.localClippingEnabled,de=Ve.init(this.clippingPlanes,W),A=Me.get(u,T.length),A.init(),T.push(A),Ue.enabled===!0&&Ue.isPresenting===!0){let j=w.xr.getDepthSensingMesh();j!==null&&wn(j,b,-1/0,w.sortObjects)}wn(u,b,0,w.sortObjects),A.finish(),w.sortObjects===!0&&A.sort(Te,Pe),re=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,re&&Be.addToRenderList(A,u),this.info.render.frame++,de===!0&&Ve.beginShadows();let R=S.state.shadowsArray;be.render(R,u,b),de===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=A.opaque,B=A.transmissive;if(S.setupLights(),b.isArrayCamera){let j=b.cameras;if(B.length>0)for(let te=0,_e=j.length;te<_e;te++){let le=j[te];fn(P,B,u,le)}re&&Be.render(u);for(let te=0,_e=j.length;te<_e;te++){let le=j[te];nn(A,u,le,le.viewport)}}else B.length>0&&fn(P,B,u,b),re&&Be.render(u),nn(A,u,b);M!==null&&C===0&&(Ce.updateMultisampleRenderTarget(M),Ce.updateRenderTargetMipmap(M)),u.isScene===!0&&u.onAfterRender(w,u,b),L.resetDefaultState(),N=-1,Z=null,D.pop(),D.length>0?(S=D[D.length-1],de===!0&&Ve.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?A=T[T.length-1]:A=null};function wn(u,b,R,P){if(u.visible===!1)return;if(u.layers.test(b.layers)){if(u.isGroup)R=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(b);else if(u.isLight)S.pushLight(u),u.castShadow&&S.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||q.intersectsSprite(u)){P&&X.setFromMatrixPosition(u.matrixWorld).applyMatrix4(ae);let te=oe.update(u),_e=u.material;_e.visible&&A.push(u,te,_e,R,X.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||q.intersectsObject(u))){let te=oe.update(u),_e=u.material;if(P&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),X.copy(u.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),X.copy(te.boundingSphere.center)),X.applyMatrix4(u.matrixWorld).applyMatrix4(ae)),Array.isArray(_e)){let le=te.groups;for(let Re=0,xe=le.length;Re<xe;Re++){let ye=le[Re],ve=_e[ye.materialIndex];ve&&ve.visible&&A.push(u,te,ve,R,X.z,ye)}}else _e.visible&&A.push(u,te,_e,R,X.z,null)}}let j=u.children;for(let te=0,_e=j.length;te<_e;te++)wn(j[te],b,R,P)}function nn(u,b,R,P){let{opaque:B,transmissive:j,transparent:te}=u;S.setupLightsView(R),de===!0&&Ve.setGlobalState(w.clippingPlanes,R),P&&Q.viewport(z.copy(P)),B.length>0&&Fe(B,b,R),j.length>0&&Fe(j,b,R),te.length>0&&Fe(te,b,R),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function fn(u,b,R,P){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[P.id]===void 0&&(S.state.transmissionRenderTarget[P.id]=new Xn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Ni:si,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let j=S.state.transmissionRenderTarget[P.id],te=P.viewport||z;j.setSize(te.z*w.transmissionResolutionScale,te.w*w.transmissionResolutionScale);let _e=w.getRenderTarget(),le=w.getActiveCubeFace(),Re=w.getActiveMipmapLevel();w.setRenderTarget(j),w.getClearColor(ne),Ie=w.getClearAlpha(),Ie<1&&w.setClearColor(16777215,.5),w.clear(),re&&Be.render(R);let xe=w.toneMapping;w.toneMapping=Li;let ye=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),S.setupLightsView(P),de===!0&&Ve.setGlobalState(w.clippingPlanes,P),Fe(u,R,P),Ce.updateMultisampleRenderTarget(j),Ce.updateRenderTargetMipmap(j),fe.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let ke=0,ct=b.length;ke<ct;ke++){let dt=b[ke],{object:mt,geometry:Ze,material:at,group:Je}=dt;if(at.side===rn&&mt.layers.test(P.layers)){let ht=at.side;at.side=An,at.needsUpdate=!0,J(mt,R,P,Ze,at,Je),at.side=ht,at.needsUpdate=!0,ve=!0}}ve===!0&&(Ce.updateMultisampleRenderTarget(j),Ce.updateRenderTargetMipmap(j))}w.setRenderTarget(_e,le,Re),w.setClearColor(ne,Ie),ye!==void 0&&(P.viewport=ye),w.toneMapping=xe}function Fe(u,b,R){let P=b.isScene===!0?b.overrideMaterial:null;for(let B=0,j=u.length;B<j;B++){let te=u[B],{object:_e,geometry:le,group:Re}=te,xe=te.material;xe.allowOverride===!0&&P!==null&&(xe=P),_e.layers.test(R.layers)&&J(_e,b,R,le,xe,Re)}}function J(u,b,R,P,B,j){u.onBeforeRender(w,b,R,P,B,j),u.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),B.onBeforeRender(w,b,R,P,u,j),B.transparent===!0&&B.side===rn&&B.forceSinglePass===!1?(B.side=An,B.needsUpdate=!0,w.renderBufferDirect(R,b,P,B,u,j),B.side=Ri,B.needsUpdate=!0,w.renderBufferDirect(R,b,P,B,u,j),B.side=rn):w.renderBufferDirect(R,b,P,B,u,j),u.onAfterRender(w,b,R,P,B,j)}function Ae(u,b,R){b.isScene!==!0&&(b=se);let P=ge.get(u),B=S.state.lights,j=S.state.shadowsArray,te=B.state.version,_e=ee.getParameters(u,B.state,j,b,R),le=ee.getProgramCacheKey(_e),Re=P.programs;P.environment=u.isMeshStandardMaterial?b.environment:null,P.fog=b.fog,P.envMap=(u.isMeshStandardMaterial?y:E).get(u.envMap||P.environment),P.envMapRotation=P.environment!==null&&u.envMap===null?b.environmentRotation:u.envMapRotation,Re===void 0&&(u.addEventListener("dispose",st),Re=new Map,P.programs=Re);let xe=Re.get(le);if(xe!==void 0){if(P.currentProgram===xe&&P.lightsStateVersion===te)return pt(u,_e),xe}else _e.uniforms=ee.getUniforms(u),u.onBeforeCompile(_e,w),xe=ee.acquireProgram(_e,le),Re.set(le,xe),P.uniforms=_e.uniforms;let ye=P.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(ye.clippingPlanes=Ve.uniform),pt(u,_e),P.needsLights=xt(u),P.lightsStateVersion=te,P.needsLights&&(ye.ambientLightColor.value=B.state.ambient,ye.lightProbe.value=B.state.probe,ye.directionalLights.value=B.state.directional,ye.directionalLightShadows.value=B.state.directionalShadow,ye.spotLights.value=B.state.spot,ye.spotLightShadows.value=B.state.spotShadow,ye.rectAreaLights.value=B.state.rectArea,ye.ltc_1.value=B.state.rectAreaLTC1,ye.ltc_2.value=B.state.rectAreaLTC2,ye.pointLights.value=B.state.point,ye.pointLightShadows.value=B.state.pointShadow,ye.hemisphereLights.value=B.state.hemi,ye.directionalShadowMap.value=B.state.directionalShadowMap,ye.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ye.spotShadowMap.value=B.state.spotShadowMap,ye.spotLightMatrix.value=B.state.spotLightMatrix,ye.spotLightMap.value=B.state.spotLightMap,ye.pointShadowMap.value=B.state.pointShadowMap,ye.pointShadowMatrix.value=B.state.pointShadowMatrix),P.currentProgram=xe,P.uniformsList=null,xe}function ot(u){if(u.uniformsList===null){let b=u.currentProgram.getUniforms();u.uniformsList=or.seqWithValue(b.seq,u.uniforms)}return u.uniformsList}function pt(u,b){let R=ge.get(u);R.outputColorSpace=b.outputColorSpace,R.batching=b.batching,R.batchingColor=b.batchingColor,R.instancing=b.instancing,R.instancingColor=b.instancingColor,R.instancingMorph=b.instancingMorph,R.skinning=b.skinning,R.morphTargets=b.morphTargets,R.morphNormals=b.morphNormals,R.morphColors=b.morphColors,R.morphTargetsCount=b.morphTargetsCount,R.numClippingPlanes=b.numClippingPlanes,R.numIntersection=b.numClipIntersection,R.vertexAlphas=b.vertexAlphas,R.vertexTangents=b.vertexTangents,R.toneMapping=b.toneMapping}function ut(u,b,R,P,B){b.isScene!==!0&&(b=se),Ce.resetTextureUnits();let j=b.fog,te=P.isMeshStandardMaterial?b.environment:null,_e=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ms,le=(P.isMeshStandardMaterial?y:E).get(P.envMap||te),Re=P.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,xe=!!R.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),ye=!!R.morphAttributes.position,ve=!!R.morphAttributes.normal,ke=!!R.morphAttributes.color,ct=Li;P.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ct=w.toneMapping);let dt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,mt=dt!==void 0?dt.length:0,Ze=ge.get(P),at=S.state.lights;if(de===!0&&(W===!0||u!==Z)){let je=u===Z&&P.id===N;Ve.setState(P,u,je)}let Je=!1;P.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==at.state.version||Ze.outputColorSpace!==_e||B.isBatchedMesh&&Ze.batching===!1||!B.isBatchedMesh&&Ze.batching===!0||B.isBatchedMesh&&Ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ze.instancing===!1||!B.isInstancedMesh&&Ze.instancing===!0||B.isSkinnedMesh&&Ze.skinning===!1||!B.isSkinnedMesh&&Ze.skinning===!0||B.isInstancedMesh&&Ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ze.instancingMorph===!1&&B.morphTexture!==null||Ze.envMap!==le||P.fog===!0&&Ze.fog!==j||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ve.numPlanes||Ze.numIntersection!==Ve.numIntersection)||Ze.vertexAlphas!==Re||Ze.vertexTangents!==xe||Ze.morphTargets!==ye||Ze.morphNormals!==ve||Ze.morphColors!==ke||Ze.toneMapping!==ct||Ze.morphTargetsCount!==mt)&&(Je=!0):(Je=!0,Ze.__version=P.version);let ht=Ze.currentProgram;Je===!0&&(ht=Ae(P,b,B));let Lt=!1,I=!1,H=!1,ue=ht.getUniforms(),Se=Ze.uniforms;if(Q.useProgram(ht.program)&&(Lt=!0,I=!0,H=!0),P.id!==N&&(N=P.id,I=!0),Lt||Z!==u){Q.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),ue.setValue(v,"projectionMatrix",u.projectionMatrix),ue.setValue(v,"viewMatrix",u.matrixWorldInverse);let We=ue.map.cameraPosition;We!==void 0&&We.setValue(v,U.setFromMatrixPosition(u.matrixWorld)),$.logarithmicDepthBuffer&&ue.setValue(v,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&ue.setValue(v,"isOrthographic",u.isOrthographicCamera===!0),Z!==u&&(Z=u,I=!0,H=!0)}if(B.isSkinnedMesh){ue.setOptional(v,B,"bindMatrix"),ue.setOptional(v,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ue.setValue(v,"boneTexture",je.boneTexture,Ce))}B.isBatchedMesh&&(ue.setOptional(v,B,"batchingTexture"),ue.setValue(v,"batchingTexture",B._matricesTexture,Ce),ue.setOptional(v,B,"batchingIdTexture"),ue.setValue(v,"batchingIdTexture",B._indirectTexture,Ce),ue.setOptional(v,B,"batchingColorTexture"),B._colorsTexture!==null&&ue.setValue(v,"batchingColorTexture",B._colorsTexture,Ce));let me=R.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&nt.update(B,R,ht),(I||Ze.receiveShadow!==B.receiveShadow)&&(Ze.receiveShadow=B.receiveShadow,ue.setValue(v,"receiveShadow",B.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(Se.envMap.value=le,Se.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&b.environment!==null&&(Se.envMapIntensity.value=b.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=vg()),I&&(ue.setValue(v,"toneMappingExposure",w.toneMappingExposure),Ze.needsLights&&yt(Se,H),j&&P.fog===!0&&qe.refreshFogUniforms(Se,j),qe.refreshMaterialUniforms(Se,P,Le,De,S.state.transmissionRenderTarget[u.id]),or.upload(v,ot(Ze),Se,Ce)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(or.upload(v,ot(Ze),Se,Ce),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&ue.setValue(v,"center",B.center),ue.setValue(v,"modelViewMatrix",B.modelViewMatrix),ue.setValue(v,"normalMatrix",B.normalMatrix),ue.setValue(v,"modelMatrix",B.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let je=P.uniformsGroups;for(let We=0,it=je.length;We<it;We++){let lt=je[We];Ye.update(lt,ht),Ye.bind(lt,ht)}}return ht}function yt(u,b){u.ambientLightColor.needsUpdate=b,u.lightProbe.needsUpdate=b,u.directionalLights.needsUpdate=b,u.directionalLightShadows.needsUpdate=b,u.pointLights.needsUpdate=b,u.pointLightShadows.needsUpdate=b,u.spotLights.needsUpdate=b,u.spotLightShadows.needsUpdate=b,u.rectAreaLights.needsUpdate=b,u.hemisphereLights.needsUpdate=b}function xt(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(u,b,R){let P=ge.get(u);P.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),ge.get(u.texture).__webglTexture=b,ge.get(u.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:R,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,b){let R=ge.get(u);R.__webglFramebuffer=b,R.__useDefaultFramebuffer=b===void 0};let Vt=v.createFramebuffer();this.setRenderTarget=function(u,b=0,R=0){M=u,O=b,C=R;let P=!0,B=null,j=!1,te=!1;if(u){let le=ge.get(u);if(le.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(v.FRAMEBUFFER,null),P=!1;else if(le.__webglFramebuffer===void 0)Ce.setupRenderTarget(u);else if(le.__hasExternalTextures)Ce.rebindTextures(u,ge.get(u.texture).__webglTexture,ge.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let ye=u.depthTexture;if(le.__boundDepthTexture!==ye){if(ye!==null&&ge.has(ye)&&(u.width!==ye.image.width||u.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(u)}}let Re=u.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(te=!0);let xe=ge.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(xe[b])?B=xe[b][R]:B=xe[b],j=!0):u.samples>0&&Ce.useMultisampledRTT(u)===!1?B=ge.get(u).__webglMultisampledFramebuffer:Array.isArray(xe)?B=xe[R]:B=xe,z.copy(u.viewport),ie.copy(u.scissor),ce=u.scissorTest}else z.copy(He).multiplyScalar(Le).floor(),ie.copy(Ge).multiplyScalar(Le).floor(),ce=rt;if(R!==0&&(B=Vt),Q.bindFramebuffer(v.FRAMEBUFFER,B)&&P&&Q.drawBuffers(u,B),Q.viewport(z),Q.scissor(ie),Q.setScissorTest(ce),j){let le=ge.get(u.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+b,le.__webglTexture,R)}else if(te){let le=b;for(let Re=0;Re<u.textures.length;Re++){let xe=ge.get(u.textures[Re]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Re,xe.__webglTexture,R,le)}}else if(u!==null&&R!==0){let le=ge.get(u.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,le.__webglTexture,R)}N=-1},this.readRenderTargetPixels=function(u,b,R,P,B,j,te,_e=0){if(!(u&&u.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=ge.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&te!==void 0&&(le=le[te]),le){Q.bindFramebuffer(v.FRAMEBUFFER,le);try{let Re=u.textures[_e],xe=Re.format,ye=Re.type;if(!$.textureFormatReadable(xe)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(ye)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=u.width-P&&R>=0&&R<=u.height-B&&(u.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+_e),v.readPixels(b,R,P,B,Qe.convert(xe),Qe.convert(ye),j))}finally{let Re=M!==null?ge.get(M).__webglFramebuffer:null;Q.bindFramebuffer(v.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(u,b,R,P,B,j,te,_e=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=ge.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&te!==void 0&&(le=le[te]),le)if(b>=0&&b<=u.width-P&&R>=0&&R<=u.height-B){Q.bindFramebuffer(v.FRAMEBUFFER,le);let Re=u.textures[_e],xe=Re.format,ye=Re.type;if(!$.textureFormatReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,ve),v.bufferData(v.PIXEL_PACK_BUFFER,j.byteLength,v.STREAM_READ),u.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+_e),v.readPixels(b,R,P,B,Qe.convert(xe),Qe.convert(ye),0);let ke=M!==null?ge.get(M).__webglFramebuffer:null;Q.bindFramebuffer(v.FRAMEBUFFER,ke);let ct=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await xh(v,ct,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,ve),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,j),v.deleteBuffer(ve),v.deleteSync(ct),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,b=null,R=0){let P=Math.pow(2,-R),B=Math.floor(u.image.width*P),j=Math.floor(u.image.height*P),te=b!==null?b.x:0,_e=b!==null?b.y:0;Ce.setTexture2D(u,0),v.copyTexSubImage2D(v.TEXTURE_2D,R,0,0,te,_e,B,j),Q.unbindTexture()};let Ht=v.createFramebuffer(),Kt=v.createFramebuffer();this.copyTextureToTexture=function(u,b,R=null,P=null,B=0,j=null){j===null&&(B!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=B,B=0):j=0);let te,_e,le,Re,xe,ye,ve,ke,ct,dt=u.isCompressedTexture?u.mipmaps[j]:u.image;if(R!==null)te=R.max.x-R.min.x,_e=R.max.y-R.min.y,le=R.isBox3?R.max.z-R.min.z:1,Re=R.min.x,xe=R.min.y,ye=R.isBox3?R.min.z:0;else{let me=Math.pow(2,-B);te=Math.floor(dt.width*me),_e=Math.floor(dt.height*me),u.isDataArrayTexture?le=dt.depth:u.isData3DTexture?le=Math.floor(dt.depth*me):le=1,Re=0,xe=0,ye=0}P!==null?(ve=P.x,ke=P.y,ct=P.z):(ve=0,ke=0,ct=0);let mt=Qe.convert(b.format),Ze=Qe.convert(b.type),at;b.isData3DTexture?(Ce.setTexture3D(b,0),at=v.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ce.setTexture2DArray(b,0),at=v.TEXTURE_2D_ARRAY):(Ce.setTexture2D(b,0),at=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,b.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,b.unpackAlignment);let Je=v.getParameter(v.UNPACK_ROW_LENGTH),ht=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Lt=v.getParameter(v.UNPACK_SKIP_PIXELS),I=v.getParameter(v.UNPACK_SKIP_ROWS),H=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,dt.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,dt.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Re),v.pixelStorei(v.UNPACK_SKIP_ROWS,xe),v.pixelStorei(v.UNPACK_SKIP_IMAGES,ye);let ue=u.isDataArrayTexture||u.isData3DTexture,Se=b.isDataArrayTexture||b.isData3DTexture;if(u.isDepthTexture){let me=ge.get(u),je=ge.get(b),We=ge.get(me.__renderTarget),it=ge.get(je.__renderTarget);Q.bindFramebuffer(v.READ_FRAMEBUFFER,We.__webglFramebuffer),Q.bindFramebuffer(v.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let lt=0;lt<le;lt++)ue&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ge.get(u).__webglTexture,B,ye+lt),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ge.get(b).__webglTexture,j,ct+lt)),v.blitFramebuffer(Re,xe,te,_e,ve,ke,te,_e,v.DEPTH_BUFFER_BIT,v.NEAREST);Q.bindFramebuffer(v.READ_FRAMEBUFFER,null),Q.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(B!==0||u.isRenderTargetTexture||ge.has(u)){let me=ge.get(u),je=ge.get(b);Q.bindFramebuffer(v.READ_FRAMEBUFFER,Ht),Q.bindFramebuffer(v.DRAW_FRAMEBUFFER,Kt);for(let We=0;We<le;We++)ue?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,me.__webglTexture,B,ye+We):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,me.__webglTexture,B),Se?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,je.__webglTexture,j,ct+We):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,je.__webglTexture,j),B!==0?v.blitFramebuffer(Re,xe,te,_e,ve,ke,te,_e,v.COLOR_BUFFER_BIT,v.NEAREST):Se?v.copyTexSubImage3D(at,j,ve,ke,ct+We,Re,xe,te,_e):v.copyTexSubImage2D(at,j,ve,ke,Re,xe,te,_e);Q.bindFramebuffer(v.READ_FRAMEBUFFER,null),Q.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Se?u.isDataTexture||u.isData3DTexture?v.texSubImage3D(at,j,ve,ke,ct,te,_e,le,mt,Ze,dt.data):b.isCompressedArrayTexture?v.compressedTexSubImage3D(at,j,ve,ke,ct,te,_e,le,mt,dt.data):v.texSubImage3D(at,j,ve,ke,ct,te,_e,le,mt,Ze,dt):u.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,j,ve,ke,te,_e,mt,Ze,dt.data):u.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,j,ve,ke,dt.width,dt.height,mt,dt.data):v.texSubImage2D(v.TEXTURE_2D,j,ve,ke,te,_e,mt,Ze,dt);v.pixelStorei(v.UNPACK_ROW_LENGTH,Je),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ht),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Lt),v.pixelStorei(v.UNPACK_SKIP_ROWS,I),v.pixelStorei(v.UNPACK_SKIP_IMAGES,H),j===0&&b.generateMipmaps&&v.generateMipmap(at),Q.unbindTexture()},this.initRenderTarget=function(u){ge.get(u).__webglFramebuffer===void 0&&Ce.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?Ce.setTextureCube(u,0):u.isData3DTexture?Ce.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?Ce.setTexture2DArray(u,0):Ce.setTexture2D(u,0),Q.unbindTexture()},this.resetState=function(){O=0,C=0,M=null,Q.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};function ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,f=new Ut,c=0;for(let l=0;l<i.length;++l){let h=i[l],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;f.addGroup(c,d,l),c+=d}}if(t){let l=0,h=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+l);l+=i[m].attributes.position.count}f.setIndex(h)}for(let l in r){let h=$h(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;f.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[l]=[];for(let m=0;m<h;++m){let d=[];for(let _=0;_<o[l].length;++_)d.push(o[l][_][m]);let x=$h(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;f.morphAttributes[l].push(x)}}return f}function $h(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let l=i[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let o=new e(r),a=new hn(o,t,n),f=0;for(let c=0;c<i.length;++c){let l=i[c];if(l.isInterleavedBufferAttribute){let h=f/t;for(let m=0,d=l.count;m<d;m++)for(let x=0;x<t;x++){let _=l.getComponent(m,x);a.setComponent(m+h,x,_)}}else o.set(l.array,f);f+=l.count*t}return s!==void 0&&(a.gpuType=s),a}function Qh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),f={},c={},l=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let A=0,S=a.length;A<S;A++){let T=a[A],D=i.attributes[T];f[T]=new D.constructor(new D.array.constructor(D.count*D.itemSize),D.itemSize,D.normalized);let w=i.morphAttributes[T];w&&(c[T]||(c[T]=[]),w.forEach((F,O)=>{let C=new F.array.constructor(F.count*F.itemSize);c[T][O]=new F.constructor(C,F.itemSize,F.normalized)}))}let d=e*.5,x=Math.log10(1/e),_=Math.pow(10,x),g=d*_;for(let A=0;A<r;A++){let S=n?n.getX(A):A,T="";for(let D=0,w=a.length;D<w;D++){let F=a[D],O=i.getAttribute(F),C=O.itemSize;for(let M=0;M<C;M++)T+=`${~~(O[h[M]](S)*_+g)},`}if(T in t)l.push(t[T]);else{for(let D=0,w=a.length;D<w;D++){let F=a[D],O=i.getAttribute(F),C=i.morphAttributes[F],M=O.itemSize,N=f[F],Z=c[F];for(let z=0;z<M;z++){let ie=h[z],ce=m[z];if(N[ce](o,O[ie](S)),C)for(let ne=0,Ie=C.length;ne<Ie;ne++)Z[ne][ce](o,C[ne][ie](S))}}t[T]=o,l.push(o),o++}}let p=i.clone();for(let A in i.attributes){let S=f[A];if(p.setAttribute(A,new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)),A in c)for(let T=0;T<c[A].length;T++){let D=c[A][T];p.morphAttributes[A][T]=new D.constructor(D.array.slice(0,o*D.itemSize),D.itemSize,D.normalized)}}return p.setIndex(l),p}var Jt=Math.PI,fr=Jt*2,eu=k;function Xc(i){function e(W,ae,U=0,X=0,se=0){let re=new Mn;return re.name=ae,re.position.set(U,X,se),W&&W.add(re),re}function t(W,ae,U=.49,X=0,se=1){let re=new Fi({name:i+" \xB7 "+W,color:ae,roughness:U,metalness:X});return se<1&&(re.opacity=se,re.transparent=!0,re.depthWrite=!1,re.side=rn,re.forceSinglePass=!0),re}let n=40391,s=new Uint8Array(16384),r=new Uint8Array(512*128);for(let W=0;W<s.length;W++)s[W]=(n=Math.imul(n,1664525)+1013904223>>>0)>>>24;for(let W=0;W<s.length;W++){let ae=(s[W+1&16383]-s[W-1&16383])/340,U=(s[W+128&16383]-s[W-128&16383])/340,X=127/Math.hypot(ae,U,1);r.set([128+X*ae,128+X*U,128+X,255],4*W)}function o(W,ae=.085,U=ae,X=.18){let se=new Yn(r,128,128,ln);return se.wrapS=se.wrapT=ui,se.repeat.set(ae,U),se.magFilter=jt,se.minFilter=Pn,se.generateMipmaps=!0,se.anisotropy=2,se.needsUpdate=!0,W.normalMap=se,W.normalScale.set(X,X),W}let a=t("Graphite ABS",2236966,.46),f=t("Recess",855571,.54),c=t("Nitrile",1908e3,.76),l=t("Nickel plate",10923449,.29,.79),h=t("Black oxide",2565674,.46,.73),m=t("Tin",10923189,.34,.76),d=t("Brass",15049770,.32,.68),x=t("Black laminate",1841435,.79,.57),_=t("Vermilion edge",15485984,.4,.12),g=t("Fire",15933742,.35),p=t("Print",15987438,.48),A=t("Copper traces",13520932,.52,.52),S=t("Cable jacket",1973537,.59),T=t("Acrylic edge",16251647,.2,.18,.44),D=t("Clear polycarbonate",15988730,.24,.1,.067),w=t("Clear side",15068661,.31,.12,.039),F=t("Diffuser",15856630,.29,.1,.39);function O(W,ae,U,X,se=0,re=0,Y=0){let v=new tn(U,X);return v.name=ae,v.position.set(se,re,Y),W.add(v),v.castShadow=!X.transparent,v.receiveShadow=!X.transparent,X.transparent&&(v.renderOrder=X===D?3:X===w?1:2),v}function C(W,ae,U,X,se,re,Y,v,V){return O(W,ae,new un(Y,v,V),U,X,se,re)}function M(W,ae,U,X,se,re,Y,v,V=32){return O(W,ae,new Pi(Y,Y,v,V),U,X,se,re)}function N(W,ae,U,X,se,re,Y,v,V=40){let fe=O(W,ae,new di(Y,v,8,V),U,X,se,re);return fe.rotation.x=-Jt/2,fe}function Z(W,ae,U,X,se,re,Y,v=48){return O(W,ae,new Di(Y.map(([V,fe])=>new Oe(V,fe)),v),U,X,se,re)}function z(W,ae,U,X,se,re=48,Y=10,v=!1){let V=new Wn(X.map(fe=>new eu(...fe)),v,"centripetal");return O(W,ae,new pi(V,re,se,Y,v),U)}function ie(W){let ae=new Ot(W.map(([U,X])=>new Oe(U,-X)));return ae.closePath(),ae}function ce(W,ae,U){let X=new Sn;return X.absarc(W,-ae,U,0,fr,!1),X.closePath(),X}function ne(W,ae,U,X=0,se=0){U=Math.max(.002,Math.min(W*.5-.002,ae*.5-.002,U));let re=new Ot,Y=X-W*.5,v=X+W*.5,V=-se-ae*.5,fe=-se+ae*.5;return re.moveTo(Y+U,V),re.lineTo(v-U,V),re.absarc(v-U,V+U,U,-Jt/2,0,!1),re.lineTo(v,fe-U),re.absarc(v-U,fe-U,U,0,Jt/2,!1),re.lineTo(Y+U,fe),re.absarc(Y+U,fe-U,U,Jt/2,Jt,!1),re.lineTo(Y,V+U),re.absarc(Y+U,V+U,U,Jt,1.5*Jt,!1),re.closePath(),re}function Ie(W,ae,U,X,se,re,Y,v,V=0,fe=6){V=Math.min(v*.48,V);let $=new ii(X,{depth:v-2*V,bevelEnabled:V>0,bevelSegments:3,bevelSize:V,bevelThickness:V,curveSegments:fe});return $.rotateX(-Jt/2),O(W,ae,$,U,se,re+V,Y)}function he(W,ae,U,X,se,re,Y,v,V,fe,$=0,Q=[]){let Ee=ne(Y-$*2,V-$*2,fe-$);return Ee.holes.push(...Q),Ie(W,ae,U,Ee,X,se,re,v,$)}function De(W,ae,U,X,se,re,Y,v,V,fe,$,Q=0){return he(W,ae,U,X,se,re,Y,v,V,fe,Q,[ne(Y-2*($-Q),V-2*($-Q),fe-$+Q)])}function Le(W,ae){let U=new Map;for(let X of[...W.children]){if(!X.isMesh||!X.material)continue;X.updateMatrix();let se=X.geometry.index?X.geometry.toNonIndexed():X.geometry.clone();se.applyMatrix4(X.matrix),se.clearGroups(),U.has(X.material)||U.set(X.material,[]),U.get(X.material).push(se),W.remove(X)}for(let[X,se]of U)O(W,ae+" \xB7 "+X.name.split(" \xB7 ").pop(),ws(se),X);return W}function Te(W,ae,U,X,se,re,Y,v=.27,V=.04){let fe=C(W,"Trace",ae,(U+se)/2,Y,(X+re)/2,Math.hypot(se-U,re-X)+v*.3,V,v);fe.rotation.y=-Math.atan2(re-X,se-U)}function Pe(W,ae,U,X=.046,se=.29,re=.043){for(let Y=1;Y<U.length;Y++)Te(W,ae,...U[Y-1],...U[Y],X,se,re)}function He(W,ae,U,X=13){let se=e(W,"Vias and silkscreen"),re=t("Solder mask hatching",4077881,.53),Y=t("Via annulus",13141602,.5,.31),v=()=>(X=X*1664525+1013904223>>>0)/4294967296;for(let V=0;V<4;V++){let fe=v()*.5;for(let $=0;$<46;$++){let Q=-(ae/2-3)+(ae-6)*$/46,Ee=(U-6)*(($/46+fe)%1-.5);v()>.23&&M(se,"Via",V===1?Y:re,Q,.024,Ee,v()*.115+.087,.03,7)}}for(let V=0;V<18;V++){let fe=v()*(ae-10)-(ae-10)/2,$=(v()>.5?1:-1)*(U*.5-2.6);C(se,"SMD ceramic",f,fe,.22,$,1.36,.41,.65);for(let Q of[-1,1])C(se,"Tinned end",l,fe+Q*.62,.23,$,.22,.42,.66)}De(se,"Registration line",re,0,.015,0,ae-3,.019,U-3,2.1,.18),Le(se,"PCB print")}function Ge(W,ae,U,X,se=1.78){let re=e(W,"Phillips M2",ae,U,X);Z(re,"Socket head",h,0,0,0,[[0,0],[se*.97,0],[se,.13],[se,.44],[se*.84,.75],[se*.68,.84],[0,.84]],20);for(let Y=0;Y<2;Y++)C(re,"Recess",f,0,.848,0,2.1,.028,.5).rotation.y=Jt/2*Y;return re.rotation.y=.32,re}function rt(W,ae,U,X){M(W,"Foot pad",c,ae,U,X,3.2,.94),M(W,"Foot insert",a,ae,U-.43,X,1.84,.21)}function q(W,ae,U,X,se,re,Y,v){he(W,"Bottom shell",Y,0,se,0,ae,2.45,U,X,1),he(W,"Tray floor",t("Tray lining",1184277,.93,.78),0,se+2.44,0,ae-3,.33,U-3,X-1.5,.12),De(W,"Return flange",Y,0,se+2.35,0,ae,re-se-2.3,U,X,2.1,.24);let V=De(W,"Orange gasket",_,0,re,0,ae+.08,.98,U+.08,X,1.67,.16),fe=De(W,"Polished edge",m,0,re+.98,0,ae-.38,.43,U-.38,X-.19,.72,.095);for(let[$,Q]of v){let ge=se+2.68;M(W,"Stand-off",l,$,(-1.61+ge)/2,Q,1.35,-1.61-ge,20),M(W,"Stand-off flange",h,$,ge+.43,Q,2.03,.87,20),M(W,"M2 bore",f,$,-1.61+.006,Q,.58,.019,16)}for(let $ of[-1,1])for(let Q of[-1,1])rt(W,$*(ae*.5-7),se-.28,Q*(U*.5-7)),M(W,"Countersunk screw",h,$*(ae*.5-15),se-.045,Q*(U*.5-7),1.64,.12,20),C(W,"Driver slot",f,$*(ae*.5-15),se-.11,Q*(U*.5-7),2.14,.024,.4);he(W,"Reverse label",f,0,se-.12,0,39,.23,17,1.3,.05);for(let $=0;$<12;$++)C(W,"Serial",l,-14+$*.94,se-.25,2,.2+$%3*.14,.032,5);for(let $=0;$<3;$++)C(W,"Reverse label line",l,6,se-.25,-3+$*2,16-$*2,.035,.43);return $=>{V.material=$?f:_,fe.material=$?Y:m}}function de(W,ae,U,X,se,re,Y,v=!0){let V=e(W,"Mark \xB7 "+ae,X,se,re),fe=[],$=ge=>new Ot(ge.map(([Ce,E])=>new Oe(Ce,E))),Q=0;for(let ge of ae){let E=function(G,oe=[]){let ee=new Jr(Object.assign(G,{holes:oe}),10);ee.translate(Q,0,0),fe.push(ee)},y=function(G,oe,ee,qe){E($([[G,oe],[G+ee,oe],[G+ee,oe+qe],[G,oe+qe]]))},K=function(G,oe,ee,qe){let Me=new Ot;return Me.absellipse(G,oe,ee,qe,0,fr),Me},Ce=.77;if(ge==="A"&&(E($([[0,0],[.31,1],[.56,1],[.87,0],[.64,0],[.58,.21],[.29,.21],[.23,0]]),[$([[.34,.39],[.43,.77],[.53,.39]])]),Ce=.87),ge==="T"&&(y(0,.8,.77,.2),y(.28,0,.21,.81)),ge==="B"||ge==="P"){let G=new Ot;G.moveTo(0,0),G.lineTo(0,1),G.lineTo(.45,1);let oe=[ne(.326,.221,.1,.37,-.707)];ge==="B"?(G.bezierCurveTo(.795,1,.81,.606,.617,.538),G.bezierCurveTo(.883,.455,.82,0,.47,0),oe.push(ne(.351,.234,.106,.382,-.294))):(G.bezierCurveTo(.853,1,.854,.39,.44,.39),G.lineTo(.21,.39),G.lineTo(.21,0)),G.closePath(),E(G,oe),Ce=.76}if(ge==="O"&&(E(K(.419,.5,.419,.506),[K(.419,.5,.202,.31)]),Ce=.838),(ge==="L"||ge==="E")&&(y(0,0,.21,1),y(.21,0,.47,.182),ge==="E"&&(y(.21,.416,.395,.182),y(.21,.818,.47,.182)),Ce=.68),ge==="C"){let G=new Ot;G.moveTo(.797,.66),G.bezierCurveTo(.77,1.12,0,1.18,0,.5),G.bezierCurveTo(0,-.18,.77,-.12,.797,.34),G.lineTo(.588,.34),G.bezierCurveTo(.556,.095,.213,.102,.213,.5),G.bezierCurveTo(.213,.898,.556,.905,.588,.66),G.closePath(),E(G),Ce=.81}if(ge==="S"){let G=new Ot;G.moveTo(.747,.694),G.bezierCurveTo(.71,1.13,.02,1.1,.02,.704),G.bezierCurveTo(.02,.35,.54,.452,.54,.277),G.bezierCurveTo(.54,.124,.218,.133,.213,.31),G.lineTo(.001,.31),G.bezierCurveTo(.006,-.126,.758,-.115,.758,.293),G.bezierCurveTo(.758,.647,.24,.548,.24,.72),G.bezierCurveTo(.24,.861,.517,.873,.534,.694),G.closePath(),E(G),Ce=.758}if((ge==="I"||ge==="i")&&(y(0,0,.21,ge==="i"?.72:1),ge==="i"&&y(0,.8,.21,.2),Ce=.21),ge==="R"){let G=new Ot;G.moveTo(0,0),G.lineTo(0,1),G.lineTo(.43,1),G.bezierCurveTo(.85,1,.85,.49,.58,.43),G.lineTo(.8,0),G.lineTo(.55,0),G.lineTo(.36,.39),G.lineTo(.21,.39),G.lineTo(.21,0),G.closePath(),E(G,[ne(.31,.25,.1,.368,-.7)]),Ce=.79}if(ge==="N"&&(E($([[0,0],[0,1],[.22,1],[.64,.36],[.64,1],[.85,1],[.85,0],[.63,0],[.21,.66],[.21,0]])),Ce=.85),ge==="n"){let G=new Ot;G.moveTo(0,0),G.lineTo(0,.72),G.lineTo(.2,.72),G.lineTo(.2,.63),G.bezierCurveTo(.36,.825,.68,.76,.68,.48),G.lineTo(.68,0),G.lineTo(.47,0),G.lineTo(.47,.435),G.bezierCurveTo(.47,.638,.21,.623,.21,.396),G.lineTo(.21,0),G.closePath(),E(G),Ce=.68}if(ge==="t"&&(y(.12,.01,.21,.93),y(0,.55,.48,.17),y(.19,.01,.29,.16),Ce=.48),ge==="e"){let G=new Ot;G.moveTo(.71,.31),G.bezierCurveTo(.765,.9,0,.88,0,.36),G.bezierCurveTo(0,-.12,.6,-.13,.697,.205),G.lineTo(.489,.205),G.bezierCurveTo(.395,.075,.21,.15,.21,.31),G.closePath();let oe=new Sn;oe.moveTo(.21,.44),oe.bezierCurveTo(.22,.624,.495,.622,.5,.44),oe.closePath(),E(G,[oe]),Ce=.718}(ge==="o"||ge==="d")&&(E(K(.362,.36,.362,.37),[K(.362,.36,.152,.197)]),ge==="d"&&y(.52,0,.21,1),Ce=.73),Q+=Ce+.085}let Ee=ws(fe);return Ee.translate(-(Q-.085)/2,-.5,0),Ee.scale(Y,Y,Y),O(V,"Lettering",Ee,U),v&&(V.rotation.x=-Jt/2),V}return{group:e,mat:t,ink:a,recess:f,rubber:c,steel:l,blackSteel:h,foil:m,gold:d,pcb:x,orange:_,red:g,white:p,copper:A,cable:S,edge:T,glass:D,haze:w,frost:F,mesh:O,box:C,disk:M,tor:N,lathe:Z,tube:z,path:ie,circle:ce,rect:ne,slab:Ie,rounded:he,band:De,batch:Le,route:Pe,populate:He,screw:Ge,base:q,word:de,stipple:o}}function Vc(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:o,foil:a,gold:f,pcb:c,orange:l,red:h,white:m,copper:d,cable:x,edge:_,glass:g,haze:p,frost:A,mesh:S,box:T,disk:D,tor:w,lathe:F,tube:O,path:C,circle:M,rect:N,slab:Z,rounded:z,band:ie,batch:ce,route:ne,populate:Ie,screw:he,base:De,word:Le,stipple:Te}=Xc("CX40"),Pe=i(null,"1977 \xB7 Atari CX40"),[He,Ge,rt,q,de,W,ae,U]=["Base","Board","Domes","Shaft","Stick","Cover","Fire","Harness"].map(Fe=>i(Pe,Fe)),X=[[-39,-36],[39,-36],[-39,36],[39,36]],se=95,re=88,Y=9,v=Te(e("Carbon black ABS",2960688,.5),.071,.071,.32),V=Te(e("Smoked bezel",2236964,.42),.068,.068,.21),fe=De(He,se,re,Y,-15.1,-7.2,v,X),$=i(He,"Fuji emblem",-8,-11.1,re/2+.07);for(let Fe of[-1,1])O($,"Outer arch",m,[[Fe*.72,1.9,0],[Fe*.79,.03,0],[Fe*1.15,-1.39,0],[Fe*2.2,-2,0]],.22,10,6);T($,"Central column",m,0,0,0,.44,4,.1),Le(He,"ATARI",m,4,-11,re/2+.07,4.09,!1),z(Ge,"Through-hole PCB",c,0,-1.61,0,90,1.61,83,5,.28,X.map(([Fe,J])=>M(Fe,J,1.36)));for(let[Fe,J]of X)w(Ge,"Plated mount",f,Fe,.012,J,1.79,.15);let Q=i(Ge,"Switch copper"),Ee=-30;for(let Fe=0;Fe<4;Fe++)for(let J=0;J<3;J++){let Ae=Jt/2*Fe,ot=Math.cos(Ae),pt=Math.sin(Ae),ut=(J-1)*1.1,yt=[[16,ut],[24,ut],[29,ut+5],[38,ut+5],[40,ut+7]].map(([xt,Vt])=>[xt*ot-Vt*pt,xt*pt+Vt*ot]);ne(Q,d,yt,.067,.42)}for(let Fe=0;Fe<3;Fe++)ne(Q,d,[[-40,4+Fe],[-35,4+Fe],[-25,14+Fe],[-21,14+Fe],[-16,9+Fe],[-16,0+Fe]],.067,.29);ne(Q,d,[[-30,-29],[-30,-18],[-25,-13],[-15,-13],[-10,-18],[-2,-18],[-2,-36]],.068,.5),ne(Q,d,[[39,-31],[25,-31],[21,-27],[21,-19],[13,-11],[13,2]],.068,.44),ce(Q,"Track"),Ie(Ge,90,83),Le(Ge,"ATARI",m,31,.125,36,3.25);let ge=[],Ce=i(q,"Gimbal",0,5.63,0),E=[],y=e("Tempered steel",6116689,.21,.96),K=e("Actuated switch",16738081,.38,.21);K.emissive.set(16728320),K.emissiveIntensity=.74;for(let Fe=0;Fe<4;Fe++){let J=Fe*Jt/2,Ae=Math.cos(J)*17.3,ot=Math.sin(J)*17.3,pt=i(rt,["Right","Down","Left","Up"][Fe]+" contact",Ae,.11,ot);D(pt,"Contact disc",o,0,.055,0,5.19,.108),w(pt,"Gold perimeter",f,0,.14,0,4.72,.235),w(pt,"Retention bead",r,0,.22,0,3.98,.14);let ut=F(pt,"Spring dome",y,0,0,0,[[0,.22],[3.98,.22],[3.78,.67],[3.23,1.37],[2.36,2.02],[1.22,2.39],[.01,2.49],[0,2.49]]),yt=w(pt,"Continuity indicator",K,0,.31,0,4.65,.42),xt=i(Ce,"Lever "+(Fe+1));xt.rotation.y=-J;let Vt=D(xt,"Radial axle",o,9.7,0,0,1.72,14.6);Vt.rotation.z=Jt/2;for(let Kt of[4.6,14.2])D(xt,"Seat",a,Kt,0,0,2.64,.65,24).rotation.z=Jt/2;let Ht=Array.from({length:109},(Kt,u)=>[4.93+u/108*8.97,Math.sin(u*fr/12)*2.24,Math.cos(u*fr/12)*2.24]);O(xt,"Nine-turn compression spring",a,Ht,.316,126,7),z(xt,"Pressure shoe",r,17.3,-2.38,0,5.26,4.63,6.83,.78,.29),he(xt,17.3,2.22,0,1.4),E.push(i(xt,"Pressure centre",17.3,-2.38,0)),ge.push({x:Ae,z:ot,dome:pt,cap:ut,led:yt})}let G=S(Ce,"Brass ball",new xs(4.58,30,18),f);D(Ce,"Steel shaft",o,0,2.5,0,2.26,6.24),w(Ce,"Pivot collar",f,0,3.8,0,3.1,.48);let oe=[[-37,24],[37,24],[-14,-36],[37,-27]],ee=-31,qe=-27.5,Me=[M(0,0,11.6),M(ee,qe,8.48),...oe.map(([Fe,J])=>M(Fe,J,1.27))];z(W,"Clear deck",g,0,10.65,0,se,1.27,re,Y,.18,Me),ie(W,"Burnt orange lip",l,0,11.48,0,se+.04,.46,re+.04,Y,.56,.068),ie(W,"Acrylic skirt",p,0,-5.72,0,se-.86,16.4,re-.86,Y-.42,1.08,.079),w(W,"Fire guide",_,ee,11.93,qe,8.77,.4);for(let[Fe,J]of oe)D(W,"Clear stand-off",A,Fe,5.43,J,2.21,10.4,20),D(W,"Thread",r,Fe,5.9,J,.87,11.5,20),he(W,Fe,11.94,J,2.1);let Ne=i(W,"Transparent inspection shell");for(let Fe of[...W.children])Fe!==Ne&&Ne.add(Fe);let Ve=i(W,"CX40 injection moulding");for(let[Fe,J]of oe)F(Ve,"Blind fixing post",t,Fe,.28,J,[[1.11,0],[2.28,0],[2.39,9.43],[2.8,9.66],[1.11,9.66],[1.11,0]],18);ie(Ve,"Body wall",v,0,-5.79,0,se,15.73,re,Y,1.66,.36),z(Ve,"Textured top",v,0,9.94,0,se,1.98,re,Y,.78,[M(0,0,12.42),M(ee,qe,9.09)]),ie(Ve,"Recessed perimeter",t,0,11.93,0,se-5.1,.16,re-5.1,Y-2.48,.42,.073);let be=e("Tangerine screen ink",16742433,.42,.08);F(Ve,"Directional trim",V,0,11.922,0,[[23.16,0],[30.98,0],[31.01,.12],[30.89,.43],[30.48,.74],[29.82,.77],[29.62,.52],[23.99,.52],[23.8,.69],[23.4,.69],[23.16,.44],[23.16,0]],100);let Be=i(Ve,"Eight-way dial");for(let Fe=0;Fe<8;Fe++){let J=Fe*Jt/4;S(Be,"Enamel quadrant",new Zr(25.6,28.17,15,1,J+.061,Jt/4-.122),be,0,12.46,0).rotation.x=-Jt/2,Z(Be,"Direction notch",be,C([[0,-29.36],[1.38,-25.56],[-1.38,-25.56]]),0,12.46,0,.032).rotation.y=J}ce(Be,"Vitrified ink"),Le(Ve,"TOP",be,0,11.954,-35.98,3.34),F(Ve,"Fire register",t,ee,11.926,qe,[[8.21,0],[10.29,0],[10.29,.23],[10.11,.63],[9.65,.96],[8.69,.96],[8.19,.73],[8.17,.24],[8.21,0]],56),w(Ve,"Fire lip",o,ee,12.88,qe,8.82,.095,56);for(let Fe of[-1,1]){let J=i(Ve,"Finger rake");for(let Ae=0;Ae<18;Ae++)T(J,"Embossed rib",t,Fe*47.51,1.24,Ae*2.86-24.31,.22,9.69,.47);ce(J,"Edge ridges")}let nt=[[11.25,12.03],[22.16,12.03],[22.58,12.25],[22.78,12.66]];for(let Fe=0;Fe<5;Fe++){let J=22.68-2.57*Fe,Ae=12.63+3.23*Fe;nt.push([J+.08,Ae+.48],[J-.15,Ae+1.05],[J-.78,Ae+1.67],[J-2.21,Ae+2.17],[J-2.85,Ae+2.52],[J-2.95,Ae+2.86],[J-2.57,Ae+3.23])}nt.push([9.97,29.35],[9.77,29.98],[9.09,30.43],[8.49,30.43],[8.42,30.29],[8.42,28.67],[9.71,25.97],[10.26,19.15],[11.25,12.03]);let tt=F(de,"Bellows",Te(e("Rubber boot",1776672,.6),9,1.85,.13),0,0,0,nt,72),ze=tt.geometry.attributes.position,Qe=ze.array.slice(),L=new eu,Ye=new ti,Xe=nt.map(([,Fe])=>Ui.smoothstep(Fe,12.95,28.63)),Ue=NaN,we=NaN;function pe(Fe,J){if(!(Ue===Fe&&we===J)){Ue=Fe,we=J;for(let Ae=0;Ae<nt.length;Ae++){Ye.identity().slerp(Ke.quaternion,Xe[Ae]);for(let ot=Ae;ot<ze.count;ot+=nt.length)L.fromArray(Qe,3*ot),L.y-=5.63,L.applyQuaternion(Ye),L.y+=5.63,ze.setXYZ(ot,L.x,L.y,L.z)}ze.needsUpdate=!0,tt.geometry.computeVertexNormals(),tt.geometry.computeBoundingSphere()}}let Ke=i(de,"Grip pivot",0,5.63,0),st=F(Ke,"Grip",Te(e("Textured elastomer",2500138,.46),3.1,6.45,.34),0,0,0,[[0,5.62],[3.1,5.62],[3.1,11.4],[6.7,14.6],[8.2,18.1],[8.2,24.77],[8.12,25.21],[8.36,25.66],[8.36,27.1],[8.23,27.27],[8.23,28.19],[8.5,29.4],[8.83,33.54],[8.76,66.7],[8.86,81.37],[8.87,84.2],[8.75,85.29],[8.31,86.57],[7.42,87.76],[6.83,88.14],[6.09,88.36],[0,88.36]],96),vt=st.geometry.attributes.position;for(let Fe=0;Fe<vt.count;Fe++){L.fromBufferAttribute(vt,Fe);let J=Math.atan2(L.x,L.z),Ae=J-Math.round(4*J/Jt)*Jt/4,ot=.93/Math.cos(Ae),ut=1+Ui.smoothstep(L.y,27,33)*(1-Ui.smoothstep(L.y,85,88.32))*(Math.min(.998,ot)-1);vt.setXYZ(Fe,L.x*ut,L.y,L.z*ut)}st.geometry.computeVertexNormals(),w(Ke,"Mould seam",s,0,27.72,0,8.218,.082,64),D(Ke,"End cap",s,0,88.386,0,5.91,.051),w(Ke,"End cap lip",t,0,88.397,0,5.72,.055,60);let bt=i(Ke,"Ribbed thumb rest");for(let Fe=-4;Fe<=4;Fe++)T(bt,"Fine rib",t,0,88.46,Fe*.935,2*Math.sqrt(23-(Fe*.935)**2),.112,.238);ce(bt,"Antislip ribs");let Ft=i(ae,"Fire microswitch",ee,0,qe);z(Ft,"Brass plate",f,0,.1,0,13.4,1.06,13.4,.93,.18),z(Ft,"Switch body",o,0,1.16,0,11.3,2.12,11.3,.76,.22),F(Ft,"Return cup",r,0,3.27,0,[[2.41,0],[3.1,0],[3.1,1.63],[2.41,1.63],[2.41,0]]);let Bt=i(Ft,"Fire cap");D(Bt,"Plunger",t,0,7.74,0,2.33,5.89);let Tn=e("Vermilion resin",14756889,.265);F(Bt,"Red pushbutton",Tn,0,0,0,[[0,10.48],[7.15,10.48],[7.67,10.85],[7.67,16],[7.61,16.73],[7.27,17.38],[6.64,17.81],[6.18,17.94],[5.79,17.88],[4.62,17.54],[3.41,17.25],[1.98,17.07],[0,16.99]],64);let dn=w(Bt,"Reflector",m,0,16.45,0,7.53,.22),It=Array.from({length:80},(Fe,J)=>[Math.cos(J*fr/16)*2.98,J/79*5.34,Math.sin(J*fr/16)*2.98]),Xt=i(Ft,"Fire return spring",0,4.87,0);O(Xt,"Compression wire",r,It,.2,104,6);function wn(Fe=!0){Ve.visible=!!Fe,Ne.visible=!Fe,dn.visible=!Fe,fe(Fe)}O(U,"Joystick cord",x,[[13,-9,-43],[13,-9,-53],[1,-9,-60],[-19,-9,-58],[-27,-8,-51],[-13,-8,-45],[0,-7,-52],[-6,-7,-58],[-17,-7,-67]],1.76,90),z(U,"Connector",t,-18,-9.74,-70,11.7,5.85,7.7,1,.41),z(U,"DE-9 collar",r,-18,-8.95,-74.38,9.91,4.12,1.66,.54,.19);for(let Fe=0;Fe<9;Fe++)D(U,"Pin",f,Fe%5*1.66-21.4+(Fe>4?.8:0),-7.6+(Fe>4?1.52:0),-75.57,.39,1.06,10).rotation.x=Jt/2;D(U,"Strain relief",s,13,-9,-45.48,2.61,5.89,24).rotation.x=Jt/2;let nn=(Fe,J,Ae)=>(Fe=Ui.clamp((Fe-J)/(Ae-J),0,1),Fe*Fe*(3-2*Fe));function fn(Fe=0,J=.5,Ae=0,ot=void 0){let pt=nn(Fe,0,.74),ut=nn(Fe,.22,1),yt=nn(Fe,.48,1);function xt(B,j,te,_e=0,le=ut){B.position.set((.792*j+.612*_e)*le,te*pt,(.612*j-.792*_e)*le)}xt(He,-82,-61,13),U.position.copy(He.position),xt(Ge,-3,0),rt.position.copy(Ge.position),xt(ae,-40,4,4),xt(q,36,28,4,yt),xt(de,72,48,9,yt),xt(W,107,46.5,63,yt);let Vt=2*J-1,Ht=Math.abs(Vt),Kt=Math.sign(Vt),u=Kt*(.24*Ht),b=ot??.24*Math.sin(Ae*3)*Ht,R=u*Math.cos(b),P=u*Math.sin(b);Ce.rotation.set(P*.159,0,-R*.159),Ke.rotation.set(P,0,-R),pe(R,P);for(let B=0;B<4;B++){let{x:j,z:te,cap:_e,led:le}=ge[B],Re=Math.max(0,(R*j+P*te)*.159-.646);_e.scale.y=1-1.1*Re,_e.material=Re>.002?K:y,le.scale.setScalar(Re>.002?1:1e-4)}Bt.position.y=-1.41*nn(J,.72,.99),Xt.scale.y=1+Bt.position.y/5.34}return wn(),fn(),{root:Pe,pose:fn,finish:wn,focus:[31,34,19],anchors:[ge[2].dome,G]}}var df=Math.PI;function Yc(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:o,foil:a,gold:f,pcb:c,orange:l,red:h,white:m,copper:d,cable:x,edge:_,glass:g,haze:p,frost:A,mesh:S,box:T,disk:D,tor:w,lathe:F,tube:O,path:C,circle:M,rect:N,slab:Z,rounded:z,band:ie,batch:ce,route:ne,populate:Ie,screw:he,base:De,word:Le,stipple:Te}=Xc("NES"),Pe=i(null,"1985 \xB7 NES controller"),[He,Ge,rt,q,de,W,ae,U,X]=["Base","Board","Chip","Harness","Membrane","D-pad","Action","Menu","Cover"].map(J=>i(Pe,J)),se=125,re=54,Y=4.26,v=5.5,V=-39,fe=8.25,$=[27.4,45.5],Q=Te(e("Warm grey",13289666,.54),.091,.091,.2),Ee=e("Badge",1513243,.84,.46),ge=e("Legend red",14946599,.68,.32),Ce=e("Silicone elastomer",16185334,.31,.09,.36),E=e("White rim",16185594,.32,.07,.85),y=e("Conductive carbon",1250070,.62),K=e("Phosphor bronze",14321729,.37,.45),G=e("Active contact",16737056,.35);G.emissive.set(16731406),G.emissiveIntensity=.79;let oe=[[-52,-20],[0,-20],[51,-20],[-52,20],[0,20],[51,20]],ee=[[-56,-21],[18,-21],[56,-21],[-56,20],[-18,20],[56,20]],qe=De(He,se,re,Y,-10.52,-5.52,Q,oe),Me=e("Ruby silkscreen",15671854,.53),Ne=e("Scarlet keycap",14354716,.265),Ve=Te(e("Carbon face foil",2170915,.58),.09,.09,.18),be=e("Ecru surround",14934233,.45),Be=e("Smoke print",8749699,.5),nt=Te(e("Satin key",1644827,.42),.097,.097,.18);z(Ge,"Black resin board",c,0,-1.61,0,118,1.61,48,2.01,.29,oe.map(([J,Ae])=>M(J,Ae,1.25)));for(let[J,Ae]of oe)w(Ge,"Annulus",f,J,.004,Ae,1.57,.15,24);for(let J of[-1,1])T(Ge,"Alignment square",l,J*58.07,.061,-15.42,1.65,.11,1.65);Ie(Ge,118,48,27);let tt=i(Ge,"Parallel bus"),ze=6.7,Qe=-11,L=-9;for(let J=0;J<8;J++){let Ae=L+1.24*(J-3.5);ne(tt,d,[[ze-1.5,Ae],[-6,Ae],[-17,Ae+1.65],[-22.9,Ae+1.65]],.062,.42)}for(let J=0;J<4;J++)ne(tt,d,[[-18.6-J*.73,L+1.64*J],[-20.8-J*.72,6.54+J*.83],[-34.2-J,6.54+J*.83]],.064,.38);for(let J=0;J<3;J++){let Ae=J*.75;ne(tt,d,[[-3+Ae,L],[-3+Ae,10.1+Ae],[-9,10.1+Ae]],.062,.39),ne(tt,d,[[4+Ae,L],[5.6+Ae,10.1+Ae],[9.9,10.1+Ae]],.062,.39),ne(tt,d,[[16.4+Ae,L],[16.4+Ae,10.1+Ae],[46,10.1+Ae]],.062,.39),ne(tt,d,[[-18.62-Ae,L],[-27.6-Ae,-15.4],[-34-Ae,-15.4],[-37-Ae,-20]],.064,.39)}for(let J=0;J<$.length;J++){let Ae=$[J];ne(tt,d,[[Ae,10.5],[Ae,v],[Ae+6,v],[Ae+6,-6.3],[Ae+2,-10.2],[20,-10.2]],.063,.45)}ce(tt,"Copper bus");let Ye=i(rt,"CD4021B",ze,.11,Qe);z(Ye,"DIP-16 package",t,0,.78,0,19.25,3.47,7.11,.61,.28),D(Ye,"Orientation dot",n,-7.86,4.27,1.97,.57,.052,18),D(Ye,"Keying notch",o,-9.12,4.27,0,.77,.055,16);for(let J of[-1,1])for(let Ae=0;Ae<8;Ae++){let ot=(Ae-3.5)*2.35;O(Ye,"Tin lead "+(J===-1?Ae+1:16-Ae),r,[[ot,2.4,J*3.45],[ot,2.36,J*4.23],[ot,1.9,J*4.66],[ot,.32,J*4.66],[ot,.19,J*4.98]],.234,12,6),D(Ge,"Pin land",a,ze+ot,.14,Qe+J*4.96,.55,.2,15),D(Ge,"Through-hole solder",r,ze+ot,-1.68,Qe+J*4.96,.51,.15,15)}let Xe=i(q,"Data wire",-37,0,-20);O(Xe,"Serial lead",l,[[0,.23,0],[4,.29,3],[7.65,.28,4.38],[11,.2,4.38]],.52,24,9),z(Xe,"Cable clamp",l,0,.17,0,6.41,1.12,6,1,.23);for(let J of[-2.1,2.1])he(Xe,J,1.24,0,.81);O(q,"Jacket",x,[[-37,.61,-20],[-37,.98,-27.15],[-37,1.54,-38.42],[-32,2,-43.3],[-13,2.67,-43.3],[7,3.49,-38.3],[11,3.5,-33.4],[2,3.13,-29.9],[-12,4.44,-31.5],[-16,6.8,-36.7],[-7,7.5,-47],[12.5,2.5,-58.5],[26.5,2.86,-58.5],[40,2.85,-52.4]],1.71,144,14),z(q,"Strain relief",s,-37,-.59,-26.6,5.1,3.55,5.65,1.2,.32);let Ue=i(q,"Seven-contact plug",40,2.83,-52.4);Ue.rotation.y=-.49,z(Ue,"Boot",t,1.28,-2.29,0,4.7,4.58,5.6,.83,.34),z(Ue,"Plug body",t,7.35,-3.25,0,8.72,6.54,9.45,1.03,.46),z(Ue,"Plug bezel",o,11.66,-2.81,0,.5,5.63,8.43,.22,.09);for(let J=0;J<7;J++){let ot=J<4?-.96:1.1,pt=-2.84+J%4*1.89;D(Ue,"Socket",f,12.02,ot,pt,.67,.34,14).rotation.z=df/2,D(Ue,"Pin bore",n,12.02+.19,ot,pt,.43,.048,14).rotation.z=df/2}let we=[],pe=[],Ke=[[V-7.8,v],[V,v-7.8],[V+7.8,v],[V,v+7.8],[-fe,v],[fe,v],...$.map(J=>[J,v])];for(let[J,[Ae,ot]]of Ke.entries()){let pt=i(Ge,["Left","Up","Right","Down","Select","Start","B","A"][J]+" contact",Ae,.12,ot),ut=z(pt,"Switch pad",K,0,0,0,4.15,.13,4.15,.37,.022);for(let xt=0;xt<5;xt++)T(pt,"Interdigitated finger",y,(xt-2)*.76,.157,xt%2?.36:-.36,.39,.043,3.26);let yt=i(de,"Return cup "+(J+1),Ae,.27,ot);F(yt,"Silicone cup",Ce,0,0,0,[[.01,.01],[3.96,.01],[3.96,.65],[3.18,1.15],[2.84,2.94],[2.26,3.07],[.01,3.07]],24),D(yt,"Conductive pill",y,0,1.17,0,2.23,.74,22),we.push({patch:ut,plunger:yt})}function st(J=0,Ae=0,ot=0){let pt=11.4+ot,ut=3.96+ot;return C([[-ut,-pt],[ut,-pt],[ut,-ut],[pt,-ut],[pt,ut],[ut,ut],[ut,pt],[-ut,pt],[-ut,ut],[-pt,ut],[-pt,-ut],[-ut,-ut]].map(([yt,xt])=>[yt+J,xt+Ae]))}z(W,"Directional frame",Ce,V,3.41,v,28.9,4.6,28.9,3.37,.37,[st(0,0,1.14)]),ie(W,"Frosted trim",E,V,8.015,v,28.5,.66,28.5,3.22,1.25,.17);let vt=i(W,"Directional rocker",V,3.52,v),bt=st();bt.holes.push(M(0,0,2.94));let Ft=e("Directional engravings",394760,.65);for(let J=0;J<4;J++){let Ae=J*df/2,ot=(ut,yt)=>[Math.cos(Ae)*ut+Math.sin(Ae)*yt,Math.cos(Ae)*yt-Math.sin(Ae)*ut],pt=[ot(0,-10.08),ot(1.94,-7.42),ot(-1.94,-7.42)];bt.holes.push(C(pt)),Z(vt,"Arrow groove",Ft,C(pt),0,.3,0,8.73);for(let ut=0;ut<2;ut++){let yt=ot(0,-5.66-ut*.69);z(vt,"Grip cleat",nt,yt[0],9.385,yt[1],3.47,.133,.31,.14,.05).rotation.y=Ae}}Z(vt,"Cruciform",nt,bt,0,0,0,9.39,.32),F(vt,"Concave pivot",nt,0,0,0,[[0,.38],[2.55,.38],[2.56,9.02],[2.51,9.15],[2.27,9.13],[1.73,8.93],[.88,8.74],[0,8.68]],44);let Bt=[st(V,v,1.38)];for(let J of $){z(ae,"AB bezel",Ce,J,3.42,v,15.52,4.51,15.52,2.6,.31,[M(0,0,6.09)]),ie(ae,"White bezel",E,J,7.93,v,15.37,.72,15.37,2.51,1.12,.23);let Ae=i(ae,J<40?"B":"A",J,3.53,v);F(Ae,"Concave button",Ne,0,0,0,[[0,0],[4.91,0],[5.3,.32],[5.3,8.84],[5.23,9.31],[5.02,9.74],[4.68,9.96],[4.23,10.02],[3.83,9.94],[3.26,9.76],[2.6,9.57],[1.75,9.42],[.8,9.31],[0,9.29]],64),Bt.push(M(J,v,5.96)),pe.push(Ae)}z(U,"Select and Start",Ce,0,3.42,v,34.39,4.56,10.71,5.34,.39,[-fe,fe].map(J=>N(10.94,5.97,2.85,J,0))),ie(U,"Menu rim",E,0,7.98,v,34.22,.62,10.62,5.29,.92,.2);for(let J of[-fe,fe]){let Ae=i(U,J<0?"Select":"Start",J,3.49,v);z(Ae,"Elastomer key",nt,0,0,0,9.54,8.72,4.73,2.32,.91);let ot=i(Ae,"Rubber texture");for(let pt=-4;pt<=4;pt++)z(ot,"Sipe",t,pt*.69,8.704,0,.24,.098,2.04,.11,.044);ce(ot,"Rubber siping"),Bt.push(N(10.65,5.7,2.82,J,v)),pe.unshift(Ae)}z(X,"Clear face",g,0,8.71,0,se,1.04,re,Y,.134,[...Bt,...ee.map(([J,Ae])=>M(J,Ae,1.3))]),ie(X,"Enamel keyline",l,0,9.36,0,se,.43,re,Y,.54,.08);function Tn(J){let Ae=[[-33.85,-26.625+J]];for(let ot=0;ot<4;ot++)for(let pt=0;pt<=10;pt++){let ut=(ot-1+pt*.1)*df/2,yt=Y-.38-J;Ae.push([(ot<2?1:-1)*(se/2-Y)+yt*Math.cos(ut),(ot===0||ot===3?-1:1)*(re/2-Y)+yt*Math.sin(ut)])}return Ae.push([-40.15,-26.625+J]),Ae}Z(X,"Notched sidewalls",p,C([...Tn(0),...Tn(1.04).reverse()]),0,-4.12,0,12.83),T(X,"Cable bridge",p,-37,6.01,-26.11,6.3,5.4,1.04);for(let[J,Ae]of ee)D(X,"Clear pillar",A,J,4.43,Ae,1.74,8.52,24),D(X,"Machine thread",r,J,5.35,Ae,.97,8.91,20),he(X,J,9.75,Ae,2.02);z(Ge,"Badge back",Ee,35.2,7.43,-12.1,35.15,1.17,8.34,1.25,.16);for(let J of[24,46])D(Ge,"Badge post",o,J,3.79,-12.1,1.67,7.28,18);Le(X,"Nintendo",ge,35.25,9.79,-12.1,5.11);let dn=i(X,"Transparent inspection shell");for(let J of[...X.children])J!==dn&&dn.add(J);let It=i(X,"NES-004 case");Z(It,"Rear relief and flanks",Q,C([...Tn(0),...Tn(1.04).reverse()]),0,-4.11,0,12.82),T(It,"Cord stay",Q,-37,6.01,-26.11,6.3,5.39,1.04),z(It,"Cartridge grey bezel",Q,0,8.71,0,se,1.22,re,Y,.44,[st(V,v,1.81),...$.map(J=>M(J,v,6.43)),...[-fe,fe].map(J=>N(11.78,6.84,3.39,J,v))]);let Xt=N(115.8,45.7,1.97);Xt.holes.push(st(V,v,2.47),...$.map(J=>N(15.83,15.83,1.81,J,v)),N(34.72,10.97,5.2,0,v)),Z(It,"Die-cut face foil",Ve,Xt,0,9.937,0,.135,.027);let wn=i(It,"Hot-stamped stripes");for(let J of[-20.51,-14.57,-8.62,14.48,20.42])z(wn,"Grey band",Be,0,10.084,J,34.66,.035,4.5,1.24,.012);ce(wn,"Smoke print"),Z(It,"Cross surround",be,Object.assign(st(V,v,2.39),{holes:[st(V,v,1.44)]}),0,9.939,0,.188,.045);for(let J of $)z(It,"Key surround",be,J,9.939,v,15.73,.19,15.73,1.77,.048,[M(0,0,5.91)]),w(It,"Key chamfer",Be,J,10.105,v,6.05,.078,44),Le(It,J<40?"B":"A",Me,J+5.03,10.119,16.98,4.08);z(It,"Soft-key surround",be,0,9.939,v,34.59,.36,10.83,5.17,.147,[-fe,fe].map(J=>N(10.8,6.1,3.01,J,0))),z(It,"Select/Start field",Be,0,10.084,-2.76,34.65,.044,4.49,1.17,.017),Le(It,"SELECT",Me,-8.12,10.157,-2.76,2.52),Le(It,"START",Me,8.22,10.157,-2.76,2.52),Le(It,"Nintendo",Me,36.54,10.118,-12.56,5.58),w(It,"Trademark ring",Me,54.65,10.149,-14.64,.883,.091,24),Le(It,"R",Me,54.65,10.153,-14.64,1.18);for(let[J,Ae]of ee)F(It,"Locating boss",Q,J,.43,Ae,[[.96,0],[1.78,0],[1.89,7.9],[2.16,8.28],[.96,8.28],[.96,0]],18);function nn(J=!0){It.visible=!!J,dn.visible=!J,qe(J)}let fn=(J,Ae,ot)=>(J=Ui.clamp((J-Ae)/(ot-Ae),0,1),J*J*(3-2*J));function Fe(J=0,Ae=.5,ot=0){let pt=fn(J,0,.69),ut=fn(J,.28,1),yt=fn(J,.47,1);function xt(Kt,u,b,R=0,P=ut){Kt.position.set((u*.952+R*.303)*P,b*pt,(u*.303-R*.952)*P)}xt(He,-41,-20,0),xt(Ge,-18,0,0),rt.position.copy(Ge.position),q.position.copy(Ge.position),xt(W,49,30,17,yt),xt(ae,27,25,4,yt),xt(U,5.5,8,-2,yt),xt(X,61,48,7,yt);let Vt=Ui.clamp(Ae,0,1)*8,Ht=Ke.map((Kt,u)=>Math.max(0,1-Math.abs(u+.5-Vt)*2));vt.rotation.z=.102*(Ht[0]-Ht[2]),vt.rotation.x=.102*(Ht[3]-Ht[1]);for(let Kt=0;Kt<8;Kt++){let{patch:u,plunger:b}=we[Kt],R=Ht[Kt];b.position.copy(Kt<4?W.position:Kt<6?U.position:ae.position),b.position.x+=Ke[Kt][0],b.position.z+=Ke[Kt][1],b.position.y+=.27,b.scale.y=1-.245*R,u.material=R>.5?G:K}pe[1].position.y=3.49-.75*Ht[4],pe[0].position.y=3.49-.75*Ht[5],pe[2].position.y=3.53-.75*Ht[6],pe[3].position.y=3.53-.75*Ht[7]}return nn(),Fe(),{root:Pe,pose:Fe,finish:nn,focus:[-6,3,-12],anchors:[Xe,Ye]}}var lo=new k;function Kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),f=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let c=.5*o/(o+a),l=1-lo.angleTo(i)/f;return Math.sign(lo[t])===1?l*c:a/(o+a)+c+c*(1-l)}var cr=class i extends un{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let f=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,_=new k,g=.5/o;for(let p=0,A=0;p<h.length;p+=3,A+=2)switch(f.fromArray(h,p),c.copy(f),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=l.x*Math.sign(f.x)+c.x*r,h[p+1]=l.y*Math.sign(f.y)+c.y*r,h[p+2]=l.z*Math.sign(f.z)+c.z*r,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/x)){case 0:_.set(1,0,0),d[A+0]=Kn(_,c,"z","y",r,n),d[A+1]=1-Kn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[A+0]=1-Kn(_,c,"z","y",r,n),d[A+1]=1-Kn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[A+0]=1-Kn(_,c,"x","z",r,e),d[A+1]=Kn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[A+0]=1-Kn(_,c,"x","z",r,e),d[A+1]=1-Kn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[A+0]=1-Kn(_,c,"x","y",r,e),d[A+1]=1-Kn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[A+0]=Kn(_,c,"x","y",r,e),d[A+1]=1-Kn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Wc(){let i=k,e=Math.PI*2,t=Math.PI,n=Math.sin,s=Math.cos,r=new Mn;r.name="N64 / optical stick";function o(I,H,ue=0,Se=0,me=0){let je=new Mn;return je.name=H,je.position.set(ue,Se,me),I.add(je),je}function a(I,H,ue=.55,Se=0,me={}){return new Fi({name:I,color:H,roughness:ue,metalness:Se,...me})}let f=(I,H,ue=16251903)=>a(I,ue,.27,.09,{transparent:!0,depthWrite:!1,opacity:H,side:rn}),c=f("N64 / clear polycarbonate",.071),l=f("N64 / smoked edge",.18,14146784),h=f("N64 / frosted guide",.205),m=a("N64 / polished lip",16645114,.31,.12),d=a("N64 / pearl ABS",10920602,.39),x=a("N64 / thumb surface",14802123,.56),_=a("N64 / moulded heel",10197393,.51),g=a("N64 / carbon",1644829,.52),p=a("N64 / graphite",3420984,.41),A=a("N64 / elastomer",1776157,.78),S=a("N64 / lacquer",14694410,.34),T=a("N64 / marking",12395283,.45),D=a("N64 / mask",1907745,.67),w=a("N64 / copper",12142370,.43,.36),F=a("N64 / FPC",13323567,.41,.15),O=a("N64 / zinc",12106686,.32,.69),C=a("N64 / chrome",14869212,.28,.75),M=a("N64 / contact",14986584,.34,.53),N=a("N64 / A",1589690,.265),Z=a("N64 / B",33605,.29),z=a("N64 / C",16166407,.285),ie=a("N64 / START",14159383,.29),ce=a("N64 / print blue",2503835,.5),ne=a("N64 / print red",13772350,.5);function Ie(I,H){let ue=new Uint8Array(I*I);for(let me=0;me<ue.length;me++)H=Math.imul(H,1664525)+1013904223>>>0,ue[me]=(H>>>23)+(H&255)+(H>>>8&255)>>>2;let Se=new Yn(ue,I,I,no);return Se.wrapS=Se.wrapT=ui,Se.magFilter=jt,Se.minFilter=Pn,Se.generateMipmaps=!0,Se.needsUpdate=!0,Se}let he=Ie(128,96),De=Ie(128,731),Le=a("N64 / warm grey ABS",11381413,.48,.015,{bumpMap:he,bumpScale:.052}),Te=a("N64 / shadow grey ABS",9605003,.52,.01,{bumpMap:he,bumpScale:.047}),Pe=a("N64 / joint shadow",2960175,.71),He=a("N64 / satin shoulders",6710379,.35),Ge=a("N64 / raised bevel",13157821,.39),rt=a("N64 / warm elastomer",13420220,.69,0,{bumpMap:De,bumpScale:.086}),q=a("N64 / knurled thumb rim",9868173,.64,0,{bumpMap:De,bumpScale:.067}),de=a("N64 / rocker ABS",2368555,.35,0,{bumpMap:De,bumpScale:.025}),W=a("N64 / embossed legend",4473675,.4),ae=a("N64 / silk screen",3683901,.46),U=a("N64 / key insert",16053483,.38),X=o(r,"Lower case"),se=o(r,"Mainboard"),re=o(r,"D-pad"),Y=o(r,"Optical joystick"),v=o(r,"Keycaps"),V=o(r,"Upper case"),fe=o(r,"Cable"),$=[],Q=[];function Ee(I,H){return(H?$:Q).push(I),I}let ge=Ee(o(V,"Moulded upper housing"),!0),Ce=Ee(o(X,"Moulded rear housing"),!0),E=Ee(o(V,"Inspection shell"),!1),y=Ee(o(X,"Inspection pan"),!1),K;function G(I=!0){if(I=!!I,K===I)return;K=I;let H=(ue,Se)=>{for(let me of ue)me.visible=Se,me.traverse(je=>{je.isMesh&&je.layers.set(Se?0:31)})};H($,I),H(Q,!I)}function oe(I,H,ue,Se,me=0,je=0,We=0){let it=new tn(ue,Se);return it.name=H,it.position.set(me,je,We),I.add(it),it.castShadow=!Se.transparent,it.receiveShadow=!Se.transparent,Se.transparent&&(it.renderOrder=Se===c?4:3),it}let ee=new Map;function qe(I,H){return ee.has(I)||ee.set(I,H()),ee.get(I)}function Me(I,H,ue,Se,me,je,We,it,lt,Tt=0){let Gt=qe("b"+[We,it,lt,Tt],()=>Tt?new cr(We,it,lt,2,Tt):new un(We,it,lt));return oe(I,H,Gt,ue,Se,me,je)}function Ne(I,H,ue,Se,me,je,We,it,lt=We,Tt=36){let Gt=qe("c"+[We,it,lt,Tt],()=>new Pi(lt,We,it,Tt));return oe(I,H,Gt,ue,Se,me,je)}function Ve(I,H,ue,Se,me,je,We,it,lt=60){let Tt=oe(I,H,qe("r"+[We,it,lt],()=>new di(We,it,7,lt)),ue,Se,me,je);return Tt.rotation.x=-t/2,Tt}function be(I,H,ue,Se,me,je,We,it=48){let lt=qe("turned"+[it,...We],()=>new Di(We.map(([Tt,Gt])=>new Oe(Tt,Gt)),it));return oe(I,H,lt,ue,Se,me,je)}function Be(I){let H=I.geometry,ue=H.getAttribute("position"),Se=new Float32Array(ue.count*2);for(let me=0;me<ue.count;me++)Se[me*2]=(ue.getX(me)+ue.getY(me)*.53)/13,Se[me*2+1]=(ue.getZ(me)-ue.getY(me)*.39)/13;return H.setAttribute("uv",new hn(Se,2)),I}function nt(I,H,ue,Se,me,je=40,We=9){return oe(I,H,new pi(new Wn(Se.map(it=>new i(...it))),je,me,We,!1),ue)}function tt(I,H=Ot){let ue=new H;ue.moveTo(I[0][0],-I[0][1]);for(let[Se,me]of I.slice(1))ue.lineTo(Se,-me);return ue.closePath(),ue}let ze=(I,H,ue,Se=48)=>Array.from({length:Se},(me,je)=>[I+ue*s(je*e/Se),H+ue*n(je*e/Se)]);function Qe(I,H,ue,Se,me,je,We=0,it=[]){let lt=tt(Se);for(let Gt of it)lt.holes.push(tt(Gt,Sn));let Tt=new ii(lt,{depth:je-2*We,bevelEnabled:We>0,bevelSegments:3,bevelSize:We,bevelThickness:We,steps:1});return Tt.rotateX(-t/2),oe(I,H,Tt,ue,0,me+We,0)}function L(I,H,ue,Se,me,je,We,it,lt,Tt=44){let Gt=tt(ze(0,0,We,Tt));return Gt.holes.push(tt(ze(0,0,We-it,Tt),Sn)),oe(I,H,qe("s"+[We,it,lt,Tt],()=>new ii(Gt,{depth:lt,bevelEnabled:!1}).rotateX(-t/2)),ue,Se,me,je)}let Ye=[[0,-48],[24,-47],[48,-45.5],[61,-43],[72,-36],[79,-24],[82,-9],[81,9],[78,25],[74,36],[67,42],[59,42],[53,37],[48,26],[44,16],[40,10],[35,8],[28,9],[23,14],[20,26],[18.3,41],[15,53],[9,59],[0,60]],Ue=new Wn(Ye.concat(Ye.slice(1,-1).reverse().map(([I,H])=>[-I,H])).map(([I,H])=>new i(I,0,H)),!0).getSpacedPoints(228).slice(0,-1);function we(I){return Ue.map((H,ue,Se)=>{let me=Se[(ue+1)%Se.length].clone().sub(Se[(ue+Se.length-1)%Se.length]).normalize();return[H.x-I*me.z,H.z+I*me.x]})}function pe(I,H,ue,Se){let me=new Ut,je=[],We=[],it=Ue.length;for(let lt=0;lt<Se.length;lt++){let[Tt,Gt]=Se[lt];we(Tt).forEach(([Dt,qt],$t)=>{je.push(Dt,Gt,qt);let sn=$t+lt*it,Zt=($t+1)%it+lt*it,Qt=$t+(lt+1)%Se.length*it,xr=($t+1)%it+(lt+1)%Se.length*it;We.push(sn,Qt,Zt,Zt,Qt,xr)})}return me.setAttribute("position",new _t(je,3)),me.setIndex(We),me.computeVertexNormals(),oe(I,H,me,ue)}function Ke(I,H,ue,Se,me,je){let We=new Wn(we(Se).map(([it,lt])=>new i(it,me,lt)),!0);return oe(I,H,new pi(We,240,je,6,!0),ue)}let st=11,vt=-49,bt=-15,Ft=[["START",0,-15,5.15,ie],["B",34,-15,5.9,Z],["A",47,-7,6.1,N],["C up",59,-33,3.75,z],["C right",67,-25,3.75,z],["C down",59,-17,3.75,z],["C left",51,-25,3.75,z]],Bt=[[-7,32],[7,32],[7,44],[-7,44]];Qe(y,"Heel plate",_,we(3.9),-13,5.4,1.65,[Bt]),Qe(X,"Graphite liner",g,we(3.8),-7.6,1.3,.25,[Bt]),pe(y,"Heel perimeter",d,[[4,-12.6],[1.9,-11.5],[.7,-9.4],[.35,-6.3],[.56,-5.9],[1.9,-5.9],[2.5,-8.8],[5,-11.3]]),pe(y,"Vermilion seal",S,[[.48,-7.1],[.07,-6.9],[.03,-5.3],[.52,-4.9],[1.4,-5],[1.4,-6.6]]),pe(y,"Lower side wall",l,[[.47,-5],[.06,-.9],[0,.45],[1,.45],[1.72,-5]]),Ke(y,"Clear return rim",m,.5,.46,.25);let Tn=[ze(0,st,16.1,72),ze(vt,bt,14.7,64),...Ft.map(([,I,H,ue])=>ze(I,H,ue+.45,36))];Qe(E,"Clear face / nine apertures",c,we(2.1),11.9,1.36,.11,Tn),pe(E,"Curved transparent skirt",c,[[.25,.7],[.03,3.2],[.28,7.5],[.78,10],[1.38,11.9],[2.17,13.24],[2.85,12.24],[2.18,10.8],[1.42,7],[1.22,.7]]),Ke(E,"Carmine face outline",T,2.01,13.01,.285),Ke(E,"Polished sidewall line",m,.54,.95,.34);function dn(I){let H=I?ge:Ce,ue=I?Le:Te,Se=I?13.26:-13,me=Ue.length,je=I?1:-1,We=I?1.1:.34,it=At=>At<=0?0:At>=1?1:At*At*(3-2*At),lt=Ue.map((At,En,pn)=>{let Jn=pn[(En+1)%me].clone().sub(pn[(En+me-1)%me]).normalize();return[-Jn.z,Jn.x]}),Tt=Ue.map((At,En,pn)=>{let Jn=At.clone().sub(pn[(En+me-1)%me]),bf=pn[(En+1)%me].clone().sub(At),nl=Jn.angleTo(bf),_r=.77*Jn.length()/Math.max(.001,nl),Mf=it((At.z+5)/22),Is=1-it((Math.abs(At.x)-21)/17),yr=4.25+1.52*it((At.z+41)/24)+Mf*(5.45-3.86*Is);return At.z<-40&&Math.abs(At.x)<26&&(yr=3.2),Math.max(2.7,Math.min(_r,yr))});for(let At=0;At<3;At++)Tt=Tt.map((En,pn,Jn)=>.5*En+.25*(Jn[(pn+1)%me]+Jn[(pn+me-1)%me]));let Gt=At=>Ue.map((En,pn)=>[En.x+lt[pn][0]*At(pn),En.z+lt[pn][1]*At(pn)]),Dt=Gt(At=>Tt[At]),qt=[[-20,-34],[20,-34],[21,-33],[21,-22],[20,-21],[-20,-21],[-21,-22],[-21,-33]];Be(Qe(H,I?"Controller face":"Rear shell inset",ue,Dt,I?Se-1.44:Se,1.44,0,I?Tn:[Bt,qt]));let $t=[],sn=[],Zt=11;for(let At=0;At<=2*Zt+1;At++){let En=At>Zt,pn=(En?2*Zt+1-At:At)*t/(2*Zt),Jn=En?1.32:.025,bf=We+(Se-We-je*(En?1.44:0))*n(pn);Gt(_r=>Jn+(Tt[_r]-Jn)*(1-s(pn))).forEach(([_r,Mf],Is)=>{if($t.push(_r,bf,Mf),At===Zt)return;let yr=At===Zt*2+1?0:At+1,il=At*me+Is,xo=At*me+(Is+1)%me,_o=yr*me+Is,sl=yr*me+(Is+1)%me;I?sn.push(il,_o,xo,xo,_o,sl):sn.push(il,xo,_o,xo,sl,_o)})}let Qt=new Ut;Qt.setAttribute("position",new _t($t,3)),Qt.setIndex(sn),Qt.computeVertexNormals();let xr=Qt.getAttribute("normal");for(let At=0;At<me;At++)xr.setXYZ(Zt*me+At,0,je,0),xr.setXYZ((Zt+1)*me+At,0,-je,0),xr.setXYZ(At,-lt[At][0],0,-lt[At][1]);Be(oe(H,I?"Swept upper grips":"Swept lower grips",Qt,ue))}dn(!0),dn(!1),pe(Ce,"Recessed shell joint",Pe,[[.29,.17],[.29,1.11],[1.28,1.11],[1.28,.17]]),Me(Ce,"Accessory connector cavity",g,0,-9.36,-27.5,42.5,2.91,13.48,.65),Me(Ce,"Socket tongue",p,0,-11.73,-27.5,37.8,2.08,3.4,.47);let It=[];for(let I=0;I<16;I++){let H=new un(1.03,.18,2.36);H.translate((I-7.5)*2.12,-12.79,-27.5),It.push(H)}oe(Ce,"Accessory contacts",ws(It),M);for(let I of[-1,1]){for(let[H,ue]of[[57,-23],[61,20],[10,19]])Ne(Ce,"Rear screw well",Pe,H*I,-13.06,ue,2.47,.13,2.51,24),Ve(Ce,"Washer lip",_,H*I,-13.13,ue,2.43,.16,28),Xt(Ce,H*I,-13.1,ue,!0);for(let H=0;H<3;H++)Me(Ce,"Accessory retention rib",He,I*(24+2.16*H),-13.12,-27.5,.87,.5,11.15,.22)}for(let[,I,H,ue]of Ft)be(ge,"Keyway",Pe,I,0,H,[[ue+.41,11.7],[ue+.46,12.93],[ue+.49,13.3],[ue+.32,13.38],[ue+.18,13.23],[ue+.18,11.72],[ue+.41,11.7]],36),be(ge,"Keyway fillet",Ge,I,0,H,[[ue+.88,13.24],[ue+.79,13.34],[ue+.55,13.41],[ue+.45,13.35],[ue+.42,13.24]],40);function Xt(I,H,ue,Se,me=!1){let je=o(I,"Cross recess fastener",H,ue,Se);me&&(je.rotation.x=t),Ne(je,"Countersink",g,0,0,0,1.86,.32,1.7,20),Ne(je,"Steel cap",O,0,.32,0,1.5,.37,1.31,20);for(let We=0;We<2;We++)Me(je,"Phillips recess",A,0,.51,0,1.67,.07,.32).rotation.y=We*t/2+.34}for(let[I,H]of[[-62,-39],[62,-39],[-37,-44],[37,-44],[-68,0],[68,0],[-18,-4],[18,-4]])Xt(E,I,13.21,H),Math.abs(I)>60&&(Ne(X,"Threaded standoff",_,I,-3.35,H,2.25,5.9,1.9,22),Ne(X,"Blind bore",A,I,-.35,H,.91,.18,.91,16),Xt(y,I,-13,H,!0));for(let I of[-1,1]){Xt(y,64*I,-13,27,!0),Xt(y,11*I,-13,22,!0);let H=o(V,I<0?"L bumper":"R bumper",I*52,10,-46.7);H.rotation.y=-I*.152,Me(H,"Shoulder pad",He,0,0,0,23,6.8,8.9,2.4);for(let ue=0;ue<5;ue++)Me(H,"Shoulder anti-slip ridge",W,I*(2.5+1.4*ue),.04,-4.44,.57,3.16,.34,.16);Me(H,"Shoulder plunger",_,0,-1,5.25,9,3,2.9,.64),Me(H,"Hinge pin",O,0,-2.7,3,16,1.05,1.1,.3)}let wn={N:[[[0,4],[0,0],[3,4],[3,0]]],I:[[[1.5,0],[1.5,4]]],T:[[[0,0],[3,0]],[[1.5,0],[1.5,4]]],E:[[[3,0],[0,0],[0,4],[3,4]],[[0,2],[2.4,2]]],D:[[[0,0],[2,0],[3,1],[3,3],[2,4],[0,4],[0,0]]],O:[[[.6,0],[2.4,0],[3,.65],[3,3.35],[2.4,4],[.6,4],[0,3.35],[0,.65],[.6,0]]],6:[[[3,0],[.9,0],[0,1],[0,3.25],[.75,4],[2.4,4],[3,3.25],[3,2],[0,2]]],4:[[[2.4,4],[2.4,0],[0,2.75],[3,2.75]]],A:[[[0,4],[1.45,0],[3,4]],[[.8,2.5],[2.3,2.5]]],Z:[[[0,0],[3,0],[0,4],[3,4]]],B:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[2,2],[3,3],[2,4],[0,4]]],S:[[[3,0],[.5,0],[0,.5],[0,1.5],[.5,2],[2.5,2],[3,2.5],[3,3.5],[2.5,4],[0,4]]],R:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[1.5,2],[3,4]]]};function nn(I,H,ue,Se,me,je,We,it=.62){let lt=[];for(let Tt=0;Tt<H.length;Tt++)for(let Gt of wn[H[Tt]])for(let Dt=1;Dt<Gt.length;Dt++){let[qt,$t]=Gt[Dt-1],[sn,Zt]=Gt[Dt],Qt=new un((Math.hypot(sn-qt,Zt-$t)+it*.64)*We,.075,We*it);Qt.rotateY(-Math.atan2(Zt-$t,sn-qt)),Qt.translate(We*((qt+sn)/2-1.5+(Tt-(H.length-1)/2)*4.45),0,We*(($t+Zt)/2-2)),lt.push(Qt)}return oe(I,H,ws(lt),ue,Se,me,je)}let fn=o(V,"Maker mark",0,0,3.92);nn(fn,"NINTENDO",ce,-1.46,13.39,-43.8,.77,.87),nn(fn,"64",ne,13.5,13.4,-44.55,.55,.91),Qe(fn,"Emblem / green",Z,[[-4,-40],[-1.45,-40],[-1.45,-34.4],[-4,-34.4]],13.29,.18),Qe(fn,"Emblem / blue",N,[[1.45,-40],[4,-40],[4,-34.4],[1.45,-34.4]],13.29,.18),Qe(fn,"Emblem / red",ne,[[-3.8,-40],[-1.3,-40],[3.8,-34.4],[1.3,-34.4]],13.49,.14),Qe(fn,"Emblem / top",z,[[-4,-40],[-2.74,-40.78],[-.2,-40.78],[-1.45,-40]],13.3,.17),nn(ge,"START",ae,0,13.32,-23.86,.52,.75);let Fe=new di(1.87,.36,6,25,t*1.6);Fe.rotateZ(t*.2),Fe.rotateX(-t/2),oe(ge,"C key group",Fe,ae,59,13.29,-25);let J=[[-70,-28],[-61,-38],[61,-38],[71,-27],[71,-4],[67,4],[16,4]];for(let I=1;I<=32;I++){let H=.411+I*(t-.822)/32;J.push([17.46*s(H),st-17.46*n(H)])}J.push([-66,4],[-70,-5]),Qe(se,"FR4 with stick recess",D,J,0,2.12,.25,[ze(65,-6,1.8,18),ze(-65,-6,1.8,18)]);function Ae(I,H=2.18,ue=.42,Se=w){for(let me=1;me<I.length;me++){let[je,We]=I[me-1],[it,lt]=I[me];Me(se,"Etched bus",Se,(je+it)/2,H,(We+lt)/2,Math.hypot(je-it,We-lt)+.11,.074,ue).rotation.y=-Math.atan2(lt-We,it-je)}}for(let I=0;I<4;I++){let H=I*1.16;Ae([[-52,-8-H],[-14,-8-H],[-10,-17-H],[10,-17-H],[13,-10-H],[33,-10-H],[36,-14-H],[59,-14-H]]),Ae([[46,-7-H],[27,-7-H],[23,-11-H],[18,-11-H]]),Ae([[22+H,-36],[22+H,-26],[12+H,-23],[12+H,-18]])}Ae([[-64,1],[-67,-5],[-67,-27],[-59,-35],[59,-35],[68,-26],[68,-5],[65,1],[20,1]],2.18,.24);for(let I=-9;I<=9;I++)for(let H=0;H<6;H++){let ue=I*6.6,Se=-33+H*6.6;H>3&&Math.abs(ue)<18||(I*43+H*41+1e3)%11<5||Math.abs(ue+49)<14&&Se>-28||Ne(se,"Plated via",w,ue,2.195,Se,.48,.16,.48,10)}let ot=o(se,"Serial converter",-19,2.22,-27);Me(ot,"Controller IC",g,0,1.28,0,14,2.6,6.2,.35),Ne(ot,"Pin 1",_,-5.1,2.59,-1.8,.52,.1,.52,14);for(let I=0;I<8;I++)for(let H of[-1,1])Me(ot,"Gull wing leg",O,-5.74+I*1.64,.58,3.6*H,.61,1.11,1.42);for(let I=0;I<3;I++)Me(se,"Cable contact",M,19+2.75*I,2.32,-35,1.9,.36,4.2);for(let I of[-1,1])Me(se,"Shoulder switch",p,I*52,4.3,-36,8.3,4.2,5.2,.4);let pt=o(X,"Z return linkage",0,0,38);Me(pt,"Z button",d,0,-9.2,0,12.8,12.7,10.9,1.85),nn(pt,"Z",p,0,-2.81,0,.93),Ne(pt,"Pivot rod",O,0,-3.4,-4,.77,20.5).rotation.z=t/2;for(let I of[-1,1])Ne(pt,"Axle retaining clip",g,I*8.45,-3.4,-4,2.23,1.6,2.23,24).rotation.z=t/2;nt(pt,"Z spring",C,Array.from({length:117},(I,H)=>[1.46*s(H*e/12),-3.85+1.46*n(H*e/12),5.35+H*.081]),.28,145,6),Me(se,"Z flex header",g,20,2.81,1.62,7.1,1.1,3.3,.29),Me(se,"FPC fold",F,20,-1.58,4.88,5.12,8.58,.37,.08),Me(se,"FPC flange",F,20,2.55,3.89,5.12,.34,2.28),Qe(se,"Z flex circuit",F,[[17.44,4.85],[22.56,4.85],[22.56,9.65],[2.56,24.65],[2.56,33],[-2.56,33],[-2.56,22.05],[17.44,7.05]],-6.02,.27);for(let I=0;I<4;I++){let H=I*1.12-1.68;Ae([[20+H,5.04],[20+H,8.35+H*.51],[H,23.35+H*.51],[H,32.8]],-5.7,.21,S)}let yt=o(re,"Directional well",vt,0,bt);Ee(L(yt,"Acrylic guide",h,0,2.27,0,14.23,.91,12.24),!1),Ee(Ve(yt,"Rim",m,0,14.46,0,13.8,.44),!1);let xt=o(ge,"Directional recess",vt,0,bt);function Vt(I,H){return[[-H,-I],[-I,-I],[-I,-H],[I,-H],[I,-I],[H,-I],[H,I],[I,I],[I,H],[-I,H],[-I,I],[-H,I]]}Qe(xt,"Keyed shadow",Pe,ze(0,0,14.62,64),10.61,1.45,.04,[Vt(4.75,11.38)]),Be(Qe(xt,"D-pad surround",Le,ze(0,0,14.61,64),12.02,1.26,.08,[Vt(5,11.69)])),Ve(xt,"Directional seat",Ge,0,13.27,0,14.6,.24),Ne(yt,"Central pivot",O,0,6.48,0,2,7.53,2.14);let Ht=o(yt,"Rocker",0,10,0);Qe(Ht,"Cruciform",de,Vt(3.95,10.6),0,6.48,.53),be(Ht,"Centre depression",p,0,0,0,[[0,6.475],[2.51,6.475],[2.65,6.515],[2.41,6.65],[1.97,6.57],[0,6.505]],40);for(let I=0;I<4;I++){let H=o(yt,"Directional membrane");H.rotation.y=I*t/2,Ne(H,"D-pad plunger",d,0,6.12,-8.25,2.24,6.65),Ne(H,"D-pad pad",A,0,2.61,-8.25,3.3,.84);let ue=o(Ht,"Embossing");ue.rotation.y=I*t/2,Qe(ue,"Arrow",W,[[-1.83,-7.19],[0,-9.47],[1.83,-7.19]],6.45,.23,.068);for(let Se=0;Se<2;Se++)Me(ue,"Finger ridges",W,0,6.5,-5.4-Se*.73,4.14,.235,.31,.09)}for(let I=0;I<Ft.length;I++){let[H,ue,Se,me,je]=Ft[I],We=o(v,H,ue,0,Se);if(Ne(We,"Membrane",g,0,2.93,0,me*.73,1.39,me*.68),Ne(We,"Carbon pill",_,0,3.8,0,me*.52,.55),Ne(We,"Key stem",d,0,8.52,0,me*.48,8.88),be(We,"Retainer",je,0,0,0,[[0,10.37],[me+.5,10.37],[me+.64,10.53],[me+.64,11.14],[me+.42,11.32],[0,11.32]],40),be(We,"Cap",je,0,0,0,[[0,11.25],[me,11.25],[me,15.98],[me-.05,16.46],[me-.17,16.85],[me-.42,17.13],[me-.74,17.29],[me-1.08,17.34],[me-1.47,17.25],[me*.5,17.19],[0,17.19]],48),I===0)Ee(nn(We,H,U,0,17.24,0,.32,.68),!1);else if(I<3)nn(We,H,U,0,17.24,0,1.06,.74);else{let it=o(We,"C direction");it.rotation.y=-(I-3)*t/2,Qe(it,"Arrow",ae,[[-1.72,.91],[0,-1.58],[1.72,.91]],17.18,.17,.04)}}let b=o(Y,"Stick cartridge",0,0,st),R=o(b,"Gimbal frame",0,5.76,0);Ee(L(b,"Clear cartridge",h,0,-4,0,15.6,1.02,18.15,64),!1),Ee(Ve(b,"Top edge",m,0,14.1,0,15.11,.45),!1);let P=Ee(o(b,"Octagonal guide"),!0);L(P,"Grey cartridge",He,0,-4,0,15.6,.97,16.18,64);let B=ze(0,0,10.95,8);Qe(P,"Octagonal bezel",Ge,ze(0,0,15.34,64),12.08,2.68,.29,[B]),Qe(P,"Guide shadow",Pe,ze(0,0,13.2,64),11.39,.77,.09,[ze(0,0,9.32,8)]),Ve(P,"Bezel highlight",Ge,0,14.73,0,14.53,.22,64),Ve(ge,"Bezel joint",He,0,13.24,st,15.95,.25,64);let j=new Ut,te=[[11.08,14.49,0],[10.64,14.68,0],[9.56,14.96,.09],[6.7,15.1,.43],[4.13,15.18,.88],[2.87,15.24,1],[2.6,15.2,1],[2.53,15.03,1]],_e=48,le=[],Re=[],xe=[];for(let I=0;I<te.length;I++)for(let H=0;H<_e;H++){let[ue,Se]=te[I],me=e*H/_e,je=ue*(I<3?s(t/8)/s(me%(t/4)-t/8):1);if(xe.push(je*s(me),Se,je*n(me)),Re.push(s(me)*je/16,n(me)*je/16),I>0){let We=I*_e+H,it=I*_e+(H+1)%_e;le.push(We-_e,We,it-_e,We,it,it-_e)}}let ye=new _t(xe,3);j.setAttribute("position",ye),j.setAttribute("uv",new _t(Re,2)),j.setIndex(le),oe(P,"Floating dust boot",j,a("N64 / pivot diaphragm",3881278,.64,0,{side:rn}),0,0,0),Ne(b,"Cartridge floor",_,0,-4.61,0,15.6,1.49,15.6,56),Ne(b,"Socket",A,0,-2,0,14.44,2.94,13.68,56),Ne(b,"Bearing",p,0,.4,0,6.83,2.1,6.32,44),Ne(b,"Ball race",O,0,1.83,0,5.16,1.04,4.62);let ve=o(R,"Analogue shaft");oe(ve,"Spherical pivot",new xs(4.25,36,20),g),Ne(ve,"Shaft",_,0,7.38,0,2.28,10.77,2.1),be(ve,"Stem taper",d,0,0,0,[[0,10.94],[2.42,10.94],[2.66,11.45],[3.27,12.32],[4.56,13.09],[6.87,13.86],[7.21,14.38],[0,14.38]],48);let ke=[[0,14.26],[6.86,14.26],[7.46,14.52],[7.83,14.93],[7.98,15.49],[7.93,16.15],[7.66,16.69],[7.27,17.07],[6.83,17.16],[6.55,17.1]];for(let I of[6.04,4.58,3.12,1.66]){let H=16.43+.0134*I*I;ke.push([I+.41,H+.06],[I+.24,H+.16],[I+.13,H+.28],[I,H+.32],[I-.14,H+.26],[I-.28,H+.072],[I-.44,H-.025])}ke.push([.8,16.44],[0,16.43]),be(ve,"Thumb cap",rt,0,0,0,ke,64),Ve(ve,"Rolled perimeter",q,0,14.89,0,7.75,.15,64);let ct=[];for(let I=0;I<72;I++){let H=I*e/72,ue=new un(.21,.8,.145);ue.rotateZ(.23),ue.translate(0,15.62,7.954),ue.rotateY(H),ct.push(ue)}oe(ve,"Fluted edge",ws(ct),q);let dt=[],mt=9.68,Ze=24;for(let I=0;I<2;I++){let H=o(R,I?"Pitch counter":"Roll counter");I&&(H.rotation.y=t/2);let ue=o(H,I?"Pitch bearing":"Slotted wheels",0,0,mt),Se=o(ue,I?"Pitch wheel":"Roll wheel"),me=[];for(let Dt=0;Dt<Ze;Dt++){let qt=Dt*e/Ze,$t=.303*e/Ze,sn=(Zt,Qt)=>[Zt*s(Qt),Zt*n(Qt)];me.push([sn(2.62,qt-$t),sn(4.14,qt-$t),sn(4.14,qt+$t),sn(2.62,qt+$t)])}let je=Qe(Se,"24 slotted apertures",g,ze(0,0,4.69,96),-.39,.78,0,me);je.rotation.x=t/2,je.position.set(0,0,-.39),Ve(Se,"Plated perimeter",O,0,0,.41,4.48,.12,56).rotation.x=0,Ne(Se,"Encoder centre",M,0,0,.11,1.82,1.24,1.76,24).rotation.x=t/2,Ne(Se,"Recessed pin",g,0,0,.91,.93,.72,.93,18).rotation.x=t/2,Me(Se,"Index",S,0,1.89,.46,.46,1.16,.18),Ne(H,"Output spindle",O,0,0,6.93,.79,4.9,.79,22).rotation.x=t/2;let We=o(H,I?"Pitch yoke":"Roll yoke"),it=I?7.81:5.32,lt=I?6.75:5.58;for(let Dt of[-1,1])Me(We,"Fork rail",I?_:p,Dt*3.02,it,0,.93,.88,lt*2,.19),Me(We,"End bridge",I?_:p,0,it,lt*Dt,6.86,.87,.98,.19),Me(We,"Yoke arm",I?_:p,0,it*.5,lt*Dt,1.54,it,1.01,.19),Ne(We,"Follower",M,0,0,Dt*lt,1.33,1.72,1.23,18).rotation.x=t/2;let Tt=o(H,I?"LED and sensor":"Roll photocell",I?-3.42:3.42,0,mt),Gt=a(I?"N64 / pitch LED":"N64 / roll LED",16738852,.22,.03,{emissive:16732928,emissiveIntensity:.76});Me(Tt,"Carrier",p,0,-4.68,0,2.33,2.6,5.32,.12);for(let Dt of[-1,1]){let qt=o(Tt,Dt>0?"Receiver":"Emitter",0,0,Dt*1.86);Me(qt,"Insulator",g,0,-1.91,0,2.17,5.87,1.62,.21),Me(qt,"Anode",M,0,-3.21,Dt*.9,.53,5.71,.25),Ne(qt,"Lens",Dt<0?Gt:M,0,0,-Dt*.91,.77,.66,.71,18).rotation.x=t/2}dt.push({fork:We,wheel:Se,lamp:Gt})}let at=o(fe,"Three-wire lead",22,4,-44);Ne(at,"Strain relief",A,0,0,-.6,3.41,9.53,2.91,28).rotation.x=t/2;for(let I=0;I<4;I++)Ve(at,"Cord rib",p,0,0,-1.5-I*1.5,3.16,.36,24).rotation.x=0;nt(at,"Lead",A,[[0,0,-3],[0,2,-9],[7,2,-14],[28,1,-14],[47,0,-9],[51,0,-4],[48,0,-1],[32,0,-3],[22,3,-11],[31,5,-20],[43,5,-21],[59,5,-20]],1.85,88,11),Ne(at,"Plug barrel",d,65,5,-20,4.1,14.6,5.62,36).rotation.z=-t/2,Ne(at,"Plug opening",g,72.4,5,-20,4.73,.43,4.73,36).rotation.z=-t/2;for(let I=-1;I<=1;I++)Ne(at,"Plug terminal",M,72.65,5,-20+I*2.12,.54,.57,.54,12).rotation.z=-t/2;let Je=I=>Math.min(1,Math.max(0,I)),ht=I=>(I=Je(I),I*I*(3-2*I));function Lt(I=0,H=.5,ue=0){I=Je(I),H=Je(H);let Se=ht(I/.55),me=ht((I-.39)/.61),je=ht((I-.16)/.84);X.position.set(-76*me,-19*Se,4*me),pt.position.set(12*me,7*me,38),se.position.set(-39*me,0,5*me),re.position.set(-15*me,9*je,4*me),Y.position.set(21*me,11*ht((I-.105)/.348),-5*me),v.position.set(0,17*je,2*me),V.position.set(52*me,36*Se,-2*me);let We=1-.999*ht(I/.26);at.scale.setScalar(We),fe.position.copy(se.position);let it=2*H-1,lt=.222*it*n(3.62*ue),Tt=-.354*it;ve.rotation.set(lt,0,Tt,"ZXY");for(let Dt=0;Dt<te.length;Dt++){let qt=(te[Dt][1]-5.76)*te[Dt][2],$t=-qt*Math.tan(Tt),sn=qt*Math.tan(lt)/s(Tt);for(let Zt=0;Zt<_e;Zt++){let Qt=Dt*_e+Zt;ye.setXYZ(Qt,xe[3*Qt]+$t,xe[3*Qt+1],xe[3*Qt+2]+sn)}}ye.needsUpdate=!0,j.computeVertexNormals();let Gt=[Tt,lt];dt.forEach(({fork:Dt,wheel:qt,lamp:$t},sn)=>{Dt.rotation.z=Gt[sn],qt.rotation.z=-Gt[sn]*4.5,$t.emissiveIntensity=Math.cos(qt.rotation.z*Ze)>Math.cos(.606*t)?1.3:.08}),Ht.rotation.set(-.025*lt,0,.025*Tt),r.updateMatrixWorld(!0)}return Lt(0,.5,0),G(!1),{root:r,pose:Lt,finish:G,focus:[21,16.76,6]}}function Kc(){let i=Math.PI,e=2*i,t=k,n=new Mn;n.name="2020 DualSense";let s=[],r=[],o=[],a=new Map,f=(u,b,R=.44,P=.06,B=1,j=0)=>{let te=new Fi({name:u,color:b,roughness:R,metalness:P});return B<1&&(te.opacity=B,te.transparent=!0,te.depthWrite=!1,te.side=rn,te.forceSinglePass=!0),j&&(te.emissive.set(b),te.emissiveIntensity=j),te},c=f("Pearl white ABS",14869995,.41,.025),l=f("White resin edge",16645369,.29),h=f("Anodised charcoal",2368810,.45,.39),m=f("Grip elastomer",1447447,.75,.03),d=f("Graphite thermoplastic",2105638,.39,.13),x=f("Carbon contact",855314,.44),_=f("Slate solder mask",1645601,.66),g=f("Tinned leads",8882832,.36,.7),p=f("Brushed steel",9804187,.28,.78),A=f("Brass reduction gears",13801788,.34,.61),S=f("Copper tracks",11813941,.42,.36),T=f("Vermilion retaining rings",14891541,.37,.16,1,.02),D=f("Status light",16729362,.32,.09,1,.8),w=f("Clear injection moulding",13489374,.33,.1,.045),F=f("Cut polycarbonate edge",15133682,.23,.09,.48),O=f("Optical diffuser",11450308,.35,.21,.15),C=f("Frosted key cap",14934746,.34,.16,.61),M=f("Smoked actuator cover",7500405,.39,.16,.64),N=f("Microtextured thumb grip",2369068,.69,.01),Z=f("Knurled thumb rim",2040361,.53,.04),z=f("Midnight satin inlay",1513762,.43,.09),ie=f("Satin nickel accent",6778496,.33,.55),ce=f("Polar white ABS",15330546,.39,.035),ne=f("Opal key inserts",11778766,.32,.12),Ie=f("Recessed key marking",3356999,.42,.09),he=f("Blue light guide",1671423,.21,.15,1,1.1),De=f("Pearlescent capacitive surface",14541289,.42,.035),Le=f("Optical resin",15267839,.13,.08,.22),Te=f("Trigger satin graphite",2106156,.3,.14),Pe=new Uint8Array(9216*4),He=123069;for(let u=0;u<Pe.length;u+=4)He=Math.imul(1664525,He)+1013904223>>>0,Pe[u]=Pe[u+1]=Pe[u+2]=He>>>24,Pe[u+3]=255;function Ge(u,b,R){let P=new Yn(Pe,96,96,ln);P.wrapS=P.wrapT=ui,P.repeat.set(...R),P.magFilter=jt,P.minFilter=Pn,P.generateMipmaps=!0,P.needsUpdate=!0,u.bumpMap=P,u.bumpScale=b}Ge(N,.064,[5,1.75]),Ge(ce,.017,[1,1]),Ge(De,.021,[.09,.09]),Ge(z,.024,[1,1]);function rt(u,b,R,P,B=56){return ae(u,b,W("turn "+[B,...R.flat()],()=>new Di(R.map(([j,te])=>new Oe(j,te)),B)),P)}function q(u,b,R=0,P=0,B=0){let j=new Mn;return j.name=b,j.position.set(R,P,B),u.add(j),j}function de(u,b,R,P){let B=q(n,u);return s.push([B,b,R,P]),B}function W(u,b){return a.has(u)||a.set(u,b()),a.get(u)}function ae(u,b,R,P,B=0,j=0,te=0){let _e=new tn(R,P);return _e.name=b,_e.position.set(B,j,te),_e.castShadow=!P.transparent,_e.receiveShadow=!P.transparent,P.transparent&&(_e.renderOrder=P===w?4:P===F?3:P===C?2:1),u.add(_e),_e}function U(u,b,R,P,B,j,te,_e,le,Re=0){return ae(u,b,W("box "+[j,te,_e,Re],()=>Re?new cr(j,te,_e,1,Re):new un(j,te,_e)),le,R,P,B)}function X(u,b,R,P,B,j,te,_e,le=32,Re=j){return ae(u,b,W("can "+[j,te,le,Re],()=>new Pi(Re,j,te,le)),_e,R,P,B)}function se(u,b,R,P,B,j,te,_e,le=40,Re=6){return ae(u,b,W("ring "+[j,te,le,Re],()=>new di(j,te,Re,le).rotateX(-i/2)),_e,R,P,B)}function re(u,b,R,P,B,j=!0,te=!1,_e=0){let le=R.map(xe=>new t(...xe)),Re=new Wn(le,te,j?"centripetal":"catmullrom",0);return ae(u,b,new pi(Re,_e||(le.length-(te?0:1))*(j?4:1),P,5,te),B)}function Y(u){return new Ot(u.map(([b,R])=>new Oe(b,R)))}function v(u,b,R,P){let B=new Sn;B.absarc(b,R,P,0,e,!0),u.holes.push(B)}function V(u,b,R,P,B,j,te,_e,le=0,Re=12){let xe=new ii(R,{depth:_e,curveSegments:Re,bevelEnabled:!!le,bevelSegments:2,bevelSize:le,bevelThickness:le});return xe.rotateX(i/2).translate(0,_e/2,0),ae(u,b,xe,P,B,j,te)}function fe(u,b,R,P,B=1){X(u,"Captive screw",b,R,P,B,.45,g,12),U(u,"Cross recess",b,R+.234,P,1.4*B,.04,.23*B,x),U(u,"Recess stem",b,R+.235,P,.23*B,.042,1.3*B,x)}function $(u,b,R=0,P=0){let B=new Ot;return B.moveTo(R-24*b,P-15*b),B.bezierCurveTo(R-26*b,P-15*b,R-26*b,P-13*b,R-26*b,P-11*b),B.lineTo(R-21*b,P+10*b),B.bezierCurveTo(R-20*b,P+14*b,R-18*b,P+15*b,R-14*b,P+15*b),B.lineTo(R+14*b,P+15*b),B.bezierCurveTo(R+18*b,P+15*b,R+20*b,P+14*b,R+21*b,P+10*b),B.lineTo(R+26*b,P-11*b),B.bezierCurveTo(R+26*b,P-13*b,R+26*b,P-15*b,R+24*b,P-15*b),B.lineTo(R-24*b,P-15*b),B}let Q=de("01 \xB7 White rear housing",-79,-24,35),Ee=de("02 \xB7 Dual wing circuits",-79,-24,35),ge=de("03 \xB7 Haptic actuators",-57,-11,29),Ce=de("04 \xB7 Logic board and grille",-34,-8,27),E=de("05 \xB7 Stick gimbals",41,29,14),y=de("06 \xB7 Adaptive feedback units",-8,26,11),K=de("07 \xB7 Trigger paddles",19,38,11),G=de("08 \xB7 Elastomer keys and lenses",86,49,-31),oe=de("09 \xB7 Polycarbonate face and pad",91,49,-20),ee=new Ot;ee.moveTo(0,-49.2),ee.bezierCurveTo(12,-49.2,26,-50,38,-50),ee.bezierCurveTo(53,-50,60,-41,65.8,-24),ee.bezierCurveTo(73,-4,79.7,17,79.8,35),ee.bezierCurveTo(80,51,74,59,65,59),ee.bezierCurveTo(55,59,51,53,47,42),ee.bezierCurveTo(42,28,40,23,29,21.8),ee.bezierCurveTo(21,21,9,21,0,21);let qe=ee.getPoints(10),Me=qe.concat(qe.slice(1,-1).reverse().map(u=>new Oe(-u.x,u.y))),Ne=Me.length,Ve=Me.map((u,b)=>{let R=Me[(b+1)%Ne].clone().sub(Me[(b+Ne-1)%Ne]).normalize();return new Oe(-R.y,R.x)}),be=u=>Me.map((b,R)=>[b.x+Ve[R].x*u,b.y+Ve[R].y*u]),Be=(u,b)=>-8*Math.pow(Math.max(0,b-5)/54,1.55);function nt(u,b,R){let P=[],B=[];b.forEach(([te,_e],le)=>be(te).forEach(([Re,xe],ye)=>{if(P.push(Re,_e+Be(Re,xe),xe),le){let ve=(le-1)*Ne+ye,ke=(le-1)*Ne+(ye+1)%Ne;B.push(ve,ve+Ne,ke,ke,ve+Ne,ke+Ne)}}));let j=new Ut;return j.setAttribute("position",new _t(P,3)),j.setIndex(B),j.computeVertexNormals(),ae(Q,u,j,R)}function tt(u,b,R,P,B,j){let te=V(u,b,Y(be(R)),P,0,B,0,j),_e=te.geometry.getAttribute("position");for(let le=0;le<_e.count;le++)_e.setY(le,_e.getY(le)+Be(_e.getX(le),_e.getZ(le)));return te.geometry.computeVertexNormals(),te}nt("Swept rear cup",[[9,-16],[5.6,-15.45],[3.6,-14.1],[2,-11.7],[.8,-8.4],[.12,-4],[0,1],[.32,5],[.95,7.5],[1.6,8.7],[2.4,9],[3,8.8],[3.5,8],[3.6,5],[3.6,0],[4,-5],[5.5,-10],[7,-12],[9,-12.3]],c);let ze=tt(Q,"Lower shell web",8.85,c,-14.16,3.68);ze.updateMatrixWorld(!0),nt("Half-shell joint",[[.055,-1],[-.05,-.85],[-.07,-.45],[.04,-.35]],h),nt("Top sealing land",[[2.3,8.98],[2.5,9.12],[3.15,8.95],[3.6,8]],l);let Qe=be(4.1);re(Q,"Inside lip",Qe.map(([u,b])=>[u,7.5+Be(u,b),b]),.36,h,!1,!0);for(let u=0;u<Ne;u+=4){let[b,R]=Qe[u];if(Math.abs(b)<30)continue;let P=U(Q,"Moulded strengthening web",b,-3.8+Be(b,R),R,2.6,14,.64,c);P.rotation.y=-Math.atan2(Ve[u].y,Ve[u].x)}for(let u of[-1,1]){for(let[b,R]of[[29,-45],[61,-23],[69,7],[48,30],[71,49],[29,17]]){let P=Be(b,R);X(Q,"Tapped spacer",u*b,P-2,R,1.46,20,l,18),fe(Q,u*b,P+8,R,.94)}for(let[b,R]of[[29,-37],[53,-19],[57,12],[61,39]]){let B=new is(new t(u*b,-40,R),new t(0,1,0)).intersectObject(ze,!1)[0];if(!B)continue;let j=q(Q,"Rear fastener",u*b,B.point.y,R);j.quaternion.setFromUnitVectors(new t(0,1,0),B.face.normal),X(j,"Rear screw socket",0,0,0,1.79,.26,h,18),X(j,"Rear recessed fastener",0,.13,0,1.12,.17,g,12),U(j,"Drive slot",0,.224,0,1.6,.042,.33,x)}}U(Q,"Rear compliance plate",0,-16.08,-8,41,.3,19,O);for(let u=0;u<8;u++)U(Q,"Rear etch",0,-16.29,-13+1.28*u,14+10*Math.abs(Math.cos(2*u)),.08,.31,g);U(Q,"USB surround",0,0,-49.2,14,6.8,2,h,1),U(Q,"USB opening",0,0,-50.15,11,4.7,1.2,x,.6),U(Q,"Type C tongue",0,0,-50.81,7.6,.8,.91,g),U(Q,"Bottom microphone switch",0,7.7,19.4,10,3.6,4.35,h,1.5),U(Q,"Mute key",0,9.5,19.15,9.5,1.6,4.2,g,.7),X(Q,"Headset ring",0,-3,21,3.05,2,g).rotation.x=i/2,X(Q,"TRRS socket",0,-3,22,1.87,1,x).rotation.x=i/2;let L=[[27,-44],[43,-44],[52,-40],[59,-28],[64,-12],[68,-2],[73,19],[74,33],[73,45],[69,51],[64,53],[57,49],[53,41],[47,27],[39,16],[26,12],[23,-5],[24,-20]];for(let u of[-1,1]){let b=u<0?"Left ":"Right ",R=q(Ee,b+"controller PCB"),P=Y(L.map(([xe,ye])=>[u*xe,ye]));for(let[xe,ye]of[[61,1],[53,18],[56,-25],[46,-38],[65,49]])v(P,u*xe,ye,1.15);let B=V(R,"PCB wing",P,_,0,-9.9,0,1.24),j=B.geometry.attributes.position;for(let xe=0;xe<j.count;xe++)j.setY(xe,j.getY(xe)+Be(j.getX(xe),j.getZ(xe)));B.geometry.computeVertexNormals();let te=q(R,"Shoulder and front daughterboard",u*47,-1,-18);X(te,"Contact datum",0,-1,0,17.8,2.1,x,48),X(te,"Peripheral disk",0,1,0,16.6,2.2,h,48),se(te,"Key membrane lip",0,2.45,0,15.9,.61,g,48),X(te,"Membrane",0,3,0,15.35,1.2,M,48);for(let xe=0;xe<4;xe++){let ye=xe*i/2,ve=10*Math.sin(ye),ke=-10*Math.cos(ye);X(te,"Switch pocket",ve,3.74,ke,u<0?4.2:5.68,.6,x,20),se(te,"Switch collar",ve,4.48,ke,u<0?3.84:5.52,.34,g,24),X(te,"Switch dome",ve,4.2,ke,2.31,.82,h,18),X(te,"Conductive carbon pill",ve,4.8,ke,1.6,.4,u<0?A:x,16),X(te,"Switch closure",ve,5.13,ke,.83,.28,u<0?p:g,12)}let _e=[[[34,-42],[34,-34],[46,-34],[51,-29],[51,-23]],[[37,-11],[46,-11],[46,2],[54,2],[54,11],[49,11],[49,17],[56,17]],[[58,-24],[62,-24],[62,-10],[64,-10],[64,0],[67,0],[67,15],[70,15],[70,38],[68,38],[68,48],[63,48]],[[56,-12],[56,-3],[60,-3],[60,15],[57,15],[57,22]],[[33,-8],[33,-15],[29,-15],[29,-26]]];for(let xe=0;xe<_e.length;xe++){let ye=_e[xe],ve=(ke,ct)=>Math.max(-4.4,1.1+Be(ke,ct));for(let ke=0;ke<ye.length-1;ke++){let[ct,dt]=ye[ke],[mt,Ze]=ye[ke+1],at=ve(ct,dt),Je=ve(mt,Ze),ht=U(R,"Laminated copper track",u*(ct+mt)/2,(at+Je)/2,(dt+Ze)/2,dt===Ze?Math.abs(mt-ct)+.95:.98,.42,ct===mt?Math.hypot(Ze-dt,Je-at)+.95:.98,S);dt!==Ze&&(ht.rotation.x=-Math.atan((Je-at)/(Ze-dt)))}for(let[ke,ct]of[ye[0],ye[ye.length-1]])X(R,"Track via",u*ke,ve(ke,ct),ct,.79,.6,A,12)}for(let xe=0;xe<13;xe++){let ye=52+4.7*(xe%3),ve=-1+3.4*Math.floor(xe/3);U(R,"SMD capacitor",u*ye,-3.5,ve,3.1,1.3,1.48,d);for(let ke of[-1,1])U(R,"SMD solder",u*ye+ke*1.4,-3.4,ve,.52,1.34,1.5,g)}U(R,"Haptics driver tray",u*57,-4,6.8,15,7.5,17.2,h,.68),U(R,"Haptics IC",u*57,.4,6.8,7.1,2.4,7.6,x,.61);for(let xe of[-1,1]){for(let ye=0;ye<6;ye++)U(R,"Haptics driver pin",u*57+xe*4,.82,3.85+ye*1.08,1.47,.51,.39,g);U(R,"Stiffening rail",u*57+xe*7.62,1,7.6,.78,2.1,16,g),fe(R,u*57+xe*7.62,2.1,12.87,.81)}U(R,"Motor bridge",u*58,1.5,15.3,17.5,1.8,1.45,p,.39),U(R,"Driver inspection window",u*57,2.35,7,15,.6,15,O),U(R,"Pulse diode",u*60,2.86,2.45,1.48,.53,1.19,D);for(let[xe,ye]of[[36,-41],[64,-8],[69,13],[42,16],[63,49],[48,17]]){let ve=3+Be(xe,ye);X(R,"PCB standoff",u*xe,ve-6,ye,1.27,11.6,h,12),fe(R,u*xe,ve,ye,.81)}for(let[xe,ye,ve,ke]of[[30,-41,33,-28],[48,16,51,29],[66,-10,68,4]])re(R,"Wire sleeve",[[u*xe,3,ye],[u*ve,3+Be(ve,ke),ke]],.84,g,!1),re(R,"Return path",[[u*(xe-.72),2.71,ye],[u*(ve-.72),2.71+Be(ve,ke),ke]],.39,x,!1);let le=q(ge,b+"linear resonant actuator",u*61.7,-4.5,31.2);le.rotation.order="YXZ",le.rotation.y=u*.196,le.rotation.x=.213;let Re=(xe,ye,ve,ke,ct)=>{let dt=X(le,ct,0,0,xe,ye,ve,ke,32);return dt.rotation.x=i/2,dt};Re(0,8.51,16.16,p,"Steel actuator sleeve");for(let xe of[-1,1]){Re(xe*7.8,8.78,.77,g,"Swaged end seam"),Re(xe*8.98,8.95,1.71,h,"Elastomer cradle"),Re(xe*9.82,7.5,.97,p,"End plate"),Re(xe*10.38,5.2,.73,h,"Moving magnet assembly"),Re(xe*11.1,1.27,1.8,g,"Guide pin");for(let ye of[-1,1])U(le,"Retaining lug",ye*8.38,1,xe*8.69,2.77,3.24,1.71,h,.43),fe(le,ye*8.38,2.66,xe*8.69,.68)}U(le,"Coil connector",0,0,13.5,10,4.9,3.72,d,.6),X(le,"Haptic feedback LED",0,2.84,13.6,.82,.79,D,12),re(R,"Actuator winding",[[u*57,1,14],[u*52.7,.43,20],[u*54,-2,35],[u*60,-4,45]],.46,S),re(R,"Actuator ground",[[u*60,1,14],[u*62,1,18],[u*70,-2,29],[u*70,-4,45]],.55,x),U(Q,"L1 / R1 shoulder bumper",u*46,6,-47.65,18,4.86,4.3,d,1.18),U(Q,"Shoulder bearing",u*46,3,-46.4,15,2.1,2.7,p,.6)}let Ye=$(0,1.003,0,-31.7);V(Ee,"Touch digitizer backing",Ye,d,0,4.8,0,2.7,.38),re(Ee,"Copper touch electrode",$(0,1.011,0,-31.7).getPoints(6).slice(0,-1).map(u=>[u.x,6.26,u.y]),.55,T,!1,!0),U(Ee,"FFC plug",0,-3,-14,15,1.2,5,h,.36);for(let u=0;u<13;u++)U(Ee,"Flexible contact",u-6,-2.23,-13.6,.41,.36,3.61,A);for(let u of[-1,1]){for(let[b,R]of[[3,-6],[9,11],[19,13],[16,-1],[13,-10]])X(Ee,"Central board support",u*b,-9.6,R,1.08,5.4,c,12),fe(Ee,u*b,-6.87,R,.72);re(Ee,"Antenna return",[[4*u,-10,17.6],[11*u,-10.5,18.1],[21*u,-11,17.6],[28*u,-9,13.6]],.39,g)}U(Ce,"Audio and microphone controller",0,-3.75,2,17,6.2,31,d,.83),U(Ce,"Microcontroller",0,.1,6,11,1.71,10,x,.31);for(let u=0;u<8;u++)for(let b of[-1,1])U(Ce,"Castellated pin",b*5.94,.35,2+u*1.17,1.62,.48,.46,g);for(let u=0;u<4;u++)U(Ce,"Power bus",0,1.01,12+u,7,.25,.28,S);for(let u of[-1,1])X(Ce,"Status diode",u*3.8,2.8,-1.51,1.05,.88,D,16);U(Ce,"Speaker surround",0,4.85,-9,19,4.4,9.73,x,.96);let Xe=Y([[-8.7,-4],[-8.7,4],[8.7,4],[8.7,-4]]);for(let u=0;u<2;u++)for(let b=0;b<5-u;b++)v(Xe,(b-2+u*.5)*2.91,(u-.5)*3.2,.87);V(Ce,"Perforated speaker grille",Xe,g,0,7.54,-9,.89,.065,7);for(let u of[-1,1]){let b=q(E,u<0?"Left analogue module":"Right analogue module",u*24.7,0,3.43);U(b,"Gimbal carrier",0,-6.7,0,24,5.44,24,h,1.4),U(b,"Module flex",0,-3.42,0,27,.89,24,S,.57);for(let P=0;P<4;P++){let B=q(b,"Encoder bearing");B.rotation.y=P*i/2,U(B,"Bushing",0,1,13,6.55,6.75,2.15,g,.71),U(B,"Potentiometer",0,.24,13.7,4.8,4.5,2.42,h,.39),fe(B,10.63,-2.7,10.63,.9)}X(b,"Gimbal ring",0,1,0,14.12,4.83,d,48),X(b,"Gimbal shield",0,4.31,0,15.61,1.22,O,48),se(b,"O-ring",0,5.35,0,15.49,.48,F),se(b,"Outer retaining ring",0,6.4,0,13.68,.88,T,48),X(b,"Thumbstick gaiter",0,7.23,0,12.85,4.55,x,48,9.97),X(b,"Pivot spindle",0,11.58,0,6.6,6.36,d),rt(b,"Thumb pad collar",[[0,12.25],[6.8,12.25],[8.3,12.76],[9.83,13.25],[10.14,13.84],[10.05,14.22],[8.82,15.15],[0,15.15]],d),rt(b,"Concave grip",[[0,13.91],[9.64,13.91],[10.41,14.27],[10.86,14.86],[10.93,16.22],[10.74,17.22],[10.22,17.96],[9.38,18.22],[8.6,18.21],[8.1,17.98],[7.65,17.47],[7.36,17.04],[6.85,16.8],[6,16.68],[4.5,16.49],[3,16.35],[1.5,16.29],[0,16.28]],N,64),se(b,"Recessed seat",0,13.65,0,9.96,.126,m,56),se(b,"Inner rubber roll",0,17.2,0,7.4,.139,Z,64);let R=W("grip band",()=>{let P=[],B=[],te=[[10.82,14.87],[10.96,15.2],[10.974,15.68],[10.965,16.1],[10.92,16.61],[10.79,17.12],[10.51,17.59],[10.24,17.94],[9.96,18.1],[9.55,18.22],[9.1,18.25],[8.68,18.24],[8.4,18.15]];for(let le=0;le<te.length;le++){let[Re,xe]=te[le],ye=1.57*Math.min(1,Math.max(0,(le-3)/6));for(let ve=0;ve<144;ve++){let ke=ve*e/144,ct=le!==0&&le!==te.length-1&&(ve+le)%2===1?.158:.012,dt=Re+Math.cos(ye)*ct;if(P.push(Math.sin(ke)*dt,xe+Math.sin(ye)*ct,Math.cos(ke)*dt),le>0){let mt=(le-1)*144+ve,Ze=(le-1)*144+(ve+1)%144;(ve+le)%2?B.push(mt,Ze,mt+144,Ze,Ze+144,mt+144):B.push(mt,Ze,Ze+144,mt,Ze+144,mt+144)}}}let _e=new Ut;return _e.setAttribute("position",new _t(P,3)),_e.setIndex(B),_e.computeVertexNormals(),_e.toNonIndexed().deleteAttribute("normal")});R.attributes.normal||R.computeVertexNormals(),ae(b,"Moulded diamond knurl",R,Z);for(let P of[-1,1]){let B=Array.from({length:21},(j,te)=>[16.7*Math.cos(te*i/20),4+P*.5,16.7*Math.sin(te*i/20)]);re(b,"Semicircular brace",B,.39,P===1?F:g,!1),U(b,"Pivot fork",16.8*P,4.1,0,1.8,2.59,3.1,g,.4)}}function Ue(u,b,R,P,B,j,te,_e){let le=.2*j,Re=[];for(let ve=0;ve<j;ve++)for(let[ke,ct]of[[-.5,-.36],[-.315,-.36],[-.135,.31],[.135,.31],[.315,-.36]]){let dt=(ve+ke)*e/j;Re.push([Math.cos(dt)*(le+ct),Math.sin(dt)*(le+ct)])}let xe=q(u,b,R,P,B),ye=Y(Re);if(v(ye,0,0,.74),_e)for(let ve=0;ve<6;ve++)v(ye,Math.sin(ve*i/3)*le*.57,Math.cos(ve*i/3)*le*.57,.49);return V(xe,j+"T spur gear",ye,A,0,0,0,1.53,0,5),X(xe,"Spindle",0,0,0,.67,3.91,p,16),se(xe,"Axle boss",0,.9,0,.84,.21,A,18),xe.rotation.y=te,xe}for(let u of[-1,1]){let b=u<0?"L2":"R2",R=q(y,b+" servo assembly",u*40.8,0,-38.12);U(R,"Bearing web",-u*5.6,1,0,17,1.3,7.34,h,.67),U(R,"Feed-through connector",-u*9.9,-1.5,5.1,6.7,4,2.7,g,.39);let P=q(R,b+" DC motor"),B=new t(0,1,0);o.push(I=>{let H=new t(u*(.16+.54*I),.32,-.95).normalize();P.quaternion.setFromUnitVectors(B,H),P.position.set(-u*11+9*u*I,.56+I,4.8*I).addScaledVector(H,-5.02)}),X(P,"Motor housing",0,-2,0,3.29,9.2,p,24);for(let I of[-1,1])X(P,"End bearing",0,-2+4.54*I,0,3.56,1.02,h,24);for(let I of[-1,1])se(P,"Crimped cover",0,-2+3.65*I,0,3.25,.17,p,24);for(let I=0;I<8;I++){let H=I*i/4;U(P,"Motor vent",3.26*Math.sin(H),-4.14,3.26*Math.cos(H),.61,1.72,.24,h).rotation.y=H}X(R,"Bevel spindle",-u*11,1.23,0,.74,2.71,g,16),X(R,"Mitre drive",-u*11,.4,0,1.46,1.42,A,16,.64),X(P,"Rotor shaft",0,3.12,0,.64,3.8,A,12);let j=Ue(R,b+" gear train",0,3.36,0,18,0,!0),te=Ue(R,b+" idler",-u*6.4,3.36,0,14,i/14,!1),_e=Ue(R,b+" pinion",-u*11,3.36,0,9,u<0?i/9:0,!1);U(R,"Resistance lever",0,2.51,-4.63,3.15,1.16,4.42,g,.36);let le=q(R,"Eccentric cam",0,5.1,0);U(le,"Cam follower",0,.04,-2.54,1.62,1.3,5.32,A,.29),X(le,"Follower bearing",0,.43,-4.61,1.01,1.54,g,18),re(R,"Trigger signal line",[[-u*10,-5,1],[-u*13,-3,4],[-u*10,-1,9],[-u*7,-1,8]],.47,S);let Re=q(K,b+" adaptive trigger",u*43.9,6.26,-45.37);o.push(I=>{Re.position.x=u*(43.9+5*I)});let xe=X(Re,"Trigger pivot",0,0,0,1.58,22.85,g,18);xe.rotation.z=i/2;for(let I of[-1,1]){let H=X(Re,"Trigger trunnion",I*9.33,0,0,2.96,2.8,h,24);H.rotation.z=i/2}let ye=new Ot;ye.moveTo(2.85,1.55),ye.bezierCurveTo(1.35,6.7,-3.8,8.1,-10.3,7.66),ye.bezierCurveTo(-14,7.41,-16,6.9,-16.84,4.5),ye.bezierCurveTo(-18.8,.35,-17.8,-4.81,-15.51,-8.23),ye.bezierCurveTo(-14.86,-8.91,-13.4,-8.62,-13.51,-7.44),ye.bezierCurveTo(-14.22,-2.45,-14.4,2.21,-10,3.3),ye.bezierCurveTo(-6,4.2,-3.5,2.8,-2.12,-.62),ye.lineTo(2.85,1.55);let ve=new ii(ye,{depth:19.6,bevelEnabled:!0,bevelSegments:5,bevelThickness:1.16,bevelSize:.58,curveSegments:15});ve.translate(0,0,-9.8).rotateY(-i/2);let ke=ve.attributes.position;for(let I=0;I<ke.count;I++){let H=ke.getX(I),ue=ke.getY(I),Se=ke.getZ(I),me=H/11;ke.setXYZ(I,H*(1-.065*Math.max(0,Math.min(1,(-Se-5)/11))),ue-.82*me*me,Se+1.28*me*me)}ve.deleteAttribute("uv"),ve.deleteAttribute("normal");let ct=Qh(ve,1e-4);ct.computeVertexNormals();let dt=ae(Re,"Crowned adaptive paddle",ct,Te),mt=new is,Ze=(I,H,ue=!1)=>{mt.set(ue?new t(I,H,-32):new t(I,28,H),ue?new t(0,0,1):new t(0,-1,0));let Se=mt.intersectObject(dt,!1)[0];return Se?Se.point.toArray():ue?[I,H,-17]:[I,8.15,H]};for(let I=0;I<5;I++){let H=-4.51+1.47*I,ue=Array.from({length:15},(Se,me)=>Ze((me-7)*1.07,H,!0));re(Re,"Finger contact rib",ue,.146,d,!1)}let at=q(Re,b+" legend"),Je=I=>re(at,"Raised white inlay",I.map(([H,ue])=>Ze(H*1.16,ue*1.1-7.59)),.221,l,!1);u<0?Je([[-3,-1.54],[-3,1.44],[-.5,1.44]]):(Je([[-3,1.51],[-3,-1.5],[-1.23,-1.5],[-.71,-.93],[-.71,-.32],[-1.23,.21],[-3,.21]]),Je([[-1.97,.21],[-.61,1.53]])),Je([[.23,-.78],[.63,-1.44],[2.33,-1.44],[2.88,-.83],[2.88,-.11],[.33,1.44],[3.04,1.44]]);let ht=U(Re,"Spring seat",-u*3.5,-1,-3.1,3.26,3.75,4.8,h,.47),Lt=Array.from({length:65},(I,H)=>[-5.6+H*.16,2.11*Math.sin(H*i/4),2.11*Math.cos(H*i/4)]);re(Re,"Torsion return spring",Lt,.25,p,!1),r.push(I=>{let H=u*1.46*I;Re.rotation.x=-.24*I,j.rotation.y=H,te.rotation.y=i/14-H*18/14,_e.rotation.y=(u<0?i/9:0)+2*H,le.rotation.y=H*.24})}let we=q(oe,"Transparent inspection moulding"),pe=q(oe,"Ceramic finish moulding"),Ke=[pe],st=[we,Q.getObjectByName("Mute key"),Q.getObjectByName("Bottom microphone switch")];function vt(u=!1){for(let b of Ke)b.visible=!!u;for(let b of st)b.visible=!u;ut.scale.setScalar(u?.682:1),ut.position.set(0,u?12.21:12.52,u?3.1:-30.4);for(let b of ut.children)b.material=u?ie:h}let bt=be(1.04),Ft=new Float32Array(27648).fill(100);for(let u=0;u<Ne;u++){let[b,R]=bt[u],[P,B]=bt[(u+1)%Ne],j=P-b,te=B-R,_e=1/(j*j+te*te||1),le=Math.ceil(Math.max(b,P)+10),Re=Math.ceil(Math.max(R,B)+10);for(let xe=Math.floor(Math.min(R,B)-10);xe<=Re;xe++)for(let ye=Math.floor(Math.min(b,P)-10);ye<=le;ye++){let ve=Math.min(1,Math.max(0,((ye-b)*j+(xe-R)*te)*_e)),ke=(xe+71)*192+ye+94;Ft[ke]=Math.min(Ft[ke],(ye-b-ve*j)**2+(xe-R-ve*te)**2)}}function Bt(u,b){let R=Math.floor(u),P=Math.floor(b),B=u-R,j=b-P,te=(P+71)*192+R+94,_e=(1-j)*((1-B)*Ft[te]+B*Ft[te+1])+j*((1-B)*Ft[te+192]+B*Ft[te+193]),le=Math.min(1,Math.sqrt(_e)/8.7);return 8.78+Be(u,b)+2.63*le*(2-le)}function Tn(u,b,R,P,B){let j=R.extractPoints(14),te=Hn.triangulateShape(j.shape,j.holes),_e=[j.shape,...j.holes],le=_e.flat(),Re=[],xe=[],ye=[],ve=[],ke=new Map,ct=(at,Je=!0)=>{let{x:ht,y:Lt}=at,I=Math.round((ht+100)*400)*1e5+Math.round((Lt+90)*400)+(Je?0:1e11);if(ke.has(I))return ke.get(I);let H=Re.length/3;if(Re.push(ht,Bt(ht,Lt)+B-(Je?0:1.35),Lt),Je){let Se=new t(Bt(ht-.17,Lt)-Bt(ht+.17,Lt),.34,Bt(ht,Lt-.17)-Bt(ht,Lt+.17)).normalize();ye.push(Se.x,Se.y,Se.z)}else ye.push(0,-1,0);return ve.push(ht*.082,Lt*.082),ke.set(I,H),H},dt=(at,Je,ht,Lt=0)=>{let I=at.distanceToSquared(Je),H=Je.distanceToSquared(ht),ue=ht.distanceToSquared(at);if(Math.max(I,H,ue)>23&&Lt<16){H>=ue&&H>=I?[at,Je,ht]=[Je,ht,at]:ue>=I&&([at,Je,ht]=[ht,at,Je]);let Se=at.clone().lerp(Je,.5);dt(at,Se,ht,Lt+1),dt(Se,Je,ht,Lt+1);return}xe.push(ct(ht),ct(Je),ct(at),ct(at,!1),ct(Je,!1),ct(ht,!1))};for(let[at,Je,ht]of te)dt(le[at],le[Je],le[ht]);function mt(at,Je){if(at.distanceToSquared(Je)>23){let I=at.clone().lerp(Je,.5);mt(at,I),mt(I,Je);return}let ht=Re.length/3,Lt=new t(Je.y-at.y,0,at.x-Je.x).normalize();for(let I of[at,Je]){let H=Bt(I.x,I.y)+B;Re.push(I.x,H,I.y,I.x,H-1.35,I.y),ye.push(Lt.x,0,Lt.z,Lt.x,0,Lt.z),ve.push(I.x*.09,I.y*.09,I.x*.09,I.y*.09+.1)}xe.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3)}for(let[at,Je]of _e.entries()){Hn.isClockWise(Je)!==at>0&&Je.reverse();for(let ht=0;ht<Je.length;ht++)mt(Je[ht],Je[(ht+1)%Je.length])}let Ze=new Ut;return Ze.setAttribute("position",new _t(Re,3)),Ze.setAttribute("normal",new _t(ye,3)),Ze.setAttribute("uv",new _t(ve,2)),Ze.setIndex(xe),ae(u,b,Ze,P)}let dn=Y(bt),It=new Ot;It.moveTo(0,-47.86),It.bezierCurveTo(11,-48,21,-48.4,26.92,-47.94),It.bezierCurveTo(27.46,-43,23.46,-27.18,25.21,-21.38),It.bezierCurveTo(26.26,-16.08,31.91,-13.51,36.81,-8.05),It.bezierCurveTo(41.79,-2.37,42.82,3.82,44.08,10.81),It.bezierCurveTo(46.41,23.76,50.93,36.41,59.6,54.91),It.bezierCurveTo(51.08,50.95,50.01,41.91,45.6,33.14),It.bezierCurveTo(42.31,26.13,38.26,20.9,30.74,20.1),It.bezierCurveTo(22.13,19.2,8.19,19.36,0,19.36);let Xt=It.getPoints(10),wn=Y(Xt.concat(Xt.slice(1,-1).reverse().map(u=>new Oe(-u.x,u.y))).map(u=>[u.x,u.y]));for(let u of[-1,1])v(dn,u*24.7,3.43,12.88),v(wn,u*24.7,3.43,12.11);for(let u=0;u<4;u++){v(dn,47+10*Math.sin(u*i/2),-18-10*Math.cos(u*i/2),5.97);let b=new Sn,R=u*i/2;[[-4.69,-12.46],[-3.88,-13.92],[3.88,-13.92],[4.69,-12.46],[4.69,-4.99],[0,-.89],[-4.69,-4.99]].forEach(([B,j],te)=>b[te?"lineTo":"moveTo"](-47+B*Math.cos(R)+j*Math.sin(R),-18-B*Math.sin(R)+j*Math.cos(R))),b.closePath(),dn.holes.push(b)}Tn(pe,"Twin sculpted grip panels",dn,ce,0),Tn(pe,"Satin centre housing",wn,z,.49);for(let u of[-1,1]){let b=Xt.slice(9,71).map(B=>[u*B.x,Bt(u*B.x,B.y)+.402,B.y]);re(pe,"Wing seam",b,.216,x,!1);let R=q(pe,"Thumbstick seat",u*24.7,0,3.43);rt(R,"Gimbal bellows",[[6.22,8.8],[11.77,8.8],[12.61,9.62],[12.88,10.63],[12.72,11.86],[12.4,12.08],[12.11,12.02],[11.91,11.77],[11.5,11.3],[10.3,10.7],[9.2,10.45],[7.64,10.91],[6.22,11.74],[6.22,8.8]],m),se(R,"Polished thumb bezel",0,12.02,0,12.46,.182,h,64);let P=q(pe,u<0?"Create key well":"Menu key well",u*28.71,0,-32.17);P.rotation.y=-u*.16,U(P,"Key seat",0,11.44,0,4.16,.63,7.43,h,.31),U(P,"Satin menu key",0,12.08,0,3.54,1.78,6.85,ne,.82);for(let B=-1;B<=1;B++)U(P,"Menu glyph",u<0?B*1.44:0,11.54,-6.15+(u>0?B:0),u<0?.4:3.35,.29,u<0?1.59:.31,Ie).rotation.y=u<0?B*.31:0}let nn=$(0,.994);V(pe,"Touch surface gasket",nn,x,0,11.79,-31.7,.72,.13);let fn=$(0,.985).getPoints(10).slice(0,-1).map(u=>[u.x,12.23,u.y-31.7]);re(pe,"Cobalt light guide",fn,.423,he,!1,!0),V(pe,"Ceramic touchpad",$(0,.951),De,0,12.39,-31.7,1.24,.48);let Fe=q(pe,"Speaker matrix",0,11.91,-9.41);for(let u=0;u<3;u++)for(let b=0;b<7-u;b++){let R=(b-3+u*.5)*2.39,P=2.03*(u-1);X(Fe,"Speaker perforation",R,.018,P,.684,.128,x,12,.574),se(Fe,"Port chamfer",R,.071,P,.628,.072,h,12,4)}U(pe,"Microphone surround",0,11.8,13.41,10.9,.89,3.56,x,.43),U(pe,"Microphone rocker",0,12.22,13.36,9.73,.87,2.84,ie,.43),U(pe,"Indicator slash",0,12.77,13.35,5.9,.14,.49,D,.06);for(let u=0;u<5;u++)U(pe,"Player indicator",u*2.05-4.1,12.02,-15.17,1.02,.22,.51,u===2?he:ie,.09);let J=Y(be(2.1));for(let u of[-1,1])if(v(J,u*24.7,3.43,15.57),u<0)v(J,-47,-18,14.87);else for(let b=0;b<4;b++)v(J,47+10*Math.sin(b*i/2),-18-10*Math.cos(b*i/2),6.22);J.holes.push($(0,1,0,-31.7));let Ae=V(we,"Clear upper moulding with control openings",J,w,0,9.45,0,1.19),ot=Ae.geometry.attributes.position;for(let u=0;u<ot.count;u++)ot.setY(u,ot.getY(u)+Be(ot.getX(u),ot.getZ(u)));Ae.geometry.computeVertexNormals(),re(we,"Polished clear perimeter",be(2.1).map(([u,b])=>[u,9.86+Be(u,b),b]),.48,F,!1,!0);for(let u of[-1,1]){se(we,"Analogue stick cut-out",u*24.7,10,3.43,15.54,.46,F,46),U(we,u<0?"Create":"Options",u*28.31,10.48,-31.63,3.25,2.39,6.27,h,1.1).rotation.y=-u*.13;for(let b=0;b<3;b++)U(we,"Menu tick",u*28.31,11.76,-32.7+b,1.64,.1,.24,c)}let pt=V(we,"White multi-touch surface",$(0,.975),l,0,10.58,-31.7,2.72,.45),ut=q(oe,"Graphite emblem",0,12.52,-30.4),yt=new Ot;yt.moveTo(-2.1,-6.6),yt.lineTo(-2.1,5.62),yt.lineTo(.84,6.54),yt.lineTo(.84,-3.86),yt.bezierCurveTo(3.05,-3.49,1.92,-1.47,2.24,.57),yt.bezierCurveTo(5.02,1.81,5.9,-.7,5.21,-3.07),yt.bezierCurveTo(4.77,-4.9,1.12,-5.95,-2.1,-6.6),V(ut,"P stem",yt,h,0,.14,0,.27,.05);let xt=new Ot;xt.moveTo(-2.61,-.91),xt.lineTo(-6.48,.47),xt.bezierCurveTo(-9.32,1.36,-8.43,3.26,-2.56,4.09),xt.lineTo(-2.56,2.78),xt.bezierCurveTo(-6.12,2.34,-5.92,2.06,-2.61,.91),xt.lineTo(-2.61,-.91),V(ut,"Left sweep",xt,h,0,.12,0,.29);let Vt=new Ot;Vt.moveTo(1.32,2.34),Vt.bezierCurveTo(3.58,1.43,5.76,.98,7.94,2.24),Vt.bezierCurveTo(10.06,3.54,8.31,4.09,1.32,6.48),Vt.lineTo(1.32,5.03),Vt.bezierCurveTo(7.91,2.97,6.82,2.04,1.32,3.82),Vt.lineTo(1.32,2.34),V(ut,"Right sweep",Vt,h,0,.1,0,.29);let Ht=q(G,"Directional cluster",-47,0,-18);o.push(u=>{Ht.position.x=-47-15*u,Ht.position.z=-18-1*u}),X(Ht,"Silicone membrane",0,6.7,0,14.61,2.19,O,44),Ke.push(X(Ht,"Directional socket liner",0,8.33,0,14.95,1.29,h,44)),st.push(se(Ht,"D-pad bezel",0,9.8,0,14.76,.46,F,48));for(let u=0;u<4;u++){let b=q(Ht,"Directional key");b.rotation.y=u*i/2;let R=[[-4.1,-12.34],[-3.46,-13.22],[3.46,-13.22],[4.1,-12.34],[4.1,-5.06],[0,-1.89],[-4.1,-5.06]],P=q(b,"Smoked direction cap"),B=q(b,"Opal direction cap");Ke.push(B),st.push(P),V(P,"Direction cap",Y(R),M,0,10.62,0,4.85,.33),re(P,"White cap trim",R.map(([ve,ke])=>[ve,13.37,ke]),.53,l,!1,!0);for(let ve of[-1,1])re(P,"Engraved chevron",[[ve*1.12,13.42,-8.41],[0,13.42,-9.64]],.16,g,!1);V(B,"Switch boot",Y(R),h,0,9.45,0,2.26,.48);let j=V(B,"Dished cap",Y(R),ne,0,11.95,0,2.91,.38),te=j.geometry.attributes.position;for(let ve=0;ve<te.count;ve++){let ke=te.getX(ve),ct=te.getZ(ve),dt=te.getY(ve);te.setY(ve,dt+(dt>0?1:.22)*(-.28+(ct+7.35)**2*.019+.009*ke*ke))}j.geometry.computeVertexNormals();let _e=j.geometry.attributes.normal;for(let ve=0;ve<te.count;ve++)if(_e.getY(ve)>.92){let ke=new t(-.018*te.getX(ve),1,-.038*(te.getZ(ve)+7.35)).normalize();_e.setXYZ(ve,ke.x,ke.y,ke.z)}V(B,"Inlaid direction arrow",Y([[-1.4,-9.68],[0,-11.94],[1.4,-9.68]]),Ie,0,14.11,0,.12,.036);let le=q(G,["Triangle button","Circle button","Cross button","Square button"][u],47+10*Math.sin(u*i/2),0,-18-10*Math.cos(u*i/2));X(le,"Carbon plunger",0,6.7,0,4.11,2.46,h,24);let Re=q(le,"Sectioned button"),xe=q(le,"Sealed button");Ke.push(xe),st.push(Re),X(Re,"Clear switch body",0,10.13,0,5.44,5.84,O,32),se(Re,"Polished lip",0,11.08,0,5.77,.56,p,32),X(Re,"Frosted switch cap",0,13.32,0,5.18,1.53,C,32,4.98),se(Re,"Key edging",0,14.03,0,4.8,.3,l,32),rt(xe,"Keycup gasket",[[0,7.05],[5.92,7.05],[6.19,8.3],[6.19,10.61],[5.98,11.36],[5.65,11.51],[5.34,11.32],[5.28,8.29],[0,8.29]],h,40),rt(xe,"Frosted switch body",[[0,8.21],[5.21,8.21],[5.39,10.6],[5.35,12.32],[5.18,13.23],[4.83,13.74],[4.34,14.04],[3,14.12],[0,14.13]],ne,48),rt(xe,"Outer meniscus",[[5.22,10.94],[5.55,11.39],[5.59,12.49],[5.41,13.45],[4.96,14.08],[4.32,14.37],[3.24,14.56],[0,14.68]],Le,48),se(xe,"Clear cap edge",0,13.73,0,4.96,.135,l,40),se(xe,"Cast seam",0,11.61,0,5.53,.12,ie,40);let ye=(ve,ke)=>{let ct=Y(ve);ct.holes.push(new Sn(ve.map(([dt,mt])=>new Oe(dt*ke,mt*ke)))),V(le,"Inlaid key marking",ct,Ie,0,14.25,0,.26,.046)};if(u===0&&ye([[0,-3.69],[3.42,2.49],[-3.42,2.49]],.61),u===1&&se(le,"Graphite circle",0,14.26,0,2.77,.414,Ie,32),u===2)for(let ve of[-1,1])U(le,"Graphite cross",0,14.23,0,.85,.46,7.18,Ie,.13).rotation.y=ve*i/4;u===3&&ye([[-2.78,-2.78],[2.78,-2.78],[2.78,2.78],[-2.78,2.78]],.73)}function Kt(u=0,b=0,R=0){for(let[P,B,j,te]of s)P.position.set(B*u,j*u,te*u);for(let P of r)P(b);for(let P of o)P(u)}return Kt(),vt(!1),{root:n,pose:Kt,finish:vt,focus:[32.8,29.36,-27.12]}}var tu=[Vc,Yc,Wc,Kc];var qc=[1977,1985,1996,2020],Cn=[0,5.84,12.34,18.88],ho=[2.14,9.17,15.59,22.39];var bg=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Gn=(i,e,t)=>{let n=bg((i-e)/(t-e));return n*n*(3-2*n)},lr=(i,e,t)=>i+(e-i)*t;function Mg(i,e){let t=e-Cn[i];if(i===0||i===1){let n=i===0?[-1,0,1,1,-1,1,0,0,0,-1,0,1,1,0,-1]:[0,0,0,-1,0,1,0,1,0,1,0,-1,0,0,0,0],s=t*2.85,r=Math.floor(s);return lr(n[r-1]||0,n[r]||0,Gn(s-r,0,.1))}return i===2?Math.sin(t*5.65)*.84*Gn(t,.98,1.32)*(1-Gn(t,5.92,6.38)):.81*(.5-.5*Math.cos(t*5.54))*Gn(t,.9,1.23)*(1-Gn(t,7.48,8.11))}function Zc(i,e){if(i===1)return(e-Cn[1])*.84%1;let t=Mg(i,e);return i===3?t:.5+.5*t}function Sg(i,e){return(i?1-Gn(e,Cn[i]+.52,Cn[i]+1.48):0)+Gn(e,ho[i],ho[i]+.99)*(i===3?1-Gn(e,25.14,26.27):1)}function nu(i){let e=Cn.findLastIndex(s=>s<=i),t=Cn.findIndex((s,r)=>r>0&&Math.abs(i-s)<.56),n=t>0?Gn(i,Cn[t]-.56,Cn[t]+.56):0;return{i:e,j:t,blend:n,e:Sg(e,i),u:Zc(e,i),year:t>0?Math.round(lr(qc[t-1],qc[t],n)):qc[e]}}var Jc=k,iu=[[[-.66,.51,222,0,33,0],[-.53,.51,301,6,20,-2]],[[-.405,.57,116,1,0,-10],[-.32,.57,210,10,4,-8]],[[-.18,.94,196,0,0,-4],[.17,.89,257,-5,1,-3]],[[.06,1.23,204,6,0,-4],[.22,1.19,306,21,-7,-8]]];function pf(i,e,t){let n=Gn(t,0,1),s=iu[i][0].map((x,_)=>lr(x,iu[i][1][_],n)),r=Gn(e,ho[i]+.5,ho[i]+1.5)*(1-Gn(e,Cn[i+1]?Cn[i+1]-1.17:24.99,Cn[i+1]?Cn[i+1]-.52:25.65));s[0]+=Math.sin((e-Cn[i])*.83-.65)*[.063,.05,.095,.068][i],s[1]+=.024*Math.sin(e*1.18),s[2]*=1-[.104,.115,.105,.024][i]*r,s[3]+=[0,1,0,1][i]*r,s[4]+=[5,1,3,2][i]*r;let o=[[[1.018,3,14],[1.021,-3,7]],[[1.028,-8,-13],[1.012,-2,6]],[[1.016,-1,6],[1.056,-8,10]],[[1.077,10,-12],[1,-3,-6]]],[a,f,c]=o[i][0].map((x,_)=>lr(x,o[i][1][_],n));s[2]/=a;let[l,h,m]=s,d=m/537;return s[3]+=d*(-f*Math.cos(l)-c*Math.sin(l)*Math.sin(h)),s[4]+=d*c*Math.cos(h),s[5]+=d*(f*Math.sin(l)-c*Math.cos(l)*Math.sin(h)),s}function su(i){let e=new lf({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0),e.toneMapping=ba,e.toneMappingExposure=.86,e.shadowMap.enabled=!0,e.shadowMap.type=da,e.shadowMap.autoUpdate=!1;let t=new $s,n=new xn(20,1,1,5e3),s=new Jc,r=new Uint16Array(336*256*4),o=atob("/wHOf39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/UoCCgoOCg4SDg4GCgYGCgYKBgoGBgYGBgIB/gH9/gH9/fn9+f35+fn19fH19fH18fX18fX17e3p7fHt7fHp5ebx/f39/gH9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/U36BgYOCg4OEg4OBgoGCgYKBgoGCgYGBgIB/gIB/f39/f35/fn5+fn18fX18fXx9fH18fXx6e3t6fHt7e3l5esB/f39/f4B/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/VX1+gYGDg4ODhISCgYKBgoKBgoKBgoGBgICAf4B/f39/f35/fn5+fnx9fH18fXx8fXx9fHt6e3p7e3x7eHl6fMN/f39/f39/f4B/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/WHx9foGCgoOEg4SEgoGCgoGCgoGCgoGBgYB/gIB/f39/f35/fn5+fX18fXx8fH18fH18e3p7ent7e3t4eXp8f8N/f39/f39/f39/f4B+gH9/foB/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/W3x8fX6BgoODg4SEhIGCgoGCgoKCgYKBgYCAgH+Af39/f35+f359fX18fHx9fHx8fH17ent6ent7e3h5eXx/gsF/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f35/f39/f39/f39/f39/X3x8e31+gIKEg4SEhIOCgYKCgoKCgoGCgYF/gIB/f4B+f39+fn59fXx8fXx8fHx8fHx6enp7ent7eHh6fH+ChLx/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+Af39/f35/f39/f39/f39/f39/f39/f39/Y3x8e3t9fYGCg4SEhISDgoKCgoKCgYKCgYGBf4B/gH9/fn9+fn19fXx8fHx8fXx8fHp6enp6e3p4eHp8gIKEhLd/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/Z3x8e3t7fH2BgoSDhISFg4KCgoKCgoGCgoGBgIB/gH9/fn9+fX19fHx9fHx8fHx8enl6e3p7eXh4eX2Ag4SFhLF/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/bHt8e3t7e3t8goKEg4SFhISCgoKBgoKCgYKBgIGAf39/fn5+fX19fHx8fXx8fHx5enp6ent4eHh5fYGEhIWFg6x/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/cHx8e3t7enp6e4KEg4SEhIWEgoKCgoGCgoGBgYCAgH9+f359fX19fH18fHx8fHl6enp6e3d3eHp9gYWFhoWDhqR/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/c318fHt6enp6eHqChoOEhISEhYOBgoKCgYGBgYCAgH9/fn5+fX18fXx9fHx7eXp6enp6dnh4en2ChoaGhYOGp3x/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/dX59fXt6enp5eXZ6gYWGhISEhISEgoKBgoGBgYCAgH9/fn59fn19fH18fHl6enp6e3d3eHh4fYaGh4aGhIiivj9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/d35+fX16enp5eXd0eYGFh4WEhISEg4SCgYGBgYCAf4B+f35+fX19fXx6enp6e3p5dnh4d3Z+iImHh4eEiKG6twx/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/en59fX19enp5eHl0c3iBhYaHhYSDhIODg4OBgICAgH9/fn5+fn17e3t6e3t6eXd4eHdzd3+KjYiIh4WGmbW4q/8Bzn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f36Af39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f398fn59fX18enl4eHhxcneChYaGh4WDgoODgoKCgYCAgH5/fX18fHx7e3x7eXd4eHlzdXd/ipGJiYiFhYuluLKi/wHOf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/eYKBf4B/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f4B+fX59fXx8eXl3eHRvc3iHhoWGhoWDgoOCgoGBgX+Afn99fX18fHt8e3l4eHl4dHV2eYmQjomKh4OGj6a4rKH/Ac1/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f35vhoKCgYCAf39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/gn5+fn19fHx8eHd3d3BxeYOFhYaHhIOCg4KCgoGBgH9/fn19fHx8fHt7enh4eHl1dHZ+iZKKiomEhIaOpbesn/8BzX9/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/fn9/f1iHiYiDg4GAgIB/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f3+Ffn59fnx9fHx6eHZ3c3B4g4WHh4SDhIODg4KCgYCAf39+f318e3t7e3t6end4d3l0dX6LjouKhoSEhY2jtaqc/wHNf39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f35/f39/f39/PYaMiIiJh4OCgYB/gH9/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f4d+fn59fX18fHt5dnZ2cHiCh4iEhISEhIOEgYCBgIB/f35+fn19e3p6enp6enZ3eHh0fY2KjIiFhISFip+spZQBf39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f35/f39/f39/f39+MYKDhYmLiImJhYOCgICAf39/f39/f39/f39/f39/f4B/f39/f39/f39+f39/f39/f39/f39/f39/f39/fn9/f4p/fn59fX18fHt7d3V1c3eDiIWEhYSFhYKCgYGBgICAfn5+fX19fHx5enl5enl2d3d4fYmMjIWFhISEhZGdl44zf39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f35/f39/LX+AgYODhomMiYmKhIOBf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f41+f359fX18fHt7eXV0dneEhYWFhYaEg4KCgoKBgIF/f359fXx8fHx7enh5eXl5dXZ5foeNiYaEhYSDgoSGhoRyf39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/fn9/f39/f35/L39+f3+AgYOEhouMjo6GgX9/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39+f39/f5B/fn5+fX18fHt6e3Z0dXqChYWGhoWCg4ODg4KBgYCAf319fXx7e3x7e3l4eHl5dnZ4foiNh4WFhYODgIGBgH+Df39/f4B/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/fn9/f39/f39+f39/f39+MX5/f39+f3+AgYSHl5eNg39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/fn9/f5N/f359fn18e3x6enlzdXqChYaGhoSDg4SDhIKBgIB/f35+fXx7ent6e3p5d3h5eXR3fomMhoaFhIOBgYGAgH+Bf39/gH9/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39+f39/f39/fn9/f39+M35/f39+f39+f4CGlJyRhH+Af39/f39/f3+Af39/f39/f39/f39/f39/f35/f39/f39/f39+f39/f39+f39/fpd/f35+fX18fHt7enl0dHuChYeHhISEhISEgoKAgYB/f359fn17enp6enp6d3h4eHd2foqJhoaFhYGBgYCAgIB9gH9/f4B/f39/f3+Af39/f39/f39/f39/gH9/f39/f35/f39/f39/f39/f39+f39/f39+f39/f39+f39/fn9/NH9/f39+f39+f3+GkpySg4B/gH9/f39/f39/gH9/f39/f39/f39/f39/fn9/f39/f39+f39/f39+f39/fn9/fpp/f39+fn18fHt6enl2dHqCh4eFhIWEhYWCgoKBgYB/f359fXx9e3l5enl6eXd3eHl1foqIhoaFg4KBgIGAf4B6gH9/gH9/f3+Af39/f4B/f39/f39/f39/f4B/f39/f35/f39/f39/fn9/f39/f35/f39/f39+f39/fn9/fn9/N39/f39+f39/fn+FkZuShH+Af39/f3+Af39/f39/f39/f39/f39/f39/f39/fn9/f39/fn9/f35/f35/fn9+f55/f39+fn58fHt7eXl4c3qDh4eEhIWGhYSCgoKBgYF/f31+fHx8fHt4eXl5end3d3h4foiHh4aFgoGBgYCAgH92f4B/f4B/gH9/gH9/f4B/f39/f4B/f39/f39/f39/f39/f39+f319fX2Af3+AgH9/gH+Af39/f35/f35/f35/O39/f39+f39/fn+Ej5qTg3+Af3+Af39/f3+Af39/f39/f39/f39/f39+f39/f39+f39/fn9/fn5+f359fn1+fap/f35/fn59fHt7eXl5c3qDh4aFhYWGhYKDg4KCgYCAfn59fHx7fHt5eHl5eXl2d3h4foeIh4aDgoKAgYCAgH9qgYCAgICAgIB/gH+Af4B/gH+Af39/f39/gH9/f39/f39/fn58e3h2d3yBgICBgYGBgoWHgX9/fn9+f35+f359Q39/f39+f39/f3+CjJiPhoF/gH9/gH9/f3+Af39/f39/f39/f39/f39+f39/fn9/fn9+f35+fXx7fH1+fX5+fsJ5fX5/fn5+fHt6enl4dXmEh4WFhYaHg4ODg4OCgYGAfn58fHt7e3t7eHh4eXp1d3d6foaIh4aDgYKAgYCAf4BagH+AgICAgIGAgICAgYCAgoOAf4B/f39/gH9/f39/f39/fXZxdnR1e3+AgH+BgYCBh42LhYB+fn5+fn5+fn59UH9/f39/fn9/f3+BiJSLhICAgIB/gIB/gH+Af3+Af39/f39/f35/f35/fn9+fn9+fn5+fn5+fXx8fX5+f39+f+9rbXp9f35+fHt7eXl5dXmEh4WFhoaGg4OEg4ODgYGAfn19e3t7ent7eHh4eXl3dnd5f4WIiIWDgYGBgYCAf39Rf4B/f4B/f4B/gH+Af4CAg4WCgH+Af4B/gH9/f39/f39/e3Bmdn1/gIGAf35/f39/hI6Ng39+fn5+fn5+fn5+X39/f39/f39/f39/g4eIg4GBgYCAgH+Af4B/gH9/f4B/f39+f39/fn9+f35+f359fn19fn19f4GCgYB/f4B/f/8CMWRjbXt+fn59fHp5eXh3eYOHhYWGh4WDhISDhIKChYl/dHh7e3p6ent5eHd5eXd2d3l/hYiIhYKCgYGAgICAf01/f39/gH9/f39/f39/f39/gICAgH+Af4B/f4B/f39/f398b298gICBgYB/fn9/fn+AhISBfn19fX59fX59fn5/f39+gH9/f39/f399fH6AgoGBgICBgICAgIB/gH+Af39/f39+f35+fn99fn5+fn1+fHx8fH6GjIuGgoB/f4B//wI+Yl9oeX9+fn17e3l5eHd5hIaFhYaHhYOEhISDhIa3oX9cRnZ6enp6e3p3d3l5d3Z3eX6GiIiEg4GBgYGAf4B/T39/f39/f4B/f39+f39/fXd0en+AgICAgIB/gH9/gH9+f316e3+Af4GCgH5/fn9+f318dXh7fH18fXp7e3t8fK1+f36Af4CAf4CAf314en+CgoKCgoKBgICAgIB/gH9/gH5/f35/fn5+fn59fXx8fHx8e3x8f4mVjomCf3+Af3//AkBhX2d6fn5+fXt7eXl4d3mEhoWGhoeEhISEhIODkc6yf0wtbXp6enp6end4eHl4dXd5foaIiIWCgYKAgYCAf39Rf39/f39/f39/f39/f39+dHB2f4KAgICAgIB/gH9/f39/fnx+f4CAgYGAf35/f35+fXdudXd4enl6eHZ3eHV12X19fn+AgYCBgYGBgH5+gYKDg4KBgYCAgYCAgH+Af4B/f39+f35+fn5+fX59fnt8e3x7e3x+iZWPiYCAf39/f/8CQGFfZ3l/fn59e3t5eXh3eYSGhYWHh4SDhISEhIORzrJ/TC1sent6enp6d3h4eXh1d3l+hoiIhIOBgYGBgH+Af1J/f4B/f39/f39/f39/f351cHh/gIGAgICAgIB/f4B/fn9+e31/gH+BgoB/fn9+f359eG50eXh4eXl3dHZ0cHHceXp7gIKEhIWCg4KCgoKDg4OBgYGAgYCBgICAgIB/f39/f39+fn5+fn59fn19fX18e3t7e36Jko+HgX+Af39//wJAYV9neX5+fn18enp4eXZ5hIaFhoaHhISDhISDhIa3on9cRnV6ent6enp3eHh5eHV3eX+FiYeFgoKBgYCAgIB/VH9/f39/f4B/f39/f39/fXhweH+BgIGAgICAgIB/f39/f315fH6AgIGBgH9/fn9+f3x5cXV5e3h4eHl3dHRzbtB4eXx/g4aGhYODg4SDg4SBgYGBgYGBgYCBgICAf4B/f39/fn9+fn59fn1+fX19fX18e3t7fYmPkIWBf39/f3//AkBhX2d5fn5+fHx6enh5dnmDh4WFhoeFg4SDhIODgoWIf3V3e3t7enp7eXd5eHp2dnd6foWJh4WDgYKAgYCAf39Wf4B/f39/f3+Af39/f399enB5f4GBgIGAgICAf4B/f39+fXh6foB/gYKAf35/fn9+fXp0dXl7e3h3eHl3c3Rxx3h5fICEhoWDg4SEg4SDgYGCgYGBgYGBgYCBgICAf3+Afn9/fn5+fn1+fX19fX18fX18fXp9h42QhICAf39/f/8CQGFeZ3l+fn58e3t5eXl1eYOIhIWGhoaEg4ODg4KCgIB+fnx8e3t7e3t4d3l5eXZ2eHl/hYiHhoOBgoCBgIB/gFh/f4B/f39/f3+Af39/f355c3l/gYGBgIGAgIB/gH9/f359dnh+f4CBgoB/fn9+f359enh1eXp7e3h3eHh2c3S+fHl8gISEhISDhYSDgoKBgoGCgYKBgYGBgIGAf3+Af39/f39+f35+fX1+fH19fXx9fHx9fH6EjY6EgIB/f39//wJAYV5meX5+fXx7e3p5eHR6g4eGhIWGhoSDg4OCgoGBf39+fHx8e3t8end5eXl5dXd4en2GiIeGhIGCgIGAgIB/W39/f3+Af39/f4B/f39/fnp1eYCBgYGAgYCAf3+Af39/fn11dn5/gIGBgX5/f35/fn17eHl4ent6enl3d3h1crp7fH2AgoOEhYSEg4KCgoKCgYKCgYKBgYB/gIB/gH9/gH5/f39+fn9+fn58fXx9fHx9fHx8foOOjISAgH9+f3//AkBhXmZ4fn58fHt7enl4c3qDh4eEhIaFhoKDgoKCgYCAfn59fHx8fHt4eXl5end3d3h4foeIh4aEgoGBgYCAf4BdgH9/f4B/f39/gH9/f39+enh5gIKBgICAf4B/gH9/f39/fXV0fn+AgIKAf39+f35/fXt6enp6eXp6e3h3dnh0tHt7foCChISFhYKCgoKDgoKCgoGCgIGAgICAf4CAf39/f39/fn9+fn5+fn59fXx8fHx8fHx+g42LhIB/f39/f/8CQGFdZnh+fXx8e3t5enZ0eoKHiISEhYWFhIKCgoGBgH9/fn19fXx8eXl5eXp6dnd4eXZ+iYeHhoWDgYGAgYB/gGB/gH9/gH9/f4B/f39/f357eHyAgICAgICAf4B/gH9/f359dnN9f3+BgoB/f35/fn99fHp7fHp6eXp6enh2dnewe3t9gIOEhYWDgoKDgoKDgoKCgYCBgICAgICAgH+Af39/f35/fn9+fn1+fn1+fnx8e3x8e36DjYmEgH9/f39//wI/Yl1leHx9fXt7e3p6dHR7goaHhoSEhISFhIKBgYCAgH5+fn19fHp6eXp6enh3eHh3dn6KiIeGhYSBgYGAgIB/ZH+Af3+Af39/gH9/gH9/fnp4fYCAgICBgH+AgH9/gH9/fnx3cnx/f4GCgH9/fn9+f358e3t7fHt5eXp5enh1dq97e32Bg4SGgoKDgoODgoOCgYGBgIGAgYCAgICAf4B/f39/fn9+fn5+fn59fn19fn18e3t8fYOMiISAgH5/f3//Aj9hXWR3fXx9fHt6e3lzdXqChYeGhYSDhISDhIKAgX+Afn9+fXx7enp7ent5d3h4eXV3fomKh4WGhYKBgIGAf4Bnf4B/f4B/f4B/f4B/f39+e3h9gICBgICAgICAf3+Af35/fHVyfH9/gYKBfn9/fn9+fn17fHt8e3t5eXl6eXZ2rnp7fYGDhYODgoODgoODgoGBgYGBgIGAgYCAgIB/gH9/f39+f35+fn5+fX59fX59fX18e3t9hImIhIF/f35/f/8CO2FbaHZ9fXx8e3t6d3R1e4GFhYaHhIODg4ODgoKBgH9/fn18fHt7e3t7enh4eHl3dnd+iI2HhpCPiXp1en6AgGp/gH+Af3+Af3+Af4B/f357eH2AgYCBgICAgIB/gH9/f358dHN7fn+BgoF/fn9+f35+fnx8e3t8e3t4eXl6eXWre3t+gISDgoODg4ODg4KBgYGBgYGBgYCBgICAgIB/f4B+f39+fn5+fn1+fX59fX19fX18e32DiIeFgH9/f35/9F9fcXp9fXx8e3t6dXV1eISFhIaFhoODg4KCgoGBgH9/fn19fHx8e3x6eHl5eXl1dnh+iI2Ji6avnINvYmBse21/gH+Af4B/gH9/gH+Af357eXyBgIGAgYCAgICBgH9/f359dnR4e36AgoF/fn9/fn5/fn18e3t7fHt6eXh5eXimfX19gYGDg4ODg4OEgoGBgYGBgoGAgYGBgICAgICAf39/f35+f359fn1+fX19fX19fXx9fXyDhoiEgH9/f39+0GFxeX19fXx8e3t3dnV0d4SHhIWFhYWDgoKCgYGBf4B+f319fXx8fXp5eXl6enV3d3h+h4yNj7O+qpR9aVxWXFeAf4B/gH+Af4B/gH9/gH57eX2AgYGAgYCBgombjIJ/foB/fnpqV2x9goB/f39+f35/f318e3t7e3t7enh4eXmkfX1+gIGDg4SDg4SCgYGCgYKBgYGBgYGBgIGAf4B/f39/f39+f35+fX1+fX19fH19fH19fH6BhoiFgH9/fn9+q3F8fn19fXx8e3p2dnZxeIKIh4SEhISEhIKBgYGAgH9/fn59fX18enp6enp6d3Z4d3Z9i4uOkbfCs5qJd2hbTiiAf4CAf4B/gH+Af4B/gH57eX2BgYGAgYCBh7G0loF/f39/f3xmQj1zgIB/f39/f39+f358e3t7ent7fHh4eHmjfXx+gYKChIOEhIKBgoGCgYKBgoGBgYGBgIB/gH9/gH9/fn9/fn9+fn59fXx9fXx9fH18fX2Bh4iEgX5/f35/mHx+fn19fXx8e3d3dnVweIOGh4eDg4SDhIODgYCAgH9/fn5+fXt7e3p7ent3d3h4dXV9jI2NlLnDtZ2KfnJkUQl/gIB/gH+AgH9/gH9/f398en2BgYGBgICAkc68k4N/f39/fntpQCdgfYB/gH9/f35/fX59fHp6e3t6e3t4d3mifXx+gYKDg4SEg4GCgYKCgYKCgYKBgYCAgIB/gIB/f39/f39+f35+fn5+fnx9fH18fH18fH6BhomEgH9/fn9+kn5+fX19fXx8eHh3d3FxeoOGhoeFg4ODg4OCgoKAgH9/f318fXt8e3t6e3l3eHh4c3Z8iZGLlLHLtqGNgHVlWv8BvYB/gIB/gH9/gH9/gH9/f316foCCgICAgIGZ0ryVgn9/f39/fGZBJl96f39/f35+fX19fXx9e3p6e3p7e3l4eKF8fX6Ag4OEhIOCgYKCgoKCgYKCgYGAgICAgIB/gH+Af39+f39+fn5/fn1+fnx9fHx8fXx8fYGHiISAf39+f3+Mfn59fn18fHp4eHd1cXV/hYaHh4ODg4ODg4OCgICAf39+f318e3x7ent7e3d3eHh1dHiDjo2MnsfFqZeCd2dc/wHAf3+Af4B/f4B/f4B/f4B+fXx+gYCAgICAgZrSvJWCf39/f397aEEpZHx9fn1+fH18fXx8fXx8e3p6ent7enh3oXx9foCDg4SEgoKCgoKCgoKCgoGBgICAgYCAf4B/gH9/f39/fn5/fn5+fn1+fnx8fHx8fH18gYaJhH9/f39+f4l+fX59fXx6eXl4eHJ2foSHiIOEhISDhIOBgYGAgIB/f35+fn19fXt6ent6ent2d3h4dHiDjYiNpsW9pI98bV7/AcF/gH+Af3+Af3+Af39/f399fX+AgIGAgICAmdK7lYJ/f39/f3toQSxlfX5+fXx9fHx8fHx8fHx9eXp6e3p7eXegfH1+gIOEhIKCgoKCgoKDgoKCgIGAgYCAgX+AgIB/f39/f35/fn5+fn5+fX59fn18e3x8fHyAhYiEgX9/f39+hX5+fX19enp5eXh3dn+Gh4OEhYSEhYKBgoGBgYCBf39/f31+fX19fHx8enl6enp6d3d3eHmBhoiKnr62oY10ZAqAf4B/f4B/f39/f35/f35+f4CAgIGAgICBmNC7lYJ/f39/f3toQi1lfn1+fX58fHx8e3x8fHx9e3p5e3p6e3ege319gYOEg4KCgoKDgoKDgoKAgYGEhYOAgICAf4B/f39/e3p9fn5+fn5+fX59fn19e3x8e3x+gYaFg4GAf4B+gn59fX17enp5eXp4gIaDhIWEhYSCgoKCgoKBgYCBf39/fn5+fXx9fHx8fHx5eXp6enp2d3h6f4OHiJCtr5yFdiGAf39/f39+f35/fn9/f3+AgICBgIGAgICBl9C6lYJ/f39/f3toQi5mfn1+fX59fHx7fHx8e3x8fXp5enp6e3mfe3x+gYOEgoKCgoOCgoOCgoGBgYeYlIV/f39/f39/f39+c2txfX5+fn1+fX59fX59fHx7fHx8foCChIOEgYF/f35+fHt7enp6enyAg4SEhYWFgoKCgoOCgoGCgYCBf39/fn59fX18fHx8fHt8e3l6eXp6eXd3en2DhYeIlZ2Tik5/f35+f31+fX5/f4CBgYGAgYCBgIGAgIGBlc+6lYJ/f39/f3toQi9nfn1+fX1+fXt8fHt8fHt8fHx5enp6enqfe3x+gISDgoKCgoOCg4OCgYGBgpqrmYV/f39/f39/f39+c1hdeH5+fn1+fX59fX19fnx7e3x7fH1/gIGEhISDgH57fHt7ent6foCDhISFhYODgoKDgoKCgoKBgICAf39/f35+fnx9fHt8fHt8fHx5eXp6enp4d3l8goSGhoWKknt+fH19fX5+f4CBgYKDgYGBgIGBgIGAgYCBlc26lYJ/f39/f3toQy9pfX19fn19fX18e3t8fHt8fHx6eXp6enqefXx9gYOCgoKDgoODgoOCgIGBhquzmoV/f39/f39/f39+c1FNc31+fn1+fX1+fX19fX17fHt7fHx8fX6AgoSGiHx8e3t7e3x9gYOEhYSFg4KCg4KCg4KCgoGAgIB/gH9+f35+fn59fHx8e3x7fHx8enl6enp6eXd5fICEhIWEhIt8fH5+f4CBgYKCg4KCgYGBgYGBgIGAgYCCk825lYJ/f39/f3toQzBqfX19fX59fX18e3x7e3x8e3x8eXl6enqefXx+gIKCg4KDgoODg4KBgYGBibK4l4WAf39/f39/f399cFREcH59fn1+fX19fX19fX19e3t7e3x8e319f4GEkH17fHt7fH+Bg4SEhYSCgoOCg4KDgoKCgIGAgIB/f39/f35+fn5+fXx8e3x7fHt8fHt5enp6ent3eXt/g4SEhIV8foCAgYKCg4KDg4OBgYGBgYCBgYGAgYCCksu6lIJ/f39/f3xoQzFrfX19fX19fX19fHt7e3x7fHx8eXp5eXqefX1+gIKCgoOCg4ODg4GBgYGBi7O3mIWAf39/f39/f399cFNDcH59fn1+fX19fX19fX18fHt7e3t8fHt8fH6Ek3x8fHt9f4GDhISEhYKCgoKDgoKDgoKAgYCAgIB/gH9/fn9+fn1+fn18e3x7fHx7fHx8eXp6enp7eXh7foKDhIR8gYKCgoKCg4ODg4KBgYGBgYGBgYGAgYCCkMi6lYF/f39/f3xoQzVsfH59fX19fXx9fXt7e3t8e3x8enp5eXqdfX1/f4KCgoODg4ODgoGBgYKBi7K3mIV/f39/f39/f39+b1RDcX59fn19fX19fX19fX18fXt7e3t7fHt8fHyAlHx8fH1/goODhIWEgYOCgoKCg4KDgYGAgYCAgIB/gH9+f35/fn1+fn19fHx7fHt8fHx8e3p6enp7e3l4e32BhIV/goKCg4KDg4ODg4GBgYGBgoGBgYCBgYCCjMG4lIKAf39+f3tqRTtvfX19fX19fX19fHx7e3t7fHt8fHh5enmefH1/f4KCg4KDg4OEgYGBgoGBi7G3mIV/f39/f39/f39+b1REcn59fn19fX19fXx9fX18fXt7e3t8e3t8fHx/kHx9fYCBg4SDhYOCgoKCgoOCgoKDgIGAgYCAgH+Af39/f35+fn5+fX59fXx7fHx8e3x8fXt6enp6e3t6eXp9gYmAgoKCg4OCg4ODg4GBgYKBgYGBgYGBgYCBh7KxlYF/f39/f3xpTUp0fX19fH19fX19fHx7e3t8e3t8fHl5eXqdfH1/f4KCg4ODg4ODgYGBgoGBjLC2mIV/f39/f39/f39+b1RFc31+fX19fX19fX18fX18fXx7e3t7e3t8fXx/i3x+gIGDg4SEhIKBgoKCgoOCgoKCgIGAgICAgH+Af39/f35+fn5+fn59fXx8fHx7fHx9fHx7enp7ent7e3h6fYyBgYKCg4ODg4ODgoGBgYKBgYGCgYGAgYGAg5ykjoJ/f39/f3xwWWB4fX19fXx9fX18fX17e3t7e3t8fHp5eHqdfXx+gIKCg4ODg4OCgoGBgoGBjK+2l4V/f39/f39/f39+b1VGc359fn19fXx9fX18fXx9fXx7e3t7e3t8fH1/h36AgYODhIOEgoKBgoKCgoKCgoKBgoKBgIB/fn9/f39/fn9+fn5+fn59fnx8fHx8fHx8fXx8e3p6e3t7e3t4e4uAgYKCg4ODg4ODgYKBgYKBgYKBgYGBgYCBgIeSh4B/f39/f351bHV7fX19fX18fX18fX17e3t7e3t8e3t5eXmdfH1+gIGDgoOEg4OCgYKBgYKBi622lIWAf39/f39/f399cVZIc39+fX19fX18fXx9fXx9fH17e3p7fHt8fH1/hX+Cg4ODg4SCgoGCgoKCgYKCgoKEi4iCgIB8dnd9gH9+f39+fn5+fn5+fX18fHx8fH18fHx9fHp7e3p8e3t6eYiAgYKCg4ODg4ODgYGCgYGCgYKBgYGBgYGAf4GCgIB/f35/f359e3x9fXx9fXx9fXx9fXx8e3t7e3t7fHt5eXmdfH1+gIGCg4ODhIOBgoGCgYGCiqmvlYOAf39/f39/f39+c1hNdn5+fn19fXx9fXx9fH18fX17ent7e3t8fH5/hIGDg4ODhIOBgYKCgYKCgYKCgoSUmYqCf394a2d7f39/f35+f35+fn5+fX18fXx8fH18fH18fXt7e3t7e3t8eoN/gYKDgoODhIOCgoGBgoGCgYGCgYGBgYCAgH+Af39/f39/fn5/fn19fXx9fXx9fH19fH18e3p7e3x7e3x5eHqdfH19gIGDg4ODg4OCgYKBgoGCh6Onk4SAf39/f39/f39+cVtbeH9+fn19fH19fH18fXx9fH17e3t6fHt7fX1/hoKDg4ODhIGBgoGCgYKBgoKBhI+pmomAf350Yll2f39/f35/fn5/fn59fn19fHx9fH18fH19fH17e3t7e3t8e39/gYKDg4ODg4SCgYGCgYKBgoGBgoGBgYCAf4B/f4B/f35/fn9+fn19fX19fH18fXx9fXx9ent7e3t7fHt5eXmefH19gIGCg4ODhIOBgYKBgoGCiZSbkIKAf39/f39/f39+dGhne35+fn19fXx9fH18fXx9fH18ent7e3t8fH5/iIKDg4ODgoGCgYGCgYGCgYKDiqSplYWAf310XE9zfn9/f39+fn9+fn5+fn18fX18fXx9fH19fH18e3t7fHt8e31/gYKCg4ODhIOCgYKBgYKBgoGCgYGBgYCAgH+Af39/f39+f35+fn59fXx9fXx9fH18fXx9e3p7e3t7fHx5eXm+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f36Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/gH6Afn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f32Af39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/gX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f31/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/fn9+fn6Df39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39+gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3yAf39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35+fn9+fn5+fn1+fn2Mf39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f35/f39/gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3x/f39/gH9/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fXx7fX19e3x8fHx8fX6igH9/f39/f39/f39/f39/f39/f39/gH9/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/gn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3x/f39/f39/f4B/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f35+enNyeX18fXt7fHx8fYC8f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39+f39/g39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3t/f3+Af39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f357b2hqfH1+fX5+fn5/foDKf4B/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39+f39/f39/f35/hH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3p/gH9/f39/f4B/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/fnxyY112g4F/f35/f39/f3/PgH9/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39+f39/f35+hn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3l/f39/f4B/f4B/f39/f4B/f39/f39/f39/f39/gH9/f39/f39/f39/f39/f35/fXZjU2mKiIJ/f39/gH9/f3/NgH9/f39/f4B/f39/f39/f39/gH9/f39/f39/f39/fn9+f35+gIF/f39/f39/f39/f35/f39/f39+f39/fn59iX9/f39/f39/f3+Af39/f39+f4B+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3d+fn5/gIB/gIB/gH+Af3+Af39/f39/gH9/f39/f39/f39/f39/f39/f39/f399eWdVTIeWiYJ/f39/f3+Af3/Lf39/gH9/f3+Af39/f39/f3+Af39/f39/fn9/fn5+fX59e3p9hoaDgH9/f39/f39/fn9/f39/fn9/f39+f317jX9/f39/f39/f4B/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3V8eHl9gYGBgoGCgICAgICAgH+Af4B/f4B/f39/f39/f39/f39/f39/f39/f397bldDYaCZiYJ/f39/f39/f3/Jf3+Af39/gH9/f39/gH9/f39/f3+Afn59fX58e3p6enp7e3h5iJGOhoOAf39/fn9/f39/fn9/f39+f39+f3x4k39/f39/gH9/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3J4dHZ6f4CAgYCCgYGBgoKCgYKCgICAgICAgH+Af3+Af39/f39/f39/f39/f356ZEo6faiZiYJ/f39/f39/f3/Ff4B/f4B/f3+Af39/f4B/f39/f4B/fntydXp7eXl6fHx9fn11dpCWkY6FgoB/fn9/f39+f39/fn9/fn9/fnt3mH9/gH9/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f214dHV1fH9/gICAgICBgYKBgIGBgYKBgoKCgoKBgYF/gYGAf39/f39/f39/f355YkQ8hqmYioJ/f39/f39/f3++gH+AgIB/gH9/f4B/f4B/f39/gH9/fnZoa3p9fn5/f39/f35zbHyKlpePi4eAf39/f35/f35/fn9+fn5+fnt4nn+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f2Z5d3V2fH9/f39/f39/f3+Af4B/gICBgYCCgoGAgYKBhYyGgH9/f39/f35/f354Y0Q+h6qYioJ/f39/f39/f3+xgICAf4CAgICAgH+AgIB/gH+Af4B/fnRna32Af3+Af39/f350and+hIyWmY+Ign5+f35+fn5/fn5+fn5+fX16poB/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1x7end5fX9/f39/f35/f39/f39/f39/f39/f39/gICAiZCOgn9/f39+f39/fn51Y0dBiqqYioJ/f39/f39/f3+ggICAgH+AgICAgICAgH+AgIB/f4B/fnhscn2Af3+Af39/gH10and9fX+HmZ6Ngn5/fn5+fn5+fn5+fn5+fnx8tX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0x+fXx+fn9/f39/f39/f39/f35/f39/f39+f39/fn9/hZCKgX9/f35/f35/fn53Y0dLjaqYioJ/f39/f39/f39/gICAgICBgICBgIGAgYCBgIGCgoGAf3lzeX9/f4B/f3+Af311aXh9fXx+jJyNgX5+fX59fn1+fn1+fn5+foCDyX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fzKEhYSBgH9/f39/f39/f39/f39/f39/fn9/f39+f39/gIiFgH5/f39+f35/fnx2ZEtVlKqYioGAf39/f39+f39Lfn+AgYGBgoKDgoKBgYGBgoaPiYSAgHx5fX9/f3+Af39+f351aXh+fX18gYiFf319fH19e3x7fHx9f3+AhI6P3H9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fxKQkYqEgIB/f39/f39/f39/f39/f39+f39/f39+f39+f319fn9+f35/fn5+fn15ZFRmk6aWi4F/f39+f39/f34ZdXh8f4OGiIiGhoeHhIOEhY+ajoaAgH56fn9/gH9/f3p6f352bXl+fn19fHx8e3p6e3l3d3h4dXd8g4iLkJmb439/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwCbl4uFgX9/f39/f3+Af39/f35/f39/f39/f35/f39+fnx7fn9+f35+fn5+fn14a2Z1h5aQh4F+fn9+fn5+fn4VcGt0gYqSjI2KiImIhIWEho6aj4aBgH9+f4CAf4CAfXFufYF5eHx9fX18fXx7eXl6eXp1dnZzcXR4iIuSkpuc4n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/foB+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwGbl4uFgYB/f39/f39/f39/f39/f39/f39/f35/f39/fnx9fn5/fn5+fn5+fX58d3V6f4SFgX59fX19fX19fX0xb3FygY+MjoqJioaFhYaFhYqYj4aBgIB/gH+Af4B/fm5nfoN9fX19fH18fHx8fHl5eXh6dnR2c3J6hI2Mk5ea339/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/fwaZlYuGgX9/f4B/f39/f39/f39/f39/f39/f39+f39/fn5+fn9+fn5+fn5+fX59fHx9fn1+fHx7fHx7fHx8enpNc3B4gYqOiYqKhoWGhoWDg4uUkYWAgH+AgH+Af3+AfXBogIF/fn58fXx8e3x8e3x7eHh4eXhzdXd4hIiKkZWX3H9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fwuXlIuFgYB/f39/f3+Af39/f39/f39/f39/f39/fn9/f39/f35/fn5+fn1+fX19fn19fXx9fXx6e3t7e3t8eHhbdXR3gouJioqGhoaGhYOChIuSkIOAgIB/gIB/gH9/fnFogYF/fn59fn18e3x7e3t7e3l4eHh4c3Z6goeMi5WU2X9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fxGUkouGgX+Af39/f39/f4B/f39/f39/f39/f39/f35/gICAf39+f359fn59fX19fX19fX18fX18ent6e3t7enhgdHZ7gYeKioaGh4eDhIODhYqPj4OAgH+AgH+Af4B/fXNngoN+fn59fX59fXx6e3t6e3t6d3d4eHV5gYiIipOT1n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/fxWUkIuFgn9/f4B/f39/f39/f39/f4B/f39/f39/fn9/gICBf39+f35/fn59fn18fX19fH18fXx9fHt6e3p6e3pidnV7goiJh4aIhoSDhISEhIeQjIOAgICAgH+Af4B/fXNog4N+fn59fX19fX19e3p6ent6e3d2eHh6gYSHio+U0n9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fxiUj4uFgX9/gH9/f39/f39/f39/gH9/f39/f39/f39/f4KBf39/fn5/fn5+fn59fH18fXx9fHx9fHx8enp6enpjeXd7goeHh4iGhISEhISEgoaQi4OAgICAgH+Af4B/fXJphYR+fn1+fXx9fX18fH15enp6enp3d3d7gISHi4uTz39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fxyUjYuFgH9/f4B/f39/f39/f3+Af39/f39/f39/f39/gIKCgH9+fn9+fn5+fn5+fX19fHx8fHx8fXx8fHl6eXpmeHp8goSIiIaEhIWEhYOCgoeQiYOAgICAgIB/gH9/fXJqh4R+fn19fX18fXx8fXx8enp5enl6d3d6gISHiIuSzH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyCSjIuFgH9/f3+Af39/f39/f4B/f39/f39/f3+Af3+AgIOCf39/fn5+f359fn5+fX59fXx8fHt8fHx8fHx5enloeHl9gYaIh4SFhIWFg4KCg4aPiYOAgICAgIB/gIB/fXBsiIN/fn59fXx9fHx8fHx8fHt5eXl5end6f4SHhYuQyn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fySQjIuEgH9/f3+Af39/f39/gH9/f3+Af3+AgIB/gIGAgIGBf39+f35+fn5+fX5+fX59fX57fHx8e3x8fHx7eXlrd3l8goeHhYSFhoWDgoKDgoeNiYOBgICAgH+AgH9/fXBuh4J/fn5+fn18fHx8fHt8fHt7eXl5eXp6f4OEhouNyH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyiOjIuDgH9/f3+Af39/f3+Af4B/gICAgICBgIGAgICAgH+Afn9+f35+fn1+fn1+fX59fX1+fHt8e3x7fHx8e3hqenh9g4eEhYWFhoOCg4KDg4eKioOBgICAgICAf4B/fW5whoN+fn5+fn1+fHx8e3x7e3x7e3h5eXl8f4GEhouLxn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fyyMjIqCgH+Af39/f4B/gH+AgICBgIGBgIGAgYCAgH+Af39/fn9+f35+fX5+fX59fX59fX19fX17e3x7fHt8e3toe3t9goSEhoWGhIKDg4ODg4aJioSBgICAf4B/gH9/fm5whoN+fn5+fn1+fX18e3t7e3x7e3p5eHl7f4KDhouIxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzCKi4mBgH9/gH9/gICAgIGBgIGBgYGAgYCBgICAf4B/f39/f35/fn5+fX5+fX19fn19fX19fX19e3t7e3t8e3tpe3t+gYSFhoaEg4ODg4ODhISJi4SAgH+Af4B/gH9/fm9whoN/fn59fn19fn19fHt6e3t7fHt5eHl6f4KEhYiIxH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzKIiIeCgICAgICAgIGBgYGBgYGBgYGAgYGAgIB/f4B/f39/f35/f35+fX59fn19fX19fX19fH19fXt7e3t7e3tqenx+gYSGhoWDg4OEg4OEgoOKi4OAgH+AgH9/gH9/fnBvh4R+fn59fn19fX19fXx7ent7e3t7eHh7foKEhYWGxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzOGhYSCgYKCgYGBgYGBgoGBgYKBgYGAgYCAf4B/gH9/f39/f39+f35/fn59fn19fH19fX18fX18fX17e3p7e3tseXx9goWGhoODhIOEg4SCgYSLioKAgIB/gH+Af3+AfXFuiIR/fn1+fX19fX19fXx8ent6e3t7enh6foKEhYODxn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzSEhIODgoODgYKBgYKBgoGBgoGBgoCAgICAf4CAf3+Af39/fn9/fn5/fn5+fn19fX18fX18fXx9fXx9ent6e3tteXt+goWHhIODhISDhIKCgoSLiYKAgIB/gIB/f4B/fXNuiIR+fn1+fX19fX18fX18e3t6ent6e3p5foOEg4KCxX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/fzaEg4OEg4OCgYKBgoKBgoGCgYKBgICAgICAgH+Af4B/f39/f35/fn9+fn5+fn5+fXx9fH18fH18fXx9fHp7entueXt+goWGg4SDhISEg4KBgoSMiIKAgICAf4B/gH9/fnRvh4N/fX59fX19fXx9fH18fXp6e3p6e3t6fYODgoKCw39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzmDhIOEg4OBgoGCgoGCgoGCgoGAgICAgX+AgIB/gH+Af39/fn9+f35+fn5+fn5+fn18fH18fHx9fHx9fHx6entveXt+goaDhISDhISEgoKBgoWKh4KAgYCAgIB/gIB/fXV0hYB/fn19fX19fH18fXx8fXx6enp6ent8foGCgoOCwH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fzuEg4SEg4KBgoKBgoKCgoKCgIGAgICBgICAgH+Af4B/f39/f35/fn9+fn5+fX5+fX59fH18fHx8fH18fH17eXtue3p+g4SEg4SEhIWCgoKBgoSHhoGBgYGAgYCAgICAfnd4gH9/fn59fX18fXx9fHx8fH17enp6enp8foGCg4KDvX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/fz2EhISEgoGCgoKCgoKCgoKAgYCBgIGAgICAgICAf3+Af39/fn9+f35+fn5+fX5+fX59fnx8fHx8fHx8fH18eXpufHt+goOEhISEhISCgoKBgoODhIOAgYGAgYCBgICAf3t6fn9+fn9+fX18fH18fHx8fHx9enl6enp8foGCg4OCu39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f0CEhIWCgoGCgoKCgoOCgoGAgYCBgIGAgICBgH+AgH9/gH9+f39+fn5/fX5+fn1+fX59fX58e3x8fHx8fHx9e3ltfHx+gYOEhISFhIKCgoKDgoKCgoKBgYCAgYCAgIB/gH19fn5/fn5+fn18fXx8fHx8fHx8e3p5enp8foGCg4ODuH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f0KFhISCgYKCgoOCgoKDgYCBgYCBgIGAgYCAgICAf4B/f39/f35/fn5+fn59fn1+fX1+fX19fHx8e3x8fHx8fHpse31+gYOEhISFhIKCg4OEg4GCgIGAgIGAgIB/gIB/f39+fn9+fn5+fn59fHx8fHx8fHt8fHp6eXp8foGCg4ODtn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0WEhYKCgoKCgoOCg4KBgYGBgIGBgIGAgYCAgYB/gH+Af39/fn9+fn5+fn59fn1+fX19fn19fXt8fHt8fHx8fHtre3x/gYODhYSFg4KGkpCKgn57cnZ+gIGAgIB/gH+Af39+f35+f359fn59fXx8fHt8fHx8fHp6eXp7foKChIODs39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0eFhIKCgoKCg4KCg4KBgYCBgYGBgIGBgIGAgICAgH9/gH9+f39/fn5+fn19fX1+fX19fX1+fXx7fHt8fHx7fHxqfHx+gYOEhYSFgoabq52MgX10Ylh0gIGAgICAf4B/f39/fn5/fn5+fX59fnx8e3x8e3x8fHt5enl8foGDhIODsX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0mFg4KCgoOCg4KDgoGBgYGBgYGBgIGBgIGAgIF/gIB/f39/gIKDgH9/fnx2eXx9fn19fX19fX18e3t8e3x8fHxqe3x+gYOEhYWEg5W2t52IgX10WkBif4GAgICAf4B/f39/fn9+fn5+fX59fnx8fHt8e3x8fHx5eXp7foKDg4SErn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0uFgoOCgoKDg4KDgYGBgYGBgoCBgYGBgYCBgICAgH9/f39/gpGShH9/fnhmbnh8fX19fX19fX19e3t8e3x7fHxrenx+gYOFhIWEhanItJuHgXxyVTNVf4GAgICAf4B/f39/fn9+fn59fn59fX57fHt8fHt8e3x7eXl7f4GDhISDrX9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f02Eg4KCg4KDgoODgYGBgYGBgYGBgYGBgYCBgICAf3+Af39/h6adh4B/fXVfWXB7fX19fX19fH19fHt7fHt8e3xrenx+gYOFhIaDibrJtJmFgHxwUTBNf4CBgIB/gIB/f39+f35+f31+fn1+fX58e3x7fHt8e3x7eXl7f4GEhISCrH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f0+Dg4KCg4OCg4OCgYGBgYGBgoGBgYGBgYCBgH+Af4B/f39/j7OhiIB/fnVeS2d5fX18fX19fXx9fXt7e3x7e3xrenx+gYOEhYWDjcLLrpeFf31vTjBMfoGAgICAgH9/gH5/f35+fn5+fX59fn5+fnx7eXl7fHt8eHp7foKEhISCqoB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1GCg4KDgoODg4KCgYGBgYKBgYGCgYGBgYCAgH+Af4B/f3+Ak7ikin9/fnVeSV14fH19fH19fX18fXx7e3t7fHtrenx9gYSEhYWDj8XHrZWEf3xuTi5Sf4CBgIB/gIB/f39/fn5/fn1+fn1+gIeJgn97c21xenx7eXl8foKEhYOCqYB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1KCg4KDgoODg4KBgoGBgYKBgoGBgYKBgICAgH+AgH9/f3+AlLmliIB/fndfR1t3fXx9fXx9fXx9fXx7e3t7fHtrent+gYOEhYWDkMLFqZWDgHxpTjBcgICBgICAf4B/f39/fn9+fn59fn1+iZ+YhYB9c19ZbHp7eXp7f4KEhYOCqH9/gH9/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1OCg4KDg4KEg4GBgYKBgoGBgoGCgYGBgICAgH+AgH9/f3+AkrakioB/fnZhSVx4fH18fXx9fXx9fXx7e3t7fHtrent9gYOEhYWDjru+qY+Df3tqTTxogICBgICAf4B/f39/fn9+fn59fn1/m7OfioF9cV1KUXR7eXp7f4OFhIOBqH9/f3+Af39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1ODgoODgoOEgoKBgYKBgYKBgoGCgYKAgICAgH+AgH9/f3+AjLCiiYB/fnhjUF95fH18fXx9fH19fH17e3t7e3xqent9gYKFhIaDl66xnYyCfnppU011gICBgICAf4B/f39/fn5/fn1+fn2Cr72gi4F9c2JMQlt3eXl9f4OFhIKCp39/f39/gH9/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f1SCg4OCg4OEgoGBgoGCgYKBgoKBgYGBgICAf4CAf4B/f39/h6Sci4F/fndqW2R4fH18fXx9fH18fX17e3t7e3z/A5x/f39/gH9/f39/f39/f39/f39/f39/f39/f39/f39/J4WMjpCMiImJiIiHhYSFgX99fHdzdnV1dnVzbm9xb2j4f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/LHqGjZGRioqJiomIhYKCgH99fHp1dXR1dHVtbW9wZnP/A51/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f383dHqHj5GSioqLiomHg4GAfn18eXR0dHN0b2xtb2Vxh/1/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39HcnJ4h5CTkYuLi4qJhYKAfn17dXR0c3Nva2xtZHGHpdl/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f35/f3+Af39/f39/f4B/f39/f39/f39/f39/f39/f39/fn9Yc3BvdoeRk5OLi4uJh4WBfnt3dnNzc29qa2pjcoujx5N/gH9/f39/f39/f39/f39/f39+f39/f39/f39+f39/f39/f4B/f39/f39/gH9/f39/f39/f39/f39/f35/f39ndnBtbG2MkZSVi4qJiIWBfnt3dnRzbWlrZWN0kaW//wQl/wOcf39/f4B/f39/f39/f39/fn9/f39/f39/f35/f39/f32AgH9/f4B/f39/f39/f4B/f39/f39/f35/f39/f39/cHp3bWlmYYuZk5ORiYeEgX57eXZxa2trXmVyo6iv/wQF/wSi/wOcf39/f39/f39/f39/f39/f39/f39/f39+f39/f35/f3aGgX9/gH9/gH9/f39/f39/f39/f39/f39/f39/f35/e3p4dmlkV1yMnJePjoyIg354dHFvb2BjV3XBvI7Q/wRq9f8Dm39/gH9/f39/f39/f39/f39/f39/f35/f39/fn9/f35VloqFgYB/gH9/f4B/f39/f39/f39/f39/f35/f39/foZ7eXVzZF5Kd5mcj46MiIR9eXNxcGhiYFqf16aG0/8EfeH/A5qAf39/f3+Af39/f39/f39/f35/f39/f35/f39+f39+BZmfoZGHg4F/f4B/f39/f39/f39/f39/f39+f39/fn+RfHl3cm5bU3SfkpSTiYaCfnp3cGprZF5hm8afg8b/BFDR/wOZf4B/f3+Af39/f39/f39/f39/f35/f39+f39+f35/fv8C+IKJkqigo46Df3+Af39/f39/f39/f39/fn9/fn9/fn6dfXt3c25iWHqTmZaNjIiEfXh0cm9kZl9ik66WkZezoy2AgH9/gH9/gH9/f39/f39/f39+f39/fn9+f35/fn9+/wL3fn+Ag4u8xYuAf3+Af39/f39/f39/f35/fn9+f35+fqp+e3hzb2pUepmakpKRh4J+enJsbGphZV6UoZmQhoeGeICAgH+Af4B/f4B/f39/f39/f35/fn9+f35/fn5+fn7/Avp+fn5/g7DWjIF/gH+Af39/f39/f39+f35+fn5+fn19u3x+eXRuaVt5n5SWlouIhH54dG9maWJhZJGemYmGg4FygYGAgICAgH+Af4B/f39/f399fXt/f4B/gH5+fn5+ff8C/X5/fn6Cps2SgYCAf4CAf39/f35/fn5+fn59end5eXv/A+hhenx2bmhgeZyXnJCOi4Z+dHFvaGRnXGeLoJWJhYOATIKDg4OEg4KCgoB/gH9/f396Z2NugoSEi5yIfHx7e3oTf39+f4CPtIyDgoKBgYCAf39+fn19fHx7fHt6fH5+f/8EVS9HeHhuaGN6mJuakZKQln1jbGxsYGZcZoyhkYiFg4Ajf4CAgIGAgYSJgoGBgIB/fmpBd4SCfn6KqYR8eXd4ek1+f4CBgX12hoqFhIODgYF/fn58e3p6eXNzf62ihoCA/wSOHyhxeG5nZXuXnJiWmZb/BNV//wQOXWdsX2VdZYyhj4mFgoAhgH9/f4B+f2ldgISCgoF/f3Z1goaCfX15X2hzbm1wdsJ1d4eIiomFjI2GhoSEgoF/fn17enl4dnBwf7qng4B//wSQICZwd25oZHuXnJmUl5f/BNR//wQOXGdsX2ZcZYyhkIiFg4AngH+Af39/fmxWgYSEg4F/fnd1gYeCfX13V2BkZWBYU/8CxGZ1kJaQkpKIiYeHhoSDgn9+fHt5d3d2dnJ9raKDgH//BJAgJW92bWhiepmam5CRjph+Ym1tamJnW2aMoJKJhYKAMICAgH+Af35yW4KGhISBgH5wa4GGg319eGRgbWViW1f/AtRweoqTlJCLioqKiIaCgYCAfn19e3Z2dHR0fKmbg39//wSQHyNuc2xpXnqdlpqRjoqFfXZycWZlZl1ojJ+WiYWDgDqAgICAgH9/c2eDh4OBgX9+cGF/h4J+fHlsaWprY19Y/wLocHmNlpCMjYyMhoWDg4KBf359fHt5enVycnqnlYN+f/8Ejx8gbW5talh6nZaVloyHg355dWxoamJhYpSenI+IfX5GgICBgICAf3NvgoSEgYF/f29bfoeCfn16cHBtaGlgX/Vueo+Qjo6Pi4aGhoWDgoGAfnx7enl5d3hweZ6Vgn9+/wSIGSRqbm5nV3mXnZCRjouDfndxbm5oYmZnj6fKr3BebE6AgYGAgYB/dXCDhpR5gYp/aVF7g39+fXt1cXBsZmhd53Z8iY+PkYuIh4iGhoSDgYB+fHp5eHh2dnZ7lJaCfn7/BEIZU3Byb19adZeXmI2Kh4N+eXVza2doX5SQlf8EEv8Eo4YeCBiBgYGBgYGAdXKEi5mT25R/fVcJWnN+fX16cG9vaWRp1nZ8ipGSi4qJiYmMhoGCgH98fXx6d3Z1dXV6lJaCfX7iTnR2dGldUHeclpKRjoWCfnt1bmxsYWSToY7/BB3/BM+2Sv8ER/8DdIKBgoGBgX95coaNkvP/BMmdf35d/wP2/wNmZ4B+e3pybW1uZGbUdXyMko6LiouKi4iHgoKBf3l6fHt7d3RzdHmUl4B+faF2eHdvZF9SiJ2VkJCOhYF/e3Rvbm1iYmGYnv8Dz/8EpNlgBv8DfoGBgYCAgX97eYSMkv8ENf8E95uAflz/BCP/A45meHZ1dHRva2xsY9F0fI2Ri4yMjIqHjoyDgYF+dXZ7e3l5eHJydo2Xg39+jHp4c2lmZIeVlJWOioiFgn56d3V0amlrX2R9wf8D7f8Ehp8q/wOEgIGAf39+fn6AhJCQ/wQ8/wT6mn9/Xf8EK/8Dn2d4c3Jyc3Nram1nznJ9joyMjY2MiLbTj4B/fnxMOXV5eXl4dnByeYiOjYKCenJua3KHkpeQjYyLiYaBfnp2dHJycmZpa2B3tNLLlgCAfHp7foOGhYWGko//BED/BPqaf39d/wQv/wOpZXd4cXFxcnBpam7Gd3yKjI2Oj4iQ/wQa+IyAf398O/8DxGV3eHh3d3NwcXR8iJKSc3Fwd4mTloyNjY2KhIKBfnx6d3JxcXFraWxlc6CTrl91e4GHi42Jh4aHkI7/BEH/BPibf39d/wQy/wOyZHZ3dXBwcXJqaW3EeH2HjY6PjImX/wRA8Y9/f399Ov8D0GN1eHd2dndvb3BzeYqfc3N7ipKUi42NjYqFhIGBfnx7eXdxcXFybWpsa22Hk4Z4h4uOjo6HiIeHiIz6/wTmn4B+Wv8EKAhrdnd2cW9wcW5nbMR2fYiNj5GIipv/BEPwjn9/f308/wPVZnR3d3V2dnJub3F2gJl2fYqRk4uLjI2NiISCf4B+fXt6eXRxcnJ0bWttbmuBloCKjY6Qi4iIiIiGicn/BJSbgH9f/wQCLXJ1dnZ1bm9wcWZrw3Z8iI6Pj4mKnP8EQuqOgH9/ez3/A9dpdXd1dXZ1dG5ucXV/jH6KkJKLiouLj5OehnVofH99e3t5d3Nzc3N1bG1vbm2YgYqOj5GIiYiJiIeHj7eMf39wRWZ0dnV2dW9ub3FoasN1fIeOkY2Jipnx4oeAf398QwFud3Z1dXV1dW5ucHV/iYiPkIyJioqMlty3gmMcbn59fHt6eHV0dHR1c21vcG6KgYqOkJCIiYmJiYeFhIaBf317d3J2dXV1dXBub3BqasN1e4aOkI2Ji563tIqBf4B7V0ZyeXZ1dXR1dW5ucHd/jI6OjoiIiYqY0+2qfFf/A/JefHx9fHt4dnV1dnV2cW9wcn2BiY+Qj4iKiYmJiIODgYB/fXx7dXZ0dXV1cG5vcGts/X9/f39/f39/f39/f39/f39/f39/f39/f39/f35/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/f39/fn9/gH9/f39/f39/f39/f39/f39+f39/f39/f39/f36Bf39/f39/f39/f39/f39/f39/f39/f39/f39/f39+f36Af39/f39/f39/gH9/f39/f39/f39/f39/f39/f39/fn9/f39/f3+Af39/f39/fn9/f39/f39/f39/f35/f3+Bf4B/f39/f39/f39/fn9/f39/f39/f39/f39/f39+f35/f3+Af39/f39/f3+Af39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+BgH9/f39/f39/f39/f39+f39/f39/f39/f39/f39/fn5/f39/f4B/f39/f39/f39/gH9/f39/f39+f39/f39/fn9/f4B/f39/f39/f39/f39/f39/f35/f39/f35/f3+Df39/f39/f39/f39/f39/f35/f39/f39/f39/f39/f3x/f4B/f39/f4B/f39/f39/f39/f39/f39/f39/fn9/foB/f39/f39/f3+Af39/fn9/f39/f39/f35/f39/fn+Ef39/f39/f39/f39/f39/f39/fn9/f39/f39/f39/f3t/gH9/f3+Af39/f3+Af39/f39/f39/f35/f39+fn57hH+Af39/f4B/f39/f39/f39/f39+f39/f39+f39+f3+Ff39/f39/f39/f39/f39/f39/f35/f39/f39/f39/f3p/f4B/f4B/f39/gH9/f39/f39/f39/f358enx7ent3nX9/gH9/f3+Af39/f39/f39/f39+f39/f35/f35/fn+Hf39/f39/f39/f39/f39/f39/f39+f39/f39/f39/f3h/gH+Af3+Af39/gH9/f39/f39/f39/f3hbYXV2cnaD6IB/f4B/f4B/f39/f39/f39/f39/f35/f35/fn9+fn2Mf39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/f3SAf4CAgH+Af3+Af3+Af39/f39/f39+fFYccoB+fX+A/wOPgICAf4B/gH9/gH9/fn59fXt+h4F/fn9+f35/fn58dpl/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f39/bnl7gYOCgoGBgICAf4B/f4B/f39+f35rBj2phn+Af3//A4eBgICAf4CAgH+AfXRvb25xbXe0pYeAfn5/fn59fnpit39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f39jZmB5g4WGh4iIiIiDg4KBgoF/f39+fEL/Apiks4aAf39/8oSCgoOBgoCAgIB6QFR6fn98UnrFvKCCfXx8fHx7dmjNf39/f39/f39/f39/f39/f39/f39/f39+f39/f39/f0RvYXF+f4B/gIGCg4SHhoaan4B/f357PP8Cg7q1h4B/f3+qg4WFhoOCgoKDgnxRbYCAf31PYX6v0YV8fHt4eHl6fvd/f39/f39/f39/f39/f39/f39/f39/f39+f39/f39/BYSAf39/f39+f39+f35+fpmagX59fXo8/wJo2LeGf39/fhF4f4WKjY+MjLSggnF7gX93eVRjen6Ke3VtcHN5haXD/wOdf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f/8CuMOmiICAf39/f35/fn9+fnp4fX17e3hHMcSvhHx9fHz/AkpOapqspZyXncWph4CCgH9ManNzdnV1a2doWVttqMzc/wOdf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f/8CntusioCAf39/f39/f35/fnt5fXx7enhybX6BdXR0dXcmWWqeqpyclZS8qIOCgoB+S25+endxcXBvYmRZbqC+0P8DnX9/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3//ArLQqYuAgH9/gH9/f39/f36Agn17enl4d3Z2d3Ftbm9oXVxyn56glJKYsKCEgoKBfk9ygHl3d3VsbG1iYXCStcP/A51/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39//wLFxKiLgIB/gH9/f4B/f39/goV+fXx8eXZ0dXR1c2trbWBleZWjlJWVjrGYhIOCgX1UeIB4dnZ0c25paWJtkai7/wOdf39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8C1LyoiICAf4B/gH9/gH+AgIaIf3x8enp6eHNzcnNzaWtqZHmal5eWjY+qmYWEgoF9Un6Ae3h0cnJxbmZob4yfsf8DnX9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AuS0p4WAf4CAgIGCgoSDhIODgX18e3p6eHh4dXBxcXJpZ259j5mYjo+SoZyGhIGAfk+AgXp5eHRwb3BrZXCIn6f+f39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8C9KqhhICBgoOFhoaGhYSDgYB/fHx6eXl3eHZ3dW9wb3JjbX2Tm5CQkY+fnYKCgYB+UoOAenh4dnRubW5pbYeZmP8DnX9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AwCYk4qJhoiIiIiHh4SBgYF/f319fXp3dnZ2dnV1bW5wamx8lpSRkpGLoZiDgoGBfVeDgHl4dnZ1cmttbm2Hj47/A51/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39//wMHkZCSiomJiomKhoODgoGBf399fXx7enh1dHV0dXNsbmxufZORk5SLkJ6PhYSDgX9kfX14d3V1dHRua2xzhIuN/H9/f39/f39/f39/f39/f39/f39/f39/f39+f39/f3//AxCSk46KiouLioWFhIODgoCAfn19e3t6eXlzc3N0dG9taXN+jJOVj5KliHuBhYWEgXN5fXt3dXNzc3RpanKEjY3yf39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f/8DGZSTiouMjIyGhYWFhIOCgYB+fXx7enl5eHhycnNzc2xmcn6NlZaVs6d+XXWDgoKBfX18enp2c3Nxcm5pcYSPjud/f39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/BpWOjIyNjYeHhoaFhYSCgYB/gn14dnl5dnZ2cXFycnFicX6Ompv2/wRSoWH/A9I7gIOBgH99fHp6e31xZ29xaHGFkJDcf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fw+VjIyNjoqHh4iGhoaEg4GAhaeUeFNednNzd3NwcXJzYHB8kae9/wRQ/wTamlj/BBMFeYOBgH99e3t5f4Z2XGpxaHGGko3Xf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fxeSjI6OjoeIiIiHh4aEgYGBmf8EYaV8OwNmc3J2dnBwcHNhbnyUrtb/BIb8jVP/BBwBdoOCgH98fHp7iqaBVkZkaXGHk4vTf39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/fx6PjY6PjIiIiYiIiIWCgYKCq/8Elqt9PP8D11dydHV2cm9wcmFtepSs3/8EeOSNTv8D9SR7g4KAf3x8eoDE95Vc/wO6EmRwiZSKz39/f39/f39/f39/f39/f39/f39/f39/fn9/f39/f38jjY6PkImIiYmKiIeDg4GCgqL/BImnfkX/A91VcXV1dXVub3JfbnuSrO3uvIFN/wO/UoKDgoB/fXt9jv8EPP8Ew5ZhE/8DpB1miJGKzX9/f39/f39/f39/f39/f39/f39/f39+f39/f39/f38mjY6PkIiJiomKiYWDg4KBgI/gnYBXLVJtdHV1dW5wcsh/f4B/f39/f39/f39/f38vjZ2Uk5mowYtUQFNoY2R60n9/f39/f39/f39/fn9/f36Af39/gH9/f39/f39/f387iZaVoK3DvYtXPUFQYmaDuH9/f39/f39/f39+f39/f32Af4B/f4B/f39/f39/fn9aio6fprW5qIleT0lQX3eKc39/gH9/f39/fn9/f39+f3uAgICAgH9/f39/f39/fn97jJiZqaSlmIRuZFRcZHWBTX+Af39/f39/f39+f39+fnmBgIGAgH+Af39/f35/f36miZCal5mZiYJ4bmVrbG93OoCAf4B/gH9/fn5/fn5+fniAgYCBgIB/gH9/f39/f4C7io2RioyLiIF5dnN0dnFzMYCAf4B/gH9+f35/fn5+fneAgIGAgICAf4CAf4CAgIDEhoiJh4SEgn9+e3p6d3V3M4CAgH+Af39/f35+fn5+foCAf3+Af39/f39/f39/f387cpKjlZaUjoFxYWZkWme0rn9/f39/f39/f39+f39/fn6AgH9/f4B/f39/f39/fn9HdYubmKWhooNmVlhmYJDKVn+Af39/f39/f35/f39+f3yBgH+Af3+Af39/f35/f39deo2SpaOtoodiV1NdeZqmOX9/f39/f39/f39/fn9/fniCgYCAgIB/f39/f35/f356hI2Zm6egm4JvXl5idoaPNIB/f4B/f39/f35/fn9+fnaCgYGAgICAf39/f35/f36ih4qSnJSVkYJ0a2tub3h9NoCAgH+AgH9+f35+fn5+fnaBgYCBgICAgH9/f39/gH+5hoqPjouKh4B7dnR2c3N3NICAgICAf39/fn9+fn1+fneAgICBgICAgH+AgICAgYDAhYeJiYSDgoB9fHp5dXZ3OYCAgIB/gH9/fn9+fn1+fn6AgH9/gH9/f39/f39/fn9ZZmyUppeWjX5uZWVUbaD/BC3/A5x/gH9/f39/f35/f39/fn97goB/gH9/f4B/f39+f39/YWdzjJ2ZoY5/cltjbYLY5P8DnH9/f3+Af39+f39/f35/fniDgYGAf3+Af39/fn9/fn9pdHqNl6SZl4NpZF10obWt/wObf4B/f39/f39/fn9/fn9+dIKCgoGAgH9/f39/fn9+foJ9hI2YmqCPgnRkZXaKl5QUgICAf4B/f39+fn9+fn5+c4KCgoGBgIB/f39+f35/fqiBhIqTmo+LgXdxb3F6gIAugICAgICAf39+fn5+fX5+dYGBgYGAgYB/gH9/f3+AgLiDh4qPjIiFgXt4dnV0d3g3gYCAgICAf39+fn59fn1+doCAgYCBgICAgICAgIGAgryEhoeIh4OCgH17e3V2d3k+gICBgICAf39+fn59fn1+dIeBf4B/f3+Af35/f39/fnF0WluVqJeLfXBhV0zJ/wP+/wSp/wObgH9/f39/f39/f39+f35/cYeDgYCAf39/f39/f39+fnZxYmqLopmUgWZkV4nL/wQt1P8DmoB/gH9/f39/f35/f35+f26GhIOCgH+Af39+f35+f359cnN1jZWbj4BtZXCOwsek/wOZgH+Af39/f39/fn9+fn99boOEg4OBgX9/f39+fn9+fZd1eoGMl5COgXNud4acn4sCgYCAgICAgH59fn5+fn1+cIKCg4KCgIF/f39+fn9+f7F9f4SJj5OLgHlwc3yDhYEmgYCBgICAf39+fX5+fX19dYGBgYKBgYCAf39/gH+AgLuBg4aJjIqEgHx6dHZ4eno6gIGBgIGAf39+fn19fH19d4CAgIGAgYCAgICBgIGCgriEhIWHh4WCf317eHZ4eHlFgIGBgIGAgH9+fn19fH19Sp2NhICAf4B/f39+f39+foh1a0hPraCUfWVoU3Dy/wRQ/v8DmYCAf3+Af39+f39+f35+flGWioeEgYB/f39/f35/fn2SbmpXa5ihkIFqXGKa+P8EWLj/A5eBgH+Af39/f35/fn9+fn1WjoqIhoKBf39/fn5+fn59pWlrbniPlpCAa2l3otXDkv8DlIGAgIB/f39/fn5/fn5+fV6Jh4aFg4GAf39+f31+fn24c250gI+RiH92b32XpZuH/wOQgYGAgIGBgX18fX5+fX19a4WDg4ODgoCAf35+f35/f8F6en2CiIuIgHh2fIOIhoAkgYGBgYCBf35+fX19fX18dYGBgYKCgYCAgH9/gICAgb+AgIKEh4mFgXp4eHp7e3s9gYGCgYGBgH9+fH17fXx9dn+BgIGBgIGAgIGAgYKCg7WCg4SEhYWDf3x6eHl4enlMgYGCgoKBgH9+fXx7fHx9/wMHiq64m4GAgH9/fn9+fn58rG9tV1StoZR8ZllIgMjhx/8Dk4KAgIB/f39/f35+fn5+exiSl6WVhYCAf39/fn59fnzAaWRgXqGdlX1kXVOS4tGs/wOQgYGAgX+Af359fn5/fn17OYmQmY6GgoB/f35+fX59fddmY2J0i6CTf2ZdcZ7DspD/A4uCgYCBgICAfXx9fn9+fX1OhouOioaCgX9/fn1+fn1+4W1tanaKkop/cmp8mJ6bhAKBgYCBgYGCfHx+fX19fHxlg4WIhoODgX9/f35+f4B/2Xd2d3yDiId/d3d9hYiFgCeBgoGCgoKAfn18e3x8fHx1gYKBgoKCgYB/gH+AgYGBx35+foCDhYOAe3l7fH19e0GBgoODhIOBf316enp7e311gICBgYGBgIGAgYGBg4ODsYKCgoKDg4F/fXp6enl7elSBg4OEg4SBf317enp6e3z/Av2AgrTShIGAf35+fn17e3z/BANFa1ldrqyXfGRNRHqykpBYgoKCgoGAf350d4OFf3x4CoOPrrSJgoB/fn19fX18fP8EGE5aU2uerad8VEpQhqqrhzKCgoGBgYB/fHh3gYR/eXcsh5WWnZCDgH9+fn19fn18/wQcZFFZbJSnpn1WUGKIq5qLF4OCgIGAgYN6eXl9f3x7elaCiI2QjoSBgH5+fX5/fn//BBBxYGVyiJaWfmVnbI6SjoUZgoGCgoKCgH19fHx7enl6aoKEh4mJg4GAf35+f4CBgPV1cXB4gYmJfnNze4KFg38vgoKDg4WGgn96eHh5e3t8dYGDg4KCgoKAf3+AgIGCg81+fHx9gIKCf3p6e31+fXxGgoOFh4iHg4B7d3Z2eHp7dYCAgYGCgYGAgYCCgoOEhKyBgYGBgYGAfn17e3p7e3tdg4SFhoODgX99fHt5eHl6/wL6f4KOrIuEgn99e3l1iISA/wSDBzlaZq6r+37/A9hOQHeqjYIogICBfX+DgHdLgoCPeXN6bn+GlamNioN9eHl7fIKEgP8EazwxTGqovNF+JTlRdZuRgi6CgIB9foN9eGd6gYV7dnpkgYmXmY6Ig357e3t+goKB/wRQW0pMZJu2r35KRVR8kpKFI4KAgICChYeEanF4ent7fW+CiYqMjIiFgHx8fH6BgoL/BDBrZVdth6GafmFaZ4COhoIig4SHg4aIiXx3c3VyeHd6eoGDh4mKh4GAfn1+gIGCgv8EDXlya3KAi4t+cG53gIKBfzaCg4WJjJCIf3hvbnN3enp5gYODg4SDgYB+fn+BgoOE0X17ent+gYF+enl7fX19fUyEhomNiYiFgHp2dnFzd3lzgIGCgoKCgYGAgIGDhISFpYCBgH+Af39+fHx7fHt8fGeEhoWFhoWDgHx5eHl6d3j/AtVrip2akY2HgHlyb2+xm4H/BJ8BJllhrav+fv8D104/d62VeSyBgIBwX7JddW+Fe1pPSWP5c4ebkpOQh354c3F7nJCD/wSLOSFDZai6038kOld3mY+FIIOBfnZ6kIhtiWRja2Jmebp9hI6Vk4iEf3t4eoCGh4T/BGhcQUJfmbeufkpFWISWi30Xg4GAgIaZn31kZGdqZ3B8o4CGjIqMioWAend6f4OFhv8EQmleVmeFoJp+YltshYmDfR6FiIeHkaCUgm9eZmdtdnmHgYSJjIyGgn17e3yAgYOD/wQUeHRocH2Ki31wcHiAgYB9OYOGi5OXk5KBcWlpZW92enyCgoSFhoWCfnx8foCChIXOfXp5eXyAgH56eXx9fX19VYaKjouPj4uBdm9vcnFyd26BgoKEhIOCgH+AgIOEhYWagX+Afn9+f319e3x8fHx8dIWEhoiJiIaAenZ1dnh5ef8C8GaWoZuXk4V8c3ZtaaeRgP8Env8EHSNRVqyslX1lTkSSrpJ2OIKCgXOFnWyCYn1faFlTTvFwjpSZlpCGfHZ1cXaVjYP/BIg4HT5jnqmlfVZMYKDDimQKhYN/eomtsoREWlRXYFlv0HyHk5iQkIl+dXJzfIWHg/8EZFxAQFqPpaR9WFZxqaWHav8DVoWFhoedwLOFU0NOWV5mcbqChIyTl4qEe3ZtcnyEhof/BEBnXlRngZKVfmhrfY6QgXUSiIqJlqm1noRmTlFZYm55i4OIj42NjIN6dHR4fYCDhP8EEnhzZ298hoZ+dXV9g4N/ezqFi5San6CUg25mWWNjcHh7goSHiYqIg314d3t+goWGwX15eXl7f39+e3t8fn19fGGJjouRl5GJgXdzZmtxcnRngoOEhoWFg4B+fn+ChIKDkoCAfn9+fn1+fH18fHx9fH+EhYiLjIyFgHt0cnN1eHn/AxBykKGXkZeIfnBybnCUkH//BGUCOU9SqaOSfWllP77/BFSs/wPv/wNnhYODd5il/wQ/jBcHU3BfVVvTd4uelpeYhn10a211jIyB/wRZNTNDWKOak3loZWfp95Y3/wNjh4SCgprs6ZAvCSpcWV9lzX6Plp6elYl0bGxodYCGg/8ER1JESGSGmpR9ZWmLx7uMXv8DYYiIjo+83ciLSSopSV9na6yDipebnpeEdmRlbnKAhoj/BChpXlppf46IfXRzjZycg24FiomSqLq+pYdfRkFMX2h2ioeLjZSZi4R4cmdweH6ChfB4bWtze4OCfnl7goaFf3k+iJGanqemloNxWVtYZml0dYSHio6NhoJ9eHZ2e4GFh618enl6fH5/fXx8fn5+fXxujImPmJaRjYJ1bW5lbHN2X4OEhoiHg4GAfn1/gIKCgomAf35+fn59fnx9fXx9fXyIhYeJjY+HhIB7eXJxc3Z4/wMscJWcmJqWiHpvc2xpkZF9/SFjSGiopIt+bVtJpP8EUv7/BEL/A3mGgoF9jff/BPuOC/8DpEBoYFhaz3iQmKquqIhtU2RoboWLgf8EDTpJVG6fmJJ2bmJq7f8ETrw4/wNwiISDh7X/BFX/BN2PKv8EBQdPWVpyv4CMoKm1q4VoVFFoa3yEhP8EElJTV3eIkox5bXCNx8aaXv8Da4mMjqHO6NKISB8dP1xjc5yGlJerop+EcVlbYHF9gYP/BApnYGhwhoyBe3J5k5yghnMHh42dqr/BrYVkRTxGVmx6f4WMlZqVk4V0aWtncnuChdVycHN4foKAfHp9g4eFgXpHjJaWqaOnlYRuYFZZY29wa4aKjoyKiIN7dnZ4eoCDhJt8e3p8fX5+fXx9fn9+fX18iIuSmpKUjoJ0bGxraXB2XIWGh4aEg4J/fn1+gIGCg35/f35+fn5+fX19fX19fHuThoiKjouHhIB7eXdwcnV3/wNEc5CcofrPgmD/A7Nib2dwj4qXZ155p6Gah31sZVpbuf8EB4L/A3SCfIiKkv3/BQOMEP8DvEZfY1ZjxnyMor7fwIVjGkRna3KDh8pNZ3WYm5mIeGtoaI/ayXD/A26Cg4uSvv8EaP8E6JEt/wQaDFBdWnS0gZKkvsSwhmVAQlVscn+G3VtieIyXkYB3a257qLmed/8DcIiNkazM68eITCgdP19qeYyKj6OqrZ2HalxOWWl5f4TUam9yho2GfXdydYaWmI55G4iPoq29vaeGZkdASF5se3KIkZiWnY+Cd2hjbWt5gIexdXZ6foOBfnp6e4GFhYF8V4+SmaaloZWDb2ZWYGFvd2GIjIqLi4mCe3V0d3t+goSKfHx8fn5/fnx8fX5+f318iIiNlJWRk46CdW1scGpvdFyGh4WEhIOBgH1+foCAgoNzf39/fn5+fn19fX19fHt8noaIi46HhoSAfHl3dXJ0dv8DUnWOpaX/BF/ZgVf/A9NYZmxeapGTaYSjnKGPgHt1amNgYIS0R3SVnpGT5P8E2ZEa/wPATGZfZma2f5Gi0PTAhWAMMV1rZHCJoGiFlp6ok3BydGhob4WeqA98jJeauPrzizkDI05baoGig5Opx8mpiF89OVFncXmEqmp8kKWckG9rb2tvgZuajRKGjZasxNa/i1Q1KUdfd4d1h5Slr6egg2xXT1pidX6Er295iJGSh3dvc296iZCKgjiJkZ+ttbOmhGhRR09kdoFhipSQmZmMgndtYmpwdoCHlHl8f4SFgnx4eHd9g4SBf2mQjpmhoZ6Qg3NqW2ZjcHdhioiJiouIgnt1dXZ7foGEe319fn+Af358fHx8fH59fJaJjZORkJCLgXdxb3Bwb3RchoSEhISDgX9+fn6AgYKCan9+f39+fn59fX57fHx8fKiGiYqLhoWDgH15eXdzdXb/A15yjqSr/wRVyoFh/wPaXGRqYGSAiYShmKfWpCdrd3NmaGFnaoqCm5yUlKfNjU00W2pbaH+gfpCi0OS5g14eOFxoZmiBkH+WnLjFlkhRcnBoa25ylFd/k5mbqsnJjFEsQldeb5aPgY6wwL6hhWVEQFRicXSEjnyMpKuqiWZWbG1sdH2FkUqEjZipt8CuiVpEQVRnf5ZgiJefrKCcgmxcVF5hcn2EjnqJlZaWh29qbm90fISIiFWJkZymqqybhGxdUlhqfIRei42Rl5SKgXhwZGtyeH+Gf32AhIaHgnt2d3R4foGBgIKLjZedmp2LgXdqZGtpc3hihoaIioqGgnt3dXd7foKDbn5/f4CBf319e3p6fH19fKSIjJKNjY2IgXl0cnRzcHVdg4OEhIODgX9/fn9/gYKCYn5/f39+f31+fXt7fHx9fLGHh4qIhYSDgH16enl1dXcBdYmgt8Kkgmg/Y2ZqYmd+hJqXnenskP8D+VN3c21sbWFjhYaYm5SVko+CcWRkal1lgah8kKO8u6eCZUdPXGdobHyIlJeyyMGLMERwcG1ucWdphYORl5qiop+Da1VcYWZ6n3ODkqqxqJ+CaFZOWmFvdYKFiJiqsp+FX1Jpbm5xdXl9coeMmKOlpqCHZV5RX26Lm1SKlpallpKCcGdbY2VxfIN6h5OWl5WDbmdubnJ3e3+BeomRl56inpeCcmFkX3B/iV2JiY+TkYaBeXFpbnR6f4NtgoeGh4aBe3Z3c3V7fX9+mYiMlJmSlI+CdW1scW11e2CFhoeIiIWBfHh3eXt/gYRjf4CAgYB/fnx6eHp7fH19r4iLj4uKiYaBe3d1dnZzdVyCg4SDg4KCf39/f4CBgoJaf39+f39+fnx8fHt8fXx9uYaHiIeEg4J/fnt7end2dzR/f39/f39/f39/f39/fn+Af39/f39/f39/f39+f39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f35/f39/f3+Af39/f39/f35/f39+gH9/gH9/f39/f39/f39/fn9/f4B/f39/f35/f39/fn9+f4B/gH9/f39/f39+f39+gH+Af39/gH9/f39+f39+f39/f4B/f39/f39+f39+f358gICAgIB/f39/f35/fn9+gIB/gH9/gH9/f35/fn9+foB/f4B/f39/f39+f35/fn57gICBgIB/gH9/fn9+fn5+gYCAf4B/gH9/f35+f359foN/f39/f35/f39+f35+fn58gICAgICAf39/f35+fn5+gYCAgIB/gH9/fn9+fn5+fot9fn1+f35+f35+f35+fn5/gH+Af4B/f39/f35+f35+gICAgIB/f4B/fn9/fn9+f4t/f39/f39/f39/fn9/f3+Af39/f39/f39/f39/fn9/f39/f4B/f39/f39/f39/f35/gH9/f39/f35/f39/f36AgH9/f39/f39/f39/fn9/foB/f3+Af39/f39/fn9/fn+Af39/f39/f39/f35/f36Af4B/f4B/f39/fn9/f35/foB/f4B/f39/f39/fn9+fn+Af4B/f39/f39/fn9+fn6AgIB/gH+Af39/fn9/fn9+fYCAgH+Af39/f35/fn59foGAf3+Af39/fn9/fn9+fn2AgICAgICAf39/fn9+fn5+foCAgIB/gH9/fn9+fX59foZ+f39+f39/fn9+f35+fn6AgICAgIB/gH9/fn9+fn59foCAgICAf39/f35+fn5+fY59fn1+fn5+fn9+fn5+fn+BgH+AgH9/gH9+f35/fn5+fn+AgICAf39/f39+fn9+f4x/f3+Af39/fn9/f39/fn+Bf3+Afn9/f39/f39/f35/fn+Af39/f4B/f39/fn9/fn+Af39/f39/f39/f35/f36Cf39/f39/f39/f39/f35/fYB/gH9/f39/f39/f35+fYF/gH+Af39/fn9/f35/fn6Df3+Af39/f39/f39+f39+fICAf4B/gH9/fn9+fn5+fYGAgH+Af39/f35/f35+fn6DgIB/gH9/f39/f39+f35+e4CAgIB/gH9/f35+fX19fIWAf3+Af39/fn9/fn5+fn2FgICAgH+Af39/fn9+fn5+eYGAgICAgH9/fn5+fX19fYp+fn9/fn9/fn9+fn5+fn6EgICBgH+Af39/f35+fn59eoCAgIF/gH9/fn99fn1+fpN8fX19fn5+fn5+fn5+fn+Ff4B/gH+Af39/fn9+fn5+e3+AgICAf39/f39+f35/f4x/f4B/f39/f39+f39/fn6DgH9/f39/f35/f39/f39+fICAf3+Af39/f39/fn9+eYV/gH9/f39/f39/f35/fn6Ef3+Af39/fn9/f39/f35/e4CAf4B/f4B/f35+fnx8e4eAgIB/f39/f39+f39+fn2Hf39/f39/f39/f39/fn9/eIF/gICAf39/f35+fHt8e4mAgIB/gH5/f39+f35+fnyKf4B/f4B/f39/fn9/fn9+doCBgICAf4B/fn58fHt8fYqAf4B/f39+f35/fn5+fn2KgICAgH+Af39/fn9+fn5+dIGAgIGAgH9/fn19fH19fY9+fn5+f35/fn5/fn5+fX6KgICAgIB/gH9+f35+fn59dYCBgICAgH9/fn59fn1+fpl8fHx9fX1+fn5+fn5+fn+If4CAf4B/gH9+f35+fn59eX+AgIB/gH9/f35/fn9/f4uAgH9/gH9/fn9/f35/fn2Hf39/f39/f39/fn9/f39/eIGAf4B/gH9/f39+dnV3daCBgH+Af39+f39/f35+fnuKf4B/f39/f39+f39/f39+d4CAgICAgH9/f357dXZ2d6GBgIB/f39+f36Af35+fXuOf39/f3+Afn9/f39/fn9/coGAgIGAgH+Afn55d3d2eZyBgICAf35/fn9/f35+fHyRgH+Af39/f39/f35/f35+b4GAgYCBgIB/fnx6enl4e5iAf39/f39+fn9+f359fn2Sf4CAgH9/f39/f35/fn5+bYGAgYCBgH9/fn17fHx7fJp9fX1+fn5+f35+fn5+fn6PgICAgIB/gH9+f35+fn1+cICAgYCAgH9/fn59fX5+f6B6e3t8fX19fX5+fn5/fn6Mf4CAgH+Af39/fn5+fn59dYCAf4CAf4B/fn9/fn+Af4aBgICAf39+fn+Af35+fXaUf39/f39/f39/fn9/f39/cH+BgoGAgIB/f39yGGp6hf2CgIGAf3x9fYCCgH59fHeXgH9/f39/f39/fn9/f39+bH+AgYKBgYCAgHxwSmh4gtSDgYB/f3x8fn+CgH99e3qaf3+Af39/f39+f39/f35/Z4CAgIGCgYGAf3tyYW95f7mAgYCAf319fX+Bf399fHudgH9/f39/f39/f39+f35/Y4KAgIGBgYF/fnt2bnR6fq1+f39/fn5+fn5/f35+fHydf4CAf4B/f39/fn9+fn5+Y4KCgICBgIB/fnx5d3l8fqp7fH19fn1+fX5+f35+f36VgICAf4B/gH5/f35+fn1+a4CAgICAgH9/fn59fX5+gKl5enp7fHx8fX59f35+f3+OgH+AgIB/f39/fn5+fn1+c39/gIB/gH9/f39/f3+AgHGGgYKBf2FjaYu4iH18d1fJf39/f39/f39/f35/f39/VWNwhomMi4uLg31CB6WAf/WFhYKBfmtqcoaejX55c2vCf39/f39/f39/f35/f39+THV3goaHiImIgnpQPHaAgeKEhoaAfHJyd4KNiIB7dna6gH9/f39/f39/fn9/f35/Sn19gYOEhYWHgHRhYWl7gs9/gYGCfXp3en+Eg398e3u2f39/f4B/f35/f39/fn9+S4GAgYKDg4ODfnRub3Z8gL59fn5+fnt7e31/f399fn6rgIB/gH9/f39/f35+f359VIGBgYKCgoGAfHh3d3t9gLh6e3x8fXx9fX19fn5+fn+egIB/gIB/f39/fn5+fn59Y4CAgYGBgIB/fn17fX5/gbV4eXl6ent8fH1+fn5/f3+QgH+AgIB/f39/fn5+fX5+cX9/f4B/gIB/f39/gH+AgQR/h4mNllt0eEWWtnd1e5D8f39/f39/f39/f39+f39//wMNk4p/f39+f5eFekBPqH17sH+FiYqHcm1ta5CafXh9he5/f39/f39/f39/fn9/f38KiIWCgoGBgomDeFJdg319xn+ChIaDeHVwd42JgH19f9p/f39/f39/f39/fn9/f34lgYGBgYGCg4WAdmhhc3yA0Xt9gIKBfHh3fIGCgH5/gMt/f4B/f39/f35/f39+f340gIGBgoGDg4J9d3F0c3uCznp6fX19e3l6e35/f3+Af7mAf4B/f39/f39/fn9+fn5GgYCBgoGCgoB9eXh4fH6BxXl5e3t8fHt6e3x+fn9/f6SAgICAf3+Afn9/fn5+fX1df4CBgYGCgX9+fXx9f4CCvnh3eHl5ent7fX1+fn9+f5KAf4CAf4B/f35/fn1+fn1wf3+Af4CAgH+Af3+AgIGA/wKURaGytteIgUVuaGNUVLPq/wOdf39/f39/f39/f39+f39//wK33p+CgH9/fn17dGxva2Juk2+FoK2mhHxXanNwanWbrf8DnX9/f39/f39/f39/fn9/f/8C8KeZh4GBf4GAfndpanJpdbB3gYyalIN5aWx4e3l+ipD1f39/f39/f39/f35/f39+/wMYjZCJgYGBgYN8eW1qcnZ9z3h7f4WHgnh1eHh7fYGGg9h/f4B/f39/f39+f39+f34lgoODg4KChIF8eHV2dHuA03p5fH9+e3h2eXt9foCAgcCAf4B/f39/f39/fn9+fn4+gIGCgoODg4J9eXl5fH6Bznh4enp7e3t7eXt8fX5/gKaAgH+Af4B/f35/fn5+fX5agICAgoKDgoB/fnx9f4GCwnl3d3h4eXl7fHx9fn5/f5F/gICAf4B/fn9+fn5+fX5xf39/gICAgYCAf3+AgYCB/wK4V6Our8GKgVJ0bWlUVJ/T/H9/f39/f39/f39/fn9/f/8CztSegYCAgYCJgHh0aWViYHlujKqxr4Z8Y2x1dE9mna3/A51/f39/f39/f39/f35/f3//Au+unoaCg4KBhX54dWpnamygcYGSppmJemxucHBteYqV+H9/f39/f39/f39+f39/fv8DEJOWioSFg4aAgXN0b2pwecl7foKJjIN2cXR2d3d9hYbaf4B/f39/f39/fn9/fn9+H4aGhoSFiISDfnhxdHh6f856fH+Bf3x5c3V4eXx9f4DBgH+Af3+Af35/f35/fn5+PoCCg4WGh4eDfnl2dnp9gdR3eHl7enp6eXt7e3t8fn6jgICAf4B/f39+f35+fn59XoCBgYODgoOBf319fn6AgMN6e3h3d3h5eXt7fX19fn+OgIB/gIB/f39+f35+fX5+c39/gICBgYGBgH+Af4CBgP8C32ecqrSuioFSe3NiYFSQvPJ/f39/f39/f39/f35/f3//AuvCloaIjIuIgnt0cXBnX2hucZWir6aNe190d2ddZ46g939/f39/f39/f39/fn9/f/8DA6SaiomNiYaHd3VwcGlib594hJ6anIR4amp0cWhxhZLsf39/f39/f39/f35/f39+/wMbmJKIi46IioF/dWxub2p0xn2Jj4qFfHVxcXR1dHl9gtZ/f4B/f39/f39+f39+f34mhYeJioyOhISAeXFrcnh90XmAg4OAeXV2eXp1dnh6frqAf4B/f4B/fn9/fn9+fn5GgYSGh4qGhoR/enh4dnuA0Ht4ent7eXd4eXp7e3x9fZmAgIB/gH9/f35/fn5+fn1ogYCBgoOEhIKAfXx8fn+AwHt6e3t3d3h5eXp8e319fouAf4CAf4B/fn9+fn5+fn52gICAgYGCgoGAgH9/gICA/wMDZp2mrq+BgV56cW1XXoKg9X9/f39/f39/f39/fn9/f/8DA6KflJWRiISAfHd1dFxkY3N+pKOtlH53aXNxbV9mgJfwf39/f39/f39/f39+f39//wMRnZmTlJSEhoGAd3BrZWlpo36WrqKFam9ydHRxa296iNt/f39/f39/f39/fn9/f34WkYuPlo6HiImEdWtqaG12w4OOmpKAb2Zyent4a213fsl/f4B/f39/f35/f39+f340hYqLjouKjI2EdGxubHR80X2DiYR/d25zent4d3Z0eauAf4B/f4B/fn9/fn9+fn5Wg4WHhIeIi4mBeHN0eHx/x3t8fH58eXZ3eHl6eXp7fJGAgIB/gH9/f35/fn5+fn1xgIGBg4SGhYSAfXt7fX6AvHp7ent7end4eHp6e3x8fYZ/gIB/gH9/f39+fn5+fn57gIGBgYKCgoKBf39/gH+A/wMXb5zJun9qgXR3eWRdVoGb539/f39/f39/f39/fn9/f/8DFKiZmpWMi4aEhW5scmFkZnaKt9jCXEdqdnx5dGBobIzff39/f39/f39/f39+f39/C5mVm5KOioqVkm5UaGJpcaORrL6oc0pab4KGdmhZcIDQf39/f39/f39/f35/f39+KomPlZGLjZSXkXBaXmxoc8OMnZyWeGFlb4OFeGpra3W1f39/gH9/f35/f39+f35/TIWIiomMjpeOiHZoYW12e8x/hIeFfXVzdXx+eHJydXiXf4CAf4B/f39+f35+f359bIGCg4WIjI+Kgntxb3R7fsR6fH19fHp6eHl5eXd4eXuIgICAf4B/f39/fn5+fn5+eYGBgoOFhoeFgX16e3x+f7Z6e3p6e3t7eHl5eXp7e3yBf4CAf4B/f39/fn5+fn5+gYCBgoGDgoOCgX9/f4B/f/8DL4Kl/wQf/wSk/wQf/wObe316fXtUSoCZ139/f39/f39/f39/fn9/fwmknJuRkJGHlepQFWNoYWt+lOX8yDoLUH6HoYZFQW+F0n9/f39/f39/f39/fn9/fyOOn5eMkI+Qr8JfL0lmZHKwmsHGpGA4TnSZm4JfSV1zvIB/f39/f39/f35/f39+f0OIjJCMj5KWrJxxS05jbnPGk5yijHVcYHmJjX5uX2ZymYB/f39/f39/f39/fn9+f2qAgoSJjJOTl490ZWFlc33IgIaIhHpyc3qAgHx2bW91iICAf4CAf39/fn9+fn5+fnyAgYKEiY2NiIN7dnJyeX+8e3t9fHt7ent8e3h3d3h5foCAgH+Af39/f35+fn5+foOCgYKDhYaHhYB+fHt8fn+ue3p6e3p7e3t6eXl6ent7e3+AgH+Af39/f35+fn5+foeBgYKCgoOCgoGAgH9/f38Gi73/BIPi/wQ+/wOqcX6C1swC/wNDeJPMf39/f39/f39/f39+f39/GZ6fl5STjYev/wSbXf8Dx1BqYGiFr+/3tSgEUoah0Ko8E0N6xX9/f39/f39/f39+f39/fjWMn46Rko+Nv9NpIjVfZHOzrsK9klo1UX+ktI9fQUZppH9/gH9/f39/fn9/f35/f2d9hImNkJKVr6NyUUxUb3jIkaCXh3FcY3ySmIVrYl9oiH+Af39/f39/f39+f35/foJ9foGHjJKQmZF3ZGZkcHzEgYWGgXhzdHyCgn54dG1weoB/gIB/gH9/fn5/fn5+foyAf4CDiI2IiIN8d3d1eX61ent8e3t6e3t9fXx4d3d3dn+AgIB/gH9+f35+f31+fo6BgYKDhIaFgoB/fX1+f3+oenp6ent7e3t8e3l6enp7dYB/gICAf39/f35+fn5+foyBgYKCg4KDgoCAf3+Af38Bi/ninQ88gYeD/wRs1zL/A8MUg8B/f39/f39/f39/fn9/f38ulZyUlZWJhpPWaThGY2Nrh8jZv4o8NF2DuvGyTx4aX66Af39/f39/f39+f39/f35ShI6Ok5OMjaq0ck1GUmpxt7Czo4ZaRV+GrrmaY05FVI1/f39/f39/f39/f35/f36DdnyEjJGPkaeWeWBWV2p5xpOYjoBxX2yAlZuHdGNmYnKAf4B/f39/f39+f35/fn+cd3h9hIuOjpSNe2xpbG98voCCgn53dXd+g4R/eXZ0b2qAgICAf4B/fn9+fn5+fn6dfn1+goaJh4aDfXl4enx/rXp6ent7ent8fX19e3l3eGyAgH+AgH9/f35/fn5+fn2XgYGBg4OEg4GBf35+fn9/pnp6enp7e3t7fHx8enp6enCAgICAf4B/f35/fn5+fn2RgoGCgoKDgYCAgH+Af39/"),a=0,f=0;for(let Te=0;Te<224;Te++){let Pe=Te<128?192:Te<192?96:336;for(let He=0;He<Pe;He++){let Ge=o.charCodeAt(a++);f=Ge===255?o.charCodeAt(a++)*256+o.charCodeAt(a++):f+Ge-127;let rt=4*(Te*336+He);r[rt]=r[rt+1]=r[rt+2]=f*(Te<128?32:16),r[rt+3]=15360}}let c=new Yn(r,336,256,ln,Ni);c.mapping=bs,c.minFilter=c.magFilter=jt,c.needsUpdate=!0,t.environment=c,t.environmentIntensity=.395,t.add(new Qr(16776183,12044001,.3));for(let[Te,Pe,He,Ge,rt]of[[-208,182,53,16775411,2.32],[-95,87,-175,14542847,2.45],[170,45,77,16768197,.5]]){let q=new eo(Ge,rt);q.position.set(Te,Pe,He),Pe===182&&(q.castShadow=!0,Object.assign(q.shadow.camera,{near:5,far:560,left:-210,right:210,bottom:-210,top:210}),q.shadow.mapSize.set(1536,1536),q.shadow.bias=-18e-5,q.shadow.normalBias=.22,q.shadow.intensity=.76),t.add(q)}let l=0,h=0,m=1,d=new is,x=!1,_=[];function g(Te){if(_[Te])return _[Te];let Pe=tu[Te],He=Pe();t.add(He.root),He.root.visible=!1,He.sweep={value:new kt(0,0,1,1)};let Ge=new Set;function rt(q){if(!q.isMesh||(q.material.wireframe=x,q.castShadow=!q.material.transparent,q.receiveShadow=q.castShadow,Ge.has(q.material)))return;let de=q.material;Ge.add(de)}return He.bind=()=>He.root.traverse(rt),He.bind(),He.layers=He.root.children.slice(),_[Te]=He}let p=new ns(-245,245,245,-245,.1,520);p.position.set(0,290,0),p.up.set(0,0,-1),p.lookAt(0,0,0);let A=()=>new Xn(512,512,{depthBuffer:!0}),S=A(),T=A(),D=new $i({color:16777215,side:rn}),w=new $s,F=new ns(-1,1,1,-1,0,2),O=new Bn({depthWrite:!1,uniforms:{src:{value:null},dir:{value:new Oe}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D src;uniform vec2 dir; void main(){float a=0.,d=0.;for(int k=-12;k<=12;k++){float q=float(k);float b=exp(-q*q*.022);d+=b;a+=texture2D(src,v+dir*q).a*b;}gl_FragColor=vec4(0.,0.,0.,a/d);}"});w.add(new tn(new Qi(2,2),O));let C=new tn(new Qi(490,490),new $i({color:5652528,transparent:!0,map:S.texture,opacity:.24,depthWrite:!1,toneMapped:!1}));C.rotation.x=-Math.PI/2,C.renderOrder=-10,t.add(C);function M(Te,Pe){let He=(.95+1.6*Te+(Pe===3?1.4:0))/512;C.visible=!1,t.overrideMaterial=D,e.setRenderTarget(S),e.render(t,p),t.overrideMaterial=null;for(let Ge=0;Ge<2;Ge++)O.uniforms.src.value=Ge?T.texture:S.texture,O.uniforms.dir.value.set(Ge?0:He,Ge?He:0),e.setRenderTarget(Ge?S:T),e.render(w,F);e.setRenderTarget(null),C.visible=!0,C.material.opacity=.194-Te*.046,C.position.y=[-22,-13,-21,-70][Pe]-Te*[52,42,55,9][Pe]}let N=null,Z=-1,z,ie,ce,ne=(Te=1)=>{l=i.clientWidth,h=i.clientHeight,m=Te,e.setSize(Math.round(l*Te),Math.round(h*Te),!1),n.aspect=l/h,n.updateProjectionMatrix()};function Ie(Te,Pe=null){let He=Pe||nu(Te),{i:Ge,e:rt,u:q,j:de,blend:W}=He;ie=He,z=g(Ge),z.finish(!!Pe?.solid);let ae=pf(Ge,Te,rt);if(Pe?.view&&(ae=Pe.view.slice()),!Pe&&de>0){let $=pf(de-1,Te,1),Q=pf(de,Te,1);ae=$.map((Ee,ge)=>lr(Ee,Q[ge],W))}let[U,X,se,re,Y,v]=ae;if(ce=ae,_.forEach(($,Q)=>{let Ee=!Pe&&de>0&&(Q===de-1||Q===de);if($.root.visible=Q===Ge||Ee,!$.root.visible)return;let ge=Pe?.part;$.layers.forEach((Ce,E)=>Ce.visible=ge==null||ge<0||ge===E),$.pose(Ge===2&&ge===6?0:Ee?1:rt,Ee?Zc(Q,Te):q,Pe?.driveTime??Te,Pe?.axis),$.root.updateMatrixWorld(!0),$.bind(),$.sweep.value.set(1.22-1.44*W,Ee?Q===de?1:-1:0,i.width,i.height)}),Ge===3)for(let[$,Q]of[[5," servo assembly"],[6," adaptive trigger"]])for(let Ee of["L2","R2"]){let ge=z.layers[$].getObjectByName(Ee+Q);ge.visible=!Pe?.unit||Pe.part!==$||Ee===Pe.unit}if(Pe?.part>=0){let $=Pe.unit&&Ge===3,Q=$?z.layers[Pe.part].getObjectByName(Pe.unit+(Pe.part===5?" servo assembly":" adaptive trigger")):z.layers[Pe.part],Ee=new Vn().setFromObject(Q,!1);if(!Ee.isEmpty()&&([re,Y,v]=Ee.getCenter(s).toArray(),se=(Ee.getSize(s).length()*1.09+3)*Pe.scale,$)){se=(Pe.part===5?34:36)*Pe.scale;let ge=se*.035;Y+=ge*Math.cos(X),v-=ge*Math.sin(X)*Math.cos(U),re-=ge*Math.sin(X)*Math.sin(U)}}se*=Math.max(1,(Pe?.part>=0?1.1:[1,1.57,1.35,1.285][Ge])/n.aspect);let V=new Jc(re,Y,v),fe=se/(2*Math.tan(Math.PI*n.fov/360));return n.position.set(Math.sin(U)*Math.cos(X),Math.sin(X),Math.cos(U)*Math.cos(X)).multiplyScalar(fe).add(V),n.lookAt(V),n.updateMatrixWorld(),C.visible=!1,X>.1&&!(Pe?.part>=0)&&!Pe?.wire&&(!Pe||Pe.shadows!==!1)&&M(rt,Ge),e.shadowMap.needsUpdate=Z!==Ge||!Pe||!N||N.some(($,Q)=>$!==[He.e,He.u,He.part,He.solid,He.wire,He.axis][Q]),N=[He.e,He.u,He.part,He.solid,He.wire,He.axis],e.render(t,n),Z=Ge,He}function he(){let Te=z.root;return(z.anchors||(Z===2?["Slotted wheels","LED and sensor"]:["R2 adaptive trigger","R2 gear train"]).map(He=>Te.getObjectByName(He))).filter(Boolean).map(He=>{let Ge=He.getWorldPosition(new Jc).project(n);return[251+(1+Ge.x)*389,70+(1-Ge.y)*268.5]})}function De(Te,Pe){d.setFromCamera({x:Te,y:Pe},n);let He=d.intersectObjects(z.layers.filter(de=>de.visible),!0),Ge=de=>{for(let W=de;W;W=W.parent)if(!W.visible)return!1;return!0},rt=He.filter(de=>Ge(de.object)),q=rt.find(de=>de.object.material.opacity>.26)?.object||rt[0]?.object;for(;q&&q.parent!==z.root;)q=q.parent;return z.layers.indexOf(q)}function Le(Te){x=Te,_.forEach(Pe=>Pe.root.traverse(He=>{He.isMesh&&(He.material.wireframe=Te)}))}return{scene:t,cam:n,r:e,models:_,render:Ie,resize:ne,points:he,pick:De,mesh:Le,view:()=>ce.slice(),getRatio:()=>m,defaultView:(Te,Pe)=>pf(Te,Cn[Te]+1.8,Pe)}}var ri=[{title:"Atari CX40",short:"CX40",brand:"ATARI",date:1977,action:"\u6447\u6746",q:"\u4E00\u6839\u6447\u6746\uFF0C\u600E\u6837\u5206\u8FA8\u56DB\u4E2A\u65B9\u5411\uFF1F",core:3,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u91D1\u5C5E\u5F39\u7247","\u5341\u5B57\u62E8\u67B6","\u63E1\u6746\u4E0E\u9632\u5C18\u7F69","\u900F\u660E\u4E0A\u76D6","\u5F00\u706B\u6309\u94AE","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u673A\u68B0\u56DB\u5411\u6447\u6746","4 + 1","\u63E1\u6746\u5411\u4E00\u4FA7\u503E\u659C\uFF0C\u5E95\u4E0B\u7684\u5341\u5B57\u62E8\u67B6\u8DDF\u7740\u6446\u52A8\u3002\u72EC\u7ACB\u7684\u7EA2\u8272\u6309\u94AE\u8D1F\u8D23\u5F00\u706B\u3002"],["\u5206\u79BB\u5916\u58F3","\u6CBF\u7AD6\u8F74\u62C6\u5F00","8 \u5C42","\u62C9\u5F00\u5916\u58F3\uFF0C\u627E\u5230\u9632\u5C18\u7F69\u4E0B\u9762\u7684\u91D1\u5C5E\u652F\u70B9\u3002\u5341\u5B57\u62E8\u67B6\u7684\u56DB\u7AEF\u5206\u522B\u5BF9\u51C6\u7535\u8DEF\u677F\u4E0A\u7684\u56DB\u679A\u5F39\u7247\u3002"],["\u62E8\u52A8\u652F\u67B6","\u4ECE\u6447\u6746\u5230\u62E8\u67B6","4 \u5411","\u62D6\u52A8\u6447\u6746\u6ED1\u5757\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u652F\u67B6\u5982\u4F55\u7ED5\u4E2D\u5FC3\u94DC\u7403\u503E\u659C\u3002"],["\u63A5\u901A\u4FE1\u53F7","\u6309\u4E0B\u91D1\u5C5E\u5F39\u7247","4 \u7247","\u62E8\u52A8\u5230\u6781\u9650\u65F6\uFF0C\u53D7\u538B\u5F39\u7247\u4EAE\u8D77\u3002\u677E\u5F00\u65B9\u5411\u952E\uFF0C\u652F\u67B6\u56DE\u4E2D\uFF0C\u5F39\u7247\u6062\u590D\u539F\u4F4D\u3002"]]},{title:"NES Controller",short:"NES",brand:"NINTENDO",date:1985,action:"\u6309\u952E",q:"\u516B\u4E2A\u6309\u952E\uFF0C\u5982\u4F55\u5171\u7528\u4E00\u6839\u6570\u636E\u7EBF\uFF1F",core:1,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u79FB\u4F4D\u5BC4\u5B58\u5668","\u6570\u636E\u7EBF","\u5BFC\u7535\u80F6\u57AB","\u5341\u5B57\u952E","\u52A8\u4F5C\u952E","\u83DC\u5355\u952E","\u900F\u660E\u4E0A\u76D6"],steps:[["\u67E5\u770B\u6574\u673A","\u516B\u4F4D\u6309\u952E\u626B\u63CF","8 \u952E","\u5341\u5B57\u952E\u5360\u56DB\u4E2A\u65B9\u5411\uFF0CSelect\u3001Start \u548C\u4E24\u9897\u7EA2\u8272\u52A8\u4F5C\u952E\u518D\u5360\u56DB\u4E2A\u8F93\u5165\u3002"],["\u62C6\u5F00\u6309\u952E","\u6309\u952E\u4E0B\u7684\u89E6\u70B9","9 \u5C42","\u6309\u952E\u3001\u80F6\u57AB\u548C\u7535\u8DEF\u677F\u5206\u5F00\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u6BCF\u4E00\u7EC4\u6309\u952E\u4E0B\u65B9\u72EC\u7ACB\u7684\u5BFC\u7535\u89E6\u70B9\u3002"],["\u89C2\u5BDF\u89E6\u70B9","\u63A5\u89E6\u7535\u8DEF\u677F","8 \u7EC4","\u62D6\u52A8\u6309\u952E\u6ED1\u5757\uFF0C\u8BA9\u516B\u4E2A\u89E6\u70B9\u4F9D\u6B21\u4EAE\u8D77\u3002\u987A\u7740\u94DC\u8272\u8D70\u7EBF\u770B\uFF0C\u5B83\u4EEC\u901A\u5411\u540C\u4E00\u7247\u9ED1\u8272\u82AF\u7247\u3002"],["\u653E\u5927\u82AF\u7247","\u5E76\u884C\u8BFB\u5165\uFF0C\u4E32\u884C\u9001\u51FA","8 BIT","\u79FB\u4F4D\u5BC4\u5B58\u5668\u5148\u8BB0\u4F4F\u516B\u4E2A\u6309\u952E\u7684\u72B6\u6001\uFF0C\u518D\u6309\u987A\u5E8F\u9001\u51FA\u3002"]]},{title:"Nintendo 64",short:"N64",brand:"NINTENDO",date:1996,action:"\u6447\u6746",q:"\u6447\u6746\u503E\u659C\u4E86\u591A\u5C11\uFF0C\u5149\u80FD\u8BFB\u51FA\u6765\u5417\uFF1F",core:3,second:3,layers:["\u4E09\u53C9\u5E95\u58F3","\u4E3B\u7535\u8DEF\u677F","\u5341\u5B57\u952E","\u5149\u5B66\u6447\u6746","\u5F69\u8272\u6309\u952E","\u900F\u660E\u4E0A\u76D6","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u5149\u5B66\u6A21\u62DF\u6447\u6746","2 \u8F74","\u63E1\u4F4F\u4E2D\u95F4\u7684\u624B\u67C4\uFF0C\u62C7\u6307\u5C31\u843D\u5728\u6447\u6746\u4E0A\u3002\u8F7B\u62E8\u4E0E\u63A8\u5230\u5E95\uFF0C\u6E38\u620F\u80FD\u8BFB\u5230\u4E0D\u540C\u7684\u79FB\u52A8\u91CF\u3002"],["\u5206\u79BB\u4E3B\u677F","\u627E\u5230\u6447\u6746\u4ED3","7 \u5C42","\u62AC\u8D77\u900F\u660E\u5916\u58F3\uFF0C\u4E3B\u677F\u4E2D\u95F4\u7684\u5F00\u53E3\u9732\u51FA\u6447\u6746\u4ED3\u3002\u4ED3\u5185\u4E24\u7EC4\u673A\u6784\u5206\u522B\u8BFB\u53D6\u4E24\u4E2A\u65B9\u5411\u7684\u8FD0\u52A8\u3002"],["\u89C2\u5BDF\u62E8\u53C9","\u628A\u503E\u659C\u53D8\u6210\u8F6C\u52A8","2 \u7EC4","\u62E8\u52A8\u6447\u6746\uFF0C\u89C2\u5BDF\u4E24\u6839\u4E92\u76F8\u5782\u76F4\u7684\u62E8\u53C9\u3002\u5B83\u4EEC\u5E26\u52A8\u5404\u81EA\u7684\u5149\u6805\u8F6E\u8F6C\u52A8\u3002"],["\u4FA7\u770B\u5149\u6805","\u628A\u5149\u5207\u6210\u8109\u51B2","2 \xD7 24 \u69FD","\u4ECE\u4FA7\u9762\u89C2\u5BDF\u8F6E\u7F18\u7684\u69FD\u53E3\u3002\u5149\u7EBF\u4EA4\u66FF\u901A\u8FC7\u548C\u88AB\u6321\u4F4F\uFF0C\u63A5\u6536\u5668\u7531\u6B64\u611F\u77E5\u8F6C\u52A8\u3002\u69FD\u6570\u4E3A\u672C\u6A21\u578B\u7684\u793A\u610F\u503C\u3002"]]},{title:"DualSense",short:"DualSense",brand:"SONY",date:2020,action:"\u6273\u673A",q:"\u6273\u673A\u4E3A\u4EC0\u4E48\u80FD\u628A\u624B\u6307\u63A8\u56DE\u6765\uFF1F",core:5,second:6,layers:["\u767D\u8272\u5E95\u58F3","\u4FA7\u7FFC\u7535\u8DEF","\u89E6\u89C9\u6267\u884C\u5668","\u4E3B\u677F\u4E0E\u626C\u58F0\u5B54","\u53CC\u6447\u6746","\u81EA\u9002\u5E94\u4F20\u52A8","\u5DE6\u53F3\u6273\u673A","\u6309\u952E\u7EC4\u4EF6","\u900F\u660E\u9762\u677F"],steps:[["\u67E5\u770B\u6574\u673A","\u81EA\u9002\u5E94\u6273\u673A","L2 + R2","\u63E1\u628A\u91CC\u7684\u6267\u884C\u5668\u8BA9\u624B\u638C\u611F\u5230\u632F\u52A8\u3002\u6273\u673A\u4E0B\u65B9\u8FD8\u6709\u72EC\u7ACB\u7684\u7535\u673A\uFF0C\u8D1F\u8D23\u6539\u53D8\u624B\u6307\u6309\u4E0B\u65F6\u7684\u963B\u529B\u3002"],["\u62C6\u5F00\u624B\u67C4","\u4ECE\u5916\u58F3\u5230\u4F20\u52A8\u673A\u6784","9 \u5C42","\u62C6\u5F00\u9762\u677F\u548C\u6309\u952E\uFF0C\u6CBF\u7740 L2\u3001R2 \u5F80\u4E0B\u770B\u3002\u4E24\u4FA7\u5404\u6709\u4E00\u7EC4\u5C0F\u7535\u673A\u548C\u91D1\u8272\u9F7F\u8F6E\u3002"],["\u653E\u5927\u9F7F\u8F6E","\u8BA9\u7535\u673A\u7684\u529B\u4F20\u5230\u6307\u5C16","2 \u7EC4","\u62D6\u52A8\u6273\u673A\u6ED1\u5757\u6216\u70B9\u300C\u8054\u52A8\u300D\uFF0C\u89C2\u5BDF\u76F8\u90BB\u9F7F\u8F6E\u53CD\u5411\u8F6C\u52A8\u3002\u9F7F\u8F6E\u7EC4\u628A\u7535\u673A\u7684\u626D\u77E9\u4F20\u5230\u6273\u673A\u3002"],["\u6309\u4E0B\u6273\u673A","\u963B\u529B\u5982\u4F55\u6539\u53D8\u624B\u611F","L2 + R2","\u4E24\u53EA\u6273\u673A\u5206\u522B\u7ED5\u81EA\u5DF1\u7684\u8F6C\u8F74\u6446\u52A8\u3002\u6539\u53D8\u4F20\u52A8\u673A\u6784\u65BD\u529B\u7684\u4F4D\u7F6E\uFF0C\u5C31\u80FD\u6A21\u62DF\u5F13\u5F26\u9010\u6E10\u7EF7\u7D27\u7684\u624B\u611F\u3002"]]}];var et=i=>document.getElementById(i),yi=(i,e,t)=>Math.min(t,Math.max(e,i)),xf=(i,e,t)=>i+(e-i)*t,zn=et("gl"),dr=et("stage"),zi;try{zi=su(zn)}catch(i){throw et("loading").textContent="\u9700\u8981 WebGL 2\u3002\u8BF7\u5728\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002",i}var vf=!0,Es=!1,_f=!1,St=3,fi=0,Mi=!1,ci=!1,$c=0,ru=0,po=0,Zn=!0,vi=1,ai=0,oi=0,os=null,pr,uo=!1,ft={i:St,e:0,u:0,part:-1,view:zi.defaultView(St,0),wire:!1},qn=null,hr=null,bi=new Map,Ag=matchMedia("(prefers-reduced-motion: reduce)").matches,ou=i=>i*i*(3-2*i),gf=i=>String(i).padStart(2,"0");function el(){let i=dr.clientWidth<620;zi.resize(Math.min(devicePixelRatio*(i?1.05:1.15),i?1.8:1.65,1900/dr.clientWidth)),Zn=!0}new ResizeObserver(el).observe(dr);el();function Si(){du(),Cg(),et("auto").setAttribute("aria-pressed",String(Mi)),et("auto").querySelector("span").textContent=Mi?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u6F14\u793A",et("motion").setAttribute("aria-pressed",String(ci)),et("motion").title=ci?"\u505C\u6B62\u673A\u6784\u8FD0\u52A8":"\u4FDD\u7559\u5F53\u524D\u955C\u5934\uFF0C\u5FAA\u73AF\u6F14\u793A\u673A\u6784",et("return").hidden=ft.part<0,et("layers").value=ft.part,et("viewname").textContent=ft.part>=0?ri[St].layers[ft.part]:ft.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",Array.from(et("steps").children).forEach((s,r)=>{s.classList.toggle("active",r===fi),s.setAttribute("aria-current",r===fi?"step":"false")});let[i,e,t,n]=ri[St].steps[fi];et("hint").textContent=e,et("measure").textContent=t,et("note").textContent=n,Zn=!0}function mr(){Mi=!1,et("steps").style.setProperty("--progress","0%"),Si()}function vn(){Es=!1,mr(),os=null,Zn=!0}function as(i){ft.part!==i&&!(St===3&&[5,6].includes(ft.part)&&[5,6].includes(i))&&(ur="R2"),Es=!1,ft.part=i,vi=1,ai=oi=0,et("angle").value=0,(i===ri[St].core||i===ri[St].second)&&(ai=[.26,-.25,.67,.22][St],oi=[.32,.68,-.32,.06][St],St===2&&fi===3&&(ai=1.44,oi=-.66,vi=1.31),St===3&&i===6&&(oi=-.54),St===3&&i===5&&ur&&(ai=ur==="R2"?-.5:.05,oi=.015)),Si()}function ki(i,e=!1){fi=i,vf=i===0,Es=!1,$c=performance.now();let t=ri[St],n=[-1,-1,t.core,t.second][i],s=i===0?0:1,r=ft.e;ci=i>1&&(St!==1||i===2),pr=void 0,i===0&&(ft.u=St===3?0:.5),e||Ag||n>=0?(ft.e=s,os=null):os={start:$c,from:r,to:s},as(n)}function gr(i,e=!1){e||(Mi=!1),St=(i+4)%4,ft.i=St;let t=ri[St];for(let n of["make","name","watermark","date","action"])et(n).textContent={make:t.brand,name:t.title,watermark:t.date,date:t.date,question:t.q,action:t.action}[n];et("name").classList.toggle("long",St===1||St===2),et("figure").textContent="FIG. "+gf(St+1),et("count").textContent=gf(St+1)+"\u3000/\u300004",Array.from(et("eras").children).forEach((n,s)=>{n.classList.toggle("active",St===s),n.setAttribute("aria-pressed",String(St===s))}),et("steps").innerHTML=t.steps.map(([n],s)=>'<button class="step"><strong>'+gf(s+1)+"</strong>"+n+"</button>").join(""),Array.from(et("steps").children).forEach((n,s)=>n.onclick=()=>{mr(),ki(s)}),et("layers").innerHTML='<option value="-1">\u5168\u90E8\u96F6\u4EF6</option>'+t.layers.map((n,s)=>'<option value="'+s+'">'+n+"</option>").join(""),ki(0,!0)}et("eras").innerHTML=ri.map((i,e)=>'<button class="era" aria-label="'+i.date+" "+i.title+'"><img alt="" src="'+Dn[e]+'"><span><small>'+i.date+"</small><b>"+["Atari CX40","NES","Nintendo 64","DualSense"][e]+"</b></span></button>").join("");Array.from(et("eras").children).forEach((i,e)=>i.onclick=()=>gr(e));et("auto").onclick=()=>{Mi?(ci=!1,vn()):(Mi=!0,ki(fi))};et("motion").onclick=()=>{mr(),ci=!ci,Si()};et("layers").onchange=()=>{let i=+et("layers").value;vn(),as(i),i<0&&ki(ft.e>.5?1:0,!0)};et("spread").oninput=()=>{vn(),ft.e=+et("spread").value/100,fi=ft.e>.005?1:0,ft.part>=0&&as(-1),Si()};et("input").oninput=()=>{vn(),ci=!1,pr=void 0,ft.u=+et("input").value/100,Si()};function go(){mr(),ki(ft.e>.5?1:0,!0)}et("return").onclick=go;function yf(){vn();let i=ft.part;as(i)}et("home").onclick=yf;function mo(i){vn(),vi=yi(vi*i,.5,4.7)}et("more").onclick=()=>mo(1.22);et("less").onclick=()=>mo(1/1.22);function Qc(){uo=!uo,document.body.classList.toggle("max",uo),et("full").setAttribute("aria-label",uo?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u67E5\u770B"),el()}et("full").onclick=Qc;et("help").onclick=()=>{mr(),et("guide").showModal()};et("dismiss").onclick=()=>et("guide").close();function au(){let[i,e]=Array.from(bi.values());return Math.hypot(i.x-e.x,i.y-e.y)}zn.onpointerdown=i=>{i.button>0||(vn(),zn.setPointerCapture(i.pointerId),bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),bi.size===1?qn={x:i.clientX,y:i.clientY,spin:ai,tilt:oi,moved:!1}:bi.size===2&&(hr={d:Math.max(1,au()),z:vi},qn=null))};zn.onpointermove=i=>{if(bi.has(i.pointerId)){if(bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),bi.size===2&&hr)vi=yi(hr.z*au()/hr.d,.5,4.7);else if(qn){let e=i.clientX-qn.x,t=i.clientY-qn.y;Math.hypot(e,t)>4&&(qn.moved=!0),ai=qn.spin-e*.009;let n=tl()[1];oi=yi(qn.tilt+t*.009,-1.568-n,1.568-n)}Zn=!0}};zn.onpointerup=i=>{if(qn&&!qn.moved&&bi.size===1){let e=zn.getBoundingClientRect(),t=zi.pick(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height);ft.part>=0?go():t>=0&&as(t)}bi.delete(i.pointerId),qn=null,hr=null};zn.onpointercancel=i=>{bi.delete(i.pointerId),hr=null,qn=null};zn.addEventListener("wheel",i=>{i.preventDefault(),mo(Math.exp(-yi(i.deltaY,-140,140)*.00165))},{passive:!1});function fu(){fi===3?gr(St+1,Mi):ki(fi+1)}addEventListener("keydown",i=>{let e=i.key.toLowerCase();if(!et("guide").open){if(e==="escape"){uo?Qc():ft.part>=0?go():yf();return}i.target.matches("select,input")||(e==="r"&&yf(),e==="f"&&Qc(),e===" "&&!i.target.matches("button")&&(i.preventDefault(),mr(),fu()),(e==="+"||e==="=")&&mo(1.2),e==="-"&&mo(.83),e.startsWith("arrow")&&(i.preventDefault(),St===0&&i.target===zn?(vn(),ci=!1,pr=["arrowup","arrowdown"].includes(e)?Math.PI/2:0,ft.u=["arrowup","arrowleft"].includes(e)?0:1,Si()):(e==="arrowleft"||e==="arrowright")&&gr(St+(e==="arrowleft"?-1:1))))}});addEventListener("keyup",i=>{pr!==void 0&&i.key.startsWith("Arrow")&&(ft.u=.5,pr=void 0,Zn=!0)});var ur="R2",cu=Array.from(et("detail").children);function lu(){return St===3&&(ft.part===5||ft.part===6)}function Cg(){et("detail").hidden=!lu(),cu.forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.unit===ur)))}cu.forEach(i=>i.onclick=()=>{vn(),ur=i.dataset.unit,as(ft.part)});function hu(){ft.unit=lu()?ur:"";let i=tl();i[0]+=ai,i[1]=yi(i[1]+oi,-1.568,1.568);let e=i[0],t=i[1],n=1;i[2]*=xf(n,1.035,ft.e)/vi,St===1&&(i[2]*=1+.35*Math.abs(Math.sin(ai))),St===0&&ft.e<.4&&(i[4]-=Math.min(1,Math.abs(oi))*23),Mi&&(i[0]+=.09*Math.sin(po*.84)),ft.solid=vf&&ft.e<.02&&ft.part<0,ft.shadows=!1,ft.view=i,ft.scale=1/vi,ft.axis=pr,ft.driveTime=po,zi.render(po,ft),Eg(),zn.dataset.zoom=vi.toFixed(3),zn.dataset.rotation=(ai+oi).toFixed(3);for(let[s,r,o]of[["spread","eout",ft.e],["input","uout",ft.u]]){let a=Math.round(o*100);et(s).value=a,et(s).style.setProperty("--fill",a+"%"),et(r).textContent=a+"%"}et("viewname").textContent=ft.part>=0?ri[St].layers[ft.part]:ft.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",Zn=!1}function uu(i){let e=yi((i-(ru||i))*.001,0,.06);if(ru=i,Mi){let t=(i-$c)/5100;t>1&&fu(),et("steps").style.setProperty("--progress",yi(t,0,1)*100+"%"),Zn=!0}if(os){let t=yi((i-os.start)/990,0,1);ft.e=xf(os.from,os.to,ou(t)),Zn=!0,t===1&&(os=null)}(ci||Mi)&&(po+=e),Es&&(ai+=e*.65,Zn=!0),ci&&(ft.u=.5+.5*Math.sin(po*3.1),Zn=!0),Zn&&hu(),requestAnimationFrame(uu)}var mf=(i,e)=>et(i).setAttribute("aria-pressed",String(e)),Tg=[[-.54,.49,178,0,28,0],[-.34,.75,110,0,-10,-10],[-.19,.82,165,0,-11,0],[.245,.725,151,-1,-18,-2]];function tl(){let i=zi.defaultView(St,ft.e),e=Tg[St];return ft.part<0&&(i=i.map((t,n)=>xf(e[n],t,ou(ft.e)))),dr.clientWidth<760&&ft.part<0&&(i[2]*=xf([1.01,1.07,1,1.08][St],1.075,ft.e)),i}function du(){let i=ft.part>=0||fi===1?2:vf?0:1;["product","clear","open"].forEach((e,t)=>mf(e,t===i)),et("count").textContent=gf(fi+1)+" / 04",mf("pins",_f),mf("rotate",Es),mf("mesh",ft.wire),et("ground").style.opacity=ft.part>=0?".16":i===2?".45":"1",et("zoomHint").textContent=innerWidth>840?"\u6EDA\u8F6E\u7F29\u653E":"\u53CC\u6307\u7F29\u653E"}var pu=[[6,4,2],[5,6,2],[2,3,4],[2,5,7]],wg=Array.from({length:3},(i,e)=>{let t=document.createElement("button");return t.className="pin",t.hidden=!0,t.onclick=()=>{vn(),ci=!1,as(pu[St][e])},et("tags").appendChild(t),t}),jc=new Vn,Gi=new k;function Eg(){let i=[],e=dr.clientWidth,t=dr.clientHeight;for(let n=0;n<3;n++){let s=wg[n];if(s.hidden=!_f||ft.part>=0,s.hidden)continue;let r=pu[St][n],o=zi.models[St].layers[r];if(jc.setFromObject(o).getCenter(Gi),St===3&&(Gi.x=n===1?jc.max.x*.76:jc.min.x*(n===0?.69:.9)),Gi.project(zi.cam),!Number.isFinite(Gi.x+Gi.y)||Math.abs(Gi.x)>1.12||Math.abs(Gi.y)>1.12){s.hidden=!0;continue}s.textContent=ri[St].layers[r];let a=yi((1+Gi.x)*e/2+zn.offsetLeft,53,e-(innerWidth<851?61:103)),f=yi((1-Gi.y)*t/2-12,44,t-56);for(let c=0;c<5&&i.some(([l,h])=>Math.abs(a-l)<107&&Math.abs(f-h)<37);c++)f=f+42>t-40?61:f+42;i.push([a,f]),s.style.left=a+"px",s.style.top=f+"px"}}et("product").onclick=()=>{vn(),ki(0)};et("clear").onclick=()=>{vn(),ki(0,!0),vf=!1,Si()};et("open").onclick=()=>{vn(),ki(1)};et("pins").onclick=()=>{ft.part>=0&&go(),_f=!_f,Si()};et("rotate").onclick=()=>{let i=!Es;vn(),Es=i,Si()};et("mesh").onclick=()=>{ft.wire=!ft.wire,zi.mesh(ft.wire),Si()};et("angle").onchange=()=>{let i=+et("angle").value;vn(),vi=1;let e=tl(),t=[[e[0],e[1]],[0,1.55],[1.52,.19],[.01,-1.26]][i];ai=t[0]-e[0],oi=t[1]-e[1],Zn=!0};et("next").onclick=()=>gr(St+1);et("prev").onclick=()=>gr(St-1);zn.addEventListener("dblclick",()=>{ft.part>=0&&go(),yf()});window.addEventListener("keydown",i=>{if(i.repeat||i.ctrlKey||i.metaKey||i.altKey||et("guide").open||i.target.matches("input,select"))return;let e=i.key.toLowerCase();e==="e"&&et(ft.e>.4?"product":"open").click(),e==="t"&&et("auto").click(),/^[1-9]$/.test(e)&&+e<=ri[St].layers.length&&(vn(),as(ft.part===+e-1?-1:+e-1))});window.addEventListener("resize",du);gr(3);hu();et("loading").hidden=!0;requestAnimationFrame(uu);})();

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