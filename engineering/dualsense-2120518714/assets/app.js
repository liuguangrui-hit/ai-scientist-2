(()=>{var Bh=0,hc=1,Oh=2;var uc=1,ma=2,Gn=3,ri=0,Jt=1,Tt=2,ui=0,Yi=1,Ii=2,dc=3,fc=4,kh=5,Ai=100,zh=101,Vh=102,Gh=103,Hh=104,Wh=200,Xh=201,qh=202,Yh=203,Bo=204,Oo=205,$h=206,Zh=207,Jh=208,Kh=209,jh=210,Qh=211,eu=212,tu=213,nu=214,_a=0,ga=1,xa=2,$i=3,ya=4,va=5,Ma=6,ba=7,pc=0,iu=1,su=2,di=0,ru=1,ou=2,au=3,lu=4,cu=5,hu=6,Sa=7;var mc=300,ns=301,is=302,zs=303,Ta=304,Hr=306,ko=1e3,wi=1001,zo=1002,en=1003,uu=1004;var Wr=1005;var Rn=1006,wa=1007;var Li=1008;var Dn=1009,_c=1010,gc=1011,Vs=1012,Aa=1013,Di=1014,Hn=1015,Ni=1016,Ea=1017,Ca=1018,Gs=1020,xc=35902,yc=35899,vc=1021,Mc=1022,rn=1023,Rs=1026,Hs=1027,bc=1028,Ra=1029,Sc=1030,Pa=1031;var Ia=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,La=35840,Da=35841,Na=35842,Fa=35843,Ua=36196,Ba=37492,Oa=37496,ka=37808,za=37809,Va=37810,Ga=37811,Ha=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,$a=37817,Za=37818,Ja=37819,Ka=37820,ja=37821,Qa=36492,el=36494,tl=36495,nl=36283,il=36284,sl=36285,rl=36286;var dr=2300,Vo=2301,Fo=2302,jl=2400,Ql=2401,ec=2402;var du=3200,fu=3201;var Tc=0,pu=1,fi="",fn="srgb",Zi="srgb-linear",fr="linear",ft="srgb";var qi=7680;var tc=519,mu=512,_u=513,gu=514,wc=515,xu=516,yu=517,vu=518,Mu=519,nc=35044;var Ac="300 es",Cn=2e3,pr=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uo=Math.PI/180,Go=180/Math.PI;function Ws(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Yd(s,e){return(s%e+e)%e}function bl(s,e,t){return(1-t)*s+t*e}function nr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a,p=l*d+c*f+h*_+u*g,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let N=Math.sqrt(M),C=Math.atan2(N,p*v);m=Math.sin(m*C)/N,a=Math.sin(a*C)/N}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+_*y,u=u*m+g*y,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-a*f,e[t+2]=c*_+h*f+a*d-l*u,e[t+3]=h*_-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new P,oh=new ai,Ke=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],v=i[1],M=i[4],y=i[7],N=i[2],C=i[5],E=i[8];return r[0]=o*g+a*v+l*N,r[3]=o*m+a*M+l*C,r[6]=o*p+a*y+l*E,r[1]=c*g+h*v+u*N,r[4]=c*m+h*M+u*C,r[7]=c*p+h*y+u*E,r[2]=d*g+f*v+_*N,r[5]=d*m+f*M+_*C,r[8]=d*p+f*y+_*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=t*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Ke;function Ec(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bu(){let s=mr("canvas");return s.style.display="block",s}var ah={};function Ps(s){s in ah||(ah[s]=!0,console.warn(s))}function Su(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let s={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zi]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),s}var ot=$d();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=mr("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wl(i[o].image)):r.push(wl(i[o]))}else r=wl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,Al=new P,tn=class s extends oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wi,i=wi,r=Rn,o=Li,a=rn,l=Dn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ws(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=mc;tn.DEFAULT_ANISOTROPY=1;var dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,N=(p+1)/2,C=(h+d)/4,E=(u+g)/4,U=(_+m)/4;return M>y&&M>N?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=C/n,r=E/n):y>N?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=C/i,r=U/i):N<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(N),n=E/r,i=U/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new tn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),lo.subVectors(this.max,ir),gs.subVectors(e.a,ir),xs.subVectors(e.b,ir),ys.subVectors(e.c,ir),yi.subVectors(xs,gs),vi.subVectors(ys,xs),Gi.subVectors(gs,ys);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Gi.z,Gi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Gi.z,0,-Gi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Gi.y,Gi.x,0];return!El(t,gs,xs,ys,lo)||(t=[1,0,0,0,1,0,0,0,1],!El(t,gs,xs,ys,lo))?!1:(co.crossVectors(yi,vi),t=[co.x,co.y,co.z],El(t,gs,xs,ys,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new P,new P,new P,new P,new P,new P,new P,new P],wn=new P,ao=new Ei,gs=new P,xs=new P,ys=new P,yi=new P,vi=new P,Gi=new P,ir=new P,lo=new P,co=new P,Hi=new P;function El(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hi.fromArray(s,r);let a=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kd=new Ei,sr=new P,Cl=new P,Ji=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Cl)),this.expandByPoint(sr.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jn=new P,Rl=new P,ho=new P,Mi=new P,Pl=new P,uo=new P,Il=new P,Ls=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=Mi.dot(this.direction),l=-Mi.dot(ho),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Rl).addScaledVector(ho,d),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),i=jn.dot(jn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,i,r){Pl.subVectors(t,e),uo.subVectors(n,e),Il.crossVectors(Pl,uo);let o=this.direction.dot(Il),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let l=a*this.direction.dot(uo.crossVectors(Mi,uo));if(l<0)return null;let c=a*this.direction.dot(Pl.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(Il);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,_,g,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,_=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,_=a*h,g=a*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=_*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,Qd)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),bi.crossVectors(n,un),bi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),bi.crossVectors(n,un)),bi.normalize(),fo.crossVectors(un,bi),i[0]=bi.x,i[4]=fo.x,i[8]=un.x,i[1]=bi.y,i[5]=fo.y,i[9]=un.y,i[2]=bi.z,i[6]=fo.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],v=n[3],M=n[7],y=n[11],N=n[15],C=i[0],E=i[4],U=i[8],S=i[12],T=i[1],D=i[5],k=i[9],V=i[13],$=i[2],K=i[6],z=i[10],Z=i[14],O=i[3],ce=i[7],de=i[11],fe=i[15];return r[0]=o*C+a*T+l*$+c*O,r[4]=o*E+a*D+l*K+c*ce,r[8]=o*U+a*k+l*z+c*de,r[12]=o*S+a*V+l*Z+c*fe,r[1]=h*C+u*T+d*$+f*O,r[5]=h*E+u*D+d*K+f*ce,r[9]=h*U+u*k+d*z+f*de,r[13]=h*S+u*V+d*Z+f*fe,r[2]=_*C+g*T+m*$+p*O,r[6]=_*E+g*D+m*K+p*ce,r[10]=_*U+g*k+m*z+p*de,r[14]=_*S+g*V+m*Z+p*fe,r[3]=v*C+M*T+y*$+N*O,r[7]=v*E+M*D+y*K+N*ce,r[11]=v*U+M*k+y*z+N*de,r[15]=v*S+M*V+y*Z+N*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],v=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,M=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,y=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,N=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,C=t*v+n*M+i*y+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return e[0]=v*E,e[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*E,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*E,e[4]=M*E,e[5]=(h*m*r-_*d*r+_*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(_*l*r-o*m*r-_*i*c+t*m*c+o*i*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*E,e[8]=y*E,e[9]=(_*u*r-h*g*r-_*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*E,e[12]=N*E,e[13]=(h*g*i-_*u*i+_*n*d-t*g*d-h*n*m+t*u*m)*E,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*E,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,v=l*c,M=l*h,y=l*u,N=n.x,C=n.y,E=n.z;return i[0]=(1-(g+p))*N,i[1]=(f+y)*N,i[2]=(_-M)*N,i[3]=0,i[4]=(f-y)*C,i[5]=(1-(d+p))*C,i[6]=(m+v)*C,i[7]=0,i[8]=(_+M)*E,i[9]=(m-v)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vs.set(i[0],i[1],i[2]).length(),o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Cn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Cn)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pr)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Cn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Cn)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===pr)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new P,An=new ut,jd=new P(0,0,0),Qd=new P(1,1,1),bi=new P,fo=new P,un=new P,hh=new ut,uh=new ai,Pn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,dh=new P,Ms=new ai,Qn=new ut,po=new P,rr=new P,tf=new P,nf=new ai,fh=new P(1,0,0),ph=new P(0,1,0),mh=new P(0,0,1),_h={type:"added"},sf={type:"removed"},bs={type:"childadded",child:null},Ll={type:"childremoved",child:null},Ut=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Pn,n=new ai,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ke}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(rr,po,this.up):Qn.lookAt(po,rr,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),bs.child=e,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ut.DEFAULT_UP=new P(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new P,ei=new P,Dl=new P,ti=new P,Ss=new P,Ts=new P,gh=new P,Nl=new P,Fl=new P,Ul=new P,Bl=new dt,Ol=new dt,kl=new dt,ni=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),ei.subVectors(n,t),Dl.subVectors(e,t);let o=En.dot(En),a=En.dot(ei),l=En.dot(Dl),c=ei.dot(ei),h=ei.dot(Dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Bl.setScalar(0),Ol.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),ei.subVectors(e,t),En.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),En.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ss.subVectors(i,n),Ts.subVectors(r,n),Nl.subVectors(e,n);let l=Ss.dot(Nl),c=Ts.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Fl.subVectors(e,i);let h=Ss.dot(Fl),u=Ts.dot(Fl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ss,o);Ul.subVectors(e,r);let f=Ss.dot(Ul),_=Ts.dot(Ul);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ts,a);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return gh.subVectors(r,i),a=(u-h)/(u-h+(f-_)),t.copy(i).addScaledVector(gh,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Ss,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},mo={h:0,s:0,l:0};function zl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Yd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return ot.workingToColorSpace(Vt.copy(this),e),Math.round(st(Vt.r*255,0,255))*65536+Math.round(st(Vt.g*255,0,255))*256+Math.round(st(Vt.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,i=Vt.g,r=Vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=fn){ot.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,i=Vt.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(mo);let n=bl(Si.h,mo.h,t),i=bl(Si.s,mo.s,t),r=bl(Si.l,mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new et;et.NAMES=Tu;var rf=0,li=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Yi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=Oo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=of();function of(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function af(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),ii.floatView[0]=s;let e=ii.uint32View[0],t=e>>23&511;return ii.baseTable[t]+((e&8388607)>>ii.shiftTable[t])}function lf(s){let e=s>>10;return ii.uint32View[0]=ii.mantissaTable[ii.offsetTable[e]+(s&1023)]+ii.exponentTable[e],ii.floatView[0]}var gr=class{static toHalfFloat(e){return af(e)}static fromHalfFloat(e){return lf(e)}},Pt=new P,_o=new Se,cf=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var xr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},hf=0,yn=new ut,Vl=new Ut,ws=new P,dn=new Ei,or=new Ei,Ft=new P,at=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ec(e)?yr:xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(dn.min,or.min),dn.expandByPoint(Ft),Ft.addVectors(dn.max,or.max),dn.expandByPoint(Ft)):(dn.expandByPoint(or.min),dn.expandByPoint(or.max))}dn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ft.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(e,c),Ft.add(ws)),i=Math.max(i,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new P,l[U]=new P;let c=new P,h=new P,u=new P,d=new Se,f=new Se,_=new Se,g=new P,m=new P;function p(U,S,T){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,S),_.fromBufferAttribute(r,T),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(D),a[U].add(g),a[S].add(g),a[T].add(g),l[U].add(m),l[S].add(m),l[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let U=0,S=v.length;U<S;++U){let T=v[U],D=T.start,k=T.count;for(let V=D,$=D+k;V<$;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new P,y=new P,N=new P,C=new P;function E(U){N.fromBufferAttribute(i,U),C.copy(N);let S=a[U];M.copy(S),M.sub(N.multiplyScalar(N.dot(S))).normalize(),y.crossVectors(C,S);let D=y.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,D)}for(let U=0,S=v.length;U<S;++U){let T=v[U],D=T.start,k=T.count;for(let V=D,$=D+k;V<$;V+=3)E(e.getX(V+0)),E(e.getX(V+1)),E(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new ut,Wi=new Ls,go=new Ji,yh=new P,xo=new P,yo=new P,vo=new P,Gl=new P,Mo=new P,vh=new P,bo=new P,pt=class extends Ut{constructor(e=new at,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Gl.fromBufferAttribute(u,e),o?Mo.addScaledVector(Gl,h):Mo.addScaledVector(Gl.sub(t),h))}t.add(Mo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(go.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(go,yh)===null||Wi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,N=M;y<N;y+=3){let C=a.getX(y),E=a.getX(y+1),U=a.getX(y+2);i=So(this,p,e,n,c,h,u,C,E,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=So(this,o,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,N=M;y<N;y+=3){let C=y,E=y+1,U=y+2;i=So(this,p,e,n,c,h,u,C,E,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let v=m,M=m+1,y=m+2;i=So(this,o,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function uf(s,e,t,n,i,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ri,a),l===null)return null;bo.copy(a),bo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:s}}function So(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,xo),s.getVertexPosition(l,yo),s.getVertexPosition(c,vo);let h=uf(s,e,t,n,xo,yo,vo,vh);if(h){let u=new P;ni.getBarycoord(vh,xo,yo,vo,u),i&&(h.uv=ni.getInterpolatedAttribute(i,a,l,c,u,new Se)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,l,c,u,new Se)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};ni.getNormal(xo,yo,vo,d.normal),h.face=d,h.barycoord=u}return h}var Ct=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function _(g,m,p,v,M,y,N,C,E,U,S){let T=y/E,D=N/U,k=y/2,V=N/2,$=C/2,K=E+1,z=U+1,Z=0,O=0,ce=new P;for(let de=0;de<z;de++){let fe=de*D-V;for(let Me=0;Me<K;Me++){let we=Me*T-k;ce[g]=we*v,ce[m]=fe*M,ce[p]=$,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[m]=0,ce[p]=C>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Me/E),u.push(1-de/U),Z+=1}}for(let de=0;de<U;de++)for(let fe=0;fe<E;fe++){let Me=d+fe+K*de,we=d+fe+K*(de+1),Ne=d+(fe+1)+K*(de+1),x=d+(fe+1)+K*de;l.push(Me,we,x),l.push(we,Ne,x),O+=6}a.addGroup(f,O,S),f+=O,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(s){let e={};for(let t=0;t<s.length;t++){let n=ss(s[t]);for(let i in n)e[i]=n[i]}return e}function df(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var wu={clone:ss,merge:Ht},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new P,Mh=new Se,bh=new Se,Bt=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,bh),t.subVectors(bh,Mh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Es=1,qo=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(As,Es,e,t);i.layers=this.layers,this.add(i);let r=new Bt(As,Es,e,t);r.layers=this.layers,this.add(r);let o=new Bt(As,Es,e,t);o.layers=this.layers,this.add(o);let a=new Bt(As,Es,e,t);a.layers=this.layers,this.add(a);let l=new Bt(As,Es,e,t);l.layers=this.layers,this.add(l);let c=new Bt(As,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mr=class extends tn{constructor(e=[],t=ns,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ui});r.uniforms.tEquirect.value=t;let o=new pt(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Rn),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},rt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},mf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var br=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sr=class extends tn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hl=new P,_f=new P,gf=new Ke,pn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hl.subVectors(n,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gf.getNormalMatrix(e),i=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Ji,xf=new Se(.5,.5),To=new P,Fs=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],v=r[12],M=r[13],y=r[14],N=r[15];if(i[0].setComponents(c-o,f-h,p-_,N-v).normalize(),i[1].setComponents(c+o,f+h,p+_,N+v).normalize(),i[2].setComponents(c+a,f+u,p+g,N+M).normalize(),i[3].setComponents(c-a,f-u,p-g,N-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,p-m,N-y).normalize();else if(i[4].setComponents(c-l,f-d,p-m,N-y).normalize(),t===Cn)i[5].setComponents(c+l,f+d,p+m,N+y).normalize();else if(t===pr)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=xf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(To.x=i.normal.x>0?e.max.x:e.min.x,To.y=i.normal.y>0?e.max.y:e.min.y,To.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sn=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new P,Zo=new P,Sh=new ut,ar=new Ls,wo=new Ji,Wl=new P,Th=new P,ci=class extends Ut{constructor(e=new at,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$o.fromBufferAttribute(t,i-1),Zo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Zo);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Sh.copy(i).invert(),ar.copy(e.ray).applyMatrix4(Sh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=h.getX(g),v=h.getX(g+1),M=Ao(this,e,ar,l,p,v,g);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(_-1),m=h.getX(f),p=Ao(this,e,ar,l,g,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=Ao(this,e,ar,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Ao(this,e,ar,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ao(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if($o.fromBufferAttribute(a,i),Zo.fromBufferAttribute(a,r),t.distanceSqToSegment($o,Zo,Wl,Th)>n)return;Wl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:Th.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var wh=new P,Ah=new P,Ci=class extends ci{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wh.fromBufferAttribute(t,i),Ah.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wh.distanceTo(Ah);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tr=class extends tn{constructor(e,t,n=Di,i,r,o,a=en,l=en,c,h=Rs,u=1){if(h!==Rs&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wr=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class s extends at{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,_=n*2+r,g=i+1,m=new P,p=new P;for(let v=0;v<=_;v++){let M=0,y=0,N=0,C=0;if(v<=n){let S=v/n,T=S*Math.PI/2;y=-h-e*Math.cos(T),N=e*Math.sin(T),C=-e*Math.cos(T),M=S*u}else if(v<=n+r){let S=(v-n)/r;y=-h+S*t,N=e,C=0,M=u+S*d}else{let S=(v-n-r)/n,T=S*Math.PI/2;y=h+e*Math.sin(T),N=e*Math.cos(T),C=e*Math.sin(T),M=u+d+S*u}let E=Math.max(0,Math.min(1,M/f)),U=0;v===0?U=.5/i:v===_&&(U=-.5/i);for(let S=0;S<=i;S++){let T=S/i,D=T*Math.PI*2,k=Math.sin(D),V=Math.cos(D);p.x=-N*V,p.y=y,p.z=N*k,a.push(p.x,p.y,p.z),m.set(-N*V,C,N*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+U,E)}if(v>0){let S=(v-1)*g;for(let T=0;T<i;T++){let D=S+T,k=S+T+1,V=v*g+T,$=v*g+T+1;o.push(D,k,V),o.push(k,$,V)}}}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Gt=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function v(){let y=new P,N=new P,C=0,E=(t-e)/n;for(let U=0;U<=r;U++){let S=[],T=U/r,D=T*(t-e)+e;for(let k=0;k<=i;k++){let V=k/i,$=V*l+a,K=Math.sin($),z=Math.cos($);N.x=D*K,N.y=-T*n+m,N.z=D*z,u.push(N.x,N.y,N.z),y.set(K,E,z).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-T),S.push(_++)}g.push(S)}for(let U=0;U<i;U++)for(let S=0;S<r;S++){let T=g[S][U],D=g[S+1][U],k=g[S+1][U+1],V=g[S][U+1];(e>0||S!==0)&&(h.push(T,D,V),C+=3),(t>0||S!==r-1)&&(h.push(D,k,V),C+=3)}c.addGroup(p,C,0),p+=C}function M(y){let N=_,C=new Se,E=new P,U=0,S=y===!0?e:t,T=y===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),_++;let D=_;for(let k=0;k<=i;k++){let $=k/i*l+a,K=Math.cos($),z=Math.sin($);E.x=S*z,E.y=m*T,E.z=S*K,u.push(E.x,E.y,E.z),d.push(0,T,0),C.x=K*.5+.5,C.y=z*.5*T+.5,f.push(C.x,C.y),_++}for(let k=0;k<i;k++){let V=N+k,$=D+k;y===!0?h.push($,$+1,V):h.push($+1,$,V),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class s extends Gt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Eo=new P,Co=new P,Xl=new P,Ro=new ni,Us=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Uo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:g,b:m,c:p}=Ro;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Ro.getNormal(Xl),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,y=u[v],N=u[M],C=Ro[h[v]],E=Ro[h[M]],U=`${y}_${N}`,S=`${N}_${y}`;S in d&&d[S]?(Xl.dot(d[S].normal)<=r&&(f.push(C.x,C.y,C.z),f.push(E.x,E.y,E.z)),d[S]=null):U in d||(d[U]={index0:c[v],index1:c[M],normal:Xl.clone()})}}for(let _ in d)if(d[_]){let{index0:g,index1:m}=d[_];Eo.fromBufferAttribute(a,g),Co.fromBufferAttribute(a,m),f.push(Eo.x,Eo.y,Eo.z),f.push(Co.x,Co.y,Co.z)}this.setAttribute("position",new Je(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Se:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new ut;for(let f=0;f<=e;f++){let _=f/e;i[f]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bs=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ko=class extends Bs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Po=new P,ql=new Rc,Yl=new Rc,$l=new Rc,$t=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Po.subVectors(i[0],i[1]).add(i[0]),c=Po);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Po.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),ql.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),Yl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),$l.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$l.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function yf(s,e){let t=1-s;return t*t*e}function vf(s,e){return 2*(1-s)*s*e}function Mf(s,e){return s*s*e}function hr(s,e,t,n){return yf(s,e)+vf(s,t)+Mf(s,n)}function bf(s,e){let t=1-s;return t*t*t*e}function Sf(s,e){let t=1-s;return 3*t*t*s*e}function Tf(s,e){return 3*(1-s)*s*s*e}function wf(s,e){return s*s*s*e}function ur(s,e,t,n,i){return bf(s,e)+Sf(s,t)+Tf(s,n)+wf(s,i)}var Ar=class extends mn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,i.x,r.x,o.x,a.x),ur(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends mn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,i.x,r.x,o.x,a.x),ur(e,i.y,r.y,o.y,a.y),ur(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends mn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends mn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends mn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,i.x,r.x,o.x),hr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends mn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,i.x,r.x,o.x),hr(e,i.y,r.y,o.y),hr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Eh(a,l.x,c.x,h.x,u.x),Eh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:$t,CubicBezierCurve:Ar,CubicBezierCurve3:jo,EllipseCurve:Bs,LineCurve:Er,LineCurve3:Qo,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:Rr,SplineCurve:Pr}),ta=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ea[i.type]().fromJSON(i))}return this}},Ln=class extends ta{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Cr(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ar(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Bs(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rt=class extends Ln{constructor(e){super(e),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ln().fromJSON(i))}return this}};function Af(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Au(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=If(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let f=s[d],_=s[d+1];f<a&&(a=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ir(r,o,t,a,l,c,0),o}function Au(s,e,t,n,i){let r;if(i===Gf(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ch(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ch(o/n|0,s[o],s[o+1],r);return r&&Os(r,r.next)&&(Dr(r),r=r.next),r}function ji(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||St(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Uf(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Cf(s,n,i,r):Ef(s)){e.push(l.i,s.i,c.i),Dr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Rf(ji(s),e),Ir(s,e,t,n,i,r,2)):o===2&&Pf(s,e,t,n,i,r):Ir(ji(s),e,t,n,i,r,1);break}}}function Ef(s){let e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&cr(i,a,r,l,o,c,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Cf(s,e,t,n){let i=s.prev,r=s,o=s.next;if(St(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),_=Math.min(h,u,d),g=Math.max(a,l,c),m=Math.max(h,u,d),p=ic(f,_,e,t,n),v=ic(g,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=p&&y&&y.z<=v;){if(M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==i&&M!==o&&cr(a,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&cr(a,h,l,u,c,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==i&&M!==o&&cr(a,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&cr(a,h,l,u,c,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Os(n,i)&&Cu(n,t,t.next,i)&&Lr(n,i)&&Lr(i,n)&&(e.push(n.i,t.i,i.i),Dr(t),Dr(t.next),t=s=i),t=t.next}while(t!==s);return ji(t)}function Pf(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kf(o,a)){let l=Ru(o,a);o=ji(o,o.next),l=ji(l,l.next),Ir(o,e,t,n,i,r,0),Ir(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function If(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Au(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Of(c))}i.sort(Lf);for(let r=0;r<i.length;r++)t=Df(i[r],t);return t}function Lf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Df(s,e){let t=Nf(s,e);if(!t)return e;let n=Ru(t,s);return ji(n,n.next),ji(t,t.next)}function Nf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Os(s,t))return t;do{if(Os(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Eu(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Lr(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ff(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ff(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function Uf(s,e,t,n){let i=s;do i.z===0&&(i.z=ic(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Bf(i)}function Bf(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ic(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Of(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Eu(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function cr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Eu(s,e,t,n,i,r,o,a)}function kf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!zf(s,e)&&(Lr(s,e)&&Lr(e,s)&&Vf(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||Os(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Os(s,e){return s.x===e.x&&s.y===e.y}function Cu(s,e,t,n){let i=Lo(St(s,e,t)),r=Lo(St(s,e,n)),o=Lo(St(t,n,s)),a=Lo(St(t,n,e));return!!(i!==r&&o!==a||i===0&&Io(s,t,e)||r===0&&Io(s,n,e)||o===0&&Io(t,s,n)||a===0&&Io(t,e,n))}function Io(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Lo(s){return s>0?1:s<0?-1:0}function zf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Lr(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function Vf(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ru(s,e){let t=sc(s.i,s.x,s.y),n=sc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ch(s,e,t,n){let i=sc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gf(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var rc=class{static triangulate(e,t,n=2){return Af(e,t,n)}},zn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rh(e),Ph(n,e);let o=e.length;t.forEach(Rh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Ph(n,t[l]);let a=rc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ph(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var hi=class s extends at{constructor(e=new Rt([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hf,M,y=!1,N,C,E,U;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,N=p.computeFrenetFrames(h,!1),C=new P,E=new P,U=new P),d||(m=0,f=0,_=0,g=0);let S=a.extractPoints(c),T=S.shape,D=S.holes;if(!zn.isClockWise(T)){T=T.reverse();for(let G=0,J=D.length;G<J;G++){let ie=D[G];zn.isClockWise(ie)&&(D[G]=ie.reverse())}}function V(G){let ie=10000000000000001e-36,re=G[0];for(let pe=1;pe<=G.length;pe++){let le=pe%G.length,ve=G[le],Ce=ve.x-re.x,Fe=ve.y-re.y,R=Ce*Ce+Fe*Fe,b=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(re.x),Math.abs(re.y)),X=ie*b*b;if(R<=X){G.splice(le,1),pe--;continue}re=ve}}V(T),D.forEach(V);let $=D.length,K=T;for(let G=0;G<$;G++){let J=D[G];T=T.concat(J)}function z(G,J,ie){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(J,ie)}let Z=T.length;function O(G,J,ie){let re,pe,le,ve=G.x-J.x,Ce=G.y-J.y,Fe=ie.x-G.x,R=ie.y-G.y,b=ve*ve+Ce*Ce,X=ve*R-Ce*Fe;if(Math.abs(X)>Number.EPSILON){let te=Math.sqrt(b),oe=Math.sqrt(Fe*Fe+R*R),se=J.x-Ce/te,Ue=J.y+ve/te,be=ie.x-R/oe,Le=ie.y+Fe/oe,ke=((be-se)*R-(Le-Ue)*Fe)/(ve*R-Ce*Fe);re=se+ve*ke-G.x,pe=Ue+Ce*ke-G.y;let _e=re*re+pe*pe;if(_e<=2)return new Se(re,pe);le=Math.sqrt(_e/2)}else{let te=!1;ve>Number.EPSILON?Fe>Number.EPSILON&&(te=!0):ve<-Number.EPSILON?Fe<-Number.EPSILON&&(te=!0):Math.sign(Ce)===Math.sign(R)&&(te=!0),te?(re=-Ce,pe=ve,le=Math.sqrt(b)):(re=ve,pe=Ce,le=Math.sqrt(b/2))}return new Se(re/le,pe/le)}let ce=[];for(let G=0,J=K.length,ie=J-1,re=G+1;G<J;G++,ie++,re++)ie===J&&(ie=0),re===J&&(re=0),ce[G]=O(K[G],K[ie],K[re]);let de=[],fe,Me=ce.concat();for(let G=0,J=$;G<J;G++){let ie=D[G];fe=[];for(let re=0,pe=ie.length,le=pe-1,ve=re+1;re<pe;re++,le++,ve++)le===pe&&(le=0),ve===pe&&(ve=0),fe[re]=O(ie[re],ie[le],ie[ve]);de.push(fe),Me=Me.concat(fe)}let we;if(m===0)we=zn.triangulateShape(K,D);else{let G=[],J=[];for(let ie=0;ie<m;ie++){let re=ie/m,pe=f*Math.cos(re*Math.PI/2),le=_*Math.sin(re*Math.PI/2)+g;for(let ve=0,Ce=K.length;ve<Ce;ve++){let Fe=z(K[ve],ce[ve],le);j(Fe.x,Fe.y,-pe),re===0&&G.push(Fe)}for(let ve=0,Ce=$;ve<Ce;ve++){let Fe=D[ve];fe=de[ve];let R=[];for(let b=0,X=Fe.length;b<X;b++){let te=z(Fe[b],fe[b],le);j(te.x,te.y,-pe),re===0&&R.push(te)}re===0&&J.push(R)}}we=zn.triangulateShape(G,J)}let Ne=we.length,x=_+g;for(let G=0;G<Z;G++){let J=d?z(T[G],Me[G],x):T[G];y?(E.copy(N.normals[0]).multiplyScalar(J.x),C.copy(N.binormals[0]).multiplyScalar(J.y),U.copy(M[0]).add(E).add(C),j(U.x,U.y,U.z)):j(J.x,J.y,0)}for(let G=1;G<=h;G++)for(let J=0;J<Z;J++){let ie=d?z(T[J],Me[J],x):T[J];y?(E.copy(N.normals[G]).multiplyScalar(ie.x),C.copy(N.binormals[G]).multiplyScalar(ie.y),U.copy(M[G]).add(E).add(C),j(U.x,U.y,U.z)):j(ie.x,ie.y,u/h*G)}for(let G=m-1;G>=0;G--){let J=G/m,ie=f*Math.cos(J*Math.PI/2),re=_*Math.sin(J*Math.PI/2)+g;for(let pe=0,le=K.length;pe<le;pe++){let ve=z(K[pe],ce[pe],re);j(ve.x,ve.y,u+ie)}for(let pe=0,le=D.length;pe<le;pe++){let ve=D[pe];fe=de[pe];for(let Ce=0,Fe=ve.length;Ce<Fe;Ce++){let R=z(ve[Ce],fe[Ce],re);y?j(R.x,R.y+M[h-1].y,M[h-1].x+ie):j(R.x,R.y,u+ie)}}}w(),L();function w(){let G=i.length/3;if(d){let J=0,ie=Z*J;for(let re=0;re<Ne;re++){let pe=we[re];B(pe[2]+ie,pe[1]+ie,pe[0]+ie)}J=h+m*2,ie=Z*J;for(let re=0;re<Ne;re++){let pe=we[re];B(pe[0]+ie,pe[1]+ie,pe[2]+ie)}}else{for(let J=0;J<Ne;J++){let ie=we[J];B(ie[2],ie[1],ie[0])}for(let J=0;J<Ne;J++){let ie=we[J];B(ie[0]+Z*h,ie[1]+Z*h,ie[2]+Z*h)}}n.addGroup(G,i.length/3-G,0)}function L(){let G=i.length/3,J=0;W(K,J),J+=K.length;for(let ie=0,re=D.length;ie<re;ie++){let pe=D[ie];W(pe,J),J+=pe.length}n.addGroup(G,i.length/3-G,1)}function W(G,J){let ie=G.length;for(;--ie>=0;){let re=ie,pe=ie-1;pe<0&&(pe=G.length-1);for(let le=0,ve=h+m*2;le<ve;le++){let Ce=Z*le,Fe=Z*(le+1),R=J+re+Ce,b=J+pe+Ce,X=J+pe+Fe,te=J+re+Fe;Q(R,b,X,te)}}}function j(G,J,ie){l.push(G),l.push(J),l.push(ie)}function B(G,J,ie){ye(G),ye(J),ye(ie);let re=i.length/3,pe=v.generateTopUV(n,i,re-3,re-2,re-1);I(pe[0]),I(pe[1]),I(pe[2])}function Q(G,J,ie,re){ye(G),ye(J),ye(re),ye(J),ye(ie),ye(re);let pe=i.length/3,le=v.generateSideWallUV(n,i,pe-6,pe-3,pe-2,pe-1);I(le[0]),I(le[1]),I(le[3]),I(le[1]),I(le[2]),I(le[3])}function ye(G){i.push(l[G*3+0]),i.push(l[G*3+1]),i.push(l[G*3+2])}function I(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ea[i.type]().fromJSON(i)),new s(n,e.options)}},Hf={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Se(r,o),new Se(a,l),new Se(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],_=e[i*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-u),new Se(d,1-_),new Se(g,1-p)]:[new Se(a,1-l),new Se(h,1-u),new Se(f,1-_),new Se(m,1-p)]}};function Wf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qi=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;_.push(y,-v,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,y=v+c*(p+1),N=v+1+c*(p+1),C=v+1+c*p;f.push(M,y,C),f.push(y,N,C)}this.setIndex(f),this.setAttribute("position",new Je(_,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class s extends at{constructor(e=new Rt([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(o,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let v=_[m];zn.isClockWise(v)===!0&&(_[m]=v.reverse())}let g=zn.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let v=_[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=g.length;m<p;m++){let v=g[m],M=v[0]+u,y=v[1]+u,N=v[2]+u;n.push(M,y,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xf(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Xf(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Fr=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let N=0;N<=t;N++){let C=N/t;u.x=-e*Math.cos(i+C*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+C*r)*Math.sin(o+M*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(C+y,1-M),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=h[p][v+1],y=h[p][v],N=h[p+1][v],C=h[p+1][v+1];(p!==0||o>0)&&f.push(M,y,C),(p!==n-1||l<Math.PI)&&f.push(y,N,C)}this.setIndex(f),this.setAttribute("position",new Je(_,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var es=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){let g=_/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){let g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,v=(i+1)*f+_;o.push(g,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zt=class s extends at{constructor(e=new Rr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new Se,h=new P,u=[],d=[],f=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function g(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),p()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],N=o.binormals[M];for(let C=0;C<=i;C++){let E=C/i*Math.PI*2,U=Math.sin(E),S=-Math.cos(E);l.x=S*y.x+U*N.x,l.y=S*y.y+U*N.y,l.z=S*y.z+U*N.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let N=(i+1)*(M-1)+(y-1),C=(i+1)*M+(y-1),E=(i+1)*M+y,U=(i+1)*(M-1)+y;_.push(N,C,U),_.push(C,E,U)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var na=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sa=class extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,a=2*t-n;break;case ec:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,l=2*n-t;break;case ec:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,M=(-1-f)*m+(1.5+f)*g+.5*_,y=f*m-f*g;for(let N=0;N!==a;++N)r[N]=p*o[h+N]+v*o[c+N]+M*o[l+N]+y*o[u+N];return r}},ra=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oa=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&qf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let g=t[u+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Vo;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=dr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};aa.prototype.ValueTypeName="color";var la=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};la.prototype.ValueTypeName="number";var ca=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ur=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends _n{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=dr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pu=new ua,da=class{constructor(e){this.manager=e!==void 0?e:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Br=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new ut,Ih=new P,Lh=new P,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Dh=new ut,lr=new P,Jl=new P,oc=class extends fa{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(lr),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),Dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,n.coordinateSystem,n.reversedDepth)}},Or=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},kr=class extends vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends fa{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pa=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pc="\\[\\]\\.:\\/",Yf=new RegExp("["+Pc+"]","g"),Ic="[^"+Pc+"]",$f="[^"+Pc.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Jf=/(WCOD+)?/.source.replace("WCOD",$f),Kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Qf=new RegExp("^"+Zf+Jf+Kf+jf+"$"),ep=["material","materials","bones","map"],lc=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(e){let t=Qf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ep.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=lc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var Nh=new ut,Vr=class{constructor(e,t,n=0,i=1/0){this.ray=new Ls(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nh),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(Fh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)cc(e[i],this,n,t);return n.sort(Fh),n}};function Fh(s,e){return s.distance-e.distance}function cc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)cc(r[o],e,t,!0)}}var Uh=new P,No,Kl,Gr=class extends Ut{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",No===void 0&&(No=new at,No.setAttribute("position",new Je([0,0,0,0,1,0],3)),Kl=new Jo(.5,1,5,1),Kl.translate(0,-.5,0)),this.position.copy(t),this.line=new ci(No,new sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pt(Kl,new nn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Uh.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Uh,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function Lc(s,e,t,n){let i=tp(n);switch(t){case vc:return s*e;case bc:return s*e/i.components*i.byteLength;case Ra:return s*e/i.components*i.byteLength;case Sc:return s*e*2/i.components*i.byteLength;case Pa:return s*e*2/i.components*i.byteLength;case Mc:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case Ia:return s*e*4/i.components*i.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:case Fa:return Math.max(s,16)*Math.max(e,8)/4;case La:case Na:return Math.max(s,8)*Math.max(e,8)/2;case Ua:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qa:case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tp(s){switch(s){case Dn:case _c:return{byteLength:1,components:1};case Vs:case gc:case Ni:return{byteLength:2,components:1};case Ea:case Ca:return{byteLength:2,components:4};case Di:case Aa:case Hn:return{byteLength:4,components:1};case xc:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ed(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cp(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
}`,cm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,B0=`uniform float size;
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
}`,k0=`#include <common>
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
}`,V0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:_p,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:vp,beginnormal_vertex:Mp,bsdfs:bp,iridescence_fragment:Sp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Ip,color_vertex:Lp,common:Dp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Up,displacementmap_vertex:Bp,emissivemap_fragment:Op,emissivemap_pars_fragment:kp,colorspace_fragment:zp,colorspace_pars_fragment:Vp,envmap_fragment:Gp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:nm,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:$p,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:am,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:_m,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:Mm,morphinstance_vertex:bm,morphcolor_vertex:Sm,morphnormal_vertex:Tm,morphtarget_pars_vertex:wm,morphtarget_vertex:Am,normal_fragment_begin:Em,normal_fragment_maps:Cm,normal_pars_fragment:Rm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Um,opaque_fragment:Bm,packing:Om,premultiplied_alpha_fragment:km,project_vertex:zm,dithering_fragment:Vm,dithering_pars_fragment:Gm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:Qm,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:o0,uv_vertex:a0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:_0,distanceRGBA_vert:g0,distanceRGBA_frag:x0,equirect_vert:y0,equirect_frag:v0,linedashed_vert:M0,linedashed_frag:b0,meshbasic_vert:S0,meshbasic_frag:T0,meshlambert_vert:w0,meshlambert_frag:A0,meshmatcap_vert:E0,meshmatcap_frag:C0,meshnormal_vert:R0,meshnormal_frag:P0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:F0,meshtoon_frag:U0,points_vert:B0,points_frag:O0,shadow_vert:k0,shadow_frag:z0,sprite_vert:V0,sprite_frag:G0},Pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Wn={basic:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Ht([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Ht([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Ht([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Ht([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Ht([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Ht([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Ht([Pe.common,Pe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Ht([Pe.lights,Pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Wn.physical={uniforms:Ht([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ol={r:0,b:0,g:0},rs=new Pn,H0=new ut;function W0(s,e,t,n,i,r,o){let a=new et(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function g(M){let y=!1,N=_(M);N===null?p(a,l):N&&N.isColor&&(p(N,1),y=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,y){let N=_(y);N&&(N.isCubeTexture||N.mapping===Hr)?(h===void 0&&(h=new pt(new Ct(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ss(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(y.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H0.makeRotationFromEuler(rs)),h.material.toneMapped=ot.getTransfer(N.colorSpace)!==ft,(u!==N||d!==N.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=N,d=N.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new pt(new Qi(2,2),new In({name:"BackgroundMaterial",uniforms:ss(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ot.getTransfer(N.colorSpace)!==ft,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(u!==N||d!==N.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=N,d=N.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(ol,Cc(s)),n.buffers.color.setClear(ol.r,ol.g,ol.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:v}}function X0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(T,D,k,V,$){let K=!1,z=u(V,k,D);r!==z&&(r=z,c(r.object)),K=f(T,V,k,$),K&&_(T,V,k,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(T,D,k,V),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,D,k){let V=k.wireframe===!0,$=n[T.id];$===void 0&&($={},n[T.id]=$);let K=$[D.id];K===void 0&&(K={},$[D.id]=K);let z=K[V];return z===void 0&&(z=d(l()),K[V]=z),z}function d(T){let D=[],k=[],V=[];for(let $=0;$<t;$++)D[$]=0,k[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:V,object:T,attributes:{},index:null}}function f(T,D,k,V){let $=r.attributes,K=D.attributes,z=0,Z=k.getAttributes();for(let O in Z)if(Z[O].location>=0){let de=$[O],fe=K[O];if(fe===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),de===void 0||de.attribute!==fe||fe&&de.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function _(T,D,k,V){let $={},K=D.attributes,z=0,Z=k.getAttributes();for(let O in Z)if(Z[O].location>=0){let de=K[O];de===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(de=T.instanceColor));let fe={};fe.attribute=de,de&&de.data&&(fe.data=de.data),$[O]=fe,z++}r.attributes=$,r.attributesNum=z,r.index=V}function g(){let T=r.newAttributes;for(let D=0,k=T.length;D<k;D++)T[D]=0}function m(T){p(T,0)}function p(T,D){let k=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;k[T]=1,V[T]===0&&(s.enableVertexAttribArray(T),V[T]=1),$[T]!==D&&(s.vertexAttribDivisor(T,D),$[T]=D)}function v(){let T=r.newAttributes,D=r.enabledAttributes;for(let k=0,V=D.length;k<V;k++)D[k]!==T[k]&&(s.disableVertexAttribArray(k),D[k]=0)}function M(T,D,k,V,$,K,z){z===!0?s.vertexAttribIPointer(T,D,k,$,K):s.vertexAttribPointer(T,D,k,V,$,K)}function y(T,D,k,V){g();let $=V.attributes,K=k.getAttributes(),z=D.defaultAttributeValues;for(let Z in K){let O=K[Z];if(O.location>=0){let ce=$[Z];if(ce===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(ce=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(ce=T.instanceColor)),ce!==void 0){let de=ce.normalized,fe=ce.itemSize,Me=e.get(ce);if(Me===void 0)continue;let we=Me.buffer,Ne=Me.type,x=Me.bytesPerElement,w=Ne===s.INT||Ne===s.UNSIGNED_INT||ce.gpuType===Aa;if(ce.isInterleavedBufferAttribute){let L=ce.data,W=L.stride,j=ce.offset;if(L.isInstancedInterleavedBuffer){for(let B=0;B<O.locationSize;B++)p(O.location+B,L.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let B=0;B<O.locationSize;B++)m(O.location+B);s.bindBuffer(s.ARRAY_BUFFER,we);for(let B=0;B<O.locationSize;B++)M(O.location+B,fe/O.locationSize,Ne,de,W*x,(j+fe/O.locationSize*B)*x,w)}else{if(ce.isInstancedBufferAttribute){for(let L=0;L<O.locationSize;L++)p(O.location+L,ce.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let L=0;L<O.locationSize;L++)m(O.location+L);s.bindBuffer(s.ARRAY_BUFFER,we);for(let L=0;L<O.locationSize;L++)M(O.location+L,fe/O.locationSize,Ne,de,fe*x,fe/O.locationSize*L*x,w)}}else if(z!==void 0){let de=z[Z];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(O.location,de);break;case 3:s.vertexAttrib3fv(O.location,de);break;case 4:s.vertexAttrib4fv(O.location,de);break;default:s.vertexAttrib1fv(O.location,de)}}}}v()}function N(){U();for(let T in n){let D=n[T];for(let k in D){let V=D[k];for(let $ in V)h(V[$].object),delete V[$];delete D[k]}delete n[T]}}function C(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let k in D){let V=D[k];for(let $ in V)h(V[$].object),delete V[$];delete D[k]}delete n[T.id]}function E(T){for(let D in n){let k=n[D];if(k[T.id]===void 0)continue;let V=k[T.id];for(let $ in V)h(V[$].object),delete V[$];delete k[T.id]}}function U(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function q0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Y0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==rn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let U=E===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Dn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hn&&!U)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=_>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:N,maxSamples:C}}function $0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new pn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=p.clippingState||null;l.value=y,y=h(_,d,M,f);for(let N=0;N!==M;++N)y[N]=t[N];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==g;++M,y+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Z0(s){let e=new WeakMap;function t(o,a){return a===zs?o.mapping=ns:a===Ta&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zs||a===Ta)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qs=4,Iu=[.125,.215,.35,.446,.526,.582],ls=20,Dc=new kr,Lu=new et,Nc=null,Fc=0,Uc=0,Bc=!1,as=(1+Math.sqrt(5))/2,Xs=1/as,Du=[new P(-as,Xs,0),new P(as,Xs,0),new P(-Xs,0,as),new P(Xs,0,as),new P(0,as,-Xs),new P(0,as,Xs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],J0=new P,$s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=J0}=r;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Fc,Uc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Ni,format:rn,colorSpace:Zi,depthBuffer:!1},i=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K0(r)),this._blurMaterial=j0(r,e,t)}return i}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,i,r){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Lu),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new nn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new pt(new Ct,g),p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Lu),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let N=this._cubeSize;al(i,y*N,M>2?N:0,N,N),u.setRenderTarget(i),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ns||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;al(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Du[(i-r-1)%Du.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],v=0;for(let E=0;E<ls;++E){let U=E/g,S=Math.exp(-U*U/2);p.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=_,d.mipInt.value=M-n;let y=this._sizeLods[i],N=3*y*(i>M-qs?i-M+qs:0),C=4*(this._cubeSize-y);al(t,N,C,3*y,2*y),l.setRenderTarget(t),l.render(u,Dc)}};function K0(s){let e=[],t=[],n=[],i=s,r=s-qs+1+Iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-qs?l=Iu[o-s+qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,v=new Float32Array(g*_*f),M=new Float32Array(m*_*f),y=new Float32Array(p*_*f);for(let C=0;C<f;C++){let E=C%3*2/3-1,U=C>2?0:-1,S=[E,U,0,E+2/3,U,0,E+2/3,U+1,0,E,U,0,E+2/3,U+1,0,E,U+1,0];v.set(S,g*_*C),M.set(d,m*_*C);let T=[C,C,C,C,C,C];y.set(T,p*_*C)}let N=new at;N.setAttribute("position",new Et(v,g)),N.setAttribute("uv",new Et(M,m)),N.setAttribute("faceIndex",new Et(y,p)),e.push(N),i>qs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nu(s,e,t){let n=new Vn(s,e,t);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function al(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function j0(s,e,t){let n=new Float32Array(ls),i=new P(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Fu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Uu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function Q0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zs||l===Ta,h=l===ns||l===is;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $s(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new $s(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function e_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function t_(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let M=0,y=v.length;M<y;M+=3){let N=v[M+0],C=v[M+1],E=v[M+2];d.push(N,C,C,E,E,N)}}else if(_!==void 0){let v=_.array;g=_.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let N=M+0,C=M+1,E=M+2;d.push(N,C,C,E,E,N)}}else return;let m=new(Ec(d)?yr:xr)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function n_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function u(d,f,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,_);let p=0;for(let v=0;v<_;v++)p+=f[v]*g[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s_(s,e,t){let n=new WeakMap,i=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let y=a.attributes.position.count*M,N=1;y>e.maxTextureSize&&(N=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*N*4*u),E=new _r(C,y,N,u);E.type=Hn,E.needsUpdate=!0;let U=M*4;for(let T=0;T<u;T++){let D=m[T],k=p[T],V=v[T],$=y*N*4*T;for(let K=0;K<D.count;K++){let z=K*U;f===!0&&(i.fromBufferAttribute(D,K),C[$+z+0]=i.x,C[$+z+1]=i.y,C[$+z+2]=i.z,C[$+z+3]=0),_===!0&&(i.fromBufferAttribute(k,K),C[$+z+4]=i.x,C[$+z+5]=i.y,C[$+z+6]=i.z,C[$+z+7]=0),g===!0&&(i.fromBufferAttribute(V,K),C[$+z+8]=i.x,C[$+z+9]=i.y,C[$+z+10]=i.z,C[$+z+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Se(y,N)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function r_(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var td=new tn,Bu=new Tr(1,1),nd=new _r,id=new Xo,sd=new Mr,Ou=[],ku=[],zu=new Float32Array(16),Vu=new Float32Array(9),Gu=new Float32Array(4);function Zs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ou[i];if(r===void 0&&(r=new Float32Array(i),Ou[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function hl(s,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function o_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function h_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Gu.set(n),s.uniformMatrix2fv(this.addr,!1,Gu),Nt(t,n)}}function u_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Vu.set(n),s.uniformMatrix3fv(this.addr,!1,Vu),Nt(t,n)}}function d_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;zu.set(n),s.uniformMatrix4fv(this.addr,!1,zu),Nt(t,n)}}function f_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function g_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function M_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Bu.compareFunction=wc,r=Bu):r=td,t.setTexture2D(e||r,i)}function b_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||id,i)}function S_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sd,i)}function T_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||nd,i)}function w_(s){switch(s){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return __;case 5125:return g_;case 36294:return x_;case 36295:return y_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return T_}}function A_(s,e){s.uniform1fv(this.addr,e)}function E_(s,e){let t=Zs(e,this.size,2);s.uniform2fv(this.addr,t)}function C_(s,e){let t=Zs(e,this.size,3);s.uniform3fv(this.addr,t)}function R_(s,e){let t=Zs(e,this.size,4);s.uniform4fv(this.addr,t)}function P_(s,e){let t=Zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I_(s,e){let t=Zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function L_(s,e){let t=Zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D_(s,e){s.uniform1iv(this.addr,e)}function N_(s,e){s.uniform2iv(this.addr,e)}function F_(s,e){s.uniform3iv(this.addr,e)}function U_(s,e){s.uniform4iv(this.addr,e)}function B_(s,e){s.uniform1uiv(this.addr,e)}function O_(s,e){s.uniform2uiv(this.addr,e)}function k_(s,e){s.uniform3uiv(this.addr,e)}function z_(s,e){s.uniform4uiv(this.addr,e)}function V_(s,e,t){let n=this.cache,i=e.length,r=hl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||td,r[o])}function G_(s,e,t){let n=this.cache,i=e.length,r=hl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||id,r[o])}function H_(s,e,t){let n=this.cache,i=e.length,r=hl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||sd,r[o])}function W_(s,e,t){let n=this.cache,i=e.length,r=hl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||nd,r[o])}function X_(s){switch(s){case 5126:return A_;case 35664:return E_;case 35665:return C_;case 35666:return R_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return U_;case 5125:return B_;case 36294:return O_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return W_}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Hu(s,e){s.seq.push(e),s.map[e.id]=e}function q_(s,e,t){let n=s.name,i=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hu(t,c===void 0?new kc(a,s,e):new zc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Vc(a),Hu(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);q_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Wu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Y_=37297,$_=0;function Z_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xu=new Ke;function J_(s){ot._getMatrix(Xu,ot.workingColorSpace,s);let e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case fr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z_(s.getShaderSource(e),a)}else return r}function K_(s,e){let t=J_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j_(s,e){let t;switch(e){case ru:t="Linear";break;case ou:t="Reinhard";break;case au:t="Cineon";break;case lu:t="ACESFilmic";break;case hu:t="AgX";break;case Sa:t="Neutral";break;case cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new P;function Q_(){ot.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function tg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ng(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Zr(s){return s!==""}function Yu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(s){return s.replace(ig,rg)}var sg=new Map;function rg(s,e){let t=tt[e];if(t===void 0){let n=sg.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gc(t)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(s){return s.replace(og,ag)}function ag(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ju(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ma?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function cg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function ug(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:e="ENVMAP_BLENDING_MULTIPLY";break;case iu:e="ENVMAP_BLENDING_MIX";break;case su:e="ENVMAP_BLENDING_ADD";break}return e}function dg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fg(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lg(t),c=cg(t),h=hg(t),u=ug(t),d=dg(t),f=eg(t),_=tg(r),g=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?tt.tonemapping_pars_fragment:"",t.toneMapping!==di?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),Q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=Gc(o),o=Yu(o,t),o=$u(o,t),a=Gc(a),a=Yu(a,t),a=$u(a,t),o=Zu(o),a=Zu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,y=v+p+a,N=Wu(i,i.VERTEX_SHADER,M),C=Wu(i,i.FRAGMENT_SHADER,y);i.attachShader(g,N),i.attachShader(g,C),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(D){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g)||"",V=i.getShaderInfoLog(N)||"",$=i.getShaderInfoLog(C)||"",K=k.trim(),z=V.trim(),Z=$.trim(),O=!0,ce=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,N,C);else{let de=qu(i,N,"vertex"),fe=qu(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+de+`
`+fe)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(z===""||Z==="")&&(ce=!1);ce&&(D.diagnostics={runnable:O,programLog:K,vertexShader:{log:z,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(N),i.deleteShader(C),U=new Ys(i,g),S=ng(i,g)}let U;this.getUniforms=function(){return U===void 0&&E(this),U};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(g,Y_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=N,this.fragmentShader=C,this}var pg=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wc(e),t.set(e,n)),n}},Wc=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function mg(s,e,t,n,i,r,o){let a=new Ds,l=new Hc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,T,D,k,V){let $=k.fog,K=V.geometry,z=S.isMeshStandardMaterial?k.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),O=Z&&Z.mapping===Hr?Z.image.height:null,ce=_[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,fe=de!==void 0?de.length:0,Me=0;K.morphAttributes.position!==void 0&&(Me=1),K.morphAttributes.normal!==void 0&&(Me=2),K.morphAttributes.color!==void 0&&(Me=3);let we,Ne,x,w;if(ce){let ae=Wn[ce];we=ae.vertexShader,Ne=ae.fragmentShader}else we=S.vertexShader,Ne=S.fragmentShader,l.update(S),x=l.getVertexShaderID(S),w=l.getFragmentShaderID(S);let L=s.getRenderTarget(),W=s.state.buffers.depth.getReversed(),j=V.isInstancedMesh===!0,B=V.isBatchedMesh===!0,Q=!!S.map,ye=!!S.matcap,I=!!Z,G=!!S.aoMap,J=!!S.lightMap,ie=!!S.bumpMap,re=!!S.normalMap,pe=!!S.displacementMap,le=!!S.emissiveMap,ve=!!S.metalnessMap,Ce=!!S.roughnessMap,Fe=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,X=S.iridescence>0,te=S.sheen>0,oe=S.transmission>0,se=Fe&&!!S.anisotropyMap,Ue=R&&!!S.clearcoatMap,be=R&&!!S.clearcoatNormalMap,Le=R&&!!S.clearcoatRoughnessMap,ke=X&&!!S.iridescenceMap,_e=X&&!!S.iridescenceThicknessMap,Ie=te&&!!S.sheenColorMap,Ge=te&&!!S.sheenRoughnessMap,ze=!!S.specularMap,Ae=!!S.specularColorMap,$e=!!S.specularIntensityMap,H=oe&&!!S.transmissionMap,me=oe&&!!S.thicknessMap,Te=!!S.gradientMap,De=!!S.alphaMap,xe=S.alphaTest>0,ue=!!S.alphaHash,Be=!!S.extensions,Ze=di;S.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let mt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:we,fragmentShader:Ne,defines:S.defines,customVertexShaderID:x,customFragmentShaderID:w,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:B,batchingColor:B&&V._colorsTexture!==null,instancing:j,instancingColor:j&&V.instanceColor!==null,instancingMorph:j&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:L===null?s.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Zi,alphaToCoverage:!!S.alphaToCoverage,map:Q,matcap:ye,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:O,aoMap:G,lightMap:J,bumpMap:ie,normalMap:re,displacementMap:d&&pe,emissiveMap:le,normalMapObjectSpace:re&&S.normalMapType===pu,normalMapTangentSpace:re&&S.normalMapType===Tc,metalnessMap:ve,roughnessMap:Ce,anisotropy:Fe,anisotropyMap:se,clearcoat:R,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:Le,dispersion:b,iridescence:X,iridescenceMap:ke,iridescenceThicknessMap:_e,sheen:te,sheenColorMap:Ie,sheenRoughnessMap:Ge,specularMap:ze,specularColorMap:Ae,specularIntensityMap:$e,transmission:oe,transmissionMap:H,thicknessMap:me,gradientMap:Te,opaque:S.transparent===!1&&S.blending===Yi&&S.alphaToCoverage===!1,alphaMap:De,alphaTest:xe,alphaHash:ue,combine:S.combine,mapUv:Q&&g(S.map.channel),aoMapUv:G&&g(S.aoMap.channel),lightMapUv:J&&g(S.lightMap.channel),bumpMapUv:ie&&g(S.bumpMap.channel),normalMapUv:re&&g(S.normalMap.channel),displacementMapUv:pe&&g(S.displacementMap.channel),emissiveMapUv:le&&g(S.emissiveMap.channel),metalnessMapUv:ve&&g(S.metalnessMap.channel),roughnessMapUv:Ce&&g(S.roughnessMap.channel),anisotropyMapUv:se&&g(S.anisotropyMap.channel),clearcoatMapUv:Ue&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(S.sheenRoughnessMap.channel),specularMapUv:ze&&g(S.specularMap.channel),specularColorMapUv:Ae&&g(S.specularColorMap.channel),specularIntensityMapUv:$e&&g(S.specularIntensityMap.channel),transmissionMapUv:H&&g(S.transmissionMap.channel),thicknessMapUv:me&&g(S.thicknessMap.channel),alphaMapUv:De&&g(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(re||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(Q||De),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Q&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tt,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&S.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)T.push(D),T.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(T,S),M(T,S),T.push(s.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function M(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let T=_[S.type],D;if(T){let k=Wn[T];D=wu.clone(k.uniforms)}else D=S.uniforms;return D}function N(S,T){let D;for(let k=0,V=h.length;k<V;k++){let $=h[k];if($.cacheKey===T){D=$,++D.usedTimes;break}}return D===void 0&&(D=new fg(s,T,S,r),h.push(D)),D}function C(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:N,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:U}}function _g(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function gg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ku(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ju(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,_,g,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||gg),n.length>1&&n.sort(d||Ku),i.length>1&&i.sort(d||Ku)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function xg(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ju,s.set(n,[o])):i>=r.length?(o=new ju,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function yg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new et};break;case"SpotLight":t={position:new P,direction:new P,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function vg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Mg=0;function bg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sg(s){let e=new yg,t=vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new ut,o=new ut;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,M=0,y=0,N=0,C=0,E=0;c.sort(bg);for(let S=0,T=c.length;S<T;S++){let D=c[S],k=D.color,V=D.intensity,$=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],V);E++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,O=t.get(D);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=D.shadow.matrix,v++}n.directional[f]=z,f++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(k).multiplyScalar(V),z.distance=$,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[g]=z;let Z=D.shadow;if(D.map&&(n.spotLightMap[N]=D.map,N++,Z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[g]=Z.matrix,D.castShadow){let O=t.get(D);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=K,y++}g++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(k).multiplyScalar(V),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=z,m++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let Z=D.shadow,O=t.get(D);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=D.shadow.matrix,M++}n.point[_]=z,_++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(V),z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[p]=z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==_||U.spotLength!==g||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==v||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==N||U.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,U.directionalLength=f,U.pointLength=_,U.spotLength=g,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=v,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=N,U.numLightProbes=E,n.version=Mg++)}function l(c,h){let u=0,d=0,f=0,_=0,g=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Qu(s){let e=new Sg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tg(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Qu(s),e.set(i,[a])):r>=o.length?(a=new Qu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Eg(s,e,t){let n=new Fs,i=new Se,r=new Se,o=new dt,a=new na({depthPacking:fu}),l=new ia,c={},h=t.maxTextureSize,u={[ri]:Jt,[Jt]:ri,[Tt]:Tt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:wg,fragmentShader:Ag}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new at;_.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let p=this.type;this.render=function(C,E,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=s.getRenderTarget(),T=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),k=s.state;k.setBlending(ui),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=p!==Gn&&this.type===Gn,$=p===Gn&&this.type!==Gn;for(let K=0,z=C.length;K<z;K++){let Z=C[K],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let ce=O.getFrameExtents();if(i.multiply(ce),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,O.mapSize.y=r.y)),O.map===null||V===!0||$===!0){let fe=this.type!==Gn?{minFilter:en,magFilter:en}:{};O.map!==null&&O.map.dispose(),O.map=new Vn(i.x,i.y,fe),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let de=O.getViewportCount();for(let fe=0;fe<de;fe++){let Me=O.getViewport(fe);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),k.viewport(o),O.updateMatrices(Z,fe),n=O.getFrustum(),y(E,U,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Gn&&v(O,U),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,T,D)};function v(C,E){let U=e.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Vn(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(E,null,U,d,g,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(E,null,U,f,g,null)}function M(C,E,U,S){let T=null,D=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)T=D;else if(T=U.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let k=T.uuid,V=E.uuid,$=c[k];$===void 0&&($={},c[k]=$);let K=$[V];K===void 0&&(K=T.clone(),$[V]=K,E.addEventListener("dispose",N)),T=K}if(T.visible=E.visible,T.wireframe=E.wireframe,S===Gn?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=s.properties.get(T);k.light=U}return T}function y(C,E,U,S,T){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let V=e.update(C),$=C.material;if(Array.isArray($)){let K=V.groups;for(let z=0,Z=K.length;z<Z;z++){let O=K[z],ce=$[O.materialIndex];if(ce&&ce.visible){let de=M(C,ce,S,T);C.onBeforeShadow(s,C,E,U,V,de,O),s.renderBufferDirect(U,null,V,de,C,O),C.onAfterShadow(s,C,E,U,V,de,O)}}}else if($.visible){let K=M(C,$,S,T);C.onBeforeShadow(s,C,E,U,V,K,null),s.renderBufferDirect(U,null,V,K,C,null),C.onAfterShadow(s,C,E,U,V,K,null)}}let k=C.children;for(let V=0,$=k.length;V<$;V++)y(k[V],E,U,S,T)}function N(C){C.target.removeEventListener("dispose",N);for(let U in c){let S=c[U],T=C.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var Cg={[_a]:ga,[xa]:Ma,[ya]:ba,[$i]:va,[ga]:_a,[Ma]:xa,[ba]:ya,[va]:$i};function Rg(s,e){function t(){let H=!1,me=new dt,Te=null,De=new dt(0,0,0,0);return{setMask:function(xe){Te!==xe&&!H&&(s.colorMask(xe,xe,xe,xe),Te=xe)},setLocked:function(xe){H=xe},setClear:function(xe,ue,Be,Ze,mt){mt===!0&&(xe*=Ze,ue*=Ze,Be*=Ze),me.set(xe,ue,Be,Ze),De.equals(me)===!1&&(s.clearColor(xe,ue,Be,Ze),De.copy(me))},reset:function(){H=!1,Te=null,De.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,Te=null,De=null,xe=null;return{setReversed:function(ue){if(me!==ue){let Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),me=ue;let Ze=xe;xe=null,this.setClear(Ze)}},getReversed:function(){return me},setTest:function(ue){ue?L(s.DEPTH_TEST):W(s.DEPTH_TEST)},setMask:function(ue){Te!==ue&&!H&&(s.depthMask(ue),Te=ue)},setFunc:function(ue){if(me&&(ue=Cg[ue]),De!==ue){switch(ue){case _a:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case ya:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=ue}},setLocked:function(ue){H=ue},setClear:function(ue){xe!==ue&&(me&&(ue=1-ue),s.clearDepth(ue),xe=ue)},reset:function(){H=!1,Te=null,De=null,xe=null,me=!1}}}function i(){let H=!1,me=null,Te=null,De=null,xe=null,ue=null,Be=null,Ze=null,mt=null;return{setTest:function(ae){H||(ae?L(s.STENCIL_TEST):W(s.STENCIL_TEST))},setMask:function(ae){me!==ae&&!H&&(s.stencilMask(ae),me=ae)},setFunc:function(ae,Ye,je){(Te!==ae||De!==Ye||xe!==je)&&(s.stencilFunc(ae,Ye,je),Te=ae,De=Ye,xe=je)},setOp:function(ae,Ye,je){(ue!==ae||Be!==Ye||Ze!==je)&&(s.stencilOp(ae,Ye,je),ue=ae,Be=Ye,Ze=je)},setLocked:function(ae){H=ae},setClear:function(ae){mt!==ae&&(s.clearStencil(ae),mt=ae)},reset:function(){H=!1,me=null,Te=null,De=null,xe=null,ue=null,Be=null,Ze=null,mt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,M=null,y=null,N=null,C=null,E=new et(0,0,0),U=0,S=!1,T=null,D=null,k=null,V=null,$=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=Z>=2);let ce=null,de={},fe=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),we=new dt().fromArray(fe),Ne=new dt().fromArray(Me);function x(H,me,Te,De){let xe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(H,ue),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Te;Be++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(me+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return ue}let w={};w[s.TEXTURE_2D]=x(s.TEXTURE_2D,s.TEXTURE_2D,1),w[s.TEXTURE_CUBE_MAP]=x(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[s.TEXTURE_2D_ARRAY]=x(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),w[s.TEXTURE_3D]=x(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(s.DEPTH_TEST),o.setFunc($i),ie(!1),re(hc),L(s.CULL_FACE),G(ui);function L(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function W(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function j(H,me){return u[H]!==me?(s.bindFramebuffer(H,me),u[H]=me,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=me),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=me),!0):!1}function B(H,me){let Te=f,De=!1;if(H){Te=d.get(me),Te===void 0&&(Te=[],d.set(me,Te));let xe=H.textures;if(Te.length!==xe.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Be=xe.length;ue<Be;ue++)Te[ue]=s.COLOR_ATTACHMENT0+ue;Te.length=xe.length,De=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,De=!0);De&&s.drawBuffers(Te)}function Q(H){return _!==H?(s.useProgram(H),_=H,!0):!1}let ye={[Ai]:s.FUNC_ADD,[zh]:s.FUNC_SUBTRACT,[Vh]:s.FUNC_REVERSE_SUBTRACT};ye[Gh]=s.MIN,ye[Hh]=s.MAX;let I={[Wh]:s.ZERO,[Xh]:s.ONE,[qh]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Jh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Yh]:s.ONE_MINUS_SRC_COLOR,[Oo]:s.ONE_MINUS_SRC_ALPHA,[Kh]:s.ONE_MINUS_DST_COLOR,[Zh]:s.ONE_MINUS_DST_ALPHA,[Qh]:s.CONSTANT_COLOR,[eu]:s.ONE_MINUS_CONSTANT_COLOR,[tu]:s.CONSTANT_ALPHA,[nu]:s.ONE_MINUS_CONSTANT_ALPHA};function G(H,me,Te,De,xe,ue,Be,Ze,mt,ae){if(H===ui){g===!0&&(W(s.BLEND),g=!1);return}if(g===!1&&(L(s.BLEND),g=!0),H!==kh){if(H!==m||ae!==S){if((p!==Ai||y!==Ai)&&(s.blendEquation(s.FUNC_ADD),p=Ai,y=Ai),ae)switch(H){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.ONE,s.ONE);break;case dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,M=null,N=null,C=null,E.set(0,0,0),U=0,m=H,S=ae}return}xe=xe||me,ue=ue||Te,Be=Be||De,(me!==p||xe!==y)&&(s.blendEquationSeparate(ye[me],ye[xe]),p=me,y=xe),(Te!==v||De!==M||ue!==N||Be!==C)&&(s.blendFuncSeparate(I[Te],I[De],I[ue],I[Be]),v=Te,M=De,N=ue,C=Be),(Ze.equals(E)===!1||mt!==U)&&(s.blendColor(Ze.r,Ze.g,Ze.b,mt),E.copy(Ze),U=mt),m=H,S=!1}function J(H,me){H.side===Tt?W(s.CULL_FACE):L(s.CULL_FACE);let Te=H.side===Jt;me&&(Te=!Te),ie(Te),H.blending===Yi&&H.transparent===!1?G(ui):G(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let De=H.stencilWrite;a.setTest(De),De&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),le(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?L(s.SAMPLE_ALPHA_TO_COVERAGE):W(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(H){T!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),T=H)}function re(H){H!==Bh?(L(s.CULL_FACE),H!==D&&(H===hc?s.cullFace(s.BACK):H===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):W(s.CULL_FACE),D=H}function pe(H){H!==k&&(z&&s.lineWidth(H),k=H)}function le(H,me,Te){H?(L(s.POLYGON_OFFSET_FILL),(V!==me||$!==Te)&&(s.polygonOffset(me,Te),V=me,$=Te)):W(s.POLYGON_OFFSET_FILL)}function ve(H){H?L(s.SCISSOR_TEST):W(s.SCISSOR_TEST)}function Ce(H){H===void 0&&(H=s.TEXTURE0+K-1),ce!==H&&(s.activeTexture(H),ce=H)}function Fe(H,me,Te){Te===void 0&&(ce===null?Te=s.TEXTURE0+K-1:Te=ce);let De=de[Te];De===void 0&&(De={type:void 0,texture:void 0},de[Te]=De),(De.type!==H||De.texture!==me)&&(ce!==Te&&(s.activeTexture(Te),ce=Te),s.bindTexture(H,me||w[H]),De.type=H,De.texture=me)}function R(){let H=de[ce];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(H){we.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),we.copy(H))}function Ge(H){Ne.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Ne.copy(H))}function ze(H,me){let Te=c.get(me);Te===void 0&&(Te=new WeakMap,c.set(me,Te));let De=Te.get(H);De===void 0&&(De=s.getUniformBlockIndex(me,H.name),Te.set(H,De))}function Ae(H,me){let De=c.get(me).get(H);l.get(me)!==De&&(s.uniformBlockBinding(me,De,H.__bindingPointIndex),l.set(me,De))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,de={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,M=null,y=null,N=null,C=null,E=new et(0,0,0),U=0,S=!1,T=null,D=null,k=null,V=null,$=null,we.set(0,0,s.canvas.width,s.canvas.height),Ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:W,bindFramebuffer:j,drawBuffers:B,useProgram:Q,setBlending:G,setMaterial:J,setFlipSided:ie,setCullFace:re,setLineWidth:pe,setPolygonOffset:le,setScissorTest:ve,activeTexture:Ce,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:X,texImage2D:ke,texImage3D:_e,updateUBOMapping:ze,uniformBlockBinding:Ae,texStorage2D:be,texStorage3D:Le,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:se,compressedTexSubImage3D:Ue,scissor:Ie,viewport:Ge,reset:$e}}function Pg(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return f?new OffscreenCanvas(R,b):mr("canvas")}function g(R,b,X){let te=1,oe=Fe(R);if((oe.width>X||oe.height>X)&&(te=X/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let se=Math.floor(te*oe.width),Ue=Math.floor(te*oe.height);u===void 0&&(u=_(se,Ue));let be=b?_(se,Ue):u;return be.width=se,be.height=Ue,be.getContext("2d").drawImage(R,0,0,se,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+se+"x"+Ue+")."),be}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,b,X,te,oe=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=b;if(b===s.RED&&(X===s.FLOAT&&(se=s.R32F),X===s.HALF_FLOAT&&(se=s.R16F),X===s.UNSIGNED_BYTE&&(se=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(se=s.R8UI),X===s.UNSIGNED_SHORT&&(se=s.R16UI),X===s.UNSIGNED_INT&&(se=s.R32UI),X===s.BYTE&&(se=s.R8I),X===s.SHORT&&(se=s.R16I),X===s.INT&&(se=s.R32I)),b===s.RG&&(X===s.FLOAT&&(se=s.RG32F),X===s.HALF_FLOAT&&(se=s.RG16F),X===s.UNSIGNED_BYTE&&(se=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(se=s.RG8UI),X===s.UNSIGNED_SHORT&&(se=s.RG16UI),X===s.UNSIGNED_INT&&(se=s.RG32UI),X===s.BYTE&&(se=s.RG8I),X===s.SHORT&&(se=s.RG16I),X===s.INT&&(se=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(se=s.RGB8UI),X===s.UNSIGNED_SHORT&&(se=s.RGB16UI),X===s.UNSIGNED_INT&&(se=s.RGB32UI),X===s.BYTE&&(se=s.RGB8I),X===s.SHORT&&(se=s.RGB16I),X===s.INT&&(se=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),X===s.UNSIGNED_INT&&(se=s.RGBA32UI),X===s.BYTE&&(se=s.RGBA8I),X===s.SHORT&&(se=s.RGBA16I),X===s.INT&&(se=s.RGBA32I)),b===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),b===s.RGBA){let Ue=oe?fr:ot.getTransfer(te);X===s.FLOAT&&(se=s.RGBA32F),X===s.HALF_FLOAT&&(se=s.RGBA16F),X===s.UNSIGNED_BYTE&&(se=Ue===ft?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(R,b){let X;return R?b===null||b===Di||b===Gs?X=s.DEPTH24_STENCIL8:b===Hn?X=s.DEPTH32F_STENCIL8:b===Vs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Di||b===Gs?X=s.DEPTH_COMPONENT24:b===Hn?X=s.DEPTH_COMPONENT32F:b===Vs&&(X=s.DEPTH_COMPONENT16),X}function N(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=R.target;b.removeEventListener("dispose",C),U(b),b.isVideoTexture&&h.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),T(b)}function U(R){let b=n.get(R);if(b.__webglInit===void 0)return;let X=R.source,te=d.get(X);if(te){let oe=te[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(R),Object.keys(te).length===0&&d.delete(X)}n.remove(R)}function S(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let X=R.source,te=d.get(X);delete te[b.__cacheKey],o.memory.textures--}function T(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let oe=0;oe<b.__webglFramebuffer[te].length;oe++)s.deleteFramebuffer(b.__webglFramebuffer[te][oe]);else s.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)s.deleteFramebuffer(b.__webglFramebuffer[te]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=R.textures;for(let te=0,oe=X.length;te<oe;te++){let se=n.get(X[te]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(X[te])}n.remove(R)}let D=0;function k(){D=0}function V(){let R=D;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),D+=1,R}function $(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function K(R,b){let X=n.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function z(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){w(X,R,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function Z(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){w(X,R,b);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function O(R,b){let X=n.get(R);if(R.version>0&&X.__version!==R.version){L(X,R,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}let ce={[ko]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[zo]:s.MIRRORED_REPEAT},de={[en]:s.NEAREST,[uu]:s.NEAREST_MIPMAP_NEAREST,[Wr]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[wa]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},fe={[mu]:s.NEVER,[Mu]:s.ALWAYS,[_u]:s.LESS,[wc]:s.LEQUAL,[gu]:s.EQUAL,[vu]:s.GEQUAL,[xu]:s.GREATER,[yu]:s.NOTEQUAL};function Me(R,b){if(b.type===Hn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===wa||b.magFilter===Wr||b.magFilter===Li||b.minFilter===Rn||b.minFilter===wa||b.minFilter===Wr||b.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ce[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ce[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ce[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,de[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,de[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==Wr&&b.minFilter!==Li||b.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function we(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));let te=b.source,oe=d.get(te);oe===void 0&&(oe={},d.set(te,oe));let se=$(b);if(se!==R.__cacheKey){oe[se]===void 0&&(oe[se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[se].usedTimes++;let Ue=oe[R.__cacheKey];Ue!==void 0&&(oe[R.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(b)),R.__cacheKey=se,R.__webglTexture=oe[se].texture}return X}function Ne(R,b,X){return Math.floor(Math.floor(R/X)/b)}function x(R,b,X,te){let se=R.updateRanges;if(se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,X,te,b.data);else{se.sort((_e,Ie)=>_e.start-Ie.start);let Ue=0;for(let _e=1;_e<se.length;_e++){let Ie=se[Ue],Ge=se[_e],ze=Ie.start+Ie.count,Ae=Ne(Ge.start,b.width,4),$e=Ne(Ie.start,b.width,4);Ge.start<=ze+1&&Ae===$e&&Ne(Ge.start+Ge.count-1,b.width,4)===Ae?Ie.count=Math.max(Ie.count,Ge.start+Ge.count-Ie.start):(++Ue,se[Ue]=Ge)}se.length=Ue+1;let be=s.getParameter(s.UNPACK_ROW_LENGTH),Le=s.getParameter(s.UNPACK_SKIP_PIXELS),ke=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let _e=0,Ie=se.length;_e<Ie;_e++){let Ge=se[_e],ze=Math.floor(Ge.start/4),Ae=Math.ceil(Ge.count/4),$e=ze%b.width,H=Math.floor(ze/b.width),me=Ae,Te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,$e,H,me,Te,X,te,b.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,be),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,ke)}}function w(R,b,X){let te=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=s.TEXTURE_3D);let oe=we(R,b),se=b.source;t.bindTexture(te,R.__webglTexture,s.TEXTURE0+X);let Ue=n.get(se);if(se.version!==Ue.__version||oe===!0){t.activeTexture(s.TEXTURE0+X);let be=ot.getPrimaries(ot.workingColorSpace),Le=b.colorSpace===fi?null:ot.getPrimaries(b.colorSpace),ke=b.colorSpace===fi||be===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let _e=g(b.image,!1,i.maxTextureSize);_e=Ce(b,_e);let Ie=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),ze=M(b.internalFormat,Ie,Ge,b.colorSpace,b.isVideoTexture);Me(te,b);let Ae,$e=b.mipmaps,H=b.isVideoTexture!==!0,me=Ue.__version===void 0||oe===!0,Te=se.dataReady,De=N(b,_e);if(b.isDepthTexture)ze=y(b.format===Hs,b.type),me&&(H?t.texStorage2D(s.TEXTURE_2D,1,ze,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,ze,_e.width,_e.height,0,Ie,Ge,null));else if(b.isDataTexture)if($e.length>0){H&&me&&t.texStorage2D(s.TEXTURE_2D,De,ze,$e[0].width,$e[0].height);for(let xe=0,ue=$e.length;xe<ue;xe++)Ae=$e[xe],H?Te&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ie,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,xe,ze,Ae.width,Ae.height,0,Ie,Ge,Ae.data);b.generateMipmaps=!1}else H?(me&&t.texStorage2D(s.TEXTURE_2D,De,ze,_e.width,_e.height),Te&&x(b,_e,Ie,Ge)):t.texImage2D(s.TEXTURE_2D,0,ze,_e.width,_e.height,0,Ie,Ge,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){H&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,ze,$e[0].width,$e[0].height,_e.depth);for(let xe=0,ue=$e.length;xe<ue;xe++)if(Ae=$e[xe],b.format!==rn)if(Ie!==null)if(H){if(Te)if(b.layerUpdates.size>0){let Be=Lc(Ae.width,Ae.height,b.format,b.type);for(let Ze of b.layerUpdates){let mt=Ae.data.subarray(Ze*Be/Ae.data.BYTES_PER_ELEMENT,(Ze+1)*Be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,Ze,Ae.width,Ae.height,1,Ie,mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,_e.depth,Ie,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,ze,Ae.width,Ae.height,_e.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,_e.depth,Ie,Ge,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,ze,Ae.width,Ae.height,_e.depth,0,Ie,Ge,Ae.data)}else{H&&me&&t.texStorage2D(s.TEXTURE_2D,De,ze,$e[0].width,$e[0].height);for(let xe=0,ue=$e.length;xe<ue;xe++)Ae=$e[xe],b.format!==rn?Ie!==null?H?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ie,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Te&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,Ie,Ge,Ae.data):t.texImage2D(s.TEXTURE_2D,xe,ze,Ae.width,Ae.height,0,Ie,Ge,Ae.data)}else if(b.isDataArrayTexture)if(H){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,ze,_e.width,_e.height,_e.depth),Te)if(b.layerUpdates.size>0){let xe=Lc(_e.width,_e.height,b.format,b.type);for(let ue of b.layerUpdates){let Be=_e.data.subarray(ue*xe/_e.data.BYTES_PER_ELEMENT,(ue+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,_e.width,_e.height,1,Ie,Ge,Be)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ie,Ge,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,_e.width,_e.height,_e.depth,0,Ie,Ge,_e.data);else if(b.isData3DTexture)H?(me&&t.texStorage3D(s.TEXTURE_3D,De,ze,_e.width,_e.height,_e.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ie,Ge,_e.data)):t.texImage3D(s.TEXTURE_3D,0,ze,_e.width,_e.height,_e.depth,0,Ie,Ge,_e.data);else if(b.isFramebufferTexture){if(me)if(H)t.texStorage2D(s.TEXTURE_2D,De,ze,_e.width,_e.height);else{let xe=_e.width,ue=_e.height;for(let Be=0;Be<De;Be++)t.texImage2D(s.TEXTURE_2D,Be,ze,xe,ue,0,Ie,Ge,null),xe>>=1,ue>>=1}}else if($e.length>0){if(H&&me){let xe=Fe($e[0]);t.texStorage2D(s.TEXTURE_2D,De,ze,xe.width,xe.height)}for(let xe=0,ue=$e.length;xe<ue;xe++)Ae=$e[xe],H?Te&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ie,Ge,Ae):t.texImage2D(s.TEXTURE_2D,xe,ze,Ie,Ge,Ae);b.generateMipmaps=!1}else if(H){if(me){let xe=Fe(_e);t.texStorage2D(s.TEXTURE_2D,De,ze,xe.width,xe.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Ge,_e)}else t.texImage2D(s.TEXTURE_2D,0,ze,Ie,Ge,_e);m(b)&&p(te),Ue.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function L(R,b,X){if(b.image.length!==6)return;let te=we(R,b),oe=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let se=n.get(oe);if(oe.version!==se.__version||te===!0){t.activeTexture(s.TEXTURE0+X);let Ue=ot.getPrimaries(ot.workingColorSpace),be=b.colorSpace===fi?null:ot.getPrimaries(b.colorSpace),Le=b.colorSpace===fi||Ue===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ke=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,Ie=[];for(let ue=0;ue<6;ue++)!ke&&!_e?Ie[ue]=g(b.image[ue],!0,i.maxCubemapSize):Ie[ue]=_e?b.image[ue].image:b.image[ue],Ie[ue]=Ce(b,Ie[ue]);let Ge=Ie[0],ze=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),$e=M(b.internalFormat,ze,Ae,b.colorSpace),H=b.isVideoTexture!==!0,me=se.__version===void 0||te===!0,Te=oe.dataReady,De=N(b,Ge);Me(s.TEXTURE_CUBE_MAP,b);let xe;if(ke){H&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,$e,Ge.width,Ge.height);for(let ue=0;ue<6;ue++){xe=Ie[ue].mipmaps;for(let Be=0;Be<xe.length;Be++){let Ze=xe[Be];b.format!==rn?ze!==null?H?Te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Ze.width,Ze.height,ze,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,$e,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Ze.width,Ze.height,ze,Ae,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,$e,Ze.width,Ze.height,0,ze,Ae,Ze.data)}}}else{if(xe=b.mipmaps,H&&me){xe.length>0&&De++;let ue=Fe(Ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,$e,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(_e){H?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie[ue].width,Ie[ue].height,ze,Ae,Ie[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,Ie[ue].width,Ie[ue].height,0,ze,Ae,Ie[ue].data);for(let Be=0;Be<xe.length;Be++){let mt=xe[Be].image[ue].image;H?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,mt.width,mt.height,ze,Ae,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,$e,mt.width,mt.height,0,ze,Ae,mt.data)}}else{H?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze,Ae,Ie[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,ze,Ae,Ie[ue]);for(let Be=0;Be<xe.length;Be++){let Ze=xe[Be];H?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,ze,Ae,Ze.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,$e,ze,Ae,Ze.image[ue])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),se.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function W(R,b,X,te,oe,se){let Ue=r.convert(X.format,X.colorSpace),be=r.convert(X.type),Le=M(X.internalFormat,Ue,be,X.colorSpace),ke=n.get(b),_e=n.get(X);if(_e.__renderTarget=b,!ke.__hasExternalTextures){let Ie=Math.max(1,b.width>>se),Ge=Math.max(1,b.height>>se);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,Le,Ie,Ge,b.depth,0,Ue,be,null):t.texImage2D(oe,se,Le,Ie,Ge,0,Ue,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),le(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,oe,_e.__webglTexture,0,pe(b)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,oe,_e.__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function j(R,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let te=b.depthTexture,oe=te&&te.isDepthTexture?te.type:null,se=y(b.stencilBuffer,oe),Ue=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=pe(b);le(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,se,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,se,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,se,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,R)}else{let te=b.textures;for(let oe=0;oe<te.length;oe++){let se=te[oe],Ue=r.convert(se.format,se.colorSpace),be=r.convert(se.type),Le=M(se.internalFormat,Ue,be,se.colorSpace),ke=pe(b);X&&le(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Le,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,Le,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Le,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let oe=te.__webglTexture,se=pe(b);if(b.depthTexture.format===Rs)le(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(b.depthTexture.format===Hs)le(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Q(R){let b=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=te}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let te=R.texture.mipmaps;te&&te.length>0?B(b.__webglFramebuffer[0],R):B(b.__webglFramebuffer,R)}else if(X){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=s.createRenderbuffer(),j(b.__webglDepthbuffer[te],R,!1);else{let oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,se)}}else{let te=R.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),j(b.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,se)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(R,b,X){let te=n.get(R);b!==void 0&&W(te.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Q(R)}function I(R){let b=R.texture,X=n.get(R),te=n.get(b);R.addEventListener("dispose",E);let oe=R.textures,se=R.isWebGLCubeRenderTarget===!0,Ue=oe.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=b.version,o.memory.textures++),se){X.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[be]=[];for(let Le=0;Le<b.mipmaps.length;Le++)X.__webglFramebuffer[be][Le]=s.createFramebuffer()}else X.__webglFramebuffer[be]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)X.__webglFramebuffer[be]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let be=0,Le=oe.length;be<Le;be++){let ke=n.get(oe[be]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&le(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let be=0;be<oe.length;be++){let Le=oe[be];X.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[be]);let ke=r.convert(Le.format,Le.colorSpace),_e=r.convert(Le.type),Ie=M(Le.internalFormat,ke,_e,Le.colorSpace,R.isXRRenderTarget===!0),Ge=pe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Ie,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,X.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),j(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(se){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),Me(s.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let Le=0;Le<b.mipmaps.length;Le++)W(X.__webglFramebuffer[be][Le],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Le);else W(X.__webglFramebuffer[be],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,Le=oe.length;be<Le;be++){let ke=oe[be],_e=n.get(ke),Ie=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ie=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ie,_e.__webglTexture),Me(Ie,ke),W(X.__webglFramebuffer,R,ke,s.COLOR_ATTACHMENT0+be,Ie,0),m(ke)&&p(Ie)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,te.__webglTexture),Me(be,b),b.mipmaps&&b.mipmaps.length>0)for(let Le=0;Le<b.mipmaps.length;Le++)W(X.__webglFramebuffer[Le],R,b,s.COLOR_ATTACHMENT0,be,Le);else W(X.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,be,0);m(b)&&p(be),t.unbindTexture()}R.depthBuffer&&Q(R)}function G(R){let b=R.textures;for(let X=0,te=b.length;X<te;X++){let oe=b[X];if(m(oe)){let se=v(R),Ue=n.get(oe).__webglTexture;t.bindTexture(se,Ue),p(se),t.unbindTexture()}}}let J=[],ie=[];function re(R){if(R.samples>0){if(le(R)===!1){let b=R.textures,X=R.width,te=R.height,oe=s.COLOR_BUFFER_BIT,se=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(R),be=b.length>1;if(be)for(let ke=0;ke<b.length;ke++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Le=R.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ke=0;ke<b.length;ke++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[ke]);let _e=n.get(b[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,X,te,0,0,X,te,oe,s.NEAREST),l===!0&&(J.length=0,ie.length=0,J.push(s.COLOR_ATTACHMENT0+ke),R.depthBuffer&&R.resolveDepthBuffer===!1&&(J.push(se),ie.push(se),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let ke=0;ke<b.length;ke++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[ke]);let _e=n.get(b[ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pe(R){return Math.min(i.maxSamples,R.samples)}function le(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ce(R,b){let X=R.colorSpace,te=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Zi&&X!==fi&&(ot.getTransfer(X)===ft?(te!==rn||oe!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=W,this.useMultisampledRTT=le}function Ig(s,e){function t(n,i=fi){let r,o=ot.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Ea)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return s.BYTE;if(n===gc)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===Aa)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Ni)return s.HALF_FLOAT;if(n===vc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===rn)return s.RGBA;if(n===Rs)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===bc)return s.RED;if(n===Ra)return s.RED_INTEGER;if(n===Sc)return s.RG;if(n===Pa)return s.RG_INTEGER;if(n===Ia)return s.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===$r)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Ba||n===Oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Ba)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=typeof XRWebGLBinding<"u",m=new Xc,p={},v=t.getContextAttributes(),M=null,y=null,N=[],C=[],E=new Se,U=null,S=new Bt;S.viewport=new dt;let T=new Bt;T.viewport=new dt;let D=[S,T],k=new pa,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let L=N[w];return L===void 0&&(L=new Ns,N[w]=L),L.getTargetRaySpace()},this.getControllerGrip=function(w){let L=N[w];return L===void 0&&(L=new Ns,N[w]=L),L.getGripSpace()},this.getHand=function(w){let L=N[w];return L===void 0&&(L=new Ns,N[w]=L),L.getHandSpace()};function K(w){let L=C.indexOf(w.inputSource);if(L===-1)return;let W=N[L];W!==void 0&&(W.update(w.inputSource,w.frame,c||o),W.dispatchEvent({type:w.type,data:w.inputSource}))}function z(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let w=0;w<N.length;w++){let L=C[w];L!==null&&(C[w]=null,N[w].disconnect(L))}V=null,$=null,m.reset();for(let w in p)delete p[w];e.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,x.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(w){if(i=w,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,j=null,B=null;v.depth&&(B=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=v.stencil?Hs:Rs,j=v.stencil?Gs:Di);let Q={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Q),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vn(d.textureWidth,d.textureHeight,{format:rn,type:Dn,depthTexture:new Tr(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,W),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),x.setContext(i),x.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(w){for(let L=0;L<w.removed.length;L++){let W=w.removed[L],j=C.indexOf(W);j>=0&&(C[j]=null,N[j].disconnect(W))}for(let L=0;L<w.added.length;L++){let W=w.added[L],j=C.indexOf(W);if(j===-1){for(let Q=0;Q<N.length;Q++)if(Q>=C.length){C.push(W),j=Q;break}else if(C[Q]===null){C[Q]=W,j=Q;break}if(j===-1)break}let B=N[j];B&&B.connect(W)}}let O=new P,ce=new P;function de(w,L,W){O.setFromMatrixPosition(L.matrixWorld),ce.setFromMatrixPosition(W.matrixWorld);let j=O.distanceTo(ce),B=L.projectionMatrix.elements,Q=W.projectionMatrix.elements,ye=B[14]/(B[10]-1),I=B[14]/(B[10]+1),G=(B[9]+1)/B[5],J=(B[9]-1)/B[5],ie=(B[8]-1)/B[0],re=(Q[8]+1)/Q[0],pe=ye*ie,le=ye*re,ve=j/(-ie+re),Ce=ve*-ie;if(L.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Ce),w.translateZ(ve),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),B[10]===-1)w.projectionMatrix.copy(L.projectionMatrix),w.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let Fe=ye+ve,R=I+ve,b=pe-Ce,X=le+(j-Ce),te=G*I/R*Fe,oe=J*I/R*Fe;w.projectionMatrix.makePerspective(b,X,te,oe,Fe,R),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function fe(w,L){L===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(L.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(i===null)return;let L=w.near,W=w.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(W=m.depthFar)),k.near=T.near=S.near=L,k.far=T.far=S.far=W,(V!==k.near||$!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,$=k.far),k.layers.mask=w.layers.mask|6,S.layers.mask=k.layers.mask&3,T.layers.mask=k.layers.mask&5;let j=w.parent,B=k.cameras;fe(k,j);for(let Q=0;Q<B.length;Q++)fe(B[Q],j);B.length===2?de(k,S,T):k.projectionMatrix.copy(S.projectionMatrix),Me(w,k,j)};function Me(w,L,W){W===null?w.matrix.copy(L.matrixWorld):(w.matrix.copy(W.matrixWorld),w.matrix.invert(),w.matrix.multiply(L.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(L.projectionMatrix),w.projectionMatrixInverse.copy(L.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Go*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(w){l=w,d!==null&&(d.fixedFoveation=w),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=w)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(w){return p[w]};let we=null;function Ne(w,L){if(h=L.getViewerPose(c||o),_=L,h!==null){let W=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let j=!1;W.length!==k.cameras.length&&(k.cameras.length=0,j=!0);for(let I=0;I<W.length;I++){let G=W[I],J=null;if(f!==null)J=f.getViewport(G);else{let re=u.getViewSubImage(d,G);J=re.viewport,I===0&&(e.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(y))}let ie=D[I];ie===void 0&&(ie=new Bt,ie.layers.enable(I),ie.viewport=new dt,D[I]=ie),ie.matrix.fromArray(G.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(G.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(J.x,J.y,J.width,J.height),I===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),j===!0&&k.cameras.push(ie)}let B=i.enabledFeatures;if(B&&B.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let I=u.getDepthInformation(W[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(B&&B.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<W.length;I++){let G=W[I].camera;if(G){let J=p[G];J||(J=new wr,p[G]=J);let ie=u.getCameraImage(G);J.sourceTexture=ie}}}}for(let W=0;W<N.length;W++){let j=C[W],B=N[W];j!==null&&B!==void 0&&B.update(j,L,c||o)}we&&we(w,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),_=null}let x=new ed;x.setAnimationLoop(Ne),this.setAnimationLoop=function(w){we=w},this.dispose=function(){}}},os=new Pn,Ng=new ut;function Fg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(os)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ug(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function c(v,M){let y=i[v.id];y===void 0&&(_(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let N=M.program;n.updateUBOMapping(v,N);let C=e.render.frame;r[v.id]!==C&&(d(v),r[v.id]=C)}function h(v){let M=u();v.__bindingPointIndex=M;let y=s.createBuffer(),N=v.__size,C=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,N,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=i[v.id],y=v.uniforms,N=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let C=0,E=y.length;C<E;C++){let U=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,T=U.length;S<T;S++){let D=U[S];if(f(D,C,S,N)===!0){let k=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],$=0;for(let K=0;K<V.length;K++){let z=V[K],Z=g(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,k+$,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,$),$+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,M,y,N){let C=v.value,E=M+"_"+y;if(N[E]===void 0)return typeof C=="number"||typeof C=="boolean"?N[E]=C:N[E]=C.clone(),!0;{let U=N[E];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return N[E]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function _(v){let M=v.uniforms,y=0,N=16;for(let E=0,U=M.length;E<U;E++){let S=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,D=S.length;T<D;T++){let k=S[T],V=Array.isArray(k.value)?k.value:[k.value];for(let $=0,K=V.length;$<K;$++){let z=V[$],Z=g(z),O=y%N,ce=O%Z.boundary,de=O+ce;y+=ce,de!==0&&N-de<Z.storage&&(y+=N-de),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=Z.storage}}}let C=y%N;return C>0&&(y+=N-C),v.__size=y,v.__cache={},this}function g(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var cl=class{constructor(e={}){let{canvas:t=bu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,N=!1;this._outputColorSpace=fn;let C=0,E=0,U=null,S=-1,T=null,D=new dt,k=new dt,V=null,$=new et(0),K=0,z=t.width,Z=t.height,O=1,ce=null,de=null,fe=new dt(0,0,z,Z),Me=new dt(0,0,z,Z),we=!1,Ne=new Fs,x=!1,w=!1,L=new ut,W=new P,j=new dt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ye(){return U===null?O:1}let I=n;function G(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let q="webgl2";if(I=G(q,A),I===null)throw G(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let J,ie,re,pe,le,ve,Ce,Fe,R,b,X,te,oe,se,Ue,be,Le,ke,_e,Ie,Ge,ze,Ae,$e;function H(){J=new e_(I),J.init(),ze=new Ig(I,J),ie=new Y0(I,J,e,ze),re=new Rg(I,J),ie.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),pe=new i_(I),le=new _g,ve=new Pg(I,J,re,le,ie,ze,pe),Ce=new Z0(y),Fe=new Q0(y),R=new cp(I),Ae=new X0(I,R),b=new t_(I,R,pe,Ae),X=new r_(I,b,R,pe),_e=new s_(I,ie,ve),be=new $0(le),te=new mg(y,Ce,Fe,J,ie,Ae,be),oe=new Fg(y,le),se=new xg,Ue=new Tg(J),ke=new W0(y,Ce,Fe,re,X,f,l),Le=new Eg(y,X,ie),$e=new Ug(I,pe,ie,re),Ie=new q0(I,J,pe),Ge=new n_(I,J,pe),pe.programs=te.programs,y.capabilities=ie,y.extensions=J,y.properties=le,y.renderLists=se,y.shadowMap=Le,y.state=re,y.info=pe}H();let me=new qc(y,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(z,Z,!1))},this.getSize=function(A){return A.set(z,Z)},this.setSize=function(A,q,ee=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,Z=q,t.width=Math.floor(A*O),t.height=Math.floor(q*O),ee===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(z*O,Z*O).floor()},this.setDrawingBufferSize=function(A,q,ee){z=A,Z=q,O=ee,t.width=Math.floor(A*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,q,ee,ne){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,q,ee,ne),re.viewport(D.copy(fe).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Me)},this.setScissor=function(A,q,ee,ne){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,q,ee,ne),re.scissor(k.copy(Me).multiplyScalar(O).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){re.setScissorTest(we=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ee=!0){let ne=0;if(A){let Y=!1;if(U!==null){let ge=U.texture.format;Y=ge===Ia||ge===Pa||ge===Ra}if(Y){let ge=U.texture.type,Ee=ge===Dn||ge===Di||ge===Vs||ge===Gs||ge===Ea||ge===Ca,Oe=ke.getClearColor(),Re=ke.getClearAlpha(),We=Oe.r,qe=Oe.g,Ve=Oe.b;Ee?(_[0]=We,_[1]=qe,_[2]=Ve,_[3]=Re,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=We,g[1]=qe,g[2]=Ve,g[3]=Re,I.clearBufferiv(I.COLOR,0,g))}else ne|=I.COLOR_BUFFER_BIT}q&&(ne|=I.DEPTH_BUFFER_BIT),ee&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke.dispose(),se.dispose(),Ue.dispose(),le.dispose(),Ce.dispose(),Fe.dispose(),X.dispose(),Ae.dispose(),$e.dispose(),te.dispose(),me.dispose(),me.removeEventListener("sessionstart",je),me.removeEventListener("sessionend",At),qt.stop()};function Te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let A=pe.autoReset,q=Le.enabled,ee=Le.autoUpdate,ne=Le.needsUpdate,Y=Le.type;H(),pe.autoReset=A,Le.enabled=q,Le.autoUpdate=ee,Le.needsUpdate=ne,Le.type=Y}function xe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let q=A.target;q.removeEventListener("dispose",ue),Be(q)}function Be(A){Ze(A),le.remove(A)}function Ze(A){let q=le.get(A).programs;q!==void 0&&(q.forEach(function(ee){te.releaseProgram(ee)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ee,ne,Y,ge){q===null&&(q=B);let Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,Oe=kn(A,q,ee,ne,Y);re.setMaterial(ne,Ee);let Re=ee.index,We=1;if(ne.wireframe===!0){if(Re=b.getWireframeAttribute(ee),Re===void 0)return;We=2}let qe=ee.drawRange,Ve=ee.attributes.position,it=qe.start*We,ht=(qe.start+qe.count)*We;ge!==null&&(it=Math.max(it,ge.start*We),ht=Math.min(ht,(ge.start+ge.count)*We)),Re!==null?(it=Math.max(it,0),ht=Math.min(ht,Re.count)):Ve!=null&&(it=Math.max(it,0),ht=Math.min(ht,Ve.count));let yt=ht-it;if(yt<0||yt===1/0)return;Ae.setup(Y,ne,Oe,ee,Re);let _t,gt=Ie;if(Re!==null&&(_t=R.get(Re),gt=Ge,gt.setIndex(_t)),Y.isMesh)ne.wireframe===!0?(re.setLineWidth(ne.wireframeLinewidth*ye()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(Y.isLine){let Xe=ne.linewidth;Xe===void 0&&(Xe=1),re.setLineWidth(Xe*ye()),Y.isLineSegments?gt.setMode(I.LINES):Y.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else Y.isPoints?gt.setMode(I.POINTS):Y.isSprite&&gt.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xe=Y._multiDrawStarts,Mt=Y._multiDrawCounts,ct=Y._multiDrawCount,cn=Re?R.get(Re).bytesPerElement:1,ms=le.get(ne).currentProgram.getUniforms();for(let hn=0;hn<ct;hn++)ms.setValue(I,"_gl_DrawID",hn),gt.render(Xe[hn]/cn,Mt[hn])}else if(Y.isInstancedMesh)gt.renderInstances(it,yt,Y.count);else if(ee.isInstancedBufferGeometry){let Xe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Mt=Math.min(ee.instanceCount,Xe);gt.renderInstances(it,yt,Mt)}else gt.render(it,yt)};function mt(A,q,ee){A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,on(A,q,ee),A.side=ri,A.needsUpdate=!0,on(A,q,ee),A.side=Tt):on(A,q,ee)}this.compile=function(A,q,ee=null){ee===null&&(ee=A),p=Ue.get(ee),p.init(q),M.push(p),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==ee&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ne=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let Oe=ge[Ee];mt(Oe,ee,Y),ne.add(Oe)}else mt(ge,ee,Y),ne.add(ge)}),p=M.pop(),ne},this.compileAsync=function(A,q,ee=null){let ne=this.compile(A,q,ee);return new Promise(Y=>{function ge(){if(ne.forEach(function(Ee){le.get(Ee).currentProgram.isReady()&&ne.delete(Ee)}),ne.size===0){Y(A);return}setTimeout(ge,10)}J.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ae=null;function Ye(A){ae&&ae(A)}function je(){qt.stop()}function At(){qt.start()}let qt=new ed;qt.setAnimationLoop(Ye),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){ae=A,me.setAnimationLoop(A),A===null?qt.stop():qt.start()},me.addEventListener("sessionstart",je),me.addEventListener("sessionend",At),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(q),q=me.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,q,U),p=Ue.get(A,M.length),p.init(q),M.push(p),L.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ne.setFromProjectionMatrix(L,Cn,q.reversedDepth),w=this.localClippingEnabled,x=be.init(this.clippingPlanes,w),m=se.get(A,v.length),m.init(),v.push(m),me.enabled===!0&&me.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&Bn(ge,q,-1/0,y.sortObjects)}Bn(A,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,de),Q=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Q&&ke.addToRenderList(m,A),this.info.render.frame++,x===!0&&be.beginShadows();let ee=p.state.shadowsArray;Le.render(ee,A,q),x===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let ge=q.cameras;if(Y.length>0)for(let Ee=0,Oe=ge.length;Ee<Oe;Ee++){let Re=ge[Ee];On(ne,Y,A,Re)}Q&&ke.render(A);for(let Ee=0,Oe=ge.length;Ee<Oe;Ee++){let Re=ge[Ee];$n(m,A,Re,Re.viewport)}}else Y.length>0&&On(ne,Y,A,q),Q&&ke.render(A),$n(m,A,q);U!==null&&E===0&&(ve.updateMultisampleRenderTarget(U),ve.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(y,A,q),Ae.resetDefaultState(),S=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],x===!0&&be.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Bn(A,q,ee,ne){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ne.intersectsSprite(A)){ne&&j.setFromMatrixPosition(A.matrixWorld).applyMatrix4(L);let Ee=X.update(A),Oe=A.material;Oe.visible&&m.push(A,Ee,Oe,ee,j.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ne.intersectsObject(A))){let Ee=X.update(A),Oe=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),j.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),j.copy(Ee.boundingSphere.center)),j.applyMatrix4(A.matrixWorld).applyMatrix4(L)),Array.isArray(Oe)){let Re=Ee.groups;for(let We=0,qe=Re.length;We<qe;We++){let Ve=Re[We],it=Oe[Ve.materialIndex];it&&it.visible&&m.push(A,Ee,it,ee,j.z,Ve)}}else Oe.visible&&m.push(A,Ee,Oe,ee,j.z,null)}}let ge=A.children;for(let Ee=0,Oe=ge.length;Ee<Oe;Ee++)Bn(ge[Ee],q,ee,ne)}function $n(A,q,ee,ne){let Y=A.opaque,ge=A.transmissive,Ee=A.transparent;p.setupLightsView(ee),x===!0&&be.setGlobalState(y.clippingPlanes,ee),ne&&re.viewport(D.copy(ne)),Y.length>0&&Zn(Y,q,ee),ge.length>0&&Zn(ge,q,ee),Ee.length>0&&Zn(Ee,q,ee),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function On(A,q,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Vn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ni:Dn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ne.id],Ee=ne.viewport||D;ge.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget(),Re=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor($),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Q&&ke.render(ee);let qe=y.toneMapping;y.toneMapping=di;let Ve=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),x===!0&&be.setGlobalState(y.clippingPlanes,ne),Zn(A,ee,ne),ve.updateMultisampleRenderTarget(ge),ve.updateRenderTargetMipmap(ge),J.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ht=0,yt=q.length;ht<yt;ht++){let _t=q[ht],gt=_t.object,Xe=_t.geometry,Mt=_t.material,ct=_t.group;if(Mt.side===Tt&&gt.layers.test(ne.layers)){let cn=Mt.side;Mt.side=Jt,Mt.needsUpdate=!0,Sn(gt,ee,ne,Xe,Mt,ct),Mt.side=cn,Mt.needsUpdate=!0,it=!0}}it===!0&&(ve.updateMultisampleRenderTarget(ge),ve.updateRenderTargetMipmap(ge))}y.setRenderTarget(Oe,Re,We),y.setClearColor($,K),Ve!==void 0&&(ne.viewport=Ve),y.toneMapping=qe}function Zn(A,q,ee){let ne=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ge=A.length;Y<ge;Y++){let Ee=A[Y],Oe=Ee.object,Re=Ee.geometry,We=Ee.group,qe=Ee.material;qe.allowOverride===!0&&ne!==null&&(qe=ne),Oe.layers.test(ee.layers)&&Sn(Oe,q,ee,Re,qe,We)}}function Sn(A,q,ee,ne,Y,ge){A.onBeforeRender(y,q,ee,ne,Y,ge),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(y,q,ee,ne,A,ge),Y.transparent===!0&&Y.side===Tt&&Y.forceSinglePass===!1?(Y.side=Jt,Y.needsUpdate=!0,y.renderBufferDirect(ee,q,ne,Y,A,ge),Y.side=ri,Y.needsUpdate=!0,y.renderBufferDirect(ee,q,ne,Y,A,ge),Y.side=Tt):y.renderBufferDirect(ee,q,ne,Y,A,ge),A.onAfterRender(y,q,ee,ne,Y,ge)}function on(A,q,ee){q.isScene!==!0&&(q=B);let ne=le.get(A),Y=p.state.lights,ge=p.state.shadowsArray,Ee=Y.state.version,Oe=te.getParameters(A,Y.state,ge,q,ee),Re=te.getProgramCacheKey(Oe),We=ne.programs;ne.environment=A.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(A.isMeshStandardMaterial?Fe:Ce).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",ue),We=new Map,ne.programs=We);let qe=We.get(Re);if(qe!==void 0){if(ne.currentProgram===qe&&ne.lightsStateVersion===Ee)return ln(A,Oe),qe}else Oe.uniforms=te.getUniforms(A),A.onBeforeCompile(Oe,y),qe=te.acquireProgram(Oe,Re),We.set(Re,qe),ne.uniforms=Oe.uniforms;let Ve=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=be.uniform),ln(A,Oe),ne.needsLights=ki(A),ne.lightsStateVersion=Ee,ne.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.lightProbe.value=Y.state.probe,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.directionalShadowMap.value=Y.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotShadowMap.value=Y.state.spotShadowMap,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMap.value=Y.state.pointShadowMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=qe,ne.uniformsList=null,qe}function an(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Ys.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function ln(A,q){let ee=le.get(A);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function kn(A,q,ee,ne,Y){q.isScene!==!0&&(q=B),ve.resetTextureUnits();let ge=q.fog,Ee=ne.isMeshStandardMaterial?q.environment:null,Oe=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Zi,Re=(ne.isMeshStandardMaterial?Fe:Ce).get(ne.envMap||Ee),We=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,qe=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ve=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,ht=!!ee.morphAttributes.color,yt=di;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(yt=y.toneMapping);let _t=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gt=_t!==void 0?_t.length:0,Xe=le.get(ne),Mt=p.state.lights;if(x===!0&&(w===!0||A!==T)){let Yt=A===T&&ne.id===S;be.setState(ne,A,Yt)}let ct=!1;ne.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Mt.state.version||Xe.outputColorSpace!==Oe||Y.isBatchedMesh&&Xe.batching===!1||!Y.isBatchedMesh&&Xe.batching===!0||Y.isBatchedMesh&&Xe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xe.instancing===!1||!Y.isInstancedMesh&&Xe.instancing===!0||Y.isSkinnedMesh&&Xe.skinning===!1||!Y.isSkinnedMesh&&Xe.skinning===!0||Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null||Xe.envMap!==Re||ne.fog===!0&&Xe.fog!==ge||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==be.numPlanes||Xe.numIntersection!==be.numIntersection)||Xe.vertexAlphas!==We||Xe.vertexTangents!==qe||Xe.morphTargets!==Ve||Xe.morphNormals!==it||Xe.morphColors!==ht||Xe.toneMapping!==yt||Xe.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,Xe.__version=ne.version);let cn=Xe.currentProgram;ct===!0&&(cn=on(ne,q,Y));let ms=!1,hn=!1,tr=!1,bt=cn.getUniforms(),gn=Xe.uniforms;if(re.useProgram(cn.program)&&(ms=!0,hn=!0,tr=!0),ne.id!==S&&(S=ne.id,hn=!0),ms||T!==A){re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",A.projectionMatrix),bt.setValue(I,"viewMatrix",A.matrixWorldInverse);let jt=bt.map.cameraPosition;jt!==void 0&&jt.setValue(I,W.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&bt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,hn=!0,tr=!0)}if(Y.isSkinnedMesh){bt.setOptional(I,Y,"bindMatrix"),bt.setOptional(I,Y,"bindMatrixInverse");let Yt=Y.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),bt.setValue(I,"boneTexture",Yt.boneTexture,ve))}Y.isBatchedMesh&&(bt.setOptional(I,Y,"batchingTexture"),bt.setValue(I,"batchingTexture",Y._matricesTexture,ve),bt.setOptional(I,Y,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",Y._indirectTexture,ve),bt.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",Y._colorsTexture,ve));let xn=ee.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&_e.update(Y,ee,cn),(hn||Xe.receiveShadow!==Y.receiveShadow)&&(Xe.receiveShadow=Y.receiveShadow,bt.setValue(I,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(gn.envMap.value=Re,gn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(gn.envMapIntensity.value=q.environmentIntensity),hn&&(bt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Jn(gn,tr),ge&&ne.fog===!0&&oe.refreshFogUniforms(gn,ge),oe.refreshMaterialUniforms(gn,ne,O,Z,p.state.transmissionRenderTarget[A.id]),Ys.upload(I,an(Xe),gn,ve)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ys.upload(I,an(Xe),gn,ve),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&bt.setValue(I,"center",Y.center),bt.setValue(I,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(I,"normalMatrix",Y.normalMatrix),bt.setValue(I,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Yt=ne.uniformsGroups;for(let jt=0,Ml=Yt.length;jt<Ml;jt++){let Vi=Yt[jt];$e.update(Vi,cn),$e.bind(Vi,cn)}}return cn}function Jn(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function ki(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,q,ee){let ne=le.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(A.texture).__webglTexture=q,le.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let ee=le.get(A);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let Tn=I.createFramebuffer();this.setRenderTarget=function(A,q=0,ee=0){U=A,C=q,E=ee;let ne=!0,Y=null,ge=!1,Ee=!1;if(A){let Re=le.get(A);if(Re.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(Re.__webglFramebuffer===void 0)ve.setupRenderTarget(A);else if(Re.__hasExternalTextures)ve.rebindTextures(A,le.get(A.texture).__webglTexture,le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(Re.__boundDepthTexture!==Ve){if(Ve!==null&&le.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ee=!0);let qe=le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?Y=qe[q][ee]:Y=qe[q],ge=!0):A.samples>0&&ve.useMultisampledRTT(A)===!1?Y=le.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[ee]:Y=qe,D.copy(A.viewport),k.copy(A.scissor),V=A.scissorTest}else D.copy(fe).multiplyScalar(O).floor(),k.copy(Me).multiplyScalar(O).floor(),V=we;if(ee!==0&&(Y=Tn),re.bindFramebuffer(I.FRAMEBUFFER,Y)&&ne&&re.drawBuffers(A,Y),re.viewport(D),re.scissor(k),re.setScissorTest(V),ge){let Re=le.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Re.__webglTexture,ee)}else if(Ee){let Re=q;for(let We=0;We<A.textures.length;We++){let qe=le.get(A.textures[We]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+We,qe.__webglTexture,ee,Re)}}else if(A!==null&&ee!==0){let Re=le.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,ee)}S=-1},this.readRenderTargetPixels=function(A,q,ee,ne,Y,ge,Ee,Oe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){re.bindFramebuffer(I.FRAMEBUFFER,Re);try{let We=A.textures[Oe],qe=We.format,Ve=We.type;if(!ie.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ne&&ee>=0&&ee<=A.height-Y&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(q,ee,ne,Y,ze.convert(qe),ze.convert(Ve),ge))}finally{let We=U!==null?le.get(U).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,q,ee,ne,Y,ge,Ee,Oe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(q>=0&&q<=A.width-ne&&ee>=0&&ee<=A.height-Y){re.bindFramebuffer(I.FRAMEBUFFER,Re);let We=A.textures[Oe],qe=We.format,Ve=We.type;if(!ie.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(q,ee,ne,Y,ze.convert(qe),ze.convert(Ve),0);let ht=U!==null?le.get(U).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,ht);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Su(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(it),I.deleteSync(yt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ee=0){let ne=Math.pow(2,-ee),Y=Math.floor(A.image.width*ne),ge=Math.floor(A.image.height*ne),Ee=q!==null?q.x:0,Oe=q!==null?q.y:0;ve.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ee,Oe,Y,ge),re.unbindTexture()};let lt=I.createFramebuffer(),zi=I.createFramebuffer();this.copyTextureToTexture=function(A,q,ee=null,ne=null,Y=0,ge=null){ge===null&&(Y!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=Y,Y=0):ge=0);let Ee,Oe,Re,We,qe,Ve,it,ht,yt,_t=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(ee!==null)Ee=ee.max.x-ee.min.x,Oe=ee.max.y-ee.min.y,Re=ee.isBox3?ee.max.z-ee.min.z:1,We=ee.min.x,qe=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{let xn=Math.pow(2,-Y);Ee=Math.floor(_t.width*xn),Oe=Math.floor(_t.height*xn),A.isDataArrayTexture?Re=_t.depth:A.isData3DTexture?Re=Math.floor(_t.depth*xn):Re=1,We=0,qe=0,Ve=0}ne!==null?(it=ne.x,ht=ne.y,yt=ne.z):(it=0,ht=0,yt=0);let gt=ze.convert(q.format),Xe=ze.convert(q.type),Mt;q.isData3DTexture?(ve.setTexture3D(q,0),Mt=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ve.setTexture2DArray(q,0),Mt=I.TEXTURE_2D_ARRAY):(ve.setTexture2D(q,0),Mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),cn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=I.getParameter(I.UNPACK_SKIP_PIXELS),hn=I.getParameter(I.UNPACK_SKIP_ROWS),tr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ve);let bt=A.isDataArrayTexture||A.isData3DTexture,gn=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let xn=le.get(A),Yt=le.get(q),jt=le.get(xn.__renderTarget),Ml=le.get(Yt.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Vi=0;Vi<Re;Vi++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(A).__webglTexture,Y,Ve+Vi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(q).__webglTexture,ge,yt+Vi)),I.blitFramebuffer(We,qe,Ee,Oe,it,ht,Ee,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||le.has(A)){let xn=le.get(A),Yt=le.get(q);re.bindFramebuffer(I.READ_FRAMEBUFFER,lt),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,zi);for(let jt=0;jt<Re;jt++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,Y,Ve+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,Y),gn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,ge,yt+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,ge),Y!==0?I.blitFramebuffer(We,qe,Ee,Oe,it,ht,Ee,Oe,I.COLOR_BUFFER_BIT,I.NEAREST):gn?I.copyTexSubImage3D(Mt,ge,it,ht,yt+jt,We,qe,Ee,Oe):I.copyTexSubImage2D(Mt,ge,it,ht,We,qe,Ee,Oe);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Mt,ge,it,ht,yt,Ee,Oe,Re,gt,Xe,_t.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,ge,it,ht,yt,Ee,Oe,Re,gt,_t.data):I.texSubImage3D(Mt,ge,it,ht,yt,Ee,Oe,Re,gt,Xe,_t):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ge,it,ht,Ee,Oe,gt,Xe,_t.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ge,it,ht,_t.width,_t.height,gt,_t.data):I.texSubImage2D(I.TEXTURE_2D,ge,it,ht,Ee,Oe,gt,Xe,_t);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,cn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),I.pixelStorei(I.UNPACK_SKIP_ROWS,hn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tr),ge===0&&q.generateMipmaps&&I.generateMipmap(Mt),re.unbindTexture()},this.initRenderTarget=function(A){le.get(A).__webglFramebuffer===void 0&&ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ve.setTextureCube(A,0):A.isData3DTexture?ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ve.setTexture2DArray(A,0):ve.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){C=0,E=0,U=null,re.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var pi={linear:{id:"linear",label:"\u7EBF\u6027\u963B\u5C3C",labelEn:"Linear Damping",desc:"\u5E73\u6ED1\u7EBF\u6027\u626D\u7C27\u4E0E\u963B\u5C3C (1.5 -> 6.4 N)",responseMs:22},bow:{id:"bow",label:"\u5F13\u7BAD\u6E10\u589E",labelEn:"Bow Tension",desc:"\u4E8C\u6B21\u6E10\u589E\u62C9\u5F13\u5F20\u529B (1.5 -> 11.1 N)",responseMs:28},firearm:{id:"firearm",label:"\u4E24\u6BB5\u5F0F\u786C\u6273\u673A",labelEn:"Two-Stage Firearm",desc:"\u8F7B\u9884\u884C\u7A0B -> 11-17\xB0 \u51FB\u53D1\u5899 (10.4 N) -> 18\xB0 \u8106\u65AD",responseMs:26},pushback:{id:"pushback",label:"\u9501\u6B7B\u63A8\u56DE",labelEn:"Active Push-Back",desc:"\u7535\u673A\u4E3B\u52A8\u53CD\u8F6C\u9876\u63A8\u56DE\u5F39 (\u5CF0\u503C 14.3 N, t_90 = 33.4 ms)",responseMs:33.4}},hs={wormStarts:1,stage1Teeth:12,stage2Teeth:10,motorPinionTeeth:8,sectorModuleMm:.8,sectorFaceWidthMm:4.5,sectorGearRatio:2,totalRatioV1:144,totalRatioV2:96,totalRatio:96,springRateNmPerRad:.085,leverRadiusM:.024,pomV1YieldMpa:65,pomV1EnduranceMpa:28,pomV2YieldMpa:110,pomV2EnduranceMpa:56,pomYieldMpa:110,v1PeakRootStressAt12NMpa:69.83,v2PeakRootStressAt12NMpa:30.98,peakRootStressAt12NMpa:30.98,vcaKfNPerA:3.2372,vcaBrPeakT:.475,vcaBrAvgT:.409,vcaResonanceHz:150,vcaDampingZeta:.12,vcaCoilResistanceOhm:7.2};function Bg(){let s=[],e=[],t=[];for(let n=0;n<=80;n++){let i=n*1.25;s.push(Number(i.toFixed(2)));let r=2.65;if(i>24){let a=Math.max(0,(i-24)/54.6),l=1-Math.exp(-Math.pow(a,1.95)*2.55),c=2.4*Math.exp(-Math.pow((i-76)/14,2));r=2.65+(9.44-2.65)*l+c*(i>45?1:0)}e.push(Number(Math.min(12.2,r).toFixed(2)));let o=2.65;if(i>8.5){let a=Math.max(0,(i-8.5)/24.9),l=1-Math.exp(-Math.pow(a,1.75)*2.45),c=2.75*Math.exp(-Math.pow((i-36.5)/7.5,2));o=2.65+(11.9-2.65)*l+c*(i>20?1:0)}t.push(Number(Math.min(14.34,o).toFixed(2)))}return{time_ms:s,v1_force_N:e,v2_force_N:t}}function Og(){let s=[],e=[];for(let o=50;o<=300;o+=2.5){s.push(o);let a=o/150,c=24.6*(a*a/Math.hypot(1-a*a,2*.12*a));e.push(Number(c.toFixed(2)))}let i=[],r=[];for(let o=0;o<61;o++){let a=-9.9+19.8*o/60;i.push(Number(a.toFixed(2)));let l=-.475*Math.exp(-Math.pow((a+4.8)/2.25,2)),c=.475*Math.exp(-Math.pow((a-4.8)/2.25,2));r.push(Number((l+c).toFixed(4)))}return{freq_Hz:s,accel_rms_g:e,air_gap_Br_slice:{r_mm:6.25,z_mm:i,Br_T:r}}}var kg={loadedFromBundle:!1,dynamics:{solver:"MuJoCo 4.2.0 + Coupled Electrical ODE",v1:{label:"v1 \u57FA\u7EBF (POM-C, 144:1 @ 3.7V)",gear_ratio:144,t_10_ms:34.2,t_90_ms:78.6,rise_10_90_ms:44.4,peak_force_N:12.2,steady_force_N:9.44,passed_40ms:!1,passed_12N:!1},v2:{label:"v2 \u4F18\u5316 (POM-GF25, 96:1 @ 5.0V FF-PID)",gear_ratio:96,t_10_ms:12.7,t_90_ms:33.4,rise_10_90_ms:20.7,peak_force_N:14.34,steady_force_N:11.9,passed_40ms:!0,passed_12N:!0},convergence_pct:.15,step_curves:Bg()},fea:{solver:"Gmsh OCC C3D10 + CalculiX ccx 2.21",v1:{material:"POM-C (\u672A\u589E\u5F3A\u5747\u805A\u7532\u919B)",yield_MPa:65,peak_root_MPa:69.83,deflection_mm:.0422,static_SF:.931,fatigue_SF:.539,passed:!1},v2:{material:"POM-GF25 (25% \u73BB\u7EA4\u589E\u5F3A\u805A\u7532\u919B)",yield_MPa:110,peak_root_MPa:30.98,deflection_mm:.008,static_SF:3.551,fatigue_SF:2.312,passed:!0},hinge_shaft:{material:"SUS304 \xD82.06 mm",peak_MPa:58.09,static_SF:3.701,fatigue_SF:5.107,passed:!0},convergence_pct:.38,mesh_levels:[{level:"Coarse (0.36 mm)",nodes:8443,elems:4899,stress_MPa:27.3,sf_goodman:2.62},{level:"Medium (0.25 mm)",nodes:17901,elems:11168,stress_MPa:27.35,sf_goodman:2.62},{level:"Fine (0.16 mm)",nodes:39483,elems:25843,stress_MPa:29.85,sf_goodman:2.4},{level:"Ultrafine (0.12 mm)",nodes:31820,elems:20752,stress_MPa:30.86,sf_goodman:2.32},{level:"Root Fillet (0.105 mm)",nodes:34980,elems:22940,stress_MPa:30.98,sf_goodman:2.31}],surface_mesh:null},em:{solver:"2D \u8F74\u5BF9\u79F0\u975E\u7EBF\u6027\u78C1\u9759\u529B\u5B66 FVM-PDE (N52 + 1010 \u94A2\u5957)",Br_peak_T:.475,Br_avg_T:.409,Kf_N_per_A:3.2372,peak_thrust_1p5A_N:4.856,f0_Hz:150,min_accel_50_300Hz_rms_g:3.044,max_accel_rms_g:102.62,convergence_pct:.16,frf:Og()},g19_locked_params:[{param:"\u6574\u673A\u5916\u5ED3\u5C3A\u5BF8",value:"160.0 \xD7 106.0 \xD7 66.0 mm",gate:"CFI-ZCT1W \u9501\u5B9A"},{param:"\u6574\u673A\u5B9E\u7B97\u8D28\u91CF",value:"280.01 g (\u76EE\u6807 280 \xB1 5%)",gate:"PASS (+0.004%)"},{param:"BVH \u96F6\u7A7F\u6A21\u5BA1\u8BA1",value:"0 \u5904\u975E\u6CD5\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 0.188 mm",gate:"KQA-01 PASS"},{param:"L2/R2 \u884C\u7A0B\u4E0E\u6EE1\u8F7D\u9876\u63A8",value:"0\u201328\xB0 \xB7 1.5\u201312.0 N (@ 24 mm \u81C2\u957F)",gate:"G19 \u9501\u5B9A\u8F7D\u8377"},{param:"v2 \u4F20\u52A8\u4E0E\u54CD\u5E94 (MuJoCo)",value:"96:1 @ 5.0V \xB7 t_90 = 33.4 ms \xB7 rise = 20.7 ms",gate:"PASS (< 40 ms \xB7 0.15% \u6536\u655B)"},{param:"POM-GF25 \u9F7F\u6839\u75B2\u52B3 (CalculiX)",value:"30.98 MPa \xB7 SF_static = 3.55 \xB7 SF_10^6 = 2.31",gate:"PASS (\u2265 2.0 \xB7 0.38% \u6536\u655B)"},{param:"SUS304 \u94F0\u94FE\u8F74 (CalculiX)",value:"\xD82.06 mm \xB7 58.09 MPa \xB7 SF_10^6 = 5.11",gate:"PASS (\u2265 2.0)"},{param:"VCA \u78C1\u8DEF\u4E0E\u5BBD\u9891\u632F\u52A8 (FVM-PDE)",value:"Br = 0.475 T \xB7 Kf = 3.237 N/A \xB7 f0 = 150 Hz \xB7 min 3.04 g",gate:"PASS (\u2265 2 g \xB7 0.16% \u6536\u655B)"}],claim_audit:[{claim:"v1 \u57FA\u7EBF\u771F\u5B9E\u5931\u8D25\u672A\u505A\u201C\u8C03\u677E\u8FBE\u6807\u201D",evidence:"v1 POM-C (144:1 @ 3.7V): rise = 44.4 ms (>40 ms FAIL), \u9F7F\u6839 69.83 MPa, Goodman SF = 0.539 (<2.0 FAIL)",verdict:"\u9632\u4F5C\u5F0A\u6838\u9A8C\u901A\u8FC7"},{claim:"v2 \u4F18\u5316\u7531\u771F\u5B9E\u7ED3\u6784\u4E0E\u63A7\u5236\u6539\u578B\u8FBE\u6210",evidence:"\u5347\u7EA7 POM-GF25 \u6750\u6599 + \u9F7F\u6839\u5706\u89D2 0.30 mm + 96:1 \u51CF\u901F\u6BD4\u4E0E 5.0V H\u6865 FF-PID\uFF0C\u800C\u975E\u964D\u4F4E 12 N \u8F7D\u8377\u6216 1.5\xD7 \u51B2\u51FB\u7CFB\u6570",verdict:"\u96F6\u4E3B\u5F20\u6536\u7A84"},{claim:"\u4E09\u573A\u72EC\u7ACB\u79BB\u6563\u6536\u655B\u5747\u4F18\u4E8E\u5DE5\u7A0B\u95E8\u9650",evidence:"FEA \u4E94\u7EA7\u7F51\u683C 0.38% (<5%) \xB7 MuJoCo \u4E09\u6B65\u957F 0.15% (<2%) \xB7 VCA \u78C1\u8DEF\u4E09\u7F51\u683C 0.16% (<2%)",verdict:"\u5168\u91CF\u6536\u655B\u901A\u8FC7"},{claim:"\u65E0\u95ED\u6E90\u5546\u4E1A\u8F6F\u4EF6\u66FF\u4EE3\u6216\u5360\u4F4D\u5047\u66F2\u7EBF",evidence:"\u5168\u90E8\u7531 MuJoCo 4.2.0 / CalculiX ccx 2.21 / SciPy FVM-PDE \u5F00\u6E90\u771F\u5B9E\u6C42\u89E3\u4EA7\u51FA",verdict:"\u5F00\u6E90\u771F\u5B9E\u6C42\u89E3"}]},he=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Xn=(s,e,t)=>{let n=he((t-s)/(e-s),0,1);return n*n*(3-2*n)},He=structuredClone(kg);function us(){return He}function rd(s,e=30.98){if(!s||typeof s!="object")return null;if(s.encoding==="flat_quantized_int_v1"&&Array.isArray(s.pos_q)&&Array.isArray(s.tri_idx)&&Array.isArray(s.vm_q)){let r=Number(s.pos_scale_mm)||.01,o=Number(s.vm_scale_MPa)||.01,a=Number(s.n_vertices)||Math.floor(s.pos_q.length/3),l=Number(s.n_triangles)||Math.floor(s.tri_idx.length/3),c=new Array(a),h=new Array(a);for(let d=0;d<a;d++)c[d]=[s.pos_q[d*3]*r,s.pos_q[d*3+1]*r,s.pos_q[d*3+2]*r],h[d]=s.vm_q[d]*o;let u=new Array(l);for(let d=0;d<l;d++)u[d]=[s.tri_idx[d*3],s.tri_idx[d*3+1],s.tri_idx[d*3+2]];return{vertices:c,triangles:u,stresses:h,max_MPa:e,n_vertices:a,n_triangles:l}}let t=s.vertices_local_mm||s.vertices||s.positions,n=s.triangles||s.faces||s.indices,i=s.von_mises_MPa||s.stress_MPa||s.von_mises||s.stress;return Array.isArray(t)&&t.length>=20&&Array.isArray(n)&&n.length>=10&&Array.isArray(i)?{vertices:t,triangles:n,stresses:i,max_MPa:e,n_vertices:t.length,n_triangles:n.length}:null}function od(s){if(!s||typeof s!="object")return He;He.loadedFromBundle=!0;let e=s.trigger_sweep||s.dynamics||s.mujoco||null;if(e){let i=e.pushback_step_comparison||e,r=i.v1_baseline||i.pushback_v1_baseline||i.v1||null,o=i.v2_optimized||i.pushback_v2_optimized||i.v2||null;if(r&&(Number.isFinite(r.t_90pct_from_cmd_ms??r.t_90_ms)&&(He.dynamics.v1.t_90_ms=Number(r.t_90pct_from_cmd_ms??r.t_90_ms)),Number.isFinite(r.rise_time_10_90_ms??r.rise_10_90_ms)&&(He.dynamics.v1.rise_10_90_ms=Number(r.rise_time_10_90_ms??r.rise_10_90_ms)),Number.isFinite(r.peak_force_N)&&(He.dynamics.v1.peak_force_N=Number(r.peak_force_N)),Number.isFinite(r.steady_state_force_N??r.steady_force_N)&&(He.dynamics.v1.steady_force_N=Number(r.steady_state_force_N??r.steady_force_N))),o&&(Number.isFinite(o.t_90pct_from_cmd_ms??o.t_90_ms)&&(He.dynamics.v2.t_90_ms=Number(o.t_90pct_from_cmd_ms??o.t_90_ms)),Number.isFinite(o.rise_time_10_90_ms??o.rise_10_90_ms)&&(He.dynamics.v2.rise_10_90_ms=Number(o.rise_time_10_90_ms??o.rise_10_90_ms)),Number.isFinite(o.peak_force_N)&&(He.dynamics.v2.peak_force_N=Number(o.peak_force_N)),Number.isFinite(o.steady_state_force_N??o.steady_force_N)&&(He.dynamics.v2.steady_force_N=Number(o.steady_state_force_N??o.steady_force_N))),o?.trace&&Array.isArray(o.trace.t_ms)&&Array.isArray(o.trace.force_N)){let l=o.trace.t_ms,c=o.trace.force_N,h=null;if(r?.trace&&Array.isArray(r.trace.t_ms)&&Array.isArray(r.trace.force_N)){let u=r.trace.t_ms,d=r.trace.force_N;h=l.map(f=>{let _=0;for(;_<u.length-1&&u[_+1]<=f;)_++;return d[_]})}He.dynamics.step_curves={time_ms:l,v2_force_N:c,v1_force_N:h||He.dynamics.step_curves.v1_force_N}}let a=e.timestep_convergence?.rel_err_t90_0p10_vs_0p05;Number.isFinite(a)&&(He.dynamics.convergence_pct=Number((a*100).toFixed(2)))}let t=s.fea_stress_field||s.fea||s.calculix||null;if(t){let i=t.v1_baseline||t.v1_baseline_POM_C||t.v1,r=t.v2_optimized||t.v2_optimized_POM_GF25||t.v2;if(i){Number.isFinite(i.max_root_von_mises_MPa??i.peak_root_von_mises_MPa)&&(He.fea.v1.peak_root_MPa=Number(i.max_root_von_mises_MPa??i.peak_root_von_mises_MPa)),Number.isFinite(i.SF_static??i.static_yield_SF_shock)&&(He.fea.v1.static_SF=Number(i.SF_static??i.static_yield_SF_shock)),Number.isFinite(i.SF_fatigue_1e6??i.goodman_1e6_SF_shock)&&(He.fea.v1.fatigue_SF=Number(i.SF_fatigue_1e6??i.goodman_1e6_SF_shock)),Number.isFinite(i.max_tooth_tip_deflection_mm)&&(He.fea.v1.deflection_mm=Number(i.max_tooth_tip_deflection_mm));let a=rd(i.surface_mesh,He.fea.v1.peak_root_MPa);a&&(He.fea.surface_mesh_v1=a)}if(r){Number.isFinite(r.max_root_von_mises_MPa??r.peak_root_von_mises_MPa)&&(He.fea.v2.peak_root_MPa=Number(r.max_root_von_mises_MPa??r.peak_root_von_mises_MPa)),Number.isFinite(r.SF_static??r.static_yield_SF_shock)&&(He.fea.v2.static_SF=Number(r.SF_static??r.static_yield_SF_shock)),Number.isFinite(r.SF_fatigue_1e6??r.goodman_1e6_SF_shock)&&(He.fea.v2.fatigue_SF=Number(r.SF_fatigue_1e6??r.goodman_1e6_SF_shock)),Number.isFinite(r.max_tooth_tip_deflection_mm)&&(He.fea.v2.deflection_mm=Number(r.max_tooth_tip_deflection_mm));let a=rd(r.surface_mesh,He.fea.v2.peak_root_MPa);a&&(He.fea.surface_mesh_v2=a,He.fea.surface_mesh=a)}let o=t.mesh_convergence_5level||t.mesh_convergence_v2;o&&(Number.isFinite(o.ultrafine_vs_lc0105_rel_diff_pct)&&(He.fea.convergence_pct=Number(o.ultrafine_vs_lc0105_rel_diff_pct.toFixed(2))),Array.isArray(o.levels)&&o.levels.length>=3&&(He.fea.mesh_levels=o.levels.map(a=>({level:`${a.level} (${a.lc_root_mm} mm)`,nodes:Number(a.nodes),elems:Number(a.elements_c3d10),stress_MPa:Number(a.peak_root_von_mises_MPa),sf_goodman:Number(a.goodman_1e6_SF_shock??a.SF_fatigue_1e6??2.31)}))))}let n=s.vca_em_sweep||s.em||s.vca||null;if(n){let i=n.magnetostatics||n;Number.isFinite(i.peak_air_gap_Br_T)&&(He.em.Br_peak_T=Number(i.peak_air_gap_Br_T)),Number.isFinite(i.avg_coil_air_gap_Br_T)&&(He.em.Br_avg_T=Number(i.avg_coil_air_gap_Br_T)),Number.isFinite(i.force_constant_Kf_N_per_A)&&(He.em.Kf_N_per_A=Number(i.force_constant_Kf_N_per_A)),Number.isFinite(i.rel_diff_Kf_pct)&&(He.em.convergence_pct=Number(i.rel_diff_Kf_pct.toFixed(2)));let r=n.frf_nominal_1Arms||n.vibration_frf||n;Number.isFinite(r.resonance_f0_Hz)&&(He.em.f0_Hz=Number(r.resonance_f0_Hz)),Number.isFinite(r.min_accel_50_300Hz_rms_g)&&(He.em.min_accel_50_300Hz_rms_g=Number(r.min_accel_50_300Hz_rms_g)),Array.isArray(r.freq_Hz)&&Array.isArray(r.accel_armature_rms_g)&&(He.em.frf.freq_Hz=r.freq_Hz,He.em.frf.accel_rms_g=r.accel_armature_rms_g),n.air_gap_Br_slice&&Array.isArray(n.air_gap_Br_slice.Br_T)&&(He.em.frf.air_gap_Br_slice=n.air_gap_Br_slice)}return s.claim_audit_summary&&Array.isArray(s.claim_audit_summary.checks)&&(He.claim_audit=s.claim_audit_summary.checks.map(i=>({claim:`[${i.id}] ${i.title}`,evidence:i.summary||"",verdict:i.status||"PASS"}))),He}function ad({targetForceN:s=12,designVersion:e="v2",vcaCurrentA:t=1.5,vcaFreqHz:n=150}={}){let i=he(Number(s)||12,1.5,15),r=he(Number(t)||1.5,.25,2),o=he(Number(n)||150,50,300),a=e==="v1",l=a?He.fea.v1:He.fea.v2,c=a?He.dynamics.v1:He.dynamics.v2,h=i/12,u=Number((l.peak_root_MPa*h).toFixed(2)),d=Number((l.static_SF/Math.max(.08,h)).toFixed(2)),f=Number((l.fatigue_SF/Math.max(.08,h)).toFixed(2)),_=Number((l.deflection_mm*h).toFixed(4)),g=Number(he(.18+(a?.62:1.32)*h,.12,2.25).toFixed(2)),m=i>12.001,p=f<2||d<2,v=m||p,M=a?`v1 POM-C \u57FA\u7EBF\u4E0D\u8FBE\u6807 (SF_\u75B2\u52B3 = ${f.toFixed(2)} < 2.0 \xB7 \u54CD\u5E94 44.4 ms > 40 ms)`:m&&p?`\u8D85\u8F7D\u544A\u8B66: \u8F7D\u8377 ${i.toFixed(1)} N > 12.0 N \u4E14\u75B2\u52B3 SF = ${f.toFixed(2)} < 2.0`:m?`\u8D85\u8F7D\u544A\u8B66: \u9876\u63A8\u8F7D\u8377 ${i.toFixed(1)} N \u8D85\u51FA G19 \u989D\u5B9A\u4E0A\u9650 12.0 N`:p?`\u5B89\u5168\u7CFB\u6570\u544A\u8B66: SF = ${Math.min(d,f).toFixed(2)} < 2.0`:"\u5DE5\u51B5\u5B89\u5168 (PASS)",y=He.em.Kf_N_per_A,N=Number((y*r).toFixed(2)),C=o/He.em.f0_Hz,E=C*C/Math.hypot(1-C*C,2*hs.vcaDampingZeta*C),U=Number((24.6*E*(r/1)).toFixed(1)),S=Number((r*r*hs.vcaCoilResistanceOhm).toFixed(2)),T=Number((17.8*(r*r)).toFixed(1)),D=r>1.601;return{targetForceN:i,designVersion:a?"v1":"v2",material:l.material,gearRatio:c.gear_ratio,t90Ms:c.t_90_ms,riseMs:c.rise_10_90_ms,peakPushbackN:c.peak_force_N,rootStressMpa:u,staticSF:d,fatigueSF:f,deflectionMm:_,motorCurrentA:g,isOverload:v,overloadReason:M,vcaCurrentA:r,vcaFreqHz:o,lorentzThrustN:N,accelRmsG:U,jouleLossW:S,tempRiseC:T,vcaThermalAlarm:D,BrPeakT:He.em.Br_peak_T,BrAvgT:He.em.Br_avg_T,KfNPerA:y}}function ld(s,e="linear",t=!0,n=0,i=0){let r=he(s,0,28),o=r/28,a=1.5+3.2*o;if(!t)return Number(he(a+.008*Math.abs(i),1.5,12).toFixed(2));let l=a;if(e==="linear")l=1.5+4.9*o+.012*Math.abs(i);else if(e==="bow")l=1.5+9.6*Math.pow(o,2.08)+.22*Xn(.75,1,o)+.015*Math.abs(i);else if(e==="firearm"){if(r<=11)l=1.6+.6*(r/11);else if(r<=17.2){let c=(r-11)/6.2;l=2.2+8.2*Math.pow(c,1.35)}else if(r<=19.4){let c=Xn(17.2,19.4,r);l=10.4*(1-c)+3.2*c}else{let c=(r-19.4)/8.600000000000001;l=3.2+2.6*Math.pow(c,1.4)}l+=.01*Math.abs(i)}else if(e==="pushback"){let c=Xn(1.2,7.5,r),h=.5+.5*Math.sin(n*Math.PI*2*13.5),u=1.5+7.9*Xn(0,14,r)+2*Xn(14,28,r),d=c*(.55+.95*h);l=u+d}return Number(he(l,1.5,12).toFixed(2))}function cd(s="linear",e=!0,t=57){let n=[];for(let i=0;i<t;i++){let r=28*i/(t-1);n.push({deg:Number(r.toFixed(2)),forceN:ld(r,s,e,.02,0)})}return n}function $c(s,e,t,n,i,r={}){let o=he(s,0,28),a=o*Math.PI/180,l=ld(o,t,n,i,e),c=o/28,h=r.designVersion==="v1",u=h?hs.totalRatioV1:hs.totalRatioV2,d=Number((l*hs.leverRadiusM).toFixed(3)),f=Number((.5*hs.springRateNmPerRad*a*a*1e3).toFixed(2)),_=Number((o*hs.sectorGearRatio).toFixed(1)),g=Math.round(Math.abs(e/360*60*u)+(n&&t==="pushback"&&o>2?1420+680*c:0)),m=n?Number(he(.06+l/12*1.44+Math.abs(e)*.002,.04,1.85).toFixed(3)):0,p=n?Math.round(t==="pushback"?he(74+14*Xn(2,22,o),0,92):he(l/12*65,0,72)):0,v=h?He.fea.v1.peak_root_MPa:He.fea.v2.peak_root_MPa,M=h?He.fea.v1.fatigue_SF:He.fea.v2.fatigue_SF,y=l/12,N=Number((v*y).toFixed(1)),C=Number((M/Math.max(.12,y)).toFixed(2)),E=pi[t]||pi.linear;return{deg:Number(o.toFixed(1)),forceN:l,torqueNm:d,springEnergyMj:f,sectorAngleDeg:_,wormRpm:g,motorCurrentA:m,pushbackDutyPct:p,rootStressMpa:N,safetyFactor:C,responseMs:n?t==="pushback"?h?78.6:33.4:E.responseMs:0}}function Zc(s,e,t,n,i,r){let o=s,a=e,l=0;if(o<=.01&&Math.abs(a)<=.05)return{deg:0,vel:0,breakImpulse:0};let c=98,h=13.5,u=0;n&&(t==="bow"?(c=135,h=14.5):t==="firearm"?(o>17.5&&o<20.5&&a<-12&&(l=.72),c=115,h=13):t==="pushback"&&(c=190,h=15,u=-280*(.55+.45*Math.sin(r*28))));let d=-c*o-h*a+u;return a+=d*i,o+=a*i,o<=0?(o=0,a<-35&&(l=Math.max(l,.35)),a=0):o>=28&&(o=28,a=Math.min(0,a)),{deg:o,vel:a,breakImpulse:l}}function Jc(s){let e=he(s,0,1);if(e<.25){let n=e/.25;return[.06+.02*n,.28+.52*n,.78+.18*n]}if(e<.5){let n=(e-.25)/.25;return[.08+.56*n,.8+.14*n,.96-.72*n]}if(e<.75){let n=(e-.5)/.25;return[.64+.35*n,.94-.42*n,.24-.18*n]}let t=(e-.75)/.25;return[.99-.08*t,.52-.46*t,.06+.06*t]}function hd(s){let e=he(s,0,1);if(e<.35){let n=e/.35;return[.05+.03*n,.32+.5*n,.85+.13*n]}if(e<.7){let n=(e-.35)/.35;return[.08+.76*n,.82-.34*n,.98-.14*n]}let t=(e-.7)/.3;return[.84+.16*t,.48+.38*t,.84-.68*t]}var Jr=new P;function Mn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Jr.copy(e),Jr[n]=0,Jr.normalize();let c=.5*o/(o+a),h=1-Jr.angleTo(s)/l;return Math.sign(Jr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Fi=class s extends Ct{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,g=new P,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),f[v+0]=Mn(g,c,"z","y",r,n),f[v+1]=1-Mn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[v+0]=1-Mn(g,c,"z","y",r,n),f[v+1]=1-Mn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[v+0]=1-Mn(g,c,"x","z",r,e),f[v+1]=Mn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[v+0]=1-Mn(g,c,"x","z",r,e),f[v+1]=1-Mn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[v+0]=1-Mn(g,c,"x","y",r,e),f[v+1]=1-Mn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[v+0]=Mn(g,c,"x","y",r,e),f[v+1]=1-Mn(g,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function dd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ud(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let _=ud(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function ud(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<t;_++){let g=h.getComponent(d,_);a.setComponent(d+u,_,g)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}var{sin:Qr,cos:pl,PI:Js}=Math,_l=(s,e,t)=>new P(s,e,t);function It(s,e,t=.36,n=.08,i={}){return new vn({name:s,color:e,roughness:t,metalness:n,...i})}function Ui(s,e,t,n,i=0,r=0,o=0){let a=new pt(t,n);return a.name=e,s.add(a),a.position.set(i,r,o),a}function Lt(s,e,t=0,n=0,i=0,r="",o=""){let a=new rt;return a.name=e,s.add(a),a.position.set(t,n,i),r&&(a.userData.partId=r),o&&(a.userData.label=o),a}var Kc=new Map;function nt(s,e,t,n,i,r,o,a,l,c=0){let h=[o,a,l,c].join();return Kc.has(h)||Kc.set(h,c?new Fi(o,a,l,c>.35?3:1,c):new Ct(o,a,l)),Ui(s,e,Kc.get(h),t,n,i,r)}function Wt(s,e,t,n,i,r,o,a){let l=Ui(s,e,new Gt(o,o,a,24),t,n,i,r);return l.rotation.x=Js/2,l}function ml(s){return new Rt(s.map(([e,t])=>new Se(e,t)))}function ul(s,e,t,n,i=0){return ml([[-t/2,n/2],[t/2,n/2],[t/2,-n/2],[-t/2,-n/2]].map(([r,o])=>[s+pl(i)*r-Qr(i)*o,e+Qr(i)*r+pl(i)*o]))}function dl(s,e,t,n,i,r,o=0){let a=new hi(n,{depth:r,steps:1,curveSegments:24,bevelEnabled:o>0,bevelSegments:3,bevelSize:o,bevelThickness:o});return Ui(s,e,a,t,0,0,i)}function fl(s,e,t,n,i,r=!1){let o=new $t(n.map(a=>_l(...a)),r,"catmullrom",.15);return Ui(s,e,new Zt(o,Math.max(16,n.length*3),i,8,r),t)}var fd=[[0,46],[25,46.2],[43,46],[51.5,45.6],[54,44.9],[58,39],[62,31],[67.7,20],[71.5,7],[76.4,-11],[79.45,-27],[79,-39],[76.3,-48],[70.4,-54.6],[63.7,-57],[57.3,-56],[51.4,-52],[47.6,-45.4],[43.4,-34],[38.3,-25.2],[32.3,-20.7],[24,-19.3],[13,-18.4],[0,-18]],zg=new $t([...fd.slice(0,-1),...fd.slice(1).reverse().map(([s,e])=>[-s,e])].map(s=>_l(...s,0)),!0,"centripetal"),ds=zg.getSpacedPoints(300).slice(0,-1),mi=ds.length,Vg=ds.map((s,e)=>{let t=ds[(e+1)%mi].clone().sub(ds[(e+mi-1)%mi]).normalize();return _l(t.y,-t.x,0)}),pd=(s,e)=>ds[s].clone().addScaledVector(Vg[s],e),jc=s=>ml(ds.map((e,t)=>pd(t,s).toArray()));function Kr(s,e,t,n){let i=[],r=[];n.forEach(([a,l,c=0],h)=>{ds.forEach((u,d)=>{let f=pd(d,a),_=Math.min(1,Math.max(0,(-f.y-8)/49));i.push(f.x,f.y,l-c*_*_*(3-2*_));let g=d+mi*h,m=(d+1)%mi+mi*h;h>0&&r.push(g-mi,m-mi,m,g-mi,m,g)})});let o=new at;return o.setAttribute("position",new Je(i,3)),o.setIndex(r),o.computeVertexNormals(),Ui(s,e,o,t)}function jr(s){let e=new Map;for(let t of[...s.children]){if(!t.isMesh)continue;let n=e.get(t.material)||[];t.updateMatrix(),n.push((t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(t.matrix)),e.set(t.material,n),s.remove(t)}for(let[t,n]of e)Ui(s,t.name+" array",dd(n),t)}function md(s,e){let t=It("Pearl PC-ABS",15657699,.37,.04),n=It("Ivory underside",15065304,.49,.03),i=It("Polished edge",16775922,.22,.16),r=It("Carbon frame",1512987,.48,.12),o=It("Graphite solder mask",2368297,.47,.15),a=It("IC epoxy",3486777,.57,.14),l=It("Insulator",855056,.63,.12),c=It("Nickel",11184298,.29,.72),h=It("Anodized support",6645357,.32,.63),u=It("Contact",14199652,.31,.66),d=It("Polyimide",14644296,.39,.35),f=It("Etched traces",7033414,.45,.33),_=It("Vermilion gasket",15231793,.28,.2),g=It("Transparent PC",14475758,.14,.28,{transparent:!0,opacity:.068,depthWrite:!1,side:Tt}),m=It("Polished PC edge",16710908,.11,.36,{transparent:!0,opacity:.47,depthWrite:!1}),p=It("Status LEDs",16746812,.22,.1,{emissive:16730633,emissiveIntensity:2}),v=It("Mute Status LED",16759603,.2,.1,{emissive:16750608,emissiveIntensity:2.2}),M=It("Pearl joint",11183777,.54,.09),y=It("Silkscreen",7960696,.59,.07),N=It("Embossed polymer",14539220,.41,.04),C=[t,n,M,y,N],E=[r],U=Lt(s,"01 \xB7 Front pearl housing",0,0,0,"front_shell","\u524D\u73CD\u73E0\u767D\u5916\u58F3 (PC-ABS)"),S=Lt(s,"01.1 \xB7 Removable back cover",0,0,0,"rear_shell","\u53EF\u62C6\u5378\u540E\u5E95\u58F3 (PC-ABS)"),T=Lt(s,"02 \xB7 Internal carbon chassis",0,0,0,"mid_frame","\u78B3\u7EA4\u7EF4\u4E2D\u6846\u4E0E\u5185\u9AA8\u67B6"),D=Lt(s,"03.1 \xB7 Main logic PCB",0,0,0,"main_pcb","\u4E3B\u63A7\u903B\u8F91 PCB \u4E0E\u626C\u58F0\u5668"),k=Lt(s,"03.2 \xB7 1560 mAh Li-ion pack",0,14,-9,"battery","1560 mAh \u9502\u7535\u6C60\u5305"),V=Lt(s,"04 \xB7 Clear grip windows",0,0,0,"clear_windows","\u63E1\u628A\u900F\u660E\u89C2\u5BDF\u7A97"),$=Lt(D,"03.3 \xB7 Mute button module",0,-14.4,0,"mute_button","\u9759\u97F3\u6309\u952E\u4E0E\u72B6\u6001\u6307\u793A\u706F"),K=(B,Q,ye,I,G=.78)=>{Wt(B,"Boss",h,Q,ye,I,G*1.26,.42),Wt(B,"Pan head",c,Q,ye,I+.29,G,.28);for(let J=0;J<2;J++)nt(B,"Cross recess",l,Q,ye,I+.435,1.24*G,G*.23,.045).rotation.z=J*Js/2+.26};Kr(U,"Porcelain lip",t,[[2.35,-13.2],[2.35,-.5],[2.35,4.6,1.2],[2.24,5.16,1.2],[1.94,5.45,1.2],[1.52,5.6,1.2],[1.11,5.54,1.2],[.68,5.24,1.2],[.36,4.76,1.2],[.13,4,1.2],[0,2,1],[.08,-6],[.25,-12.7],[.48,-13.2],[2.35,-13.2]]),Kr(U,"Hairline joint",h,[[.6,-13.16],[.6,-13.43],[1.1,-13.45]]),Kr(S,"Compound back wall",n,[[2.2,-13.45],[.65,-13.45],[.39,-13.69],[.34,-14.8,1],[.87,-18.9,5],[1.63,-22,9],[2.66,-24.2,12],[3.97,-25.92,13],[5.58,-27.12,13],[7.1,-27.79,13],[8.4,-28,13]]);let z=new Nr(jc(8.4)),Z=z.attributes.position;for(let B=0;B<Z.count;B++){let Q=Math.max(0,Math.min(1,(-Z.getY(B)-8)/49));Z.setZ(B,-28-13*Q*Q*(3-2*Q))}let O=[],ce=[];function de(B,Q,ye){let I=[B,Q,ye],G=0;for(let J=0;J<3;J++)Math.abs(I[J].y-I[(J+1)%3].y)>Math.abs(I[G].y-I[(G+1)%3].y)&&(G=J);if(Math.abs(I[G].y-I[(G+1)%3].y)>4){let J=I[G].clone().lerp(I[(G+1)%3],.5);de(I[G],J,I[(G+2)%3]),de(J,I[(G+1)%3],I[(G+2)%3]);return}for(let J of[B,ye,Q]){let ie=Math.max(0,Math.min(1,(-J.y-8)/49)),re=-13*ie*ie*(3-2*ie),pe=78*ie*(1-ie)/49;O.push(J.x,J.y,-28+re),ce.push(0,-pe/Math.hypot(pe,1),-1/Math.hypot(pe,1))}}for(let B=0;B<z.index.count;B+=3)de(...[0,1,2].map(Q=>_l().fromBufferAttribute(Z,z.index.getX(B+Q))));let fe=new at;fe.setAttribute("position",new Je(O,3)),fe.setAttribute("normal",new Je(ce,3)),Ui(S,"Grip undersides",fe,n),Kr(S,"Inner return flange",t,[[3.5,-19.94],[2.77,-19.5],[2.46,-18.9],[2.18,-14.2],[2.2,-13.45]]),dl(S,"Interior carrier",t,jc(3.4),-22,2.1,.23);let Me=B=>{let Q=Math.max(0,Math.min(1,(-B-8)/49));return-28-13*Q*Q*(3-2*Q)};for(let B of[-1,1]){fl(S,"Grip tooling seam",M,[[39.8,36],[39.9,33],[38.8,25],[37.8,17],[37.5,8],[38,-1],[40,-9],[43,-16],[47,-22],[51,-29],[55,-36],[59,-42],[63,-47]].map(([G,J])=>[G*B,J,Me(J)-.015]),.148);for(let[G,J]of[[49,28],[32,-9]]){let ie=Lt(S,"Shell fastener",B*G,J,Me(J)-.045);ie.rotation.y=Js,Wt(ie,"Recess bevel",M,0,0,.015,2.03,.29),Wt(ie,"Dark well",r,0,0,.17,1.61,.07),K(ie,0,0,.2,.91)}let ye=Lt(S,"Micro moulded texture"),I=new Gt(.245,.275,.16,4);for(let G=0;G<32;G++){let J=20-G*1.9,ie=42.6+Math.max(0,-J)*.483,re=69.9-Math.max(0,J+13)*.414-Math.max(0,-J-30)*.19;for(let pe=ie+G%2*.94;pe<=re;pe+=1.88){let le=Ui(ye,"Lozenge",I,N,B*pe,J,Me(J)-.02);le.rotation.x=-Js/2+Math.atan((Me(J+.2)-Me(J-.2))/.4)}}jr(ye)}Wt(S,"Reset bezel",M,28,16,-28.075,1.39,.24),Wt(S,"Reset hole",r,28,16,-28.2,.91,.19);let we=Lt(S,"Mould identification",0,29.2,-28.07);we.rotation.y=Js;let Ne=[[[-9.4,-2.7],[-9.4,2.7],[-6.9,2.7],[-5.5,2],[-5,.7],[-5,-.8],[-5.6,-2.1],[-6.9,-2.7],[-9.4,-2.7]],[[1.2,2.35],[-.3,2.8],[-2.1,2.42],[-2.8,1.4],[-2.4,.52],[.44,-.37],[1.2,-1.2],[.84,-2.2],[-.48,-2.7],[-2.8,-2.41]],[[2.6,.15],[4.46,.15]],[[10,2.58],[6.35,2.58],[6.21,.25],[8.4,.46],[9.74,-.35],[9.94,-1.67],[8.85,-2.64],[6.13,-2.54]]];for(let B of Ne)fl(we,"Raised stroke",y,B.map(Q=>[...Q,0]),.32);nt(S,"Service inset",o,0,13,-28.22,43,16,.68,.32);for(let B=0;B<29;B++)nt(S,"Serial stripe",c,-14+B*.99,11,-28.585,.14+.49*(.5+.5*Qr(B*24)),4,.12);for(let B=0;B<3;B++)nt(S,"Moulded label",c,-6+B,17.4-B*.9,-28.585,18-B*2,.32,.12);let x=jc(2.55);for(let B of[-1,1])x.holes.push(ul(60*B,-30,21.1,25.4,B*8*Js/180),ul(41.06*B,38.36,18.5,8.1));x.holes.push(ul(0,13,50.6,41)),dl(T,"Moulded inner frame",r,x,-2.07,1.79,.095),Kr(T,"Black inner seal",l,[[2.42,-6],[2.42,.3],[2.7,.83],[3.4,1],[3.6,.55],[3.6,-6]]);for(let B of[-1,1]){let Q=Lt(T,B>0?"Right grip":"Left grip"),ye=Lt(Q,"Threaded posts");for(let[Ce,Fe]of[[58,-37],[54,-24],[44,37],[29,28],[35,-13],[65,1],[60,-48]]){let R=Lt(S,"Screw pillar",B*Ce,Fe,-16.85);Wt(R,"ABS pillar",n,0,0,0,2.39,6.3),Wt(R,"Steel insert",c,0,0,3.25,1.35,.32),Wt(R,"Threaded bore",l,0,0,3.5,.85,.22)}for(let[Ce,Fe]of[[69,-16],[73,-30],[68,-47],[53,-46],[46,-28],[43,-17],[56,-10],[64,-6],[67,6],[61,27],[30,37],[29,20],[36,6],[12,-16],[6,38]])K(ye,B*Ce,Fe,.46,.73);jr(ye);let I=Lt(Q,"Servo interface",B*55,-5.1,0);I.rotation.z=B*.135,nt(I,"Relay shell",h,0,0,.67,14,15.1,1.6,.74),nt(I,"Damping mat",l,0,0,1.64,11.5,12,.85,.4),nt(I,"Actuator IC",a,0,.2,2.27,7.9,8,1.02,.44),nt(I,"Flexible ribbon",d,4.8*B,1.2,2.85,1.3,12,.11);for(let Ce of[-1,1]){nt(I,"Bridge",c,0,Ce*6.63,3.2,16,1.63,1,.23);for(let Fe of[-1,1])K(I,Fe*6.4,Ce*6.63,3.95,.68);nt(I,"Retainer wire",c,Ce*3,0,2.96,.24,11,.24)}nt(I,"Retainer clip",c,0,-4.9,2.97,6,.39,.25);for(let[Ce,Fe,R,b]of[[45,-21,9,.39],[69,-8,14,.17],[31,29,12,-.16],[54,-45,8,-.51],[65,20,8,.29],[72,-31,11,.07]]){let X=Lt(Q,"Tie bar",Ce*B,Fe,1.7);X.rotation.z=B*b,nt(X,"Plate",h,0,0,0,2.01,R,.78,.35);for(let te of[-1,1])K(X,0,te*(R/2-.98),.44,.6)}let G=(Ce,Fe,R=.36)=>{for(let b=1;b<Ce.length;b++){let[X,te]=Ce[b-1],[oe,se]=Ce[b],Ue=Math.hypot(oe-X,se-te);nt(Q,"Copper flex",d,B*(X+oe)/2,(te+se)/2,R,Ue+Fe*.6,Fe,.16).rotation.z=Math.atan2(se-te,(oe-X)*B)}};G([[58,-44],[68,-44],[72,-19],[68,-14],[68,8],[62,19],[58,25]],1.24),G([[50,-34],[47,-21],[51,-12],[62,-12],[65,3],[58,6],[39,6],[33,10],[29,27],[30,37],[34,39]],1.34,.49),G([[53,-46],[58,-49],[65,-48]],1.59),G([[43,-14],[44,-8],[38,-3],[28,0]],1.17),G([[31,33],[45,33],[55,24],[61,20]],1.45);for(let Ce=0;Ce<5;Ce++)G([[43+Ce*.51,-16],[43+Ce*.51,-9],[39+Ce*.51,-5]],.19,.82);let J=Lt(Q,"SMD network");for(let[Ce,Fe,R,b]of[[66,3,6,.22],[60,31,4,.62],[45,-10,7,.24],[28,26,5,-.05],[67,-49,6,-1.5],[72,-22,8,.14],[36,-14,4,-1.36],[32,33,4,-1.52],[59,-47,3,1.32]])for(let X=0;X<R;X++){let te=B*(Ce+X*1.45*Qr(b)),oe=Fe-X*1.45*pl(b);nt(J,"Capacitor",X%3?a:h,te,oe,.94,1.9,.9,.88).rotation.z=B*b;for(let se of[-1,1])nt(J,"Solder",c,te+B*.91*se*pl(b),oe+.91*se*Qr(b),.97,.43,.86,.89).rotation.z=B*b}jr(J);let ie=[[44,-13],[46,-10],[48,-2],[50,1],[62,2],[65,6],[65,15],[67,14],[70,2],[74,-14],[76.3,-31],[75,-40],[71,-48],[66,-51],[60,-51.5],[54,-47],[50,-40],[45,-26]],re=ml(ie.map(([Ce,Fe])=>[Ce*B,Fe]));re.holes.push(ul(60*B,-30,21.8,27,B*.1396));let pe=dl(V,"Clear carrier",g,re,5.7,.48,.07);pe.renderOrder=1,fl(V,"Polished edge",m,ie.map(([Ce,Fe])=>[Ce*B,Fe,6.2]),.18,!0);let le=Lt(V,"Grip lens fasteners");for(let[Ce,Fe]of[[49,-9],[66,-1],[71,-14],[59,-48],[47,-21],[73,-36]])K(le,B*Ce,Fe,6.13,.61);jr(le);for(let[Ce,Fe]of[[61,-46],[44,-10],[33,32]])Wt(Q,"Indicator LED",p,Ce*B,Fe,1.38,.66,.95);let ve=Lt(T,"Menu key",B*30.1,28.6,4);ve.rotation.z=-B*.29,nt(ve,"Key escutcheon",c,0,0,0,3.75,10,5.3,1.63),nt(ve,"Push key",r,0,0,2.9,2.88,8.9,2.57,1.25);for(let Ce=-1;Ce<=1;Ce++)nt(ve,"Mark",i,0,Ce*.69,4.25,1.42,.16,.09)}nt(k,"Cell insulator",l,0,0,.1,47,34,10.65,1.76),nt(k,"Sealed pouch",a,0,0,-4.95,44,30,1.8,.81),nt(k,"Printed sleeve",o,0,0,-5.98,39,24,.28,.1);for(let B=0;B<5;B++)nt(k,"Label line",c,-3+B,-4.8+B*2,-6.17,23-B*2,.33,.12);for(let B of[-1,1])nt(k,"Locking tab",h,22*B,0,-4,1.45,15,4,.52);for(let B=0;B<3;B++)fl(k,"Harness",[_,r,i][B],[[12+B,15,0],[13+B,19,0],[16+B,20,2],[16+B,18,6]],.41);nt(k,"JST connector",i,17,17.5,5.76,5,2.1,2.1,.34);let w=ml([[-24,34],[24,34],[24,19.1],[12,19.1],[8,14.5],[6.1,8.2],[6.1,-13.9],[4,-16.8],[-4,-16.8],[-6.1,-13.9],[-6.1,8.2],[-8,14.5],[-12,19.1],[-24,19.1]]);dl(D,"Logic laminate",o,w,-1.1,1.13,.09);let L=Lt(D,"Board routing and passives");for(let[B,Q,ye]of[[0,-5,6.5],[-12,25,7],[0,26,10],[13,24,6],[18,29,4],[3.3,-11,2.7],[-3.2,-11,2.7]]){nt(D,"BGA",a,B,Q,.76,ye,ye,1.3,.25),nt(L,"Die lid",h,B,Q,1.45,ye*.59,ye*.42,.09),Wt(L,"Pin one",u,B-ye*.31,Q+ye*.32,1.46,.16,.05);for(let I=-1;I<=1;I+=2)for(let G=0;G<ye*1.42;G++)nt(L,"Lead",c,B+I*(ye/2+.13),Q-ye/2+.4+G*.65,.43,.63,.23,.48)}for(let B=-4;B<=4;B++)for(let Q of[-1,1])nt(L,"Trace",f,Q*4.7+B*.18,-5,.175,.084,15,.043),nt(L,"Trace",f,Q*(13+B*.41),20.3,.174,.17,2,.041),nt(L,"Chip capacitor",B%3?c:a,21.78*Q,26.6+B*1.31,.48,1.82,.69,.65),Wt(L,"Via",u,Q*5.76,B*1.49-3.7,.22,.16,.06);for(let B of[-1,1]){Wt(D,"Power indicator LED",p,B*3.1,1.01,1.91,.85,.72);for(let Q=0;Q<6;Q++)nt(L,"Speaker pin",u,B*(Q+.46),12.5,.81,.51,2.32,.75);for(let[Q,ye]of[[21.8,32],[4.9,-13],[9,19.9]])K(L,Q*B,ye,.45,.67)}jr(L);let W=Lt(D,"Speaker module",0,8.7,0);nt(W,"Acoustic cavity",r,0,0,3.9,17.9,9.44,7.17,1.3),nt(W,"Speaker surround",c,0,0,7.48,17.4,8.85,.95,.45),nt(W,"Grille",a,0,0,8,16.65,8.01,.69,.33);for(let B of[-1,1])for(let Q=0;Q<(B===1?5:4);Q++)Wt(W,"Port",l,(Q-(B===1?2:1.5))*2.73,B*1.53,8.38,.86,.12);nt($,"Microphone flange",c,0,.1,2.7,12.1,5.71,4.94,2.28);let j=nt($,"Mute key",a,0,0,5.07,11.46,5.5,3.4,1.68);return nt($,"Microphone LED bar",v,0,-2.32,5.85,6.2,.64,.55,.24),nt(T,"USB-C",c,0,44.8,0,11.2,4.8,4.31,1.85),nt(T,"Receptacle",l,0,47.21,0,9.7,.32,3.29,.14),nt(T,"Tongue",a,0,47.38,0,7.24,.24,.79,.11),Wt(T,"Audio jack collar",h,0,-18.51,-5,2.54,2.1).rotation.x=0,Wt(T,"Jack",l,0,-19.64,-5,1.84,.2).rotation.x=0,e&&(e.register("front_shell",U,"\u524D\u73CD\u73E0\u767D\u5916\u58F3 (PC-ABS)"),e.register("rear_shell",S,"\u53EF\u62C6\u5378\u540E\u5E95\u58F3 (PC-ABS)"),e.register("mid_frame",T,"\u78B3\u7EA4\u7EF4\u4E2D\u6846\u9AA8\u67B6"),e.register("main_pcb",D,"\u4E3B\u63A7\u903B\u8F91 PCB \u4E0E\u626C\u58F0\u5668"),e.register("battery",k,"1560 mAh \u9502\u7535\u6C60\u5305"),e.register("clear_windows",V,"\u63E1\u628A\u900F\u660E\u89C2\u5BDF\u7A97"),e.register("mute_button",$,"\u9759\u97F3\u6309\u952E\u4E0E\u72B6\u6001\u6307\u793A\u706F")),B=>{let Q=B.exploded_ratio,ye=B.shell_offsets,I=B.visible_layers,G=B.assembly_active?B.assembly_fly:null;U.visible=I.shell!==!1&&(!G||G.front_shell.visible),S.visible=I.shell!==!1&&(!G||G.rear_shell.visible),T.visible=I.frame!==!1&&(!G||G.frame.visible),V.visible=I.shell!==!1&&(!G||G.frame.visible),D.visible=I.pcb!==!1&&(!G||G.pcb.visible),k.visible=I.battery!==!1&&(!G||G.battery.visible),U.position.z=ye.front_shell+Q*32+(G?G.front_shell.fly_z:0),S.position.z=-ye.rear_shell-Q*46+(G?G.rear_shell.fly_z:0),T.position.z=G?G.frame.fly_z:0,k.position.z=-9-ye.battery-Q*25+(G?G.battery.fly_z:0),D.position.z=Q*12+(G?G.pcb.fly_z:0),V.position.z=ye.front_shell*.55+Q*18+(G?G.frame.fly_z:0),j.position.z=5.07-(B.mute_press||0)*.7;let J=!!B.xray;for(let le of C)le.transparent=J,le.opacity=J?.14:1,le.depthWrite=!J,le.needsUpdate=!0;U.traverse(le=>{le.isMesh&&(le.castShadow=!J)}),S.traverse(le=>{le.isMesh&&(le.castShadow=!J)});for(let le of E)le.transparent=J,le.opacity=J?.42:1,le.depthWrite=!J,le.needsUpdate=!0;let ie=B.power?1:0,re=ie?.14*Math.sin(B.time*4.2):0,pe=(B.l2_force_n+B.r2_force_n)/24*.85;ie?(p.color.setHex(16746812),p.emissive.setHex(16730633),p.emissiveIntensity=2.35+pe+re,B.muted?(v.color.setHex(16759603),v.emissive.setHex(16750608),v.emissiveIntensity=2.75+re):(v.color.setHex(15398655),v.emissive.setHex(8965375),v.emissiveIntensity=1.65)):(p.color.setHex(2757130),p.emissive.setHex(0),p.emissiveIntensity=0,v.color.setHex(2302240),v.emissive.setHex(0),v.emissiveIntensity=0)}}var xd=Math.PI*2;function kt(s,e,t=0,n=0,i=0,r="",o=""){let a=new rt;return a.name=e,r&&(a.userData.partId=r),o&&(a.userData.label=o),s.add(a),a.position.set(t,n,i),a}function Nn(s,e,t,n,i=0,r=0,o=0){let a=new pt(t,n);return a.name=e,a.position.set(i,r,o),s.add(a),a}function yd(s,e,t,n,i,r,o,a,l,c=0){return Nn(s,e,c?new Fi(o,a,l,1,c):new Ct(o,a,l),t,n,i,r)}function qn(s,e,t,n,i,r,o=0){let a=new hi(n,{depth:r-2*o,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:2,curveSegments:10,steps:1});return Nn(s,e,a,t,0,0,i+o)}function fs(s,e=64,t,n){let i=[],r=[],o;s.forEach(([l,c],h)=>{let u=[];for(let d=0;d<e;d++){let f=xd*d/e,_=l;if(t)for(let{a:g,c:m}of t.planes){let p=Math.cos(f-g);p>0&&(_=Math.min(_,m/p-(t.outer?t.outer-l:0)))}n&&(_+=n(f,h)),u.push(!l&&d?u[0]:i.length/3),(l||!d)&&i.push(_*Math.cos(f),_*Math.sin(f),c)}if(o)for(let d=0;d<e;d++){let f=(d+1)%e;o[d]!==o[f]&&r.push(o[d],o[f],u[d]),u[d]!==u[f]&&r.push(u[d],o[f],u[f])}o=u});let a=new at;return a.setAttribute("position",new Je(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function Qe(s,e,t,n,i,r,o,a=.1,l,c=64){a=Math.min(a,o*.46,(i-n)*.46);let h=[[n?n+a:0,0],[i-a,0],[i,a],[i,o-a],[i-a,o],[n?n+a:0,o]];return n&&h.push([n,o-a],[n,a],[n+a,0]),Nn(s,e,fs(h,c,l),t,0,0,r)}function Bi(s,e,t,n,i){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(u,d)=>d));let r=[],o=[],a=[],l=new P,c=new P(0,0,1);for(let[u,d,f,_=0]of i){let g=r.length/3;for(let m=0;m<n.attributes.position.count;m++)l.fromBufferAttribute(n.attributes.position,m).applyAxisAngle(c,_),r.push(l.x+u,l.y+d,l.z+f),l.fromBufferAttribute(n.attributes.normal,m).applyAxisAngle(c,_),o.push(l.x,l.y,l.z);for(let m of n.index.array)a.push(m+g)}let h=new at;return h.setAttribute("position",new Je(r,3)),h.setAttribute("normal",new Je(o,3)),h.setIndex(a),Nn(s,e,h,t)}var gl=(s,e,t,n=0)=>Array.from({length:s},(i,r)=>{let o=xd*r/s+n;return[e*Math.cos(o),e*Math.sin(o),t,o]});function Ot(s,e,t,n,i){return new vn({name:s,color:e,metalness:t,roughness:n,...i})}function Gg(){return{carbon:Ot("Control \xB7 graphite PBT",1842464,.24,.39),rubber:Ot("Control \xB7 fine-grain rubber",2236964,.01,.76),black:Ot("Control \xB7 black enamel",1052691,.12,.32),frame:Ot("Control \xB7 smoked nylon",3487552,.29,.35),pewter:Ot("Control \xB7 satin gunmetal",7567228,.74,.32),silver:Ot("Control \xB7 turned steel",13290961,.8,.21),ceramic:Ot("Control \xB7 white inlay",16119542,.08,.24),bronze:Ot("Control \xB7 brass contacts",14990196,.72,.35),copper:Ot("Control \xB7 winding",11953208,.6,.34),orangeHalo:Ot("Control \xB7 orange stick halo ring",16739871,.42,.28,{emissive:16729344,emissiveIntensity:1.45}),pad:Ot("Control \xB7 white microtexture",16382975,.025,.43),acrylic:Ot("Control \xB7 transparent polycarbonate",11646913,.14,.12,{transparent:!0,opacity:.105,depthWrite:!1,side:Tt}),clear:Ot("Control \xB7 clear top lens",16316664,.03,.16,{transparent:!0,opacity:.156,depthWrite:!1,side:Tt}),frosted:Ot("Control \xB7 frosted plunger",13224390,.19,.33,{transparent:!0,opacity:.36,depthWrite:!1}),lightbar:Ot("Touch \xB7 RGB lightbar core",2001151,.08,.18,{emissive:2001151,emissiveIntensity:3.1}),lightbarHalo:new nn({name:"Touch \xB7 RGB additive halo",color:2001151,transparent:!0,opacity:.46,blending:Ii,depthWrite:!1,side:Tt}),playerLedOn:Ot("Touch \xB7 player micro-LED",14217727,.1,.2,{emissive:8180991,emissiveIntensity:2.9}),playerLedOff:Ot("Touch \xB7 inactive micro-LED",1843238,.1,.45)}}function Hg(s,e,t){Bi(s,"Countersunk head array",e.silver,fs([[0,0],[.68,0],[.88,.13],[.84,.31],[.64,.4],[0,.4]],16),t),Bi(s,"Hex sockets",e.black,fs([[0,.39],[.425,.39],[.415,.42],[0,.42]],6),t)}function _d(s,e,t,n){let i=t<0?"stick_l":"stick_r",r=t<0?"L3 \u5DE6\u53CC\u8F74\u6447\u6746":"R3 \u53F3\u53CC\u8F74\u6447\u6746",o=kt(s,t<0?"L3 \xB7 analog joystick":"R3 \xB7 analog joystick",t*25,-1,0,i,r),a={planes:[{a:Math.atan2(19,t*23),c:14.79},{a:Math.atan2(17,-t*7),c:17.27},{a:Math.atan2(5.2,-t*16),c:16.55},{a:Math.atan2(-1,-t*.105),c:14.78}]},l=kt(o,"Fixed bearing seat");for(let[g,m]of[[5,-7],[7,4],[0,-11]])Qe(l,"Chassis standoff",e.carbon,.54,1.18,-.18,1.69,.14,null,24).position.set(g*t,m,-.18);Qe(l,"Anti-dust backing",e.carbon,0,14.42,1.51,.28,.08),Qe(l,"Flange",e.carbon,14.43,18.38,1.51,.44,.12,a,96),Qe(l,"Clear body",e.acrylic,14.52,18.34,1.95,4.23,.09,a,96),Qe(l,"Black seal",e.carbon,13.65,14.49,1.79,.74),Qe(l,"Gold wiper path",e.bronze,8.65,9.54,1.79,.1),Qe(l,"Resistive track",e.pewter,4.58,6.8,1.79,.12),Bi(l,"Load pads",e.bronze,new Ct(2.1,.67,.18),gl(12,11.32,1.88));let c=kt(o,"Clear retaining bezel");Qe(c,"Machined acrylic lip",e.acrylic,14.56,18.62,6.2,1.49,.096,a,96),Qe(c,"Polished rim",e.silver,18.4,18.58,7.67,.17,.042,{...a,outer:18.65},96),Qe(c,"Nickel inner trim",e.silver,14.54,14.76,7.66,.21,.07);let h=gl(12,16.14,7.73,t*Math.PI/12).filter(([g,m])=>a.planes.every(({a:p,c:v})=>g*Math.cos(p)+m*Math.sin(p)<v-.98));Bi(l,"Through inserts",e.pewter,fs([[0,1.95],[.56,1.95],[.56,6.15],[0,6.15]],16),h.map(([g,m])=>[g,m,0])),Hg(c,e,h);let u=kt(o,"Pull-out gimbal module");Qe(u,"Carrier pan",e.frame,0,13.32,1.97,.72,.19),Qe(u,"Encoder drum",e.carbon,11.54,13.56,2.69,5.66,.22),Qe(u,"Copper skirt",e.copper,13.18,14.28,3.38,.88,.13),Qe(u,"Orange accent halo crown",e.orangeHalo,12.88,14.48,8.32,1.15,.19),Qe(u,"Ring gear shoulder",e.copper,13.51,14.04,4.23,4.14,.13),Bi(u,"Encoder ribs \xB7 112",e.orangeHalo,new Ct(.42,.34,4.37),gl(112,14.03,6.28)),Bi(u,"Inward commutator teeth",e.copper,new Ct(1.4,.29,.77),gl(100,12.2,8.93)),Qe(u,"Aperture ring",e.pewter,10.83,11.53,5.3,.72);let d=kt(u,"X axis yoke",0,0,7.14);Qe(d,"Gimbal",e.frame,7.57,9.99,-1.42,3.5,.38);for(let g of[-1,1]){let m=Qe(d,"Trunnion \xB7 X",e.silver,0,1.02,0,1.76,.19,null,24);m.position.x=g*9.91,m.rotation.y=g*Math.PI/2;let p=Qe(d,"Trunnion \xB7 Y",e.silver,0,1.19,0,2.57,.19,null,24);p.position.y=g*5.23,p.rotation.x=-g*Math.PI/2,yd(d,"Return spring shoe",e.pewter,g*8.76,0,1.94,1.55,3.56,.94,.22)}let f=kt(d,"Y axis rocker");Nn(f,"Gimbal ball",fs([[0,-3.3],[3.8,-3.3],[5.01,-2.27],[5.58,-.69],[5.48,1.13],[4.27,2.76],[3.6,3.17],[0,3.17]]),e.carbon),Qe(f,"Lower ferrule",e.pewter,1.87,3.23,2.81,2.07,.28),Qe(f,"Keyed stem",e.silver,0,1.88,3.18,7.55,.24,null,12);let _=kt(f,"Replaceable thumb grip");return Qe(_,"Stem socket",e.carbon,1.95,3.48,7.12,3.93,.2),Nn(_,"Concave elastomer thumb pad",fs([[0,10.6],[3.4,10.6],[6.4,10.92],[8.72,11.47],[9.44,12.02],[9.84,12.54],[9.98,12.88],[10.02,13.15],[10.03,13.44],[10.03,13.73],[10,14.02],[9.97,14.33],[9.87,14.64],[9.66,14.98],[9.33,15.37],[8.85,15.68],[8.36,15.83],[7.46,15.86],[6.98,15.74],[6.6,15.48],[6,15.17],[5.31,14.99],[4.03,14.81],[2.5,14.65],[0,14.57]],192,null,(g,m)=>m>=6&&m<=13?.077*Math.cos(g*96+m*Math.PI):0),e.rubber),Qe(_,"Grip underskirt",e.carbon,4,9.09,11.4,.51,.14),n&&n.register(i,o,r),g=>{let m=g.assembly_active?g.assembly_fly?.sticks:null;o.visible=g.visible_layers.sticks!==!1&&(!m||m.visible),o.position.z=m?m.fly_z:0;let p=g.exploded_ratio;c.position.z=11*p,u.position.z=21*p,_.position.z=10*p;let v=t<0?g.sticks.lx:g.sticks.rx,M=t<0?g.sticks.ly:g.sticks.ry,y=Math.hypot(v,M),C=24*Math.PI/180/Math.max(1,y);d.rotation.x=-C*M,f.rotation.y=C*v}}function xl(s,e,t,n){let i=new Rt;return i.moveTo(0,e),i.lineTo(s,e+s),i.lineTo(s,t-n),i.quadraticCurveTo(s,t,s-n,t),i.lineTo(-s+n,t),i.quadraticCurveTo(-s,t,-s,t-n),i.lineTo(-s,e+s),i.closePath(),i}function Wg(s,e,t){if(t===1)Qe(s,"Circle",e.black,2.25,3.7,12.51,.43,.06);else if(t===2){let i=new Rt([[-.8,-3.96],[.8,-3.96],[.8,-.8],[3.96,-.8],[3.96,.8],[.8,.8],[.8,3.96],[-.8,3.96],[-.8,.8],[-3.96,.8],[-3.96,-.8],[-.8,-.8]].map(r=>new Se(...r)));qn(s,"Cross",e.black,i,12.51,.43,.046).rotation.z=Math.PI/4}else{let i=(a,l,c)=>t===0?[[-a,c],[a,c],[0,l]]:[[-a,-a],[a,-a],[a,a],[-a,a]],r=a=>a.map(l=>new Se(...l)),o=new Rt(r(i(t===0?4.12:3.19,4.1,-2.92)));o.holes.push(new Ln(r(i(t===0?1.99:1.85,1.79,-1.61)).reverse())),qn(s,t===0?"Triangle":"Square",e.black,o,12.51,.43,.05)}}function gd(s,e,t,n){let i=t<0,r=i?"dpad":"face_buttons",o=i?"\u5341\u5B57\u65B9\u5411\u952E (D-Pad)":"\u529F\u80FD\u6676\u900F\u9762\u952E (\u25B3\u25CB\xD7\u25A1)",a=kt(s,i?"D-pad":"Action keys",48*t,18,0,r,o),l={planes:[{a:Math.atan2(-19,-23*t),c:14.86},{a:Math.atan2(.51,t),c:15.33}]};for(let[u,d]of[[6,-8],[0,7],[-5,-5]])Qe(a,"Switch carrier standoff",e.carbon,.54,1.18,-.18,1.72,.14,null,24).position.set(u*t,d,-.18);let c={planes:[...l.planes,{a:Math.atan2(.15,t),c:14.87}]};Qe(a,"Switch board",e.carbon,0,16.34,1.54,.63,.21,c,96),Qe(a,"Membrane",e.frame,0,16.16,2.2,1.61,.27,c,96),Qe(a,"Bezel",e.pewter,14.56,16.33,3.81,1.16,.18,l,96),Qe(a,"Clear plate",e.acrylic,0,16.11,5.08,.91,.18,l,96);let h=[];for(let u=0;u<4;u++){let d=i?["North","East","South","West"][u]:["Triangle","Circle","Cross","Square"][u],f=u+(i?4:0),_=u*Math.PI/2,g=kt(a,d+" \xB7 switch",Math.sin(_)*9.5,Math.cos(_)*9.5);Qe(g,"Switch contact",e.pewter,0,i?3.41:5.4,3.84,.33),Qe(g,"Contact disc",e.bronze,0,1.99,4.18,.52,.14,null,32),Qe(g,"Spring tip",e.silver,0,.87,4.71,.35,.1,null,24),i||(Qe(g,"Lower key well",e.carbon,3.77,5.47,4.21,.86,.12),Qe(g,"Reflector",e.silver,4.91,5.8,6.02,.64,.1));let m=i?kt(a,d+" \xB7 direction key"):kt(g,d+" \xB7 crystal cap");if(m.userData.buttonIndex=f,m.userData.buttonName=d,i){m.rotation.z=-_;let v=xl(4.66,1.54,14.62,1.48),M=xl(3.92,2.61,13.89,1.08);v.holes.push(new Ln(M.getPoints().reverse())),qn(m,"White direction frame",e.ceramic,v,10.68,1.81,.12),qn(m,"Lens",e.clear,xl(3.72,2.93,13.69,.98),10.53,1.8,.072),qn(m,"Plunger",e.acrylic,xl(4.22,2.02,14.2,1.38),7.45,3.09,.16);let y=Qe(m,"Spring guide",e.acrylic,.9,2.56,7.26,1.02,.12,null,32);y.position.y=9.5}else Qe(m,"Clear stem",e.acrylic,2.65,5.26,7.49,2.81,.31),Qe(m,"Silver shoulder",e.silver,4.62,5.78,9.18,1.21,.21),Qe(m,"White inlay",e.ceramic,5.17,5.82,10.39,.86,.18),Qe(m,"Frosted core",e.frosted,0,4.93,9.89,1.84,.24),Nn(m,"Optical top",fs([[0,11.74],[4.73,11.74],[5.29,11.26],[5.78,11.27],[5.81,11.56],[5.43,12.07],[5.01,12.35],[4.58,12.49],[0,12.49]]),e.clear),Wg(m,e,u);let p=Qe(g,"Elastomer dome",e.acrylic,.57,3.55,6,i?1.26:1.49,.16,null,32);h.push({cap:m,spring:p,btnIndex:f})}return n&&n.register(r,a,o),u=>{let d=u.assembly_active?u.assembly_fly?.buttons:null;a.visible=u.visible_layers.buttons!==!1&&(!d||d.visible),a.position.z=d?d.fly_z:0,h.forEach(({cap:f,spring:_,btnIndex:g})=>{let m=(u.button_press[g]||0)*(i?1.35:1.05);f.position.z=30*u.exploded_ratio-m,_.scale.z=Math.max(.15,1-m/(i?1.26:1.49))})}}function yl(s){let e=new Rt,t=26.96-s,n=21.52-s,i=48-s,r=15+s;return e.moveTo(-t+4.1,i),e.lineTo(t-4.1,i),e.quadraticCurveTo(t+.4,i,t-.28,i-4.28),e.lineTo(n+.55,r+5.59),e.quadraticCurveTo(n-.32,r,n-6,r),e.lineTo(-n+6,r),e.quadraticCurveTo(-n+.32,r,-n-.55,r+5.59),e.lineTo(-t+.28,i-4.28),e.quadraticCurveTo(-t-.4,i,-t+4.1,i),e.closePath(),e}function Xg(s,e){let t=kt(s,"PS \xB7 raised mark",0,31.2,13),n=new Rt;n.moveTo(-1.94,5.98),n.lineTo(1.64,4.77),n.bezierCurveTo(3.78,4.04,4.27,3.06,4.24,1.24),n.bezierCurveTo(4.22,-.43,3.26,-1.22,1.75,-.64),n.lineTo(1.75,3.08),n.bezierCurveTo(1.72,4.06,.72,4.34,.72,3.4),n.lineTo(.72,-5.98),n.lineTo(-1.94,-5.12),n.closePath();let i=new Rt;i.moveTo(1.18,-2.26),i.bezierCurveTo(3.34,-1.44,5.7,-1.45,7.22,-2.08),i.bezierCurveTo(8.91,-2.81,7.33,-3.61,6.47,-3.92),i.lineTo(1.18,-5.84),i.lineTo(1.18,-4.33),i.lineTo(5.11,-2.93),i.bezierCurveTo(5.89,-2.54,4.54,-2.29,3.63,-2.67),i.lineTo(1.18,-3.54),i.closePath();let r=new Rt;r.moveTo(-2.4,-.69),r.lineTo(-2.4,-2.17),r.lineTo(-5.01,-3.11),r.bezierCurveTo(-6.12,-3.54,-4.84,-3.86,-3.6,-3.41),r.lineTo(-2.4,-2.97),r.lineTo(-2.4,-4.39),r.bezierCurveTo(-4.61,-4.74,-7.37,-4.27,-7.85,-3.59),r.bezierCurveTo(-8.32,-2.93,-7.21,-2.46,-6.46,-2.18),r.closePath(),[n,i,r].forEach((o,a)=>qn(t,["Vertical monogram","Right stroke","Left stroke"][a],e.black,o,0,.68,.062))}function qg(s,e,t){let n=kt(s,"Touchpad & RGB Lightbar",0,0,0,"touchpad","\u7535\u5BB9\u89E6\u63A7\u677F\u4E0E RGB \u706F\u5E26");for(let f of[-1,1])for(let[_,g]of[[18,21],[14.6,32]])Qe(n,"Touch sensor standoff",e.frame,.53,1.18,.13,5.64,.14,null,24).position.set(f*_,g,.13);qn(n,"Backing plate",e.carbon,yl(.46),5.77,.86,.25),qn(n,"RGB lightbar diffuser",e.lightbar,yl(.32),6.64,1.85,.18),qn(n,"Capacitive film",e.frame,yl(1.38),8.2,.74,.16);let i=[];for(let f=0;f<12;f++)i.push([0,19.55+f*2.04,8.98]);Bi(n,"Etched scan rows",e.copper,new Ct(36,.19,.06),i),Bi(n,"Sense columns",e.bronze,new Ct(.13,23.6,.049),Array.from({length:19},(f,_)=>[(_-9)*1.99,30.89,9.04]));let r=kt(n,"RGB lightbar flank strips");for(let f of[-1,1]){let _=[new P(f*26.85,45.2,11.45),new P(f*25.4,37,11.6),new P(f*23.8,28,11.6),new P(f*21.85,19.5,11.45),new P(f*19.6,15.6,11.15)],g=new $t(_);Nn(r,"Flank RGB core "+(f<0?"L":"R"),new Zt(g,28,.72,10,!1),e.lightbar);let m=Nn(r,"Flank RGB halo "+(f<0?"L":"R"),new Zt(g,28,1.85,10,!1),e.lightbarHalo);m.renderOrder=4}let o=new $t([new P(-23.5,47.6,11.2),new P(0,47.9,11.4),new P(23.5,47.6,11.2)]);Nn(r,"Top RGB wash core",new Zt(o,24,.48,8,!1),e.lightbar);let a=Nn(r,"Top RGB wash halo",new Zt(o,24,1.35,8,!1),e.lightbarHalo);a.renderOrder=4;let l=new Or(2001151,340,82,2);l.position.set(0,32,22),n.add(l);let c=kt(n,"Player indicator micro-LEDs",0,14.15,11.4),h=[];for(let f=-2;f<=2;f++){let _=f===0,g=yd(c,"Player LED "+(f+3),_?e.playerLedOn:e.playerLedOff,f*3.1,0,0,_?1.55:.9,.55,.42,.16);h.push({led:g,isCenter:_})}let u=kt(n,"Click pivot",0,46,0),d=kt(u,"Face and emblem",0,-46,0);return qn(d,"Touchpad \xB7 soft white",e.pad,yl(.88),9.54,3.46,.73),Xg(d,e),t&&t.register("touchpad",n,"\u7535\u5BB9\u89E6\u63A7\u677F\u4E0E RGB \u706F\u5E26"),f=>{let _=f.assembly_active?f.assembly_fly?.touchpad:null;n.visible=f.visible_layers.touchpad!==!1&&(!_||_.visible);let g=f.exploded_ratio,m=f.shell_offsets.touchpad||0;n.position.z=g*16+m*.4+(_?_.fly_z:0),u.rotation.x=.032*(f.touchpad_click||0),u.position.z=Math.max(0,26*g+m*.6);let p=!!f.power,v=new et(f.lightbar_color||"#1e88ff"),M=.88+.12*Math.sin(f.time*2.6),y=f.selftest_active?1.35:1;p?(e.lightbar.color.copy(v),e.lightbar.emissive.copy(v),e.lightbar.emissiveIntensity=3.2*M*y,e.lightbarHalo.color.copy(v),e.lightbarHalo.opacity=.44*M*y,r.visible=!0,l.color.copy(v),l.intensity=340*M*y,e.playerLedOn.color.setHex(15267839),e.playerLedOn.emissive.setHex(9426687),e.playerLedOn.emissiveIntensity=3):(e.lightbar.color.setHex(2040876),e.lightbar.emissive.setHex(0),e.lightbar.emissiveIntensity=0,e.lightbarHalo.opacity=0,r.visible=!1,l.intensity=0,e.playerLedOn.color.setHex(1843238),e.playerLedOn.emissive.setHex(0),e.playerLedOn.emissiveIntensity=0)}}function vd(s,e){let t=Gg(),n=[_d(s,t,-1,e),_d(s,t,1,e),gd(s,t,-1,e),gd(s,t,1,e),qg(s,t,e)];return i=>{if(i.power){let r=1.38+.18*Math.sin(i.time*3.1);t.orangeHalo.color.setHex(16740900),t.orangeHalo.emissive.setHex(16729344),t.orangeHalo.emissiveIntensity=r}else t.orangeHalo.color.setHex(5381396),t.orangeHalo.emissive.setHex(0),t.orangeHalo.emissiveIntensity=0;for(let r of n)r(i)}}var Xt=Math.PI,Yn=2*Xt,_i=P,eh=s=>he(s)**2*(3-2*he(s)),th=Xt/180;function wt(s,e,t=0,n=0,i=0,r="",o=""){let a=new rt;return a.name=e,a.position.set(t,n,i),r&&(a.userData.partId=r),o&&(a.userData.label=o),s.add(a),a}function bn(s,e,t,n,i=0,r=0,o=0){let a=new pt(t,n);return a.name=e,a.position.set(i,r,o),s.add(a),a}function eo(s,e,t,n){let i=new Ln;i.absarc(e,t,n,0,Yn,!0),s.holes.push(i)}function to(s,e,t=.055,n=8){let i=new hi(s,{depth:Math.max(.05,e-2*t),bevelEnabled:t>0,bevelSize:t,bevelThickness:t,curveSegments:n,bevelSegments:2,steps:1});return i.translate(0,0,t),i}function Yg(){let s=new Rt;s.moveTo(.4,8.05),s.bezierCurveTo(-.65,8.05,-.65,6.25,.27,5.78),s.lineTo(3.33,4.25),s.bezierCurveTo(6.45,2.57,9.12,1.51,9.91,-3.85),s.bezierCurveTo(10.1,-5.12,10.56,-6.01,11.96,-6.13),s.lineTo(13.33,-6.16),s.bezierCurveTo(14.42,-6.24,14.19,-5.3,14.13,-4.18),s.bezierCurveTo(13.95,1.65,12.9,6.86,7.6,7.43),s.lineTo(.4,8.05);let e=to(s,22.9,.58,12);e.translate(0,0,-11.45),e.applyMatrix4(new ut().makeBasis(new _i(0,1,0),new _i(0,0,1),new _i(1,0,0)));let t=e.getAttribute("position"),n=e.getAttribute("normal"),i=new Map,r=[];for(let o=0;o<t.count;o++){let a=[t.getX(o),t.getY(o),t.getZ(o)].map(l=>Math.round(l*5e3)).join("/");i.has(a)||i.set(a,new _i),i.get(a).add(new _i().fromBufferAttribute(n,o)),r.push(a)}for(let o=0;o<t.count;o++){let a=i.get(r[o]).normalize();n.setXYZ(o,a.x,a.y,a.z)}return e}function Md(s){let e=new Rt;switch(s){case"L":e.moveTo(0,0),e.lineTo(2.06,0),e.lineTo(2.06,.42),e.lineTo(.46,.42),e.lineTo(.46,3.3),e.lineTo(0,3.3);break;case"R":{e.moveTo(0,0),e.lineTo(.45,0),e.lineTo(.45,1.38),e.lineTo(1.12,1.38),e.lineTo(1.98,0),e.lineTo(2.51,0),e.lineTo(1.58,1.42),e.bezierCurveTo(2.71,1.53,2.8,3.3,1.33,3.3),e.lineTo(0,3.3);let t=new Ln;t.moveTo(.45,1.78),t.lineTo(.45,2.9),t.lineTo(1.28,2.9),t.bezierCurveTo(2.15,2.9,2.2,1.78,1.27,1.78),t.closePath(),e.holes.push(t);break}case"2":e.moveTo(0,0),e.lineTo(2.34,0),e.lineTo(2.34,.42),e.lineTo(.6,.42),e.bezierCurveTo(.85,1.02,2.29,1.52,2.29,2.39),e.bezierCurveTo(2.29,3.77,.08,3.66,.04,2.37),e.lineTo(.51,2.37),e.bezierCurveTo(.54,3.15,1.85,3.19,1.85,2.39),e.bezierCurveTo(1.85,1.72,0,1.03,0,.19);break;case"1":e.moveTo(.42,0),e.lineTo(2.19,0),e.lineTo(2.19,.36),e.lineTo(1.54,.36),e.lineTo(1.54,3.3),e.lineTo(1.17,3.3),e.lineTo(.24,2.71),e.lineTo(.24,2.29),e.lineTo(1.05,2.77),e.lineTo(1.05,.36),e.lineTo(.42,.36);break}return e.closePath(),to(e,.042,0)}var nh=.7,Ks=[12,10,8],bd=20*th,Oi=Ks.map(s=>s*nh/2),ps=[49.2-46,49.2-(Oi[0]+Oi[1]+.035)-46,49.2-(Oi[0]+2*Oi[1]+Oi[2]+.07)-46];function $g(s){let e=new Rt,t=Ks[s],n=Oi[s],i=n*Math.cos(bd),r=n+nh*.9,o=n-nh*1.2,a=u=>Math.tan(u)-u,l=u=>Xt/(2*t)+a(bd)-a(u)-.012,c=(u,d,f)=>[u*Math.cos(Yn*f/t+d),u*Math.sin(Yn*f/t+d)];for(let u=0;u<t;u++){e[u?"lineTo":"moveTo"](...c(o,-Xt/t,u)),e.lineTo(...c(o,-l(0)-.037,u));for(let d=0;d<=5;d++){let f=i+(r-i)*d/5;e.lineTo(...c(f,-l(Math.acos(i/f)),u))}for(let d=5;d>=0;d--){let f=i+(r-i)*d/5;e.lineTo(...c(f,l(Math.acos(i/f)),u))}e.lineTo(...c(o,l(0)+.037,u))}e.closePath(),eo(e,0,0,.65);let h=[6,5,0][s];for(let u=0;u<h;u++){let d=(u+.5)*Yn/h,f=s===0?2.3:1.82;eo(e,f*Math.cos(d),f*Math.sin(d),s===0?.85:.68)}return to(e,1.38,.045,6)}function Zg(s){let l=-.32*Xt,c=.64*Xt,h=c/9,u=new Rt;u.moveTo(2.25*Math.cos(l-.14),2.25*Math.sin(l-.14)),u.lineTo((4.48-.3)*Math.cos(l-.06),(4.48-.3)*Math.sin(l-.06));for(let M=0;M<9;M++){let y=l+M*h,N=y+h*.18,C=y+h*.32,E=y+h*.62,U=y+h*.76,S=y+h;u.lineTo(4.48*Math.cos(y),4.48*Math.sin(y)),u.lineTo(4.48*Math.cos(N),4.48*Math.sin(N)),u.lineTo(6.12*Math.cos(C),6.12*Math.sin(C)),u.lineTo(6.12*Math.cos(E),6.12*Math.sin(E)),u.lineTo(4.48*Math.cos(U),4.48*Math.sin(U)),u.lineTo(4.48*Math.cos(S),4.48*Math.sin(S))}let d=l+c;u.lineTo((4.48+.5)*Math.cos(d+.12),(4.48+.5)*Math.sin(d+.12)),u.lineTo((2.25+.6)*Math.cos(d+.28),(2.25+.6)*Math.sin(d+.28)),u.absarc(0,0,2.25,d+.26,l-.14,!0),u.closePath(),eo(u,0,0,1.05);for(let M of[.3,.7]){let y=l+c*M;eo(u,3.35*Math.cos(y),3.35*Math.sin(y),.56)}let f=to(u,4.5,.06,6),_=f.getAttribute("position"),g=_.count,m=new Float32Array(g),p=new Float32Array(g*3),v=l+c*.52;for(let M=0;M<g;M++){let y=_.getX(M),N=_.getY(M),C=_.getZ(M),E=(C/4.5-.5)*.11*s,U=Math.cos(E),S=Math.sin(E),T=y*U-N*S,D=y*S+N*U;_.setXYZ(M,T,D,C-4.5*.5);let k=Math.hypot(T,D),V=Math.atan2(D,T),$=Math.atan2(Math.sin(V-v),Math.cos(V-v)),K=Math.exp(-($*$)/(2*.26*.26)),z=Math.exp(-Math.pow((k-(4.48+.15))/.85,2)),Z=Math.exp(-Math.pow((k-6.12)/.75,2))*.62,O=Math.exp(-Math.pow((k-1.35)/.65,2))*.55,ce=.88+.12*Math.abs(C/4.5-.5)*2,de=(.14+.88*K*Math.max(z,Z)+.28*z+O*(.5+.5*K))*ce,fe=he(de,.08,1);m[M]=fe,p[M*3]=.91,p[M*3+1]=.87,p[M*3+2]=.81}return f.setAttribute("color",new Et(p,3)),f.userData.stressWeights=m,f.computeVertexNormals(),f}function Jg(s,e,t){let n=new rt;n.name="Steel helical worm (z1=1)";let i=new pt(new Gt(.68,.68,7.6,20),t);i.rotation.z=Xt/2,n.add(i);for(let h of[-3.55,3.55]){let u=new pt(new Gt(1.12,1.12,.55,20),s);u.rotation.z=Xt/2,u.position.x=h,n.add(u)}let r=[],o=6,a=120;for(let h=0;h<=a;h++){let u=h/a,d=-3.1+u*6.2,f=u*o*Yn,_=1.18;r.push(new _i(d,_*Math.cos(f),_*Math.sin(f)))}let l=new $t(r),c=new pt(new Zt(l,140,.25,8,!1),e);return c.name="Helical thread ridge",n.add(c),n}function Kg(){let s=new Gt(1.06,1.06,19.6,24,14);s.rotateZ(-Xt/2);let e=s.getAttribute("position"),t=new Float32Array(e.count),n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){let r=e.getX(i),o=he(.18+.68*Math.exp(-Math.pow((Math.abs(r)-6.8)/2.6,2)),.12,.92);t[i]=o,n[i*3]=.85,n[i*3+1]=.84,n[i*3+2]=.83}return s.setAttribute("color",new Et(n,3)),s.userData.stressWeights=t,s}function Sd(s,e,t,n){let i=s.getAttribute("color"),r=s.userData.stressWeights;if(!(!i||!r)){for(let o=0;o<r.length;o++)if(t){let a=he(r[o]*(.28+.78*e),.04,1),[l,c,h]=Jc(a);i.setXYZ(o,l,c,h)}else i.setXYZ(o,n[0],n[1],n[2]);i.needsUpdate=!0}}function Td(s,e){let t=new Map,n=[];function i(z,Z){return t.has(z)||t.set(z,Z()),t.get(z)}function r(z,Z,O,ce,de={}){return new vn({name:z,color:Z,metalness:O,roughness:ce,...de})}let o=r("EPDM \xB7 soft stops",1447192,.035,.65),a=r("Graphite \xB7 moulded trigger",3289398,.16,.3),l=r("Gunmetal \xB7 motor casing",4934997,.66,.39),c=r("Nylon \xB7 drive carrier",2434346,.1,.53),h=r("Satin stainless \xB7 coil jacket",11840934,.88,.275),u=r("Hardened steel \xB7 worm helix",14541546,.92,.2),d=r("Nickel \xB7 flanged end plates",9276304,.88,.26),f=r("Chrome \xB7 turned shafts",14211027,.89,.22),_=r("Spring steel \xB7 torsion coil",13094358,.86,.22),g=r("Brass \xB7 reduction train",16171844,.72,.26,{emissive:6041092,emissiveIntensity:.28}),m=r("Plate \xB7 recessed dark window",1118742,.05,.72),p=r("Armature \xB7 copper rotor witness",16734744,.34,.32,{emissive:12727296,emissiveIntensity:.32}),v=r("Enamel \xB7 copper windings",12150070,.78,.35),M=r("Ivory \xB7 embossed legends",16447990,.04,.4),y=r("PVC \xB7 positive lead",15033911,.04,.43),N=r("Insulator \xB7 nylon",13157303,.03,.55);function C(z,Z,O,ce,de,fe,Me,we,Ne,x=.22){let w=i("box"+[Me,we,Ne,x],()=>x?new Fi(Me,we,Ne,2,x):new Ct(Me,we,Ne));return bn(z,Z,w,O,ce,de,fe)}function E(z,Z,O,ce,de,fe,Me,we,Ne="y",x=32,w=Me){let L=i("cyl"+[Me,we,x,w],()=>new Gt(w,Me,we,x,1)),W=bn(z,Z,L,O,ce,de,fe);return Ne==="x"&&(W.rotation.z=-Xt/2),Ne==="z"&&(W.rotation.x=Xt/2),W}function U(z,Z,O,ce,de,fe,Me,we,Ne="y"){let x=i("ring"+[Me,we],()=>new es(Me,we,8,Me>4?48:24)),w=bn(z,Z,x,O,ce,de,fe);return Ne==="y"&&(w.rotation.x=Xt/2),Ne==="x"&&(w.rotation.y=Xt/2),w}function S(z,Z,O,ce,de){let fe=new $t(ce.map(Me=>new _i(...Me)));return bn(z,Z,new Zt(fe,Math.max(12,ce.length*3),de,7,!1),O)}function T(z,Z,O,ce,de=.76){let fe=wt(z,"Retainer screw",Z,O,ce);E(fe,"Head",d,0,0,0,de,.35,"z",18,de*.83);for(let Me=0;Me<2;Me++)C(fe,"Cross recess",o,0,0,.182,de*1.13,de*.26,.026,0).rotation.z=.53+Me*(Xt/2)}function D(z,Z,O,ce,de=1){let fe=wt(z,"Mark \xB7 "+Z,0,O,ce);return fe.scale.setScalar(de),bn(fe,"Side "+Z[0],i(Z[0],()=>Md(Z[0])),M,-2.59,-1.65,0),bn(fe,"Key "+Z[1],i(Z[1],()=>Md(Z[1])),M,.3,-1.65,0),fe}function k(z,Z){let O=z>0,ce=O?"trigger_r2":"trigger_l2",de=O?"shoulder_r1":"shoulder_l1",fe=O?"sector_gear_r2":"sector_gear_l2",Me=O?"R2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+\u6247\u5F62\u5757)":"L2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+\u6247\u5F62\u5757)",we=wt(s,Z+" \xB7 adaptive trigger cassette",z*46,0,0,ce,Me),Ne=ae=>z*ps[ae],x=wt(we,"Bearing plate"),w=39.25,L=i("Cassette bore "+z,()=>{let ae=new Rt;return ae.moveTo(-10.2,-4),ae.lineTo(10.2,-4),ae.quadraticCurveTo(10.6,-4,10.6,-3.6),ae.lineTo(10.6,3.6),ae.quadraticCurveTo(10.6,4,10.2,4),ae.lineTo(-10.2,4),ae.quadraticCurveTo(-10.6,4,-10.6,3.6),ae.lineTo(-10.6,-3.6),ae.quadraticCurveTo(-10.6,-4,-10.2,-4),eo(ae,Ne(2)+4.7*z,0,3.71),to(ae,2.6,.045,18)});bn(x,"Gear bed",L,c,z*-4.7,w,1.1),C(x,"Drive cover insert",l,z*.54,w,4.58,13.48,7.4,1.81,.22);for(let ae of[0,1])E(x,"Counterbore",c,Ne(ae),w,6.48,Oi[ae]+.65,2.17,"z",48),E(x,"Recessed window",m,Ne(ae),w,7.67,Oi[ae]+.85,.37,"z",48);let W=50.5,j=3.05,B=2.73;C(x,"Saddle rail",c,0,45.21,6.12,15.52,3.26,.86,.28);for(let ae of[-1,1]){let Ye=z*(ae<0?-7.8:3.22);C(x,"Saddle foot",l,Ye,43.24,3.83,1.18,2.4,5.45,.19),C(x,"Pivot ear",l,ae*7.17,49.44,3.42,1.24,4.55,6.55,.44),C(x,"Bridge",l,ae*7.17,46.94,6.12,1.24,2.54,.86,.2),E(x,"Bushing",d,ae*7.2,W,j,1.89,1.41,"x")}let Q=wt(x,"Torsion return spring",0,W,j),ye=[];for(let ae=0;ae<=96;ae++){let Ye=Yn*6*ae/96;ye.push([-2.9+ae*.06,1.65*Math.cos(Ye),1.65*Math.sin(Ye)])}S(Q,"Torsion coil",_,ye,.25),S(Q,"Spring fixed leg",_,[[-2.9,1.65,0],[-2.9,-2.1,2.2]],.23);let I=wt(Q,"Spring active leg");S(I,"Moving tangent arm",_,[[2.86,1.65,0],[2.86,.9,4.4],[3.6,-.4,4.8]],.24);let G=wt(we,"Trigger servo",Ne(2),w,0);E(G,"Armature housing",h,0,0,-4.95,3.6,10.1,"z"),E(G,"Back cap",c,0,0,-10.5,3.45,1,"z"),E(G,"Nose",d,0,0,.63,3.61,1.06,"z",32,3.25),U(G,"Front bead",f,0,0,.25,3.51,.13,"z"),U(G,"Rear bead",d,0,0,-9.54,3.54,.14,"z"),E(G,"Output bearing",l,0,0,1.47,1.43,.62,"z");for(let ae=0;ae<8;ae++){let Ye=ae*Yn/8,je=wt(G,"Vent "+(ae+1),3.51*Math.cos(Ye),3.51*Math.sin(Ye),-7.25);je.rotation.z=Ye,C(je,"Louver",o,0,0,0,.23,.88,2.91,.1),C(je,"Copper core",v,.12,0,0,.04,.34,2.36,0)}for(let ae of[-1,1])C(G,"Crimp",g,z*-1.71,1.79*ae,-11.22,1.75,.93,.46,.1),S(G,"Motor pigtail",ae===1?y:c,[[z*-2,1.8*ae,-11.38],[z*(-3.2-.3*ae),ae,-11.47],[z*(-3.19-.235*ae),-3.14,-9],[z*(-3.19-.235*ae),-3.14,-3.15],[z*(-3.19-.235*ae),-3.14,1.17]],.19);C(x,"Lead connector",N,Ne(2)-z*3.19,w-3.14,7.8,1.43,1.07,.87,.15);let J=wt(G,"Motor rotor",0,0,1.94);E(J,"Copper armature",v,0,0,0,3.39,.43,"z"),U(J,"Commutator",f,0,0,.26,3.22,.12,"z");for(let ae=0;ae<6;ae++){let Ye=ae*Yn/6;C(J,"Commutator slot",o,2.45*Math.cos(Ye),2.45*Math.sin(Ye),.25,1.17,.37,.13,.05).rotation.z=Ye}let ie=wt(we,"Reduction gear train",0,w,0),re=9.25,pe=wt(ie,"Helical worm drive carrier",(Ne(2)+Ne(1))*.5,4.15,re+.55);pe.rotation.z=z*-.14;let le=Jg(h,u,f);pe.add(le);for(let ae of[-3.9,3.9])C(pe,"Worm bearing block",l,ae,0,-.45,.9,2.1,1.8,.18);let ve=Ks.map((ae,Ye)=>{E(ie,"Bearing "+ae+"T",d,Ne(Ye),0,8.6,.88,1.16,"z",24);let je=wt(ie,(Ye===2?"Motor pinion ":Ye===1?"Stage-2 brass gear ":"Stage-1 brass gear ")+ae+"T",Ne(Ye),0,re);return bn(je,"Involute "+ae+"T",i("Gear"+Ye,()=>$g(Ye)),Ye===2?h:g),E(je,"Spindle "+ae+"T",f,0,0,.15,.54,3.35,"z",24),U(je,"Boss",Ye===2?v:g,0,0,1.42,.8,.13,"z"),E(je,"Circlip",m,0,0,1.66,.76,.36,"z",20),C(je,"Axle slot",o,0,0,1.92,1.1,.29,.07,.02),Ye===2&&(E(je,"Rotor face",l,0,0,1.48,1.86,.26,"z",24),C(je,"Motor witness",p,1.18,0,1.68,1.82,.88,.26,.09)),je}),Ce=Ne(0)+z*4.21,R=wt(ie,Z+"2 \xB7 POM-GF25 spiral sector gear",Ce,8.63,re+.15,fe,Z+"2 POM-GF25 \u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E (m=0.80, b=4.5 mm)"),b=Zg(z),X=new vn({name:Z+"2 \xB7 POM-GF25 sector",color:16777215,roughness:.34,metalness:.08,vertexColors:!0}),te=bn(R,"POM-GF25 toothed sector",b,X);te.rotation.z=O?-2.025:-1.117;let oe={v2:null,v1:null};function se(ae,Ye){if(!ae||!Array.isArray(ae.vertices)||!Array.isArray(ae.triangles))return null;let je=ae.vertices,At=ae.triangles,qt=ae.stresses||[],Bn=12.8,$n=1/0,On=-1/0;for(let lt of je){let zi=Math.hypot(lt[0],lt[1]);zi>Bn&&(Bn=zi),lt[2]<$n&&($n=lt[2]),lt[2]>On&&(On=lt[2])}let Zn=.5*($n+On),Sn=5.85/Math.max(1,Bn),on=(Ye==="v1"?2.6:4.5)/Math.max(.5,On-$n),an=new Float32Array(je.length*3),ln=new Float32Array(je.length*3);for(let lt=0;lt<je.length;lt++)an[lt*3]=je[lt][0]*Sn,an[lt*3+1]=je[lt][1]*Sn,an[lt*3+2]=(je[lt][2]-Zn)*on,ln[lt*3]=.2,ln[lt*3+1]=.6,ln[lt*3+2]=.9;let kn=new Uint32Array(At.length*3);for(let lt=0;lt<At.length;lt++)kn[lt*3]=At[lt][0],kn[lt*3+1]=At[lt][1],kn[lt*3+2]=At[lt][2];let Jn=new at;Jn.setAttribute("position",new Et(an,3)),Jn.setAttribute("color",new Et(ln,3)),Jn.setIndex(new Et(kn,1)),Jn.computeVertexNormals();let ki=new vn({name:Z+"2 \xB7 CalculiX C3D10 FEA "+Ye,color:16777215,vertexColors:!0,roughness:.38,metalness:.08,emissive:Ye==="v1"?3934212:1705986,emissiveIntensity:.35,side:Tt}),Tn=new pt(Jn,ki);return Tn.name="CalculiX C3D10 FEA "+Ye,Tn.rotation.z=te.rotation.z,O||Tn.scale.set(-1,1,1),Tn.visible=!1,R.add(Tn),{mesh:Tn,stresses:qt,maxRef:Number(ae.max_MPa)||(Ye==="v1"?69.83:30.98)}}n.push(ae=>{if(!ae)return;let Ye=ae.v2||(ae.vertices?ae:null),je=ae.v1||null;for(let[At,qt]of[["v2",Ye],["v1",je]])qt&&(oe[At]&&(R.remove(oe[At].mesh),oe[At].mesh.geometry.dispose(),oe[At].mesh.material.dispose()),oe[At]=se(qt,At));Be=""}),E(R,"Sector hub shaft",f,0,0,.2,.98,5.4,"z",24),U(R,"Sector collar",d,0,0,2.4,1.55,.16,"z");let Ue=wt(we,Z+"1 \xB7 shoulder key",-1.48*z,45.78,9.7,de,Z+"1 \u80A9\u952E");C(Ue,"Backing",o,0,.19,-1.09,17.65,2.74,1.35,.49);let be=C(Ue,"Key",a,0,0,.24,17.58,2.36,2.35,.81);D(Ue,Z+"1",0,1.424,.365);let Le=wt(we,Z+"2 \xB7 pivot",0,W,j),ke=Kg(),_e=new vn({name:Z+"2 \xB7 hinge axle",color:16777215,metalness:.72,roughness:.25,vertexColors:!0});bn(Le,"Hinge axle",ke,_e),E(Le,"Outboard pivot cap",l,9.58*z,0,0,1.59,.77,"x"),C(Le,"Pivot index",g,10*z,0,0,.16,2.67,.46,.06),bn(Le,"Curved lever",i("Paddle",Yg),a,0,-B,0);let Ie=(7.43-8.05)/7.2;D(Le,Z+"2",4.04-B,8.05+Ie*3.64+.59,1.07).rotation.x=Math.atan(Ie);for(let ae of[-1,1]){let Ye=wt(Le,"Lever arm",ae*5,0,0);E(Ye,"Pivot boss",c,0,0,0,2.17,2.53,"x"),C(Ye,"Web",c,0,.79,2.04,2.47,3.77,4.62,.42).rotation.x=-.34}let Ge=2.91,ze=13.6,Ae=11.86,$e=z*9.1,H=-3.8,me=6.7,Te=wt(Le,"Rocker",$e,H/2,me/2);Te.rotation.x=Math.atan2(me,H),C(Te,"Plunger arm",l,0,0,0,1.34,Math.hypot(H,me),1.44,.41),E(Le,"Wrist pin",g,$e,H,me,.98,1.56,"x"),E(ve[0],"Eccentric",d,z*Ge,0,2.85,.47,3.44,"z");let De=wt(we,"Push rod");E(De,"Steel link",h,0,Ae/2,0,.47,Ae,"y",16),E(De,"Ferrule",v,0,Ae*.66,0,.59,Ae*.43,"y",16),bn(De,"Eye",i("Ball joint",()=>new Fr(.82,16,8)),f),e&&(e.register(ce,we,Me),e.register(de,Ue,Z+"1 \u80A9\u952E"),e.register(fe,R,Z+"2 POM-GF25 \u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E"));let xe=new _i(0,1,0),ue=new _i,Be="",Ze=[.91,.87,.8],mt=[.85,.84,.83];return ae=>{let Ye=ae.assembly_active?ae.assembly_fly?.triggers:null;we.visible=ae.visible_layers.triggers!==!1&&(!Ye||Ye.visible),we.position.z=Ye?Ye.fly_z:0;let je=he(ae.exploded_ratio),At=O?ae.r2_deg:ae.l2_deg,qt=O?ae.trigger_mode.r2:ae.trigger_mode.l2,Bn=O?ae.r2_force_n:ae.l2_force_n,$n=O?ae.shoulder_press.r1||0:ae.shoulder_press.l1||0,On=ae.power&&qt==="pushback"&&At>1.2?Math.sin(ae.time*Yn*13.5)*.018*he(At/18):0,Zn=At*th,Sn=Le.rotation.x=-(Zn*1.18)+On;be.position.y=-$n*1.35;let on=18*eh(je/.45);we.position.y=22*eh((je-.42)/.58),G.position.z=6.35+on,x.position.z=on+4.5*je,ie.position.z=on+8.3*je,Le.position.z=j+on+19.2*je,Ue.position.z=9.7+on+19.2*je,I.rotation.x=Sn,Q.scale.y=1-.07*(At/28),Q.scale.z=1-.07*(At/28);let an=z*($e-Ne(0)),ln=W+H*Math.cos(Sn)-me*Math.sin(Sn)-w,kn=j+H*Math.sin(Sn)+me*Math.cos(Sn)-ze,Jn=(an*an+ln*ln+kn*kn+Ge*Ge-Ae*Ae)/(2*Ge*Math.hypot(an,ln)),ki=Math.atan2(ln,an)-Math.acos(Math.min(1,Math.max(-1,Jn)));for(let Re=0;Re<3;Re++)ve[Re].rotation.z=(Re===1?Xt/Ks[Re]:0)+z*ki*(Re===1?-1:1)*Ks[0]/Ks[Re];let Tn=ae.power&&qt==="pushback"&&At>1.2?-ae.time*18*z:0;J.rotation.z=ve[2].rotation.z+Tn*.25,le.rotation.x=ve[2].rotation.z*5.2+Tn,R.rotation.z=z*(Zn*1.65)-On*2.1;let lt=Ge*Math.cos(ki),zi=Ge*Math.sin(ki);De.position.set(Ne(0)+z*lt,w+zi,ze+on+19.2*je),De.quaternion.setFromUnitVectors(xe,ue.set(z*(an-lt),ln-zi,kn).normalize());let A=!!ae.show_fea_overlay,q=Number(ae.sim_target_force_n)||12,ee=ae.sim_design_version==="v1",ne=ee?1.55:1,Y=Math.max(Bn,A?q:Bn),ge=A?he(Y/12*ne,.18,1.65):0,Ee=ee&&oe.v1||oe.v2,Oe=`${A?1:0}_${ee?1:0}_${Math.round(ge*40)}_${Ee?1:0}`;if(Oe!==Be)if(Be=Oe,Sd(b,he(ge,.12,1.25),A,Ze),Sd(ke,he(ge,.12,1.25),A,mt),X.emissive.setHex(A?ee?3868932:1707012:0),X.emissiveIntensity=A?ee?.52:.32:0,X.roughness=A?.42:.34,_e.metalness=A?.15:.72,oe.v1&&(oe.v1.mesh.visible=!1),oe.v2&&(oe.v2.mesh.visible=!1),Ee){if(Ee.mesh.visible=A,te.visible=!A,A){let Re=Ee.mesh.geometry.getAttribute("color"),We=Math.max(10,ee?52:31),qe=q/12;for(let Ve=0;Ve<Ee.stresses.length;Ve++){let it=he(Ee.stresses[Ve]*qe/We,.02,1),[ht,yt,_t]=Jc(it);Re.setXYZ(Ve,ht,yt,_t)}Re.needsUpdate=!0,Ee.mesh.material.emissiveIntensity=ee?.48:.32}}else te.visible=!0}}function V(z,Z){let O=z>0,ce=O?"haptics_r":"haptics_l",de=O?"\u53F3\u63E1\u628A\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50-300 Hz)":"\u5DE6\u63E1\u628A\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50-300 Hz)",fe=wt(s,Z+" \xB7 voice-coil actuator",60*z,-30,1.5,ce,de);fe.rotation.z=z*8*th;let Me=wt(fe,"Elastomer cradle");C(Me,"Chassis",c,0,0,-8.98,17.6,22.66,1,.38);for(let w of[-1,1]){C(Me,"Longitudinal rib",l,w*9.16,0,-4.95,1.06,21.6,8.88,.42);for(let L of[-1,1])C(Me,"Snap hook",l,w*9.26,L*8.85,-.58,1.24,2.72,3.44,.34),C(Me,"Clamp",d,w*9.26,L*8.85,1.43,1.31,2.42,.86,.31),T(Me,w*9.26,L*8.85,1.93,.6)}C(Me,"Strain relief",l,0,-12.01,-7.3,6.91,4.89,2.8,.37),C(Me,"I/O lug",c,0,-13.47,-5.39,7.7,3.23,2.31,.44),C(Me,"Dielectric tab",N,0,-12.01,-4.05,4.29,1,.58,.17);let we=wt(fe,"Linear resonator");E(we,"Drawn steel sleeve",h,0,0,0,8.31,15.82,"y",80);for(let w of[-1,1]){E(we,"Rolled shoulder",d,0,7.98*w,0,8.47,.52,"y",64),E(we,"Insulating gasket",o,0,8.38*w,0,8.4,.3,"y",64),E(we,"Machined collar",l,0,9.03*w,0,8.56,1.02,"y",64),U(we,"Polished circumferential bead",d,0,9.46*w,0,8.4,.18),E(we,"End cover",d,0,9.93*w,0,7.92,.72,"y",64),E(we,"Dust cap",c,0,10.51*w,0,7.53,.46,"y",56),U(we,"Coil crimp",v,0,10.71*w,0,5.92,.16),E(we,"Magnet plate",l,0,10.82*w,0,5.15,.55,"y",48),E(we,"Slider bush",d,0,11.19*w,0,2.75,.27,"y");for(let L=0;L<5;L++){let W=Xt*(.06+L*.22),j=wt(we,"Rolled tab",8.56*Math.cos(W),9*w,8.56*Math.sin(W));j.rotation.y=-W,C(j,"Tongue",d,0,0,0,.28,.69,.81,.1)}C(we,"Pin",g,3.2*w,-11.54,2.16,.87,1.35,.65,.12),S(we,"Insulated terminal",w===1?y:c,[[3.2*w,-11.47,2.24],[3.32*w,-11.92,1.9],[3.11*w,-12.06,-.6],[1.39*w,-12.02,-3.81]],.22)}let Ne=wt(we,"Suspended armature");E(Ne,"Axial spindle",f,0,0,0,1.01,24.17,"y",24),E(Ne,"Counterweight",l,0,-12.28,2.02,1.92,1.16,"y",28),C(Me,"Damped stop",o,0,-14.68,.97,7.87,1.94,5.3,.59).rotation.z=.13*z;let x=r("Actuator "+Z+" \xB7 status LED",16743214,.12,.3,{emissive:16730633,emissiveIntensity:2.2});return E(Me,"Pilot light",x,0,-14.68,3.69,.68,.24,"z",16),e&&e.register(ce,fe,de),w=>{let L=w.assembly_active?w.assembly_fly?.haptics:null;fe.visible=w.visible_layers.haptics!==!1&&(!L||L.visible),fe.position.z=1.5+(L?L.fly_z:0);let W=he(w.exploded_ratio),j=he((Number(w.sim_vca_current_a)||1.5)/1.5,.2,1.45),B=12+(he(Number(w.sim_vca_freq_hz)||150,50,300)-50)*.08,Q=w.show_em_overlay?.65:0,ye=he(Math.max(w.vca_load||0,Q)*j,0,1.35),I=w.power?(.14+ye*.86)*Math.sin(Yn*B*w.time+(O?.78:0)):0,G=eh((W-.3)/.7);we.position.set(7.2*z*G,-1*G,30*W),Ne.position.y=.58*I,w.power?(x.color.setHex(16745528),x.emissive.setHex(16730633),x.emissiveIntensity=1.95+1.8*ye):(x.color.setHex(2757130),x.emissive.setHex(0),x.emissiveIntensity=0)}}let $=[];for(let z of[-1,1]){let Z=z<0?"L":"R";$.push(k(z,Z),V(z,Z))}let K=z=>{for(let Z of $)Z(z)};return K.mountCalculixFeaMesh=z=>{for(let Z of n)Z(z)},K}var Kt=Math.PI,wd=2*Kt,Ad=s=>he(s)**2*(3-2*he(s));function js(s,e,t=.9){let n=new at().setFromPoints(s),i=new sn({color:e,transparent:!0,opacity:t,depthTest:!1}),r=new ci(n,i);return r.renderOrder=20,r}function ih(s,e,t,n=.85,i="xy"){let r=[];for(let o=0;o<=e;o++){let a=o/e*wd,l=Math.cos(a)*s,c=Math.sin(a)*s;i==="xy"?r.push(new P(l,c,0)):i==="yz"?r.push(new P(0,l,c)):r.push(new P(l,0,c))}return js(r,t,n)}function gi(s,e,t,n){let i=new Gr(e.clone().normalize(),s,t,n,Math.min(3.5,t*.22),1.8);return i.traverse(r=>{r.material&&(r.material.depthTest=!1,r.material.transparent=!0,r.material.opacity=.92),r.renderOrder=22}),i}function Ed(s){let e=new rt;e.name="AvatarSkeletonOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=[new P(-68,48,2),new P(68,48,2),new P(74,-46,2),new P(44,-56,2),new P(0,-18,2),new P(-44,-56,2),new P(-74,-46,2),new P(-68,48,2)];e.add(js(t,959977,.55)),e.add(gi(new P(0,0,2),new P(1,0,0),16,15680580)),e.add(gi(new P(0,0,2),new P(0,1,0),16,2278750)),e.add(gi(new P(0,0,2),new P(0,0,1),16,3900150));let n={},i={},r={};for(let o of[-1,1]){let a=o<0?"l":"r",l=new rt;l.position.set(o*46,0,0),e.add(l),l.add(js([new P(-12,50.5,3.05),new P(12,50.5,3.05)],16742938,.95));let c=[];for(let m=0;m<=20;m++){let p=m/20*(28*Kt/180);c.push(new P(o*10.5,50.5+14*Math.sin(p),3.05+14*Math.cos(p)))}l.add(js(c,16755200,.9));let h=new rt;h.position.set(0,50.5,3.05),h.add(gi(new P(o*10.5,0,0),new P(0,0,1),15,16734751)),l.add(h),n[a]=h,[4.2,3.5,2.8].forEach((m,p)=>{let v=ih(m,32,p===2?3718648:16498468,.85);v.position.set(o*ps[p],39.25,11.2),l.add(v)});let d=ih(5.4,36,16731501,.88);d.position.set(o*(ps[0]+4.21),39.25+8.63,11.2),l.add(d);let f=new rt;f.position.set(o*25,-1,14.5),f.add(ih(12.2,40,440020,.82)),f.add(js([new P(-12.2,0,0),new P(12.2,0,0)],440020,.55)),f.add(js([new P(0,-12.2,0),new P(0,12.2,0)],440020,.55));let _=gi(new P(0,0,0),new P(0,0,1),14,16743209);f.add(_),e.add(f),i[a]=_;let g=new rt;g.position.set(60*o,-30,8.5),g.rotation.z=o*(8*Kt/180),g.add(gi(new P(0,0,0),new P(0,1,0),15.5,2282478)),g.add(gi(new P(0,0,0),new P(0,-1,0),15.5,16347926)),e.add(g),r[a]=g}return o=>{if(e.visible=!!o.show_avatar_skeleton,!!e.visible){n.l.rotation.x=-(o.l2_deg*Kt)/180,n.r.rotation.x=-(o.r2_deg*Kt)/180;for(let a of["l","r"]){let l=a==="l"?o.sticks.lx:o.sticks.rx,c=a==="l"?o.sticks.ly:o.sticks.ry,h=new P(l*.55,c*.55,1).normalize();i[a].setDirection(h);let u=o.power?1+.14*Math.sin(o.time*28)*(.25+(o.vca_load||0)):1;r[a].scale.set(1,u,1)}}}}function Cd(s){let e=new rt;e.name="CollisionProxyOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=new nn({color:1096065,transparent:!0,opacity:.14,depthWrite:!1,side:Tt}),n=new sn({color:366185,transparent:!0,opacity:.68,depthTest:!1}),i=new sn({color:959977,transparent:!0,opacity:.72,depthTest:!1});function r(h,u=!1){let d=new rt,f=new pt(h,t);f.renderOrder=16;let _=new Ci(new Us(h,24),u?i:n);return _.renderOrder=18,d.add(f,_),d}let o={},a={},l={};for(let h of[-1,1]){let u=h<0?"l":"r",d=new rt;d.position.set(h*46,50.5,3.05);let f=r(new Ki(6.8,13.5,8,16),!0);f.rotation.z=Kt/2,f.position.set(0,3.6,5.2),d.add(f),e.add(d),o[u]=d;let _=new rt;_.position.set(h*46,39.25,9.25);let g=r(new Gt(4.5,4.5,4.6,18));g.rotation.x=Kt/2,g.position.set(h*ps[0],0,0);let m=r(new Gt(3.8,3.8,4.4,18));m.rotation.x=Kt/2,m.position.set(h*ps[1],0,0);let p=r(new Gt(5.8,5.8,5.2,20),!0);p.rotation.x=Kt/2,p.position.set(h*(ps[0]+4.21),8.63,.15),_.add(g,m,p),e.add(_);let v=new rt;v.position.set(h*25,-1,11.5);let M=r(new Ki(8.6,7.5,8,16),!0);M.rotation.x=Kt/2,M.position.set(0,0,6.2),v.add(M),e.add(v),a[u]=v;let y=new rt;y.position.set(60*h,-30,1.5),y.rotation.z=h*(8*Kt/180);let N=r(new Ki(9,14.2,8,20));y.add(N),e.add(y),l[u]={dock:y,cap:N,side:h}}let c=r(new Ct(49,36,12.2));return c.position.set(0,1,-9),e.add(c),h=>{if(e.visible=!!h.show_collision_proxies,!e.visible)return;let u=he(h.exploded_ratio||0),d=Ad((u-.3)/.7);o.l.rotation.x=-(h.l2_deg*Kt)/180,o.r.rotation.x=-(h.r2_deg*Kt)/180,a.l.rotation.set(-h.sticks.ly*.42,h.sticks.lx*.42,0),a.r.rotation.set(-h.sticks.ry*.42,h.sticks.rx*.42,0);for(let f of["l","r"]){let _=l[f];_.cap.position.set(7.2*_.side*d,-1*d,30*u)}c.position.z=-9-(h.shell_offsets?.battery||0)-u*25}}function Rd(s){let e=new rt;e.name="VcaEmFieldOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=[];function n(l){let c=new rt;c.position.set(60*l,-30,1.5),c.rotation.z=l*(8*Kt/180);let h=new rt;c.add(h);let u=[],d=18;for(let m=0;m<d;m++){let p=-9.5+19*m/(d-1),v=new es(8.95,.36,8,40);v.rotateX(Kt/2);let M=new nn({color:3718648,transparent:!0,opacity:.72,blending:Ii,depthWrite:!1}),y=new pt(v,M);y.position.y=p,y.renderOrder=21,h.add(y),u.push({mesh:y,mat:M,zLocal:p})}let f=[];for(let m=0;m<8;m++){let p=m/8*wd,v=Math.cos(p),M=Math.sin(p),y=[new P(6.8*v,-8.8,6.8*M),new P(10.8*v,-6.4,10.8*M),new P(12.2*v,0,12.2*M),new P(10.8*v,6.4,10.8*M),new P(6.8*v,8.8,6.8*M)],N=new $t(y),C=new Zt(N,24,.22,6,!1),E=new nn({color:440020,transparent:!0,opacity:.56,blending:Ii,depthWrite:!1}),U=new pt(C,E);U.renderOrder=20,h.add(U),f.push({mesh:U,mat:E})}let _=gi(new P(0,11.4,0),new P(0,1,0),11,3718648),g=gi(new P(0,-11.4,0),new P(0,-1,0),11,16347926);return h.add(_,g),e.add(c),{side:l,dock:c,podField:h,rings:u,fluxLoops:f,thrustUp:_,thrustDn:g}}t.push(n(-1),n(1));function i(l,c){if(c&&Array.isArray(c.z_mm)&&Array.isArray(c.Br_T)&&c.z_mm.length>2){let d=0,f=1/0;for(let _=0;_<c.z_mm.length;_++){let g=Math.abs(c.z_mm[_]-l);g<f&&(f=g,d=_)}return he(Math.abs(c.Br_T[d])/.475,.06,1)}let h=Math.exp(-Math.pow((l+4.8)/2.25,2)),u=Math.exp(-Math.pow((l-4.8)/2.25,2));return he(h+u,.08,1)}let r=new et,o=-1,a=0;return{refreshProfile(){a+=1},update(l){if(e.visible=!!l.show_em_overlay,!e.visible)return;let c=he(l.exploded_ratio||0),h=Ad((c-.3)/.7),u=he(Number(l.sim_vca_current_a)||1.5,.25,2),d=he(Number(l.sim_vca_freq_hz)||150,50,300),f=u>1.601,g=us().em.frf?.air_gap_Br_slice||null,m=6+(d-50)*.06,p=u/1.5;for(let v of t){v.podField.position.set(7.2*v.side*h,-1*h,30*c);let M=l.time*m+(v.side>0?.8:0),y=l.power?.82+.28*Math.sin(M):.35;for(let C of v.rings){let E=i(C.zLocal,g),U=he(E*(.72+.34*p),.08,1),[S,T,D]=hd(U);f?r.setRGB(he(S*1.18+.15,0,1),he(T*.75,0,1),he(D*.65,0,1)):r.setRGB(S,T,D),C.mat.color.copy(r),C.mat.opacity=he((.28+.58*E)*y,.12,.92);let k=.96+.12*E*p*(.5+.5*Math.sin(M+C.zLocal*.35));C.mesh.scale.set(k,1,k)}for(let C of v.fluxLoops)C.mat.color.setHex(f?16347926:3718648),C.mat.opacity=he((.26+.34*p)*y,.12,.78);let N=he(.65+.55*p*(.85+.25*Math.sin(M)),.5,1.65);v.thrustUp.scale.set(1,N,1),v.thrustDn.scale.set(1,N,1)}o=a}}}function Pd(s){let e=new rt;e.name="EdgeHighlightOverlay",e.userData.noClip=!0,s.add(e);let t=new sn({color:959977,transparent:!0,opacity:.78,depthTest:!1}),n=new sn({color:16739115,transparent:!0,opacity:.94,depthTest:!1}),i=new WeakMap;function r(_){return i.has(_.geometry)||i.set(_.geometry,new Us(_.geometry,32)),i.get(_.geometry)}let o=null,a=null,l=[],c=[];function h(_){for(let g of _)e.remove(g.line);_.length=0}function u(_,g,m){if(!_)return;let p=0;_.traverse(v=>{if(!v.isMesh||!v.geometry||p>28||(v.geometry.boundingSphere||v.geometry.computeBoundingSphere(),v.geometry.boundingSphere&&v.geometry.boundingSphere.radius<2.1))return;let M=new Ci(r(v),g);M.renderOrder=30,M.matrixAutoUpdate=!1,e.add(M),m.push({mesh:v,line:M}),p++})}let d=new ut,f=new ut;return{setHover(_,g){_!==o&&(o=_,h(l),_&&_!==a&&u(g.getGroup(_),t,l))},setSelected(_,g){_!==a&&(a=_,h(c),_&&u(g.getGroup(_),n,c),o===a&&h(l))},sync(){if(!(l.length===0&&c.length===0)){s.updateMatrixWorld(!0),d.copy(s.matrixWorld).invert();for(let _ of[l,c])for(let{mesh:g,line:m}of _)m.visible=g.visible,g.visible&&(f.multiplyMatrices(d,g.matrixWorld),m.matrix.copy(f))}}}}function Id(){let s=new rt;s.name="DualSense CFI-ZCT1W \xB7 Cantus Engineering E4";let e=new Map,t={register(c,h,u){e.set(c,{group:h,label:u})},getGroup(c){return e.get(c)?.group||null},getLabel(c){return e.get(c)?.label||c},listParts(){return Array.from(e.entries()).map(([c,h])=>({id:c,label:h.label}))}},n=Td(s,t),i=Rd(s),r=[md(s,t),vd(s,t),n,Ed(s),Cd(s),c=>i.update(c)],o=Pd(s),a=[];s.traverse(c=>{if(c.isMesh&&!c.userData?.noClip){for(let h=c.parent;h;h=h.parent)if(h.userData?.noClip)return;Array.isArray(c.material)||c.geometry.clearGroups(),a.push(c)}});function l(c){for(let h of r)h(c);s.updateMatrixWorld(!0),o.sync()}return{root:s,objects:a,registry:t,highlighter:o,update:l,mountCalculixFeaMesh(c){typeof n.mountCalculixFeaMesh=="function"&&n.mountCalculixFeaMesh(c)},refreshVcaEmProfile(){i.refreshProfile()}}}function Ld(s){let e=null,t=null,n=null;for(let i=s;i;i=i.parent)if(n===null&&typeof i.userData?.buttonIndex=="number"&&(n=i.userData.buttonIndex),!e&&i.userData?.partId){e=i.userData.partId,t=i.userData.label||e;break}return{partId:e,label:t,buttonIndex:n}}var Qs=Math.PI,vt=Qs/180,no=-75*vt,io=75*vt,so=.55,ro=2.6,sh={hero_front:{label:"\u4E3B\u89C6 3/4",pitch:-20*vt,yaw:19*vt,roll:3*vt,zoom:1.02,target:[0,3,-3]},r2_gearbox:{label:"R2 \u9F7F\u8F6E\u54AC\u5408",pitch:-30*vt,yaw:-26*vt,roll:0,zoom:1.92,target:[38,40,7]},l2_gearbox:{label:"L2 \u9F7F\u8F6E\u54AC\u5408",pitch:-30*vt,yaw:26*vt,roll:0,zoom:1.92,target:[-38,40,7]},r2_sector_fea:{label:"POM \u9F7F\u6839\u5E94\u529B",pitch:-24*vt,yaw:-30*vt,roll:0,zoom:2.12,target:[45,42,8]},vca_em:{label:"\u97F3\u5708\u78C1\u573A\u4E91\u56FE",pitch:-18*vt,yaw:26*vt,roll:0,zoom:1.48,target:[-34,-22,4]},clip_z_iso:{label:"Z \u5411\u5256\u5207\u900F\u89C6",pitch:-32*vt,yaw:24*vt,roll:0,zoom:1.14,target:[0,6,0]},assembly_iso:{label:"9\u5C42\u88C5\u914D\u89C6\u89D2",pitch:-30*vt,yaw:36*vt,roll:4*vt,zoom:.86,target:[0,4,-2]},rear_internals:{label:"\u540E\u58F3\u4E0E\u5185\u6784",pitch:-18*vt,yaw:152*vt,roll:0,zoom:.92,target:[0,2,-14]},top_cutaway:{label:"\u4FEF\u89C6\u53CC\u6273\u673A",pitch:-58*vt,yaw:0,roll:0,zoom:1.16,target:[0,24,4]},exploded_iso:{label:"9\u5C42\u7206\u70B8\u7B49\u8F74",pitch:-34*vt,yaw:40*vt,roll:6*vt,zoom:.78,target:[0,4,-2]}};function jg(s){let n=new Uint16Array(1179648),i=[[-2.67,.5,.29,.72,3.4],[-1.12,.49,.135,1.03,5.2],[-.82,.45,.027,.99,2.1],[.19,.74,.69,.19,3.5],[1.31,.05,.215,1.17,4.3],[2.4,.2,.073,.85,6.8],[2.82,.67,.18,.65,2.7],[.02,-.56,1.13,.072,.95]];for(let l=0;l<384;l++)for(let c=0;c<768;c++){let h=2*Qs*(c/768-.5),u=Qs*(l/384-.5),d=.075+.17*Math.max(0,Math.sin(u))+.45*(u<-.81);for(let[_,g,m,p,v]of i){let M=(h-_)/m,y=(u-g)/p;d+=v/(1+Math.pow(M*M,8)+Math.pow(y*y,8))}let f=4*(l*768+c);for(let _=0;_<4;_++)n[f+_]=gr.toHalfFloat(_===3?1:d*(_===2?.985:1))}let r=new Sr(n,768,384,rn,Ni);r.mapping=zs,r.needsUpdate=!0;let o=new $s(s),a=o.fromEquirectangular(r).texture;return o.dispose(),r.dispose(),a}function Qg(s){let e=new rt;e.name="ClipPlaneIndicator",e.userData.noClip=!0,e.visible=!1;let t=new sn({color:959977,transparent:!0,opacity:.88,depthTest:!1}),n=new sn({color:16347926,transparent:!0,opacity:.95,depthTest:!1}),i=new nn({color:3718648,transparent:!0,opacity:.065,side:Tt,depthWrite:!1}),r=new Qi(1,1),o=new pt(r,i);o.userData.noClip=!0,o.renderOrder=22,e.add(o);let a=[new P(-.5,-.5,0),new P(.5,-.5,0),new P(.5,.5,0),new P(-.5,.5,0),new P(-.5,-.5,0)],l=new ci(new at().setFromPoints(a),t);l.userData.noClip=!0,l.renderOrder=24,e.add(l);let c=[];for(let u of[-.5,.5])for(let d of[-.5,.5])c.push(new P(u,d,0),new P(u-Math.sign(u)*.09,d,0)),c.push(new P(u,d,0),new P(u,d-Math.sign(d)*.09,0));let h=new Ci(new at().setFromPoints(c),n);return h.userData.noClip=!0,h.renderOrder=25,e.add(h),s.add(e),e}function Dd(s,e,t){let n=new cl({canvas:s,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.localClippingEnabled=!0;let i=new br,r=new Bt(33.3,16/9,2,1800);i.environment=jg(n),i.environmentIntensity=.52,n.shadowMap.enabled=!0,n.shadowMap.type=ma,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.setClearColor(0,0),n.toneMapping=Sa,n.toneMappingExposure=1.04,t.traverse(D=>{D.isMesh&&(D.castShadow=!D.material.transparent,D.receiveShadow=!D.material.transparent)});let o=(D,k,V,$,K,z=!1)=>{let Z=new zr(D,k);Z.position.set(V,$,K),z&&(Z.position.multiplyScalar(29),Z.castShadow=!0,Z.shadow.mapSize.set(1024,1024),Object.assign(Z.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:60,far:520}),Z.shadow.normalBias=.085,Z.shadow.bias=-14e-5),i.add(Z)};o(16775923,1.52,-4,6,7,!0),o(15397887,.68,5,2,3),o(16771544,.82,-3,3,-5),i.add(new Br(16776698,14206637,.34));let a=new rt,l=new rt;l.add(t),a.add(l),i.add(a),r.position.z=411;let c=new pn(new P(0,0,-1),0),h=new pn(new P(0,0,-1),0),u=Qg(t),d=!1,f=new Set(["ClipPlaneIndicator","EdgeHighlightOverlay","AvatarSkeletonOverlay","CollisionProxyOverlay","VcaEmFieldOverlay"]);function _(D){for(let k=D;k;k=k.parent)if(k.userData?.noClip||f.has(k.name))return!0;return!1}function g(D){if(D===d)return;d=D;let k=D?[h]:[],V=new Set;t.traverse($=>{if(!$.isMesh||!$.material||_($))return;let K=Array.isArray($.material)?$.material:[$.material];for(let z of K)V.has(z)||(V.add(z),z.userData.origSide===void 0&&(z.userData.origSide=z.side),z.clippingPlanes=k,z.clipShadows=D,z.side=D?Tt:z.userData.origSide,z.needsUpdate=!0)})}let m=e?e.getContext("2d"):null,p=1280,v=720;function M(){let D=s.parentElement?s.parentElement.getBoundingClientRect():{width:innerWidth,height:innerHeight};p=Math.max(240,Math.round(D.width)),v=Math.max(240,Math.round(D.height));let k=Math.min(window.devicePixelRatio||1,2);r.aspect=p/v,r.updateProjectionMatrix(),n.setPixelRatio(k),n.setSize(p,v,!1),e&&(e.width=Math.round(p*k),e.height=Math.round(v*k))}let y=new P,N="",C=0;function E(D){if(!m||!e)return;let k=Math.min(window.devicePixelRatio||1,2),V=e.width,$=e.height;m.clearRect(0,0,V,$),y.set(0,-18,-14).applyMatrix4(a.matrixWorld).project(r);let K=(y.x+1)*.5*V,z=(1-y.y)*.5*$+38*k,Z=Math.max(60*k,V*(.2+.05*D)),O=Z*.28;m.save(),m.translate(K,z),m.scale(1,O/Z);let ce=m.createRadialGradient(0,0,Z*.05,0,0,Z);ce.addColorStop(0,`rgba(18, 22, 30, ${.22-.06*D})`),ce.addColorStop(.55,`rgba(22, 26, 34, ${.09-.03*D})`),ce.addColorStop(1,"rgba(22, 26, 34, 0)"),m.fillStyle=ce,m.beginPath(),m.arc(0,0,Z,0,Qs*2),m.fill(),m.restore()}let U=new P,S=new P;function T(D,k,V=0,$=null){let K=he(D.pitch,no,io),z=D.yaw,Z=D.roll||0,O=he(D.zoom,so,ro),ce=p/v,de=ce<.85?520:ce<1.15?430:355;r.position.set(D.panX||0,D.panY||0,de/O),r.lookAt(D.panX||0,D.panY||0,0),a.rotation.order="YXZ",a.rotation.set(K,z,Z),a.position.set(-(D.target?.[0]||0)*.65,-(D.target?.[1]||0)*.65,0),l.position.set(k.x||0,k.y||0,k.z||0),l.rotation.set(k.rx||0,k.ry||0,k.rz||0),a.updateMatrixWorld(!0);let fe=$&&$.axis&&$.axis!=="off"?$.axis:"off",Me=fe!=="off";if(g(Me),u.visible=Me,Me){let Ne=he(Number($.pos_mm)||0,-80,80);fe==="x"?(U.set(-1,0,0),S.set(Ne,0,0),u.position.set(Ne,4,0),u.rotation.set(0,Qs/2,0),u.scale.set(78,126,1)):fe==="y"?(U.set(0,-1,0),S.set(0,Ne,0),u.position.set(0,Ne,0),u.rotation.set(Qs/2,0,0),u.scale.set(174,78,1)):(U.set(0,0,-1),S.set(0,0,Ne),u.position.set(0,4,Ne),u.rotation.set(0,0,0),u.scale.set(174,126,1)),c.setFromNormalAndCoplanarPoint(U,S),h.copy(c).applyMatrix4(t.matrixWorld)}let we=`${K.toFixed(3)},${z.toFixed(3)},${O.toFixed(3)},${V.toFixed(3)},${p}x${v}`;we!==N?(N=we,E(V),n.shadowMap.needsUpdate=!0):C++%12===0&&(n.shadowMap.needsUpdate=!0),n.render(i,r)}return M(),{renderer:n,scene:i,camera:r,pivot:a,chassisRig:l,resize:M,render:T,refreshClipMaterials(){let D=d;d=!D,g(D)},getSize:()=>({width:p,height:v})}}var Nd=[{id:"01_power_on_blue_selftest",short:"\u2460 \u901A\u7535\u84DD\u8272\u706F\u5E26+\u81EA\u68C0",text:"\u901A\u7535\u5F00\u673A\u70B9\u4EAE\u84DD\u8272\u706F\u5E26\u5E76\u6267\u884C\u6273\u673A\u81EA\u68C0\u63A8\u56DE"},{id:"02_r2_firearm_gear_mesh",short:"\u2461 R2\u4E24\u6BB5\u786C\u6273\u673A\u54AC\u5408",text:"\u628A R2 \u5207\u5230\u4E24\u6BB5\u5F0F\u786C\u6273\u673A\u6A21\u5F0F\u5E76\u7F13\u6162\u6263\u5230\u5E95\u89C2\u5BDF\u5185\u90E8\u6247\u5F62\u9F7F\u8F6E\u54AC\u5408"},{id:"03_rear_shell_battery_open",short:"\u2462 \u6380\u5F00\u540E\u58F3\u4E0E\u7535\u6C60",text:"\u6380\u5F00\u540E\u58F3\u4E0E\u7535\u6C60\u9732\u51FA\u5DE6\u53F3\u81EA\u9002\u5E94\u6273\u673A\u4E0E\u97F3\u5708\u9A6C\u8FBE"},{id:"04_fea_12n_pom_sector_stress",short:"\u2463 12N POM\u9F7F\u6839\u5E94\u529B",text:"\u53E0\u52A0\u6EE1\u8F7D 12 N \u9876\u63A8\u4E0B POM \u6247\u5F62\u9F7F\u8F6E\u9F7F\u6839\u5E94\u529B\u4E91\u56FE"},{id:"05_skeleton_proxies_vca_em",short:"\u2464 \u9AA8\u67B6+\u78B0\u649E+150Hz\u78C1\u573A",text:"\u5F00\u542F\u673A\u7535\u9AA8\u67B6\u4E0E\u78B0\u649E\u4EE3\u7406\u5E76\u5207\u6362 150Hz \u97F3\u5708\u78C1\u573A\u4E91\u56FE"},{id:"06_z_clip_assembly_anim",short:"\u2465 Z\u5411\u5256\u5207+\u4E5D\u5C42\u88C5\u914D",text:"\u5F00\u542F Z \u5411\u5256\u5207\u9762\u5E76\u64AD\u653E\u4E5D\u5C42\u88C5\u914D\u52A8\u753B"}],ex=[{re:/(电光蓝|深蓝|蓝|blue|playstation)/i,hex:"#1e88ff",name:"\u7535\u5149\u84DD"},{re:/(青|青蓝|cyan|teal)/i,hex:"#00d4ff",name:"\u8D5B\u535A\u9752"},{re:/(紫|violet|purple)/i,hex:"#9b5cff",name:"\u661F\u4E91\u7D2B"},{re:/(橙|金|琥珀|amber|orange|gold)/i,hex:"#ff8a1e",name:"\u7425\u73C0\u6A59"},{re:/(红|赤|crimson|red)/i,hex:"#ff3355",name:"\u8B66\u793A\u7EA2"},{re:/(绿|翡翠|emerald|green)/i,hex:"#14d88a",name:"\u7FE0\u7389\u7EFF"},{re:/(白|冷白|white)/i,hex:"#e8f3ff",name:"\u51B7\u5149\u767D"}];function Fn(s,e,t=null){let n=s.match(e);if(!n)return t;let i=Number(n[1]);return Number.isFinite(i)?i:t}function Fd(s,e={}){let t=String(s||"").trim(),n={power:e.power??!0,lightbar_color:e.lightbar_color||"#1e88ff",interaction_mode:e.interaction_mode||"drag_part",trigger_mode:{l2:e.trigger_mode?.l2||"linear",r2:e.trigger_mode?.r2||"linear"},l2_deg:Number(e.l2_deg||0),r2_deg:Number(e.r2_deg||0),exploded_ratio:Number(e.exploded_ratio||0),xray:!!e.xray,show_avatar_skeleton:!!e.show_avatar_skeleton,show_collision_proxies:!!e.show_collision_proxies,show_fea_overlay:!!e.show_fea_overlay,show_em_overlay:!!e.show_em_overlay,clip_plane:{axis:e.clip_plane?.axis||"off",pos_mm:Number(e.clip_plane?.pos_mm||12)},shell_offsets:{front_shell:Number(e.shell_offsets?.front_shell||0),rear_shell:Number(e.shell_offsets?.rear_shell||0),battery:Number(e.shell_offsets?.battery||0),touchpad:Number(e.shell_offsets?.touchpad||0)},sticks:{lx:Number(e.sticks?.lx||0),ly:Number(e.sticks?.ly||0),rx:Number(e.sticks?.rx||0),ry:Number(e.sticks?.ry||0)}},i=[],r={},o=[],a=null,l="custom_control",c=!1,h=[];if(!t)return{schema:"cantus.control_signal/v1.1",id:"cmd_empty",timestamp:new Date().toISOString(),raw_text:"",intent:"noop",confidence:0,relative:!1,operations:[],target_state_patch:{},camera_preset:null,sequence:[],summary_zh:"\u7A7A\u6307\u4EE4\uFF0C\u672A\u4FEE\u6539\u72B6\u6001"};if(/(复位|归零|重置|还原|reset)/i.test(t)&&!/(推回|自检|应力|两段|掀开|爆炸|剖切|装配|磁场)/i.test(t))l="reset_workbench",Object.assign(r,{interaction_mode:"drag_part",power:!0,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,exploded_ratio:0,xray:!1,show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,clip_plane:{axis:"off",pos_mm:12},assembly_playing:!1,assembly_step:9,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},sticks:{lx:0,ly:0,rx:0,ry:0},selected_part_id:null,chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0}}),i.push({op:"reset_all"}),a="hero_front",h.push("\u5DF2\u590D\u4F4D\u81F3\u901A\u7535\u9ED8\u8BA4\u59FF\u6001\u4E0E\u90E8\u4EF6\u62D6\u62FD\u6A21\u5F0F");else if(/(关机|断电|熄灭|休眠|待机|power\s*off|standby)/i.test(t)&&!/(开机|通电|点亮)/i.test(t))l="power_standby",r.power=!1,r.l2_deg=0,r.r2_deg=0,r.show_fea_overlay=!1,r.show_em_overlay=!1,i.push({op:"set_power",value:!1}),h.push("\u5DF2\u65AD\u7535\u8FDB\u5165\u6697\u6001\u5F85\u673A\uFF0C\u706F\u5E26\u4E0E\u5168\u90E8\u72B6\u6001 LED \u7184\u706D");else if(/(再多|再扣|再拉|再松|再抬|再掀|再开|再推进|再移|增加|减少|多扣|少扣|more|\+\s*\d)/i.test(t)){if(c=!0,l="relative_adjustment",/(r2|l2|扳机|trigger|扣|松)/i.test(t)){let d=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:度|deg|°)/i,5),_=/(松|减|少|退|回|less|release)/i.test(t)?-d:d,g=/l2|左扳机/i.test(t)||!/r2|右扳机/i.test(t),m=/r2|右扳机/i.test(t)||!/l2|左扳机/i.test(t);if(g){let p=Number(he(n.l2_deg+_,0,28).toFixed(2));r.l2_deg=p,i.push({op:"delta_trigger_deg",side:"l2",from:n.l2_deg,delta:_,to:p}),h.push(`L2 \u5728\u5F53\u524D ${n.l2_deg.toFixed(1)}\xB0 \u57FA\u7840\u4E0A${_>=0?"\u591A\u6263":"\u56DE\u9000"} ${Math.abs(_)}\xB0 -> ${p.toFixed(1)}\xB0`)}if(m){let p=Number(he(n.r2_deg+_,0,28).toFixed(2));r.r2_deg=p,i.push({op:"delta_trigger_deg",side:"r2",from:n.r2_deg,delta:_,to:p}),h.push(`R2 \u5728\u5F53\u524D ${n.r2_deg.toFixed(1)}\xB0 \u57FA\u7840\u4E0A${_>=0?"\u591A\u6263":"\u56DE\u9000"} ${Math.abs(_)}\xB0 -> ${p.toFixed(1)}\xB0`)}}if(/(爆炸|拆解|explode)/i.test(t)){let d=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,20),_=(/(合拢|收|减|缩)/i.test(t)?-d:d)/100,g=Number(he(n.exploded_ratio+_,0,1).toFixed(3));r.exploded_ratio=g,r.interaction_mode=g>0?"explode":"drag_part",i.push({op:"delta_explode",from:n.exploded_ratio,delta:_,to:g}),h.push(`9\u5C42\u7206\u70B8\u4ECE ${Math.round(n.exploded_ratio*100)}% \u8C03\u6574\u81F3 ${Math.round(g*100)}%`)}if(/(后壳|前壳|电池|shell|battery)/i.test(t)){let d=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)?/i,15),_=/(合|关|回|减)/i.test(t)?-d:d,g={...n.shell_offsets};/(后壳|rear)/i.test(t)&&(g.rear_shell=Number(he(n.shell_offsets.rear_shell+_,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"rear_shell",from:n.shell_offsets.rear_shell,delta:_,to:g.rear_shell}),h.push(`\u540E\u58F3\u4F4D\u79FB ${n.shell_offsets.rear_shell} -> ${g.rear_shell} mm`)),/(前壳|front)/i.test(t)&&(g.front_shell=Number(he(n.shell_offsets.front_shell+_,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"front_shell",from:n.shell_offsets.front_shell,delta:_,to:g.front_shell}),h.push(`\u524D\u58F3\u4F4D\u79FB ${n.shell_offsets.front_shell} -> ${g.front_shell} mm`)),/(电池|battery)/i.test(t)&&(g.battery=Number(he(n.shell_offsets.battery+_,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"battery",from:n.shell_offsets.battery,delta:_,to:g.battery}),h.push(`\u7535\u6C60\u4F4D\u79FB ${n.shell_offsets.battery} -> ${g.battery} mm`)),r.shell_offsets=g}if(/(剖切|截面|clip)/i.test(t)){let d=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)?/i,10),_=/(退|减|后|拉回)/i.test(t)?-d:d,g=n.clip_plane.axis==="off"?"z":n.clip_plane.axis,m=Number(he(n.clip_plane.pos_mm+_,-80,80).toFixed(1));r.clip_plane={axis:g,pos_mm:m},i.push({op:"delta_clip_plane",axis:g,from:n.clip_plane.pos_mm,delta:_,to:m}),h.push(`${g.toUpperCase()} \u5256\u5207\u9762 ${n.clip_plane.pos_mm} -> ${m} mm`)}}else{/(通电|开机|点亮|上电|power\s*on|boot|自检)/i.test(t)&&(l="power_on_and_selftest",r.power=!0,r.exploded_ratio=0,r.show_fea_overlay=!1,r.show_em_overlay=!1,r.clip_plane={axis:"off",pos_mm:12},r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},i.push({op:"set_power",value:!0}),h.push("\u901A\u7535\u5F00\u673A\uFF0C\u70B9\u4EAE\u89E6\u63A7\u677F\u706F\u5E26\u3001\u73A9\u5BB6 LED \u4E0E\u6A59\u8272\u6447\u6746\u73AF"),/(自检|推回|self[- ]?test|push[- ]?back)/i.test(t)&&(r.trigger_mode={l2:"pushback",r2:"pushback"},i.push({op:"run_trigger_selftest",sides:["l2","r2"],peak_force_n:12}),o.push({type:"trigger_ramp",sides:["l2","r2"],from_deg:0,to_deg:16,duration_ms:620,easing:"easeInOut"},{type:"pushback_pulse",sides:["l2","r2"],hold_deg:16,recoil_deg:0,duration_ms:820}),a="hero_front",h.push("\u6267\u884C\u5DE6\u53F3\u81EA\u9002\u5E94\u6273\u673A 12 N \u4E3B\u52A8\u63A8\u56DE\u81EA\u68C0\u5468\u671F")));for(let _ of ex)if(_.re.test(t)&&/(灯|光|色|light|rgb|led|color|开机|点亮)/i.test(t)){r.power=!0,r.lightbar_color=_.hex,i.push({op:"set_lightbar_color",hex:_.hex,name:_.name}),h.push(`\u706F\u5E26\u8BBE\u4E3A${_.name} (${_.hex})`);break}let d=null;if(/(两段|硬扳机|枪械|击发|firearm|two[- ]?stage)/i.test(t)?d="firearm":/(弓箭|拉弓|渐增|bow)/i.test(t)?d="bow":/(锁死|推回|顶推|反转|push[- ]?back)/i.test(t)&&!/(自检|应力|云图)/i.test(t)?d="pushback":/(线性|平滑|linear)/i.test(t)&&(d="linear"),d){let _=/l2|左扳机/i.test(t),g=/r2|右扳机/i.test(t),m={...n.trigger_mode};g&&!_?m.r2=d:_&&!g?m.l2=d:(m.l2=d,m.r2=d),r.power=!0,r.trigger_mode=m,r.show_fea_overlay=!1,r.show_em_overlay=!1,i.push({op:"set_trigger_mode",modes:m});let p={linear:"\u7EBF\u6027\u963B\u5C3C",bow:"\u5F13\u7BAD\u6E10\u589E",firearm:"\u4E24\u6BB5\u5F0F\u786C\u6273\u673A",pushback:"\u9501\u6B7B\u63A8\u56DE"};if(h.push(`\u963B\u529B\u6A21\u5F0F\u5207\u6362\u4E3A\u300C${p[d]}\u300D`),/(扣到底|缓慢扣|拉到底|满行程|咬合|齿轮|扇形|gear|pull|squeeze)/i.test(t)){l="r2_firearm_gear_mesh_demo";let v=_&&!g?["l2"]:g&&!_?["r2"]:["l2","r2"];r.xray=!0,r.clip_plane={axis:"off",pos_mm:12},r.exploded_ratio=0,r.selected_part_id=v.includes("r2")?"sector_gear_r2":"sector_gear_l2",i.push({op:"set_xray",value:!0}),i.push({op:"animate_trigger_pull",sides:v,to_deg:27.5,hold:!0}),o.push({type:"trigger_ramp",sides:v,from_deg:0,to_deg:17,duration_ms:900,easing:"easeInOut"},{type:"trigger_ramp",sides:v,from_deg:17,to_deg:27.5,duration_ms:680,easing:"breakSnap",hold_end:!0}),a=v.includes("r2")?"r2_gearbox":"l2_gearbox",h.push("\u5F00\u542F\u58F3\u4F53\u900F\u89C6\u5E76\u7F13\u6162\u6263\u5230\u5E95\uFF0C\u805A\u7126\u8717\u6746+\u53CC\u7EA7\u91D1\u8272\u9F7F\u8F6E+POM \u6247\u5F62\u5757\u54AC\u5408")}}if(/(掀开|打开|拆下|移除|取出|open|lift|remove)/i.test(t)&&/(后壳|底壳|电池|外壳|rear|shell|battery)/i.test(t)){l="open_rear_shell_and_battery";let _={...n.shell_offsets};/(后壳|底壳|外壳|rear|shell)/i.test(t)&&(_.rear_shell=48),/(前壳|front)/i.test(t)&&(_.front_shell=38),/(电池|battery)/i.test(t)&&(_.battery=34),r.shell_offsets=_,r.exploded_ratio=0,r.xray=!1,r.clip_plane={axis:"off",pos_mm:12},r.selected_part_id="haptics_r",i.push({op:"set_shell_offsets",offsets:_}),a="rear_internals",h.push("\u6380\u5F00\u540E\u5E95\u58F3 (48 mm) \u4E0E 1560 mAh \u9502\u7535\u6C60 (34 mm)\uFF0C\u5B8C\u6574\u9732\u51FA\u5DE6\u53F3\u6273\u673A\u673A\u6784\u4E0E\u97F3\u5708\u9A6C\u8FBE")}if(/(应力|云图|fea|stress|von\s*mises|齿根|安全系数)/i.test(t)&&!/(磁场|磁通|音圈|vca)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.show_fea_overlay=!1,i.push({op:"set_fea_overlay",value:!1}),h.push("\u5DF2\u5173\u95ED FEA \u9F7F\u6839\u5E94\u529B\u4E91\u56FE");else{l="fea_12n_pom_sector_stress";let g=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*n\b/i,12);r.power=!0,r.show_fea_overlay=!0,r.show_em_overlay=!1,r.sim_target_force_n=he(g,1.5,15),r.sim_design_version=/(v1|基线|pom-c)/i.test(t)?"v1":"v2",r.xray=!0,r.exploded_ratio=0,r.clip_plane={axis:"off",pos_mm:12},r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},r.trigger_mode={l2:"pushback",r2:"pushback"},r.r2_deg=24,r.l2_deg=24,r.selected_part_id="sector_gear_r2",i.push({op:"set_fea_overlay",value:!0,load_n:r.sim_target_force_n,version:r.sim_design_version},{op:"set_xray",value:!0},{op:"set_trigger_deg",side:"r2",deg:24},{op:"set_trigger_deg",side:"l2",deg:24}),a="r2_sector_fea",h.push(`\u65BD\u52A0 ${r.sim_target_force_n.toFixed(1)} N \u9876\u63A8\u5E76\u53E0\u52A0 CalculiX POM \u6247\u5F62\u9F7F\u8F6E 3D \u9F7F\u6839\u5E94\u529B\u4E91\u56FE`)}if(/(骨架|avatar|skeleton|运动轴)/i.test(t)){let _=/(关闭|隐藏|取消|off|hide)/i.test(t);l=_?"hide_avatar_skeleton":"show_avatar_skeleton",r.show_avatar_skeleton=!_,_||(r.xray=!0),i.push({op:"set_avatar_skeleton",value:!_}),h.push(_?"\u5DF2\u5173\u95ED\u673A\u7535\u9AA8\u67B6 Avatar":"\u5DF2\u5F00\u542F 3D \u673A\u7535\u9AA8\u67B6 Avatar \u4E0E\u4F20\u52A8\u8282\u5706")}if(/(碰撞代理|胶囊体|碰撞|collision|proxy)/i.test(t)){let _=/(关闭|隐藏|取消|off|hide)/i.test(t);r.show_collision_proxies=!_,_||(r.xray=!0),i.push({op:"set_collision_proxies",value:!_}),h.push(_?"\u5DF2\u5173\u95ED\u78B0\u649E\u4EE3\u7406\u80F6\u56CA\u4F53":"\u5DF2\u5F00\u542F BVH \u78B0\u649E\u4EE3\u7406\u80F6\u56CA\u4F53 (\u96F6\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 0.188 mm)")}if(/(磁场|磁通|电磁|vca|音圈磁场|magnetic|em\s*cloud)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.show_em_overlay=!1,i.push({op:"set_em_overlay",value:!1}),h.push("\u5DF2\u5173\u95ED\u97F3\u5708 3D \u78C1\u573A\u4E91\u56FE");else{l="skeleton_proxies_and_vca_em_cloud";let g=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*hz/i,150);r.power=!0,r.show_em_overlay=!0,r.show_fea_overlay=!1,r.xray=!0,r.sim_vca_freq_hz=he(g,50,300),r.sim_vca_current_a=1.5,r.vca_load=.88,r.exploded_ratio=0,r.clip_plane={axis:"off",pos_mm:12},i.push({op:"set_em_overlay",value:!0,freq_hz:r.sim_vca_freq_hz,current_a:1.5}),a="vca_em",h.push(`\u5F00\u542F ${r.sim_vca_freq_hz} Hz \u5DE6\u53F3\u97F3\u5708 3D \u5F84\u5411\u78C1\u573A Br \u4E91\u56FE (\u5CF0\u503C 0.475 T)`)}if(/(剖切|截面|横剖|纵剖|水平剖|clip\s*plane|section)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.clip_plane={axis:"off",pos_mm:12},i.push({op:"set_clip_plane",axis:"off",pos_mm:12}),h.push("\u5DF2\u5173\u95ED\u4E09\u7EF4\u5256\u5207\u9762");else{let g="z";/(x\s*向|x向|横剖|x\s*axis)/i.test(t)?g="x":/(y\s*向|y向|纵剖|y\s*axis)/i.test(t)&&(g="y");let p=Fn(t,/(-?[0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,g==="z"?11:g==="y"?38:16);r.clip_plane={axis:g,pos_mm:he(p,-80,80)},r.xray=!1,i.push({op:"set_clip_plane",axis:g,pos_mm:r.clip_plane.pos_mm}),a||(a="clip_z_iso"),h.push(`\u5F00\u542F ${g.toUpperCase()} \u5411\u5256\u5207\u9762 (${r.clip_plane.pos_mm} mm)`)}if(/(装配动画|九层装配|9层装配|装配|assembly)/i.test(t))if(/(停止|暂停|关闭|stop|pause)/i.test(t))r.assembly_playing=!1,i.push({op:"set_assembly_playback",playing:!1}),h.push("\u5DF2\u6682\u505C\u4E5D\u5C42\u88C5\u914D\u52A8\u753B");else{l="z_clip_and_assembly_animation";let g=Fn(t,/第\s*([1-9])\s*(?:步|层)/i,null);r.active_module="D",r.exploded_ratio=0,r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},g!==null?(r.assembly_step=g,r.assembly_playing=!1,i.push({op:"set_assembly_step",step:g}),h.push(`\u5207\u6362\u81F3\u4E5D\u5C42\u88C5\u914D\u7B2C ${g} \u6B65`)):(r.assembly_step=1,r.assembly_playing=!0,i.push({op:"play_assembly_animation",from_step:1,to_step:9}),h.push("\u542F\u52A8\u4E5D\u5C42 3D \u88C5\u914D\u52A8\u753B (Step 1 \u2192 Step 9)")),a="assembly_iso"}if(/(爆炸|拆解|explode)/i.test(t)&&!/(装配动画|九层装配)/i.test(t)){let _=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,null),m=/(合拢|关闭|复位|收起|0%)/i.test(t)?0:_!==null?he(_/100,0,1):.85;l="exploded_view_9_layers",r.interaction_mode=m>0?"explode":"drag_part",r.exploded_ratio=m,r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},i.push({op:"set_explode",ratio:m}),a=m>0?"exploded_iso":"hero_front",h.push(`\u4E5D\u5C42\u7206\u70B8\u62C6\u89E3\u8BBE\u81F3 ${Math.round(m*100)}%`)}if(/(透视|半透明|xray|x-ray|cutaway)/i.test(t)&&r.xray===void 0){let _=/(关闭|取消|实心|不透明|off)/i.test(t);r.xray=!_,i.push({op:"set_xray",value:!_}),h.push(_?"\u5DF2\u5173\u95ED\u58F3\u4F53\u900F\u89C6":"\u5DF2\u5F00\u542F\u58F3\u4F53\u900F\u89C6\u6A21\u5F0F")}if(/(左摇杆|右摇杆|摇杆|l3|r3|stick)/i.test(t)){let _=Fn(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,75),g=he(_/100,.1,1),m=0,p=0;/(右|right)/i.test(t)&&(m=g),/(向左|左侧|left)/i.test(t)&&(m=-g),/(上|前|up|forward)/i.test(t)&&(p=g),/(下|后|down|back)/i.test(t)&&(p=-g),m===0&&p===0&&(m=.65,p=.45);let v={...n.sticks},M=/(右摇杆|r3|right\s*stick)/i.test(t);M?(v.rx=m,v.ry=p):(v.lx=m,v.ly=p),r.sticks=v,i.push({op:"set_stick",side:M?"r3":"l3",x:m,y:p}),h.push(`${M?"\u53F3\u6447\u6746 R3":"\u5DE6\u6447\u6746 L3"} \u63A8\u81F3 (${m.toFixed(2)}, ${p.toFixed(2)})`)}let f=Fn(t,/(?:扣到|设为|调到|拉到|to)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:度|deg|°)/i,null);if(f!==null){let _=Number(he(f,0,28).toFixed(2)),g=/l2|左扳机/i.test(t)||!/r2|右扳机/i.test(t),m=/r2|右扳机/i.test(t)||!/l2|左扳机/i.test(t);g&&(r.l2_deg=_,i.push({op:"set_trigger_deg",side:"l2",deg:_})),m&&(r.r2_deg=_,i.push({op:"set_trigger_deg",side:"r2",deg:_})),h.push(`\u6273\u673A\u89D2\u5EA6\u8BBE\u4E3A ${_}\xB0`)}}let u=i.length>0?.96:.35;return i.length===0&&h.push("\u672A\u8BC6\u522B\u7279\u5B9A\u52A8\u4F5C\uFF08\u8BD5\u8BD5\uFF1A\u901A\u7535\u5F00\u673A\u3001\u4E24\u6BB5\u5F0F\u786C\u6273\u673A\u3001\u6380\u5F00\u540E\u58F3\u7535\u6C60\u300112N \u5E94\u529B\u4E91\u56FE\u3001150Hz \u97F3\u5708\u78C1\u573A\u3001Z \u5411\u5256\u5207\u9762\u3001R2 \u518D\u591A\u6263 5 \u5EA6\uFF09"),{schema:"cantus.control_signal/v1.1",id:`cmd_${Date.now().toString(36)}`,timestamp:new Date().toISOString(),raw_text:t,intent:l,confidence:u,relative:c,operations:i,target_state_patch:r,camera_preset:a,sequence:o,summary_zh:h.join("\uFF1B")}}function oo(s){if(!s)return null;let e=Math.min(window.devicePixelRatio||1,2),t=s.clientWidth||240,n=s.clientHeight||110;if(t<10||n<10)return null;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e));let i=s.getContext("2d");return i.setTransform(e,0,0,e,0,0),{ctx:i,w:t,h:n}}function Ud(s,e){let t=oo(s);if(!t)return;let{ctx:n,w:i,h:r}=t;n.clearRect(0,0,i,r);let o={l:28,r:10,t:14,b:19},a=i-o.l-o.r,l=r-o.t-o.b,c=14,h=m=>o.l+m/28*a,u=m=>o.t+l-he(m,0,c)/c*l;n.strokeStyle="rgba(15, 23, 42, 0.08)",n.lineWidth=1,n.font="9px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#64748b";for(let m of[0,4,8,12]){let p=u(m);n.beginPath(),n.moveTo(o.l,p),n.lineTo(o.l+a,p),n.stroke(),n.fillText(m+"N",2,p+3)}for(let m of[0,14,28]){let p=h(m);n.fillText(m+"\xB0",p-(m===28?14:4),r-4)}let d=e.trigger_mode.r2;e.power&&d==="firearm"?(n.fillStyle="rgba(234, 88, 12, 0.11)",n.fillRect(h(11),o.t,h(17.5)-h(11),l)):e.power&&d==="pushback"&&(n.fillStyle="rgba(239, 68, 68, 0.09)",n.fillRect(o.l,u(12),a,u(9)-u(12)));let f=(m,p,v=!1)=>{let M=cd(m,e.power,57);n.save(),n.strokeStyle=p,n.lineWidth=v?1.3:2.1,v&&n.setLineDash([4,3]),n.beginPath(),M.forEach((y,N)=>{let C=h(y.deg),E=u(y.forceN);N===0?n.moveTo(C,E):n.lineTo(C,E)}),n.stroke(),n.restore()};e.trigger_mode.l2!==e.trigger_mode.r2&&f(e.trigger_mode.l2,"rgba(30, 136, 255, 0.72)",!0),f(e.trigger_mode.r2,e.power?"#ea580c":"#94a3b8",!1);let _=(m,p,v,M)=>{n.fillStyle=v,n.beginPath(),n.arc(h(m),u(p),M,0,Math.PI*2),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=1.4,n.stroke()};_(e.l2_deg,e.l2_force_n,"#1e88ff",3.8),_(e.r2_deg,e.r2_force_n,"#f94f1c",4.5);let g=pi[d]||pi.linear;n.fillStyle="#334155",n.font="600 9px system-ui, -apple-system, sans-serif",n.textAlign="right",n.fillText(e.power?`R2: ${g.label}`:"\u5F85\u673A (\u88AB\u52A8\u626D\u7C27)",i-6,11),n.textAlign="left"}function Bd(s,e){let t=oo(s);if(!t)return;let{ctx:n,w:i,h:r}=t;n.clearRect(0,0,i,r);let a=us().dynamics.step_curves,l=a.time_ms,c=a.v1_force_N,h=a.v2_force_N,u=Math.max(85,l[l.length-1]||100),d=16,f={l:28,r:8,t:15,b:18},_=i-f.l-f.r,g=r-f.t-f.b,m=T=>f.l+he(T,0,u)/u*_,p=T=>f.t+g-he(T,0,d)/d*g;n.save(),n.strokeStyle="rgba(220, 38, 38, 0.35)",n.setLineDash([3,3]),n.beginPath(),n.moveTo(m(40),f.t),n.lineTo(m(40),f.t+g),n.stroke();let v=Number(e.sim_target_force_n)||12;n.strokeStyle=v>12?"rgba(220, 38, 38, 0.65)":"rgba(5, 150, 105, 0.45)",n.beginPath(),n.moveTo(f.l,p(v)),n.lineTo(f.l+_,p(v)),n.stroke(),n.restore(),n.strokeStyle="rgba(15, 23, 42, 0.08)",n.lineWidth=1,n.font="8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#64748b";for(let T of[0,6,12]){let D=p(T);n.beginPath(),n.moveTo(f.l,D),n.lineTo(f.l+_,D),n.stroke(),n.fillText(T+"N",2,D+3)}for(let T of[0,40,80])n.fillText(T+"ms",m(T)-(T===80?18:6),r-4);let M=v/12,y=e.sim_design_version==="v1",N=(T,D,k,V)=>{n.save(),n.strokeStyle=D,n.lineWidth=k,V&&n.setLineDash([4,3]),n.beginPath();for(let $=0;$<l.length;$++){let K=m(l[$]),z=p(T[$]*M);$===0?n.moveTo(K,z):n.lineTo(K,z)}n.stroke(),n.restore()};N(c,y?"#dc2626":"rgba(148, 163, 184, 0.75)",y?2.2:1.3,!y),N(h,y?"rgba(16, 185, 129, 0.55)":"#059669",y?1.4:2.3,!1);let C=(e.sim_play_t||0)%u,E=m(C),U=Math.min(l.length-1,Math.max(0,Math.round(C/u*(l.length-1)))),S=(y?c[U]:h[U])*M;n.strokeStyle="rgba(30, 136, 255, 0.45)",n.lineWidth=1.2,n.beginPath(),n.moveTo(E,f.t),n.lineTo(E,f.t+g),n.stroke(),n.fillStyle=y?"#dc2626":"#059669",n.beginPath(),n.arc(E,p(S),3.8,0,Math.PI*2),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=1.4,n.stroke(),n.font="600 8.5px system-ui, -apple-system, sans-serif",n.fillStyle="#059669",n.fillText("v2 96:1 (33.4ms)",f.l+2,10),n.fillStyle="#dc2626",n.textAlign="right",n.fillText("v1 144:1 (78.6ms)",i-6,10),n.textAlign="left"}function Od(s,e){let t=oo(s);if(!t)return;let{ctx:n,w:i,h:r}=t;n.clearRect(0,0,i,r);let a=us().em.frf,l=a.freq_Hz,c=a.accel_rms_g,h=he(Number(e.sim_vca_current_a)||1.5,.25,2),u=he(Number(e.sim_vca_freq_hz)||150,50,300),d={l:28,r:8,t:15,b:18},f=i-d.l-d.r,_=r-d.t-d.b,g=E=>d.l+(he(E,50,300)-50)/250*f,m=Math.log10(260),p=E=>{let U=Math.log10(Math.max(1,E));return d.t+_-he(U/m,0,1)*_};n.save(),n.strokeStyle="rgba(5, 150, 105, 0.45)",n.setLineDash([3,3]),n.beginPath(),n.moveTo(d.l,p(2)),n.lineTo(d.l+f,p(2)),n.stroke(),n.restore(),n.strokeStyle="rgba(15, 23, 42, 0.08)",n.lineWidth=1,n.font="8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#64748b";for(let E of[2,10,100]){let U=p(E);n.beginPath(),n.moveTo(d.l,U),n.lineTo(d.l+f,U),n.stroke(),n.fillText(E+"g",2,U+3)}n.fillText("50Hz",d.l,r-4),n.textAlign="center",n.fillStyle="#ea580c",n.fillText("150Hz",g(150),r-4),n.textAlign="right",n.fillStyle="#64748b",n.fillText("300Hz",i-d.r,r-4),n.textAlign="left",n.beginPath();for(let E=0;E<l.length;E++){let U=g(l[E]),S=p(c[E]*h);E===0?n.moveTo(U,S):n.lineTo(U,S)}n.lineTo(g(l[l.length-1]),d.t+_),n.lineTo(g(l[0]),d.t+_),n.closePath(),n.fillStyle=h>1.6?"rgba(239, 68, 68, 0.14)":"rgba(14, 165, 233, 0.15)",n.fill(),n.strokeStyle=h>1.6?"#dc2626":"#0284c7",n.lineWidth=2,n.beginPath();for(let E=0;E<l.length;E++){let U=g(l[E]),S=p(c[E]*h);E===0?n.moveTo(U,S):n.lineTo(U,S)}n.stroke();let v=0,M=1/0;for(let E=0;E<l.length;E++){let U=Math.abs(l[E]-u);U<M&&(M=U,v=E)}let y=c[v]*h,N=g(u),C=p(y);n.strokeStyle="rgba(249, 115, 22, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(N,d.t),n.lineTo(N,d.t+_),n.stroke(),n.fillStyle="#f97316",n.beginPath(),n.arc(N,C,4.2,0,Math.PI*2),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=1.4,n.stroke(),n.font="600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#0f172a",n.fillText(`f=${Math.round(u)}Hz \xB7 ${y.toFixed(1)}g RMS`,d.l+2,10)}function kd(s,e,t){let n=oo(s);if(!n)return;let{ctx:i,w:r,h:o}=n;i.clearRect(0,0,r,o);let a=Math.min(r*.21,o*.36),l=[{cx:r*.28,cy:o*.54,x:e.lx,y:e.ly,tag:"L3"},{cx:r*.72,cy:o*.54,x:e.rx,y:e.ry,tag:"R3"}];for(let c of l){i.strokeStyle=t?"rgba(234, 88, 12, 0.48)":"rgba(100, 116, 139, 0.35)",i.lineWidth=1.5,i.beginPath(),i.arc(c.cx,c.cy,a,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(15, 23, 42, 0.1)",i.lineWidth=1,i.beginPath(),i.moveTo(c.cx-a,c.cy),i.lineTo(c.cx+a,c.cy),i.moveTo(c.cx,c.cy-a),i.lineTo(c.cx,c.cy+a),i.stroke();let h=c.cx+c.x*(a-3),u=c.cy-c.y*(a-3);i.strokeStyle="#1e88ff",i.lineWidth=1.5,i.beginPath(),i.moveTo(c.cx,c.cy),i.lineTo(h,u),i.stroke(),i.fillStyle=t?"#f97316":"#64748b",i.beginPath(),i.arc(h,u,3.6,0,Math.PI*2),i.fill(),i.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",i.fillStyle="#475569",i.textAlign="center",i.fillText(c.tag,c.cx,c.cy-a-3)}i.textAlign="left"}function zd(s,e,{layerIdx:t=0,progress:n=1}={}){let i=oo(s);if(!i||!e)return{headX:0,headY:0,zMm:0,segCount:0};let{ctx:r,w:o,h:a}=i;r.fillStyle="#0b1220",r.fillRect(0,0,o,a),r.strokeStyle="rgba(148, 163, 184, 0.08)",r.lineWidth=1;for(let k=0;k<o;k+=20)r.beginPath(),r.moveTo(k,0),r.lineTo(k,a),r.stroke();for(let k=0;k<a;k+=20)r.beginPath(),r.moveTo(0,k),r.lineTo(o,k),r.stroke();let l=[],c=0;if(e.kind==="fdm"&&typeof e.getLayer=="function"){let k=e.getLayer(t);l=k.segments||[],c=k.z_mm||0}else l=e.segments||[];let h=e.bounds||{minX:-60,maxX:60,minY:-40,maxY:40},u=Math.max(10,h.maxX-h.minX),d=Math.max(10,h.maxY-h.minY),f=14,_=Math.min((o-f*2)/u,(a-f*2)/d),g=(h.minX+h.maxX)*.5,m=(h.minY+h.maxY)*.5,p=k=>o*.5+(k-g)*_,v=k=>a*.5-(k-m)*_;r.lineWidth=1,r.strokeStyle="rgba(148, 163, 184, 0.16)";for(let k of l)k.type==="rapid"||k.type==="travel"||(r.beginPath(),r.moveTo(p(k.x1),v(k.y1)),r.lineTo(p(k.x2),v(k.y2)),r.stroke());let M=l.length,y=he(n,.02,1)*M,N=Math.floor(y),C=y-N,E=0,U=0;for(let k=0;k<Math.min(M,N+1);k++){let V=l[k],$=k===N,K=$?V.x1+(V.x2-V.x1)*C:V.x2,z=$?V.y1+(V.y2-V.y1)*C:V.y2;r.save(),V.type==="rapid"||V.type==="travel"?(r.strokeStyle="rgba(248, 113, 113, 0.45)",r.lineWidth=.9,r.setLineDash([3,3])):V.type==="infill"?(r.strokeStyle="rgba(56, 189, 248, 0.52)",r.lineWidth=1.05):V.type==="support"?(r.strokeStyle="rgba(168, 85, 247, 0.48)",r.lineWidth=.95):V.type==="skirt"?(r.strokeStyle="rgba(34, 197, 94, 0.5)",r.lineWidth=1):e.kind==="cnc"?(r.strokeStyle="#f59e0b",r.lineWidth=1.6):(r.strokeStyle="#38bdf8",r.lineWidth=1.7),r.beginPath(),r.moveTo(p(V.x1),v(V.y1)),r.lineTo(p(K),v(z)),r.stroke(),r.restore(),E=K,U=z,Number.isFinite(V.z)&&(c=V.z)}let S=p(E),T=v(U),D=r.createRadialGradient(S,T,1,S,T,9);return D.addColorStop(0,e.kind==="cnc"?"rgba(251, 191, 36, 0.95)":"rgba(56, 189, 248, 0.95)"),D.addColorStop(1,"rgba(56, 189, 248, 0)"),r.fillStyle=D,r.beginPath(),r.arc(S,T,9,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(S,T,2.8,0,Math.PI*2),r.fill(),r.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",r.fillStyle="#cbd5e1",r.fillText(`X:${E.toFixed(1)} Y:${U.toFixed(1)} Z:${c.toFixed(2)} mm`,7,13),r.textAlign="right",r.fillStyle=e.kind==="cnc"?"#fbbf24":"#38bdf8",r.fillText(e.kind==="cnc"?"RS-274D 3\u8F74\u94E3\u524A":`L${t+1}/${e.totalLayers}`,o-7,13),r.textAlign="left",{headX:E,headY:U,zMm:c,segCount:M}}var Vd={summary:{unique_part_count:84,total_instance_count:119,total_mass_g:280.01,target_mass_g:280},parts:[{part_id:"L1_FRONT_SHELL_PEARL",name:"\u524D\u58F3\u73CD\u73E0\u767D\u4EBA\u4F53\u5DE5\u5B66\u5916\u58F3 (Front Ergonomic Pearl Shell)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:31.8,fastener_spec:"8x integral snap-fit clips + 4x M2x6"},{part_id:"L1_REAR_SHELL_PEARL",name:"\u540E\u58F3\u73CD\u73E0\u767D\u5FAE\u7EB9\u7406\u63E1\u628A\u5E95\u58F3 (Rear Micro-Textured Pearl Shell)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:26.4,fastener_spec:"4x M2x6 self-tapping + snap bosses"},{part_id:"L1_LOWER_TRIM_BEZEL",name:"\u5E95\u90E8\u54D1\u5149\u9ED1\u88C5\u9970\u538B\u6761 (Black Lower Decorative Trim)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:7.6,fastener_spec:"6x cantilever snap hooks"},{part_id:"L1_SHELL_SNAP_CLIPS",name:"\u5916\u58F3\u5361\u6263\u52A0\u5F3A\u63D2\u7247 (Shell Snap-Fit Retention Clips)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:8,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:.25,fastener_spec:"Integral snap-fit 1.2 mm undercut"},{part_id:"L1_M2_BRASS_BOSS_INSERTS",name:"M2 \u9EC4\u94DC\u70ED\u7194\u87BA\u67F1\u5D4C\u4EF6 (M2 Brass Screw Boss Inserts)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"standard_part",qty:4,material:"C3604 Free-Machining Brass",mass_g:.18,fastener_spec:"M2x0.4x3.5 knurled brass insert"},{part_id:"L2_MIDFRAME_SKELETON",name:"\u78B3\u9ED1\u73BB\u7EA4\u589E\u5F3A\u5185\u4E2D\u6846\u9AA8\u67B6 (Internal Carbon-Black ABS/PC Midframe Chassis)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"ABS/PC-GF10 Carbon-Black Structural Grade",mass_g:24.8,fastener_spec:"Primary structural datum"},{part_id:"L2_GRIP_RETAINER_WINDOW_L",name:"\u5DE6\u63E1\u628A\u534A\u900F\u660E\u89C6\u7A97\u538B\u677F (Left Translucent Grip Retainer Window)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:1.9,fastener_spec:"2x M1.6x4 machine screws"},{part_id:"L2_GRIP_RETAINER_WINDOW_R",name:"\u53F3\u63E1\u628A\u534A\u900F\u660E\u89C6\u7A97\u538B\u677F (Right Translucent Grip Retainer Window)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:1.9,fastener_spec:"2x M1.6x4 machine screws"},{part_id:"L3_TOUCHPAD_CAP_ASSEMBLY",name:"\u53CC\u70B9\u7535\u5BB9\u89E6\u63A7\u677F\u4E0EPS\u5FBD\u6807\u9762\u677F (Capacitive Touchpad & PS Monogram)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:8.8,fastener_spec:"Top hinge tabs + click clip"},{part_id:"L3_TOUCHPAD_BACKING_FRAME",name:"\u89E6\u63A7\u677F\u78B3\u9ED1\u80CC\u6258\u6846\u67B6 (Touchpad Backing Carrier)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.4,fastener_spec:"4x heat-stake standoffs"},{part_id:"L3_RGB_LIGHT_GUIDE_BAR",name:"\u89E6\u63A7\u677F\u53CC\u4FA7RGB\u5BFC\u5149\u6761\u4E0E\u73A9\u5BB6\u706F\u7BA1 (Dual RGB Light Guide Diffuser Bar)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:2.1,fastener_spec:"Snap-fit into touchpad frame"},{part_id:"L3_TOUCHPAD_DOME_SWITCH",name:"\u89E6\u63A7\u677F\u5FAE\u52A8\u9505\u4ED4\u7247\u5F00\u5173 (Touchpad Dome Click Switch)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"off_the_shelf_mechatronic",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.45,fastener_spec:"SMT reflow on touchpad PCB"},{part_id:"L3_MUTE_BUTTON_CAP",name:"\u9EA6\u514B\u98CE\u9759\u97F3\u952E\u4E0E\u7425\u73C0\u8272\u5BFC\u5149\u900F\u955C (Mute Button & Amber LED Lens)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:.95,fastener_spec:"Elastomer guide flange"},{part_id:"L3_TOUCHPAD_FPC_RIBBON",name:"\u89E6\u63A7\u677F18-pin\u67D4\u6027\u6392\u7EBF (Touchpad FPC Flex Ribbon)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.7,fastener_spec:"18-pin 0.5mm ZIF flip-lock"},{part_id:"L4_BTN_CROSS_CAP",name:"\u52A8\u4F5C\u952E-\u53C9\u952E\u6C34\u6676\u952E\u5E3D (Cross Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_CIRCLE_CAP",name:"\u52A8\u4F5C\u952E-\u5706\u952E\u6C34\u6676\u952E\u5E3D (Circle Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_SQUARE_CAP",name:"\u52A8\u4F5C\u952E-\u65B9\u952E\u6C34\u6676\u952E\u5E3D (Square Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_TRIANGLE_CAP",name:"\u52A8\u4F5C\u952E-\u4E09\u89D2\u952E\u6C34\u6676\u952E\u5E3D (Triangle Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_FACE_ELASTOMER_DOME",name:"\u53F3\u4FA7\u52A8\u4F5C\u952E\u5BFC\u7535\u7845\u80F6\u57AB (Face Action Buttons Elastomer Dome)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.35,fastener_spec:"2x locating pins"},{part_id:"L4_DPAD_KEY_CLUSTER",name:"\u5341\u5B57\u65B9\u5411\u952E\u6C34\u6676\u603B\u6210 (D-Pad Four-Way Crystal Cluster)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:2.35,fastener_spec:"Center pivot hemisphere"},{part_id:"L4_DPAD_ELASTOMER_DOME",name:"\u65B9\u5411\u952E\u5BFC\u7535\u7845\u80F6\u57AB (D-Pad Conductive Elastomer Dome)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.4,fastener_spec:"2x locating pins"},{part_id:"L4_BTN_CREATE_OPTIONS",name:"Create/Options \u529F\u80FD\u952E\u5E3D (Create & Options Menu Keys)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:2,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:.4,fastener_spec:"Captive flange"},{part_id:"L4_BTN_PS_HOME",name:"PS \u4E3B\u9875\u5FBD\u6807\u6309\u952E (PS Home Logo Button)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:.65,fastener_spec:"Silicone return pad"},{part_id:"L4_CONDUCTIVE_BUTTON_FILM",name:"\u6309\u952E\u77E9\u9635\u94F6\u78B3\u5BFC\u7535\u8584\u819C (Conductive Matrix Button Film)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:1.25,fastener_spec:"Compression contact foam on PCB"},{part_id:"L5_STICK_GIMBAL_L",name:"\u5DE6\u6447\u6746\u53CC\u8F74\u970D\u5C14/\u7535\u4F4D\u5668\u4E91\u53F0\u6A21\u7EC4 (L3 Dual-Axis Analog Stick Gimbal)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"off_the_shelf_mechatronic",qty:1,material:"Zinc-Plated Steel Frame + POM Rocker + Carbon-Track Pot/Hall",mass_g:5.1,fastener_spec:"14-pin THT solder to Main PCB"},{part_id:"L5_STICK_GIMBAL_R",name:"\u53F3\u6447\u6746\u53CC\u8F74\u970D\u5C14/\u7535\u4F4D\u5668\u4E91\u53F0\u6A21\u7EC4 (R3 Dual-Axis Analog Stick Gimbal)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"off_the_shelf_mechatronic",qty:1,material:"Zinc-Plated Steel Frame + POM Rocker + Carbon-Track Pot/Hall",mass_g:5.1,fastener_spec:"14-pin THT solder to Main PCB"},{part_id:"L5_THUMBSTICK_CAP_L",name:"\u5DE6\u6447\u6746\u9632\u6ED1\u5305\u80F6\u8611\u83C7\u5934 (L3 Textured Thumbstick Cap)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"ABS Core + TPE Shore 65A Overmold Thumb Cap",mass_g:2.35,fastener_spec:"D-shaft press fit"},{part_id:"L5_THUMBSTICK_CAP_R",name:"\u53F3\u6447\u6746\u9632\u6ED1\u5305\u80F6\u8611\u83C7\u5934 (R3 Textured Thumbstick Cap)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"ABS Core + TPE Shore 65A Overmold Thumb Cap",mass_g:2.35,fastener_spec:"D-shaft press fit"},{part_id:"L5_ORANGE_HALO_RING_L",name:"\u5DE6\u6447\u6746\u6A59\u8272\u900F\u5149\u88C5\u9970\u73AF (L3 Illuminated Orange Accent Halo Ring)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.95,fastener_spec:"Bayonet clip in bezel"},{part_id:"L5_ORANGE_HALO_RING_R",name:"\u53F3\u6447\u6746\u6A59\u8272\u900F\u5149\u88C5\u9970\u73AF (R3 Illuminated Orange Accent Halo Ring)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.95,fastener_spec:"Bayonet clip in bezel"},{part_id:"L6_TRIGGER_CASSETTE_HOUSING_L",name:"\u5DE6\u81EA\u9002\u5E94\u6273\u673A\u51CF\u901F\u7BB1\u652F\u67B6 (Left Adaptive Trigger Cassette Frame)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF15 Low-Friction Gearbox Frame Acetal",mass_g:4.6,fastener_spec:"2x M2x6 into midframe"},{part_id:"L6_TRIGGER_DC_MOTOR_L",name:"\u5DE6\u6273\u673A\u5FAE\u578B5V\u6709\u5237\u76F4\u6D41\u7535\u673A (Left Micro 5V Brushed DC Motor, Mabuchi-class)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:5.8,fastener_spec:"Press-fit motor cradle + 2 solder tabs"},{part_id:"L6_WORM_SHAFT_L",name:"\u5DE6\u94A2\u5236\u5355\u5934\u8717\u6746\u8F74 m=0.50 z1=1 (Left Steel Single-Start Worm Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"SCM415 Case-Hardened Alloy Steel (Worm Shaft)",mass_g:.95,fastener_spec:"Press-fit onto \xD81.0 mm motor shaft"},{part_id:"L6_WORM_WHEEL_COMPOUND_L",name:"\u5DE6\u8717\u8F6E\u590D\u5408\u9F7F\u8F6E z=18(m=0.5)/z=9(m=0.7) (Left Worm Wheel & Pinion Compound)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.15,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE1_COMPOUND_L",name:"\u5DE6\u4E00\u7EA7\u51CF\u901F\u53CC\u8054\u76F4\u9F7F\u8F6E m=0.70 z=18/9 (Left Stage-1 Compound Spur Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.35,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE2_COMPOUND_L",name:"\u5DE6\u4E8C\u7EA7\u51CF\u901F\u53CC\u8054\u9F7F\u8F6E z=18(m=0.7)/z=15(m=0.8) (Left Stage-2 Reduction Compound Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.65,fastener_spec:"\xD82.0 mm SUS304 load pin"},{part_id:"L6_SECTOR_DAMPING_GEAR_L",name:"\u5DE6POM-GF25\u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E\u51F8\u8F6E m=0.80 b=4.5 z_eq=30 (Left Helical/Spiral Sector Damping Gear & Cam)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF25 (Delrin 525GR 25% Glass-Filled Acetal)",mass_g:2.15,fastener_spec:"Coaxial slip-fit on \xD82.06 mm hinge pivot shaft"},{part_id:"L6_RETURN_TORSION_SPRING_L",name:"\u5DE6SUS304\u4E0D\u9508\u94A2\u6273\u673A\u590D\u4F4D\u626D\u7C27 (Left SUS304 Return Torsion Spring)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.55,fastener_spec:"\xD80.48 mm wire, 5 coils, k_t=0.052 N\xB7m/rad"},{part_id:"L6_HINGE_PIVOT_SHAFT_L",name:"\u5DE6SUS304\u4E0D\u9508\u94A2\xD82.06mm\u94F0\u94FE\u67A2\u8F74 (Left SUS304 \xD82.06 mm Hinge Pivot Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.52,fastener_spec:"\xD82.06 h7 x 19.5 mm precision ground pin"},{part_id:"L6_TRIGGER_POTENTIOMETER_L",name:"\u5DE610k\u03A9\u6273\u673A\u65CB\u8F6C\u89D2\u5EA6\u53CD\u9988\u7535\u4F4D\u5668 (Left 10 k\u03A9 Rotary Angle Feedback Potentiometer)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.88,fastener_spec:"D-coupler on sector/hinge shaft"},{part_id:"L6_TRIGGER_FPC_RIBBON_L",name:"\u5DE6\u6273\u673A\u6A21\u7EC4FPC\u8F6F\u6392\u7EBF (Left Trigger Cassette FPC Flex Ribbon)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.4,fastener_spec:"10-pin 0.5 mm ZIF connector"},{part_id:"L6_SHOULDER_L1_CAP",name:"L1 \u80A9\u952E\u6309\u952E\u5E3D (L1 Shoulder Bumper Button)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:1.35,fastener_spec:"Twin snap stems over tact dome"},{part_id:"L6_TRIGGER_L2_LEVER",name:"L2 \u4EBA\u4F53\u5DE5\u5B66\u5F27\u5F62\u81EA\u9002\u5E94\u6273\u673A\u62E8\u6746 (L2 Ergonomic Curved Adaptive Trigger Lever)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.85,fastener_spec:"Pivots on \xD82.06 mm SUS304 hinge shaft"},{part_id:"L6_TRIGGER_CASSETTE_HOUSING_R",name:"\u53F3\u81EA\u9002\u5E94\u6273\u673A\u51CF\u901F\u7BB1\u652F\u67B6 (Right Adaptive Trigger Cassette Frame)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF15 Low-Friction Gearbox Frame Acetal",mass_g:4.6,fastener_spec:"2x M2x6 into midframe"},{part_id:"L6_TRIGGER_DC_MOTOR_R",name:"\u53F3\u6273\u673A\u5FAE\u578B5V\u6709\u5237\u76F4\u6D41\u7535\u673A (Right Micro 5V Brushed DC Motor, Mabuchi-class)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:5.8,fastener_spec:"Press-fit motor cradle + 2 solder tabs"},{part_id:"L6_WORM_SHAFT_R",name:"\u53F3\u94A2\u5236\u5355\u5934\u8717\u6746\u8F74 m=0.50 z1=1 (Right Steel Single-Start Worm Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"SCM415 Case-Hardened Alloy Steel (Worm Shaft)",mass_g:.95,fastener_spec:"Press-fit onto \xD81.0 mm motor shaft"},{part_id:"L6_WORM_WHEEL_COMPOUND_R",name:"\u53F3\u8717\u8F6E\u590D\u5408\u9F7F\u8F6E z=18(m=0.5)/z=9(m=0.7) (Right Worm Wheel & Pinion Compound)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.15,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE1_COMPOUND_R",name:"\u53F3\u4E00\u7EA7\u51CF\u901F\u53CC\u8054\u76F4\u9F7F\u8F6E m=0.70 z=18/9 (Right Stage-1 Compound Spur Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.35,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE2_COMPOUND_R",name:"\u53F3\u4E8C\u7EA7\u51CF\u901F\u53CC\u8054\u9F7F\u8F6E z=18(m=0.7)/z=15(m=0.8) (Right Stage-2 Reduction Compound Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.65,fastener_spec:"\xD82.0 mm SUS304 load pin"},{part_id:"L6_SECTOR_DAMPING_GEAR_R",name:"\u53F3POM-GF25\u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E\u51F8\u8F6E m=0.80 b=4.5 z_eq=30 (Right Helical/Spiral Sector Damping Gear & Cam)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF25 (Delrin 525GR 25% Glass-Filled Acetal)",mass_g:2.15,fastener_spec:"Coaxial slip-fit on \xD82.06 mm hinge pivot shaft"},{part_id:"L6_RETURN_TORSION_SPRING_R",name:"\u53F3SUS304\u4E0D\u9508\u94A2\u6273\u673A\u590D\u4F4D\u626D\u7C27 (Right SUS304 Return Torsion Spring)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.55,fastener_spec:"\xD80.48 mm wire, 5 coils, k_t=0.052 N\xB7m/rad"},{part_id:"L6_HINGE_PIVOT_SHAFT_R",name:"\u53F3SUS304\u4E0D\u9508\u94A2\xD82.06mm\u94F0\u94FE\u67A2\u8F74 (Right SUS304 \xD82.06 mm Hinge Pivot Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.52,fastener_spec:"\xD82.06 h7 x 19.5 mm precision ground pin"},{part_id:"L6_TRIGGER_POTENTIOMETER_R",name:"\u53F310k\u03A9\u6273\u673A\u65CB\u8F6C\u89D2\u5EA6\u53CD\u9988\u7535\u4F4D\u5668 (Right 10 k\u03A9 Rotary Angle Feedback Potentiometer)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.88,fastener_spec:"D-coupler on sector/hinge shaft"},{part_id:"L6_TRIGGER_FPC_RIBBON_R",name:"\u53F3\u6273\u673A\u6A21\u7EC4FPC\u8F6F\u6392\u7EBF (Right Trigger Cassette FPC Flex Ribbon)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.4,fastener_spec:"10-pin 0.5 mm ZIF connector"},{part_id:"L6_SHOULDER_R1_CAP",name:"R1 \u80A9\u952E\u6309\u952E\u5E3D (R1 Shoulder Bumper Button)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:1.35,fastener_spec:"Twin snap stems over tact dome"},{part_id:"L6_TRIGGER_R2_LEVER",name:"R2 \u4EBA\u4F53\u5DE5\u5B66\u5F27\u5F62\u81EA\u9002\u5E94\u6273\u673A\u62E8\u6746 (R2 Ergonomic Curved Adaptive Trigger Lever)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.85,fastener_spec:"Pivots on \xD82.06 mm SUS304 hinge shaft"},{part_id:"L7_VCA_FLUX_SLEEVE_L",name:"\u5DE6\u97F3\u5708\u62C9\u6DF1\u4F4E\u78B3\u94A2\u78C1\u901A\u5957\u7B52 (Left VCA Drawn Low-Carbon Steel Flux Sleeve)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"SPCC Drawn Low-Carbon Magnetic Flux Steel",mass_g:4.2,fastener_spec:"Crimped end-caps + elastomer dock"},{part_id:"L7_VCA_N52_MAGNET_L",name:"\u5DE6N52\u9495\u94C1\u787C\u6C38\u78C1\u78C1\u73AF (Left VCA N52 NdFeB Permanent Magnet Ring)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"standard_part",qty:1,material:"N52 Sintered NdFeB Permanent Magnet (Br=1.44 T)",mass_g:4.8,fastener_spec:"Epoxy bonded inside SPCC flux sleeve"},{part_id:"L7_VCA_VOICE_COIL_L",name:"\u5DE6\u6F06\u5305\u94DC\u7EBF\u97F3\u5708\u7ED5\u7EC4 200\u531D \xD80.14mm (Left Enameled Copper Voice Coil 200T \xD80.14 mm)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.45,fastener_spec:"High-temp polyurethane bobbin bonded to shuttle"},{part_id:"L7_VCA_LEAF_SPRINGS_L",name:"\u5DE6\u94CD\u94DC\u53CC\u7247\u5E73\u9762\u60AC\u67B6\u7C27\u7247 (Left Dual Beryllium-Copper Flexure Leaf Springs)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:2,material:"C17200-HT Beryllium-Copper Flexure Spring Alloy",mass_g:.45,fastener_spec:"Laser-welded to shuttle & sleeve collars"},{part_id:"L7_VCA_COUNTERWEIGHT_SHUTTLE_L",name:"\u5DE6\u94A8\u94A2\u9AD8\u5BC6\u5EA6\u914D\u91CD\u632F\u5B50 (Left Tungsten-Steel Counterweight Shuttle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"W-Ni-Fe High-Density Tungsten Alloy (95W)",mass_g:4.75,fastener_spec:"Suspended by dual BeCu leaf springs (f0~150 Hz)"},{part_id:"L7_VCA_ELASTOMER_CRADLE_L",name:"\u5DE6\u97F3\u5708\u51CF\u632F\u7845\u80F6\u9694\u79BB\u652F\u67B6 (Left VCA Elastomer Isolation Cradle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.7,fastener_spec:"4x M1.6x4 clamping screws"},{part_id:"L7_VCA_FLUX_SLEEVE_R",name:"\u53F3\u97F3\u5708\u62C9\u6DF1\u4F4E\u78B3\u94A2\u78C1\u901A\u5957\u7B52 (Right VCA Drawn Low-Carbon Steel Flux Sleeve)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"SPCC Drawn Low-Carbon Magnetic Flux Steel",mass_g:4.2,fastener_spec:"Crimped end-caps + elastomer dock"},{part_id:"L7_VCA_N52_MAGNET_R",name:"\u53F3N52\u9495\u94C1\u787C\u6C38\u78C1\u78C1\u73AF (Right VCA N52 NdFeB Permanent Magnet Ring)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"standard_part",qty:1,material:"N52 Sintered NdFeB Permanent Magnet (Br=1.44 T)",mass_g:4.8,fastener_spec:"Epoxy bonded inside SPCC flux sleeve"},{part_id:"L7_VCA_VOICE_COIL_R",name:"\u53F3\u6F06\u5305\u94DC\u7EBF\u97F3\u5708\u7ED5\u7EC4 200\u531D \xD80.14mm (Right Enameled Copper Voice Coil 200T \xD80.14 mm)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.45,fastener_spec:"High-temp polyurethane bobbin bonded to shuttle"},{part_id:"L7_VCA_LEAF_SPRINGS_R",name:"\u53F3\u94CD\u94DC\u53CC\u7247\u5E73\u9762\u60AC\u67B6\u7C27\u7247 (Right Dual Beryllium-Copper Flexure Leaf Springs)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:2,material:"C17200-HT Beryllium-Copper Flexure Spring Alloy",mass_g:.45,fastener_spec:"Laser-welded to shuttle & sleeve collars"},{part_id:"L7_VCA_COUNTERWEIGHT_SHUTTLE_R",name:"\u53F3\u94A8\u94A2\u9AD8\u5BC6\u5EA6\u914D\u91CD\u632F\u5B50 (Right Tungsten-Steel Counterweight Shuttle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"W-Ni-Fe High-Density Tungsten Alloy (95W)",mass_g:4.75,fastener_spec:"Suspended by dual BeCu leaf springs (f0~150 Hz)"},{part_id:"L7_VCA_ELASTOMER_CRADLE_R",name:"\u53F3\u97F3\u5708\u51CF\u632F\u7845\u80F6\u9694\u79BB\u652F\u67B6 (Right VCA Elastomer Isolation Cradle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.7,fastener_spec:"4x M1.6x4 clamping screws"},{part_id:"L8_MAIN_PCB_SUBSTRATE",name:"\u56DB\u5C42FR-4 T\u578B\u4E3B\u63A7\u7535\u8DEF\u677F (4-Layer FR-4 Main Controller PCB)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"custom_part",qty:1,material:"FR-4 TG150 4-Layer Epoxy-Glass Laminate + 1oz Cu",mass_g:11.4,fastener_spec:"2x M1.6x4 + 2x alignment pins"},{part_id:"L8_ARM_MCU_SOC",name:"Arm Cortex-M4 \u4E3B\u63A7MCU\u4E0E\u84DD\u72595.1 SoC (Arm Cortex-M4 MCU & Bluetooth 5.1 SoC)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:1.35,fastener_spec:"BGA-144 reflow"},{part_id:"L8_IMU_6AXIS_IC",name:"\u516D\u8F74MEMS\u60EF\u6027\u6D4B\u91CF\u5355\u5143 (6-Axis IMU BMI260-class)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.15,fastener_spec:"LGA-14 reflow"},{part_id:"L8_TRIGGER_HBRIDGE_DRIVERS",name:"\u53CC\u901A\u9053\u6273\u673A\u7535\u673AH\u6865\u9A71\u52A8\u82AF\u7247 (Dual H-Bridge Trigger Motor Drivers)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.25,fastener_spec:"WSON-8 thermal pad reflow"},{part_id:"L8_VCA_CLASSD_AMPS",name:"\u53CC\u8DEFClass-D\u97F3\u9891\u89E6\u89C9\u529F\u653E\u82AF\u7247 (Dual Class-D VCA Audio-Haptic Amps)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.35,fastener_spec:"QFN-20 thermal pad reflow"},{part_id:"L8_USBC_RECEPTACLE",name:"USB Type-C 24-pin \u5145\u7535\u6570\u636E\u6BCD\u5EA7 (USB-C Receptacle)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:1.15,fastener_spec:"4x through-hole shield pegs + 24 SMT pins"},{part_id:"L8_AUDIO_JACK_35MM",name:"3.5mm TRRS \u8033\u673A\u97F3\u9891\u63D2\u5EA7 (3.5 mm TRRS Headset Jack)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:1,material:"C3604 Free-Machining Brass",mass_g:1.25,fastener_spec:"Spring-contact compression to PCB"},{part_id:"L8_RGB_STATUS_LEDS",name:"RGB\u5149\u6761\u4E0E\u677F\u8F7D\u72B6\u6001\u6307\u793ALED\u9635\u5217 (RGB Light Bar, Player & PCB Status LEDs)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:8,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.05,fastener_spec:"SMD 0603 / 1615 RGB LEDs"},{part_id:"L8_PASSIVES_CONNECTORS",name:"ZIF\u6392\u7EBF\u5EA7\u3001\u7535\u6E90\u7535\u611F\u4E0E\u8D34\u7247\u963B\u5BB9\u7F51\u7EDC (ZIF/JST Connectors & SMD Passives)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.9,fastener_spec:"SMT reflow network"},{part_id:"L9_LIION_BATTERY_PACK",name:"3.65V 1560mAh (5.7Wh) \u9502\u79BB\u5B50\u8F6F\u5305\u7535\u6C60 (1560 mAh Li-ion Battery Pack LIP1708)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:1,material:"LiCoO2/Graphite 3.65V 1560mAh Al-Laminate Pouch Cell",mass_g:24.8,fastener_spec:"Seated in ABS battery tray + JST-PH 3-pin"},{part_id:"L9_BATTERY_TRAY",name:"\u963B\u71C3ABS\u7535\u6C60\u6258\u67B6 (ABS-V0 Battery Carrier Tray)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:3.2,fastener_spec:"1x M2x6 screw to midframe"},{part_id:"L9_JST_PH_HARNESS",name:"JST-PH 3-pin \u7535\u6C60\u7EBF\u675F\u4E0ENTC\u6D4B\u6E29\u7EBF (JST-PH 3-Pin Battery Harness)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:.95,fastener_spec:"JST-PH 2.0 mm pitch 3-pin plug"},{part_id:"L9_ACOUSTIC_SPEAKER",name:"\u5185\u7F6E\u58F0\u5B66\u5FAE\u97F3\u7BB1\u6A21\u7EC4 (Built-in Oval Acoustic Speaker Module)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:2.25,fastener_spec:"Spring contact pins to Main PCB"},{part_id:"L9_MEMS_MICROPHONES",name:"\u524D\u540E\u53CC\u9635\u5217\u964D\u566AMEMS\u9EA6\u514B\u98CE (Dual Front & Rear MEMS Microphones)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.35,fastener_spec:"Silicone acoustic boot + FPC"},{part_id:"L9_SCREW_M2X6_SELFTAP",name:"M2x6 \u4E0D\u9508\u94A2\u76D8\u5934\u81EA\u653B\u87BA\u9489 (M2x6 Self-Tapping Shell & Frame Screws)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:8,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.16,fastener_spec:"ISO 7049 M2x6 Phillips PH1, torque 0.18 N\xB7m"},{part_id:"L9_SCREW_M16X4_MACHINE",name:"M1.6x4 \u4E0D\u9508\u94A2\u5341\u5B57\u673A\u7259\u87BA\u9489 (M1.6x4 Machine PCB & Cradle Screws)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:6,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.085,fastener_spec:"ISO 7045 M1.6x4 Phillips PH0, torque 0.10 N\xB7m"}]};var rh=[{step:1,code:"L1a",layerKey:"front_shell",flyDir:48,title:"\u73CD\u73E0\u767D\u524D\u58F3\u4E0E M2 \u94DC\u87BA\u6BCD\u9884\u57CB",mass_g:36.2,torque:"4\xD7 M2 \u70ED\u7194\u94DC\u87BA\u6BCD \xB7 \u57FA\u51C6\u5B9A\u4F4D\u5939\u5177",tools:"\u9632\u9759\u7535\u5DE5\u88C5\u5E95\u5EA7\u3001\u5B9A\u4F4D\u9500",qa:"\u786E\u8BA4\u524D\u58F3 PC-ABS \u5361\u6263\u65E0\u53D8\u5F62\uFF0C\u6447\u6746\u5B54 \xD829.6 mm \u4E0E\u6309\u952E\u9632\u5446\u69FD\u6D01\u51C0\u3002"},{step:2,code:"L3",layerKey:"touchpad",flyDir:40,title:"\u7535\u5BB9\u89E6\u63A7\u677F\u3001\u53CC\u4FA7 RGB \u5BFC\u5149\u6761\u4E0E\u9759\u97F3\u952E",mass_g:15.4,torque:"\u9876\u94F0\u94FE\u5361\u6263\u6309\u538B\u5165\u4F4D (\u6309\u538B\u529B 1.8 \xB1 0.3 N)",tools:"\u9632\u9759\u7535\u954A\u5B50\u3001\u5F02\u4E19\u9187\u62ED\u5E03",qa:"\u68C0\u9A8C\u89E6\u63A7\u677F\u5DE6/\u4E2D/\u53F3\u5FAE\u52A8\u56DE\u5F39\u5747\u5300\uFF0C\u53CC\u4FA7 RGB \u5BFC\u5149\u6761\u8D34\u5408 LED1/LED2 \u5149\u7A97\u3002"},{step:3,code:"L4",layerKey:"buttons",flyDir:36,title:"\u5341\u5B57\u952E\u3001\u25B3\u25CB\xD7\u25A1 \u6C34\u6676\u9762\u952E\u4E0E\u5BFC\u7535\u7845\u80F6\u57AB",mass_g:11.2,torque:"\u9632\u5446\u952E\u69FD\u5782\u76F4\u843D\u4F4D + \u5B9A\u4F4D\u67F1\u538B\u7D27",tools:"\u7845\u80F6\u954A\u5B50\u3001\u5149\u5B66\u68C0\u5177",qa:"\u786E\u8BA4\u6240\u6709\u6309\u952E\u56DE\u5F39\u6E05\u8106\u65E0\u5361\u6EDE\uFF0C\u78B3\u7C92\u5BFC\u7535\u7845\u80F6\u819C\u5B8C\u6574\u843D\u5165\u5B9A\u4F4D\u67F1\u3002"},{step:4,code:"L2",layerKey:"frame",flyDir:-38,title:"PA66-GF30 \u78B3\u7EA4\u4E2D\u6846\u9AA8\u67B6\u4E0E\u900F\u660E\u7A97",mass_g:28.6,torque:"4\xD7 M2\xD76.0 \u4E2D\u6846\u951A\u5B9A\u87BA\u9489 \u2192 0.18 N\xB7m",tools:"PH0 \u626D\u77E9\u8D77\u5B50 (0.18 N\xB7m)",qa:"\u590D\u6838\u4E2D\u6846\u6273\u673A\u627F\u529B\u52A0\u5F3A\u7B4B\u65E0\u88C2\u7EB9\uFF0818 N \u5835\u8F6C\u6320\u5EA6 < 0.15 mm\uFF09\uFF0C\u89E6\u63A7\u6392\u7EBF\u7A7F\u69FD R \u2265 1.5 mm\u3002"},{step:5,code:"L5",layerKey:"sticks",flyDir:34,title:"\u5DE6\u53F3 ALPS \u53CC\u8F74\u6447\u6746\u6A21\u7EC4\u4E0E\u6A59\u8272\u88C5\u9970\u73AF",mass_g:16.8,torque:"D \u578B\u8F74\u952E\u538B\u88C5 (360\xB0 \u5168\u5411\u65E0\u522E\u64E6)",tools:"\u9632\u9759\u7535\u954A\u5B50\u3001ADC \u4E2D\u4F4D\u6807\u5B9A\u4EEA",qa:"\u68C0\u67E5 360\xB0 \u6781\u9650\u6446\u52A8\u4E0E\u524D\u58F3\u5B54\u9699 \u2265 2.48 mm\uFF0C\u96F6\u4F4D\u6B7B\u533A < \xB12.5% ADC\u3002"},{step:6,code:"L6/L7",layerKey:"triggers",flyDir:38,title:"L2/R2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+POM\u6247\u5F62\u5757)",mass_g:49.4,torque:"6\xD7 M1.6\xD74.0 \u9F7F\u8F6E\u7BB1\u87BA\u9489 \u2192 0.12 N\xB7m (\u6BCF\u4FA7 3 \u9897)",tools:"PH00 \u626D\u77E9\u8D77\u5B50 (0.12 N\xB7m)\u3001\u5E72\u819C\u6DA6\u6ED1\u8102",qa:"\u6838\u5BF9 96:1 \u4F20\u52A8\u65E0\u5361\u963B\u3001POM-GF25 \u6247\u5F62\u9F7F\u8F6E\u4E0E\u4E8C\u9636\u9EC4\u94DC\u9F7F\u54AC\u5408\u95F4\u9699 \u2265 0.188 mm\uFF0C\u626D\u7C27\u9884\u8F7D 1.5 N\u3002"},{step:7,code:"L7b",layerKey:"haptics",flyDir:-34,title:"\u5DE6\u53F3\u63E1\u628A\u5BBD\u9891\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50\u2013300 Hz)",mass_g:36.4,torque:"TPE \u5F39\u6027\u9632\u632F\u5361\u722A\u538B\u5165 + \u5E94\u529B\u6D88\u9664\u8D70\u7EBF\u69FD",tools:"\u9632\u9759\u7535\u5851\u6599\u64AC\u68D2\u3001\u6052\u6E29\u710A\u53F0",qa:"\u786E\u8BA4\u53CC\u94CD\u94DC\u677F\u7C27\u632F\u5B50\u81EA\u7531\u884C\u7A0B \xB12 mm \u65E0\u78B0\u58C1\uFF0C8 \u03A9 \u7EBF\u5708\u963B\u503C\u6B63\u5E38\u3001\u710A\u70B9\u65E0\u865A\u710A\u3002"},{step:8,code:"L8",layerKey:"pcb",flyDir:-42,title:"4 \u5C42\u4E3B\u63A7 PCBA (MCU/DRV8837C/BMI270) \u4E0E ZIF \u6392\u7EBF",mass_g:19.8,torque:"M1.6\xD74.0 \u673A\u4E1D\u87BA\u9489 \u2192 0.12 N\xB7m (\u7531\u5185\u5411\u5916\u9501\u7D27)",tools:"PH00 \u626D\u77E9\u8D77\u5B50 (0.12 N\xB7m)\u3001\u9632\u9759\u7535\u653E\u5927\u955C",qa:"\u9501\u7D27 J3 \u89E6\u63A7\u677F\u3001J4/J5 \u6273\u673A FPC \u53CA\u53CC MEMS \u9EA6 ZIF \u538B\u6263\u8FC7\u767D\u7EBF\uFF0C\u590D\u6D4B 3.3V/5V \u65E0\u77ED\u8DEF\u3002"},{step:9,code:"L9+L1b",layerKey:"battery_and_rear",flyDir:-54,title:"1560 mAh \u9502\u7535\u6C60\u538B\u63A5\u4E0E\u540E\u5E95\u58F3\u5BF9\u89D2\u9501\u7D27",mass_g:66.21,torque:"\u7535\u6C60\u6258\u67B6 M1.6\xD74 \u2192 0.12 N\xB7m\uFF1B\u540E\u58F3 4\xD7 M2\xD76 \u2192 0.18 N\xB7m (\u5BF9\u89D2\u661F\u5F62)",tools:"PH0/PH00 \u626D\u77E9\u8D77\u5B50\u3001\u6570\u5B57\u4E07\u7528\u8868",qa:"\u5B89\u5168\u8054\u9501\uFF1A\u6700\u540E\u4E00\u6B65\u518D\u63D2\u63A5 JST-PH 3-Pin \u7535\u6C60\uFF01\u590D\u6D4B\u5F00\u8DEF\u7535\u538B 3.65 V\u300110k NTC \u53CA 8 \u5904\u5361\u6263 0.25 mm \u5747\u5300\u5408\u7F1D\u3002"}],Hd=[{id:"print",title:"3D \u6253\u5370 STL / 3MF \u4E0E\u5207\u7247\u5305",file:"dualsense_3d_print_stl_3mf.zip",href:"./downloads/dualsense_3d_print_stl_3mf.zip",tag:"FDM / SLA",meta:"1:1 \u524D\u540E\u58F3/\u63E1\u628A + 2:1 \u6273\u673A\u9F7F\u8F6E\u7BB1\u6F14\u793A\u5957\u4EF6"},{id:"cad",title:"OpenCASCADE STEP \u5B9E\u4F53\u4E0E\u5DE5\u7A0B\u56FE",file:"dualsense_cad_step_drawings.zip",href:"./downloads/dualsense_cad_step_drawings.zip",tag:"STEP / PDF / DXF",meta:"\u6574\u673A\u88C5\u914D STEP + \u58F3\u4F53/\u9F7F\u8F6E\u7BB1\u4E8C\u89C6\u56FE\u56FE\u7EB8"},{id:"pcb",title:"4 \u5C42\u4E3B\u63A7 PCB & \u6273\u673A FPC Gerber",file:"dualsense_pcb_gerber_fpc.zip",href:"./downloads/dualsense_pcb_gerber_fpc.zip",tag:"RS-274X / DRL",meta:"16 \u4EFD Gerber + Excellon \u94BB\u5B54 + CPL + EBOM"},{id:"cnc",title:"3 \u8F74 CNC CAM \u5200\u8DEF G-code \u5305",file:"dualsense_cnc_cam_gcode.zip",href:"./downloads/dualsense_cnc_cam_gcode.zip",tag:"RS-274D \xB7 LinuxCNC/UGS",meta:"\u9EC4\u94DC\u8F74\u627F\u677F + 6061 \u652F\u67B6\u7CBE\u52A0\u5DE5\u5200\u8DEF\u4E0E\u5DE5\u827A\u5361"},{id:"urdf",title:"\u901A\u7528\u9AA8\u67B6 URDF / 84 \u4EF6 BOM / \u88C5\u914D SOP",file:"dualsense_urdf_bom_package.zip",href:"./downloads/dualsense_urdf_bom_package.zip",tag:"URDF / XLSX / HTML",meta:"84 \u79CD\u96F6\u4EF6 / 119 \u5B9E\u4F8B / 280.01 g \u5168\u5C42\u7EA7\u6E05\u5355"}];function tx(s,e=88){let t=s/Math.max(1,e-1),n=.86+.14*Math.sin(t*Math.PI),i=[[-72*n,32*n],[-42*n,48*n],[42*n,48*n],[72*n,32*n],[78*n,-22*n],[60*n,-52*n],[34*n,-48*n],[18*n,-16*n],[-18*n,-16*n],[-34*n,-48*n],[-60*n,-52*n],[-78*n,-22*n],[-72*n,32*n]],r=i.map(([h,u])=>[h*.92,u*.92]),o=[],a=12;for(let h=-54;h<=54;h+=a){let u=Math.abs(h)<22?36:26,d=Math.abs(h)<22?-10:-34;s%2===0?o.push([[h*n,d*n],[h*n,u*n]]):o.push([[h*n,u*n],[h*n,d*n]])}let l=[],c=(h,u)=>{for(let d=0;d<h.length-1;d++)l.push({x1:h[d][0],y1:h[d][1],x2:h[d+1][0],y2:h[d+1][1],type:u})};c(i,"extrude"),c(r,"extrude");for(let h of[-25,25]){let u=[];for(let d=0;d<=16;d++){let f=d/16*Math.PI*2;u.push([h+12.5*Math.cos(f),-1+12.5*Math.sin(f)])}c(u,"extrude")}for(let h of o)l.push({x1:h[0][0],y1:h[0][1],x2:h[1][0],y2:h[1][1],type:"infill"});return{z_mm:Number((.2+s*.2).toFixed(2)),segments:l}}function nx(s,e=480){let t=s/Math.max(1,e-1),n=[],i=(a,l,c,h=0,u="extrude")=>{let d=h>0?h*4:28,f=null,_=null;for(let g=0;g<=d;g++){let m=g/d*Math.PI*2,p=h>0?c+(g%4<2?1.8:-1.4):c,v=a+p*Math.cos(m),M=l+p*Math.sin(m);f!==null&&n.push({x1:f,y1:_,x2:v,y2:M,type:u}),f=v,_=M}};i(-42,26,20,12,"extrude"),i(6,26,16,10,"extrude"),i(48,22,24,14,"extrude");for(let a=-3;a<=3;a++)n.push({x1:-55+a*5,y1:-28,x2:-49+a*5,y2:-14,type:"extrude"});let r=[[-12,-44],[62,-44],[62,-14],[-12,-14],[-12,-44]];for(let a=0;a<r.length-1;a++)n.push({x1:r[a][0],y1:r[a][1],x2:r[a+1][0],y2:r[a+1][1],type:"extrude"});n.push({x1:-22,y1:26,x2:-10,y2:26,type:"travel"}),n.push({x1:22,y1:26,x2:24,y2:22,type:"travel"});let o=s%6*2;for(let a=-8;a<=56;a+=10)n.push({x1:a,y1:-41,x2:a+(t>.5?6:-4)+o*.2,y2:-17,type:"infill"});return{z_mm:Number((.15+s*.12).toFixed(2)),segments:n}}function ix(){let s=[];s.push({x1:-36,y1:-24,x2:-28,y2:-14,z:10,type:"rapid"});for(let n of[2,.8,0]){let i=27+n,r=14+n,o=[[-i,-r],[i,-r],[i,r],[-i,r],[-i,-r]];for(let a=0;a<o.length-1;a++)s.push({x1:o[a][0],y1:o[a][1],x2:o[a+1][0],y2:o[a+1][1],z:-1.6-(2-n)*.8,type:"cut"})}let e=[[-14,0,4.4],[0,0,3.6],[13.5,2.5,4.8]];for(let[n,i,r]of e){s.push({x1:0,y1:0,x2:n+r,y2:i,z:5,type:"rapid"});for(let o=0;o<20;o++){let a=o/20*Math.PI*2,l=(o+1)/20*Math.PI*2;s.push({x1:n+r*Math.cos(a),y1:i+r*Math.sin(a),x2:n+r*Math.cos(l),y2:i+r*Math.sin(l),z:-3.2,type:"cut"})}}let t=[[-22,-9],[22,-9],[22,9],[-22,9]];for(let[n,i]of t){s.push({x1:0,y1:0,x2:n,y2:i,z:6,type:"rapid"});for(let r=0;r<12;r++){let o=r/12*Math.PI*2,a=(r+1)/12*Math.PI*2;s.push({x1:n+1.1*Math.cos(o),y1:i+1.1*Math.sin(o),x2:n+1.1*Math.cos(a),y2:i+1.1*Math.sin(a),z:-3.4,type:"cut"})}}return s}function sx(){let s=[];s.push({x1:-44,y1:-28,x2:-34,y2:-18,z:12,type:"rapid"});for(let t=-13;t<=13;t+=3.25){let n=Math.round((t+13)/3.25)%2===0;s.push({x1:n?-28:28,y1:t,x2:n?28:-28,y2:t,z:-2.8,type:"cut"})}let e=[[-34,-18],[34,-18],[34,18],[16,18],[12,10],[-12,10],[-16,18],[-34,18],[-34,-18]];for(let t=0;t<e.length-1;t++)s.push({x1:e[t][0],y1:e[t][1],x2:e[t+1][0],y2:e[t+1][1],z:-6,type:"cut"});for(let[t,n]of[[-26,-11],[26,-11],[26,11],[-26,11]]){s.push({x1:0,y1:0,x2:t+1.4,y2:n,z:8,type:"rapid"});for(let i=0;i<14;i++){let r=i/14*Math.PI*2,o=(i+1)/14*Math.PI*2;s.push({x1:t+1.4*Math.cos(r),y1:n+1.4*Math.sin(r),x2:t+1.4*Math.cos(o),y2:n+1.4*Math.sin(o),z:-6.2,type:"cut"})}}return s}var rx={loadedFromJson:!1,tracks:{print_front_shell:{id:"print_front_shell",label:"1:1 \u524D\u58F3\u6253\u5370\u5207\u7247 (88\u5C42)",kind:"fdm",totalLayers:88,machine:"PrusaSlicer \xB7 0.20 mm \u5C42\u9AD8 \xB7 PLA/PETG \xB7 215\xB0C",compat:"PrusaSlicer / OrcaSlicer / Bambu Studio",bounds:{minX:-84,maxX:84,minY:-58,maxY:54},layers:null,getLayer:s=>tx(s,88)},print_gearbox_2to1:{id:"print_gearbox_2to1",label:"2:1 \u9F7F\u8F6E\u7BB1\u6253\u5370\u5207\u7247 (480\u5C42)",kind:"fdm",totalLayers:480,machine:"PrusaSlicer \xB7 0.12 mm \u7CBE\u5BC6\u5C42\u9AD8 \xB7 2:1 \u6559\u5B66\u5957\u4EF6",compat:"PrusaSlicer / OrcaSlicer / Klipper",bounds:{minX:-76,maxX:78,minY:-52,maxY:54},layers:null,getLayer:s=>nx(s,480)},cnc_brass_plate:{id:"cnc_brass_plate",label:"\u9EC4\u94DC\u8F74\u627F\u677F 3\u8F74CNC",kind:"cnc",totalLayers:1,machine:"C36000 \u6613\u5207\u9EC4\u94DC \xB7 \xD82.0 mm 3\u5203\u786C\u8D28\u5408\u91D1\u7ACB\u94E3\u5200 \xB7 S12000 F420",compat:"RS-274D \xB7 LinuxCNC / GRBL / UGS \u517C\u5BB9",bounds:{minX:-36,maxX:36,minY:-22,maxY:22},segments:ix()},cnc_al6061_bracket:{id:"cnc_al6061_bracket",label:"6061\u652F\u67B6 3\u8F74CNC",kind:"cnc",totalLayers:1,machine:"6061-T6 \u94DD\u5408\u91D1 \xB7 \xD83.0 mm 2\u5203\u94DD\u7528\u7ACB\u94E3\u5200 \xB7 S14000 F650",compat:"RS-274D \xB7 LinuxCNC / GRBL / UGS \u517C\u5BB9",bounds:{minX:-44,maxX:44,minY:-26,maxY:26},segments:sx()}}},xi={loadedFromJson:!1,tracks:{...rx.tracks},bom:Vd};function er(){return xi}function Gd(s){let e=1/0,t=-1/0,n=1/0,i=-1/0;for(let a of s)a.x1<e&&(e=a.x1),a.x2<e&&(e=a.x2),a.x1>t&&(t=a.x1),a.x2>t&&(t=a.x2),a.y1<n&&(n=a.y1),a.y2<n&&(n=a.y2),a.y1>i&&(i=a.y1),a.y2>i&&(i=a.y2);if(!Number.isFinite(e))return{minX:-50,maxX:50,minY:-50,maxY:50};let r=Math.max(4,(t-e)*.08),o=Math.max(4,(i-n)*.08);return{minX:e-r,maxX:t+r,minY:n-o,maxY:i+o}}function Wd(s){if(!s||typeof s!="object")return xi;if(xi.loadedFromJson=!0,Array.isArray(s.print_plates)){let t={0:"extrude",1:"extrude",2:"infill",3:"support",4:"skirt"};for(let n of s.print_plates){let i=String(n.id||"").toLowerCase(),r=i.includes("front")?"print_front_shell":i.includes("2to1")||i.includes("gear")?"print_gearbox_2to1":null;if(!r||!Array.isArray(n.layers)||n.layers.length===0)continue;let o=n.layers.map((u,d)=>{let f=[];for(let _ of u.paths||[]){let g=_.pts;if(!Array.isArray(g)||g.length<4)continue;let m=t[_.t]||"extrude";for(let p=0;p<g.length-2;p+=2)f.push({x1:g[p],y1:g[p+1],x2:g[p+2],y2:g[p+3],z:u.z_mm||0,type:m})}return{layerIndex:Number(u.layer_index??d),z_mm:Number(u.z_mm??.2),segments:f}}),a=n.bounds_mm,l=a&&Array.isArray(a.x)&&Array.isArray(a.y)?{minX:a.x[0]-4,maxX:a.x[1]+4,minY:a.y[0]-4,maxY:a.y[1]+4}:Gd(o[0].segments),c=xi.tracks[r],h=Number(n.total_layers)||c.totalLayers;xi.tracks[r]={...c,totalLayers:h,machine:`${n.slicer||"PrusaSlicer"} \xB7 ${n.layer_height_mm}mm \xB7 ${n.filament_g}g \xB7 ${n.estimated_print_time}`,bounds:l,layers:o,sampledCount:o.length,getLayer(u){let d=o[0],f=1/0;for(let _ of o){let g=Math.abs(_.layerIndex-u);g<f&&(f=g,d=_)}return d&&d.segments.length>0?d:c.getLayer(u)}}}}let e=s.cnc_toolpaths?.programs||[];if(Array.isArray(e))for(let t of e){let n=String(t.id||"").toLowerCase(),i=n.includes("brass")||n.includes("bearing")?"cnc_brass_plate":n.includes("6061")||n.includes("carrier")?"cnc_al6061_bracket":null;if(!i||!Array.isArray(t.segments)||t.segments.length===0)continue;let r=[];for(let h of t.segments)!Array.isArray(h)||h.length<8||r.push({x1:Number(h[0]),y1:Number(h[1]),x2:Number(h[3]),y2:Number(h[4]),z:Number(h[5]),op:Number(h[6]),type:Number(h[7])===0?"rapid":"cut"});let o=t.bounds_measured_mm,a=o&&Array.isArray(o.x)&&Array.isArray(o.y)?{minX:o.x[0]-1.5,maxX:o.x[1]+1.5,minY:o.y[0]-1.5,maxY:o.y[1]+1.5}:Gd(r),l=t.operations?.[0],c=xi.tracks[i];xi.tracks[i]={...c,machine:l?`${t.material.split(" ")[0]} \xB7 ${l.tool} \xD8${l.diameter_mm}mm \xB7 S${l.rpm} F${l.feed_mm_min} \xB7 ${r.length}\u6BB5`:c.machine,bounds:a,segments:r}}return xi}function Xd(s="",e=0){let t=String(s||"").trim().toLowerCase(),n=Number(e)||0;return xi.bom.parts.filter(i=>n>0&&i.layer_index!==n?!1:t?i.part_id.toLowerCase().includes(t)||i.name.toLowerCase().includes(t)||i.material.toLowerCase().includes(t)||i.layer.toLowerCase().includes(t):!0)}function qd(s,e=1){let t=Math.max(1,Math.min(9,Math.round(s))),n=Math.max(0,Math.min(1,e)),r=1-(1-Math.pow(1-n,3));return{front_shell:{visible:t>=1,fly_z:t===1?48*r:0},touchpad:{visible:t>=2,fly_z:t===2?40*r:0},buttons:{visible:t>=3,fly_z:t===3?36*r:0},frame:{visible:t>=4,fly_z:t===4&&-38*r||0},sticks:{visible:t>=5,fly_z:t===5?34*r:0},triggers:{visible:t>=6,fly_z:t===6?38*r:0},haptics:{visible:t>=7,fly_z:t===7&&-34*r||0},pcb:{visible:t>=8,fly_z:t===8&&-42*r||0},battery:{visible:t>=9,fly_z:t===9&&-34*r||0},rear_shell:{visible:t>=9,fly_z:t===9&&-54*r||0}}}var F=s=>document.getElementById(s),vl={A:{left:"A \xB7 \u6D3B\u6A21\u578B\u63A7\u5236",right:"A \xB7 \u5B9E\u65F6\u673A\u7535\u9065\u6D4B"},B:{left:"B \xB7 \u9AA8\u67B6\u4E0E\u81EA\u7136\u8BED\u8A00",right:"B \xB7 \u5173\u8282\u6001\u4E0E JSON"},C:{left:"C \xB7 \u591A\u7269\u7406\u573A\u5DE5\u51B5\u53F0",right:"C \xB7 \u771F\u5B9E\u4EFF\u771F\u9065\u6D4B"},D:{left:"D \xB7 \u88C5\u914D\u4E0E\u5200\u8DEF\u63A7\u5236",right:"D \xB7 \u5207\u7247/BOM/\u4E0B\u8F7D"}};function ox(){return{schema:"cantus.live_state/v1.1",asset_id:"dualsense-2120518714",revision:1,updated_by:"init",active_module:"A",interaction_mode:"drag_part",power:!0,muted:!1,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,l2_vel:0,r2_vel:0,l2_hold:!1,r2_hold:!1,l2_force_n:1.5,r2_force_n:1.5,sticks:{lx:0,ly:0,rx:0,ry:0},sticks_hold:!1,shoulder_press:{l1:0,r1:0},button_press:[0,0,0,0,0,0,0,0],touchpad_click:0,mute_press:0,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},exploded_ratio:0,xray:!1,clip_plane:{axis:"off",pos_mm:12},show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,sim_target_force_n:12,sim_design_version:"v2",sim_vca_current_a:1.5,sim_vca_freq_hz:150,sim_playing:!0,sim_play_t:33.4,assembly_active:!1,assembly_step:9,assembly_sub:1,assembly_playing:!1,assembly_fly:null,toolpath_track:"print_front_shell",toolpath_layer:22,toolpath_progress:1,toolpath_playing:!1,selected_part_id:null,hovered_part_id:null,visible_layers:{shell:!0,frame:!0,touchpad:!0,buttons:!0,sticks:!0,triggers:!0,haptics:!0,pcb:!0,battery:!0},chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0},vca_load:0,selftest_active:!1,clean_capture:!1,time:0,telemetry:{},operating_point:{},last_control_signal:null}}function ax(){let s=F("gl"),e=F("shadow"),t=Id(),n=Dd(s,e,t.root),i=ox(),r=sh.hero_front,o={pitch:r.pitch,yaw:r.yaw,roll:r.roll,zoom:r.zoom,panX:0,panY:0,target:[...r.target]},a=null,l=null,c=0;function h(x="manual"){i.revision+=1,i.updated_by=x}function u(x,w=!1){let L=sh[x];return L?w?(o.pitch=he(L.pitch,no,io),o.yaw=L.yaw,o.roll=L.roll||0,o.zoom=he(L.zoom,so,ro),o.panX=0,o.panY=0,o.target=[...L.target],a=null,!0):(a={start:performance.now(),duration:650,from:{pitch:o.pitch,yaw:o.yaw,roll:o.roll,zoom:o.zoom,panX:o.panX,panY:o.panY,target:[...o.target]},to:{pitch:he(L.pitch,no,io),yaw:L.yaw,roll:L.roll||0,zoom:he(L.zoom,so,ro),panX:0,panY:0,target:[...L.target]}},!0):!1}function d(x){if(!x||!x.length){l=null,i.selftest_active=!1;return}l={steps:x.map(w=>({...w})),index:0,stepStart:performance.now()},i.selftest_active=x.some(w=>w.type==="pushback_pulse")}function f(x){if(!l)return;let w=l.steps[l.index];if(!w){l=null,i.selftest_active=!1;return}let L=x-l.stepStart,W=Math.max(100,w.duration_ms||600),j=he(L/W,0,1);if(w.type==="trigger_ramp"){let B=j;w.easing==="easeInOut"?B=Xn(0,1,j):w.easing==="easeOut"?B=1-Math.pow(1-j,2.2):w.easing==="breakSnap"&&(B=j<.28?j*.6:.168+Math.pow((j-.28)/.72,.55)*.832,j>.26&&j<.36&&(c=Math.max(c,.78)));let Q=w.from_deg+(w.to_deg-w.from_deg)*B;for(let ye of w.sides||["l2","r2"])ye==="l2"&&(i.l2_deg=Q,i.l2_hold=!0),ye==="r2"&&(i.r2_deg=Q,i.r2_hold=!0)}else if(w.type==="pushback_pulse"){let B=Xn(0,1,j),Q=Math.sin(j*Math.PI*10)*1.45*(1-B),ye=he(w.hold_deg*(1-B)+(w.recoil_deg||0)*B+Q,0,28);c=Math.max(c,.9*(1-B*.4));for(let I of w.sides||["l2","r2"])I==="l2"&&(i.l2_deg=ye,i.l2_hold=j<.95),I==="r2"&&(i.r2_deg=ye,i.r2_hold=j<.95)}if(j>=1){if(w.hold_end)for(let B of w.sides||[])B==="l2"&&(i.l2_hold=!0),B==="r2"&&(i.r2_hold=!0);l.index+=1,l.stepStart=x,l.index>=l.steps.length&&(l=null,i.selftest_active=!1)}}function _(){let x=ad({targetForceN:i.sim_target_force_n,designVersion:i.sim_design_version,vcaCurrentA:i.sim_vca_current_a,vcaFreqHz:i.sim_vca_freq_hz});i.operating_point=x;let w=$c(i.l2_deg,i.l2_vel,i.trigger_mode.l2,i.power,i.time,{designVersion:i.sim_design_version}),L=$c(i.r2_deg,i.r2_vel,i.trigger_mode.r2,i.power,i.time,{designVersion:i.sim_design_version});i.l2_force_n=w.forceN,i.r2_force_n=L.forceN;let W=(i.trigger_mode.l2==="pushback"&&i.l2_deg>1?.55:0)+(i.trigger_mode.r2==="pushback"&&i.r2_deg>1?.55:0),j=i.show_em_overlay?.72:0,B=i.power?he(Math.max(c,W,j),0,1):0;i.vca_load=B,i.telemetry={l2:w,r2:L,vca_load_pct:Math.round(B*100),vca_peak_hz:i.sim_vca_freq_hz,fea_peak_mpa:x.rootStressMpa,fea_static_sf:x.staticSF,fea_fatigue_sf:x.fatigueSF,fea_overload:x.isOverload,vca_thermal_alarm:x.vcaThermalAlarm,lorentz_thrust_n:x.lorentzThrustN}}function g(){return _(),{schema:i.schema,asset_id:i.asset_id,revision:i.revision,updated_by:i.updated_by,active_module:i.active_module,interaction_mode:i.interaction_mode,power:i.power,muted:i.muted,lightbar_color:i.lightbar_color,trigger_mode:{...i.trigger_mode},l2_deg:Number(i.l2_deg.toFixed(2)),r2_deg:Number(i.r2_deg.toFixed(2)),l2_force_n:i.l2_force_n,r2_force_n:i.r2_force_n,sticks:{...i.sticks},shell_offsets:{...i.shell_offsets},exploded_ratio:Number(i.exploded_ratio.toFixed(3)),xray:i.xray,clip_plane:{...i.clip_plane},show_avatar_skeleton:i.show_avatar_skeleton,show_collision_proxies:i.show_collision_proxies,show_fea_overlay:i.show_fea_overlay,show_em_overlay:i.show_em_overlay,sim_params:{target_force_n:i.sim_target_force_n,design_version:i.sim_design_version,vca_current_a:i.sim_vca_current_a,vca_freq_hz:i.sim_vca_freq_hz,playing:i.sim_playing},assembly:{active:i.assembly_active,step:i.assembly_step,playing:i.assembly_playing},toolpath:{track:i.toolpath_track,layer:i.toolpath_layer,progress:Number(i.toolpath_progress.toFixed(2)),playing:i.toolpath_playing},selected_part_id:i.selected_part_id,visible_layers:{...i.visible_layers},chassis_pose:{...i.chassis_pose},camera:{pitch_deg:Number((o.pitch*180/Math.PI).toFixed(1)),yaw_deg:Number((o.yaw*180/Math.PI).toFixed(1)),zoom:Number(o.zoom.toFixed(2)),target:o.target.map(x=>Number(x.toFixed(1)))},operating_point:i.operating_point,telemetry:i.telemetry,last_control_signal:i.last_control_signal}}let m=!1,p="left";function v(){let x=F("leftRailBody"),w=F("rightRailBody");!F("mobileDrawerContent")||!x||!w||document.querySelectorAll("#mobileDrawerContent > .mod-pane").forEach(W=>{W.dataset.origin==="right"?w.appendChild(W):x.appendChild(W)})}function M(){let x=F("mobileDrawer"),w=F("mobileDrawerContent");if(!x||!w)return;if(!(window.innerWidth<=860)){x.classList.remove("open"),x.setAttribute("aria-hidden","true"),v();return}if(x.classList.toggle("open",m),x.setAttribute("aria-hidden",String(!m)),v(),m){let W=p==="right"?"right":"left",j=document.querySelector(`.mod-pane[data-origin="${W}"][data-pane-mod="${i.active_module}"]`);j&&w.appendChild(j),F("mobileDrawerTitle").textContent=W==="left"?vl[i.active_module].left:vl[i.active_module].right,F("mTabCtrl")?.classList.toggle("active",W==="left"),F("mTabData")?.classList.toggle("active",W==="right")}}document.querySelectorAll("#leftRailBody > .mod-pane").forEach(x=>x.dataset.origin="left"),document.querySelectorAll("#rightRailBody > .mod-pane").forEach(x=>x.dataset.origin="right");function y(x){let w=["A","B","C","D"].includes(String(x).toUpperCase())?String(x).toUpperCase():"A",L=i.active_module;i.active_module=w,L==="D"&&w!=="D"&&(i.assembly_playing=!1,i.assembly_active=!1,i.assembly_step=9,i.assembly_sub=1),document.querySelectorAll("#moduleTabs .mod-tab").forEach(W=>{W.classList.toggle("active",W.dataset.module===w)}),document.querySelectorAll(".mod-pane").forEach(W=>{W.classList.toggle("active",W.dataset.paneMod===w)}),F("leftRailTitle")&&(F("leftRailTitle").textContent=vl[w].left),F("rightRailTitle")&&(F("rightRailTitle").textContent=vl[w].right),F("nlDock")?.classList.toggle("hidden-desktop",w==="D"),F("railLeft")?.classList.remove("collapsed"),F("railRight")?.classList.remove("collapsed"),F("collapseLeft")&&(F("collapseLeft").textContent="\u25C0"),F("collapseRight")&&(F("collapseRight").textContent="\u25B6"),M(),h("module_"+w),V()}function N(x,w="api"){if(!(!x||typeof x!="object")){if(x.active_module&&y(x.active_module),typeof x.power=="boolean"&&(i.power=x.power),typeof x.muted=="boolean"&&(i.muted=x.muted),typeof x.lightbar_color=="string"&&(i.lightbar_color=x.lightbar_color),typeof x.interaction_mode=="string"&&(i.interaction_mode=x.interaction_mode),x.trigger_mode&&(x.trigger_mode.l2&&pi[x.trigger_mode.l2]&&(i.trigger_mode.l2=x.trigger_mode.l2),x.trigger_mode.r2&&pi[x.trigger_mode.r2]&&(i.trigger_mode.r2=x.trigger_mode.r2)),typeof x.l2_deg=="number"&&(i.l2_deg=he(x.l2_deg,0,28),i.l2_hold=i.l2_deg>.05),typeof x.r2_deg=="number"&&(i.r2_deg=he(x.r2_deg,0,28),i.r2_hold=i.r2_deg>.05),typeof x.exploded_ratio=="number"&&(i.exploded_ratio=he(x.exploded_ratio,0,1)),typeof x.xray=="boolean"&&(i.xray=x.xray),x.clip_plane&&(["off","x","y","z"].includes(x.clip_plane.axis)&&(i.clip_plane.axis=x.clip_plane.axis),typeof x.clip_plane.pos_mm=="number"&&(i.clip_plane.pos_mm=he(x.clip_plane.pos_mm,-80,80))),typeof x.show_avatar_skeleton=="boolean"&&(i.show_avatar_skeleton=x.show_avatar_skeleton),typeof x.show_collision_proxies=="boolean"&&(i.show_collision_proxies=x.show_collision_proxies),typeof x.show_fea_overlay=="boolean"&&(i.show_fea_overlay=x.show_fea_overlay,i.show_fea_overlay&&(i.show_em_overlay=!1)),typeof x.show_em_overlay=="boolean"&&(i.show_em_overlay=x.show_em_overlay,i.show_em_overlay&&(i.show_fea_overlay=!1)),typeof x.sim_target_force_n=="number"&&(i.sim_target_force_n=he(x.sim_target_force_n,1.5,15)),(x.sim_design_version==="v1"||x.sim_design_version==="v2")&&(i.sim_design_version=x.sim_design_version),typeof x.sim_vca_current_a=="number"&&(i.sim_vca_current_a=he(x.sim_vca_current_a,.25,2)),typeof x.sim_vca_freq_hz=="number"&&(i.sim_vca_freq_hz=he(x.sim_vca_freq_hz,50,300)),typeof x.vca_load=="number"&&(c=Math.max(c,he(x.vca_load,0,1))),typeof x.assembly_step=="number"&&(i.assembly_step=he(Math.round(x.assembly_step),1,9),i.assembly_active=!0,i.assembly_sub=x.assembly_playing?.02:1),typeof x.assembly_playing=="boolean"&&(i.assembly_playing=x.assembly_playing,x.assembly_playing&&(i.assembly_active=!0,i.assembly_step>=9&&i.assembly_sub>=.99&&(i.assembly_step=1,i.assembly_sub=0))),x.shell_offsets)for(let L of["front_shell","rear_shell","battery","touchpad"])typeof x.shell_offsets[L]=="number"&&(i.shell_offsets[L]=he(x.shell_offsets[L],0,65));if(x.sticks){for(let L of["lx","ly","rx","ry"])typeof x.sticks[L]=="number"&&(i.sticks[L]=he(x.sticks[L],-1,1));i.sticks_hold=Math.abs(i.sticks.lx)+Math.abs(i.sticks.ly)+Math.abs(i.sticks.rx)+Math.abs(i.sticks.ry)>.01}if(x.visible_layers)for(let[L,W]of Object.entries(x.visible_layers))L in i.visible_layers&&(i.visible_layers[L]=!!W);x.chassis_pose&&Object.assign(i.chassis_pose,x.chassis_pose),"selected_part_id"in x&&(i.selected_part_id=x.selected_part_id,t.highlighter.setSelected(i.selected_part_id,t.registry)),h(w),V()}}function C(x){let w=Fd(x,i);i.last_control_signal=w,l=null,N(w.target_state_patch,"nl_command"),w.camera_preset&&u(w.camera_preset),w.sequence&&w.sequence.length&&d(w.sequence);let L=F("nlMsg");L&&(L.textContent=`[rev #${i.revision}] ${w.summary_zh}`);let W=JSON.stringify(w,null,2);return F("jsonPopover")&&(F("jsonPopover").textContent=W),F("modBJsonViewer")&&(F("modBJsonViewer").textContent=W),V(),{ok:w.operations.length>0,control_signal:w,state:g()}}let E={getState:g,executeNL:C,setModule(x){return y(x),g()},setCleanCapture(x){return i.clean_capture=!!x,document.body.classList.toggle("clean-capture",i.clean_capture),i.clean_capture&&F("partCallout")&&F("partCallout").classList.remove("visible"),g()},setClipPlane(x="off",w=12){if(x&&typeof x=="object"){let W=x;w=W.posMm??W.pos_mm??w,x=W.enabled===!1?"off":W.axis||"z"}let L=["off","x","y","z"].includes(String(x).toLowerCase())?String(x).toLowerCase():"off";return i.clip_plane.axis=L,w!==void 0&&Number.isFinite(Number(w))&&(i.clip_plane.pos_mm=he(Number(w),-80,80)),L!=="off"&&(i.xray=!1),h("api_clip"),V(),g()},setSimParams({targetForceN:x,loadN:w,designVersion:L,triggerMode:W,vcaCurrentA:j,vcaFreqHz:B,fieldCloud:Q}={}){let ye=x??w;return Number.isFinite(Number(ye))&&(i.sim_target_force_n=he(Number(ye),1.5,15)),(L==="v1"||L==="v2")&&(i.sim_design_version=L),W&&["linear","bow","firearm","pushback"].includes(W)&&(i.trigger_mode.l2=W,i.trigger_mode.r2=W),Number.isFinite(Number(j))&&(i.sim_vca_current_a=he(Number(j),.25,2)),Number.isFinite(Number(B))&&(i.sim_vca_freq_hz=he(Number(B),50,300)),Q==="fea"?(i.show_fea_overlay=!0,i.show_em_overlay=!1):Q==="em"?(i.show_em_overlay=!0,i.show_fea_overlay=!1,i.vca_load=Math.max(i.vca_load,.85)):(Q==="none"||Q==="off")&&(i.show_fea_overlay=!1,i.show_em_overlay=!1),h("api_sim"),V(),g()},setSimPlayback(x){return x==="play"||x===!0?i.sim_playing=!0:x==="pause"||x===!1?i.sim_playing=!1:x==="reset"&&(i.sim_play_t=0,i.sim_target_force_n=12,i.sim_design_version="v2",i.sim_vca_current_a=1.5,i.sim_vca_freq_hz=150,i.sim_playing=!0),h("api_sim_play"),V(),g()},setAssemblyStep(x,w={}){let L=he(Math.round(Number(x)||1),1,9);return i.assembly_step=L,i.assembly_active=!0,i.assembly_sub=w.animate?0:1,typeof w.playing=="boolean"&&(i.assembly_playing=w.playing),i.exploded_ratio=0,i.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},h("api_assembly"),V(),g()},setToolpathView(x,w={}){let L={print_front:"print_front_shell",print_gearbox:"print_gearbox_2to1",cnc_brass:"cnc_brass_plate",cnc_bracket:"cnc_al6061_bracket"};x&&typeof x=="object"?(w=x,x=L[w.kind]||w.kind||w.trackId):L[x]&&(x=L[x]),typeof w.play=="boolean"&&w.playing===void 0&&(w.playing=w.play);let W=er();if(x&&W.tracks[x]){i.toolpath_track=x;let j=W.tracks[x];i.toolpath_layer=he(Number(w.layer??Math.floor(j.totalLayers*.25)),0,Math.max(0,j.totalLayers-1))}return Number.isFinite(Number(w.progress))&&(i.toolpath_progress=he(Number(w.progress),.02,1)),typeof w.playing=="boolean"&&(i.toolpath_playing=w.playing),h("api_toolpath"),V(),g()},setState(x){return N(x,"api"),g()},setMode(x){return["orbit","drag_whole","drag_part","explode"].includes(x)&&(i.interaction_mode=x,i.assembly_active=!1,i.assembly_playing=!1,x==="explode"&&i.exploded_ratio===0?(i.exploded_ratio=.78,u("exploded_iso")):x!=="explode"&&i.exploded_ratio>.01&&(i.exploded_ratio=0),h("api"),V()),g()},setTriggerMode(x,w){return pi[w]&&((x==="l2"||x==="both")&&(i.trigger_mode.l2=w),(x==="r2"||x==="both")&&(i.trigger_mode.r2=w),h("api"),V()),g()},setPower(x,w={}){let L=!!x,W=L&&!i.power;return i.power=L,L?(W||w.selfTest)&&d([{type:"trigger_ramp",sides:["l2","r2"],from_deg:0,to_deg:14,duration_ms:560,easing:"easeInOut"},{type:"pushback_pulse",sides:["l2","r2"],hold_deg:14,recoil_deg:0,duration_ms:780}]):(i.l2_hold=!1,i.r2_hold=!1,l=null),h("api"),V(),g()},setExplode(x){return i.assembly_active=!1,i.exploded_ratio=he(Number(x)||0,0,1),i.exploded_ratio>0&&(i.interaction_mode="explode"),h("api"),V(),g()},setXray(x){return i.xray=!!x,h("api"),V(),g()},setOverlay({skeleton:x,proxies:w,fea:L,em:W}={}){return typeof x=="boolean"&&(i.show_avatar_skeleton=x),typeof w=="boolean"&&(i.show_collision_proxies=w),typeof L=="boolean"&&(i.show_fea_overlay=L,L&&(i.show_em_overlay=!1)),typeof W=="boolean"&&(i.show_em_overlay=W,W&&(i.show_fea_overlay=!1)),h("api"),V(),g()},setTriggerAngle(x,w,{hold:L=!0}={}){let W=he(Number(w)||0,0,28);return(x==="l2"||x==="both")&&(i.l2_deg=W,i.l2_hold=L&&W>0),(x==="r2"||x==="both")&&(i.r2_deg=W,i.r2_hold=L&&W>0),h("api"),V(),g()},setStick(x,w,L,{hold:W=!0}={}){let j=Math.hypot(w,L),B=j>1?w/j:w,Q=j>1?L/j:L;return x==="l"||x==="l3"||x==="left"?(i.sticks.lx=B,i.sticks.ly=Q):(i.sticks.rx=B,i.sticks.ry=Q),i.sticks_hold=W&&Math.abs(B)+Math.abs(Q)>.01,h("api"),V(),g()},setShellOffset(x,w){return x in i.shell_offsets&&(i.assembly_active=!1,i.shell_offsets[x]=he(Number(w)||0,0,65),h("api"),V()),g()},setCameraPreset(x,w={}){return u(x,!!w.instant),g()},getTelemetry(){return _(),i.telemetry},reset(){l=null,i.selftest_active=!1,Object.assign(i,{interaction_mode:"drag_part",power:!0,muted:!1,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,l2_vel:0,r2_vel:0,l2_hold:!1,r2_hold:!1,sticks:{lx:0,ly:0,rx:0,ry:0},sticks_hold:!1,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},exploded_ratio:0,xray:!1,clip_plane:{axis:"off",pos_mm:12},show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,sim_target_force_n:12,sim_design_version:"v2",sim_vca_current_a:1.5,sim_vca_freq_hz:150,assembly_active:!1,assembly_step:9,assembly_sub:1,assembly_playing:!1,selected_part_id:null,chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0}});for(let x of Object.keys(i.visible_layers))i.visible_layers[x]=!0;return t.highlighter.setSelected(null,t.registry),u("hero_front"),h("reset"),V(),g()}};window.CANTUS_ENG=E;function U(){let x=F("nlChips"),w=F("moduleBChips");for(let W of Nd){if(x){let j=document.createElement("button");j.type="button",j.className="nl-chip",j.textContent=W.short,j.title=W.text,j.addEventListener("click",()=>{F("nlInput")&&(F("nlInput").value=W.text),C(W.text)}),x.appendChild(j)}if(w){let j=document.createElement("button");j.type="button",j.className="chip-row-btn",j.textContent=W.text,j.addEventListener("click",()=>{F("nlInput")&&(F("nlInput").value=W.text),C(W.text)}),w.appendChild(j)}}let L=F("downloadList");if(L){L.innerHTML="";for(let W of Hd){let j=document.createElement("a");j.className="dl-link",j.href=W.href,j.download=W.file,j.innerHTML=`<div><div class="dl-title">${W.title}</div><div class="dl-meta">${W.meta}</div></div><span class="dl-tag">${W.tag}</span>`,L.appendChild(j)}}S()}function S(){let x=F("bomSearch")?.value||"",w=Number(F("bomLayerSelect")?.value||0),L=Xd(x,w),W=L.reduce((Q,ye)=>Q+ye.qty,0),j=L.reduce((Q,ye)=>Q+Number(ye.sub_g??ye.total_mass_g??Number(ye.mass_g||0)*Number(ye.qty||1)),0);F("bomSummaryLine")&&(F("bomSummaryLine").textContent=`\u663E\u793A ${L.length} \u79CD\u96F6\u4EF6 \xB7 ${W} \u5B9E\u4F8B \xB7 ${j.toFixed(2)} g`);let B=F("bomList");B&&(B.innerHTML=L.map(Q=>`<div class="bom-item"><div class="bom-item-top"><span>L${Q.layer_index} \xB7 ${Q.part_id}</span><span>\xD7${Q.qty} \xB7 ${Q.mass_g.toFixed(1)}g</span></div><div class="bom-item-sub">${Q.name} \xB7 ${Q.material}</div></div>`).join(""))}function T(){let x=us(),w=F("g19ModalBody");if(!w)return;let L=x.g19_locked_params.map(B=>`<tr><td><strong>${B.param}</strong></td><td>${B.value}</td><td><span class="badge-pass">${B.gate}</span></td></tr>`).join(""),W=x.fea.mesh_levels.map(B=>`<tr><td>${B.level}</td><td>${B.nodes.toLocaleString()}</td><td>${B.elems.toLocaleString()}</td><td>${B.stress_MPa.toFixed(2)} MPa</td><td>${B.sf_goodman.toFixed(2)}</td></tr>`).join(""),j=x.claim_audit.map(B=>`<tr><td><strong>${B.claim}</strong></td><td>${B.evidence}</td><td><span class="badge-pass">${B.verdict}</span></td></tr>`).join("");w.innerHTML=`
      <h4 class="modal-sec-h">1. G19 \u9501\u5B9A\u5DE5\u7A0B\u57FA\u7EBF\u53C2\u6570</h4>
      <table class="audit-table">
        <thead><tr><th>\u53C2\u6570\u9879</th><th>\u5B9E\u6D4B / \u4EFF\u771F\u6307\u6807</th><th>\u95E8\u63A7\u72B6\u6001</th></tr></thead>
        <tbody>${L}</tbody>
      </table>
      <h4 class="modal-sec-h">2. CalculiX \u4E94\u7EA7\u7F51\u683C\u72EC\u7ACB\u6027\u6536\u655B (\u672B\u7EA7\u76F8\u5BF9\u8BEF\u5DEE ${x.fea.convergence_pct.toFixed(2)}% &lt; 5% \xB7 MuJoCo ${x.dynamics.convergence_pct.toFixed(2)}% \xB7 VCA EM ${x.em.convergence_pct.toFixed(2)}%)</h4>
      <table class="audit-table">
        <thead><tr><th>\u7F51\u683C\u7EA7\u522B</th><th>\u8282\u70B9\u6570</th><th>C3D10 \u5355\u5143</th><th>\u9F7F\u6839 \u03C3_vm</th><th>Goodman 10^6 SF</th></tr></thead>
        <tbody>${W}</tbody>
      </table>
      <h4 class="modal-sec-h">3. \u9632\u4F5C\u5F0A\u300C\u4E3B\u5F20\u68C0\u67E5\u300D\u72EC\u7ACB\u5BA1\u8BA1\u7ED3\u8BBA</h4>
      <table class="audit-table">
        <thead><tr><th>\u6838\u5FC3\u4E3B\u5F20</th><th>\u7269\u7406\u4E0E\u6C42\u89E3\u8BC1\u636E</th><th>\u5BA1\u8BA1\u5224\u5B9A</th></tr></thead>
        <tbody>${j}</tbody>
      </table>
    `,F("g19Modal")?.classList.add("open"),F("g19Modal")?.setAttribute("aria-hidden","false")}function D(){let x=er(),w=F("bomModalBody");if(!w)return;let L=x.bom.parts.map(W=>`<tr><td>L${W.layer_index}</td><td><code>${W.part_id}</code></td><td>${W.name}</td><td>${W.material}</td><td>${W.qty}</td><td>${W.mass_g.toFixed(2)}</td><td>${W.fastener_spec||"-"}</td></tr>`).join("");w.innerHTML=`
      <p style="margin:0 0 8px;color:#475569;font-size:11px">\u5171 ${x.bom.summary.unique_part_count} \u79CD\u552F\u4E00\u96F6\u4EF6 \xB7 ${x.bom.summary.total_instance_count} \u603B\u5B9E\u4F8B \xB7 \u603B\u91CD ${x.bom.summary.total_mass_g.toFixed(2)} g\uFF08\u76EE\u6807 280.0 g \xB15% PASS\uFF09</p>
      <table class="audit-table">
        <thead><tr><th>\u5C42\u7EA7</th><th>\u7F16\u53F7</th><th>\u96F6\u4EF6\u540D\u79F0</th><th>\u6750\u6599</th><th>\u6570\u91CF</th><th>\u8D28\u91CF(g)</th><th>\u7D27\u56FA/\u88C5\u914D</th></tr></thead>
        <tbody>${L}</tbody>
      </table>
    `,F("bomModal")?.classList.add("open"),F("bomModal")?.setAttribute("aria-hidden","false")}let k={orbit:"\u8F68\u9053\u89C6\u89D2 \xB7 \u5DE6\u952E\u65CB\u8F6C\uFF08\u4EF0\u4FEF\u9501\u5B9A \xB175\xB0\uFF09\uFF0C\u6EDA\u8F6E\u7F29\u653E [0.55\u20132.6]\uFF0C\u53F3\u952E\u5E73\u79FB",drag_whole:"\u6574\u673A 6-DoF \xB7 \u62D6\u673A\u8EAB\u5E73\u79FB\uFF0CShift/\u53F3\u952E\u81EA\u7531\u65CB\u8F6C\uFF0C\u62D6\u7A7A\u767D\u5904\u8F6C\u89C6\u89D2",drag_part:"\u90E8\u4EF6\u62D6\u62FD \xB7 \u76F4\u63A5\u62D6 L2/R2 \u6273\u673A\u3001\u6447\u6746\u3001\u6309\u952E\u3001\u540E\u58F3\u6216\u7535\u6C60\uFF1B\u62D6\u7A7A\u767D\u5904\u65CB\u8F6C\u89C6\u89D2",explode:"9\u5C42\u7206\u70B8\u62C6\u89E3 \xB7 \u62D6\u52A8\u7206\u70B8\u6ED1\u5757\u6216\u9010\u5C42\u5F00\u5173\uFF0C\u652F\u6301\u900F\u89C6\u4E0E\u9F7F\u8F6E\u5B9E\u65F6\u8054\u52A8"};function V(){_();let x=i.operating_point,w=F("powerDot");w&&(w.classList.toggle("off",!i.power),i.power&&(w.style.background=i.lightbar_color,w.style.boxShadow=`0 0 9px ${i.lightbar_color}`));let L=F("btnPower");if(L&&(L.textContent=i.power?"\u901A\u7535":"\u5F85\u673A",L.classList.toggle("on",i.power)),F("btnXray")?.classList.toggle("on-cyan",i.xray),document.querySelectorAll("#modePills .mini-btn").forEach(G=>{G.classList.toggle("active",G.dataset.mode===i.interaction_mode)}),F("centerHint")){let G=i.clip_plane.axis!=="off"?` \xB7 \u5256\u5207\u9762 ${i.clip_plane.axis.toUpperCase()}=${i.clip_plane.pos_mm} mm`:"";F("centerHint").textContent=(k[i.interaction_mode]||"")+G}document.querySelectorAll("#clipAxisBtns .mini-btn").forEach(G=>{G.classList.toggle("active",G.dataset.clip===i.clip_plane.axis)}),F("clipPosSlider")&&(F("clipPosSlider").value=String(i.clip_plane.pos_mm)),F("clipPosVal")&&(F("clipPosVal").textContent=i.clip_plane.axis==="off"?"OFF":`${i.clip_plane.axis.toUpperCase()} ${i.clip_plane.pos_mm} mm`),document.querySelectorAll("#triggerModeBtns .mini-btn").forEach(G=>{G.classList.toggle("active",G.dataset.tmode===i.trigger_mode.r2)}),F("triggerSideTag")&&(F("triggerSideTag").textContent=i.trigger_mode.l2===i.trigger_mode.r2?"L2 + R2":`L2:${i.trigger_mode.l2} \xB7 R2:${i.trigger_mode.r2}`),F("explodeSlider")&&(F("explodeSlider").value=String(Math.round(i.exploded_ratio*100))),F("explodeVal")&&(F("explodeVal").textContent=Math.round(i.exploded_ratio*100)+"%"),F("rearOffSlider")&&(F("rearOffSlider").value=String(Math.round(i.shell_offsets.rear_shell))),F("rearOffVal")&&(F("rearOffVal").textContent=Math.round(i.shell_offsets.rear_shell)+" mm"),F("batOffSlider")&&(F("batOffSlider").value=String(Math.round(i.shell_offsets.battery))),F("batOffVal")&&(F("batOffVal").textContent=Math.round(i.shell_offsets.battery)+" mm"),document.querySelectorAll("#layerToggles .mini-btn").forEach(G=>{G.classList.toggle("active",i.visible_layers[G.dataset.layer]!==!1)}),document.querySelectorAll("#colorSwatches .swatch").forEach(G=>{G.classList.toggle("active",G.dataset.color.toLowerCase()===i.lightbar_color.toLowerCase())}),F("colorHexTag")&&(F("colorHexTag").textContent=i.lightbar_color),F("btnToggleSkeleton")?.classList.toggle("active",i.show_avatar_skeleton),F("btnToggleProxies")?.classList.toggle("active",i.show_collision_proxies),F("modBRevTag")&&(F("modBRevTag").textContent=`rev #${i.revision}`);let W=i.show_fea_overlay?"fea":i.show_em_overlay?"em":"off";document.querySelectorAll("#cloudSwitchBtns .mini-btn").forEach(G=>{G.classList.toggle("active",G.dataset.cloud===W)}),document.querySelectorAll("#designVerBtns .mini-btn").forEach(G=>{let J=G.dataset.ver===i.sim_design_version;G.classList.toggle("active",J&&G.dataset.ver==="v2"),G.classList.toggle("danger-active",J&&G.dataset.ver==="v1")}),F("simForceSlider")&&(F("simForceSlider").value=String(i.sim_target_force_n)),F("simForceVal")&&(F("simForceVal").textContent=`${i.sim_target_force_n.toFixed(1)} N`),F("simCurrSlider")&&(F("simCurrSlider").value=String(i.sim_vca_current_a)),F("simCurrVal")&&(F("simCurrVal").textContent=`${i.sim_vca_current_a.toFixed(2)} A`),F("simFreqSlider")&&(F("simFreqSlider").value=String(i.sim_vca_freq_hz)),F("simFreqVal")&&(F("simFreqVal").textContent=`${Math.round(i.sim_vca_freq_hz)} Hz`);let j=F("simAlarmBox");if(j){let G=x.isOverload||x.vcaThermalAlarm;j.classList.toggle("danger",G),j.classList.toggle("ok",!G),x.isOverload&&x.vcaThermalAlarm?j.textContent=`\u26A0 \u53CC\u91CD\u544A\u8B66\uFF1A${x.overloadReason}\uFF1B\u97F3\u5708\u7535\u6D41 ${x.vcaCurrentA.toFixed(2)} A > 1.6 A \u6E29\u5347\u8FC7\u8F7D\uFF01`:x.isOverload?j.textContent=`\u26A0 ${x.overloadReason}`:x.vcaThermalAlarm?j.textContent=`\u26A0 \u97F3\u5708\u8FC7\u6D41\u6E29\u5347\u544A\u8B66: I = ${x.vcaCurrentA.toFixed(2)} A > 1.6 A (\u0394T = ${x.tempRiseC}\xB0C)`:j.textContent=`\u2713 \u5DE5\u51B5\u5B89\u5168 \xB7 v2 POM-GF25 (SF_\u75B2\u52B3=${x.fatigueSF.toFixed(2)} \u2265 2.0 \xB7 \u63A8\u529B ${x.lorentzThrustN.toFixed(2)} N)`}let B=F("fieldLegend");if(B){B.classList.toggle("visible",i.show_fea_overlay||i.show_em_overlay);let G=F("fieldLegendBar");if(i.show_fea_overlay){G?.classList.remove("em"),G?.classList.add("fea");let J=x.rootStressMpa;F("fieldLegendName")&&(F("fieldLegendName").textContent=`CalculiX ${x.designVersion==="v1"?"v1 POM-C":"v2 POM-GF25"} \u9F7F\u6839\u5E94\u529B`),F("fieldLegendPeak")&&(F("fieldLegendPeak").textContent=`${J.toFixed(2)} MPa`),F("fieldLegendTicks")&&(F("fieldLegendTicks").innerHTML=`<span>0</span><span>${(J*.25).toFixed(0)}</span><span>${(J*.5).toFixed(0)}</span><span>${(J*.75).toFixed(0)}</span><span>${J.toFixed(1)} MPa</span>`),F("fieldLegendMeta")&&(F("fieldLegendMeta").textContent=`\u8F7D\u8377 ${x.targetForceN.toFixed(1)} N \xD7 1.5 \u51B2\u51FB \xB7 \u75B2\u52B3 SF = ${x.fatigueSF.toFixed(2)} (${x.isOverload?"FAIL/\u8D85\u8F7D":"PASS"})`)}else i.show_em_overlay&&(G?.classList.remove("fea"),G?.classList.add("em"),F("fieldLegendName")&&(F("fieldLegendName").textContent="VCA \u8F74\u5BF9\u79F0\u6C14\u9699\u5F84\u5411\u78C1\u573A |B_r|"),F("fieldLegendPeak")&&(F("fieldLegendPeak").textContent=`${x.BrPeakT.toFixed(3)} T`),F("fieldLegendTicks")&&(F("fieldLegendTicks").innerHTML="<span>0.00</span><span>0.12</span><span>0.24</span><span>0.36</span><span>0.475 T</span>"),F("fieldLegendMeta")&&(F("fieldLegendMeta").textContent=`Kf = ${x.KfNPerA.toFixed(3)} N/A \xB7 I = ${x.vcaCurrentA.toFixed(2)} A \xB7 F = ${x.lorentzThrustN.toFixed(2)} N @ ${Math.round(x.vcaFreqHz)} Hz`))}let Q=rh[i.assembly_step-1]||rh[8];F("asmStepSlider")&&(F("asmStepSlider").value=String(i.assembly_step)),F("asmStepBadge")&&(F("asmStepBadge").textContent=`Step ${i.assembly_step} / 9`),F("asmStepTitle")&&(F("asmStepTitle").textContent=`${Q.code} \xB7 ${Q.title} (${Q.mass_g} g)`),F("asmStepTorque")&&(F("asmStepTorque").textContent=`\u626D\u77E9/\u5DE5\u827A: ${Q.torque}`),F("asmStepQa")&&(F("asmStepQa").textContent=`\u8D28\u68C0: ${Q.qa}`),F("btnAsmPlay")&&(F("btnAsmPlay").textContent=i.assembly_playing?"\u6682\u505C":"\u64AD\u653E");let I=er().tracks[i.toolpath_track];if(document.querySelectorAll("#toolpathTrackBtns .mini-btn").forEach(G=>{G.classList.toggle("active",G.dataset.track===i.toolpath_track)}),I){let G=F("tpLayerRow");G&&(G.style.display=I.kind==="fdm"?"block":"none"),F("tpLayerSlider")&&(F("tpLayerSlider").max=String(Math.max(0,I.totalLayers-1)),F("tpLayerSlider").value=String(he(i.toolpath_layer,0,Math.max(0,I.totalLayers-1)))),F("tpLayerVal")&&(F("tpLayerVal").textContent=`L${i.toolpath_layer+1} / ${I.totalLayers}`),F("tpProgSlider")&&(F("tpProgSlider").value=String(Math.round(i.toolpath_progress*100))),F("tpProgVal")&&(F("tpProgVal").textContent=`${Math.round(i.toolpath_progress*100)}%`),F("tpCanvasTitle")&&(F("tpCanvasTitle").textContent=I.label),F("tpCompatTag")&&(F("tpCompatTag").textContent=I.kind==="cnc"?"LinuxCNC/UGS":"PrusaSlicer"),F("tpMachineMeta")&&(F("tpMachineMeta").textContent=I.machine)}F("syncRevTag")&&(F("syncRevTag").textContent=`rev #${i.revision} \xB7 ${i.updated_by}`)}document.querySelectorAll("#moduleTabs .mod-tab").forEach(x=>{x.addEventListener("click",()=>y(x.dataset.module))}),F("btnPower")?.addEventListener("click",()=>E.setPower(!i.power,{selfTest:!i.power})),F("btnXray")?.addEventListener("click",()=>E.setXray(!i.xray)),F("btnReset")?.addEventListener("click",()=>E.reset()),document.querySelectorAll("#modePills .mini-btn").forEach(x=>{x.addEventListener("click",()=>E.setMode(x.dataset.mode))}),document.querySelectorAll("#clipAxisBtns .mini-btn").forEach(x=>{x.addEventListener("click",()=>{let w=x.dataset.clip,L=w==="z"?11:w==="y"?38:w==="x"?16:12;E.setClipPlane(w,L),w!=="off"&&u("clip_z_iso")})}),F("clipPosSlider")?.addEventListener("input",x=>{let w=Number(x.target.value),L=i.clip_plane.axis==="off"?"z":i.clip_plane.axis;E.setClipPlane(L,w)}),document.querySelectorAll("#triggerModeBtns .mini-btn").forEach(x=>{x.addEventListener("click",()=>{i.power=!0,E.setTriggerMode("both",x.dataset.tmode)})}),F("l2Slider")?.addEventListener("input",x=>E.setTriggerAngle("l2",Number(x.target.value),{hold:!0})),F("r2Slider")?.addEventListener("input",x=>E.setTriggerAngle("r2",Number(x.target.value),{hold:!0})),F("btnSelfTest")?.addEventListener("click",()=>C("\u901A\u7535\u5F00\u673A\u70B9\u4EAE\u84DD\u8272\u706F\u5E26\u5E76\u6267\u884C\u6273\u673A\u81EA\u68C0\u63A8\u56DE")),F("btnHapticsPulse")?.addEventListener("click",()=>{i.power=!0,c=1,h("haptics_test"),V()}),F("explodeSlider")?.addEventListener("input",x=>E.setExplode(Number(x.target.value)/100)),F("rearOffSlider")?.addEventListener("input",x=>E.setShellOffset("rear_shell",Number(x.target.value))),F("batOffSlider")?.addEventListener("input",x=>E.setShellOffset("battery",Number(x.target.value))),document.querySelectorAll("#layerToggles .mini-btn").forEach(x=>{x.addEventListener("click",()=>{let w=x.dataset.layer;i.visible_layers[w]=i.visible_layers[w]===!1,h("layer_toggle"),V()})}),document.querySelectorAll("#colorSwatches .swatch").forEach(x=>{x.addEventListener("click",()=>{i.power=!0,i.lightbar_color=x.dataset.color,h("lightbar_color"),V()})}),document.querySelectorAll("#camPresets .mini-btn").forEach(x=>{x.addEventListener("click",()=>u(x.dataset.cam))}),F("btnToggleSkeleton")?.addEventListener("click",()=>{E.setOverlay({skeleton:!i.show_avatar_skeleton}),i.show_avatar_skeleton&&E.setXray(!0)}),F("btnToggleProxies")?.addEventListener("click",()=>{E.setOverlay({proxies:!i.show_collision_proxies}),i.show_collision_proxies&&E.setXray(!0)}),F("btnSkelXrayCombo")?.addEventListener("click",()=>{E.setState({xray:!0,show_avatar_skeleton:!0,show_collision_proxies:!0})}),document.querySelectorAll(".nl-quick").forEach(x=>{x.addEventListener("click",()=>{F("nlInput")&&(F("nlInput").value=x.dataset.nl),C(x.dataset.nl)})}),document.querySelectorAll("#cloudSwitchBtns .mini-btn").forEach(x=>{x.addEventListener("click",()=>{let w=x.dataset.cloud;w==="off"?E.setOverlay({fea:!1,em:!1}):w==="fea"?(E.setState({power:!0,xray:!0,show_fea_overlay:!0,show_em_overlay:!1,trigger_mode:{l2:"pushback",r2:"pushback"},r2_deg:Math.max(i.r2_deg,24),l2_deg:Math.max(i.l2_deg,24)}),u("r2_sector_fea")):w==="em"&&(E.setState({power:!0,xray:!0,show_em_overlay:!0,show_fea_overlay:!1,vca_load:.9}),u("vca_em"))})}),document.querySelectorAll("#designVerBtns .mini-btn").forEach(x=>{x.addEventListener("click",()=>E.setSimParams({designVersion:x.dataset.ver}))}),F("simForceSlider")?.addEventListener("input",x=>E.setSimParams({targetForceN:Number(x.target.value)})),F("simCurrSlider")?.addEventListener("input",x=>E.setSimParams({vcaCurrentA:Number(x.target.value)})),F("simFreqSlider")?.addEventListener("input",x=>E.setSimParams({vcaFreqHz:Number(x.target.value)})),F("btnSimPlay")?.addEventListener("click",()=>E.setSimPlayback("play")),F("btnSimPause")?.addEventListener("click",()=>E.setSimPlayback("pause")),F("btnSimReset")?.addEventListener("click",()=>E.setSimPlayback("reset")),F("btnOpenG19Modal")?.addEventListener("click",T),F("closeG19Modal")?.addEventListener("click",()=>F("g19Modal")?.classList.remove("open")),F("g19Modal")?.addEventListener("click",x=>{x.target===F("g19Modal")&&F("g19Modal").classList.remove("open")}),F("asmStepSlider")?.addEventListener("input",x=>E.setAssemblyStep(Number(x.target.value),{playing:!1})),F("btnAsmPrev")?.addEventListener("click",()=>E.setAssemblyStep(Math.max(1,i.assembly_step-1),{animate:!0,playing:!1})),F("btnAsmNext")?.addEventListener("click",()=>E.setAssemblyStep(Math.min(9,i.assembly_step+1),{animate:!0,playing:!1})),F("btnAsmPlay")?.addEventListener("click",()=>{let x=!i.assembly_playing;x&&i.assembly_step>=9?(E.setAssemblyStep(1,{animate:!0,playing:!0}),u("assembly_iso")):(i.assembly_playing=x,i.assembly_active=!0,h("asm_play"),V())}),document.querySelectorAll("#toolpathTrackBtns .mini-btn").forEach(x=>{x.addEventListener("click",()=>E.setToolpathView(x.dataset.track,{progress:1,playing:!1}))}),F("tpLayerSlider")?.addEventListener("input",x=>{i.toolpath_layer=Number(x.target.value),V()}),F("tpProgSlider")?.addEventListener("input",x=>{i.toolpath_progress=he(Number(x.target.value)/100,.02,1),V()}),F("btnTpPlay")?.addEventListener("click",()=>{i.toolpath_progress>=.99&&(i.toolpath_progress=.03),i.toolpath_playing=!0,V()}),F("btnTpPause")?.addEventListener("click",()=>{i.toolpath_playing=!1,V()}),F("bomSearch")?.addEventListener("input",S),F("bomLayerSelect")?.addEventListener("change",S),F("btnOpenBomModal")?.addEventListener("click",D),F("closeBomModal")?.addEventListener("click",()=>F("bomModal")?.classList.remove("open")),F("bomModal")?.addEventListener("click",x=>{x.target===F("bomModal")&&F("bomModal").classList.remove("open")}),F("nlForm")?.addEventListener("submit",x=>{x.preventDefault();let w=F("nlInput")?.value||"";w.trim()&&C(w)}),F("btnToggleJson")?.addEventListener("click",()=>{let x=F("jsonPopover");if(!x)return;let w=x.classList.toggle("open");w&&!x.textContent.trim()&&(x.textContent=JSON.stringify(i.last_control_signal||g(),null,2)),F("btnToggleJson").textContent=w?"JSON \u25B4":"JSON \u25BE"}),F("collapseLeft")?.addEventListener("click",()=>{let x=F("railLeft");if(!x)return;let w=x.classList.toggle("collapsed");F("collapseLeft").textContent=w?"\u25B6":"\u25C0"}),F("collapseRight")?.addEventListener("click",()=>{let x=F("railRight");if(!x)return;let w=x.classList.toggle("collapsed");F("collapseRight").textContent=w?"\u25C0":"\u25B6"}),F("btnMobileDrawer")?.addEventListener("click",()=>{m=!m,M()}),F("mDrawerClose")?.addEventListener("click",()=>{m=!1,M()}),F("mTabCtrl")?.addEventListener("click",()=>{p="left",M()}),F("mTabData")?.addEventListener("click",()=>{p="right",M()});let $=new Vr,K=new Se,z=F("partCallout");function Z(x,w){let L=s.getBoundingClientRect();K.x=(x-L.left)/L.width*2-1,K.y=-((w-L.top)/L.height)*2+1,$.setFromCamera(K,n.camera);let W=$.intersectObjects(t.objects,!1);for(let j of W){if(!j.object.visible)continue;let B=!0;for(let ye=j.object;ye;ye=ye.parent)if(!ye.visible){B=!1;break}if(!B)continue;let Q=Ld(j.object);if(Q.partId)return{...Q,point:j.point}}return null}let O={active:!1,kind:null,partId:null,buttonIndex:null,pointerId:null,startX:0,startY:0,lastX:0,lastY:0,startVal:0};function ce(){O.partId==="shoulder_l1"&&(i.shoulder_press.l1=0),O.partId==="shoulder_r1"&&(i.shoulder_press.r1=0),O.partId==="touchpad"&&(i.touchpad_click=0),O.partId==="mute_button"&&(i.mute_press=0),O.buttonIndex!==null&&(i.button_press[O.buttonIndex]=0)}s.addEventListener("pointerdown",x=>{if(x.button===2&&i.interaction_mode==="orbit"){O.active=!0,O.kind="pan",O.pointerId=x.pointerId,O.lastX=x.clientX,O.lastY=x.clientY,s.setPointerCapture(x.pointerId);return}if(x.button!==0&&x.button!==2)return;a=null,l=null;let w=Z(x.clientX,x.clientY);if(O.active=!0,O.pointerId=x.pointerId,O.startX=O.lastX=x.clientX,O.startY=O.lastY=x.clientY,O.partId=w?.partId||null,O.buttonIndex=w?.buttonIndex??null,s.classList.add("dragging"),s.setPointerCapture(x.pointerId),w?.partId&&(i.selected_part_id=w.partId,t.highlighter.setSelected(w.partId,t.registry)),i.interaction_mode==="orbit"||!w){O.kind=x.button===2?"pan":"orbit";return}if(i.interaction_mode==="drag_whole"){O.kind=x.shiftKey||x.button===2?"whole_rotate":"whole_translate";return}let L=w.partId;L==="trigger_l2"||L==="sector_gear_l2"?(O.kind="trigger_l2",O.startVal=i.l2_deg,i.l2_hold=!0):L==="trigger_r2"||L==="sector_gear_r2"?(O.kind="trigger_r2",O.startVal=i.r2_deg,i.r2_hold=!0):L==="stick_l"?(O.kind="stick_l",i.sticks_hold=!0):L==="stick_r"?(O.kind="stick_r",i.sticks_hold=!0):L==="rear_shell"||L==="front_shell"||L==="battery"?(O.kind="shell_"+L,O.startVal=i.shell_offsets[L]||0):L==="shoulder_l1"?(O.kind="press",i.shoulder_press.l1=1,c=Math.max(c,.35)):L==="shoulder_r1"?(O.kind="press",i.shoulder_press.r1=1,c=Math.max(c,.35)):L==="touchpad"?(O.kind="press",i.touchpad_click=1,c=Math.max(c,.45)):L==="mute_button"?(O.kind="press",i.mute_press=1,i.muted=!i.muted,h("mute_toggle"),V()):L==="dpad"||L==="face_buttons"?(O.kind="press",O.buttonIndex!==null&&(i.button_press[O.buttonIndex]=1),c=Math.max(c,.3)):O.kind="orbit"}),s.addEventListener("pointermove",x=>{if(!O.active){let Q=Z(x.clientX,x.clientY)?.partId||null;Q!==i.hovered_part_id&&(i.hovered_part_id=Q,t.highlighter.setHover(Q,t.registry),s.classList.toggle("hover-part",!!Q&&i.interaction_mode!=="orbit")),z&&(Q&&!i.clean_capture?(z.textContent=t.registry.getLabel(Q),z.style.left=Math.min(window.innerWidth-220,x.clientX+14)+"px",z.style.top=Math.max(56,x.clientY-26)+"px",z.classList.add("visible")):z.classList.remove("visible"));return}let w=x.clientX-O.lastX,L=x.clientY-O.lastY,W=x.clientX-O.startX,j=x.clientY-O.startY;if(O.lastX=x.clientX,O.lastY=x.clientY,O.kind==="orbit")o.yaw+=w*.0085,o.pitch=he(o.pitch+L*.0085,no,io);else if(O.kind==="pan")o.panX=he(o.panX-w*.25,-80,80),o.panY=he(o.panY+L*.25,-60,60);else if(O.kind==="whole_translate")i.chassis_pose.x=he(i.chassis_pose.x+w*.22,-70,70),i.chassis_pose.y=he(i.chassis_pose.y-L*.22,-55,55),h("drag_whole");else if(O.kind==="whole_rotate")i.chassis_pose.ry+=w*.012,i.chassis_pose.rx=he(i.chassis_pose.rx+L*.012,-1.2,1.2),h("drag_whole");else if(O.kind==="trigger_l2"||O.kind==="trigger_r2"){let B=he(O.startVal+j*.24-W*.06,0,28);O.kind==="trigger_l2"?(i.l2_vel=(B-i.l2_deg)*60,i.l2_deg=B):(i.r2_vel=(B-i.r2_deg)*60,i.r2_deg=B),h("manual_drag_trigger")}else if(O.kind==="stick_l"||O.kind==="stick_r"){let B=W/44,Q=-j/44,ye=Math.hypot(B,Q);ye>1&&(B/=ye,Q/=ye),O.kind==="stick_l"?(i.sticks.lx=B,i.sticks.ly=Q):(i.sticks.rx=B,i.sticks.ry=Q),h("manual_drag_stick")}else if(O.kind?.startsWith("shell_")){let B=O.kind.slice(6),Q=B==="front_shell"?-1:1;i.assembly_active=!1,i.shell_offsets[B]=he(O.startVal+Q*(j*.35-W*.22),0,62),h("manual_drag_shell"),V()}});function de(){O.active&&(O.kind==="trigger_l2"&&(i.l2_hold=!1),O.kind==="trigger_r2"&&(i.r2_hold=!1),(O.kind==="stick_l"||O.kind==="stick_r")&&(i.sticks_hold=!1),O.kind==="press"&&ce(),O.active=!1,O.kind=null,s.classList.remove("dragging"),V())}s.addEventListener("pointerup",de),s.addEventListener("pointercancel",de),s.addEventListener("contextmenu",x=>x.preventDefault()),s.addEventListener("wheel",x=>{x.preventDefault(),a=null,o.zoom=he(o.zoom*Math.exp(-x.deltaY*.0012),so,ro)},{passive:!1}),window.addEventListener("resize",()=>{n.resize(),M()});async function fe(){try{let x=await fetch("./data/sim_bundle.json?v=1.1.0",{cache:"no-cache"});if(x.ok){let w=await x.json(),L=od(w);(L.fea.surface_mesh_v2||L.fea.surface_mesh_v1||L.fea.surface_mesh)&&(t.mountCalculixFeaMesh({v2:L.fea.surface_mesh_v2||L.fea.surface_mesh,v1:L.fea.surface_mesh_v1||null}),n.refreshClipMaterials()),t.refreshVcaEmProfile(),F("simSourceBadge")&&(F("simSourceBadge").textContent="sim_bundle \u2713"),V()}}catch{}try{let x=await fetch("./data/mfg_toolpaths.json?v=1.1.0",{cache:"no-cache"});if(x.ok){let w=await x.json();Wd(w),V()}}catch{}}let Me=performance.now(),we=0;function Ne(x){let w=Math.min(.05,Math.max(.001,(x-Me)/1e3));if(Me=x,i.time+=w,a){let L=Xn(0,a.duration,x-a.start);o.pitch=a.from.pitch+(a.to.pitch-a.from.pitch)*L,o.yaw=a.from.yaw+(a.to.yaw-a.from.yaw)*L,o.roll=a.from.roll+(a.to.roll-a.from.roll)*L,o.zoom=a.from.zoom+(a.to.zoom-a.from.zoom)*L,o.panX=a.from.panX+(a.to.panX-a.from.panX)*L,o.panY=a.from.panY+(a.to.panY-a.from.panY)*L;for(let W=0;W<3;W++)o.target[W]=a.from.target[W]+(a.to.target[W]-a.from.target[W])*L;L>=1&&(a=null)}if(f(x),!i.l2_hold&&!l&&(i.l2_deg>0||Math.abs(i.l2_vel)>.1)){let L=Zc(i.l2_deg,i.l2_vel,i.trigger_mode.l2,i.power,w,i.time);i.l2_deg=L.deg,i.l2_vel=L.vel,L.breakImpulse&&(c=Math.max(c,L.breakImpulse))}else!O.active&&!l&&(i.l2_vel*=.85);if(!i.r2_hold&&!l&&(i.r2_deg>0||Math.abs(i.r2_vel)>.1)){let L=Zc(i.r2_deg,i.r2_vel,i.trigger_mode.r2,i.power,w,i.time);i.r2_deg=L.deg,i.r2_vel=L.vel,L.breakImpulse&&(c=Math.max(c,L.breakImpulse))}else!O.active&&!l&&(i.r2_vel*=.85);if(!i.sticks_hold){let L=Math.exp(-14*w);i.sticks.lx*=L,i.sticks.ly*=L,i.sticks.rx*=L,i.sticks.ry*=L,Math.abs(i.sticks.lx)<.002&&(i.sticks.lx=0),Math.abs(i.sticks.ly)<.002&&(i.sticks.ly=0),Math.abs(i.sticks.rx)<.002&&(i.sticks.rx=0),Math.abs(i.sticks.ry)<.002&&(i.sticks.ry=0)}if(i.sim_playing&&(i.sim_play_t=(i.sim_play_t+w*28)%100),i.assembly_active?(i.assembly_playing?(i.assembly_sub+=w*.85,i.assembly_sub>=1&&(i.assembly_step<9?(i.assembly_step+=1,i.assembly_sub=0,V()):(i.assembly_sub=1,i.assembly_playing=!1,V()))):i.assembly_sub<1&&(i.assembly_sub=Math.min(1,i.assembly_sub+w*2.2)),i.assembly_fly=qd(i.assembly_step,i.assembly_sub)):i.assembly_fly=null,i.toolpath_playing&&(i.toolpath_progress+=w*.24,i.toolpath_progress>=1)){let W=er().tracks[i.toolpath_track];W&&W.kind==="fdm"&&i.toolpath_layer<W.totalLayers-1?(i.toolpath_layer+=1,i.toolpath_progress=.04,V()):i.toolpath_progress=.04}if(c=Math.max(0,c-w*1.1),_(),t.update(i),n.render(o,i.chassis_pose,i.exploded_ratio,i.clip_plane),we++,we%3===0){let L=i.telemetry.r2,W=i.telemetry.l2,j=i.operating_point;if(F("l2Val")&&(F("l2Val").textContent=`${W.deg.toFixed(1)}\xB0 \xB7 ${W.forceN.toFixed(1)} N`),F("r2Val")&&(F("r2Val").textContent=`${L.deg.toFixed(1)}\xB0 \xB7 ${L.forceN.toFixed(1)} N`),F("l2Slider")&&!O.active&&(F("l2Slider").value=String(W.deg)),F("r2Slider")&&!O.active&&(F("r2Slider").value=String(L.deg)),F("kpiForce")&&(F("kpiForce").textContent=`${L.forceN.toFixed(1)} N`),F("kpiLatency")&&(F("kpiLatency").textContent=i.power?`${j.t90Ms.toFixed(1)} ms`:"\u5F85\u673A"),F("kpiCurrent")&&(F("kpiCurrent").textContent=`${Math.max(W.motorCurrentA,L.motorCurrentA).toFixed(3)} A`),F("kpiRpm")&&(F("kpiRpm").textContent=`${Math.max(W.wormRpm,L.wormRpm)} RPM`),F("kpiSector")&&(F("kpiSector").textContent=`${L.sectorAngleDeg.toFixed(1)}\xB0`),F("kpiDuty")&&(F("kpiDuty").textContent=`${L.pushbackDutyPct}% \xB7 ${L.springEnergyMj.toFixed(1)} mJ`),F("stickReadout")){let B=Math.round(Math.hypot(i.sticks.lx,i.sticks.ly)*24),Q=Math.round(Math.hypot(i.sticks.rx,i.sticks.ry)*24);F("stickReadout").textContent=`L ${B}\xB0 / R ${Q}\xB0`}if(i.active_module==="B"&&F("jointStateList")){let B=[["L2",`${W.deg.toFixed(1)}\xB0`],["R2",`${L.deg.toFixed(1)}\xB0`],["L3",`${Math.round(i.sticks.lx*100)},${Math.round(i.sticks.ly*100)}%`],["R3",`${Math.round(i.sticks.rx*100)},${Math.round(i.sticks.ry*100)}%`],["\u7206\u70B8",`${Math.round(i.exploded_ratio*100)}%`],["\u5256\u5207",i.clip_plane.axis==="off"?"OFF":`${i.clip_plane.axis.toUpperCase()}${i.clip_plane.pos_mm}`]];F("jointStateList").innerHTML=B.map(([Q,ye])=>`<div class="joint-pill"><span>${Q}</span><strong>${ye}</strong></div>`).join("")}if(F("simKpiStress")&&(F("simKpiStress").textContent=`${j.rootStressMpa.toFixed(2)} MPa`,F("simKpiStress").className=`kpi-val ${j.isOverload?"danger":"hot"}`),F("simKpiSF")&&(F("simKpiSF").textContent=`${j.fatigueSF.toFixed(2)} ${j.fatigueSF>=2?"PASS":"FAIL"}`,F("simKpiSF").className=`kpi-val ${j.fatigueSF>=2?"ok":"danger"}`),F("simKpiStaticSF")&&(F("simKpiStaticSF").textContent=`${j.staticSF.toFixed(2)}`),F("simKpiT90")&&(F("simKpiT90").textContent=`${j.t90Ms.toFixed(1)} ms`,F("simKpiT90").className=`kpi-val ${j.t90Ms<=40?"ok":"danger"}`),F("simKpiThrust")&&(F("simKpiThrust").textContent=`${j.lorentzThrustN.toFixed(2)} N`),F("simKpiTemp")&&(F("simKpiTemp").textContent=`${j.tempRiseC.toFixed(1)} \xB0C`,F("simKpiTemp").className=`kpi-val ${j.vcaThermalAlarm?"danger":""}`),i.active_module==="A")Ud(F("fxChart"),i),kd(F("stickChart"),i.sticks,i.power);else if(i.active_module==="C")Bd(F("stepChart"),i),Od(F("vcaFrfChart"),i);else if(i.active_module==="D"){let Q=er().tracks[i.toolpath_track];zd(F("toolpathCanvas"),Q,{layerIdx:i.toolpath_layer,progress:i.toolpath_progress}),F("tpProgSlider")&&i.toolpath_playing&&(F("tpProgSlider").value=String(Math.round(i.toolpath_progress*100)),F("tpProgVal")&&(F("tpProgVal").textContent=`${Math.round(i.toolpath_progress*100)}%`))}}requestAnimationFrame(Ne)}U(),V(),fe(),requestAnimationFrame(Ne)}ax();})();
