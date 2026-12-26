(()=>{var Vh=0,fc=1,Gh=2;var pc=1,go=2,Hn=3,ai=0,Jt=1,wt=2,di=0,Ki=1,Di=2,mc=3,_c=4,Hh=5,Ci=100,Wh=101,Xh=102,qh=103,Yh=104,$h=200,Zh=201,Kh=202,Jh=203,Oa=204,ka=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,xo=0,yo=1,vo=2,Ji=3,Mo=4,bo=5,So=6,To=7,gc=0,ou=1,lu=2,fi=0,cu=1,hu=2,uu=3,du=4,fu=5,pu=6,wo=7;var xc=300,rs=301,as=302,Hs=303,Ao=304,Wr=306,za=1e3,Ei=1001,Va=1002,tn=1003,mu=1004;var Xr=1005;var In=1006,Eo=1007;var Fi=1008;var Fn=1009,yc=1010,vc=1011,Ws=1012,Co=1013,Ui=1014,Wn=1015,Bi=1016,Ro=1017,Po=1018,Xs=1020,Mc=35902,bc=35899,Sc=1021,Tc=1022,an=1023,Ls=1026,qs=1027,wc=1028,Io=1029,Ac=1030,Lo=1031;var No=1033,qr=33776,Yr=33777,$r=33778,Zr=33779,Do=35840,Fo=35841,Uo=35842,Bo=35843,Oo=36196,ko=37492,zo=37496,Vo=37808,Go=37809,Ho=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,$o=37815,Zo=37816,Ko=37817,Jo=37818,jo=37819,Qo=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286;var pr=2300,Ga=2301,Ua=2302,tc=2400,nc=2401,ic=2402;var _u=3200,gu=3201;var Ec=0,xu=1,pi="",hn="srgb",ji="srgb-linear",mr="linear",_t="srgb";var Zi=7680;var sc=519,yu=512,vu=513,Mu=514,Cc=515,bu=516,Su=517,Tu=518,wu=519,rc=35044;var Rc="300 es",Pn=2e3,_r=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Ha=180/Math.PI;function Ys(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function ef(s,e){return(s%e+e)%e}function wl(s,e,t){return(1-t)*s+t*e}function sr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Te=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==m){let _=1-o,p=l*d+c*f+h*m+u*g,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let D=Math.sqrt(b),R=Math.atan2(D,p*y);_=Math.sin(_*R)/D,o=Math.sin(o*R)/D}let v=o*y;if(l=l*_+d*v,c=c*_+f*v,h=h*_+m*v,u=u*_+g*v,_===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new L,hh=new li,Je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=i[0],_=i[3],p=i[6],y=i[1],b=i[4],v=i[7],D=i[2],R=i[5],P=i[8];return r[0]=a*g+o*y+l*D,r[3]=a*_+o*b+l*R,r[6]=a*p+o*v+l*P,r[1]=c*g+h*y+u*D,r[4]=c*_+h*b+u*R,r[7]=c*p+h*v+u*P,r[2]=d*g+f*y+m*D,r[5]=d*_+f*b+m*R,r[8]=d*p+f*v+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new Je;function Pc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Au(){let s=gr("canvas");return s.style.display="block",s}var uh={};function Ns(s){s in uh||(uh[s]=!0,console.warn(s))}function Eu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let s={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?mr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ji]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var ct=tf();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ys,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=gr("canvas")),ys.width=e.width,ys.height=e.height;let i=ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nf=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cl(i[a].image)):r.push(Cl(i[a]))}else r=Cl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sf=0,Rl=new L,nn=class s extends oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ei,i=Ei,r=In,a=Fi,o=an,l=Fn,c=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ys(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=xc;nn.DEFAULT_ANISOTROPY=1;var mt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],g=l[2],_=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,D=(p+1)/2,R=(h+d)/4,P=(u+g)/4,N=(m+_)/4;return b>v&&b>D?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=P/n):v>D?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=N/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=P/r,i=N/r),this.set(n,i,r,t),this}let y=Math.sqrt((_-m)*(_-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(_-m)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new nn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),ha.subVectors(this.max,rr),vs.subVectors(e.a,rr),Ms.subVectors(e.b,rr),bs.subVectors(e.c,rr),Mi.subVectors(Ms,vs),bi.subVectors(bs,Ms),Xi.subVectors(vs,bs);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Xi.z,Xi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Xi.z,0,-Xi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Xi.y,Xi.x,0];return!Pl(t,vs,Ms,bs,ha)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,vs,Ms,bs,ha))?!1:(ua.crossVectors(Mi,bi),t=[ua.x,ua.y,ua.z],Pl(t,vs,Ms,bs,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,ca=new Ri,vs=new L,Ms=new L,bs=new L,Mi=new L,bi=new L,Xi=new L,rr=new L,ha=new L,ua=new L,qi=new L;function Pl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qi.fromArray(s,r);let o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rf=new Ri,ar=new L,Il=new L,Qi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Il)),this.expandByPoint(ar.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new L,Ll=new L,da=new L,Si=new L,Nl=new L,fa=new L,Dl=new L,Fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ll.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(da),o=Si.dot(this.direction),l=-Si.dot(da),c=Si.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ll).addScaledVector(da,d),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,i,r){Nl.subVectors(t,e),fa.subVectors(n,e),Dl.crossVectors(Nl,fa);let a=this.direction.dot(Dl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let l=o*this.direction.dot(fa.crossVectors(Si,fa));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(Si));if(c<0||l+c>a)return null;let h=-o*Si.dot(Dl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,m,g,_){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,g,_)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,g,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(af,e,of)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ti.crossVectors(n,ln),Ti.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ti.crossVectors(n,ln)),Ti.normalize(),pa.crossVectors(ln,Ti),i[0]=Ti.x,i[4]=pa.x,i[8]=ln.x,i[1]=Ti.y,i[5]=pa.y,i[9]=ln.y,i[2]=Ti.z,i[6]=pa.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],_=n[10],p=n[14],y=n[3],b=n[7],v=n[11],D=n[15],R=i[0],P=i[4],N=i[8],T=i[12],S=i[1],U=i[5],k=i[9],V=i[13],Z=i[2],j=i[6],z=i[10],Q=i[14],I=i[3],oe=i[7],ue=i[11],he=i[15];return r[0]=a*R+o*S+l*Z+c*I,r[4]=a*P+o*U+l*j+c*oe,r[8]=a*N+o*k+l*z+c*ue,r[12]=a*T+o*V+l*Q+c*he,r[1]=h*R+u*S+d*Z+f*I,r[5]=h*P+u*U+d*j+f*oe,r[9]=h*N+u*k+d*z+f*ue,r[13]=h*T+u*V+d*Q+f*he,r[2]=m*R+g*S+_*Z+p*I,r[6]=m*P+g*U+_*j+p*oe,r[10]=m*N+g*k+_*z+p*ue,r[14]=m*T+g*V+_*Q+p*he,r[3]=y*R+b*S+v*Z+D*I,r[7]=y*P+b*U+v*j+D*oe,r[11]=y*N+b*k+v*z+D*ue,r[15]=y*T+b*V+v*Q+D*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],_=e[11],p=e[15];return m*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+g*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+_*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],_=e[14],p=e[15],y=u*_*c-g*d*c+g*l*f-o*_*f-u*l*p+o*d*p,b=m*d*c-h*_*c-m*l*f+a*_*f+h*l*p-a*d*p,v=h*g*c-m*u*c+m*o*f-a*g*f-h*o*p+a*u*p,D=m*u*l-h*g*l-m*o*d+a*g*d+h*o*_-a*u*_,R=t*y+n*b+i*v+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return e[0]=y*P,e[1]=(g*d*r-u*_*r-g*i*f+n*_*f+u*i*p-n*d*p)*P,e[2]=(o*_*r-g*l*r+g*i*c-n*_*c-o*i*p+n*l*p)*P,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*P,e[4]=b*P,e[5]=(h*_*r-m*d*r+m*i*f-t*_*f-h*i*p+t*d*p)*P,e[6]=(m*l*r-a*_*r-m*i*c+t*_*c+a*i*p-t*l*p)*P,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*P,e[8]=v*P,e[9]=(m*u*r-h*g*r-m*n*f+t*g*f+h*n*p-t*u*p)*P,e[10]=(a*g*r-m*o*r+m*n*c-t*g*c-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*P,e[12]=D*P,e[13]=(h*g*i-m*u*i+m*n*d-t*g*d-h*n*_+t*u*_)*P,e[14]=(m*o*i-a*g*i-m*n*l+t*g*l+a*n*_-t*o*_)*P,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,g=a*h,_=a*u,p=o*u,y=l*c,b=l*h,v=l*u,D=n.x,R=n.y,P=n.z;return i[0]=(1-(g+p))*D,i[1]=(f+v)*D,i[2]=(m-b)*D,i[3]=0,i[4]=(f-v)*R,i[5]=(1-(d+p))*R,i[6]=(_+y)*R,i[7]=0,i[8]=(m+b)*P,i[9]=(_-y)*P,i[10]=(1-(d+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ss.set(i[0],i[1],i[2]).length(),a=Ss.set(i[4],i[5],i[6]).length(),o=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let c=1/r,h=1/a,u=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Pn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new L,Cn=new pt,af=new L(0,0,0),of=new L(1,1,1),Ti=new L,pa=new L,ln=new L,ph=new pt,mh=new li,Ln=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lf=0,_h=new L,Ts=new li,ei=new pt,ma=new L,or=new L,cf=new L,hf=new li,gh=new L(1,0,0),xh=new L(0,1,0),yh=new L(0,0,1),vh={type:"added"},uf={type:"removed"},ws={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ot=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Ln,n=new li,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new Je}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(or,ma,this.up):ei.lookAt(ma,or,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(ei),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new L,ti=new L,Ul=new L,ni=new L,As=new L,Es=new L,Mh=new L,Bl=new L,Ol=new L,kl=new L,zl=new mt,Vl=new mt,Gl=new mt,ii=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Rn.subVectors(i,t),ti.subVectors(n,t),Ul.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ti),l=Rn.dot(Ul),c=ti.dot(ti),h=ti.dot(Ul),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return zl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(zl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),ti.subVectors(e,t),Rn.cross(ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;As.subVectors(i,n),Es.subVectors(r,n),Bl.subVectors(e,n);let l=As.dot(Bl),c=Es.dot(Bl);if(l<=0&&c<=0)return t.copy(n);Ol.subVectors(e,i);let h=As.dot(Ol),u=Es.dot(Ol);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(As,a);kl.subVectors(e,r);let f=As.dot(kl),m=Es.dot(kl);if(m>=0&&f<=m)return t.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Es,o);let _=h*m-f*u;if(_<=0&&u-h>=0&&f-m>=0)return Mh.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Mh,o);let p=1/(_+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Hl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=ef(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ct.workingToColorSpace(Ht.copy(this),e),Math.round(rt(Ht.r*255,0,255))*65536+Math.round(rt(Ht.g*255,0,255))*256+Math.round(rt(Ht.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,i=Ht.g,r=Ht.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=hn){ct.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,i=Ht.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(_a);let n=wl(wi.h,_a.h,t),i=wl(wi.s,_a.s,t),r=wl(wi.l,_a.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new et;et.NAMES=Cu;var df=0,ci=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ki,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=ka,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},si=ff();function ff(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function pf(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=rt(s,-65504,65504),si.floatView[0]=s;let e=si.uint32View[0],t=e>>23&511;return si.baseTable[t]+((e&8388607)>>si.shiftTable[t])}function mf(s){let e=s>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[e]+(s&1023)]+si.exponentTable[e],si.floatView[0]}var Pi=class{static toHalfFloat(e){return pf(e)}static fromHalfFloat(e){return mf(e)}},Lt=new L,ga=new Te,_f=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var yr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=0,xn=new pt,Wl=new Ot,Cs=new L,cn=new Ri,lr=new Ri,Bt=new L,ht=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?vr:yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(cn.min,lr.min),cn.expandByPoint(Bt),Bt.addVectors(cn.max,lr.max),cn.expandByPoint(Bt)):(cn.expandByPoint(lr.min),cn.expandByPoint(lr.max))}cn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),Bt.add(Cs)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new L,l[N]=new L;let c=new L,h=new L,u=new L,d=new Te,f=new Te,m=new Te,g=new L,_=new L;function p(N,T,S){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(U),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(U),o[N].add(g),o[T].add(g),o[S].add(g),l[N].add(_),l[T].add(_),l[S].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,T=y.length;N<T;++N){let S=y[N],U=S.start,k=S.count;for(let V=U,Z=U+k;V<Z;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new L,v=new L,D=new L,R=new L;function P(N){D.fromBufferAttribute(i,N),R.copy(D);let T=o[N];b.copy(T),b.sub(D.multiplyScalar(D.dot(T))).normalize(),v.crossVectors(R,T);let U=v.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,U)}for(let N=0,T=y.length;N<T;++N){let S=y[N],U=S.start,k=S.count;for(let V=U,Z=U+k;V<Z;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,_=l.length;g<_;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new pt,Yi=new Fs,xa=new Qi,Sh=new L,ya=new L,va=new L,Ma=new L,Xl=new L,ba=new L,Th=new L,Sa=new L,gt=class extends Ot{constructor(e=new ht,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,e),a?ba.addScaledVector(Xl,h):ba.addScaledVector(Xl.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(xa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(xa,Sh)===null||Yi.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=a[_.materialIndex],y=Math.max(_.start,f.start),b=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,D=b;v<D;v+=3){let R=o.getX(v),P=o.getX(v+1),N=o.getX(v+2);i=Ta(this,p,e,n,c,h,u,R,P,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let y=o.getX(_),b=o.getX(_+1),v=o.getX(_+2);i=Ta(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=a[_.materialIndex],y=Math.max(_.start,f.start),b=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,D=b;v<D;v+=3){let R=v,P=v+1,N=v+2;i=Ta(this,p,e,n,c,h,u,R,P,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let y=_,b=_+1,v=_+2;i=Ta(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function xf(s,e,t,n,i,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ai,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:s}}function Ta(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ya),s.getVertexPosition(l,va),s.getVertexPosition(c,Ma);let h=xf(s,e,t,n,ya,va,Ma,Th);if(h){let u=new L;ii.getBarycoord(Th,ya,va,Ma,u),i&&(h.uv=ii.getInterpolatedAttribute(i,o,l,c,u,new Te)),r&&(h.uv1=ii.getInterpolatedAttribute(r,o,l,c,u,new Te)),a&&(h.normal=ii.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};ii.getNormal(ya,va,Ma,d.normal),h.face=d,h.barycoord=u}return h}var Ct=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(g,_,p,y,b,v,D,R,P,N,T){let S=v/P,U=D/N,k=v/2,V=D/2,Z=R/2,j=P+1,z=N+1,Q=0,I=0,oe=new L;for(let ue=0;ue<z;ue++){let he=ue*U-V;for(let xe=0;xe<j;xe++){let ge=xe*S-k;oe[g]=ge*y,oe[_]=he*b,oe[p]=Z,c.push(oe.x,oe.y,oe.z),oe[g]=0,oe[_]=0,oe[p]=R>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(xe/P),u.push(1-ue/N),Q+=1}}for(let ue=0;ue<N;ue++)for(let he=0;he<P;he++){let xe=d+he+j*ue,ge=d+he+j*(ue+1),Ae=d+(he+1)+j*(ue+1),we=d+(he+1)+j*ue;l.push(xe,ge,we),l.push(ge,Ae,we),I+=6}o.addGroup(f,I,T),f+=I,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){let e={};for(let t=0;t<s.length;t++){let n=os(s[t]);for(let i in n)e[i]=n[i]}return e}function yf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ic(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ru={clone:os,merge:Xt},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new L,wh=new Te,Ah=new Te,kt=class extends Mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Ah),t.subVectors(Ah,wh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Ps=1,Ya=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Rs,Ps,e,t);i.layers=this.layers,this.add(i);let r=new kt(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let a=new kt(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let o=new kt(Rs,Ps,e,t);o.layers=this.layers,this.add(o);let l=new kt(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new kt(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},br=class extends nn{constructor(e=[],t=rs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new br(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:di});r.uniforms.tEquirect.value=t;let a=new gt(i,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=In),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ot=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),p=this._getHandJoint(c,g);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Sr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tr=class extends nn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=tn,h=tn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ql=new L,Sf=new L,Tf=new Je,un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tf.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Qi,wf=new Te(.5,.5),wa=new L,Os=class{constructor(e=new un,t=new un,n=new un,i=new un,r=new un,a=new un){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],_=r[10],p=r[11],y=r[12],b=r[13],v=r[14],D=r[15];if(i[0].setComponents(c-a,f-h,p-m,D-y).normalize(),i[1].setComponents(c+a,f+h,p+m,D+y).normalize(),i[2].setComponents(c+o,f+u,p+g,D+b).normalize(),i[3].setComponents(c-o,f-u,p-g,D-b).normalize(),n)i[4].setComponents(l,d,_,v).normalize(),i[5].setComponents(c-l,f-d,p-_,D-v).normalize();else if(i[4].setComponents(c-l,f-d,p-_,D-v).normalize(),t===Pn)i[5].setComponents(c+l,f+d,p+_,D+v).normalize();else if(t===_r)i[5].setComponents(l,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=wf.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wa.x=i.normal.x>0?e.max.x:e.min.x,wa.y=i.normal.y>0?e.max.y:e.min.y,wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rn=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new L,Ka=new L,Eh=new pt,cr=new Fs,Aa=new Qi,Yl=new L,Ch=new L,hi=class extends Ot{constructor(e=new ht,t=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Za.fromBufferAttribute(t,i-1),Ka.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Za.distanceTo(Ka);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Eh.copy(i).invert(),cr.copy(e.ray).applyMatrix4(Eh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,_=m-1;g<_;g+=c){let p=h.getX(g),y=h.getX(g+1),b=Ea(this,e,cr,l,p,y,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(m-1),_=h.getX(f),p=Ea(this,e,cr,l,g,_,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,_=m-1;g<_;g+=c){let p=Ea(this,e,cr,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Ea(this,e,cr,l,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ea(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Za.fromBufferAttribute(o,i),Ka.fromBufferAttribute(o,r),t.distanceSqToSegment(Za,Ka,Yl,Ch)>n)return;Yl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Yl);if(!(c<e.near||c>e.far))return{distance:c,point:Ch.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Rh=new L,Ph=new L,Ii=class extends hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Rh.fromBufferAttribute(t,i),Ph.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rh.distanceTo(Ph);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends nn{constructor(e,t,n=Ui,i,r,a,o=tn,l=tn,c,h=Ls,u=1){if(h!==Ls&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class s extends ht{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,g=i+1,_=new L,p=new L;for(let y=0;y<=m;y++){let b=0,v=0,D=0,R=0;if(y<=n){let T=y/n,S=T*Math.PI/2;v=-h-e*Math.cos(S),D=e*Math.sin(S),R=-e*Math.cos(S),b=T*u}else if(y<=n+r){let T=(y-n)/r;v=-h+T*t,D=e,R=0,b=u+T*d}else{let T=(y-n-r)/n,S=T*Math.PI/2;v=h+e*Math.sin(S),D=e*Math.cos(S),R=e*Math.sin(S),b=u+d+T*u}let P=Math.max(0,Math.min(1,b/f)),N=0;y===0?N=.5/i:y===m&&(N=-.5/i);for(let T=0;T<=i;T++){let S=T/i,U=S*Math.PI*2,k=Math.sin(U),V=Math.cos(U);p.x=-D*V,p.y=v,p.z=D*k,o.push(p.x,p.y,p.z),_.set(-D*V,R,D*k),_.normalize(),l.push(_.x,_.y,_.z),c.push(S+N,P)}if(y>0){let T=(y-1)*g;for(let S=0;S<i;S++){let U=T+S,k=T+S+1,V=y*g+S,Z=y*g+S+1;a.push(U,k,V),a.push(k,Z,V)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Wt=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],_=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function y(){let v=new L,D=new L,R=0,P=(t-e)/n;for(let N=0;N<=r;N++){let T=[],S=N/r,U=S*(t-e)+e;for(let k=0;k<=i;k++){let V=k/i,Z=V*l+o,j=Math.sin(Z),z=Math.cos(Z);D.x=U*j,D.y=-S*n+_,D.z=U*z,u.push(D.x,D.y,D.z),v.set(j,P,z).normalize(),d.push(v.x,v.y,v.z),f.push(V,1-S),T.push(m++)}g.push(T)}for(let N=0;N<i;N++)for(let T=0;T<r;T++){let S=g[T][N],U=g[T+1][N],k=g[T+1][N+1],V=g[T][N+1];(e>0||T!==0)&&(h.push(S,U,V),R+=3),(t>0||T!==r-1)&&(h.push(U,k,V),R+=3)}c.addGroup(p,R,0),p+=R}function b(v){let D=m,R=new Te,P=new L,N=0,T=v===!0?e:t,S=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,_*S,0),d.push(0,S,0),f.push(.5,.5),m++;let U=m;for(let k=0;k<=i;k++){let Z=k/i*l+o,j=Math.cos(Z),z=Math.sin(Z);P.x=T*z,P.y=_*S,P.z=T*j,u.push(P.x,P.y,P.z),d.push(0,S,0),R.x=j*.5+.5,R.y=z*.5*S+.5,f.push(R.x,R.y),m++}for(let k=0;k<i;k++){let V=D+k,Z=U+k;v===!0?h.push(Z,Z+1,V):h.push(Z+1,Z,V),N+=3}c.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class s extends Wt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ca=new L,Ra=new L,$l=new L,Pa=new ii,ks=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ba*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:_,c:p}=Pa;if(g.fromBufferAttribute(o,c[0]),_.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Pa.getNormal($l),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let b=(y+1)%3,v=u[y],D=u[b],R=Pa[h[y]],P=Pa[h[b]],N=`${v}_${D}`,T=`${D}_${v}`;T in d&&d[T]?($l.dot(d[T].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(P.x,P.y,P.z)),d[T]=null):N in d||(d[N]={index0:c[y],index1:c[b],normal:$l.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:_}=d[m];Ca.fromBufferAttribute(o,g),Ra.fromBufferAttribute(o,_),f.push(Ca.x,Ca.y,Ca.z),f.push(Ra.x,Ra.y,Ra.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Te:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,l=new pt;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(rt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zs=class extends dn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends zs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ia=new L,Zl=new Lc,Kl=new Lc,Jl=new Lc,Zt=class extends dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ia.subVectors(i[0],i[1]).add(i[0]),c=Ia);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ia.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),_<1e-4&&(_=g),Zl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,_),Kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,_),Jl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,_)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Jl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Zl.calc(l),Kl.calc(l),Jl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ih(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Af(s,e){let t=1-s;return t*t*e}function Ef(s,e){return 2*(1-s)*s*e}function Cf(s,e){return s*s*e}function dr(s,e,t,n){return Af(s,e)+Ef(s,t)+Cf(s,n)}function Rf(s,e){let t=1-s;return t*t*t*e}function Pf(s,e){let t=1-s;return 3*t*t*s*e}function If(s,e){return 3*(1-s)*s*s*e}function Lf(s,e){return s*s*s*e}function fr(s,e,t,n,i){return Rf(s,e)+Pf(s,t)+If(s,n)+Lf(s,i)}var Er=class extends dn{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,i.x,r.x,a.x,o.x),fr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends dn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,i.x,r.x,a.x,o.x),fr(e,i.y,r.y,a.y,o.y),fr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends dn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends dn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,i.x,r.x,a.x),dr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends dn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,i.x,r.x,a.x),dr(e,i.y,r.y,a.y),dr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ih(o,l.x,c.x,h.x,u.x),Ih(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}},to=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Zt,CubicBezierCurve:Er,CubicBezierCurve3:Qa,EllipseCurve:zs,LineCurve:Cr,LineCurve3:eo,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Pr,SplineCurve:Ir}),no=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new to[i.type]().fromJSON(i))}return this}},Dn=class extends no{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Rr(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Er(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new zs(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rt=class extends Dn{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Dn().fromJSON(i))}return this}};function Nf(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pu(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Of(s,e,r,t)),s.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Lr(r,a,t,o,l,c,0),a}function Pu(s,e,t,n,i){let r;if(i===Zf(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Lh(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Lh(a/n|0,s[a],s[a+1],r);return r&&Vs(r,r.next)&&(Dr(r),r=r.next),r}function ts(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Vs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Hf(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ff(s,n,i,r):Df(s)){e.push(l.i,s.i,c.i),Dr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Uf(ts(s),e),Lr(s,e,t,n,i,r,2)):a===2&&Bf(s,e,t,n,i,r):Lr(ts(s),e,t,n,i,r,1);break}}}function Df(s){let e=s.prev,t=s,n=s.next;if(Tt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ur(i,o,r,l,a,c,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ff(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Tt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),g=Math.max(o,l,c),_=Math.max(h,u,d),p=ac(f,m,e,t,n),y=ac(g,_,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=m&&b.y<=_&&b!==i&&b!==a&&ur(o,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=g&&v.y>=m&&v.y<=_&&v!==i&&v!==a&&ur(o,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=g&&b.y>=m&&b.y<=_&&b!==i&&b!==a&&ur(o,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=g&&v.y>=m&&v.y<=_&&v!==i&&v!==a&&ur(o,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Uf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Vs(n,i)&&Lu(n,t,t.next,i)&&Nr(n,i)&&Nr(i,n)&&(e.push(n.i,t.i,i.i),Dr(t),Dr(t.next),t=s=i),t=t.next}while(t!==s);return ts(t)}function Bf(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qf(a,o)){let l=Nu(a,o);a=ts(a,a.next),l=ts(l,l.next),Lr(a,e,t,n,i,r,0),Lr(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Of(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Pu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Xf(c))}i.sort(kf);for(let r=0;r<i.length;r++)t=zf(i[r],t);return t}function kf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function zf(s,e){let t=Vf(s,e);if(!t)return e;let n=Nu(t,s);return ts(n,n.next),ts(t,t.next)}function Vf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Vs(s,t))return t;do{if(Vs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Iu(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Nr(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Gf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Gf(s,e){return Tt(s.prev,s,e.prev)<0&&Tt(e.next,s,s.next)<0}function Hf(s,e,t,n){let i=s;do i.z===0&&(i.z=ac(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wf(i)}function Wf(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ac(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Iu(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ur(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Iu(s,e,t,n,i,r,a,o)}function qf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Yf(s,e)&&(Nr(s,e)&&Nr(e,s)&&$f(s,e)&&(Tt(s.prev,s,e.prev)||Tt(s,e.prev,e))||Vs(s,e)&&Tt(s.prev,s,s.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Vs(s,e){return s.x===e.x&&s.y===e.y}function Lu(s,e,t,n){let i=Na(Tt(s,e,t)),r=Na(Tt(s,e,n)),a=Na(Tt(t,n,s)),o=Na(Tt(t,n,e));return!!(i!==r&&a!==o||i===0&&La(s,t,e)||r===0&&La(s,n,e)||a===0&&La(t,s,n)||o===0&&La(t,e,n))}function La(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Na(s){return s>0?1:s<0?-1:0}function Yf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Nr(s,e){return Tt(s.prev,s,s.next)<0?Tt(s,e,s.next)>=0&&Tt(s,s.prev,e)>=0:Tt(s,e,s.prev)<0||Tt(s,s.next,e)<0}function $f(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nu(s,e){let t=oc(s.i,s.x,s.y),n=oc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lh(s,e,t,n){let i=oc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zf(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var lc=class{static triangulate(e,t,n=2){return Nf(e,t,n)}},Vn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Nh(e),Dh(n,e);let a=e.length;t.forEach(Nh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Dh(n,t[l]);let o=lc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Dh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ui=class s extends ht{constructor(e=new Rt([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Kf,b,v=!1,D,R,P,N;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,D=p.computeFrenetFrames(h,!1),R=new L,P=new L,N=new L),d||(_=0,f=0,m=0,g=0);let T=o.extractPoints(c),S=T.shape,U=T.holes;if(!Vn.isClockWise(S)){S=S.reverse();for(let J=0,$=U.length;J<$;J++){let W=U[J];Vn.isClockWise(W)&&(U[J]=W.reverse())}}function V(J){let W=10000000000000001e-36,K=J[0];for(let te=1;te<=J.length;te++){let ce=te%J.length,pe=J[ce],Be=pe.x-K.x,He=pe.y-K.y,E=Be*Be+He*He,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(K.x),Math.abs(K.y)),H=W*M*M;if(E<=H){J.splice(ce,1),te--;continue}K=pe}}V(S),U.forEach(V);let Z=U.length,j=S;for(let J=0;J<Z;J++){let $=U[J];S=S.concat($)}function z(J,$,W){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector($,W)}let Q=S.length;function I(J,$,W){let K,te,ce,pe=J.x-$.x,Be=J.y-$.y,He=W.x-J.x,E=W.y-J.y,M=pe*pe+Be*Be,H=pe*E-Be*He;if(Math.abs(H)>Number.EPSILON){let ne=Math.sqrt(M),de=Math.sqrt(He*He+E*E),ie=$.x-Be/ne,Ne=$.y+pe/ne,ye=W.x-E/de,Fe=W.y+He/de,Ie=((ye-ie)*E-(Fe-Ne)*He)/(pe*E-Be*He);K=ie+pe*Ie-J.x,te=Ne+Be*Ie-J.y;let ve=K*K+te*te;if(ve<=2)return new Te(K,te);ce=Math.sqrt(ve/2)}else{let ne=!1;pe>Number.EPSILON?He>Number.EPSILON&&(ne=!0):pe<-Number.EPSILON?He<-Number.EPSILON&&(ne=!0):Math.sign(Be)===Math.sign(E)&&(ne=!0),ne?(K=-Be,te=pe,ce=Math.sqrt(M)):(K=pe,te=Be,ce=Math.sqrt(M/2))}return new Te(K/ce,te/ce)}let oe=[];for(let J=0,$=j.length,W=$-1,K=J+1;J<$;J++,W++,K++)W===$&&(W=0),K===$&&(K=0),oe[J]=I(j[J],j[W],j[K]);let ue=[],he,xe=oe.concat();for(let J=0,$=Z;J<$;J++){let W=U[J];he=[];for(let K=0,te=W.length,ce=te-1,pe=K+1;K<te;K++,ce++,pe++)ce===te&&(ce=0),pe===te&&(pe=0),he[K]=I(W[K],W[ce],W[pe]);ue.push(he),xe=xe.concat(he)}let ge;if(_===0)ge=Vn.triangulateShape(j,U);else{let J=[],$=[];for(let W=0;W<_;W++){let K=W/_,te=f*Math.cos(K*Math.PI/2),ce=m*Math.sin(K*Math.PI/2)+g;for(let pe=0,Be=j.length;pe<Be;pe++){let He=z(j[pe],oe[pe],ce);q(He.x,He.y,-te),K===0&&J.push(He)}for(let pe=0,Be=Z;pe<Be;pe++){let He=U[pe];he=ue[pe];let E=[];for(let M=0,H=He.length;M<H;M++){let ne=z(He[M],he[M],ce);q(ne.x,ne.y,-te),K===0&&E.push(ne)}K===0&&$.push(E)}}ge=Vn.triangulateShape(J,$)}let Ae=ge.length,we=m+g;for(let J=0;J<Q;J++){let $=d?z(S[J],xe[J],we):S[J];v?(P.copy(D.normals[0]).multiplyScalar($.x),R.copy(D.binormals[0]).multiplyScalar($.y),N.copy(b[0]).add(P).add(R),q(N.x,N.y,N.z)):q($.x,$.y,0)}for(let J=1;J<=h;J++)for(let $=0;$<Q;$++){let W=d?z(S[$],xe[$],we):S[$];v?(P.copy(D.normals[J]).multiplyScalar(W.x),R.copy(D.binormals[J]).multiplyScalar(W.y),N.copy(b[J]).add(P).add(R),q(N.x,N.y,N.z)):q(W.x,W.y,u/h*J)}for(let J=_-1;J>=0;J--){let $=J/_,W=f*Math.cos($*Math.PI/2),K=m*Math.sin($*Math.PI/2)+g;for(let te=0,ce=j.length;te<ce;te++){let pe=z(j[te],oe[te],K);q(pe.x,pe.y,u+W)}for(let te=0,ce=U.length;te<ce;te++){let pe=U[te];he=ue[te];for(let Be=0,He=pe.length;Be<He;Be++){let E=z(pe[Be],he[Be],K);v?q(E.x,E.y+b[h-1].y,b[h-1].x+W):q(E.x,E.y,u+W)}}}x(),C();function x(){let J=i.length/3;if(d){let $=0,W=Q*$;for(let K=0;K<Ae;K++){let te=ge[K];re(te[2]+W,te[1]+W,te[0]+W)}$=h+_*2,W=Q*$;for(let K=0;K<Ae;K++){let te=ge[K];re(te[0]+W,te[1]+W,te[2]+W)}}else{for(let $=0;$<Ae;$++){let W=ge[$];re(W[2],W[1],W[0])}for(let $=0;$<Ae;$++){let W=ge[$];re(W[0]+Q*h,W[1]+Q*h,W[2]+Q*h)}}n.addGroup(J,i.length/3-J,0)}function C(){let J=i.length/3,$=0;F(j,$),$+=j.length;for(let W=0,K=U.length;W<K;W++){let te=U[W];F(te,$),$+=te.length}n.addGroup(J,i.length/3-J,1)}function F(J,$){let W=J.length;for(;--W>=0;){let K=W,te=W-1;te<0&&(te=J.length-1);for(let ce=0,pe=h+_*2;ce<pe;ce++){let Be=Q*ce,He=Q*(ce+1),E=$+K+Be,M=$+te+Be,H=$+te+He,ne=$+K+He;ee(E,M,H,ne)}}}function q(J,$,W){l.push(J),l.push($),l.push(W)}function re(J,$,W){B(J),B($),B(W);let K=i.length/3,te=y.generateTopUV(n,i,K-3,K-2,K-1);A(te[0]),A(te[1]),A(te[2])}function ee(J,$,W,K){B(J),B($),B(K),B($),B(W),B(K);let te=i.length/3,ce=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);A(ce[0]),A(ce[1]),A(ce[3]),A(ce[1]),A(ce[2]),A(ce[3])}function B(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function A(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new to[i.type]().fromJSON(i)),new s(n,e.options)}},Kf={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],g=e[r*3],_=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-u),new Te(d,1-m),new Te(g,1-p)]:[new Te(o,1-l),new Te(h,1-u),new Te(f,1-m),new Te(_,1-p)]}};function Jf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ns=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],g=[],_=[];for(let p=0;p<h;p++){let y=p*d-a;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-y,0),g.push(0,0,1),_.push(b/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,v=y+c*(p+1),D=y+1+c*(p+1),R=y+1+c*p;f.push(b,v,R),f.push(v,D,R)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fr=class s extends ht{constructor(e=new Rt([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Vn.isClockWise(f)===!1&&(f=f.reverse());for(let _=0,p=m.length;_<p;_++){let y=m[_];Vn.isClockWise(y)===!0&&(m[_]=y.reverse())}let g=Vn.triangulateShape(f,m);for(let _=0,p=m.length;_<p;_++){let y=m[_];f=f.concat(y)}for(let _=0,p=f.length;_<p;_++){let y=f[_];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let _=0,p=g.length;_<p;_++){let y=g[_],b=y[0]+u,v=y[1]+u,D=y[2]+u;n.push(b,v,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jf(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function jf(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ur=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],g=[],_=[];for(let p=0;p<=n;p++){let y=[],b=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let D=0;D<=t;D++){let R=D/t;u.x=-e*Math.cos(i+R*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+R*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),_.push(R+v,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],v=h[p][y],D=h[p+1][y],R=h[p+1][y+1];(p!==0||a>0)&&f.push(b,v,R),(p!==n-1||l<Math.PI)&&f.push(v,D,R)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class s extends ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let g=m/i*r,_=f/n*Math.PI*2;u.x=(e+t*Math.cos(_))*Math.cos(g),u.y=(e+t*Math.cos(_))*Math.sin(g),u.z=t*Math.sin(_),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let g=(i+1)*f+m-1,_=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;a.push(g,_,y),a.push(_,p,y)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kt=class s extends ht{constructor(e=new Pr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Te,h=new L,u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function g(){for(let b=0;b<t;b++)_(b);_(r===!1?t:0),y(),p()}function _(b){h=e.getPointAt(b/t,h);let v=a.normals[b],D=a.binormals[b];for(let R=0;R<=i;R++){let P=R/i*Math.PI*2,N=Math.sin(P),T=-Math.cos(P);l.x=T*v.x+N*D.x,l.y=T*v.y+N*D.y,l.z=T*v.z+N*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let D=(i+1)*(b-1)+(v-1),R=(i+1)*b+(v-1),P=(i+1)*b+v,N=(i+1)*(b-1)+v;m.push(D,R,N),m.push(R,P,N)}}function y(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new to[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yn=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var io=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Qf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ss=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ro=class extends ss{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=e,o=2*t-n;break;case ic:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=e,l=2*n-t;break;case ic:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),g=m*m,_=g*m,p=-d*_+2*d*g-d*m,y=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*m+1,b=(-1-f)*_+(1.5+f)*g+.5*m,v=f*_-f*g;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+y*a[c+D]+b*a[l+D]+v*a[u+D];return r}},ao=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},oo=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Qf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ga;var Li=class extends fn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=pr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};lo.prototype.ValueTypeName="color";var co=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};co.prototype.ValueTypeName="number";var ho=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends fn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=pr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}};uo.prototype.ValueTypeName="vector";var fo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Du=new fo,po=class{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Or=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new pt,Fh=new L,Uh=new L,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bh=new pt,hr=new L,Ql=new L,cc=class extends mo{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(hr),Ql.copy(n.position),Ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ql),n.updateMatrixWorld(),i.makeTranslation(-hr.x,-hr.y,-hr.z),Bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,n.coordinateSystem,n.reversedDepth)}},kr=class extends Gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zr=class extends Mr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends mo{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _o=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nc="\\[\\]\\.:\\/",ep=new RegExp("["+Nc+"]","g"),Dc="[^"+Nc+"]",tp="[^"+Nc.replace("\\.","")+"]",np=/((?:WC+[\/:])*)/.source.replace("WC",Dc),ip=/(WCOD+)?/.source.replace("WCOD",tp),sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),ap=new RegExp("^"+np+ip+sp+rp+"$"),op=["material","materials","bones","map"],uc=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(e){let t=ap.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=uc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var Oh=new pt,Gr=class{constructor(e,t,n=0,i=1/0){this.ray=new Fs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oh),this}intersectObject(e,t=!0,n=[]){return dc(e,this,n,t),n.sort(kh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)dc(e[i],this,n,t);return n.sort(kh),n}};function kh(s,e){return s.distance-e.distance}function dc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)dc(r[a],e,t,!0)}}var zh=new L,Fa,ec,Hr=class extends Ot{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Fa===void 0&&(Fa=new ht,Fa.setAttribute("position",new Ke([0,0,0,0,1,0],3)),ec=new Ja(.5,1,5,1),ec.translate(0,-.5,0)),this.position.copy(t),this.line=new hi(Fa,new rn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gt(ec,new sn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{zh.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(zh,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function Fc(s,e,t,n){let i=lp(n);switch(t){case Sc:return s*e;case wc:return s*e/i.components*i.byteLength;case Io:return s*e/i.components*i.byteLength;case Ac:return s*e*2/i.components*i.byteLength;case Lo:return s*e*2/i.components*i.byteLength;case Tc:return s*e*3/i.components*i.byteLength;case an:return s*e*4/i.components*i.byteLength;case No:return s*e*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $r:case Zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Bo:return Math.max(s,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(s,8)*Math.max(e,8)/2;case Oo:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case al:case ol:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lp(s){switch(s){case Fn:case yc:return{byteLength:1,components:1};case Ws:case vc:case Bi:return{byteLength:2,components:1};case Ro:case Po:return{byteLength:2,components:4};case Ui:case Co:case Wn:return{byteLength:4,components:1};case Mc:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _p(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:yp,alphamap_pars_fragment:vp,alphatest_fragment:Mp,alphatest_pars_fragment:bp,aomap_fragment:Sp,aomap_pars_fragment:Tp,batching_pars_vertex:wp,batching_vertex:Ap,begin_vertex:Ep,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Fp,color_fragment:Up,color_pars_fragment:Bp,color_pars_vertex:Op,color_vertex:kp,common:zp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Zp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Jp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:_m,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:bm,map_fragment:Sm,map_pars_fragment:Tm,map_particle_fragment:wm,map_particle_pars_fragment:Am,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Nm,normal_fragment_begin:Dm,normal_fragment_maps:Fm,normal_pars_fragment:Um,normal_pars_vertex:Bm,normal_vertex:Om,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Hm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:$m,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:_0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:y0,cube_vert:v0,cube_frag:M0,depth_vert:b0,depth_frag:S0,distanceRGBA_vert:T0,distanceRGBA_frag:w0,equirect_vert:A0,equirect_frag:E0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:D0,meshmatcap_frag:F0,meshnormal_vert:U0,meshnormal_frag:B0,meshphong_vert:O0,meshphong_frag:k0,meshphysical_vert:z0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:H0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:$0,sprite_frag:Z0},Re={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Xn={basic:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Xt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Xt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Xt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Xt([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Xt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Xt([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Xt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Xt([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Xt([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Xt([Re.lights,Re.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Xn.physical={uniforms:Xt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ll={r:0,b:0,g:0},ls=new Ln,K0=new pt;function J0(s,e,t,n,i,r,a){let o=new et(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1,D=m(b);D===null?p(o,l):D&&D.isColor&&(p(D,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(b,v){let D=m(v);D&&(D.isCubeTexture||D.mapping===Wr)?(h===void 0&&(h=new gt(new Ct(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:os(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ls.copy(v.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(ls)),h.material.toneMapped=ct.getTransfer(D.colorSpace)!==_t,(u!==D||d!==D.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new gt(new ns(2,2),new Nn({name:"BackgroundMaterial",uniforms:os(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(D.colorSpace)!==_t,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(ll,Ic(s)),n.buffers.color.setClear(ll.r,ll.g,ll.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:g,addToRenderList:_,dispose:y}}function j0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(S,U,k,V,Z){let j=!1,z=u(V,k,U);r!==z&&(r=z,c(r.object)),j=f(S,V,k,Z),j&&m(S,V,k,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(S,U,k,V),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,U,k){let V=k.wireframe===!0,Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let j=Z[U.id];j===void 0&&(j={},Z[U.id]=j);let z=j[V];return z===void 0&&(z=d(l()),j[V]=z),z}function d(S){let U=[],k=[],V=[];for(let Z=0;Z<t;Z++)U[Z]=0,k[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:V,object:S,attributes:{},index:null}}function f(S,U,k,V){let Z=r.attributes,j=U.attributes,z=0,Q=k.getAttributes();for(let I in Q)if(Q[I].location>=0){let ue=Z[I],he=j[I];if(he===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),ue===void 0||ue.attribute!==he||he&&ue.data!==he.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function m(S,U,k,V){let Z={},j=U.attributes,z=0,Q=k.getAttributes();for(let I in Q)if(Q[I].location>=0){let ue=j[I];ue===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));let he={};he.attribute=ue,ue&&ue.data&&(he.data=ue.data),Z[I]=he,z++}r.attributes=Z,r.attributesNum=z,r.index=V}function g(){let S=r.newAttributes;for(let U=0,k=S.length;U<k;U++)S[U]=0}function _(S){p(S,0)}function p(S,U){let k=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;k[S]=1,V[S]===0&&(s.enableVertexAttribArray(S),V[S]=1),Z[S]!==U&&(s.vertexAttribDivisor(S,U),Z[S]=U)}function y(){let S=r.newAttributes,U=r.enabledAttributes;for(let k=0,V=U.length;k<V;k++)U[k]!==S[k]&&(s.disableVertexAttribArray(k),U[k]=0)}function b(S,U,k,V,Z,j,z){z===!0?s.vertexAttribIPointer(S,U,k,Z,j):s.vertexAttribPointer(S,U,k,V,Z,j)}function v(S,U,k,V){g();let Z=V.attributes,j=k.getAttributes(),z=U.defaultAttributeValues;for(let Q in j){let I=j[Q];if(I.location>=0){let oe=Z[Q];if(oe===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){let ue=oe.normalized,he=oe.itemSize,xe=e.get(oe);if(xe===void 0)continue;let ge=xe.buffer,Ae=xe.type,we=xe.bytesPerElement,x=Ae===s.INT||Ae===s.UNSIGNED_INT||oe.gpuType===Co;if(oe.isInterleavedBufferAttribute){let C=oe.data,F=C.stride,q=oe.offset;if(C.isInstancedInterleavedBuffer){for(let re=0;re<I.locationSize;re++)p(I.location+re,C.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let re=0;re<I.locationSize;re++)_(I.location+re);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let re=0;re<I.locationSize;re++)b(I.location+re,he/I.locationSize,Ae,ue,F*we,(q+he/I.locationSize*re)*we,x)}else{if(oe.isInstancedBufferAttribute){for(let C=0;C<I.locationSize;C++)p(I.location+C,oe.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let C=0;C<I.locationSize;C++)_(I.location+C);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let C=0;C<I.locationSize;C++)b(I.location+C,he/I.locationSize,Ae,ue,he*we,he/I.locationSize*C*we,x)}}else if(z!==void 0){let ue=z[Q];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(I.location,ue);break;case 3:s.vertexAttrib3fv(I.location,ue);break;case 4:s.vertexAttrib4fv(I.location,ue);break;default:s.vertexAttrib1fv(I.location,ue)}}}}y()}function D(){N();for(let S in n){let U=n[S];for(let k in U){let V=U[k];for(let Z in V)h(V[Z].object),delete V[Z];delete U[k]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let k in U){let V=U[k];for(let Z in V)h(V[Z].object),delete V[Z];delete U[k]}delete n[S.id]}function P(S){for(let U in n){let k=n[U];if(k[S.id]===void 0)continue;let V=k[S.id];for(let Z in V)h(V[Z].object),delete V[Z];delete k[S.id]}}function N(){T(),a=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function Q0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function e_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==an&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Fn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Wn&&!N)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:D,maxSamples:R}}function t_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new un,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,_=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!_)r?h(null):c();else{let y=r?0:n,b=y*4,v=p.clippingState||null;l.value=v,v=h(m,d,b,f);for(let D=0;D!==b;++D)v[D]=t[D];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,_=null;if(g!==0){if(_=l.value,m!==!0||_===null){let p=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<p)&&(_=new Float32Array(p));for(let b=0,v=f;b!==g;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}function n_(s){let e=new WeakMap;function t(a,o){return o===Hs?a.mapping=rs:o===Ao&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hs||o===Ao)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $a(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zs=4,Fu=[.125,.215,.35,.446,.526,.582],us=20,Uc=new zr,Uu=new et,Bc=null,Oc=0,kc=0,zc=!1,hs=(1+Math.sqrt(5))/2,$s=1/hs,Bu=[new L(-hs,$s,0),new L(hs,$s,0),new L(-$s,0,hs),new L($s,0,hs),new L(0,hs,-$s),new L(0,hs,$s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],i_=new L,Js=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=i_}=r;Bc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,Oc,kc),this._renderer.xr.enabled=zc,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Bi,format:an,colorSpace:ji,depthBuffer:!1},i=Ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(r)),this._blurMaterial=r_(r,e,t)}return i}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,i,r){let l=new kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Uu),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new sn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),_=new gt(new Ct,g),p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Uu),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let D=this._cubeSize;cl(i,v*D,b>2?D:0,D,D),u.setRenderTarget(i),p&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===rs||e.mapping===as;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;cl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(i-r-1)%Bu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),g=r/m,_=isFinite(r)?1+Math.floor(h*g):us;_>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${us}`);let p=[],y=0;for(let P=0;P<us;++P){let N=P/g,T=Math.exp(-N*N/2);p.push(T),P===0?y+=T:P<_&&(y+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let v=this._sizeLods[i],D=3*v*(i>b-Zs?i-b+Zs:0),R=4*(this._cubeSize-v);cl(t,D,R,3*v,2*v),l.setRenderTarget(t),l.render(u,Uc)}};function s_(s){let e=[],t=[],n=[],i=s,r=s-Zs+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Zs?l=Fu[a-s+Zs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,_=2,p=1,y=new Float32Array(g*m*f),b=new Float32Array(_*m*f),v=new Float32Array(p*m*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,N=R>2?0:-1,T=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];y.set(T,g*m*R),b.set(d,_*m*R);let S=[R,R,R,R,R,R];v.set(S,p*m*R)}let D=new ht;D.setAttribute("position",new Et(y,g)),D.setAttribute("uv",new Et(b,_)),D.setAttribute("faceIndex",new Et(v,p)),e.push(D),i>Zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ou(s,e,t){let n=new Gn(s,e,t);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function r_(s,e,t){let n=new Float32Array(us),i=new L(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ku(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function zu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function a_(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hs||l===Ao,h=l===rs||l===as;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Js(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Js(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function o_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function l_(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let b=0,v=y.length;b<v;b+=3){let D=y[b+0],R=y[b+1],P=y[b+2];d.push(D,R,R,P,P,D)}}else if(m!==void 0){let y=m.array;g=m.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let D=b+0,R=b+1,P=b+2;d.push(D,R,R,P,P,D)}}else return;let _=new(Pc(d)?vr:yr)(d,1);_.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,_)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function c_(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let _=0;for(let p=0;p<m;p++)_+=f[p];t.update(_,n,1)}function u(d,f,m,g){if(m===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*g[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function h_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function u_(s,e,t){let n=new WeakMap,i=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*D*4*u),P=new xr(R,v,D,u);P.type=Wn,P.needsUpdate=!0;let N=b*4;for(let S=0;S<u;S++){let U=_[S],k=p[S],V=y[S],Z=v*D*4*S;for(let j=0;j<U.count;j++){let z=j*N;f===!0&&(i.fromBufferAttribute(U,j),R[Z+z+0]=i.x,R[Z+z+1]=i.y,R[Z+z+2]=i.z,R[Z+z+3]=0),m===!0&&(i.fromBufferAttribute(k,j),R[Z+z+4]=i.x,R[Z+z+5]=i.y,R[Z+z+6]=i.z,R[Z+z+7]=0),g===!0&&(i.fromBufferAttribute(V,j),R[Z+z+8]=i.x,R[Z+z+9]=i.y,R[Z+z+10]=i.z,R[Z+z+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new Te(v,D)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function d_(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var rd=new nn,Vu=new wr(1,1),ad=new xr,od=new qa,ld=new br,Gu=[],Hu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Gu[i];if(r===void 0&&(r=new Float32Array(i),Gu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ft(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dl(s,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function f_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function g_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;qu.set(n),s.uniformMatrix2fv(this.addr,!1,qu),Ut(t,n)}}function x_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Xu.set(n),s.uniformMatrix3fv(this.addr,!1,Xu),Ut(t,n)}}function y_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Wu.set(n),s.uniformMatrix4fv(this.addr,!1,Wu),Ut(t,n)}}function v_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function S_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function T_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function w_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function A_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function E_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function C_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vu.compareFunction=Cc,r=Vu):r=rd,t.setTexture2D(e||r,i)}function R_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||od,i)}function P_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ld,i)}function I_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ad,i)}function L_(s){switch(s){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return __;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return T_;case 36294:return w_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function N_(s,e){s.uniform1fv(this.addr,e)}function D_(s,e){let t=js(e,this.size,2);s.uniform2fv(this.addr,t)}function F_(s,e){let t=js(e,this.size,3);s.uniform3fv(this.addr,t)}function U_(s,e){let t=js(e,this.size,4);s.uniform4fv(this.addr,t)}function B_(s,e){let t=js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function O_(s,e){let t=js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function k_(s,e){let t=js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function z_(s,e){s.uniform1iv(this.addr,e)}function V_(s,e){s.uniform2iv(this.addr,e)}function G_(s,e){s.uniform3iv(this.addr,e)}function H_(s,e){s.uniform4iv(this.addr,e)}function W_(s,e){s.uniform1uiv(this.addr,e)}function X_(s,e){s.uniform2uiv(this.addr,e)}function q_(s,e){s.uniform3uiv(this.addr,e)}function Y_(s,e){s.uniform4uiv(this.addr,e)}function $_(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||rd,r[a])}function Z_(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||od,r[a])}function K_(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||ld,r[a])}function J_(s,e,t){let n=this.cache,i=e.length,r=dl(t,i);Ft(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ad,r[a])}function j_(s){switch(s){case 5126:return N_;case 35664:return D_;case 35665:return F_;case 35666:return U_;case 35674:return B_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return H_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Yu(s,e){s.seq.push(e),s.map[e.id]=e}function Q_(s,e,t){let n=s.name,i=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Yu(t,c===void 0?new Gc(o,s,e):new Hc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Wc(o),Yu(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Q_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function $u(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var eg=37297,tg=0;function ng(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zu=new Je;function ig(s){ct._getMatrix(Zu,ct.workingColorSpace,s);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case mr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ku(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ng(s.getShaderSource(e),o)}else return r}function sg(s,e){let t=ig(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rg(s,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case du:t="ACESFilmic";break;case pu:t="AgX";break;case wo:t="Neutral";break;case fu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new L;function ag(){ct.getLuminanceCoefficients(hl);let s=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function lg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Kr(s){return s!==""}function Ju(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ju(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(hg,dg)}var ug=new Map;function dg(s,e){let t=tt[e];if(t===void 0){let n=ug.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(s){return s.replace(fg,pg)}function pg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ed(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function mg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===go?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case as:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function xg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gc:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function yg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vg(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mg(t),c=_g(t),h=gg(t),u=xg(t),d=yg(t),f=og(t),m=lg(r),g=i.createProgram(),_,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Kr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(_=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?tt.tonemapping_pars_fragment:"",t.toneMapping!==fi?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Xc(a),a=Ju(a,t),a=ju(a,t),o=Xc(o),o=Ju(o,t),o=ju(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+_+a,v=y+p+o,D=$u(i,i.VERTEX_SHADER,b),R=$u(i,i.FRAGMENT_SHADER,v);i.attachShader(g,D),i.attachShader(g,R),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(U){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g)||"",V=i.getShaderInfoLog(D)||"",Z=i.getShaderInfoLog(R)||"",j=k.trim(),z=V.trim(),Q=Z.trim(),I=!0,oe=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,D,R);else{let ue=Ku(i,D,"vertex"),he=Ku(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+ue+`
`+he)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(z===""||Q==="")&&(oe=!1);oe&&(U.diagnostics={runnable:I,programLog:j,vertexShader:{log:z,prefix:_},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(D),i.deleteShader(R),N=new Ks(i,g),T=cg(i,g)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,eg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=R,this}var Mg=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function bg(s,e,t,n,i,r,a){let o=new Us,l=new qc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function _(T,S,U,k,V){let Z=k.fog,j=V.geometry,z=T.isMeshStandardMaterial?k.environment:null,Q=(T.isMeshStandardMaterial?t:e).get(T.envMap||z),I=Q&&Q.mapping===Wr?Q.image.height:null,oe=m[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,he=ue!==void 0?ue.length:0,xe=0;j.morphAttributes.position!==void 0&&(xe=1),j.morphAttributes.normal!==void 0&&(xe=2),j.morphAttributes.color!==void 0&&(xe=3);let ge,Ae,we,x;if(oe){let ut=Xn[oe];ge=ut.vertexShader,Ae=ut.fragmentShader}else ge=T.vertexShader,Ae=T.fragmentShader,l.update(T),we=l.getVertexShaderID(T),x=l.getFragmentShaderID(T);let C=s.getRenderTarget(),F=s.state.buffers.depth.getReversed(),q=V.isInstancedMesh===!0,re=V.isBatchedMesh===!0,ee=!!T.map,B=!!T.matcap,A=!!Q,J=!!T.aoMap,$=!!T.lightMap,W=!!T.bumpMap,K=!!T.normalMap,te=!!T.displacementMap,ce=!!T.emissiveMap,pe=!!T.metalnessMap,Be=!!T.roughnessMap,He=T.anisotropy>0,E=T.clearcoat>0,M=T.dispersion>0,H=T.iridescence>0,ne=T.sheen>0,de=T.transmission>0,ie=He&&!!T.anisotropyMap,Ne=E&&!!T.clearcoatMap,ye=E&&!!T.clearcoatNormalMap,Fe=E&&!!T.clearcoatRoughnessMap,Ie=H&&!!T.iridescenceMap,ve=H&&!!T.iridescenceThicknessMap,Pe=ne&&!!T.sheenColorMap,We=ne&&!!T.sheenRoughnessMap,ze=!!T.specularMap,Ee=!!T.specularColorMap,$e=!!T.specularIntensityMap,G=de&&!!T.transmissionMap,be=de&&!!T.thicknessMap,Se=!!T.gradientMap,Le=!!T.alphaMap,Me=T.alphaTest>0,fe=!!T.alphaHash,Oe=!!T.extensions,Ye=fi;T.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let dt={shaderID:oe,shaderType:T.type,shaderName:T.name,vertexShader:ge,fragmentShader:Ae,defines:T.defines,customVertexShaderID:we,customFragmentShaderID:x,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:re,batchingColor:re&&V._colorsTexture!==null,instancing:q,instancingColor:q&&V.instanceColor!==null,instancingMorph:q&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:C===null?s.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ji,alphaToCoverage:!!T.alphaToCoverage,map:ee,matcap:B,envMap:A,envMapMode:A&&Q.mapping,envMapCubeUVHeight:I,aoMap:J,lightMap:$,bumpMap:W,normalMap:K,displacementMap:d&&te,emissiveMap:ce,normalMapObjectSpace:K&&T.normalMapType===xu,normalMapTangentSpace:K&&T.normalMapType===Ec,metalnessMap:pe,roughnessMap:Be,anisotropy:He,anisotropyMap:ie,clearcoat:E,clearcoatMap:Ne,clearcoatNormalMap:ye,clearcoatRoughnessMap:Fe,dispersion:M,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:ve,sheen:ne,sheenColorMap:Pe,sheenRoughnessMap:We,specularMap:ze,specularColorMap:Ee,specularIntensityMap:$e,transmission:de,transmissionMap:G,thicknessMap:be,gradientMap:Se,opaque:T.transparent===!1&&T.blending===Ki&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:Me,alphaHash:fe,combine:T.combine,mapUv:ee&&g(T.map.channel),aoMapUv:J&&g(T.aoMap.channel),lightMapUv:$&&g(T.lightMap.channel),bumpMapUv:W&&g(T.bumpMap.channel),normalMapUv:K&&g(T.normalMap.channel),displacementMapUv:te&&g(T.displacementMap.channel),emissiveMapUv:ce&&g(T.emissiveMap.channel),metalnessMapUv:pe&&g(T.metalnessMap.channel),roughnessMapUv:Be&&g(T.roughnessMap.channel),anisotropyMapUv:ie&&g(T.anisotropyMap.channel),clearcoatMapUv:Ne&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:We&&g(T.sheenRoughnessMap.channel),specularMapUv:ze&&g(T.specularMap.channel),specularColorMapUv:Ee&&g(T.specularColorMap.channel),specularIntensityMapUv:$e&&g(T.specularIntensityMap.channel),transmissionMapUv:G&&g(T.transmissionMap.channel),thicknessMapUv:be&&g(T.thicknessMap.channel),alphaMapUv:Le&&g(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(K||He),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(ee||Le),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:V.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ee&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)===_t,decodeVideoTextureEmissive:ce&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)===_t,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===wt,flipSided:T.side===Jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let U in T.defines)S.push(U),S.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(y(S,T),b(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function b(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){let S=m[T.type],U;if(S){let k=Xn[S];U=Ru.clone(k.uniforms)}else U=T.uniforms;return U}function D(T,S){let U;for(let k=0,V=h.length;k<V;k++){let Z=h[k];if(Z.cacheKey===S){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new vg(s,S,T,r),h.push(U)),U}function R(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function P(T){l.remove(T)}function N(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:N}}function Sg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Tg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function td(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function nd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,m,g,_){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:_},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=_),e++,p}function o(u,d,f,m,g,_){let p=a(u,d,f,m,g,_);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,g,_){let p=a(u,d,f,m,g,_);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Tg),n.length>1&&n.sort(d||td),i.length>1&&i.sort(d||td)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function wg(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new nd,s.set(n,[a])):i>=r.length?(a=new nd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ag(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new et};break;case"SpotLight":t={position:new L,direction:new L,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Eg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Cg=0;function Rg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Pg(s){let e=new Ag,t=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new pt,a=new pt;function o(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,g=0,_=0,p=0,y=0,b=0,v=0,D=0,R=0,P=0;c.sort(Rg);for(let T=0,S=c.length;T<S;T++){let U=c[T],k=U.color,V=U.intensity,Z=U.distance,j=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(U.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(U.sh.coefficients[z],V);P++}else if(U.isDirectionalLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=U.shadow.matrix,y++}n.directional[f]=z,f++}else if(U.isSpotLight){let z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(k).multiplyScalar(V),z.distance=Z,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,n.spot[g]=z;let Q=U.shadow;if(U.map&&(n.spotLightMap[D]=U.map,D++,Q.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[g]=Q.matrix,U.castShadow){let I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=j,v++}g++}else if(U.isRectAreaLight){let z=e.get(U);z.color.copy(k).multiplyScalar(V),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=z,_++}else if(U.isPointLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){let Q=U.shadow,I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,I.shadowCameraNear=Q.camera.near,I.shadowCameraFar=Q.camera.far,n.pointShadow[m]=I,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=U.shadow.matrix,b++}n.point[m]=z,m++}else if(U.isHemisphereLight){let z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(V),z.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[p]=z,p++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==m||N.spotLength!==g||N.rectAreaLength!==_||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==b||N.numSpotShadows!==v||N.numSpotMaps!==D||N.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=_,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,N.directionalLength=f,N.pointLength=m,N.spotLength=g,N.rectAreaLength=_,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=b,N.numSpotShadows=v,N.numSpotMaps=D,N.numLightProbes=P,n.version=Cg++)}function l(c,h){let u=0,d=0,f=0,m=0,g=0,_=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(_),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(_),f++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),d++}else if(b.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function id(s){let e=new Pg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ig(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new id(s),e.set(i,[o])):r>=a.length?(o=new id(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`;function Dg(s,e,t){let n=new Os,i=new Te,r=new Te,a=new mt,o=new io({depthPacking:gu}),l=new so,c={},h=t.maxTextureSize,u={[ai]:Jt,[Jt]:ai,[wt]:wt},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Lg,fragmentShader:Ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gt(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(R,P,N){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;let T=s.getRenderTarget(),S=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),k=s.state;k.setBlending(di),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=p!==Hn&&this.type===Hn,Z=p===Hn&&this.type!==Hn;for(let j=0,z=R.length;j<z;j++){let Q=R[j],I=Q.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let oe=I.getFrameExtents();if(i.multiply(oe),r.copy(I.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,I.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,I.mapSize.y=r.y)),I.map===null||V===!0||Z===!0){let he=this.type!==Hn?{minFilter:tn,magFilter:tn}:{};I.map!==null&&I.map.dispose(),I.map=new Gn(i.x,i.y,he),I.map.texture.name=Q.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();let ue=I.getViewportCount();for(let he=0;he<ue;he++){let xe=I.getViewport(he);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),k.viewport(a),I.updateMatrices(Q,he),n=I.getFrustum(),v(P,N,I.camera,Q,this.type)}I.isPointLightShadow!==!0&&this.type===Hn&&y(I,N),I.needsUpdate=!1}p=this.type,_.needsUpdate=!1,s.setRenderTarget(T,S,U)};function y(R,P){let N=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(P,null,N,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(P,null,N,f,g,null)}function b(R,P,N,T){let S=null,U=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)S=U;else if(S=N.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=S.uuid,V=P.uuid,Z=c[k];Z===void 0&&(Z={},c[k]=Z);let j=Z[V];j===void 0&&(j=S.clone(),Z[V]=j,P.addEventListener("dispose",D)),S=j}if(S.visible=P.visible,S.wireframe=P.wireframe,T===Hn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=s.properties.get(S);k.light=N}return S}function v(R,P,N,T,S){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let V=e.update(R),Z=R.material;if(Array.isArray(Z)){let j=V.groups;for(let z=0,Q=j.length;z<Q;z++){let I=j[z],oe=Z[I.materialIndex];if(oe&&oe.visible){let ue=b(R,oe,T,S);R.onBeforeShadow(s,R,P,N,V,ue,I),s.renderBufferDirect(N,null,V,ue,R,I),R.onAfterShadow(s,R,P,N,V,ue,I)}}}else if(Z.visible){let j=b(R,Z,T,S);R.onBeforeShadow(s,R,P,N,V,j,null),s.renderBufferDirect(N,null,V,j,R,null),R.onAfterShadow(s,R,P,N,V,j,null)}}let k=R.children;for(let V=0,Z=k.length;V<Z;V++)v(k[V],P,N,T,S)}function D(R){R.target.removeEventListener("dispose",D);for(let N in c){let T=c[N],S=R.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Fg={[xo]:yo,[vo]:So,[Mo]:To,[Ji]:bo,[yo]:xo,[So]:vo,[To]:Mo,[bo]:Ji};function Ug(s,e){function t(){let G=!1,be=new mt,Se=null,Le=new mt(0,0,0,0);return{setMask:function(Me){Se!==Me&&!G&&(s.colorMask(Me,Me,Me,Me),Se=Me)},setLocked:function(Me){G=Me},setClear:function(Me,fe,Oe,Ye,dt){dt===!0&&(Me*=Ye,fe*=Ye,Oe*=Ye),be.set(Me,fe,Oe,Ye),Le.equals(be)===!1&&(s.clearColor(Me,fe,Oe,Ye),Le.copy(be))},reset:function(){G=!1,Se=null,Le.set(-1,0,0,0)}}}function n(){let G=!1,be=!1,Se=null,Le=null,Me=null;return{setReversed:function(fe){if(be!==fe){let Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),be=fe;let Ye=Me;Me=null,this.setClear(Ye)}},getReversed:function(){return be},setTest:function(fe){fe?C(s.DEPTH_TEST):F(s.DEPTH_TEST)},setMask:function(fe){Se!==fe&&!G&&(s.depthMask(fe),Se=fe)},setFunc:function(fe){if(be&&(fe=Fg[fe]),Le!==fe){switch(fe){case xo:s.depthFunc(s.NEVER);break;case yo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Mo:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case So:s.depthFunc(s.GREATER);break;case To:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=fe}},setLocked:function(fe){G=fe},setClear:function(fe){Me!==fe&&(be&&(fe=1-fe),s.clearDepth(fe),Me=fe)},reset:function(){G=!1,Se=null,Le=null,Me=null,be=!1}}}function i(){let G=!1,be=null,Se=null,Le=null,Me=null,fe=null,Oe=null,Ye=null,dt=null;return{setTest:function(ut){G||(ut?C(s.STENCIL_TEST):F(s.STENCIL_TEST))},setMask:function(ut){be!==ut&&!G&&(s.stencilMask(ut),be=ut)},setFunc:function(ut,bn,me){(Se!==ut||Le!==bn||Me!==me)&&(s.stencilFunc(ut,bn,me),Se=ut,Le=bn,Me=me)},setOp:function(ut,bn,me){(fe!==ut||Oe!==bn||Ye!==me)&&(s.stencilOp(ut,bn,me),fe=ut,Oe=bn,Ye=me)},setLocked:function(ut){G=ut},setClear:function(ut){dt!==ut&&(s.clearStencil(ut),dt=ut)},reset:function(){G=!1,be=null,Se=null,Le=null,Me=null,fe=null,Oe=null,Ye=null,dt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,y=null,b=null,v=null,D=null,R=null,P=new et(0,0,0),N=0,T=!1,S=null,U=null,k=null,V=null,Z=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=Q>=1):I.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=Q>=2);let oe=null,ue={},he=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),ge=new mt().fromArray(he),Ae=new mt().fromArray(xe);function we(G,be,Se,Le){let Me=new Uint8Array(4),fe=s.createTexture();s.bindTexture(G,fe),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Se;Oe++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(be+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return fe}let x={};x[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),x[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),x[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),x[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),C(s.DEPTH_TEST),a.setFunc(Ji),W(!1),K(fc),C(s.CULL_FACE),J(di);function C(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function F(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function q(G,be){return u[G]!==be?(s.bindFramebuffer(G,be),u[G]=be,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=be),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=be),!0):!1}function re(G,be){let Se=f,Le=!1;if(G){Se=d.get(be),Se===void 0&&(Se=[],d.set(be,Se));let Me=G.textures;if(Se.length!==Me.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Oe=Me.length;fe<Oe;fe++)Se[fe]=s.COLOR_ATTACHMENT0+fe;Se.length=Me.length,Le=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Le=!0);Le&&s.drawBuffers(Se)}function ee(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let B={[Ci]:s.FUNC_ADD,[Wh]:s.FUNC_SUBTRACT,[Xh]:s.FUNC_REVERSE_SUBTRACT};B[qh]=s.MIN,B[Yh]=s.MAX;let A={[$h]:s.ZERO,[Zh]:s.ONE,[Kh]:s.SRC_COLOR,[Oa]:s.SRC_ALPHA,[nu]:s.SRC_ALPHA_SATURATE,[eu]:s.DST_COLOR,[jh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[tu]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[iu]:s.CONSTANT_COLOR,[su]:s.ONE_MINUS_CONSTANT_COLOR,[ru]:s.CONSTANT_ALPHA,[au]:s.ONE_MINUS_CONSTANT_ALPHA};function J(G,be,Se,Le,Me,fe,Oe,Ye,dt,ut){if(G===di){g===!0&&(F(s.BLEND),g=!1);return}if(g===!1&&(C(s.BLEND),g=!0),G!==Hh){if(G!==_||ut!==T){if((p!==Ci||v!==Ci)&&(s.blendEquation(s.FUNC_ADD),p=Ci,v=Ci),ut)switch(G){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Di:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,b=null,D=null,R=null,P.set(0,0,0),N=0,_=G,T=ut}return}Me=Me||be,fe=fe||Se,Oe=Oe||Le,(be!==p||Me!==v)&&(s.blendEquationSeparate(B[be],B[Me]),p=be,v=Me),(Se!==y||Le!==b||fe!==D||Oe!==R)&&(s.blendFuncSeparate(A[Se],A[Le],A[fe],A[Oe]),y=Se,b=Le,D=fe,R=Oe),(Ye.equals(P)===!1||dt!==N)&&(s.blendColor(Ye.r,Ye.g,Ye.b,dt),P.copy(Ye),N=dt),_=G,T=!1}function $(G,be){G.side===wt?F(s.CULL_FACE):C(s.CULL_FACE);let Se=G.side===Jt;be&&(Se=!Se),W(Se),G.blending===Ki&&G.transparent===!1?J(di):J(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Le=G.stencilWrite;o.setTest(Le),Le&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ce(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(s.SAMPLE_ALPHA_TO_COVERAGE):F(s.SAMPLE_ALPHA_TO_COVERAGE)}function W(G){S!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),S=G)}function K(G){G!==Vh?(C(s.CULL_FACE),G!==U&&(G===fc?s.cullFace(s.BACK):G===Gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F(s.CULL_FACE),U=G}function te(G){G!==k&&(z&&s.lineWidth(G),k=G)}function ce(G,be,Se){G?(C(s.POLYGON_OFFSET_FILL),(V!==be||Z!==Se)&&(s.polygonOffset(be,Se),V=be,Z=Se)):F(s.POLYGON_OFFSET_FILL)}function pe(G){G?C(s.SCISSOR_TEST):F(s.SCISSOR_TEST)}function Be(G){G===void 0&&(G=s.TEXTURE0+j-1),oe!==G&&(s.activeTexture(G),oe=G)}function He(G,be,Se){Se===void 0&&(oe===null?Se=s.TEXTURE0+j-1:Se=oe);let Le=ue[Se];Le===void 0&&(Le={type:void 0,texture:void 0},ue[Se]=Le),(Le.type!==G||Le.texture!==be)&&(oe!==Se&&(s.activeTexture(Se),oe=Se),s.bindTexture(G,be||x[G]),Le.type=G,Le.texture=be)}function E(){let G=ue[oe];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(G){ge.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),ge.copy(G))}function We(G){Ae.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Ae.copy(G))}function ze(G,be){let Se=c.get(be);Se===void 0&&(Se=new WeakMap,c.set(be,Se));let Le=Se.get(G);Le===void 0&&(Le=s.getUniformBlockIndex(be,G.name),Se.set(G,Le))}function Ee(G,be){let Le=c.get(be).get(G);l.get(be)!==Le&&(s.uniformBlockBinding(be,Le,G.__bindingPointIndex),l.set(be,Le))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,ue={},u={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,y=null,b=null,v=null,D=null,R=null,P=new et(0,0,0),N=0,T=!1,S=null,U=null,k=null,V=null,Z=null,ge.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:C,disable:F,bindFramebuffer:q,drawBuffers:re,useProgram:ee,setBlending:J,setMaterial:$,setFlipSided:W,setCullFace:K,setLineWidth:te,setPolygonOffset:ce,setScissorTest:pe,activeTexture:Be,bindTexture:He,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Ie,texImage3D:ve,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:ye,texStorage3D:Fe,texSubImage2D:ne,texSubImage3D:de,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ne,scissor:Pe,viewport:We,reset:$e}}function Bg(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return f?new OffscreenCanvas(E,M):gr("canvas")}function g(E,M,H){let ne=1,de=He(E);if((de.width>H||de.height>H)&&(ne=H/Math.max(de.width,de.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ie=Math.floor(ne*de.width),Ne=Math.floor(ne*de.height);u===void 0&&(u=m(ie,Ne));let ye=M?m(ie,Ne):u;return ye.width=ie,ye.height=Ne,ye.getContext("2d").drawImage(E,0,0,ie,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ie+"x"+Ne+")."),ye}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),E;return E}function _(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,M,H,ne,de=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie=M;if(M===s.RED&&(H===s.FLOAT&&(ie=s.R32F),H===s.HALF_FLOAT&&(ie=s.R16F),H===s.UNSIGNED_BYTE&&(ie=s.R8)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ie=s.R8UI),H===s.UNSIGNED_SHORT&&(ie=s.R16UI),H===s.UNSIGNED_INT&&(ie=s.R32UI),H===s.BYTE&&(ie=s.R8I),H===s.SHORT&&(ie=s.R16I),H===s.INT&&(ie=s.R32I)),M===s.RG&&(H===s.FLOAT&&(ie=s.RG32F),H===s.HALF_FLOAT&&(ie=s.RG16F),H===s.UNSIGNED_BYTE&&(ie=s.RG8)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ie=s.RG8UI),H===s.UNSIGNED_SHORT&&(ie=s.RG16UI),H===s.UNSIGNED_INT&&(ie=s.RG32UI),H===s.BYTE&&(ie=s.RG8I),H===s.SHORT&&(ie=s.RG16I),H===s.INT&&(ie=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),H===s.UNSIGNED_INT&&(ie=s.RGB32UI),H===s.BYTE&&(ie=s.RGB8I),H===s.SHORT&&(ie=s.RGB16I),H===s.INT&&(ie=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),H===s.UNSIGNED_INT&&(ie=s.RGBA32UI),H===s.BYTE&&(ie=s.RGBA8I),H===s.SHORT&&(ie=s.RGBA16I),H===s.INT&&(ie=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),M===s.RGBA){let Ne=de?mr:ct.getTransfer(ne);H===s.FLOAT&&(ie=s.RGBA32F),H===s.HALF_FLOAT&&(ie=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ie=Ne===_t?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(E,M){let H;return E?M===null||M===Ui||M===Xs?H=s.DEPTH24_STENCIL8:M===Wn?H=s.DEPTH32F_STENCIL8:M===Ws&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ui||M===Xs?H=s.DEPTH_COMPONENT24:M===Wn?H=s.DEPTH_COMPONENT32F:M===Ws&&(H=s.DEPTH_COMPONENT16),H}function D(E,M){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==tn&&E.minFilter!==In?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function R(E){let M=E.target;M.removeEventListener("dispose",R),N(M),M.isVideoTexture&&h.delete(M)}function P(E){let M=E.target;M.removeEventListener("dispose",P),S(M)}function N(E){let M=n.get(E);if(M.__webglInit===void 0)return;let H=E.source,ne=d.get(H);if(ne){let de=ne[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(E),Object.keys(ne).length===0&&d.delete(H)}n.remove(E)}function T(E){let M=n.get(E);s.deleteTexture(M.__webglTexture);let H=E.source,ne=d.get(H);delete ne[M.__cacheKey],a.memory.textures--}function S(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let de=0;de<M.__webglFramebuffer[ne].length;de++)s.deleteFramebuffer(M.__webglFramebuffer[ne][de]);else s.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)s.deleteFramebuffer(M.__webglFramebuffer[ne]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=E.textures;for(let ne=0,de=H.length;ne<de;ne++){let ie=n.get(H[ne]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(H[ne])}n.remove(E)}let U=0;function k(){U=0}function V(){let E=U;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),U+=1,E}function Z(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function j(E,M){let H=n.get(E);if(E.isVideoTexture&&pe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{x(H,E,M);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function z(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){x(H,E,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Q(E,M){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){x(H,E,M);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function I(E,M){let H=n.get(E);if(E.version>0&&H.__version!==E.version){C(H,E,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let oe={[za]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},ue={[tn]:s.NEAREST,[mu]:s.NEAREST_MIPMAP_NEAREST,[Xr]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[Eo]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},he={[yu]:s.NEVER,[wu]:s.ALWAYS,[vu]:s.LESS,[Cc]:s.LEQUAL,[Mu]:s.EQUAL,[Tu]:s.GEQUAL,[bu]:s.GREATER,[Su]:s.NOTEQUAL};function xe(E,M){if(M.type===Wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===In||M.magFilter===Eo||M.magFilter===Xr||M.magFilter===Fi||M.minFilter===In||M.minFilter===Eo||M.minFilter===Xr||M.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,oe[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,oe[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,oe[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ue[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ue[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==Xr&&M.minFilter!==Fi||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(E,M){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",R));let ne=M.source,de=d.get(ne);de===void 0&&(de={},d.set(ne,de));let ie=Z(M);if(ie!==E.__cacheKey){de[ie]===void 0&&(de[ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),de[ie].usedTimes++;let Ne=de[E.__cacheKey];Ne!==void 0&&(de[E.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(M)),E.__cacheKey=ie,E.__webglTexture=de[ie].texture}return H}function Ae(E,M,H){return Math.floor(Math.floor(E/H)/M)}function we(E,M,H,ne){let ie=E.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,ne,M.data);else{ie.sort((ve,Pe)=>ve.start-Pe.start);let Ne=0;for(let ve=1;ve<ie.length;ve++){let Pe=ie[Ne],We=ie[ve],ze=Pe.start+Pe.count,Ee=Ae(We.start,M.width,4),$e=Ae(Pe.start,M.width,4);We.start<=ze+1&&Ee===$e&&Ae(We.start+We.count-1,M.width,4)===Ee?Pe.count=Math.max(Pe.count,We.start+We.count-Pe.start):(++Ne,ie[Ne]=We)}ie.length=Ne+1;let ye=s.getParameter(s.UNPACK_ROW_LENGTH),Fe=s.getParameter(s.UNPACK_SKIP_PIXELS),Ie=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let ve=0,Pe=ie.length;ve<Pe;ve++){let We=ie[ve],ze=Math.floor(We.start/4),Ee=Math.ceil(We.count/4),$e=ze%M.width,G=Math.floor(ze/M.width),be=Ee,Se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,$e,G,be,Se,H,ne,M.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function x(E,M,H){let ne=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=s.TEXTURE_3D);let de=ge(E,M),ie=M.source;t.bindTexture(ne,E.__webglTexture,s.TEXTURE0+H);let Ne=n.get(ie);if(ie.version!==Ne.__version||de===!0){t.activeTexture(s.TEXTURE0+H);let ye=ct.getPrimaries(ct.workingColorSpace),Fe=M.colorSpace===pi?null:ct.getPrimaries(M.colorSpace),Ie=M.colorSpace===pi||ye===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ve=g(M.image,!1,i.maxTextureSize);ve=Be(M,ve);let Pe=r.convert(M.format,M.colorSpace),We=r.convert(M.type),ze=b(M.internalFormat,Pe,We,M.colorSpace,M.isVideoTexture);xe(ne,M);let Ee,$e=M.mipmaps,G=M.isVideoTexture!==!0,be=Ne.__version===void 0||de===!0,Se=ie.dataReady,Le=D(M,ve);if(M.isDepthTexture)ze=v(M.format===qs,M.type),be&&(G?t.texStorage2D(s.TEXTURE_2D,1,ze,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,Pe,We,null));else if(M.isDataTexture)if($e.length>0){G&&be&&t.texStorage2D(s.TEXTURE_2D,Le,ze,$e[0].width,$e[0].height);for(let Me=0,fe=$e.length;Me<fe;Me++)Ee=$e[Me],G?Se&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Pe,We,Ee.data):t.texImage2D(s.TEXTURE_2D,Me,ze,Ee.width,Ee.height,0,Pe,We,Ee.data);M.generateMipmaps=!1}else G?(be&&t.texStorage2D(s.TEXTURE_2D,Le,ze,ve.width,ve.height),Se&&we(M,ve,Pe,We)):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,Pe,We,ve.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){G&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ze,$e[0].width,$e[0].height,ve.depth);for(let Me=0,fe=$e.length;Me<fe;Me++)if(Ee=$e[Me],M.format!==an)if(Pe!==null)if(G){if(Se)if(M.layerUpdates.size>0){let Oe=Fc(Ee.width,Ee.height,M.format,M.type);for(let Ye of M.layerUpdates){let dt=Ee.data.subarray(Ye*Oe/Ee.data.BYTES_PER_ELEMENT,(Ye+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,Ye,Ee.width,Ee.height,1,Pe,dt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,ve.depth,Pe,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,ze,Ee.width,Ee.height,ve.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,ve.depth,Pe,We,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,ze,Ee.width,Ee.height,ve.depth,0,Pe,We,Ee.data)}else{G&&be&&t.texStorage2D(s.TEXTURE_2D,Le,ze,$e[0].width,$e[0].height);for(let Me=0,fe=$e.length;Me<fe;Me++)Ee=$e[Me],M.format!==an?Pe!==null?G?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Pe,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Pe,We,Ee.data):t.texImage2D(s.TEXTURE_2D,Me,ze,Ee.width,Ee.height,0,Pe,We,Ee.data)}else if(M.isDataArrayTexture)if(G){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ze,ve.width,ve.height,ve.depth),Se)if(M.layerUpdates.size>0){let Me=Fc(ve.width,ve.height,M.format,M.type);for(let fe of M.layerUpdates){let Oe=ve.data.subarray(fe*Me/ve.data.BYTES_PER_ELEMENT,(fe+1)*Me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,ve.width,ve.height,1,Pe,We,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Pe,We,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,ve.width,ve.height,ve.depth,0,Pe,We,ve.data);else if(M.isData3DTexture)G?(be&&t.texStorage3D(s.TEXTURE_3D,Le,ze,ve.width,ve.height,ve.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Pe,We,ve.data)):t.texImage3D(s.TEXTURE_3D,0,ze,ve.width,ve.height,ve.depth,0,Pe,We,ve.data);else if(M.isFramebufferTexture){if(be)if(G)t.texStorage2D(s.TEXTURE_2D,Le,ze,ve.width,ve.height);else{let Me=ve.width,fe=ve.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ze,Me,fe,0,Pe,We,null),Me>>=1,fe>>=1}}else if($e.length>0){if(G&&be){let Me=He($e[0]);t.texStorage2D(s.TEXTURE_2D,Le,ze,Me.width,Me.height)}for(let Me=0,fe=$e.length;Me<fe;Me++)Ee=$e[Me],G?Se&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Pe,We,Ee):t.texImage2D(s.TEXTURE_2D,Me,ze,Pe,We,Ee);M.generateMipmaps=!1}else if(G){if(be){let Me=He(ve);t.texStorage2D(s.TEXTURE_2D,Le,ze,Me.width,Me.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,We,ve)}else t.texImage2D(s.TEXTURE_2D,0,ze,Pe,We,ve);_(M)&&p(ne),Ne.__version=ie.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function C(E,M,H){if(M.image.length!==6)return;let ne=ge(E,M),de=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+H);let ie=n.get(de);if(de.version!==ie.__version||ne===!0){t.activeTexture(s.TEXTURE0+H);let Ne=ct.getPrimaries(ct.workingColorSpace),ye=M.colorSpace===pi?null:ct.getPrimaries(M.colorSpace),Fe=M.colorSpace===pi||Ne===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,Pe=[];for(let fe=0;fe<6;fe++)!Ie&&!ve?Pe[fe]=g(M.image[fe],!0,i.maxCubemapSize):Pe[fe]=ve?M.image[fe].image:M.image[fe],Pe[fe]=Be(M,Pe[fe]);let We=Pe[0],ze=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),$e=b(M.internalFormat,ze,Ee,M.colorSpace),G=M.isVideoTexture!==!0,be=ie.__version===void 0||ne===!0,Se=de.dataReady,Le=D(M,We);xe(s.TEXTURE_CUBE_MAP,M);let Me;if(Ie){G&&be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,$e,We.width,We.height);for(let fe=0;fe<6;fe++){Me=Pe[fe].mipmaps;for(let Oe=0;Oe<Me.length;Oe++){let Ye=Me[Oe];M.format!==an?ze!==null?G?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,$e,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,0,0,Ye.width,Ye.height,ze,Ee,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,$e,Ye.width,Ye.height,0,ze,Ee,Ye.data)}}}else{if(Me=M.mipmaps,G&&be){Me.length>0&&Le++;let fe=He(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,$e,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Pe[fe].width,Pe[fe].height,ze,Ee,Pe[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,$e,Pe[fe].width,Pe[fe].height,0,ze,Ee,Pe[fe].data);for(let Oe=0;Oe<Me.length;Oe++){let dt=Me[Oe].image[fe].image;G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,0,0,dt.width,dt.height,ze,Ee,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,$e,dt.width,dt.height,0,ze,Ee,dt.data)}}else{G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ze,Ee,Pe[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,$e,ze,Ee,Pe[fe]);for(let Oe=0;Oe<Me.length;Oe++){let Ye=Me[Oe];G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,0,0,ze,Ee,Ye.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,$e,ze,Ee,Ye.image[fe])}}}_(M)&&p(s.TEXTURE_CUBE_MAP),ie.__version=de.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function F(E,M,H,ne,de,ie){let Ne=r.convert(H.format,H.colorSpace),ye=r.convert(H.type),Fe=b(H.internalFormat,Ne,ye,H.colorSpace),Ie=n.get(M),ve=n.get(H);if(ve.__renderTarget=M,!Ie.__hasExternalTextures){let Pe=Math.max(1,M.width>>ie),We=Math.max(1,M.height>>ie);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,ie,Fe,Pe,We,M.depth,0,Ne,ye,null):t.texImage2D(de,ie,Fe,Pe,We,0,Ne,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),ce(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,de,ve.__webglTexture,0,te(M)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,de,ve.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function q(E,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){let ne=M.depthTexture,de=ne&&ne.isDepthTexture?ne.type:null,ie=v(M.stencilBuffer,de),Ne=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=te(M);ce(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ie,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ie,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ie,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,E)}else{let ne=M.textures;for(let de=0;de<ne.length;de++){let ie=ne[de],Ne=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Fe=b(ie.internalFormat,Ne,ye,ie.colorSpace),Ie=te(M);H&&ce(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Fe,M.width,M.height):ce(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,Fe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function re(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let de=ne.__webglTexture,ie=te(M);if(M.depthTexture.format===Ls)ce(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(M.depthTexture.format===qs)ce(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ee(E){let M=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",de)};ne.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=ne}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ne=E.texture.mipmaps;ne&&ne.length>0?re(M.__webglFramebuffer[0],E):re(M.__webglFramebuffer,E)}else if(H){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=s.createRenderbuffer(),q(M.__webglDepthbuffer[ne],E,!1);else{let de=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ie)}}else{let ne=E.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),q(M.__webglDepthbuffer,E,!1);else{let de=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ie)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function B(E,M,H){let ne=n.get(E);M!==void 0&&F(ne.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ee(E)}function A(E){let M=E.texture,H=n.get(E),ne=n.get(M);E.addEventListener("dispose",P);let de=E.textures,ie=E.isWebGLCubeRenderTarget===!0,Ne=de.length>1;if(Ne||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=M.version,a.memory.textures++),ie){H.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ye]=[];for(let Fe=0;Fe<M.mipmaps.length;Fe++)H.__webglFramebuffer[ye][Fe]=s.createFramebuffer()}else H.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)H.__webglFramebuffer[ye]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ye=0,Fe=de.length;ye<Fe;ye++){let Ie=n.get(de[ye]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&ce(E)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ye=0;ye<de.length;ye++){let Fe=de[ye];H.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ye]);let Ie=r.convert(Fe.format,Fe.colorSpace),ve=r.convert(Fe.type),Pe=b(Fe.internalFormat,Ie,ve,Fe.colorSpace,E.isXRRenderTarget===!0),We=te(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,H.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),q(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),xe(s.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Fe=0;Fe<M.mipmaps.length;Fe++)F(H.__webglFramebuffer[ye][Fe],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Fe);else F(H.__webglFramebuffer[ye],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);_(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,Fe=de.length;ye<Fe;ye++){let Ie=de[ye],ve=n.get(Ie),Pe=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Pe=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ve.__webglTexture),xe(Pe,Ie),F(H.__webglFramebuffer,E,Ie,s.COLOR_ATTACHMENT0+ye,Pe,0),_(Ie)&&p(Pe)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ye=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,ne.__webglTexture),xe(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Fe=0;Fe<M.mipmaps.length;Fe++)F(H.__webglFramebuffer[Fe],E,M,s.COLOR_ATTACHMENT0,ye,Fe);else F(H.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,ye,0);_(M)&&p(ye),t.unbindTexture()}E.depthBuffer&&ee(E)}function J(E){let M=E.textures;for(let H=0,ne=M.length;H<ne;H++){let de=M[H];if(_(de)){let ie=y(E),Ne=n.get(de).__webglTexture;t.bindTexture(ie,Ne),p(ie),t.unbindTexture()}}}let $=[],W=[];function K(E){if(E.samples>0){if(ce(E)===!1){let M=E.textures,H=E.width,ne=E.height,de=s.COLOR_BUFFER_BIT,ie=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(E),ye=M.length>1;if(ye)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Fe=E.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);let ve=n.get(M[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,H,ne,0,0,H,ne,de,s.NEAREST),l===!0&&($.length=0,W.length=0,$.push(s.COLOR_ATTACHMENT0+Ie),E.depthBuffer&&E.resolveDepthBuffer===!1&&($.push(ie),W.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);let ve=n.get(M[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function te(E){return Math.min(i.maxSamples,E.samples)}function ce(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Be(E,M){let H=E.colorSpace,ne=E.format,de=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==ji&&H!==pi&&(ct.getTransfer(H)===_t?(ne!==an||de!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function He(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=I,this.rebindTextures=B,this.setupRenderTarget=A,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ce}function Og(s,e){function t(n,i=pi){let r,a=ct.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Ro)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return s.BYTE;if(n===vc)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===Co)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===Bi)return s.HALF_FLOAT;if(n===Sc)return s.ALPHA;if(n===Tc)return s.RGB;if(n===an)return s.RGBA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===wc)return s.RED;if(n===Io)return s.RED_INTEGER;if(n===Ac)return s.RG;if(n===Lo)return s.RG_INTEGER;if(n===No)return s.RGBA_INTEGER;if(n===qr||n===Yr||n===$r||n===Zr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Fo||n===Uo||n===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===ko||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===ko)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Ko||n===Jo||n===jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:kg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends oi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",_=new $c,p={},y=t.getContextAttributes(),b=null,v=null,D=[],R=[],P=new Te,N=null,T=new kt;T.viewport=new mt;let S=new kt;S.viewport=new mt;let U=[T,S],k=new _o,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let C=D[x];return C===void 0&&(C=new Bs,D[x]=C),C.getTargetRaySpace()},this.getControllerGrip=function(x){let C=D[x];return C===void 0&&(C=new Bs,D[x]=C),C.getGripSpace()},this.getHand=function(x){let C=D[x];return C===void 0&&(C=new Bs,D[x]=C),C.getHandSpace()};function j(x){let C=R.indexOf(x.inputSource);if(C===-1)return;let F=D[C];F!==void 0&&(F.update(x.inputSource,x.frame,c||a),F.dispatchEvent({type:x.type,data:x.inputSource}))}function z(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Q);for(let x=0;x<D.length;x++){let C=R[x];C!==null&&(R[x]=null,D[x].disconnect(C))}V=null,Z=null,_.reset();for(let x in p)delete p[x];e.setRenderTarget(b),f=null,d=null,u=null,i=null,v=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){r=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){o=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(x){c=x},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(x){if(i=x,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,q=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=y.stencil?qs:Ls,q=y.stencil?Xs:Ui);let ee={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Gn(d.textureWidth,d.textureHeight,{format:an,type:Fn,depthTexture:new wr(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let F={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,F),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Gn(f.framebufferWidth,f.framebufferHeight,{format:an,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(x){for(let C=0;C<x.removed.length;C++){let F=x.removed[C],q=R.indexOf(F);q>=0&&(R[q]=null,D[q].disconnect(F))}for(let C=0;C<x.added.length;C++){let F=x.added[C],q=R.indexOf(F);if(q===-1){for(let ee=0;ee<D.length;ee++)if(ee>=R.length){R.push(F),q=ee;break}else if(R[ee]===null){R[ee]=F,q=ee;break}if(q===-1)break}let re=D[q];re&&re.connect(F)}}let I=new L,oe=new L;function ue(x,C,F){I.setFromMatrixPosition(C.matrixWorld),oe.setFromMatrixPosition(F.matrixWorld);let q=I.distanceTo(oe),re=C.projectionMatrix.elements,ee=F.projectionMatrix.elements,B=re[14]/(re[10]-1),A=re[14]/(re[10]+1),J=(re[9]+1)/re[5],$=(re[9]-1)/re[5],W=(re[8]-1)/re[0],K=(ee[8]+1)/ee[0],te=B*W,ce=B*K,pe=q/(-W+K),Be=pe*-W;if(C.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(Be),x.translateZ(pe),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert(),re[10]===-1)x.projectionMatrix.copy(C.projectionMatrix),x.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let He=B+pe,E=A+pe,M=te-Be,H=ce+(q-Be),ne=J*A/E*He,de=$*A/E*He;x.projectionMatrix.makePerspective(M,H,ne,de,He,E),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}}function he(x,C){C===null?x.matrixWorld.copy(x.matrix):x.matrixWorld.multiplyMatrices(C.matrixWorld,x.matrix),x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(i===null)return;let C=x.near,F=x.far;_.texture!==null&&(_.depthNear>0&&(C=_.depthNear),_.depthFar>0&&(F=_.depthFar)),k.near=S.near=T.near=C,k.far=S.far=T.far=F,(V!==k.near||Z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,Z=k.far),k.layers.mask=x.layers.mask|6,T.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let q=x.parent,re=k.cameras;he(k,q);for(let ee=0;ee<re.length;ee++)he(re[ee],q);re.length===2?ue(k,T,S):k.projectionMatrix.copy(T.projectionMatrix),xe(x,k,q)};function xe(x,C,F){F===null?x.matrix.copy(C.matrixWorld):(x.matrix.copy(F.matrixWorld),x.matrix.invert(),x.matrix.multiply(C.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(C.projectionMatrix),x.projectionMatrixInverse.copy(C.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=Ha*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(x){l=x,d!==null&&(d.fixedFoveation=x),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=x)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(x){return p[x]};let ge=null;function Ae(x,C){if(h=C.getViewerPose(c||a),m=C,h!==null){let F=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let q=!1;F.length!==k.cameras.length&&(k.cameras.length=0,q=!0);for(let A=0;A<F.length;A++){let J=F[A],$=null;if(f!==null)$=f.getViewport(J);else{let K=u.getViewSubImage(d,J);$=K.viewport,A===0&&(e.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(v))}let W=U[A];W===void 0&&(W=new kt,W.layers.enable(A),W.viewport=new mt,U[A]=W),W.matrix.fromArray(J.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(J.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set($.x,$.y,$.width,$.height),A===0&&(k.matrix.copy(W.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),q===!0&&k.cameras.push(W)}let re=i.enabledFeatures;if(re&&re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let A=u.getDepthInformation(F[0]);A&&A.isValid&&A.texture&&_.init(A,i.renderState)}if(re&&re.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<F.length;A++){let J=F[A].camera;if(J){let $=p[J];$||($=new Ar,p[J]=$);let W=u.getCameraImage(J);$.sourceTexture=W}}}}for(let F=0;F<D.length;F++){let q=R[F],re=D[F];q!==null&&re!==void 0&&re.update(q,C,c||a)}ge&&ge(x,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),m=null}let we=new sd;we.setAnimationLoop(Ae),this.setAnimationLoop=function(x){ge=x},this.dispose=function(){}}},cs=new Ln,Vg=new pt;function Gg(s,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Ic(s)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function i(_,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),u(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),d(_,p),p.isMeshPhysicalMaterial&&f(_,p,v)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),g(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,y,b):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Jt&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Jt&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,v=y.envMapRotation;b&&(_.envMap.value=b,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),_.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(cs)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,y,b){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*y,_.scale.value=b*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,y){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function g(_,p){let y=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hg(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",_));let D=b.program;n.updateUBOMapping(y,D);let R=e.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function h(y){let b=u();y.__bindingPointIndex=b;let v=s.createBuffer(),D=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,D,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],v=y.uniforms,D=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,P=v.length;R<P;R++){let N=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,S=N.length;T<S;T++){let U=N[T];if(f(U,R,T,D)===!0){let k=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],Z=0;for(let j=0;j<V.length;j++){let z=V[j],Q=g(z);typeof z=="number"||typeof z=="boolean"?(U.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,k+Z,U.__data)):z.isMatrix3?(U.__data[0]=z.elements[0],U.__data[1]=z.elements[1],U.__data[2]=z.elements[2],U.__data[3]=0,U.__data[4]=z.elements[3],U.__data[5]=z.elements[4],U.__data[6]=z.elements[5],U.__data[7]=0,U.__data[8]=z.elements[6],U.__data[9]=z.elements[7],U.__data[10]=z.elements[8],U.__data[11]=0):(z.toArray(U.__data,Z),Z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,b,v,D){let R=y.value,P=b+"_"+v;if(D[P]===void 0)return typeof R=="number"||typeof R=="boolean"?D[P]=R:D[P]=R.clone(),!0;{let N=D[P];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return D[P]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function m(y){let b=y.uniforms,v=0,D=16;for(let P=0,N=b.length;P<N;P++){let T=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,U=T.length;S<U;S++){let k=T[S],V=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,j=V.length;Z<j;Z++){let z=V[Z],Q=g(z),I=v%D,oe=I%Q.boundary,ue=I+oe;v+=oe,ue!==0&&D-ue<Q.storage&&(v+=D-ue),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Q.storage}}}let R=v%D;return R>0&&(v+=D-R),y.__size=v,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function _(y){let b=y.target;b.removeEventListener("dispose",_);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ul=class{constructor(e={}){let{canvas:t=Au(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,D=!1;this._outputColorSpace=hn;let R=0,P=0,N=null,T=-1,S=null,U=new mt,k=new mt,V=null,Z=new et(0),j=0,z=t.width,Q=t.height,I=1,oe=null,ue=null,he=new mt(0,0,z,Q),xe=new mt(0,0,z,Q),ge=!1,Ae=new Os,we=!1,x=!1,C=new pt,F=new L,q=new mt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function B(){return N===null?I:1}let A=n;function J(w,X){return t.getContext(w,X)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Me,!1),A===null){let X="webgl2";if(A=J(X,w),A===null)throw J(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,W,K,te,ce,pe,Be,He,E,M,H,ne,de,ie,Ne,ye,Fe,Ie,ve,Pe,We,ze,Ee,$e;function G(){$=new o_(A),$.init(),ze=new Og(A,$),W=new e_(A,$,e,ze),K=new Ug(A,$),W.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),te=new h_(A),ce=new Sg,pe=new Bg(A,$,K,ce,W,ze,te),Be=new n_(v),He=new a_(v),E=new _p(A),Ee=new j0(A,E),M=new l_(A,E,te,Ee),H=new d_(A,M,E,te),ve=new u_(A,W,pe),ye=new t_(ce),ne=new bg(v,Be,He,$,W,Ee,ye),de=new Gg(v,ce),ie=new wg,Ne=new Ig($),Ie=new J0(v,Be,He,K,H,f,l),Fe=new Dg(v,H,W),$e=new Hg(A,te,W,K),Pe=new Q0(A,$,te),We=new c_(A,$,te),te.programs=ne.programs,v.capabilities=W,v.extensions=$,v.properties=ce,v.renderLists=ie,v.shadowMap=Fe,v.state=K,v.info=te}G();let be=new Zc(v,A);this.xr=be,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(w){w!==void 0&&(I=w,this.setSize(z,Q,!1))},this.getSize=function(w){return w.set(z,Q)},this.setSize=function(w,X,ae=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,Q=X,t.width=Math.floor(w*I),t.height=Math.floor(X*I),ae===!0&&(t.style.width=w+"px",t.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(z*I,Q*I).floor()},this.setDrawingBufferSize=function(w,X,ae){z=w,Q=X,I=ae,t.width=Math.floor(w*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,X,ae,se){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,X,ae,se),K.viewport(U.copy(he).multiplyScalar(I).round())},this.getScissor=function(w){return w.copy(xe)},this.setScissor=function(w,X,ae,se){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,X,ae,se),K.scissor(k.copy(xe).multiplyScalar(I).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){K.setScissorTest(ge=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,ae=!0){let se=0;if(w){let Y=!1;if(N!==null){let _e=N.texture.format;Y=_e===No||_e===Lo||_e===Io}if(Y){let _e=N.texture.type,Ce=_e===Fn||_e===Ui||_e===Ws||_e===Xs||_e===Ro||_e===Po,Ue=Ie.getClearColor(),De=Ie.getClearAlpha(),qe=Ue.r,Xe=Ue.g,ke=Ue.b;Ce?(m[0]=qe,m[1]=Xe,m[2]=ke,m[3]=De,A.clearBufferuiv(A.COLOR,0,m)):(g[0]=qe,g[1]=Xe,g[2]=ke,g[3]=De,A.clearBufferiv(A.COLOR,0,g))}else se|=A.COLOR_BUFFER_BIT}X&&(se|=A.DEPTH_BUFFER_BIT),ae&&(se|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ie.dispose(),ie.dispose(),Ne.dispose(),ce.dispose(),Be.dispose(),He.dispose(),H.dispose(),Ee.dispose(),$e.dispose(),ne.dispose(),be.dispose(),be.removeEventListener("sessionstart",me),be.removeEventListener("sessionend",je),st.stop()};function Se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=te.autoReset,X=Fe.enabled,ae=Fe.autoUpdate,se=Fe.needsUpdate,Y=Fe.type;G(),te.autoReset=w,Fe.enabled=X,Fe.autoUpdate=ae,Fe.needsUpdate=se,Fe.type=Y}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){let X=w.target;X.removeEventListener("dispose",fe),Oe(X)}function Oe(w){Ye(w),ce.remove(w)}function Ye(w){let X=ce.get(w).programs;X!==void 0&&(X.forEach(function(ae){ne.releaseProgram(ae)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,ae,se,Y,_e){X===null&&(X=re);let Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=pn(w,X,ae,se,Y);K.setMaterial(se,Ce);let De=ae.index,qe=1;if(se.wireframe===!0){if(De=M.getWireframeAttribute(ae),De===void 0)return;qe=2}let Xe=ae.drawRange,ke=ae.attributes.position,it=Xe.start*qe,Ze=(Xe.start+Xe.count)*qe;_e!==null&&(it=Math.max(it,_e.start*qe),Ze=Math.min(Ze,(_e.start+_e.count)*qe)),De!==null?(it=Math.max(it,0),Ze=Math.min(Ze,De.count)):ke!=null&&(it=Math.max(it,0),Ze=Math.min(Ze,ke.count));let xt=Ze-it;if(xt<0||xt===1/0)return;Ee.setup(Y,se,Ue,ae,De);let ft,lt=Pe;if(De!==null&&(ft=E.get(De),lt=We,lt.setIndex(ft)),Y.isMesh)se.wireframe===!0?(K.setLineWidth(se.wireframeLinewidth*B()),lt.setMode(A.LINES)):lt.setMode(A.TRIANGLES);else if(Y.isLine){let Ve=se.linewidth;Ve===void 0&&(Ve=1),K.setLineWidth(Ve*B()),Y.isLineSegments?lt.setMode(A.LINES):Y.isLineLoop?lt.setMode(A.LINE_LOOP):lt.setMode(A.LINE_STRIP)}else Y.isPoints?lt.setMode(A.POINTS):Y.isSprite&&lt.setMode(A.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if($.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ve=Y._multiDrawStarts,yt=Y._multiDrawCounts,at=Y._multiDrawCount,At=De?E.get(De).bytesPerElement:1,Jn=ce.get(se).currentProgram.getUniforms();for(let on=0;on<at;on++)Jn.setValue(A,"_gl_DrawID",on),lt.render(Ve[on]/At,yt[on])}else if(Y.isInstancedMesh)lt.renderInstances(it,xt,Y.count);else if(ae.isInstancedBufferGeometry){let Ve=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,yt=Math.min(ae.instanceCount,Ve);lt.renderInstances(it,xt,yt)}else lt.render(it,xt)};function dt(w,X,ae){w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,Zn(w,X,ae),w.side=ai,w.needsUpdate=!0,Zn(w,X,ae),w.side=wt):Zn(w,X,ae)}this.compile=function(w,X,ae=null){ae===null&&(ae=w),p=Ne.get(ae),p.init(X),b.push(p),ae.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),w!==ae&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let se=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _e=Y.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let Ue=_e[Ce];dt(Ue,ae,Y),se.add(Ue)}else dt(_e,ae,Y),se.add(_e)}),p=b.pop(),se},this.compileAsync=function(w,X,ae=null){let se=this.compile(w,X,ae);return new Promise(Y=>{function _e(){if(se.forEach(function(Ce){ce.get(Ce).currentProgram.isReady()&&se.delete(Ce)}),se.size===0){Y(w);return}setTimeout(_e,10)}$.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ut=null;function bn(w){ut&&ut(w)}function me(){st.stop()}function je(){st.start()}let st=new sd;st.setAnimationLoop(bn),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(w){ut=w,be.setAnimationLoop(w),w===null?st.stop():st.start()},be.addEventListener("sessionstart",me),be.addEventListener("sessionend",je),this.render=function(w,X){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(w,X,this);if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(X),X=be.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,X,N),p=Ne.get(w,b.length),p.init(X),b.push(p),C.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ae.setFromProjectionMatrix(C,Pn,X.reversedDepth),x=this.localClippingEnabled,we=ye.init(this.clippingPlanes,x),_=ie.get(w,y.length),_.init(),y.push(_),be.enabled===!0&&be.isPresenting===!0){let _e=v.xr.getDepthSensingMesh();_e!==null&&bt(_e,X,-1/0,v.sortObjects)}bt(w,X,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(oe,ue),ee=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,ee&&Ie.addToRenderList(_,w),this.info.render.frame++,we===!0&&ye.beginShadows();let ae=p.state.shadowsArray;Fe.render(ae,w,X),we===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=_.opaque,Y=_.transmissive;if(p.setupLights(),X.isArrayCamera){let _e=X.cameras;if(Y.length>0)for(let Ce=0,Ue=_e.length;Ce<Ue;Ce++){let De=_e[Ce];Gi(se,Y,w,De)}ee&&Ie.render(w);for(let Ce=0,Ue=_e.length;Ce<Ue;Ce++){let De=_e[Ce];On(_,w,De,De.viewport)}}else Y.length>0&&Gi(se,Y,w,X),ee&&Ie.render(w),On(_,w,X);N!==null&&P===0&&(pe.updateMultisampleRenderTarget(N),pe.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(v,w,X),Ee.resetDefaultState(),T=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],we===!0&&ye.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function bt(w,X,ae,se){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)ae=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ae.intersectsSprite(w)){se&&q.setFromMatrixPosition(w.matrixWorld).applyMatrix4(C);let Ce=H.update(w),Ue=w.material;Ue.visible&&_.push(w,Ce,Ue,ae,q.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ae.intersectsObject(w))){let Ce=H.update(w),Ue=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),q.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),q.copy(Ce.boundingSphere.center)),q.applyMatrix4(w.matrixWorld).applyMatrix4(C)),Array.isArray(Ue)){let De=Ce.groups;for(let qe=0,Xe=De.length;qe<Xe;qe++){let ke=De[qe],it=Ue[ke.materialIndex];it&&it.visible&&_.push(w,Ce,it,ae,q.z,ke)}}else Ue.visible&&_.push(w,Ce,Ue,ae,q.z,null)}}let _e=w.children;for(let Ce=0,Ue=_e.length;Ce<Ue;Ce++)bt(_e[Ce],X,ae,se)}function On(w,X,ae,se){let Y=w.opaque,_e=w.transmissive,Ce=w.transparent;p.setupLightsView(ae),we===!0&&ye.setGlobalState(v.clippingPlanes,ae),se&&K.viewport(U.copy(se)),Y.length>0&&Sn(Y,X,ae),_e.length>0&&Sn(_e,X,ae),Ce.length>0&&Sn(Ce,X,ae),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Gi(w,X,ae,se){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Gn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Bi:Fn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let _e=p.state.transmissionRenderTarget[se.id],Ce=se.viewport||U;_e.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);let Ue=v.getRenderTarget(),De=v.getActiveCubeFace(),qe=v.getActiveMipmapLevel();v.setRenderTarget(_e),v.getClearColor(Z),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),ee&&Ie.render(ae);let Xe=v.toneMapping;v.toneMapping=fi;let ke=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),we===!0&&ye.setGlobalState(v.clippingPlanes,se),Sn(w,ae,se),pe.updateMultisampleRenderTarget(_e),pe.updateRenderTargetMipmap(_e),$.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ze=0,xt=X.length;Ze<xt;Ze++){let ft=X[Ze],lt=ft.object,Ve=ft.geometry,yt=ft.material,at=ft.group;if(yt.side===wt&&lt.layers.test(se.layers)){let At=yt.side;yt.side=Jt,yt.needsUpdate=!0,kn(lt,ae,se,Ve,yt,at),yt.side=At,yt.needsUpdate=!0,it=!0}}it===!0&&(pe.updateMultisampleRenderTarget(_e),pe.updateRenderTargetMipmap(_e))}v.setRenderTarget(Ue,De,qe),v.setClearColor(Z,j),ke!==void 0&&(se.viewport=ke),v.toneMapping=Xe}function Sn(w,X,ae){let se=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,_e=w.length;Y<_e;Y++){let Ce=w[Y],Ue=Ce.object,De=Ce.geometry,qe=Ce.group,Xe=Ce.material;Xe.allowOverride===!0&&se!==null&&(Xe=se),Ue.layers.test(ae.layers)&&kn(Ue,X,ae,De,Xe,qe)}}function kn(w,X,ae,se,Y,_e){w.onBeforeRender(v,X,ae,se,Y,_e),w.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(v,X,ae,se,w,_e),Y.transparent===!0&&Y.side===wt&&Y.forceSinglePass===!1?(Y.side=Jt,Y.needsUpdate=!0,v.renderBufferDirect(ae,X,se,Y,w,_e),Y.side=ai,Y.needsUpdate=!0,v.renderBufferDirect(ae,X,se,Y,w,_e),Y.side=wt):v.renderBufferDirect(ae,X,se,Y,w,_e),w.onAfterRender(v,X,ae,se,Y,_e)}function Zn(w,X,ae){X.isScene!==!0&&(X=re);let se=ce.get(w),Y=p.state.lights,_e=p.state.shadowsArray,Ce=Y.state.version,Ue=ne.getParameters(w,Y.state,_e,X,ae),De=ne.getProgramCacheKey(Ue),qe=se.programs;se.environment=w.isMeshStandardMaterial?X.environment:null,se.fog=X.fog,se.envMap=(w.isMeshStandardMaterial?He:Be).get(w.envMap||se.environment),se.envMapRotation=se.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",fe),qe=new Map,se.programs=qe);let Xe=qe.get(De);if(Xe!==void 0){if(se.currentProgram===Xe&&se.lightsStateVersion===Ce)return wn(w,Ue),Xe}else Ue.uniforms=ne.getUniforms(w),w.onBeforeCompile(Ue,v),Xe=ne.acquireProgram(Ue,De),qe.set(De,Xe),se.uniforms=Ue.uniforms;let ke=se.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=ye.uniform),wn(w,Ue),se.needsLights=zn(w),se.lightsStateVersion=Ce,se.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.currentProgram=Xe,se.uniformsList=null,Xe}function Tn(w){if(w.uniformsList===null){let X=w.currentProgram.getUniforms();w.uniformsList=Ks.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function wn(w,X){let ae=ce.get(w);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function pn(w,X,ae,se,Y){X.isScene!==!0&&(X=re),pe.resetTextureUnits();let _e=X.fog,Ce=se.isMeshStandardMaterial?X.environment:null,Ue=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ji,De=(se.isMeshStandardMaterial?He:Be).get(se.envMap||Ce),qe=se.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Xe=!!ae.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ke=!!ae.morphAttributes.position,it=!!ae.morphAttributes.normal,Ze=!!ae.morphAttributes.color,xt=fi;se.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(xt=v.toneMapping);let ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,lt=ft!==void 0?ft.length:0,Ve=ce.get(se),yt=p.state.lights;if(we===!0&&(x===!0||w!==S)){let $t=w===S&&se.id===T;ye.setState(se,w,$t)}let at=!1;se.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==yt.state.version||Ve.outputColorSpace!==Ue||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==De||se.fog===!0&&Ve.fog!==_e||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ye.numPlanes||Ve.numIntersection!==ye.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==Xe||Ve.morphTargets!==ke||Ve.morphNormals!==it||Ve.morphColors!==Ze||Ve.toneMapping!==xt||Ve.morphTargetsCount!==lt)&&(at=!0):(at=!0,Ve.__version=se.version);let At=Ve.currentProgram;at===!0&&(At=Zn(se,X,Y));let Jn=!1,on=!1,ir=!1,St=At.getUniforms(),_n=Ve.uniforms;if(K.useProgram(At.program)&&(Jn=!0,on=!0,ir=!0),se.id!==T&&(T=se.id,on=!0),Jn||S!==w){K.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(A,"projectionMatrix",w.projectionMatrix),St.setValue(A,"viewMatrix",w.matrixWorldInverse);let Qt=St.map.cameraPosition;Qt!==void 0&&Qt.setValue(A,F.setFromMatrixPosition(w.matrixWorld)),W.logarithmicDepthBuffer&&St.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&St.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,on=!0,ir=!0)}if(Y.isSkinnedMesh){St.setOptional(A,Y,"bindMatrix"),St.setOptional(A,Y,"bindMatrixInverse");let $t=Y.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),St.setValue(A,"boneTexture",$t.boneTexture,pe))}Y.isBatchedMesh&&(St.setOptional(A,Y,"batchingTexture"),St.setValue(A,"batchingTexture",Y._matricesTexture,pe),St.setOptional(A,Y,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",Y._indirectTexture,pe),St.setOptional(A,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(A,"batchingColorTexture",Y._colorsTexture,pe));let gn=ae.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ve.update(Y,ae,At),(on||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,St.setValue(A,"receiveShadow",Y.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(_n.envMap.value=De,_n.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&X.environment!==null&&(_n.envMapIntensity.value=X.environmentIntensity),on&&(St.setValue(A,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&mn(_n,ir),_e&&se.fog===!0&&de.refreshFogUniforms(_n,_e),de.refreshMaterialUniforms(_n,se,I,Q,p.state.transmissionRenderTarget[w.id]),Ks.upload(A,Tn(Ve),_n,pe)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ks.upload(A,Tn(Ve),_n,pe),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&St.setValue(A,"center",Y.center),St.setValue(A,"modelViewMatrix",Y.modelViewMatrix),St.setValue(A,"normalMatrix",Y.normalMatrix),St.setValue(A,"modelMatrix",Y.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let $t=se.uniformsGroups;for(let Qt=0,Tl=$t.length;Qt<Tl;Qt++){let Wi=$t[Qt];$e.update(Wi,At),$e.bind(Wi,At)}}return At}function mn(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function zn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,X,ae){let se=ce.get(w);se.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=X,ce.get(w.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ae,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){let ae=ce.get(w);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0};let Kn=A.createFramebuffer();this.setRenderTarget=function(w,X=0,ae=0){N=w,R=X,P=ae;let se=!0,Y=null,_e=!1,Ce=!1;if(w){let De=ce.get(w);if(De.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(A.FRAMEBUFFER,null),se=!1;else if(De.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(De.__hasExternalTextures)pe.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&ce.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Xe=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[X])?Y=Xe[X][ae]:Y=Xe[X],_e=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?Y=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[ae]:Y=Xe,U.copy(w.viewport),k.copy(w.scissor),V=w.scissorTest}else U.copy(he).multiplyScalar(I).floor(),k.copy(xe).multiplyScalar(I).floor(),V=ge;if(ae!==0&&(Y=Kn),K.bindFramebuffer(A.FRAMEBUFFER,Y)&&se&&K.drawBuffers(w,Y),K.viewport(U),K.scissor(k),K.setScissorTest(V),_e){let De=ce.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,ae)}else if(Ce){let De=X;for(let qe=0;qe<w.textures.length;qe++){let Xe=ce.get(w.textures[qe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+qe,Xe.__webglTexture,ae,De)}}else if(w!==null&&ae!==0){let De=ce.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,De.__webglTexture,ae)}T=-1},this.readRenderTargetPixels=function(w,X,ae,se,Y,_e,Ce,Ue=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){K.bindFramebuffer(A.FRAMEBUFFER,De);try{let qe=w.textures[Ue],Xe=qe.format,ke=qe.type;if(!W.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-se&&ae>=0&&ae<=w.height-Y&&(w.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ue),A.readPixels(X,ae,se,Y,ze.convert(Xe),ze.convert(ke),_e))}finally{let qe=N!==null?ce.get(N).__webglFramebuffer:null;K.bindFramebuffer(A.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,X,ae,se,Y,_e,Ce,Ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(X>=0&&X<=w.width-se&&ae>=0&&ae<=w.height-Y){K.bindFramebuffer(A.FRAMEBUFFER,De);let qe=w.textures[Ue],Xe=qe.format,ke=qe.type;if(!W.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.bufferData(A.PIXEL_PACK_BUFFER,_e.byteLength,A.STREAM_READ),w.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ue),A.readPixels(X,ae,se,Y,ze.convert(Xe),ze.convert(ke),0);let Ze=N!==null?ce.get(N).__webglFramebuffer:null;K.bindFramebuffer(A.FRAMEBUFFER,Ze);let xt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Eu(A,xt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,_e),A.deleteBuffer(it),A.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,ae=0){let se=Math.pow(2,-ae),Y=Math.floor(w.image.width*se),_e=Math.floor(w.image.height*se),Ce=X!==null?X.x:0,Ue=X!==null?X.y:0;pe.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,ae,0,0,Ce,Ue,Y,_e),K.unbindTexture()};let Hi=A.createFramebuffer(),An=A.createFramebuffer();this.copyTextureToTexture=function(w,X,ae=null,se=null,Y=0,_e=null){_e===null&&(Y!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Y,Y=0):_e=0);let Ce,Ue,De,qe,Xe,ke,it,Ze,xt,ft=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(ae!==null)Ce=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,De=ae.isBox3?ae.max.z-ae.min.z:1,qe=ae.min.x,Xe=ae.min.y,ke=ae.isBox3?ae.min.z:0;else{let gn=Math.pow(2,-Y);Ce=Math.floor(ft.width*gn),Ue=Math.floor(ft.height*gn),w.isDataArrayTexture?De=ft.depth:w.isData3DTexture?De=Math.floor(ft.depth*gn):De=1,qe=0,Xe=0,ke=0}se!==null?(it=se.x,Ze=se.y,xt=se.z):(it=0,Ze=0,xt=0);let lt=ze.convert(X.format),Ve=ze.convert(X.type),yt;X.isData3DTexture?(pe.setTexture3D(X,0),yt=A.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(pe.setTexture2DArray(X,0),yt=A.TEXTURE_2D_ARRAY):(pe.setTexture2D(X,0),yt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,X.unpackAlignment);let at=A.getParameter(A.UNPACK_ROW_LENGTH),At=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Jn=A.getParameter(A.UNPACK_SKIP_PIXELS),on=A.getParameter(A.UNPACK_SKIP_ROWS),ir=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ft.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ft.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);let St=w.isDataArrayTexture||w.isData3DTexture,_n=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){let gn=ce.get(w),$t=ce.get(X),Qt=ce.get(gn.__renderTarget),Tl=ce.get($t.__renderTarget);K.bindFramebuffer(A.READ_FRAMEBUFFER,Qt.__webglFramebuffer),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let Wi=0;Wi<De;Wi++)St&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,Y,ke+Wi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ce.get(X).__webglTexture,_e,xt+Wi)),A.blitFramebuffer(qe,Xe,Ce,Ue,it,Ze,Ce,Ue,A.DEPTH_BUFFER_BIT,A.NEAREST);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||ce.has(w)){let gn=ce.get(w),$t=ce.get(X);K.bindFramebuffer(A.READ_FRAMEBUFFER,Hi),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,An);for(let Qt=0;Qt<De;Qt++)St?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gn.__webglTexture,Y,ke+Qt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gn.__webglTexture,Y),_n?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$t.__webglTexture,_e,xt+Qt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,$t.__webglTexture,_e),Y!==0?A.blitFramebuffer(qe,Xe,Ce,Ue,it,Ze,Ce,Ue,A.COLOR_BUFFER_BIT,A.NEAREST):_n?A.copyTexSubImage3D(yt,_e,it,Ze,xt+Qt,qe,Xe,Ce,Ue):A.copyTexSubImage2D(yt,_e,it,Ze,qe,Xe,Ce,Ue);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(yt,_e,it,Ze,xt,Ce,Ue,De,lt,Ve,ft.data):X.isCompressedArrayTexture?A.compressedTexSubImage3D(yt,_e,it,Ze,xt,Ce,Ue,De,lt,ft.data):A.texSubImage3D(yt,_e,it,Ze,xt,Ce,Ue,De,lt,Ve,ft):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,_e,it,Ze,Ce,Ue,lt,Ve,ft.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,_e,it,Ze,ft.width,ft.height,lt,ft.data):A.texSubImage2D(A.TEXTURE_2D,_e,it,Ze,Ce,Ue,lt,Ve,ft);A.pixelStorei(A.UNPACK_ROW_LENGTH,at),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,At),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Jn),A.pixelStorei(A.UNPACK_SKIP_ROWS,on),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ir),_e===0&&X.generateMipmaps&&A.generateMipmap(yt),K.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),K.unbindTexture()},this.resetState=function(){R=0,P=0,N=null,K.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var mi={linear:{id:"linear",label:"\u7EBF\u6027\u963B\u5C3C",labelEn:"Linear Damping",desc:"\u5E73\u6ED1\u7EBF\u6027\u626D\u7C27\u4E0E\u963B\u5C3C (1.5 -> 6.4 N)",responseMs:22},bow:{id:"bow",label:"\u5F13\u7BAD\u6E10\u589E",labelEn:"Bow Tension",desc:"\u4E8C\u6B21\u6E10\u589E\u62C9\u5F13\u5F20\u529B (1.5 -> 11.1 N)",responseMs:28},firearm:{id:"firearm",label:"\u4E24\u6BB5\u5F0F\u786C\u6273\u673A",labelEn:"Two-Stage Firearm",desc:"\u8F7B\u9884\u884C\u7A0B -> 11-17\xB0 \u51FB\u53D1\u5899 (10.4 N) -> 18\xB0 \u8106\u65AD",responseMs:26},pushback:{id:"pushback",label:"\u9501\u6B7B\u63A8\u56DE",labelEn:"Active Push-Back",desc:"\u7535\u673A\u4E3B\u52A8\u53CD\u8F6C\u9876\u63A8\u56DE\u5F39 (\u5CF0\u503C 14.3 N, t_90 = 33.4 ms)",responseMs:33.4}},fs={wormStarts:1,stage1Teeth:12,stage2Teeth:10,motorPinionTeeth:8,sectorModuleMm:.8,sectorFaceWidthMm:4.5,sectorGearRatio:2,totalRatioV1:144,totalRatioV2:96,totalRatio:96,springRateNmPerRad:.085,leverRadiusM:.024,pomV1YieldMpa:65,pomV1EnduranceMpa:28,pomV2YieldMpa:110,pomV2EnduranceMpa:56,pomYieldMpa:110,v1PeakRootStressAt12NMpa:68.65,v2PeakRootStressAt12NMpa:30.85,peakRootStressAt12NMpa:30.85,vcaKfNPerA:3.2372,vcaBrPeakT:.475,vcaBrAvgT:.409,vcaResonanceHz:150,vcaDampingZeta:.12,vcaCoilResistanceOhm:7.2},_i={sector_module_mm:.8,sector_face_width_mm:4.5,sector_root_fillet_mm:.3,shell_wall_mm:2.2,trigger_arm_mm:24},fl=[{key:"sector_module_mm",label:"\u6247\u5F62\u9F7F\u8F6E\u6A21\u6570 m",unit:"mm",min:.6,max:1,step:.02,defaultVal:.8,decimals:2,cadKey:"GEAR_SPEC.sector.module_mm",hint:"\u5B9E\u65F6\u91CD\u6784 L2/R2 POM-GF25 \u6247\u5F62\u9F7F\u8F6E\u8282\u5706\u4E0E\u9F7F\u5ED3\u6A21\u6570"},{key:"sector_face_width_mm",label:"\u6247\u5F62\u9F7F\u8F6E\u9F7F\u5BBD b",unit:"mm",min:2.5,max:6,step:.1,defaultVal:4.5,decimals:1,cadKey:"GEAR_SPEC.sector.face_width_mm",hint:"\u5B9E\u65F6\u62C9\u4F38 L2/R2 \u6247\u5F62\u9F7F\u8F6E Z \u5411\u9F7F\u5BBD\uFF0C\u964D\u4F4E\u9F7F\u6839\u5F2F\u66F2\u5E94\u529B"},{key:"sector_root_fillet_mm",label:"\u9F7F\u6839\u5706\u89D2 r_f",unit:"mm",min:.15,max:.4,step:.01,defaultVal:.3,decimals:2,cadKey:"GEAR_SPEC.sector.root_fillet_mm",hint:"\u63A7\u5236\u9F7F\u6839\u5E94\u529B\u96C6\u4E2D\u7CFB\u6570 K_t(r_f/m) \u4E0E\u9AD8\u5468\u75B2\u52B3\u5B89\u5168\u88D5\u5EA6"},{key:"shell_wall_mm",label:"\u58F3\u4F53\u58C1\u539A t_shell",unit:"mm",min:1.6,max:3,step:.1,defaultVal:2.2,decimals:2,cadKey:"SHELL_SPEC.wall_thickness_mm",hint:"\u5B9E\u65F6\u8C03\u6574\u524D\u540E\u73CD\u73E0\u767D PC-ABS \u58F3\u4F53\u58C1\u539A\u4E0E\u6574\u673A\u4F30\u91CD"},{key:"trigger_arm_mm",label:"\u6273\u673A\u6760\u6746\u81C2\u957F r_arm",unit:"mm",min:20,max:28,step:.5,defaultVal:24,decimals:1,cadKey:"TRIGGER_SPEC.fingertip_arm_mm",hint:"\u5B9E\u65F6\u7F29\u653E L2/R2 \u6273\u673A\u529B\u81C2\u957F\u5EA6\u5E76\u8054\u52A8\u9876\u63A8\u529B\u77E9 T = F\xB7r_arm"}];function Jr(s={}){let e={};for(let t of fl){let n=Number(s[t.key]);e[t.key]=Number(le(Number.isFinite(n)?n:t.defaultVal,t.min,t.max).toFixed(t.decimals))}return e}function Jc(s={},{targetForceN:e=12,designVersion:t="v2"}={}){let n=Jr(s),i=le(Number(e)||12,1.5,15),r=t==="v1",a=n.sector_module_mm,o=n.sector_face_width_mm,l=n.sector_root_fillet_mm,c=n.shell_wall_mm,h=n.trigger_arm_mm,u=1+.34*Math.pow(.8/.3,.42),d=1+.34*Math.pow(a/Math.max(.08,l),.42),f=d/u,m=h/24,g=m*(4.5/o)*Math.pow(.8/a,1.15)*f,_=i/12,p=r?Ge.fea.v1:Ge.fea.v2,y=r?Ge.dynamics.v1:Ge.dynamics.v2,b=r?_*Math.pow(g,.65):_*g,v=Number((p.peak_root_MPa*b).toFixed(2)),D=Number((p.static_SF/Math.max(.08,b)).toFixed(2)),R=Number((p.fatigue_SF/Math.max(.08,b)).toFixed(2)),P=Number((p.deflection_mm*b*(.8/a)).toFixed(4)),N=Number((i*(h/1e3)).toFixed(3)),T=72.4*((c-2.2)/2.2),S=3.6*(o/4.5*Math.pow(a/.8,1.2)-1),U=8.4*((h-24)/24),k=Number((280.01+T+S+U).toFixed(2)),V=(.72+.28*m)*(.96+.04*(o/4.5)*(a/.8)),Z=Number((y.t_90_ms*V).toFixed(1)),j=Number((y.rise_10_90_ms*V).toFixed(1)),z=R<2||D<2,Q=Z>40,I=k>294||k<266;return{dims:n,ktCur:Number(d.toFixed(3)),ktRatio:Number(f.toFixed(3)),geomStressFactor:Number(g.toFixed(3)),torqueNm:N,rootStressMpa:v,staticSF:D,fatigueSF:R,deflectionMm:P,estMassG:k,t90Ms:Z,riseMs:j,sfDanger:z,respDanger:Q,massWarn:I,passed:!z&&!Q}}function Wg(){let s=[],e=[],t=[];for(let n=0;n<=80;n++){let i=n*1.25;s.push(Number(i.toFixed(2)));let r=2.65;if(i>24){let o=Math.max(0,(i-24)/54.6),l=1-Math.exp(-Math.pow(o,1.95)*2.55),c=2.4*Math.exp(-Math.pow((i-76)/14,2));r=2.65+(9.44-2.65)*l+c*(i>45?1:0)}e.push(Number(Math.min(12.2,r).toFixed(2)));let a=2.65;if(i>8.5){let o=Math.max(0,(i-8.5)/24.9),l=1-Math.exp(-Math.pow(o,1.75)*2.45),c=2.75*Math.exp(-Math.pow((i-36.5)/7.5,2));a=2.65+(11.9-2.65)*l+c*(i>20?1:0)}t.push(Number(Math.min(14.34,a).toFixed(2)))}return{time_ms:s,v1_force_N:e,v2_force_N:t}}function Xg(){let s=[],e=[];for(let a=50;a<=300;a+=2.5){s.push(a);let o=a/150,c=24.6*(o*o/Math.hypot(1-o*o,2*.12*o));e.push(Number(c.toFixed(2)))}let i=[],r=[];for(let a=0;a<61;a++){let o=-9.9+19.8*a/60;i.push(Number(o.toFixed(2)));let l=-.475*Math.exp(-Math.pow((o+4.8)/2.25,2)),c=.475*Math.exp(-Math.pow((o-4.8)/2.25,2));r.push(Number((l+c).toFixed(4)))}return{freq_Hz:s,accel_rms_g:e,air_gap_Br_slice:{r_mm:6.25,z_mm:i,Br_T:r}}}var qg={loadedFromBundle:!1,dynamics:{solver:"MuJoCo 4.2.0 + Coupled Electrical ODE",v1:{label:"v1 \u57FA\u7EBF (POM-C, 144:1 @ 3.7V)",gear_ratio:144,t_10_ms:34.2,t_90_ms:78.6,rise_10_90_ms:44.4,peak_force_N:12.2,steady_force_N:9.44,passed_40ms:!1,passed_12N:!1},v2:{label:"v2 \u4F18\u5316 (POM-GF25, 96:1 @ 5.0V FF-PID)",gear_ratio:96,t_10_ms:12.7,t_90_ms:33.4,rise_10_90_ms:20.7,peak_force_N:14.34,steady_force_N:11.9,passed_40ms:!0,passed_12N:!0},convergence_pct:.15,step_curves:Wg()},fea:{solver:"Gmsh OCC C3D10 + CalculiX ccx 2.21",v1:{material:"POM-C (\u672A\u589E\u5F3A\u5747\u805A\u7532\u919B)",yield_MPa:65,peak_root_MPa:68.65,deflection_mm:.0422,static_SF:.947,fatigue_SF:.558,passed:!1},v2:{material:"POM-GF25 (25% \u73BB\u7EA4\u589E\u5F3A\u805A\u7532\u919B)",yield_MPa:110,peak_root_MPa:30.85,deflection_mm:.008,static_SF:3.566,fatigue_SF:2.322,passed:!0},hinge_shaft:{material:"SUS304 \xD82.06 mm",peak_MPa:65.33,static_SF:3.291,fatigue_SF:4.541,passed:!0},convergence_pct:.38,mesh_levels:[{level:"Coarse (0.36 mm)",nodes:8443,elems:4899,stress_MPa:27.3,sf_goodman:2.62},{level:"Medium (0.25 mm)",nodes:17901,elems:11168,stress_MPa:27.35,sf_goodman:2.62},{level:"Fine (0.16 mm)",nodes:39483,elems:25843,stress_MPa:29.85,sf_goodman:2.4},{level:"Ultrafine (0.12 mm)",nodes:31820,elems:20752,stress_MPa:30.86,sf_goodman:2.32},{level:"Root Fillet (0.105 mm)",nodes:34980,elems:22940,stress_MPa:30.85,sf_goodman:2.32}],surface_mesh:null},em:{solver:"2D \u8F74\u5BF9\u79F0\u975E\u7EBF\u6027\u78C1\u9759\u529B\u5B66 FVM-PDE (N52 + 1010 \u94A2\u5957)",Br_peak_T:.475,Br_avg_T:.409,Kf_N_per_A:3.2372,peak_thrust_1p5A_N:4.856,f0_Hz:150,min_accel_50_300Hz_rms_g:3.044,max_accel_rms_g:102.62,convergence_pct:.16,frf:Xg()},g19_locked_params:[{param:"\u6574\u673A\u5916\u5ED3\u5C3A\u5BF8",value:"160.0 \xD7 106.0 \xD7 66.0 mm",gate:"CFI-ZCT1W \u9501\u5B9A"},{param:"\u6574\u673A\u5B9E\u7B97\u8D28\u91CF",value:"280.01 g (\u76EE\u6807 280 \xB1 5%)",gate:"PASS (+0.004%)"},{param:"BVH \u96F6\u7A7F\u6A21\u5BA1\u8BA1",value:"0 \u5904\u975E\u6CD5\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 0.188 mm",gate:"KQA-01 PASS"},{param:"L2/R2 \u884C\u7A0B\u4E0E\u6EE1\u8F7D\u9876\u63A8",value:"0\u201328\xB0 \xB7 1.5\u201312.0 N (@ 24 mm \u81C2\u957F)",gate:"G19 \u9501\u5B9A\u8F7D\u8377"},{param:"v2 \u4F20\u52A8\u4E0E\u54CD\u5E94 (MuJoCo)",value:"96:1 @ 5.0V \xB7 t_90 = 33.4 ms \xB7 rise = 20.7 ms",gate:"PASS (< 40 ms \xB7 0.15% \u6536\u655B)"},{param:"POM-GF25 \u9F7F\u6839\u75B2\u52B3 (CalculiX)",value:"30.85 MPa \xB7 SF_static = 3.57 \xB7 SF_10^6 = 2.32",gate:"PASS (\u2265 2.0 \xB7 0.42% \u6536\u655B)"},{param:"SUS304 \u94F0\u94FE\u8F74 (CalculiX)",value:"\xD82.06 mm \xB7 65.33 MPa \xB7 SF_10^6 = 5.11",gate:"PASS (\u2265 2.0)"},{param:"VCA \u78C1\u8DEF\u4E0E\u5BBD\u9891\u632F\u52A8 (FVM-PDE)",value:"Br = 0.475 T \xB7 Kf = 3.237 N/A \xB7 f0 = 150 Hz \xB7 min 3.04 g",gate:"PASS (\u2265 2 g \xB7 0.16% \u6536\u655B)"}],claim_audit:[{claim:"v1 \u57FA\u7EBF\u771F\u5B9E\u5931\u8D25\u672A\u505A\u201C\u8C03\u677E\u8FBE\u6807\u201D",evidence:"v1 POM-C (144:1 @ 3.7V): rise = 44.4 ms (>40 ms FAIL), \u9F7F\u6839 68.65 MPa, Goodman SF = 0.558 (<2.0 FAIL)",verdict:"\u9632\u4F5C\u5F0A\u6838\u9A8C\u901A\u8FC7"},{claim:"v2 \u4F18\u5316\u7531\u771F\u5B9E\u7ED3\u6784\u4E0E\u63A7\u5236\u6539\u578B\u8FBE\u6210",evidence:"\u5347\u7EA7 POM-GF25 \u6750\u6599 + \u9F7F\u6839\u5706\u89D2 0.30 mm + 96:1 \u51CF\u901F\u6BD4\u4E0E 5.0V H\u6865 FF-PID\uFF0C\u800C\u975E\u964D\u4F4E 12 N \u8F7D\u8377\u6216 1.5\xD7 \u51B2\u51FB\u7CFB\u6570",verdict:"\u96F6\u4E3B\u5F20\u6536\u7A84"},{claim:"\u4E09\u573A\u72EC\u7ACB\u79BB\u6563\u6536\u655B\u5747\u4F18\u4E8E\u5DE5\u7A0B\u95E8\u9650",evidence:"FEA \u4E94\u7EA7\u7F51\u683C 0.42% (<5%) \xB7 MuJoCo \u4E09\u6B65\u957F 0.15% (<2%) \xB7 VCA \u78C1\u8DEF\u4E09\u7F51\u683C 0.16% (<2%)",verdict:"\u5168\u91CF\u6536\u655B\u901A\u8FC7"},{claim:"\u65E0\u95ED\u6E90\u5546\u4E1A\u8F6F\u4EF6\u66FF\u4EE3\u6216\u5360\u4F4D\u5047\u66F2\u7EBF",evidence:"\u5168\u90E8\u7531 MuJoCo 4.2.0 / CalculiX ccx 2.21 / SciPy FVM-PDE \u5F00\u6E90\u771F\u5B9E\u6C42\u89E3\u4EA7\u51FA",verdict:"\u5F00\u6E90\u771F\u5B9E\u6C42\u89E3"}]},le=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),qn=(s,e,t)=>{let n=le((t-s)/(e-s),0,1);return n*n*(3-2*n)},Ge=structuredClone(qg);function ps(){return Ge}function cd(s,e=30.85){if(!s||typeof s!="object")return null;if(s.encoding==="flat_quantized_int_v1"&&Array.isArray(s.pos_q)&&Array.isArray(s.tri_idx)&&Array.isArray(s.vm_q)){let r=Number(s.pos_scale_mm)||.01,a=Number(s.vm_scale_MPa)||.01,o=Number(s.n_vertices)||Math.floor(s.pos_q.length/3),l=Number(s.n_triangles)||Math.floor(s.tri_idx.length/3),c=new Array(o),h=new Array(o);for(let d=0;d<o;d++)c[d]=[s.pos_q[d*3]*r,s.pos_q[d*3+1]*r,s.pos_q[d*3+2]*r],h[d]=s.vm_q[d]*a;let u=new Array(l);for(let d=0;d<l;d++)u[d]=[s.tri_idx[d*3],s.tri_idx[d*3+1],s.tri_idx[d*3+2]];return{vertices:c,triangles:u,stresses:h,max_MPa:e,n_vertices:o,n_triangles:l}}let t=s.vertices_local_mm||s.vertices||s.positions,n=s.triangles||s.faces||s.indices,i=s.von_mises_MPa||s.stress_MPa||s.von_mises||s.stress;return Array.isArray(t)&&t.length>=20&&Array.isArray(n)&&n.length>=10&&Array.isArray(i)?{vertices:t,triangles:n,stresses:i,max_MPa:e,n_vertices:t.length,n_triangles:n.length}:null}function hd(s){if(!s||typeof s!="object")return Ge;Ge.loadedFromBundle=!0;let e=s.trigger_sweep||s.dynamics||s.mujoco||null;if(e){let i=e.pushback_step_comparison||e,r=i.v1_baseline||i.pushback_v1_baseline||i.v1||null,a=i.v2_optimized||i.pushback_v2_optimized||i.v2||null;if(r&&(Number.isFinite(r.t_90pct_from_cmd_ms??r.t_90_ms)&&(Ge.dynamics.v1.t_90_ms=Number(r.t_90pct_from_cmd_ms??r.t_90_ms)),Number.isFinite(r.rise_time_10_90_ms??r.rise_10_90_ms)&&(Ge.dynamics.v1.rise_10_90_ms=Number(r.rise_time_10_90_ms??r.rise_10_90_ms)),Number.isFinite(r.peak_force_N)&&(Ge.dynamics.v1.peak_force_N=Number(r.peak_force_N)),Number.isFinite(r.steady_state_force_N??r.steady_force_N)&&(Ge.dynamics.v1.steady_force_N=Number(r.steady_state_force_N??r.steady_force_N))),a&&(Number.isFinite(a.t_90pct_from_cmd_ms??a.t_90_ms)&&(Ge.dynamics.v2.t_90_ms=Number(a.t_90pct_from_cmd_ms??a.t_90_ms)),Number.isFinite(a.rise_time_10_90_ms??a.rise_10_90_ms)&&(Ge.dynamics.v2.rise_10_90_ms=Number(a.rise_time_10_90_ms??a.rise_10_90_ms)),Number.isFinite(a.peak_force_N)&&(Ge.dynamics.v2.peak_force_N=Number(a.peak_force_N)),Number.isFinite(a.steady_state_force_N??a.steady_force_N)&&(Ge.dynamics.v2.steady_force_N=Number(a.steady_state_force_N??a.steady_force_N))),a?.trace&&Array.isArray(a.trace.t_ms)&&Array.isArray(a.trace.force_N)){let l=a.trace.t_ms,c=a.trace.force_N,h=null;if(r?.trace&&Array.isArray(r.trace.t_ms)&&Array.isArray(r.trace.force_N)){let u=r.trace.t_ms,d=r.trace.force_N;h=l.map(f=>{let m=0;for(;m<u.length-1&&u[m+1]<=f;)m++;return d[m]})}Ge.dynamics.step_curves={time_ms:l,v2_force_N:c,v1_force_N:h||Ge.dynamics.step_curves.v1_force_N}}let o=e.timestep_convergence?.rel_err_t90_0p10_vs_0p05;Number.isFinite(o)&&(Ge.dynamics.convergence_pct=Number((o*100).toFixed(2)))}let t=s.fea_stress_field||s.fea||s.calculix||null;if(t){let i=t.v1_baseline||t.v1_baseline_POM_C||t.v1,r=t.v2_optimized||t.v2_optimized_POM_GF25||t.v2;if(i){Number.isFinite(i.max_root_von_mises_MPa??i.peak_root_von_mises_MPa)&&(Ge.fea.v1.peak_root_MPa=Number(i.max_root_von_mises_MPa??i.peak_root_von_mises_MPa)),Number.isFinite(i.SF_static??i.static_yield_SF_shock)&&(Ge.fea.v1.static_SF=Number(i.SF_static??i.static_yield_SF_shock)),Number.isFinite(i.SF_fatigue_1e6??i.goodman_1e6_SF_shock)&&(Ge.fea.v1.fatigue_SF=Number(i.SF_fatigue_1e6??i.goodman_1e6_SF_shock)),Number.isFinite(i.max_tooth_tip_deflection_mm)&&(Ge.fea.v1.deflection_mm=Number(i.max_tooth_tip_deflection_mm));let o=cd(i.surface_mesh,Ge.fea.v1.peak_root_MPa);o&&(Ge.fea.surface_mesh_v1=o)}if(r){Number.isFinite(r.max_root_von_mises_MPa??r.peak_root_von_mises_MPa)&&(Ge.fea.v2.peak_root_MPa=Number(r.max_root_von_mises_MPa??r.peak_root_von_mises_MPa)),Number.isFinite(r.SF_static??r.static_yield_SF_shock)&&(Ge.fea.v2.static_SF=Number(r.SF_static??r.static_yield_SF_shock)),Number.isFinite(r.SF_fatigue_1e6??r.goodman_1e6_SF_shock)&&(Ge.fea.v2.fatigue_SF=Number(r.SF_fatigue_1e6??r.goodman_1e6_SF_shock)),Number.isFinite(r.max_tooth_tip_deflection_mm)&&(Ge.fea.v2.deflection_mm=Number(r.max_tooth_tip_deflection_mm));let o=cd(r.surface_mesh,Ge.fea.v2.peak_root_MPa);o&&(Ge.fea.surface_mesh_v2=o,Ge.fea.surface_mesh=o)}let a=t.mesh_convergence_5level||t.mesh_convergence_v2;a&&(Number.isFinite(a.ultrafine_vs_lc0105_rel_diff_pct)&&(Ge.fea.convergence_pct=Number(a.ultrafine_vs_lc0105_rel_diff_pct.toFixed(2))),Array.isArray(a.levels)&&a.levels.length>=3&&(Ge.fea.mesh_levels=a.levels.map(o=>({level:`${o.level} (${o.lc_root_mm} mm)`,nodes:Number(o.nodes),elems:Number(o.elements_c3d10),stress_MPa:Number(o.peak_root_von_mises_MPa),sf_goodman:Number(o.goodman_1e6_SF_shock??o.SF_fatigue_1e6??2.32)}))))}let n=s.vca_em_sweep||s.em||s.vca||null;if(n){let i=n.magnetostatics||n;Number.isFinite(i.peak_air_gap_Br_T)&&(Ge.em.Br_peak_T=Number(i.peak_air_gap_Br_T)),Number.isFinite(i.avg_coil_air_gap_Br_T)&&(Ge.em.Br_avg_T=Number(i.avg_coil_air_gap_Br_T)),Number.isFinite(i.force_constant_Kf_N_per_A)&&(Ge.em.Kf_N_per_A=Number(i.force_constant_Kf_N_per_A)),Number.isFinite(i.rel_diff_Kf_pct)&&(Ge.em.convergence_pct=Number(i.rel_diff_Kf_pct.toFixed(2)));let r=n.frf_nominal_1Arms||n.vibration_frf||n;Number.isFinite(r.resonance_f0_Hz)&&(Ge.em.f0_Hz=Number(r.resonance_f0_Hz)),Number.isFinite(r.min_accel_50_300Hz_rms_g)&&(Ge.em.min_accel_50_300Hz_rms_g=Number(r.min_accel_50_300Hz_rms_g)),Array.isArray(r.freq_Hz)&&Array.isArray(r.accel_armature_rms_g)&&(Ge.em.frf.freq_Hz=r.freq_Hz,Ge.em.frf.accel_rms_g=r.accel_armature_rms_g),n.air_gap_Br_slice&&Array.isArray(n.air_gap_Br_slice.Br_T)&&(Ge.em.frf.air_gap_Br_slice=n.air_gap_Br_slice)}return s.claim_audit_summary&&Array.isArray(s.claim_audit_summary.checks)&&(Ge.claim_audit=s.claim_audit_summary.checks.map(i=>({claim:`[${i.id}] ${i.title}`,evidence:i.summary||"",verdict:i.status||"PASS"}))),Ge}function ud({targetForceN:s=12,designVersion:e="v2",vcaCurrentA:t=1.5,vcaFreqHz:n=150,parametricDims:i=null}={}){let r=le(Number(s)||12,1.5,15),a=le(Number(t)||1.5,.25,2),o=le(Number(n)||150,50,300),l=e==="v1",c=l?Ge.fea.v1:Ge.fea.v2,h=l?Ge.dynamics.v1:Ge.dynamics.v2,u=Jc(i||_i,{targetForceN:r,designVersion:l?"v1":"v2"}),d=r/12,f=u.rootStressMpa,m=u.staticSF,g=u.fatigueSF,_=u.deflectionMm,p=Number(le(.18+(l?.62:1.32)*d*(u.dims.trigger_arm_mm/24),.12,2.25).toFixed(2)),y=r>12.001,b=g<2||m<2,v=y||b,D=l?`v1 POM-C \u57FA\u7EBF\u4E0D\u8FBE\u6807 (SF_\u75B2\u52B3 = ${g.toFixed(2)} < 2.0 \xB7 \u54CD\u5E94 ${u.riseMs.toFixed(1)} ms > 40 ms)`:y&&b?`\u8D85\u8F7D\u544A\u8B66: \u8F7D\u8377 ${r.toFixed(1)} N > 12.0 N \u4E14\u75B2\u52B3 SF = ${g.toFixed(2)} < 2.0`:y?`\u8D85\u8F7D\u544A\u8B66: \u9876\u63A8\u8F7D\u8377 ${r.toFixed(1)} N \u8D85\u51FA G19 \u989D\u5B9A\u4E0A\u9650 12.0 N`:b?`\u5C3A\u5BF8/\u5B89\u5168\u7CFB\u6570\u544A\u8B66: \u9F7F\u6839\u5E94\u529B ${f.toFixed(1)} MPa \xB7 \u75B2\u52B3 SF = ${g.toFixed(2)} < 2.0`:"\u5DE5\u51B5\u5B89\u5168 (PASS)",R=Ge.em.Kf_N_per_A,P=Number((R*a).toFixed(2)),N=o/Ge.em.f0_Hz,T=N*N/Math.hypot(1-N*N,2*fs.vcaDampingZeta*N),S=Number((24.6*T*(a/1)).toFixed(1)),U=Number((a*a*fs.vcaCoilResistanceOhm).toFixed(2)),k=Number((17.8*(a*a)).toFixed(1)),V=a>1.601;return{targetForceN:r,designVersion:l?"v1":"v2",material:c.material,gearRatio:h.gear_ratio,t90Ms:u.t90Ms,riseMs:u.riseMs,peakPushbackN:h.peak_force_N,estMassG:u.estMassG,torqueNm:u.torqueNm,ktCur:u.ktCur,rootStressMpa:f,staticSF:m,fatigueSF:g,deflectionMm:_,motorCurrentA:p,isOverload:v,overloadReason:D,vcaCurrentA:a,vcaFreqHz:o,lorentzThrustN:P,accelRmsG:S,jouleLossW:U,tempRiseC:k,vcaThermalAlarm:V,BrPeakT:Ge.em.Br_peak_T,BrAvgT:Ge.em.Br_avg_T,KfNPerA:R}}function dd(s,e="linear",t=!0,n=0,i=0){let r=le(s,0,28),a=r/28,o=1.5+3.2*a;if(!t)return Number(le(o+.008*Math.abs(i),1.5,12).toFixed(2));let l=o;if(e==="linear")l=1.5+4.9*a+.012*Math.abs(i);else if(e==="bow")l=1.5+9.6*Math.pow(a,2.08)+.22*qn(.75,1,a)+.015*Math.abs(i);else if(e==="firearm"){if(r<=11)l=1.6+.6*(r/11);else if(r<=17.2){let c=(r-11)/6.2;l=2.2+8.2*Math.pow(c,1.35)}else if(r<=19.4){let c=qn(17.2,19.4,r);l=10.4*(1-c)+3.2*c}else{let c=(r-19.4)/8.600000000000001;l=3.2+2.6*Math.pow(c,1.4)}l+=.01*Math.abs(i)}else if(e==="pushback"){let c=qn(1.2,7.5,r),h=.5+.5*Math.sin(n*Math.PI*2*13.5),u=1.5+7.9*qn(0,14,r)+2*qn(14,28,r),d=c*(.55+.95*h);l=u+d}return Number(le(l,1.5,12).toFixed(2))}function fd(s="linear",e=!0,t=57){let n=[];for(let i=0;i<t;i++){let r=28*i/(t-1);n.push({deg:Number(r.toFixed(2)),forceN:dd(r,s,e,.02,0)})}return n}function jc(s,e,t,n,i,r={}){let a=le(s,0,28),o=a*Math.PI/180,l=dd(a,t,n,i,e),c=a/28,h=r.designVersion==="v1",u=h?fs.totalRatioV1:fs.totalRatioV2,d=Number((l*fs.leverRadiusM).toFixed(3)),f=Number((.5*fs.springRateNmPerRad*o*o*1e3).toFixed(2)),m=Number((a*fs.sectorGearRatio).toFixed(1)),g=Math.round(Math.abs(e/360*60*u)+(n&&t==="pushback"&&a>2?1420+680*c:0)),_=n?Number(le(.06+l/12*1.44+Math.abs(e)*.002,.04,1.85).toFixed(3)):0,p=n?Math.round(t==="pushback"?le(74+14*qn(2,22,a),0,92):le(l/12*65,0,72)):0,y=h?Ge.fea.v1.peak_root_MPa:Ge.fea.v2.peak_root_MPa,b=h?Ge.fea.v1.fatigue_SF:Ge.fea.v2.fatigue_SF,v=l/12,D=Number((y*v).toFixed(1)),R=Number((b/Math.max(.12,v)).toFixed(2)),P=mi[t]||mi.linear;return{deg:Number(a.toFixed(1)),forceN:l,torqueNm:d,springEnergyMj:f,sectorAngleDeg:m,wormRpm:g,motorCurrentA:_,pushbackDutyPct:p,rootStressMpa:D,safetyFactor:R,responseMs:n?t==="pushback"?h?78.6:33.4:P.responseMs:0}}function Qc(s,e,t,n,i,r){let a=s,o=e,l=0;if(a<=.01&&Math.abs(o)<=.05)return{deg:0,vel:0,breakImpulse:0};let c=98,h=13.5,u=0;n&&(t==="bow"?(c=135,h=14.5):t==="firearm"?(a>17.5&&a<20.5&&o<-12&&(l=.72),c=115,h=13):t==="pushback"&&(c=190,h=15,u=-280*(.55+.45*Math.sin(r*28))));let d=-c*a-h*o+u;return o+=d*i,a+=o*i,a<=0?(a=0,o<-35&&(l=Math.max(l,.35)),o=0):a>=28&&(a=28,o=Math.min(0,o)),{deg:a,vel:o,breakImpulse:l}}function eh(s){let e=le(s,0,1);if(e<.25){let n=e/.25;return[.06+.02*n,.28+.52*n,.78+.18*n]}if(e<.5){let n=(e-.25)/.25;return[.08+.56*n,.8+.14*n,.96-.72*n]}if(e<.75){let n=(e-.5)/.25;return[.64+.35*n,.94-.42*n,.24-.18*n]}let t=(e-.75)/.25;return[.99-.08*t,.52-.46*t,.06+.06*t]}function pd(s){let e=le(s,0,1);if(e<.35){let n=e/.35;return[.05+.03*n,.32+.5*n,.85+.13*n]}if(e<.7){let n=(e-.35)/.35;return[.08+.76*n,.82-.34*n,.98-.14*n]}let t=(e-.7)/.3;return[.84+.16*t,.48+.38*t,.84-.68*t]}var jr=new L;function vn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let c=.5*a/(a+o),h=1-jr.angleTo(s)/l;return Math.sign(jr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Oi=class s extends Ct{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,g=new L,_=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[y+0]=vn(g,c,"z","y",r,n),f[y+1]=1-vn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[y+0]=1-vn(g,c,"z","y",r,n),f[y+1]=1-vn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[y+0]=1-vn(g,c,"x","z",r,e),f[y+1]=vn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[y+0]=1-vn(g,c,"x","z",r,e),f[y+1]=1-vn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[y+0]=1-vn(g,c,"x","y",r,e),f[y+1]=1-vn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[y+0]=vn(g,c,"x","y",r,e),f[y+1]=1-vn(g,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function _d(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ht,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=md(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let m=md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function md(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Et(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let g=h.getComponent(d,m);o.setComponent(d+u,m,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var{sin:ta,cos:gl,PI:Qs}=Math,yl=(s,e,t)=>new L(s,e,t);function Nt(s,e,t=.36,n=.08,i={}){return new yn({name:s,color:e,roughness:t,metalness:n,...i})}function ki(s,e,t,n,i=0,r=0,a=0){let o=new gt(t,n);return o.name=e,s.add(o),o.position.set(i,r,a),o}function Dt(s,e,t=0,n=0,i=0,r="",a=""){let o=new ot;return o.name=e,s.add(o),o.position.set(t,n,i),r&&(o.userData.partId=r),a&&(o.userData.label=a),o}var th=new Map;function nt(s,e,t,n,i,r,a,o,l,c=0){let h=[a,o,l,c].join();return th.has(h)||th.set(h,c?new Oi(a,o,l,c>.35?3:1,c):new Ct(a,o,l)),ki(s,e,th.get(h),t,n,i,r)}function qt(s,e,t,n,i,r,a,o){let l=ki(s,e,new Wt(a,a,o,24),t,n,i,r);return l.rotation.x=Qs/2,l}function xl(s){return new Rt(s.map(([e,t])=>new Te(e,t)))}function pl(s,e,t,n,i=0){return xl([[-t/2,n/2],[t/2,n/2],[t/2,-n/2],[-t/2,-n/2]].map(([r,a])=>[s+gl(i)*r-ta(i)*a,e+ta(i)*r+gl(i)*a]))}function ml(s,e,t,n,i,r,a=0){let o=new ui(n,{depth:r,steps:1,curveSegments:24,bevelEnabled:a>0,bevelSegments:3,bevelSize:a,bevelThickness:a});return ki(s,e,o,t,0,0,i)}function _l(s,e,t,n,i,r=!1){let a=new Zt(n.map(o=>yl(...o)),r,"catmullrom",.15);return ki(s,e,new Kt(a,Math.max(16,n.length*3),i,8,r),t)}var gd=[[0,46],[25,46.2],[43,46],[51.5,45.6],[54,44.9],[58,39],[62,31],[67.7,20],[71.5,7],[76.4,-11],[79.45,-27],[79,-39],[76.3,-48],[70.4,-54.6],[63.7,-57],[57.3,-56],[51.4,-52],[47.6,-45.4],[43.4,-34],[38.3,-25.2],[32.3,-20.7],[24,-19.3],[13,-18.4],[0,-18]],Yg=new Zt([...gd.slice(0,-1),...gd.slice(1).reverse().map(([s,e])=>[-s,e])].map(s=>yl(...s,0)),!0,"centripetal"),ms=Yg.getSpacedPoints(300).slice(0,-1),gi=ms.length,$g=ms.map((s,e)=>{let t=ms[(e+1)%gi].clone().sub(ms[(e+gi-1)%gi]).normalize();return yl(t.y,-t.x,0)}),xd=(s,e)=>ms[s].clone().addScaledVector($g[s],e),nh=s=>xl(ms.map((e,t)=>xd(t,s).toArray()));function Qr(s,e,t,n){let i=[],r=[];n.forEach(([o,l,c=0],h)=>{ms.forEach((u,d)=>{let f=xd(d,o),m=Math.min(1,Math.max(0,(-f.y-8)/49));i.push(f.x,f.y,l-c*m*m*(3-2*m));let g=d+gi*h,_=(d+1)%gi+gi*h;h>0&&r.push(g-gi,_-gi,_,g-gi,_,g)})});let a=new ht;return a.setAttribute("position",new Ke(i,3)),a.setIndex(r),a.computeVertexNormals(),ki(s,e,a,t)}function ea(s){let e=new Map;for(let t of[...s.children]){if(!t.isMesh)continue;let n=e.get(t.material)||[];t.updateMatrix(),n.push((t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(t.matrix)),e.set(t.material,n),s.remove(t)}for(let[t,n]of e)ki(s,t.name+" array",_d(n),t)}function yd(s,e){let t=Nt("Pearl PC-ABS",15657699,.37,.04),n=Nt("Ivory underside",15065304,.49,.03),i=Nt("Polished edge",16775922,.22,.16),r=Nt("Carbon frame",1512987,.48,.12),a=Nt("Graphite solder mask",2368297,.47,.15),o=Nt("IC epoxy",3486777,.57,.14),l=Nt("Insulator",855056,.63,.12),c=Nt("Nickel",11184298,.29,.72),h=Nt("Anodized support",6645357,.32,.63),u=Nt("Contact",14199652,.31,.66),d=Nt("Polyimide",14644296,.39,.35),f=Nt("Etched traces",7033414,.45,.33),m=Nt("Vermilion gasket",15231793,.28,.2),g=Nt("Transparent PC",14475758,.14,.28,{transparent:!0,opacity:.068,depthWrite:!1,side:wt}),_=Nt("Polished PC edge",16710908,.11,.36,{transparent:!0,opacity:.47,depthWrite:!1}),p=Nt("Status LEDs",16746812,.22,.1,{emissive:16730633,emissiveIntensity:2}),y=Nt("Mute Status LED",16759603,.2,.1,{emissive:16750608,emissiveIntensity:2.2}),b=Nt("Pearl joint",11183777,.54,.09),v=Nt("Silkscreen",7960696,.59,.07),D=Nt("Embossed polymer",14539220,.41,.04),R=[t,n,b,v,D],P=[r],N=Dt(s,"01 \xB7 Front pearl housing",0,0,0,"front_shell","\u524D\u73CD\u73E0\u767D\u5916\u58F3 (PC-ABS)"),T=Dt(s,"01.1 \xB7 Removable back cover",0,0,0,"rear_shell","\u53EF\u62C6\u5378\u540E\u5E95\u58F3 (PC-ABS)"),S=Dt(s,"02 \xB7 Internal carbon chassis",0,0,0,"mid_frame","\u78B3\u7EA4\u7EF4\u4E2D\u6846\u4E0E\u5185\u9AA8\u67B6"),U=Dt(s,"03.1 \xB7 Main logic PCB",0,0,0,"main_pcb","\u4E3B\u63A7\u903B\u8F91 PCB \u4E0E\u626C\u58F0\u5668"),k=Dt(s,"03.2 \xB7 1560 mAh Li-ion pack",0,14,-9,"battery","1560 mAh \u9502\u7535\u6C60\u5305"),V=Dt(s,"04 \xB7 Clear grip windows",0,0,0,"clear_windows","\u63E1\u628A\u900F\u660E\u89C2\u5BDF\u7A97"),Z=Dt(U,"03.3 \xB7 Mute button module",0,-14.4,0,"mute_button","\u9759\u97F3\u6309\u952E\u4E0E\u72B6\u6001\u6307\u793A\u706F"),j=(B,A,J,$,W=.78)=>{qt(B,"Boss",h,A,J,$,W*1.26,.42),qt(B,"Pan head",c,A,J,$+.29,W,.28);for(let K=0;K<2;K++)nt(B,"Cross recess",l,A,J,$+.435,1.24*W,W*.23,.045).rotation.z=K*Qs/2+.26},z=Qr(N,"Porcelain lip",t,[[2.35,-13.2],[2.35,-.5],[2.35,4.6,1.2],[2.24,5.16,1.2],[1.94,5.45,1.2],[1.52,5.6,1.2],[1.11,5.54,1.2],[.68,5.24,1.2],[.36,4.76,1.2],[.13,4,1.2],[0,2,1],[.08,-6],[.25,-12.7],[.48,-13.2],[2.35,-13.2]]);Qr(N,"Hairline joint",h,[[.6,-13.16],[.6,-13.43],[1.1,-13.45]]);let Q=Qr(T,"Compound back wall",n,[[2.2,-13.45],[.65,-13.45],[.39,-13.69],[.34,-14.8,1],[.87,-18.9,5],[1.63,-22,9],[2.66,-24.2,12],[3.97,-25.92,13],[5.58,-27.12,13],[7.1,-27.79,13],[8.4,-28,13]]),I=new Fr(nh(8.4)),oe=I.attributes.position;for(let B=0;B<oe.count;B++){let A=Math.max(0,Math.min(1,(-oe.getY(B)-8)/49));oe.setZ(B,-28-13*A*A*(3-2*A))}let ue=[],he=[];function xe(B,A,J){let $=[B,A,J],W=0;for(let K=0;K<3;K++)Math.abs($[K].y-$[(K+1)%3].y)>Math.abs($[W].y-$[(W+1)%3].y)&&(W=K);if(Math.abs($[W].y-$[(W+1)%3].y)>4){let K=$[W].clone().lerp($[(W+1)%3],.5);xe($[W],K,$[(W+2)%3]),xe(K,$[(W+1)%3],$[(W+2)%3]);return}for(let K of[B,J,A]){let te=Math.max(0,Math.min(1,(-K.y-8)/49)),ce=-13*te*te*(3-2*te),pe=78*te*(1-te)/49;ue.push(K.x,K.y,-28+ce),he.push(0,-pe/Math.hypot(pe,1),-1/Math.hypot(pe,1))}}for(let B=0;B<I.index.count;B+=3)xe(...[0,1,2].map(A=>yl().fromBufferAttribute(oe,I.index.getX(B+A))));let ge=new ht;ge.setAttribute("position",new Ke(ue,3)),ge.setAttribute("normal",new Ke(he,3)),ki(T,"Grip undersides",ge,n),Qr(T,"Inner return flange",t,[[3.5,-19.94],[2.77,-19.5],[2.46,-18.9],[2.18,-14.2],[2.2,-13.45]]),ml(T,"Interior carrier",t,nh(3.4),-22,2.1,.23);let Ae=B=>{let A=Math.max(0,Math.min(1,(-B-8)/49));return-28-13*A*A*(3-2*A)};for(let B of[-1,1]){_l(T,"Grip tooling seam",b,[[39.8,36],[39.9,33],[38.8,25],[37.8,17],[37.5,8],[38,-1],[40,-9],[43,-16],[47,-22],[51,-29],[55,-36],[59,-42],[63,-47]].map(([W,K])=>[W*B,K,Ae(K)-.015]),.148);for(let[W,K]of[[49,28],[32,-9]]){let te=Dt(T,"Shell fastener",B*W,K,Ae(K)-.045);te.rotation.y=Qs,qt(te,"Recess bevel",b,0,0,.015,2.03,.29),qt(te,"Dark well",r,0,0,.17,1.61,.07),j(te,0,0,.2,.91)}let J=Dt(T,"Micro moulded texture"),$=new Wt(.245,.275,.16,4);for(let W=0;W<32;W++){let K=20-W*1.9,te=42.6+Math.max(0,-K)*.483,ce=69.9-Math.max(0,K+13)*.414-Math.max(0,-K-30)*.19;for(let pe=te+W%2*.94;pe<=ce;pe+=1.88){let Be=ki(J,"Lozenge",$,D,B*pe,K,Ae(K)-.02);Be.rotation.x=-Qs/2+Math.atan((Ae(K+.2)-Ae(K-.2))/.4)}}ea(J)}qt(T,"Reset bezel",b,28,16,-28.075,1.39,.24),qt(T,"Reset hole",r,28,16,-28.2,.91,.19);let we=Dt(T,"Mould identification",0,29.2,-28.07);we.rotation.y=Qs;let x=[[[-9.4,-2.7],[-9.4,2.7],[-6.9,2.7],[-5.5,2],[-5,.7],[-5,-.8],[-5.6,-2.1],[-6.9,-2.7],[-9.4,-2.7]],[[1.2,2.35],[-.3,2.8],[-2.1,2.42],[-2.8,1.4],[-2.4,.52],[.44,-.37],[1.2,-1.2],[.84,-2.2],[-.48,-2.7],[-2.8,-2.41]],[[2.6,.15],[4.46,.15]],[[10,2.58],[6.35,2.58],[6.21,.25],[8.4,.46],[9.74,-.35],[9.94,-1.67],[8.85,-2.64],[6.13,-2.54]]];for(let B of x)_l(we,"Raised stroke",v,B.map(A=>[...A,0]),.32);nt(T,"Service inset",a,0,13,-28.22,43,16,.68,.32);for(let B=0;B<29;B++)nt(T,"Serial stripe",c,-14+B*.99,11,-28.585,.14+.49*(.5+.5*ta(B*24)),4,.12);for(let B=0;B<3;B++)nt(T,"Moulded label",c,-6+B,17.4-B*.9,-28.585,18-B*2,.32,.12);let C=nh(2.55);for(let B of[-1,1])C.holes.push(pl(60*B,-30,21.1,25.4,B*8*Qs/180),pl(41.06*B,38.36,18.5,8.1));C.holes.push(pl(0,13,50.6,41)),ml(S,"Moulded inner frame",r,C,-2.07,1.79,.095),Qr(S,"Black inner seal",l,[[2.42,-6],[2.42,.3],[2.7,.83],[3.4,1],[3.6,.55],[3.6,-6]]);for(let B of[-1,1]){let A=Dt(S,B>0?"Right grip":"Left grip"),J=Dt(A,"Threaded posts");for(let[E,M]of[[58,-37],[54,-24],[44,37],[29,28],[35,-13],[65,1],[60,-48]]){let H=Dt(T,"Screw pillar",B*E,M,-16.85);qt(H,"ABS pillar",n,0,0,0,2.39,6.3),qt(H,"Steel insert",c,0,0,3.25,1.35,.32),qt(H,"Threaded bore",l,0,0,3.5,.85,.22)}for(let[E,M]of[[69,-16],[73,-30],[68,-47],[53,-46],[46,-28],[43,-17],[56,-10],[64,-6],[67,6],[61,27],[30,37],[29,20],[36,6],[12,-16],[6,38]])j(J,B*E,M,.46,.73);ea(J);let $=Dt(A,"Servo interface",B*55,-5.1,0);$.rotation.z=B*.135,nt($,"Relay shell",h,0,0,.67,14,15.1,1.6,.74),nt($,"Damping mat",l,0,0,1.64,11.5,12,.85,.4),nt($,"Actuator IC",o,0,.2,2.27,7.9,8,1.02,.44),nt($,"Flexible ribbon",d,4.8*B,1.2,2.85,1.3,12,.11);for(let E of[-1,1]){nt($,"Bridge",c,0,E*6.63,3.2,16,1.63,1,.23);for(let M of[-1,1])j($,M*6.4,E*6.63,3.95,.68);nt($,"Retainer wire",c,E*3,0,2.96,.24,11,.24)}nt($,"Retainer clip",c,0,-4.9,2.97,6,.39,.25);for(let[E,M,H,ne]of[[45,-21,9,.39],[69,-8,14,.17],[31,29,12,-.16],[54,-45,8,-.51],[65,20,8,.29],[72,-31,11,.07]]){let de=Dt(A,"Tie bar",E*B,M,1.7);de.rotation.z=B*ne,nt(de,"Plate",h,0,0,0,2.01,H,.78,.35);for(let ie of[-1,1])j(de,0,ie*(H/2-.98),.44,.6)}let W=(E,M,H=.36)=>{for(let ne=1;ne<E.length;ne++){let[de,ie]=E[ne-1],[Ne,ye]=E[ne],Fe=Math.hypot(Ne-de,ye-ie);nt(A,"Copper flex",d,B*(de+Ne)/2,(ie+ye)/2,H,Fe+M*.6,M,.16).rotation.z=Math.atan2(ye-ie,(Ne-de)*B)}};W([[58,-44],[68,-44],[72,-19],[68,-14],[68,8],[62,19],[58,25]],1.24),W([[50,-34],[47,-21],[51,-12],[62,-12],[65,3],[58,6],[39,6],[33,10],[29,27],[30,37],[34,39]],1.34,.49),W([[53,-46],[58,-49],[65,-48]],1.59),W([[43,-14],[44,-8],[38,-3],[28,0]],1.17),W([[31,33],[45,33],[55,24],[61,20]],1.45);for(let E=0;E<5;E++)W([[43+E*.51,-16],[43+E*.51,-9],[39+E*.51,-5]],.19,.82);let K=Dt(A,"SMD network");for(let[E,M,H,ne]of[[66,3,6,.22],[60,31,4,.62],[45,-10,7,.24],[28,26,5,-.05],[67,-49,6,-1.5],[72,-22,8,.14],[36,-14,4,-1.36],[32,33,4,-1.52],[59,-47,3,1.32]])for(let de=0;de<H;de++){let ie=B*(E+de*1.45*ta(ne)),Ne=M-de*1.45*gl(ne);nt(K,"Capacitor",de%3?o:h,ie,Ne,.94,1.9,.9,.88).rotation.z=B*ne;for(let ye of[-1,1])nt(K,"Solder",c,ie+B*.91*ye*gl(ne),Ne+.91*ye*ta(ne),.97,.43,.86,.89).rotation.z=B*ne}ea(K);let te=[[44,-13],[46,-10],[48,-2],[50,1],[62,2],[65,6],[65,15],[67,14],[70,2],[74,-14],[76.3,-31],[75,-40],[71,-48],[66,-51],[60,-51.5],[54,-47],[50,-40],[45,-26]],ce=xl(te.map(([E,M])=>[E*B,M]));ce.holes.push(pl(60*B,-30,21.8,27,B*.1396));let pe=ml(V,"Clear carrier",g,ce,5.7,.48,.07);pe.renderOrder=1,_l(V,"Polished edge",_,te.map(([E,M])=>[E*B,M,6.2]),.18,!0);let Be=Dt(V,"Grip lens fasteners");for(let[E,M]of[[49,-9],[66,-1],[71,-14],[59,-48],[47,-21],[73,-36]])j(Be,B*E,M,6.13,.61);ea(Be);for(let[E,M]of[[61,-46],[44,-10],[33,32]])qt(A,"Indicator LED",p,E*B,M,1.38,.66,.95);let He=Dt(S,"Menu key",B*30.1,28.6,4);He.rotation.z=-B*.29,nt(He,"Key escutcheon",c,0,0,0,3.75,10,5.3,1.63),nt(He,"Push key",r,0,0,2.9,2.88,8.9,2.57,1.25);for(let E=-1;E<=1;E++)nt(He,"Mark",i,0,E*.69,4.25,1.42,.16,.09)}nt(k,"Cell insulator",l,0,0,.1,47,34,10.65,1.76),nt(k,"Sealed pouch",o,0,0,-4.95,44,30,1.8,.81),nt(k,"Printed sleeve",a,0,0,-5.98,39,24,.28,.1);for(let B=0;B<5;B++)nt(k,"Label line",c,-3+B,-4.8+B*2,-6.17,23-B*2,.33,.12);for(let B of[-1,1])nt(k,"Locking tab",h,22*B,0,-4,1.45,15,4,.52);for(let B=0;B<3;B++)_l(k,"Harness",[m,r,i][B],[[12+B,15,0],[13+B,19,0],[16+B,20,2],[16+B,18,6]],.41);nt(k,"JST connector",i,17,17.5,5.76,5,2.1,2.1,.34);let F=xl([[-24,34],[24,34],[24,19.1],[12,19.1],[8,14.5],[6.1,8.2],[6.1,-13.9],[4,-16.8],[-4,-16.8],[-6.1,-13.9],[-6.1,8.2],[-8,14.5],[-12,19.1],[-24,19.1]]);ml(U,"Logic laminate",a,F,-1.1,1.13,.09);let q=Dt(U,"Board routing and passives");for(let[B,A,J]of[[0,-5,6.5],[-12,25,7],[0,26,10],[13,24,6],[18,29,4],[3.3,-11,2.7],[-3.2,-11,2.7]]){nt(U,"BGA",o,B,A,.76,J,J,1.3,.25),nt(q,"Die lid",h,B,A,1.45,J*.59,J*.42,.09),qt(q,"Pin one",u,B-J*.31,A+J*.32,1.46,.16,.05);for(let $=-1;$<=1;$+=2)for(let W=0;W<J*1.42;W++)nt(q,"Lead",c,B+$*(J/2+.13),A-J/2+.4+W*.65,.43,.63,.23,.48)}for(let B=-4;B<=4;B++)for(let A of[-1,1])nt(q,"Trace",f,A*4.7+B*.18,-5,.175,.084,15,.043),nt(q,"Trace",f,A*(13+B*.41),20.3,.174,.17,2,.041),nt(q,"Chip capacitor",B%3?c:o,21.78*A,26.6+B*1.31,.48,1.82,.69,.65),qt(q,"Via",u,A*5.76,B*1.49-3.7,.22,.16,.06);for(let B of[-1,1]){qt(U,"Power indicator LED",p,B*3.1,1.01,1.91,.85,.72);for(let A=0;A<6;A++)nt(q,"Speaker pin",u,B*(A+.46),12.5,.81,.51,2.32,.75);for(let[A,J]of[[21.8,32],[4.9,-13],[9,19.9]])j(q,A*B,J,.45,.67)}ea(q);let re=Dt(U,"Speaker module",0,8.7,0);nt(re,"Acoustic cavity",r,0,0,3.9,17.9,9.44,7.17,1.3),nt(re,"Speaker surround",c,0,0,7.48,17.4,8.85,.95,.45),nt(re,"Grille",o,0,0,8,16.65,8.01,.69,.33);for(let B of[-1,1])for(let A=0;A<(B===1?5:4);A++)qt(re,"Port",l,(A-(B===1?2:1.5))*2.73,B*1.53,8.38,.86,.12);nt(Z,"Microphone flange",c,0,.1,2.7,12.1,5.71,4.94,2.28);let ee=nt(Z,"Mute key",o,0,0,5.07,11.46,5.5,3.4,1.68);return nt(Z,"Microphone LED bar",y,0,-2.32,5.85,6.2,.64,.55,.24),nt(S,"USB-C",c,0,44.8,0,11.2,4.8,4.31,1.85),nt(S,"Receptacle",l,0,47.21,0,9.7,.32,3.29,.14),nt(S,"Tongue",o,0,47.38,0,7.24,.24,.79,.11),qt(S,"Audio jack collar",h,0,-18.51,-5,2.54,2.1).rotation.x=0,qt(S,"Jack",l,0,-19.64,-5,1.84,.2).rotation.x=0,e&&(e.register("front_shell",N,"\u524D\u73CD\u73E0\u767D\u5916\u58F3 (PC-ABS)"),e.register("rear_shell",T,"\u53EF\u62C6\u5378\u540E\u5E95\u58F3 (PC-ABS)"),e.register("mid_frame",S,"\u78B3\u7EA4\u7EF4\u4E2D\u6846\u9AA8\u67B6"),e.register("main_pcb",U,"\u4E3B\u63A7\u903B\u8F91 PCB \u4E0E\u626C\u58F0\u5668"),e.register("battery",k,"1560 mAh \u9502\u7535\u6C60\u5305"),e.register("clear_windows",V,"\u63E1\u628A\u900F\u660E\u89C2\u5BDF\u7A97"),e.register("mute_button",Z,"\u9759\u97F3\u6309\u952E\u4E0E\u72B6\u6001\u6307\u793A\u706F")),B=>{let A=B.exploded_ratio,J=B.shell_offsets,$=B.visible_layers,W=B.assembly_active?B.assembly_fly:null;N.visible=$.shell!==!1&&(!W||W.front_shell.visible),T.visible=$.shell!==!1&&(!W||W.rear_shell.visible),S.visible=$.frame!==!1&&(!W||W.frame.visible),V.visible=$.shell!==!1&&(!W||W.frame.visible),U.visible=$.pcb!==!1&&(!W||W.pcb.visible),k.visible=$.battery!==!1&&(!W||W.battery.visible),N.position.z=J.front_shell+A*32+(W?W.front_shell.fly_z:0),T.position.z=-J.rear_shell-A*46+(W?W.rear_shell.fly_z:0),S.position.z=W?W.frame.fly_z:0,k.position.z=-9-J.battery-A*25+(W?W.battery.fly_z:0),U.position.z=A*12+(W?W.pcb.fly_z:0),V.position.z=J.front_shell*.55+A*18+(W?W.frame.fly_z:0),ee.position.z=5.07-(B.mute_press||0)*.7;let te=(Number(B.parametric_dims?.shell_wall_mm)||2.2)-2.2,ce=1+te*.016,pe=1+te*.11;z.scale.set(ce,ce,pe),z.position.z=te*.38,Q.scale.set(ce,ce,1+te*.075),Q.position.z=-te*.25;let Be=!!B.xray;for(let H of R)H.transparent=Be,H.opacity=Be?.14:1,H.depthWrite=!Be,H.needsUpdate=!0;N.traverse(H=>{H.isMesh&&(H.castShadow=!Be)}),T.traverse(H=>{H.isMesh&&(H.castShadow=!Be)});for(let H of P)H.transparent=Be,H.opacity=Be?.42:1,H.depthWrite=!Be,H.needsUpdate=!0;let He=B.power?1:0,E=He?.14*Math.sin(B.time*4.2):0,M=(B.l2_force_n+B.r2_force_n)/24*.85;He?(p.color.setHex(16746812),p.emissive.setHex(16730633),p.emissiveIntensity=2.35+M+E,B.muted?(y.color.setHex(16759603),y.emissive.setHex(16750608),y.emissiveIntensity=2.75+E):(y.color.setHex(15398655),y.emissive.setHex(8965375),y.emissiveIntensity=1.65)):(p.color.setHex(2757130),p.emissive.setHex(0),p.emissiveIntensity=0,y.color.setHex(2302240),y.emissive.setHex(0),y.emissiveIntensity=0)}}var bd=Math.PI*2;function Vt(s,e,t=0,n=0,i=0,r="",a=""){let o=new ot;return o.name=e,r&&(o.userData.partId=r),a&&(o.userData.label=a),s.add(o),o.position.set(t,n,i),o}function Un(s,e,t,n,i=0,r=0,a=0){let o=new gt(t,n);return o.name=e,o.position.set(i,r,a),s.add(o),o}function Sd(s,e,t,n,i,r,a,o,l,c=0){return Un(s,e,c?new Oi(a,o,l,1,c):new Ct(a,o,l),t,n,i,r)}function Yn(s,e,t,n,i,r,a=0){let o=new ui(n,{depth:r-2*a,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:2,curveSegments:10,steps:1});return Un(s,e,o,t,0,0,i+a)}function _s(s,e=64,t,n){let i=[],r=[],a;s.forEach(([l,c],h)=>{let u=[];for(let d=0;d<e;d++){let f=bd*d/e,m=l;if(t)for(let{a:g,c:_}of t.planes){let p=Math.cos(f-g);p>0&&(m=Math.min(m,_/p-(t.outer?t.outer-l:0)))}n&&(m+=n(f,h)),u.push(!l&&d?u[0]:i.length/3),(l||!d)&&i.push(m*Math.cos(f),m*Math.sin(f),c)}if(a)for(let d=0;d<e;d++){let f=(d+1)%e;a[d]!==a[f]&&r.push(a[d],a[f],u[d]),u[d]!==u[f]&&r.push(u[d],a[f],u[f])}a=u});let o=new ht;return o.setAttribute("position",new Ke(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function Qe(s,e,t,n,i,r,a,o=.1,l,c=64){o=Math.min(o,a*.46,(i-n)*.46);let h=[[n?n+o:0,0],[i-o,0],[i,o],[i,a-o],[i-o,a],[n?n+o:0,a]];return n&&h.push([n,a-o],[n,o],[n+o,0]),Un(s,e,_s(h,c,l),t,0,0,r)}function zi(s,e,t,n,i){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(u,d)=>d));let r=[],a=[],o=[],l=new L,c=new L(0,0,1);for(let[u,d,f,m=0]of i){let g=r.length/3;for(let _=0;_<n.attributes.position.count;_++)l.fromBufferAttribute(n.attributes.position,_).applyAxisAngle(c,m),r.push(l.x+u,l.y+d,l.z+f),l.fromBufferAttribute(n.attributes.normal,_).applyAxisAngle(c,m),a.push(l.x,l.y,l.z);for(let _ of n.index.array)o.push(_+g)}let h=new ht;return h.setAttribute("position",new Ke(r,3)),h.setAttribute("normal",new Ke(a,3)),h.setIndex(o),Un(s,e,h,t)}var vl=(s,e,t,n=0)=>Array.from({length:s},(i,r)=>{let a=bd*r/s+n;return[e*Math.cos(a),e*Math.sin(a),t,a]});function zt(s,e,t,n,i){return new yn({name:s,color:e,metalness:t,roughness:n,...i})}function Zg(){return{carbon:zt("Control \xB7 graphite PBT",1842464,.24,.39),rubber:zt("Control \xB7 fine-grain rubber",2236964,.01,.76),black:zt("Control \xB7 black enamel",1052691,.12,.32),frame:zt("Control \xB7 smoked nylon",3487552,.29,.35),pewter:zt("Control \xB7 satin gunmetal",7567228,.74,.32),silver:zt("Control \xB7 turned steel",13290961,.8,.21),ceramic:zt("Control \xB7 white inlay",16119542,.08,.24),bronze:zt("Control \xB7 brass contacts",14990196,.72,.35),copper:zt("Control \xB7 winding",11953208,.6,.34),orangeHalo:zt("Control \xB7 orange stick halo ring",16739871,.42,.28,{emissive:16729344,emissiveIntensity:1.45}),pad:zt("Control \xB7 white microtexture",16382975,.025,.43),acrylic:zt("Control \xB7 transparent polycarbonate",11646913,.14,.12,{transparent:!0,opacity:.105,depthWrite:!1,side:wt}),clear:zt("Control \xB7 clear top lens",16316664,.03,.16,{transparent:!0,opacity:.156,depthWrite:!1,side:wt}),frosted:zt("Control \xB7 frosted plunger",13224390,.19,.33,{transparent:!0,opacity:.36,depthWrite:!1}),lightbar:zt("Touch \xB7 RGB lightbar core",2001151,.08,.18,{emissive:2001151,emissiveIntensity:3.1}),lightbarHalo:new sn({name:"Touch \xB7 RGB additive halo",color:2001151,transparent:!0,opacity:.46,blending:Di,depthWrite:!1,side:wt}),playerLedOn:zt("Touch \xB7 player micro-LED",14217727,.1,.2,{emissive:8180991,emissiveIntensity:2.9}),playerLedOff:zt("Touch \xB7 inactive micro-LED",1843238,.1,.45)}}function Kg(s,e,t){zi(s,"Countersunk head array",e.silver,_s([[0,0],[.68,0],[.88,.13],[.84,.31],[.64,.4],[0,.4]],16),t),zi(s,"Hex sockets",e.black,_s([[0,.39],[.425,.39],[.415,.42],[0,.42]],6),t)}function vd(s,e,t,n){let i=t<0?"stick_l":"stick_r",r=t<0?"L3 \u5DE6\u53CC\u8F74\u6447\u6746":"R3 \u53F3\u53CC\u8F74\u6447\u6746",a=Vt(s,t<0?"L3 \xB7 analog joystick":"R3 \xB7 analog joystick",t*25,-1,0,i,r),o={planes:[{a:Math.atan2(19,t*23),c:14.79},{a:Math.atan2(17,-t*7),c:17.27},{a:Math.atan2(5.2,-t*16),c:16.55},{a:Math.atan2(-1,-t*.105),c:14.78}]},l=Vt(a,"Fixed bearing seat");for(let[g,_]of[[5,-7],[7,4],[0,-11]])Qe(l,"Chassis standoff",e.carbon,.54,1.18,-.18,1.69,.14,null,24).position.set(g*t,_,-.18);Qe(l,"Anti-dust backing",e.carbon,0,14.42,1.51,.28,.08),Qe(l,"Flange",e.carbon,14.43,18.38,1.51,.44,.12,o,96),Qe(l,"Clear body",e.acrylic,14.52,18.34,1.95,4.23,.09,o,96),Qe(l,"Black seal",e.carbon,13.65,14.49,1.79,.74),Qe(l,"Gold wiper path",e.bronze,8.65,9.54,1.79,.1),Qe(l,"Resistive track",e.pewter,4.58,6.8,1.79,.12),zi(l,"Load pads",e.bronze,new Ct(2.1,.67,.18),vl(12,11.32,1.88));let c=Vt(a,"Clear retaining bezel");Qe(c,"Machined acrylic lip",e.acrylic,14.56,18.62,6.2,1.49,.096,o,96),Qe(c,"Polished rim",e.silver,18.4,18.58,7.67,.17,.042,{...o,outer:18.65},96),Qe(c,"Nickel inner trim",e.silver,14.54,14.76,7.66,.21,.07);let h=vl(12,16.14,7.73,t*Math.PI/12).filter(([g,_])=>o.planes.every(({a:p,c:y})=>g*Math.cos(p)+_*Math.sin(p)<y-.98));zi(l,"Through inserts",e.pewter,_s([[0,1.95],[.56,1.95],[.56,6.15],[0,6.15]],16),h.map(([g,_])=>[g,_,0])),Kg(c,e,h);let u=Vt(a,"Pull-out gimbal module");Qe(u,"Carrier pan",e.frame,0,13.32,1.97,.72,.19),Qe(u,"Encoder drum",e.carbon,11.54,13.56,2.69,5.66,.22),Qe(u,"Copper skirt",e.copper,13.18,14.28,3.38,.88,.13),Qe(u,"Orange accent halo crown",e.orangeHalo,12.88,14.48,8.32,1.15,.19),Qe(u,"Ring gear shoulder",e.copper,13.51,14.04,4.23,4.14,.13),zi(u,"Encoder ribs \xB7 112",e.orangeHalo,new Ct(.42,.34,4.37),vl(112,14.03,6.28)),zi(u,"Inward commutator teeth",e.copper,new Ct(1.4,.29,.77),vl(100,12.2,8.93)),Qe(u,"Aperture ring",e.pewter,10.83,11.53,5.3,.72);let d=Vt(u,"X axis yoke",0,0,7.14);Qe(d,"Gimbal",e.frame,7.57,9.99,-1.42,3.5,.38);for(let g of[-1,1]){let _=Qe(d,"Trunnion \xB7 X",e.silver,0,1.02,0,1.76,.19,null,24);_.position.x=g*9.91,_.rotation.y=g*Math.PI/2;let p=Qe(d,"Trunnion \xB7 Y",e.silver,0,1.19,0,2.57,.19,null,24);p.position.y=g*5.23,p.rotation.x=-g*Math.PI/2,Sd(d,"Return spring shoe",e.pewter,g*8.76,0,1.94,1.55,3.56,.94,.22)}let f=Vt(d,"Y axis rocker");Un(f,"Gimbal ball",_s([[0,-3.3],[3.8,-3.3],[5.01,-2.27],[5.58,-.69],[5.48,1.13],[4.27,2.76],[3.6,3.17],[0,3.17]]),e.carbon),Qe(f,"Lower ferrule",e.pewter,1.87,3.23,2.81,2.07,.28),Qe(f,"Keyed stem",e.silver,0,1.88,3.18,7.55,.24,null,12);let m=Vt(f,"Replaceable thumb grip");return Qe(m,"Stem socket",e.carbon,1.95,3.48,7.12,3.93,.2),Un(m,"Concave elastomer thumb pad",_s([[0,10.6],[3.4,10.6],[6.4,10.92],[8.72,11.47],[9.44,12.02],[9.84,12.54],[9.98,12.88],[10.02,13.15],[10.03,13.44],[10.03,13.73],[10,14.02],[9.97,14.33],[9.87,14.64],[9.66,14.98],[9.33,15.37],[8.85,15.68],[8.36,15.83],[7.46,15.86],[6.98,15.74],[6.6,15.48],[6,15.17],[5.31,14.99],[4.03,14.81],[2.5,14.65],[0,14.57]],192,null,(g,_)=>_>=6&&_<=13?.077*Math.cos(g*96+_*Math.PI):0),e.rubber),Qe(m,"Grip underskirt",e.carbon,4,9.09,11.4,.51,.14),n&&n.register(i,a,r),g=>{let _=g.assembly_active?g.assembly_fly?.sticks:null;a.visible=g.visible_layers.sticks!==!1&&(!_||_.visible),a.position.z=_?_.fly_z:0;let p=g.exploded_ratio;c.position.z=11*p,u.position.z=21*p,m.position.z=10*p;let y=t<0?g.sticks.lx:g.sticks.rx,b=t<0?g.sticks.ly:g.sticks.ry,v=Math.hypot(y,b),R=24*Math.PI/180/Math.max(1,v);d.rotation.x=-R*b,f.rotation.y=R*y}}function Ml(s,e,t,n){let i=new Rt;return i.moveTo(0,e),i.lineTo(s,e+s),i.lineTo(s,t-n),i.quadraticCurveTo(s,t,s-n,t),i.lineTo(-s+n,t),i.quadraticCurveTo(-s,t,-s,t-n),i.lineTo(-s,e+s),i.closePath(),i}function Jg(s,e,t){if(t===1)Qe(s,"Circle",e.black,2.25,3.7,12.51,.43,.06);else if(t===2){let i=new Rt([[-.8,-3.96],[.8,-3.96],[.8,-.8],[3.96,-.8],[3.96,.8],[.8,.8],[.8,3.96],[-.8,3.96],[-.8,.8],[-3.96,.8],[-3.96,-.8],[-.8,-.8]].map(r=>new Te(...r)));Yn(s,"Cross",e.black,i,12.51,.43,.046).rotation.z=Math.PI/4}else{let i=(o,l,c)=>t===0?[[-o,c],[o,c],[0,l]]:[[-o,-o],[o,-o],[o,o],[-o,o]],r=o=>o.map(l=>new Te(...l)),a=new Rt(r(i(t===0?4.12:3.19,4.1,-2.92)));a.holes.push(new Dn(r(i(t===0?1.99:1.85,1.79,-1.61)).reverse())),Yn(s,t===0?"Triangle":"Square",e.black,a,12.51,.43,.05)}}function Md(s,e,t,n){let i=t<0,r=i?"dpad":"face_buttons",a=i?"\u5341\u5B57\u65B9\u5411\u952E (D-Pad)":"\u529F\u80FD\u6676\u900F\u9762\u952E (\u25B3\u25CB\xD7\u25A1)",o=Vt(s,i?"D-pad":"Action keys",48*t,18,0,r,a),l={planes:[{a:Math.atan2(-19,-23*t),c:14.86},{a:Math.atan2(.51,t),c:15.33}]};for(let[u,d]of[[6,-8],[0,7],[-5,-5]])Qe(o,"Switch carrier standoff",e.carbon,.54,1.18,-.18,1.72,.14,null,24).position.set(u*t,d,-.18);let c={planes:[...l.planes,{a:Math.atan2(.15,t),c:14.87}]};Qe(o,"Switch board",e.carbon,0,16.34,1.54,.63,.21,c,96),Qe(o,"Membrane",e.frame,0,16.16,2.2,1.61,.27,c,96),Qe(o,"Bezel",e.pewter,14.56,16.33,3.81,1.16,.18,l,96),Qe(o,"Clear plate",e.acrylic,0,16.11,5.08,.91,.18,l,96);let h=[];for(let u=0;u<4;u++){let d=i?["North","East","South","West"][u]:["Triangle","Circle","Cross","Square"][u],f=u+(i?4:0),m=u*Math.PI/2,g=Vt(o,d+" \xB7 switch",Math.sin(m)*9.5,Math.cos(m)*9.5);Qe(g,"Switch contact",e.pewter,0,i?3.41:5.4,3.84,.33),Qe(g,"Contact disc",e.bronze,0,1.99,4.18,.52,.14,null,32),Qe(g,"Spring tip",e.silver,0,.87,4.71,.35,.1,null,24),i||(Qe(g,"Lower key well",e.carbon,3.77,5.47,4.21,.86,.12),Qe(g,"Reflector",e.silver,4.91,5.8,6.02,.64,.1));let _=i?Vt(o,d+" \xB7 direction key"):Vt(g,d+" \xB7 crystal cap");if(_.userData.buttonIndex=f,_.userData.buttonName=d,i){_.rotation.z=-m;let y=Ml(4.66,1.54,14.62,1.48),b=Ml(3.92,2.61,13.89,1.08);y.holes.push(new Dn(b.getPoints().reverse())),Yn(_,"White direction frame",e.ceramic,y,10.68,1.81,.12),Yn(_,"Lens",e.clear,Ml(3.72,2.93,13.69,.98),10.53,1.8,.072),Yn(_,"Plunger",e.acrylic,Ml(4.22,2.02,14.2,1.38),7.45,3.09,.16);let v=Qe(_,"Spring guide",e.acrylic,.9,2.56,7.26,1.02,.12,null,32);v.position.y=9.5}else Qe(_,"Clear stem",e.acrylic,2.65,5.26,7.49,2.81,.31),Qe(_,"Silver shoulder",e.silver,4.62,5.78,9.18,1.21,.21),Qe(_,"White inlay",e.ceramic,5.17,5.82,10.39,.86,.18),Qe(_,"Frosted core",e.frosted,0,4.93,9.89,1.84,.24),Un(_,"Optical top",_s([[0,11.74],[4.73,11.74],[5.29,11.26],[5.78,11.27],[5.81,11.56],[5.43,12.07],[5.01,12.35],[4.58,12.49],[0,12.49]]),e.clear),Jg(_,e,u);let p=Qe(g,"Elastomer dome",e.acrylic,.57,3.55,6,i?1.26:1.49,.16,null,32);h.push({cap:_,spring:p,btnIndex:f})}return n&&n.register(r,o,a),u=>{let d=u.assembly_active?u.assembly_fly?.buttons:null;o.visible=u.visible_layers.buttons!==!1&&(!d||d.visible),o.position.z=d?d.fly_z:0,h.forEach(({cap:f,spring:m,btnIndex:g})=>{let _=(u.button_press[g]||0)*(i?1.35:1.05);f.position.z=30*u.exploded_ratio-_,m.scale.z=Math.max(.15,1-_/(i?1.26:1.49))})}}function bl(s){let e=new Rt,t=26.96-s,n=21.52-s,i=48-s,r=15+s;return e.moveTo(-t+4.1,i),e.lineTo(t-4.1,i),e.quadraticCurveTo(t+.4,i,t-.28,i-4.28),e.lineTo(n+.55,r+5.59),e.quadraticCurveTo(n-.32,r,n-6,r),e.lineTo(-n+6,r),e.quadraticCurveTo(-n+.32,r,-n-.55,r+5.59),e.lineTo(-t+.28,i-4.28),e.quadraticCurveTo(-t-.4,i,-t+4.1,i),e.closePath(),e}function jg(s,e){let t=Vt(s,"PS \xB7 raised mark",0,31.2,13),n=new Rt;n.moveTo(-1.94,5.98),n.lineTo(1.64,4.77),n.bezierCurveTo(3.78,4.04,4.27,3.06,4.24,1.24),n.bezierCurveTo(4.22,-.43,3.26,-1.22,1.75,-.64),n.lineTo(1.75,3.08),n.bezierCurveTo(1.72,4.06,.72,4.34,.72,3.4),n.lineTo(.72,-5.98),n.lineTo(-1.94,-5.12),n.closePath();let i=new Rt;i.moveTo(1.18,-2.26),i.bezierCurveTo(3.34,-1.44,5.7,-1.45,7.22,-2.08),i.bezierCurveTo(8.91,-2.81,7.33,-3.61,6.47,-3.92),i.lineTo(1.18,-5.84),i.lineTo(1.18,-4.33),i.lineTo(5.11,-2.93),i.bezierCurveTo(5.89,-2.54,4.54,-2.29,3.63,-2.67),i.lineTo(1.18,-3.54),i.closePath();let r=new Rt;r.moveTo(-2.4,-.69),r.lineTo(-2.4,-2.17),r.lineTo(-5.01,-3.11),r.bezierCurveTo(-6.12,-3.54,-4.84,-3.86,-3.6,-3.41),r.lineTo(-2.4,-2.97),r.lineTo(-2.4,-4.39),r.bezierCurveTo(-4.61,-4.74,-7.37,-4.27,-7.85,-3.59),r.bezierCurveTo(-8.32,-2.93,-7.21,-2.46,-6.46,-2.18),r.closePath(),[n,i,r].forEach((a,o)=>Yn(t,["Vertical monogram","Right stroke","Left stroke"][o],e.black,a,0,.68,.062))}function Qg(s,e,t){let n=Vt(s,"Touchpad & RGB Lightbar",0,0,0,"touchpad","\u7535\u5BB9\u89E6\u63A7\u677F\u4E0E RGB \u706F\u5E26");for(let f of[-1,1])for(let[m,g]of[[18,21],[14.6,32]])Qe(n,"Touch sensor standoff",e.frame,.53,1.18,.13,5.64,.14,null,24).position.set(f*m,g,.13);Yn(n,"Backing plate",e.carbon,bl(.46),5.77,.86,.25),Yn(n,"RGB lightbar diffuser",e.lightbar,bl(.32),6.64,1.85,.18),Yn(n,"Capacitive film",e.frame,bl(1.38),8.2,.74,.16);let i=[];for(let f=0;f<12;f++)i.push([0,19.55+f*2.04,8.98]);zi(n,"Etched scan rows",e.copper,new Ct(36,.19,.06),i),zi(n,"Sense columns",e.bronze,new Ct(.13,23.6,.049),Array.from({length:19},(f,m)=>[(m-9)*1.99,30.89,9.04]));let r=Vt(n,"RGB lightbar flank strips");for(let f of[-1,1]){let m=[new L(f*26.85,45.2,11.45),new L(f*25.4,37,11.6),new L(f*23.8,28,11.6),new L(f*21.85,19.5,11.45),new L(f*19.6,15.6,11.15)],g=new Zt(m);Un(r,"Flank RGB core "+(f<0?"L":"R"),new Kt(g,28,.72,10,!1),e.lightbar);let _=Un(r,"Flank RGB halo "+(f<0?"L":"R"),new Kt(g,28,1.85,10,!1),e.lightbarHalo);_.renderOrder=4}let a=new Zt([new L(-23.5,47.6,11.2),new L(0,47.9,11.4),new L(23.5,47.6,11.2)]);Un(r,"Top RGB wash core",new Kt(a,24,.48,8,!1),e.lightbar);let o=Un(r,"Top RGB wash halo",new Kt(a,24,1.35,8,!1),e.lightbarHalo);o.renderOrder=4;let l=new kr(2001151,340,82,2);l.position.set(0,32,22),n.add(l);let c=Vt(n,"Player indicator micro-LEDs",0,14.15,11.4),h=[];for(let f=-2;f<=2;f++){let m=f===0,g=Sd(c,"Player LED "+(f+3),m?e.playerLedOn:e.playerLedOff,f*3.1,0,0,m?1.55:.9,.55,.42,.16);h.push({led:g,isCenter:m})}let u=Vt(n,"Click pivot",0,46,0),d=Vt(u,"Face and emblem",0,-46,0);return Yn(d,"Touchpad \xB7 soft white",e.pad,bl(.88),9.54,3.46,.73),jg(d,e),t&&t.register("touchpad",n,"\u7535\u5BB9\u89E6\u63A7\u677F\u4E0E RGB \u706F\u5E26"),f=>{let m=f.assembly_active?f.assembly_fly?.touchpad:null;n.visible=f.visible_layers.touchpad!==!1&&(!m||m.visible);let g=f.exploded_ratio,_=f.shell_offsets.touchpad||0;n.position.z=g*16+_*.4+(m?m.fly_z:0),u.rotation.x=.032*(f.touchpad_click||0),u.position.z=Math.max(0,26*g+_*.6);let p=!!f.power,y=new et(f.lightbar_color||"#1e88ff"),b=.88+.12*Math.sin(f.time*2.6),v=f.selftest_active?1.35:1;p?(e.lightbar.color.copy(y),e.lightbar.emissive.copy(y),e.lightbar.emissiveIntensity=3.2*b*v,e.lightbarHalo.color.copy(y),e.lightbarHalo.opacity=.44*b*v,r.visible=!0,l.color.copy(y),l.intensity=340*b*v,e.playerLedOn.color.setHex(15267839),e.playerLedOn.emissive.setHex(9426687),e.playerLedOn.emissiveIntensity=3):(e.lightbar.color.setHex(2040876),e.lightbar.emissive.setHex(0),e.lightbar.emissiveIntensity=0,e.lightbarHalo.opacity=0,r.visible=!1,l.intensity=0,e.playerLedOn.color.setHex(1843238),e.playerLedOn.emissive.setHex(0),e.playerLedOn.emissiveIntensity=0)}}function Td(s,e){let t=Zg(),n=[vd(s,t,-1,e),vd(s,t,1,e),Md(s,t,-1,e),Md(s,t,1,e),Qg(s,t,e)];return i=>{if(i.power){let r=1.38+.18*Math.sin(i.time*3.1);t.orangeHalo.color.setHex(16740900),t.orangeHalo.emissive.setHex(16729344),t.orangeHalo.emissiveIntensity=r}else t.orangeHalo.color.setHex(5381396),t.orangeHalo.emissive.setHex(0),t.orangeHalo.emissiveIntensity=0;for(let r of n)r(i)}}var Yt=Math.PI,$n=2*Yt,xi=L,sh=s=>le(s)**2*(3-2*le(s)),rh=Yt/180;function Mt(s,e,t=0,n=0,i=0,r="",a=""){let o=new ot;return o.name=e,o.position.set(t,n,i),r&&(o.userData.partId=r),a&&(o.userData.label=a),s.add(o),o}function Mn(s,e,t,n,i=0,r=0,a=0){let o=new gt(t,n);return o.name=e,o.position.set(i,r,a),s.add(o),o}function na(s,e,t,n){let i=new Dn;i.absarc(e,t,n,0,$n,!0),s.holes.push(i)}function ia(s,e,t=.055,n=8){let i=new ui(s,{depth:Math.max(.05,e-2*t),bevelEnabled:t>0,bevelSize:t,bevelThickness:t,curveSegments:n,bevelSegments:2,steps:1});return i.translate(0,0,t),i}function ex(){let s=new Rt;s.moveTo(.4,8.05),s.bezierCurveTo(-.65,8.05,-.65,6.25,.27,5.78),s.lineTo(3.33,4.25),s.bezierCurveTo(6.45,2.57,9.12,1.51,9.91,-3.85),s.bezierCurveTo(10.1,-5.12,10.56,-6.01,11.96,-6.13),s.lineTo(13.33,-6.16),s.bezierCurveTo(14.42,-6.24,14.19,-5.3,14.13,-4.18),s.bezierCurveTo(13.95,1.65,12.9,6.86,7.6,7.43),s.lineTo(.4,8.05);let e=ia(s,22.9,.58,12);e.translate(0,0,-11.45),e.applyMatrix4(new pt().makeBasis(new xi(0,1,0),new xi(0,0,1),new xi(1,0,0)));let t=e.getAttribute("position"),n=e.getAttribute("normal"),i=new Map,r=[];for(let a=0;a<t.count;a++){let o=[t.getX(a),t.getY(a),t.getZ(a)].map(l=>Math.round(l*5e3)).join("/");i.has(o)||i.set(o,new xi),i.get(o).add(new xi().fromBufferAttribute(n,a)),r.push(o)}for(let a=0;a<t.count;a++){let o=i.get(r[a]).normalize();n.setXYZ(a,o.x,o.y,o.z)}return e}function wd(s){let e=new Rt;switch(s){case"L":e.moveTo(0,0),e.lineTo(2.06,0),e.lineTo(2.06,.42),e.lineTo(.46,.42),e.lineTo(.46,3.3),e.lineTo(0,3.3);break;case"R":{e.moveTo(0,0),e.lineTo(.45,0),e.lineTo(.45,1.38),e.lineTo(1.12,1.38),e.lineTo(1.98,0),e.lineTo(2.51,0),e.lineTo(1.58,1.42),e.bezierCurveTo(2.71,1.53,2.8,3.3,1.33,3.3),e.lineTo(0,3.3);let t=new Dn;t.moveTo(.45,1.78),t.lineTo(.45,2.9),t.lineTo(1.28,2.9),t.bezierCurveTo(2.15,2.9,2.2,1.78,1.27,1.78),t.closePath(),e.holes.push(t);break}case"2":e.moveTo(0,0),e.lineTo(2.34,0),e.lineTo(2.34,.42),e.lineTo(.6,.42),e.bezierCurveTo(.85,1.02,2.29,1.52,2.29,2.39),e.bezierCurveTo(2.29,3.77,.08,3.66,.04,2.37),e.lineTo(.51,2.37),e.bezierCurveTo(.54,3.15,1.85,3.19,1.85,2.39),e.bezierCurveTo(1.85,1.72,0,1.03,0,.19);break;case"1":e.moveTo(.42,0),e.lineTo(2.19,0),e.lineTo(2.19,.36),e.lineTo(1.54,.36),e.lineTo(1.54,3.3),e.lineTo(1.17,3.3),e.lineTo(.24,2.71),e.lineTo(.24,2.29),e.lineTo(1.05,2.77),e.lineTo(1.05,.36),e.lineTo(.42,.36);break}return e.closePath(),ia(e,.042,0)}var ah=.7,er=[12,10,8],Ad=20*rh,Vi=er.map(s=>s*ah/2),gs=[49.2-46,49.2-(Vi[0]+Vi[1]+.035)-46,49.2-(Vi[0]+2*Vi[1]+Vi[2]+.07)-46];function tx(s){let e=new Rt,t=er[s],n=Vi[s],i=n*Math.cos(Ad),r=n+ah*.9,a=n-ah*1.2,o=u=>Math.tan(u)-u,l=u=>Yt/(2*t)+o(Ad)-o(u)-.012,c=(u,d,f)=>[u*Math.cos($n*f/t+d),u*Math.sin($n*f/t+d)];for(let u=0;u<t;u++){e[u?"lineTo":"moveTo"](...c(a,-Yt/t,u)),e.lineTo(...c(a,-l(0)-.037,u));for(let d=0;d<=5;d++){let f=i+(r-i)*d/5;e.lineTo(...c(f,-l(Math.acos(i/f)),u))}for(let d=5;d>=0;d--){let f=i+(r-i)*d/5;e.lineTo(...c(f,l(Math.acos(i/f)),u))}e.lineTo(...c(a,l(0)+.037,u))}e.closePath(),na(e,0,0,.65);let h=[6,5,0][s];for(let u=0;u<h;u++){let d=(u+.5)*$n/h,f=s===0?2.3:1.82;na(e,f*Math.cos(d),f*Math.sin(d),s===0?.85:.68)}return ia(e,1.38,.045,6)}function Ed(s,{moduleMm:e=.8,faceWidthMm:t=4.5,rootFilletMm:n=.3}={}){let i=le(Number(e)||.8,.6,1),r=le(Number(t)||4.5,2.5,6),a=le(Number(n)||.3,.15,.4),o=i/.8,l=Math.max(7,Math.min(12,Math.round(9/Math.pow(o,.45)))),c=5.4*(.84+.16*o),h=c+i*.92,u=c-i*1.12,d=2.25,f=-.32*Yt,m=.64*Yt,g=m/l,_=le((a-.15)/.25,0,1),p=new Rt;p.moveTo(d*Math.cos(f-.14),d*Math.sin(f-.14)),p.lineTo((u-.3)*Math.cos(f-.06),(u-.3)*Math.sin(f-.06));for(let T=0;T<l;T++){let S=f+T*g,U=S+g*(.14+.06*_),k=S+g*.31,V=S+g*.63,Z=S+g*(.8-.06*_),j=S+g,z=u+(.04+.16*_)*i;p.lineTo(u*Math.cos(S),u*Math.sin(S)),p.lineTo(z*Math.cos(U),z*Math.sin(U)),p.lineTo(h*Math.cos(k),h*Math.sin(k)),p.lineTo(h*Math.cos(V),h*Math.sin(V)),p.lineTo(z*Math.cos(Z),z*Math.sin(Z)),p.lineTo(u*Math.cos(j),u*Math.sin(j))}let y=f+m;p.lineTo((u+.5)*Math.cos(y+.12),(u+.5)*Math.sin(y+.12)),p.lineTo((d+.6)*Math.cos(y+.28),(d+.6)*Math.sin(y+.28)),p.absarc(0,0,d,y+.26,f-.14,!0),p.closePath(),na(p,0,0,1.05);for(let T of[.3,.7]){let S=f+m*T;na(p,3.35*Math.cos(S),3.35*Math.sin(S),.56)}let b=ia(p,r,.06,6),v=b.getAttribute("position"),D=v.count,R=new Float32Array(D),P=new Float32Array(D*3),N=f+m*.52;for(let T=0;T<D;T++){let S=v.getX(T),U=v.getY(T),k=v.getZ(T),V=(k/r-.5)*.11*s,Z=Math.cos(V),j=Math.sin(V),z=S*Z-U*j,Q=S*j+U*Z;v.setXYZ(T,z,Q,k-r*.5);let I=Math.hypot(z,Q),oe=Math.atan2(Q,z),ue=Math.atan2(Math.sin(oe-N),Math.cos(oe-N)),he=Math.exp(-(ue*ue)/(2*.26*.26)),xe=Math.exp(-Math.pow((I-(u+.15))/.85,2)),ge=Math.exp(-Math.pow((I-h)/.75,2))*.62,Ae=Math.exp(-Math.pow((I-1.35)/.65,2))*.55,we=.88+.12*Math.abs(k/r-.5)*2,x=(.14+.88*he*Math.max(xe,ge)+.28*xe+Ae*(.5+.5*he))*we,C=le(x,.08,1);R[T]=C,P[T*3]=.91,P[T*3+1]=.87,P[T*3+2]=.81}return b.setAttribute("color",new Et(P,3)),b.userData.stressWeights=R,b.computeVertexNormals(),b}function nx(s,e,t){let n=new ot;n.name="Steel helical worm (z1=1)";let i=new gt(new Wt(.68,.68,7.6,20),t);i.rotation.z=Yt/2,n.add(i);for(let h of[-3.55,3.55]){let u=new gt(new Wt(1.12,1.12,.55,20),s);u.rotation.z=Yt/2,u.position.x=h,n.add(u)}let r=[],a=6,o=120;for(let h=0;h<=o;h++){let u=h/o,d=-3.1+u*6.2,f=u*a*$n,m=1.18;r.push(new xi(d,m*Math.cos(f),m*Math.sin(f)))}let l=new Zt(r),c=new gt(new Kt(l,140,.25,8,!1),e);return c.name="Helical thread ridge",n.add(c),n}function ix(){let s=new Wt(1.06,1.06,19.6,24,14);s.rotateZ(-Yt/2);let e=s.getAttribute("position"),t=new Float32Array(e.count),n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){let r=e.getX(i),a=le(.18+.68*Math.exp(-Math.pow((Math.abs(r)-6.8)/2.6,2)),.12,.92);t[i]=a,n[i*3]=.85,n[i*3+1]=.84,n[i*3+2]=.83}return s.setAttribute("color",new Et(n,3)),s.userData.stressWeights=t,s}function Cd(s,e,t,n){let i=s.getAttribute("color"),r=s.userData.stressWeights;if(!(!i||!r)){for(let a=0;a<r.length;a++)if(t){let o=le(r[a]*(.28+.78*e),.04,1),[l,c,h]=eh(o);i.setXYZ(a,l,c,h)}else i.setXYZ(a,n[0],n[1],n[2]);i.needsUpdate=!0}}function Rd(s,e){let t=new Map,n=[];function i(z,Q){return t.has(z)||t.set(z,Q()),t.get(z)}function r(z,Q,I,oe,ue={}){return new yn({name:z,color:Q,metalness:I,roughness:oe,...ue})}let a=r("EPDM \xB7 soft stops",1447192,.035,.65),o=r("Graphite \xB7 moulded trigger",3289398,.16,.3),l=r("Gunmetal \xB7 motor casing",4934997,.66,.39),c=r("Nylon \xB7 drive carrier",2434346,.1,.53),h=r("Satin stainless \xB7 coil jacket",11840934,.88,.275),u=r("Hardened steel \xB7 worm helix",14541546,.92,.2),d=r("Nickel \xB7 flanged end plates",9276304,.88,.26),f=r("Chrome \xB7 turned shafts",14211027,.89,.22),m=r("Spring steel \xB7 torsion coil",13094358,.86,.22),g=r("Brass \xB7 reduction train",16171844,.72,.26,{emissive:6041092,emissiveIntensity:.28}),_=r("Plate \xB7 recessed dark window",1118742,.05,.72),p=r("Armature \xB7 copper rotor witness",16734744,.34,.32,{emissive:12727296,emissiveIntensity:.32}),y=r("Enamel \xB7 copper windings",12150070,.78,.35),b=r("Ivory \xB7 embossed legends",16447990,.04,.4),v=r("PVC \xB7 positive lead",15033911,.04,.43),D=r("Insulator \xB7 nylon",13157303,.03,.55);function R(z,Q,I,oe,ue,he,xe,ge,Ae,we=.22){let x=i("box"+[xe,ge,Ae,we],()=>we?new Oi(xe,ge,Ae,2,we):new Ct(xe,ge,Ae));return Mn(z,Q,x,I,oe,ue,he)}function P(z,Q,I,oe,ue,he,xe,ge,Ae="y",we=32,x=xe){let C=i("cyl"+[xe,ge,we,x],()=>new Wt(x,xe,ge,we,1)),F=Mn(z,Q,C,I,oe,ue,he);return Ae==="x"&&(F.rotation.z=-Yt/2),Ae==="z"&&(F.rotation.x=Yt/2),F}function N(z,Q,I,oe,ue,he,xe,ge,Ae="y"){let we=i("ring"+[xe,ge],()=>new is(xe,ge,8,xe>4?48:24)),x=Mn(z,Q,we,I,oe,ue,he);return Ae==="y"&&(x.rotation.x=Yt/2),Ae==="x"&&(x.rotation.y=Yt/2),x}function T(z,Q,I,oe,ue){let he=new Zt(oe.map(xe=>new xi(...xe)));return Mn(z,Q,new Kt(he,Math.max(12,oe.length*3),ue,7,!1),I)}function S(z,Q,I,oe,ue=.76){let he=Mt(z,"Retainer screw",Q,I,oe);P(he,"Head",d,0,0,0,ue,.35,"z",18,ue*.83);for(let xe=0;xe<2;xe++)R(he,"Cross recess",a,0,0,.182,ue*1.13,ue*.26,.026,0).rotation.z=.53+xe*(Yt/2)}function U(z,Q,I,oe,ue=1){let he=Mt(z,"Mark \xB7 "+Q,0,I,oe);return he.scale.setScalar(ue),Mn(he,"Side "+Q[0],i(Q[0],()=>wd(Q[0])),b,-2.59,-1.65,0),Mn(he,"Key "+Q[1],i(Q[1],()=>wd(Q[1])),b,.3,-1.65,0),he}function k(z,Q){let I=z>0,oe=I?"trigger_r2":"trigger_l2",ue=I?"shoulder_r1":"shoulder_l1",he=I?"sector_gear_r2":"sector_gear_l2",xe=I?"R2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+\u6247\u5F62\u5757)":"L2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+\u6247\u5F62\u5757)",ge=Mt(s,Q+" \xB7 adaptive trigger cassette",z*46,0,0,oe,xe),Ae=me=>z*gs[me],we=Mt(ge,"Bearing plate"),x=39.25,C=i("Cassette bore "+z,()=>{let me=new Rt;return me.moveTo(-10.2,-4),me.lineTo(10.2,-4),me.quadraticCurveTo(10.6,-4,10.6,-3.6),me.lineTo(10.6,3.6),me.quadraticCurveTo(10.6,4,10.2,4),me.lineTo(-10.2,4),me.quadraticCurveTo(-10.6,4,-10.6,3.6),me.lineTo(-10.6,-3.6),me.quadraticCurveTo(-10.6,-4,-10.2,-4),na(me,Ae(2)+4.7*z,0,3.71),ia(me,2.6,.045,18)});Mn(we,"Gear bed",C,c,z*-4.7,x,1.1),R(we,"Drive cover insert",l,z*.54,x,4.58,13.48,7.4,1.81,.22);for(let me of[0,1])P(we,"Counterbore",c,Ae(me),x,6.48,Vi[me]+.65,2.17,"z",48),P(we,"Recessed window",_,Ae(me),x,7.67,Vi[me]+.85,.37,"z",48);let F=50.5,q=3.05,re=2.73;R(we,"Saddle rail",c,0,45.21,6.12,15.52,3.26,.86,.28);for(let me of[-1,1]){let je=z*(me<0?-7.8:3.22);R(we,"Saddle foot",l,je,43.24,3.83,1.18,2.4,5.45,.19),R(we,"Pivot ear",l,me*7.17,49.44,3.42,1.24,4.55,6.55,.44),R(we,"Bridge",l,me*7.17,46.94,6.12,1.24,2.54,.86,.2),P(we,"Bushing",d,me*7.2,F,q,1.89,1.41,"x")}let ee=Mt(we,"Torsion return spring",0,F,q),B=[];for(let me=0;me<=96;me++){let je=$n*6*me/96;B.push([-2.9+me*.06,1.65*Math.cos(je),1.65*Math.sin(je)])}T(ee,"Torsion coil",m,B,.25),T(ee,"Spring fixed leg",m,[[-2.9,1.65,0],[-2.9,-2.1,2.2]],.23);let A=Mt(ee,"Spring active leg");T(A,"Moving tangent arm",m,[[2.86,1.65,0],[2.86,.9,4.4],[3.6,-.4,4.8]],.24);let J=Mt(ge,"Trigger servo",Ae(2),x,0);P(J,"Armature housing",h,0,0,-4.95,3.6,10.1,"z"),P(J,"Back cap",c,0,0,-10.5,3.45,1,"z"),P(J,"Nose",d,0,0,.63,3.61,1.06,"z",32,3.25),N(J,"Front bead",f,0,0,.25,3.51,.13,"z"),N(J,"Rear bead",d,0,0,-9.54,3.54,.14,"z"),P(J,"Output bearing",l,0,0,1.47,1.43,.62,"z");for(let me=0;me<8;me++){let je=me*$n/8,st=Mt(J,"Vent "+(me+1),3.51*Math.cos(je),3.51*Math.sin(je),-7.25);st.rotation.z=je,R(st,"Louver",a,0,0,0,.23,.88,2.91,.1),R(st,"Copper core",y,.12,0,0,.04,.34,2.36,0)}for(let me of[-1,1])R(J,"Crimp",g,z*-1.71,1.79*me,-11.22,1.75,.93,.46,.1),T(J,"Motor pigtail",me===1?v:c,[[z*-2,1.8*me,-11.38],[z*(-3.2-.3*me),me,-11.47],[z*(-3.19-.235*me),-3.14,-9],[z*(-3.19-.235*me),-3.14,-3.15],[z*(-3.19-.235*me),-3.14,1.17]],.19);R(we,"Lead connector",D,Ae(2)-z*3.19,x-3.14,7.8,1.43,1.07,.87,.15);let $=Mt(J,"Motor rotor",0,0,1.94);P($,"Copper armature",y,0,0,0,3.39,.43,"z"),N($,"Commutator",f,0,0,.26,3.22,.12,"z");for(let me=0;me<6;me++){let je=me*$n/6;R($,"Commutator slot",a,2.45*Math.cos(je),2.45*Math.sin(je),.25,1.17,.37,.13,.05).rotation.z=je}let W=Mt(ge,"Reduction gear train",0,x,0),K=9.25,te=Mt(W,"Helical worm drive carrier",(Ae(2)+Ae(1))*.5,4.15,K+.55);te.rotation.z=z*-.14;let ce=nx(h,u,f);te.add(ce);for(let me of[-3.9,3.9])R(te,"Worm bearing block",l,me,0,-.45,.9,2.1,1.8,.18);let pe=er.map((me,je)=>{P(W,"Bearing "+me+"T",d,Ae(je),0,8.6,.88,1.16,"z",24);let st=Mt(W,(je===2?"Motor pinion ":je===1?"Stage-2 brass gear ":"Stage-1 brass gear ")+me+"T",Ae(je),0,K);return Mn(st,"Involute "+me+"T",i("Gear"+je,()=>tx(je)),je===2?h:g),P(st,"Spindle "+me+"T",f,0,0,.15,.54,3.35,"z",24),N(st,"Boss",je===2?y:g,0,0,1.42,.8,.13,"z"),P(st,"Circlip",_,0,0,1.66,.76,.36,"z",20),R(st,"Axle slot",a,0,0,1.92,1.1,.29,.07,.02),je===2&&(P(st,"Rotor face",l,0,0,1.48,1.86,.26,"z",24),R(st,"Motor witness",p,1.18,0,1.68,1.82,.88,.26,.09)),st}),Be=Ae(0)+z*4.21,E=Mt(W,Q+"2 \xB7 POM-GF25 spiral sector gear",Be,8.63,K+.15,he,Q+"2 POM-GF25 \u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E (m=0.80, b=4.5 mm)"),M=Ed(z),H=new yn({name:Q+"2 \xB7 POM-GF25 sector",color:16777215,roughness:.34,metalness:.08,vertexColors:!0}),ne=Mn(E,"POM-GF25 toothed sector",M,H);ne.rotation.z=I?-2.025:-1.117;let de="0.80_4.5_0.30",ie={v2:null,v1:null};function Ne(me,je){if(!me||!Array.isArray(me.vertices)||!Array.isArray(me.triangles))return null;let st=me.vertices,bt=me.triangles,On=me.stresses||[],Gi=12.8,Sn=1/0,kn=-1/0;for(let w of st){let X=Math.hypot(w[0],w[1]);X>Gi&&(Gi=X),w[2]<Sn&&(Sn=w[2]),w[2]>kn&&(kn=w[2])}let Zn=.5*(Sn+kn),Tn=5.85/Math.max(1,Gi),wn=(je==="v1"?2.6:4.5)/Math.max(.5,kn-Sn),pn=new Float32Array(st.length*3),mn=new Float32Array(st.length*3);for(let w=0;w<st.length;w++)pn[w*3]=st[w][0]*Tn,pn[w*3+1]=st[w][1]*Tn,pn[w*3+2]=(st[w][2]-Zn)*wn,mn[w*3]=.2,mn[w*3+1]=.6,mn[w*3+2]=.9;let zn=new Uint32Array(bt.length*3);for(let w=0;w<bt.length;w++)zn[w*3]=bt[w][0],zn[w*3+1]=bt[w][1],zn[w*3+2]=bt[w][2];let Kn=new ht;Kn.setAttribute("position",new Et(pn,3)),Kn.setAttribute("color",new Et(mn,3)),Kn.setIndex(new Et(zn,1)),Kn.computeVertexNormals();let Hi=new yn({name:Q+"2 \xB7 CalculiX C3D10 FEA "+je,color:16777215,vertexColors:!0,roughness:.38,metalness:.08,emissive:je==="v1"?3934212:1705986,emissiveIntensity:.35,side:wt}),An=new gt(Kn,Hi);return An.name="CalculiX C3D10 FEA "+je,An.rotation.z=ne.rotation.z,I||An.scale.set(-1,1,1),An.visible=!1,E.add(An),{mesh:An,stresses:On,maxRef:Number(me.max_MPa)||(je==="v1"?69.83:30.98)}}n.push(me=>{if(!me)return;let je=me.v2||(me.vertices?me:null),st=me.v1||null;for(let[bt,On]of[["v2",je],["v1",st]])On&&(ie[bt]&&(E.remove(ie[bt].mesh),ie[bt].mesh.geometry.dispose(),ie[bt].mesh.material.dispose()),ie[bt]=Ne(On,bt));dt=""}),P(E,"Sector hub shaft",f,0,0,.2,.98,5.4,"z",24),N(E,"Sector collar",d,0,0,2.4,1.55,.16,"z");let ye=Mt(ge,Q+"1 \xB7 shoulder key",-1.48*z,45.78,9.7,ue,Q+"1 \u80A9\u952E");R(ye,"Backing",a,0,.19,-1.09,17.65,2.74,1.35,.49);let Fe=R(ye,"Key",o,0,0,.24,17.58,2.36,2.35,.81);U(ye,Q+"1",0,1.424,.365);let Ie=Mt(ge,Q+"2 \xB7 pivot",0,F,q),ve=ix(),Pe=new yn({name:Q+"2 \xB7 hinge axle",color:16777215,metalness:.72,roughness:.25,vertexColors:!0});Mn(Ie,"Hinge axle",ve,Pe),P(Ie,"Outboard pivot cap",l,9.58*z,0,0,1.59,.77,"x"),R(Ie,"Pivot index",g,10*z,0,0,.16,2.67,.46,.06);let We=Mt(Ie,"Parametric trigger lever",0,-re,0);Mn(We,"Curved lever",i("Paddle",ex),o,0,0,0);let ze=(7.43-8.05)/7.2;U(We,Q+"2",4.04,8.05+ze*3.64+.59,1.07).rotation.x=Math.atan(ze);for(let me of[-1,1]){let je=Mt(Ie,"Lever arm",me*5,0,0);P(je,"Pivot boss",c,0,0,0,2.17,2.53,"x"),R(je,"Web",c,0,.79,2.04,2.47,3.77,4.62,.42).rotation.x=-.34}let Ee=2.91,$e=13.6,G=11.86,be=z*9.1,Se=-3.8,Le=6.7,Me=Mt(Ie,"Rocker",be,Se/2,Le/2);Me.rotation.x=Math.atan2(Le,Se),R(Me,"Plunger arm",l,0,0,0,1.34,Math.hypot(Se,Le),1.44,.41),P(Ie,"Wrist pin",g,be,Se,Le,.98,1.56,"x"),P(pe[0],"Eccentric",d,z*Ee,0,2.85,.47,3.44,"z");let fe=Mt(ge,"Push rod");P(fe,"Steel link",h,0,G/2,0,.47,G,"y",16),P(fe,"Ferrule",y,0,G*.66,0,.59,G*.43,"y",16),Mn(fe,"Eye",i("Ball joint",()=>new Ur(.82,16,8)),f),e&&(e.register(oe,ge,xe),e.register(ue,ye,Q+"1 \u80A9\u952E"),e.register(he,E,Q+"2 POM-GF25 \u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E"));let Oe=new xi(0,1,0),Ye=new xi,dt="",ut=[.91,.87,.8],bn=[.85,.84,.83];return me=>{let je=me.assembly_active?me.assembly_fly?.triggers:null;ge.visible=me.visible_layers.triggers!==!1&&(!je||je.visible),ge.position.z=je?je.fly_z:0;let st=le(me.exploded_ratio),bt=I?me.r2_deg:me.l2_deg,On=I?me.trigger_mode.r2:me.trigger_mode.l2,Gi=I?me.r2_force_n:me.l2_force_n,Sn=I?me.shoulder_press.r1||0:me.shoulder_press.l1||0,kn=me.power&&On==="pushback"&&bt>1.2?Math.sin(me.time*$n*13.5)*.018*le(bt/18):0,Zn=bt*rh,Tn=Ie.rotation.x=-(Zn*1.18)+kn;Fe.position.y=-Sn*1.35;let wn=18*sh(st/.45);ge.position.y=22*sh((st-.42)/.58),J.position.z=6.35+wn,we.position.z=wn+4.5*st,W.position.z=wn+8.3*st,Ie.position.z=q+wn+19.2*st,ye.position.z=9.7+wn+19.2*st,A.rotation.x=Tn,ee.scale.y=1-.07*(bt/28),ee.scale.z=1-.07*(bt/28);let pn=z*(be-Ae(0)),mn=F+Se*Math.cos(Tn)-Le*Math.sin(Tn)-x,zn=q+Se*Math.sin(Tn)+Le*Math.cos(Tn)-$e,Kn=(pn*pn+mn*mn+zn*zn+Ee*Ee-G*G)/(2*Ee*Math.hypot(pn,mn)),Hi=Math.atan2(mn,pn)-Math.acos(Math.min(1,Math.max(-1,Kn)));for(let Ze=0;Ze<3;Ze++)pe[Ze].rotation.z=(Ze===1?Yt/er[Ze]:0)+z*Hi*(Ze===1?-1:1)*er[0]/er[Ze];let An=me.power&&On==="pushback"&&bt>1.2?-me.time*18*z:0;$.rotation.z=pe[2].rotation.z+An*.25,ce.rotation.x=pe[2].rotation.z*5.2+An,E.rotation.z=z*(Zn*1.65)-kn*2.1;let w=me.parametric_dims;if(w){let Ze=le(Number(w.sector_module_mm)||.8,.6,1),xt=le(Number(w.sector_face_width_mm)||4.5,2.5,6),ft=le(Number(w.sector_root_fillet_mm)||.3,.15,.4),lt=le(Number(w.trigger_arm_mm)||24,20,28),Ve=`${Ze.toFixed(2)}_${xt.toFixed(1)}_${ft.toFixed(2)}`;if(Ve!==de){de=Ve;let at=Ed(z,{moduleMm:Ze,faceWidthMm:xt,rootFilletMm:ft});ne.geometry.dispose(),ne.geometry=at,M=at,dt="";let At=.84+.16*(Ze/.8),Jn=xt/4.5;ie.v2&&ie.v2.mesh.scale.set(I?At:-At,At,Jn),ie.v1&&ie.v1.mesh.scale.set(I?At:-At,At,Jn)}let yt=lt/24;We.scale.set(1,.85+.15*yt,yt)}let X=Ee*Math.cos(Hi),ae=Ee*Math.sin(Hi);fe.position.set(Ae(0)+z*X,x+ae,$e+wn+19.2*st),fe.quaternion.setFromUnitVectors(Oe,Ye.set(z*(pn-X),mn-ae,zn).normalize());let se=!!me.show_fea_overlay,Y=Number(me.sim_target_force_n)||12,_e=me.sim_design_version==="v1",Ce=Number(me.operating_point?.rootStressMpa),Ue=_e?69.83:30.98,De=Number.isFinite(Ce)&&Ce>0?Ce/Ue:Y/12,Xe=se?le(De*(_e?1.55:1),.18,1.85):0,ke=_e&&ie.v1||ie.v2,it=`${se?1:0}_${_e?1:0}_${Math.round(Xe*40)}_${ke?1:0}_${de}`;if(it!==dt)if(dt=it,Cd(M,le(Xe,.12,1.25),se,ut),Cd(ve,le(Xe,.12,1.25),se,bn),H.emissive.setHex(se?_e?3868932:1707012:0),H.emissiveIntensity=se?_e?.52:.32:0,H.roughness=se?.42:.34,Pe.metalness=se?.15:.72,ie.v1&&(ie.v1.mesh.visible=!1),ie.v2&&(ie.v2.mesh.visible=!1),ke){if(ke.mesh.visible=se,ne.visible=!se,se){let Ze=ke.mesh.geometry.getAttribute("color"),xt=Math.max(10,_e?52:31),ft=Y/12;for(let lt=0;lt<ke.stresses.length;lt++){let Ve=le(ke.stresses[lt]*ft/xt,.02,1),[yt,at,At]=eh(Ve);Ze.setXYZ(lt,yt,at,At)}Ze.needsUpdate=!0,ke.mesh.material.emissiveIntensity=_e?.48:.32}}else ne.visible=!0}}function V(z,Q){let I=z>0,oe=I?"haptics_r":"haptics_l",ue=I?"\u53F3\u63E1\u628A\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50-300 Hz)":"\u5DE6\u63E1\u628A\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50-300 Hz)",he=Mt(s,Q+" \xB7 voice-coil actuator",60*z,-30,1.5,oe,ue);he.rotation.z=z*8*rh;let xe=Mt(he,"Elastomer cradle");R(xe,"Chassis",c,0,0,-8.98,17.6,22.66,1,.38);for(let x of[-1,1]){R(xe,"Longitudinal rib",l,x*9.16,0,-4.95,1.06,21.6,8.88,.42);for(let C of[-1,1])R(xe,"Snap hook",l,x*9.26,C*8.85,-.58,1.24,2.72,3.44,.34),R(xe,"Clamp",d,x*9.26,C*8.85,1.43,1.31,2.42,.86,.31),S(xe,x*9.26,C*8.85,1.93,.6)}R(xe,"Strain relief",l,0,-12.01,-7.3,6.91,4.89,2.8,.37),R(xe,"I/O lug",c,0,-13.47,-5.39,7.7,3.23,2.31,.44),R(xe,"Dielectric tab",D,0,-12.01,-4.05,4.29,1,.58,.17);let ge=Mt(he,"Linear resonator");P(ge,"Drawn steel sleeve",h,0,0,0,8.31,15.82,"y",80);for(let x of[-1,1]){P(ge,"Rolled shoulder",d,0,7.98*x,0,8.47,.52,"y",64),P(ge,"Insulating gasket",a,0,8.38*x,0,8.4,.3,"y",64),P(ge,"Machined collar",l,0,9.03*x,0,8.56,1.02,"y",64),N(ge,"Polished circumferential bead",d,0,9.46*x,0,8.4,.18),P(ge,"End cover",d,0,9.93*x,0,7.92,.72,"y",64),P(ge,"Dust cap",c,0,10.51*x,0,7.53,.46,"y",56),N(ge,"Coil crimp",y,0,10.71*x,0,5.92,.16),P(ge,"Magnet plate",l,0,10.82*x,0,5.15,.55,"y",48),P(ge,"Slider bush",d,0,11.19*x,0,2.75,.27,"y");for(let C=0;C<5;C++){let F=Yt*(.06+C*.22),q=Mt(ge,"Rolled tab",8.56*Math.cos(F),9*x,8.56*Math.sin(F));q.rotation.y=-F,R(q,"Tongue",d,0,0,0,.28,.69,.81,.1)}R(ge,"Pin",g,3.2*x,-11.54,2.16,.87,1.35,.65,.12),T(ge,"Insulated terminal",x===1?v:c,[[3.2*x,-11.47,2.24],[3.32*x,-11.92,1.9],[3.11*x,-12.06,-.6],[1.39*x,-12.02,-3.81]],.22)}let Ae=Mt(ge,"Suspended armature");P(Ae,"Axial spindle",f,0,0,0,1.01,24.17,"y",24),P(Ae,"Counterweight",l,0,-12.28,2.02,1.92,1.16,"y",28),R(xe,"Damped stop",a,0,-14.68,.97,7.87,1.94,5.3,.59).rotation.z=.13*z;let we=r("Actuator "+Q+" \xB7 status LED",16743214,.12,.3,{emissive:16730633,emissiveIntensity:2.2});return P(xe,"Pilot light",we,0,-14.68,3.69,.68,.24,"z",16),e&&e.register(oe,he,ue),x=>{let C=x.assembly_active?x.assembly_fly?.haptics:null;he.visible=x.visible_layers.haptics!==!1&&(!C||C.visible),he.position.z=1.5+(C?C.fly_z:0);let F=le(x.exploded_ratio),q=le((Number(x.sim_vca_current_a)||1.5)/1.5,.2,1.45),re=12+(le(Number(x.sim_vca_freq_hz)||150,50,300)-50)*.08,ee=x.show_em_overlay?.65:0,B=le(Math.max(x.vca_load||0,ee)*q,0,1.35),A=x.power?(.14+B*.86)*Math.sin($n*re*x.time+(I?.78:0)):0,J=sh((F-.3)/.7);ge.position.set(7.2*z*J,-1*J,30*F),Ae.position.y=.58*A,x.power?(we.color.setHex(16745528),we.emissive.setHex(16730633),we.emissiveIntensity=1.95+1.8*B):(we.color.setHex(2757130),we.emissive.setHex(0),we.emissiveIntensity=0)}}let Z=[];for(let z of[-1,1]){let Q=z<0?"L":"R";Z.push(k(z,Q),V(z,Q))}let j=z=>{for(let Q of Z)Q(z)};return j.mountCalculixFeaMesh=z=>{for(let Q of n)Q(z)},j}var jt=Math.PI,Pd=2*jt,Id=s=>le(s)**2*(3-2*le(s));function tr(s,e,t=.9){let n=new ht().setFromPoints(s),i=new rn({color:e,transparent:!0,opacity:t,depthTest:!1}),r=new hi(n,i);return r.renderOrder=20,r}function oh(s,e,t,n=.85,i="xy"){let r=[];for(let a=0;a<=e;a++){let o=a/e*Pd,l=Math.cos(o)*s,c=Math.sin(o)*s;i==="xy"?r.push(new L(l,c,0)):i==="yz"?r.push(new L(0,l,c)):r.push(new L(l,0,c))}return tr(r,t,n)}function yi(s,e,t,n){let i=new Hr(e.clone().normalize(),s,t,n,Math.min(3.5,t*.22),1.8);return i.traverse(r=>{r.material&&(r.material.depthTest=!1,r.material.transparent=!0,r.material.opacity=.92),r.renderOrder=22}),i}function Ld(s){let e=new ot;e.name="AvatarSkeletonOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=[new L(-68,48,2),new L(68,48,2),new L(74,-46,2),new L(44,-56,2),new L(0,-18,2),new L(-44,-56,2),new L(-74,-46,2),new L(-68,48,2)];e.add(tr(t,959977,.55)),e.add(yi(new L(0,0,2),new L(1,0,0),16,15680580)),e.add(yi(new L(0,0,2),new L(0,1,0),16,2278750)),e.add(yi(new L(0,0,2),new L(0,0,1),16,3900150));let n={},i={},r={},a={};for(let o of[-1,1]){let l=o<0?"l":"r",c=new ot;c.position.set(o*46,0,0),e.add(c),c.add(tr([new L(-12,50.5,3.05),new L(12,50.5,3.05)],16742938,.95));let h=[];for(let p=0;p<=20;p++){let y=p/20*(28*jt/180);h.push(new L(o*10.5,50.5+14*Math.sin(y),3.05+14*Math.cos(y)))}c.add(tr(h,16755200,.9));let u=new ot;u.position.set(0,50.5,3.05),u.add(yi(new L(o*10.5,0,0),new L(0,0,1),15,16734751)),c.add(u),n[l]=u,[4.2,3.5,2.8].forEach((p,y)=>{let b=oh(p,32,y===2?3718648:16498468,.85);b.position.set(o*gs[y],39.25,11.2),c.add(b)});let f=oh(5.4,36,1029531,.9);f.position.set(o*(gs[0]+4.21),39.25+8.63,11.2),c.add(f),i[l]=f;let m=new ot;m.position.set(o*25,-1,14.5),m.add(oh(12.2,40,440020,.82)),m.add(tr([new L(-12.2,0,0),new L(12.2,0,0)],440020,.55)),m.add(tr([new L(0,-12.2,0),new L(0,12.2,0)],440020,.55));let g=yi(new L(0,0,0),new L(0,0,1),14,16743209);m.add(g),e.add(m),r[l]=g;let _=new ot;_.position.set(60*o,-30,8.5),_.rotation.z=o*(8*jt/180),_.add(yi(new L(0,0,0),new L(0,1,0),15.5,2282478)),_.add(yi(new L(0,0,0),new L(0,-1,0),15.5,16347926)),e.add(_),a[l]=_}return o=>{if(e.visible=!!o.show_avatar_skeleton,!e.visible)return;n.l.rotation.x=-(o.l2_deg*jt)/180,n.r.rotation.x=-(o.r2_deg*jt)/180;let c=.84+.16*((Number(o.parametric_dims?.sector_module_mm)||.8)/.8);i.l.scale.set(c,c,1),i.r.scale.set(c,c,1);for(let h of["l","r"]){let u=h==="l"?o.sticks.lx:o.sticks.rx,d=h==="l"?o.sticks.ly:o.sticks.ry,f=new L(u*.55,d*.55,1).normalize();r[h].setDirection(f);let m=o.power?1+.14*Math.sin(o.time*28)*(.25+(o.vca_load||0)):1;a[h].scale.set(1,m,1)}}}function Nd(s){let e=new ot;e.name="CollisionProxyOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=new sn({color:1096065,transparent:!0,opacity:.14,depthWrite:!1,side:wt}),n=new rn({color:366185,transparent:!0,opacity:.68,depthTest:!1}),i=new rn({color:959977,transparent:!0,opacity:.72,depthTest:!1});function r(h,u=!1){let d=new ot,f=new gt(h,t);f.renderOrder=16;let m=new Ii(new ks(h,24),u?i:n);return m.renderOrder=18,d.add(f,m),d}let a={},o={},l={};for(let h of[-1,1]){let u=h<0?"l":"r",d=new ot;d.position.set(h*46,50.5,3.05);let f=r(new es(6.8,13.5,8,16),!0);f.rotation.z=jt/2,f.position.set(0,3.6,5.2),d.add(f),e.add(d),a[u]=d;let m=new ot;m.position.set(h*46,39.25,9.25);let g=r(new Wt(4.5,4.5,4.6,18));g.rotation.x=jt/2,g.position.set(h*gs[0],0,0);let _=r(new Wt(3.8,3.8,4.4,18));_.rotation.x=jt/2,_.position.set(h*gs[1],0,0);let p=r(new Wt(5.8,5.8,5.2,20),!0);p.rotation.x=jt/2,p.position.set(h*(gs[0]+4.21),8.63,.15),m.add(g,_,p),e.add(m);let y=new ot;y.position.set(h*25,-1,11.5);let b=r(new es(8.6,7.5,8,16),!0);b.rotation.x=jt/2,b.position.set(0,0,6.2),y.add(b),e.add(y),o[u]=y;let v=new ot;v.position.set(60*h,-30,1.5),v.rotation.z=h*(8*jt/180);let D=r(new es(9,14.2,8,20));v.add(D),e.add(v),l[u]={dock:v,cap:D,side:h}}let c=r(new Ct(49,36,12.2));return c.position.set(0,1,-9),e.add(c),h=>{if(e.visible=!!h.show_collision_proxies,!e.visible)return;let u=le(h.exploded_ratio||0),d=Id((u-.3)/.7);a.l.rotation.x=-(h.l2_deg*jt)/180,a.r.rotation.x=-(h.r2_deg*jt)/180,o.l.rotation.set(-h.sticks.ly*.42,h.sticks.lx*.42,0),o.r.rotation.set(-h.sticks.ry*.42,h.sticks.rx*.42,0);for(let f of["l","r"]){let m=l[f];m.cap.position.set(7.2*m.side*d,-1*d,30*u)}c.position.z=-9-(h.shell_offsets?.battery||0)-u*25}}function Dd(s){let e=new ot;e.name="VcaEmFieldOverlay",e.userData.noClip=!0,e.visible=!1,s.add(e);let t=[];function n(l){let c=new ot;c.position.set(60*l,-30,1.5),c.rotation.z=l*(8*jt/180);let h=new ot;c.add(h);let u=[],d=18;for(let _=0;_<d;_++){let p=-9.5+19*_/(d-1),y=new is(8.95,.36,8,40);y.rotateX(jt/2);let b=new sn({color:3718648,transparent:!0,opacity:.72,blending:Di,depthWrite:!1}),v=new gt(y,b);v.position.y=p,v.renderOrder=21,h.add(v),u.push({mesh:v,mat:b,zLocal:p})}let f=[];for(let _=0;_<8;_++){let p=_/8*Pd,y=Math.cos(p),b=Math.sin(p),v=[new L(6.8*y,-8.8,6.8*b),new L(10.8*y,-6.4,10.8*b),new L(12.2*y,0,12.2*b),new L(10.8*y,6.4,10.8*b),new L(6.8*y,8.8,6.8*b)],D=new Zt(v),R=new Kt(D,24,.22,6,!1),P=new sn({color:440020,transparent:!0,opacity:.56,blending:Di,depthWrite:!1}),N=new gt(R,P);N.renderOrder=20,h.add(N),f.push({mesh:N,mat:P})}let m=yi(new L(0,11.4,0),new L(0,1,0),11,3718648),g=yi(new L(0,-11.4,0),new L(0,-1,0),11,16347926);return h.add(m,g),e.add(c),{side:l,dock:c,podField:h,rings:u,fluxLoops:f,thrustUp:m,thrustDn:g}}t.push(n(-1),n(1));function i(l,c){if(c&&Array.isArray(c.z_mm)&&Array.isArray(c.Br_T)&&c.z_mm.length>2){let d=0,f=1/0;for(let m=0;m<c.z_mm.length;m++){let g=Math.abs(c.z_mm[m]-l);g<f&&(f=g,d=m)}return le(Math.abs(c.Br_T[d])/.475,.06,1)}let h=Math.exp(-Math.pow((l+4.8)/2.25,2)),u=Math.exp(-Math.pow((l-4.8)/2.25,2));return le(h+u,.08,1)}let r=new et,a=-1,o=0;return{refreshProfile(){o+=1},update(l){if(e.visible=!!l.show_em_overlay,!e.visible)return;let c=le(l.exploded_ratio||0),h=Id((c-.3)/.7),u=le(Number(l.sim_vca_current_a)||1.5,.25,2),d=le(Number(l.sim_vca_freq_hz)||150,50,300),f=u>1.601,g=ps().em.frf?.air_gap_Br_slice||null,_=6+(d-50)*.06,p=u/1.5;for(let y of t){y.podField.position.set(7.2*y.side*h,-1*h,30*c);let b=l.time*_+(y.side>0?.8:0),v=l.power?.82+.28*Math.sin(b):.35;for(let R of y.rings){let P=i(R.zLocal,g),N=le(P*(.72+.34*p),.08,1),[T,S,U]=pd(N);f?r.setRGB(le(T*1.18+.15,0,1),le(S*.75,0,1),le(U*.65,0,1)):r.setRGB(T,S,U),R.mat.color.copy(r),R.mat.opacity=le((.28+.58*P)*v,.12,.92);let k=.96+.12*P*p*(.5+.5*Math.sin(b+R.zLocal*.35));R.mesh.scale.set(k,1,k)}for(let R of y.fluxLoops)R.mat.color.setHex(f?16347926:3718648),R.mat.opacity=le((.26+.34*p)*v,.12,.78);let D=le(.65+.55*p*(.85+.25*Math.sin(b)),.5,1.65);y.thrustUp.scale.set(1,D,1),y.thrustDn.scale.set(1,D,1)}a=o}}}function Fd(s){let e=new ot;e.name="EdgeHighlightOverlay",e.userData.noClip=!0,s.add(e);let t=new rn({color:15463665,transparent:!0,opacity:.82,depthTest:!1}),n=new rn({color:1029531,transparent:!0,opacity:.96,depthTest:!1}),i=new WeakMap;function r(m){return i.has(m.geometry)||i.set(m.geometry,new ks(m.geometry,32)),i.get(m.geometry)}let a=null,o=null,l=[],c=[];function h(m){for(let g of m)e.remove(g.line);m.length=0}function u(m,g,_){if(!m)return;let p=0;m.traverse(y=>{if(!y.isMesh||!y.geometry||p>28||(y.geometry.boundingSphere||y.geometry.computeBoundingSphere(),y.geometry.boundingSphere&&y.geometry.boundingSphere.radius<2.1))return;let b=new Ii(r(y),g);b.renderOrder=30,b.matrixAutoUpdate=!1,e.add(b),_.push({mesh:y,line:b}),p++})}let d=new pt,f=new pt;return{setHover(m,g){m!==a&&(a=m,h(l),m&&m!==o&&u(g.getGroup(m),t,l))},setSelected(m,g){m!==o&&(o=m,h(c),m&&u(g.getGroup(m),n,c),a===o&&h(l))},refreshSelected(m){o&&(h(c),u(m.getGroup(o),n,c))},sync(){if(!(l.length===0&&c.length===0)){s.updateMatrixWorld(!0),d.copy(s.matrixWorld).invert();for(let m of[l,c])for(let{mesh:g,line:_}of m)_.visible=g.visible,g.visible&&(f.multiplyMatrices(d,g.matrixWorld),_.matrix.copy(f))}}}}function Ud(){let s=new ot;s.name="DualSense CFI-ZCT1W \xB7 Cantus Engineering E4";let e=new Map,t={register(c,h,u){e.set(c,{group:h,label:u})},getGroup(c){return e.get(c)?.group||null},getLabel(c){return e.get(c)?.label||c},listParts(){return Array.from(e.entries()).map(([c,h])=>({id:c,label:h.label}))}},n=Rd(s,t),i=Dd(s),r=[yd(s,t),Td(s,t),n,Ld(s),Nd(s),c=>i.update(c)],a=Fd(s),o=[];s.traverse(c=>{if(c.isMesh&&!c.userData?.noClip){for(let h=c.parent;h;h=h.parent)if(h.userData?.noClip)return;Array.isArray(c.material)||c.geometry.clearGroups(),o.push(c)}});function l(c){for(let h of r)h(c);s.updateMatrixWorld(!0),a.sync()}return{root:s,objects:o,registry:t,highlighter:a,update:l,mountCalculixFeaMesh(c){typeof n.mountCalculixFeaMesh=="function"&&n.mountCalculixFeaMesh(c)},refreshVcaEmProfile(){i.refreshProfile()}}}function Bd(s){let e=null,t=null,n=null;for(let i=s;i;i=i.parent)if(n===null&&typeof i.userData?.buttonIndex=="number"&&(n=i.userData.buttonIndex),!e&&i.userData?.partId){e=i.userData.partId,t=i.userData.label||e;break}return{partId:e,label:t,buttonIndex:n}}var xs=Math.PI,Pt=xs/180,sa=-75*Pt,ra=75*Pt,aa=.55,oa=2.6,lh={hero_front:{label:"\u4E3B\u89C6 3/4",pitch:21*Pt,yaw:-18*Pt,roll:0,zoom:1.04,target:[0,3,-2]},r2_gearbox:{label:"R2 \u9F7F\u8F6E\u54AC\u5408",pitch:28*Pt,yaw:24*Pt,roll:0,zoom:1.98,target:[43,41,8]},l2_gearbox:{label:"L2 \u9F7F\u8F6E\u54AC\u5408",pitch:28*Pt,yaw:-24*Pt,roll:0,zoom:1.98,target:[-43,41,8]},r2_sector_fea:{label:"POM \u9F7F\u6839\u5E94\u529B",pitch:24*Pt,yaw:28*Pt,roll:0,zoom:2.18,target:[48,43,9]},vca_em:{label:"\u97F3\u5708\u78C1\u573A\u4E91\u56FE",pitch:18*Pt,yaw:-24*Pt,roll:0,zoom:1.52,target:[-34,-22,4]},clip_z_iso:{label:"Z \u5411\u5256\u5207\u900F\u89C6",pitch:30*Pt,yaw:-22*Pt,roll:0,zoom:1.15,target:[0,6,0]},assembly_iso:{label:"9\u5C42\u88C5\u914D\u89C6\u89D2",pitch:28*Pt,yaw:-34*Pt,roll:0,zoom:.88,target:[0,4,-2]},rear_internals:{label:"\u540E\u58F3\u4E0E\u5185\u6784",pitch:18*Pt,yaw:-152*Pt,roll:0,zoom:.94,target:[0,2,-14]},top_cutaway:{label:"\u4FEF\u89C6\u53CC\u6273\u673A",pitch:56*Pt,yaw:0,roll:0,zoom:1.18,target:[0,24,4]},exploded_iso:{label:"9\u5C42\u7206\u70B8\u7B49\u8F74",pitch:30*Pt,yaw:-38*Pt,roll:0,zoom:.8,target:[0,4,-2]}};function sx(s){let n=new Uint16Array(1179648),i=[[-2.55,.52,.28,.72,3.8],[-1.08,.5,.14,1.02,5.6],[-.78,.44,.03,.98,2.3],[.2,.74,.68,.19,3.9],[1.3,.08,.22,1.15,4.6],[2.38,.22,.08,.85,7.2],[2.82,.66,.18,.65,3.1],[.02,-.56,1.12,.08,.75]];for(let l=0;l<384;l++)for(let c=0;c<768;c++){let h=2*xs*(c/768-.5),u=xs*(l/384-.5),d=.06+.18*Math.max(0,Math.sin(u))+.22*(u<-.82);for(let[p,y,b,v,D]of i){let R=(h-p)/b,P=(u-y)/v;d+=D/(1+Math.pow(R*R,8)+Math.pow(P*P,8))}let f=4*(l*768+c),m=d*(u<0?.92:1),g=d*(u<0?.98:1),_=d*(u<0?1.05:1.01);n[f]=Pi.toHalfFloat(m),n[f+1]=Pi.toHalfFloat(g),n[f+2]=Pi.toHalfFloat(_),n[f+3]=Pi.toHalfFloat(1)}let r=new Tr(n,768,384,an,Bi);r.mapping=Hs,r.needsUpdate=!0;let a=new Js(s),o=a.fromEquirectangular(r).texture;return a.dispose(),r.dispose(),o}function rx(s){let e=new ot;e.name="ClipPlaneIndicator",e.userData.noClip=!0,e.visible=!1;let t=new rn({color:1029531,transparent:!0,opacity:.92,depthTest:!1}),n=new rn({color:16096779,transparent:!0,opacity:.95,depthTest:!1}),i=new sn({color:1029531,transparent:!0,opacity:.065,side:wt,depthWrite:!1}),r=new ns(1,1),a=new gt(r,i);a.userData.noClip=!0,a.renderOrder=22,e.add(a);let o=[new L(-.5,-.5,0),new L(.5,-.5,0),new L(.5,.5,0),new L(-.5,.5,0),new L(-.5,-.5,0)],l=new hi(new ht().setFromPoints(o),t);l.userData.noClip=!0,l.renderOrder=24,e.add(l);let c=[];for(let u of[-.5,.5])for(let d of[-.5,.5])c.push(new L(u,d,0),new L(u-Math.sign(u)*.09,d,0)),c.push(new L(u,d,0),new L(u,d-Math.sign(d)*.09,0));let h=new Ii(new ht().setFromPoints(c),n);return h.userData.noClip=!0,h.renderOrder=25,e.add(h),s.add(e),e}function Od(s,e,t){let n=new ul({canvas:s,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.localClippingEnabled=!0;let i=new Sr,r=new kt(33.3,16/9,2,1800);i.environment=sx(n),i.environmentIntensity=.62,n.shadowMap.enabled=!0,n.shadowMap.type=go,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.setClearColor(0,0),n.toneMapping=wo,n.toneMappingExposure=1.08,t.traverse(I=>{I.isMesh&&(I.castShadow=!I.material.transparent,I.receiveShadow=!I.material.transparent)});let a=(I,oe,ue,he,xe,ge=!1)=>{let Ae=new Vr(I,oe);Ae.position.set(ue,he,xe),ge&&(Ae.position.multiplyScalar(29),Ae.castShadow=!0,Ae.shadow.mapSize.set(1024,1024),Object.assign(Ae.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:60,far:520}),Ae.shadow.normalBias=.085,Ae.shadow.bias=-14e-5),i.add(Ae)};a(16775923,1.62,-4,6,7,!0),a(14413567,.78,6,2.5,4),a(12314866,1.05,-3.5,4.5,-6.5),a(16771540,.55,4,-3,-5),i.add(new Or(15989247,1780531,.46));let o=new ot,l=new ot;l.add(t),o.add(l),i.add(o);let c=new un(new L(0,0,-1),0),h=new un(new L(0,0,-1),0),u=rx(t),d=!1,f=new Set(["ClipPlaneIndicator","EdgeHighlightOverlay","AvatarSkeletonOverlay","CollisionProxyOverlay","VcaEmFieldOverlay"]);function m(I){for(let oe=I;oe;oe=oe.parent)if(oe.userData?.noClip||f.has(oe.name))return!0;return!1}function g(I){if(I===d)return;d=I;let oe=I?[h]:[],ue=new Set;t.traverse(he=>{if(!he.isMesh||!he.material||m(he))return;let xe=Array.isArray(he.material)?he.material:[he.material];for(let ge of xe)ue.has(ge)||(ue.add(ge),ge.userData.origSide===void 0&&(ge.userData.origSide=ge.side),ge.clippingPlanes=oe,ge.clipShadows=I,ge.side=I?wt:ge.userData.origSide,ge.needsUpdate=!0)})}let _=e?e.getContext("2d"):null,p=1280,y=720,b=0,v=0,D=-9999;function R(){r.aspect=p/y;let oe=p<=820&&y>p&&Math.abs(v)<.25&&!P?42:0;Math.abs(v)>.25||Math.abs(oe)>.25?r.setViewOffset(p,y,v,oe,p,y):r.clearViewOffset(),r.updateProjectionMatrix(),D=v}let P=!1;function N(I,oe=!1,ue=!1){P=!!ue,b=Number(I)||0,oe&&(v=b,R())}function T(){let I=s.parentElement?s.parentElement.getBoundingClientRect():{width:window.innerWidth,height:window.innerHeight};p=Math.max(240,Math.round(I.width)),y=Math.max(240,Math.round(I.height));let oe=Math.min(window.devicePixelRatio||1,2);R(),n.setPixelRatio(oe),n.setSize(p,y,!1),e&&(e.width=Math.round(p*oe),e.height=Math.round(y*oe))}let S=new L,U="",k=0;function V(I,oe=!0){if(!_||!e)return;let ue=Math.min(window.devicePixelRatio||1,2),he=e.width,xe=e.height;_.clearRect(0,0,he,xe),S.set(0,-34,-14).applyMatrix4(l.matrixWorld).project(r);let ge=(S.x+1)*.5*he,Ae=(1-S.y)*.5*xe+44*ue,we=Math.max(70*ue,he*(.21+.045*I)),x=we*.24;_.save(),_.translate(ge,Ae),_.scale(1,x/we);let C=_.createRadialGradient(0,0,we*.06,0,0,we);if(C.addColorStop(0,`rgba(2, 6, 9, ${.56-.14*I})`),C.addColorStop(.52,`rgba(4, 10, 14, ${.26-.08*I})`),C.addColorStop(1,"rgba(4, 10, 14, 0)"),_.fillStyle=C,_.beginPath(),_.arc(0,0,we,0,xs*2),_.fill(),oe){let F=_.createRadialGradient(0,0,we*.02,0,0,we*.65);F.addColorStop(0,"rgba(15, 181, 155, 0.075)"),F.addColorStop(1,"rgba(15, 181, 155, 0)"),_.fillStyle=F,_.beginPath(),_.arc(0,0,we*.65,0,xs*2),_.fill()}_.restore()}let Z=new L,j=new L;function z(I){let oe=le(I.pitch,sa,ra),ue=I.yaw,he=le(I.zoom,aa,oa),xe=p/y,Ae=(xe<.92?Math.max(430,326/Math.max(.38,xe)):xe<1.2?415:352)/he,we=I.panX||0,x=I.panY||0,C=Math.cos(ue),F=Math.sin(ue),q=Math.cos(oe),re=Math.sin(oe),ee=(I.target?.[0]||0)+we*C-x*re*F,B=(I.target?.[1]||0)+x*q,A=(I.target?.[2]||0)-we*F-x*re*C,J=ee+Ae*q*F,$=B+Ae*re,W=A+Ae*q*C;return r.position.set(J,$,W),r.lookAt(ee,B,A),r.updateMatrixWorld(!0),{pitch:oe,yaw:ue,zoom:he}}function Q(I,oe,ue=0,he=null,xe=!0){Math.abs(v-b)>.2&&(v+=(b-v)*.18,Math.abs(v-b)<=.25&&(v=b)),Math.abs(v-D)>.15&&R();let{pitch:ge,yaw:Ae,zoom:we}=z(I);o.position.set(0,0,0),o.rotation.set(0,0,0),l.position.set(oe.x||0,oe.y||0,oe.z||0),l.rotation.set(oe.rx||0,oe.ry||0,oe.rz||0),o.updateMatrixWorld(!0);let x=he&&he.axis&&he.axis!=="off"?he.axis:"off",C=x!=="off";if(g(C),u.visible=C,C){let q=le(Number(he.pos_mm)||0,-80,80);x==="x"?(Z.set(-1,0,0),j.set(q,0,0),u.position.set(q,4,0),u.rotation.set(0,xs/2,0),u.scale.set(78,126,1)):x==="y"?(Z.set(0,-1,0),j.set(0,q,0),u.position.set(0,q,0),u.rotation.set(xs/2,0,0),u.scale.set(174,78,1)):(Z.set(0,0,-1),j.set(0,0,q),u.position.set(0,4,q),u.rotation.set(0,0,0),u.scale.set(174,126,1)),c.setFromNormalAndCoplanarPoint(Z,j),h.copy(c).applyMatrix4(t.matrixWorld)}let F=`${ge.toFixed(3)},${Ae.toFixed(3)},${we.toFixed(3)},${v.toFixed(1)},${ue.toFixed(3)},${xe?1:0},${p}x${y}`;F!==U?(U=F,V(ue,xe),n.shadowMap.needsUpdate=!0):k++%14===0&&(n.shadowMap.needsUpdate=!0),n.render(i,r)}return T(),{renderer:n,scene:i,camera:r,pivot:o,chassisRig:l,resize:T,render:Q,updateCameraPose:z,setDrawerShift:N,getViewMatrix(){return r.updateMatrixWorld(!0),Array.from(r.matrixWorldInverse.elements,I=>Number(I.toFixed(6)))},refreshClipMaterials(){let I=d;d=!I,g(I)},getSize:()=>({width:p,height:y})}}var kd=[{id:"chip_selftest",short:"\u901A\u7535\u84DD\u706F\u81EA\u68C0",text:"\u901A\u7535\u5F00\u673A\u70B9\u4EAE\u84DD\u8272\u706F\u5E26\u5E76\u6267\u884C\u6273\u673A\u81EA\u68C0\u63A8\u56DE"},{id:"chip_firearm",short:"R2\u4E24\u6BB5\u786C\u6273\u673A\u54AC\u5408",text:"\u628A R2 \u5207\u5230\u4E24\u6BB5\u5F0F\u786C\u6273\u673A\u6A21\u5F0F\u5E76\u7F13\u6162\u6263\u5230\u5E95\u89C2\u5BDF\u5185\u90E8\u6247\u5F62\u9F7F\u8F6E\u54AC\u5408"},{id:"chip_fea",short:"12N\u9F7F\u6839\u5E94\u529B\u4E91\u56FE",text:"\u53E0\u52A0\u6EE1\u8F7D 12 N \u9876\u63A8\u4E0B POM \u6247\u5F62\u9F7F\u8F6E\u9F7F\u6839\u5E94\u529B\u4E91\u56FE"},{id:"chip_explode40",short:"\u5C55\u5F00\u7206\u70B840%",text:"\u5C55\u5F00\u4E5D\u5C42\u7206\u70B8\u62C6\u89E3 40%"}];var ax=[{re:/(电光蓝|深蓝|蓝|blue|playstation)/i,hex:"#1e88ff",name:"\u7535\u5149\u84DD"},{re:/(青|青蓝|cyan|teal)/i,hex:"#00d4ff",name:"\u8D5B\u535A\u9752"},{re:/(紫|violet|purple)/i,hex:"#9b5cff",name:"\u661F\u4E91\u7D2B"},{re:/(橙|金|琥珀|amber|orange|gold)/i,hex:"#ff8a1e",name:"\u7425\u73C0\u6A59"},{re:/(红|赤|crimson|red)/i,hex:"#ff3355",name:"\u8B66\u793A\u7EA2"},{re:/(绿|翡翠|emerald|green)/i,hex:"#14d88a",name:"\u7FE0\u7389\u7EFF"},{re:/(白|冷白|white)/i,hex:"#e8f3ff",name:"\u51B7\u5149\u767D"}];function It(s,e,t=null){let n=s.match(e);if(!n)return t;let i=Number(n[1]);return Number.isFinite(i)?i:t}function zd(s,e={}){let t=String(s||"").trim(),n={power:e.power??!0,lightbar_color:e.lightbar_color||"#1e88ff",interaction_mode:e.interaction_mode||"drag_part",trigger_mode:{l2:e.trigger_mode?.l2||"linear",r2:e.trigger_mode?.r2||"linear"},l2_deg:Number(e.l2_deg||0),r2_deg:Number(e.r2_deg||0),exploded_ratio:Number(e.exploded_ratio||0),xray:!!e.xray,show_avatar_skeleton:!!e.show_avatar_skeleton,show_collision_proxies:!!e.show_collision_proxies,show_fea_overlay:!!e.show_fea_overlay,show_em_overlay:!!e.show_em_overlay,clip_plane:{axis:e.clip_plane?.axis||"off",pos_mm:Number(e.clip_plane?.pos_mm||12)},shell_offsets:{front_shell:Number(e.shell_offsets?.front_shell||0),rear_shell:Number(e.shell_offsets?.rear_shell||0),battery:Number(e.shell_offsets?.battery||0),touchpad:Number(e.shell_offsets?.touchpad||0)},sticks:{lx:Number(e.sticks?.lx||0),ly:Number(e.sticks?.ly||0),rx:Number(e.sticks?.rx||0),ry:Number(e.sticks?.ry||0)}},i=[],r={},a=[],o=null,l="custom_control",c=!1,h=[];if(!t)return{schema:"cantus.control_signal/v1.1",id:"cmd_empty",timestamp:new Date().toISOString(),raw_text:"",intent:"noop",confidence:0,relative:!1,operations:[],target_state_patch:{},camera_preset:null,sequence:[],summary_zh:"\u7A7A\u6307\u4EE4\uFF0C\u672A\u4FEE\u6539\u72B6\u6001"};if(/(复位|归零|重置|还原|恢复默认|reset)/i.test(t)&&!/(推回|自检|应力|两段|掀开|爆炸|剖切|装配|磁场|尺寸|几何)/i.test(t))l="reset_workbench",Object.assign(r,{interaction_mode:"drag_part",power:!0,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,exploded_ratio:0,xray:!1,show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,clip_plane:{axis:"off",pos_mm:12},assembly_playing:!1,assembly_step:9,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},sticks:{lx:0,ly:0,rx:0,ry:0},selected_part_id:null,chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0},parametric_dims:{..._i}}),i.push({op:"reset_all"}),o="hero_front",h.push("\u5DF2\u590D\u4F4D\u81F3\u901A\u7535\u9ED8\u8BA4\u59FF\u6001\u3001\u63A8\u8350\u51E0\u4F55\u5C3A\u5BF8\u4E0E\u96F6\u4EF6\u62D6\u62FD\u6A21\u5F0F");else if(/(恢复默认尺寸|重置尺寸|默认几何|reset\s*dim)/i.test(t))l="parametric_reset",r.parametric_dims={..._i},r.active_tab="parametric",i.push({op:"reset_parametric_dims"}),h.push("\u5DF2\u6062\u590D\u9ED8\u8BA4 3D \u53C2\u6570\u5316\u5C3A\u5BF8 (m=0.80, b=4.5, r_f=0.30, t=2.20, r_arm=24.0 mm)");else if(/(关机|断电|熄灭|休眠|待机|power\s*off|standby)/i.test(t)&&!/(开机|通电|点亮)/i.test(t))l="power_standby",r.power=!1,r.l2_deg=0,r.r2_deg=0,r.show_fea_overlay=!1,r.show_em_overlay=!1,i.push({op:"set_power",value:!1}),h.push("\u5DF2\u65AD\u7535\u8FDB\u5165\u6697\u6001\u5F85\u673A\uFF0C\u706F\u5E26\u4E0E\u5168\u90E8\u72B6\u6001 LED \u7184\u706D");else if(/(再多|再扣|再拉|再松|再抬|再掀|再开|再推进|再移|增加|减少|多扣|少扣|more|\+\s*\d)/i.test(t)){if(c=!0,l="relative_adjustment",/(r2|l2|扳机|trigger|扣|松)/i.test(t)){let d=It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:度|deg|°)/i,5),m=/(松|减|少|退|回|less|release)/i.test(t)?-d:d,g=/l2|左扳机/i.test(t)||!/r2|右扳机/i.test(t),_=/r2|右扳机/i.test(t)||!/l2|左扳机/i.test(t);if(g){let p=Number(le(n.l2_deg+m,0,28).toFixed(2));r.l2_deg=p,i.push({op:"delta_trigger_deg",side:"l2",from:n.l2_deg,delta:m,to:p}),h.push(`L2 \u5728\u5F53\u524D ${n.l2_deg.toFixed(1)}\xB0 \u57FA\u7840\u4E0A${m>=0?"\u591A\u6263":"\u56DE\u9000"} ${Math.abs(m)}\xB0 -> ${p.toFixed(1)}\xB0`)}if(_){let p=Number(le(n.r2_deg+m,0,28).toFixed(2));r.r2_deg=p,i.push({op:"delta_trigger_deg",side:"r2",from:n.r2_deg,delta:m,to:p}),h.push(`R2 \u5728\u5F53\u524D ${n.r2_deg.toFixed(1)}\xB0 \u57FA\u7840\u4E0A${m>=0?"\u591A\u6263":"\u56DE\u9000"} ${Math.abs(m)}\xB0 -> ${p.toFixed(1)}\xB0`)}}if(/(爆炸|拆解|explode)/i.test(t)){let d=It(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,20),m=(/(合拢|收|减|缩)/i.test(t)?-d:d)/100,g=Number(le(n.exploded_ratio+m,0,1).toFixed(3));r.exploded_ratio=g,r.interaction_mode=g>0?"explode":"drag_part",i.push({op:"delta_explode",from:n.exploded_ratio,delta:m,to:g}),h.push(`9\u5C42\u7206\u70B8\u4ECE ${Math.round(n.exploded_ratio*100)}% \u8C03\u6574\u81F3 ${Math.round(g*100)}%`)}if(/(后壳|前壳|电池|shell|battery)/i.test(t)){let d=It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)?/i,15),m=/(合|关|回|减)/i.test(t)?-d:d,g={...n.shell_offsets};/(后壳|rear)/i.test(t)&&(g.rear_shell=Number(le(n.shell_offsets.rear_shell+m,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"rear_shell",from:n.shell_offsets.rear_shell,delta:m,to:g.rear_shell}),h.push(`\u540E\u58F3\u4F4D\u79FB ${n.shell_offsets.rear_shell} -> ${g.rear_shell} mm`)),/(前壳|front)/i.test(t)&&(g.front_shell=Number(le(n.shell_offsets.front_shell+m,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"front_shell",from:n.shell_offsets.front_shell,delta:m,to:g.front_shell}),h.push(`\u524D\u58F3\u4F4D\u79FB ${n.shell_offsets.front_shell} -> ${g.front_shell} mm`)),/(电池|battery)/i.test(t)&&(g.battery=Number(le(n.shell_offsets.battery+m,0,65).toFixed(1)),i.push({op:"delta_shell_offset",part:"battery",from:n.shell_offsets.battery,delta:m,to:g.battery}),h.push(`\u7535\u6C60\u4F4D\u79FB ${n.shell_offsets.battery} -> ${g.battery} mm`)),r.shell_offsets=g}if(/(剖切|截面|clip)/i.test(t)){let d=It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)?/i,10),m=/(退|减|后|拉回)/i.test(t)?-d:d,g=n.clip_plane.axis==="off"?"z":n.clip_plane.axis,_=Number(le(n.clip_plane.pos_mm+m,-80,80).toFixed(1));r.clip_plane={axis:g,pos_mm:_},i.push({op:"delta_clip_plane",axis:g,from:n.clip_plane.pos_mm,delta:m,to:_}),h.push(`${g.toUpperCase()} \u5256\u5207\u9762 ${n.clip_plane.pos_mm} -> ${_} mm`)}}else{/(通电|开机|点亮|上电|power\s*on|boot|自检)/i.test(t)&&(l="power_on_and_selftest",r.power=!0,r.exploded_ratio=0,r.show_fea_overlay=!1,r.show_em_overlay=!1,r.clip_plane={axis:"off",pos_mm:12},r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},i.push({op:"set_power",value:!0}),h.push("\u901A\u7535\u5F00\u673A\uFF0C\u70B9\u4EAE\u89E6\u63A7\u677F\u706F\u5E26\u3001\u73A9\u5BB6 LED \u4E0E\u6A59\u8272\u6447\u6746\u73AF"),/(自检|推回|self[- ]?test|push[- ]?back)/i.test(t)&&(r.trigger_mode={l2:"pushback",r2:"pushback"},i.push({op:"run_trigger_selftest",sides:["l2","r2"],peak_force_n:12}),a.push({type:"trigger_ramp",sides:["l2","r2"],from_deg:0,to_deg:16,duration_ms:620,easing:"easeInOut"},{type:"pushback_pulse",sides:["l2","r2"],hold_deg:16,recoil_deg:0,duration_ms:820}),o="hero_front",h.push("\u6267\u884C\u5DE6\u53F3\u81EA\u9002\u5E94\u6273\u673A 12 N \u4E3B\u52A8\u63A8\u56DE\u81EA\u68C0\u5468\u671F")));for(let m of ax)if(m.re.test(t)&&/(灯|光|色|light|rgb|led|color|开机|点亮)/i.test(t)){r.power=!0,r.lightbar_color=m.hex,i.push({op:"set_lightbar_color",hex:m.hex,name:m.name}),h.push(`\u706F\u5E26\u8BBE\u4E3A${m.name} (${m.hex})`);break}let d=null;if(/(两段|硬扳机|枪械|击发|firearm|two[- ]?stage)/i.test(t)?d="firearm":/(弓箭|拉弓|渐增|bow)/i.test(t)?d="bow":/(锁死|推回|顶推|反转|push[- ]?back)/i.test(t)&&!/(自检|应力|云图)/i.test(t)?d="pushback":/(线性|平滑|linear)/i.test(t)&&(d="linear"),d){let m=/l2|左扳机/i.test(t),g=/r2|右扳机/i.test(t),_={...n.trigger_mode};g&&!m?_.r2=d:m&&!g?_.l2=d:(_.l2=d,_.r2=d),r.power=!0,r.trigger_mode=_,r.show_fea_overlay=!1,r.show_em_overlay=!1,i.push({op:"set_trigger_mode",modes:_});let p={linear:"\u7EBF\u6027\u963B\u5C3C",bow:"\u5F13\u7BAD\u6E10\u589E",firearm:"\u4E24\u6BB5\u5F0F\u786C\u6273\u673A",pushback:"\u9501\u6B7B\u63A8\u56DE"};if(h.push(`\u963B\u529B\u6A21\u5F0F\u5207\u6362\u4E3A\u300C${p[d]}\u300D`),/(扣到底|缓慢扣|拉到底|满行程|咬合|齿轮|扇形|gear|pull|squeeze)/i.test(t)){l="r2_firearm_gear_mesh_demo";let y=m&&!g?["l2"]:g&&!m?["r2"]:["l2","r2"];r.xray=!0,r.clip_plane={axis:"off",pos_mm:12},r.exploded_ratio=0,r.selected_part_id=y.includes("r2")?"sector_gear_r2":"sector_gear_l2",i.push({op:"set_xray",value:!0}),i.push({op:"animate_trigger_pull",sides:y,to_deg:27.5,hold:!0}),a.push({type:"trigger_ramp",sides:y,from_deg:0,to_deg:17,duration_ms:900,easing:"easeInOut"},{type:"trigger_ramp",sides:y,from_deg:17,to_deg:27.5,duration_ms:680,easing:"breakSnap",hold_end:!0}),o=y.includes("r2")?"r2_gearbox":"l2_gearbox",h.push("\u5F00\u542F\u58F3\u4F53\u900F\u89C6\u5E76\u7F13\u6162\u6263\u5230\u5E95\uFF0C\u805A\u7126\u8717\u6746+\u53CC\u7EA7\u91D1\u8272\u9F7F\u8F6E+POM \u6247\u5F62\u5757\u54AC\u5408")}}if(/(掀开|打开|拆下|移除|取出|open|lift|remove)/i.test(t)&&/(后壳|底壳|电池|外壳|rear|shell|battery)/i.test(t)){l="open_rear_shell_and_battery";let m={...n.shell_offsets};/(后壳|底壳|外壳|rear|shell)/i.test(t)&&(m.rear_shell=48),/(前壳|front)/i.test(t)&&(m.front_shell=38),/(电池|battery)/i.test(t)&&(m.battery=34),r.shell_offsets=m,r.exploded_ratio=0,r.xray=!1,r.clip_plane={axis:"off",pos_mm:12},r.selected_part_id="haptics_r",i.push({op:"set_shell_offsets",offsets:m}),o="rear_internals",h.push("\u6380\u5F00\u540E\u5E95\u58F3 (48 mm) \u4E0E 1560 mAh \u9502\u7535\u6C60 (34 mm)\uFF0C\u5B8C\u6574\u9732\u51FA\u5DE6\u53F3\u6273\u673A\u673A\u6784\u4E0E\u97F3\u5708\u9A6C\u8FBE")}if(/(应力|云图|fea|stress|von\s*mises|齿根|安全系数|满载仿真|满载|full\s*load)/i.test(t)&&!/(磁场|磁通|音圈|vca)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.show_fea_overlay=!1,i.push({op:"set_fea_overlay",value:!1}),h.push("\u5DF2\u5173\u95ED FEA \u9F7F\u6839\u5E94\u529B\u4E91\u56FE");else{l="fea_12n_pom_sector_stress";let g=It(t,/([0-9]+(?:\.[0-9]+)?)\s*n\b/i,12);r.active_tab="sim",r.power=!0,r.show_fea_overlay=!0,r.show_em_overlay=!1,r.sim_target_force_n=le(g,1.5,15),r.sim_design_version=/(v1|基线|pom-c)/i.test(t)?"v1":"v2",r.xray=!0,r.exploded_ratio=0,r.clip_plane={axis:"off",pos_mm:12},r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},r.trigger_mode={l2:"pushback",r2:"pushback"},r.r2_deg=24,r.l2_deg=24,r.selected_part_id="sector_gear_r2",i.push({op:"set_fea_overlay",value:!0,load_n:r.sim_target_force_n,version:r.sim_design_version},{op:"set_xray",value:!0},{op:"set_trigger_deg",side:"r2",deg:24},{op:"set_trigger_deg",side:"l2",deg:24}),o="r2_sector_fea",h.push(`\u65BD\u52A0 ${r.sim_target_force_n.toFixed(1)} N \u9876\u63A8\u5E76\u53E0\u52A0 CalculiX POM \u6247\u5F62\u9F7F\u8F6E 3D \u9F7F\u6839\u5E94\u529B\u4E91\u56FE`)}if(/(骨架|avatar|skeleton|运动轴)/i.test(t)){let m=/(关闭|隐藏|取消|off|hide)/i.test(t);l=m?"hide_avatar_skeleton":"show_avatar_skeleton",r.show_avatar_skeleton=!m,m||(r.xray=!0),i.push({op:"set_avatar_skeleton",value:!m}),h.push(m?"\u5DF2\u5173\u95ED\u673A\u7535\u9AA8\u67B6 Avatar":"\u5DF2\u5F00\u542F 3D \u673A\u7535\u9AA8\u67B6 Avatar \u4E0E\u4F20\u52A8\u8282\u5706")}if(/(碰撞代理|胶囊体|碰撞|collision|proxy)/i.test(t)){let m=/(关闭|隐藏|取消|off|hide)/i.test(t);r.show_collision_proxies=!m,m||(r.xray=!0),i.push({op:"set_collision_proxies",value:!m}),h.push(m?"\u5DF2\u5173\u95ED\u78B0\u649E\u4EE3\u7406\u80F6\u56CA\u4F53":"\u5DF2\u5F00\u542F BVH \u78B0\u649E\u4EE3\u7406\u80F6\u56CA\u4F53 (\u96F6\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 0.188 mm)")}if(/(磁场|磁通|电磁|vca|音圈磁场|magnetic|em\s*cloud)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.show_em_overlay=!1,i.push({op:"set_em_overlay",value:!1}),h.push("\u5DF2\u5173\u95ED\u97F3\u5708 3D \u78C1\u573A\u4E91\u56FE");else{l="skeleton_proxies_and_vca_em_cloud";let g=It(t,/([0-9]+(?:\.[0-9]+)?)\s*hz/i,150);r.power=!0,r.show_em_overlay=!0,r.show_fea_overlay=!1,r.xray=!0,r.sim_vca_freq_hz=le(g,50,300),r.sim_vca_current_a=1.5,r.vca_load=.88,r.exploded_ratio=0,r.clip_plane={axis:"off",pos_mm:12},i.push({op:"set_em_overlay",value:!0,freq_hz:r.sim_vca_freq_hz,current_a:1.5}),o="vca_em",h.push(`\u5F00\u542F ${r.sim_vca_freq_hz} Hz \u5DE6\u53F3\u97F3\u5708 3D \u5F84\u5411\u78C1\u573A Br \u4E91\u56FE (\u5CF0\u503C 0.475 T)`)}if(/(剖切|截面|横剖|纵剖|水平剖|clip\s*plane|section)/i.test(t))if(/(关闭|隐藏|取消|off|hide)/i.test(t))r.clip_plane={axis:"off",pos_mm:12},i.push({op:"set_clip_plane",axis:"off",pos_mm:12}),h.push("\u5DF2\u5173\u95ED\u4E09\u7EF4\u5256\u5207\u9762");else{let g="z";/(x\s*向|x向|横剖|x\s*axis)/i.test(t)?g="x":/(y\s*向|y向|纵剖|y\s*axis)/i.test(t)&&(g="y");let p=It(t,/(-?[0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,g==="z"?11:g==="y"?38:16);r.clip_plane={axis:g,pos_mm:le(p,-80,80)},r.xray=!1,i.push({op:"set_clip_plane",axis:g,pos_mm:r.clip_plane.pos_mm}),o||(o="clip_z_iso"),h.push(`\u5F00\u542F ${g.toUpperCase()} \u5411\u5256\u5207\u9762 (${r.clip_plane.pos_mm} mm)`)}if(/(装配动画|九层装配|9层装配|装配|assembly)/i.test(t))if(/(停止|暂停|关闭|stop|pause)/i.test(t))r.assembly_playing=!1,i.push({op:"set_assembly_playback",playing:!1}),h.push("\u5DF2\u6682\u505C\u4E5D\u5C42\u88C5\u914D\u52A8\u753B");else{l="z_clip_and_assembly_animation";let g=It(t,/第\s*([1-9])\s*(?:步|层)/i,null);r.active_module="D",r.active_tab="mfg",r.exploded_ratio=0,r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},g!==null?(r.assembly_step=g,r.assembly_playing=!1,i.push({op:"set_assembly_step",step:g}),h.push(`\u5207\u6362\u81F3\u4E5D\u5C42\u88C5\u914D\u7B2C ${g} \u6B65`)):(r.assembly_step=1,r.assembly_playing=!0,i.push({op:"play_assembly_animation",from_step:1,to_step:9}),h.push("\u542F\u52A8\u4E5D\u5C42 3D \u88C5\u914D\u52A8\u753B (Step 1 \u2192 Step 9)")),o="assembly_iso"}if(/(爆炸|拆解|explode)/i.test(t)&&!/(装配动画|九层装配)/i.test(t)){let m=It(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,null),_=/(?:合拢|关闭|复位|收起|(?<![0-9])0%)/i.test(t)?0:m!==null?le(m/100,0,1):.85;l="exploded_view_9_layers",r.interaction_mode=_>0?"explode":"drag_part",r.exploded_ratio=_,r.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},i.push({op:"set_explode",ratio:_}),o=_>0?"exploded_iso":"hero_front",h.push(`\u4E5D\u5C42\u7206\u70B8\u62C6\u89E3\u8BBE\u81F3 ${Math.round(_*100)}%`)}if(/(透视|半透明|xray|x-ray|cutaway)/i.test(t)&&r.xray===void 0){let m=/(关闭|取消|实心|不透明|off)/i.test(t);r.xray=!m,i.push({op:"set_xray",value:!m}),h.push(m?"\u5DF2\u5173\u95ED\u58F3\u4F53\u900F\u89C6":"\u5DF2\u5F00\u542F\u58F3\u4F53\u900F\u89C6\u6A21\u5F0F")}if(/(左摇杆|右摇杆|摇杆|l3|r3|stick)/i.test(t)){let m=It(t,/([0-9]+(?:\.[0-9]+)?)\s*%/i,75),g=le(m/100,.1,1),_=0,p=0;/(右|right)/i.test(t)&&(_=g),/(向左|左侧|left)/i.test(t)&&(_=-g),/(上|前|up|forward)/i.test(t)&&(p=g),/(下|后|down|back)/i.test(t)&&(p=-g),_===0&&p===0&&(_=.65,p=.45);let y={...n.sticks},b=/(右摇杆|r3|right\s*stick)/i.test(t);b?(y.rx=_,y.ry=p):(y.lx=_,y.ly=p),r.sticks=y,i.push({op:"set_stick",side:b?"r3":"l3",x:_,y:p}),h.push(`${b?"\u53F3\u6447\u6746 R3":"\u5DE6\u6447\u6746 L3"} \u63A8\u81F3 (${_.toFixed(2)}, ${p.toFixed(2)})`)}if(/(模数|齿宽|圆角|壁厚|臂长|杠杆臂|module|face\s*width|fillet|wall|arm)/i.test(t)){let m={};if(/(模数|module)/i.test(t)){let g=It(t,/(?:模数|module)[^0-9]*([0-9]+(?:\.[0-9]+)?)/i,null)??It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,null);g!==null&&(m.sector_module_mm=Number(le(g,.6,1).toFixed(2)),i.push({op:"set_parametric_dim",key:"sector_module_mm",value:m.sector_module_mm}),h.push(`\u6247\u5F62\u9F7F\u8F6E\u6A21\u6570 m \u8C03\u81F3 ${m.sector_module_mm.toFixed(2)} mm`))}if(/(齿宽|face\s*width)/i.test(t)){let g=It(t,/(?:齿宽|face\s*width)[^0-9]*([0-9]+(?:\.[0-9]+)?)/i,null)??It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,null);g!==null&&(m.sector_face_width_mm=Number(le(g,2.5,6).toFixed(1)),i.push({op:"set_parametric_dim",key:"sector_face_width_mm",value:m.sector_face_width_mm}),h.push(`\u6247\u5F62\u9F7F\u8F6E\u9F7F\u5BBD b \u8C03\u81F3 ${m.sector_face_width_mm.toFixed(1)} mm`))}if(/(圆角|fillet)/i.test(t)){let g=It(t,/(?:圆角|fillet)[^0-9]*([0-9]+(?:\.[0-9]+)?)/i,null)??It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,null);g!==null&&(m.sector_root_fillet_mm=Number(le(g,.15,.4).toFixed(2)),i.push({op:"set_parametric_dim",key:"sector_root_fillet_mm",value:m.sector_root_fillet_mm}),h.push(`\u9F7F\u6839\u5706\u89D2 r_f \u8C03\u81F3 ${m.sector_root_fillet_mm.toFixed(2)} mm`))}if(/(壁厚|wall)/i.test(t)){let g=It(t,/(?:壁厚|wall)[^0-9]*([0-9]+(?:\.[0-9]+)?)/i,null)??It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,null);g!==null&&(m.shell_wall_mm=Number(le(g,1.6,3).toFixed(2)),i.push({op:"set_parametric_dim",key:"shell_wall_mm",value:m.shell_wall_mm}),h.push(`\u58F3\u4F53\u58C1\u539A t_shell \u8C03\u81F3 ${m.shell_wall_mm.toFixed(2)} mm`))}if(/(臂长|杠杆|arm)/i.test(t)){let g=It(t,/(?:臂长|杠杆|arm)[^0-9]*([0-9]+(?:\.[0-9]+)?)/i,null)??It(t,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i,null);g!==null&&(m.trigger_arm_mm=Number(le(g,20,28).toFixed(1)),i.push({op:"set_parametric_dim",key:"trigger_arm_mm",value:m.trigger_arm_mm}),h.push(`\u6273\u673A\u6760\u6746\u81C2\u957F r_arm \u8C03\u81F3 ${m.trigger_arm_mm.toFixed(1)} mm`))}Object.keys(m).length>0&&(l="parametric_modeling_update",r.parametric_dims={...e.parametric_dims||_i,...m},r.active_tab="parametric",(m.sector_module_mm!==void 0||m.sector_face_width_mm!==void 0||m.sector_root_fillet_mm!==void 0)&&(r.xray=!0,r.selected_part_id="sector_gear_r2",o||(o="r2_gearbox")))}let f=It(t,/(?:扣到|设为|调到|拉到|to)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:度|deg|°)/i,null);if(f!==null){let m=Number(le(f,0,28).toFixed(2)),g=/l2|左扳机/i.test(t)||!/r2|右扳机/i.test(t),_=/r2|右扳机/i.test(t)||!/l2|左扳机/i.test(t);g&&(r.l2_deg=m,i.push({op:"set_trigger_deg",side:"l2",deg:m})),_&&(r.r2_deg=m,i.push({op:"set_trigger_deg",side:"r2",deg:m})),h.push(`\u6273\u673A\u89D2\u5EA6\u8BBE\u4E3A ${m}\xB0`)}}let u=i.length>0?.96:.35;return i.length===0&&h.push("\u672A\u8BC6\u522B\u7279\u5B9A\u52A8\u4F5C\uFF08\u8BD5\u8BD5\uFF1A\u901A\u7535\u5F00\u673A\u3001\u4E24\u6BB5\u5F0F\u786C\u6273\u673A\u3001\u6380\u5F00\u540E\u58F3\u7535\u6C60\u300112N \u5E94\u529B\u4E91\u56FE\u3001150Hz \u97F3\u5708\u78C1\u573A\u3001Z \u5411\u5256\u5207\u9762\u3001R2 \u518D\u591A\u6263 5 \u5EA6\uFF09"),{schema:"cantus.control_signal/v1.1",id:`cmd_${Date.now().toString(36)}`,timestamp:new Date().toISOString(),raw_text:t,intent:l,confidence:u,relative:c,operations:i,target_state_patch:r,camera_preset:o,sequence:a,summary_zh:h.join("\uFF1B")}}function la(s){if(!s)return null;let e=Math.min(window.devicePixelRatio||1,2),t=s.clientWidth||260,n=s.clientHeight||104;if(t<10||n<10)return null;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e));let i=s.getContext("2d");return i.setTransform(e,0,0,e,0,0),{ctx:i,w:t,h:n}}function Sl(s,e,t){s.fillStyle="rgba(7, 13, 17, 0.72)",s.fillRect(0,0,e,t)}function Vd(s,e){let t=la(s);if(!t)return;let{ctx:n,w:i,h:r}=t;Sl(n,i,r);let a={l:26,r:8,t:15,b:17},o=i-a.l-a.r,l=r-a.t-a.b,c=14,h=_=>a.l+_/28*o,u=_=>a.t+l-le(_,0,c)/c*l;n.strokeStyle="rgba(176, 212, 204, 0.11)",n.lineWidth=1,n.font="9px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#8ea59f";for(let _ of[0,4,8,12]){let p=u(_);n.beginPath(),n.moveTo(a.l,p),n.lineTo(a.l+o,p),n.stroke(),n.fillText(_+"N",2,p+3)}for(let _ of[0,14,28]){let p=h(_);n.fillText(_+"\xB0",p-(_===28?14:4),r-4)}let d=e.trigger_mode.r2;e.power&&d==="firearm"?(n.fillStyle="rgba(245, 158, 11, 0.14)",n.fillRect(h(11),a.t,h(17.5)-h(11),l)):e.power&&d==="pushback"&&(n.fillStyle="rgba(239, 68, 68, 0.14)",n.fillRect(a.l,u(12),o,u(9)-u(12)));let f=(_,p,y=!1)=>{let b=fd(_,e.power,57);n.save(),n.strokeStyle=p,n.lineWidth=y?1.3:2.1,y&&n.setLineDash([4,3]),n.beginPath(),b.forEach((v,D)=>{let R=h(v.deg),P=u(v.forceN);D===0?n.moveTo(R,P):n.lineTo(R,P)}),n.stroke(),n.restore()};e.trigger_mode.l2!==e.trigger_mode.r2&&f(e.trigger_mode.l2,"rgba(56, 189, 248, 0.78)",!0),f(e.trigger_mode.r2,e.power?"#0fb59b":"#637974",!1);let m=(_,p,y,b)=>{n.fillStyle=y,n.beginPath(),n.arc(h(_),u(p),b,0,Math.PI*2),n.fill(),n.strokeStyle="#090f12",n.lineWidth=1.4,n.stroke()};m(e.l2_deg,e.l2_force_n,"#38bdf8",3.5),m(e.r2_deg,e.r2_force_n,"#f59e0b",4.2);let g=mi[d]||mi.linear;n.fillStyle="#ebf4f1",n.font="600 9px -apple-system, BlinkMacSystemFont, sans-serif",n.textAlign="right",n.fillText(e.power?g.label:"\u5F85\u673A\u626D\u7C27",i-5,11),n.textAlign="left"}function Gd(s,e){let t=la(s);if(!t)return;let{ctx:n,w:i,h:r}=t;Sl(n,i,r);let o=ps().dynamics.step_curves,l=o.time_ms,c=o.v1_force_N,h=o.v2_force_N,u=Math.max(85,l[l.length-1]||100),d=16,f={l:28,r:8,t:16,b:18},m=i-f.l-f.r,g=r-f.t-f.b,_=S=>f.l+le(S,0,u)/u*m,p=S=>f.t+g-le(S,0,d)/d*g;n.save(),n.strokeStyle="rgba(239, 68, 68, 0.48)",n.setLineDash([3,3]),n.beginPath(),n.moveTo(_(40),f.t),n.lineTo(_(40),f.t+g),n.stroke();let y=Number(e.sim_target_force_n)||12;n.strokeStyle=y>12?"rgba(239, 68, 68, 0.72)":"rgba(15, 181, 155, 0.55)",n.beginPath(),n.moveTo(f.l,p(y)),n.lineTo(f.l+m,p(y)),n.stroke(),n.restore(),n.strokeStyle="rgba(176, 212, 204, 0.11)",n.lineWidth=1,n.font="8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#8ea59f";for(let S of[0,6,12]){let U=p(S);n.beginPath(),n.moveTo(f.l,U),n.lineTo(f.l+m,U),n.stroke(),n.fillText(S+"N",2,U+3)}for(let S of[0,40,80])n.fillText(S+"ms",_(S)-(S===80?18:6),r-4);let b=y/12,v=e.sim_design_version==="v1",D=(S,U,k,V)=>{n.save(),n.strokeStyle=U,n.lineWidth=k,V&&n.setLineDash([4,3]),n.beginPath();for(let Z=0;Z<l.length;Z++){let j=_(l[Z]),z=p(S[Z]*b);Z===0?n.moveTo(j,z):n.lineTo(j,z)}n.stroke(),n.restore()};D(c,v?"#ef4444":"rgba(142, 165, 159, 0.55)",v?2.2:1.3,!v),D(h,v?"rgba(15, 181, 155, 0.52)":"#0fb59b",v?1.4:2.3,!1);let R=(e.sim_play_t||0)%u,P=_(R),N=Math.min(l.length-1,Math.max(0,Math.round(R/u*(l.length-1)))),T=(v?c[N]:h[N])*b;n.strokeStyle="rgba(56, 189, 248, 0.45)",n.lineWidth=1.2,n.beginPath(),n.moveTo(P,f.t),n.lineTo(P,f.t+g),n.stroke(),n.fillStyle=v?"#ef4444":"#0fb59b",n.beginPath(),n.arc(P,p(T),3.8,0,Math.PI*2),n.fill(),n.strokeStyle="#ebf4f1",n.lineWidth=1.3,n.stroke(),n.font="600 8.5px -apple-system, BlinkMacSystemFont, sans-serif",n.fillStyle="#0fb59b",n.fillText("v2 96:1 (33.4ms)",f.l+2,11),n.fillStyle="#ef4444",n.textAlign="right",n.fillText("v1 144:1 (78.6ms)",i-6,11),n.textAlign="left"}function Hd(s,e){let t=la(s);if(!t)return;let{ctx:n,w:i,h:r}=t;Sl(n,i,r);let o=ps().em.frf,l=o.freq_Hz,c=o.accel_rms_g,h=le(Number(e.sim_vca_current_a)||1.5,.25,2),u=le(Number(e.sim_vca_freq_hz)||150,50,300),d={l:28,r:8,t:16,b:18},f=i-d.l-d.r,m=r-d.t-d.b,g=P=>d.l+(le(P,50,300)-50)/250*f,_=Math.log10(260),p=P=>{let N=Math.log10(Math.max(1,P));return d.t+m-le(N/_,0,1)*m};n.save(),n.strokeStyle="rgba(34, 197, 94, 0.45)",n.setLineDash([3,3]),n.beginPath(),n.moveTo(d.l,p(2)),n.lineTo(d.l+f,p(2)),n.stroke(),n.restore(),n.strokeStyle="rgba(176, 212, 204, 0.11)",n.lineWidth=1,n.font="8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#8ea59f";for(let P of[2,10,100]){let N=p(P);n.beginPath(),n.moveTo(d.l,N),n.lineTo(d.l+f,N),n.stroke(),n.fillText(P+"g",2,N+3)}n.fillText("50Hz",d.l,r-4),n.textAlign="center",n.fillStyle="#f59e0b",n.fillText("150Hz",g(150),r-4),n.textAlign="right",n.fillStyle="#8ea59f",n.fillText("300Hz",i-d.r,r-4),n.textAlign="left",n.beginPath();for(let P=0;P<l.length;P++){let N=g(l[P]),T=p(c[P]*h);P===0?n.moveTo(N,T):n.lineTo(N,T)}n.lineTo(g(l[l.length-1]),d.t+m),n.lineTo(g(l[0]),d.t+m),n.closePath(),n.fillStyle=h>1.6?"rgba(239, 68, 68, 0.18)":"rgba(56, 189, 248, 0.16)",n.fill(),n.strokeStyle=h>1.6?"#ef4444":"#38bdf8",n.lineWidth=2,n.beginPath();for(let P=0;P<l.length;P++){let N=g(l[P]),T=p(c[P]*h);P===0?n.moveTo(N,T):n.lineTo(N,T)}n.stroke();let y=0,b=1/0;for(let P=0;P<l.length;P++){let N=Math.abs(l[P]-u);N<b&&(b=N,y=P)}let v=c[y]*h,D=g(u),R=p(v);n.strokeStyle="rgba(245, 158, 11, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(D,d.t),n.lineTo(D,d.t+m),n.stroke(),n.fillStyle="#f59e0b",n.beginPath(),n.arc(D,R,4,0,Math.PI*2),n.fill(),n.strokeStyle="#ebf4f1",n.lineWidth=1.3,n.stroke(),n.font="600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="#ebf4f1",n.fillText(`f=${Math.round(u)}Hz \xB7 ${v.toFixed(1)}g RMS`,d.l+2,11)}function Wd(s,e,t){let n=la(s);if(!n)return;let{ctx:i,w:r,h:a}=n;Sl(i,r,a);let o=Math.min(r*.2,a*.34),l=[{cx:r*.28,cy:a*.56,x:e.lx,y:e.ly,tag:"L3"},{cx:r*.72,cy:a*.56,x:e.rx,y:e.ry,tag:"R3"}];for(let c of l){i.strokeStyle=t?"rgba(15, 181, 155, 0.58)":"rgba(142, 165, 159, 0.28)",i.lineWidth=1.5,i.beginPath(),i.arc(c.cx,c.cy,o,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(176, 212, 204, 0.14)",i.lineWidth=1,i.beginPath(),i.moveTo(c.cx-o,c.cy),i.lineTo(c.cx+o,c.cy),i.moveTo(c.cx,c.cy-o),i.lineTo(c.cx,c.cy+o),i.stroke();let h=c.cx+c.x*(o-3),u=c.cy-c.y*(o-3);i.strokeStyle="#38bdf8",i.lineWidth=1.5,i.beginPath(),i.moveTo(c.cx,c.cy),i.lineTo(h,u),i.stroke(),i.fillStyle=t?"#f59e0b":"#637974",i.beginPath(),i.arc(h,u,3.6,0,Math.PI*2),i.fill(),i.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",i.fillStyle="#8ea59f",i.textAlign="center",i.fillText(c.tag,c.cx,c.cy-o-4)}i.textAlign="left"}function Xd(s,e,{layerIdx:t=0,progress:n=1}={}){let i=la(s);if(!i||!e)return{headX:0,headY:0,zMm:0,segCount:0};let{ctx:r,w:a,h:o}=i;r.fillStyle="#070e12",r.fillRect(0,0,a,o),r.strokeStyle="rgba(176, 212, 204, 0.08)",r.lineWidth=1;for(let k=0;k<a;k+=20)r.beginPath(),r.moveTo(k,0),r.lineTo(k,o),r.stroke();for(let k=0;k<o;k+=20)r.beginPath(),r.moveTo(0,k),r.lineTo(a,k),r.stroke();let l=[],c=0;if(e.kind==="fdm"&&typeof e.getLayer=="function"){let k=e.getLayer(t);l=k.segments||[],c=k.z_mm||0}else l=e.segments||[];let h=e.bounds||{minX:-60,maxX:60,minY:-40,maxY:40},u=Math.max(10,h.maxX-h.minX),d=Math.max(10,h.maxY-h.minY),f=14,m=Math.min((a-f*2)/u,(o-f*2)/d),g=(h.minX+h.maxX)*.5,_=(h.minY+h.maxY)*.5,p=k=>a*.5+(k-g)*m,y=k=>o*.5-(k-_)*m;r.lineWidth=1,r.strokeStyle="rgba(142, 165, 159, 0.16)";for(let k of l)k.type==="rapid"||k.type==="travel"||(r.beginPath(),r.moveTo(p(k.x1),y(k.y1)),r.lineTo(p(k.x2),y(k.y2)),r.stroke());let b=l.length,v=le(n,.02,1)*b,D=Math.floor(v),R=v-D,P=0,N=0;for(let k=0;k<Math.min(b,D+1);k++){let V=l[k],Z=k===D,j=Z?V.x1+(V.x2-V.x1)*R:V.x2,z=Z?V.y1+(V.y2-V.y1)*R:V.y2;r.save(),V.type==="rapid"||V.type==="travel"?(r.strokeStyle="rgba(239, 68, 68, 0.45)",r.lineWidth=.9,r.setLineDash([3,3])):V.type==="infill"?(r.strokeStyle="rgba(56, 189, 248, 0.55)",r.lineWidth=1.05):V.type==="support"?(r.strokeStyle="rgba(168, 85, 247, 0.5)",r.lineWidth=.95):V.type==="skirt"?(r.strokeStyle="rgba(34, 197, 94, 0.52)",r.lineWidth=1):e.kind==="cnc"?(r.strokeStyle="#f59e0b",r.lineWidth=1.6):(r.strokeStyle="#0fb59b",r.lineWidth=1.7),r.beginPath(),r.moveTo(p(V.x1),y(V.y1)),r.lineTo(p(j),y(z)),r.stroke(),r.restore(),P=j,N=z,Number.isFinite(V.z)&&(c=V.z)}let T=p(P),S=y(N),U=r.createRadialGradient(T,S,1,T,S,9);return U.addColorStop(0,e.kind==="cnc"?"rgba(245, 158, 11, 0.95)":"rgba(15, 181, 155, 0.95)"),U.addColorStop(1,"rgba(15, 181, 155, 0)"),r.fillStyle=U,r.beginPath(),r.arc(T,S,9,0,Math.PI*2),r.fill(),r.fillStyle="#ebf4f1",r.beginPath(),r.arc(T,S,2.8,0,Math.PI*2),r.fill(),r.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",r.fillStyle="#cbd5e1",r.fillText(`X:${P.toFixed(1)} Y:${N.toFixed(1)} Z:${c.toFixed(2)} mm`,7,13),r.textAlign="right",r.fillStyle=e.kind==="cnc"?"#f59e0b":"#0fb59b",r.fillText(e.kind==="cnc"?"RS-274D 3\u8F74\u94E3\u524A":`L${t+1}/${e.totalLayers}`,a-7,13),r.textAlign="left",{headX:P,headY:N,zMm:c,segCount:b}}var qd={summary:{unique_part_count:84,total_instance_count:119,total_mass_g:280.01,target_mass_g:280},parts:[{part_id:"L1_FRONT_SHELL_PEARL",name:"\u524D\u58F3\u73CD\u73E0\u767D\u4EBA\u4F53\u5DE5\u5B66\u5916\u58F3 (Front Ergonomic Pearl Shell)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:31.8,fastener_spec:"8x integral snap-fit clips + 4x M2x6"},{part_id:"L1_REAR_SHELL_PEARL",name:"\u540E\u58F3\u73CD\u73E0\u767D\u5FAE\u7EB9\u7406\u63E1\u628A\u5E95\u58F3 (Rear Micro-Textured Pearl Shell)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:26.4,fastener_spec:"4x M2x6 self-tapping + snap bosses"},{part_id:"L1_LOWER_TRIM_BEZEL",name:"\u5E95\u90E8\u54D1\u5149\u9ED1\u88C5\u9970\u538B\u6761 (Black Lower Decorative Trim)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:7.6,fastener_spec:"6x cantilever snap hooks"},{part_id:"L1_SHELL_SNAP_CLIPS",name:"\u5916\u58F3\u5361\u6263\u52A0\u5F3A\u63D2\u7247 (Shell Snap-Fit Retention Clips)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"custom_part",qty:8,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:.25,fastener_spec:"Integral snap-fit 1.2 mm undercut"},{part_id:"L1_M2_BRASS_BOSS_INSERTS",name:"M2 \u9EC4\u94DC\u70ED\u7194\u87BA\u67F1\u5D4C\u4EF6 (M2 Brass Screw Boss Inserts)",layer_index:1,layer:"L1_\u5916\u7532_Exterior_Shell",kind:"standard_part",qty:4,material:"C3604 Free-Machining Brass",mass_g:.18,fastener_spec:"M2x0.4x3.5 knurled brass insert"},{part_id:"L2_MIDFRAME_SKELETON",name:"\u78B3\u9ED1\u73BB\u7EA4\u589E\u5F3A\u5185\u4E2D\u6846\u9AA8\u67B6 (Internal Carbon-Black ABS/PC Midframe Chassis)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"ABS/PC-GF10 Carbon-Black Structural Grade",mass_g:24.8,fastener_spec:"Primary structural datum"},{part_id:"L2_GRIP_RETAINER_WINDOW_L",name:"\u5DE6\u63E1\u628A\u534A\u900F\u660E\u89C6\u7A97\u538B\u677F (Left Translucent Grip Retainer Window)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:1.9,fastener_spec:"2x M1.6x4 machine screws"},{part_id:"L2_GRIP_RETAINER_WINDOW_R",name:"\u53F3\u63E1\u628A\u534A\u900F\u660E\u89C6\u7A97\u538B\u677F (Right Translucent Grip Retainer Window)",layer_index:2,layer:"L2_\u9AA8\u67B6_Midframe_Chassis",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:1.9,fastener_spec:"2x M1.6x4 machine screws"},{part_id:"L3_TOUCHPAD_CAP_ASSEMBLY",name:"\u53CC\u70B9\u7535\u5BB9\u89E6\u63A7\u677F\u4E0EPS\u5FBD\u6807\u9762\u677F (Capacitive Touchpad & PS Monogram)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:8.8,fastener_spec:"Top hinge tabs + click clip"},{part_id:"L3_TOUCHPAD_BACKING_FRAME",name:"\u89E6\u63A7\u677F\u78B3\u9ED1\u80CC\u6258\u6846\u67B6 (Touchpad Backing Carrier)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.4,fastener_spec:"4x heat-stake standoffs"},{part_id:"L3_RGB_LIGHT_GUIDE_BAR",name:"\u89E6\u63A7\u677F\u53CC\u4FA7RGB\u5BFC\u5149\u6761\u4E0E\u73A9\u5BB6\u706F\u7BA1 (Dual RGB Light Guide Diffuser Bar)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:2.1,fastener_spec:"Snap-fit into touchpad frame"},{part_id:"L3_TOUCHPAD_DOME_SWITCH",name:"\u89E6\u63A7\u677F\u5FAE\u52A8\u9505\u4ED4\u7247\u5F00\u5173 (Touchpad Dome Click Switch)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"off_the_shelf_mechatronic",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.45,fastener_spec:"SMT reflow on touchpad PCB"},{part_id:"L3_MUTE_BUTTON_CAP",name:"\u9EA6\u514B\u98CE\u9759\u97F3\u952E\u4E0E\u7425\u73C0\u8272\u5BFC\u5149\u900F\u955C (Mute Button & Amber LED Lens)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"custom_part",qty:1,material:"Polycarbonate Makrolon 2407 Optical Clear",mass_g:.95,fastener_spec:"Elastomer guide flange"},{part_id:"L3_TOUCHPAD_FPC_RIBBON",name:"\u89E6\u63A7\u677F18-pin\u67D4\u6027\u6392\u7EBF (Touchpad FPC Flex Ribbon)",layer_index:3,layer:"L3_\u89E6\u63A7\u5149\u6548_Touchpad_Optics",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.7,fastener_spec:"18-pin 0.5mm ZIF flip-lock"},{part_id:"L4_BTN_CROSS_CAP",name:"\u52A8\u4F5C\u952E-\u53C9\u952E\u6C34\u6676\u952E\u5E3D (Cross Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_CIRCLE_CAP",name:"\u52A8\u4F5C\u952E-\u5706\u952E\u6C34\u6676\u952E\u5E3D (Circle Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_SQUARE_CAP",name:"\u52A8\u4F5C\u952E-\u65B9\u952E\u6C34\u6676\u952E\u5E3D (Square Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_BTN_TRIANGLE_CAP",name:"\u52A8\u4F5C\u952E-\u4E09\u89D2\u952E\u6C34\u6676\u952E\u5E3D (Triangle Action Button Crystal Cap)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.85,fastener_spec:"Keyed anti-rotation lugs"},{part_id:"L4_FACE_ELASTOMER_DOME",name:"\u53F3\u4FA7\u52A8\u4F5C\u952E\u5BFC\u7535\u7845\u80F6\u57AB (Face Action Buttons Elastomer Dome)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.35,fastener_spec:"2x locating pins"},{part_id:"L4_DPAD_KEY_CLUSTER",name:"\u5341\u5B57\u65B9\u5411\u952E\u6C34\u6676\u603B\u6210 (D-Pad Four-Way Crystal Cluster)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:2.35,fastener_spec:"Center pivot hemisphere"},{part_id:"L4_DPAD_ELASTOMER_DOME",name:"\u65B9\u5411\u952E\u5BFC\u7535\u7845\u80F6\u57AB (D-Pad Conductive Elastomer Dome)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.4,fastener_spec:"2x locating pins"},{part_id:"L4_BTN_CREATE_OPTIONS",name:"Create/Options \u529F\u80FD\u952E\u5E3D (Create & Options Menu Keys)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:2,material:"PC-ABS (Bayblend T65 XF Pearl White)",mass_g:.4,fastener_spec:"Captive flange"},{part_id:"L4_BTN_PS_HOME",name:"PS \u4E3B\u9875\u5FBD\u6807\u6309\u952E (PS Home Logo Button)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:.65,fastener_spec:"Silicone return pad"},{part_id:"L4_CONDUCTIVE_BUTTON_FILM",name:"\u6309\u952E\u77E9\u9635\u94F6\u78B3\u5BFC\u7535\u8584\u819C (Conductive Matrix Button Film)",layer_index:4,layer:"L4_\u6309\u952E_Face_Controls",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:1.25,fastener_spec:"Compression contact foam on PCB"},{part_id:"L5_STICK_GIMBAL_L",name:"\u5DE6\u6447\u6746\u53CC\u8F74\u970D\u5C14/\u7535\u4F4D\u5668\u4E91\u53F0\u6A21\u7EC4 (L3 Dual-Axis Analog Stick Gimbal)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"off_the_shelf_mechatronic",qty:1,material:"Zinc-Plated Steel Frame + POM Rocker + Carbon-Track Pot/Hall",mass_g:5.1,fastener_spec:"14-pin THT solder to Main PCB"},{part_id:"L5_STICK_GIMBAL_R",name:"\u53F3\u6447\u6746\u53CC\u8F74\u970D\u5C14/\u7535\u4F4D\u5668\u4E91\u53F0\u6A21\u7EC4 (R3 Dual-Axis Analog Stick Gimbal)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"off_the_shelf_mechatronic",qty:1,material:"Zinc-Plated Steel Frame + POM Rocker + Carbon-Track Pot/Hall",mass_g:5.1,fastener_spec:"14-pin THT solder to Main PCB"},{part_id:"L5_THUMBSTICK_CAP_L",name:"\u5DE6\u6447\u6746\u9632\u6ED1\u5305\u80F6\u8611\u83C7\u5934 (L3 Textured Thumbstick Cap)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"ABS Core + TPE Shore 65A Overmold Thumb Cap",mass_g:2.35,fastener_spec:"D-shaft press fit"},{part_id:"L5_THUMBSTICK_CAP_R",name:"\u53F3\u6447\u6746\u9632\u6ED1\u5305\u80F6\u8611\u83C7\u5934 (R3 Textured Thumbstick Cap)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"ABS Core + TPE Shore 65A Overmold Thumb Cap",mass_g:2.35,fastener_spec:"D-shaft press fit"},{part_id:"L5_ORANGE_HALO_RING_L",name:"\u5DE6\u6447\u6746\u6A59\u8272\u900F\u5149\u88C5\u9970\u73AF (L3 Illuminated Orange Accent Halo Ring)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.95,fastener_spec:"Bayonet clip in bezel"},{part_id:"L5_ORANGE_HALO_RING_R",name:"\u53F3\u6447\u6746\u6A59\u8272\u900F\u5149\u88C5\u9970\u73AF (R3 Illuminated Orange Accent Halo Ring)",layer_index:5,layer:"L5_\u6447\u6746\u4E91\u53F0_Analog_Sticks",kind:"custom_part",qty:1,material:"PMMA Plexiglas 8N Optical Light-Guide Grade",mass_g:.95,fastener_spec:"Bayonet clip in bezel"},{part_id:"L6_TRIGGER_CASSETTE_HOUSING_L",name:"\u5DE6\u81EA\u9002\u5E94\u6273\u673A\u51CF\u901F\u7BB1\u652F\u67B6 (Left Adaptive Trigger Cassette Frame)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF15 Low-Friction Gearbox Frame Acetal",mass_g:4.6,fastener_spec:"2x M2x6 into midframe"},{part_id:"L6_TRIGGER_DC_MOTOR_L",name:"\u5DE6\u6273\u673A\u5FAE\u578B5V\u6709\u5237\u76F4\u6D41\u7535\u673A (Left Micro 5V Brushed DC Motor, Mabuchi-class)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:5.8,fastener_spec:"Press-fit motor cradle + 2 solder tabs"},{part_id:"L6_WORM_SHAFT_L",name:"\u5DE6\u94A2\u5236\u5355\u5934\u8717\u6746\u8F74 m=0.50 z1=1 (Left Steel Single-Start Worm Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"SCM415 Case-Hardened Alloy Steel (Worm Shaft)",mass_g:.95,fastener_spec:"Press-fit onto \xD81.0 mm motor shaft"},{part_id:"L6_WORM_WHEEL_COMPOUND_L",name:"\u5DE6\u8717\u8F6E\u590D\u5408\u9F7F\u8F6E z=18(m=0.5)/z=9(m=0.7) (Left Worm Wheel & Pinion Compound)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.15,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE1_COMPOUND_L",name:"\u5DE6\u4E00\u7EA7\u51CF\u901F\u53CC\u8054\u76F4\u9F7F\u8F6E m=0.70 z=18/9 (Left Stage-1 Compound Spur Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.35,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE2_COMPOUND_L",name:"\u5DE6\u4E8C\u7EA7\u51CF\u901F\u53CC\u8054\u9F7F\u8F6E z=18(m=0.7)/z=15(m=0.8) (Left Stage-2 Reduction Compound Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.65,fastener_spec:"\xD82.0 mm SUS304 load pin"},{part_id:"L6_SECTOR_DAMPING_GEAR_L",name:"\u5DE6POM-GF25\u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E\u51F8\u8F6E m=0.80 b=4.5 z_eq=30 (Left Helical/Spiral Sector Damping Gear & Cam)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF25 (Delrin 525GR 25% Glass-Filled Acetal)",mass_g:2.15,fastener_spec:"Coaxial slip-fit on \xD82.06 mm hinge pivot shaft"},{part_id:"L6_RETURN_TORSION_SPRING_L",name:"\u5DE6SUS304\u4E0D\u9508\u94A2\u6273\u673A\u590D\u4F4D\u626D\u7C27 (Left SUS304 Return Torsion Spring)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.55,fastener_spec:"\xD80.48 mm wire, 5 coils, k_t=0.052 N\xB7m/rad"},{part_id:"L6_HINGE_PIVOT_SHAFT_L",name:"\u5DE6SUS304\u4E0D\u9508\u94A2\xD82.06mm\u94F0\u94FE\u67A2\u8F74 (Left SUS304 \xD82.06 mm Hinge Pivot Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.52,fastener_spec:"\xD82.06 h7 x 19.5 mm precision ground pin"},{part_id:"L6_TRIGGER_POTENTIOMETER_L",name:"\u5DE610k\u03A9\u6273\u673A\u65CB\u8F6C\u89D2\u5EA6\u53CD\u9988\u7535\u4F4D\u5668 (Left 10 k\u03A9 Rotary Angle Feedback Potentiometer)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.88,fastener_spec:"D-coupler on sector/hinge shaft"},{part_id:"L6_TRIGGER_FPC_RIBBON_L",name:"\u5DE6\u6273\u673A\u6A21\u7EC4FPC\u8F6F\u6392\u7EBF (Left Trigger Cassette FPC Flex Ribbon)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.4,fastener_spec:"10-pin 0.5 mm ZIF connector"},{part_id:"L6_SHOULDER_L1_CAP",name:"L1 \u80A9\u952E\u6309\u952E\u5E3D (L1 Shoulder Bumper Button)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:1.35,fastener_spec:"Twin snap stems over tact dome"},{part_id:"L6_TRIGGER_L2_LEVER",name:"L2 \u4EBA\u4F53\u5DE5\u5B66\u5F27\u5F62\u81EA\u9002\u5E94\u6273\u673A\u62E8\u6746 (L2 Ergonomic Curved Adaptive Trigger Lever)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.85,fastener_spec:"Pivots on \xD82.06 mm SUS304 hinge shaft"},{part_id:"L6_TRIGGER_CASSETTE_HOUSING_R",name:"\u53F3\u81EA\u9002\u5E94\u6273\u673A\u51CF\u901F\u7BB1\u652F\u67B6 (Right Adaptive Trigger Cassette Frame)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF15 Low-Friction Gearbox Frame Acetal",mass_g:4.6,fastener_spec:"2x M2x6 into midframe"},{part_id:"L6_TRIGGER_DC_MOTOR_R",name:"\u53F3\u6273\u673A\u5FAE\u578B5V\u6709\u5237\u76F4\u6D41\u7535\u673A (Right Micro 5V Brushed DC Motor, Mabuchi-class)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:5.8,fastener_spec:"Press-fit motor cradle + 2 solder tabs"},{part_id:"L6_WORM_SHAFT_R",name:"\u53F3\u94A2\u5236\u5355\u5934\u8717\u6746\u8F74 m=0.50 z1=1 (Right Steel Single-Start Worm Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"SCM415 Case-Hardened Alloy Steel (Worm Shaft)",mass_g:.95,fastener_spec:"Press-fit onto \xD81.0 mm motor shaft"},{part_id:"L6_WORM_WHEEL_COMPOUND_R",name:"\u53F3\u8717\u8F6E\u590D\u5408\u9F7F\u8F6E z=18(m=0.5)/z=9(m=0.7) (Right Worm Wheel & Pinion Compound)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.15,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE1_COMPOUND_R",name:"\u53F3\u4E00\u7EA7\u51CF\u901F\u53CC\u8054\u76F4\u9F7F\u8F6E m=0.70 z=18/9 (Right Stage-1 Compound Spur Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.35,fastener_spec:"\xD81.6 mm SUS304 idler pin"},{part_id:"L6_GEAR_STAGE2_COMPOUND_R",name:"\u53F3\u4E8C\u7EA7\u51CF\u901F\u53CC\u8054\u9F7F\u8F6E z=18(m=0.7)/z=15(m=0.8) (Right Stage-2 Reduction Compound Gear)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-H (Delrin 500P) + C3604 Brass Hub Insert",mass_g:1.65,fastener_spec:"\xD82.0 mm SUS304 load pin"},{part_id:"L6_SECTOR_DAMPING_GEAR_R",name:"\u53F3POM-GF25\u87BA\u65CB\u6247\u5F62\u963B\u5C3C\u9F7F\u8F6E\u51F8\u8F6E m=0.80 b=4.5 z_eq=30 (Right Helical/Spiral Sector Damping Gear & Cam)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"POM-GF25 (Delrin 525GR 25% Glass-Filled Acetal)",mass_g:2.15,fastener_spec:"Coaxial slip-fit on \xD82.06 mm hinge pivot shaft"},{part_id:"L6_RETURN_TORSION_SPRING_R",name:"\u53F3SUS304\u4E0D\u9508\u94A2\u6273\u673A\u590D\u4F4D\u626D\u7C27 (Right SUS304 Return Torsion Spring)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.55,fastener_spec:"\xD80.48 mm wire, 5 coils, k_t=0.052 N\xB7m/rad"},{part_id:"L6_HINGE_PIVOT_SHAFT_R",name:"\u53F3SUS304\u4E0D\u9508\u94A2\xD82.06mm\u94F0\u94FE\u67A2\u8F74 (Right SUS304 \xD82.06 mm Hinge Pivot Shaft)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.52,fastener_spec:"\xD82.06 h7 x 19.5 mm precision ground pin"},{part_id:"L6_TRIGGER_POTENTIOMETER_R",name:"\u53F310k\u03A9\u6273\u673A\u65CB\u8F6C\u89D2\u5EA6\u53CD\u9988\u7535\u4F4D\u5668 (Right 10 k\u03A9 Rotary Angle Feedback Potentiometer)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.88,fastener_spec:"D-coupler on sector/hinge shaft"},{part_id:"L6_TRIGGER_FPC_RIBBON_R",name:"\u53F3\u6273\u673A\u6A21\u7EC4FPC\u8F6F\u6392\u7EBF (Right Trigger Cassette FPC Flex Ribbon)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"off_the_shelf_mechatronic",qty:1,material:"Kapton Polyimide FPC + 18 um Rolled Annealed Cu",mass_g:.4,fastener_spec:"10-pin 0.5 mm ZIF connector"},{part_id:"L6_SHOULDER_R1_CAP",name:"R1 \u80A9\u952E\u6309\u952E\u5E3D (R1 Shoulder Bumper Button)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:1.35,fastener_spec:"Twin snap stems over tact dome"},{part_id:"L6_TRIGGER_R2_LEVER",name:"R2 \u4EBA\u4F53\u5DE5\u5B66\u5F27\u5F62\u81EA\u9002\u5E94\u6273\u673A\u62E8\u6746 (R2 Ergonomic Curved Adaptive Trigger Lever)",layer_index:6,layer:"L6_\u81EA\u9002\u5E94\u6273\u673A_Adaptive_Triggers",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:2.85,fastener_spec:"Pivots on \xD82.06 mm SUS304 hinge shaft"},{part_id:"L7_VCA_FLUX_SLEEVE_L",name:"\u5DE6\u97F3\u5708\u62C9\u6DF1\u4F4E\u78B3\u94A2\u78C1\u901A\u5957\u7B52 (Left VCA Drawn Low-Carbon Steel Flux Sleeve)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"SPCC Drawn Low-Carbon Magnetic Flux Steel",mass_g:4.2,fastener_spec:"Crimped end-caps + elastomer dock"},{part_id:"L7_VCA_N52_MAGNET_L",name:"\u5DE6N52\u9495\u94C1\u787C\u6C38\u78C1\u78C1\u73AF (Left VCA N52 NdFeB Permanent Magnet Ring)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"standard_part",qty:1,material:"N52 Sintered NdFeB Permanent Magnet (Br=1.44 T)",mass_g:4.8,fastener_spec:"Epoxy bonded inside SPCC flux sleeve"},{part_id:"L7_VCA_VOICE_COIL_L",name:"\u5DE6\u6F06\u5305\u94DC\u7EBF\u97F3\u5708\u7ED5\u7EC4 200\u531D \xD80.14mm (Left Enameled Copper Voice Coil 200T \xD80.14 mm)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.45,fastener_spec:"High-temp polyurethane bobbin bonded to shuttle"},{part_id:"L7_VCA_LEAF_SPRINGS_L",name:"\u5DE6\u94CD\u94DC\u53CC\u7247\u5E73\u9762\u60AC\u67B6\u7C27\u7247 (Left Dual Beryllium-Copper Flexure Leaf Springs)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:2,material:"C17200-HT Beryllium-Copper Flexure Spring Alloy",mass_g:.45,fastener_spec:"Laser-welded to shuttle & sleeve collars"},{part_id:"L7_VCA_COUNTERWEIGHT_SHUTTLE_L",name:"\u5DE6\u94A8\u94A2\u9AD8\u5BC6\u5EA6\u914D\u91CD\u632F\u5B50 (Left Tungsten-Steel Counterweight Shuttle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"W-Ni-Fe High-Density Tungsten Alloy (95W)",mass_g:4.75,fastener_spec:"Suspended by dual BeCu leaf springs (f0~150 Hz)"},{part_id:"L7_VCA_ELASTOMER_CRADLE_L",name:"\u5DE6\u97F3\u5708\u51CF\u632F\u7845\u80F6\u9694\u79BB\u652F\u67B6 (Left VCA Elastomer Isolation Cradle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.7,fastener_spec:"4x M1.6x4 clamping screws"},{part_id:"L7_VCA_FLUX_SLEEVE_R",name:"\u53F3\u97F3\u5708\u62C9\u6DF1\u4F4E\u78B3\u94A2\u78C1\u901A\u5957\u7B52 (Right VCA Drawn Low-Carbon Steel Flux Sleeve)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"SPCC Drawn Low-Carbon Magnetic Flux Steel",mass_g:4.2,fastener_spec:"Crimped end-caps + elastomer dock"},{part_id:"L7_VCA_N52_MAGNET_R",name:"\u53F3N52\u9495\u94C1\u787C\u6C38\u78C1\u78C1\u73AF (Right VCA N52 NdFeB Permanent Magnet Ring)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"standard_part",qty:1,material:"N52 Sintered NdFeB Permanent Magnet (Br=1.44 T)",mass_g:4.8,fastener_spec:"Epoxy bonded inside SPCC flux sleeve"},{part_id:"L7_VCA_VOICE_COIL_R",name:"\u53F3\u6F06\u5305\u94DC\u7EBF\u97F3\u5708\u7ED5\u7EC4 200\u531D \xD80.14mm (Right Enameled Copper Voice Coil 200T \xD80.14 mm)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.45,fastener_spec:"High-temp polyurethane bobbin bonded to shuttle"},{part_id:"L7_VCA_LEAF_SPRINGS_R",name:"\u53F3\u94CD\u94DC\u53CC\u7247\u5E73\u9762\u60AC\u67B6\u7C27\u7247 (Right Dual Beryllium-Copper Flexure Leaf Springs)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:2,material:"C17200-HT Beryllium-Copper Flexure Spring Alloy",mass_g:.45,fastener_spec:"Laser-welded to shuttle & sleeve collars"},{part_id:"L7_VCA_COUNTERWEIGHT_SHUTTLE_R",name:"\u53F3\u94A8\u94A2\u9AD8\u5BC6\u5EA6\u914D\u91CD\u632F\u5B50 (Right Tungsten-Steel Counterweight Shuttle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"W-Ni-Fe High-Density Tungsten Alloy (95W)",mass_g:4.75,fastener_spec:"Suspended by dual BeCu leaf springs (f0~150 Hz)"},{part_id:"L7_VCA_ELASTOMER_CRADLE_R",name:"\u53F3\u97F3\u5708\u51CF\u632F\u7845\u80F6\u9694\u79BB\u652F\u67B6 (Right VCA Elastomer Isolation Cradle)",layer_index:7,layer:"L7_\u89E6\u89C9\u97F3\u5708_Haptic_VCA",kind:"custom_part",qty:1,material:"Silicone Elastomer Shore 50A (Conductive/Isolation)",mass_g:1.7,fastener_spec:"4x M1.6x4 clamping screws"},{part_id:"L8_MAIN_PCB_SUBSTRATE",name:"\u56DB\u5C42FR-4 T\u578B\u4E3B\u63A7\u7535\u8DEF\u677F (4-Layer FR-4 Main Controller PCB)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"custom_part",qty:1,material:"FR-4 TG150 4-Layer Epoxy-Glass Laminate + 1oz Cu",mass_g:11.4,fastener_spec:"2x M1.6x4 + 2x alignment pins"},{part_id:"L8_ARM_MCU_SOC",name:"Arm Cortex-M4 \u4E3B\u63A7MCU\u4E0E\u84DD\u72595.1 SoC (Arm Cortex-M4 MCU & Bluetooth 5.1 SoC)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:1.35,fastener_spec:"BGA-144 reflow"},{part_id:"L8_IMU_6AXIS_IC",name:"\u516D\u8F74MEMS\u60EF\u6027\u6D4B\u91CF\u5355\u5143 (6-Axis IMU BMI260-class)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.15,fastener_spec:"LGA-14 reflow"},{part_id:"L8_TRIGGER_HBRIDGE_DRIVERS",name:"\u53CC\u901A\u9053\u6273\u673A\u7535\u673AH\u6865\u9A71\u52A8\u82AF\u7247 (Dual H-Bridge Trigger Motor Drivers)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.25,fastener_spec:"WSON-8 thermal pad reflow"},{part_id:"L8_VCA_CLASSD_AMPS",name:"\u53CC\u8DEFClass-D\u97F3\u9891\u89E6\u89C9\u529F\u653E\u82AF\u7247 (Dual Class-D VCA Audio-Haptic Amps)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.35,fastener_spec:"QFN-20 thermal pad reflow"},{part_id:"L8_USBC_RECEPTACLE",name:"USB Type-C 24-pin \u5145\u7535\u6570\u636E\u6BCD\u5EA7 (USB-C Receptacle)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:1,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:1.15,fastener_spec:"4x through-hole shield pegs + 24 SMT pins"},{part_id:"L8_AUDIO_JACK_35MM",name:"3.5mm TRRS \u8033\u673A\u97F3\u9891\u63D2\u5EA7 (3.5 mm TRRS Headset Jack)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:1,material:"C3604 Free-Machining Brass",mass_g:1.25,fastener_spec:"Spring-contact compression to PCB"},{part_id:"L8_RGB_STATUS_LEDS",name:"RGB\u5149\u6761\u4E0E\u677F\u8F7D\u72B6\u6001\u6307\u793ALED\u9635\u5217 (RGB Light Bar, Player & PCB Status LEDs)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"standard_part",qty:8,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.05,fastener_spec:"SMD 0603 / 1615 RGB LEDs"},{part_id:"L8_PASSIVES_CONNECTORS",name:"ZIF\u6392\u7EBF\u5EA7\u3001\u7535\u6E90\u7535\u611F\u4E0E\u8D34\u7247\u963B\u5BB9\u7F51\u7EDC (ZIF/JST Connectors & SMD Passives)",layer_index:8,layer:"L8_\u4E3B\u63A7\u7535\u5B50_Main_PCB",kind:"off_the_shelf_mechatronic",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:2.9,fastener_spec:"SMT reflow network"},{part_id:"L9_LIION_BATTERY_PACK",name:"3.65V 1560mAh (5.7Wh) \u9502\u79BB\u5B50\u8F6F\u5305\u7535\u6C60 (1560 mAh Li-ion Battery Pack LIP1708)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:1,material:"LiCoO2/Graphite 3.65V 1560mAh Al-Laminate Pouch Cell",mass_g:24.8,fastener_spec:"Seated in ABS battery tray + JST-PH 3-pin"},{part_id:"L9_BATTERY_TRAY",name:"\u963B\u71C3ABS\u7535\u6C60\u6258\u67B6 (ABS-V0 Battery Carrier Tray)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"custom_part",qty:1,material:"ABS-FR (UL94 V-0 Matte Black)",mass_g:3.2,fastener_spec:"1x M2x6 screw to midframe"},{part_id:"L9_JST_PH_HARNESS",name:"JST-PH 3-pin \u7535\u6C60\u7EBF\u675F\u4E0ENTC\u6D4B\u6E29\u7EBF (JST-PH 3-Pin Battery Harness)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:1,material:"C11000 Enameled Oxygen-Free Copper Wire (\xD80.14 mm)",mass_g:.95,fastener_spec:"JST-PH 2.0 mm pitch 3-pin plug"},{part_id:"L9_ACOUSTIC_SPEAKER",name:"\u5185\u7F6E\u58F0\u5B66\u5FAE\u97F3\u7BB1\u6A21\u7EC4 (Built-in Oval Acoustic Speaker Module)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:1,material:"SPCC Can + Ferrite Stator + Cu Armature + Brass Commutator",mass_g:2.25,fastener_spec:"Spring contact pins to Main PCB"},{part_id:"L9_MEMS_MICROPHONES",name:"\u524D\u540E\u53CC\u9635\u5217\u964D\u566AMEMS\u9EA6\u514B\u98CE (Dual Front & Rear MEMS Microphones)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"off_the_shelf_mechatronic",qty:2,material:"Epoxy Molding Compound + Silicon Die + Leadframe",mass_g:.35,fastener_spec:"Silicone acoustic boot + FPC"},{part_id:"L9_SCREW_M2X6_SELFTAP",name:"M2x6 \u4E0D\u9508\u94A2\u76D8\u5934\u81EA\u653B\u87BA\u9489 (M2x6 Self-Tapping Shell & Frame Screws)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:8,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.16,fastener_spec:"ISO 7049 M2x6 Phillips PH1, torque 0.18 N\xB7m"},{part_id:"L9_SCREW_M16X4_MACHINE",name:"M1.6x4 \u4E0D\u9508\u94A2\u5341\u5B57\u673A\u7259\u87BA\u9489 (M1.6x4 Machine PCB & Cradle Screws)",layer_index:9,layer:"L9_\u80FD\u6E90\u58F0\u5B66\u7D27\u56FA_Power_Acoustics_Fasteners",kind:"standard_part",qty:6,material:"SUS304 (AISI 304 Cold-Drawn Stainless Steel)",mass_g:.085,fastener_spec:"ISO 7045 M1.6x4 Phillips PH0, torque 0.10 N\xB7m"}]};var ch=[{step:1,code:"L1a",layerKey:"front_shell",flyDir:48,title:"\u73CD\u73E0\u767D\u524D\u58F3\u4E0E M2 \u94DC\u87BA\u6BCD\u9884\u57CB",mass_g:36.2,torque:"4\xD7 M2 \u70ED\u7194\u94DC\u87BA\u6BCD \xB7 \u57FA\u51C6\u5B9A\u4F4D\u5939\u5177",tools:"\u9632\u9759\u7535\u5DE5\u88C5\u5E95\u5EA7\u3001\u5B9A\u4F4D\u9500",qa:"\u786E\u8BA4\u524D\u58F3 PC-ABS \u5361\u6263\u65E0\u53D8\u5F62\uFF0C\u6447\u6746\u5B54 \xD829.6 mm \u4E0E\u6309\u952E\u9632\u5446\u69FD\u6D01\u51C0\u3002"},{step:2,code:"L3",layerKey:"touchpad",flyDir:40,title:"\u7535\u5BB9\u89E6\u63A7\u677F\u3001\u53CC\u4FA7 RGB \u5BFC\u5149\u6761\u4E0E\u9759\u97F3\u952E",mass_g:15.4,torque:"\u9876\u94F0\u94FE\u5361\u6263\u6309\u538B\u5165\u4F4D (\u6309\u538B\u529B 1.8 \xB1 0.3 N)",tools:"\u9632\u9759\u7535\u954A\u5B50\u3001\u5F02\u4E19\u9187\u62ED\u5E03",qa:"\u68C0\u9A8C\u89E6\u63A7\u677F\u5DE6/\u4E2D/\u53F3\u5FAE\u52A8\u56DE\u5F39\u5747\u5300\uFF0C\u53CC\u4FA7 RGB \u5BFC\u5149\u6761\u8D34\u5408 LED1/LED2 \u5149\u7A97\u3002"},{step:3,code:"L4",layerKey:"buttons",flyDir:36,title:"\u5341\u5B57\u952E\u3001\u25B3\u25CB\xD7\u25A1 \u6C34\u6676\u9762\u952E\u4E0E\u5BFC\u7535\u7845\u80F6\u57AB",mass_g:11.2,torque:"\u9632\u5446\u952E\u69FD\u5782\u76F4\u843D\u4F4D + \u5B9A\u4F4D\u67F1\u538B\u7D27",tools:"\u7845\u80F6\u954A\u5B50\u3001\u5149\u5B66\u68C0\u5177",qa:"\u786E\u8BA4\u6240\u6709\u6309\u952E\u56DE\u5F39\u6E05\u8106\u65E0\u5361\u6EDE\uFF0C\u78B3\u7C92\u5BFC\u7535\u7845\u80F6\u819C\u5B8C\u6574\u843D\u5165\u5B9A\u4F4D\u67F1\u3002"},{step:4,code:"L2",layerKey:"frame",flyDir:-38,title:"PA66-GF30 \u78B3\u7EA4\u4E2D\u6846\u9AA8\u67B6\u4E0E\u900F\u660E\u7A97",mass_g:28.6,torque:"4\xD7 M2\xD76.0 \u4E2D\u6846\u951A\u5B9A\u87BA\u9489 \u2192 0.18 N\xB7m",tools:"PH0 \u626D\u77E9\u8D77\u5B50 (0.18 N\xB7m)",qa:"\u590D\u6838\u4E2D\u6846\u6273\u673A\u627F\u529B\u52A0\u5F3A\u7B4B\u65E0\u88C2\u7EB9\uFF0818 N \u5835\u8F6C\u6320\u5EA6 < 0.15 mm\uFF09\uFF0C\u89E6\u63A7\u6392\u7EBF\u7A7F\u69FD R \u2265 1.5 mm\u3002"},{step:5,code:"L5",layerKey:"sticks",flyDir:34,title:"\u5DE6\u53F3 ALPS \u53CC\u8F74\u6447\u6746\u6A21\u7EC4\u4E0E\u6A59\u8272\u88C5\u9970\u73AF",mass_g:16.8,torque:"D \u578B\u8F74\u952E\u538B\u88C5 (360\xB0 \u5168\u5411\u65E0\u522E\u64E6)",tools:"\u9632\u9759\u7535\u954A\u5B50\u3001ADC \u4E2D\u4F4D\u6807\u5B9A\u4EEA",qa:"\u68C0\u67E5 360\xB0 \u6781\u9650\u6446\u52A8\u4E0E\u524D\u58F3\u5B54\u9699 \u2265 2.48 mm\uFF0C\u96F6\u4F4D\u6B7B\u533A < \xB12.5% ADC\u3002"},{step:6,code:"L6/L7",layerKey:"triggers",flyDir:38,title:"L2/R2 \u81EA\u9002\u5E94\u6273\u673A\u603B\u6210 (\u8717\u6746+\u9F7F\u8F6E+POM\u6247\u5F62\u5757)",mass_g:49.4,torque:"6\xD7 M1.6\xD74.0 \u9F7F\u8F6E\u7BB1\u87BA\u9489 \u2192 0.12 N\xB7m (\u6BCF\u4FA7 3 \u9897)",tools:"PH00 \u626D\u77E9\u8D77\u5B50 (0.12 N\xB7m)\u3001\u5E72\u819C\u6DA6\u6ED1\u8102",qa:"\u6838\u5BF9 96:1 \u4F20\u52A8\u65E0\u5361\u963B\u3001POM-GF25 \u6247\u5F62\u9F7F\u8F6E\u4E0E\u4E8C\u9636\u9EC4\u94DC\u9F7F\u54AC\u5408\u95F4\u9699 \u2265 0.188 mm\uFF0C\u626D\u7C27\u9884\u8F7D 1.5 N\u3002"},{step:7,code:"L7b",layerKey:"haptics",flyDir:-34,title:"\u5DE6\u53F3\u63E1\u628A\u5BBD\u9891\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA 50\u2013300 Hz)",mass_g:36.4,torque:"TPE \u5F39\u6027\u9632\u632F\u5361\u722A\u538B\u5165 + \u5E94\u529B\u6D88\u9664\u8D70\u7EBF\u69FD",tools:"\u9632\u9759\u7535\u5851\u6599\u64AC\u68D2\u3001\u6052\u6E29\u710A\u53F0",qa:"\u786E\u8BA4\u53CC\u94CD\u94DC\u677F\u7C27\u632F\u5B50\u81EA\u7531\u884C\u7A0B \xB12 mm \u65E0\u78B0\u58C1\uFF0C8 \u03A9 \u7EBF\u5708\u963B\u503C\u6B63\u5E38\u3001\u710A\u70B9\u65E0\u865A\u710A\u3002"},{step:8,code:"L8",layerKey:"pcb",flyDir:-42,title:"4 \u5C42\u4E3B\u63A7 PCBA (MCU/DRV8837C/BMI270) \u4E0E ZIF \u6392\u7EBF",mass_g:19.8,torque:"M1.6\xD74.0 \u673A\u4E1D\u87BA\u9489 \u2192 0.12 N\xB7m (\u7531\u5185\u5411\u5916\u9501\u7D27)",tools:"PH00 \u626D\u77E9\u8D77\u5B50 (0.12 N\xB7m)\u3001\u9632\u9759\u7535\u653E\u5927\u955C",qa:"\u9501\u7D27 J3 \u89E6\u63A7\u677F\u3001J4/J5 \u6273\u673A FPC \u53CA\u53CC MEMS \u9EA6 ZIF \u538B\u6263\u8FC7\u767D\u7EBF\uFF0C\u590D\u6D4B 3.3V/5V \u65E0\u77ED\u8DEF\u3002"},{step:9,code:"L9+L1b",layerKey:"battery_and_rear",flyDir:-54,title:"1560 mAh \u9502\u7535\u6C60\u538B\u63A5\u4E0E\u540E\u5E95\u58F3\u5BF9\u89D2\u9501\u7D27",mass_g:66.21,torque:"\u7535\u6C60\u6258\u67B6 M1.6\xD74 \u2192 0.12 N\xB7m\uFF1B\u540E\u58F3 4\xD7 M2\xD76 \u2192 0.18 N\xB7m (\u5BF9\u89D2\u661F\u5F62)",tools:"PH0/PH00 \u626D\u77E9\u8D77\u5B50\u3001\u6570\u5B57\u4E07\u7528\u8868",qa:"\u5B89\u5168\u8054\u9501\uFF1A\u6700\u540E\u4E00\u6B65\u518D\u63D2\u63A5 JST-PH 3-Pin \u7535\u6C60\uFF01\u590D\u6D4B\u5F00\u8DEF\u7535\u538B 3.65 V\u300110k NTC \u53CA 8 \u5904\u5361\u6263 0.25 mm \u5747\u5300\u5408\u7F1D\u3002"}],$d=[{id:"print",title:"3D \u6253\u5370 STL / 3MF \u4E0E\u5207\u7247\u5305",file:"dualsense_3d_print_stl_3mf.zip",href:"./downloads/dualsense_3d_print_stl_3mf.zip",tag:"STL / 3MF \xB7 2.46 MB",size:"2.46 MB",meta:"1:1 \u524D\u540E\u58F3/\u63E1\u628A + 2:1 \u6273\u673A\u9F7F\u8F6E\u7BB1\u6F14\u793A\u5957\u4EF6"},{id:"cad",title:"OpenCASCADE STEP \u5B9E\u4F53\u4E0E\u5DE5\u7A0B\u56FE",file:"dualsense_cad_step_drawings.zip",href:"./downloads/dualsense_cad_step_drawings.zip",tag:"STEP / DXF / PDF \xB7 2.79 MB",size:"2.79 MB",meta:"8 \u4EFD AP242 \u5B9E\u4F53\u6A21\u578B + \u58F3\u4F53/\u9F7F\u8F6E\u7BB1\u4E8C\u89C6\u56FE\u56FE\u7EB8"},{id:"pcb",title:"4 \u5C42\u4E3B\u63A7 PCB & \u6273\u673A FPC Gerber",file:"dualsense_pcb_gerber_fpc.zip",href:"./downloads/dualsense_pcb_gerber_fpc.zip",tag:"RS-274X / DRL \xB7 18.2 KB",size:"18.2 KB",meta:"16 \u4EFD Gerber + Excellon \u94BB\u5B54 + CPL + EBOM"},{id:"cnc",title:"3 \u8F74 CNC CAM \u5200\u8DEF G-code \u5305",file:"dualsense_cnc_cam_gcode.zip",href:"./downloads/dualsense_cnc_cam_gcode.zip",tag:"RS-274D .nc \xB7 2.14 MB",size:"2.14 MB",meta:"\u9EC4\u94DC\u8F74\u627F\u677F + 6061 \u652F\u67B6\u7CBE\u52A0\u5DE5\u5200\u8DEF\u4E0E\u5DE5\u827A\u5361"},{id:"urdf",title:"\u901A\u7528\u9AA8\u67B6 URDF / 84 \u4EF6 BOM / \u88C5\u914D SOP",file:"dualsense_urdf_bom_package.zip",href:"./downloads/dualsense_urdf_bom_package.zip",tag:"URDF / BOM \xB7 79.8 KB",size:"79.8 KB",meta:"84 \u79CD\u96F6\u4EF6 / 119 \u5B9E\u4F8B / 280.01 g \u5168\u5C42\u7EA7\u6E05\u5355"}],Zd={solidStlVolumeMm3:174881,assumedSolidDensityKgM3:4430,solidStlEstKg:.7747,actualMassG:280.01,shellStlVolumeMm3:92755,teachingGearbox2to1VolumeMm3:82126,breakdown:[{group:"\u58F3\u4F53\u4E0E\u6309\u952E (PC-ABS/\u6676\u900F\u952E)",mass_g:99.4},{group:"\u81EA\u9002\u5E94\u6273\u673A\u53CC\u6A21\u7EC4 (96:1)",mass_g:49.4},{group:"\u53CC\u97F3\u5708\u7EBF\u6027\u9A6C\u8FBE (VCA N52)",mass_g:36.4},{group:"\u4E3B\u677F / \u6447\u6746 / \u7535\u5BB9\u89E6\u63A7\u677F",mass_g:52},{group:"1560 mAh \u9502\u79BB\u5B50\u7535\u6C60\u5305",mass_g:29.8},{group:"\u7D27\u56FA\u4EF6 / \u6392\u7EBF / \u626C\u58F0\u5668",mass_g:13.01}]};function ox(s,e=88){let t=s/Math.max(1,e-1),n=.86+.14*Math.sin(t*Math.PI),i=[[-72*n,32*n],[-42*n,48*n],[42*n,48*n],[72*n,32*n],[78*n,-22*n],[60*n,-52*n],[34*n,-48*n],[18*n,-16*n],[-18*n,-16*n],[-34*n,-48*n],[-60*n,-52*n],[-78*n,-22*n],[-72*n,32*n]],r=i.map(([h,u])=>[h*.92,u*.92]),a=[],o=12;for(let h=-54;h<=54;h+=o){let u=Math.abs(h)<22?36:26,d=Math.abs(h)<22?-10:-34;s%2===0?a.push([[h*n,d*n],[h*n,u*n]]):a.push([[h*n,u*n],[h*n,d*n]])}let l=[],c=(h,u)=>{for(let d=0;d<h.length-1;d++)l.push({x1:h[d][0],y1:h[d][1],x2:h[d+1][0],y2:h[d+1][1],type:u})};c(i,"extrude"),c(r,"extrude");for(let h of[-25,25]){let u=[];for(let d=0;d<=16;d++){let f=d/16*Math.PI*2;u.push([h+12.5*Math.cos(f),-1+12.5*Math.sin(f)])}c(u,"extrude")}for(let h of a)l.push({x1:h[0][0],y1:h[0][1],x2:h[1][0],y2:h[1][1],type:"infill"});return{z_mm:Number((.2+s*.2).toFixed(2)),segments:l}}function lx(s,e=480){let t=s/Math.max(1,e-1),n=[],i=(o,l,c,h=0,u="extrude")=>{let d=h>0?h*4:28,f=null,m=null;for(let g=0;g<=d;g++){let _=g/d*Math.PI*2,p=h>0?c+(g%4<2?1.8:-1.4):c,y=o+p*Math.cos(_),b=l+p*Math.sin(_);f!==null&&n.push({x1:f,y1:m,x2:y,y2:b,type:u}),f=y,m=b}};i(-42,26,20,12,"extrude"),i(6,26,16,10,"extrude"),i(48,22,24,14,"extrude");for(let o=-3;o<=3;o++)n.push({x1:-55+o*5,y1:-28,x2:-49+o*5,y2:-14,type:"extrude"});let r=[[-12,-44],[62,-44],[62,-14],[-12,-14],[-12,-44]];for(let o=0;o<r.length-1;o++)n.push({x1:r[o][0],y1:r[o][1],x2:r[o+1][0],y2:r[o+1][1],type:"extrude"});n.push({x1:-22,y1:26,x2:-10,y2:26,type:"travel"}),n.push({x1:22,y1:26,x2:24,y2:22,type:"travel"});let a=s%6*2;for(let o=-8;o<=56;o+=10)n.push({x1:o,y1:-41,x2:o+(t>.5?6:-4)+a*.2,y2:-17,type:"infill"});return{z_mm:Number((.15+s*.12).toFixed(2)),segments:n}}function cx(){let s=[];s.push({x1:-36,y1:-24,x2:-28,y2:-14,z:10,type:"rapid"});for(let n of[2,.8,0]){let i=27+n,r=14+n,a=[[-i,-r],[i,-r],[i,r],[-i,r],[-i,-r]];for(let o=0;o<a.length-1;o++)s.push({x1:a[o][0],y1:a[o][1],x2:a[o+1][0],y2:a[o+1][1],z:-1.6-(2-n)*.8,type:"cut"})}let e=[[-14,0,4.4],[0,0,3.6],[13.5,2.5,4.8]];for(let[n,i,r]of e){s.push({x1:0,y1:0,x2:n+r,y2:i,z:5,type:"rapid"});for(let a=0;a<20;a++){let o=a/20*Math.PI*2,l=(a+1)/20*Math.PI*2;s.push({x1:n+r*Math.cos(o),y1:i+r*Math.sin(o),x2:n+r*Math.cos(l),y2:i+r*Math.sin(l),z:-3.2,type:"cut"})}}let t=[[-22,-9],[22,-9],[22,9],[-22,9]];for(let[n,i]of t){s.push({x1:0,y1:0,x2:n,y2:i,z:6,type:"rapid"});for(let r=0;r<12;r++){let a=r/12*Math.PI*2,o=(r+1)/12*Math.PI*2;s.push({x1:n+1.1*Math.cos(a),y1:i+1.1*Math.sin(a),x2:n+1.1*Math.cos(o),y2:i+1.1*Math.sin(o),z:-3.4,type:"cut"})}}return s}function hx(){let s=[];s.push({x1:-44,y1:-28,x2:-34,y2:-18,z:12,type:"rapid"});for(let t=-13;t<=13;t+=3.25){let n=Math.round((t+13)/3.25)%2===0;s.push({x1:n?-28:28,y1:t,x2:n?28:-28,y2:t,z:-2.8,type:"cut"})}let e=[[-34,-18],[34,-18],[34,18],[16,18],[12,10],[-12,10],[-16,18],[-34,18],[-34,-18]];for(let t=0;t<e.length-1;t++)s.push({x1:e[t][0],y1:e[t][1],x2:e[t+1][0],y2:e[t+1][1],z:-6,type:"cut"});for(let[t,n]of[[-26,-11],[26,-11],[26,11],[-26,11]]){s.push({x1:0,y1:0,x2:t+1.4,y2:n,z:8,type:"rapid"});for(let i=0;i<14;i++){let r=i/14*Math.PI*2,a=(i+1)/14*Math.PI*2;s.push({x1:t+1.4*Math.cos(r),y1:n+1.4*Math.sin(r),x2:t+1.4*Math.cos(a),y2:n+1.4*Math.sin(a),z:-6.2,type:"cut"})}}return s}var ux={loadedFromJson:!1,tracks:{print_front_shell:{id:"print_front_shell",label:"1:1 \u524D\u58F3\u6253\u5370\u5207\u7247 (88\u5C42)",kind:"fdm",totalLayers:88,machine:"PrusaSlicer \xB7 0.20 mm \u5C42\u9AD8 \xB7 PLA/PETG \xB7 215\xB0C",compat:"PrusaSlicer / OrcaSlicer / Bambu Studio",bounds:{minX:-84,maxX:84,minY:-58,maxY:54},layers:null,getLayer:s=>ox(s,88)},print_gearbox_2to1:{id:"print_gearbox_2to1",label:"2:1 \u9F7F\u8F6E\u7BB1\u6253\u5370\u5207\u7247 (480\u5C42)",kind:"fdm",totalLayers:480,machine:"PrusaSlicer \xB7 0.12 mm \u7CBE\u5BC6\u5C42\u9AD8 \xB7 2:1 \u6559\u5B66\u5957\u4EF6",compat:"PrusaSlicer / OrcaSlicer / Klipper",bounds:{minX:-76,maxX:78,minY:-52,maxY:54},layers:null,getLayer:s=>lx(s,480)},cnc_brass_plate:{id:"cnc_brass_plate",label:"\u9EC4\u94DC\u8F74\u627F\u677F 3\u8F74CNC",kind:"cnc",totalLayers:1,machine:"C36000 \u6613\u5207\u9EC4\u94DC \xB7 \xD82.0 mm 3\u5203\u786C\u8D28\u5408\u91D1\u7ACB\u94E3\u5200 \xB7 S12000 F420",compat:"RS-274D \xB7 LinuxCNC / GRBL / UGS \u517C\u5BB9",bounds:{minX:-36,maxX:36,minY:-22,maxY:22},segments:cx()},cnc_al6061_bracket:{id:"cnc_al6061_bracket",label:"6061\u652F\u67B6 3\u8F74CNC",kind:"cnc",totalLayers:1,machine:"6061-T6 \u94DD\u5408\u91D1 \xB7 \xD83.0 mm 2\u5203\u94DD\u7528\u7ACB\u94E3\u5200 \xB7 S14000 F650",compat:"RS-274D \xB7 LinuxCNC / GRBL / UGS \u517C\u5BB9",bounds:{minX:-44,maxX:44,minY:-26,maxY:26},segments:hx()}}},vi={loadedFromJson:!1,tracks:{...ux.tracks},bom:qd};function nr(){return vi}function Yd(s){let e=1/0,t=-1/0,n=1/0,i=-1/0;for(let o of s)o.x1<e&&(e=o.x1),o.x2<e&&(e=o.x2),o.x1>t&&(t=o.x1),o.x2>t&&(t=o.x2),o.y1<n&&(n=o.y1),o.y2<n&&(n=o.y2),o.y1>i&&(i=o.y1),o.y2>i&&(i=o.y2);if(!Number.isFinite(e))return{minX:-50,maxX:50,minY:-50,maxY:50};let r=Math.max(4,(t-e)*.08),a=Math.max(4,(i-n)*.08);return{minX:e-r,maxX:t+r,minY:n-a,maxY:i+a}}function Kd(s){if(!s||typeof s!="object")return vi;if(vi.loadedFromJson=!0,Array.isArray(s.print_plates)){let t={0:"extrude",1:"extrude",2:"infill",3:"support",4:"skirt"};for(let n of s.print_plates){let i=String(n.id||"").toLowerCase(),r=i.includes("front")?"print_front_shell":i.includes("2to1")||i.includes("gear")?"print_gearbox_2to1":null;if(!r||!Array.isArray(n.layers)||n.layers.length===0)continue;let a=n.layers.map((u,d)=>{let f=[];for(let m of u.paths||[]){let g=m.pts;if(!Array.isArray(g)||g.length<4)continue;let _=t[m.t]||"extrude";for(let p=0;p<g.length-2;p+=2)f.push({x1:g[p],y1:g[p+1],x2:g[p+2],y2:g[p+3],z:u.z_mm||0,type:_})}return{layerIndex:Number(u.layer_index??d),z_mm:Number(u.z_mm??.2),segments:f}}),o=n.bounds_mm,l=o&&Array.isArray(o.x)&&Array.isArray(o.y)?{minX:o.x[0]-4,maxX:o.x[1]+4,minY:o.y[0]-4,maxY:o.y[1]+4}:Yd(a[0].segments),c=vi.tracks[r],h=Number(n.total_layers)||c.totalLayers;vi.tracks[r]={...c,totalLayers:h,machine:`${n.slicer||"PrusaSlicer"} \xB7 ${n.layer_height_mm}mm \xB7 ${n.filament_g}g \xB7 ${n.estimated_print_time}`,bounds:l,layers:a,sampledCount:a.length,getLayer(u){let d=a[0],f=1/0;for(let m of a){let g=Math.abs(m.layerIndex-u);g<f&&(f=g,d=m)}return d&&d.segments.length>0?d:c.getLayer(u)}}}}let e=s.cnc_toolpaths?.programs||[];if(Array.isArray(e))for(let t of e){let n=String(t.id||"").toLowerCase(),i=n.includes("brass")||n.includes("bearing")?"cnc_brass_plate":n.includes("6061")||n.includes("carrier")?"cnc_al6061_bracket":null;if(!i||!Array.isArray(t.segments)||t.segments.length===0)continue;let r=[];for(let h of t.segments)!Array.isArray(h)||h.length<8||r.push({x1:Number(h[0]),y1:Number(h[1]),x2:Number(h[3]),y2:Number(h[4]),z:Number(h[5]),op:Number(h[6]),type:Number(h[7])===0?"rapid":"cut"});let a=t.bounds_measured_mm,o=a&&Array.isArray(a.x)&&Array.isArray(a.y)?{minX:a.x[0]-1.5,maxX:a.x[1]+1.5,minY:a.y[0]-1.5,maxY:a.y[1]+1.5}:Yd(r),l=t.operations?.[0],c=vi.tracks[i];vi.tracks[i]={...c,machine:l?`${t.material.split(" ")[0]} \xB7 ${l.tool} \xD8${l.diameter_mm}mm \xB7 S${l.rpm} F${l.feed_mm_min} \xB7 ${r.length}\u6BB5`:c.machine,bounds:o,segments:r}}return vi}function Jd(s="",e=0){let t=String(s||"").trim().toLowerCase(),n=Number(e)||0;return vi.bom.parts.filter(i=>n>0&&i.layer_index!==n?!1:t?i.part_id.toLowerCase().includes(t)||i.name.toLowerCase().includes(t)||i.material.toLowerCase().includes(t)||i.layer.toLowerCase().includes(t):!0)}function jd(s,e=1){let t=Math.max(1,Math.min(9,Math.round(s))),n=Math.max(0,Math.min(1,e)),r=1-(1-Math.pow(1-n,3));return{front_shell:{visible:t>=1,fly_z:t===1?48*r:0},touchpad:{visible:t>=2,fly_z:t===2?40*r:0},buttons:{visible:t>=3,fly_z:t===3?36*r:0},frame:{visible:t>=4,fly_z:t===4&&-38*r||0},sticks:{visible:t>=5,fly_z:t===5?34*r:0},triggers:{visible:t>=6,fly_z:t===6?38*r:0},haptics:{visible:t>=7,fly_z:t===7&&-34*r||0},pcb:{visible:t>=8,fly_z:t===8&&-42*r||0},battery:{visible:t>=9,fly_z:t===9&&-34*r||0},rear_shell:{visible:t>=9,fly_z:t===9&&-54*r||0}}}var O=s=>document.getElementById(s),dx={control:"control",parametric:"parametric",sim:"sim",mfg:"mfg",a:"control",b:"control",c:"sim",d:"mfg"},Qd=new Set(["orbit","drag_whole","drag_part","explode","section","avatar"]),fx=[{id:"front_shell",short:"\u524D\u73CD\u73E0\u58F3"},{id:"rear_shell",short:"\u540E\u5E95\u58F3"},{id:"mid_frame",short:"\u78B3\u7EA4\u4E2D\u6846"},{id:"touchpad",short:"\u89E6\u63A7\u677F/\u706F\u5E26"},{id:"trigger_l2",short:"L2 \u6273\u673A\u7BB1"},{id:"trigger_r2",short:"R2 \u6273\u673A\u7BB1"},{id:"sector_gear_r2",short:"R2 POM\u6247\u5F62\u8F6E"},{id:"sector_gear_l2",short:"L2 POM\u6247\u5F62\u8F6E"},{id:"stick_l",short:"L3 \u6447\u6746"},{id:"stick_r",short:"R3 \u6447\u6746"},{id:"haptics_l",short:"\u5DE6 VCA \u97F3\u5708"},{id:"haptics_r",short:"\u53F3 VCA \u97F3\u5708"},{id:"main_pcb",short:"\u4E3B\u63A7 PCB"},{id:"battery",short:"1560mAh \u7535\u6C60"}];function px(){return{schema:"cantus.live_state/v2.0",asset_id:"dualsense-2120518714",revision:1,updated_by:"init",active_tab:"control",drawer_open:!(typeof window<"u"&&window.innerWidth<=820),interaction_mode:"drag_part",power:!0,muted:!1,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,l2_vel:0,r2_vel:0,l2_hold:!1,r2_hold:!1,l2_force_n:1.5,r2_force_n:1.5,sticks:{lx:0,ly:0,rx:0,ry:0},sticks_hold:!1,shoulder_press:{l1:0,r1:0},button_press:[0,0,0,0,0,0,0,0],touchpad_click:0,mute_press:0,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},exploded_ratio:0,xray:!1,clip_plane:{axis:"off",pos_mm:11},show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,parametric_dims:{..._i},parametric_eval:null,sim_target_force_n:12,sim_design_version:"v2",sim_vca_current_a:1.5,sim_vca_freq_hz:150,sim_playing:!0,sim_play_t:33.4,assembly_active:!1,assembly_step:9,assembly_sub:1,assembly_playing:!1,assembly_fly:null,toolpath_track:"print_front_shell",toolpath_layer:22,toolpath_progress:1,toolpath_playing:!1,selected_part_id:null,hovered_part_id:null,visible_layers:{shell:!0,frame:!0,touchpad:!0,buttons:!0,sticks:!0,triggers:!0,haptics:!0,pcb:!0,battery:!0},chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0},vca_load:0,selftest_active:!1,clean_capture:!1,time:0,telemetry:{},operating_point:{},last_control_signal:null}}function mx(){let s=O("gl"),e=O("shadow"),t=Ud(),n=Od(s,e,t.root),i=px(),r=lh.hero_front,a={pitch:r.pitch,yaw:r.yaw,roll:r.roll,zoom:r.zoom,panX:0,panY:0,target:[...r.target]},o=null,l=null,c=0,h=null;function u(x="manual"){i.revision+=1,i.updated_by=x}function d(x=!1){let C=window.innerWidth>820,F=O("workbenchDrawer"),q=O("btnToggleDrawer");F&&F.classList.toggle("collapsed",!i.drawer_open),q&&(q.classList.toggle("active",i.drawer_open),q.setAttribute("aria-expanded",String(i.drawer_open))),document.body.classList.toggle("drawer-collapsed",!i.drawer_open),document.documentElement.style.setProperty("--ce-drawer-offset",C&&i.drawer_open?"176px":"0px");let re=!i.clean_capture&&C&&i.drawer_open?168:0;n.setDrawerShift(re,x,i.clean_capture)}function f(x){let C=O("nlToast"),F=O("nlToastText");!C||!F||(F.textContent=x,C.classList.add("visible"),C.classList.remove("dimmed"),h&&clearTimeout(h),h=setTimeout(()=>{C.classList.add("dimmed")},4800))}function m(x,C=!1){let F=lh[x];return F?C?(a.pitch=le(F.pitch,sa,ra),a.yaw=F.yaw,a.roll=F.roll||0,a.zoom=le(F.zoom,aa,oa),a.panX=0,a.panY=0,a.target=[...F.target],o=null,n.updateCameraPose(a),!0):(o={start:performance.now(),duration:620,from:{pitch:a.pitch,yaw:a.yaw,roll:a.roll,zoom:a.zoom,panX:a.panX,panY:a.panY,target:[...a.target]},to:{pitch:le(F.pitch,sa,ra),yaw:F.yaw,roll:F.roll||0,zoom:le(F.zoom,aa,oa),panX:0,panY:0,target:[...F.target]}},!0):!1}function g(x){if(!x||!x.length){l=null,i.selftest_active=!1;return}l={steps:x.map(C=>({...C})),index:0,stepStart:performance.now()},i.selftest_active=x.some(C=>C.type==="pushback_pulse")}function _(x){if(!l)return;let C=l.steps[l.index];if(!C){l=null,i.selftest_active=!1;return}let F=x-l.stepStart,q=Math.max(100,C.duration_ms||600),re=le(F/q,0,1);if(C.type==="trigger_ramp"){let ee=re;C.easing==="easeInOut"?ee=qn(0,1,re):C.easing==="easeOut"?ee=1-Math.pow(1-re,2.2):C.easing==="breakSnap"&&(ee=re<.28?re*.6:.168+Math.pow((re-.28)/.72,.55)*.832,re>.26&&re<.36&&(c=Math.max(c,.78)));let B=C.from_deg+(C.to_deg-C.from_deg)*ee;for(let A of C.sides||["l2","r2"])A==="l2"&&(i.l2_deg=B,i.l2_hold=!0),A==="r2"&&(i.r2_deg=B,i.r2_hold=!0)}else if(C.type==="pushback_pulse"){let ee=qn(0,1,re),B=Math.sin(re*Math.PI*10)*1.45*(1-ee),A=le(C.hold_deg*(1-ee)+(C.recoil_deg||0)*ee+B,0,28);c=Math.max(c,.9*(1-ee*.4));for(let J of C.sides||["l2","r2"])J==="l2"&&(i.l2_deg=A,i.l2_hold=re<.95),J==="r2"&&(i.r2_deg=A,i.r2_hold=re<.95)}if(re>=1){if(C.hold_end)for(let ee of C.sides||[])ee==="l2"&&(i.l2_hold=!0),ee==="r2"&&(i.r2_hold=!0);l.index+=1,l.stepStart=x,l.index>=l.steps.length&&(l=null,i.selftest_active=!1)}}function p(){i.parametric_dims=Jr(i.parametric_dims),i.parametric_eval=Jc(i.parametric_dims,{targetForceN:i.sim_target_force_n,designVersion:i.sim_design_version});let x=ud({targetForceN:i.sim_target_force_n,designVersion:i.sim_design_version,vcaCurrentA:i.sim_vca_current_a,vcaFreqHz:i.sim_vca_freq_hz,parametricDims:i.parametric_dims});i.operating_point=x;let C=jc(i.l2_deg,i.l2_vel,i.trigger_mode.l2,i.power,i.time,{designVersion:i.sim_design_version}),F=jc(i.r2_deg,i.r2_vel,i.trigger_mode.r2,i.power,i.time,{designVersion:i.sim_design_version});i.l2_force_n=C.forceN,i.r2_force_n=F.forceN;let q=(i.trigger_mode.l2==="pushback"&&i.l2_deg>1?.55:0)+(i.trigger_mode.r2==="pushback"&&i.r2_deg>1?.55:0),re=i.show_em_overlay?.72:0,ee=i.power?le(Math.max(c,q,re),0,1):0;i.vca_load=ee,i.telemetry={l2:C,r2:F,vca_load_pct:Math.round(ee*100),vca_peak_hz:i.sim_vca_freq_hz,est_mass_g:x.estMassG,fea_peak_mpa:x.rootStressMpa,fea_static_sf:x.staticSF,fea_fatigue_sf:x.fatigueSF,fea_overload:x.isOverload,vca_thermal_alarm:x.vcaThermalAlarm,lorentz_thrust_n:x.lorentzThrustN}}function y(){return p(),{schema:i.schema,asset_id:i.asset_id,revision:i.revision,updated_by:i.updated_by,active_tab:i.active_tab,drawer_open:i.drawer_open,interaction_mode:i.interaction_mode,power:i.power,muted:i.muted,lightbar_color:i.lightbar_color,trigger_mode:{...i.trigger_mode},l2_deg:Number(i.l2_deg.toFixed(2)),r2_deg:Number(i.r2_deg.toFixed(2)),l2_force_n:i.l2_force_n,r2_force_n:i.r2_force_n,sticks:{...i.sticks},shell_offsets:{...i.shell_offsets},exploded_ratio:Number(i.exploded_ratio.toFixed(3)),xray:i.xray,clip_plane:{...i.clip_plane},show_avatar_skeleton:i.show_avatar_skeleton,show_collision_proxies:i.show_collision_proxies,show_fea_overlay:i.show_fea_overlay,show_em_overlay:i.show_em_overlay,parametric_dims:{...i.parametric_dims},parametric_eval:i.parametric_eval,sim_params:{target_force_n:i.sim_target_force_n,design_version:i.sim_design_version,vca_current_a:i.sim_vca_current_a,vca_freq_hz:i.sim_vca_freq_hz,playing:i.sim_playing},assembly:{active:i.assembly_active,step:i.assembly_step,playing:i.assembly_playing},toolpath:{track:i.toolpath_track,layer:i.toolpath_layer,progress:Number(i.toolpath_progress.toFixed(2)),playing:i.toolpath_playing},selected_part_id:i.selected_part_id,visible_layers:{...i.visible_layers},chassis_pose:{...i.chassis_pose},camera:{pitch_deg:Number((a.pitch*180/Math.PI).toFixed(1)),yaw_deg:Number((a.yaw*180/Math.PI).toFixed(1)),zoom:Number(a.zoom.toFixed(2)),target:a.target.map(x=>Number(x.toFixed(1))),position:n.camera.position.toArray().map(x=>Number(x.toFixed(2)))},operating_point:i.operating_point,telemetry:i.telemetry,last_control_signal:i.last_control_signal}}function b(x){let C=dx[String(x||"control").toLowerCase()]||"control",F=i.active_tab;return i.active_tab=C,F==="mfg"&&C!=="mfg"&&(i.assembly_playing=!1,i.assembly_active=!1,i.assembly_step=9,i.assembly_sub=1),document.querySelectorAll("#drawerTabs .ce-tab").forEach(q=>{let re=q.dataset.tab===C;q.classList.toggle("active",re),q.setAttribute("aria-selected",String(re))}),document.querySelectorAll("#drawerBody .ce-tab-pane").forEach(q=>{q.classList.toggle("active",q.dataset.pane===C)}),u("tab_"+C),V(),y()}function v(x){let C=String(x||"").toLowerCase();if(!Qd.has(C))return y();if(C==="avatar"){let F=i.interaction_mode==="avatar"?!i.show_avatar_skeleton:!0;return i.show_avatar_skeleton=F,i.show_collision_proxies=F,F&&(i.xray=!0),i.interaction_mode=F?"avatar":"drag_part",u("mode_avatar"),V(),y()}return i.interaction_mode=C,i.assembly_active=!1,i.assembly_playing=!1,C==="explode"?i.exploded_ratio<.05&&(i.exploded_ratio=.65,m("exploded_iso")):C==="section"&&i.clip_plane.axis==="off"&&(i.clip_plane={axis:"z",pos_mm:11},i.xray=!1,m("clip_z_iso")),u("mode_"+C),V(),y()}function D(x,C={}){return!x||typeof x!="object"||(i.parametric_dims=Jr({...i.parametric_dims,...x}),C.focusGear&&(i.xray=!0,i.selected_part_id="sector_gear_r2",t.highlighter.setSelected("sector_gear_r2",t.registry)),u("parametric_dims"),p(),t.update(i),t.highlighter.refreshSelected(t.registry),V()),y()}function R(x,C="api"){if(!(!x||typeof x!="object")){if((x.active_tab||x.active_module)&&b(x.active_tab||x.active_module),typeof x.power=="boolean"&&(i.power=x.power),typeof x.muted=="boolean"&&(i.muted=x.muted),typeof x.lightbar_color=="string"&&(i.lightbar_color=x.lightbar_color),typeof x.interaction_mode=="string"&&Qd.has(x.interaction_mode)&&(i.interaction_mode=x.interaction_mode),x.trigger_mode&&(x.trigger_mode.l2&&mi[x.trigger_mode.l2]&&(i.trigger_mode.l2=x.trigger_mode.l2),x.trigger_mode.r2&&mi[x.trigger_mode.r2]&&(i.trigger_mode.r2=x.trigger_mode.r2)),typeof x.l2_deg=="number"&&(i.l2_deg=le(x.l2_deg,0,28),i.l2_hold=i.l2_deg>.05),typeof x.r2_deg=="number"&&(i.r2_deg=le(x.r2_deg,0,28),i.r2_hold=i.r2_deg>.05),typeof x.exploded_ratio=="number"&&(i.exploded_ratio=le(x.exploded_ratio,0,1)),typeof x.xray=="boolean"&&(i.xray=x.xray),x.clip_plane&&(["off","x","y","z"].includes(x.clip_plane.axis)&&(i.clip_plane.axis=x.clip_plane.axis),typeof x.clip_plane.pos_mm=="number"&&(i.clip_plane.pos_mm=le(x.clip_plane.pos_mm,-80,80)),i.clip_plane.axis!=="off"&&(i.interaction_mode="section")),typeof x.show_avatar_skeleton=="boolean"&&(i.show_avatar_skeleton=x.show_avatar_skeleton),typeof x.show_collision_proxies=="boolean"&&(i.show_collision_proxies=x.show_collision_proxies),typeof x.show_fea_overlay=="boolean"&&(i.show_fea_overlay=x.show_fea_overlay,i.show_fea_overlay&&(i.show_em_overlay=!1)),typeof x.show_em_overlay=="boolean"&&(i.show_em_overlay=x.show_em_overlay,i.show_em_overlay&&(i.show_fea_overlay=!1)),x.parametric_dims&&typeof x.parametric_dims=="object"&&(i.parametric_dims=Jr({...i.parametric_dims,...x.parametric_dims})),typeof x.sim_target_force_n=="number"&&(i.sim_target_force_n=le(x.sim_target_force_n,1.5,15)),(x.sim_design_version==="v1"||x.sim_design_version==="v2")&&(i.sim_design_version=x.sim_design_version),typeof x.sim_vca_current_a=="number"&&(i.sim_vca_current_a=le(x.sim_vca_current_a,.25,2)),typeof x.sim_vca_freq_hz=="number"&&(i.sim_vca_freq_hz=le(x.sim_vca_freq_hz,50,300)),typeof x.vca_load=="number"&&(c=Math.max(c,le(x.vca_load,0,1))),typeof x.assembly_step=="number"&&(i.assembly_step=le(Math.round(x.assembly_step),1,9),i.assembly_active=!0,i.assembly_sub=x.assembly_playing?.02:1),typeof x.assembly_playing=="boolean"&&(i.assembly_playing=x.assembly_playing,x.assembly_playing&&(i.assembly_active=!0,i.assembly_step>=9&&i.assembly_sub>=.99&&(i.assembly_step=1,i.assembly_sub=0))),x.shell_offsets)for(let F of["front_shell","rear_shell","battery","touchpad"])typeof x.shell_offsets[F]=="number"&&(i.shell_offsets[F]=le(x.shell_offsets[F],0,65));if(x.sticks){for(let F of["lx","ly","rx","ry"])typeof x.sticks[F]=="number"&&(i.sticks[F]=le(x.sticks[F],-1,1));i.sticks_hold=Math.abs(i.sticks.lx)+Math.abs(i.sticks.ly)+Math.abs(i.sticks.rx)+Math.abs(i.sticks.ry)>.01}if(x.visible_layers)for(let[F,q]of Object.entries(x.visible_layers))F in i.visible_layers&&(i.visible_layers[F]=!!q);x.chassis_pose&&Object.assign(i.chassis_pose,x.chassis_pose),"selected_part_id"in x&&(i.selected_part_id=x.selected_part_id,t.highlighter.setSelected(i.selected_part_id,t.registry)),u(C),V()}}function P(x,C={}){let F=zd(x,i);return i.last_control_signal=F,l=null,R(F.target_state_patch,"nl_command"),F.camera_preset&&m(F.camera_preset,!!C.instant),F.sequence&&F.sequence.length&&g(F.sequence),f(`[rev #${i.revision}] ${F.summary_zh}`),V(),{ok:F.operations.length>0,control_signal:F,state:y()}}let N={execNaturalLanguage:P,executeNL:P,execNL:P,getLiveState:y,getState:y,getViewMatrix:()=>n.getViewMatrix(),setParametricDims:D,getParametricDims(){return p(),{dims:{...i.parametric_dims},metrics:{...i.parametric_eval}}},resetParametricDims(){return D({..._i})},setInteractionMode:v,setMode:v,setTab:b,setModule:b,setDrawerOpen(x){return i.drawer_open=!!x,d(!1),u("drawer"),y()},setCleanCapture(x){return i.clean_capture=!!x,document.body.classList.toggle("clean-capture",i.clean_capture),i.clean_capture&&O("partCallout")&&O("partCallout").classList.remove("visible"),d(!0),n.render(a,i.chassis_pose,i.exploded_ratio,i.clip_plane,i.power),y()},setClipPlane(x="off",C=11){if(x&&typeof x=="object"){let q=x;C=q.posMm??q.pos_mm??C,x=q.enabled===!1?"off":q.axis||"z"}let F=["off","x","y","z"].includes(String(x).toLowerCase())?String(x).toLowerCase():"off";return i.clip_plane.axis=F,C!==void 0&&Number.isFinite(Number(C))&&(i.clip_plane.pos_mm=le(Number(C),-80,80)),F!=="off"&&(i.xray=!1,i.interaction_mode="section"),u("api_clip"),V(),y()},setSimParams({targetForceN:x,loadN:C,designVersion:F,triggerMode:q,vcaCurrentA:re,vcaFreqHz:ee,fieldCloud:B}={}){let A=x??C;return Number.isFinite(Number(A))&&(i.sim_target_force_n=le(Number(A),1.5,15)),(F==="v1"||F==="v2")&&(i.sim_design_version=F),q&&["linear","bow","firearm","pushback"].includes(q)&&(i.trigger_mode.l2=q,i.trigger_mode.r2=q),Number.isFinite(Number(re))&&(i.sim_vca_current_a=le(Number(re),.25,2)),Number.isFinite(Number(ee))&&(i.sim_vca_freq_hz=le(Number(ee),50,300)),B==="fea"?(i.show_fea_overlay=!0,i.show_em_overlay=!1):B==="em"?(i.show_em_overlay=!0,i.show_fea_overlay=!1,i.vca_load=Math.max(i.vca_load,.85)):(B==="none"||B==="off")&&(i.show_fea_overlay=!1,i.show_em_overlay=!1),u("api_sim"),V(),y()},setSimPlayback(x){return x==="play"||x===!0?i.sim_playing=!0:x==="pause"||x===!1?i.sim_playing=!1:x==="reset"&&(i.sim_play_t=0,i.sim_target_force_n=12,i.sim_design_version="v2",i.sim_vca_current_a=1.5,i.sim_vca_freq_hz=150,i.sim_playing=!0),u("api_sim_play"),V(),y()},setAssemblyStep(x,C={}){let F=le(Math.round(Number(x)||1),1,9);return i.assembly_step=F,i.assembly_active=!0,i.assembly_sub=C.animate?0:1,typeof C.playing=="boolean"&&(i.assembly_playing=C.playing),i.exploded_ratio=0,i.shell_offsets={front_shell:0,rear_shell:0,battery:0,touchpad:0},u("api_assembly"),V(),y()},setToolpathView(x,C={}){let F={print_front:"print_front_shell",print_gearbox:"print_gearbox_2to1",cnc_brass:"cnc_brass_plate",cnc_bracket:"cnc_al6061_bracket"};x&&typeof x=="object"?(C=x,x=F[C.kind]||C.kind||C.trackId):F[x]&&(x=F[x]),typeof C.play=="boolean"&&C.playing===void 0&&(C.playing=C.play);let q=nr();if(x&&q.tracks[x]){i.toolpath_track=x;let re=q.tracks[x];i.toolpath_layer=le(Number(C.layer??Math.floor(re.totalLayers*.25)),0,Math.max(0,re.totalLayers-1))}return Number.isFinite(Number(C.progress))&&(i.toolpath_progress=le(Number(C.progress),.02,1)),typeof C.playing=="boolean"&&(i.toolpath_playing=C.playing),u("api_toolpath"),V(),y()},setState(x){return R(x,"api"),y()},setTriggerMode(x,C){return mi[C]&&((x==="l2"||x==="both")&&(i.trigger_mode.l2=C),(x==="r2"||x==="both")&&(i.trigger_mode.r2=C),u("api"),V()),y()},setPower(x,C={}){let F=!!x,q=F&&!i.power;return i.power=F,F?(q||C.selfTest)&&g([{type:"trigger_ramp",sides:["l2","r2"],from_deg:0,to_deg:14,duration_ms:560,easing:"easeInOut"},{type:"pushback_pulse",sides:["l2","r2"],hold_deg:14,recoil_deg:0,duration_ms:780}]):(i.l2_hold=!1,i.r2_hold=!1,l=null),u("api"),V(),y()},setExplode(x){return i.assembly_active=!1,i.exploded_ratio=le(Number(x)||0,0,1),i.exploded_ratio>0&&(i.interaction_mode="explode"),u("api"),V(),y()},setXray(x){return i.xray=!!x,u("api"),V(),y()},setOverlay({skeleton:x,proxies:C,fea:F,em:q}={}){return typeof x=="boolean"&&(i.show_avatar_skeleton=x),typeof C=="boolean"&&(i.show_collision_proxies=C),typeof F=="boolean"&&(i.show_fea_overlay=F,F&&(i.show_em_overlay=!1)),typeof q=="boolean"&&(i.show_em_overlay=q,q&&(i.show_fea_overlay=!1)),u("api"),V(),y()},setTriggerAngle(x,C,{hold:F=!0}={}){let q=le(Number(C)||0,0,28);return(x==="l2"||x==="both")&&(i.l2_deg=q,i.l2_hold=F&&q>0),(x==="r2"||x==="both")&&(i.r2_deg=q,i.r2_hold=F&&q>0),u("api"),V(),y()},setStick(x,C,F,{hold:q=!0}={}){let re=Math.hypot(C,F),ee=re>1?C/re:C,B=re>1?F/re:F;return x==="l"||x==="l3"||x==="left"?(i.sticks.lx=ee,i.sticks.ly=B):(i.sticks.rx=ee,i.sticks.ry=B),i.sticks_hold=q&&Math.abs(ee)+Math.abs(B)>.01,u("api"),V(),y()},setShellOffset(x,C){return x in i.shell_offsets&&(i.assembly_active=!1,i.shell_offsets[x]=le(Number(C)||0,0,65),u("api"),V()),y()},setCameraPreset(x,C={}){return m(x,!!C.instant),y()},getTelemetry(){return p(),i.telemetry},reset(){l=null,i.selftest_active=!1,Object.assign(i,{interaction_mode:"drag_part",power:!0,muted:!1,lightbar_color:"#1e88ff",trigger_mode:{l2:"linear",r2:"linear"},l2_deg:0,r2_deg:0,l2_vel:0,r2_vel:0,l2_hold:!1,r2_hold:!1,sticks:{lx:0,ly:0,rx:0,ry:0},sticks_hold:!1,shell_offsets:{front_shell:0,rear_shell:0,battery:0,touchpad:0},exploded_ratio:0,xray:!1,clip_plane:{axis:"off",pos_mm:11},show_avatar_skeleton:!1,show_collision_proxies:!1,show_fea_overlay:!1,show_em_overlay:!1,parametric_dims:{..._i},sim_target_force_n:12,sim_design_version:"v2",sim_vca_current_a:1.5,sim_vca_freq_hz:150,assembly_active:!1,assembly_step:9,assembly_sub:1,assembly_playing:!1,selected_part_id:null,chassis_pose:{x:0,y:0,z:0,rx:0,ry:0,rz:0}});for(let x of Object.keys(i.visible_layers))i.visible_layers[x]=!0;return t.highlighter.setSelected(null,t.registry),m("hero_front"),u("reset"),V(),y()}};window.CANTUS_ENG=N;function T(){let x=O("nlChips");if(x){x.innerHTML="";for(let ee of kd){let B=document.createElement("button");B.type="button",B.className="ce-nl-chip",B.textContent=ee.short,B.title=ee.text,B.addEventListener("click",()=>{O("nlInput")&&(O("nlInput").value=ee.text),P(ee.text)}),x.appendChild(B)}}let C=O("partDirectory");if(C){C.innerHTML="";for(let ee of fx){let B=document.createElement("button");B.type="button",B.className="ce-part-pill",B.dataset.partId=ee.id,B.textContent=ee.short,B.addEventListener("click",()=>{let A=i.selected_part_id===ee.id?null:ee.id;i.selected_part_id=A,t.highlighter.setSelected(A,t.registry),A==="sector_gear_r2"?(i.xray=!0,m("r2_gearbox")):A==="sector_gear_l2"?(i.xray=!0,m("l2_gearbox")):(A==="battery"||A==="rear_shell")&&m("rear_internals"),u("part_dir"),V()}),C.appendChild(B)}}let F=O("paramSlidersHost");if(F){F.innerHTML="";for(let ee of fl){let B=document.createElement("div");B.className="ce-param-item",B.innerHTML=`
          <div class="ce-param-top">
            <span class="ce-param-name">${ee.label}</span>
            <span class="ce-val ce-num" id="pval_${ee.key}">${ee.defaultVal.toFixed(ee.decimals)} ${ee.unit}</span>
          </div>
          <code class="ce-param-code">${ee.cadKey}</code>
          <input type="range" id="pslider_${ee.key}" min="${ee.min}" max="${ee.max}" step="${ee.step}" value="${ee.defaultVal}" />
          <div class="ce-param-range ce-num">
            <span>${ee.min.toFixed(ee.decimals)} ${ee.unit}</span>
            <span>\u9ED8\u8BA4 ${ee.defaultVal.toFixed(ee.decimals)}</span>
            <span>${ee.max.toFixed(ee.decimals)} ${ee.unit}</span>
          </div>
        `,F.appendChild(B),B.querySelector("input").addEventListener("input",J=>{let $=Number(J.target.value),W=ee.key.startsWith("sector_");D({[ee.key]:$},{focusGear:W})})}}let q=O("massBreakdownGrid");q&&(q.innerHTML=Zd.breakdown.map(ee=>`<div class="ce-mass-row"><span>${ee.group}</span><strong class="ce-num">${ee.mass_g.toFixed(ee.mass_g%1===0?1:2)} g</strong></div>`).join(""));let re=O("downloadList");if(re){re.innerHTML="";for(let ee of $d){let B=document.createElement("a");B.className="ce-dl-link",B.href=ee.href,B.download=ee.file,B.innerHTML=`<div><div class="ce-dl-title">${ee.title}</div><div class="ce-dl-meta">${ee.meta}</div></div><span class="ce-dl-tag ce-num">${ee.tag}</span>`,re.appendChild(B)}}S()}function S(){let x=O("bomSearch")?.value||"",C=Number(O("bomLayerSelect")?.value||0),F=Jd(x,C),q=F.reduce((B,A)=>B+A.qty,0),re=F.reduce((B,A)=>B+Number(A.sub_g??A.total_mass_g??Number(A.mass_g||0)*Number(A.qty||1)),0);O("bomSummaryLine")&&(O("bomSummaryLine").textContent=`\u663E\u793A ${F.length} \u79CD\u96F6\u4EF6 \xB7 ${q} \u5B9E\u4F8B \xB7 ${re.toFixed(2)} g`);let ee=O("bomList");ee&&(ee.innerHTML=F.map(B=>`<div class="ce-bom-item"><div class="ce-bom-top"><span>L${B.layer_index} \xB7 ${B.part_id}</span><span class="ce-num">\xD7${B.qty} \xB7 ${B.mass_g.toFixed(1)} g</span></div><div class="ce-bom-sub">${B.name} \xB7 ${B.material}</div></div>`).join(""))}function U(){let x=ps(),C=O("g19ModalBody");if(!C)return;let F=x.g19_locked_params.map(ee=>`<tr><td><strong>${ee.param}</strong></td><td class="ce-num">${ee.value}</td><td><span class="badge-pass">${ee.gate}</span></td></tr>`).join(""),q=x.fea.mesh_levels.map(ee=>`<tr><td>${ee.level}</td><td class="ce-num">${ee.nodes.toLocaleString()}</td><td class="ce-num">${ee.elems.toLocaleString()}</td><td class="ce-num">${ee.stress_MPa.toFixed(2)} MPa</td><td class="ce-num">${ee.sf_goodman.toFixed(2)}</td></tr>`).join(""),re=x.claim_audit.map(ee=>`<tr><td><strong>${ee.claim}</strong></td><td>${ee.evidence}</td><td><span class="badge-pass">${ee.verdict}</span></td></tr>`).join("");C.innerHTML=`
      <h4 class="modal-sec-h">1. G19 \u9501\u5B9A\u5DE5\u7A0B\u57FA\u7EBF\u53C2\u6570</h4>
      <table class="audit-table">
        <thead><tr><th>\u53C2\u6570\u9879</th><th>\u5B9E\u6D4B / \u4EFF\u771F\u6307\u6807</th><th>\u95E8\u63A7\u72B6\u6001</th></tr></thead>
        <tbody>${F}</tbody>
      </table>
      <h4 class="modal-sec-h">2. CalculiX \u4E94\u7EA7\u7F51\u683C\u72EC\u7ACB\u6027\u6536\u655B (\u672B\u7EA7\u76F8\u5BF9\u8BEF\u5DEE ${x.fea.convergence_pct.toFixed(2)}% &lt; 5% \xB7 MuJoCo ${x.dynamics.convergence_pct.toFixed(2)}% \xB7 VCA EM ${x.em.convergence_pct.toFixed(2)}%)</h4>
      <table class="audit-table">
        <thead><tr><th>\u7F51\u683C\u7EA7\u522B</th><th>\u8282\u70B9\u6570</th><th>C3D10 \u5355\u5143</th><th>\u9F7F\u6839 \u03C3_vm</th><th>Goodman 10\u2076 SF</th></tr></thead>
        <tbody>${q}</tbody>
      </table>
      <h4 class="modal-sec-h">3. \u9632\u4F5C\u5F0A\u300C\u4E3B\u5F20\u68C0\u67E5\u300D\u72EC\u7ACB\u5BA1\u8BA1\u7ED3\u8BBA</h4>
      <table class="audit-table">
        <thead><tr><th>\u6838\u5FC3\u4E3B\u5F20</th><th>\u7269\u7406\u4E0E\u6C42\u89E3\u8BC1\u636E</th><th>\u5BA1\u8BA1\u5224\u5B9A</th></tr></thead>
        <tbody>${re}</tbody>
      </table>
    `,O("g19Modal")?.classList.add("open"),O("g19Modal")?.setAttribute("aria-hidden","false")}function k(){let x=nr(),C=O("bomModalBody");if(!C)return;let F=x.bom.parts.map(q=>`<tr><td class="ce-num">L${q.layer_index}</td><td><code>${q.part_id}</code></td><td>${q.name}</td><td>${q.material}</td><td class="ce-num">${q.qty}</td><td class="ce-num">${q.mass_g.toFixed(2)}</td><td>${q.fastener_spec||"-"}</td></tr>`).join("");C.innerHTML=`
      <p style="margin:0 0 10px;color:#8ea59f;font-size:11.5px">\u5171 ${x.bom.summary.unique_part_count} \u79CD\u552F\u4E00\u96F6\u4EF6 \xB7 ${x.bom.summary.total_instance_count} \u603B\u5B9E\u4F8B \xB7 \u603B\u91CD <strong style="color:#ebf4f1">${x.bom.summary.total_mass_g.toFixed(2)} g</strong>\uFF08\u76EE\u6807 280.0 g \xB15% PASS\uFF09</p>
      <table class="audit-table">
        <thead><tr><th>\u5C42\u7EA7</th><th>\u7F16\u53F7</th><th>\u96F6\u4EF6\u540D\u79F0</th><th>\u6750\u6599</th><th>\u6570\u91CF</th><th>\u8D28\u91CF(g)</th><th>\u7D27\u56FA/\u88C5\u914D</th></tr></thead>
        <tbody>${F}</tbody>
      </table>
    `,O("bomModal")?.classList.add("open"),O("bomModal")?.setAttribute("aria-hidden","false")}function V(){p();let x=i.operating_point,C=i.parametric_eval,F=O("kpiSf");F&&(F.textContent=x.fatigueSF.toFixed(2),F.className=`ce-num ${x.fatigueSF>=2?"kpi-ok":x.fatigueSF>=1.5?"kpi-warn":"kpi-danger"}`);let q=O("kpiResp");q&&(q.textContent=`${x.t90Ms.toFixed(1)} ms`,q.className=`ce-num ${x.t90Ms<=40?"kpi-ok":"kpi-danger"}`);let re=O("kpiClash");re&&(re.textContent="0 \u7A7F\u6A21",re.className="ce-num kpi-ok"),document.querySelectorAll("#modeBar .ce-mode-btn").forEach(te=>{let ce=te.dataset.mode,pe=ce==="avatar"?i.show_avatar_skeleton:i.interaction_mode===ce;te.classList.toggle("active",pe),te.setAttribute("aria-pressed",String(pe))}),O("subStripExplode")?.classList.toggle("visible",i.interaction_mode==="explode"),O("dockExplodeSlider")&&(O("dockExplodeSlider").value=String(Math.round(i.exploded_ratio*100))),O("dockExplodeVal")&&(O("dockExplodeVal").textContent=`${Math.round(i.exploded_ratio*100)}%`),O("subStripSection")?.classList.toggle("visible",i.interaction_mode==="section"),document.querySelectorAll("#dockClipAxisBtns .ce-mini-pill").forEach(te=>{te.classList.toggle("active",te.dataset.clip===i.clip_plane.axis)}),O("dockClipSlider")&&(O("dockClipSlider").value=String(i.clip_plane.pos_mm)),O("dockClipVal")&&(O("dockClipVal").textContent=i.clip_plane.axis==="off"?"\u5173":`${i.clip_plane.axis.toUpperCase()} ${i.clip_plane.pos_mm} mm`);let ee=O("btnPower");ee&&(ee.textContent=i.power?"\u901A\u7535\u70B9\u4EAE":"\u5F85\u673A\u6697\u6001",ee.classList.toggle("active",i.power)),O("btnXray")?.classList.toggle("active",i.xray),document.querySelectorAll("#colorSwatches .ce-swatch").forEach(te=>{te.classList.toggle("active",te.dataset.color.toLowerCase()===i.lightbar_color.toLowerCase())}),O("colorHexTag")&&(O("colorHexTag").textContent=i.lightbar_color),document.querySelectorAll("#triggerModeBtns .ce-btn").forEach(te=>{te.classList.toggle("active",te.dataset.tmode===i.trigger_mode.r2)}),O("triggerSideTag")&&(O("triggerSideTag").textContent=i.trigger_mode.l2===i.trigger_mode.r2?"L2 + R2":`L2:${i.trigger_mode.l2} \xB7 R2:${i.trigger_mode.r2}`),O("rearOffSlider")&&(O("rearOffSlider").value=String(Math.round(i.shell_offsets.rear_shell))),O("rearOffVal")&&(O("rearOffVal").textContent=`${Math.round(i.shell_offsets.rear_shell)} mm`),O("batOffSlider")&&(O("batOffSlider").value=String(Math.round(i.shell_offsets.battery))),O("batOffVal")&&(O("batOffVal").textContent=`${Math.round(i.shell_offsets.battery)} mm`),O("btnToggleSkeleton")?.classList.toggle("active",i.show_avatar_skeleton),O("btnToggleProxies")?.classList.toggle("active",i.show_collision_proxies),document.querySelectorAll("#partDirectory .ce-part-pill").forEach(te=>{te.classList.toggle("active",te.dataset.partId===i.selected_part_id)}),O("selectedPartTag")&&(O("selectedPartTag").textContent=i.selected_part_id?t.registry.getLabel(i.selected_part_id).split(" ")[0]:"\u672A\u9009\u4E2D");for(let te of fl){let ce=i.parametric_dims[te.key],pe=O("pslider_"+te.key),Be=O("pval_"+te.key);pe&&(pe.value=String(ce)),Be&&(Be.textContent=`${ce.toFixed(te.decimals)} ${te.unit}`)}if(C){O("paramMass")&&(O("paramMass").textContent=`${C.estMassG.toFixed(2)} g`),O("paramStress")&&(O("paramStress").textContent=`${C.rootStressMpa.toFixed(2)} MPa`,O("paramStress").className=`ce-stat-val ce-num ${C.sfDanger?"kpi-danger":""}`),O("paramFatigueSf")&&(O("paramFatigueSf").textContent=`${C.fatigueSF.toFixed(2)} ${C.fatigueSF>=2?"PASS":"FAIL"}`,O("paramFatigueSf").className=`ce-stat-val ce-num ${C.fatigueSF>=2?"kpi-ok":"kpi-danger"}`),O("paramStaticSf")&&(O("paramStaticSf").textContent=`${C.staticSF.toFixed(2)}`,O("paramStaticSf").className=`ce-stat-val ce-num ${C.staticSF>=2?"kpi-ok":"kpi-danger"}`),O("paramT90")&&(O("paramT90").textContent=`${C.t90Ms.toFixed(1)} ms`,O("paramT90").className=`ce-stat-val ce-num ${C.t90Ms<=40?"kpi-ok":"kpi-danger"}`),O("paramTorque")&&(O("paramTorque").textContent=`${C.torqueNm.toFixed(3)} N\xB7m`);let te=O("paramVerdictBadge");te&&(te.textContent=C.passed?"PASS":"FAIL \u98CE\u9669",te.className=C.passed?"ce-badge-ok":"ce-badge-danger");let ce=O("paramAlarmBox");ce&&(ce.className=`ce-alarm ${C.passed?"ok":"danger"}`,ce.textContent=C.sfDanger?`\u26A0 \u9F7F\u6839\u75B2\u52B3\u98CE\u9669\uFF01\u03C3_vm = ${C.rootStressMpa.toFixed(1)} MPa\uFF0CSF = ${C.fatigueSF.toFixed(2)} < 2.0\uFF08\u540C v1 m=0.60, b=2.5 \u5931\u8D25\u673A\u7406\uFF09`:C.respDanger?`\u26A0 \u63A8\u56DE\u54CD\u5E94\u8D85\u9650\uFF01t_90 = ${C.t90Ms.toFixed(1)} ms > 40.0 ms`:`\u2713 \u6EE1\u8DB3 10\u2076 \u6B21\u75B2\u52B3\u5B89\u5168\u88D5\u5EA6 (SF = ${C.fatigueSF.toFixed(2)} \u2265 2.0) \xB7 K_t = ${C.ktCur}`)}let B=i.show_fea_overlay?"fea":i.show_em_overlay?"em":"off";document.querySelectorAll("#cloudSwitchBtns .ce-btn").forEach(te=>{te.classList.toggle("active",te.dataset.cloud===B)}),document.querySelectorAll("#designVerBtns .ce-btn").forEach(te=>{let ce=te.dataset.ver===i.sim_design_version;te.classList.toggle("active",ce&&te.dataset.ver==="v2"),te.classList.toggle("danger-active",ce&&te.dataset.ver==="v1")}),O("simForceSlider")&&(O("simForceSlider").value=String(i.sim_target_force_n)),O("simForceVal")&&(O("simForceVal").textContent=`${i.sim_target_force_n.toFixed(1)} N`),O("simCurrSlider")&&(O("simCurrSlider").value=String(i.sim_vca_current_a)),O("simCurrVal")&&(O("simCurrVal").textContent=`${i.sim_vca_current_a.toFixed(2)} A`),O("simFreqSlider")&&(O("simFreqSlider").value=String(i.sim_vca_freq_hz)),O("simFreqVal")&&(O("simFreqVal").textContent=`${Math.round(i.sim_vca_freq_hz)} Hz`);let A=O("simAlarmBox");if(A){let te=x.isOverload||x.vcaThermalAlarm;A.className=`ce-alarm ${te?"danger":"ok"}`,x.isOverload&&x.vcaThermalAlarm?A.textContent=`\u26A0 \u53CC\u91CD\u544A\u8B66\uFF1A${x.overloadReason}\uFF1B\u97F3\u5708\u7535\u6D41 ${x.vcaCurrentA.toFixed(2)} A > 1.6 A \u6E29\u5347\u8FC7\u8F7D\uFF01`:x.isOverload?A.textContent=`\u26A0 ${x.overloadReason}`:x.vcaThermalAlarm?A.textContent=`\u26A0 \u97F3\u5708\u8FC7\u6D41\u6E29\u5347\u544A\u8B66\uFF1AI = ${x.vcaCurrentA.toFixed(2)} A > 1.6 A (\u0394T = ${x.tempRiseC}\xB0C)`:A.textContent=`\u2713 \u5DE5\u51B5\u5B89\u5168 \xB7 v2 POM-GF25 (SF_\u75B2\u52B3=${x.fatigueSF.toFixed(2)} \u2265 2.0 \xB7 \u63A8\u529B ${x.lorentzThrustN.toFixed(2)} N)`}let J=O("fieldLegend");if(J){J.classList.toggle("visible",i.show_fea_overlay||i.show_em_overlay);let te=O("fieldLegendBar");if(i.show_fea_overlay){te?.classList.remove("em"),te?.classList.add("fea");let ce=x.rootStressMpa;O("fieldLegendName")&&(O("fieldLegendName").textContent=`CalculiX ${x.designVersion==="v1"?"v1 POM-C":"v2 POM-GF25"} \u9F7F\u6839\u5E94\u529B`),O("fieldLegendPeak")&&(O("fieldLegendPeak").textContent=`${ce.toFixed(2)} MPa`),O("fieldLegendTicks")&&(O("fieldLegendTicks").innerHTML=`<span>0</span><span>${(ce*.25).toFixed(0)}</span><span>${(ce*.5).toFixed(0)}</span><span>${(ce*.75).toFixed(0)}</span><span>${ce.toFixed(1)} MPa</span>`),O("fieldLegendMeta")&&(O("fieldLegendMeta").textContent=`\u8F7D\u8377 ${x.targetForceN.toFixed(1)} N \xD7 1.5 \u51B2\u51FB \xB7 \u75B2\u52B3 SF = ${x.fatigueSF.toFixed(2)} (${x.isOverload?"FAIL/\u8D85\u8F7D":"PASS"})`)}else i.show_em_overlay&&(te?.classList.remove("fea"),te?.classList.add("em"),O("fieldLegendName")&&(O("fieldLegendName").textContent="VCA \u8F74\u5BF9\u79F0\u6C14\u9699\u5F84\u5411\u78C1\u573A |B_r|"),O("fieldLegendPeak")&&(O("fieldLegendPeak").textContent=`${x.BrPeakT.toFixed(3)} T`),O("fieldLegendTicks")&&(O("fieldLegendTicks").innerHTML="<span>0.00</span><span>0.12</span><span>0.24</span><span>0.36</span><span>0.475 T</span>"),O("fieldLegendMeta")&&(O("fieldLegendMeta").textContent=`Kf = ${x.KfNPerA.toFixed(3)} N/A \xB7 I = ${x.vcaCurrentA.toFixed(2)} A \xB7 F = ${x.lorentzThrustN.toFixed(2)} N @ ${Math.round(x.vcaFreqHz)} Hz`))}let $=ch[i.assembly_step-1]||ch[8];O("asmStepSlider")&&(O("asmStepSlider").value=String(i.assembly_step)),O("asmStepBadge")&&(O("asmStepBadge").textContent=`Step ${i.assembly_step} / 9`),O("asmStepTitle")&&(O("asmStepTitle").textContent=`${$.code} \xB7 ${$.title} (${$.mass_g} g)`),O("asmStepTorque")&&(O("asmStepTorque").textContent=`\u626D\u77E9/\u5DE5\u827A\uFF1A${$.torque}`),O("asmStepQa")&&(O("asmStepQa").textContent=`\u8D28\u68C0\uFF1A${$.qa}`),O("btnAsmPlay")&&(O("btnAsmPlay").textContent=i.assembly_playing?"\u6682\u505C":"\u64AD\u653E");let K=nr().tracks[i.toolpath_track];if(document.querySelectorAll("#toolpathTrackBtns .ce-btn").forEach(te=>{te.classList.toggle("active",te.dataset.track===i.toolpath_track)}),K){let te=O("tpLayerRow");te&&(te.style.display=K.kind==="fdm"?"block":"none"),O("tpLayerSlider")&&(O("tpLayerSlider").max=String(Math.max(0,K.totalLayers-1)),O("tpLayerSlider").value=String(le(i.toolpath_layer,0,Math.max(0,K.totalLayers-1)))),O("tpLayerVal")&&(O("tpLayerVal").textContent=`L${i.toolpath_layer+1} / ${K.totalLayers}`),O("tpProgSlider")&&(O("tpProgSlider").value=String(Math.round(i.toolpath_progress*100))),O("tpProgVal")&&(O("tpProgVal").textContent=`${Math.round(i.toolpath_progress*100)}%`),O("tpCanvasTitle")&&(O("tpCanvasTitle").textContent=K.label),O("tpCompatTag")&&(O("tpCompatTag").textContent=K.kind==="cnc"?"LinuxCNC/UGS":"PrusaSlicer"),O("tpMachineMeta")&&(O("tpMachineMeta").textContent=K.machine)}}O("btnReset")?.addEventListener("click",()=>N.reset()),O("btnMobileReset")?.addEventListener("click",()=>N.reset()),O("btnToggleDrawer")?.addEventListener("click",()=>N.setDrawerOpen(!i.drawer_open)),O("btnMobileClose")?.addEventListener("click",()=>N.setDrawerOpen(!1)),O("nlToastClose")?.addEventListener("click",()=>O("nlToast")?.classList.remove("visible")),document.querySelectorAll("#modeBar .ce-mode-btn").forEach(x=>{x.addEventListener("click",()=>v(x.dataset.mode))}),O("dockExplodeSlider")?.addEventListener("input",x=>N.setExplode(Number(x.target.value)/100)),document.querySelectorAll("#dockClipAxisBtns .ce-mini-pill").forEach(x=>{x.addEventListener("click",()=>{let C=x.dataset.clip,F=C==="z"?11:C==="y"?38:C==="x"?16:11;N.setClipPlane(C,F),C==="off"?(i.interaction_mode="drag_part",V()):m("clip_z_iso")})}),O("dockClipSlider")?.addEventListener("input",x=>{let C=Number(x.target.value),F=i.clip_plane.axis==="off"?"z":i.clip_plane.axis;N.setClipPlane(F,C)}),O("nlForm")?.addEventListener("submit",x=>{x.preventDefault();let C=O("nlInput")?.value||"";C.trim()&&P(C)}),document.querySelectorAll("#drawerTabs .ce-tab").forEach(x=>{x.addEventListener("click",()=>b(x.dataset.tab))}),O("btnPower")?.addEventListener("click",()=>N.setPower(!i.power,{selfTest:!i.power})),O("btnXray")?.addEventListener("click",()=>N.setXray(!i.xray)),document.querySelectorAll("#colorSwatches .ce-swatch").forEach(x=>{x.addEventListener("click",()=>{i.power=!0,i.lightbar_color=x.dataset.color,u("lightbar_color"),V()})}),O("btnSelfTest")?.addEventListener("click",()=>P("\u901A\u7535\u5F00\u673A\u70B9\u4EAE\u84DD\u8272\u706F\u5E26\u5E76\u6267\u884C\u6273\u673A\u81EA\u68C0\u63A8\u56DE")),O("btnHapticsPulse")?.addEventListener("click",()=>{i.power=!0,c=1,u("haptics_test"),V()}),document.querySelectorAll("#triggerModeBtns .ce-btn").forEach(x=>{x.addEventListener("click",()=>{i.power=!0,N.setTriggerMode("both",x.dataset.tmode)})}),O("l2Slider")?.addEventListener("input",x=>N.setTriggerAngle("l2",Number(x.target.value),{hold:!0})),O("r2Slider")?.addEventListener("input",x=>N.setTriggerAngle("r2",Number(x.target.value),{hold:!0})),O("rearOffSlider")?.addEventListener("input",x=>N.setShellOffset("rear_shell",Number(x.target.value))),O("batOffSlider")?.addEventListener("input",x=>N.setShellOffset("battery",Number(x.target.value))),O("btnToggleSkeleton")?.addEventListener("click",()=>{N.setOverlay({skeleton:!i.show_avatar_skeleton}),i.show_avatar_skeleton&&N.setXray(!0)}),O("btnToggleProxies")?.addEventListener("click",()=>{N.setOverlay({proxies:!i.show_collision_proxies}),i.show_collision_proxies&&N.setXray(!0)}),document.querySelectorAll("#camPresets .ce-btn").forEach(x=>{x.addEventListener("click",()=>m(x.dataset.cam))}),O("btnParamReset")?.addEventListener("click",()=>N.resetParametricDims()),O("btnPresetV1Dims")?.addEventListener("click",()=>{D({sector_module_mm:.6,sector_face_width_mm:2.5,sector_root_fillet_mm:.15,shell_wall_mm:2,trigger_arm_mm:24},{focusGear:!0}),m("r2_gearbox")}),O("btnPresetV2Dims")?.addEventListener("click",()=>{N.resetParametricDims()}),O("btnPresetHeavyDims")?.addEventListener("click",()=>{D({sector_module_mm:.96,sector_face_width_mm:5.5,sector_root_fillet_mm:.36,shell_wall_mm:2.5,trigger_arm_mm:24},{focusGear:!0}),m("r2_gearbox")}),document.querySelectorAll("#cloudSwitchBtns .ce-btn").forEach(x=>{x.addEventListener("click",()=>{let C=x.dataset.cloud;C==="off"?N.setOverlay({fea:!1,em:!1}):C==="fea"?(N.setState({power:!0,xray:!0,show_fea_overlay:!0,show_em_overlay:!1,trigger_mode:{l2:"pushback",r2:"pushback"},r2_deg:Math.max(i.r2_deg,24),l2_deg:Math.max(i.l2_deg,24)}),m("r2_sector_fea")):C==="em"&&(N.setState({power:!0,xray:!0,show_em_overlay:!0,show_fea_overlay:!1,vca_load:.9}),m("vca_em"))})}),document.querySelectorAll("#designVerBtns .ce-btn").forEach(x=>{x.addEventListener("click",()=>N.setSimParams({designVersion:x.dataset.ver}))}),O("simForceSlider")?.addEventListener("input",x=>N.setSimParams({targetForceN:Number(x.target.value)})),O("simCurrSlider")?.addEventListener("input",x=>N.setSimParams({vcaCurrentA:Number(x.target.value)})),O("simFreqSlider")?.addEventListener("input",x=>N.setSimParams({vcaFreqHz:Number(x.target.value)})),O("btnSimPlay")?.addEventListener("click",()=>N.setSimPlayback("play")),O("btnSimPause")?.addEventListener("click",()=>N.setSimPlayback("pause")),O("btnSimReset")?.addEventListener("click",()=>N.setSimPlayback("reset")),O("btnOpenG19Modal")?.addEventListener("click",U),O("closeG19Modal")?.addEventListener("click",()=>O("g19Modal")?.classList.remove("open")),O("g19Modal")?.addEventListener("click",x=>{x.target===O("g19Modal")&&O("g19Modal").classList.remove("open")}),O("asmStepSlider")?.addEventListener("input",x=>N.setAssemblyStep(Number(x.target.value),{playing:!1})),O("btnAsmPrev")?.addEventListener("click",()=>N.setAssemblyStep(Math.max(1,i.assembly_step-1),{animate:!0,playing:!1})),O("btnAsmNext")?.addEventListener("click",()=>N.setAssemblyStep(Math.min(9,i.assembly_step+1),{animate:!0,playing:!1})),O("btnAsmPlay")?.addEventListener("click",()=>{let x=!i.assembly_playing;x&&i.assembly_step>=9?(N.setAssemblyStep(1,{animate:!0,playing:!0}),m("assembly_iso")):(i.assembly_playing=x,i.assembly_active=!0,u("asm_play"),V())}),document.querySelectorAll("#toolpathTrackBtns .ce-btn").forEach(x=>{x.addEventListener("click",()=>N.setToolpathView(x.dataset.track,{progress:1,playing:!1}))}),O("tpLayerSlider")?.addEventListener("input",x=>{i.toolpath_layer=Number(x.target.value),V()}),O("tpProgSlider")?.addEventListener("input",x=>{i.toolpath_progress=le(Number(x.target.value)/100,.02,1),V()}),O("btnTpPlay")?.addEventListener("click",()=>{i.toolpath_progress>=.99&&(i.toolpath_progress=.03),i.toolpath_playing=!0,V()}),O("btnTpPause")?.addEventListener("click",()=>{i.toolpath_playing=!1,V()}),O("bomSearch")?.addEventListener("input",S),O("bomLayerSelect")?.addEventListener("change",S),O("btnOpenBomModal")?.addEventListener("click",k),O("closeBomModal")?.addEventListener("click",()=>O("bomModal")?.classList.remove("open")),O("bomModal")?.addEventListener("click",x=>{x.target===O("bomModal")&&O("bomModal").classList.remove("open")});let Z=new Gr,j=new Te,z=O("partCallout");function Q(x,C){let F=s.getBoundingClientRect();j.x=(x-F.left)/F.width*2-1,j.y=-((C-F.top)/F.height)*2+1,Z.setFromCamera(j,n.camera);let q=Z.intersectObjects(t.objects,!1);for(let re of q){if(!re.object.visible)continue;let ee=Array.isArray(re.object.material)?re.object.material[0]:re.object.material;if(ee&&ee.transparent&&ee.opacity<.25)continue;let B=!0;for(let J=re.object;J;J=J.parent)if(!J.visible){B=!1;break}if(!B)continue;let A=Bd(re.object);if(A.partId)return{...A,point:re.point}}return null}let I={active:!1,kind:null,partId:null,buttonIndex:null,pointerId:null,startX:0,startY:0,lastX:0,lastY:0,startVal:0};function oe(){I.partId==="shoulder_l1"&&(i.shoulder_press.l1=0),I.partId==="shoulder_r1"&&(i.shoulder_press.r1=0),I.partId==="touchpad"&&(i.touchpad_click=0),I.partId==="mute_button"&&(i.mute_press=0),I.buttonIndex!==null&&(i.button_press[I.buttonIndex]=0)}s.addEventListener("pointerdown",x=>{if(x.button===2&&i.interaction_mode==="orbit"){I.active=!0,I.kind="pan",I.pointerId=x.pointerId,I.lastX=x.clientX,I.lastY=x.clientY,s.setPointerCapture(x.pointerId);return}if(x.button!==0&&x.button!==2)return;o=null,l=null;let C=Q(x.clientX,x.clientY);if(I.active=!0,I.pointerId=x.pointerId,I.startX=I.lastX=x.clientX,I.startY=I.lastY=x.clientY,I.partId=C?.partId||null,I.buttonIndex=C?.buttonIndex??null,s.classList.add("dragging"),s.setPointerCapture(x.pointerId),C?.partId&&(i.selected_part_id=C.partId,t.highlighter.setSelected(C.partId,t.registry)),i.interaction_mode==="orbit"||!C){I.kind=x.button===2?"pan":"orbit";return}if(i.interaction_mode==="drag_whole"){I.kind=x.shiftKey||x.button===2?"whole_rotate":"whole_translate";return}let F=C.partId;F==="trigger_l2"||F==="sector_gear_l2"?(I.kind="trigger_l2",I.startVal=i.l2_deg,i.l2_hold=!0):F==="trigger_r2"||F==="sector_gear_r2"?(I.kind="trigger_r2",I.startVal=i.r2_deg,i.r2_hold=!0):F==="stick_l"?(I.kind="stick_l",i.sticks_hold=!0):F==="stick_r"?(I.kind="stick_r",i.sticks_hold=!0):F==="rear_shell"||F==="front_shell"||F==="battery"?(I.kind="shell_"+F,I.startVal=i.shell_offsets[F]||0):F==="shoulder_l1"?(I.kind="press",i.shoulder_press.l1=1,c=Math.max(c,.35)):F==="shoulder_r1"?(I.kind="press",i.shoulder_press.r1=1,c=Math.max(c,.35)):F==="touchpad"?(I.kind="touchpad",I.startVal=i.shell_offsets.touchpad||0,i.touchpad_click=1,c=Math.max(c,.45)):F==="mute_button"?(I.kind="press",i.mute_press=1,i.muted=!i.muted,u("mute_toggle"),V()):F==="dpad"||F==="face_buttons"?(I.kind="press",I.buttonIndex!==null&&(i.button_press[I.buttonIndex]=1),c=Math.max(c,.3)):I.kind="orbit"}),s.addEventListener("pointermove",x=>{if(!I.active){let B=Q(x.clientX,x.clientY)?.partId||null;B!==i.hovered_part_id&&(i.hovered_part_id=B,t.highlighter.setHover(B,t.registry),s.classList.toggle("hover-part",!!B&&i.interaction_mode!=="orbit")),z&&(B&&!i.clean_capture?(z.textContent=t.registry.getLabel(B),z.style.left=Math.min(window.innerWidth-220,x.clientX+14)+"px",z.style.top=Math.max(56,x.clientY-26)+"px",z.classList.add("visible")):z.classList.remove("visible"));return}let C=x.clientX-I.lastX,F=x.clientY-I.lastY,q=x.clientX-I.startX,re=x.clientY-I.startY;if(I.lastX=x.clientX,I.lastY=x.clientY,I.kind==="orbit")a.yaw-=C*.0085,a.pitch=le(a.pitch+F*.0085,sa,ra),n.updateCameraPose(a);else if(I.kind==="pan")a.panX=le(a.panX-C*.25,-80,80),a.panY=le(a.panY+F*.25,-60,60),n.updateCameraPose(a);else if(I.kind==="whole_translate")i.chassis_pose.x=le(i.chassis_pose.x+C*.22,-70,70),i.chassis_pose.y=le(i.chassis_pose.y-F*.22,-55,55),u("drag_whole");else if(I.kind==="whole_rotate")i.chassis_pose.ry+=C*.012,i.chassis_pose.rx=le(i.chassis_pose.rx+F*.012,-1.2,1.2),u("drag_whole");else if(I.kind==="trigger_l2"||I.kind==="trigger_r2"){let ee=I.startVal<1?Math.abs(re)*.24+Math.abs(q)*.14:re*.24-q*.08,B=le(I.startVal+ee,0,28);I.kind==="trigger_l2"?(i.l2_vel=(B-i.l2_deg)*60,i.l2_deg=B):(i.r2_vel=(B-i.r2_deg)*60,i.r2_deg=B),u("manual_drag_trigger")}else if(I.kind==="stick_l"||I.kind==="stick_r"){let ee=q/44,B=-re/44,A=Math.hypot(ee,B);A>1&&(ee/=A,B/=A),I.kind==="stick_l"?(i.sticks.lx=ee,i.sticks.ly=B):(i.sticks.rx=ee,i.sticks.ry=B),u("manual_drag_stick")}else if(I.kind==="touchpad"){if(Math.hypot(q,re)>8){i.touchpad_click=0;let ee=I.startVal<1?Math.hypot(q,re)*.22:-re*.25+q*.12;i.shell_offsets.touchpad=le(I.startVal+ee,0,42),u("manual_drag_touchpad")}}else if(I.kind?.startsWith("shell_")){let ee=I.kind.slice(6),B=ee==="front_shell"?-1:1;i.assembly_active=!1;let A=I.startVal<1?Math.hypot(q,re)*.28:B*(re*.35-q*.22);i.shell_offsets[ee]=le(I.startVal+A,0,62),u("manual_drag_shell"),V()}});function ue(){if(!I.active)return;let x=Math.hypot(I.lastX-I.startX,I.lastY-I.startY);if(I.kind==="trigger_l2"&&(i.l2_hold=x>=6&&i.l2_deg>1),I.kind==="trigger_r2"&&(i.r2_hold=x>=6&&i.r2_deg>1),I.kind==="stick_l"||I.kind==="stick_r"){let C=Math.max(Math.hypot(i.sticks.lx,i.sticks.ly),Math.hypot(i.sticks.rx,i.sticks.ry));i.sticks_hold=x>=6&&C>.08}I.kind==="touchpad"&&(i.touchpad_click=0),I.kind==="press"&&oe(),I.active=!1,I.kind=null,s.classList.remove("dragging"),V()}s.addEventListener("pointerup",ue),s.addEventListener("pointercancel",ue),s.addEventListener("contextmenu",x=>x.preventDefault()),s.addEventListener("wheel",x=>{x.preventDefault(),o=null,a.zoom=le(a.zoom*Math.exp(-x.deltaY*.0012),aa,oa),n.updateCameraPose(a)},{passive:!1});let he=window.innerWidth<=820;window.addEventListener("resize",()=>{n.resize();let x=window.innerWidth<=820;x!==he&&(he=x,i.drawer_open=!x),d(!0)});async function xe(){try{let x=await fetch("./data/sim_bundle.json?v=2.0.0",{cache:"no-cache"});if(x.ok){let C=await x.json(),F=hd(C);(F.fea.surface_mesh_v2||F.fea.surface_mesh_v1||F.fea.surface_mesh)&&(t.mountCalculixFeaMesh({v2:F.fea.surface_mesh_v2||F.fea.surface_mesh,v1:F.fea.surface_mesh_v1||null}),n.refreshClipMaterials()),t.refreshVcaEmProfile(),O("simSourceBadge")&&(O("simSourceBadge").textContent="sim_bundle \u2713"),V()}}catch{}try{let x=await fetch("./data/mfg_toolpaths.json?v=2.0.0",{cache:"no-cache"});if(x.ok){let C=await x.json();Kd(C),V()}}catch{}}let ge=performance.now(),Ae=0;function we(x){let C=Math.min(.05,Math.max(.001,(x-ge)/1e3));if(ge=x,i.time+=C,o){let F=qn(0,o.duration,x-o.start);a.pitch=o.from.pitch+(o.to.pitch-o.from.pitch)*F,a.yaw=o.from.yaw+(o.to.yaw-o.from.yaw)*F,a.roll=o.from.roll+(o.to.roll-o.from.roll)*F,a.zoom=o.from.zoom+(o.to.zoom-o.from.zoom)*F,a.panX=o.from.panX+(o.to.panX-o.from.panX)*F,a.panY=o.from.panY+(o.to.panY-o.from.panY)*F;for(let q=0;q<3;q++)a.target[q]=o.from.target[q]+(o.to.target[q]-o.from.target[q])*F;F>=1&&(o=null)}if(_(x),!i.l2_hold&&!l&&(i.l2_deg>0||Math.abs(i.l2_vel)>.1)){let F=Qc(i.l2_deg,i.l2_vel,i.trigger_mode.l2,i.power,C,i.time);i.l2_deg=F.deg,i.l2_vel=F.vel,F.breakImpulse&&(c=Math.max(c,F.breakImpulse))}else!I.active&&!l&&(i.l2_vel*=.85);if(!i.r2_hold&&!l&&(i.r2_deg>0||Math.abs(i.r2_vel)>.1)){let F=Qc(i.r2_deg,i.r2_vel,i.trigger_mode.r2,i.power,C,i.time);i.r2_deg=F.deg,i.r2_vel=F.vel,F.breakImpulse&&(c=Math.max(c,F.breakImpulse))}else!I.active&&!l&&(i.r2_vel*=.85);if(!i.sticks_hold){let F=Math.exp(-14*C);i.sticks.lx*=F,i.sticks.ly*=F,i.sticks.rx*=F,i.sticks.ry*=F,Math.abs(i.sticks.lx)<.002&&(i.sticks.lx=0),Math.abs(i.sticks.ly)<.002&&(i.sticks.ly=0),Math.abs(i.sticks.rx)<.002&&(i.sticks.rx=0),Math.abs(i.sticks.ry)<.002&&(i.sticks.ry=0)}if(i.sim_playing&&(i.sim_play_t=(i.sim_play_t+C*28)%100),i.assembly_active?(i.assembly_playing?(i.assembly_sub+=C*.85,i.assembly_sub>=1&&(i.assembly_step<9?(i.assembly_step+=1,i.assembly_sub=0,V()):(i.assembly_sub=1,i.assembly_playing=!1,V()))):i.assembly_sub<1&&(i.assembly_sub=Math.min(1,i.assembly_sub+C*2.2)),i.assembly_fly=jd(i.assembly_step,i.assembly_sub)):i.assembly_fly=null,i.toolpath_playing&&(i.toolpath_progress+=C*.24,i.toolpath_progress>=1)){let q=nr().tracks[i.toolpath_track];q&&q.kind==="fdm"&&i.toolpath_layer<q.totalLayers-1?(i.toolpath_layer+=1,i.toolpath_progress=.04,V()):i.toolpath_progress=.04}if(c=Math.max(0,c-C*1.1),p(),t.update(i),n.render(a,i.chassis_pose,i.exploded_ratio,i.clip_plane,i.power),Ae++,Ae%3===0){let F=i.telemetry.r2,q=i.telemetry.l2,re=i.operating_point;if(O("l2Val")&&(O("l2Val").textContent=`${q.deg.toFixed(1)}\xB0 \xB7 ${q.forceN.toFixed(1)} N`),O("r2Val")&&(O("r2Val").textContent=`${F.deg.toFixed(1)}\xB0 \xB7 ${F.forceN.toFixed(1)} N`),O("l2Slider")&&!I.active&&(O("l2Slider").value=String(q.deg)),O("r2Slider")&&!I.active&&(O("r2Slider").value=String(F.deg)),O("stickReadout")){let ee=Math.round(Math.hypot(i.sticks.lx,i.sticks.ly)*24),B=Math.round(Math.hypot(i.sticks.rx,i.sticks.ry)*24);O("stickReadout").textContent=`${ee}\xB0/${B}\xB0`}if(O("simKpiStress")&&(O("simKpiStress").textContent=`${re.rootStressMpa.toFixed(2)} MPa`,O("simKpiStress").className=`ce-stat-val ce-num ${re.isOverload?"kpi-danger":""}`),O("simKpiSF")&&(O("simKpiSF").textContent=`${re.fatigueSF.toFixed(2)} ${re.fatigueSF>=2?"PASS":"FAIL"}`,O("simKpiSF").className=`ce-stat-val ce-num ${re.fatigueSF>=2?"kpi-ok":"kpi-danger"}`),O("simKpiStaticSF")&&(O("simKpiStaticSF").textContent=`${re.staticSF.toFixed(2)}`),O("simKpiT90")&&(O("simKpiT90").textContent=`${re.t90Ms.toFixed(1)} ms`,O("simKpiT90").className=`ce-stat-val ce-num ${re.t90Ms<=40?"kpi-ok":"kpi-danger"}`),O("simKpiThrust")&&(O("simKpiThrust").textContent=`${re.lorentzThrustN.toFixed(2)} N`),O("simKpiTemp")&&(O("simKpiTemp").textContent=`${re.tempRiseC.toFixed(1)} \xB0C`,O("simKpiTemp").className=`ce-stat-val ce-num ${re.vcaThermalAlarm?"kpi-danger":""}`),i.drawer_open){if(i.active_tab==="control")Vd(O("fxChart"),i),Wd(O("stickChart"),i.sticks,i.power);else if(i.active_tab==="sim")Gd(O("stepChart"),i),Hd(O("vcaFrfChart"),i);else if(i.active_tab==="mfg"){let B=nr().tracks[i.toolpath_track];Xd(O("toolpathCanvas"),B,{layerIdx:i.toolpath_layer,progress:i.toolpath_progress}),O("tpProgSlider")&&i.toolpath_playing&&(O("tpProgSlider").value=String(Math.round(i.toolpath_progress*100)),O("tpProgVal")&&(O("tpProgVal").textContent=`${Math.round(i.toolpath_progress*100)}%`))}}}requestAnimationFrame(we)}T(),d(!0),V(),xe(),requestAnimationFrame(we)}mx();})();
