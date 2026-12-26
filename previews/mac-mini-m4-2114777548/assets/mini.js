(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nh=0,Bc=1,ih=2;var bc=1,sh=2,_n=3,Fn=0,Qt=1,vn=2,kn=0,Ii=1,Tc=2,Rc=3,Lc=4,rh=5,$n=100,oh=101,ah=102,ch=103,lh=104,hh=200,uh=201,dh=202,fh=203,so=204,ro=205,ph=206,Ah=207,gh=208,mh=209,Ch=210,Ih=211,xh=212,_h=213,vh=214,To=0,Ro=1,Lo=2,xi=3,Po=4,Do=5,Qo=6,Ho=7,Pc=0,wh=1,yh=2,On=0,Eh=1,Mh=2,Sh=3,Bh=4,bh=5,Th=6,Rh=7;var Dc=300,Ti=301,Ri=302,Fo=303,Uo=304,mr=306,oo=1e3,Zn=1001,ao=1002,nn=1003,Lh=1004;var Cr=1005;var fn=1006,No=1007;var si=1008;var wn=1009,Qc=1010,Hc=1011,gs=1012,Go=1013,ri=1014,yn=1015,ms=1016,ko=1017,Oo=1018,Cs=1020,Fc=35902,Uc=35899,Nc=1021,Gc=1022,on=1023,os=1026,Is=1027,kc=1028,zo=1029,Oc=1030,Vo=1031;var qo=1033,Ir=33776,xr=33777,_r=33778,vr=33779,Yo=35840,Ko=35841,Wo=35842,Xo=35843,Jo=36196,jo=37492,Zo=37496,$o=37808,ea=37809,ta=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,ca=37817,la=37818,ha=37819,ua=37820,da=37821,fa=36492,pa=36494,Aa=36495,ga=36283,ma=36284,Ca=36285,Ia=36286;var zs=2300,co=2301,io=2302,gc=2400,mc=2401,Cc=2402;var Ph=3200,Dh=3201;var zc=0,Qh=1,zn="",Yt="srgb",_i="srgb-linear",Vs="linear",ot="srgb";var Ci=7680;var Ic=519,Hh=512,Fh=513,Uh=514,Vc=515,Nh=516,Gh=517,kh=518,Oh=519,xc=35044;var qc="300 es",un=2e3,qs=2001;var Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,lo=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function qa(i,e,t){return(1-t)*i+t*e}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],A=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=A,e[t+3]=m;return}if(u!==m||c!==d||l!==p||h!==A){let g=1-a,f=c*d+l*p+h*A+u*m,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let b=Math.sqrt(x),B=Math.atan2(b,f*y);g=Math.sin(g*B)/b,a=Math.sin(a*B)/b}let C=a*y;if(c=c*g+d*C,l=l*g+p*C,h=h*g+A*C,u=u*g+m*C,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],A=r[o+3];return e[t]=a*A+h*u+c*p-l*d,e[t+1]=c*A+h*d+l*u-a*p,e[t+2]=l*A+h*p+a*d-c*u,e[t+3]=h*A-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),A=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*A,this._y=l*p*u-d*h*A,this._z=l*h*A+d*p*u,this._w=l*h*u-d*p*A;break;case"YXZ":this._x=d*h*u+l*p*A,this._y=l*p*u-d*h*A,this._z=l*h*A-d*p*u,this._w=l*h*u+d*p*A;break;case"ZXY":this._x=d*h*u-l*p*A,this._y=l*p*u+d*h*A,this._z=l*h*A+d*p*u,this._w=l*h*u-d*p*A;break;case"ZYX":this._x=d*h*u-l*p*A,this._y=l*p*u+d*h*A,this._z=l*h*A-d*p*u,this._w=l*h*u+d*p*A;break;case"YZX":this._x=d*h*u+l*p*A,this._y=l*p*u+d*h*A,this._z=l*h*A-d*p*u,this._w=l*h*u-d*p*A;break;case"XZY":this._x=d*h*u-l*p*A,this._y=l*p*u-d*h*A,this._z=l*h*A+d*p*u,this._w=l*h*u+d*p*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new Q,Pl=new Nn,We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],A=n[8],m=s[0],g=s[3],f=s[6],y=s[1],x=s[4],C=s[7],b=s[2],B=s[5],S=s[8];return r[0]=o*m+a*y+c*b,r[3]=o*g+a*x+c*B,r[6]=o*f+a*C+c*S,r[1]=l*m+h*y+u*b,r[4]=l*g+h*x+u*B,r[7]=l*f+h*C+u*S,r[2]=d*m+p*y+A*b,r[5]=d*g+p*x+A*B,r[8]=d*f+p*C+A*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,A=t*u+n*d+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/A;return e[0]=u*m,e[1]=(s*l-h*n)*m,e[2]=(a*n-s*o)*m,e[3]=d*m,e[4]=(h*t-s*c)*m,e[5]=(s*r-a*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new We;function Yc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){let i=Ys("canvas");return i.style.display="block",i}var Dl={};function as(i){i in Dl||(Dl[i]=!0,console.warn(i))}function Vh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ql=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:e,whitePoint:n,transfer:Vs,toXYZ:Ql,fromXYZ:Hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Ql,fromXYZ:Hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var nt=dd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=Ys("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fd=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pd=0,Xa=new Q,Wt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=fn,o=si,a=on,c=wn,l=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=xs(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Dc;Wt.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],A=c[9],m=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(A-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(A+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,C=(p+1)/2,b=(f+1)/2,B=(h+d)/4,S=(u+m)/4,T=(A+g)/4;return x>C&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=B/n,r=S/n):C>b?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=B/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-A)*(g-A)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-A)/y,this.y=(u-m)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Fr.subVectors(this.max,Hs),Wi.subVectors(e.a,Hs),Xi.subVectors(e.b,Hs),Ji.subVectors(e.c,Hs),Yn.subVectors(Xi,Wi),Kn.subVectors(Ji,Xi),pi.subVectors(Wi,Ji);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-pi.z,pi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,pi.z,0,-pi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-pi.y,pi.x,0];return!Ja(t,Wi,Xi,Ji,Fr)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,Wi,Xi,Ji,Fr))?!1:(Ur.crossVectors(Yn,Kn),t=[Ur.x,Ur.y,Ur.z],Ja(t,Wi,Xi,Ji,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],an=new Q,Hr=new In,Wi=new Q,Xi=new Q,Ji=new Q,Yn=new Q,Kn=new Q,pi=new Q,Hs=new Q,Fr=new Q,Ur=new Q,Ai=new Q;function Ja(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ad=new In,Fs=new Q,ja=new Q,ls=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(ja)),this.expandByPoint(Fs.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tn=new Q,Za=new Q,Nr=new Q,Wn=new Q,$a=new Q,Gr=new Q,ec=new Q,Ws=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Za.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=Wn.dot(this.direction),c=-Wn.dot(Nr),l=Wn.lengthSq(),h=Math.abs(1-o*o),u,d,p,A;if(h>0)if(u=o*c-a,d=o*a-c,A=r*h,u>=0)if(d>=-A)if(d<=A){let m=1/h;u*=m,d*=m,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-A?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=A?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Za).addScaledVector(Nr,d),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,r){$a.subVectors(t,e),Gr.subVectors(n,e),ec.crossVectors($a,Gr);let o=this.direction.dot(ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);let c=a*this.direction.dot(Gr.crossVectors(Wn,Gr));if(c<0)return null;let l=a*this.direction.dot($a.cross(Wn));if(l<0||c+l>o)return null;let h=-a*Wn.dot(ec);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,A,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,A,m,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,A,m,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=A,f[11]=m,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,A=a*h,m=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+A*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=A+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,A=l*h,m=l*u;t[0]=d+m*a,t[4]=A*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-A,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,A=l*h,m=l*u;t[0]=d-m*a,t[4]=-o*u,t[8]=A+p*a,t[1]=p+A*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,A=a*h,m=a*u;t[0]=c*h,t[4]=A*l-p,t[8]=d*l+m,t[1]=c*u,t[5]=m*l+d,t[9]=p*l-A,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,A=a*c,m=a*l;t[0]=c*h,t[4]=m-d*u,t[8]=A*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+A,t[10]=d-m*u}else if(e.order==="XZY"){let d=o*c,p=o*l,A=a*c,m=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+m,t[5]=o*h,t[9]=p*u-A,t[2]=A*u-p,t[6]=a*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,md)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Xn.crossVectors(n,Vt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Xn.crossVectors(n,Vt)),Xn.normalize(),kr.crossVectors(Vt,Xn),s[0]=Xn.x,s[4]=kr.x,s[8]=Vt.x,s[1]=Xn.y,s[5]=kr.y,s[9]=Vt.y,s[2]=Xn.z,s[6]=kr.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],A=n[2],m=n[6],g=n[10],f=n[14],y=n[3],x=n[7],C=n[11],b=n[15],B=s[0],S=s[4],T=s[8],v=s[12],I=s[1],L=s[5],P=s[9],N=s[13],q=s[2],z=s[6],D=s[10],K=s[14],R=s[3],k=s[7],j=s[11],te=s[15];return r[0]=o*B+a*I+c*q+l*R,r[4]=o*S+a*L+c*z+l*k,r[8]=o*T+a*P+c*D+l*j,r[12]=o*v+a*N+c*K+l*te,r[1]=h*B+u*I+d*q+p*R,r[5]=h*S+u*L+d*z+p*k,r[9]=h*T+u*P+d*D+p*j,r[13]=h*v+u*N+d*K+p*te,r[2]=A*B+m*I+g*q+f*R,r[6]=A*S+m*L+g*z+f*k,r[10]=A*T+m*P+g*D+f*j,r[14]=A*v+m*N+g*K+f*te,r[3]=y*B+x*I+C*q+b*R,r[7]=y*S+x*L+C*z+b*k,r[11]=y*T+x*P+C*D+b*j,r[15]=y*v+x*N+C*K+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],A=e[3],m=e[7],g=e[11],f=e[15];return A*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+m*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],A=e[12],m=e[13],g=e[14],f=e[15],y=u*g*l-m*d*l+m*c*p-a*g*p-u*c*f+a*d*f,x=A*d*l-h*g*l-A*c*p+o*g*p+h*c*f-o*d*f,C=h*m*l-A*u*l+A*a*p-o*m*p-h*a*f+o*u*f,b=A*u*c-h*m*c-A*a*d+o*m*d+h*a*g-o*u*g,B=t*y+n*x+s*C+r*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/B;return e[0]=y*S,e[1]=(m*d*r-u*g*r-m*s*p+n*g*p+u*s*f-n*d*f)*S,e[2]=(a*g*r-m*c*r+m*s*l-n*g*l-a*s*f+n*c*f)*S,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*S,e[4]=x*S,e[5]=(h*g*r-A*d*r+A*s*p-t*g*p-h*s*f+t*d*f)*S,e[6]=(A*c*r-o*g*r-A*s*l+t*g*l+o*s*f-t*c*f)*S,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*S,e[8]=C*S,e[9]=(A*u*r-h*m*r-A*n*p+t*m*p+h*n*f-t*u*f)*S,e[10]=(o*m*r-A*a*r+A*n*l-t*m*l-o*n*f+t*a*f)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*S,e[12]=b*S,e[13]=(h*m*s-A*u*s+A*n*d-t*m*d-h*n*g+t*u*g)*S,e[14]=(A*a*s-o*m*s-A*n*c+t*m*c+o*n*g-t*a*g)*S,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,A=r*u,m=o*h,g=o*u,f=a*u,y=c*l,x=c*h,C=c*u,b=n.x,B=n.y,S=n.z;return s[0]=(1-(m+f))*b,s[1]=(p+C)*b,s[2]=(A-x)*b,s[3]=0,s[4]=(p-C)*B,s[5]=(1-(d+f))*B,s[6]=(g+y)*B,s[7]=0,s[8]=(A+x)*S,s[9]=(g-y)*S,s[10]=(1-(d+m))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);let l=1/r,h=1/o,u=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=un,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),A,m;if(c)A=r/(o-r),m=o*r/(o-r);else if(a===un)A=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===qs)A=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=un,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),A,m;if(c)A=1/(o-r),m=o/(o-r);else if(a===un)A=-2/(o-r),m=-(o+r)/(o-r);else if(a===qs)A=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=A,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new Q,cn=new _t,gd=new Q(0,0,0),md=new Q(1,1,1),Xn=new Q,kr=new Q,Vt=new Q,Fl=new _t,Ul=new Nn,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cd=0,Nl=new Q,Zi=new Nn,Rn=new _t,Or=new Q,Us=new Q,Id=new Q,xd=new Nn,Gl=new Q(1,0,0),kl=new Q(0,1,0),Ol=new Q(0,0,1),zl={type:"added"},_d={type:"removed"},$i={type:"childadded",child:null},tc={type:"childremoved",child:null},rn=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new pn,n=new Nn,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new We}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Nl.copy(e).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Or.copy(e):Or.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Us,Or,this.up):Rn.lookAt(Or,Us,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_d),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),A=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),A.length>0&&(n.nodes=A)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new Q(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new Q,Ln=new Q,nc=new Q,Pn=new Q,es=new Q,ts=new Q,Vl=new Q,ic=new Q,sc=new Q,rc=new Q,oc=new It,ac=new It,cc=new It,hn=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ln.subVectors(e,t),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ln.subVectors(s,t),Ln.subVectors(n,t),nc.subVectors(e,t);let o=ln.dot(ln),a=ln.dot(Ln),c=ln.dot(nc),l=Ln.dot(Ln),h=Ln.dot(nc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,A=(o*h-a*c)*d;return r.set(1-p-A,A,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pn.x),c.addScaledVector(o,Pn.y),c.addScaledVector(a,Pn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(e,t,n,s){return ln.subVectors(n,t),Ln.subVectors(e,t),ln.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,n),ts.subVectors(r,n),ic.subVectors(e,n);let c=es.dot(ic),l=ts.dot(ic);if(c<=0&&l<=0)return t.copy(n);sc.subVectors(e,s);let h=es.dot(sc),u=ts.dot(sc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(es,o);rc.subVectors(e,r);let p=es.dot(rc),A=ts.dot(rc);if(A>=0&&p<=A)return t.copy(r);let m=p*l-c*A;if(m<=0&&l>=0&&A<=0)return a=l/(l-A),t.copy(n).addScaledVector(ts,a);let g=h*A-p*u;if(g<=0&&u-h>=0&&p-A>=0)return Vl.subVectors(r,s),a=(u-h)/(u-h+(p-A)),t.copy(s).addScaledVector(Vl,a);let f=1/(g+m+d);return o=m*f,a=d*f,t.copy(n).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},zr={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ud(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lc(o,r,e+1/3),this.g=lc(o,r,e),this.b=lc(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return nt.workingToColorSpace(Rt.copy(this),e),Math.round($e(Rt.r*255,0,255))*65536+Math.round($e(Rt.g*255,0,255))*256+Math.round($e(Rt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,s=Rt.g,r=Rt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Yt){nt.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,s=Rt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(zr);let n=qa(Jn.h,zr.h,t),s=qa(Jn.s,zr.s,t),r=qa(Jn.l,zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new tt;tt.NAMES=qh;var vd=0,ei=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Ii,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xs=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new Q,Vr=new xe,wd=0,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}};var Js=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=0,tn=new _t,hc=new rn,ns=new Q,qt=new In,Ns=new In,St=new Q,wt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?js:Js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(qt.min,Ns.min),qt.expandByPoint(St),St.addVectors(qt.max,Ns.max),qt.expandByPoint(St)):(qt.expandByPoint(Ns.min),qt.expandByPoint(Ns.max))}qt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)St.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(e,l),St.add(ns)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new Q,c[T]=new Q;let l=new Q,h=new Q,u=new Q,d=new xe,p=new xe,A=new xe,m=new Q,g=new Q;function f(T,v,I){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,v),A.fromBufferAttribute(r,I),h.sub(l),u.sub(l),p.sub(d),A.sub(d);let L=1/(p.x*A.y-A.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(A.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-A.x).multiplyScalar(L),a[T].add(m),a[v].add(m),a[I].add(m),c[T].add(g),c[v].add(g),c[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,v=y.length;T<v;++T){let I=y[T],L=I.start,P=I.count;for(let N=L,q=L+P;N<q;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new Q,C=new Q,b=new Q,B=new Q;function S(T){b.fromBufferAttribute(s,T),B.copy(b);let v=a[T];x.copy(v),x.sub(b.multiplyScalar(b.dot(v))).normalize(),C.crossVectors(B,v);let L=C.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,L)}for(let T=0,v=y.length;T<v;++T){let I=y[T],L=I.start,P=I.count;for(let N=L,q=L+P;N<q;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,u=new Q;if(e)for(let d=0,p=e.count;d<p;d+=3){let A=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,A=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*h;for(let f=0;f<h;f++)d[A++]=l[p++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new _t,gi=new Ws,qr=new ls,Yl=new Q,Yr=new Q,Kr=new Q,Wr=new Q,uc=new Q,Xr=new Q,Kl=new Q,Jr=new Q,ht=class extends rn{constructor(e=new wt,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(uc.fromBufferAttribute(u,e),o?Xr.addScaledVector(uc,h):Xr.addScaledVector(uc.sub(t),h))}t.add(Xr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(qr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(qr,Yl)===null||gi.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),gi.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,m=d.length;A<m;A++){let g=d[A],f=o[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let C=y,b=x;C<b;C+=3){let B=a.getX(C),S=a.getX(C+1),T=a.getX(C+2);s=jr(this,f,e,n,l,h,u,B,S,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=A,f=m;g<f;g+=3){let y=a.getX(g),x=a.getX(g+1),C=a.getX(g+2);s=jr(this,o,e,n,l,h,u,y,x,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,m=d.length;A<m;A++){let g=d[A],f=o[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let C=y,b=x;C<b;C+=3){let B=C,S=C+1,T=C+2;s=jr(this,f,e,n,l,h,u,B,S,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=A,f=m;g<f;g+=3){let y=g,x=g+1,C=g+2;s=jr(this,o,e,n,l,h,u,y,x,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ed(i,e,t,n,s,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Fn,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function jr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,Kr),i.getVertexPosition(l,Wr);let h=Ed(i,e,t,n,Yr,Kr,Wr,Kl);if(h){let u=new Q;hn.getBarycoord(Kl,Yr,Kr,Wr,u),s&&(h.uv=hn.getInterpolatedAttribute(s,a,c,l,u,new xe)),r&&(h.uv1=hn.getInterpolatedAttribute(r,a,c,l,u,new xe)),o&&(h.normal=hn.getInterpolatedAttribute(o,a,c,l,u,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Q,materialIndex:0};hn.getNormal(Yr,Kr,Wr,d.normal),h.face=d,h.barycoord=u}return h}var ti=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;A("z","y","x",-1,-1,n,t,e,o,r,0),A("z","y","x",1,-1,n,t,-e,o,r,1),A("x","z","y",1,1,e,n,t,s,o,2),A("x","z","y",1,-1,e,n,-t,s,o,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function A(m,g,f,y,x,C,b,B,S,T,v){let I=C/S,L=b/T,P=C/2,N=b/2,q=B/2,z=S+1,D=T+1,K=0,R=0,k=new Q;for(let j=0;j<D;j++){let te=j*L-N;for(let U=0;U<z;U++){let W=U*I-P;k[m]=W*y,k[g]=te*x,k[f]=q,l.push(k.x,k.y,k.z),k[m]=0,k[g]=0,k[f]=B>0?1:-1,h.push(k.x,k.y,k.z),u.push(U/S),u.push(1-j/T),K+=1}}for(let j=0;j<T;j++)for(let te=0;te<S;te++){let U=d+te+z*j,W=d+te+z*(j+1),oe=d+(te+1)+z*(j+1),he=d+(te+1)+z*j;c.push(U,W,he),c.push(W,oe,he),R+=6}a.addGroup(p,R,v),p+=R,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Lt(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function Md(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Yh={clone:Li,merge:Lt},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zs=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new Q,Wl=new xe,Xl=new xe,Gt=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Wl,Xl),t.subVectors(Xl,Wl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,po=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Gt(is,ss,e,t);r.layers=this.layers,this.add(r);let o=new Gt(is,ss,e,t);o.layers=this.layers,this.add(o);let a=new Gt(is,ss,e,t);a.layers=this.layers,this.add(a);let c=new Gt(is,ss,e,t);c.layers=this.layers,this.add(c);let l=new Gt(is,ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},$s=class extends Wt{constructor(e=[],t=Ti,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ao=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:kn});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=fn),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),f=this._getHandJoint(l,m);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,A=.005;l.inputState.pinching&&d>p+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var er=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var dc=new Q,Td=new Q,Rd=new We,mn=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dc.subVectors(n,t).cross(Td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new ls,Ld=new xe(.5,.5),Zr=new Q,tr=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],A=r[8],m=r[9],g=r[10],f=r[11],y=r[12],x=r[13],C=r[14],b=r[15];if(s[0].setComponents(l-o,p-h,f-A,b-y).normalize(),s[1].setComponents(l+o,p+h,f+A,b+y).normalize(),s[2].setComponents(l+a,p+u,f+m,b+x).normalize(),s[3].setComponents(l-a,p-u,f-m,b-x).normalize(),n)s[4].setComponents(c,d,g,C).normalize(),s[5].setComponents(l-c,p-d,f-g,b-C).normalize();else if(s[4].setComponents(l-c,p-d,f-g,b-C).normalize(),t===un)s[5].setComponents(l+c,p+d,f+g,b+C).normalize();else if(t===qs)s[5].setComponents(c,d,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=Ld.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vi=class extends Wt{constructor(e,t,n=ri,s,r,o,a=nn,c=nn,l,h=os,u=1){if(h!==os&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ir=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],A=0,m=[],g=n/2,f=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function y(){let C=new Q,b=new Q,B=0,S=(t-e)/n;for(let T=0;T<=r;T++){let v=[],I=T/r,L=I*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,q=N*c+a,z=Math.sin(q),D=Math.cos(q);b.x=L*z,b.y=-I*n+g,b.z=L*D,u.push(b.x,b.y,b.z),C.set(z,S,D).normalize(),d.push(C.x,C.y,C.z),p.push(N,1-I),v.push(A++)}m.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let I=m[v][T],L=m[v+1][T],P=m[v+1][T+1],N=m[v][T+1];(e>0||v!==0)&&(h.push(I,L,N),B+=3),(t>0||v!==r-1)&&(h.push(L,P,N),B+=3)}l.addGroup(f,B,0),f+=B}function x(C){let b=A,B=new xe,S=new Q,T=0,v=C===!0?e:t,I=C===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),A++;let L=A;for(let P=0;P<=s;P++){let q=P/s*c+a,z=Math.cos(q),D=Math.sin(q);S.x=v*D,S.y=g*I,S.z=v*z,u.push(S.x,S.y,S.z),d.push(0,I,0),B.x=z*.5+.5,B.y=D*.5*I+.5,p.push(B.x,B.y),A++}for(let P=0;P<s;P++){let N=b+P,q=L+P;C===!0?h.push(q,q+1,N):h.push(q+1,q,N),T+=3}l.addGroup(f,T,C===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,s=[],r=[],o=[],a=new Q,c=new _t;for(let p=0;p<=e;p++){let A=p/e;s[p]=this.getTangentAt(A,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos($e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,A))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($e(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let A=1;A<=e;A++)r[A].applyMatrix4(c.makeRotationAxis(s[A],p*A)),o[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends Xt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},go=class extends ds{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $r=new Q,fc=new Wc,pc=new Wc,Ac=new Wc,Gn=class extends Xt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,A=Math.pow(l.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),A<1e-4&&(A=m),g<1e-4&&(g=m),fc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,A,m,g),pc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,A,m,g),Ac.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,A,m,g)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(fc.calc(c),pc.calc(c),Ac.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Pd(i,e){let t=1-i;return t*t*e}function Dd(i,e){return 2*(1-i)*i*e}function Qd(i,e){return i*i*e}function ks(i,e,t,n){return Pd(i,e)+Dd(i,t)+Qd(i,n)}function Hd(i,e){let t=1-i;return t*t*t*e}function Fd(i,e){let t=1-i;return 3*t*t*i*e}function Ud(i,e){return 3*(1-i)*i*i*e}function Nd(i,e){return i*i*i*e}function Os(i,e,t,n,s){return Hd(i,e)+Fd(i,t)+Ud(i,n)+Nd(i,s)}var wi=class extends Xt{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends Xt{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,s.x,r.x,o.x,a.x),Os(e,s.y,r.y,o.y,a.y),Os(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yi=class extends Xt{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends Xt{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends Xt{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(e,s.x,r.x,o.x),ks(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends Xt{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(e,s.x,r.x,o.x),ks(e,s.y,r.y,o.y),ks(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jl(a,c.x,l.x,h.x,u.x),Jl(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:Gn,CubicBezierCurve:wi,CubicBezierCurve3:mo,EllipseCurve:ds,LineCurve:yi,LineCurve3:sr,QuadraticBezierCurve:rr,QuadraticBezierCurve3:or,SplineCurve:ar}),Ei=class extends Xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Co[s.type]().fromJSON(s))}return this}},xn=class extends Ei{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yi(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new rr(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wi(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ar(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ds(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hn=class extends xn{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xn().fromJSON(s))}return this}};function Gd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=qd(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],A=i[d+1];p<a&&(a=p),A<c&&(c=A),p>h&&(h=p),A>u&&(u=A)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return cr(r,o,t,a,c,l,0),o}function Kh(i,e,t,n,s){let r;if(s===nf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=jl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=jl(o/n|0,i[o],i[o+1],r);return r&&fs(r,r.next)&&(hr(r),r=r.next),r}function Mi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fs(t,t.next)||mt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Od(i,n,s,r):kd(i)){e.push(c.i,i.i,l.i),hr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zd(Mi(i),e),cr(i,e,t,n,s,r,2)):o===2&&Vd(i,e,t,n,s,r):cr(Mi(i),e,t,n,s,r,1);break}}}function kd(i){let e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),A=n.next;for(;A!==e;){if(A.x>=h&&A.x<=d&&A.y>=u&&A.y<=p&&Gs(s,a,r,c,o,l,A.x,A.y)&&mt(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Od(i,e,t,n){let s=i.prev,r=i,o=i.next;if(mt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),A=Math.min(h,u,d),m=Math.max(a,c,l),g=Math.max(h,u,d),f=_c(p,A,e,t,n),y=_c(m,g,e,t,n),x=i.prevZ,C=i.nextZ;for(;x&&x.z>=f&&C&&C.z<=y;){if(x.x>=p&&x.x<=m&&x.y>=A&&x.y<=g&&x!==s&&x!==o&&Gs(a,h,c,u,l,d,x.x,x.y)&&mt(x.prev,x,x.next)>=0||(x=x.prevZ,C.x>=p&&C.x<=m&&C.y>=A&&C.y<=g&&C!==s&&C!==o&&Gs(a,h,c,u,l,d,C.x,C.y)&&mt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=m&&x.y>=A&&x.y<=g&&x!==s&&x!==o&&Gs(a,h,c,u,l,d,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;C&&C.z<=y;){if(C.x>=p&&C.x<=m&&C.y>=A&&C.y<=g&&C!==s&&C!==o&&Gs(a,h,c,u,l,d,C.x,C.y)&&mt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function zd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fs(n,s)&&Xh(n,t,t.next,s)&&lr(n,s)&&lr(s,n)&&(e.push(n.i,t.i,s.i),hr(t),hr(t.next),t=i=s),t=t.next}while(t!==i);return Mi(t)}function Vd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let c=Jh(o,a);o=Mi(o,o.next),c=Mi(c,c.next),cr(o,e,t,n,s,r,0),cr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zd(l))}s.sort(Yd);for(let r=0;r<s.length;r++)t=Kd(s[r],t);return t}function Yd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kd(i,e){let t=Wd(i,e);if(!t)return e;let n=Jh(t,i);return Mi(n,n.next),Mi(t,t.next)}function Wd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fs(i,t))return t;do{if(fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Wh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);lr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Xd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Xd(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function Jd(i,e,t,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jd(s)}function jd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Gs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Wh(i,e,t,n,s,r,o,a)}function $d(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ef(i,e)&&(lr(i,e)&&lr(e,i)&&tf(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||fs(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fs(i,e){return i.x===e.x&&i.y===e.y}function Xh(i,e,t,n){let s=to(mt(i,e,t)),r=to(mt(i,e,n)),o=to(mt(t,n,i)),a=to(mt(t,n,e));return!!(s!==r&&o!==a||s===0&&eo(i,t,e)||r===0&&eo(i,n,e)||o===0&&eo(t,i,n)||a===0&&eo(t,e,n))}function eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function to(i){return i>0?1:i<0?-1:0}function ef(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lr(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function tf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jh(i,e){let t=vc(i.i,i.x,i.y),n=vc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jl(i,e,t,n){let s=vc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(e,t,n=2){return Gd(e,t,n)}},Cn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zl(e),$l(n,e);let o=e.length;t.forEach(Zl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,$l(n,t[c]);let a=wc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Zl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $l(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ur=class i extends wt{constructor(e=new Hn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,A=t.bevelSize!==void 0?t.bevelSize:p-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sf,x,C=!1,b,B,S,T;f&&(x=f.getSpacedPoints(h),C=!0,d=!1,b=f.computeFrenetFrames(h,!1),B=new Q,S=new Q,T=new Q),d||(g=0,p=0,A=0,m=0);let v=a.extractPoints(l),I=v.shape,L=v.holes;if(!Cn.isClockWise(I)){I=I.reverse();for(let se=0,J=L.length;se<J;se++){let $=L[se];Cn.isClockWise($)&&(L[se]=$.reverse())}}function N(se){let $=10000000000000001e-36,Z=se[0];for(let fe=1;fe<=se.length;fe++){let ce=fe%se.length,Ce=se[ce],Oe=Ce.x-Z.x,ke=Ce.y-Z.y,M=Oe*Oe+ke*ke,_=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(Z.x),Math.abs(Z.y)),V=$*_*_;if(M<=V){se.splice(ce,1),fe--;continue}Z=Ce}}N(I),L.forEach(N);let q=L.length,z=I;for(let se=0;se<q;se++){let J=L[se];I=I.concat(J)}function D(se,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(J,$)}let K=I.length;function R(se,J,$){let Z,fe,ce,Ce=se.x-J.x,Oe=se.y-J.y,ke=$.x-se.x,M=$.y-se.y,_=Ce*Ce+Oe*Oe,V=Ce*M-Oe*ke;if(Math.abs(V)>Number.EPSILON){let ie=Math.sqrt(_),pe=Math.sqrt(ke*ke+M*M),re=J.x-Oe/ie,Fe=J.y+Ce/ie,ve=$.x-M/pe,De=$.y+ke/pe,Qe=((ve-re)*M-(De-Fe)*ke)/(Ce*M-Oe*ke);Z=re+Ce*Qe-se.x,fe=Fe+Oe*Qe-se.y;let ge=Z*Z+fe*fe;if(ge<=2)return new xe(Z,fe);ce=Math.sqrt(ge/2)}else{let ie=!1;Ce>Number.EPSILON?ke>Number.EPSILON&&(ie=!0):Ce<-Number.EPSILON?ke<-Number.EPSILON&&(ie=!0):Math.sign(Oe)===Math.sign(M)&&(ie=!0),ie?(Z=-Oe,fe=Ce,ce=Math.sqrt(_)):(Z=Ce,fe=Oe,ce=Math.sqrt(_/2))}return new xe(Z/ce,fe/ce)}let k=[];for(let se=0,J=z.length,$=J-1,Z=se+1;se<J;se++,$++,Z++)$===J&&($=0),Z===J&&(Z=0),k[se]=R(z[se],z[$],z[Z]);let j=[],te,U=k.concat();for(let se=0,J=q;se<J;se++){let $=L[se];te=[];for(let Z=0,fe=$.length,ce=fe-1,Ce=Z+1;Z<fe;Z++,ce++,Ce++)ce===fe&&(ce=0),Ce===fe&&(Ce=0),te[Z]=R($[Z],$[ce],$[Ce]);j.push(te),U=U.concat(te)}let W;if(g===0)W=Cn.triangulateShape(z,L);else{let se=[],J=[];for(let $=0;$<g;$++){let Z=$/g,fe=p*Math.cos(Z*Math.PI/2),ce=A*Math.sin(Z*Math.PI/2)+m;for(let Ce=0,Oe=z.length;Ce<Oe;Ce++){let ke=D(z[Ce],k[Ce],ce);le(ke.x,ke.y,-fe),Z===0&&se.push(ke)}for(let Ce=0,Oe=q;Ce<Oe;Ce++){let ke=L[Ce];te=j[Ce];let M=[];for(let _=0,V=ke.length;_<V;_++){let ie=D(ke[_],te[_],ce);le(ie.x,ie.y,-fe),Z===0&&M.push(ie)}Z===0&&J.push(M)}}W=Cn.triangulateShape(se,J)}let oe=W.length,he=A+m;for(let se=0;se<K;se++){let J=d?D(I[se],U[se],he):I[se];C?(S.copy(b.normals[0]).multiplyScalar(J.x),B.copy(b.binormals[0]).multiplyScalar(J.y),T.copy(x[0]).add(S).add(B),le(T.x,T.y,T.z)):le(J.x,J.y,0)}for(let se=1;se<=h;se++)for(let J=0;J<K;J++){let $=d?D(I[J],U[J],he):I[J];C?(S.copy(b.normals[se]).multiplyScalar($.x),B.copy(b.binormals[se]).multiplyScalar($.y),T.copy(x[se]).add(S).add(B),le(T.x,T.y,T.z)):le($.x,$.y,u/h*se)}for(let se=g-1;se>=0;se--){let J=se/g,$=p*Math.cos(J*Math.PI/2),Z=A*Math.sin(J*Math.PI/2)+m;for(let fe=0,ce=z.length;fe<ce;fe++){let Ce=D(z[fe],k[fe],Z);le(Ce.x,Ce.y,u+$)}for(let fe=0,ce=L.length;fe<ce;fe++){let Ce=L[fe];te=j[fe];for(let Oe=0,ke=Ce.length;Oe<ke;Oe++){let M=D(Ce[Oe],te[Oe],Z);C?le(M.x,M.y+x[h-1].y,x[h-1].x+$):le(M.x,M.y,u+$)}}}F(),Y();function F(){let se=s.length/3;if(d){let J=0,$=K*J;for(let Z=0;Z<oe;Z++){let fe=W[Z];de(fe[2]+$,fe[1]+$,fe[0]+$)}J=h+g*2,$=K*J;for(let Z=0;Z<oe;Z++){let fe=W[Z];de(fe[0]+$,fe[1]+$,fe[2]+$)}}else{for(let J=0;J<oe;J++){let $=W[J];de($[2],$[1],$[0])}for(let J=0;J<oe;J++){let $=W[J];de($[0]+K*h,$[1]+K*h,$[2]+K*h)}}n.addGroup(se,s.length/3-se,0)}function Y(){let se=s.length/3,J=0;ae(z,J),J+=z.length;for(let $=0,Z=L.length;$<Z;$++){let fe=L[$];ae(fe,J),J+=fe.length}n.addGroup(se,s.length/3-se,1)}function ae(se,J){let $=se.length;for(;--$>=0;){let Z=$,fe=$-1;fe<0&&(fe=se.length-1);for(let ce=0,Ce=h+g*2;ce<Ce;ce++){let Oe=K*ce,ke=K*(ce+1),M=J+Z+Oe,_=J+fe+Oe,V=J+fe+ke,ie=J+Z+ke;X(M,_,V,ie)}}}function le(se,J,$){c.push(se),c.push(J),c.push($)}function de(se,J,$){Ae(se),Ae(J),Ae($);let Z=s.length/3,fe=y.generateTopUV(n,s,Z-3,Z-2,Z-1);E(fe[0]),E(fe[1]),E(fe[2])}function X(se,J,$,Z){Ae(se),Ae(J),Ae(Z),Ae(J),Ae($),Ae(Z);let fe=s.length/3,ce=y.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);E(ce[0]),E(ce[1]),E(ce[3]),E(ce[1]),E(ce[2]),E(ce[3])}function Ae(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function E(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Co[s.type]().fromJSON(s)),new i(n,e.options)}},sf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],A=e[s*3+2],m=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-u),new xe(d,1-A),new xe(m,1-f)]:[new xe(a,1-c),new xe(h,1-u),new xe(p,1-A),new xe(g,1-f)]}};function rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Si=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],A=[],m=[],g=[];for(let f=0;f<h;f++){let y=f*d-o;for(let x=0;x<l;x++){let C=x*u-r;A.push(C,-y,0),m.push(0,0,1),g.push(x/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let x=y+l*f,C=y+l*(f+1),b=y+1+l*(f+1),B=y+1+l*f;p.push(x,C,B),p.push(C,b,B)}this.setIndex(p),this.setAttribute("position",new st(A,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ps=class i extends wt{constructor(e=new or(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,c=new Q,l=new xe,h=new Q,u=[],d=[],p=[],A=[];m(),this.setIndex(A),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function m(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),y(),f()}function g(x){h=e.getPointAt(x/t,h);let C=o.normals[x],b=o.binormals[x];for(let B=0;B<=s;B++){let S=B/s*Math.PI*2,T=Math.sin(S),v=-Math.cos(S);c.x=v*C.x+T*b.x,c.y=v*C.y+T*b.y,c.z=v*C.z+T*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=t;x++)for(let C=1;C<=s;C++){let b=(s+1)*(x-1)+(C-1),B=(s+1)*x+(C-1),S=(s+1)*x+C,T=(s+1)*(x-1)+C;A.push(b,B,T),A.push(B,S,T)}}function y(){for(let x=0;x<=t;x++)for(let C=0;C<=s;C++)l.x=x/t,l.y=C/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dr=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Io=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:r=e,a=2*t-n;break;case Cc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mc:o=e,c=2*n-t;break;case Cc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,A=(n-t)/(s-t),m=A*A,g=m*A,f=-d*g+2*d*m-d*A,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*A+1,x=(-1-p)*g+(1.5+p)*m+.5*A,C=p*g-p*m;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+y*o[l+b]+x*o[c+b]+C*o[u+b];return r}},vo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},wo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&of(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let A=0;A!==n;++A){let m=t[u+A];if(m!==t[d+A]||m!==t[p+A]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=co;var ni=class extends Jt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=zs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var Eo=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var Mo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},fr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Jt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=zs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="vector";var yc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],A=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jh=new Bo,bi=class{constructor(e){this.manager=e!==void 0?e:jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn={},Ec=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yc.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:s});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Dn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,A=p!==0,m=0,g=new ReadableStream({start(f){y();function y(){u.read().then(({done:x,value:C})=>{if(x)f.close();else{m+=C.byteLength;let b=new ProgressEvent("progress",{lengthComputable:A,loaded:m,total:p});for(let B=0,S=h.length;B<S;B++){let T=h[B];T.onProgress&&T.onProgress(b)}f.enqueue(C),y()}},x=>{f.error(x)})}}});return new Response(g)}else throw new Ec(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(A=>p.decode(A))}}}).then(l=>{yc.add(`file:${e}`,l);let h=Dn[e];delete Dn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Dn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Dn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var bo=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xc="\\[\\]\\.:\\/",af=new RegExp("["+Xc+"]","g"),Jc="[^"+Xc+"]",cf="[^"+Xc.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Jc),hf=/(WCOD+)?/.source.replace("WCOD",cf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),ff=new RegExp("^"+lf+hf+uf+df+"$"),pf=["material","materials","bones","map"],Mc=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Mc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x0=new Float32Array(1);var eh=new _t,Ar=class{constructor(e,t,n=0,s=1/0){this.ray=new Ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(th),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sc(e[s],this,n,t);return n.sort(th),n}};function th(i,e){return i.distance-e.distance}function Sc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sc(r[o],e,t,!0)}}var gr=class{constructor(){this.type="ShapePath",this.color=new tt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new xn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(f){let y=[];for(let x=0,C=f.length;x<C;x++){let b=f[x],B=new Hn;B.curves=b.curves,y.push(B)}return y}function n(f,y){let x=y.length,C=!1;for(let b=x-1,B=0;B<x;b=B++){let S=y[b],T=y[B],v=T.x-S.x,I=T.y-S.y;if(Math.abs(I)>Number.EPSILON){if(I<0&&(S=y[B],v=-v,T=y[b],I=-I),f.y<S.y||f.y>T.y)continue;if(f.y===S.y){if(f.x===S.x)return!0}else{let L=I*(f.x-S.x)-v*(f.y-S.y);if(L===0)return!0;if(L<0)continue;C=!C}}else{if(f.y!==S.y)continue;if(T.x<=f.x&&f.x<=S.x||S.x<=f.x&&f.x<=T.x)return!0}}return C}let s=Cn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Hn,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=e?!h:h;let u=[],d=[],p=[],A=0,m;d[A]=void 0,p[A]=[];for(let f=0,y=r.length;f<y;f++)a=r[f],m=a.getPoints(),o=s(m),o=e?!o:o,o?(!h&&d[A]&&A++,d[A]={s:new Hn,p:m},d[A].s.curves=a.curves,h&&A++,p[A]=[]):p[A].push({h:a,p:m[0]});if(!d[0])return t(r);if(d.length>1){let f=!1,y=0;for(let x=0,C=d.length;x<C;x++)u[x]=[];for(let x=0,C=d.length;x<C;x++){let b=p[x];for(let B=0;B<b.length;B++){let S=b[B],T=!0;for(let v=0;v<d.length;v++)n(S.p,d[v].p)&&(x!==v&&y++,T?(T=!1,u[v].push(S)):f=!0);T&&u[x].push(S)}}y>0&&f===!1&&(p=u)}let g;for(let f=0,y=d.length;f<y;f++){c=d[f].s,l.push(c),g=p[f];for(let x=0,C=g.length;x<C;x++)c.holes.push(g[x].h)}return l}};function jc(i,e,t,n){let s=Af(n);switch(t){case Nc:return i*e;case kc:return i*e/s.components*s.byteLength;case zo:return i*e/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case Gc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case qo:return i*e*4/s.components*s.byteLength;case Ir:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fa:case pa:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ga:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(i){switch(i){case wn:case Qc:return{byteLength:1,components:1};case gs:case Hc:case ms:return{byteLength:2,components:1};case ko:case Oo:return{byteLength:2,components:4};case ri:case Go:case yn:return{byteLength:4,components:1};case Fc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _u(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,A)=>p.start-A.start);let d=0;for(let p=1;p<u.length;p++){let A=u[d],m=u[p];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,A=u.length;p<A;p++){let m=u[p];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nA=`float getShadowMask() {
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
}`,iA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sA=`#ifdef USE_SKINNING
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
#endif`,rA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,aA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#ifdef USE_TRANSMISSION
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CA=`uniform sampler2D t2D;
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`#include <common>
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
}`,yA=`#if DEPTH_PACKING == 3200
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
}`,EA=`#define DISTANCE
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
}`,MA=`#define DISTANCE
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`uniform float scale;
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
}`,TA=`uniform vec3 diffuse;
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
}`,RA=`#include <common>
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
}`,LA=`uniform vec3 diffuse;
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
}`,PA=`#define LAMBERT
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
}`,DA=`#define LAMBERT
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
}`,QA=`#define MATCAP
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
}`,HA=`#define MATCAP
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
}`,FA=`#define NORMAL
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
}`,UA=`#define NORMAL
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
}`,NA=`#define PHONG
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
}`,GA=`#define PHONG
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
}`,kA=`#define STANDARD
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
}`,OA=`#define STANDARD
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
}`,zA=`#define TOON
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
}`,VA=`#define TOON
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
}`,qA=`uniform float size;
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
}`,YA=`uniform vec3 diffuse;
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
}`,KA=`#include <common>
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
}`,WA=`uniform vec3 color;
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
}`,XA=`uniform float rotation;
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
}`,JA=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Cf,alphahash_pars_fragment:If,alphamap_fragment:xf,alphamap_pars_fragment:_f,alphatest_fragment:vf,alphatest_pars_fragment:wf,aomap_fragment:yf,aomap_pars_fragment:Ef,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:Bf,beginnormal_vertex:bf,bsdfs:Tf,iridescence_fragment:Rf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:Hf,color_fragment:Ff,color_pars_fragment:Uf,color_pars_vertex:Nf,color_vertex:Gf,common:kf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:zf,displacementmap_pars_vertex:Vf,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:Kf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:Jf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Zf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:Ap,lights_physical_pars_fragment:gp,lights_fragment_begin:mp,lights_fragment_maps:Cp,lights_fragment_end:Ip,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:wp,map_fragment:yp,map_pars_fragment:Ep,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Tp,morphcolor_vertex:Rp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Dp,normal_fragment_begin:Qp,normal_fragment_maps:Hp,normal_pars_fragment:Fp,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Vp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Kp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:Jp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:eA,shadowmap_vertex:tA,shadowmask_pars_fragment:nA,skinbase_vertex:iA,skinning_pars_vertex:sA,skinning_vertex:rA,skinnormal_vertex:oA,specularmap_fragment:aA,specularmap_pars_fragment:cA,tonemapping_fragment:lA,tonemapping_pars_fragment:hA,transmission_fragment:uA,transmission_pars_fragment:dA,uv_pars_fragment:fA,uv_pars_vertex:pA,uv_vertex:AA,worldpos_vertex:gA,background_vert:mA,background_frag:CA,backgroundCube_vert:IA,backgroundCube_frag:xA,cube_vert:_A,cube_frag:vA,depth_vert:wA,depth_frag:yA,distanceRGBA_vert:EA,distanceRGBA_frag:MA,equirect_vert:SA,equirect_frag:BA,linedashed_vert:bA,linedashed_frag:TA,meshbasic_vert:RA,meshbasic_frag:LA,meshlambert_vert:PA,meshlambert_frag:DA,meshmatcap_vert:QA,meshmatcap_frag:HA,meshnormal_vert:FA,meshnormal_frag:UA,meshphong_vert:NA,meshphong_frag:GA,meshphysical_vert:kA,meshphysical_frag:OA,meshtoon_vert:zA,meshtoon_frag:VA,points_vert:qA,points_frag:YA,shadow_vert:KA,shadow_frag:WA,sprite_vert:XA,sprite_frag:JA},ye={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},En={basic:{uniforms:Lt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Lt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Lt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Lt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Lt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Lt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Lt([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Lt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Lt([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Lt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Lt([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Lt([ye.common,ye.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Lt([ye.lights,ye.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};En.physical={uniforms:Lt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xa={r:0,b:0,g:0},Pi=new pn,jA=new _t;function ZA(i,e,t,n,s,r,o){let a=new tt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function A(x){let C=x.isScene===!0?x.background:null;return C&&C.isTexture&&(C=(x.backgroundBlurriness>0?t:e).get(C)),C}function m(x){let C=!1,b=A(x);b===null?f(a,c):b&&b.isColor&&(f(b,1),C=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,C){let b=A(C);b&&(b.isCubeTexture||b.mapping===mr)?(h===void 0&&(h=new ht(new ti(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Li(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(C.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jA.makeRotationFromEuler(Pi)),h.material.toneMapped=nt.getTransfer(b.colorSpace)!==ot,(u!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new Si(2,2),new kt({name:"BackgroundMaterial",uniforms:Li(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=nt.getTransfer(b.colorSpace)!==ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,C){x.getRGB(xa,Kc(i)),n.buffers.color.setClear(xa.r,xa.g,xa.b,C,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,C=1){a.set(x),c=C,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:m,addToRenderList:g,dispose:y}}function $A(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,L,P,N,q){let z=!1,D=u(N,P,L);r!==D&&(r=D,l(r.object)),z=p(I,N,P,q),z&&A(I,N,P,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,C(I,L,P,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,P){let N=P.wireframe===!0,q=n[I.id];q===void 0&&(q={},n[I.id]=q);let z=q[L.id];z===void 0&&(z={},q[L.id]=z);let D=z[N];return D===void 0&&(D=d(c()),z[N]=D),D}function d(I){let L=[],P=[],N=[];for(let q=0;q<t;q++)L[q]=0,P[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,L,P,N){let q=r.attributes,z=L.attributes,D=0,K=P.getAttributes();for(let R in K)if(K[R].location>=0){let j=q[R],te=z[R];if(te===void 0&&(R==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),R==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function A(I,L,P,N){let q={},z=L.attributes,D=0,K=P.getAttributes();for(let R in K)if(K[R].location>=0){let j=z[R];j===void 0&&(R==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),R==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),q[R]=te,D++}r.attributes=q,r.attributesNum=D,r.index=N}function m(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function g(I){f(I,0)}function f(I,L){let P=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;P[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),q[I]!==L&&(i.vertexAttribDivisor(I,L),q[I]=L)}function y(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,N=L.length;P<N;P++)L[P]!==I[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function x(I,L,P,N,q,z,D){D===!0?i.vertexAttribIPointer(I,L,P,q,z):i.vertexAttribPointer(I,L,P,N,q,z)}function C(I,L,P,N){m();let q=N.attributes,z=P.getAttributes(),D=L.defaultAttributeValues;for(let K in z){let R=z[K];if(R.location>=0){let k=q[K];if(k===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let j=k.normalized,te=k.itemSize,U=e.get(k);if(U===void 0)continue;let W=U.buffer,oe=U.type,he=U.bytesPerElement,F=oe===i.INT||oe===i.UNSIGNED_INT||k.gpuType===Go;if(k.isInterleavedBufferAttribute){let Y=k.data,ae=Y.stride,le=k.offset;if(Y.isInstancedInterleavedBuffer){for(let de=0;de<R.locationSize;de++)f(R.location+de,Y.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<R.locationSize;de++)g(R.location+de);i.bindBuffer(i.ARRAY_BUFFER,W);for(let de=0;de<R.locationSize;de++)x(R.location+de,te/R.locationSize,oe,j,ae*he,(le+te/R.locationSize*de)*he,F)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<R.locationSize;Y++)f(R.location+Y,k.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<R.locationSize;Y++)g(R.location+Y);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Y=0;Y<R.locationSize;Y++)x(R.location+Y,te/R.locationSize,oe,j,te*he,te/R.locationSize*Y*he,F)}}else if(D!==void 0){let j=D[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(R.location,j);break;case 3:i.vertexAttrib3fv(R.location,j);break;case 4:i.vertexAttrib4fv(R.location,j);break;default:i.vertexAttrib1fv(R.location,j)}}}}y()}function b(){T();for(let I in n){let L=n[I];for(let P in L){let N=L[P];for(let q in N)h(N[q].object),delete N[q];delete L[P]}delete n[I]}}function B(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let N=L[P];for(let q in N)h(N[q].object),delete N[q];delete L[P]}delete n[I.id]}function S(I){for(let L in n){let P=n[L];if(P[I.id]===void 0)continue;let N=P[I.id];for(let q in N)h(N[q].object),delete N[q];delete P[I.id]}}function T(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:B,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function eg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let A=0;A<u;A++)p+=h[A];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let A=0;A<l.length;A++)o(l[A],h[A],d[A]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let A=0;for(let m=0;m<u;m++)A+=h[m]*d[m];t.update(A,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==on&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==wn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==yn&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=A>0,B=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:C,vertexTextures:b,maxSamples:B}}function ng(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mn,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let A=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||A===null||A.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,x=y*4,C=f.clippingState||null;c.value=C,C=h(A,d,x,p);for(let b=0;b!==x;++b)C[b]=t[b];f.clippingState=C,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,A){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=c.value,A!==!0||g===null){let f=p+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,C=p;x!==m;++x,C+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,C),g[C+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function ig(i){let e=new WeakMap;function t(o,a){return a===Fo?o.mapping=Ti:a===Uo&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fo||a===Uo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ao(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=4,Zh=[.125,.215,.35,.446,.526,.582],Hi=20,Zc=new As,$h=new tt,$c=null,el=0,tl=0,nl=!1,Qi=(1+Math.sqrt(5))/2,_s=1/Qi,eu=[new Q(-Qi,_s,0),new Q(Qi,_s,0),new Q(-_s,0,Qi),new Q(_s,0,Qi),new Q(0,Qi,-_s),new Q(0,Qi,_s),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],sg=new Q,wa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sg}=r;$c=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($c,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ms,format:on,colorSpace:_i,depthBuffer:!1},s=tu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,n,s,r){let c=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor($h),u.toneMapping=On,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let m=new Xs({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new ht(new ti,m),f=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,f=!0):(m.color.copy($h),f=!0);for(let x=0;x<6;x++){let C=x%3;C===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):C===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let b=this._cubeSize;_a(s,C*b,x>2?b:0,b,b),u.setRenderTarget(s),f&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ti||e.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;_a(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eu[(s-r-1)%eu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),m=r/A,g=isFinite(r)?1+Math.floor(h*m):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let f=[],y=0;for(let S=0;S<Hi;++S){let T=S/m,v=Math.exp(-T*T/2);f.push(v),S===0?y+=v:S<g&&(y+=2*v)}for(let S=0;S<f.length;S++)f[S]=f[S]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=A,d.mipInt.value=x-n;let C=this._sizeLods[s],b=3*C*(s>x-vs?s-x+vs:0),B=4*(this._cubeSize-C);_a(t,b,B,3*C,2*C),c.setRenderTarget(t),c.render(u,Zc)}};function rg(i){let e=[],t=[],n=[],s=i,r=i-vs+1+Zh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-vs?c=Zh[o-i+vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,A=6,m=3,g=2,f=1,y=new Float32Array(m*A*p),x=new Float32Array(g*A*p),C=new Float32Array(f*A*p);for(let B=0;B<p;B++){let S=B%3*2/3-1,T=B>2?0:-1,v=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(v,m*A*B),x.set(d,g*A*B);let I=[B,B,B,B,B,B];C.set(I,f*A*B)}let b=new wt;b.setAttribute("position",new Kt(y,m)),b.setAttribute("uv",new Kt(x,g)),b.setAttribute("faceIndex",new Kt(C,f)),e.push(b),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tu(i,e,t){let n=new sn(i,e,t);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function og(i,e,t){let n=new Float32Array(Hi),s=new Q(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dl(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function nu(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function iu(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function ag(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fo||c===Uo,h=c===Ti||c===Ri;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new wa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new wa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lg(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let A in d.attributes)e.remove(d.attributes[A]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,A=u.attributes.position,m=0;if(p!==null){let y=p.array;m=p.version;for(let x=0,C=y.length;x<C;x+=3){let b=y[x+0],B=y[x+1],S=y[x+2];d.push(b,B,B,S,S,b)}}else if(A!==void 0){let y=A.array;m=A.version;for(let x=0,C=y.length/3-1;x<C;x+=3){let b=x+0,B=x+1,S=x+2;d.push(b,B,B,S,S,b)}}else return;let g=new(Yc(d)?js:Js)(d,1);g.version=m;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function hg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,A){A!==0&&(i.drawElementsInstanced(n,p,r,d*o,A),t.update(p,n,A))}function h(d,p,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,A);let g=0;for(let f=0;f<A;f++)g+=p[f];t.update(g,n,1)}function u(d,p,A,m){if(A===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],m[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,m,0,A);let f=0;for(let y=0;y<A;y++)f+=p[y]*m[y];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,e,t){let n=new WeakMap,s=new It;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;p===!0&&(x=1),A===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,b=1;C>e.maxTextureSize&&(b=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let B=new Float32Array(C*b*4*u),S=new Ks(B,C,b,u);S.type=yn,S.needsUpdate=!0;let T=x*4;for(let I=0;I<u;I++){let L=g[I],P=f[I],N=y[I],q=C*b*4*I;for(let z=0;z<L.count;z++){let D=z*T;p===!0&&(s.fromBufferAttribute(L,z),B[q+D+0]=s.x,B[q+D+1]=s.y,B[q+D+2]=s.z,B[q+D+3]=0),A===!0&&(s.fromBufferAttribute(P,z),B[q+D+4]=s.x,B[q+D+5]=s.y,B[q+D+6]=s.z,B[q+D+7]=0),m===!0&&(s.fromBufferAttribute(N,z),B[q+D+8]=s.x,B[q+D+9]=s.y,B[q+D+10]=s.z,B[q+D+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new xe(C,b)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let A=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var vu=new Wt,su=new vi(1,1),wu=new Ks,yu=new fo,Eu=new $s,ru=[],ou=[],au=new Float32Array(16),cu=new Float32Array(9),lu=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Et(t,n)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),Et(t,n)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(yt(t,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Et(t,n)}}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(su.compareFunction=Vc,r=su):r=vu,t.setTexture2D(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yu,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eu,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wu,s)}function Pg(i){switch(i){case 5126:return pg;case 35664:return Ag;case 35665:return gg;case 35666:return mg;case 35674:return Cg;case 35675:return Ig;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return wg;case 35669:case 35673:return yg;case 5125:return Eg;case 36294:return Mg;case 36295:return Sg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Qg(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Hg(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Ug(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ng(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gg(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function zg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function qg(i,e){i.uniform1uiv(this.addr,e)}function Yg(i,e){i.uniform2uiv(this.addr,e)}function Kg(i,e){i.uniform3uiv(this.addr,e)}function Wg(i,e){i.uniform4uiv(this.addr,e)}function Xg(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vu,r[o])}function Jg(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yu,r[o])}function jg(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Eu,r[o])}function Zg(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wu,r[o])}function $g(i){switch(i){case 5126:return Dg;case 35664:return Qg;case 35665:return Hg;case 35666:return Fg;case 35674:return Ug;case 35675:return Ng;case 35676:return Gg;case 5124:case 35670:return kg;case 35667:case 35671:return Og;case 35668:case 35672:return zg;case 35669:case 35673:return Vg;case 5125:return qg;case 36294:return Yg;case 36295:return Kg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Zg}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}},rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function em(i,e,t){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),o=il.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hu(t,l===void 0?new sl(a,i,e):new rl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ol(a),hu(t,u)),t=u}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);em(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tm=37297,nm=0;function im(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var du=new We;function sm(i){nt._getMatrix(du,nt.workingColorSpace,i);let e=`mat3( ${du.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Vs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+im(i.getShaderSource(e),a)}else return r}function rm(i,e){let t=sm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function om(i,e){let t;switch(e){case Eh:t="Linear";break;case Mh:t="Reinhard";break;case Sh:t="Cineon";break;case Bh:t="ACESFilmic";break;case Th:t="AgX";break;case Rh:t="Neutral";break;case bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new Q;function am(){nt.getLuminanceCoefficients(va);let i=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function lm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function wr(i){return i!==""}function pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var um=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(um,fm)}var dm=new Map;function fm(i,e){let t=je[e];if(t===void 0){let n=dm.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(pm,Am)}function Am(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(e="SHADOWMAP_TYPE_VSM"),e}function mm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ti:case Ri:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:e="ENVMAP_MODE_REFRACTION";break}return e}function Im(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case wh:e="ENVMAP_BLENDING_MIX";break;case yh:e="ENVMAP_BLENDING_ADD";break}return e}function xm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _m(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gm(t),l=mm(t),h=Cm(t),u=Im(t),d=xm(t),p=cm(t),A=lm(r),m=s.createProgram(),g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(wr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(wr).join(`
`),f.length>0&&(f+=`
`)):(g=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),f=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?je.tonemapping_pars_fragment:"",t.toneMapping!==On?om("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,rm("linearToOutputTexel",t.outputColorSpace),am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),o=al(o),o=pu(o,t),o=Au(o,t),a=al(a),a=pu(a,t),a=Au(a,t),o=gu(o),a=gu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=y+g+o,C=y+f+a,b=uu(s,s.VERTEX_SHADER,x),B=uu(s,s.FRAGMENT_SHADER,C);s.attachShader(m,b),s.attachShader(m,B),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(B)||"",z=P.trim(),D=N.trim(),K=q.trim(),R=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,B);else{let j=fu(s,b,"vertex"),te=fu(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+j+`
`+te)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||K==="")&&(k=!1);k&&(L.diagnostics={runnable:R,programLog:z,vertexShader:{log:D,prefix:g},fragmentShader:{log:K,prefix:f}})}s.deleteShader(b),s.deleteShader(B),T=new ws(s,m),v=hm(s,m)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,tm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=B,this}var vm=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=vm++,this.code=e,this.usedTimes=0}};function wm(i,e,t,n,s,r,o){let a=new hs,c=new cl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,I,L,P,N){let q=P.fog,z=N.geometry,D=v.isMeshStandardMaterial?P.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||D),R=K&&K.mapping===mr?K.image.height:null,k=A[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=j!==void 0?j.length:0,U=0;z.morphAttributes.position!==void 0&&(U=1),z.morphAttributes.normal!==void 0&&(U=2),z.morphAttributes.color!==void 0&&(U=3);let W,oe,he,F;if(k){let rt=En[k];W=rt.vertexShader,oe=rt.fragmentShader}else W=v.vertexShader,oe=v.fragmentShader,c.update(v),he=c.getVertexShaderID(v),F=c.getFragmentShaderID(v);let Y=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),le=N.isInstancedMesh===!0,de=N.isBatchedMesh===!0,X=!!v.map,Ae=!!v.matcap,E=!!K,se=!!v.aoMap,J=!!v.lightMap,$=!!v.bumpMap,Z=!!v.normalMap,fe=!!v.displacementMap,ce=!!v.emissiveMap,Ce=!!v.metalnessMap,Oe=!!v.roughnessMap,ke=v.anisotropy>0,M=v.clearcoat>0,_=v.dispersion>0,V=v.iridescence>0,ie=v.sheen>0,pe=v.transmission>0,re=ke&&!!v.anisotropyMap,Fe=M&&!!v.clearcoatMap,ve=M&&!!v.clearcoatNormalMap,De=M&&!!v.clearcoatRoughnessMap,Qe=V&&!!v.iridescenceMap,ge=V&&!!v.iridescenceThicknessMap,Se=ie&&!!v.sheenColorMap,Ye=ie&&!!v.sheenRoughnessMap,Ue=!!v.specularMap,Ee=!!v.specularColorMap,Je=!!v.specularIntensityMap,H=pe&&!!v.transmissionMap,_e=pe&&!!v.thicknessMap,we=!!v.gradientMap,Re=!!v.alphaMap,me=v.alphaTest>0,ue=!!v.alphaHash,He=!!v.extensions,Xe=On;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let lt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:oe,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:F,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:de,batchingColor:de&&N._colorsTexture!==null,instancing:le,instancingColor:le&&N.instanceColor!==null,instancingMorph:le&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_i,alphaToCoverage:!!v.alphaToCoverage,map:X,matcap:Ae,envMap:E,envMapMode:E&&K.mapping,envMapCubeUVHeight:R,aoMap:se,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:d&&fe,emissiveMap:ce,normalMapObjectSpace:Z&&v.normalMapType===Qh,normalMapTangentSpace:Z&&v.normalMapType===zc,metalnessMap:Ce,roughnessMap:Oe,anisotropy:ke,anisotropyMap:re,clearcoat:M,clearcoatMap:Fe,clearcoatNormalMap:ve,clearcoatRoughnessMap:De,dispersion:_,iridescence:V,iridescenceMap:Qe,iridescenceThicknessMap:ge,sheen:ie,sheenColorMap:Se,sheenRoughnessMap:Ye,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:Je,transmission:pe,transmissionMap:H,thicknessMap:_e,gradientMap:we,opaque:v.transparent===!1&&v.blending===Ii&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:me,alphaHash:ue,combine:v.combine,mapUv:X&&m(v.map.channel),aoMapUv:se&&m(v.aoMap.channel),lightMapUv:J&&m(v.lightMap.channel),bumpMapUv:$&&m(v.bumpMap.channel),normalMapUv:Z&&m(v.normalMap.channel),displacementMapUv:fe&&m(v.displacementMap.channel),emissiveMapUv:ce&&m(v.emissiveMap.channel),metalnessMapUv:Ce&&m(v.metalnessMap.channel),roughnessMapUv:Oe&&m(v.roughnessMap.channel),anisotropyMapUv:re&&m(v.anisotropyMap.channel),clearcoatMapUv:Fe&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&m(v.sheenRoughnessMap.channel),specularMapUv:Ue&&m(v.specularMap.channel),specularColorMapUv:Ee&&m(v.specularColorMap.channel),specularIntensityMapUv:Je&&m(v.specularIntensityMap.channel),transmissionMapUv:H&&m(v.transmissionMap.channel),thicknessMapUv:_e&&m(v.thicknessMap.channel),alphaMapUv:Re&&m(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||ke),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(X||Re),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:U,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:X&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function f(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.customVertexShaderID),I.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)I.push(L),I.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(y(I,v),x(I,v),I.push(i.outputColorSpace)),I.push(v.customProgramCacheKey),I.join()}function y(v,I){v.push(I.precision),v.push(I.outputColorSpace),v.push(I.envMapMode),v.push(I.envMapCubeUVHeight),v.push(I.mapUv),v.push(I.alphaMapUv),v.push(I.lightMapUv),v.push(I.aoMapUv),v.push(I.bumpMapUv),v.push(I.normalMapUv),v.push(I.displacementMapUv),v.push(I.emissiveMapUv),v.push(I.metalnessMapUv),v.push(I.roughnessMapUv),v.push(I.anisotropyMapUv),v.push(I.clearcoatMapUv),v.push(I.clearcoatNormalMapUv),v.push(I.clearcoatRoughnessMapUv),v.push(I.iridescenceMapUv),v.push(I.iridescenceThicknessMapUv),v.push(I.sheenColorMapUv),v.push(I.sheenRoughnessMapUv),v.push(I.specularMapUv),v.push(I.specularColorMapUv),v.push(I.specularIntensityMapUv),v.push(I.transmissionMapUv),v.push(I.thicknessMapUv),v.push(I.combine),v.push(I.fogExp2),v.push(I.sizeAttenuation),v.push(I.morphTargetsCount),v.push(I.morphAttributeCount),v.push(I.numDirLights),v.push(I.numPointLights),v.push(I.numSpotLights),v.push(I.numSpotLightMaps),v.push(I.numHemiLights),v.push(I.numRectAreaLights),v.push(I.numDirLightShadows),v.push(I.numPointLightShadows),v.push(I.numSpotLightShadows),v.push(I.numSpotLightShadowsWithMaps),v.push(I.numLightProbes),v.push(I.shadowMapType),v.push(I.toneMapping),v.push(I.numClippingPlanes),v.push(I.numClipIntersection),v.push(I.depthPacking)}function x(v,I){a.disableAll(),I.supportsVertexTextures&&a.enable(0),I.instancing&&a.enable(1),I.instancingColor&&a.enable(2),I.instancingMorph&&a.enable(3),I.matcap&&a.enable(4),I.envMap&&a.enable(5),I.normalMapObjectSpace&&a.enable(6),I.normalMapTangentSpace&&a.enable(7),I.clearcoat&&a.enable(8),I.iridescence&&a.enable(9),I.alphaTest&&a.enable(10),I.vertexColors&&a.enable(11),I.vertexAlphas&&a.enable(12),I.vertexUv1s&&a.enable(13),I.vertexUv2s&&a.enable(14),I.vertexUv3s&&a.enable(15),I.vertexTangents&&a.enable(16),I.anisotropy&&a.enable(17),I.alphaHash&&a.enable(18),I.batching&&a.enable(19),I.dispersion&&a.enable(20),I.batchingColor&&a.enable(21),I.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),v.push(a.mask)}function C(v){let I=A[v.type],L;if(I){let P=En[I];L=Yh.clone(P.uniforms)}else L=v.uniforms;return L}function b(v,I){let L;for(let P=0,N=h.length;P<N;P++){let q=h[P];if(q.cacheKey===I){L=q,++L.usedTimes;break}}return L===void 0&&(L=new _m(i,I,v,r),h.push(L)),L}function B(v){if(--v.usedTimes===0){let I=h.indexOf(v);h[I]=h[h.length-1],h.pop(),v.destroy()}}function S(v){c.remove(v)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:C,acquireProgram:b,releaseProgram:B,releaseShaderCache:S,programs:h,dispose:T}}function ym(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,A,m,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:A,renderOrder:u.renderOrder,z:m,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=A,f.renderOrder=u.renderOrder,f.z=m,f.group=g),e++,f}function a(u,d,p,A,m,g){let f=o(u,d,p,A,m,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,A,m,g){let f=o(u,d,p,A,m,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Em),n.length>1&&n.sort(d||Cu),s.length>1&&s.sort(d||Cu)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Mm(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Iu,i.set(n,[o])):s>=r.length?(o=new Iu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new tt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function Bm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bm=0;function Tm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rm(i){let e=new Sm,t=Bm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let s=new Q,r=new _t,o=new _t;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,A=0,m=0,g=0,f=0,y=0,x=0,C=0,b=0,B=0,S=0;l.sort(Tm);for(let v=0,I=l.length;v<I;v++){let L=l[v],P=L.color,N=L.intensity,q=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],N);S++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,R=t.get(L);R.shadowIntensity=K.intensity,R.shadowBias=K.bias,R.shadowNormalBias=K.normalBias,R.shadowRadius=K.radius,R.shadowMapSize=K.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=D,p++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(P).multiplyScalar(N),D.distance=q,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[m]=D;let K=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&B++),n.spotLightMatrix[m]=K.matrix,L.castShadow){let R=t.get(L);R.shadowIntensity=K.intensity,R.shadowBias=K.bias,R.shadowNormalBias=K.normalBias,R.shadowRadius=K.radius,R.shadowMapSize=K.mapSize,n.spotShadow[m]=R,n.spotShadowMap[m]=z,C++}m++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(P).multiplyScalar(N),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=D,g++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let K=L.shadow,R=t.get(L);R.shadowIntensity=K.intensity,R.shadowBias=K.bias,R.shadowNormalBias=K.normalBias,R.shadowRadius=K.radius,R.shadowMapSize=K.mapSize,R.shadowCameraNear=K.camera.near,R.shadowCameraFar=K.camera.far,n.pointShadow[A]=R,n.pointShadowMap[A]=z,n.pointShadowMatrix[A]=L.shadow.matrix,x++}n.point[A]=D,A++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(N),D.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[f]=D,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==A||T.spotLength!==m||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==y||T.numPointShadows!==x||T.numSpotShadows!==C||T.numSpotMaps!==b||T.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=g,n.point.length=A,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=C+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=S,T.directionalLength=p,T.pointLength=A,T.spotLength=m,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=y,T.numPointShadows=x,T.numSpotShadows=C,T.numSpotMaps=b,T.numLightProbes=S,n.version=bm++)}function c(l,h){let u=0,d=0,p=0,A=0,m=0,g=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let x=l[f];if(x.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(x.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let C=n.rectArea[A];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),A++}else if(x.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function xu(i){let e=new Rm(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Lm(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new xu(i),e.set(s,[a])):r>=o.length?(a=new xu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dm=`uniform sampler2D shadow_pass;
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
}`;function Qm(i,e,t){let n=new tr,s=new xe,r=new xe,o=new It,a=new Io({depthPacking:Dh}),c=new xo,l={},h=t.maxTextureSize,u={[Fn]:Qt,[Qt]:Fn,[vn]:vn},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Pm,fragmentShader:Dm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let A=new wt;A.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ht(A,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let f=this.type;this.render=function(B,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||B.length===0)return;let v=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(kn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==_n&&this.type===_n,q=f===_n&&this.type!==_n;for(let z=0,D=B.length;z<D;z++){let K=B[z],R=K.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let k=R.getFrameExtents();if(s.multiply(k),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,R.mapSize.y=r.y)),R.map===null||N===!0||q===!0){let te=this.type!==_n?{minFilter:nn,magFilter:nn}:{};R.map!==null&&R.map.dispose(),R.map=new sn(s.x,s.y,te),R.map.texture.name=K.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let j=R.getViewportCount();for(let te=0;te<j;te++){let U=R.getViewport(te);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),P.viewport(o),R.updateMatrices(K,te),n=R.getFrustum(),C(S,T,R.camera,K,this.type)}R.isPointLightShadow!==!0&&this.type===_n&&y(R,T),R.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(v,I,L)};function y(B,S){let T=e.update(m);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,p.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,m,null),p.uniforms.shadow_pass.value=B.mapPass.texture,p.uniforms.resolution.value=B.mapSize,p.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(S,null,T,p,m,null)}function x(B,S,T,v){let I=null,L=T.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(L!==void 0)I=L;else if(I=T.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=I.uuid,N=S.uuid,q=l[P];q===void 0&&(q={},l[P]=q);let z=q[N];z===void 0&&(z=I.clone(),q[N]=z,S.addEventListener("dispose",b)),I=z}if(I.visible=S.visible,I.wireframe=S.wireframe,v===_n?I.side=S.shadowSide!==null?S.shadowSide:S.side:I.side=S.shadowSide!==null?S.shadowSide:u[S.side],I.alphaMap=S.alphaMap,I.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,I.map=S.map,I.clipShadows=S.clipShadows,I.clippingPlanes=S.clippingPlanes,I.clipIntersection=S.clipIntersection,I.displacementMap=S.displacementMap,I.displacementScale=S.displacementScale,I.displacementBias=S.displacementBias,I.wireframeLinewidth=S.wireframeLinewidth,I.linewidth=S.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=i.properties.get(I);P.light=T}return I}function C(B,S,T,v,I){if(B.visible===!1)return;if(B.layers.test(S.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&I===_n)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,B.matrixWorld);let N=e.update(B),q=B.material;if(Array.isArray(q)){let z=N.groups;for(let D=0,K=z.length;D<K;D++){let R=z[D],k=q[R.materialIndex];if(k&&k.visible){let j=x(B,k,v,I);B.onBeforeShadow(i,B,S,T,N,j,R),i.renderBufferDirect(T,null,N,j,B,R),B.onAfterShadow(i,B,S,T,N,j,R)}}}else if(q.visible){let z=x(B,q,v,I);B.onBeforeShadow(i,B,S,T,N,z,null),i.renderBufferDirect(T,null,N,z,B,null),B.onAfterShadow(i,B,S,T,N,z,null)}}let P=B.children;for(let N=0,q=P.length;N<q;N++)C(P[N],S,T,v,I)}function b(B){B.target.removeEventListener("dispose",b);for(let T in l){let v=l[T],I=B.target.uuid;I in v&&(v[I].dispose(),delete v[I])}}}var Hm={[To]:Ro,[Lo]:Qo,[Po]:Ho,[xi]:Do,[Ro]:To,[Qo]:Lo,[Ho]:Po,[Do]:xi};function Fm(i,e){function t(){let H=!1,_e=new It,we=null,Re=new It(0,0,0,0);return{setMask:function(me){we!==me&&!H&&(i.colorMask(me,me,me,me),we=me)},setLocked:function(me){H=me},setClear:function(me,ue,He,Xe,lt){lt===!0&&(me*=Xe,ue*=Xe,He*=Xe),_e.set(me,ue,He,Xe),Re.equals(_e)===!1&&(i.clearColor(me,ue,He,Xe),Re.copy(_e))},reset:function(){H=!1,we=null,Re.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,we=null,Re=null,me=null;return{setReversed:function(ue){if(_e!==ue){let He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),_e=ue;let Xe=me;me=null,this.setClear(Xe)}},getReversed:function(){return _e},setTest:function(ue){ue?Y(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ue){we!==ue&&!H&&(i.depthMask(ue),we=ue)},setFunc:function(ue){if(_e&&(ue=Hm[ue]),Re!==ue){switch(ue){case To:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ue}},setLocked:function(ue){H=ue},setClear:function(ue){me!==ue&&(_e&&(ue=1-ue),i.clearDepth(ue),me=ue)},reset:function(){H=!1,we=null,Re=null,me=null,_e=!1}}}function s(){let H=!1,_e=null,we=null,Re=null,me=null,ue=null,He=null,Xe=null,lt=null;return{setTest:function(rt){H||(rt?Y(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(rt){_e!==rt&&!H&&(i.stencilMask(rt),_e=rt)},setFunc:function(rt,Bn,gn){(we!==rt||Re!==Bn||me!==gn)&&(i.stencilFunc(rt,Bn,gn),we=rt,Re=Bn,me=gn)},setOp:function(rt,Bn,gn){(ue!==rt||He!==Bn||Xe!==gn)&&(i.stencilOp(rt,Bn,gn),ue=rt,He=Bn,Xe=gn)},setLocked:function(rt){H=rt},setClear:function(rt){lt!==rt&&(i.clearStencil(rt),lt=rt)},reset:function(){H=!1,_e=null,we=null,Re=null,me=null,ue=null,He=null,Xe=null,lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],A=null,m=!1,g=null,f=null,y=null,x=null,C=null,b=null,B=null,S=new tt(0,0,0),T=0,v=!1,I=null,L=null,P=null,N=null,q=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,K=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=K>=1):R.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=K>=2);let k=null,j={},te=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),W=new It().fromArray(te),oe=new It().fromArray(U);function he(H,_e,we,Re){let me=new Uint8Array(4),ue=i.createTexture();i.bindTexture(H,ue),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<we;He++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(_e+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ue}let F={};F[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(xi),$(!1),Z(Bc),Y(i.CULL_FACE),se(kn);function Y(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ae(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function le(H,_e){return u[H]!==_e?(i.bindFramebuffer(H,_e),u[H]=_e,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function de(H,_e){let we=p,Re=!1;if(H){we=d.get(_e),we===void 0&&(we=[],d.set(_e,we));let me=H.textures;if(we.length!==me.length||we[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,He=me.length;ue<He;ue++)we[ue]=i.COLOR_ATTACHMENT0+ue;we.length=me.length,Re=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Re=!0);Re&&i.drawBuffers(we)}function X(H){return A!==H?(i.useProgram(H),A=H,!0):!1}let Ae={[$n]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};Ae[ch]=i.MIN,Ae[lh]=i.MAX;let E={[hh]:i.ZERO,[uh]:i.ONE,[dh]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[Ih]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(H,_e,we,Re,me,ue,He,Xe,lt,rt){if(H===kn){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(Y(i.BLEND),m=!0),H!==rh){if(H!==g||rt!==v){if((f!==$n||C!==$n)&&(i.blendEquation(i.FUNC_ADD),f=$n,C=$n),rt)switch(H){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,x=null,b=null,B=null,S.set(0,0,0),T=0,g=H,v=rt}return}me=me||_e,ue=ue||we,He=He||Re,(_e!==f||me!==C)&&(i.blendEquationSeparate(Ae[_e],Ae[me]),f=_e,C=me),(we!==y||Re!==x||ue!==b||He!==B)&&(i.blendFuncSeparate(E[we],E[Re],E[ue],E[He]),y=we,x=Re,b=ue,B=He),(Xe.equals(S)===!1||lt!==T)&&(i.blendColor(Xe.r,Xe.g,Xe.b,lt),S.copy(Xe),T=lt),g=H,v=!1}function J(H,_e){H.side===vn?ae(i.CULL_FACE):Y(i.CULL_FACE);let we=H.side===Qt;_e&&(we=!we),$(we),H.blending===Ii&&H.transparent===!1?se(kn):se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Re=H.stencilWrite;a.setTest(Re),Re&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ce(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function Z(H){H!==nh?(Y(i.CULL_FACE),H!==L&&(H===Bc?i.cullFace(i.BACK):H===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),L=H}function fe(H){H!==P&&(D&&i.lineWidth(H),P=H)}function ce(H,_e,we){H?(Y(i.POLYGON_OFFSET_FILL),(N!==_e||q!==we)&&(i.polygonOffset(_e,we),N=_e,q=we)):ae(i.POLYGON_OFFSET_FILL)}function Ce(H){H?Y(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Oe(H){H===void 0&&(H=i.TEXTURE0+z-1),k!==H&&(i.activeTexture(H),k=H)}function ke(H,_e,we){we===void 0&&(k===null?we=i.TEXTURE0+z-1:we=k);let Re=j[we];Re===void 0&&(Re={type:void 0,texture:void 0},j[we]=Re),(Re.type!==H||Re.texture!==_e)&&(k!==we&&(i.activeTexture(we),k=we),i.bindTexture(H,_e||F[H]),Re.type=H,Re.texture=_e)}function M(){let H=j[k];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(H){W.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function Ye(H){oe.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Ue(H,_e){let we=l.get(_e);we===void 0&&(we=new WeakMap,l.set(_e,we));let Re=we.get(H);Re===void 0&&(Re=i.getUniformBlockIndex(_e,H.name),we.set(H,Re))}function Ee(H,_e){let Re=l.get(_e).get(H);c.get(_e)!==Re&&(i.uniformBlockBinding(_e,Re,H.__bindingPointIndex),c.set(_e,Re))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,j={},u={},d=new WeakMap,p=[],A=null,m=!1,g=null,f=null,y=null,x=null,C=null,b=null,B=null,S=new tt(0,0,0),T=0,v=!1,I=null,L=null,P=null,N=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ae,bindFramebuffer:le,drawBuffers:de,useProgram:X,setBlending:se,setMaterial:J,setFlipSided:$,setCullFace:Z,setLineWidth:fe,setPolygonOffset:ce,setScissorTest:Ce,activeTexture:Oe,bindTexture:ke,unbindTexture:M,compressedTexImage2D:_,compressedTexImage3D:V,texImage2D:Qe,texImage3D:ge,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:De,texSubImage2D:ie,texSubImage3D:pe,compressedTexSubImage2D:re,compressedTexSubImage3D:Fe,scissor:Se,viewport:Ye,reset:Je}}function Um(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(M,_){return p?new OffscreenCanvas(M,_):Ys("canvas")}function m(M,_,V){let ie=1,pe=ke(M);if((pe.width>V||pe.height>V)&&(ie=V/Math.max(pe.width,pe.height)),ie<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let re=Math.floor(ie*pe.width),Fe=Math.floor(ie*pe.height);u===void 0&&(u=A(re,Fe));let ve=_?A(re,Fe):u;return ve.width=re,ve.height=Fe,ve.getContext("2d").drawImage(M,0,0,re,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+re+"x"+Fe+")."),ve}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),M;return M}function g(M){return M.generateMipmaps}function f(M){i.generateMipmap(M)}function y(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(M,_,V,ie,pe=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let re=_;if(_===i.RED&&(V===i.FLOAT&&(re=i.R32F),V===i.HALF_FLOAT&&(re=i.R16F),V===i.UNSIGNED_BYTE&&(re=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.R8UI),V===i.UNSIGNED_SHORT&&(re=i.R16UI),V===i.UNSIGNED_INT&&(re=i.R32UI),V===i.BYTE&&(re=i.R8I),V===i.SHORT&&(re=i.R16I),V===i.INT&&(re=i.R32I)),_===i.RG&&(V===i.FLOAT&&(re=i.RG32F),V===i.HALF_FLOAT&&(re=i.RG16F),V===i.UNSIGNED_BYTE&&(re=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RG8UI),V===i.UNSIGNED_SHORT&&(re=i.RG16UI),V===i.UNSIGNED_INT&&(re=i.RG32UI),V===i.BYTE&&(re=i.RG8I),V===i.SHORT&&(re=i.RG16I),V===i.INT&&(re=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RGB8UI),V===i.UNSIGNED_SHORT&&(re=i.RGB16UI),V===i.UNSIGNED_INT&&(re=i.RGB32UI),V===i.BYTE&&(re=i.RGB8I),V===i.SHORT&&(re=i.RGB16I),V===i.INT&&(re=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),V===i.UNSIGNED_INT&&(re=i.RGBA32UI),V===i.BYTE&&(re=i.RGBA8I),V===i.SHORT&&(re=i.RGBA16I),V===i.INT&&(re=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),_===i.RGBA){let Fe=pe?Vs:nt.getTransfer(ie);V===i.FLOAT&&(re=i.RGBA32F),V===i.HALF_FLOAT&&(re=i.RGBA16F),V===i.UNSIGNED_BYTE&&(re=Fe===ot?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function C(M,_){let V;return M?_===null||_===ri||_===Cs?V=i.DEPTH24_STENCIL8:_===yn?V=i.DEPTH32F_STENCIL8:_===gs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ri||_===Cs?V=i.DEPTH_COMPONENT24:_===yn?V=i.DEPTH_COMPONENT32F:_===gs&&(V=i.DEPTH_COMPONENT16),V}function b(M,_){return g(M)===!0||M.isFramebufferTexture&&M.minFilter!==nn&&M.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function B(M){let _=M.target;_.removeEventListener("dispose",B),T(_),_.isVideoTexture&&h.delete(_)}function S(M){let _=M.target;_.removeEventListener("dispose",S),I(_)}function T(M){let _=n.get(M);if(_.__webglInit===void 0)return;let V=M.source,ie=d.get(V);if(ie){let pe=ie[_.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&v(M),Object.keys(ie).length===0&&d.delete(V)}n.remove(M)}function v(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let V=M.source,ie=d.get(V);delete ie[_.__cacheKey],o.memory.textures--}function I(M){let _=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let pe=0;pe<_.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(_.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[ie]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=M.textures;for(let ie=0,pe=V.length;ie<pe;ie++){let re=n.get(V[ie]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(V[ie])}n.remove(M)}let L=0;function P(){L=0}function N(){let M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function q(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function z(M,_){let V=n.get(M);if(M.isVideoTexture&&Ce(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&V.__version!==M.version){let ie=M.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(V,M,_);return}}else M.isExternalTexture&&(V.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function D(M,_){let V=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&V.__version!==M.version){F(V,M,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function K(M,_){let V=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&V.__version!==M.version){F(V,M,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function R(M,_){let V=n.get(M);if(M.version>0&&V.__version!==M.version){Y(V,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let k={[oo]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},j={[nn]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},te={[Hh]:i.NEVER,[Oh]:i.ALWAYS,[Fh]:i.LESS,[Vc]:i.LEQUAL,[Uh]:i.EQUAL,[kh]:i.GEQUAL,[Nh]:i.GREATER,[Gh]:i.NOTEQUAL};function U(M,_){if(_.type===yn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===No||_.magFilter===Cr||_.magFilter===si||_.minFilter===fn||_.minFilter===No||_.minFilter===Cr||_.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,k[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,k[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,k[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,j[_.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,j[_.minFilter]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==Cr&&_.minFilter!==si||_.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function W(M,_){let V=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",B));let ie=_.source,pe=d.get(ie);pe===void 0&&(pe={},d.set(ie,pe));let re=q(_);if(re!==M.__cacheKey){pe[re]===void 0&&(pe[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),pe[re].usedTimes++;let Fe=pe[M.__cacheKey];Fe!==void 0&&(pe[M.__cacheKey].usedTimes--,Fe.usedTimes===0&&v(_)),M.__cacheKey=re,M.__webglTexture=pe[re].texture}return V}function oe(M,_,V){return Math.floor(Math.floor(M/V)/_)}function he(M,_,V,ie){let re=M.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,ie,_.data);else{re.sort((ge,Se)=>ge.start-Se.start);let Fe=0;for(let ge=1;ge<re.length;ge++){let Se=re[Fe],Ye=re[ge],Ue=Se.start+Se.count,Ee=oe(Ye.start,_.width,4),Je=oe(Se.start,_.width,4);Ye.start<=Ue+1&&Ee===Je&&oe(Ye.start+Ye.count-1,_.width,4)===Ee?Se.count=Math.max(Se.count,Ye.start+Ye.count-Se.start):(++Fe,re[Fe]=Ye)}re.length=Fe+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ge=0,Se=re.length;ge<Se;ge++){let Ye=re[ge],Ue=Math.floor(Ye.start/4),Ee=Math.ceil(Ye.count/4),Je=Ue%_.width,H=Math.floor(Ue/_.width),_e=Ee,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Je,H,_e,we,V,ie,_.data)}M.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Qe)}}function F(M,_,V){let ie=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=i.TEXTURE_3D);let pe=W(M,_),re=_.source;t.bindTexture(ie,M.__webglTexture,i.TEXTURE0+V);let Fe=n.get(re);if(re.version!==Fe.__version||pe===!0){t.activeTexture(i.TEXTURE0+V);let ve=nt.getPrimaries(nt.workingColorSpace),De=_.colorSpace===zn?null:nt.getPrimaries(_.colorSpace),Qe=_.colorSpace===zn||ve===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ge=m(_.image,!1,s.maxTextureSize);ge=Oe(_,ge);let Se=r.convert(_.format,_.colorSpace),Ye=r.convert(_.type),Ue=x(_.internalFormat,Se,Ye,_.colorSpace,_.isVideoTexture);U(ie,_);let Ee,Je=_.mipmaps,H=_.isVideoTexture!==!0,_e=Fe.__version===void 0||pe===!0,we=re.dataReady,Re=b(_,ge);if(_.isDepthTexture)Ue=C(_.format===Is,_.type),_e&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ue,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Se,Ye,null));else if(_.isDataTexture)if(Je.length>0){H&&_e&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Je[0].width,Je[0].height);for(let me=0,ue=Je.length;me<ue;me++)Ee=Je[me],H?we&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Ye,Ee.data):t.texImage2D(i.TEXTURE_2D,me,Ue,Ee.width,Ee.height,0,Se,Ye,Ee.data);_.generateMipmaps=!1}else H?(_e&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,ge.width,ge.height),we&&he(_,ge,Se,Ye)):t.texImage2D(i.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Se,Ye,ge.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){H&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,Je[0].width,Je[0].height,ge.depth);for(let me=0,ue=Je.length;me<ue;me++)if(Ee=Je[me],_.format!==on)if(Se!==null)if(H){if(we)if(_.layerUpdates.size>0){let He=jc(Ee.width,Ee.height,_.format,_.type);for(let Xe of _.layerUpdates){let lt=Ee.data.subarray(Xe*He/Ee.data.BYTES_PER_ELEMENT,(Xe+1)*He/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Xe,Ee.width,Ee.height,1,Se,lt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,ge.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Ue,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,ge.depth,Se,Ye,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Ue,Ee.width,Ee.height,ge.depth,0,Se,Ye,Ee.data)}else{H&&_e&&t.texStorage2D(i.TEXTURE_2D,Re,Ue,Je[0].width,Je[0].height);for(let me=0,ue=Je.length;me<ue;me++)Ee=Je[me],_.format!==on?Se!==null?H?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?we&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Ye,Ee.data):t.texImage2D(i.TEXTURE_2D,me,Ue,Ee.width,Ee.height,0,Se,Ye,Ee.data)}else if(_.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ue,ge.width,ge.height,ge.depth),we)if(_.layerUpdates.size>0){let me=jc(ge.width,ge.height,_.format,_.type);for(let ue of _.layerUpdates){let He=ge.data.subarray(ue*me/ge.data.BYTES_PER_ELEMENT,(ue+1)*me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,ge.width,ge.height,1,Se,Ye,He)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Se,Ye,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ge.width,ge.height,ge.depth,0,Se,Ye,ge.data);else if(_.isData3DTexture)H?(_e&&t.texStorage3D(i.TEXTURE_3D,Re,Ue,ge.width,ge.height,ge.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Se,Ye,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ge.width,ge.height,ge.depth,0,Se,Ye,ge.data);else if(_.isFramebufferTexture){if(_e)if(H)t.texStorage2D(i.TEXTURE_2D,Re,Ue,ge.width,ge.height);else{let me=ge.width,ue=ge.height;for(let He=0;He<Re;He++)t.texImage2D(i.TEXTURE_2D,He,Ue,me,ue,0,Se,Ye,null),me>>=1,ue>>=1}}else if(Je.length>0){if(H&&_e){let me=ke(Je[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ue,me.width,me.height)}for(let me=0,ue=Je.length;me<ue;me++)Ee=Je[me],H?we&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se,Ye,Ee):t.texImage2D(i.TEXTURE_2D,me,Ue,Se,Ye,Ee);_.generateMipmaps=!1}else if(H){if(_e){let me=ke(ge);t.texStorage2D(i.TEXTURE_2D,Re,Ue,me.width,me.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ye,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Se,Ye,ge);g(_)&&f(ie),Fe.__version=re.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Y(M,_,V){if(_.image.length!==6)return;let ie=W(M,_),pe=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+V);let re=n.get(pe);if(pe.version!==re.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);let Fe=nt.getPrimaries(nt.workingColorSpace),ve=_.colorSpace===zn?null:nt.getPrimaries(_.colorSpace),De=_.colorSpace===zn||Fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Qe=_.isCompressedTexture||_.image[0].isCompressedTexture,ge=_.image[0]&&_.image[0].isDataTexture,Se=[];for(let ue=0;ue<6;ue++)!Qe&&!ge?Se[ue]=m(_.image[ue],!0,s.maxCubemapSize):Se[ue]=ge?_.image[ue].image:_.image[ue],Se[ue]=Oe(_,Se[ue]);let Ye=Se[0],Ue=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),Je=x(_.internalFormat,Ue,Ee,_.colorSpace),H=_.isVideoTexture!==!0,_e=re.__version===void 0||ie===!0,we=pe.dataReady,Re=b(_,Ye);U(i.TEXTURE_CUBE_MAP,_);let me;if(Qe){H&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,Ye.width,Ye.height);for(let ue=0;ue<6;ue++){me=Se[ue].mipmaps;for(let He=0;He<me.length;He++){let Xe=me[He];_.format!==on?Ue!==null?H?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Xe.width,Xe.height,Ue,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Je,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Xe.width,Xe.height,Ue,Ee,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Je,Xe.width,Xe.height,0,Ue,Ee,Xe.data)}}}else{if(me=_.mipmaps,H&&_e){me.length>0&&Re++;let ue=ke(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ge){H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Se[ue].width,Se[ue].height,Ue,Ee,Se[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,Se[ue].width,Se[ue].height,0,Ue,Ee,Se[ue].data);for(let He=0;He<me.length;He++){let lt=me[He].image[ue].image;H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,lt.width,lt.height,Ue,Ee,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Je,lt.width,lt.height,0,Ue,Ee,lt.data)}}else{H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ue,Ee,Se[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,Ue,Ee,Se[ue]);for(let He=0;He<me.length;He++){let Xe=me[He];H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Ue,Ee,Xe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Je,Ue,Ee,Xe.image[ue])}}}g(_)&&f(i.TEXTURE_CUBE_MAP),re.__version=pe.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ae(M,_,V,ie,pe,re){let Fe=r.convert(V.format,V.colorSpace),ve=r.convert(V.type),De=x(V.internalFormat,Fe,ve,V.colorSpace),Qe=n.get(_),ge=n.get(V);if(ge.__renderTarget=_,!Qe.__hasExternalTextures){let Se=Math.max(1,_.width>>re),Ye=Math.max(1,_.height>>re);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,re,De,Se,Ye,_.depth,0,Fe,ve,null):t.texImage2D(pe,re,De,Se,Ye,0,Fe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,pe,ge.__webglTexture,0,fe(_)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,pe,ge.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(M,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let ie=_.depthTexture,pe=ie&&ie.isDepthTexture?ie.type:null,re=C(_.stencilBuffer,pe),Fe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=fe(_);ce(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,re,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,re,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,re,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,M)}else{let ie=_.textures;for(let pe=0;pe<ie.length;pe++){let re=ie[pe],Fe=r.convert(re.format,re.colorSpace),ve=r.convert(re.type),De=x(re.internalFormat,Fe,ve,re.colorSpace),Qe=fe(_);V&&ce(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,De,_.width,_.height):ce(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,De,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,De,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(_.depthTexture);ie.__renderTarget=_,(!ie.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z(_.depthTexture,0);let pe=ie.__webglTexture,re=fe(_);if(_.depthTexture.format===os)ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(_.depthTexture.format===Is)ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function X(M){let _=n.get(M),V=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let ie=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){let pe=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",pe)};ie.addEventListener("dispose",pe),_.__depthDisposeCallback=pe}_.__boundDepthTexture=ie}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ie=M.texture.mipmaps;ie&&ie.length>0?de(_.__webglFramebuffer[0],M):de(_.__webglFramebuffer,M)}else if(V){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=i.createRenderbuffer(),le(_.__webglDepthbuffer[ie],M,!1);else{let pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,re)}}else{let ie=M.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),le(_.__webglDepthbuffer,M,!1);else{let pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(M,_,V){let ie=n.get(M);_!==void 0&&ae(ie.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&X(M)}function E(M){let _=M.texture,V=n.get(M),ie=n.get(_);M.addEventListener("dispose",S);let pe=M.textures,re=M.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=_.version,o.memory.textures++),re){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let De=0;De<_.mipmaps.length;De++)V.__webglFramebuffer[ve][De]=i.createFramebuffer()}else V.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)V.__webglFramebuffer[ve]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ve=0,De=pe.length;ve<De;ve++){let Qe=n.get(pe[ve]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&ce(M)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let De=pe[ve];V.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);let Qe=r.convert(De.format,De.colorSpace),ge=r.convert(De.type),Se=x(De.internalFormat,Qe,ge,De.colorSpace,M.isXRRenderTarget===!0),Ye=fe(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),le(V.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),U(i.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)ae(V.__webglFramebuffer[ve][De],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De);else ae(V.__webglFramebuffer[ve],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ve=0,De=pe.length;ve<De;ve++){let Qe=pe[ve],ge=n.get(Qe),Se=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Se=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ge.__webglTexture),U(Se,Qe),ae(V.__webglFramebuffer,M,Qe,i.COLOR_ATTACHMENT0+ve,Se,0),g(Qe)&&f(Se)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ve=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ie.__webglTexture),U(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)ae(V.__webglFramebuffer[De],M,_,i.COLOR_ATTACHMENT0,ve,De);else ae(V.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,ve,0);g(_)&&f(ve),t.unbindTexture()}M.depthBuffer&&X(M)}function se(M){let _=M.textures;for(let V=0,ie=_.length;V<ie;V++){let pe=_[V];if(g(pe)){let re=y(M),Fe=n.get(pe).__webglTexture;t.bindTexture(re,Fe),f(re),t.unbindTexture()}}}let J=[],$=[];function Z(M){if(M.samples>0){if(ce(M)===!1){let _=M.textures,V=M.width,ie=M.height,pe=i.COLOR_BUFFER_BIT,re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(M),ve=_.length>1;if(ve)for(let Qe=0;Qe<_.length;Qe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let De=M.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<_.length;Qe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Qe]);let ge=n.get(_[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,V,ie,0,0,V,ie,pe,i.NEAREST),c===!0&&(J.length=0,$.length=0,J.push(i.COLOR_ATTACHMENT0+Qe),M.depthBuffer&&M.resolveDepthBuffer===!1&&(J.push(re),$.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Qe=0;Qe<_.length;Qe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Qe]);let ge=n.get(_[Qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function fe(M){return Math.min(s.maxSamples,M.samples)}function ce(M){let _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ce(M){let _=o.render.frame;h.get(M)!==_&&(h.set(M,_),M.update())}function Oe(M,_){let V=M.colorSpace,ie=M.format,pe=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||V!==_i&&V!==zn&&(nt.getTransfer(V)===ot?(ie!==on||pe!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function ke(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=K,this.setTextureCube=R,this.rebindTextures=Ae,this.setupRenderTarget=E,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ce}function Nm(i,e){function t(n,s=zn){let r,o=nt.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===ms)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===on)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===Oc)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Ir||n===xr||n===_r||n===vr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Ko||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===jo||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===jo)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===la)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===pa||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ga||n===ma||n===Ca||n===Ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:Gm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,A=null,m=typeof XRWebGLBinding<"u",g=new hl,f={},y=t.getContextAttributes(),x=null,C=null,b=[],B=[],S=new xe,T=null,v=new Gt;v.viewport=new It;let I=new Gt;I.viewport=new It;let L=[v,I],P=new bo,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Y=b[F];return Y===void 0&&(Y=new us,b[F]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(F){let Y=b[F];return Y===void 0&&(Y=new us,b[F]=Y),Y.getGripSpace()},this.getHand=function(F){let Y=b[F];return Y===void 0&&(Y=new us,b[F]=Y),Y.getHandSpace()};function z(F){let Y=B.indexOf(F.inputSource);if(Y===-1)return;let ae=b[Y];ae!==void 0&&(ae.update(F.inputSource,F.frame,l||o),ae.dispatchEvent({type:F.type,data:F.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",K);for(let F=0;F<b.length;F++){let Y=B[F];Y!==null&&(B[F]=null,b[F].disconnect(Y))}N=null,q=null,g.reset();for(let F in f)delete f[F];e.setRenderTarget(x),p=null,d=null,u=null,s=null,C=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,le=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Is:os,le=y.stencil?Cs:ri);let X={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(X),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new sn(d.textureWidth,d.textureHeight,{format:on,type:wn,depthTexture:new vi(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new sn(p.framebufferWidth,p.framebufferHeight,{format:on,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(F){for(let Y=0;Y<F.removed.length;Y++){let ae=F.removed[Y],le=B.indexOf(ae);le>=0&&(B[le]=null,b[le].disconnect(ae))}for(let Y=0;Y<F.added.length;Y++){let ae=F.added[Y],le=B.indexOf(ae);if(le===-1){for(let X=0;X<b.length;X++)if(X>=B.length){B.push(ae),le=X;break}else if(B[X]===null){B[X]=ae,le=X;break}if(le===-1)break}let de=b[le];de&&de.connect(ae)}}let R=new Q,k=new Q;function j(F,Y,ae){R.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition(ae.matrixWorld);let le=R.distanceTo(k),de=Y.projectionMatrix.elements,X=ae.projectionMatrix.elements,Ae=de[14]/(de[10]-1),E=de[14]/(de[10]+1),se=(de[9]+1)/de[5],J=(de[9]-1)/de[5],$=(de[8]-1)/de[0],Z=(X[8]+1)/X[0],fe=Ae*$,ce=Ae*Z,Ce=le/(-$+Z),Oe=Ce*-$;if(Y.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Oe),F.translateZ(Ce),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),de[10]===-1)F.projectionMatrix.copy(Y.projectionMatrix),F.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ke=Ae+Ce,M=E+Ce,_=fe-Oe,V=ce+(le-Oe),ie=se*E/M*ke,pe=J*E/M*ke;F.projectionMatrix.makePerspective(_,V,ie,pe,ke,M),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function te(F,Y){Y===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Y.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let Y=F.near,ae=F.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),P.near=I.near=v.near=Y,P.far=I.far=v.far=ae,(N!==P.near||q!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,q=P.far),P.layers.mask=F.layers.mask|6,v.layers.mask=P.layers.mask&3,I.layers.mask=P.layers.mask&5;let le=F.parent,de=P.cameras;te(P,le);for(let X=0;X<de.length;X++)te(de[X],le);de.length===2?j(P,v,I):P.projectionMatrix.copy(v.projectionMatrix),U(F,P,le)};function U(F,Y,ae){ae===null?F.matrix.copy(Y.matrixWorld):(F.matrix.copy(ae.matrixWorld),F.matrix.invert(),F.matrix.multiply(Y.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Y.projectionMatrix),F.projectionMatrixInverse.copy(Y.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=lo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(F){c=F,d!==null&&(d.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(F){return f[F]};let W=null;function oe(F,Y){if(h=Y.getViewerPose(l||o),A=Y,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let le=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,le=!0);for(let E=0;E<ae.length;E++){let se=ae[E],J=null;if(p!==null)J=p.getViewport(se);else{let Z=u.getViewSubImage(d,se);J=Z.viewport,E===0&&(e.setRenderTargetTextures(C,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(C))}let $=L[E];$===void 0&&($=new Gt,$.layers.enable(E),$.viewport=new It,L[E]=$),$.matrix.fromArray(se.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(se.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),E===0&&(P.matrix.copy($.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),le===!0&&P.cameras.push($)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let E=u.getDepthInformation(ae[0]);E&&E.isValid&&E.texture&&g.init(E,s.renderState)}if(de&&de.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<ae.length;E++){let se=ae[E].camera;if(se){let J=f[se];J||(J=new nr,f[se]=J);let $=u.getCameraImage(se);J.sourceTexture=$}}}}for(let ae=0;ae<b.length;ae++){let le=B[ae],de=b[ae];le!==null&&de!==void 0&&de.update(le,Y,l||o)}W&&W(F,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),A=null}let he=new _u;he.setAnimationLoop(oe),this.setAnimationLoop=function(F){W=F},this.dispose=function(){}}},Di=new pn,Om=new _t;function zm(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Kc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,x,C){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,C)):f.isMeshMatcapMaterial?(r(g,f),A(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),m(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,y,x):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Qt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Qt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=e.get(f),x=y.envMap,C=y.envMapRotation;x&&(g.envMap.value=x,Di.copy(C),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Di)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,y,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=x*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,f){f.matcap&&(g.matcap.value=f.matcap)}function m(g,f){let y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vm(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let C=x.program;n.uniformBlockBinding(y,C)}function l(y,x){let C=s[y.id];C===void 0&&(A(y),C=h(y),s[y.id]=C,y.addEventListener("dispose",g));let b=x.program;n.updateUBOMapping(y,b);let B=e.render.frame;r[y.id]!==B&&(d(y),r[y.id]=B)}function h(y){let x=u();y.__bindingPointIndex=x;let C=i.createBuffer(),b=y.__size,B=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,b,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,C),C}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],C=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let B=0,S=C.length;B<S;B++){let T=Array.isArray(C[B])?C[B]:[C[B]];for(let v=0,I=T.length;v<I;v++){let L=T[v];if(p(L,B,v,b)===!0){let P=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],q=0;for(let z=0;z<N.length;z++){let D=N[z],K=m(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,P+q,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,C,b){let B=y.value,S=x+"_"+C;if(b[S]===void 0)return typeof B=="number"||typeof B=="boolean"?b[S]=B:b[S]=B.clone(),!0;{let T=b[S];if(typeof B=="number"||typeof B=="boolean"){if(T!==B)return b[S]=B,!0}else if(T.equals(B)===!1)return T.copy(B),!0}return!1}function A(y){let x=y.uniforms,C=0,b=16;for(let S=0,T=x.length;S<T;S++){let v=Array.isArray(x[S])?x[S]:[x[S]];for(let I=0,L=v.length;I<L;I++){let P=v[I],N=Array.isArray(P.value)?P.value:[P.value];for(let q=0,z=N.length;q<z;q++){let D=N[q],K=m(D),R=C%b,k=R%K.boundary,j=R+k;C+=k,j!==0&&b-j<K.storage&&(C+=b-j),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=C,C+=K.storage}}}let B=C%b;return B>0&&(C+=b-B),y.__size=C,y.__cache={},this}function m(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let C=o.indexOf(x.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ya=class{constructor(e={}){let{canvas:t=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let A=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,b=!1;this._outputColorSpace=Yt;let B=0,S=0,T=null,v=-1,I=null,L=new It,P=new It,N=null,q=new tt(0),z=0,D=t.width,K=t.height,R=1,k=null,j=null,te=new It(0,0,D,K),U=new It(0,0,D,K),W=!1,oe=new tr,he=!1,F=!1,Y=new _t,ae=new Q,le=new It,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function Ae(){return T===null?R:1}let E=n;function se(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",me,!1),E===null){let G="webgl2";if(E=se(G,w),E===null)throw se(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,$,Z,fe,ce,Ce,Oe,ke,M,_,V,ie,pe,re,Fe,ve,De,Qe,ge,Se,Ye,Ue,Ee,Je;function H(){J=new cg(E),J.init(),Ue=new Nm(E,J),$=new tg(E,J,e,Ue),Z=new Fm(E,J),$.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),fe=new ug(E),ce=new ym,Ce=new Um(E,J,Z,ce,$,Ue,fe),Oe=new ig(C),ke=new ag(C),M=new mf(E),Ee=new $A(E,M),_=new lg(E,M,fe,Ee),V=new fg(E,_,M,fe),ge=new dg(E,$,Ce),ve=new ng(ce),ie=new wm(C,Oe,ke,J,$,Ee,ve),pe=new zm(C,ce),re=new Mm,Fe=new Lm(J),Qe=new ZA(C,Oe,ke,Z,V,p,c),De=new Qm(C,V,$),Je=new Vm(E,fe,$,Z),Se=new eg(E,J,fe),Ye=new hg(E,J,fe),fe.programs=ie.programs,C.capabilities=$,C.extensions=J,C.properties=ce,C.renderLists=re,C.shadowMap=De,C.state=Z,C.info=fe}H();let _e=new ul(C,E);this.xr=_e,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(w){w!==void 0&&(R=w,this.setSize(D,K,!1))},this.getSize=function(w){return w.set(D,K)},this.setSize=function(w,G,ee=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,K=G,t.width=Math.floor(w*R),t.height=Math.floor(G*R),ee===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(D*R,K*R).floor()},this.setDrawingBufferSize=function(w,G,ee){D=w,K=G,R=ee,t.width=Math.floor(w*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,G,ee,ne){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,G,ee,ne),Z.viewport(L.copy(te).multiplyScalar(R).round())},this.getScissor=function(w){return w.copy(U)},this.setScissor=function(w,G,ee,ne){w.isVector4?U.set(w.x,w.y,w.z,w.w):U.set(w,G,ee,ne),Z.scissor(P.copy(U).multiplyScalar(R).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(w){Z.setScissorTest(W=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){j=w},this.getClearColor=function(w){return w.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ee=!0){let ne=0;if(w){let O=!1;if(T!==null){let Ie=T.texture.format;O=Ie===qo||Ie===Vo||Ie===zo}if(O){let Ie=T.texture.type,Me=Ie===wn||Ie===ri||Ie===gs||Ie===Cs||Ie===ko||Ie===Oo,Pe=Qe.getClearColor(),Te=Qe.getClearAlpha(),qe=Pe.r,Ke=Pe.g,Ge=Pe.b;Me?(A[0]=qe,A[1]=Ke,A[2]=Ge,A[3]=Te,E.clearBufferuiv(E.COLOR,0,A)):(m[0]=qe,m[1]=Ke,m[2]=Ge,m[3]=Te,E.clearBufferiv(E.COLOR,0,m))}else ne|=E.COLOR_BUFFER_BIT}G&&(ne|=E.DEPTH_BUFFER_BIT),ee&&(ne|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Qe.dispose(),re.dispose(),Fe.dispose(),ce.dispose(),Oe.dispose(),ke.dispose(),V.dispose(),Ee.dispose(),Je.dispose(),ie.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",gn),_e.removeEventListener("sessionend",Sl),di.stop()};function we(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=fe.autoReset,G=De.enabled,ee=De.autoUpdate,ne=De.needsUpdate,O=De.type;H(),fe.autoReset=w,De.enabled=G,De.autoUpdate=ee,De.needsUpdate=ne,De.type=O}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){let G=w.target;G.removeEventListener("dispose",ue),He(G)}function He(w){Xe(w),ce.remove(w)}function Xe(w){let G=ce.get(w).programs;G!==void 0&&(G.forEach(function(ee){ie.releaseProgram(ee)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ee,ne,O,Ie){G===null&&(G=de);let Me=O.isMesh&&O.matrixWorld.determinant()<0,Pe=rd(w,G,ee,ne,O);Z.setMaterial(ne,Me);let Te=ee.index,qe=1;if(ne.wireframe===!0){if(Te=_.getWireframeAttribute(ee),Te===void 0)return;qe=2}let Ke=ee.drawRange,Ge=ee.attributes.position,et=Ke.start*qe,at=(Ke.start+Ke.count)*qe;Ie!==null&&(et=Math.max(et,Ie.start*qe),at=Math.min(at,(Ie.start+Ie.count)*qe)),Te!==null?(et=Math.max(et,0),at=Math.min(at,Te.count)):Ge!=null&&(et=Math.max(et,0),at=Math.min(at,Ge.count));let Ct=at-et;if(Ct<0||Ct===1/0)return;Ee.setup(O,ne,Pe,ee,Te);let dt,ct=Se;if(Te!==null&&(dt=M.get(Te),ct=Ye,ct.setIndex(dt)),O.isMesh)ne.wireframe===!0?(Z.setLineWidth(ne.wireframeLinewidth*Ae()),ct.setMode(E.LINES)):ct.setMode(E.TRIANGLES);else if(O.isLine){let ze=ne.linewidth;ze===void 0&&(ze=1),Z.setLineWidth(ze*Ae()),O.isLineSegments?ct.setMode(E.LINES):O.isLineLoop?ct.setMode(E.LINE_LOOP):ct.setMode(E.LINE_STRIP)}else O.isPoints?ct.setMode(E.POINTS):O.isSprite&&ct.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)as("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let ze=O._multiDrawStarts,At=O._multiDrawCounts,it=O._multiDrawCount,Ot=Te?M.get(Te).bytesPerElement:1,Yi=ce.get(ne).currentProgram.getUniforms();for(let zt=0;zt<it;zt++)Yi.setValue(E,"_gl_DrawID",zt),ct.render(ze[zt]/Ot,At[zt])}else if(O.isInstancedMesh)ct.renderInstances(et,Ct,O.count);else if(ee.isInstancedBufferGeometry){let ze=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,At=Math.min(ee.instanceCount,ze);ct.renderInstances(et,Ct,At)}else ct.render(et,Ct)};function lt(w,G,ee){w.transparent===!0&&w.side===vn&&w.forceSinglePass===!1?(w.side=Qt,w.needsUpdate=!0,Qr(w,G,ee),w.side=Fn,w.needsUpdate=!0,Qr(w,G,ee),w.side=vn):Qr(w,G,ee)}this.compile=function(w,G,ee=null){ee===null&&(ee=w),f=Fe.get(ee),f.init(G),x.push(f),ee.traverseVisible(function(O){O.isLight&&O.layers.test(G.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==ee&&w.traverseVisible(function(O){O.isLight&&O.layers.test(G.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let ne=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Ie=O.material;if(Ie)if(Array.isArray(Ie))for(let Me=0;Me<Ie.length;Me++){let Pe=Ie[Me];lt(Pe,ee,O),ne.add(Pe)}else lt(Ie,ee,O),ne.add(Ie)}),f=x.pop(),ne},this.compileAsync=function(w,G,ee=null){let ne=this.compile(w,G,ee);return new Promise(O=>{function Ie(){if(ne.forEach(function(Me){ce.get(Me).currentProgram.isReady()&&ne.delete(Me)}),ne.size===0){O(w);return}setTimeout(Ie,10)}J.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let rt=null;function Bn(w){rt&&rt(w)}function gn(){di.stop()}function Sl(){di.start()}let di=new _u;di.setAnimationLoop(Bn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(w){rt=w,_e.setAnimationLoop(w),w===null?di.stop():di.start()},_e.addEventListener("sessionstart",gn),_e.addEventListener("sessionend",Sl),this.render=function(w,G){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(w,G,this);if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,G,T),f=Fe.get(w,x.length),f.init(G),x.push(f),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),oe.setFromProjectionMatrix(Y,un,G.reversedDepth),F=this.localClippingEnabled,he=ve.init(this.clippingPlanes,F),g=re.get(w,y.length),g.init(),y.push(g),_e.enabled===!0&&_e.isPresenting===!0){let Ie=C.xr.getDepthSensingMesh();Ie!==null&&Oa(Ie,G,-1/0,C.sortObjects)}Oa(w,G,0,C.sortObjects),g.finish(),C.sortObjects===!0&&g.sort(k,j),X=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,X&&Qe.addToRenderList(g,w),this.info.render.frame++,he===!0&&ve.beginShadows();let ee=f.state.shadowsArray;De.render(ee,w,G),he===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,O=g.transmissive;if(f.setupLights(),G.isArrayCamera){let Ie=G.cameras;if(O.length>0)for(let Me=0,Pe=Ie.length;Me<Pe;Me++){let Te=Ie[Me];bl(ne,O,w,Te)}X&&Qe.render(w);for(let Me=0,Pe=Ie.length;Me<Pe;Me++){let Te=Ie[Me];Bl(g,w,Te,Te.viewport)}}else O.length>0&&bl(ne,O,w,G),X&&Qe.render(w),Bl(g,w,G);T!==null&&S===0&&(Ce.updateMultisampleRenderTarget(T),Ce.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(C,w,G),Ee.resetDefaultState(),v=-1,I=null,x.pop(),x.length>0?(f=x[x.length-1],he===!0&&ve.setGlobalState(C.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Oa(w,G,ee,ne){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||oe.intersectsSprite(w)){ne&&le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);let Me=V.update(w),Pe=w.material;Pe.visible&&g.push(w,Me,Pe,ee,le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||oe.intersectsObject(w))){let Me=V.update(w),Pe=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),le.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),le.copy(Me.boundingSphere.center)),le.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(Pe)){let Te=Me.groups;for(let qe=0,Ke=Te.length;qe<Ke;qe++){let Ge=Te[qe],et=Pe[Ge.materialIndex];et&&et.visible&&g.push(w,Me,et,ee,le.z,Ge)}}else Pe.visible&&g.push(w,Me,Pe,ee,le.z,null)}}let Ie=w.children;for(let Me=0,Pe=Ie.length;Me<Pe;Me++)Oa(Ie[Me],G,ee,ne)}function Bl(w,G,ee,ne){let O=w.opaque,Ie=w.transmissive,Me=w.transparent;f.setupLightsView(ee),he===!0&&ve.setGlobalState(C.clippingPlanes,ee),ne&&Z.viewport(L.copy(ne)),O.length>0&&Dr(O,G,ee),Ie.length>0&&Dr(Ie,G,ee),Me.length>0&&Dr(Me,G,ee),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function bl(w,G,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ne.id]===void 0&&(f.state.transmissionRenderTarget[ne.id]=new sn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ms:wn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let Ie=f.state.transmissionRenderTarget[ne.id],Me=ne.viewport||L;Ie.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),Te=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(q),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),X&&Qe.render(ee);let Ke=C.toneMapping;C.toneMapping=On;let Ge=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),f.setupLightsView(ne),he===!0&&ve.setGlobalState(C.clippingPlanes,ne),Dr(w,ee,ne),Ce.updateMultisampleRenderTarget(Ie),Ce.updateRenderTargetMipmap(Ie),J.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let at=0,Ct=G.length;at<Ct;at++){let dt=G[at],ct=dt.object,ze=dt.geometry,At=dt.material,it=dt.group;if(At.side===vn&&ct.layers.test(ne.layers)){let Ot=At.side;At.side=Qt,At.needsUpdate=!0,Tl(ct,ee,ne,ze,At,it),At.side=Ot,At.needsUpdate=!0,et=!0}}et===!0&&(Ce.updateMultisampleRenderTarget(Ie),Ce.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Pe,Te,qe),C.setClearColor(q,z),Ge!==void 0&&(ne.viewport=Ge),C.toneMapping=Ke}function Dr(w,G,ee){let ne=G.isScene===!0?G.overrideMaterial:null;for(let O=0,Ie=w.length;O<Ie;O++){let Me=w[O],Pe=Me.object,Te=Me.geometry,qe=Me.group,Ke=Me.material;Ke.allowOverride===!0&&ne!==null&&(Ke=ne),Pe.layers.test(ee.layers)&&Tl(Pe,G,ee,Te,Ke,qe)}}function Tl(w,G,ee,ne,O,Ie){w.onBeforeRender(C,G,ee,ne,O,Ie),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(C,G,ee,ne,w,Ie),O.transparent===!0&&O.side===vn&&O.forceSinglePass===!1?(O.side=Qt,O.needsUpdate=!0,C.renderBufferDirect(ee,G,ne,O,w,Ie),O.side=Fn,O.needsUpdate=!0,C.renderBufferDirect(ee,G,ne,O,w,Ie),O.side=vn):C.renderBufferDirect(ee,G,ne,O,w,Ie),w.onAfterRender(C,G,ee,ne,O,Ie)}function Qr(w,G,ee){G.isScene!==!0&&(G=de);let ne=ce.get(w),O=f.state.lights,Ie=f.state.shadowsArray,Me=O.state.version,Pe=ie.getParameters(w,O.state,Ie,G,ee),Te=ie.getProgramCacheKey(Pe),qe=ne.programs;ne.environment=w.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(w.isMeshStandardMaterial?ke:Oe).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",ue),qe=new Map,ne.programs=qe);let Ke=qe.get(Te);if(Ke!==void 0){if(ne.currentProgram===Ke&&ne.lightsStateVersion===Me)return Ll(w,Pe),Ke}else Pe.uniforms=ie.getUniforms(w),w.onBeforeCompile(Pe,C),Ke=ie.acquireProgram(Pe,Te),qe.set(Te,Ke),ne.uniforms=Pe.uniforms;let Ge=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Ll(w,Pe),ne.needsLights=ad(w),ne.lightsStateVersion=Me,ne.needsLights&&(Ge.ambientLightColor.value=O.state.ambient,Ge.lightProbe.value=O.state.probe,Ge.directionalLights.value=O.state.directional,Ge.directionalLightShadows.value=O.state.directionalShadow,Ge.spotLights.value=O.state.spot,Ge.spotLightShadows.value=O.state.spotShadow,Ge.rectAreaLights.value=O.state.rectArea,Ge.ltc_1.value=O.state.rectAreaLTC1,Ge.ltc_2.value=O.state.rectAreaLTC2,Ge.pointLights.value=O.state.point,Ge.pointLightShadows.value=O.state.pointShadow,Ge.hemisphereLights.value=O.state.hemi,Ge.directionalShadowMap.value=O.state.directionalShadowMap,Ge.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ge.spotShadowMap.value=O.state.spotShadowMap,Ge.spotLightMatrix.value=O.state.spotLightMatrix,Ge.spotLightMap.value=O.state.spotLightMap,Ge.pointShadowMap.value=O.state.pointShadowMap,Ge.pointShadowMatrix.value=O.state.pointShadowMatrix),ne.currentProgram=Ke,ne.uniformsList=null,Ke}function Rl(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ll(w,G){let ee=ce.get(w);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function rd(w,G,ee,ne,O){G.isScene!==!0&&(G=de),Ce.resetTextureUnits();let Ie=G.fog,Me=ne.isMeshStandardMaterial?G.environment:null,Pe=T===null?C.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_i,Te=(ne.isMeshStandardMaterial?ke:Oe).get(ne.envMap||Me),qe=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ke=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!ee.morphAttributes.position,et=!!ee.morphAttributes.normal,at=!!ee.morphAttributes.color,Ct=On;ne.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let dt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ct=dt!==void 0?dt.length:0,ze=ce.get(ne),At=f.state.lights;if(he===!0&&(F===!0||w!==I)){let Dt=w===I&&ne.id===v;ve.setState(ne,w,Dt)}let it=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==At.state.version||ze.outputColorSpace!==Pe||O.isBatchedMesh&&ze.batching===!1||!O.isBatchedMesh&&ze.batching===!0||O.isBatchedMesh&&ze.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ze.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ze.instancing===!1||!O.isInstancedMesh&&ze.instancing===!0||O.isSkinnedMesh&&ze.skinning===!1||!O.isSkinnedMesh&&ze.skinning===!0||O.isInstancedMesh&&ze.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ze.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ze.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ze.instancingMorph===!1&&O.morphTexture!==null||ze.envMap!==Te||ne.fog===!0&&ze.fog!==Ie||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ve.numPlanes||ze.numIntersection!==ve.numIntersection)||ze.vertexAlphas!==qe||ze.vertexTangents!==Ke||ze.morphTargets!==Ge||ze.morphNormals!==et||ze.morphColors!==at||ze.toneMapping!==Ct||ze.morphTargetsCount!==ct)&&(it=!0):(it=!0,ze.__version=ne.version);let Ot=ze.currentProgram;it===!0&&(Ot=Qr(ne,G,O));let Yi=!1,zt=!1,Ds=!1,gt=Ot.getUniforms(),$t=ze.uniforms;if(Z.useProgram(Ot.program)&&(Yi=!0,zt=!0,Ds=!0),ne.id!==v&&(v=ne.id,zt=!0),Yi||I!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gt.setValue(E,"projectionMatrix",w.projectionMatrix),gt.setValue(E,"viewMatrix",w.matrixWorldInverse);let Ut=gt.map.cameraPosition;Ut!==void 0&&Ut.setValue(E,ae.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&gt.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&gt.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),I!==w&&(I=w,zt=!0,Ds=!0)}if(O.isSkinnedMesh){gt.setOptional(E,O,"bindMatrix"),gt.setOptional(E,O,"bindMatrixInverse");let Dt=O.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(E,"boneTexture",Dt.boneTexture,Ce))}O.isBatchedMesh&&(gt.setOptional(E,O,"batchingTexture"),gt.setValue(E,"batchingTexture",O._matricesTexture,Ce),gt.setOptional(E,O,"batchingIdTexture"),gt.setValue(E,"batchingIdTexture",O._indirectTexture,Ce),gt.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&gt.setValue(E,"batchingColorTexture",O._colorsTexture,Ce));let en=ee.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ge.update(O,ee,Ot),(zt||ze.receiveShadow!==O.receiveShadow)&&(ze.receiveShadow=O.receiveShadow,gt.setValue(E,"receiveShadow",O.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&($t.envMap.value=Te,$t.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&($t.envMapIntensity.value=G.environmentIntensity),zt&&(gt.setValue(E,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&od($t,Ds),Ie&&ne.fog===!0&&pe.refreshFogUniforms($t,Ie),pe.refreshMaterialUniforms($t,ne,R,K,f.state.transmissionRenderTarget[w.id]),ws.upload(E,Rl(ze),$t,Ce)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ws.upload(E,Rl(ze),$t,Ce),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&gt.setValue(E,"center",O.center),gt.setValue(E,"modelViewMatrix",O.modelViewMatrix),gt.setValue(E,"normalMatrix",O.normalMatrix),gt.setValue(E,"modelMatrix",O.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Dt=ne.uniformsGroups;for(let Ut=0,za=Dt.length;Ut<za;Ut++){let fi=Dt[Ut];Je.update(fi,Ot),Je.bind(fi,Ot)}}return Ot}function od(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function ad(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,G,ee){let ne=ce.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=G,ce.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let ee=ce.get(w);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0};let cd=E.createFramebuffer();this.setRenderTarget=function(w,G=0,ee=0){T=w,B=G,S=ee;let ne=!0,O=null,Ie=!1,Me=!1;if(w){let Te=ce.get(w);if(Te.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(E.FRAMEBUFFER,null),ne=!1;else if(Te.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(Te.__hasExternalTextures)Ce.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ge=w.depthTexture;if(Te.__boundDepthTexture!==Ge){if(Ge!==null&&ce.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Me=!0);let Ke=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?O=Ke[G][ee]:O=Ke[G],Ie=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?O=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?O=Ke[ee]:O=Ke,L.copy(w.viewport),P.copy(w.scissor),N=w.scissorTest}else L.copy(te).multiplyScalar(R).floor(),P.copy(U).multiplyScalar(R).floor(),N=W;if(ee!==0&&(O=cd),Z.bindFramebuffer(E.FRAMEBUFFER,O)&&ne&&Z.drawBuffers(w,O),Z.viewport(L),Z.scissor(P),Z.setScissorTest(N),Ie){let Te=ce.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,ee)}else if(Me){let Te=G;for(let qe=0;qe<w.textures.length;qe++){let Ke=ce.get(w.textures[qe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,ee,Te)}}else if(w!==null&&ee!==0){let Te=ce.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Te.__webglTexture,ee)}v=-1},this.readRenderTargetPixels=function(w,G,ee,ne,O,Ie,Me,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){Z.bindFramebuffer(E.FRAMEBUFFER,Te);try{let qe=w.textures[Pe],Ke=qe.format,Ge=qe.type;if(!$.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-ne&&ee>=0&&ee<=w.height-O&&(w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Pe),E.readPixels(G,ee,ne,O,Ue.convert(Ke),Ue.convert(Ge),Ie))}finally{let qe=T!==null?ce.get(T).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,G,ee,ne,O,Ie,Me,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(G>=0&&G<=w.width-ne&&ee>=0&&ee<=w.height-O){Z.bindFramebuffer(E.FRAMEBUFFER,Te);let qe=w.textures[Pe],Ke=qe.format,Ge=qe.type;if(!$.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,et),E.bufferData(E.PIXEL_PACK_BUFFER,Ie.byteLength,E.STREAM_READ),w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Pe),E.readPixels(G,ee,ne,O,Ue.convert(Ke),Ue.convert(Ge),0);let at=T!==null?ce.get(T).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,at);let Ct=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Vh(E,Ct,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ie),E.deleteBuffer(et),E.deleteSync(Ct),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ee=0){let ne=Math.pow(2,-ee),O=Math.floor(w.image.width*ne),Ie=Math.floor(w.image.height*ne),Me=G!==null?G.x:0,Pe=G!==null?G.y:0;Ce.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,ee,0,0,Me,Pe,O,Ie),Z.unbindTexture()};let ld=E.createFramebuffer(),hd=E.createFramebuffer();this.copyTextureToTexture=function(w,G,ee=null,ne=null,O=0,Ie=null){Ie===null&&(O!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=O,O=0):Ie=0);let Me,Pe,Te,qe,Ke,Ge,et,at,Ct,dt=w.isCompressedTexture?w.mipmaps[Ie]:w.image;if(ee!==null)Me=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,Ke=ee.min.y,Ge=ee.isBox3?ee.min.z:0;else{let en=Math.pow(2,-O);Me=Math.floor(dt.width*en),Pe=Math.floor(dt.height*en),w.isDataArrayTexture?Te=dt.depth:w.isData3DTexture?Te=Math.floor(dt.depth*en):Te=1,qe=0,Ke=0,Ge=0}ne!==null?(et=ne.x,at=ne.y,Ct=ne.z):(et=0,at=0,Ct=0);let ct=Ue.convert(G.format),ze=Ue.convert(G.type),At;G.isData3DTexture?(Ce.setTexture3D(G,0),At=E.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ce.setTexture2DArray(G,0),At=E.TEXTURE_2D_ARRAY):(Ce.setTexture2D(G,0),At=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,G.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,G.unpackAlignment);let it=E.getParameter(E.UNPACK_ROW_LENGTH),Ot=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Yi=E.getParameter(E.UNPACK_SKIP_PIXELS),zt=E.getParameter(E.UNPACK_SKIP_ROWS),Ds=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,dt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,dt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,qe),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ke),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ge);let gt=w.isDataArrayTexture||w.isData3DTexture,$t=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let en=ce.get(w),Dt=ce.get(G),Ut=ce.get(en.__renderTarget),za=ce.get(Dt.__renderTarget);Z.bindFramebuffer(E.READ_FRAMEBUFFER,Ut.__webglFramebuffer),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let fi=0;fi<Te;fi++)gt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,O,Ge+fi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(G).__webglTexture,Ie,Ct+fi)),E.blitFramebuffer(qe,Ke,Me,Pe,et,at,Me,Pe,E.DEPTH_BUFFER_BIT,E.NEAREST);Z.bindFramebuffer(E.READ_FRAMEBUFFER,null),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||ce.has(w)){let en=ce.get(w),Dt=ce.get(G);Z.bindFramebuffer(E.READ_FRAMEBUFFER,ld),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,hd);for(let Ut=0;Ut<Te;Ut++)gt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,en.__webglTexture,O,Ge+Ut):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,en.__webglTexture,O),$t?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Dt.__webglTexture,Ie,Ct+Ut):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Dt.__webglTexture,Ie),O!==0?E.blitFramebuffer(qe,Ke,Me,Pe,et,at,Me,Pe,E.COLOR_BUFFER_BIT,E.NEAREST):$t?E.copyTexSubImage3D(At,Ie,et,at,Ct+Ut,qe,Ke,Me,Pe):E.copyTexSubImage2D(At,Ie,et,at,qe,Ke,Me,Pe);Z.bindFramebuffer(E.READ_FRAMEBUFFER,null),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else $t?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(At,Ie,et,at,Ct,Me,Pe,Te,ct,ze,dt.data):G.isCompressedArrayTexture?E.compressedTexSubImage3D(At,Ie,et,at,Ct,Me,Pe,Te,ct,dt.data):E.texSubImage3D(At,Ie,et,at,Ct,Me,Pe,Te,ct,ze,dt):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ie,et,at,Me,Pe,ct,ze,dt.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ie,et,at,dt.width,dt.height,ct,dt.data):E.texSubImage2D(E.TEXTURE_2D,Ie,et,at,Me,Pe,ct,ze,dt);E.pixelStorei(E.UNPACK_ROW_LENGTH,it),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ot),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Yi),E.pixelStorei(E.UNPACK_SKIP_ROWS,zt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ds),Ie===0&&G.generateMipmaps&&E.generateMipmap(At),Z.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){B=0,S=0,T=null,Z.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function Mu({api:i,view:e,parts:t,partsBar:n,part:s,show:r,seek:o,pause:a,pressed:c,playing:l}){let{state:h,model:u,home:d,cam:p,draw:A}=i,m=D=>document.querySelector(D),g=Object.values(u.sections),f=0;function y(D){f=0,!(l()||h.thumb||!(h.iso===2||h.manualX||h.t>25.9&&h.t<29))&&(h.spin=D*.0016,h.flow=D*.001,A(),f=requestAnimationFrame(y))}let x=0,C=!0,b=m(".markers"),B=m(".markers svg"),S=[...document.querySelectorAll("[data-view]")],T=["#eff1f5","#d5e2f3","#dbebe3","#f2e3cd","#ecd9e6"];m("#colors").innerHTML=T.map((D,K)=>'<button aria-label="\u80CC\u666F \xB7 '+["\u94F6\u7070","\u51B0\u84DD","\u8584\u8377","\u6D45\u6C99","\u8537\u8587"][K]+'" data-color="'+D+'" style="--sw:'+D+'"></button>').join("");let v=[...document.querySelectorAll("[data-color]")];v.forEach(D=>D.onclick=()=>{i.paint(D.dataset.color),r()});let I={front:[22,0],back:[202,0],top:[22,89.9],bottom:[22,-89.9]};S.forEach(D=>D.onclick=()=>{a(),d(),[h.az,h.el]=I[D.dataset.view],r()});function L(){x&&(cancelAnimationFrame(x),x=0,c(m("#orbit"),!1),m("#orbit").textContent="\u81EA\u8F6C")}m("#orbit").onclick=()=>{if(x)return L();a(),P(-1);let D=performance.now();function K(R){h.az=(h.az+Math.min(150,R-D)*.027)%360,D=R,r(),x=requestAnimationFrame(K)}c(m("#orbit"),!0),m("#orbit").textContent="\u505C\u6B62",x=requestAnimationFrame(K)},h.highlight=-1;function P(D){D!==h.highlight&&(h.highlight=D,n.forEach((K,R)=>K.classList.toggle("lit",R===D)),l()||A())}let N=t.map((D,K)=>{let R=document.createElement("button");R.dataset.pin=K,R.textContent=D,(K<2||K===4||K===5)&&(R.className="right"),R.onclick=te=>{te.stopPropagation(),s(K)},R.onpointerdown=te=>te.stopPropagation(),b.append(R);let k=document.createElementNS(B.namespaceURI,"path"),j=document.createElementNS(B.namespaceURI,"circle");j.setAttribute("r","3.4"),B.append(k,j);for(let te of[R,n[K]])te.onpointerenter=U=>{U.pointerType!=="touch"&&h.iso<0&&!l()&&(m("#tooltip").hidden=!0,P(K))},te.onpointerleave=()=>P(-1),te.onblur=()=>P(-1);return{b:R,line:k,dot:j}});m("#pins").onclick=()=>{h.iso>=0||h.t<32||h.t>34||h.zoom>=1.4?(o(33),C=!0):C=!C,r()};let q=[[35,0,50],[-28,-26,24],[-14,12,16],[-25,-34,18.25],[35,-12,4.7],[14,-34,2.5]];function z(D){let K=C&&h.iso<0&&h.open>.94&&h.zoom<1.4;c(m("#wind"),h.wind),c(m("#chip"),h.macro),m("#style span").textContent=h.studio?"\u51B7\u8C03":"\u68DA\u62CD",(h.iso===2||D.i===4&&D.air>.1||h.manualX)&&!l()&&!f&&(f=requestAnimationFrame(y)),b.hidden=!K,c(m("#pins"),K);let R=D.led>.5?"\u4EAE":"\u706D",k=D.e[0]>.55?"6 \u5C42":D.foot>.55?"\u5F00\u76D6":"\u6574\u673A";if(m("#live").hidden=K||h.thumb,m("#live").textContent=h.iso>=0?"0"+(h.iso+1)+" / 06":k+"  \xB7  \u6307\u793A\u706F"+R+"  \xB7  "+(D.air>.5?"\u98CE\u9053\u5F00\u542F":Math.round(h.el)+"\xB0"),v.forEach(U=>c(U,U.dataset.color===h.mat)),S.forEach(U=>{let[W,oe]=I[U.dataset.view];c(U,h.az===W&&h.el===oe)}),!K)return;let j=e.clientWidth,te=e.clientHeight;N.forEach(({b:U,line:W,dot:oe},he)=>{let F=new Q(...q[he]).applyMatrix4(g[he].matrixWorld).project(p),Y=(1+F.x)*j/2,ae=(1-F.y)*te/2,le=he===1||he===2||he===3&&j/te>=1.22,de=te*(j/te<1.22?[.12,.25,.52,.58,.76,.89]:[.14,.15,.54,.84,.65,.88])[he],X=le?7:j-U.offsetWidth-7;U.classList.toggle("right",!le),U.style.left=X+"px",U.style.top=de+"px";let Ae=le?X+U.offsetWidth+8:X-8;W.setAttribute("d","M"+Ae+" "+de+" H"+(Ae+(Y-Ae)*.36)+" L"+Y+" "+ae),oe.setAttribute("cx",Y),oe.setAttribute("cy",ae)})}return{sync:z,stop:L,highlight:P}}var Ma=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new pr(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){let c=r.parse(JSON.parse(a));t&&t(c)},n,s)}parse(e){return new fl(e)}},fl=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],s=qm(e,t,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}};function qm(i,e,t){let n=Array.from(i),s=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*s,o=[],a=0,c=0;for(let l=0;l<n.length;l++){let h=n[l];if(h===`
`)a=0,c-=r;else{let u=Ym(h,s,a,c,t);a+=u.offsetX,o.push(u.path)}}return o}function Ym(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new gr,a,c,l,h,u,d,p,A;if(r.o){let m=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let g=0,f=m.length;g<f;)switch(m[g++]){case"m":a=m[g++]*e+t,c=m[g++]*e+n,o.moveTo(a,c);break;case"l":a=m[g++]*e+t,c=m[g++]*e+n,o.lineTo(a,c);break;case"q":l=m[g++]*e+t,h=m[g++]*e+n,u=m[g++]*e+t,d=m[g++]*e+n,o.quadraticCurveTo(u,d,l,h);break;case"b":l=m[g++]*e+t,h=m[g++]*e+n,u=m[g++]*e+t,d=m[g++]*e+n,p=m[g++]*e+t,A=m[g++]*e+n,o.bezierCurveTo(u,d,p,A,l,h);break}}return{offsetX:r.ha*e,path:o}}var Su={glyphs:{"0":{x_min:73,x_max:715,ha:792,o:"m 394 -29 q 153 129 242 -29 q 73 479 73 272 q 152 829 73 687 q 394 989 241 989 q 634 829 545 989 q 715 479 715 684 q 635 129 715 270 q 394 -29 546 -29 m 394 89 q 546 211 489 89 q 598 479 598 322 q 548 748 598 640 q 394 871 491 871 q 241 748 298 871 q 190 479 190 637 q 239 211 190 319 q 394 89 296 89 "},"1":{x_min:215.671875,x_max:574,ha:792,o:"m 574 0 l 442 0 l 442 697 l 215 697 l 215 796 q 386 833 330 796 q 475 986 447 875 l 574 986 l 574 0 "},"2":{x_min:59,x_max:731,ha:792,o:"m 731 0 l 59 0 q 197 314 59 188 q 457 487 199 315 q 598 691 598 580 q 543 819 598 772 q 411 867 488 867 q 272 811 328 867 q 209 630 209 747 l 81 630 q 182 901 81 805 q 408 986 271 986 q 629 909 536 986 q 731 694 731 826 q 613 449 731 541 q 378 316 495 383 q 201 122 235 234 l 731 122 l 731 0 "},"3":{x_min:54,x_max:737,ha:792,o:"m 737 284 q 635 55 737 141 q 399 -25 541 -25 q 156 52 248 -25 q 54 308 54 140 l 185 308 q 245 147 185 202 q 395 96 302 96 q 539 140 484 96 q 602 280 602 190 q 510 429 602 390 q 324 454 451 454 l 324 565 q 487 584 441 565 q 565 719 565 617 q 515 835 565 791 q 395 879 466 879 q 255 824 307 879 q 203 661 203 769 l 78 661 q 166 909 78 822 q 387 992 250 992 q 603 921 513 992 q 701 723 701 844 q 669 607 701 656 q 578 524 637 558 q 696 434 655 499 q 737 284 737 369 "},"4":{x_min:48,x_max:742.453125,ha:792,o:"m 742 243 l 602 243 l 602 0 l 476 0 l 476 243 l 48 243 l 48 368 l 476 958 l 602 958 l 602 354 l 742 354 l 742 243 m 476 354 l 476 792 l 162 354 l 476 354 "},"5":{x_min:54.171875,x_max:738,ha:792,o:"m 738 314 q 626 60 738 153 q 382 -23 526 -23 q 155 47 248 -23 q 54 256 54 125 l 183 256 q 259 132 204 174 q 382 91 314 91 q 533 149 471 91 q 602 314 602 213 q 538 469 602 411 q 386 528 475 528 q 284 506 332 528 q 197 439 237 484 l 81 439 l 159 958 l 684 958 l 684 840 l 254 840 l 214 579 q 306 627 258 612 q 407 643 354 643 q 636 552 540 643 q 738 314 738 457 "},"6":{x_min:53,x_max:739,ha:792,o:"m 739 312 q 633 62 739 162 q 400 -31 534 -31 q 162 78 257 -31 q 53 439 53 206 q 178 859 53 712 q 441 986 284 986 q 643 912 559 986 q 732 713 732 833 l 601 713 q 544 830 594 786 q 426 875 494 875 q 268 793 331 875 q 193 517 193 697 q 301 597 240 570 q 427 624 362 624 q 643 540 552 624 q 739 312 739 451 m 603 298 q 540 461 603 400 q 404 516 484 516 q 268 461 323 516 q 207 300 207 401 q 269 137 207 198 q 405 83 325 83 q 541 137 486 83 q 603 298 603 197 "},"7":{x_min:58.71875,x_max:730.953125,ha:792,o:"m 730 839 q 469 448 560 641 q 335 0 378 255 l 192 0 q 328 441 235 252 q 593 830 421 630 l 58 830 l 58 958 l 730 958 l 730 839 "},"8":{x_min:55,x_max:736,ha:792,o:"m 571 527 q 694 424 652 491 q 736 280 736 358 q 648 71 736 158 q 395 -26 551 -26 q 142 69 238 -26 q 55 279 55 157 q 96 425 55 359 q 220 527 138 491 q 120 615 153 562 q 88 726 88 668 q 171 904 88 827 q 395 986 261 986 q 618 905 529 986 q 702 727 702 830 q 670 616 702 667 q 571 527 638 565 m 394 565 q 519 610 475 565 q 563 717 563 655 q 521 823 563 781 q 392 872 474 872 q 265 824 312 872 q 224 720 224 783 q 265 613 224 656 q 394 565 312 565 m 395 91 q 545 150 488 91 q 597 280 597 204 q 546 408 597 355 q 395 465 492 465 q 244 408 299 465 q 194 280 194 356 q 244 150 194 203 q 395 91 299 91 "},"9":{x_min:53,x_max:739,ha:792,o:"m 739 524 q 619 94 739 241 q 362 -32 516 -32 q 150 47 242 -32 q 59 244 59 126 l 191 244 q 246 129 191 176 q 373 82 301 82 q 526 161 466 82 q 597 440 597 255 q 363 334 501 334 q 130 432 216 334 q 53 650 53 521 q 134 880 53 786 q 383 986 226 986 q 659 841 566 986 q 739 524 739 719 m 388 449 q 535 514 480 449 q 585 658 585 573 q 535 805 585 744 q 388 873 480 873 q 242 809 294 873 q 191 658 191 745 q 239 514 191 572 q 388 449 292 449 "},S:{x_min:0,x_max:788,ha:890,o:"m 788 291 q 662 54 788 144 q 397 -26 550 -26 q 116 68 226 -26 q 0 337 0 168 l 131 337 q 200 152 131 220 q 384 85 269 85 q 557 129 479 85 q 650 270 650 183 q 490 429 650 379 q 194 513 341 470 q 33 739 33 584 q 142 964 33 881 q 388 1041 242 1041 q 644 957 543 1041 q 756 716 756 867 l 625 716 q 561 874 625 816 q 395 933 497 933 q 243 891 309 933 q 164 759 164 841 q 325 609 164 656 q 625 526 475 568 q 788 291 788 454 "},y:{x_min:0,x_max:684.78125,ha:771,o:"m 684 738 l 388 -83 q 311 -216 356 -167 q 173 -279 252 -279 q 97 -266 133 -279 l 97 -149 q 132 -155 109 -151 q 168 -160 155 -160 q 240 -114 213 -160 q 274 -26 248 -98 l 0 738 l 137 737 l 341 139 l 548 737 l 684 738 "},g:{x_min:0,x_max:686,ha:838,o:"m 686 34 q 586 -213 686 -121 q 331 -306 487 -306 q 131 -252 216 -306 q 31 -84 31 -190 l 155 -84 q 228 -174 166 -138 q 345 -207 284 -207 q 514 -109 454 -207 q 564 89 564 -27 q 461 6 521 36 q 335 -23 401 -23 q 88 100 184 -23 q 0 370 0 215 q 87 634 0 522 q 330 758 183 758 q 457 728 398 758 q 564 644 515 699 l 564 737 l 686 737 l 686 34 m 582 367 q 529 560 582 481 q 358 652 468 652 q 189 561 250 652 q 135 369 135 482 q 189 176 135 255 q 361 85 251 85 q 529 176 468 85 q 582 367 582 255 "},e:{x_min:0,x_max:714,ha:813,o:"m 714 326 l 140 326 q 200 157 140 227 q 359 87 260 87 q 488 130 431 87 q 561 245 545 174 l 697 245 q 577 48 670 123 q 358 -26 484 -26 q 97 85 195 -26 q 0 363 0 197 q 94 642 0 529 q 358 765 195 765 q 626 627 529 765 q 714 326 714 503 m 576 429 q 507 583 564 522 q 355 650 445 650 q 206 583 266 650 q 140 429 152 522 l 576 429 "},J:{x_min:0,x_max:588,ha:699,o:"m 588 279 q 287 -26 588 -26 q 58 73 126 -26 q 0 327 0 158 l 133 327 q 160 172 133 227 q 288 96 198 96 q 426 171 391 96 q 449 336 449 219 l 449 1013 l 588 1013 l 588 279 "},D:{x_min:0,x_max:828,ha:935,o:"m 389 1013 q 714 867 593 1013 q 828 521 828 729 q 712 161 828 309 q 382 0 587 0 l 0 0 l 0 1013 l 389 1013 m 376 124 q 607 247 523 124 q 681 510 681 355 q 607 771 681 662 q 376 896 522 896 l 139 896 l 139 124 l 376 124 "},w:{x_min:0,x_max:1009.71875,ha:1100,o:"m 1009 738 l 783 0 l 658 0 l 501 567 l 345 0 l 222 0 l 0 738 l 130 738 l 284 174 l 432 737 l 576 738 l 721 173 l 881 737 l 1009 738 "},"-":{x_min:8.71875,x_max:350.390625,ha:478,o:"m 350 317 l 8 317 l 8 428 l 350 428 l 350 317 "},Q:{x_min:0,x_max:968,ha:1072,o:"m 954 5 l 887 -79 l 744 35 q 622 -11 687 2 q 483 -26 556 -26 q 127 130 262 -26 q 0 504 0 279 q 127 880 0 728 q 484 1041 262 1041 q 841 884 708 1041 q 968 507 968 735 q 933 293 968 398 q 832 104 899 188 l 954 5 m 723 191 q 802 330 777 248 q 828 499 828 412 q 744 790 828 673 q 483 922 650 922 q 228 791 322 922 q 142 505 142 673 q 227 221 142 337 q 487 91 323 91 q 632 123 566 91 l 520 215 l 587 301 l 723 191 "},M:{x_min:0,x_max:954,ha:1067,o:"m 954 0 l 819 0 l 819 869 l 537 0 l 405 0 l 128 866 l 128 0 l 0 0 l 0 1013 l 200 1013 l 472 160 l 757 1013 l 954 1013 l 954 0 "},C:{x_min:0,x_max:886,ha:944,o:"m 886 379 q 760 87 886 201 q 455 -26 634 -26 q 112 136 236 -26 q 0 509 0 283 q 118 882 0 737 q 469 1041 245 1041 q 748 955 630 1041 q 879 708 879 859 l 745 708 q 649 862 724 805 q 473 920 573 920 q 219 791 312 920 q 136 509 136 675 q 217 229 136 344 q 470 99 311 99 q 672 179 591 99 q 753 379 753 259 l 886 379 "},X:{x_min:-.015625,x_max:854.15625,ha:940,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 428 637 l 675 1013 l 836 1013 l 504 520 l 854 0 "},a:{x_min:0,x_max:698.609375,ha:794,o:"m 698 0 q 661 -12 679 -7 q 615 -17 643 -17 q 536 12 564 -17 q 500 96 508 41 q 384 6 456 37 q 236 -25 312 -25 q 65 31 130 -25 q 0 194 0 88 q 118 390 0 334 q 328 435 180 420 q 488 483 476 451 q 495 523 495 504 q 442 619 495 584 q 325 654 389 654 q 209 617 257 654 q 152 513 161 580 l 33 513 q 123 705 33 633 q 332 772 207 772 q 528 712 448 772 q 617 531 617 645 l 617 163 q 624 108 617 126 q 664 90 632 90 l 698 94 l 698 0 m 491 262 l 491 372 q 272 329 350 347 q 128 201 128 294 q 166 113 128 144 q 264 83 205 83 q 414 130 346 83 q 491 262 491 183 "},N:{x_min:0,x_max:801,ha:914,o:"m 801 0 l 651 0 l 131 823 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 193 l 670 1013 l 801 1013 l 801 0 "},Z:{x_min:0,x_max:779,ha:849,o:"m 779 0 l 0 0 l 0 113 l 621 896 l 40 896 l 40 1013 l 779 1013 l 778 887 l 171 124 l 779 124 l 779 0 "},u:{x_min:0,x_max:617,ha:729,o:"m 617 0 l 499 0 l 499 110 q 391 10 460 45 q 246 -25 322 -25 q 61 58 127 -25 q 0 258 0 136 l 0 738 l 125 738 l 125 284 q 156 148 125 202 q 273 82 197 82 q 433 165 369 82 q 493 340 493 243 l 493 738 l 617 738 l 617 0 "},k:{x_min:0,x_max:612.484375,ha:697,o:"m 612 738 l 338 465 l 608 0 l 469 0 l 251 382 l 121 251 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 402 l 456 738 l 612 738 "},s:{x_min:0,x_max:604,ha:697,o:"m 604 217 q 501 36 604 104 q 292 -23 411 -23 q 86 43 166 -23 q 0 238 0 114 l 121 237 q 175 122 121 164 q 300 85 223 85 q 415 112 363 85 q 479 207 479 147 q 361 309 479 276 q 140 372 141 370 q 21 544 21 426 q 111 708 21 647 q 298 761 190 761 q 492 705 413 761 q 583 531 583 643 l 462 531 q 412 625 462 594 q 298 657 363 657 q 199 636 242 657 q 143 558 143 608 q 262 454 143 486 q 484 394 479 397 q 604 217 604 341 "},B:{x_min:0,x_max:778,ha:876,o:"m 580 546 q 724 469 670 535 q 778 311 778 403 q 673 83 778 171 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 892 q 691 633 732 693 q 580 546 650 572 m 393 899 l 139 899 l 139 588 l 379 588 q 521 624 462 588 q 592 744 592 667 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 303 635 219 q 559 436 635 389 q 402 477 494 477 l 139 477 l 139 124 l 419 124 "},"?":{x_min:0,x_max:607,ha:704,o:"m 607 777 q 543 599 607 674 q 422 474 482 537 q 357 272 357 391 l 236 272 q 297 487 236 395 q 411 619 298 490 q 474 762 474 691 q 422 885 474 838 q 301 933 371 933 q 179 880 228 933 q 124 706 124 819 l 0 706 q 94 963 0 872 q 302 1044 177 1044 q 511 973 423 1044 q 607 777 607 895 m 370 0 l 230 0 l 230 151 l 370 151 l 370 0 "},H:{x_min:0,x_max:803,ha:915,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},c:{x_min:1,x_max:701.390625,ha:775,o:"m 701 264 q 584 53 681 133 q 353 -26 487 -26 q 91 91 188 -26 q 1 370 1 201 q 92 645 1 537 q 353 761 190 761 q 572 688 479 761 q 690 493 666 615 l 556 493 q 487 606 545 562 q 356 650 428 650 q 186 563 246 650 q 134 372 134 487 q 188 179 134 258 q 359 88 250 88 q 492 136 437 88 q 566 264 548 185 l 701 264 "},U:{x_min:0,x_max:796,ha:904,o:"m 796 393 q 681 93 796 212 q 386 -25 566 -25 q 101 95 208 -25 q 0 393 0 211 l 0 1013 l 138 1013 l 138 391 q 204 191 138 270 q 394 107 276 107 q 586 191 512 107 q 656 391 656 270 l 656 1013 l 796 1013 l 796 393 "},F:{x_min:0,x_max:683.328125,ha:717,o:"m 683 888 l 140 888 l 140 583 l 613 583 l 613 458 l 140 458 l 140 0 l 0 0 l 0 1013 l 683 1013 l 683 888 "},V:{x_min:0,x_max:862.71875,ha:940,o:"m 862 1013 l 505 0 l 361 0 l 0 1013 l 143 1013 l 434 165 l 718 1012 l 862 1013 "},i:{x_min:14,x_max:136,ha:275,o:"m 136 873 l 14 873 l 14 1013 l 136 1013 l 136 873 m 136 0 l 14 0 l 14 737 l 136 737 l 136 0 "},m:{x_min:0,x_max:1019,ha:1128,o:"m 1019 0 l 897 0 l 897 454 q 860 591 897 536 q 739 660 816 660 q 613 586 659 660 q 573 436 573 522 l 573 0 l 447 0 l 447 455 q 412 591 447 535 q 294 657 372 657 q 165 586 213 657 q 122 437 122 521 l 122 0 l 0 0 l 0 738 l 117 738 l 117 640 q 202 730 150 697 q 316 763 254 763 q 437 730 381 763 q 525 642 494 697 q 621 731 559 700 q 753 763 682 763 q 943 694 867 763 q 1019 512 1019 625 l 1019 0 "},R:{x_min:0,x_max:781.953125,ha:907,o:"m 781 0 l 623 0 q 587 242 590 52 q 407 433 585 433 l 138 433 l 138 0 l 0 0 l 0 1013 l 396 1013 q 636 946 539 1013 q 749 731 749 868 q 711 597 749 659 q 608 502 674 534 q 718 370 696 474 q 729 207 722 352 q 781 26 736 62 l 781 0 m 373 551 q 533 594 465 551 q 614 731 614 645 q 532 859 614 815 q 373 896 465 896 l 138 896 l 138 551 l 373 551 "},o:{x_min:0,x_max:713,ha:821,o:"m 357 -25 q 94 91 194 -25 q 0 368 0 202 q 93 642 0 533 q 357 761 193 761 q 618 644 518 761 q 713 368 713 533 q 619 91 713 201 q 357 -25 521 -25 m 357 85 q 528 175 465 85 q 584 369 584 255 q 529 562 584 484 q 357 651 467 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 357 85 250 85 "},K:{x_min:0,x_max:819.46875,ha:906,o:"m 819 0 l 649 0 l 294 509 l 139 355 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},d:{x_min:0,x_max:683,ha:796,o:"m 683 0 l 564 0 l 564 93 q 456 6 516 38 q 327 -25 395 -25 q 87 100 181 -25 q 0 365 0 215 q 90 639 0 525 q 343 763 187 763 q 564 647 486 763 l 564 1013 l 683 1013 l 683 0 m 582 373 q 529 562 582 484 q 361 653 468 653 q 190 561 253 653 q 135 365 135 479 q 189 175 135 254 q 358 85 251 85 q 529 178 468 85 q 582 373 582 258 "},E:{x_min:0,x_max:736.109375,ha:789,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},Y:{x_min:0,x_max:820,ha:886,o:"m 820 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 534 l 679 1012 l 820 1013 "},b:{x_min:0,x_max:685,ha:783,o:"m 685 372 q 597 99 685 213 q 347 -25 501 -25 q 219 5 277 -25 q 121 93 161 36 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 634 q 214 723 157 692 q 341 754 272 754 q 591 637 493 754 q 685 372 685 526 m 554 356 q 499 550 554 470 q 328 644 437 644 q 162 556 223 644 q 108 369 108 478 q 160 176 108 256 q 330 83 221 83 q 498 169 435 83 q 554 356 554 245 "},q:{x_min:0,x_max:683,ha:876,o:"m 683 -278 l 564 -278 l 564 97 q 474 8 533 39 q 345 -23 415 -23 q 91 93 188 -23 q 0 364 0 203 q 87 635 0 522 q 337 760 184 760 q 466 727 408 760 q 564 637 523 695 l 564 737 l 683 737 l 683 -278 m 582 375 q 527 564 582 488 q 358 652 466 652 q 190 565 253 652 q 135 377 135 488 q 189 179 135 261 q 361 84 251 84 q 530 179 469 84 q 582 375 582 260 "},z:{x_min:-.015625,x_max:613.890625,ha:697,o:"m 613 0 l 0 0 l 0 100 l 433 630 l 20 630 l 20 738 l 594 738 l 593 636 l 163 110 l 613 110 l 613 0 "},L:{x_min:0,x_max:645.828125,ha:696,o:"m 645 0 l 0 0 l 0 1013 l 140 1013 l 140 126 l 645 126 l 645 0 "}," ":{x_min:0,x_max:0,ha:375},P:{x_min:0,x_max:726,ha:806,o:"m 424 1013 q 640 931 555 1013 q 726 719 726 850 q 637 506 726 587 q 413 426 548 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 379 889 l 140 889 l 140 548 l 372 548 q 522 589 459 548 q 593 720 593 637 q 528 845 593 801 q 379 889 463 889 "},T:{x_min:0,x_max:777,ha:835,o:"m 777 894 l 458 894 l 458 0 l 319 0 l 319 894 l 0 894 l 0 1013 l 777 1013 l 777 894 "},j:{x_min:-77.78125,x_max:167,ha:349,o:"m 167 871 l 42 871 l 42 1013 l 167 1013 l 167 871 m 167 -80 q 121 -231 167 -184 q -26 -278 76 -278 l -77 -278 l -77 -164 l -41 -164 q 26 -143 11 -164 q 42 -65 42 -122 l 42 737 l 167 737 l 167 -80 "},t:{x_min:0,x_max:367,ha:458,o:"m 367 0 q 312 -5 339 -2 q 262 -8 284 -8 q 145 28 183 -8 q 108 143 108 64 l 108 638 l 0 638 l 0 738 l 108 738 l 108 944 l 232 944 l 232 738 l 367 738 l 367 638 l 232 638 l 232 185 q 248 121 232 140 q 307 102 264 102 q 345 104 330 102 q 367 107 360 107 l 367 0 "},W:{x_min:0,x_max:1263.890625,ha:1351,o:"m 1263 1013 l 995 0 l 859 0 l 627 837 l 405 0 l 265 0 l 0 1013 l 136 1013 l 342 202 l 556 1013 l 701 1013 l 921 207 l 1133 1012 l 1263 1013 "},v:{x_min:0,x_max:675.15625,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 737 l 340 147 l 541 737 l 675 738 "},I:{x_min:41,x_max:180,ha:293,o:"m 180 0 l 41 0 l 41 1013 l 180 1013 l 180 0 "},G:{x_min:0,x_max:921,ha:1011,o:"m 921 0 l 832 0 l 801 136 q 655 15 741 58 q 470 -28 568 -28 q 126 133 259 -28 q 0 499 0 284 q 125 881 0 731 q 486 1043 259 1043 q 763 957 647 1043 q 905 709 890 864 l 772 709 q 668 866 747 807 q 486 926 589 926 q 228 795 322 926 q 142 507 142 677 q 228 224 142 342 q 483 94 323 94 q 712 195 625 94 q 796 435 796 291 l 477 435 l 477 549 l 921 549 l 921 0 "},r:{x_min:0,x_max:355.5625,ha:432,o:"m 355 621 l 343 621 q 179 569 236 621 q 122 411 122 518 l 122 0 l 0 0 l 0 737 l 117 737 l 117 604 q 204 719 146 686 q 355 753 262 753 l 355 621 "},x:{x_min:0,x_max:675,ha:764,o:"m 675 0 l 525 0 l 331 286 l 144 0 l 0 0 l 256 379 l 12 738 l 157 737 l 336 473 l 516 738 l 661 738 l 412 380 l 675 0 "},h:{x_min:0,x_max:615,ha:724,o:"m 615 472 l 615 0 l 490 0 l 490 454 q 456 590 490 535 q 338 654 416 654 q 186 588 251 654 q 122 436 122 522 l 122 0 l 0 0 l 0 1013 l 122 1013 l 122 633 q 218 727 149 694 q 362 760 287 760 q 552 676 484 760 q 615 472 615 600 "},".":{x_min:0,x_max:142,ha:239,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},f:{x_min:0,x_max:378,ha:472,o:"m 378 638 l 246 638 l 246 0 l 121 0 l 121 638 l 0 638 l 0 738 l 121 738 q 137 935 121 887 q 290 1028 171 1028 q 320 1027 305 1028 q 378 1021 334 1026 l 378 908 q 323 918 346 918 q 257 870 273 918 q 246 780 246 840 l 246 738 l 378 738 l 378 638 "},A:{x_min:.03125,x_max:906.953125,ha:1008,o:"m 906 0 l 756 0 l 648 303 l 251 303 l 142 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 610 421 l 452 867 l 293 421 l 610 421 "},O:{x_min:0,x_max:958,ha:1057,o:"m 485 1041 q 834 882 702 1041 q 958 512 958 734 q 834 136 958 287 q 481 -26 702 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 728 q 485 1041 263 1041 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 669 q 480 912 640 912 q 226 784 321 912 q 142 504 142 670 q 226 224 142 339 q 480 98 319 98 "},n:{x_min:0,x_max:615,ha:724,o:"m 615 463 l 615 0 l 490 0 l 490 454 q 453 592 490 537 q 331 656 410 656 q 178 585 240 656 q 117 421 117 514 l 117 0 l 0 0 l 0 738 l 117 738 l 117 630 q 218 728 150 693 q 359 764 286 764 q 552 675 484 764 q 615 463 615 593 "},l:{x_min:41,x_max:166,ha:279,o:"m 166 0 l 41 0 l 41 1013 l 166 1013 l 166 0 "},p:{x_min:0,x_max:685,ha:786,o:"m 685 364 q 598 96 685 205 q 350 -23 504 -23 q 121 89 205 -23 l 121 -278 l 0 -278 l 0 738 l 121 738 l 121 633 q 220 726 159 691 q 351 761 280 761 q 598 636 504 761 q 685 364 685 522 m 557 371 q 501 560 557 481 q 330 651 437 651 q 162 559 223 651 q 108 366 108 479 q 162 177 108 254 q 333 87 224 87 q 502 178 441 87 q 557 371 557 258 "}},cssFontWeight:"normal",ascender:1189,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-334,xMin:-111,yMax:1189,xMax:1672},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Regular",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr/",full_font_name:"Helvetiker",font_family_name:"Helvetiker",copyright:"Copyright (c) \u039Cagenta ltd, 2004",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"\u039Cagenta ltd:Helvetiker:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"\u039Cagenta ltd",font_sub_family_name:"Regular"},descender:-334,familyName:"Helvetiker",lineHeight:1522,underlineThickness:50};var Wm=new Ma().parse(Su),pl=new Map,Xm=Math.PI/180;function Be(i,e,t=.15,n=.5){return new dr({name:i,color:e,metalness:t,roughness:n})}function Ne(i,e,t=0,n=0,s=0){let r=new dn;return r.name=e,r.position.set(t,n,s),i.add(r),r}function yr(i,e,t,n,s=0,r=0,o=0){let a=new ht(n,t);return a.name=e,a.position.set(s,r,o),i.add(a),a}var Sa=(i,e)=>(pl.has(i)||pl.set(i,e()),pl.get(i));function Bt(i,e,t,n=72){return Array.from({length:n},(s,r)=>[i+t*Math.cos(r*2*Math.PI/n),e+t*Math.sin(r*2*Math.PI/n)])}function Fi(i,e,t,n,s,r=12){let o=t/2,a=n/2;if(s=Math.min(s,o,a),s<=0)return[[i-o,e-a],[i+o,e-a],[i+o,e+a],[i-o,e+a]];let c=[];for(let l=0;l<4;l++)for(let h=0;h<=r;h++){let u=Xm*(l+h/r)*90,d=[i+(o-s)*(l===0||l===3?1:-1)+s*Math.cos(u),e+(a-s)*(l<2?1:-1)+s*Math.sin(u)];(!c.length||[c.at(-1),c[0]].every(p=>Math.hypot(p[0]-d[0],p[1]-d[1])>1e-7))&&c.push(d)}return c}function Al(i,e){let t=s=>s.map(r=>new xe(...r)),n=new Hn(t(i));return n.holes=e.map(s=>new xn(t(s))),n}function Ba(i,e,t=0){return t=Math.min(t,e*.45),new ur(i,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:3,curveSegments:5,steps:1}).translate(0,0,t)}function Mt(i,e,t,n,s,r,o=0,a=[]){return yr(i,e,t,Ba(Al(n,a),r-s,o),0,0,s)}function be(i,e,t,n,s,r,o,a,c,l=0,h=0){let u=Sa(["b",o,a,c,l,h].join(),()=>l||h?Ba(Al(Fi(0,0,o,a,l,Math.min(12,Math.max(3,Math.ceil(l*2)))),[]),c,h).translate(0,0,-c/2):new ti(o,a,c));return yr(i,e,t,u,n,s,r)}function Ze(i,e,t,n,s,r,o,a,c=48){return yr(i,e,t,Sa(["c",o,a,c].join(),()=>new ir(o,o,a,c).rotateX(Math.PI/2)),n,s,r)}function ut(i,e,t,n,s,r,o,a,c,l=72){return yr(i,e,t,Sa(["r",o,a,c,l].join(),()=>Ba(Al(Bt(0,0,o,l),[Bt(0,0,a,l)]),c).translate(0,0,-c/2)),n,s,r)}function Ht(i,e,t,n,s,r,o,a){let c=Sa("text"+n+a,()=>{let l=Ba(Wm.generateShapes(String(n),a*.985),.024);l.computeBoundingBox();let h=l.boundingBox.getCenter(new Q);return l.translate(-h.x,-h.y,0)});return yr(i,e,t,c,s,r,o)}function gl(i,e,t){let n=new xn,s=new xn;return n.moveTo(50,30),n.bezierCurveTo(59,25,63,22,71,23),n.bezierCurveTo(79,24,85,28,89,34),n.bezierCurveTo(76,41.6,76.9,59.7,90,67),n.bezierCurveTo(85.5,79.2,76.4,94.7,69.8,97.2),n.bezierCurveTo(64,99.8,55.4,94.6,50,95),n.bezierCurveTo(43.4,94.7,36.9,100.3,30,97),n.bezierCurveTo(20.7,92,9,72,9,56),n.bezierCurveTo(9,38,21,25,35,25),n.bezierCurveTo(41,25,46,28,50,30),s.moveTo(50,21),s.bezierCurveTo(49.2,12.4,57.3,4,66,3),s.bezierCurveTo(67.1,12,59.5,20.5,50,21),[n,s].map(r=>r.getPoints(10).slice(0,-1).map(o=>[i+(o.x-49.5)*t/100,e+(50.5-o.y)*t/100]).reverse())}function Ui(i,e,t,n,s,r,o){let a=Ne(i,e,n,s,r);return gl(0,0,o).forEach((c,l)=>Mt(a,e+(l?" \u2022 leaf":" \u2022 fruit"),t,c,0,.045)),a}var ba=63.5,Br=19,ai=ba-Br,Es=1.6,Bs=4.1,Ta=[0,0,1],Ni=[0,0,-1],pt=i=>([e,t])=>[e,t,i],Ms=(i,e)=>i[(e+i.length)%i.length];function Gi(i){let e=i.filter(([t,n],s)=>Math.hypot(t-Ms(i,s-1)[0],n-Ms(i,s-1)[1])>1e-6);return e.reduce((t,[n,s],r)=>t+n*Ms(e,r+1)[1]-s*Ms(e,r+1)[0],0)<0?e.reverse():e}var Er=(i,e,t,n,s,r=8)=>Gi(Fi(i,e,t,n,s,r));function Cl(i,e){let t=i.map(([n,s],r)=>{let[o,a]=Ms(i,r+1),c=Math.hypot(o-n,a-s);return[(a-s)/c,(n-o)/c]});return i.map(([n,s],r)=>{let[o,a]=Ms(t,r-1),[c,l]=t[r],h=e/(1+o*c+a*l);return[n+h*(o+c),s+h*(a+l)]})}var br=class{constructor(){this.p=[],this.n=[]}tri(e,t,n,s){if(!s){let r=hn.getNormal(...[e,t,n].map(o=>new Q(...o)),new Q).toArray();s=[r,r,r]}this.p.push(...e,...t,...n),this.n.push(...s.flat())}cap(e,t,n,s){let r=[e,...t].map(c=>c.map(l=>new xe(...l))),o=Cn.triangulateShape(r[0],r.slice(1)),a=r.flat().map(c=>n([c.x,c.y]));for(let[c,l,h]of o){let u=a[c],d=a[l],p=a[h];hn.getNormal(...[u,d,p].map(m=>new Q(...m)),new Q).dot(new Q(...s))<0?this.tri(u,p,d,[s,s,s]):this.tri(u,d,p,[s,s,s])}}bridge(e,t,n=!1){n&&([e,t]=[t,e]);for(let s=0;s<e.length;s++){let r=(s+1)%e.length;this.tri(e[s],e[r],t[s]),this.tri(e[r],t[r],t[s])}}finish(e,t,n){let s=new wt;s.setAttribute("position",new st(this.p,3)),s.setAttribute("normal",new st(this.n,3));let r=new ht(s,n);return r.name=t,e.add(r),r}};function Mr([i,e,t],[n,s,r],o=4){let a=t*Math.PI/180,c=r*Math.PI/180,l=Math.hypot(n-i,s-e),h=new xe(i,e),u=new xe(n,s),d=new wi(h,h.clone().addScaledVector(new xe(Math.cos(a),Math.sin(a)),l/3),u.clone().addScaledVector(new xe(Math.cos(c),Math.sin(c)),-l/3),u);return Array.from({length:o},(p,A)=>{let m=(A+1)/o,g=d.getPoint(m),f=d.getTangent(m);return[g.x,g.y,A===o-1?r:Math.atan2(f.y,f.x)*180/Math.PI]})}var Sr=[];for(let i=0;i<4;i++)for(let e=0;e<=24;e++){let t=(i+e/24)*Math.PI/2;Sr.push([i===0||i===3?ai:-ai,i<2?ai:-ai,Math.cos(t),Math.sin(t)])}var Ss=i=>Sr.map(([e,t,n,s])=>[e+(Br-i)*n,t+(Br-i)*s]);function ml(i,e,t=!1,n=!1){let s=e.map(([r,o,a])=>{let c=a*Math.PI/180,l=(t?-1:1)*Math.cos(c);return Sr.map(([h,u,d,p])=>[[h+(Br-o)*d,u+(Br-o)*p,r],[d*l,p*l,Math.sin(c)]])});for(let r=1;r<s.length;r++){let o=s[r-1],a=s[r];t&&([o,a]=[a,o]);for(let c=0;c<Sr.length;c++){if(n&&r===1&&(c===24||c===74))continue;let l=(c+1)%Sr.length,[h,u]=o[c],[d,p]=o[l],[A,m]=a[l],[g,f]=a[c];i.tri(h,d,g,[u,p,f]),i.tri(d,A,g,[p,m,f])}}}function Bu(i){let e=[],t=(s,r,o,a,c=.09)=>e.push({kind:s,u:r,v:o,loop:Gi(a),rim:c}),n=s=>t("USB-C",s,21,Er(s,21,8.6,3,1.5,12));if(!i)n(-36),n(-24.5),t("Audio",-12,21,Bt(-12,21,2.2,56)),t("LED",40,21,Bt(40,21,.84,40),.04);else{t("AC",-36,19.5,Er(-36,19.5,10.4,8.6,2.6)),t("RJ45",-21,20.5,[[-5.7,4.2],[5.7,4.2],[5.7,-4.2],[2.8,-4.2],[2.8,-5.6],[-2.8,-5.6],[-2.8,-4.2],[-5.7,-4.2]].map(([s,r])=>[s-21,r+20.5])),t("HDMI",-5,21,[[-7,2.3],[7,2.3],[7,.5],[5.4,-2.3],[-5.4,-2.3],[-7,.5]].map(([s,r])=>[s-5,r+21])),[10,20.5,31].forEach(n);for(let s=0;s<24;s++){let r=-11+2.1*s;t("Vent",r,11,Er(r,11,1.05,7.4,.52,6),.045)}}return e}function bu(i,e,t){let n=e?1:-1,s=a=>([c,l])=>[-n*c,n*(ba-a),l],r=a=>[[-ai,Bs],[ai,Bs],[ai,a],[-ai,a]],o=t.map(({loop:a,rim:c})=>Cl(a,c));i.cap(r(46.8),o,s(0),[0,n,0]),i.cap(r(48.2),t.map(a=>a.loop),s(Es),[0,-n,0]),t.forEach(({loop:a,rim:c},l)=>{let h=a.map(s(c));i.bridge(o[l].map(s(0)),h),i.bridge(h,a.map(s(Es)))})}function Jm(i,e,t,n){let s=new br,r=[46.8,0,0],o=[48.7,.42,26],a=[49.6,1.3,62],c=[50,2.9,90];ml(s,[[Bs,0,0],r,...Mr(r,o),...Mr(o,a),...Mr(a,c)],!1,!0),ml(s,[[Bs,Es,0],[48.2,Es,0]],!0,!0),bu(s,!1,t),bu(s,!0,n),s.cap(Ss(0),[Ss(Es)],pt(Bs),Ni),s.cap(Ss(Es),[],pt(48.2),Ni);let l=gl(0,1.5,58).map(Gi);s.cap(Ss(2.9),l,pt(50),Ta);for(let h of l)s.bridge(h.map(pt(50)),h.map(pt(49.955))),s.cap(h,[],pt(49.955),Ta);s.finish(i,"Aluminium | radius 19 \xB7 34 through cuts",e.al),Ui(i,"Apple inlay",e.mark,0,1.5,49.955,58)}function Tu(i,e,t,n,s,r,o,a){let c=Bt(0,0,r,a),l=Bt(0,0,o,a);return i.bridge(c.map(pt(s)),c.map(pt(s+.025)),!0),i.bridge(l.map(pt(s)),l.map(pt(s+.025))),i.cap(c,[l],pt(s+.025),Ni),ut(e,t,n,0,0,s+.0125,r,o,.025,a),[c,l]}function jm(i,e){let t=Ne(i,"Lower flange"),n=new br,s=[2.5,1.3,-90],r=[2.95,.42,-43],o=[3.7,0,0],a=Bs-.003;ml(n,[s,...Mr(s,r),...Mr(r,o),[a,0,0]]);let c=[Gi(Bt(0,0,55,192)),Gi(Bt(-49,49,4.35,80))],l=c.map(y=>Cl(y,.1)),[h,u]=Tu(n,t,"Circular registration line",e.seam,2.5,56.7,56.5,192);n.cap(Ss(1.3),[h,l[1]],pt(2.5),Ni),n.cap(u,[l[0]],pt(2.5),Ni),n.cap(Ss(0),c,pt(a),Ta);for(let y=0;y<c.length;y++)n.bridge(l[y].map(pt(2.5)),c[y].map(pt(2.6)),!0),n.bridge(c[y].map(pt(2.6)),c[y].map(pt(a)),!0);n.finish(t,"Underside | 110 mm aperture",e.al),ut(t,"Button collar",e.port,-49,49,3.32,4.348,3.87,1.438,80),Ze(t,"Switch well",e.insulator,-49,49,4.015,3.866,.16,80);let d=Ne(t,"Tactile switch \xB7 travel 0.55 mm",-49,49,2.5),p=new br,A=Bt(0,0,3.68,80),m=Bt(0,0,3.8,80),[g,f]=Tu(p,d,"Switch bevel",e.seam,0,2.66,2.54,80);return p.cap(A,[g],pt(0),Ni),p.cap(f,[],pt(0),Ni),p.bridge(A.map(pt(0)),m.map(pt(.12))),p.bridge(m.map(pt(.12)),m.map(pt(.78))),p.cap(m,[],pt(.78),Ta),p.finish(d,"Aluminium plunger",e.key),{flange:t,button:d}}function Ru(i,e,t,n){let s=Ne(i,t?"Rear I/O":"Front I/O",0,t?ba:-ba,0);s.rotation.set(Math.PI/2,0,t?Math.PI:0,"ZXY");let r,o=t?Ne(s,"Exhaust \xB7 24 louvres"):null;for(let{kind:a,u:c,v:l,loop:h}of n){if(a==="Vent"){be(o,"Vent vane",e.vent,c,l,-.88,.84,7.13,1.32,.415);continue}let u=Ne(s,(t&&a==="USB-C"?"Thunderbolt":a)+" \xB7 "+c,c,l,0),d=Cl(h,-.009).map(([A,m])=>[A-c,m-l]),p=(A,m=e.port)=>{Mt(u,"Socket liner",m,d,-1.48,-.1,0,[A]),Mt(u,"Insulator",e.insulator,d,-1.589,-1.48)};if(a==="LED")ut(u,"Lens aperture",e.port,0,0,-.81,.83,.753,1.49,40),r=Ze(u,"Status light",Be("Status light","#6f727c",.04,.28),0,0,-.774,.749,1.5,40);else if(a==="Audio")p(Bt(0,0,1.4,56)),ut(u,"Jack ferrule",e.nickel,0,0,-.082,2.11,2,.036,56),ut(u,"Audio contact",e.gold,0,0,-1.32,1.39,1.22,.3,56);else if(a==="USB-C"){p(Er(0,0,7.7,2.2,1.1)),be(u,"Contact blade",e.gold,0,0,-.878,5.4,.7,1.204,.3,.037);for(let A=0;A<12;A++)be(u,"Plated contact "+(A+1),e.pin,(A-5.5)*.42,0,-.268,.2,.545,.016)}else if(a==="HDMI"){p(Gi([[-6.3,1.7],[6.3,1.7],[6.3,.4],[5,-1.7],[-5,-1.7],[-6.3,.4]])),be(u,"HDMI blade",e.gold,0,.6,-.913,9.6,1,1.134,.09,.035);for(let A=0;A<19;A++)be(u,"Plated contact "+(A+1),e.pin,(A-9)*.489,.6+(A%2?-.21:.21),-.338,.27,.36,.016)}else if(a==="RJ45"){let A=Gi([[-5.1,3.8],[-5.1,-3.4],[-2.3,-3.4],[-2.3,-5.15],[2.3,-5.15],[2.3,-3.4],[5.1,-3.4],[5.1,3.8]]);p(A);for(let m=0;m<8;m++){let g=(m-3.5)*.9,f=be(u,"Ethernet spring "+(m+1),e.gold,g,2.58,-.85,.36,2.06,.16,.06);f.rotation.x=.52}be(u,"Ethernet catch",e.port,0,-4.38,-1.18,4.48,1.3,.6,.14)}else if(a==="AC"){p(Er(0,0,9.2,7.4,2.1));for(let A of[-2.2,2.2])be(u,"Mains recess",e.dark,A,0,-1.345,2.5,4.1,.27,1.1),be(u,"Mains pin",e.nickel,A,0,-.874,1.3,3.4,.672,.6,.11)}}return r}function Zm(i,e){let t=Ne(i,"Internal supports");for(let n of[-44,44])for(let s of[-44,44]){let r=Ne(t,"Boss "+n+" / "+s,n,s,0);ut(r,"Seat",e.inner,0,0,47.45,4.35,1.1,1.5,48),ut(r,"Standoff",e.inner,0,0,39.85,3.2,1.1,13.7,48),ut(r,"Thread insert",e.nickel,0,0,32.78,2.5,1.1,.44,48),Ze(r,"Blind hole",e.port,0,0,39.8,1.095,.24,36)}for(let n of[-10,14])be(t,"Rib Y",e.inner,n,0,47.8,1.24,100,.8,.48,.15);for(let n of[-12,10])for(let[s,r]of[[-50,-10.62],[-9.38,13.38],[14.62,50]])be(t,"Rib X",e.inner,(s+r)/2,n,47.8,r-s,1.24,.8,.21,.15);be(t,"Inspection sticker",e.print,-19,31.5,48.16,22,9,.08,.42);for(let n=0;n<22;n++)be(t,"Barcode",e.port,-28.6+n*.85,32.2,48.102,[.22,.4,.22,.6][n%4],4.6,.036)}function Lu({shell:i}){let e={al:Be("Bead-blasted aluminium","#c7cad0",.42,.43),mark:Be("Polished graphite","#383d49",.32,.22),key:Be("Power switch \xB7 satin alloy","#b4b9c1",.39,.36),inner:Be("Cast aluminium","#a3a8b1",.42,.52),seam:Be("Machined seam","#767b87",.31,.52),port:Be("Connector bezel","#23263a",.18,.43),insulator:Be("Glass-filled polymer","#30313c",.1,.5),vent:Be("Exhaust louvres","#23242d",.14,.48),dark:Be("Socket well","#10111c",.05,.49),gold:Be("Contact gold","#e3b866",.55,.29),pin:Be("Hard gold","#fff1a5",.53,.28),nickel:Be("Nickel plating","#808798",.57,.28),print:Be("Inspection paper","#e4e4e1",.01,.71)},t=Bu(!1),n=Bu(!0);Jm(i,e,t,n);let s=Ru(i,e,!1,t);Ru(i,e,!0,n),Zm(i,e);let{button:r,flange:o}=jm(i,e);return{led:s,button:r,flange:o}}function La(i,e,t,n,s,r=6){let o=[];for(let a=0;a<4;a++){let c=i+(a===0||a===3?1:-1)*(t/2-s),l=e+(a<2?1:-1)*(n/2-s);for(let h=0;h<=r;h++){let u=(a+h/r)*Math.PI/2;o.push([c+s*Math.cos(u),l+s*Math.sin(u)])}}return o}var $m=(i,e,t)=>Array.from({length:28},(n,s)=>[i+t*Math.cos(s*Math.PI/14),e+t*Math.sin(s*Math.PI/14)]),ci=(i,e,t,n,s,r,o,a,c,l=.18,h=.032)=>Mt(i,e,t,La(n,s,o,a,c),r,r+h,0,[La(n,s,o-l*2,a-l*2,c-l)]);function Ra(i,e,t,n,s,r,o,a,c,l=.04){let h=r-n,u=o-s,d=be(i,e,t,(r+n)/2,(o+s)/2,a+l/2,Math.hypot(h,u),c,l);d.rotation.z=Math.atan2(u,h)}function ki(i){let e=new Map;for(let t of i.children)t.isMesh&&(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t));for(let[t,n]of e){if(n.length<2)continue;let s=[],r=[],o=[],a=new Q,c=new We;for(let u of n){let d=u.geometry,p=d.attributes.position,A=d.attributes.normal,m=s.length/3;u.updateMatrix(),c.getNormalMatrix(u.matrix);for(let f=0;f<p.count;f++)a.fromBufferAttribute(p,f).applyMatrix4(u.matrix),s.push(a.x,a.y,a.z),a.fromBufferAttribute(A,f).applyNormalMatrix(c),r.push(a.x,a.y,a.z);let g=d.index?d.index.count:p.count;for(let f=0;f<g;f++)o.push(m+(d.index?d.index.getX(f):f));i.remove(u)}let l=new wt;l.setAttribute("position",new st(s,3)),l.setAttribute("normal",new st(r,3)),l.setIndex(o);let h=new ht(l,t);h.name=i.name+" / "+t.name,i.add(h)}}function Pu({board:i,psu:e}){let t=Be("Solder mask","#2e6a51",.13,.54),n=Be("Buried traces","#68ac85",.22,.51),s=Be("Silkscreen","#e9efe6",.04,.58),r=Be("Via plating","#cca558",.45,.36),o=Be("Exposed contacts","#e3b866",.55,.34),a=Be("M4 registration","#ffb020",.22,.36),c=Be("Encapsulant","#2f313b",.14,.5),l=Be("Connector cavity","#171923",.06,.52),h=Be("Package lid","#cfd3da",.54,.34),u=Be("Stamped nickel","#c3cad3",.57,.33),d=Be("Spring steel","#838d99",.45,.41),p=Be("Ceramic dielectric","#be996f",.06,.6),A=Be("Paper stock","#f1f0e9",.02,.66),m=Be("Label toner","#23263a",.04,.57),g=(U,W,oe,he,F)=>{let Y=Ne(U,W,oe,he,F);return Y.rotation.x=Math.PI,Y};function f(U,W,oe,he,F=1.25){let Y=Ne(U,"Retaining screw",W,oe,he);Ze(Y,"Shoulder",d,0,0,.08,F,.16,20),Ze(Y,"Head",u,0,0,.195,F*.85,.07,20);let ae=[];for(let le=0;le<24;le++){let de=le*Math.PI/12,X=F*(.395+.117*Math.cos(6*de));ae.push([X*Math.cos(de),X*Math.sin(de)])}Mt(Y,"Six lobe recess",l,ae,.23,.245)}function y(U,W,oe,he,F,Y,ae){let le=Ne(U,"Barcode",W,oe,he);for(let de=0;de<F;de++)be(le,"Bar",m,(de-(F-1)/2)*Y,0,.012,[.22,.4,.22,.58,.31][de%5],ae,.024);ki(le)}let x=Ne(e,"AC conversion module",-25,-34,0),C=Be("Insulated supply","#35373f",.11,.52),b=Be("Polyimide tape","#d69531",.15,.46);be(x,"Wrapped converter",C,0,0,11.75,50,40,12.5,2.5,.55);for(let U of[1,-1]){let W=U>0?Ne(x,"Top film",0,0,18):g(x,"Lower film",0,0,5.5);ci(W,"Wrap seam",l,0,0,0,46,36,1.6,.28,.055),be(W,"Insulation strap",b,18,0,.049,6,35.4,.098,.56);let oe=Ne(W,"Identification",U>0?-4:-.65,U>0?6:-7,0);be(oe,"Paper label",A,0,0,.042,30,14,.084,.55),Ht(oe,"Designation",m,"POWER SUPPLY",0,4,.084,2.05);for(let F=0;F<3;F++)be(oe,"Specification rule",m,-2*F,1.3-F*1.4,.096,24-F*4,.31,.024);y(oe,0,-4.5,.084,28,.85,3);for(let F=0;F<7;F++)be(W,"Stiffening flute",d,-16+F*3.4,U>0?-10.5:10.5,.05,.46,9,.1,.19);let he=Ne(x,"Mounting ear",U*24,U*10,11.7);be(he,"Fixing tab",u,U*3.75,0,0,5.5,7,.85,1.2,.09),f(he,U*3.8,0,.425,1.12),f(g(he,"Tab underside",0,0,-.425),U*3.8,0,0,1.12)}let B=[[-50,-50],[50,-50],[50,50],[-50,50]],S=Ne(i,"Main PCB");Mt(S,"FR4 laminate",t,La(0,0,120,120,15.5,16),24,25.6,0,B.map(([U,W])=>$m(U,W,.88)));let T=Ne(S,"Component side",0,0,25.6),v=g(S,"SoC side",0,0,24);for(let U of[T,v]){ci(U,"Ground plane edge",r,0,0,0,116.4,116.4,13.8,.25);for(let[W,oe]of B)ut(U,"Ground pad",o,W,oe,.04,1.99,.88,.08,28),f(U,W,oe,.08,1.32)}for(let[U,W]of B)Ze(S,"Screw shank",d,U,W,24.8,.85,1.76,24);let I=Ne(v,"M4 package",26,26,0),L=Be("M4 substrate","#2b3a33",.17,.48);be(I,"Package substrate",L,0,0,.3,36,28,.6,1,.06),ci(I,"Guard ring",n,0,0,.6,34.4,26.4,.8);let P=Ne(I,"Package pads");for(let U of[-1,1]){for(let oe=0;oe<14;oe++)be(P,"Pad",o,(oe-6.5)*2.37,U*12,.625,.9,.6,.05);let W=Ne(I,U<0?"Unified memory A":"Unified memory B",U*12.6,0,.6);be(W,"Memory die",c,0,0,.3,8,13,.6,.5,.07),Ze(W,"Pin 1",d,-2.6,4.8,.615,.4,.03,12),be(W,"Laser mark",d,0,-2,.615,4,.3,.03),Ht(W,"Memory legend",u,"LPDDR",0,.3,.6,1.08)}ki(P),be(I,"Die heat spreader",h,0,0,.9775,15,15,.755,1,.12),ci(I,"Thermal interface perimeter",u,0,0,1.355,13.4,13.4,.6,.19,.045),Ui(I,"Package emblem",m,-3.6,0,1.355,5),Ht(I,"Processor ID",m,"M4",2.55,0,1.355,3.25),Ze(I,"Index mark",m,-5.8,-5.8,1.369,.4,.028,14);let N=Ne(T,"M4 footprint on reverse",26,-26,0);function q(U,W,oe,he){let F=new Ei,Y=La(U,0,W,oe,he,5);Y.forEach(([le,de],X)=>F.add(new yi(new xe(le,de),new xe(...Y[(X+1)%Y.length]))));let ae=Math.round(F.getLength()/4.3);for(let le=0;le<ae;le++){let de=F.getPoint(le/ae),X=F.getPoint((le+.7)/ae);Ra(N,"Registration mark",a,de.x,de.y,X.x,X.y,0,.48,.06)}}q(0,36,28,1),q(0,15,15,1),q(-12.6,8,13,.5),q(12.6,8,13,.5),Ui(N,"Die position",a,-3.75,0,0,5.2),Ht(N,"Die legend",a,"M4",2.54,0,0,3.4),ki(N);for(let[U,W,oe,he]of[[-2,-34,10,1.2],[14,-24,8,1.1]]){let F=Ne(v,"Power management",U,W,0);be(F,"Controller",c,0,0,he/2,oe,oe,he,.53,.08),Ht(F,"Component code",u,"PMU",0,0,he,1.58),Ze(F,"Pin 1",d,-oe*.33,oe*.33,he+.016,.33,.032,12)}let z=Ne(T,"SSD daughterboard",-24,-32,0);be(z,"Card",t,0,0,.5,42,22,1,1.5,.1),ci(z,"Guard ring",r,0,0,1,40.4,20.4,1);for(let U of[-12,4]){let W=Ne(z,"NAND flash",U,0,1);be(W,"Package",c,0,0,.35,13,15,.7,.55,.1),Ht(W,"NAND logo",u,"NAND",0,0,.7,1.78),Ze(W,"Index",d,-4.6,5.4,.72,.4,.04,14)}be(z,"Flash controller",c,15.5,0,1.28,6,6,.56,.4,.08);for(let U=0;U<12;U++)be(z,"Contact finger",o,-19.55,(U-5.5)*1.2,1.025,.96,.7,.05);f(z,18.6,8,1,1.1),Ht(z,"SSD legend",s,"SSD",0,-9,1,1.54);let D=Ne(T,"Radio module",-30,24,0);be(D,"RF shield",u,0,0,.8,22,18,1.6,1,.19),ci(D,"Crimp",d,0,0,1.6,19,15,.8,.22),be(D,"Inventory sticker",A,0,0,1.63,16,8,.06,.35),y(D,0,-1.42,1.66,16,.81,3.2),Ht(D,"Band ID",m,"WI-FI",0,1.92,1.66,1.45);for(let U of[-6,6])ut(D,"Coaxial collar",o,8.23,U,1.71,1,.55,.22,20),Ze(D,"Dielectric",l,8.23,U,1.68,.54,.16,16),Ze(D,"RF contact",o,8.23,U,1.825,.16,.13,12);Ht(T,"Board name",s,"LOGIC BOARD",8,-50,0,1.8);for(let[U,W,oe]of[[26,43.5,"U1000"],[-22,30,"U3100"],[44,4,"J4200"],[-40,-14,"J6900"]])Ht(v,"Reference "+oe,s,oe,U,W,0,1.46);let K=Ne(v,"Loudspeaker",44,-30,0);be(K,"Sealed enclosure",c,0,0,3.14,20,24,6.28,2.2,.42),ci(K,"Grille surround",d,0,0,6.28,18.5,22.5,2.05,1.25,.62),be(K,"Baffle",l,0,0,6.4,16,20,.24,.78),Ze(K,"Driver cone",c,0,0,6.575,7.6,.11,36),Ze(K,"Dust cover",d,0,0,6.66,3.55,.06,28);let R=Ne(K,"Crossed mesh");for(let U=-6;U<=6;U++)be(R,"Warp",d,1.19*U,0,6.76,.18,20.04,.14);for(let U=-8;U<=8;U++)be(R,"Weft",d,0,1.19*U,6.9,16.05,.18,.14);ki(R),Ht(v,"Speaker ID",s,"SPK",44,-43.5,0,1.52);for(let[U,W,oe,he,F,Y]of[...[-36,-24.5].map(ae=>["USB-C",ae,-1,9.4,7.8,19.4]),...[-31,-20.5,-10].map(ae=>["Thunderbolt",ae,1,9.4,7.8,19.4]),["HDMI",5,1,16,7.8,18.2],["Ethernet",21,1,13.4,7.8,14.8],["AC inlet",36,1,12,8.8,14],["Audio",-12,-1,7,8.8,18]]){let ae=Ne(v,U+" socket "+W,W,-oe*(61.8-F/2),0),le=24-Y;oe>0&&(ae.rotation.z=Math.PI);let de=U==="Audio"||U==="AC inlet";if(be(ae,"Socket housing",de?c:u,0,0,le/2,he,F,le,.76,.12),ci(ae,"Stamped flange",de?d:m,0,0,le,he-1.5,F-1.5,.52,.19,.042),U==="Audio")Ze(ae,"Jack collar",l,0,0,le+.035,1.6,.07,24);else for(let E of[-1,1])be(ae,"Locking tongue",d,E*he*.22,.1,le+.033,he*.16,2.68,.066,.17),be(ae,"Crimp slot",l,E*he*.22,-.98,le+.082,he*.12,.35,.032,.07);let X=Ne(ae,"Solder row",0,-F/2,0),Ae=Math.floor(he*.85);for(let E=0;E<Ae;E++)be(X,"Tail",o,(E-(Ae-1)/2)*.86,-.44,.16,.36,.88,.32);ki(X)}for(let[U,W,oe,he,F,Y]of[[v,-46,-20,2.8,10,6],[v,38,-6,10,2.8,8],[v,-2,2,2.6,8,5],[T,42,-4,10,2.8,8],[T,-46,0,2.8,10,6]]){let ae=Ne(U,"Mezzanine connector",W,oe,0);he<F&&(ae.rotation.z=Math.PI/2);let le=Math.max(he,F);be(ae,"Header",c,0,0,.54,le,Math.min(he,F),1.08,.36,.06),be(ae,"Insulator",l,0,0,1.105,le-1,1.8,.05,.1);for(let de=0;de<Y;de++)be(ae,"Spring contact",o,(de-(Y-1)/2)*(le-1.6)/Y,0,1.19,.42,1.42,.12)}let k=(U,W,oe,he)=>{let F=Ne(U,"Surface mount array"),Y=()=>(oe=Math.imul(oe,1664525)+1013904223>>>0)/4294967296,ae=(de,X)=>W.every(([Ae,E,se,J])=>Math.abs(de-Ae)>se/2+.86||Math.abs(X-E)>J/2+.86),le=0;for(let de=0;le<he&&de<1e4;de++){let X=Math.floor(Y()*53-26)*2,Ae=Math.floor(Y()*51-25)*2;if(!ae(X,Ae))continue;let E=Math.floor(Y()*2);for(let se=0;se<4&&le<he&&!(Math.abs(X)>53||Math.abs(Ae)>50||!ae(X,Ae));se++,X+=2*E,Ae+=2*(1-E)){W.push([X,Ae,1.4,1.4]),le++,be(F,"Passive",Y()<.61?p:c,X,Ae,.215,E?.64:.87,E?.87:.64,.43);for(let J of[-.54,.54])be(F,"Termination",u,X+J*(1-E),Ae+J*E,.21,E?.63:.21,E?.21:.63,.42)}}for(let de=0;de<130;de++){let X=Y()*108-54,Ae=Y()*102-51;ae(X,Ae)&&Ze(F,"Microvia",r,X,Ae,.022,.29,.044,8)}ki(F)},j=B.map(([U,W])=>[U,W,4.5,4.5]);k(T,[...j,[26,-26,38,30],[-24,-32,43,23],[-30,24,23,19],[42,-4,11,4],[-46,0,4,11],[8,-50,20,3]],52,140),k(v,[...j,[26,26,37,29],[-2,-34,11,11],[14,-24,9,9],[44,-30,21,29],[-46,-20,4,11],[38,-6,11,4],[-2,2,4,9],[26,43.5,8,3],[-22,30,8,3],[44,4,8,3],[-40,-14,8,3],[5,12,24,30]],26,255);let te=Ne(v,"Parallel traces");for(let U=0;U<9;U++){let W=8+U*.9,oe=3.5-U*.48;Ra(te,"Escape",n,W,-2,W,oe,0,.24),Ra(te,"Route",n,W,oe,W-14,oe+14,0,.24),Ra(te,"Fan-out",n,W-14,oe+14,W-14,26,0,.24)}ki(te)}var An=2*Math.PI,Mn=Math.cos,Vn=Math.sin,li=(i,e,t,n,s,r)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*Mn(c),e+t*Vn(c)]}),bs=i=>String(i+1).padStart(2,"0");function e0(){let i=[[50.2,.06,0,-1],[50.59,.17,.414,-.91],[51.05,.45,.69,-.724],[51.39,.89,.933,-.36],[51.5,1.1,1,0],[51.5,2.4,1,0]];for(let o=1;o<=4;o++){let a=o*Math.PI/8;i.push([51.4+.1*Mn(a),2.4+.1*Vn(a),Mn(a),Vn(a)])}let e=[0,0,.06,0,0,2.5],t=[0,0,-1,0,0,1],n=[],s=160;i.forEach(([o,a,c,l],h)=>{let u=2+s*h,d=Math.hypot(c,l);for(let p=0;p<s;p++){let A=An*p/s,m=Mn(A),g=Vn(A);e.push(m*o,g*o,a),t.push(m*c/d,g*c/d,l/d);let f=u+p,y=u+(p+1)%s;h===0&&n.push(0,y,f),h<i.length-1?n.push(f,y,y+s,f,y+s,f+s):n.push(1,f,y)}});let r=new wt;return r.setAttribute("position",new st(e,3)),r.setAttribute("normal",new st(t,3)),r.setIndex(n),r}function t0(i,e,t){let n=[Bt(0,0,54.9,200),...t.map(A=>A.slice().reverse())],[s,...r]=n.map(A=>A.map(m=>new xe(...m))),o=(function(m){let g=atob(m),f=[],y=0,x=0,C=0,b=0;for(let B=0;B<g.length;B++){let S=g.charCodeAt(B);if(y|=(S&127)<<x,S&128){x+=7;continue}C+=y>>>1^-(y&1),y=x=0,b===0?f.push([C]):f[f.length-1].push(C),b=(b+1)%3}return f})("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DggCDggCDggCDggCDggCDggCDggCDggCsbUBCAK+PAgCpj/9ewKitQEEAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAtGHAQ8Cgj4EAp1sALSOAQIEAsFBCALpPAgCzhAIArY9nU4C2jwEArJBBAKrjgEAvGwCAgKRPgrWhAECBgIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCAIOCALhsgEIAr48CAKmPwUCtT/DPALSsgEEAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAh0EAuWEAQQCgj4EArNsAMqOAQIEAsFBCALpPLAQArY9wT2tEAIAAto8BAKyQQQCwY4BANJsAgICkT4FAoI+BALJbADgjgECBALBQQgC6TwG3p8BAgICDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDgaNsAECBgK+PKo/AqE/DwLNPAQClrABDwIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAId1Y8BArY9BQLFPQj9DwIAAto8BAKyQQQC144BAOhsAgICkT4FAoI+BALfbAD2jgECBALBQQgC6TwG3JwBAgQCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDga7rQECBAK+PAgCpj8FArU/BALNPAQCxK0B548BArY9BQLFPeyPAQIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBALTnAENAto8BAKyQQQC7Y4BAP5sAgICkT4FAoI+BAL1bACMjwECBALBQQgC6TwG8pkBAgYCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDgbpqgECAgK+PAgCpj8FArU/BALNPPyqAQKjjQEIArY9BQLFPZyNAQIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBAIdBALpmQEPAto8BAKyQQQCg48BAJRtAgICkT4K8SwCBgK+PAgCpj8FArU/BALNPOwsAoI+BAKLbQCijwECBALBQQgC6TwGopcBAgYCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggCDggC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"),a=n.flat(),c=a.length,l=[],h=[],u=[];for(let A of[-1,1])for(let[m,g]of a)l.push(m,g,A<0?4.1:4.7),h.push(0,0,A);for(let[A,m,g]of o)u.push(A,g,m,A+c,m+c,g+c);for(let A of n){let m=l.length/3,g=A.length;for(let f=0;f<g;f++){let[y,x]=A[f],C=A[(f+g-1)%g],b=A[(f+1)%g],B=b[0]-C[0],S=b[1]-C[1],T=Math.hypot(B,S);l.push(y,x,4.1,y,x,4.7),h.push(S/T,-B/T,0,S/T,-B/T,0);let v=m+2*f,I=m+2*((f+1)%g);u.push(v,I,I+1,v,I+1,v+1)}}let d=new wt;d.setAttribute("position",new st(l,3)),d.setAttribute("normal",new st(h,3)),d.setIndex(u);let p=new ht(d,e);return p.name="EMI shield \xB7 punched steel 0.60 mm",p.userData.cutouts=t.length,i.add(p),p}function Du({foot:i,shield:e,fan:t}){let n=Be("Moulded graphite","#34363f",.16,.52),s=Be("Elastomer \xB7 non-skid","#252731",.06,.73),r=Be("Seal \xB7 graphite","#1a1c26",.07,.65),o=Be("Aluminium oxide print","#d9dce3",.25,.48),a=Be("Base \xB7 silver ink","#989ba8",.21,.53),c=Be("Cold-rolled shield","#c3cad3",.56,.41),l=Be("Stamped spring steel","#aeb7c6",.66,.36),h=Be("Satin screw heads","#d8dfe8",.65,.33),u=Be("Phosphate recess","#343847",.4,.57),d=Be("Blower \xB7 glass-filled polymer","#3a3c47",.11,.48),p=Be("Impeller \xB7 graphite","#606575",.21,.41),A=Be("Impeller \xB7 drive ring","#232632",.14,.48),m=Be("Folded aluminium","#d3d7dd",.61,.34),g=Be("Heat spreader \xB7 drawn copper","#d78550",.68,.3),f=Be("Thermal interface","#a3a8b2",.12,.7);function y(X,Ae,E,se,J,$,Z){let fe=Ne(X,Ae,E,se,J);Z<0&&(fe.rotation.x=Math.PI);let ce=Array.from({length:36},(Ce,Oe)=>{let ke=An*Oe/36,M=$*(.416+.083*Mn(ke*6));return[M*Mn(ke),M*Vn(ke)]});ut(fe,"Shoulder",u,0,0,.033,$*1.06,$*.78,.066,36),Ze(fe,"Socket floor",r,0,0,.033,.8*$,.066,32),Mt(fe,"Six-lobe head",h,Bt(0,0,$,36),.066,.264,0,[ce])}let x=new ht(e0(),n);x.name="Base \xB7 radiused disc \xD8103",i.add(x),ut(i,"Rubber contact land",s,0,0,.03,46.05,44.92,.06,160),ut(i,"Grip edge",r,0,0,.042,46.39,46.12,.036,160),ut(i,"Grip inner edge",r,0,0,.042,44.88,44.63,.036,160);let C=Ne(i,"Base \xB7 underside",0,0,.06);C.rotation.x=Math.PI;let b=Ne(C,"Product mark");b.rotation.z=Math.PI/2,Ui(b,"Apple",o,0,9,0,36),Ht(b,"Product name",a,"Mac mini",0,-16.5,0,5.22),Ht(b,"Design credit",a,"Designed by Apple in California",0,-22.4,0,1.68);for(let[X,Ae]of[[-26,30],[-27.7,20]])be(b,"Imprint rule",a,0,X,.012,Ae,.38,.024,.1);for(let X of[18,48.5])ut(i,"Moulding witness",r,0,0,2.54,X+.13,X-.13,.08,120);for(let X=0;X<6;X++){let Ae=An*X/6+.3,E=Ne(i,"Spring clip "+bs(X),45.5*Mn(Ae),45.5*Vn(Ae),2.5);E.rotation.z=Ae,be(E,"Tab seat",s,0,0,.12,5.3,5.3,.24,.68,.06),be(E,"Clip root",l,0,0,.32,4.85,4.85,.16,.47,.04),be(E,"Retaining wall",l,1.96,0,.86,.31,4.35,.92,.11,.04),be(E,"Snap return",l,1.28,0,1.375,1.67,4.35,.18,.13,.04),be(E,"Spring slot",u,-.64,0,.412,1.69,2.83,.024,.34)}let B=[[-36,-36],[36,-36],[-36,36],[36,36]],S=-14,T=12,v=[];function I(X,Ae,E){let se=v.length*.173617%.1;v.push(li(X,Ae,E,se,se+An,12).slice(0,-1))}for(let X=0;X<5;X++){let Ae=47.2+1.7*X,E=Math.floor(An*Ae/1.75);for(let se=0;se<E;se++){let J=An*(se+X%2*.5)/E,$=Ae*Mn(J),Z=Ae*Vn(J);B.some(([fe,ce])=>Math.hypot($-fe,Z-ce)<2.09)||$>-6.9&&$<34.9&&Z>-44.4&&Z<-35.6||I($,Z,.5)}}let L=v.length;for(let X=-17;X<=17;X+=1.9)for(let Ae=-17;Ae<=17;Ae+=2.2){let E=Ae+(Math.round(X/1.9)&1?1.1:0);E*E+X*X<16.5*16.5&&I(S+E,T+X,.55)}let P=v.length-L;v.push(Fi(14,-40,40,7,1.2,7),...B.map(([X,Ae])=>Bt(X,Ae,.79,24)));let N=t0(e,c,v);Object.assign(N.userData,{outerHoles:L,inletHoles:P}),be(e,"RF window \xB7 perimeter",r,14,-40,4.4,39.99,6.99,.59,1.2,.055),be(e,"RF window \xB7 face",n,14,-40,4.711,39.17,6.17,.032,.92),be(e,"RF window \xB7 back",n,14,-40,4.089,39.17,6.17,.032,.92);for(let X of[-1,1]){let Ae=4.4+X*.314;ut(e,"Intake bead",l,S,T,Ae,18.37,18.03,.028,100),ut(e,"Rolled edge",l,0,0,Ae,54.81,54.63,.028,200)}B.forEach(([X,Ae],E)=>{let se=Ne(e,"Antenna plate fastener "+bs(E),X,Ae,0);Ze(se,"Shank",l,0,0,4.4,.775,.6,24),y(se,"Captive screw",0,0,4.1,1.25,-1),ut(se,"Backing washer",u,0,0,4.762,1.36,.81,.124,36),Ze(se,"Staked end",h,0,0,4.782,.81,.164,28)});let q=Ne(t,"Blower \xB7 double inlet"),z=X=>[...li(S,T,25-X,Math.PI,An,68),[11-X,30-.18*X],[5-.69*X,46],[-39+X,46]],D=z(0),K=Bt(S,T,16.8,108),R=z(1.05),k=[...D.slice(0,-1),...R.slice(0,-1).reverse(),R.at(-1),D.at(-1)];Mt(q,"Scroll \xB7 open discharge",d,k,6.45,16.05,.11);for(let X of[-1,1]){let Ae=X<0?5.5:17,E=Ne(q,X<0?"Intake \xB7 lower":"Intake \xB7 upper",0,0,Ae);Mt(E,"Inlet shroud",d,D,X<0?0:-.95,X<0?.95:0,.115,[K]),ut(E,"Annular foam gasket",s,S,T,X*.135,19.35,17.8,.27,108),ut(E,"Inlet lip",r,S,T,X*.085,17.6,16.84,.17,108);for(let J of[-35,2])be(E,"Outlet crease",A,J,37.5,X*.027,.29,13,.054,.12);Mt(E,"Discharge arrow",p,[[-14.25,33],[-13.75,33],[-13.75,41.2],[-11.9,39.25],[-11.45,39.69],[-14,42.55],[-16.55,39.69],[-16.1,39.25],[-14.25,41.2]],X<0?-.054:0,X<0?0:.054)}[[-40,6,.22],[4,-10,2.243],[8,42,Math.PI+.36]].forEach(([X,Ae,E],se)=>{let J=Ne(q,"Blower mount "+bs(se),X,Ae,0);J.rotation.z=E;let $=[...li(0,0,2.7,Math.PI/2,Math.PI*1.5,20),[4.3,-2.7],[4.3,2.7]];Mt(J,"Mounting ear",d,$,5.46,17.04,.13,[Bt(0,0,1.58,32)]),Ze(J,"Mount sleeve",s,0,0,11.25,1.575,11.62,32);for(let Z of[-1,1]){let fe=11.25+5.81*Z;ut(J,"Vibration washer",l,0,0,fe+.06*Z,2.25,.89,.12,32),Ze(J,"Stud",u,0,0,fe+.06*Z,.89,.12,24),y(J,"Mounting screw",0,0,fe+.12*Z,1.1,Z)}});let te=Ne(t,"Impeller \xB7 27 swept blades",S,T,11.25),U=(X,Ae)=>{let E=7.15+13.28*X,J=-.55*(E-7.6)/8.6+Ae*(.22+.16*Math.sin(X*Math.PI))/E;return[E*Mn(J),E*Vn(J)]},W=Array.from({length:19},(X,Ae)=>U(Ae/18,-1)).concat(Array.from({length:19},(X,Ae)=>U(1-Ae/18,1))),oe=Mt(te,"Vane 01",p,W,-4.15,4.15,.067);for(let X=1;X<27;X++){let Ae=oe.clone();Ae.name="Vane "+bs(X),Ae.rotation.z=An*X/27,te.add(Ae)}Ze(te,"Motor can",A,0,0,0,7.2,8.3,84);for(let X of[-1,1])ut(te,"Blade shroud",A,0,0,4.27*X,20.57,17.25,.24,96),Ze(te,"Rotor flange",d,0,0,4.24*X,7.2,.18,80),Ze(te,"Motor cover",c,0,0,4.39*X,4.8,.12,64),ut(te,"Bearing rim",l,0,0,4.48*X,1.34,.81,.06,40),Ze(te,"Spindle end",u,0,0,4.49*X,.8,.08,36);let he=Ne(q,"Motor carrier",S,T,6.1);Ze(he,"Axle seat",d,0,0,0,1.7,.42,36),Ze(he,"Axle",l,0,0,.415,.65,.41,24);for(let X=0;X<3;X++){let Ae=Ne(he,"Stator bridge "+bs(X));Ae.rotation.z=.5+X*An/3,be(Ae,"Radial web",A,9.18,0,0,15.42,.76,.4,.27,.056)}let F=Ne(t,"Exhaust \xB7 1.25 mm fin pitch");for(let X of[-1,1])be(F,"Side channel",l,X<0?-39.81:11.81,53,11.5,.38,12,13,.14,.058),be(F,"Outlet coupling",s,-17,46.5,11.25+X*5.28,44,1,.94,.23,.09);for(let X=0;X<41;X++){let Ae=-39.3+X*1.25;be(F,"Lamella "+bs(X),m,Ae,53,11.5,.42,11.82,13,.15,.065)}for(let X of[47.7,58.3])be(F,"Folded lower rail",l,-14,X,5.153,51.35,1.09,.19,.19,.04);be(F,"Folded upper rail",l,-14,58.3,17.847,51.35,1.09,.19,.19,.04);let Y=Ne(t,"Heat transfer \xB7 copper and clamp"),ae=[...li(24.7,-23.8,2.2,Math.PI,1.5*Math.PI,8),...li(27.3,-23.8,2.2,1.5*Math.PI,An,8),...li(21,44.5,8.5,0,Math.PI/2,18),...li(-33,50,3,Math.PI/2,Math.PI*1.5,16),...li(20,44.5,2.5,Math.PI/2,0,9)];Mt(Y,"Flattened heat pipe \xB7 continuous elbow",g,ae,18,20.4,.53),be(Y,"Cold plate",g,26,-26,21.45,18,18,2.1,1.2,.29),be(Y,"Thermal interface",f,26,-26,22.55,13.5,13.5,.1,1.2,.024);let le=Ne(Y,"Four-point spring clamp",26,-26,0);Ze(le,"Load pad",l,0,0,17.65,4.2,.7,64),Ze(le,"Stamped boss",c,0,0,17.205,3.28,.19,48);let de=Math.hypot(16,13);for(let X of[-1,1])for(let Ae of[-1,1]){let E=Ne(le,"Retainer "+(Ae<0?"front":"rear")+" "+(X<0?"L":"R"));E.rotation.z=Math.atan2(Ae*13,X*16),be(E,"Spring arm",l,(de+2.38)/2,0,17.66,de-4.86,3.2,.49,.26,.075),Ze(E,"Screw boss",l,de,0,17.62,2.64,.72,44),y(E,"Captive clamp screw",de,0,17.26,1.35,-1),Ze(E,"Pilot",h,de,0,20.59,.72,5.22,28),Ze(E,"Lower seat",c,de,0,18.085,1.96,.21,36),Ze(E,"Shoulder",c,de,0,22.91,1.96,.58,36);let se=Array.from({length:61},(ce,Ce)=>{let Oe=Ce/60,ke=Oe*An*4;return new Q(de+1.35*Mn(ke),1.35*Vn(ke),18.31+4.19*Oe)}),J=new ps(new Gn(se),96,.163,8,!1),$=Array.from(J.index.array),Z=864;for(let ce=1;ce<7;ce++)$.push(0,ce,ce+1,Z,Z+ce+1,Z+ce);J.setIndex($);let fe=new ht(J,l);fe.name="Compression spring",E.add(fe)}return{rotor:te}}var Ts=[["button",.9,5.3],["press",6,10.6],["over",11.3,15.1],["open",15.8,20.6],["air",21.3,27.9],["apart",28.6,33.2],["together",33.9,38.3]],hi=39.3,Ft=Math.PI/180,Oi=["shell","board","fan","psu","shield","foot"],n0=[[.1,.42],[.2,.52],[.3,.62],[.36,.68],[.44,.76],[.44,.76]],i0=[[.4,.72],[.28,.58],[.18,.48],[.12,.42],[.06,.34],[.06,.34]],s0=[[78,157.9],[6,87.2],[-70,32.6],[-70,20.6],[-104,7.4],[-104,0]],Pt=i=>Math.max(0,Math.min(1,i)),Tr=i=>i*i*i*(10+i*(6*i-15)),qn=i=>i*i*(3-2*i);function Qu(i){i=Math.max(0,Math.min(hi,i));let e=Math.max(0,Ts.findLastIndex(S=>S[1]<=i)),[t,n,s]=Ts[e],r=Pt((i-n)/(s-n)),o=(S,T)=>Pt((r-S)/(T-S)),a=(S,T)=>qn(o(S,T)),c=(S,T)=>Tr(o(S,T)),l=Oi.map((S,T)=>e===5?c(...n0[T]):e===6?1-c(...i0[T]):0),h=22,u=0,d=0,p=0,A=0,m=+(e>1),g=0,f=0,y=0,x=0,C=0,b=0,B=0;return e===0?(h+=102*c(.02,.36),u=90*c(.38,.74),C=a(.78,.9)):e===1?(h+=102*(1-c(.6,.84)),u=90*(1-c(.32,.66)),g=a(.1,.16)*(1-a(.24,.3)),m=a(.84,.9),C=1-a(.32,.44)):e===2?(d=180*c(.04,.64),h+=18*c(.62,.82),B=a(.84,.96)):e===3?(d=180,h=40,p=c(0,.42),A=c(.22,.62),b=a(.6,.74),B=1-a(.08,.22)):e===4?(d=180*(1-c(.36,.7)),h+=18*(1-c(.26,.37)),p=1-c(.1,.28),A=1-c(.04,.2),b=1-a(0,.1),f=a(.74,.82),y=a(.7,.8),x=72*o(.7,1)**1.5):e===5?(y=1-a(0,.12),f=1-a(0,.1)+a(.84,.97),x=72+10*(1-(1-o(0,.3))**2)):(f=1-a(0,.1),m=1-a(.86,.94),x=82),{t:i,i:e,id:t,u:r,yaw:h,roll:u,pitch:d,press:g,led:m,foot:p,shield:A,air:f,xray:y,chip:b,key:C,base:B,spin:x,e:l}}function Hu({yaw:i,roll:e,pitch:t}){let n=Ft*(e+t),s=Ft*(e?214:22),r=63.5,o=23.75,a=26.25,c=Math.sin(n),l=Math.cos(n),h=r*(1-l)+(n>Math.PI/2?2*o-o*c:o*c),u=Math.max(r*c+o*Math.abs(l)-a*l,51.5*c),d=Ft*(i+(e?90:0));return[h*Math.sin(s)-a*c*Math.sin(d),-h*Math.cos(s)+a*c*Math.cos(d),u]}function Fu(i){let{e,i:t,foot:n,shield:s}=i;return s0.map(([r,o],a)=>{let c=a===0?Tr(Pt((e[0]-.21)/.79)):a===1?Tr(Pt((e[1]-.18)/.82)):a===2||a===3?e[3]:e[a],l=a===4?s:a===5?n:0,h=190*Tr(Pt((l-.3)/.7)),u=52*Tr(Pt(l/.42));return[r*c+h*Math.sin(-104*Ft),-h*Math.cos(-104*Ft),e[a]*o+u]})}var Il=[[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[-.0062,20.784,155.2644],[-.1641,21.0217,155.3437],[-.5343,21.5788,155.53],[-1.1132,22.4501,155.8221],[-1.896,23.6282,156.2177],[-2.8756,25.1025,156.7139],[-4.0434,26.86,157.3082],[-5.3892,28.8854,157.9955],[-6.901,31.1606,158.7707],[-8.5655,33.6657,159.6294],[-10.3681,33.0253,160.564],[-12.2928,32.2331,161.5683],[-14.3227,32.1268,162.634],[-16.4398,32.4665,163.7531],[-18.6255,32.9951,164.9164],[-20.8606,33.5684,166.1148],[-23.1252,34.8008,167.3381],[-25.3995,38.1339,168.575],[-27.6633,44.5943,169.8163],[-29.8967,54.5942,171.0492],[-32.0801,69.0549,172.2628],[-34.1941,72.2364,173.4468],[-36.2201,75.2855,174.5884],[-38.1402,78.1753,175.6781],[-39.9376,80.8803,176.7035],[-41.5962,83.3766,177.6557],[-43.1017,85.6422,178.5238],[-44.4405,87.6572,179.2999],[-45.601,89.4037,179.975],[-46.5729,90.8664,180.5426],[-47.3476,92.0323,180.9961],[-47.9183,92.8912,181.3311],[-48.28,93.4356,181.5435],[-48.4295,93.6605,181.6318],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4337,93.6669,181.6345],[-48.4265,93.6561,181.6298],[-48.1749,93.2773,181.482],[-47.5673,92.363,181.1252],[-46.6129,90.9266,180.5658],[-45.3258,88.9894,179.8148],[-43.7251,86.5804,178.8847],[-41.8346,83.7353,177.7929],[-39.6824,80.4962,176.5579],[-37.3005,76.9115,175.201],[-34.7242,73.0342,173.7446],[-31.9918,68.922,172.2135],[-29.1439,64.636,170.6323],[-26.2229,55.288,169.0254],[-23.272,44.4234,167.4177],[-20.3352,37.3243,165.8325],[-17.456,33.7466,164.293],[-14.6773,33.2544,162.821],[-12.0403,35.2671,161.436],[-9.5842,35.1988,160.157],[-7.3454,31.8294,158.9996],[-5.3572,28.8373,157.9788],[-3.6493,26.2668,157.1071],[-2.2468,24.1561,156.3952],[-1.1707,22.5366,155.8511],[-.437,21.4323,155.4809],[-.0565,20.8597,155.2894],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[.0106,20.7592,155.2615],[.2819,20.3599,155.2762],[.9169,19.4255,155.3104],[1.9084,17.9664,155.3633],[3.2454,16.5135,155.4348],[4.9127,20.8183,155.5246],[6.8918,26.4411,155.6307],[9.1604,30.3477,158.2095],[11.693,31.3036,160.5844],[14.4612,29.6784,157.6175],[17.4339,24.6373,156.948],[20.5778,15.5843,160.5729],[23.8576,3.3102,156.5442],[27.2364,-9.3069,156.7269],[30.6764,-24.3664,156.913],[34.1389,-29.4616,157.1006],[37.5851,-34.5328,157.2871],[40.9764,-39.5231,157.4715],[44.2745,-44.3764,157.6508],[47.4425,-49.0382,157.823],[50.4449,-56.7001,157.9864],[53.248,-61.7131,158.1395],[55.8203,-63.9583,158.2796],[58.1329,-64.7694,158.4058],[60.1599,-67.7521,158.5169],[61.8785,-70.2811,158.6107],[63.2694,-72.3279,158.6868],[64.3171,-73.8695,158.7441],[65.0097,-74.8887,158.7824],[65.3395,-75.3741,158.8003],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4084,158.7671],[65.3689,-75.2902,158.303],[65.3689,-75.0365,157.3117],[65.3689,-74.6507,155.8167],[65.3689,-74.1387,153.8545],[65.3689,-73.508,151.4704],[65.3689,-72.7677,148.7202],[65.3689,-71.9288,145.6632],[65.3689,-71.0036,142.3649],[65.3689,-70.0056,138.8905],[65.3689,-68.9494,135.3062],[65.3689,-67.8507,131.6754],[65.3689,-66.7254,128.058],[65.3689,-65.5902,124.5091],[65.3689,-64.4616,121.0787],[65.3689,-63.3563,117.8105],[65.3689,-62.2903,114.7424],[65.3689,-61.2795,111.9065],[65.3689,-60.3386,109.33],[65.3689,-59.4814,107.0345],[65.3689,-58.7205,105.0372],[65.3689,-58.067,103.3517],[65.3689,-57.5306,101.9883],[65.3689,-57.1191,100.9546],[65.3689,-56.8386,100.256],[65.3689,-56.6931,99.8957],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.6716,99.8423],[65.3689,-56.841,100.2617],[65.3689,-57.343,101.5156],[65.3689,-58.1595,103.5885],[65.3689,-59.261,106.4519],[65.3689,-60.6076,110.0608],[65.3689,-62.1508,114.3466],[65.3689,-63.8347,119.214],[65.3689,-65.5985,124.5346],[65.3689,-67.3783,130.1448],[65.3689,-69.11,135.8451],[65.3689,-70.7309,141.407],[65.3689,-72.1823,146.5803],[65.3689,-73.412,151.1109],[65.3689,-74.3754,154.7584],[65.3689,-75.0376,157.3162],[65.3689,-75.3748,158.6352],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3689,-75.4173,158.8019],[65.3612,-75.406,158.8014],[65.0938,-75.0126,158.787],[64.4475,-74.0615,158.7512],[63.4299,-72.564,158.6955],[62.0527,-70.5375,158.6204],[60.3322,-68.0057,158.526],[58.2885,-64.9983,158.4145],[55.9453,-61.5503,158.2868],[53.3302,-57.7022,158.144],[50.4738,-53.4988,157.9879],[47.4093,-48.9894,157.821],[44.1727,-44.2266,157.6453],[40.8018,-39.2661,157.4619],[37.3359,-27.244,157.2735],[33.8157,-8.1362,157.083],[30.2822,4.1701,156.8915],[26.7768,16.8457,160.5645],[23.3405,25.2356,156.5163],[20.0135,30.109,158.4521],[16.8346,31.3015,160.5127],[13.841,29.9645,157.3986],[11.0677,25.1595,155.8551],[8.5472,19.7367,155.7197],[6.3088,15.5923,155.5992],[4.3789,14.3311,155.4956],[2.7799,16.6841,155.4103],[1.5305,18.5225,155.3432],[.6454,19.825,155.2957],[.1349,20.5763,155.2683],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[-3e-4,20.7763,155.2634],[-.0542,21.0614,155.7034],[-.2002,21.8335,156.9015],[-.4359,23.0804,158.8561],[-.7576,24.7821,161.5624],[-1.1601,26.9114,165.0136],[-1.637,29.4344,169.1989],[-2.1808,32.3106,174.0999],[-2.7826,35.4943,179.6902],[-3.433,38.9344,185.9329],[-4.1214,42.5761,192.7772],[-4.8369,54.8329,200.1593],[-5.5682,64.9377,212.8574],[-6.3034,72.3785,228.6221],[-7.0308,78.6957,242.0057],[-7.7389,83.5102,252.2065],[-8.4164,86.6482,258.8453],[-9.0523,88.2638,261.9935],[-9.6365,88.884,262.3561],[-10.1598,87.7865,264.7093],[-10.6137,84.7726,271.094],[-10.991,82.212,276.5194],[-11.2857,80.4736,280.8319],[-11.493,81.5704,283.9055],[-11.6097,82.1877,285.6514],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6366,82.3297,286.0543],[-11.6102,82.1904,285.658],[-11.5036,81.6264,284.0642],[-11.3166,80.637,281.2871],[-11.0517,81.7949,277.4034],[-10.7129,84.0759,272.5105],[-10.3049,85.7516,266.7336],[-9.8334,85.0755,260.2105],[-9.305,81.1308,253.0897],[-8.7274,73.7722,245.5285],[-8.1086,63.6678,237.6782],[-7.4575,60.2233,229.6886],[-6.7831,56.6561,221.6969],[-6.0951,53.0167,213.8308],[-5.4032,49.3566,206.2005],[-4.7172,45.7275,198.904],[-4.0467,42.1809,192.0224],[-3.4013,38.7668,185.6234],[-2.79,35.5335,179.7603],[-2.2217,32.5268,174.4741],[-1.7041,29.7892,169.7958],[-1.2448,27.3595,165.7494],[-.8502,25.2719,162.3496],[-.5258,23.556,159.6077],[-.2763,22.2361,157.5299],[-.1051,21.3309,156.1207],[-.0148,20.8531,155.3819],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261],[0,20.7747,155.261]];function Uu(i){let e=Pt(i/39.3)*393,t=Math.min(392,Math.floor(e));return Il[t].map((n,s)=>n+(Il[t+1][s]-n)*(e-t))}function Nu(){let i=new dn;i.name="Mac mini \u2022 M4";let e=["01 Aluminium enclosure","02 Logic board and I-O","03 Blower and heat sink","04 Power supply","05 Shield and antenna","06 Circular foot"],t=Object.fromEntries(Oi.map((p,A)=>[p,Ne(i,e[A])])),{led:n,button:s,flange:r}=Lu(t),{rotor:o}=Du(t);Pu(t);let a=Be("Indicator \xB7 white enamel","#ffffff",0,.1);a.emissive.set(16777215),a.emissiveIntensity=1.5;let c=Ze(n.parent,"LED on",a,0,0,-.012,.738,.022,32),l=new Map;i.updateMatrixWorld(!0),i.traverse(p=>{if(!p.isMesh||!/34 through cuts|110 mm aperture|Rubber contact land|radiused disc/.test(p.name))return;let A=p.geometry.attributes.position,m=new Q;for(let g=0;g<A.count;g++)m.fromBufferAttribute(A,g).applyMatrix4(p.matrixWorld),l.set(m.z,Math.max(l.get(m.z)||0,m.x,-m.y))});let h=s.position.z,u=[i,...Object.values(t),r,s,o,c],d=p=>{let A=typeof p=="number"?Qu(p):p;if(i.position.fromArray(Hu(A)),A.roll||A.pitch){let f=Ft*(A.roll+A.pitch),y=Math.sin(f),x=Math.cos(f);i.position.z=Math.max(...Array.from(l,([C,b])=>b*y-C*x))}i.rotation.set(A.pitch*Ft,A.roll*Ft,A.yaw*Ft,"ZYX");let m=i.quaternion.clone().invert(),g=Fu(A);for(let[f,y]of Object.values(t).entries())y.position.fromArray(g[f]).applyQuaternion(m);return r.position.set(-104*A.e[4],0,7.4*A.e[4]).applyQuaternion(m).sub(t.shell.position),s.position.z=h+.55*A.press,o.rotation.z=A.spin*Math.PI*2/27,c.scale.setScalar(1e-5+.99999*A.led),A};return d(0),{root:i,sections:t,rotor:o,button:s,flange:r,lamp:c,led:n,driven:u,update:d}}function o0(i){let e=new Map,t=1,n=25.6;function s(c,l,h){e.has(c)||e.set(c,{xyz:[],normals:[],ix:[]});let{xyz:u,normals:d,ix:p}=e.get(c),A=u.length/3;for(let[m,g,f]of l)u.push(m,t*g,n+t*f),d.push(h[0],t*h[1],t*h[2]);for(let m=2;m<l.length;m++)p.push(A,A+m-1,A+m)}function r(c,l,h,u,d,p,A,m=0){let g=d/2,f=p/2,y=(S,T,v)=>[[l-S,h-T,v],[l+S,h-T,v],[l+S,h+T,v],[l-S,h+T,v]],x=y(g,f,u),C=y(g,f,u+A-m),b=m?y(g-m,f-m,u+A):C,B=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]];for(let S=0;S<4;S++){let T=(S+1)%4,v=B[S];s(c,[x[S],x[T],C[T],C[S]],v),m&&s(c,[C[S],C[T],b[T],b[S]],[v[0]*Math.SQRT1_2,v[1]*Math.SQRT1_2,Math.SQRT1_2])}s(c,b,[0,0,1]),s(c,x.reverse(),[0,0,-1])}function o(c,l,h,u,d,p,A){let m=u-l,g=d-h,f=Math.hypot(m,g);if(f<1e-6)return;let y=-g*A/(2*f),x=m*A/(2*f);s(c,[[l-y,h-x,p],[u-y,d-x,p],[u+y,d+x,p],[l+y,h+x,p]],[0,0,1])}function a(c,l,h,u,d,p=10,A=0){let m=Array.from({length:p},(f,y)=>[l+d*Math.cos(y*Math.PI*2/p),h+d*Math.sin(y*Math.PI*2/p),u+A]);if(s(c,m,[0,0,1]),!A)return;let g=m.map(([f,y])=>[f,y,u]);for(let f=0;f<p;f++){let y=(f+1)%p,x=(f+.5)*2*Math.PI/p;s(c,[g[f],g[y],m[y],m[f]],[Math.cos(x),Math.sin(x),0])}s(c,g.reverse(),[0,0,-1])}return{slab:r,strip:o,round:a,flip(c){t=c,n=c<0?24:25.6},commit(){for(let[c,l]of e){let h=new wt;h.setAttribute("position",new st(l.xyz,3)),h.setAttribute("normal",new st(l.normals,3)),h.setIndex(l.ix);let u=new ht(h,c);u.name="PCB \xB7 "+c.name,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}}}}function a0(i){let n=new Uint8Array(270400);function s(l,h,u,d,p,A){let m=Math.floor((l-u/2-p)*4)+260,g=Math.floor((h-d/2-p)*4)+260,f=Math.ceil((l+u/2+p)*4)+260,y=Math.ceil((h+d/2+p)*4)+260;for(let x=g;x<y;x++)if(A)n.fill(1,x*520+m,x*520+f);else for(let C=m;C<f;C++)if(n[x*520+C])return!1;return!0}let r=(l,h,u,d)=>s(l,h,u,d,.16,!0);i.updateWorldMatrix(!0,!0);let o=i.matrixWorld.clone().invert();for(let l of i.children){if(l.name==="Ground plane edge"||l.name==="Parallel traces")continue;if(l.name==="Surface mount array"){l.traverse(p=>{if(!p.isMesh||p.material.name==="Stamped nickel")return;let A=p.geometry.attributes.position,m=p.material.name==="Via plating",g=m?52:24;for(let f=0;f<A.count;f+=g){let y=1/0,x=-1/0,C=1/0,b=-1/0;for(let B=f;B<Math.min(f+g,A.count);B++){let S=A.getX(B),T=A.getY(B);y=Math.min(y,S),x=Math.max(x,S),C=Math.min(C,T),b=Math.max(b,T)}r((y+x)/2,(C+b)/2,m?.6:1.4,m?.6:1.4)}});continue}let h=new In;if(l.traverse(p=>{if(!p.isMesh)return;let A=p.geometry;A.boundingBox||A.computeBoundingBox(),h.union(A.boundingBox.clone().applyMatrix4(o.clone().multiply(p.matrixWorld)))}),h.isEmpty())continue;let u=h.getCenter(new Q),d=h.getSize(new Q);r(u.x,u.y,d.x,d.y)}function a(l,h,u,d){let p=Math.abs(l)+u/2,A=Math.abs(h)+d/2;return p>56.8||A>56.8||Math.hypot(Math.max(0,p-43),Math.max(0,A-43))>13||!s(l,h,u,d,.1,!1)?!1:(r(l,h,u,d),!0)}function c(l,h,u,d,p=12){for(let A=0;A<=p;A++)for(let m=-A;m<=A;m++)for(let[g,f]of[[m,A],[m,-A],[A,m],[-A,m]])if(a(l+g,h+f,u,d))return[l+g,h+f]}return{fit:c,take:a}}function Gu(i){let e=i.sections.board;if(e.getObjectByName("Precision components"))return;let t=e.getObjectByName("SoC side"),n=e.getObjectByName("Component side"),s=e.getObjectByName("M4 package"),r={"Solder mask":["#102729",.19,.43],"Buried traces":["#385853",.36,.31],"M4 substrate":["#173634",.34,.32],"M4 registration":["#a48656",.6,.34],Encapsulant:["#1a1d22",.09,.48],"Via plating":["#ca9d55",.77,.29],"Stamped nickel":["#c7ccd1",.79,.29],"Exposed contacts":["#edbf69",.78,.25],"Ceramic dielectric":["#ae8e67",.11,.4],"Package lid":["#18212a",.59,.32],"Paper stock":["#d3d0c6",.04,.65],"Spring steel":["#69737c",.65,.33],"Label toner":["#16191f",.05,.54],Silkscreen:["#d6dbd7",.07,.61]};e.traverse(z=>{let D=z.material,K=D&&r[D.name];K&&(D.color.set(K[0]),D.metalness=K[1],D.roughness=K[2])});let o=Be("M4 \xB7 laser etch","#fafcfb",.06,.27);o.emissive.set("#dedede"),o.emissiveIntensity=.16;let a=s.getObjectByName("Die heat spreader");a.material=Be("M4 \xB7 black ceramic","#161a21",.47,.29);let c=s.getObjectByName("Package emblem");c.position.x=-4.065,c.scale.set(1.115,1.115,.84),c.traverse(z=>{z.isMesh&&(z.material=o)}),s.getObjectByName("Thermal interface perimeter").material=Be("M4 \xB7 diamond cut rim","#84939d",.84,.23),s.getObjectByName("Processor ID").removeFromParent();let l=Ne(s,"Processor ID",-1.07,-1.94,1.355);Mt(l,"M",o,[[0,0],[.78,0],[.78,2.43],[1.72,0],[2.34,0],[3.28,2.43],[3.28,0],[4.06,0],[4.06,3.88],[3.04,3.88],[2.03,1.14],[1.02,3.88],[0,3.88]],0,.034),Mt(l,"4",o,[[6.32,0],[7.1,0],[7.1,.76],[7.54,.76],[7.54,1.45],[7.1,1.45],[7.1,3.88],[6.08,3.88],[4.39,1.4],[4.39,.76],[6.32,.76]],0,.034,0,[[[5.25,1.45],[6.32,3.08],[6.32,1.45]]]);let h=Ne(e,"Precision components"),u=o0(h),{slab:d,strip:p,round:A}=u,m=Be("Solder fillets","#c4c8c7",.83,.24),g=Be("Hard gold lands","#efb95b",.77,.28),f=Be("Choke windings","#ca7544",.74,.28),y=Be("Copper under resist","#28514c",.27,.33),x=Be("Ceramic MLCC","#bd966d",.11,.42),C=Be("Ferrite chokes","#464951",.34,.42),b=Be("BGA mould","#16191e",.13,.46),B=Be("Routed microvias","#070d10",.12,.54),S=Be("Registration ink","#c1c8bf",.13,.56),T=Be("Polymer can","#949fa5",.7,.27),v=Be("Pad islands","#17201f",.06,.62),I=Be("Tantalum housing","#c59647",.13,.43),L=Be("Wirebond fanout","#3c615a",.36,.35),P={},N=z=>P[z]=(P[z]||0)+1;function q(z,D,K,R,k=1,j=.065){let te=(U,W,oe,he,F,Y)=>d(U,z+(K?0:W*k),D+(K?W*k:0),j+oe*k,(K?F:he)*k,(K?he:F)*k,Y*k);te(R,0,.055,1.06,.88,.56);for(let U of[-1,1])te(m,U*.7,0,.34,.9,.6),te(g,U*.82,-.01,.52,.95,.064);R===b&&te(S,0,.615,.14,.63,.028),N("passives")}u.flip(-1);for(let z of[-1,1])for(let D=-7;D<=7;D++){let K=26+D*2.06,R=26+z*9.31;q(K,R,!0,Math.abs(D)%4===1?b:x,.76,.604);for(let k of[-1,1])A(g,K+k*.41,R+z*1.5,.62,.16,8)}return c0(u,n,t,q,N,{alloy:m,gold:g,copper:f,trace:y,pale:x,grey:C,chip:b,black:B,ink:S,tin:T,substrate:v,amber:I,insulated:L}),u.commit(),h.userData=P,h}function c0(i,e,t,n,s,{alloy:r,gold:o,copper:a,trace:c,pale:l,grey:h,chip:u,black:d,ink:p,tin:A,substrate:m,amber:g,insulated:f}){let{strip:y,slab:x,round:C}=i;for(let[b,B]of[[t,-1],[e,1]]){i.flip(B);let{fit:S,take:T}=a0(b),v=(R,k,j=.25)=>{T(R,k,j*2,j*2)&&(C(o,R,k,.052,j,9),C(d,R,k,.067,j*.63,9),s("vias"))},I=B<0?[[-40,47,-29,36,-19,36,-12,29,7,29],[-42,46,-34,38,-34,22,-16,4,-16,-20],[-26,-52,-26,-34,-14,-22,-14,-6],[22,-51,22,-35,10,-23,10,1,21,12],[42,34,48,34,54,28,54,11,43,0],[1,-44,1,-28,-9,-18,-9,1],[13,38,13,43,5,51,-4,51],[24,5,24,-8,32,-16,32,-36]]:[[-37,-30,-37,-13,-25,-1,0,-1,19,18],[-26,-20,-26,1,-19,8,-19,20],[-8,-32,5,-32,15,-22,15,14,3,26],[20,-5,20,16,30,26,30,50],[-42,25,-50,33,-50,42,-42,50,-25,50,-11,36],[-18,18,-18,28,-8,38,12,38,24,26],[32,-18,43,-18,49,-12,49,7,37,19],[8,-40,8,-48,1,-55,-19,-55]];for(let R of I){let k=[];for(let j=0;j<R.length-2;j+=2){let te=R[j+2]-R[j],U=R[j+3]-R[j+1],W=Math.hypot(te,U);k.push([-U/W,te/W])}for(let j=0;j<8;j++){let te=(j-3.5)*.4,U;for(let W=0;W<=k.length;W++){let oe=k[W-1]||k[0],he=k[W]||k.at(-1),F=te/(1+oe[0]*he[0]+oe[1]*he[1]),Y=[R[W*2]+(oe[0]+he[0])*F,R[W*2+1]+(oe[1]+he[1])*F];U&&y(j%3?c:f,...U,...Y,.012+j*8e-4,.15),U=Y}}}let L=Fi(0,0,113.4,113.4,12.7,8);for(let R=0;R<L.length;R++){let k=L[R],j=L[(R+1)%L.length];y(c,...k,...j,.024,.31)}let P=(R,k,j,te)=>{for(let U of[-1,1])for(let W of[-1,1]){let oe=R+U*j*.5,he=k+W*te*.5;y(p,oe,he,oe-1.12*U,he,.054,.14),y(p,oe,he,oe,he-1.12*W,.054,.14)}},N=(R,k,j,te)=>{let U=S(R,k,j+1.95,te+1.95,13);if(U){[R,k]=U,s("controllers"),P(R,k,j+1.84,te+1.84),x(m,R,k,.06,j+.46,te+.46,.17),x(u,R,k,.23,j,te,.88,.16),C(A,R-j*.5+.71,k+te*.5-.7,1.115,.245,9);for(let W of[-1,1])for(let oe=0;oe<7;oe++)x(r,R+(oe-3)*j*.112,k+W*(te/2+.18),.068,j*.064,.53,.195),x(r,R+W*(j/2+.18),k+(oe-3)*te*.112,.068,.53,te*.064,.195);for(let W=0;W<3;W++)y(A,R-j*.31,k+.43-W*.47,R+j*[.2,.32,.08][W],k+.43-W*.47,1.122,.16);y(p,R-j*.31,k-te*.29,R-j*.13,k-te*.29,1.122,.27)}},q=(R,k,j)=>{let te=S(R,k,j*4.4+.8,5.7);if(te){[R,k]=te,P(R,k,j*4.4+.62,5.54);for(let U=0;U<j;U++){let W=R+4.4*(U-(j-1)/2);s("inductors"),x(r,W,k,.06,3.21,4.73,.23,.08),x(a,W,k,.29,3.28,4.3,1.12,.12),x(h,W,k,1.41,3.91,4.01,.69,.16),x(u,W,k,2.1,2.81,2.79,.05,.025);for(let oe=0;oe<3;oe++)y(A,W-.76,k+.49-oe*.48,W+.76-(oe===2?.56:0),k+.49-oe*.48,2.165,.15);for(let oe of[-1,1])for(let he=0;he<3;he++)x(a,W+oe*1.7,k,.48+.31*he,.21,3.55,.19,.04)}}},z=(R,k)=>{let j=S(R,k,4.8,4.8,7);if(j){[R,k]=j,s("canCapacitors"),x(u,R,k,.07,4.4,4.4,.37,.1),C(A,R,k,.44,2.04,24,2.25),C(r,R,k,2.69,1.91,24,.12),C(A,R,k,2.814,1.56,24),y(d,R-1.22,k-.86,R+1.22,k-.86,2.824,.43);for(let te of[-1,1])y(h,R-.8,k+.2+.27*te,R+.81,k+.2+.27*te,2.831,.16)}},D=(R,k)=>{let j=S(R,k,3.1,5.1,5);j&&([R,k]=j,s("tantalum"),x(r,R,k,.06,2.42,4.83,.23,.06),x(g,R,k,.29,2.67,4.04,1.11,.15),y(u,R-1.14,k+1.12,R+1.14,k+1.12,1.408,.48),y(u,R-.69,k-.35,R+.69,k-.35,1.408,.21))},K=B<0?[[-27,14,9,8],[-31,-22,7,7],[-18,-39,7,9],[-15,39,7,6],[12,-9,6,6],[23,-28,5,5],[2,10,6,7]]:[[-12,14,9,9],[33,32,12,11],[10,28,8,8],[-29,-9,9,8],[-1,-10,7,7],[-25,45,6,7],[32,6,9,7]];for(let R of K)N(...R);for(let R of B<0?[[-20,-5,3],[25,5,3],[-23,23,2],[-35,-36,2],[3,39,2]]:[[14,9,4],[25,45,3],[-28,4,3],[-8,29,2],[-40,45,2]])q(...R);for(let R of B<0?[[-48,6],[-48,11],[-10,-24],[-38,28],[22,-40],[27,-40]]:[[42,22],[42,27],[-16,38],[-11,38],[10,50],[16,50]])z(...R);for(let R of[[-5,34],[2,-46],[29,-13],[48,34],[-36,-39],[-35,8],[28,16],[-8,43]])D(...R);for(let R=0;R<53;R++){let k=(R*43+9)%103-51,j=(R*29+7)%99-49,te=!!(R%2),U=[6,4,7,3,5][R%5],W=R%3===0?.72:1.1,oe=U*W*1.33,he=W*2.32,F=S(k,j,te?oe:he,te?he:oe,5);if(!F)continue;let[Y,ae]=F;for(let le=0;le<U;le++){let de=(le-(U-1)*.5)*W*1.33;n(Y+(te?de:0),ae+(te?0:de),te,R%4===0?u:l,W)}}for(let R=0;R<44;R++){let k=-54+R*2.52;for(let j of[-1,1])v(k,55.6*j),v(j*55.6,k)}for(let R=0;R<23;R++){let k=31*R%97-48,j=43*R%95-47;for(let te=0;te<7;te++)v(k+te*1.24,j,.21)}}}var l0=`
varying vec3 n,p,l;
void main(){
 n=normalMatrix*normal;
 l=position;
 vec4 eye=modelViewMatrix*vec4(position,1.);
 p=eye.xyz;
 gl_Position=projectionMatrix*eye;
}`,h0=`
varying vec3 n,p,l;
uniform vec3 base;
uniform float metal,rough,alpha,hover,emission,finish,lightMode;
float hash(vec3 a){a=fract(a*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float sat(float a){return clamp(a,0.,1.);}
vec3 fresnel(float h, vec3 f0){return f0+(1.-f0)*pow(1.-sat(h),5.);}
vec3 light(vec3 N,vec3 V,vec3 L,vec3 c,vec3 F0,float m,float r,vec3 albedo){
 vec3 H=normalize(L+V);
 float nl=sat(dot(N,L)),nv=max(.0001,dot(N,V)),nh=sat(dot(N,H));
 float a=r*r,a2=a*a,t=nh*nh*(a2-1.)+1.;
 float D=a2/(3.14159265*t*t);
 float G=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 vec3 F=fresnel(dot(V,H),F0);
 return ((1.-F)*(1.-m)*albedo*.31831+D*G*F)*nl*c;
}
float boxLight(vec3 d,vec3 axis,vec3 up,float w,float h,float blur){
 vec3 U=normalize(cross(axis,up)),V=cross(U,axis);
 vec2 uv=abs(vec2(dot(d,U),dot(d,V)));
 vec2 f=1.-smoothstep(vec2(w,h)-blur,vec2(w,h)+blur,uv);
 return f.x*f.y*smoothstep(.0,.32,dot(d,axis));
}
void main(){
 vec3 N=normalize(n),V=vec3(0,0,1);
 vec3 R=reflect(-V,N);
 float nv=sat(dot(N,V)),r=rough;
 float grit=hash(floor(l*135.))-.5;
 vec3 color=base;
 vec3 F0=mix(vec3(.022),color,metal);
 // Light cards are specified in view coordinates so they continue to read when the object is turned.
 vec3 d=normalize(R+vec3(p.x,p.y,p.z+720.)*.00285);
 float b=.038+r*.73;
 float hi=boxLight(d,normalize(vec3(-.45,.89,-.18)),vec3(.2,1,0),.87,.34,b);
 float strip=boxLight(d,normalize(vec3(-1.,.15,.3)),vec3(.15,1.,.1),.18,.91,b*.72);
 float back=boxLight(d,normalize(vec3(.68,.25,-.69)),vec3(.1,1.,0.),.23,.9,b);
 float right=boxLight(d,normalize(vec3(.7,-.39,.52)),vec3(-.3,1.,.1),.3,.81,b);
 float bounce=boxLight(d,normalize(vec3(-.34,-.88,-.05)),vec3(.6,.4,.1),.85,.33,b);
 vec3 environment=mix(vec3(.073,.081,.099),vec3(.35,.40,.48),.5+.5*d.y)
    +hi*vec3(1.36,1.37,1.42)+strip*vec3(1.75,1.76,1.8)
    +back*vec3(1.45,1.52,1.68)+right*vec3(.48,.51,.6)+bounce*vec3(.53,.51,.48);
 if(finish>1.5&&finish<2.5)environment*=.19+.4*strip;
 if(finish>.5&&finish<1.5){
  // Wide reflection cards across the bead-blasted faces, cooler at the bevels.
  float ramp=p.x*.008+p.y*.003+dot(R,vec3(.36,.19,.07));
  float bands=sin(ramp*4.8+.55);
  environment*=.91+.24*bands;
 }
 
 float thin=1.-r*r*.65;
 float panel=smoothstep(-52.,63.,l.x-.60*l.y);
 float glint=pow(max(0.,cos(.049*(l.x-.5*l.y)+.6)),6.);
 float upward=smoothstep(.48,.8,N.y);
 if(finish==1.)environment*=mix(1.,.49+.33*panel+.12*glint,upward);
 if(finish==3.)environment*=.42;
 if(finish==4.)environment*=.4+.64*panel;
 vec3 brdf=F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.);
 vec3 outColor=brdf*thin*environment;
 vec3 diffuse=(1.-metal)*color;
 outColor+=diffuse*(.31+.19*N.y)*vec3(.94,.965,1.);
 outColor+=light(N,V,normalize(vec3(-.55,.82,.65)),vec3(2.18,2.15,2.1),F0,metal,max(r,.49),color);
 outColor+=light(N,V,normalize(vec3(.81,.16,.44)),vec3(.69,.77,.88),F0,metal,max(r,.48),color);
 outColor+=light(N,V,normalize(vec3(.05,.6,-.7)),vec3(1.69,1.8,2.),F0,metal,max(r,.34),color);
 if(lightMode>.5)outColor*=mix(vec3(.46,.5,.59),vec3(1.14,1.24,1.43),.5+.5*N.x);
 outColor+=hover*(.085+pow(1.-nv,3.)*.49)*vec3(.06,.54,1.);
 outColor+=vec3(emission);

 if(finish==2.)outColor=outColor*.33+vec3(.011+.057*glint+.012*panel);
 if(finish==1.)outColor*=mix(1.,.75+.22*panel,upward);
 if(finish==3.)outColor=outColor*vec3(.55,.72,.61)+vec3(.0,.011,.005);
 if(finish==4.)outColor*=.65+.23*glint;
 if(finish==5.)outColor*=vec3(.87,.68,.51)*(.78+.32*panel);
 if(finish==6.)outColor*=.58+.21*panel;
 // Soft highlight rolloff.
 vec3 high=max(vec3(0.),outColor-.57);
 outColor=min(vec3(.57),outColor)+high/(1.+high*2.28);
 vec3 s=mix(12.92*outColor,1.055*pow(max(outColor,vec3(.0)),vec3(1./2.4))-.055,step(vec3(.0031308),outColor));
 s+=grit*(finish==1.?.032:.012);
 if(finish==1.&&alpha<.4)s=mix(s,vec3(.19,.47,.8),(.31+.63*pow(1.-nv,2.))*(1.-smoothstep(.2,.4,alpha)));
 gl_FragColor=vec4(s,alpha);
}`,u0={"Bead-blasted aluminium":["#d3d4d7",.87,.37,1],"Polished graphite":["#36373b",.93,.135,2],"Power switch \xB7 satin alloy":["#898d92",.86,.32,1],"Cast aluminium":["#a2a4a7",.82,.45,1],"Solder mask":["#07332b",.095,.42,3],"M4 registration":["#c79855",.63,.33],"Buried traces":["#3a6051",.35,.32],"Via plating":["#d2a35e",.83,.31],Silkscreen:["#d9dacf",.11,.59],"Ceramic dielectric":["#b0977a",.32,.47],"Stamped nickel":["#a9adb0",.84,.32],"Connector bezel":["#222326",.7,.28],"M4 \xB7 black ceramic":["#0c1119",.23,.29,2],"M4 \xB7 laser etch":["#ffffff",.06,.46],"Socket well":["#060608",.15,.61],"Glass-filled polymer":["#101113",.12,.51],"Blower \xB7 glass-filled polymer":["#191b20",.18,.48,6],"Impeller \xB7 graphite":["#41444a",.55,.35],"Insulated supply":["#17191e",.22,.39],Encapsulant:["#17191c",.17,.49],"Moulded graphite":["#111317",.18,.47,6],"Cold-rolled shield":["#aaaeb3",.86,.4,4],"Heat spreader \xB7 drawn copper":["#e99a64",.86,.27,5],"Folded aluminium":["#bcbec3",.84,.34],"M4 substrate":["#1d2826",.16,.44],"Connector cavity":["#0b0c0e",.08,.7],"Status light":["#37373a",.12,.37]};function ku(i){let[e,t,n,s=0]=u0[i.name]||[i.color,i.metalness,i.roughness],r={base:new tt(e),metal:t,rough:n,finish:s,alpha:1,hover:0,lightMode:0,emission:i.name.startsWith("Indicator")?4:0},o=new kt({name:i.name,vertexShader:l0,fragmentShader:h0,uniforms:Object.fromEntries(Object.entries(r).map(([a,c])=>[a,{value:c}]))});return o.userData={metalness:t,roughness:n},o}function Ou(i){let e=new sn(1,1,{depthTexture:new vi(1,1),samples:4}),t=new kt({depthWrite:!1,depthTest:!1,uniforms:{map:{value:e.texture},depthMap:{value:e.depthTexture},stepSize:{value:new xe}},vertexShader:"varying vec2 pos; void main(){pos=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 pos;
 uniform sampler2D map,depthMap;
 uniform vec2 stepSize;
 float d(vec2 p){return texture2D(depthMap,p).r*1800.;}
 void main(){
  vec4 col=texture2D(map,pos);
  if(col.a<.002){gl_FragColor=vec4(0.);return;}
  float z=d(pos),oc=0.;
  float phi=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*3.14159;
  vec2 ray=vec2(cos(phi),sin(phi));
  for(int j=0;j<14;j++){
   float rad=.28+float(j*j)*.055;
   vec2 q=ray*stepSize*rad;
   float a=clamp(z-d(pos+q),-rad*2.,40.),b=clamp(z-d(pos-q),-rad*2.,40.);
   oc+=smoothstep(.065,rad*1.24+.18,a+b)*max(1.-abs(max(a,b))*.038,0.);
   ray=mat2(-.7374,.6755,-.6755,-.7374)*ray;
  }
  col.rgb*=1.-min(.45,oc*.064);
  gl_FragColor=col;
 }`}),n=new ht(new Si(2,2),t);return n.frustumCulled=!1,(s,r,o,a)=>{e.setSize(o,a),t.uniforms.stepSize.value.set(1/(r.right*2),1/(r.top*2)),i.setRenderTarget(e),i.clear(),i.render(s,r),i.setRenderTarget(null),i.render(n,r)}}var Sn=(...i)=>new Q(...i),Pa=(i,e,t)=>i+(e-i)*t,Rr=33,Yu=Rr*Ft,zu=Math.sin(Yu),Vu=Math.cos(Yu),qu=[[-1,0,25],[0,0,25],[-2,14,14],[-25,-34,11.75],[0,0,4.4],[0,0,1.25]];function Ku(i,e){performance.mark("start-renderer");let t=new ya({canvas:i,alpha:!0,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),n=new er,s=new As(-160,160,90,-90,.1,1800),r=Ou(t);performance.mark("start-model");let o=Nu();performance.mark("start-pcb"),Gu(o),performance.mark("assembled");let{root:a,sections:c,flange:l}=o;n.add(a);let h=e.getContext("2d"),u=document.querySelector("#shadow"),d=u.getContext("2d"),p=Oi.map(I=>c[I]),A={el:Rr,az:0,t:0,iso:-1,studio:!1,manualX:!1,pan:[0,0],zoom:1,mat:"#eff1f5",spin:0,highlight:-1,macro:!1,thumb:!1},m=new Map,g=[],f=c.fan.children.find(I=>I.name.startsWith("Heat transfer")),y={};for(let[I,L]of p.entries())L.traverse(P=>{if(!P.isMesh)return;let N=P,q=I;for(;N;)N===f&&(q=7),N===l&&(q=6),N=N.parent;let z=P.material.uuid+" "+q;if(!m.has(z)){let D=ku(P.material);m.set(z,D),g.push({i:I,tag:q,m:D})}P.material=m.get(z)});let x=p.map((I,L)=>new Q(...qu[L])),C=(I,L)=>{let P=Sn(...L).applyMatrix4(I.matrixWorld).project(s);return[(1+P.x)*.5*i.width,(1-P.y)*.5*i.height]};function b(){let I=Math.min(2.5,Math.max(1.55,devicePixelRatio),2110/Math.max(i.clientWidth,i.clientHeight,1)),L=Math.round(i.clientWidth*I),P=Math.round(i.clientHeight*I);L>0&&P>0&&(t.setSize(L,P,!1),e.width=u.width=L,e.height=u.height=P)}function B(){Object.assign(A,{el:Rr,az:0,pan:[0,0],zoom:1,macro:!1})}function S(I){A.mat=I,document.documentElement.style.setProperty("--back",I)}function T(I=A.t){A.t=I;let L=A.iso,P=L>=0,N=o.update(P?0:I);P&&L===2&&(o.rotor.rotation.z=A.spin),!P&&A.manualX&&(N.xray=1,N.air=1,o.rotor.rotation.z=A.spin);let q=i.width/i.height<1.22,z=q?[[43,103],[-37,23],[-50,-58],[64,-58],[7,-103],[19,-143]]:[[105,53],[-48,39],[-123,-38],[-58,-88],[37,-42],[53,-90]],D=N.e[5],K=qn(Pt((D-.28)/.72)),R=a.quaternion.clone().invert();for(let $=0;$<6;$++){let Z=p[$];if(Z.rotation.set(0,0,0),Z.visible=!P||L===$,!K)continue;let[fe,ce]=z[$],Ce=[6,0,-8,0,9,2][$],Oe=Sn(fe,ce*zu+Ce*Vu,25+ce*Vu-Ce*zu).sub(a.position).applyQuaternion(R);$===1&&(Z.rotation.x=(Math.PI+.17)*K),Oe.sub(x[$].clone().applyQuaternion(Z.quaternion)),Z.position.lerp(Oe,K)}K&&l.position.lerp(Sn(0,0,0),K),!P&&K>0&&(o.rotor.rotation.z+=A.spin),a.updateMatrixWorld(!0);let k=$=>1-qn(Pt(($-.53)/.4));for(let{i:$,tag:Z,m:fe}of g){let ce=Z===0||Z===6?1-.88*N.xray:Z===1?1-.72*N.xray:Z===7?1-.95*N.chip:Z===4?k(N.shield):Z===5?k(N.foot):1;Z===6&&!P&&(ce*=1-qn(Pt(N.e[0]*2))*(1-K));let Ce=ce<.999;fe.transparent!==Ce&&(fe.transparent=Ce,fe.depthWrite=!Ce,fe.needsUpdate=!0),fe.opacity=fe.uniforms.alpha.value=ce,fe.visible=ce>.002,fe.uniforms.hover.value=+(A.highlight===$&&!P),fe.uniforms.lightMode.value=+A.studio}let j=A.el*Ft,te=A.az*Ft,U=i.width/i.height,W=Sn(Math.sin(te)*Math.cos(j),-Math.cos(te)*Math.cos(j),Math.sin(j)),oe=Sn(Math.cos(te),Math.sin(te),0),he=Sn().crossVectors(W,oe),[F,Y,ae]=Uu(I),le=qn(Pt((158.8-ae)/59))*qn(Pt((N.pitch-120)/60)),de=F,X=Pa(Y,-74.5,le),Ae=Pa(ae,154,le),E=P?x[L].clone().applyMatrix4(p[L].matrixWorld):Sn(de,a.position.y,(X-a.position.y*.587785)/.809017);A.macro&&E.copy(Sn(26,-26,22.6).applyMatrix4(c.board.matrixWorld)),K&&E.lerp(Sn(q?1:-4,0,q?-1:21),K),E.addScaledVector(he,A.pan[1]).addScaledVector(oe,A.pan[0]),s.position.copy(E).addScaledVector(W,720),s.up.copy(he),s.lookAt(E);let se=U,J=P?Math.max([171,172,137,74,135,140][L],[194,186,150,85,144,144][L]/se):Math.max(Ae,Ae*1.34/se);if(!P&&!A.macro){let $=qn(Pt((Math.abs(A.el)-42)/48));J=Math.max(J,Pa(0,198,$*(1-K))),N.e[0]>.01&&K<.95&&(J*=1.05)}return A.macro&&(J=Math.max(59,76/se)),J=Pa(J,Math.max(q?390:276,(q?287:485)/se),K)/A.zoom,!P&&Math.abs(A.az)+Math.abs(A.el-Rr)>.1&&K>.98&&(J*=1+.3*Math.min(1,(Math.abs(A.az)+Math.abs(A.el-Rr))/60)),s.top=J/2,s.bottom=-s.top,s.right=J*se/2,s.left=-s.right,s.updateProjectionMatrix(),s.updateMatrixWorld(),r(n,s,i.width,i.height),A.open=K,v(N,P,K,i.height/J),N}function v(I,L,P,N){let{width:q,height:z}=i;if(h.clearRect(0,0,q,z),d.clearRect(0,0,q,z),A.thumb)return;let D=q/i.clientWidth;function K(U,W,oe,he,F){d.save(),d.translate(U,W),d.scale(oe,he);let Y=d.createRadialGradient(0,0,0,0,0,1);for(let[ae,le]of[[0,1],[.36,.69],[.73,.18],[1,0]])Y.addColorStop(ae,"rgba(25,34,50,"+le*F+")");d.fillStyle=Y,d.fillRect(-1,-1,2,2),d.restore()}if(P>.02&&p.forEach((U,W)=>{let[oe,he]=C(U,qu[W]),F=[98,91,78,39,66,76][W]*N;K(oe,he+[50,28,26,20,28,21][W]*N,F,F*.3,P*[.17,.16,.17,.22,.12,.29][W])}),!L&&P<1&&A.el>1){let[U,W]=C(a,[0,0,0]);K(U,W+13*N,105*N,46*N,.36*(1-P)),K(U,W+7*N,73*N,42*N,.6*(1-P)*(1-I.e[0])*(1-I.foot))}if(L&&(A.macro||K(q*.51,z*.84,Math.min(.41*q,.5*z),z*.095,.18),A.iso!==2||!A.wind))return;let R=(U,W,oe,he,F)=>{let[Y,ae]=C(U,W);h.save(),h.globalAlpha=he;let le=h.createRadialGradient(Y,ae,.5,Y,ae,oe);le.addColorStop(0,F),le.addColorStop(1,F+"00"),h.fillStyle=le,h.fillRect(Y-oe,ae-oe,oe*2,oe*2),h.restore()};if(!L&&I.led>0&&I.pitch<50&&Math.cos((A.az-I.yaw)*Ft)>.3&&R(c.shell,[40,-63.5,21],4*D,I.led*.86,"#fffef0"),I.key>0||I.base>0||I.chip>0){let[U,W]=I.key?C(l,[-49,49,2.5]):I.base?C(c.foot,[0,0,0]):C(c.board,[26,-26,22.6]),oe=(I.key?8:I.base?52:15)*N;h.save(),h.strokeStyle="#009eff",h.shadowColor="#328bff",h.shadowBlur=D*9,h.globalAlpha=I.key||I.base||I.chip,h.lineWidth=1.7*D,h.beginPath(),h.arc(U,W,oe,0,Math.PI*2),h.stroke(),h.restore()}if(A.wind&&A.iso===2&&(I.air=1),I.air<.01||P>.85&&!A.wind)return;let k=c.fan,j=A.flow||I.t,te=(U,W,oe)=>{let he=new Gn(U.map(Y=>Sn(...Y))).getPoints(48).map(Y=>C(k,Y.toArray())),F=W?"#f57836":"#138efa";h.save(),h.globalAlpha=I.air*(A.wind?1:1-qn(Pt(P/.85))),h.lineCap="round",h.strokeStyle=F,h.shadowColor=F,h.shadowBlur=5*D,h.lineWidth=D*1.1,h.beginPath(),he.forEach(([Y,ae])=>h.lineTo(Y,ae)),h.globalAlpha*=.42,h.stroke(),h.globalAlpha*=2.35,h.lineWidth=2.2*D;for(let Y=0;Y<3;Y++){let ae=Math.floor((oe+j*1.1+Y/3)%1*48);h.beginPath();for(let le=Math.max(0,ae-4);le<=ae;le++)h.lineTo(...he[le]);h.stroke()}h.restore()};for(let U=-2;U<=2;U++){let W=-14+U*7;te([[U*18,-78,-3],[U*16,-43,-1],[W,-2,1],[W,14,6],[W,25,11]],!1,.12*(U+2)),te([[W,26,11],[W,50,11],[W,71,14],[W+U*5,110,28+4*Math.cos(U)]],!0,.11*(U+2))}}return b(),{state:A,home:B,draw:T,resize:b,model:o,cam:s,r:t,paint:S,pixel:C,events:y}}var Ve=i=>document.querySelector(i),xt=Ve(".view"),$u=["\u67E5\u627E\u5F00\u5173","\u6309\u4E0B\u5F00\u5173","\u7FFB\u5230\u5E95\u9762","\u6253\u5F00\u5E95\u76D6","\u8FFD\u8E2A\u6C14\u6D41","\u9010\u5C42\u62C6\u89E3","\u88C5\u56DE\u539F\u4F4D"],d0=["\u65CB\u8F6C\u673A\u8EAB\uFF0C\u627E\u5230\u5E95\u90E8\u9760\u8FD1\u540E\u89D2\u7684\u5F00\u5173\u3002","\u8F7B\u6309\u4E00\u6B21\uFF0C\u653E\u56DE\u684C\u9762\u540E\u6307\u793A\u706F\u4EAE\u8D77\u3002","\u5706\u5F62\u5E95\u811A\u5468\u56F4\u7559\u51FA\u4E86\u4E00\u5708\u8FDB\u98CE\u53E3\u3002","\u79FB\u5F00\u5E95\u811A\u4E0E\u5C4F\u853D\u7F69\uFF0C\u9732\u51FA\u98CE\u6247\u548C M4\u3002","\u84DD\u8272\u4E3A\u8FDB\u98CE\uFF0C\u7EA2\u8272\u4E3A\u6D41\u7ECF\u6563\u70ED\u9CCD\u7247\u7684\u70ED\u98CE\u3002","\u70B9\u9009\u96F6\u4EF6\uFF0C\u5355\u72EC\u67E5\u770B\u5B83\u7684\u4E24\u9762\u3002","\u4ECE\u5E95\u811A\u9010\u5C42\u88C5\u56DE\uFF0C\u6700\u540E\u5408\u4E0A\u94DD\u58F3\u3002"],Fa=["\u94DD\u5408\u91D1\u5916\u58F3","\u903B\u8F91\u4E3B\u677F","\u6563\u70ED\u7EC4\u4EF6","\u5185\u7F6E\u7535\u6E90","\u5C4F\u853D\u7F69","\u5706\u5F62\u5E95\u811A"],f0=["\u8F6C\u5230\u80CC\u9762\uFF0C\u67E5\u770B\u6392\u98CE\u69FD\u4E0E\u63A5\u53E3\u3002","M4 \u5C01\u88C5\u548C\u4E24\u4FA7\u5185\u5B58\u4F4D\u4E8E\u4E3B\u677F\u5E95\u9762\u3002","27 \u7247\u5F2F\u53F6\u5C06\u7A7A\u6C14\u63A8\u5411 41 \u7247\u6563\u70ED\u9CCD\u7247\u3002","\u7535\u6E90\u96C6\u6210\u5728\u673A\u8EAB\u91CC\uFF0C\u5916\u90E8\u53EA\u9700\u63A5\u5165\u7535\u6E90\u7EBF\u3002","\u539A 0.6 \u6BEB\u7C73\u7684\u91D1\u5C5E\u677F\u4E0A\u6709 1,056 \u4E2A\u901A\u98CE\u5B54\u3002","\u5E95\u811A\u76F4\u5F84 103 \u6BEB\u7C73\uFF0C\u80CC\u9762\u6709\u516D\u4E2A\u5361\u6263\u3002"];Ve("nav").innerHTML=$u.map((i,e)=>'<button data-step="'+e+'"><b>'+(e+1)+"</b>"+i+"</button>").join("");Ve(".parts").innerHTML=Fa.map((i,e)=>'<button data-part="'+e+'"><i style="--x:'+e*20+'%"></i><span><small>0'+(e+1)+"</small>"+i+"</span></button>").join("");var ed=[...Ve("nav").children],El=[...Ve(".parts").children],Ua;try{Ua=Ku(Ve("#model"),Ve("#notes"))}catch(i){throw Ve("#loading span").textContent="WebGL 2 \u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5728\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002",i}var{home:Ml,state:Le,model:xl,cam:td,draw:p0,resize:A0}=Ua,wl=0,qi=!1,Vi=!1,_l=hi,vl=0,g0=0;var nd=()=>{Ve("#tour span").textContent=Vi?"\u6682\u505C\u6F14\u793A":"\u81EA\u52A8\u6F14\u793A",Ve("#tour").classList.toggle("on",Vi),Ve("#tour svg").style.display=Vi?"none":"",Ve("#play").textContent=qi?"\u2161":"\u25B6"};function jt(){Ps.stop(),qi=!1,Vi=!1,cancelAnimationFrame(wl),nd()}function Rs(i,e){i.classList.toggle("on",!!e),i.setAttribute("aria-pressed",String(!!e))}function bt(i=Le.t){let e=p0(i),t=Le.iso,n=t>=0,s=!n&&e.e[0]>.55;Ve("#loading").hidden=!0,Ve("#time").value=i,Ve("#time").style.setProperty("--v",i/hi*100+"%"),Ve("output").textContent=i.toFixed(1).padStart(4,"0")+" / 39.3 s",Ve("#scale").textContent=Math.round(100*Le.zoom)+"%";let r=n?Fa[t]:i<.9?"\u6574\u673A":e.i===5&&e.u>.76?"\u516D\u5C42\u62C6\u89E3":$u[e.i],o=n?f0[t]:i<.9?"127 \xD7 127 \xD7 50 mm \xB7 \u62D6\u62FD\u5373\u53EF\u4ECE\u5404\u4E2A\u89D2\u5EA6\u67E5\u770B\u3002":d0[e.i];return Ve("#subject").textContent=Le.macro?"M4 \u82AF\u7247":Le.wind?"\u6563\u70ED\u98CE\u9053":r,Ve("#detail").textContent=Le.macro?"\u82AF\u7247\u5C01\u88C5\u4E0E\u4E24\u4FA7\u7684\u7EDF\u4E00\u5185\u5B58\u3002":Le.wind?"\u51B7\u7A7A\u6C14\u4ECE\u5E95\u90E8\u5438\u5165\uFF0C\u7A7F\u8FC7\u9CCD\u7247\u540E\u5411\u540E\u6392\u51FA\u3002":o,Ve("#phase").textContent=n?"\u5355\u4EF6\u6A21\u5F0F":"0"+(e.i+1)+" / 07",ed.forEach((a,c)=>Rs(a,!n&&c===e.i)),El.forEach((a,c)=>Rs(a,t===c)),Rs(Ve("#style"),Le.studio),Ve("#style").title=Le.studio?"\u5207\u6362\u5230\u67D4\u548C\u68DA\u62CD":"\u5207\u6362\u5230\u51B7\u8C03\u706F\u5149",Rs(Ve("#xray"),Le.manualX||e.xray>.8),Ve("#xray").disabled=n,Rs(Ve("#explode"),s),Ve("#explode span").textContent=s?"\u5408\u62E2":"\u5C55\u5F00",Ps.sync(e),e}function Na(){Le.wind=!1,Le.macro=!1,Ps.highlight(-1),Le.iso=-1,Le.manualX=!1,Le.spin=0,Ml(),Ve("#tooltip").hidden=!0,cancelAnimationFrame(g0)}function Zt(i){return clearTimeout(Pr),Qa=!1,jt(),Na(),bt(i)}function Ga(i,e=!1){jt(),_l=i,qi=!0,Vi=e,vl=performance.now(),nd();function t(n){let s=Math.min(.15,Math.max(0,(n-vl)/1e3));vl=n;let r=Math.min(_l,Le.t+s);if(bt(r),r>=_l){if(!Vi){jt();return}Le.t=0}wl=requestAnimationFrame(t)}wl=requestAnimationFrame(t)}function Ha(i){Zt(Ts[i][1]),Ga(Ts[i][2])}function ka(i){let e=Le.iso===i,t=Le.t;jt(),Na(),e||(Le.iso=i,Le.el=[30,-58,47,38,54,-55][i],Le.zoom=[1,1,1,1,1,1][i]),bt(t)}function id(){if(qi)return jt();Le.iso>=0&&Na(),Le.t>=hi-.01&&Zt(0),Ga(hi)}var Qa=!1;Ve("#tour").onclick=()=>{if(Vi){jt(),Qa=!0,Ve("#tour span").textContent="\u7EE7\u7EED\u6F14\u793A";return}(!Qa||Le.iso>=0||Le.t>=hi-.01)&&Zt(0),Qa=!1,Ga(hi,!0)};Ve("#play").onclick=id;Ve("#reset").onclick=()=>Zt(0);Ve("#explode").onclick=()=>{let i=Le.iso<0&&Le.t>=30&&Le.t<=36.4;Zt(i?33.9:29.03),Ga(i?38.3:33.2)};Ve("#xray").onclick=()=>{if(jt(),Le.manualX){Le.manualX=!1,bt();return}Le.t>=25.9&&Le.t<=29.18?Zt(0):(Zt(0),Le.manualX=!0,bt())};Ve("#chip").onclick=()=>{if(Le.macro){Zt(33);return}Zt(33),Le.iso=1,Le.el=-68,Le.az=12,Le.macro=!0,bt()};Ve("#wind").onclick=()=>{if(Le.wind){Zt(33);return}Zt(33),Le.iso=2,Le.el=48,Le.zoom=.77,Le.wind=!0,bt()};Ve("#style").onclick=()=>{Le.studio=!Le.studio,bt()};Ve("#home").onclick=()=>{jt(),Ml(),Le.iso>=0&&(Le.el=[30,-58,47,38,54,-55][Le.iso]),bt()};Ve("#time").oninput=i=>{jt(),Na(),bt(+i.target.value)};El.forEach((i,e)=>i.onclick=()=>ka(e));ed.forEach((i,e)=>i.onclick=()=>Ha(e));function Ls(i){Le.zoom=Math.min(3.5,Math.max(.5,Le.zoom*i)),jt(),bt()}Ve("#minus").onclick=()=>Ls(1/1.16);Ve("#plus").onclick=()=>Ls(1.16);var yl=Ve("#fullscreen");document.fullscreenEnabled||(yl.hidden=!0);yl.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await Ve("#museum").requestFullscreen()}catch{yl.hidden=!0}};var Wu=new Ar,Xu=new xe,zi=Ve("#tooltip");function sd(i,e){let t=xt.getBoundingClientRect();Xu.set((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2),Wu.setFromCamera(Xu,td);let n=Wu.intersectObjects(Object.values(xl.sections),!0);for(let s of n){let r=s.object;if(!(!r.isMesh||!r.material.visible||r.material.opacity<.33)){for(;r&&r.parent!==xl.root;)r=r.parent;if(r&&r.visible)return Oi.findIndex(o=>xl.sections[o]===r)}}return-1}var ui=new Map,Lr=!1,Ju=0,Da=0,Pr=0;function ju(){let[i,e]=[...ui.values()];return Math.max(1,Math.hypot(i.x-e.x,i.y-e.y))}function m0(i){i.target.closest("button")||(i.preventDefault(),window.getSelection?.()?.removeAllRanges?.(),xt.focus({preventScroll:!0}),jt(),Ps.highlight(-1),zi.hidden=!0,ui.size||(Lr=!1),ui.set(i.pointerId,{x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY}),xt.setPointerCapture(i.pointerId),ui.size>1&&(Lr=!0,clearTimeout(Pr)))}function C0(i){let e=ui.get(i.pointerId);if(!e){if(Le.iso<0&&!qi&&i.pointerType==="mouse"&&performance.now()-Ju>90){if(i.target.closest("button"))return;Ju=performance.now();let r=sd(i.clientX,i.clientY);Ps.highlight(r),zi.hidden=r<0,r>=0&&(zi.textContent=Fa[r]+" \u2197",zi.style.left=Math.min(i.offsetX+13,xt.clientWidth-100)+"px",zi.style.top=Math.max(0,i.offsetY-37)+"px")}return}let t=ui.size===2?ju():0,n=i.clientX-e.x,s=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,Math.hypot(e.startX-e.x,e.startY-e.y)>4&&(Lr=!0),!!Lr)if(t)Ls(ju()/t);else if(i.shiftKey||i.buttons===2){let r=td.top*2/xt.clientHeight;Le.pan[0]-=r*n,Le.pan[1]+=r*s,bt()}else Le.az=(Le.az-n*190/xt.clientHeight)%360,Le.el=Math.min(89.9,Math.max(-89.9,Le.el+s*160/xt.clientHeight)),bt()}function I0(i){if(!ui.has(i.pointerId)||(ui.delete(i.pointerId),Lr||i.type!=="pointerup"||i.button!==0))return;if(clearTimeout(Pr),Da>0&&performance.now()-Da<310){Ve("#home").click(),Da=0;return}Da=performance.now();let e=Le.iso<0?sd(i.clientX,i.clientY):Le.iso;e>=0&&(Pr=setTimeout(()=>ka(e),315))}xt.onpointerdown=m0;xt.onpointermove=C0;xt.onpointerup=xt.onpointercancel=xt.onlostpointercapture=I0;xt.onwheel=i=>{i.preventDefault(),zi.hidden=!0,Ls(Math.exp(-.001*i.deltaY))};xt.oncontextmenu=i=>i.preventDefault();xt.onpointerleave=()=>{zi.hidden=!0,Ps.highlight(-1)};xt.ondblclick=i=>{i.preventDefault(),clearTimeout(Pr),Ve("#home").click()};document.onkeydown=i=>{if(i.ctrlKey||i.altKey||i.metaKey||i.target.matches("input"))return;let e=i.key.toLowerCase();i.code==="Space"&&(i.preventDefault(),id()),e==="enter"&&!i.target.closest("button,a")&&(i.preventDefault(),Ha(Le.t<.9?0:(Ts.findLastIndex(t=>t[1]<=Le.t)+1)%7)),(e==="r"||e==="escape")&&Ve("#reset").click(),e==="t"&&Ve("#tour").click(),e==="x"&&!Ve("#xray").disabled&&Ve("#xray").click(),e==="e"&&Ve("#explode").click(),+e>0&&+e<8&&Ha(+e-1),(e==="+"||e==="=")&&Ls(1.16),e==="-"&&Ls(1/1.16)};var Ps=Mu({api:Ua,view:xt,parts:Fa,partsBar:El,part:ka,show:bt,seek:Zt,pause:jt,pressed:Rs,playing:()=>qi}),Zu=xt.clientWidth+","+xt.clientHeight;new ResizeObserver(()=>{let i=xt.clientWidth+","+xt.clientHeight;i!==Zu&&(Zu=i,A0(),bt())}).observe(xt);bt(33);performance.mark("interactive");window.mini={version:"r3-20261226",state:Le,api:Ua,show:bt,seek:Zt,home:Ml,playing:()=>qi,part:ka,chapter:Ha,pause:jt};})();
