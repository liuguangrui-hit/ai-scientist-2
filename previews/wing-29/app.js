var Nl=0,Sc=1,Fl=2;var fr=1,Ol=2,Ln=3,Vn=0,Bt=1,it=2,qn=0,Ei=1,bc=2,Tc=3,wc=4,Bl=5,oi=100,Hl=101,zl=102,Gl=103,kl=104,Vl=200,Wl=201,Xl=202,ql=203,Jr=204,Kr=205,Yl=206,$l=207,Zl=208,Jl=209,Kl=210,Ql=211,jl=212,eh=213,th=214,To=0,wo=1,Ao=2,Si=3,Ro=4,Co=5,Io=6,Po=7,Lo=0,nh=1,ih=2,Yn=0,sh=1,rh=2,oh=3,Do=4,ah=5,ch=6,lh=7;var Ac=300,Li=301,Di=302,Uo=303,No=304,pr=306,is=1e3,Rn=1001,Qr=1002,$t=1003,hh=1004;var mr=1005;var Zt=1006,Fo=1007;var ui=1008;var Tn=1009,Rc=1010,Cc=1011,fs=1012,Oo=1013,di=1014,wn=1015,ps=1016,Bo=1017,Ho=1018,ms=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,It=1023,ss=1026,gs=1027,zo=1028,Go=1029,Uc=1030,ko=1031;var Vo=1033,gr=33776,_r=33777,xr=33778,yr=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,$o=36196,Zo=37492,Jo=37496,Ko=37808,Qo=37809,jo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,ca=37819,la=37820,ha=37821,ua=36492,da=36494,fa=36495,pa=36283,ma=36284,ga=36285,_a=36286;var Hs=2300,jr=2301,Zr=2302,uc=2400,dc=2401,fc=2402;var uh=3200,dh=3201;var xa=0,fh=1,$n="",vt="srgb",bi="srgb-linear",zs="linear",ht="srgb";var Mi=7680;var pc=519,ph=512,mh=513,gh=514,Nc=515,_h=516,xh=517,yh=518,vh=519,mc=35044,ya=35048;var Fc="300 es",Mn=2e3,Gs=2001;var Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,eo=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Wu(i,e){return(i%e+e)%e}function Ba(i,e,t){return(1-t)*i+t*e}function Rs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==f||c!==p||h!==m){let g=1-a,d=l*f+c*p+h*m+u*_,M=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let A=Math.sqrt(S),T=Math.atan2(A,d*M);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let x=a*M;if(l=l*g+f*x,c=c*g+p*x,h=h*g+m*x,u=u*g+_*x,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*p-c*f,e[t+1]=l*m+h*f+c*u-a*p,e[t+2]=c*m+h*p+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new L,ll=new Jt,je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],_=s[0],g=s[3],d=s[6],M=s[1],S=s[4],x=s[7],A=s[2],T=s[5],D=s[8];return r[0]=o*_+a*M+l*A,r[3]=o*g+a*S+l*T,r[6]=o*d+a*x+l*D,r[1]=c*_+h*M+u*A,r[4]=c*g+h*S+u*T,r[7]=c*d+h*x+u*D,r[2]=f*_+p*M+m*A,r[5]=f*g+p*S+m*T,r[8]=f*d+p*x+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,m=t*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new je;function Oc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){let i=ks("canvas");return i.style.display="block",i}var hl={};function rs(i){i in hl||(hl[i]=!0,console.warn(i))}function Eh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ul=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:zs,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var ot=Xu();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=ks("canvas")),Vi.width=e.width,Vi.height=e.height;let s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yu=0,ka=new L,Kt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Zt,o=ui,a=It,l=Tn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=_s(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Ac;Kt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(p+1)/2,A=(d+1)/2,T=(h+f)/4,D=(u+_)/4,N=(m+g)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=D/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=D/r,s=N/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Rr.subVectors(this.max,Cs),Wi.subVectors(e.a,Cs),Xi.subVectors(e.b,Cs),qi.subVectors(e.c,Cs),jn.subVectors(Xi,Wi),ei.subVectors(qi,Xi),_i.subVectors(Wi,qi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-_i.z,_i.y,jn.z,0,-jn.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!Va(t,Wi,Xi,qi,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Wi,Xi,qi,Rr))?!1:(Cr.crossVectors(jn,ei),t=[Cr.x,Cr.y,Cr.z],Va(t,Wi,Xi,qi,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new L,new L,new L,new L,new L,new L,new L,new L],xn=new L,Ar=new Pn,Wi=new L,Xi=new L,qi=new L,jn=new L,ei=new L,_i=new L,Cs=new L,Rr=new L,Cr=new L,xi=new L;function Va(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $u=new Pn,Is=new L,Wa=new L,ai=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Wa)),this.expandByPoint(Is.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bn=new L,Xa=new L,Ir=new L,ti=new L,qa=new L,Pr=new L,Ya=new L,so=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xa.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(Xa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=ti.dot(this.direction),l=-ti.dot(Ir),c=ti.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(Ir,f),p}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){qa.subVectors(t,e),Pr.subVectors(n,e),Ya.crossVectors(qa,Pr);let o=this.direction.dot(Ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,e);let l=a*this.direction.dot(Pr.crossVectors(ti,Pr));if(l<0)return null;let c=a*this.direction.dot(qa.cross(ti));if(c<0||l+c>o)return null;let h=-a*ti.dot(Ya);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,m,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,m,_,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,m=c*h,_=c*u;t[0]=f+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,m=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=m*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ju)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ni.crossVectors(n,sn),ni.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ni.crossVectors(n,sn)),ni.normalize(),Lr.crossVectors(sn,ni),s[0]=ni.x,s[4]=Lr.x,s[8]=sn.x,s[1]=ni.y,s[5]=Lr.y,s[9]=sn.y,s[2]=ni.z,s[6]=Lr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],_=n[6],g=n[10],d=n[14],M=n[3],S=n[7],x=n[11],A=n[15],T=s[0],D=s[4],N=s[8],E=s[12],y=s[1],P=s[5],C=s[9],w=s[13],F=s[2],B=s[6],H=s[10],W=s[14],O=s[3],J=s[7],ie=s[11],ce=s[15];return r[0]=o*T+a*y+l*F+c*O,r[4]=o*D+a*P+l*B+c*J,r[8]=o*N+a*C+l*H+c*ie,r[12]=o*E+a*w+l*W+c*ce,r[1]=h*T+u*y+f*F+p*O,r[5]=h*D+u*P+f*B+p*J,r[9]=h*N+u*C+f*H+p*ie,r[13]=h*E+u*w+f*W+p*ce,r[2]=m*T+_*y+g*F+d*O,r[6]=m*D+_*P+g*B+d*J,r[10]=m*N+_*C+g*H+d*ie,r[14]=m*E+_*w+g*W+d*ce,r[3]=M*T+S*y+x*F+A*O,r[7]=M*D+S*P+x*B+A*J,r[11]=M*N+S*C+x*H+A*ie,r[15]=M*E+S*w+x*W+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],m=e[3],_=e[7],g=e[11],d=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+_*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+g*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],m=e[12],_=e[13],g=e[14],d=e[15],M=u*g*c-_*f*c+_*l*p-a*g*p-u*l*d+a*f*d,S=m*f*c-h*g*c-m*l*p+o*g*p+h*l*d-o*f*d,x=h*_*c-m*u*c+m*a*p-o*_*p-h*a*d+o*u*d,A=m*u*l-h*_*l-m*a*f+o*_*f+h*a*g-o*u*g,T=t*M+n*S+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=M*D,e[1]=(_*f*r-u*g*r-_*s*p+n*g*p+u*s*d-n*f*d)*D,e[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*d+n*l*d)*D,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*D,e[4]=S*D,e[5]=(h*g*r-m*f*r+m*s*p-t*g*p-h*s*d+t*f*d)*D,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*d-t*l*d)*D,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*D,e[8]=x*D,e[9]=(m*u*r-h*_*r-m*n*p+t*_*p+h*n*d-t*u*d)*D,e[10]=(o*_*r-m*a*r+m*n*c-t*_*c-o*n*d+t*a*d)*D,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*D,e[12]=A*D,e[13]=(h*_*s-m*u*s+m*n*f-t*_*f-h*n*g+t*u*g)*D,e[14]=(m*a*s-o*_*s-m*n*l+t*_*l+o*n*g-t*a*g)*D,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,m=r*u,_=o*h,g=o*u,d=a*u,M=l*c,S=l*h,x=l*u,A=n.x,T=n.y,D=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+x)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+S)*D,s[9]=(g-M)*D,s[10]=(1-(f+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let c=1/r,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Mn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Gs)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Mn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Gs)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new L,yn=new at,Zu=new L(0,0,0),Ju=new L(1,1,1),ni=new L,Lr=new L,sn=new L,fl=new at,pl=new Jt,Qt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ku=0,ml=new L,$i=new Jt,Hn=new at,Dr=new L,Ps=new L,Qu=new L,ju=new Jt,gl=new L(1,0,0),_l=new L(0,1,0),xl=new L(0,0,1),yl={type:"added"},ed={type:"removed"},Zi={type:"childadded",child:null},$a={type:"childremoved",child:null},bt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Qt,n=new Jt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new je}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ps,Dr,this.up):Hn.lookAt(Dr,Ps,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Hn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new L,zn=new L,Za=new L,Gn=new L,Ji=new L,Ki=new L,vl=new L,Ja=new L,Ka=new L,Qa=new L,ja=new lt,ec=new lt,tc=new lt,ri=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),zn.subVectors(n,t),Za.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(zn),l=vn.dot(Za),c=zn.dot(zn),h=zn.dot(Za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ja.setScalar(0),ec.setScalar(0),tc.setScalar(0),ja.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,n),tc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),zn.subVectors(e,t),vn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),vn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),Ki.subVectors(r,n),Ja.subVectors(e,n);let l=Ji.dot(Ja),c=Ki.dot(Ja);if(l<=0&&c<=0)return t.copy(n);Ka.subVectors(e,s);let h=Ji.dot(Ka),u=Ki.dot(Ka);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ji,o);Qa.subVectors(e,r);let p=Ji.dot(Qa),m=Ki.dot(Qa);if(m>=0&&p<=m)return t.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ki,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return vl.subVectors(r,s),a=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(vl,a);let d=1/(g+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(Ji,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Wu(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nc(o,r,e+1/3),this.g=nc(o,r,e),this.b=nc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ot.workingToColorSpace(zt.copy(this),e),Math.round(tt(zt.r*255,0,255))*65536+Math.round(tt(zt.g*255,0,255))*256+Math.round(tt(zt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=vt){ot.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Ur);let n=Ba(ii.h,Ur.h,t),s=Ba(ii.s,Ur.s,t),r=Ba(ii.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ke;Ke.NAMES=Sh;var td=0,Xn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Ei,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Kr,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new L,Nr=new Te,nd=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mc&&(e.usage=this.usage),e}};var Xs=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=0,dn=new at,ic=new bt,Qi=new L,rn=new Pn,Ls=new Pn,Ft=new L,ft=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oc(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(rn.min,Ls.min),rn.expandByPoint(Ft),Ft.addVectors(rn.max,Ls.max),rn.expandByPoint(Ft)):(rn.expandByPoint(Ls.min),rn.expandByPoint(Ls.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ft.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(e,c),Ft.add(Qi)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new L,l[N]=new L;let c=new L,h=new L,u=new L,f=new Te,p=new Te,m=new Te,_=new L,g=new L;function d(N,E,y){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(P),a[N].add(_),a[E].add(_),a[y].add(_),l[N].add(g),l[E].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,E=M.length;N<E;++N){let y=M[N],P=y.start,C=y.count;for(let w=P,F=P+C;w<F;w+=3)d(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let S=new L,x=new L,A=new L,T=new L;function D(N){A.fromBufferAttribute(s,N),T.copy(A);let E=a[N];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(T,E);let P=x.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,P)}for(let N=0,E=M.length;N<E;++N){let y=M[N],P=y.start,C=y.count;for(let w=P,F=P+C;w<F;w+=3)D(e.getX(w+0)),D(e.getX(w+1)),D(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=new at,yi=new so,Fr=new ai,El=new L,Or=new L,Br=new L,Hr=new L,sc=new L,zr=new L,Sl=new L,Gr=new L,V=class extends bt{constructor(e=new ft,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(sc.fromBufferAttribute(u,e),o?zr.addScaledVector(sc,h):zr.addScaledVector(sc.sub(t),h))}t.add(zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Fr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Fr,El)===null||yi.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(Ml.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Ml),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,A=S;x<A;x+=3){let T=a.getX(x),D=a.getX(x+1),N=a.getX(x+2);s=kr(this,d,e,n,c,h,u,T,D,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let M=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=kr(this,o,e,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,A=S;x<A;x+=3){let T=x,D=x+1,N=x+2;s=kr(this,d,e,n,c,h,u,T,D,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let M=g,S=g+1,x=g+2;s=kr(this,o,e,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function sd(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function kr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,Br),i.getVertexPosition(c,Hr);let h=sd(i,e,t,n,Or,Br,Hr,Sl);if(h){let u=new L;ri.getBarycoord(Sl,Or,Br,Hr,u),s&&(h.uv=ri.getInterpolatedAttribute(s,a,l,c,u,new Te)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,l,c,u,new Te)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ri.getNormal(Or,Br,Hr,f.normal),h.face=f,h.barycoord=u}return h}var Qe=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(_,g,d,M,S,x,A,T,D,N,E){let y=x/D,P=A/N,C=x/2,w=A/2,F=T/2,B=D+1,H=N+1,W=0,O=0,J=new L;for(let ie=0;ie<H;ie++){let ce=ie*P-w;for(let le=0;le<B;le++){let Ae=le*y-C;J[_]=Ae*M,J[g]=ce*S,J[d]=F,c.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[d]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(le/D),u.push(1-ie/N),W+=1}}for(let ie=0;ie<N;ie++)for(let ce=0;ce<D;ce++){let le=f+ce+B*ie,Ae=f+ce+B*(ie+1),ze=f+(ce+1)+B*(ie+1),Re=f+(ce+1)+B*ie;l.push(le,Ae,Re),l.push(Ae,ze,Re),O+=6}a.addGroup(p,O,E),p+=O,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var bh={clone:Ui,merge:Vt},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ys=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new L,bl=new Te,Tl=new Te,Ot=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,bl,Tl),t.subVectors(Tl,bl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,es=1,ro=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ji,es,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ji,es,e,t);r.layers=this.layers,this.add(r);let o=new Ot(ji,es,e,t);o.layers=this.layers,this.add(o);let a=new Ot(ji,es,e,t);a.layers=this.layers,this.add(a);let l=new Ot(ji,es,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$s=class extends Kt{constructor(e=[],t=Li,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:qn});r.uniforms.tEquirect.value=t;let o=new V(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Zt),new ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ne=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ti=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var fn=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=$t,h=$t,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new at,wl=new at,Vr=[],Al=new Pn,ld=new at,Ds=new V,Us=new ai,pn=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Al.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Al)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Us.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),wl.multiplyMatrices(n,ts),Ds.matrixWorld=wl,Ds.raycast(e,Vr);for(let o=0,a=Vr.length;o<a;o++){let l=Vr[o];l.instanceId=r,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fn(new Float32Array(s*this.count),s,this.count,zo,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rc=new L,hd=new L,ud=new je,An=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rc.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new ai,dd=new Te(.5,.5),Wr=new L,cs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],_=r[9],g=r[10],d=r[11],M=r[12],S=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,d-m,A-M).normalize(),s[1].setComponents(c+o,p+h,d+m,A+M).normalize(),s[2].setComponents(c+a,p+u,d+_,A+S).normalize(),s[3].setComponents(c-a,p-u,d-_,A-S).normalize(),n)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,p-f,d-g,A-x).normalize();else if(s[4].setComponents(c-l,p-f,d-g,A-x).normalize(),t===Mn)s[5].setComponents(c+l,p+f,d+g,A+x).normalize();else if(t===Gs)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);let t=dd.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Js=class extends Kt{constructor(e,t,n=di,s,r,o,a=$t,l=$t,c,h=ss,u=1){if(h!==ss&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ks=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wi=class i extends ft{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,m=n*2+r,_=s+1,g=new L,d=new L;for(let M=0;M<=m;M++){let S=0,x=0,A=0,T=0;if(M<=n){let E=M/n,y=E*Math.PI/2;x=-h-e*Math.cos(y),A=e*Math.sin(y),T=-e*Math.cos(y),S=E*u}else if(M<=n+r){let E=(M-n)/r;x=-h+E*t,A=e,T=0,S=u+E*f}else{let E=(M-n-r)/n,y=E*Math.PI/2;x=h+e*Math.sin(y),A=e*Math.cos(y),T=e*Math.sin(y),S=u+f+E*u}let D=Math.max(0,Math.min(1,S/p)),N=0;M===0?N=.5/s:M===m&&(N=-.5/s);for(let E=0;E<=s;E++){let y=E/s,P=y*Math.PI*2,C=Math.sin(P),w=Math.cos(P);d.x=-A*w,d.y=x,d.z=A*C,a.push(d.x,d.y,d.z),g.set(-A*w,T,A*C),g.normalize(),l.push(g.x,g.y,g.z),c.push(y+N,D)}if(M>0){let E=(M-1)*_;for(let y=0;y<s;y++){let P=E+y,C=E+y+1,w=M*_+y,F=M*_+y+1;o.push(P,C,w),o.push(C,F,w)}}}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sn=class i extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,_=[],g=n/2,d=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function M(){let x=new L,A=new L,T=0,D=(t-e)/n;for(let N=0;N<=r;N++){let E=[],y=N/r,P=y*(t-e)+e;for(let C=0;C<=s;C++){let w=C/s,F=w*l+a,B=Math.sin(F),H=Math.cos(F);A.x=P*B,A.y=-y*n+g,A.z=P*H,u.push(A.x,A.y,A.z),x.set(B,D,H).normalize(),f.push(x.x,x.y,x.z),p.push(w,1-y),E.push(m++)}_.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){let y=_[E][N],P=_[E+1][N],C=_[E+1][N+1],w=_[E][N+1];(e>0||E!==0)&&(h.push(y,P,w),T+=3),(t>0||E!==r-1)&&(h.push(P,C,w),T+=3)}c.addGroup(d,T,0),d+=T}function S(x){let A=m,T=new Te,D=new L,N=0,E=x===!0?e:t,y=x===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*y,0),f.push(0,y,0),p.push(.5,.5),m++;let P=m;for(let C=0;C<=s;C++){let F=C/s*l+a,B=Math.cos(F),H=Math.sin(F);D.x=E*H,D.y=g*y,D.z=E*B,u.push(D.x,D.y,D.z),f.push(0,y,0),T.x=B*.5+.5,T.y=H*.5*y+.5,p.push(T.x,T.y),m++}for(let C=0;C<s;C++){let w=A+C,F=P+C;x===!0?h.push(F,F+1,w):h.push(F+1,F,w),N+=3}c.addGroup(d,N,x===!0?1:2),d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ci=class i extends qe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new at;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends ls{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xr=new L,oc=new Hc,ac=new Hc,cc=new Hc,Ai=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),c=Xr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),ac.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),cc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ac.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oc.calc(l),ac.calc(l),cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function fd(i,e){let t=1-i;return t*t*e}function pd(i,e){return 2*(1-i)*i*e}function md(i,e){return i*i*e}function Os(i,e,t,n){return fd(i,e)+pd(i,t)+md(i,n)}function gd(i,e){let t=1-i;return t*t*t*e}function _d(i,e){let t=1-i;return 3*t*t*i*e}function xd(i,e){return 3*(1-i)*i*i*e}function yd(i,e){return i*i*i*e}function Bs(i,e,t,n,s){return gd(i,e)+_d(i,t)+xd(i,n)+yd(i,s)}var Qs=class extends on{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(e,s.x,r.x,o.x,a.x),Bs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends on{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(e,s.x,r.x,o.x,a.x),Bs(e,s.y,r.y,o.y,a.y),Bs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends on{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends on{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends on{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,s.x,r.x,o.x),Os(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ri=class extends on{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,s.x,r.x,o.x),Os(e,s.y,r.y,o.y),Os(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Rl(a,l.x,c.x,h.x,u.x),Rl(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:Ai,CubicBezierCurve:Qs,CubicBezierCurve3:co,EllipseCurve:ls,LineCurve:js,LineCurve3:lo,QuadraticBezierCurve:er,QuadraticBezierCurve3:Ri,SplineCurve:tr}),ho=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gc[s.type]().fromJSON(s))}return this}},nr=class extends ho{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new js(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new er(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qs(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ls(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Et=class extends nr{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new nr().fromJSON(s))}return this}};function vd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Th(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Td(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let p=i[f],m=i[f+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ir(r,o,t,a,l,c,0),o}function Th(i,e,t,n,s){let r;if(s===Fd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cl(o/n|0,i[o],i[o+1],r);return r&&hs(r,r.next)&&(rr(r),r=r.next),r}function Ci(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hs(t,t.next)||Mt(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Id(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ed(i,n,s,r):Md(i)){e.push(l.i,i.i,c.i),rr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sd(Ci(i),e),ir(i,e,t,n,s,r,2)):o===2&&bd(i,e,t,n,s,r):ir(Ci(i),e,t,n,s,r,1);break}}}function Md(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Fs(s,a,r,l,o,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ed(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),d=_c(p,m,e,t,n),M=_c(_,g,e,t,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=d&&x&&x.z<=M;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Fs(a,h,l,u,c,f,S.x,S.y)&&Mt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Fs(a,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Fs(a,h,l,u,c,f,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Fs(a,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hs(n,s)&&Ah(n,t,t.next,s)&&sr(n,s)&&sr(s,n)&&(e.push(n.i,t.i,s.i),rr(t),rr(t.next),t=i=s),t=t.next}while(t!==i);return Ci(t)}function bd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dd(o,a)){let l=Rh(o,a);o=Ci(o,o.next),l=Ci(l,l.next),ir(o,e,t,n,s,r,0),ir(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Td(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Th(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ld(c))}s.sort(wd);for(let r=0;r<s.length;r++)t=Ad(s[r],t);return t}function wd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ad(i,e){let t=Rd(i,e);if(!t)return e;let n=Rh(t,i);return Ci(n,n.next),Ci(t,t.next)}function Rd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(hs(i,t))return t;do{if(hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);sr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Cd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Cd(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function Id(i,e,t,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pd(s)}function Pd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ld(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wh(i,e,t,n,s,r,o,a)}function Dd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ud(i,e)&&(sr(i,e)&&sr(e,i)&&Nd(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||hs(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hs(i,e){return i.x===e.x&&i.y===e.y}function Ah(i,e,t,n){let s=Yr(Mt(i,e,t)),r=Yr(Mt(i,e,n)),o=Yr(Mt(t,n,i)),a=Yr(Mt(t,n,e));return!!(s!==r&&o!==a||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||o===0&&qr(t,i,n)||a===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function Ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ah(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function Nd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rh(i,e){let t=xc(i.i,i.x,i.y),n=xc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cl(i,e,t,n){let s=xc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yc=class{static triangulate(e,t,n=2){return vd(e,t,n)}},Cn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Il(e),Pl(n,e);let o=e.length;t.forEach(Il);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Pl(n,t[l]);let a=yc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Il(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var an=class i extends ft{constructor(e=new Et([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Od,S,x=!1,A,T,D,N;d&&(S=d.getSpacedPoints(h),x=!0,f=!1,A=d.computeFrenetFrames(h,!1),T=new L,D=new L,N=new L),f||(g=0,p=0,m=0,_=0);let E=a.extractPoints(c),y=E.shape,P=E.holes;if(!Cn.isClockWise(y)){y=y.reverse();for(let ae=0,re=P.length;ae<re;ae++){let te=P[ae];Cn.isClockWise(te)&&(P[ae]=te.reverse())}}function w(ae){let te=10000000000000001e-36,K=ae[0];for(let Ee=1;Ee<=ae.length;Ee++){let fe=Ee%ae.length,Se=ae[fe],Ve=Se.x-K.x,We=Se.y-K.y,R=Ve*Ve+We*We,v=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(K.x),Math.abs(K.y)),z=te*v*v;if(R<=z){ae.splice(fe,1),Ee--;continue}K=Se}}w(y),P.forEach(w);let F=P.length,B=y;for(let ae=0;ae<F;ae++){let re=P[ae];y=y.concat(re)}function H(ae,re,te){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(re,te)}let W=y.length;function O(ae,re,te){let K,Ee,fe,Se=ae.x-re.x,Ve=ae.y-re.y,We=te.x-ae.x,R=te.y-ae.y,v=Se*Se+Ve*Ve,z=Se*R-Ve*We;if(Math.abs(z)>Number.EPSILON){let Q=Math.sqrt(v),de=Math.sqrt(We*We+R*R),se=re.x-Ve/Q,De=re.y+Se/Q,be=te.x-R/de,Be=te.y+We/de,Oe=((be-se)*R-(Be-De)*We)/(Se*R-Ve*We);K=se+Se*Oe-ae.x,Ee=De+Ve*Oe-ae.y;let ve=K*K+Ee*Ee;if(ve<=2)return new Te(K,Ee);fe=Math.sqrt(ve/2)}else{let Q=!1;Se>Number.EPSILON?We>Number.EPSILON&&(Q=!0):Se<-Number.EPSILON?We<-Number.EPSILON&&(Q=!0):Math.sign(Ve)===Math.sign(R)&&(Q=!0),Q?(K=-Ve,Ee=Se,fe=Math.sqrt(v)):(K=Se,Ee=Ve,fe=Math.sqrt(v/2))}return new Te(K/fe,Ee/fe)}let J=[];for(let ae=0,re=B.length,te=re-1,K=ae+1;ae<re;ae++,te++,K++)te===re&&(te=0),K===re&&(K=0),J[ae]=O(B[ae],B[te],B[K]);let ie=[],ce,le=J.concat();for(let ae=0,re=F;ae<re;ae++){let te=P[ae];ce=[];for(let K=0,Ee=te.length,fe=Ee-1,Se=K+1;K<Ee;K++,fe++,Se++)fe===Ee&&(fe=0),Se===Ee&&(Se=0),ce[K]=O(te[K],te[fe],te[Se]);ie.push(ce),le=le.concat(ce)}let Ae;if(g===0)Ae=Cn.triangulateShape(B,P);else{let ae=[],re=[];for(let te=0;te<g;te++){let K=te/g,Ee=p*Math.cos(K*Math.PI/2),fe=m*Math.sin(K*Math.PI/2)+_;for(let Se=0,Ve=B.length;Se<Ve;Se++){let We=H(B[Se],J[Se],fe);Ie(We.x,We.y,-Ee),K===0&&ae.push(We)}for(let Se=0,Ve=F;Se<Ve;Se++){let We=P[Se];ce=ie[Se];let R=[];for(let v=0,z=We.length;v<z;v++){let Q=H(We[v],ce[v],fe);Ie(Q.x,Q.y,-Ee),K===0&&R.push(Q)}K===0&&re.push(R)}}Ae=Cn.triangulateShape(ae,re)}let ze=Ae.length,Re=m+_;for(let ae=0;ae<W;ae++){let re=f?H(y[ae],le[ae],Re):y[ae];x?(D.copy(A.normals[0]).multiplyScalar(re.x),T.copy(A.binormals[0]).multiplyScalar(re.y),N.copy(S[0]).add(D).add(T),Ie(N.x,N.y,N.z)):Ie(re.x,re.y,0)}for(let ae=1;ae<=h;ae++)for(let re=0;re<W;re++){let te=f?H(y[re],le[re],Re):y[re];x?(D.copy(A.normals[ae]).multiplyScalar(te.x),T.copy(A.binormals[ae]).multiplyScalar(te.y),N.copy(S[ae]).add(D).add(T),Ie(N.x,N.y,N.z)):Ie(te.x,te.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let re=ae/g,te=p*Math.cos(re*Math.PI/2),K=m*Math.sin(re*Math.PI/2)+_;for(let Ee=0,fe=B.length;Ee<fe;Ee++){let Se=H(B[Ee],J[Ee],K);Ie(Se.x,Se.y,u+te)}for(let Ee=0,fe=P.length;Ee<fe;Ee++){let Se=P[Ee];ce=ie[Ee];for(let Ve=0,We=Se.length;Ve<We;Ve++){let R=H(Se[Ve],ce[Ve],K);x?Ie(R.x,R.y+S[h-1].y,S[h-1].x+te):Ie(R.x,R.y,u+te)}}}X(),Z();function X(){let ae=s.length/3;if(f){let re=0,te=W*re;for(let K=0;K<ze;K++){let Ee=Ae[K];ye(Ee[2]+te,Ee[1]+te,Ee[0]+te)}re=h+g*2,te=W*re;for(let K=0;K<ze;K++){let Ee=Ae[K];ye(Ee[0]+te,Ee[1]+te,Ee[2]+te)}}else{for(let re=0;re<ze;re++){let te=Ae[re];ye(te[2],te[1],te[0])}for(let re=0;re<ze;re++){let te=Ae[re];ye(te[0]+W*h,te[1]+W*h,te[2]+W*h)}}n.addGroup(ae,s.length/3-ae,0)}function Z(){let ae=s.length/3,re=0;pe(B,re),re+=B.length;for(let te=0,K=P.length;te<K;te++){let Ee=P[te];pe(Ee,re),re+=Ee.length}n.addGroup(ae,s.length/3-ae,1)}function pe(ae,re){let te=ae.length;for(;--te>=0;){let K=te,Ee=te-1;Ee<0&&(Ee=ae.length-1);for(let fe=0,Se=h+g*2;fe<Se;fe++){let Ve=W*fe,We=W*(fe+1),R=re+K+Ve,v=re+Ee+Ve,z=re+Ee+We,Q=re+K+We;ee(R,v,z,Q)}}}function Ie(ae,re,te){l.push(ae),l.push(re),l.push(te)}function ye(ae,re,te){ue(ae),ue(re),ue(te);let K=s.length/3,Ee=M.generateTopUV(n,s,K-3,K-2,K-1);I(Ee[0]),I(Ee[1]),I(Ee[2])}function ee(ae,re,te,K){ue(ae),ue(re),ue(K),ue(re),ue(te),ue(K);let Ee=s.length/3,fe=M.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);I(fe[0]),I(fe[1]),I(fe[3]),I(fe[1]),I(fe[2]),I(fe[3])}function ue(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function I(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gc[s.type]().fromJSON(s)),new i(n,e.options)}},Od={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(f,1-m),new Te(_,1-d)]:[new Te(a,1-l),new Te(h,1-u),new Te(p,1-m),new Te(g,1-d)]}};function Bd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var or=class i extends ft{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new Te,p=new L,m=new L,_=new L,g=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-g,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let M=0;M<=t;M++){let S=n+M*h*s,x=Math.sin(S),A=Math.cos(S);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*A,o.push(u.x,u.y,u.z),f.x=M/t,f.y=T/(e.length-1),a.push(f.x,f.y);let D=l[3*T+0]*x,N=l[3*T+1],E=l[3*T+0]*A;c.push(D,N,E)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let x=S+M*e.length,A=x,T=x+e.length,D=x+e.length+1,N=x+1;r.push(A,T,N),r.push(D,N,T)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tt=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let M=d*f-o;for(let S=0;S<c;S++){let x=S*u-r;m.push(x,-M,0),_.push(0,0,1),g.push(S/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let S=M+c*d,x=M+c*(d+1),A=M+1+c*(d+1),T=M+1+c*d;p.push(S,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},us=class i extends ft{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new L,m=new Te;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let d=0;d<n;d++){let M=d+g,S=M,x=M+n+1,A=M+n+2,T=M+1;a.push(S,x,T),a.push(x,A,T)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},kt=class i extends ft{constructor(e=new Et([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,m=f.holes;Cn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){let M=m[g];Cn.isClockWise(M)===!0&&(m[g]=M.reverse())}let _=Cn.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){let M=m[g];p=p.concat(M)}for(let g=0,d=p.length;g<d;g++){let M=p[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,d=_.length;g<d;g++){let M=_[g],S=M[0]+u,x=M[1]+u,A=M[2]+u;n.push(S,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var bn=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){let M=[],S=d/n,x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(T+x,1-S),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let S=h[d][M+1],x=h[d][M],A=h[d+1][M],T=h[d+1][M+1];(d!==0||o>0)&&p.push(S,x,T),(d!==n-1||l<Math.PI)&&p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ar=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uo=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dc:r=e,a=2*t-n;break;case fc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:o=e,l=2*n-t;break;case fc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,S=(-1-p)*g+(1.5+p)*_+.5*m,x=p*g-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+M*o[c+A]+S*o[l+A]+x*o[u+A];return r}},mo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},go=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case jr:t=this.InterpolantFactoryMethodLinear;break;case Zr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=jr;var li=class extends cn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Hs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="color";var xo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var yo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},cr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends cn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Hs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ch=new Mo,Eo=class{constructor(e){this.manager=e!==void 0?e:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lc=new at,Ll=new L,Dl=new L,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dl),t.updateMatrixWorld(),lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ul=new at,Ns=new L,hc=new L,vc=class extends So{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ns),hc.copy(n.position),hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hc),n.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,n.coordinateSystem,n.reversedDepth)}},hr=class extends ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ur=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mc=class extends So{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zc="\\[\\]\\.:\\/",Gd=new RegExp("["+zc+"]","g"),Gc="[^"+zc+"]",kd="[^"+zc.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Wd=/(WCOD+)?/.source.replace("WCOD",kd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),Yd=new RegExp("^"+Vd+Wd+Xd+qd+"$"),$d=["material","materials","bones","map"],Ec=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(e){let t=Yd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$d.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Ec;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var dr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function kc(i,e,t,n){let s=Zd(n);switch(t){case Lc:return i*e;case zo:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case ko:return i*e*2/s.components*s.byteLength;case Dc:return i*e*3/s.components*s.byteLength;case It:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ua:case da:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pa:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ga:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zd(i){switch(i){case Tn:case Rc:return{byteLength:1,components:1};case fs:case Cc:case ps:return{byteLength:2,components:1};case Bo:case Ho:return{byteLength:2,components:4};case di:case Oo:case wn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,ff=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,T0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Qd,alphahash_pars_fragment:jd,alphamap_fragment:ef,alphamap_pars_fragment:tf,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:rf,aomap_pars_fragment:of,batching_pars_vertex:af,batching_vertex:cf,begin_vertex:lf,beginnormal_vertex:hf,bsdfs:uf,iridescence_fragment:df,bumpmap_pars_fragment:ff,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:_f,color_fragment:xf,color_pars_fragment:yf,color_pars_vertex:vf,color_vertex:Mf,common:Ef,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Tf,displacementmap_vertex:wf,emissivemap_fragment:Af,emissivemap_pars_fragment:Rf,colorspace_fragment:Cf,colorspace_pars_fragment:If,envmap_fragment:Pf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Df,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Xf,envmap_vertex:Nf,fog_vertex:Ff,fog_pars_vertex:Of,fog_fragment:Bf,fog_pars_fragment:Hf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Gf,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:$f,lights_phong_pars_fragment:Zf,lights_physical_fragment:Jf,lights_physical_pars_fragment:Kf,lights_fragment_begin:Qf,lights_fragment_maps:jf,lights_fragment_end:ep,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:op,map_particle_fragment:ap,map_particle_pars_fragment:cp,metalnessmap_fragment:lp,metalnessmap_pars_fragment:hp,morphinstance_vertex:up,morphcolor_vertex:dp,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:_p,normal_pars_fragment:xp,normal_pars_vertex:yp,normal_vertex:vp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Tp,opaque_fragment:wp,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Ip,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:Fp,shadowmask_pars_fragment:Op,skinbase_vertex:Bp,skinning_pars_vertex:Hp,skinning_vertex:zp,skinnormal_vertex:Gp,specularmap_fragment:kp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:$p,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:Kp,background_vert:Qp,background_frag:jp,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:n0,cube_frag:i0,depth_vert:s0,depth_frag:r0,distanceRGBA_vert:o0,distanceRGBA_frag:a0,equirect_vert:c0,equirect_frag:l0,linedashed_vert:h0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:f0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:_0,meshnormal_vert:x0,meshnormal_frag:y0,meshphong_vert:v0,meshphong_frag:M0,meshphysical_vert:E0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:T0,points_vert:w0,points_frag:A0,shadow_vert:R0,shadow_frag:C0,sprite_vert:I0,sprite_frag:P0},Ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Dn={basic:{uniforms:Vt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Vt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Vt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Vt([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Vt([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Vt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Vt([Ue.points,Ue.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Vt([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Vt([Ue.common,Ue.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Vt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Vt([Ue.sprite,Ue.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Vt([Ue.common,Ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Vt([Ue.lights,Ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Dn.physical={uniforms:Vt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var va={r:0,b:0,g:0},Ni=new Qt,L0=new at;function D0(i,e,t,n,s,r,o){let a=new Ke(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function _(S){let x=!1,A=m(S);A===null?d(a,l):A&&A.isColor&&(d(A,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,x){let A=m(x);A&&(A.isCubeTexture||A.mapping===pr)?(h===void 0&&(h=new V(new Qe(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ui(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,D,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(x.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Ni)),h.material.toneMapped=ot.getTransfer(A.colorSpace)!==ht,(u!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new V(new Tt(2,2),new En({name:"BackgroundMaterial",uniforms:Ui(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ot.getTransfer(A.colorSpace)!==ht,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,x){S.getRGB(va,Bc(i)),n.buffers.color.setClear(va.r,va.g,va.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:_,addToRenderList:g,dispose:M}}function U0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,P,C,w,F){let B=!1,H=u(w,C,P);r!==H&&(r=H,c(r.object)),B=p(y,w,C,F),B&&m(y,w,C,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(y,P,C,w),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,C){let w=C.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let B=F[P.id];B===void 0&&(B={},F[P.id]=B);let H=B[w];return H===void 0&&(H=f(l()),B[w]=H),H}function f(y){let P=[],C=[],w=[];for(let F=0;F<t;F++)P[F]=0,C[F]=0,w[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:w,object:y,attributes:{},index:null}}function p(y,P,C,w){let F=r.attributes,B=P.attributes,H=0,W=C.getAttributes();for(let O in W)if(W[O].location>=0){let ie=F[O],ce=B[O];if(ce===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;H++}return r.attributesNum!==H||r.index!==w}function m(y,P,C,w){let F={},B=P.attributes,H=0,W=C.getAttributes();for(let O in W)if(W[O].location>=0){let ie=B[O];ie===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));let ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),F[O]=ce,H++}r.attributes=F,r.attributesNum=H,r.index=w}function _(){let y=r.newAttributes;for(let P=0,C=y.length;P<C;P++)y[P]=0}function g(y){d(y,0)}function d(y,P){let C=r.newAttributes,w=r.enabledAttributes,F=r.attributeDivisors;C[y]=1,w[y]===0&&(i.enableVertexAttribArray(y),w[y]=1),F[y]!==P&&(i.vertexAttribDivisor(y,P),F[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let C=0,w=P.length;C<w;C++)P[C]!==y[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function S(y,P,C,w,F,B,H){H===!0?i.vertexAttribIPointer(y,P,C,F,B):i.vertexAttribPointer(y,P,C,w,F,B)}function x(y,P,C,w){_();let F=w.attributes,B=C.getAttributes(),H=P.defaultAttributeValues;for(let W in B){let O=B[W];if(O.location>=0){let J=F[W];if(J===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let ie=J.normalized,ce=J.itemSize,le=e.get(J);if(le===void 0)continue;let Ae=le.buffer,ze=le.type,Re=le.bytesPerElement,X=ze===i.INT||ze===i.UNSIGNED_INT||J.gpuType===Oo;if(J.isInterleavedBufferAttribute){let Z=J.data,pe=Z.stride,Ie=J.offset;if(Z.isInstancedInterleavedBuffer){for(let ye=0;ye<O.locationSize;ye++)d(O.location+ye,Z.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ye=0;ye<O.locationSize;ye++)g(O.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let ye=0;ye<O.locationSize;ye++)S(O.location+ye,ce/O.locationSize,ze,ie,pe*Re,(Ie+ce/O.locationSize*ye)*Re,X)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)d(O.location+Z,J.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Z=0;Z<O.locationSize;Z++)S(O.location+Z,ce/O.locationSize,ze,ie,ce*Re,ce/O.locationSize*Z*Re,X)}}else if(H!==void 0){let ie=H[W];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(O.location,ie);break;case 3:i.vertexAttrib3fv(O.location,ie);break;case 4:i.vertexAttrib4fv(O.location,ie);break;default:i.vertexAttrib1fv(O.location,ie)}}}}M()}function A(){N();for(let y in n){let P=n[y];for(let C in P){let w=P[C];for(let F in w)h(w[F].object),delete w[F];delete P[C]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let C in P){let w=P[C];for(let F in w)h(w[F].object),delete w[F];delete P[C]}delete n[y.id]}function D(y){for(let P in n){let C=n[P];if(C[y.id]===void 0)continue;let w=C[y.id];for(let F in w)h(w[F].object),delete w[F];delete C[y.id]}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function N0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function F0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==It&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let N=D===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Tn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==wn&&!N)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function O0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new An,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,S=M*4,x=d.clippingState||null;l.value=x,x=h(m,f,S,p);for(let A=0;A!==S;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let d=p+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,x=p;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function B0(i){let e=new WeakMap;function t(o,a){return a===Uo?o.mapping=Li:a===No&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===No)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=4,Ih=[.125,.215,.35,.446,.526,.582],Bi=20,Vc=new ur,Ph=new Ke,Wc=null,Xc=0,qc=0,Yc=!1,Oi=(1+Math.sqrt(5))/2,xs=1/Oi,Lh=[new L(-Oi,xs,0),new L(Oi,xs,0),new L(-xs,0,Oi),new L(xs,0,Oi),new L(0,Oi,-xs),new L(0,Oi,xs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],H0=new L,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=H0}=r;Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:ps,format:It,colorSpace:bi,depthBuffer:!1},s=Dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=G0(r,e,t)}return s}_compileMaterial(e){let t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Vc)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Ph),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Rt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new V(new Qe,_),d=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,d=!0):(_.color.copy(Ph),d=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Ma(s,x*A,S>2?A:0,A,A),u.setRenderTarget(s),d&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new V(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ma(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(s-r-1)%Lh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new V(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let d=[],M=0;for(let D=0;D<Bi;++D){let N=D/_,E=Math.exp(-N*N/2);d.push(E),D===0?M+=E:D<g&&(M+=2*E)}for(let D=0;D<d.length;D++)d[D]=d[D]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;let x=this._sizeLods[s],A=3*x*(s>S-ys?s-S+ys:0),T=4*(this._cubeSize-x);Ma(t,A,T,3*x,2*x),l.setRenderTarget(t),l.render(u,Vc)}};function z0(i){let e=[],t=[],n=[],s=i,r=i-ys+1+Ih.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ys?l=Ih[o-i+ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,d=1,M=new Float32Array(_*m*p),S=new Float32Array(g*m*p),x=new Float32Array(d*m*p);for(let T=0;T<p;T++){let D=T%3*2/3-1,N=T>2?0:-1,E=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];M.set(E,_*m*T),S.set(f,g*m*T);let y=[T,T,T,T,T,T];x.set(y,d*m*T)}let A=new ft;A.setAttribute("position",new Gt(M,_)),A.setAttribute("uv",new Gt(S,g)),A.setAttribute("faceIndex",new Gt(x,d)),e.push(A),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dh(i,e,t){let n=new In(i,e,t);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function G0(i,e,t){let n=new Float32Array(Bi),s=new L(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Uh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Nh(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function k0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===No,h=l===Li||l===Di;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ms(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ms(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function V0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let S=0,x=M.length;S<x;S+=3){let A=M[S+0],T=M[S+1],D=M[S+2];f.push(A,T,T,D,D,A)}}else if(m!==void 0){let M=m.array;_=m.version;for(let S=0,x=M.length/3-1;S<x;S+=3){let A=S+0,T=S+1,D=S+2;f.push(A,T,T,D,D,A)}}else return;let g=new(Oc(f)?qs:Xs)(f,1);g.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function X0(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,f*o,m),t.update(p,n,m))}function h(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];t.update(g,n,1)}function u(f,p,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,m);let d=0;for(let M=0;M<m;M++)d+=p[M]*_[M];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*A*4*u),D=new Vs(T,x,A,u);D.type=wn,D.needsUpdate=!0;let N=S*4;for(let y=0;y<u;y++){let P=g[y],C=d[y],w=M[y],F=x*A*4*y;for(let B=0;B<P.count;B++){let H=B*N;p===!0&&(s.fromBufferAttribute(P,B),T[F+H+0]=s.x,T[F+H+1]=s.y,T[F+H+2]=s.z,T[F+H+3]=0),m===!0&&(s.fromBufferAttribute(C,B),T[F+H+4]=s.x,T[F+H+5]=s.y,T[F+H+6]=s.z,T[F+H+7]=0),_===!0&&(s.fromBufferAttribute(w,B),T[F+H+8]=s.x,T[F+H+9]=s.y,T[F+H+10]=s.z,T[F+H+11]=w.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new Te(x,A)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var eu=new Kt,Fh=new Js(1,1),tu=new Vs,nu=new io,iu=new $s,Oh=[],Bh=[],Hh=new Float32Array(16),zh=new Float32Array(9),Gh=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ba(i,e){let t=Bh[e];t===void 0&&(t=new Int32Array(e),Bh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function j0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Gh.set(n),i.uniformMatrix2fv(this.addr,!1,Gh),Dt(t,n)}}function em(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Dt(t,n)}}function tm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Dt(t,n)}}function nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Nc,r=Fh):r=eu,t.setTexture2D(e||r,s)}function um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nu,s)}function dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||iu,s)}function fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tu,s)}function pm(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return K0;case 35666:return Q0;case 35674:return j0;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(i,e){i.uniform1fv(this.addr,e)}function gm(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function _m(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function xm(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function ym(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vm(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mm(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Em(i,e){i.uniform1iv(this.addr,e)}function Sm(i,e){i.uniform2iv(this.addr,e)}function bm(i,e){i.uniform3iv(this.addr,e)}function Tm(i,e){i.uniform4iv(this.addr,e)}function wm(i,e){i.uniform1uiv(this.addr,e)}function Am(i,e){i.uniform2uiv(this.addr,e)}function Rm(i,e){i.uniform3uiv(this.addr,e)}function Cm(i,e){i.uniform4uiv(this.addr,e)}function Im(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eu,r[o])}function Pm(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nu,r[o])}function Lm(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||iu,r[o])}function Dm(i,e,t){let n=this.cache,s=e.length,r=ba(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tu,r[o])}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return ym;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return Em;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return wm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pm(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Um(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function kh(i,e){i.seq.push(e),i.map[e.id]=e}function Nm(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kh(t,c===void 0?new Zc(a,i,e):new Jc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Kc(a),kh(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Nm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fm=37297,Om=0;function Bm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wh=new je;function Hm(i){ot._getMatrix(Wh,ot.workingColorSpace,i);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case zs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bm(i.getShaderSource(e),a)}else return r}function zm(i,e){let t=Hm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gm(i,e){let t;switch(e){case sh:t="Linear";break;case rh:t="Reinhard";break;case oh:t="Cineon";break;case Do:t="ACESFilmic";break;case ch:t="AgX";break;case lh:t="Neutral";break;case ah:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ea=new L;function km(){ot.getLuminanceCoefficients(Ea);let i=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Wm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vr(i){return i!==""}function qh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(qm,$m)}var Ym=new Map;function $m(i,e){let t=nt[e];if(t===void 0){let n=Ym.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qc(t)}var Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Zm,Jm)}function Jm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Km(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function Qm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Di:e="ENVMAP_TYPE_CUBE";break;case pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Di&&(e="ENVMAP_MODE_REFRACTION"),e}function eg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:e="ENVMAP_BLENDING_MULTIPLY";break;case nh:e="ENVMAP_BLENDING_MIX";break;case ih:e="ENVMAP_BLENDING_ADD";break}return e}function tg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ng(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Km(t),c=Qm(t),h=jm(t),u=eg(t),f=tg(t),p=Vm(t),m=Wm(r),_=s.createProgram(),g,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vr).join(`
`),d.length>0&&(d+=`
`)):(g=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),d=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Gm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,zm("linearToOutputTexel",t.outputColorSpace),km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),o=Qc(o),o=qh(o,t),o=Yh(o,t),a=Qc(a),a=qh(a,t),a=Yh(a,t),o=$h(o),a=$h(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=M+g+o,x=M+d+a,A=Vh(s,s.VERTEX_SHADER,S),T=Vh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(P){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",w=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(T)||"",B=C.trim(),H=w.trim(),W=F.trim(),O=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let ie=Xh(s,A,"vertex"),ce=Xh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+ie+`
`+ce)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||W==="")&&(J=!1);J&&(P.diagnostics={runnable:O,programLog:B,vertexShader:{log:H,prefix:g},fragmentShader:{log:W,prefix:d}})}s.deleteShader(A),s.deleteShader(T),N=new vs(s,_),E=Xm(s,_)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Fm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Om++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}var ig=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=ig++,this.code=e,this.usedTimes=0}};function sg(i,e,t,n,s,r,o){let a=new Ws,l=new jc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,y,P,C,w){let F=C.fog,B=w.geometry,H=E.isMeshStandardMaterial?C.environment:null,W=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),O=W&&W.mapping===pr?W.image.height:null,J=m[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=ie!==void 0?ie.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let Ae,ze,Re,X;if(J){let He=Dn[J];Ae=He.vertexShader,ze=He.fragmentShader}else Ae=E.vertexShader,ze=E.fragmentShader,l.update(E),Re=l.getVertexShaderID(E),X=l.getFragmentShaderID(E);let Z=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ie=w.isInstancedMesh===!0,ye=w.isBatchedMesh===!0,ee=!!E.map,ue=!!E.matcap,I=!!W,ae=!!E.aoMap,re=!!E.lightMap,te=!!E.bumpMap,K=!!E.normalMap,Ee=!!E.displacementMap,fe=!!E.emissiveMap,Se=!!E.metalnessMap,Ve=!!E.roughnessMap,We=E.anisotropy>0,R=E.clearcoat>0,v=E.dispersion>0,z=E.iridescence>0,Q=E.sheen>0,de=E.transmission>0,se=We&&!!E.anisotropyMap,De=R&&!!E.clearcoatMap,be=R&&!!E.clearcoatNormalMap,Be=R&&!!E.clearcoatRoughnessMap,Oe=z&&!!E.iridescenceMap,ve=z&&!!E.iridescenceThicknessMap,Le=Q&&!!E.sheenColorMap,q=Q&&!!E.sheenRoughnessMap,Y=!!E.specularMap,oe=!!E.specularColorMap,xe=!!E.specularIntensityMap,U=de&&!!E.transmissionMap,ge=de&&!!E.thicknessMap,Me=!!E.gradientMap,Pe=!!E.alphaMap,_e=E.alphaTest>0,he=!!E.alphaHash,$=!!E.extensions,me=Yn;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ce={shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:Ae,fragmentShader:ze,defines:E.defines,customVertexShaderID:Re,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ye,batchingColor:ye&&w._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&w.instanceColor!==null,instancingMorph:Ie&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:bi,alphaToCoverage:!!E.alphaToCoverage,map:ee,matcap:ue,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:O,aoMap:ae,lightMap:re,bumpMap:te,normalMap:K,displacementMap:f&&Ee,emissiveMap:fe,normalMapObjectSpace:K&&E.normalMapType===fh,normalMapTangentSpace:K&&E.normalMapType===xa,metalnessMap:Se,roughnessMap:Ve,anisotropy:We,anisotropyMap:se,clearcoat:R,clearcoatMap:De,clearcoatNormalMap:be,clearcoatRoughnessMap:Be,dispersion:v,iridescence:z,iridescenceMap:Oe,iridescenceThicknessMap:ve,sheen:Q,sheenColorMap:Le,sheenRoughnessMap:q,specularMap:Y,specularColorMap:oe,specularIntensityMap:xe,transmission:de,transmissionMap:U,thicknessMap:ge,gradientMap:Me,opaque:E.transparent===!1&&E.blending===Ei&&E.alphaToCoverage===!1,alphaMap:Pe,alphaTest:_e,alphaHash:he,combine:E.combine,mapUv:ee&&_(E.map.channel),aoMapUv:ae&&_(E.aoMap.channel),lightMapUv:re&&_(E.lightMap.channel),bumpMapUv:te&&_(E.bumpMap.channel),normalMapUv:K&&_(E.normalMap.channel),displacementMapUv:Ee&&_(E.displacementMap.channel),emissiveMapUv:fe&&_(E.emissiveMap.channel),metalnessMapUv:Se&&_(E.metalnessMap.channel),roughnessMapUv:Ve&&_(E.roughnessMap.channel),anisotropyMapUv:se&&_(E.anisotropyMap.channel),clearcoatMapUv:De&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:q&&_(E.sheenRoughnessMap.channel),specularMapUv:Y&&_(E.specularMap.channel),specularColorMapUv:oe&&_(E.specularColorMap.channel),specularIntensityMapUv:xe&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:ge&&_(E.thicknessMap.channel),alphaMapUv:Pe&&_(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(K||We),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!B.attributes.uv&&(ee||Pe),fog:!!F,useFog:E.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:w.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ee&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===ht,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===it,flipSided:E.side===Bt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&E.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function d(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)y.push(P),y.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(M(y,E),S(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function M(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function S(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let y=m[E.type],P;if(y){let C=Dn[y];P=bh.clone(C.uniforms)}else P=E.uniforms;return P}function A(E,y){let P;for(let C=0,w=h.length;C<w;C++){let F=h[C];if(F.cacheKey===y){P=F,++P.usedTimes;break}}return P===void 0&&(P=new ng(i,y,E,r),h.push(P)),P}function T(E){if(--E.usedTimes===0){let y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function D(E){l.remove(E)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:N}}function rg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,m,_,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=_,d.group=g),e++,d}function a(u,f,p,m,_,g){let d=o(u,f,p,m,_,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,m,_,g){let d=o(u,f,p,m,_,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||og),n.length>1&&n.sort(f||Jh),s.length>1&&s.sort(f||Jh)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ag(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kh,i.set(n,[o])):s>=r.length?(o=new Kh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ke};break;case"SpotLight":t={position:new L,direction:new L,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hg=0;function ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dg(i){let e=new cg,t=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,M=0,S=0,x=0,A=0,T=0,D=0;c.sort(ug);for(let E=0,y=c.length;E<y;E++){let P=c[E],C=P.color,w=P.intensity,F=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=C.r*w,u+=C.g*w,f+=C.b*w;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],w);D++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,O=t.get(P);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=H,p++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(C).multiplyScalar(w),H.distance=F,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;let W=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,W.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=W.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=B,x++}_++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(C).multiplyScalar(w),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=H,g++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let W=P.shadow,O=t.get(P);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=H,m++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(w),H.groundColor.copy(P.groundColor).multiplyScalar(w),n.hemi[d]=H,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==p||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==d||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==x||N.numSpotMaps!==A||N.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,N.directionalLength=p,N.pointLength=m,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=d,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=x,N.numSpotMaps=A,N.numLightProbes=D,n.version=hg++)}function l(c,h){let u=0,f=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let S=c[d];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Qh(i){let e=new dg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qh(i),e.set(s,[a])):r>=o.length?(a=new Qh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`;function gg(i,e,t){let n=new cs,s=new Te,r=new Te,o=new lt,a=new uo({depthPacking:dh}),l=new fo,c={},h=t.maxTextureSize,u={[Vn]:Bt,[Bt]:Vn,[it]:it},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new V(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let d=this.type;this.render=function(T,D,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let E=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(qn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let w=d!==Ln&&this.type===Ln,F=d===Ln&&this.type!==Ln;for(let B=0,H=T.length;B<H;B++){let W=T[B],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||w===!0||F===!0){let ce=this.type!==Ln?{minFilter:$t,magFilter:$t}:{};O.map!==null&&O.map.dispose(),O.map=new In(s.x,s.y,ce),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ie=O.getViewportCount();for(let ce=0;ce<ie;ce++){let le=O.getViewport(ce);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),C.viewport(o),O.updateMatrices(W,ce),n=O.getFrustum(),x(D,N,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===Ln&&M(O,N),O.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,y,P)};function M(T,D){let N=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,N,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,N,p,_,null)}function S(T,D,N,E){let y=null,P=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=N.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let C=y.uuid,w=D.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let B=F[w];B===void 0&&(B=y.clone(),F[w]=B,D.addEventListener("dispose",A)),y=B}if(y.visible=D.visible,y.wireframe=D.wireframe,E===Ln?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:u[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=i.properties.get(y);C.light=N}return y}function x(T,D,N,E,y){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);let w=e.update(T),F=T.material;if(Array.isArray(F)){let B=w.groups;for(let H=0,W=B.length;H<W;H++){let O=B[H],J=F[O.materialIndex];if(J&&J.visible){let ie=S(T,J,E,y);T.onBeforeShadow(i,T,D,N,w,ie,O),i.renderBufferDirect(N,null,w,ie,T,O),T.onAfterShadow(i,T,D,N,w,ie,O)}}}else if(F.visible){let B=S(T,F,E,y);T.onBeforeShadow(i,T,D,N,w,B,null),i.renderBufferDirect(N,null,w,B,T,null),T.onAfterShadow(i,T,D,N,w,B,null)}}let C=T.children;for(let w=0,F=C.length;w<F;w++)x(C[w],D,N,E,y)}function A(T){T.target.removeEventListener("dispose",A);for(let N in c){let E=c[N],y=T.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var _g={[To]:wo,[Ao]:Io,[Ro]:Po,[Si]:Co,[wo]:To,[Io]:Ao,[Po]:Ro,[Co]:Si};function xg(i,e){function t(){let U=!1,ge=new lt,Me=null,Pe=new lt(0,0,0,0);return{setMask:function(_e){Me!==_e&&!U&&(i.colorMask(_e,_e,_e,_e),Me=_e)},setLocked:function(_e){U=_e},setClear:function(_e,he,$,me,Ce){Ce===!0&&(_e*=me,he*=me,$*=me),ge.set(_e,he,$,me),Pe.equals(ge)===!1&&(i.clearColor(_e,he,$,me),Pe.copy(ge))},reset:function(){U=!1,Me=null,Pe.set(-1,0,0,0)}}}function n(){let U=!1,ge=!1,Me=null,Pe=null,_e=null;return{setReversed:function(he){if(ge!==he){let $=e.get("EXT_clip_control");he?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),ge=he;let me=_e;_e=null,this.setClear(me)}},getReversed:function(){return ge},setTest:function(he){he?Z(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(he){Me!==he&&!U&&(i.depthMask(he),Me=he)},setFunc:function(he){if(ge&&(he=_g[he]),Pe!==he){switch(he){case To:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=he}},setLocked:function(he){U=he},setClear:function(he){_e!==he&&(ge&&(he=1-he),i.clearDepth(he),_e=he)},reset:function(){U=!1,Me=null,Pe=null,_e=null,ge=!1}}}function s(){let U=!1,ge=null,Me=null,Pe=null,_e=null,he=null,$=null,me=null,Ce=null;return{setTest:function(He){U||(He?Z(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(He){ge!==He&&!U&&(i.stencilMask(He),ge=He)},setFunc:function(He,et,Pt){(Me!==He||Pe!==et||_e!==Pt)&&(i.stencilFunc(He,et,Pt),Me=He,Pe=et,_e=Pt)},setOp:function(He,et,Pt){(he!==He||$!==et||me!==Pt)&&(i.stencilOp(He,et,Pt),he=He,$=et,me=Pt)},setLocked:function(He){U=He},setClear:function(He){Ce!==He&&(i.clearStencil(He),Ce=He)},reset:function(){U=!1,ge=null,Me=null,Pe=null,_e=null,he=null,$=null,me=null,Ce=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,M=null,S=null,x=null,A=null,T=null,D=new Ke(0,0,0),N=0,E=!1,y=null,P=null,C=null,w=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,W=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=W>=2);let J=null,ie={},ce=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Ae=new lt().fromArray(ce),ze=new lt().fromArray(le);function Re(U,ge,Me,Pe){let _e=new Uint8Array(4),he=i.createTexture();i.bindTexture(U,he),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $=0;$<Me;$++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ge+$,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return he}let X={};X[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Si),te(!1),K(Sc),Z(i.CULL_FACE),ae(qn);function Z(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function pe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ie(U,ge){return u[U]!==ge?(i.bindFramebuffer(U,ge),u[U]=ge,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ye(U,ge){let Me=p,Pe=!1;if(U){Me=f.get(ge),Me===void 0&&(Me=[],f.set(ge,Me));let _e=U.textures;if(Me.length!==_e.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let he=0,$=_e.length;he<$;he++)Me[he]=i.COLOR_ATTACHMENT0+he;Me.length=_e.length,Pe=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Me)}function ee(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let ue={[oi]:i.FUNC_ADD,[Hl]:i.FUNC_SUBTRACT,[zl]:i.FUNC_REVERSE_SUBTRACT};ue[Gl]=i.MIN,ue[kl]=i.MAX;let I={[Vl]:i.ZERO,[Wl]:i.ONE,[Xl]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[Kl]:i.SRC_ALPHA_SATURATE,[Zl]:i.DST_COLOR,[Yl]:i.DST_ALPHA,[ql]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[Jl]:i.ONE_MINUS_DST_COLOR,[$l]:i.ONE_MINUS_DST_ALPHA,[Ql]:i.CONSTANT_COLOR,[jl]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(U,ge,Me,Pe,_e,he,$,me,Ce,He){if(U===qn){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),U!==Bl){if(U!==g||He!==E){if((d!==oi||x!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,x=oi),He)switch(U){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,A=null,T=null,D.set(0,0,0),N=0,g=U,E=He}return}_e=_e||ge,he=he||Me,$=$||Pe,(ge!==d||_e!==x)&&(i.blendEquationSeparate(ue[ge],ue[_e]),d=ge,x=_e),(Me!==M||Pe!==S||he!==A||$!==T)&&(i.blendFuncSeparate(I[Me],I[Pe],I[he],I[$]),M=Me,S=Pe,A=he,T=$),(me.equals(D)===!1||Ce!==N)&&(i.blendColor(me.r,me.g,me.b,Ce),D.copy(me),N=Ce),g=U,E=!1}function re(U,ge){U.side===it?pe(i.CULL_FACE):Z(i.CULL_FACE);let Me=U.side===Bt;ge&&(Me=!Me),te(Me),U.blending===Ei&&U.transparent===!1?ae(qn):ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Pe=U.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function K(U){U!==Nl?(Z(i.CULL_FACE),U!==P&&(U===Sc?i.cullFace(i.BACK):U===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),P=U}function Ee(U){U!==C&&(H&&i.lineWidth(U),C=U)}function fe(U,ge,Me){U?(Z(i.POLYGON_OFFSET_FILL),(w!==ge||F!==Me)&&(i.polygonOffset(ge,Me),w=ge,F=Me)):pe(i.POLYGON_OFFSET_FILL)}function Se(U){U?Z(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=i.TEXTURE0+B-1),J!==U&&(i.activeTexture(U),J=U)}function We(U,ge,Me){Me===void 0&&(J===null?Me=i.TEXTURE0+B-1:Me=J);let Pe=ie[Me];Pe===void 0&&(Pe={type:void 0,texture:void 0},ie[Me]=Pe),(Pe.type!==U||Pe.texture!==ge)&&(J!==Me&&(i.activeTexture(Me),J=Me),i.bindTexture(U,ge||X[U]),Pe.type=U,Pe.texture=ge)}function R(){let U=ie[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){Ae.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ae.copy(U))}function q(U){ze.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ze.copy(U))}function Y(U,ge){let Me=c.get(ge);Me===void 0&&(Me=new WeakMap,c.set(ge,Me));let Pe=Me.get(U);Pe===void 0&&(Pe=i.getUniformBlockIndex(ge,U.name),Me.set(U,Pe))}function oe(U,ge){let Pe=c.get(ge).get(U);l.get(ge)!==Pe&&(i.uniformBlockBinding(ge,Pe,U.__bindingPointIndex),l.set(ge,Pe))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ie={},u={},f=new WeakMap,p=[],m=null,_=!1,g=null,d=null,M=null,S=null,x=null,A=null,T=null,D=new Ke(0,0,0),N=0,E=!1,y=null,P=null,C=null,w=null,F=null,Ae.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:pe,bindFramebuffer:Ie,drawBuffers:ye,useProgram:ee,setBlending:ae,setMaterial:re,setFlipSided:te,setCullFace:K,setLineWidth:Ee,setPolygonOffset:fe,setScissorTest:Se,activeTexture:Ve,bindTexture:We,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:Oe,texImage3D:ve,updateUBOMapping:Y,uniformBlockBinding:oe,texStorage2D:be,texStorage3D:Be,texSubImage2D:Q,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:De,scissor:Le,viewport:q,reset:xe}}function yg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return p?new OffscreenCanvas(R,v):ks("canvas")}function _(R,v,z){let Q=1,de=We(R);if((de.width>z||de.height>z)&&(Q=z/Math.max(de.width,de.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let se=Math.floor(Q*de.width),De=Math.floor(Q*de.height);u===void 0&&(u=m(se,De));let be=v?m(se,De):u;return be.width=se,be.height=De,be.getContext("2d").drawImage(R,0,0,se,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+se+"x"+De+")."),be}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),R;return R}function g(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,v,z,Q,de=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=v;if(v===i.RED&&(z===i.FLOAT&&(se=i.R32F),z===i.HALF_FLOAT&&(se=i.R16F),z===i.UNSIGNED_BYTE&&(se=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.R8UI),z===i.UNSIGNED_SHORT&&(se=i.R16UI),z===i.UNSIGNED_INT&&(se=i.R32UI),z===i.BYTE&&(se=i.R8I),z===i.SHORT&&(se=i.R16I),z===i.INT&&(se=i.R32I)),v===i.RG&&(z===i.FLOAT&&(se=i.RG32F),z===i.HALF_FLOAT&&(se=i.RG16F),z===i.UNSIGNED_BYTE&&(se=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RG8UI),z===i.UNSIGNED_SHORT&&(se=i.RG16UI),z===i.UNSIGNED_INT&&(se=i.RG32UI),z===i.BYTE&&(se=i.RG8I),z===i.SHORT&&(se=i.RG16I),z===i.INT&&(se=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),z===i.UNSIGNED_INT&&(se=i.RGB32UI),z===i.BYTE&&(se=i.RGB8I),z===i.SHORT&&(se=i.RGB16I),z===i.INT&&(se=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),z===i.UNSIGNED_INT&&(se=i.RGBA32UI),z===i.BYTE&&(se=i.RGBA8I),z===i.SHORT&&(se=i.RGBA16I),z===i.INT&&(se=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),v===i.RGBA){let De=de?zs:ot.getTransfer(Q);z===i.FLOAT&&(se=i.RGBA32F),z===i.HALF_FLOAT&&(se=i.RGBA16F),z===i.UNSIGNED_BYTE&&(se=De===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(R,v){let z;return R?v===null||v===di||v===ms?z=i.DEPTH24_STENCIL8:v===wn?z=i.DEPTH32F_STENCIL8:v===fs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===di||v===ms?z=i.DEPTH_COMPONENT24:v===wn?z=i.DEPTH_COMPONENT32F:v===fs&&(z=i.DEPTH_COMPONENT16),z}function A(R,v){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==Zt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function T(R){let v=R.target;v.removeEventListener("dispose",T),N(v),v.isVideoTexture&&h.delete(v)}function D(R){let v=R.target;v.removeEventListener("dispose",D),y(v)}function N(R){let v=n.get(R);if(v.__webglInit===void 0)return;let z=R.source,Q=f.get(z);if(Q){let de=Q[v.__cacheKey];de.usedTimes--,de.usedTimes===0&&E(R),Object.keys(Q).length===0&&f.delete(z)}n.remove(R)}function E(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let z=R.source,Q=f.get(z);delete Q[v.__cacheKey],o.memory.textures--}function y(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let de=0;de<v.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(v.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=R.textures;for(let Q=0,de=z.length;Q<de;Q++){let se=n.get(z[Q]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(z[Q])}n.remove(R)}let P=0;function C(){P=0}function w(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function F(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function B(R,v){let z=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,R,v);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function H(R,v){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){X(z,R,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function W(R,v){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){X(z,R,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function O(R,v){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Z(z,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let J={[is]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},ie={[$t]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ce={[ph]:i.NEVER,[vh]:i.ALWAYS,[mh]:i.LESS,[Nc]:i.LEQUAL,[gh]:i.EQUAL,[yh]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function le(R,v){if(v.type===wn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Zt||v.magFilter===Fo||v.magFilter===mr||v.magFilter===ui||v.minFilter===Zt||v.minFilter===Fo||v.minFilter===mr||v.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ie[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ie[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$t||v.minFilter!==mr&&v.minFilter!==ui||v.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ae(R,v){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",T));let Q=v.source,de=f.get(Q);de===void 0&&(de={},f.set(Q,de));let se=F(v);if(se!==R.__cacheKey){de[se]===void 0&&(de[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),de[se].usedTimes++;let De=de[R.__cacheKey];De!==void 0&&(de[R.__cacheKey].usedTimes--,De.usedTimes===0&&E(v)),R.__cacheKey=se,R.__webglTexture=de[se].texture}return z}function ze(R,v,z){return Math.floor(Math.floor(R/z)/v)}function Re(R,v,z,Q){let se=R.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,Q,v.data);else{se.sort((ve,Le)=>ve.start-Le.start);let De=0;for(let ve=1;ve<se.length;ve++){let Le=se[De],q=se[ve],Y=Le.start+Le.count,oe=ze(q.start,v.width,4),xe=ze(Le.start,v.width,4);q.start<=Y+1&&oe===xe&&ze(q.start+q.count-1,v.width,4)===oe?Le.count=Math.max(Le.count,q.start+q.count-Le.start):(++De,se[De]=q)}se.length=De+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ve=0,Le=se.length;ve<Le;ve++){let q=se[ve],Y=Math.floor(q.start/4),oe=Math.ceil(q.count/4),xe=Y%v.width,U=Math.floor(Y/v.width),ge=oe,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,xe,U,ge,Me,z,Q,v.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function X(R,v,z){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let de=Ae(R,v),se=v.source;t.bindTexture(Q,R.__webglTexture,i.TEXTURE0+z);let De=n.get(se);if(se.version!==De.__version||de===!0){t.activeTexture(i.TEXTURE0+z);let be=ot.getPrimaries(ot.workingColorSpace),Be=v.colorSpace===$n?null:ot.getPrimaries(v.colorSpace),Oe=v.colorSpace===$n||be===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ve=_(v.image,!1,s.maxTextureSize);ve=Ve(v,ve);let Le=r.convert(v.format,v.colorSpace),q=r.convert(v.type),Y=S(v.internalFormat,Le,q,v.colorSpace,v.isVideoTexture);le(Q,v);let oe,xe=v.mipmaps,U=v.isVideoTexture!==!0,ge=De.__version===void 0||de===!0,Me=se.dataReady,Pe=A(v,ve);if(v.isDepthTexture)Y=x(v.format===gs,v.type),ge&&(U?t.texStorage2D(i.TEXTURE_2D,1,Y,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Y,ve.width,ve.height,0,Le,q,null));else if(v.isDataTexture)if(xe.length>0){U&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,Y,xe[0].width,xe[0].height);for(let _e=0,he=xe.length;_e<he;_e++)oe=xe[_e],U?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Le,q,oe.data):t.texImage2D(i.TEXTURE_2D,_e,Y,oe.width,oe.height,0,Le,q,oe.data);v.generateMipmaps=!1}else U?(ge&&t.texStorage2D(i.TEXTURE_2D,Pe,Y,ve.width,ve.height),Me&&Re(v,ve,Le,q)):t.texImage2D(i.TEXTURE_2D,0,Y,ve.width,ve.height,0,Le,q,ve.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Y,xe[0].width,xe[0].height,ve.depth);for(let _e=0,he=xe.length;_e<he;_e++)if(oe=xe[_e],v.format!==It)if(Le!==null)if(U){if(Me)if(v.layerUpdates.size>0){let $=kc(oe.width,oe.height,v.format,v.type);for(let me of v.layerUpdates){let Ce=oe.data.subarray(me*$/oe.data.BYTES_PER_ELEMENT,(me+1)*$/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,me,oe.width,oe.height,1,Le,Ce)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,ve.depth,Le,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Y,oe.width,oe.height,ve.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,ve.depth,Le,q,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Y,oe.width,oe.height,ve.depth,0,Le,q,oe.data)}else{U&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,Y,xe[0].width,xe[0].height);for(let _e=0,he=xe.length;_e<he;_e++)oe=xe[_e],v.format!==It?Le!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Le,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Y,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Le,q,oe.data):t.texImage2D(i.TEXTURE_2D,_e,Y,oe.width,oe.height,0,Le,q,oe.data)}else if(v.isDataArrayTexture)if(U){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Y,ve.width,ve.height,ve.depth),Me)if(v.layerUpdates.size>0){let _e=kc(ve.width,ve.height,v.format,v.type);for(let he of v.layerUpdates){let $=ve.data.subarray(he*_e/ve.data.BYTES_PER_ELEMENT,(he+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ve.width,ve.height,1,Le,q,$)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Le,q,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,ve.width,ve.height,ve.depth,0,Le,q,ve.data);else if(v.isData3DTexture)U?(ge&&t.texStorage3D(i.TEXTURE_3D,Pe,Y,ve.width,ve.height,ve.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Le,q,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Y,ve.width,ve.height,ve.depth,0,Le,q,ve.data);else if(v.isFramebufferTexture){if(ge)if(U)t.texStorage2D(i.TEXTURE_2D,Pe,Y,ve.width,ve.height);else{let _e=ve.width,he=ve.height;for(let $=0;$<Pe;$++)t.texImage2D(i.TEXTURE_2D,$,Y,_e,he,0,Le,q,null),_e>>=1,he>>=1}}else if(xe.length>0){if(U&&ge){let _e=We(xe[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Y,_e.width,_e.height)}for(let _e=0,he=xe.length;_e<he;_e++)oe=xe[_e],U?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Le,q,oe):t.texImage2D(i.TEXTURE_2D,_e,Y,Le,q,oe);v.generateMipmaps=!1}else if(U){if(ge){let _e=We(ve);t.texStorage2D(i.TEXTURE_2D,Pe,Y,_e.width,_e.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,q,ve)}else t.texImage2D(i.TEXTURE_2D,0,Y,Le,q,ve);g(v)&&d(Q),De.__version=se.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Z(R,v,z){if(v.image.length!==6)return;let Q=Ae(R,v),de=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let se=n.get(de);if(de.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let De=ot.getPrimaries(ot.workingColorSpace),be=v.colorSpace===$n?null:ot.getPrimaries(v.colorSpace),Be=v.colorSpace===$n||De===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Oe=v.isCompressedTexture||v.image[0].isCompressedTexture,ve=v.image[0]&&v.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!Oe&&!ve?Le[he]=_(v.image[he],!0,s.maxCubemapSize):Le[he]=ve?v.image[he].image:v.image[he],Le[he]=Ve(v,Le[he]);let q=Le[0],Y=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),xe=S(v.internalFormat,Y,oe,v.colorSpace),U=v.isVideoTexture!==!0,ge=se.__version===void 0||Q===!0,Me=de.dataReady,Pe=A(v,q);le(i.TEXTURE_CUBE_MAP,v);let _e;if(Oe){U&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,xe,q.width,q.height);for(let he=0;he<6;he++){_e=Le[he].mipmaps;for(let $=0;$<_e.length;$++){let me=_e[$];v.format!==It?Y!==null?U?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$,0,0,me.width,me.height,Y,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$,xe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$,0,0,me.width,me.height,Y,oe,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$,xe,me.width,me.height,0,Y,oe,me.data)}}}else{if(_e=v.mipmaps,U&&ge){_e.length>0&&Pe++;let he=We(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,xe,he.width,he.height)}for(let he=0;he<6;he++)if(ve){U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,Y,oe,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xe,Le[he].width,Le[he].height,0,Y,oe,Le[he].data);for(let $=0;$<_e.length;$++){let Ce=_e[$].image[he].image;U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$+1,0,0,Ce.width,Ce.height,Y,oe,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$+1,xe,Ce.width,Ce.height,0,Y,oe,Ce.data)}}else{U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Y,oe,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xe,Y,oe,Le[he]);for(let $=0;$<_e.length;$++){let me=_e[$];U?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$+1,0,0,Y,oe,me.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,$+1,xe,Y,oe,me.image[he])}}}g(v)&&d(i.TEXTURE_CUBE_MAP),se.__version=de.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function pe(R,v,z,Q,de,se){let De=r.convert(z.format,z.colorSpace),be=r.convert(z.type),Be=S(z.internalFormat,De,be,z.colorSpace),Oe=n.get(v),ve=n.get(z);if(ve.__renderTarget=v,!Oe.__hasExternalTextures){let Le=Math.max(1,v.width>>se),q=Math.max(1,v.height>>se);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,se,Be,Le,q,v.depth,0,De,be,null):t.texImage2D(de,se,Be,Le,q,0,De,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,de,ve.__webglTexture,0,Ee(v)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,de,ve.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Q=v.depthTexture,de=Q&&Q.isDepthTexture?Q.type:null,se=x(v.stencilBuffer,de),De=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Ee(v);fe(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,se,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,R)}else{let Q=v.textures;for(let de=0;de<Q.length;de++){let se=Q[de],De=r.convert(se.format,se.colorSpace),be=r.convert(se.type),Be=S(se.internalFormat,De,be,se.colorSpace),Oe=Ee(v);z&&fe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Be,v.width,v.height):fe(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Be,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Be,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(v.depthTexture);Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),B(v.depthTexture,0);let de=Q.__webglTexture,se=Ee(v);if(v.depthTexture.format===ss)fe(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(v.depthTexture.format===gs)fe(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ee(R){let v=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let de=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",de)};Q.addEventListener("dispose",de),v.__depthDisposeCallback=de}v.__boundDepthTexture=Q}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Q=R.texture.mipmaps;Q&&Q.length>0?ye(v.__webglFramebuffer[0],R):ye(v.__webglFramebuffer,R)}else if(z){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ie(v.__webglDepthbuffer[Q],R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}else{let Q=R.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ie(v.__webglDepthbuffer,R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,v,z){let Q=n.get(R);v!==void 0&&pe(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ee(R)}function I(R){let v=R.texture,z=n.get(R),Q=n.get(v);R.addEventListener("dispose",D);let de=R.textures,se=R.isWebGLCubeRenderTarget===!0,De=de.length>1;if(De||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,o.memory.textures++),se){z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[be]=[];for(let Be=0;Be<v.mipmaps.length;Be++)z.__webglFramebuffer[be][Be]=i.createFramebuffer()}else z.__webglFramebuffer[be]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let be=0;be<v.mipmaps.length;be++)z.__webglFramebuffer[be]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(De)for(let be=0,Be=de.length;be<Be;be++){let Oe=n.get(de[be]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&fe(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Be=de[be];z.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[be]);let Oe=r.convert(Be.format,Be.colorSpace),ve=r.convert(Be.type),Le=S(Be.internalFormat,Oe,ve,Be.colorSpace,R.isXRRenderTarget===!0),q=Ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,z.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),le(i.TEXTURE_CUBE_MAP,v);for(let be=0;be<6;be++)if(v.mipmaps&&v.mipmaps.length>0)for(let Be=0;Be<v.mipmaps.length;Be++)pe(z.__webglFramebuffer[be][Be],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be);else pe(z.__webglFramebuffer[be],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let be=0,Be=de.length;be<Be;be++){let Oe=de[be],ve=n.get(Oe),Le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,ve.__webglTexture),le(Le,Oe),pe(z.__webglFramebuffer,R,Oe,i.COLOR_ATTACHMENT0+be,Le,0),g(Oe)&&d(Le)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Q.__webglTexture),le(be,v),v.mipmaps&&v.mipmaps.length>0)for(let Be=0;Be<v.mipmaps.length;Be++)pe(z.__webglFramebuffer[Be],R,v,i.COLOR_ATTACHMENT0,be,Be);else pe(z.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,be,0);g(v)&&d(be),t.unbindTexture()}R.depthBuffer&&ee(R)}function ae(R){let v=R.textures;for(let z=0,Q=v.length;z<Q;z++){let de=v[z];if(g(de)){let se=M(R),De=n.get(de).__webglTexture;t.bindTexture(se,De),d(se),t.unbindTexture()}}}let re=[],te=[];function K(R){if(R.samples>0){if(fe(R)===!1){let v=R.textures,z=R.width,Q=R.height,de=i.COLOR_BUFFER_BIT,se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(R),be=v.length>1;if(be)for(let Oe=0;Oe<v.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Oe=0;Oe<v.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let ve=n.get(v[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,z,Q,0,0,z,Q,de,i.NEAREST),l===!0&&(re.length=0,te.length=0,re.push(i.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(re.push(se),te.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Oe=0;Oe<v.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let ve=n.get(v[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Se(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Ve(R,v){let z=R.colorSpace,Q=R.format,de=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==bi&&z!==$n&&(ot.getTransfer(z)===ht?(Q!==It||de!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=ue,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=fe}function vg(i,e){function t(n,s=$n){let r,o=ot.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===It)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Uc)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===gr||n===_r||n===xr||n===yr)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Zo||n===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Zo)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===da||n===fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:Mg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new tl,d={},M=t.getContextAttributes(),S=null,x=null,A=[],T=[],D=new Te,N=null,E=new Ot;E.viewport=new lt;let y=new Ot;y.viewport=new lt;let P=[E,y],C=new bo,w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=A[X];return Z===void 0&&(Z=new as,A[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=A[X];return Z===void 0&&(Z=new as,A[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=A[X];return Z===void 0&&(Z=new as,A[X]=Z),Z.getHandSpace()};function B(X){let Z=T.indexOf(X.inputSource);if(Z===-1)return;let pe=A[Z];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||o),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",W);for(let X=0;X<A.length;X++){let Z=T[X];Z!==null&&(T[X]=null,A[X].disconnect(Z))}w=null,F=null,g.reset();for(let X in d)delete d[X];e.setRenderTarget(S),p=null,f=null,u=null,s=null,x=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ie=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?gs:ss,Ie=M.stencil?ms:di);let ee={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new In(f.textureWidth,f.textureHeight,{format:It,type:Tn,depthTexture:new Js(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new In(p.framebufferWidth,p.framebufferHeight,{format:It,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(X){for(let Z=0;Z<X.removed.length;Z++){let pe=X.removed[Z],Ie=T.indexOf(pe);Ie>=0&&(T[Ie]=null,A[Ie].disconnect(pe))}for(let Z=0;Z<X.added.length;Z++){let pe=X.added[Z],Ie=T.indexOf(pe);if(Ie===-1){for(let ee=0;ee<A.length;ee++)if(ee>=T.length){T.push(pe),Ie=ee;break}else if(T[ee]===null){T[ee]=pe,Ie=ee;break}if(Ie===-1)break}let ye=A[Ie];ye&&ye.connect(pe)}}let O=new L,J=new L;function ie(X,Z,pe){O.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(pe.matrixWorld);let Ie=O.distanceTo(J),ye=Z.projectionMatrix.elements,ee=pe.projectionMatrix.elements,ue=ye[14]/(ye[10]-1),I=ye[14]/(ye[10]+1),ae=(ye[9]+1)/ye[5],re=(ye[9]-1)/ye[5],te=(ye[8]-1)/ye[0],K=(ee[8]+1)/ee[0],Ee=ue*te,fe=ue*K,Se=Ie/(-te+K),Ve=Se*-te;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(Se),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ye[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let We=ue+Se,R=I+Se,v=Ee-Ve,z=fe+(Ie-Ve),Q=ae*I/R*We,de=re*I/R*We;X.projectionMatrix.makePerspective(v,z,Q,de,We,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ce(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,pe=X.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),C.near=y.near=E.near=Z,C.far=y.far=E.far=pe,(w!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),w=C.near,F=C.far),C.layers.mask=X.layers.mask|6,E.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let Ie=X.parent,ye=C.cameras;ce(C,Ie);for(let ee=0;ee<ye.length;ee++)ce(ye[ee],Ie);ye.length===2?ie(C,E,y):C.projectionMatrix.copy(E.projectionMatrix),le(X,C,Ie)};function le(X,Z,pe){pe===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=eo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(X){return d[X]};let Ae=null;function ze(X,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ie=!1;pe.length!==C.cameras.length&&(C.cameras.length=0,Ie=!0);for(let I=0;I<pe.length;I++){let ae=pe[I],re=null;if(p!==null)re=p.getViewport(ae);else{let K=u.getViewSubImage(f,ae);re=K.viewport,I===0&&(e.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(x))}let te=P[I];te===void 0&&(te=new Ot,te.layers.enable(I),te.viewport=new lt,P[I]=te),te.matrix.fromArray(ae.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ae.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(re.x,re.y,re.width,re.height),I===0&&(C.matrix.copy(te.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ie===!0&&C.cameras.push(te)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let I=u.getDepthInformation(pe[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<pe.length;I++){let ae=pe[I].camera;if(ae){let re=d[ae];re||(re=new Ks,d[ae]=re);let te=u.getCameraImage(ae);re.sourceTexture=te}}}}for(let pe=0;pe<A.length;pe++){let Ie=T[pe],ye=A[pe];Ie!==null&&ye!==void 0&&ye.update(Ie,Z,c||o)}Ae&&Ae(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let Re=new jh;Re.setAnimationLoop(ze),this.setAnimationLoop=function(X){Ae=X},this.dispose=function(){}}},Fi=new Qt,Sg=new at;function bg(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Bc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,M,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Bt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Bt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let M=e.get(d),S=M.envMap,x=M.envMapRotation;S&&(g.envMap.value=S,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Fi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=S*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let M=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));let A=S.program;n.updateUBOMapping(M,A);let T=e.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){let S=u();M.__bindingPointIndex=S;let x=i.createBuffer(),A=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,D=x.length;T<D;T++){let N=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,y=N.length;E<y;E++){let P=N[E];if(p(P,T,E,A)===!0){let C=P.__offset,w=Array.isArray(P.value)?P.value:[P.value],F=0;for(let B=0;B<w.length;B++){let H=w[B],W=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+F,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,x,A){let T=M.value,D=S+"_"+x;if(A[D]===void 0)return typeof T=="number"||typeof T=="boolean"?A[D]=T:A[D]=T.clone(),!0;{let N=A[D];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return A[D]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function m(M){let S=M.uniforms,x=0,A=16;for(let D=0,N=S.length;D<N;D++){let E=Array.isArray(S[D])?S[D]:[S[D]];for(let y=0,P=E.length;y<P;y++){let C=E[y],w=Array.isArray(C.value)?C.value:[C.value];for(let F=0,B=w.length;F<B;F++){let H=w[F],W=_(H),O=x%A,J=O%W.boundary,ie=O+J;x+=J,ie!==0&&A-ie<W.storage&&(x+=A-ie),C.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=W.storage}}}let T=x%A;return T>0&&(x+=A-T),M.__size=x,M.__cache={},this}function _(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Sa=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=vt;let T=0,D=0,N=null,E=-1,y=null,P=new lt,C=new lt,w=null,F=new Ke(0),B=0,H=t.width,W=t.height,O=1,J=null,ie=null,ce=new lt(0,0,H,W),le=new lt(0,0,H,W),Ae=!1,ze=new cs,Re=!1,X=!1,Z=new at,pe=new L,Ie=new lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ue(){return N===null?O:1}let I=n;function ae(b,G){return t.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){let G="webgl2";if(I=ae(G,b),I===null)throw ae(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let re,te,K,Ee,fe,Se,Ve,We,R,v,z,Q,de,se,De,be,Be,Oe,ve,Le,q,Y,oe,xe;function U(){re=new V0(I),re.init(),Y=new vg(I,re),te=new F0(I,re,e,Y),K=new xg(I,re),te.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),Ee=new q0(I),fe=new rg,Se=new yg(I,re,K,fe,te,Y,Ee),Ve=new B0(x),We=new k0(x),R=new Kd(I),oe=new U0(I,R),v=new W0(I,R,Ee,oe),z=new $0(I,v,R,Ee),ve=new Y0(I,te,Se),be=new O0(fe),Q=new sg(x,Ve,We,re,te,oe,be),de=new bg(x,fe),se=new ag,De=new fg(re),Oe=new D0(x,Ve,We,K,z,p,l),Be=new gg(x,z,te),xe=new Tg(I,Ee,te,K),Le=new N0(I,re,Ee),q=new X0(I,re,Ee),Ee.programs=Q.programs,x.capabilities=te,x.extensions=re,x.properties=fe,x.renderLists=se,x.shadowMap=Be,x.state=K,x.info=Ee}U();let ge=new nl(x,I);this.xr=ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(H,W,!1))},this.getSize=function(b){return b.set(H,W)},this.setSize=function(b,G,j=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,W=G,t.width=Math.floor(b*O),t.height=Math.floor(G*O),j===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(H*O,W*O).floor()},this.setDrawingBufferSize=function(b,G,j){H=b,W=G,O=j,t.width=Math.floor(b*j),t.height=Math.floor(G*j),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ce)},this.setViewport=function(b,G,j,ne){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,G,j,ne),K.viewport(P.copy(ce).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,G,j,ne){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,G,j,ne),K.scissor(C.copy(le).multiplyScalar(O).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(b){K.setScissorTest(Ae=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,j=!0){let ne=0;if(b){let k=!1;if(N!==null){let we=N.texture.format;k=we===Vo||we===ko||we===Go}if(k){let we=N.texture.type,Fe=we===Tn||we===di||we===fs||we===ms||we===Bo||we===Ho,ke=Oe.getClearColor(),Ge=Oe.getClearAlpha(),$e=ke.r,Ze=ke.g,Xe=ke.b;Fe?(m[0]=$e,m[1]=Ze,m[2]=Xe,m[3]=Ge,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=$e,_[1]=Ze,_[2]=Xe,_[3]=Ge,I.clearBufferiv(I.COLOR,0,_))}else ne|=I.COLOR_BUFFER_BIT}G&&(ne|=I.DEPTH_BUFFER_BIT),j&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe.dispose(),se.dispose(),De.dispose(),fe.dispose(),Ve.dispose(),We.dispose(),z.dispose(),oe.dispose(),xe.dispose(),Q.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Pt),ge.removeEventListener("sessionend",_n),ln.stop()};function Me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=Ee.autoReset,G=Be.enabled,j=Be.autoUpdate,ne=Be.needsUpdate,k=Be.type;U(),Ee.autoReset=b,Be.enabled=G,Be.autoUpdate=j,Be.needsUpdate=ne,Be.type=k}function _e(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){let G=b.target;G.removeEventListener("dispose",he),$(G)}function $(b){me(b),fe.remove(b)}function me(b){let G=fe.get(b).programs;G!==void 0&&(G.forEach(function(j){Q.releaseProgram(j)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,j,ne,k,we){G===null&&(G=ye);let Fe=k.isMesh&&k.matrixWorld.determinant()<0,ke=Bu(b,G,j,ne,k);K.setMaterial(ne,Fe);let Ge=j.index,$e=1;if(ne.wireframe===!0){if(Ge=v.getWireframeAttribute(j),Ge===void 0)return;$e=2}let Ze=j.drawRange,Xe=j.attributes.position,st=Ze.start*$e,ut=(Ze.start+Ze.count)*$e;we!==null&&(st=Math.max(st,we.start*$e),ut=Math.min(ut,(we.start+we.count)*$e)),Ge!==null?(st=Math.max(st,0),ut=Math.min(ut,Ge.count)):Xe!=null&&(st=Math.max(st,0),ut=Math.min(ut,Xe.count));let St=ut-st;if(St<0||St===1/0)return;oe.setup(k,ne,ke,j,Ge);let mt,dt=Le;if(Ge!==null&&(mt=R.get(Ge),dt=q,dt.setIndex(mt)),k.isMesh)ne.wireframe===!0?(K.setLineWidth(ne.wireframeLinewidth*ue()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(k.isLine){let Ye=ne.linewidth;Ye===void 0&&(Ye=1),K.setLineWidth(Ye*ue()),k.isLineSegments?dt.setMode(I.LINES):k.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else k.isPoints?dt.setMode(I.POINTS):k.isSprite&&dt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ye=k._multiDrawStarts,xt=k._multiDrawCounts,ct=k._multiDrawCount,tn=Ge?R.get(Ge).bytesPerElement:1,ki=fe.get(ne).currentProgram.getUniforms();for(let nn=0;nn<ct;nn++)ki.setValue(I,"_gl_DrawID",nn),dt.render(Ye[nn]/tn,xt[nn])}else if(k.isInstancedMesh)dt.renderInstances(st,St,k.count);else if(j.isInstancedBufferGeometry){let Ye=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xt=Math.min(j.instanceCount,Ye);dt.renderInstances(st,St,xt)}else dt.render(st,St)};function Ce(b,G,j){b.transparent===!0&&b.side===it&&b.forceSinglePass===!1?(b.side=Bt,b.needsUpdate=!0,Nt(b,G,j),b.side=Vn,b.needsUpdate=!0,Nt(b,G,j),b.side=it):Nt(b,G,j)}this.compile=function(b,G,j=null){j===null&&(j=b),d=De.get(j),d.init(G),S.push(d),j.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),b!==j&&b.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let ne=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let we=k.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let ke=we[Fe];Ce(ke,j,k),ne.add(ke)}else Ce(we,j,k),ne.add(we)}),d=S.pop(),ne},this.compileAsync=function(b,G,j=null){let ne=this.compile(b,G,j);return new Promise(k=>{function we(){if(ne.forEach(function(Fe){fe.get(Fe).currentProgram.isReady()&&ne.delete(Fe)}),ne.size===0){k(b);return}setTimeout(we,10)}re.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let He=null;function et(b){He&&He(b)}function Pt(){ln.stop()}function _n(){ln.start()}let ln=new jh;ln.setAnimationLoop(et),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(b){He=b,ge.setAnimationLoop(b),b===null?ln.stop():ln.start()},ge.addEventListener("sessionstart",Pt),ge.addEventListener("sessionend",_n),this.render=function(b,G){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(b,G,this);if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(G),G=ge.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,N),d=De.get(b,S.length),d.init(G),S.push(d),Z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ze.setFromProjectionMatrix(Z,Mn,G.reversedDepth),X=this.localClippingEnabled,Re=be.init(this.clippingPlanes,X),g=se.get(b,M.length),g.init(),M.push(g),ge.enabled===!0&&ge.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&Gi(we,G,-1/0,x.sortObjects)}Gi(b,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,ie),ee=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ee&&Oe.addToRenderList(g,b),this.info.render.frame++,Re===!0&&be.beginShadows();let j=d.state.shadowsArray;Be.render(j,b,G),Re===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,k=g.transmissive;if(d.setupLights(),G.isArrayCamera){let we=G.cameras;if(k.length>0)for(let Fe=0,ke=we.length;Fe<ke;Fe++){let Ge=we[Fe];Qn(ne,k,b,Ge)}ee&&Oe.render(b);for(let Fe=0,ke=we.length;Fe<ke;Fe++){let Ge=we[Fe];br(g,b,Ge,Ge.viewport)}}else k.length>0&&Qn(ne,k,b,G),ee&&Oe.render(b),br(g,b,G);N!==null&&D===0&&(Se.updateMultisampleRenderTarget(N),Se.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(x,b,G),oe.resetDefaultState(),E=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],Re===!0&&be.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Gi(b,G,j,ne){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ze.intersectsSprite(b)){ne&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let Fe=z.update(b),ke=b.material;ke.visible&&g.push(b,Fe,ke,j,Ie.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ze.intersectsObject(b))){let Fe=z.update(b),ke=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ie.copy(Fe.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(ke)){let Ge=Fe.groups;for(let $e=0,Ze=Ge.length;$e<Ze;$e++){let Xe=Ge[$e],st=ke[Xe.materialIndex];st&&st.visible&&g.push(b,Fe,st,j,Ie.z,Xe)}}else ke.visible&&g.push(b,Fe,ke,j,Ie.z,null)}}let we=b.children;for(let Fe=0,ke=we.length;Fe<ke;Fe++)Gi(we[Fe],G,j,ne)}function br(b,G,j,ne){let k=b.opaque,we=b.transmissive,Fe=b.transparent;d.setupLightsView(j),Re===!0&&be.setGlobalState(x.clippingPlanes,j),ne&&K.viewport(P.copy(ne)),k.length>0&&Xt(k,G,j),we.length>0&&Xt(we,G,j),Fe.length>0&&Xt(Fe,G,j),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Qn(b,G,j,ne){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ne.id]===void 0&&(d.state.transmissionRenderTarget[ne.id]=new In(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ps:Tn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let we=d.state.transmissionRenderTarget[ne.id],Fe=ne.viewport||P;we.setSize(Fe.z*x.transmissionResolutionScale,Fe.w*x.transmissionResolutionScale);let ke=x.getRenderTarget(),Ge=x.getActiveCubeFace(),$e=x.getActiveMipmapLevel();x.setRenderTarget(we),x.getClearColor(F),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),ee&&Oe.render(j);let Ze=x.toneMapping;x.toneMapping=Yn;let Xe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),d.setupLightsView(ne),Re===!0&&be.setGlobalState(x.clippingPlanes,ne),Xt(b,j,ne),Se.updateMultisampleRenderTarget(we),Se.updateRenderTargetMipmap(we),re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let ut=0,St=G.length;ut<St;ut++){let mt=G[ut],dt=mt.object,Ye=mt.geometry,xt=mt.material,ct=mt.group;if(xt.side===it&&dt.layers.test(ne.layers)){let tn=xt.side;xt.side=Bt,xt.needsUpdate=!0,Tr(dt,j,ne,Ye,xt,ct),xt.side=tn,xt.needsUpdate=!0,st=!0}}st===!0&&(Se.updateMultisampleRenderTarget(we),Se.updateRenderTargetMipmap(we))}x.setRenderTarget(ke,Ge,$e),x.setClearColor(F,B),Xe!==void 0&&(ne.viewport=Xe),x.toneMapping=Ze}function Xt(b,G,j){let ne=G.isScene===!0?G.overrideMaterial:null;for(let k=0,we=b.length;k<we;k++){let Fe=b[k],ke=Fe.object,Ge=Fe.geometry,$e=Fe.group,Ze=Fe.material;Ze.allowOverride===!0&&ne!==null&&(Ze=ne),ke.layers.test(j.layers)&&Tr(ke,G,j,Ge,Ze,$e)}}function Tr(b,G,j,ne,k,we){b.onBeforeRender(x,G,j,ne,k,we),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(x,G,j,ne,b,we),k.transparent===!0&&k.side===it&&k.forceSinglePass===!1?(k.side=Bt,k.needsUpdate=!0,x.renderBufferDirect(j,G,ne,k,b,we),k.side=Vn,k.needsUpdate=!0,x.renderBufferDirect(j,G,ne,k,b,we),k.side=it):x.renderBufferDirect(j,G,ne,k,b,we),b.onAfterRender(x,G,j,ne,k,we)}function Nt(b,G,j){G.isScene!==!0&&(G=ye);let ne=fe.get(b),k=d.state.lights,we=d.state.shadowsArray,Fe=k.state.version,ke=Q.getParameters(b,k.state,we,G,j),Ge=Q.getProgramCacheKey(ke),$e=ne.programs;ne.environment=b.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(b.isMeshStandardMaterial?We:Ve).get(b.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",he),$e=new Map,ne.programs=$e);let Ze=$e.get(Ge);if(Ze!==void 0){if(ne.currentProgram===Ze&&ne.lightsStateVersion===Fe)return wr(b,ke),Ze}else ke.uniforms=Q.getUniforms(b),b.onBeforeCompile(ke,x),Ze=Q.acquireProgram(ke,Ge),$e.set(Ge,Ze),ne.uniforms=ke.uniforms;let Xe=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xe.clippingPlanes=be.uniform),wr(b,ke),ne.needsLights=zu(b),ne.lightsStateVersion=Fe,ne.needsLights&&(Xe.ambientLightColor.value=k.state.ambient,Xe.lightProbe.value=k.state.probe,Xe.directionalLights.value=k.state.directional,Xe.directionalLightShadows.value=k.state.directionalShadow,Xe.spotLights.value=k.state.spot,Xe.spotLightShadows.value=k.state.spotShadow,Xe.rectAreaLights.value=k.state.rectArea,Xe.ltc_1.value=k.state.rectAreaLTC1,Xe.ltc_2.value=k.state.rectAreaLTC2,Xe.pointLights.value=k.state.point,Xe.pointLightShadows.value=k.state.pointShadow,Xe.hemisphereLights.value=k.state.hemi,Xe.directionalShadowMap.value=k.state.directionalShadowMap,Xe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Xe.spotShadowMap.value=k.state.spotShadowMap,Xe.spotLightMatrix.value=k.state.spotLightMatrix,Xe.spotLightMap.value=k.state.spotLightMap,Xe.pointShadowMap.value=k.state.pointShadowMap,Xe.pointShadowMatrix.value=k.state.pointShadowMatrix),ne.currentProgram=Ze,ne.uniformsList=null,Ze}function At(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=vs.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function wr(b,G){let j=fe.get(b);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Bu(b,G,j,ne,k){G.isScene!==!0&&(G=ye),Se.resetTextureUnits();let we=G.fog,Fe=ne.isMeshStandardMaterial?G.environment:null,ke=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bi,Ge=(ne.isMeshStandardMaterial?We:Ve).get(ne.envMap||Fe),$e=ne.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ze=!!j.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,ut=!!j.morphAttributes.color,St=Yn;ne.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(St=x.toneMapping);let mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dt=mt!==void 0?mt.length:0,Ye=fe.get(ne),xt=d.state.lights;if(Re===!0&&(X===!0||b!==y)){let Wt=b===y&&ne.id===E;be.setState(ne,b,Wt)}let ct=!1;ne.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==xt.state.version||Ye.outputColorSpace!==ke||k.isBatchedMesh&&Ye.batching===!1||!k.isBatchedMesh&&Ye.batching===!0||k.isBatchedMesh&&Ye.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ye.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ye.instancing===!1||!k.isInstancedMesh&&Ye.instancing===!0||k.isSkinnedMesh&&Ye.skinning===!1||!k.isSkinnedMesh&&Ye.skinning===!0||k.isInstancedMesh&&Ye.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ye.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ye.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ye.instancingMorph===!1&&k.morphTexture!==null||Ye.envMap!==Ge||ne.fog===!0&&Ye.fog!==we||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==be.numPlanes||Ye.numIntersection!==be.numIntersection)||Ye.vertexAlphas!==$e||Ye.vertexTangents!==Ze||Ye.morphTargets!==Xe||Ye.morphNormals!==st||Ye.morphColors!==ut||Ye.toneMapping!==St||Ye.morphTargetsCount!==dt)&&(ct=!0):(ct=!0,Ye.__version=ne.version);let tn=Ye.currentProgram;ct===!0&&(tn=Nt(ne,G,k));let ki=!1,nn=!1,As=!1,yt=tn.getUniforms(),hn=Ye.uniforms;if(K.useProgram(tn.program)&&(ki=!0,nn=!0,As=!0),ne.id!==E&&(E=ne.id,nn=!0),ki||y!==b){K.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(I,"projectionMatrix",b.projectionMatrix),yt.setValue(I,"viewMatrix",b.matrixWorldInverse);let qt=yt.map.cameraPosition;qt!==void 0&&qt.setValue(I,pe.setFromMatrixPosition(b.matrixWorld)),te.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&yt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,nn=!0,As=!0)}if(k.isSkinnedMesh){yt.setOptional(I,k,"bindMatrix"),yt.setOptional(I,k,"bindMatrixInverse");let Wt=k.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),yt.setValue(I,"boneTexture",Wt.boneTexture,Se))}k.isBatchedMesh&&(yt.setOptional(I,k,"batchingTexture"),yt.setValue(I,"batchingTexture",k._matricesTexture,Se),yt.setOptional(I,k,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",k._indirectTexture,Se),yt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",k._colorsTexture,Se));let un=j.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ve.update(k,j,tn),(nn||Ye.receiveShadow!==k.receiveShadow)&&(Ye.receiveShadow=k.receiveShadow,yt.setValue(I,"receiveShadow",k.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(hn.envMap.value=Ge,hn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&(hn.envMapIntensity.value=G.environmentIntensity),nn&&(yt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&Hu(hn,As),we&&ne.fog===!0&&de.refreshFogUniforms(hn,we),de.refreshMaterialUniforms(hn,ne,O,W,d.state.transmissionRenderTarget[b.id]),vs.upload(I,At(Ye),hn,Se)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(vs.upload(I,At(Ye),hn,Se),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&yt.setValue(I,"center",k.center),yt.setValue(I,"modelViewMatrix",k.modelViewMatrix),yt.setValue(I,"normalMatrix",k.normalMatrix),yt.setValue(I,"modelMatrix",k.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Wt=ne.uniformsGroups;for(let qt=0,Fa=Wt.length;qt<Fa;qt++){let gi=Wt[qt];xe.update(gi,tn),xe.bind(gi,tn)}}return tn}function Hu(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function zu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,G,j){let ne=fe.get(b);ne.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),fe.get(b.texture).__webglTexture=G,fe.get(b.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:j,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let j=fe.get(b);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let Gu=I.createFramebuffer();this.setRenderTarget=function(b,G=0,j=0){N=b,T=G,D=j;let ne=!0,k=null,we=!1,Fe=!1;if(b){let Ge=fe.get(b);if(Ge.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(Ge.__webglFramebuffer===void 0)Se.setupRenderTarget(b);else if(Ge.__hasExternalTextures)Se.rebindTextures(b,fe.get(b.texture).__webglTexture,fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xe=b.depthTexture;if(Ge.__boundDepthTexture!==Xe){if(Xe!==null&&fe.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(b)}}let $e=b.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Fe=!0);let Ze=fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?k=Ze[G][j]:k=Ze[G],we=!0):b.samples>0&&Se.useMultisampledRTT(b)===!1?k=fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?k=Ze[j]:k=Ze,P.copy(b.viewport),C.copy(b.scissor),w=b.scissorTest}else P.copy(ce).multiplyScalar(O).floor(),C.copy(le).multiplyScalar(O).floor(),w=Ae;if(j!==0&&(k=Gu),K.bindFramebuffer(I.FRAMEBUFFER,k)&&ne&&K.drawBuffers(b,k),K.viewport(P),K.scissor(C),K.setScissorTest(w),we){let Ge=fe.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ge.__webglTexture,j)}else if(Fe){let Ge=G;for(let $e=0;$e<b.textures.length;$e++){let Ze=fe.get(b.textures[$e]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+$e,Ze.__webglTexture,j,Ge)}}else if(b!==null&&j!==0){let Ge=fe.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,j)}E=-1},this.readRenderTargetPixels=function(b,G,j,ne,k,we,Fe,ke=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ge=Ge[Fe]),Ge){K.bindFramebuffer(I.FRAMEBUFFER,Ge);try{let $e=b.textures[ke],Ze=$e.format,Xe=$e.type;if(!te.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ne&&j>=0&&j<=b.height-k&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke),I.readPixels(G,j,ne,k,Y.convert(Ze),Y.convert(Xe),we))}finally{let $e=N!==null?fe.get(N).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,G,j,ne,k,we,Fe,ke=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ge=Ge[Fe]),Ge)if(G>=0&&G<=b.width-ne&&j>=0&&j<=b.height-k){K.bindFramebuffer(I.FRAMEBUFFER,Ge);let $e=b.textures[ke],Ze=$e.format,Xe=$e.type;if(!te.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.bufferData(I.PIXEL_PACK_BUFFER,we.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke),I.readPixels(G,j,ne,k,Y.convert(Ze),Y.convert(Xe),0);let ut=N!==null?fe.get(N).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,ut);let St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Eh(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,we),I.deleteBuffer(st),I.deleteSync(St),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,j=0){let ne=Math.pow(2,-j),k=Math.floor(b.image.width*ne),we=Math.floor(b.image.height*ne),Fe=G!==null?G.x:0,ke=G!==null?G.y:0;Se.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Fe,ke,k,we),K.unbindTexture()};let ku=I.createFramebuffer(),Vu=I.createFramebuffer();this.copyTextureToTexture=function(b,G,j=null,ne=null,k=0,we=null){we===null&&(k!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=k,k=0):we=0);let Fe,ke,Ge,$e,Ze,Xe,st,ut,St,mt=b.isCompressedTexture?b.mipmaps[we]:b.image;if(j!==null)Fe=j.max.x-j.min.x,ke=j.max.y-j.min.y,Ge=j.isBox3?j.max.z-j.min.z:1,$e=j.min.x,Ze=j.min.y,Xe=j.isBox3?j.min.z:0;else{let un=Math.pow(2,-k);Fe=Math.floor(mt.width*un),ke=Math.floor(mt.height*un),b.isDataArrayTexture?Ge=mt.depth:b.isData3DTexture?Ge=Math.floor(mt.depth*un):Ge=1,$e=0,Ze=0,Xe=0}ne!==null?(st=ne.x,ut=ne.y,St=ne.z):(st=0,ut=0,St=0);let dt=Y.convert(G.format),Ye=Y.convert(G.type),xt;G.isData3DTexture?(Se.setTexture3D(G,0),xt=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Se.setTexture2DArray(G,0),xt=I.TEXTURE_2D_ARRAY):(Se.setTexture2D(G,0),xt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ki=I.getParameter(I.UNPACK_SKIP_PIXELS),nn=I.getParameter(I.UNPACK_SKIP_ROWS),As=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);let yt=b.isDataArrayTexture||b.isData3DTexture,hn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let un=fe.get(b),Wt=fe.get(G),qt=fe.get(un.__renderTarget),Fa=fe.get(Wt.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let gi=0;gi<Ge;gi++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fe.get(b).__webglTexture,k,Xe+gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fe.get(G).__webglTexture,we,St+gi)),I.blitFramebuffer($e,Ze,Fe,ke,st,ut,Fe,ke,I.DEPTH_BUFFER_BIT,I.NEAREST);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||fe.has(b)){let un=fe.get(b),Wt=fe.get(G);K.bindFramebuffer(I.READ_FRAMEBUFFER,ku),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vu);for(let qt=0;qt<Ge;qt++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,k,Xe+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,k),hn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,we,St+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,we),k!==0?I.blitFramebuffer($e,Ze,Fe,ke,st,ut,Fe,ke,I.COLOR_BUFFER_BIT,I.NEAREST):hn?I.copyTexSubImage3D(xt,we,st,ut,St+qt,$e,Ze,Fe,ke):I.copyTexSubImage2D(xt,we,st,ut,$e,Ze,Fe,ke);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else hn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(xt,we,st,ut,St,Fe,ke,Ge,dt,Ye,mt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(xt,we,st,ut,St,Fe,ke,Ge,dt,mt.data):I.texSubImage3D(xt,we,st,ut,St,Fe,ke,Ge,dt,Ye,mt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,we,st,ut,Fe,ke,dt,Ye,mt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,we,st,ut,mt.width,mt.height,dt,mt.data):I.texSubImage2D(I.TEXTURE_2D,we,st,ut,Fe,ke,dt,Ye,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ki),I.pixelStorei(I.UNPACK_SKIP_ROWS,nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,As),we===0&&G.generateMipmaps&&I.generateMipmap(xt),K.unbindTexture()},this.initRenderTarget=function(b){fe.get(b).__webglFramebuffer===void 0&&Se.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Se.setTextureCube(b,0):b.isData3DTexture?Se.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Se.setTexture2DArray(b,0):Se.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){T=0,D=0,N=null,K.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Ta=class extends Ti{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new wt({side:Bt}),n=new wt,s=new hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new V(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new pn(e,n,6),a=new bt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new V(e,Ss(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new V(e,Ss(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new V(e,Ss(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new V(e,Ss(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new V(e,Ss(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new V(e,Ss(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ss(i){return new ar({color:0,emissive:16777215,emissiveIntensity:i})}var su={window_row:"x = window_x0 + 0.533*i, y, z ; i = 0..42 without 24 and 32, counted from the tail; i < 8 lie on the tail cone and curve inwards",window_x0:-11.3732,window_y:4.7393,window_z:2.1368,window_pitch:.533,edge_light_z:4.2823,edge_light_y:.0914,edge_light_pitch:6.0933,edge_light_x0_at_belt_0:-17.0381,piano_key_x_f1035:[-15.7029,-10.9338],piano_key_first_inner_z:.4611,piano_key_width:.5401,piano_key_pitch:1.0686,centre_dash_x0_f1035:-2.8375,centre_dash_length:3.2029,centre_dash_pitch:6.1014};var ru={engine_cut_f165:{plane_z:5.796,points_used:47,camera_frame:162,pixels:{nacelle_upper_outer:[[413,485],[480,470],[585,460],[690,460],[780,471]],nacelle_upper_inner:[[417,492],[470,486],[565,488],[660,503],[745,513],[780,522]],pylon_lower_edge:[[150,490],[230,513],[375,497],[413,485]],core_cowl_upper:[[272,556],[312,544],[400,536],[480,531],[560,538],[650,556],[688,573],[490,583],[405,565]],plug_upper:[[228,608],[257,586],[290,574],[318,575],[318,598]],plug_lower:[[230,616],[262,646],[293,667],[320,672],[320,648]],core_cowl_lower:[[277,679],[320,702],[410,705],[640,752],[682,770],[650,778],[560,771],[480,757]],nacelle_lower_inner:[[420,778],[475,799],[560,818],[650,827],[735,842]],nacelle_lower_outer:[[490,813],[580,847],[690,875],[780,890]]},xy_metres:{nacelle_upper_outer:[[4.032,2.795],[4.495,2.926],[5.189,3.042],[5.85,3.095],[6.393,3.075]],nacelle_upper_inner:[[4.059,2.753],[4.426,2.822],[5.06,2.864],[5.668,2.828],[6.19,2.816],[6.401,2.784]],pylon_lower_edge:[[2.058,2.594],[2.68,2.497],[3.761,2.696],[4.032,2.795]],core_cowl_upper:[[2.991,2.244],[3.294,2.353],[3.935,2.466],[4.492,2.55],[5.028,2.559],[5.609,2.507],[5.849,2.43],[4.558,2.233],[3.967,2.285]],plug_upper:[[2.639,1.862],[2.87,2.034],[3.124,2.14],[3.333,2.155],[3.329,2.005]],plug_lower:[[2.653,1.81],[2.894,1.636],[3.127,1.524],[3.33,1.516],[3.335,1.676]],core_cowl_lower:[[3.002,1.428],[3.325,1.315],[3.988,1.384],[5.56,1.302],[5.831,1.229],[5.626,1.148],[5.032,1.104],[4.482,1.113]],nacelle_lower_inner:[[4.053,.911],[4.444,.832],[5.032,.801],[5.63,.839],[6.174,.834]],nacelle_lower_outer:[[4.549,.757],[5.168,.635],[5.893,.578],[6.461,.583]]}},wing_cut_flap_out_f345:{plane_z:8.5,points_used:7,camera_frame:342,pixels:{main_box_upper_f345:[[320,580.8],[373.3,574.2],[456.7,566.7],[556.7,563.3],[640,565.8],[723.3,577.5],[765,594.2],[802.5,617.1],[823.3,640]],main_box_lower_f345:[[785.8,667],[723.3,665],[640,657.5],[556.7,646.3],[448.3,630]],flap_cove_f345:[[320,588],[348.3,590],[373.3,598.3],[390,608.8]],flap_upper_f345:[[174.2,646.3],[204.6,627.5],[244.2,610],[277.5,605.8],[302.5,607.5],[315,617]],flap_lower_f345:[[304.6,627.5],[244.2,635.8],[174.2,646.3]],track_fairing_lower_f345:[[310.8,667],[369,675.4],[431.7,677.5],[502.5,667],[527.5,650.4]],slat_outer_f345:[[802.5,594.2],[848.3,623.3],[885.8,656.7],[904.6,681.7],[902.5,694.2],[890,700.4],[862.9,698.3]],slat_inner_f345:[[870,679.6],[867,656.7],[848.3,631.7],[823.3,608.8]]},xy_metres:{main_box_upper_f345:[[-1.931,3.393],[-1.605,3.459],[-1.112,3.544],[-.545,3.612],[-.09,3.639],[.351,3.619],[.568,3.554],[.761,3.458],[.869,3.354]],main_box_lower_f345:[[.683,3.198],[.359,3.173],[-.085,3.164],[-.544,3.175],[-1.164,3.198]],flap_cove_f345:[[-1.932,3.354],[-1.758,3.359],[-1.608,3.327],[-1.508,3.28]],flap_upper_f345:[[-2.875,2.931],[-2.671,3.06],[-2.411,3.185],[-2.199,3.229],[-2.043,3.235],[-1.967,3.19]],flap_lower_f345:[[-2.033,3.125],[-2.416,3.039],[-2.875,2.931]],track_fairing_lower_f345:[[-2,2.907],[-1.642,2.899],[-1.265,2.929],[-.851,3.031],[-.708,3.136]],slat_outer_f345:[[.758,3.572],[.991,3.45],[1.181,3.303],[1.278,3.19],[1.27,3.126],[1.21,3.089],[1.075,3.084]],slat_inner_f345:[[1.108,3.181],[1.089,3.294],[.992,3.408],[.864,3.51]]}},wing_cut_flap_in_f285:{plane_z:8.5,points_used:7,camera_frame:285,pixels:{upper_with_slat_in_f285:[[228.8,598.3],[265,588],[348.3,577.5],[431.7,570],[515,565],[577.5,564.2],[640,567],[681.7,572.5],[723.3,579.6],[740,582.9],[781.7,597.5],[819.2,615],[844.2,629.6],[858.8,644.2],[854.6,654.6],[844.2,660.8],[823.3,667]],track_fairing_f285:[[179.6,610],[223.3,632.5],[273.3,653.3],[319.2,667],[390,675.4],[431.7,677.5],[473.3,675.4],[504.6,667],[527.5,649.6]],box_lower_f285:[[817,668],[785,667],[723,663],[640,657],[557,646],[448.3,630]],rib_hole_centres_f345:[[504.6,601.7],[568.3,605.8],[633.8,610.8],[760,626.7]]},xy_metres:{upper_with_slat_in_f285:[[-2.549,3.24],[-2.311,3.321],[-1.782,3.429],[-1.273,3.517],[-.783,3.587],[-.426,3.623],[-.079,3.639],[.148,3.631],[.372,3.614],[.46,3.605],[.68,3.55],[.876,3.48],[1.006,3.418],[1.082,3.352],[1.062,3.297],[1.011,3.259],[.905,3.216]],track_fairing_f285:[[-2.878,3.14],[-2.592,3.038],[-2.269,2.951],[-1.977,2.903],[-1.534,2.904],[-1.28,2.92],[-1.03,2.959],[-.845,3.026],[-.711,3.136]],box_lower_f285:[[.872,3.207],[.706,3.194],[.378,3.18],[-.074,3.163],[-.541,3.173],[-1.177,3.195]],rib_hole_centres_f345:[[-.844,3.383],[-.477,3.396],[-.111,3.405],[.57,3.389]]}}};var ou={keyframes:{"0":{az:.61227,el:-.28554,pos:[32.3146,24.9755,46.2513],f:1890,belt:0,pitch:.244,lift:3.28,source:"loop_copy_60"},"12":{az:.61227,el:-.28554,pos:[32.3146,24.9755,46.2513],f:1890,belt:0,pitch:.244,lift:3.28,source:"loop_copy_60"},"30":{az:.61227,el:-.28554,pos:[32.3146,24.9755,46.2513],f:1890,belt:0,pitch:0,lift:0,source:"loop_copy_60"},"60":{az:.61227,el:-.28554,pos:[32.3146,24.9755,46.2513],f:1890,belt:0,pitch:0,lift:0,source:"g4"},"66":{az:.61126,el:-.28574,pos:[32.0355,24.8034,45.9396],f:1887.9,belt:0,pitch:0,lift:0,source:"g4"},"69":{az:.60664,el:-.28452,pos:[30.6963,23.6977,44.3809],f:1884.98,belt:0,pitch:0,lift:0,source:"g4"},"72":{az:.59848,el:-.28145,pos:[28.5842,21.7853,41.9051],f:1899.89,belt:0,pitch:0,lift:0,source:"g4"},"75":{az:.58599,el:-.27725,pos:[25.7547,19.2484,38.5258],f:1923.27,belt:0,pitch:0,lift:0,source:"g4"},"78":{az:.57089,el:-.27273,pos:[22.8987,16.7196,35.0416],f:1949.91,belt:0,pitch:0,lift:0,source:"g4"},"81":{az:.55615,el:-.26814,pos:[20.477,14.5505,31.9647],f:1979.5,belt:0,pitch:0,lift:0,source:"g4"},"84":{az:.54176,el:-.26305,pos:[18.393,12.6573,29.1948],f:2008.1,belt:0,pitch:0,lift:0,source:"g4"},"87":{az:.52678,el:-.25776,pos:[16.5353,10.9935,26.6435],f:2028.66,belt:0,pitch:0,lift:0,source:"g4"},"90":{az:.51138,el:-.25283,pos:[14.9128,9.5595,24.3363],f:2044.36,belt:0,pitch:0,lift:0,source:"g4"},"93":{az:.49614,el:-.24514,pos:[13.492,8.247,22.213],f:2050.6,belt:0,pitch:0,lift:0,source:"g4"},"96":{az:.48322,el:-.23867,pos:[12.2927,7.1345,20.2662],f:2051.85,belt:0,pitch:0,lift:0,source:"g4"},"99":{az:.46982,el:-.23294,pos:[11.3638,6.2626,18.7495],f:2071.14,belt:0,pitch:0,lift:0,source:"g4"},"102":{az:.45962,el:-.22899,pos:[10.7625,5.7031,17.7439],f:2085.44,belt:0,pitch:0,lift:0,source:"g4"},"105":{az:.45326,el:-.2266,pos:[10.4281,5.3952,17.1782],f:2092.11,belt:0,pitch:0,lift:0,source:"g4"},"108":{az:.45139,el:-.22587,pos:[10.3323,5.3031,17.0115],f:2096.49,belt:0,pitch:0,lift:0,source:"g4"},"120":{az:.45243,el:-.2257,pos:[10.2905,5.2704,16.894],f:2087.32,belt:0,pitch:0,lift:0,source:"g4"},"141":{az:.45237,el:-.22594,pos:[10.2586,5.2548,16.8298],f:2089.3,belt:0,pitch:0,lift:0,source:"g4"},"162":{az:.45228,el:-.22623,pos:[10.2262,5.2399,16.7663],f:2091.41,belt:0,pitch:0,lift:0,source:"g4"},"174":{az:.46172,el:-.23634,pos:[11.3425,6.0537,18.9196],f:2099.32,belt:0,pitch:0,lift:0,source:"g4"},"177":{az:.46775,el:-.24278,pos:[12.2186,6.7086,20.6203],f:2099.42,belt:0,pitch:0,lift:0,source:"g4"},"180":{az:.47397,el:-.24958,pos:[13.229,7.4748,22.5427],f:2101.45,belt:null,pitch:0,lift:0,source:"g4"},"183":{az:.47957,el:-.25667,pos:[14.4354,8.4008,24.8248],f:2120.12,belt:null,pitch:0,lift:0,source:"g4"},"186":{az:.48589,el:-.26385,pos:[15.6466,9.3564,27.027],f:2117.93,belt:null,pitch:0,lift:0,source:"g4"},"189":{az:.49274,el:-.27074,pos:[17.05,10.4426,29.4964],f:2127.96,belt:null,pitch:0,lift:0,source:"g4"},"192":{az:.50017,el:-.27879,pos:[18.524,11.6332,31.9786],f:2131.14,belt:1.26,pitch:0,lift:0,source:"g4"},"195":{az:.50709,el:-.28542,pos:[20,12.8162,34.415],f:2127.05,belt:1.6,pitch:0,lift:0,source:"g4"},"198":{az:.51398,el:-.29163,pos:[21.4791,14.0041,36.7798],f:2127.82,belt:1.94,pitch:0,lift:0,source:"g4"},"201":{az:.51894,el:-.29633,pos:[22.4824,14.8439,38.335],f:2125.92,belt:2.28,pitch:0,lift:0,source:"g4"},"204":{az:.52257,el:-.29831,pos:[23.0066,15.2453,39.0629],f:2126.05,belt:2.64,pitch:0,lift:0,source:"g4"},"207":{az:.52365,el:-.2991,pos:[23.1114,15.3401,39.1902],f:2125.52,belt:2.98,pitch:0,lift:0,source:"g4"},"210":{az:.52376,el:-.29902,pos:[23.1003,15.3261,39.1623],f:2125.77,belt:3.32,pitch:0,lift:0,source:"g4"},"213":{az:.52372,el:-.29906,pos:[23.0834,15.3168,39.1351],f:2126.15,belt:3.66,pitch:0,lift:0,source:"g4"},"225":{az:.52358,el:-.29907,pos:[23.0185,15.275,39.0348],f:2128.04,belt:5.02,pitch:0,lift:0,source:"g4"},"240":{az:.52378,el:-.29879,pos:[22.8942,15.175,38.8046],f:2124.5,belt:.64,pitch:0,lift:0,source:"g4"},"246":{az:.51523,el:-.29361,pos:[20.2724,13.9135,36.2545],f:2127.79,belt:null,pitch:0,lift:0,source:"g4"},"249":{az:.50527,el:-.28675,pos:[17.4334,12.533,33.4078],f:2130.9,belt:1.66,pitch:0,lift:0,source:"g4"},"252":{az:.49405,el:-.27813,pos:[14.6079,11.1494,30.4961],f:2131.86,belt:2.02,pitch:0,lift:0,source:"g4"},"255":{az:.48289,el:-.26772,pos:[12.1023,9.8794,27.7725],f:2117.91,belt:null,pitch:0,lift:0,source:"g4"},"258":{az:.47141,el:-.25736,pos:[9.9957,8.8439,25.477],f:2111.27,belt:2.72,pitch:0,lift:0,source:"g4"},"261":{az:.45941,el:-.24705,pos:[8.2842,8.04,23.6821],f:2125.35,belt:null,pitch:0,lift:0,source:"g4"},"264":{az:.44781,el:-.23805,pos:[6.7892,7.3622,22.0179],f:2136.91,belt:null,pitch:0,lift:0,source:"g4"},"267":{az:.42736,el:-.22927,pos:[5.7847,7.0459,21.5525],f:2271.25,belt:null,pitch:0,lift:0,source:"g4"},"270":{az:.42434,el:-.22107,pos:[4.5272,6.3833,19.4744],f:2158.16,belt:null,pitch:0,lift:0,source:"g4"},"273":{az:.41827,el:-.21289,pos:[3.9847,6.0815,18.7857],f:2155.27,belt:null,pitch:0,lift:0,source:"g4"},"276":{az:.41604,el:-.21117,pos:[3.7947,5.9958,18.531],f:2147.23,belt:null,pitch:0,lift:0,source:"g4"},"279":{az:.41614,el:-.21127,pos:[3.8179,6.0102,18.5828],f:2155.8,belt:null,pitch:0,lift:0,source:"g4"},"282":{az:.41613,el:-.21119,pos:[3.8111,6.005,18.5678],f:2154.84,belt:null,pitch:0,lift:0,source:"g4"},"285":{az:.41609,el:-.21124,pos:[3.8176,6.0097,18.585],f:2158.5,belt:null,pitch:0,lift:0,source:"g4"},"288":{az:.41621,el:-.21125,pos:[3.8357,6.0195,18.6239],f:2165.5,belt:null,pitch:0,lift:0,source:"g4"},"291":{az:.41618,el:-.21125,pos:[3.8407,6.0231,18.6385],f:2168.49,belt:null,pitch:0,lift:0,source:"g4"},"300":{az:.41609,el:-.21111,pos:[3.7851,5.9885,18.5106],f:2154.45,belt:null,pitch:0,lift:0,source:"g4"},"321":{az:.41599,el:-.2111,pos:[3.7311,5.9586,18.3901],f:2147.28,belt:null,pitch:0,lift:0,source:"g4"},"342":{az:.41611,el:-.21105,pos:[3.6986,5.9373,18.3124],f:2145.43,belt:null,pitch:0,lift:0,source:"g4"},"357":{az:.41608,el:-.21112,pos:[3.6735,5.9231,18.2561],f:2144.85,belt:null,pitch:0,lift:0,source:"g4"},"360":{az:.41597,el:-.21113,pos:[3.6782,5.9267,18.2715],f:2147.9,belt:null,pitch:0,lift:0,source:"g4"},"396":{az:.40329,el:-.21946,pos:[9.3113,4.8601,16.3411],f:2080.29,belt:null,pitch:0,lift:0,source:"c1"},"399":{az:.40316,el:-.22069,pos:[9.2594,4.8242,16.1448],f:2045.06,belt:null,pitch:0,lift:0,source:"c1"},"402":{az:.40339,el:-.22152,pos:[9.3235,4.8696,16.2889],f:2075.19,belt:null,pitch:0,lift:0,source:"c1"},"405":{az:.40533,el:-.22101,pos:[9.395,4.8917,16.398],f:2099.17,belt:null,pitch:0,lift:0,source:"c1"},"408":{az:.40436,el:-.22336,pos:[9.5905,5.0399,16.886],f:2195.81,belt:null,pitch:0,lift:0,source:"c1"},"411":{az:.40092,el:-.22767,pos:[9.6878,5.1767,17.2258],f:2261.35,belt:null,pitch:0,lift:0,source:"c1"},"414":{az:.39979,el:-.22813,pos:[9.5756,5.1233,16.996],f:2217.75,belt:null,pitch:0,lift:0,source:"c1"},"417":{az:.39816,el:-.23108,pos:[9.5744,5.1725,17.0462],f:2228.83,belt:null,pitch:0,lift:0,source:"c1"},"420":{az:.40044,el:-.22866,pos:[9.5775,5.1263,16.9797],f:2219.71,belt:null,pitch:0,lift:0,source:"c1"},"429":{az:.4002,el:-.23026,pos:[9.5339,5.1213,16.8839],f:2208.45,belt:null,pitch:0,lift:0,source:"c1"},"441":{az:.40127,el:-.22879,pos:[9.5375,5.0955,16.8591],f:2213.22,belt:null,pitch:0,lift:0,source:"c1"},"456":{az:.40055,el:-.22629,pos:[9.5786,5.0905,16.9793],f:2246.03,belt:null,pitch:0,lift:0,source:"c1"},"471":{az:.40037,el:-.22647,pos:[9.5479,5.074,16.9127],f:2243.52,belt:null,pitch:0,lift:0,source:"c1"},"486":{az:.40072,el:-.22728,pos:[9.498,5.0513,16.7837],f:2230.66,belt:null,pitch:0,lift:0,source:"c1"},"501":{az:.40061,el:-.22735,pos:[9.4729,5.0362,16.7291],f:2230.65,belt:null,pitch:0,lift:0,source:"c1"},"519":{az:.40006,el:-.22863,pos:[9.3925,5.0063,16.5558],f:2210.01,belt:null,pitch:0,lift:0,source:"c1"},"540":{az:.39982,el:-.23017,pos:[9.3398,4.992,16.437],f:2202.99,belt:null,pitch:0,lift:0,source:"c1"},"555":{az:.39937,el:-.23057,pos:[9.3252,4.9895,16.4163],f:2209.74,belt:null,pitch:0,lift:0,source:"c1"},"561":{az:.39938,el:-.23087,pos:[9.3122,4.9849,16.3861],f:2207.96,belt:null,pitch:0,lift:0,source:"c1"},"564":{az:.39919,el:-.23156,pos:[9.3144,4.9951,16.3961],f:2213.05,belt:null,pitch:0,lift:0,source:"c1"},"567":{az:.40005,el:-.22956,pos:[9.3066,4.9606,16.3532],f:2205.43,belt:null,pitch:0,lift:0,source:"c1"},"570":{az:.40061,el:-.2294,pos:[9.3474,4.9833,16.4263],f:2203.49,belt:null,pitch:0,lift:0,source:"c1"},"573":{az:.40487,el:-.23459,pos:[9.6725,5.2448,16.9861],f:2195.85,belt:null,pitch:0,lift:0,source:"c1"},"576":{az:.41896,el:-.23328,pos:[10.7423,5.8164,18.754],f:2276.75,belt:null,pitch:0,lift:0,source:"c1"},"579":{az:.43629,el:-.24049,pos:[12.1731,6.7252,20.8843],f:2284.06,belt:null,pitch:0,lift:0,source:"c1"},"582":{az:.4503,el:-.24863,pos:[13.8855,7.8749,23.4393],f:2257.46,belt:null,pitch:0,lift:0,source:"c1"},"585":{az:.46916,el:-.25258,pos:[15.725,8.9654,25.765],f:2188.86,belt:null,pitch:0,lift:0,source:"c1"},"588":{az:.4831,el:-.25761,pos:[17.6571,10.1889,28.2617],f:2114.89,belt:null,pitch:0,lift:0,source:"c1"},"591":{az:.49896,el:-.26199,pos:[20.1742,11.7047,31.4818],f:2086.29,belt:5.461,pitch:0,lift:0,source:"h2"},"594":{az:.51007,el:-.27163,pos:[22.6417,13.4833,34.6728],f:2034.44,belt:6.165,pitch:0,lift:0,source:"h2"},"597":{az:.52543,el:-.27868,pos:[25.862,15.5538,38.6039],f:2028.9,belt:6.959,pitch:0,lift:0,source:"h2"},"600":{az:.53962,el:-.28655,pos:[29.0902,17.7074,42.3255],f:2014.81,belt:7.85,pitch:0,lift:0,source:"h2"},"603":{az:.55105,el:-.29252,pos:[31.7135,19.4359,45.1656],f:2018.53,belt:8.838,pitch:0,lift:0,source:"h2"},"609":{az:.55907,el:-.29727,pos:[33.0713,20.3932,46.2379],f:1999.15,belt:11.118,pitch:0,lift:0,source:"h2"},"615":{az:.55883,el:-.29725,pos:[32.9643,20.3325,46.0895],f:1996.35,belt:13.704,pitch:0,lift:0,source:"h2"},"630":{az:.55877,el:-.29767,pos:[32.8955,20.3052,45.9857],f:2001.16,belt:21.44,pitch:0,lift:0,source:"h2"},"645":{az:.55979,el:-.29682,pos:[32.7584,20.1365,45.6656],f:1998.82,belt:31.032,pitch:0,lift:0,source:"h2"},"660":{az:.56658,el:-.29216,pos:[33.4488,20.077,46.1021],f:2042.8,belt:42.453,pitch:0,lift:0,source:"h2"},"675":{az:.56144,el:-.29606,pos:[32.6367,19.9467,45.3155],f:2008.14,belt:55.777,pitch:0,lift:0,source:"h2"},"678":{az:.56225,el:-.29537,pos:[32.4025,19.7468,44.8633],f:1990.64,belt:58.657,pitch:0,lift:0,source:"h2"},"681":{az:.55834,el:-.29358,pos:[31.8758,19.5376,44.9235],f:2023.5,belt:61.482,pitch:0,lift:0,source:"h2"},"684":{az:.54773,el:-.28707,pos:[29.5343,18.3633,43.5873],f:2050.03,belt:64.13,pitch:0,lift:0,source:"h2"},"687":{az:.53265,el:-.2758,pos:[26.1676,16.6238,41.553],f:2104.11,belt:66.577,pitch:0,lift:0,source:"h2"},"690":{az:.51003,el:-.26302,pos:[22.3078,14.7735,39.2252],f:2166.83,belt:68.859,pitch:0,lift:0,source:"h2"},"693":{az:.48891,el:-.25087,pos:[18.9124,13.1605,36.8785],f:2225.92,belt:70.945,pitch:0,lift:0,source:"h2"},"712":{az:-.03122279894209514,el:.02364141081690044,pos:[-1.2826492274890264,3.4942413389077043,25.110885581982323],f:2150,belt:null,pitch:0,lift:0,source:"stage5_fit"},"720":{az:-.03122279894209514,el:.02364141081690044,pos:[-1.2826492274890264,3.4942413389077043,25.110885581982323],f:2150,belt:null,pitch:0,lift:0,source:"stage5_fit"},"765":{az:-.030984867925529597,el:.005565010087583353,pos:[-1.2537902139736434,3.794593492319504,24.880119955310402],f:2150,belt:null,pitch:0,lift:0,source:"stage5_fit"},"825":{az:-.030984867925529597,el:.005565010087583353,pos:[-1.2537902139736434,3.794593492319504,24.880119955310402],f:2150,belt:null,pitch:0,lift:0,source:"stage5_fit"},"870":{az:-.030984867925529597,el:.005565010087583353,pos:[-1.2537902139736434,3.594593492319504,24.880119955310402],f:2150,belt:null,pitch:.07417649320975901,lift:0,source:"stage5_fit"},"886":{az:-.030984867925529597,el:.005565010087583353,pos:[-1.2537902139736434,3.594593492319504,24.880119955310402],f:2150,belt:null,pitch:.10559241974565693,lift:0,source:"stage5_fit"},"900":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,4.115761680216784,15.819444317649372],f:2120,belt:null,pitch:.12566370614359174,lift:0,source:"stage6_fit"},"915":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,4.115761680216784,15.819444317649372],f:2120,belt:null,pitch:.13962634015954636,lift:0,source:"stage6_fit"},"930":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,4.115761680216784,15.819444317649372],f:2120,belt:null,pitch:.24085543677521748,lift:0,source:"stage6_fit"},"956":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,4.511761680216784,15.819444317649372],f:2120,belt:null,pitch:.24085543677521748,lift:.55,source:"stage6_fit"},"968":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,4.763761680216784,15.819444317649372],f:2120,belt:null,pitch:.24085543677521748,lift:.9,source:"stage6_fit"},"988":{az:.5632041939475068,el:-.11423871996660001,pos:[8.17116992812997,5.181361680216784,15.819444317649372],f:2120,belt:null,pitch:.24085543677521748,lift:1.48,source:"stage6_fit"},"1002":{az:.61221,el:-.22827,pos:[17.3406,12.0575,26.5515],f:2075.91,belt:-17.504,pitch:.23825,lift:1.8256,source:"h3"},"1005":{az:.61243,el:-.23533,pos:[19.5271,13.6555,29.4715],f:2040.77,belt:-15.777,pitch:.23842,lift:1.9369,source:"h3"},"1008":{az:.61169,el:-.24422,pos:[21.8009,15.475,32.5698],f:2003.24,belt:-14.046,pitch:.23952,lift:2.0566,source:"h3"},"1011":{az:.60943,el:-.25487,pos:[24.1257,17.5385,35.8539],f:1965.21,belt:-12.306,pitch:.24134,lift:2.1877,source:"h3"},"1014":{az:.60719,el:-.26508,pos:[26.4586,19.7147,39.1656],f:1925.19,belt:-10.563,pitch:.24278,lift:2.3195,source:"h3"},"1017":{az:.60404,el:-.27605,pos:[28.6962,22.0308,42.443],f:1887.18,belt:-8.817,pitch:.24453,lift:2.4582,source:"h3"},"1020":{az:.60857,el:-.27827,pos:[30.4288,23.3641,44.3257],f:1846.43,belt:-7.124,pitch:.24316,lift:2.536,source:"h3"},"1026":{az:.60819,el:-.28716,pos:[32.3463,25.3331,46.9332],f:1860.3,belt:-3.671,pitch:.24445,lift:2.7443,source:"h3"},"1029":{az:.61044,el:-.28623,pos:[32.4853,25.2877,46.9065],f:1864.24,belt:-1.971,pitch:.24414,lift:2.8135,source:"h3"},"1032":{az:.6105,el:-.28586,pos:[32.4889,25.2607,46.9044],f:1866,belt:-.26,pitch:.24381,lift:2.8964,source:"h3"},"1035":{az:.60953,el:-.28722,pos:[32.4805,25.3767,46.992],f:1869.16,belt:1.467,pitch:.24466,lift:2.994,source:"h3"},"1041":{az:.61253,el:-.28423,pos:[32.478,25.0902,46.6909],f:1867.1,belt:-1.219,pitch:.24342,lift:3.1249,source:"h3"},"1047":{az:.61087,el:-.28522,pos:[32.3361,25.1204,46.6486],f:1865.63,belt:-3.877,pitch:.24354,lift:3.2786,source:"h3"},"1049":{az:.61227,el:-.28554,pos:[32.3146,24.9755,46.2513],f:1890,belt:-3.877,pitch:.244,lift:3.28,source:"loop_close"}}};var Cg=i=>Math.max(0,Math.min(1,i)),Ig=i=>{let e=Cg(i);return e*e*(3-2*e)},Zn=(i,e,t)=>i+(e-i)*t;function au(i){let e=i.keyframes||i.frames||i,t=Object.keys(e).map(Number).sort((o,a)=>o-a),n=t.map(o=>({k:o,...e[String(o)]}));function s(o){let a=(o%1050+1050)%1050;if(a<=n[0].k)return{...n[0]};if(a>=n[n.length-1].k)return{...n[n.length-1]};let l=0,c=n.length-1;for(;c-l>1;){let _=l+c>>1;n[_].k<=a?l=_:c=_}let h=n[l],u=n[c],f=u.k-h.k||1,p=(a-h.k)/f,m=f>8?Ig(p):p;return{az:Zn(h.az,u.az,m),el:Zn(h.el,u.el,m),pos:[Zn(h.pos[0],u.pos[0],m),Zn(h.pos[1],u.pos[1],m),Zn(h.pos[2],u.pos[2],m)],f:Zn(h.f,u.f,m),belt:h.belt!=null&&u.belt!=null?Zn(h.belt,u.belt,p):null,pitch:Zn(h.pitch||0,u.pitch||0,m),lift:Zn(h.lift||0,u.lift||0,m)}}function r(o,a,l=1080/1113){let c=2*Math.atan(556.5/a.f);return o.fov=c*180/Math.PI,o.aspect=l,o.near=.25,o.far=350,o.rotation.order="YXZ",o.rotation.set(a.el,a.az,0),o.position.set(a.pos[0],a.pos[1],a.pos[2]),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),o}return{keys:t,sample:s,applyToCamera:r}}var Ca=[{id:1,frame:120,start:66,end:176,name:"Engine Start",title:"ENGINE START"},{id:2,frame:315,start:176,end:364,name:"Taxi & Flaps",title:"WING RESHAPED"},{id:3,frame:471,start:392,end:572,name:"Inside Engine",title:"SQUEEZED"},{id:4,frame:645,start:572,end:681,name:"Takeoff Roll",title:"TAKEOFF ROLL"},{id:5,frame:765,start:681,end:886,name:"Air & Lift",title:"AIR BENDS"},{id:6,frame:956,start:886,end:1049,name:"Liftoff & Gear",title:"GEAR UP"}],Mr=[{num:"01",id:"fan",name:"Fan",desc:"Pulls in all the air, pushes most of it.",frame:120,focus:[6.15,1.85,5.8],camOff:[1.6,.7,5.6]},{num:"02",id:"bypass",name:"Bypass duct",desc:"85 % of the air only goes around.",frame:440,focus:[5.2,2.35,5.8],camOff:[1.4,.6,5.8]},{num:"03",id:"compressor",name:"Compressor",desc:"12 stages squeeze the rest.",frame:471,focus:[5,1.85,5.8],camOff:[1.2,.5,4.8]},{num:"04",id:"combustor",name:"Combustor",desc:"Fuel burns here without a pause.",frame:510,focus:[4.25,1.85,5.8],camOff:[1.1,.5,4.6]},{num:"05",id:"turbine",name:"Turbine",desc:"Hot gas spins it, it spins the fan.",frame:540,focus:[3.65,1.85,5.8],camOff:[1,.5,4.7]},{num:"06",id:"slat",name:"Slat",desc:"Slides forward off the front edge.",frame:345,focus:[.95,3.35,8.5],camOff:[1.8,.8,5.2]},{num:"07",id:"flap",name:"Flap and track",desc:"Runs back, then turns down.",frame:308,focus:[-1.8,3.2,8.5],camOff:[1.8,.8,5.6]},{num:"08",id:"gear",name:"Landing gear",desc:"Folds into the belly.",frame:935,focus:[0,1.6,2.6],camOff:[3.5,1.1,7.6]}],Pg=(i,e,t)=>Math.max(e,Math.min(t,i)),Ra=(i,e,t)=>i+(e-i)*t,mn=(i,e,t)=>{let n=Pg((t-i)/(e-i||1e-6),0,1);return n*n*(3-2*n)};function Ut(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,o]=i[t];return Ra(s,o,(e-n)/(r-n||1e-6))}return i[i.length-1][1]}function Ia(i,e=0){let t=.00494*i*i,n=e*(180/Math.PI),s=n>0?t*(n/14)*1.18:0;return Math.min(686,t+s)}function uu(i){return .00145*i*i}function cu(i,e){if(i<=1)return 0;let t=e/3.6/340.3;return 120*Math.pow(i/100,2)*(1-1.19*t+.7*t*t)}var wa=[[0,96],[12,96],[28,96],[30,0],[112,0],[120,2],[135,10],[150,19],[165,22],[176,26],[190,30],[364,30],[380,26],[392,55],[399,70],[405,70],[422,100],[1005,100],[1024,99],[1035,97],[1049,96]],Aa=[[0,285],[12,284],[28,284],[30,0],[176,0],[190,16],[200,18],[364,18],[380,2],[392,0],[572,0],[590,41],[602,74],[610,90],[618,106],[645,166],[660,194],[675,220],[680,233],[690,246],[705,262],[720,264],[765,265],[825,267],[840,270],[870,276],[895,279],[915,282],[930,284],[956,285],[968,286],[1005,286],[1035,285],[1049,285]],lu=[[0,8],[12,7],[28,7],[30,0],[285,0],[300,2],[315,8],[330,13],[345,15],[990,15],[1005,14],[1035,11],[1049,8]],Lg=[[0,1],[28,1],[30,0],[312,0],[344,1],[1049,1]],hu=[[0,686],[28,686],[30,0],[572,0],[590,8],[610,40],[645,135],[675,239],[690,297],[705,339],[720,342],[750,345],[765,346],[815,348],[825,362],[840,421],[855,464],[870,508],[876,530],[885,553],[895,575],[915,645],[930,686],[1049,686]],Dg=[[0,14],[28,14],[30,0],[825,0],[840,2.8],[855,5.2],[870,7.6],[885,9.8],[900,11.4],[915,12.8],[930,13.8],[1005,13.7],[1049,14]],Ug=[[0,3.28],[12,3.28],[28,3.28],[30,0],[930,0],[945,.25],[968,.85],[990,1.5],[1005,1.94],[1020,2.54],[1035,2.99],[1049,3.28]],Ng=[[0,90],[28,90],[30,0],[945,0],[950,25],[956,40],[962,55],[968,75],[974,85],[980,90],[1049,90]],Fg=[[392,0],[422,.06],[435,.16],[450,.24],[465,.36],[471,.44],[492,.62],[510,.72],[520,.78],[525,.84],[540,.91],[555,.98],[572,1]],Og=[[392,1],[422,1],[435,1.9],[450,2.4],[465,5.9],[471,9.4],[495,32.4],[510,31.6],[519,20],[525,6.6],[540,2.4],[555,1],[572,1]],Bg=[[392,15],[422,15],[435,77],[450,106],[465,277],[471,365],[495,598],[510,947],[519,1094],[525,847],[540,612],[555,570],[572,570]],du=new Float64Array(1051),fu=new Float64Array(1051),pu=new Float64Array(1051);{let i=0,e=0,t=0;for(let n=0;n<=1050;n++){du[n]=i,fu[n]=e,pu[n]=t;let s=Ut(Aa,n),r=Ut(wa,n),o=0;n<21||n>=990?o=.57:n>=176&&n<368?o=s/18*.115:n>=572&&n<990&&(o=.0042*s),i+=o;let a=r/100*.42;n>=392&&n<=572?a=.045:n>=100&&n<176&&(a=r/100*.25),e+=a,t+=a*1.9}}function sl(i,e){let t=(e%1050+1050)%1050,n=Math.floor(t),s=Math.min(1050,n+1);return Ra(i[n],i[s],t-n)}function mu(i){let e=(i%1050+1050)%1050,t=Math.floor(e/7)*7,n=Ut(wa,e),s=Ut(Aa,e),r=Ut(lu,e),o=Ut(Lg,e),a=Ut(hu,e),l=Ut(Dg,e)*(Math.PI/180),c=Ut(Ug,e),h=Ut(Ng,e),u=cu(n,s),f=Math.round(Ut(wa,t)),p=Math.round(Ut(Aa,t)),m=Math.round(Ut(lu,t)),_=Math.round(Ut(hu,t)),g=Math.round(cu(Ut(wa,t),Ut(Aa,t))),d=mn(12,21,e),M=e>=21&&e<32.5,S=e<30?1:mn(51,68,e),x=(ee,ue=4.5,I=16)=>{if(e<21)return 0;if(e<ee)return I;let ae=mn(ee,ee+ue,e);return I*(1-ae)},A={belt:x(33,4),fuselage:x(36,4.5),tailEng:x(39.5,4.5),gear:x(44.5,4.5),airport:x(47.5,4.5),plaque:x(50.5,3.5)},T=e>=266&&e<=370||e>=702&&e<=897,D=e>=898&&e<=1002,N=!(e>=898&&e<1e3)&&e>=39.5||e<21,E=e<21?1:e<125?0:mn(125,145,e),y=e>=392&&e<=590?e<402?mn(392,402,e):e>572?1-mn(572,590,e):1:0,P=Ut(Fg,e),C=Ut(Og,t),w=Math.round(Ut(Bg,t)),F=0;e>=690&&e<=900&&(e<712?F=mn(690,712,e):e<=886?F=1:F=1-mn(886,900,e));let B=e>=704&&e<=884?e<714?mn(704,714,e):e>878?1-mn(878,884,e):1:0,H=Math.round(Ra(362,414,mn(825,885,t))*(s/267||1)),W=Math.round(Ra(199,187,mn(825,885,t))*(s/267||1)),O=e>=85&&e<=176||e>=375&&e<=572?"pressure":"lift",J="OFF";n>=65?J="TAKEOFF":n>=24?J="IDLE":e>=85&&e<=176&&(J="STARTING");let ie={engines:e<28||e>=180,flaps:e<28||e>=332,roll:e>=585&&e<930,noseUp:e<28||e>=835,gearUp:e<28||e>=978},ce=null;e>=100&&e<=176?ce="thrust":e>=265&&e<=364?ce="flap":e>=392&&e<=572?ce="thrust":e>=585&&e<=695?ce="speed":e>=700&&e<=935?ce="lift":(e>=935||e<28)&&(ce="speed");let le=0;e>=85&&e<142?le=1:e>=142&&e<=176?le=4:e>=255&&e<334?le=7:e>=334&&e<=364?le=6:e>=422&&e<442?le=1:e>=442&&e<458?le=2:e>=458&&e<488?le=3:e>=488&&e<520?le=4:e>=520&&e<=570?le=5:e>=705&&e<=895?le=7:e>=900&&e<=988&&(le=8);let Ae=null,ze="",Re="PLANE 1:100 \xB7 THE RUNWAY IS A BELT",X="",Z="ON THE GROUND, ENGINES OFF";if(e<28||e>=992)Z="70 TONNES IN THE AIR";else if(e>=30&&e<85)Z="ON THE GROUND, ENGINES OFF";else if(e>=85&&e<=176)Z="ENGINES STARTING",e>=98&&(ze="SPIN-UP SPED UP",Re="BLADES DRAWN SLOWER",Ae={stage:"STAGE 1 / 6",title:"ENGINE START",orange:e<125?"FAN AND CORE SPIN UP":"FUEL LIGHTS IN THE CORE",black:`N1 ${f} %`});else if(e>176&&e<244)Z="TAXI AT 18 KM/H",e>=200&&(Ae={stage:"STAGE 2 / 6",title:"TO THE RUNWAY",orange:"TAXI, ENGINES NEAR IDLE",black:`${p} km/h`});else if(e>=244&&e<=368)Z="WING CHANGES SHAPE",e>=268&&e<=364&&(ze="FLAPS SPED UP",Ae={stage:"STAGE 2 / 6",title:"WING RESHAPED",orange:e<334?"FLAP RUNS BACK, THEN DOWN":"SLAT SLIDES FORWARD",black:e<334?`FLAP ${m}\xB0`:`FLAP ${m}\xB0 = TAKEOFF SETTING`});else if(e>368&&e<=574){if(Z="FULL THRUST, BRAKES ON",e>=388&&(Re="CORE AND DASHES NOT TO SCALE"),e>=392&&e<=572){ze="SLOW MOTION \xD7200";let ee=`${C.toFixed(1)}\xD7 PRESSURE \xB7 ${w} \xB0C`;e<422?Ae={stage:"STAGE 3 / 6",title:"AIR GOES IN",orange:"THE FAN GRABS IT",black:ee}:e<455?(Ae={stage:"STAGE 3 / 6",title:"THE AIR SPLITS",orange:"85 % AROUND, 15 % INSIDE",black:ee},e>=440&&(X="6 OF 7 BALLS GO AROUND THE CORE")):e<486?(Ae={stage:"STAGE 3 / 6",title:"SQUEEZED",orange:"12 COMPRESSOR STAGES",black:ee},X="6 OF 7 BALLS GO AROUND THE CORE"):e<518?Ae={stage:"STAGE 3 / 6",title:"FUEL BURNS",orange:"THE GAS GETS HOT, EXPANDS",black:ee}:e<548?Ae={stage:"STAGE 3 / 6",title:"TURBINE SPINS",orange:"IT DRIVES THE FAN",black:ee}:Ae={stage:"STAGE 3 / 6",title:"HOT GAS OUT",orange:"MOST PUSH: THE BYPASS AIR",black:ee}}}else e>574&&e<698?(Z="TAKEOFF ROLL",e>=580&&(ze="TIME-LAPSE \xD77"),e>=600&&e<=682&&(Ae={stage:"STAGE 4 / 6",title:"TAKEOFF ROLL",orange:"FULL THRUST",black:`${p} km/h`})):e>=698&&e<892?(Z="AIR LIFTS THE WING",Re="AIRFLOW: 2D MODEL OF THIS SECTION",e>=716&&e<=880&&(ze="AIR SLOWED \xD725",Ae={stage:"STAGE 5 / 6",title:e<835?"AIR BENDS":"NOSE UP",orange:"FASTER ON TOP \u2192 LOWER PRESSURE",black:`TOP ${H} \xB7 BELOW ${W} km/h`}),e>=750&&e<=885&&(X=`LIFT ${_} kN vs WEIGHT 686 kN`)):e>=892&&e<992&&(Z="GEAR UP",Re="CLIMB DRAWN SLOWER",e>=902&&e<=986&&(e<930?Ae={stage:"STAGE 6 / 6",title:"ALMOST",orange:`LIFT ${_} OF 686 kN`,black:"WHEELS STILL DOWN"}:e<945?(Ae={stage:"STAGE 6 / 6",title:"LIFTOFF",orange:"LIFT = WEIGHT",black:`${p} km/h`},X="70 TONNES OFF THE GROUND"):(Ae={stage:"STAGE 6 / 6",title:"GEAR UP",orange:"THE SIDE STAY FOLDS",black:"WHEELS INTO THE BELLY"},e<=958&&(X="70 TONNES OFF THE GROUND"))));let pe="ON THE GROUND",Ie=!1;O==="pressure"?e<180?pe="STARTING":e<425?pe="READY":pe=`${C.toFixed(1)}\xD7`:e<28||e>=930?(pe="FLYING",Ie=!0):e>=585?pe=`${Math.round(a/686*100)} %`:pe="ON THE GROUND";let ye=null;if(e>=106&&e<=140)ye={num:1,label:"FAN",anchor:[6.15,2.28,5.8],side:"left"};else if(e>=144&&e<=172)ye={num:4,label:"COMBUSTOR",anchor:[4.25,1.44,5.8],side:"right"};else if(e>=278&&e<=333)ye={num:7,label:"FLAP AND TRACK",anchor:[-2.05,3.24,8.5],side:"right"};else if(e>=334&&e<=362)ye={num:6,label:"SLAT",anchor:[1.14,3.2,8.5],side:"left"};else if(e>=425&&e<=442)ye={num:1,label:"FAN",anchor:[6.15,2.28,5.8],side:"left"};else if(e>=443&&e<=456)ye={num:2,label:"BYPASS DUCT",anchor:[5.25,2.74,5.8],side:"left"};else if(e>=460&&e<=486)ye={num:3,label:"COMPRESSOR",anchor:[4.95,1.48,5.8],side:"right"};else if(e>=490&&e<=518)ye={num:4,label:"COMBUSTOR",anchor:[4.25,1.44,5.8],side:"right"};else if(e>=522&&e<=568)ye={num:5,label:"TURBINE",anchor:[3.68,1.44,5.8],side:"right"};else if(e>=905&&e<=984){let ee=h*(Math.PI/180),ue=2.6,I=3.65,ae=1.35;ye={num:8,label:"LANDING GEAR",anchor:[0,ue-ae*Math.cos(ee),I-ae*Math.sin(ee)],side:"right"}}return{f:e,fq:t,timeSec:e/30,n1:n,speed:s,flapDeg:r,slatFrac:o,liftKn:a,pitchRad:l,liftM:c,gearDeg:h,thrust:u,n1Disp:f,speedDisp:p,flapDisp:m,liftDisp:_,thrustDisp:g,belt:sl(du,e),fanAngle:sl(fu,e),coreAngle:sl(pu,e),flyOut:d,bareDesk:M,colorBlend:S,drops:A,wingCutOuter:T,gearBayOpen:D,nearEngineVisible:N,combustorGlow:E,engineAirProgress:y,coreParcelS:P,corePressure:C,coreTemp:w,pressureCardScale:F,pressureStreamGrow:B,topAirKmh:H,botAirKmh:W,chartMode:O,chartStatus:pe,chartStatusGreen:Ie,n1Status:J,check:ie,activeMetric:ce,activePart:le,stageCard:Ae,speedTag:ze,bottomLeftTag:Re,banner:X,footerRight:Z,callout:ye}}var _t={paper:15987181,desk:14603976,bodyWhite:16119282,bodyLower:14475490,trimGreen:2911820,tailGreen:2846283,cutGrey:13027012,pylonGrey:10922157,cutOrange:15755818,steelDark:4738644,steelMid:8028294,steelLight:12501702,lipSilver:13948632,bypassWhite:15132130,combOrange:16022302,combYellow:16766282,copper:11954741,turbineTan:12297358,plugBrown:9139304,ribGrey:9343640,ribHole:5132888,flapGreen:3504725,tireBlack:2961203,hubLight:14211800,asphalt:8159108,asphaltDark:6711662,taxiYellow:15119660,skirtCream:15526111,plaqueBrass:13609309,towerGlass:6785672,treeGreen:4551499,sockOrange:14901805,airDark:2843325,airLight:8040178,hotGas:15239480};function rl(i,e=.002,t=!1){return i.userData.clipZ=e,i.onBeforeCompile=n=>{n.uniforms.uClipZ={value:e},t?(n.uniforms.uRootInv={value:new at},i.userData.uRootInv=n.uniforms.uRootInv,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
#include <clipping_planes_fragment>`)},i.customProgramCacheKey=()=>`local_z_clip_${t?"root":"self"}_${e}`,i}function gu(){let i=(t,n=.55,s=.05,r={})=>new wt({color:t,roughness:n,metalness:s,...r}),e={body:i(_t.bodyWhite,.36,.04),trimGreen:i(_t.trimGreen,.42,.04),tailGreen:i(_t.tailGreen,.44,.04),cutGrey:i(_t.cutGrey,.92,0,{emissive:4539715,emissiveIntensity:.36,side:it}),pylonGrey:i(_t.pylonGrey,.9,0,{emissive:3487546,emissiveIntensity:.32,side:it}),cutOrange:new Rt({color:_t.cutOrange,side:it}),lipSilver:i(_t.lipSilver,.24,.72),slatSilver:i(14738148,.34,.18),bypassWall:i(_t.bypassWhite,.58,.04,{side:it}),coreShell:i(14211800,.46,.18,{side:it}),fanBlade:i(5923435,.34,.42,{side:it}),spinner:i(9081240,.3,.48),spinnerSlot:i(3817542,.55,.3),spinnerDot:new Rt({color:16777215}),ogv:i(4870231,.44,.35,{side:it}),compBlade:i(6120556,.34,.5,{side:it}),compStator:i(9870500,.38,.42,{side:it}),compDrum:i(8949654,.4,.44,{side:it}),shaft:i(6844021,.32,.58),turbineDisc:i(11449014,.48,.34,{side:it}),turbinePocket:i(5396318,.65,.22,{side:it}),turbineBlade:i(_t.turbineTan,.38,.42,{side:it}),plugBronze:i(_t.plugBrown,.42,.35,{side:it}),combWall:i(8019018,.62,.25,{side:it}),combOrange:new Rt({color:_t.combOrange,side:it}),combYellow:new Rt({color:_t.combYellow,side:it}),copper:i(_t.copper,.28,.78),ribGrey:i(_t.ribGrey,.68,.08,{side:it}),ribHole:i(_t.ribHole,.8,.05,{side:it}),sparGrey:i(13159112,.52,.14),flapGreen:i(_t.flapGreen,.42,.1),trackDark:i(4540751,.48,.42),actuatorBlack:i(3553856,.45,.35),chrome:i(14212320,.18,.85),strutGrey:i(13817300,.44,.12),tireBlack:i(_t.tireBlack,.84,.02),hubLight:i(_t.hubLight,.45,.18),windowDark:i(2765110,.18,.12),cockpitGlass:i(2238509,.12,.2),doorLine:i(8948880,.75,.05),asphalt:i(_t.asphalt,.9,.02),skirtCream:i(_t.skirtCream,.62,.02),desk:i(_t.desk,.85,.02),plaqueBrass:i(_t.plaqueBrass,.38,.58),towerGlass:i(_t.towerGlass,.2,.15),treeGreen:i(_t.treeGreen,.72,.02),sockOrange:i(_t.sockOrange,.68,.02),clay:i(15921646,.78,0)};return e.fanBladeClip=rl(e.fanBlade.clone(),.002,!0),e.compBladeClip=rl(e.compBlade.clone(),.002,!0),e.turbineBladeClip=rl(e.turbineBlade.clone(),.002,!0),e}function _u(i,e=!0){let t=new lr(16777215,12763324,1.24);t.position.set(0,40,0),i.add(t);let n=new Pi(16776437,1.62);if(n.position.set(22,34,-14),e){n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=5,n.shadow.camera.far=110;let o=28;n.shadow.camera.left=-o,n.shadow.camera.right=o,n.shadow.camera.top=o,n.shadow.camera.bottom=-o,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,n.shadow.radius=2.2}i.add(n);let s=new Pi(15660026,.55);s.position.set(-18,14,28),i.add(s);let r=new Pi(16775406,.35);return r.position.set(8,12,24),i.add(r),{hemi:t,key:n,fill:s,rim:r}}function jt(i,e,t,n,s=.03,r=.002,o=.005){let a=new Ne;if(!i||i.length<3)return a;let l=new Et;l.moveTo(i[0][0],i[0][1]);for(let f=1;f<i.length;f++)l.lineTo(i[f][0],i[f][1]);l.closePath();let c=new kt(l),h=new V(c,t);h.position.z=e+r,a.add(h);let u=Jn(i,e+o,n,s,!0);return a.add(u),a}function Jn(i,e,t,n=.03,s=!0){let r=i.length,o=n*.5,a=[],l=[],c=p=>i[(p+r)%r],h=(p,m)=>{let _=m[0]-p[0],g=m[1]-p[1],d=Math.hypot(_,g)||1e-6;return[_/d,g/d]};for(let p=0;p<r;p++){let m=i[p],_,g;if(!s&&p===0){let[d,M]=h(m,i[1]);_=-M,g=d}else if(!s&&p===r-1){let[d,M]=h(i[r-2],m);_=-M,g=d}else{let[d,M]=h(c(p-1),m),[S,x]=h(m,c(p+1)),A=-M,T=d,D=-x,N=S,E=A+D,y=T+N,P=Math.hypot(E,y);if(P<1e-4)_=A,g=T;else{E/=P,y/=P;let C=Math.max(.45,E*A+y*T),w=Math.min(2,1/C);_=E*w,g=y*w}}a.push(m[0]+_*o,m[1]+g*o,e),a.push(m[0]-_*o,m[1]-g*o,e)}let u=s?r:r-1;for(let p=0;p<u;p++){let m=(p+1)%r,_=p*2,g=p*2+1,d=m*2,M=m*2+1;l.push(_,g,d,g,M,d)}let f=new ft;return f.setAttribute("position",new Je(a,3)),f.setIndex(l),f.computeVertexNormals(),new V(f,t)}function en(i,e=null,t=36,n=!1,s=!1){let r=e||i,o=i.length,a=n?Math.PI*2:Math.PI,l=n?t*2:t,c=[],h=[],u=[];for(let m=0;m<o;m++){let[_,g]=i[m],[d,M]=r[m],S=m/Math.max(1,o-1);for(let x=0;x<=l;x++){let A=x/l,T=A*a,D=n?.5:(1-Math.cos(T))*.5,N=_*(1-D)+d*D,E=Math.max(0,g*(1-D)+M*D),y=E*Math.cos(T),P=-E*Math.sin(T);c.push(N,y,P),h.push(A,S)}}let f=l+1;for(let m=0;m<o-1;m++)for(let _=0;_<l;_++){let g=m*f+_,d=(m+1)*f+_,M=(m+1)*f+_+1,S=m*f+_+1;s?u.push(g,M,d,g,S,M):u.push(g,d,M,g,M,S)}let p=new ft;return p.setAttribute("position",new Je(c,3)),p.setAttribute("uv",new Je(h,2)),p.setIndex(u),p.computeVertexNormals(),p}var rt=1.834,Hg=5.796;function fi(i,e){let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]));let n=t[t.length-1]||1,s=[];for(let r=0;r<e;r++){let o=r/(e-1)*n,a=0;for(;a<t.length-2&&t[a+1]<o;)a++;let l=t[a+1]-t[a]||1e-6,c=(o-t[a])/l;s.push([i[a][0]+(i[a+1][0]-i[a][0])*c,i[a][1]+(i[a+1][1]-i[a][1])*c])}return s}function zg(){let n=[],s=[],r=[[.5,0],[.15,.022],[-.25,.018],[-.5,0],[-.2,-.012],[.2,-.014]],o=r.length;for(let c=0;c<=8;c++){let h=c/8,u=.24+(.985-.24)*h,f=.34+.16*Math.sin(h*Math.PI*.85),p=.3+.38*h,m=.06*Math.sin(h*Math.PI)-.03*h,_=Math.cos(p),g=Math.sin(p);for(let d=0;d<o;d++){let M=r[d][0]*f,S=r[d][1]*f,x=m+M*_-S*g,A=M*g+S*_;n.push(x,u,A)}}for(let c=0;c<8;c++)for(let h=0;h<o;h++){let u=(h+1)%o,f=c*o+h,p=(c+1)*o+h,m=(c+1)*o+u,_=c*o+u;s.push(f,p,m,f,m,_)}let a=8*o;for(let c=1;c<o-1;c++)s.push(a,a+c,a+c+1);let l=new ft;return l.setAttribute("position",new Je(n,3)),l.setIndex(s),l.computeVertexNormals(),l}function bs(i,e,t,n,s,r,o,a,l=!1){let c=new Qe(s,t-e,r),h=new pn(c,a,n),u=new bt,f=new Jt().setFromAxisAngle(new L(0,1,0),o),p=new Jt,m=new L(1,0,0),_=(e+t)*.5;for(let g=0;g<n;g++){let d=l?(g+.5)/n*Math.PI:g/n*Math.PI*2,M=_*Math.cos(d),S=-_*Math.sin(d);u.position.set(i,M,S),p.setFromAxisAngle(m,-d),u.quaternion.copy(p).multiply(f),u.updateMatrix(),h.setMatrixAt(g,u.matrix)}return h.instanceMatrix.needsUpdate=!0,h}function ol(i,e,{isCutaway:t=!0}={}){let n=new Ne;n.name=t?"engine_near_cutaway":"engine_far_complete";let s=t?1:-1;n.position.set(0,rt,s*Hg);let r=i.engine_cut_f165.xy_metres,o=q=>q.map(([Y,oe])=>[Y,oe-rt]),a=[...r.nacelle_upper_outer,[6.771,3.032],[6.977,2.958],[7.06,2.864]],l=[...r.nacelle_upper_inner,[6.571,2.795],[6.867,2.776],[7.06,2.864]],c=[[4.053,.911],...r.nacelle_lower_outer,[6.821,.616],[6.982,.688],[7.042,.797]],h=[...r.nacelle_lower_inner,[6.535,.899],[6.812,.901],[7.042,.797]],u=(q,Y,oe=!0)=>{let xe=Me=>oe?Me-rt:rt-Me,U=[],ge=[];for(let Me=0;Me<q.length;Me++){let[Pe,_e]=q[Me];if(Pe<=Y)U.push([Pe,xe(_e)]);else{if(U.length&&ge.length===0){let[he,$]=q[Me-1],me=(Y-he)/(Pe-he||1e-6),Ce=$+(_e-$)*me;U.push([Y,xe(Ce)]),ge.push([Y,xe(Ce)])}ge.push([Pe,xe(_e)])}}return{body:U,lip:ge}},f=6.72,p=u(a,f,!0),m=u(c,f,!1),_=u(l,f,!0),g=u(h,f,!1),d=!t,M=14,S=en(fi(p.body,M),fi(m.body,M),36,d,!1),x=new V(S,e.body);x.castShadow=!0,x.receiveShadow=!0,n.add(x);let A=[...p.lip,..._.lip.slice(0,-1).reverse()],T=[...m.lip,...g.lip.slice(0,-1).reverse()],D=en(fi(A,14),fi(T,14),36,d,!1),N=new V(D,e.lipSilver);N.castShadow=!0,n.add(N);let E=en(fi(_.body,14),fi(g.body,14),36,d,!0),y=new V(E,e.bypassWall);y.receiveShadow=!0,n.add(y);let P=new Ne;if(P.name="engine_cut_faces",t){let q=[...o(a),...o(l.slice(0,-1)).reverse()],Y=[...o(c),...o(h.slice(0,-1)).reverse()];P.add(jt(q,0,e.cutGrey,e.cutOrange,.03)),P.add(jt(Y,0,e.cutGrey,e.cutOrange,.03))}let C=r.core_cowl_upper,w=r.core_cowl_lower,F=C.slice(0,7).map(([q,Y])=>[q,Y-rt]),B=[w[0],w[1],w[7],w[6],w[5],w[4]].map(([q,Y])=>[q,rt-Y]),H=en(fi(F,14),fi(B,14),32,d,!1),W=new V(H,e.coreShell);W.castShadow=!0,W.receiveShadow=!0,n.add(W);let O=[[3.02,.42],[3.33,.56],[4,.58],[4.45,.52],[4.6,.4],[5.3,.48],[5.68,.62],[5.84,.6]],J=en(O,O,28,d,!0);if(n.add(new V(J,e.compDrum)),t){let q=[...o(C.slice(0,7)),[5.74,2.38-rt],[5.35,2.32-rt],[4.558,2.233-rt],[4.46,2.34-rt],[4.04,2.38-rt],[3.967,2.285-rt],[3.34,2.28-rt]],Y=[[3.002,1.428-rt],[3.34,1.38-rt],[3.988,1.384-rt],[4.04,1.29-rt],[4.46,1.32-rt],[4.56,1.43-rt],[5.56,1.302-rt],[5.831,1.229-rt],[5.626,1.148-rt],[5.032,1.104-rt],[4.482,1.113-rt],[3.92,1.19-rt],[3.325,1.315-rt]];P.add(jt(q,0,e.cutGrey,e.cutOrange,.026)),P.add(jt(Y,0,e.cutGrey,e.cutOrange,.026));let oe=[[5.72,.19],[5.83,.19],[5.83,.33],[5.72,.33]],xe=[[5.72,-.33],[5.83,-.33],[5.83,-.19],[5.72,-.19]];P.add(jt(oe,0,e.cutGrey,e.cutOrange,.02)),P.add(jt(xe,0,e.cutGrey,e.cutOrange,.02))}let ie=r.plug_upper.slice(0,4).map(([q,Y])=>[q,Math.max(.002,Y-rt)]),ce=r.plug_lower.slice(0,4).map(([q,Y])=>[q,Math.max(.002,rt-Y)]),le=en(ie,ce,24,d,!1);n.add(new V(le,e.plugBronze)),t&&(P.add(jt(o(r.plug_upper),0,e.cutGrey,e.cutOrange,.024)),P.add(jt(o(r.plug_lower),0,e.cutGrey,e.cutOrange,.024)));let Ae=[[1.6,2.66-rt],...o(r.pylon_lower_edge),[4.495,2.926-rt],[5.189,3.042-rt],[5.85,3.095-rt],[4.95,3.22-rt],[4.05,3.3-rt],[2.95,3.16-rt],[1.6,2.96-rt]],ze=new Et;ze.moveTo(Ae[0][0],Ae[0][1]);for(let q=1;q<Ae.length;q++)ze.lineTo(Ae[q][0],Ae[q][1]);ze.closePath();let Re=new an(ze,{depth:t?.34:.68,bevelEnabled:!1});Re.translate(0,0,t?-.342:-.34);let X=new V(Re,e.body);X.castShadow=!0,n.add(X),t&&P.add(jt(Ae,0,e.pylonGrey,e.cutOrange,.028,.001,.004)),n.add(P);let Z=new V(new qe(.068,.068,2.92,20),e.shaft);Z.rotation.z=-Math.PI/2,Z.position.x=4.76,n.add(Z);let pe=new V(new qe(.125,.118,1.38,20),e.compDrum);pe.rotation.z=-Math.PI/2,pe.position.x=4.94,n.add(pe);let Ie=en([[5.84,.25],[6.08,.275]],null,24,!0,!1);n.add(new V(Ie,e.turbineDisc));let ye=new Ne,ee=[[3.32,.13],[3.32,.385],[3.84,.385],[3.84,.32],[4.02,.32],[4.02,.14],[3.32,.13]],ue=en([[3.32,.385],[3.84,.385],[3.86,.315],[4.02,.315]],null,24,d,!1);if(ye.add(new V(ue,e.turbineDisc)),t){let q=(Y,oe,xe,U,ge,Me)=>{let Pe=new V(new Tt(oe-Y,U-xe),Me);return Pe.position.set((Y+oe)*.5,(xe+U)*.5,ge),Pe};for(let Y of[1,-1])ye.add(q(3.32,3.84,Y*.13,Y*.385,.001,e.turbineDisc)),ye.add(q(3.84,4.02,Y*.14,Y*.32,.001,e.turbineDisc)),ye.add(q(3.41,3.74,Y*.18,Y*.33,.004,e.turbinePocket)),ye.add(q(3.88,4,Y*.19,Y*.275,.004,e.turbinePocket))}n.add(ye);let I=new Ne,ae=en([[4.04,.5],[4.42,.45]],null,24,d,!0),re=en([[4.04,.3],[4.42,.31]],null,24,d,!1);if(I.add(new V(ae,e.combWall)),I.add(new V(re,e.combWall)),t){let q=[[4.04,.48],[4.4,.44],[4.4,.49],[4.04,.525]],Y=[[4.04,.28],[4.4,.29],[4.4,.325],[4.04,.315]],oe=q.map(([U,ge])=>[U,-ge]),xe=Y.map(([U,ge])=>[U,-ge]);for(let U of[q,Y,oe,xe])I.add(jt(U,.003,e.cutOrange,e.cutOrange,.012))}let te=t?[0,Math.PI*.35,Math.PI*.65,Math.PI]:[0,Math.PI*.5,Math.PI,Math.PI*1.5];for(let q of te){let Y=new Ne;Y.rotation.x=-q;let oe=new V(new qe(.018,.018,.28,10),e.copper);oe.position.set(4.4,.48,0),Y.add(oe);let xe=new V(new qe(.052,.036,.13,14),e.copper);xe.rotation.z=-Math.PI/2,xe.position.set(4.36,.39,0),Y.add(xe),I.add(Y)}let K=new Ne,Ee=en([[4.05,.33],[4.14,.48],[4.32,.45],[4.37,.4],[4.32,.33],[4.05,.33]],null,24,d,!1),fe=new V(Ee,e.combOrange);if(K.add(fe),t)for(let q of[1,-1]){let Y=new Et;Y.moveTo(4.04,q*.31),Y.lineTo(4.36,q*.325),Y.quadraticCurveTo(4.42,q*.39,4.35,q*.46),Y.lineTo(4.04,q*.495),Y.closePath();let oe=new V(new kt(Y),e.combOrange);oe.position.z=.012,K.add(oe);let xe=new Et;xe.moveTo(4.12,q*.35),xe.lineTo(4.33,q*.36),xe.quadraticCurveTo(4.37,q*.395,4.32,q*.43),xe.lineTo(4.12,q*.445),xe.closePath();let U=new V(new kt(xe),e.combYellow);U.position.z=.016,K.add(U)}I.add(K),n.add(I);let Se=bs(5.65,.67,.99,t?10:20,.21,.026,-.14,e.ogv,t);n.add(Se);let Ve=new Ne;Ve.name="fan_rotor";let R=en([[6.06,.285],[6.22,.255],[6.38,.175],[6.48,.075],[6.52,.005]],null,28,!0,!1),v=new V(R,e.spinner);Ve.add(v);for(let q=0;q<14;q++){let Y=q/14*Math.PI*2,oe=new V(new Qe(.14,.026,.026),e.spinnerSlot);oe.position.set(6.16,.262*Math.cos(Y),-.262*Math.sin(Y)),oe.rotation.x=-Y,Ve.add(oe)}let z=new V(new Qe(.095,.042,.032),e.spinnerDot);z.position.set(6.35,.195,.03),z.rotation.z=-.58,Ve.add(z);let Q=t?e.fanBladeClip:e.fanBlade,de=zg(),se=24;for(let q=0;q<se;q++){let Y=new V(de,Q);Y.position.x=6.13,Y.rotation.x=-(q/se)*Math.PI*2,Ve.add(Y)}n.add(Ve);let De=new Ne;De.name="core_rotor";let be=t?e.compBladeClip:e.compBlade,Be=t?e.turbineBladeClip:e.turbineBlade,Oe=en([[4.44,.285],[5.3,.295],[5.66,.345],[5.84,.345]],null,24,d,!1);n.add(new V(Oe,e.compDrum));for(let q=0;q<3;q++){let Y=q/2,oe=5.6-Y*.22,xe=.61-Y*.06,U=.34-Y*.025;De.add(bs(oe,U,xe,28,.044,.012,.45,be,!1)),n.add(bs(oe-.045,U,xe-.01,t?14:28,.032,.01,-.35,e.compStator,t))}for(let q=0;q<9;q++){let Y=q/8,oe=5.24-Y*.74,xe=.505-Y*.088,U=.295-Y*.01;De.add(bs(oe,U,xe,32,.034,.01,.48,be,!1)),q<8&&n.add(bs(oe-.044,U,xe-.005,t?16:32,.024,.009,-.38,e.compStator,t))}for(let q=0;q<4;q++){let Y=q/3,oe=3.96-Y*.56,xe=.385,U=.49+Y*.085;De.add(bs(oe,xe,U,30,.068,.014,-.45,Be,!1))}n.add(De);let ve=new at;function Le({fanAngle:q=0,coreAngle:Y=0,combustorGlow:oe=1,showCut:xe=!0}={}){if(Ve.rotation.x=q,De.rotation.x=Y,K.visible=oe>.01,K.visible){let U=.72+.28*oe;K.scale.set(1,U,U)}if(P.visible=xe&&t,t){n.updateMatrixWorld(!0),ve.copy(n.matrixWorld).invert();for(let U of[e.fanBladeClip,e.compBladeClip,e.turbineBladeClip])U.userData.uRootInv&&U.userData.uRootInv.value.copy(ve)}}return{group:n,fanRotor:Ve,coreRotor:De,flameGroup:K,update:Le}}var pt=8.5;function Gg(i=28){let e=[];for(let t=0;t<=i;t++){let n=t/i*Math.PI,s=.5*(1+Math.cos(n)),r=.132*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1015*Math.pow(s,4))/.2,o=.024*Math.sin(Math.PI*Math.pow(s,.85));e.push([s,o+r])}for(let t=1;t<i;t++){let n=t/i*Math.PI,s=.5*(1-Math.cos(n)),r=.132*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1015*Math.pow(s,4))/.2,o=.024*Math.sin(Math.PI*Math.pow(s,.85));e.push([s,o-r*.72])}return e}function kg(i){let e=0;for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e<0?i.slice().reverse():i.slice()}function gn(i,e){let t=kg(i),n=0;for(let c=1;c<t.length;c++)t[c][0]>t[n][0]&&(n=c);let s=[...t.slice(n),...t.slice(0,n)],r=[...s,s[0]],o=[0];for(let c=1;c<r.length;c++)o.push(o[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));let a=o[o.length-1]||1,l=[];for(let c=0;c<e;c++){let h=c/e*a,u=0;for(;u<o.length-2&&o[u+1]<h;)u++;let f=(h-o[u])/(o[u+1]-o[u]||1e-6);l.push([r[u][0]+(r[u+1][0]-r[u][0])*f,r[u][1]+(r[u+1][1]-r[u][1])*f])}return l}function Hi(i,e=!1,t=!1){let n=i[0].loop.length,s=i.length,r=i[s-1].z>=i[0].z?1:-1,o=[],a=[];for(let c=0;c<s;c++){let{z:h,loop:u}=i[c];for(let f=0;f<n;f++)o.push(u[f][0],u[f][1],h)}for(let c=0;c<s-1;c++)for(let h=0;h<n;h++){let u=(h+1)%n,f=c*n+h,p=c*n+u,m=(c+1)*n+u,_=(c+1)*n+h;r>0?a.push(f,p,m,f,m,_):a.push(f,m,p,f,_,m)}if(e){let c=i[0].loop.reduce((f,p)=>f+p[0],0)/n,h=i[0].loop.reduce((f,p)=>f+p[1],0)/n,u=o.length/3;o.push(c,h,i[0].z);for(let f=0;f<n;f++)r>0?a.push(u,(f+1)%n,f):a.push(u,f,(f+1)%n)}if(t){let c=i[s-1],h=(s-1)*n,u=c.loop.reduce((m,_)=>m+_[0],0)/n,f=c.loop.reduce((m,_)=>m+_[1],0)/n,p=o.length/3;o.push(u,f,c.z);for(let m=0;m<n;m++)r>0?a.push(p,h+m,h+(m+1)%n):a.push(p,h+(m+1)%n,h+m)}let l=new ft;return l.setAttribute("position",new Je(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function Vg(i){if(i<=pt){let t=(i-2)/(pt-2);return{xLE:4.45+(1.082-4.45)*t,xTE:-2.25+(-2.549- -2.25)*t,yMid:2.72+(3.4-2.72)*t,thick:.84+(.476-.84)*t}}let e=(i-pt)/(17.45-pt);return{xLE:1.082+(-3.72-1.082)*e,xTE:-2.549+(-5.18- -2.549)*e,yMid:3.4+(4.35-3.4)*e,thick:.476+(.2-.476)*e}}function Kn(i,e){let{xLE:t,xTE:n,yMid:s,thick:r}=Vg(i),o=t-n;return e.map(([a,l])=>[t-a*o,s+l*(r/.132)])}function xu(i,e,t,n,s,r,o,a,l,c=.025){let h=new Ne,u=gn(i,32),f=e-t,p=u.map(([d,M])=>[d*r+n*f,M*r+s*f]),m=Hi([{z:e,loop:p},{z:t,loop:u}],!0,!1),_=new V(m,o);_.castShadow=!0,_.receiveShadow=!0,h.add(_);let g=jt(i,t,a,l,c,.002,.006);return h.add(g),{group:h,cut:g}}function yu(i,e){let t=new Ne;t.name="wings";let n=Gg(26),s=56,r=i.wing_cut_flap_out_f345.xy_metres,o=i.wing_cut_flap_in_f285.xy_metres,a=[...r.main_box_upper_f345,[.869,3.285],...r.main_box_lower_f345,...r.flap_cove_f345.slice().reverse()],l=[...o.upper_with_slat_in_f285,...o.box_lower_f285,[-1.78,3.2],[-2.2,3.2]],c=gn(a,s),h=gn(l,s),u=new Ne;u.name="wing_near_inner";let f=gn(Kn(2.95,n),s),p=gn(Kn(5.6,n),s),m=Hi([{z:2.95,loop:f},{z:5.6,loop:p},{z:pt,loop:c}],!1,!1),_=new V(m,e.body);_.castShadow=!0,_.receiveShadow=!0,u.add(_);let g=new Ne;g.name="wing_root_stub";let d=gn(Kn(1.8,n),s),M=Hi([{z:1.8,loop:d},{z:2.95,loop:f}],!1,!1),S=new V(M,e.body);S.castShadow=!0,S.receiveShadow=!0,g.add(S),t.add(g);let x=new Ne;x.name="wing_root_gear_cut";let A=[[1.1,2.52],[1.65,2.53],[2.35,2.54],[3.15,2.57],[3.95,2.66],[4.45,2.82],[4.52,2.98],[4.25,3.16],[3.55,3.3],[2.65,3.34],[1.8,3.32],[1.1,3.24]],T=new Et;T.moveTo(A[0][0],A[0][1]);for(let q=1;q<A.length;q++)T.lineTo(A[q][0],A[q][1]);T.closePath();let D=new an(T,{depth:1.05,bevelEnabled:!1});D.translate(0,0,1.9),x.add(new V(D,e.body));let N=new V(new kt(T),e.ribGrey);N.position.z=2.956,x.add(N);for(let[q,Y,oe,xe]of[[1.62,2.92,.25,.24],[2.42,2.94,.26,.25],[3.68,2.94,.17,.17]]){let U=new V(new Sn(1,24),e.ribHole);U.scale.set(oe,xe,1),U.position.set(q,Y,2.962),x.add(U)}for(let q of[3.05,1.16]){let Y=new V(new Tt(.1,.72),e.sparGrey);Y.position.set(q,2.93,2.96),x.add(Y)}x.add(Jn(A,2.966,e.cutOrange,.044,!0)),x.visible=!1,t.add(x);let E=new Ne;E.name="wing_cut_z850";let y=new Et;y.moveTo(a[0][0],a[0][1]);for(let q=1;q<a.length;q++)y.lineTo(a[q][0],a[q][1]);y.closePath();let P=new V(new kt(y),e.ribGrey);P.position.z=pt-.015,E.add(P);let C=new V(new kt(y),e.cutGrey);C.position.z=pt+.002,C.visible=!1,E.add(C),E.add(Jn(a,pt+.001,e.cutGrey,.075,!0)),E.add(Jn(a,pt+.006,e.cutOrange,.028,!0));let w=new Ne,F=o.rib_hole_centres_f345,B=[.128,.134,.136,.088];F.forEach(([q,Y],oe)=>{let xe=new V(new Sn(B[oe],24),e.ribHole);xe.position.set(q,Y,pt-.008),w.add(xe)});let H=new V(new Qe(.068,.36,.05),e.sparGrey);H.position.set(-1.18,3.37,pt-.025),w.add(H);let W=new V(new Qe(.068,.44,.05),e.sparGrey);W.position.set(.17,3.4,pt-.025),w.add(W);let O=[...r.track_fairing_lower_f345,[-.71,3.17],[-1.164,3.198],[-1.508,3.28],[-1.95,3.2],[-2.05,3.04]],J=new Et;J.moveTo(O[0][0],O[0][1]);for(let q=1;q<O.length;q++)J.lineTo(O[q][0],O[q][1]);J.closePath();let ie=new an(J,{depth:.22,bevelEnabled:!1});ie.translate(0,0,pt-.222);let ce=new V(ie,e.body);u.add(ce),w.add(jt(O,pt,e.cutGrey,e.cutOrange,.026,-.002,.004)),E.add(w);let le=new Ne;le.name="flap_mechanism";let Ae=[new L(-1.24,3.02,pt+.015),new L(-1.75,3.01,pt+.015),new L(-2.15,2.97,pt+.015),new L(-2.5,2.89,pt+.015)];for(let q=0;q<Ae.length-1;q++){let Y=Ae[q],oe=Ae[q+1],xe=Y.distanceTo(oe),U=new V(new Qe(xe+.04,.075,.06),e.trackDark);U.position.copy(Y).lerp(oe,.5),U.rotation.z=Math.atan2(oe.y-Y.y,oe.x-Y.x),le.add(U)}let ze=new V(new Qe(.34,.21,.14),e.actuatorBlack);ze.position.set(-1.42,3.16,pt+.01),le.add(ze);let Re=new V(new qe(.082,.082,.16,20),e.sparGrey);Re.rotation.x=Math.PI/2,Re.position.set(-1.47,3.15,pt+.02),le.add(Re);let X=new V(new qe(.026,.026,1,14),e.chrome);X.rotation.z=Math.PI/2,le.add(X);let Z=new Ne,pe=new V(new Qe(.22,.14,.14),e.flapGreen);pe.position.set(0,.06,0),Z.add(pe);let Ie=new V(new Qe(.14,.16,.11),e.flapGreen);Ie.position.set(-.02,.16,0),Z.add(Ie);for(let q of[-.075,.075]){let Y=new V(new qe(.042,.042,.16,16),e.sparGrey);Y.rotation.x=Math.PI/2,Y.position.set(q,-.02,.01),Z.add(Y)}le.add(Z),E.add(le),u.add(E);let ye=[...r.flap_upper_f345,...r.flap_lower_f345.slice(0,-1)],ee=[-2.05,3.17],ue=[-1.7,3.31],I=15*(Math.PI/180),ae=Math.cos(-I),re=Math.sin(-I),te=ye.map(([q,Y])=>{let oe=q-ee[0],xe=Y-ee[1];return[oe*ae-xe*re,oe*re+xe*ae]}),K=xu(te,3.1,pt,-.046,.105,1.15,e.body,e.cutGrey,e.cutOrange,.025);K.group.name="flap_near",u.add(K.group);let Ee=[...r.slat_outer_f345,...r.slat_inner_f345],fe=[.96,3.32],Se=[.76,3.43],Ve=Ee.map(([q,Y])=>[q-fe[0],Y-fe[1]]),We=xu(Ve,3.2,pt,-.518,.105,1.25,e.slatSilver,e.cutGrey,e.cutOrange,.025);We.group.name="slat_near",u.add(We.group),t.add(u);let R=new Ne;R.name="wing_near_outer";let v=gn(Kn(17.45,n),s),z=Hi([{z:pt,loop:h},{z:13,loop:gn(Kn(13,n),s)},{z:16.55,loop:gn(Kn(16.55,n),s)}],!1,!1),Q=new V(z,e.body);Q.castShadow=!0,Q.receiveShadow=!0,R.add(Q);let de=Hi([{z:16.55,loop:gn(Kn(16.55,n),s)},{z:17.45,loop:v}],!1,!0),se=new V(de,e.trimGreen);se.castShadow=!0,R.add(se);for(let[q,Y,oe,xe]of[[11.4,-2.55,3.46,.85],[14.1,-3.55,3.8,.65]]){let U=new V(new wi(.11*xe,1.25*xe,6,12),e.body);U.rotation.z=Math.PI/2,U.position.set(Y,oe,q),R.add(U)}t.add(R);let De=new Ne;De.name="wing_far";let be=[1.8,5.6,pt,13,16.55].map(q=>({z:-q,loop:gn(Kn(q,n),s)})),Be=Hi(be,!1,!1),Oe=new V(Be,e.body);Oe.castShadow=!0,Oe.receiveShadow=!0,De.add(Oe);let ve=Hi([{z:-16.55,loop:gn(Kn(16.55,n),s)},{z:-17.45,loop:v}],!1,!0);De.add(new V(ve,e.trimGreen)),t.add(De);function Le({flapDeg:q=0,slatFrac:Y=0,cutOuter:oe=!1,gearBayOpen:xe=!1,showPressureCut:U=!1}={}){u.visible=!xe,g.visible=!xe,R.visible=!oe&&!xe,E.visible=oe&&!xe,K.cut.visible=oe&&!xe,We.cut.visible=oe&&!xe,x.visible=xe,C.visible=U,w.visible=!U,ce.visible=!U,le.visible=oe&&!U&&!xe;let ge=Math.max(0,Math.min(1,q/15)),Me=Math.min(1,ge*1.45),Pe=Math.max(0,Math.min(1,(ge-.15)/.85)),_e=ue[0]+(ee[0]-ue[0])*Me,he=ue[1]+(ee[1]-ue[1])*Me,$=Pe*15*(Math.PI/180);K.group.position.set(_e,he,0),K.group.rotation.z=$;let me=-2.02-.34*Me,Ce=2.98-.08*Me*Me;Z.position.set(me,Ce,pt+.03),Z.rotation.z=.08+.2*Pe;let He=new L(-1.54,3.15,pt+.03),et=new L(me+.06,Ce+.08,pt+.03);X.position.copy(He).lerp(et,.5),X.scale.set(1,He.distanceTo(et),1),X.rotation.z=Math.atan2(et.y-He.y,et.x-He.x)+Math.PI/2;let Pt=Se[0]+(fe[0]-Se[0])*Y,_n=Se[1]+(fe[1]-Se[1])*Y;We.group.position.set(Pt,_n,0),We.group.rotation.z=(1-Y)*.2}return{group:t,nearInnerGroup:u,nearOuterGroup:R,wingRootStubGroup:g,flapNear:K,slatNear:We,update:Le}}var Pa=4.68,La=2.13,al=2.138;function zi(i){if(i>=-7.1&&i<=11.4)return{yc:Pa,ry:La,rz:al};if(i>11.4){let a=Math.min(1,Math.max(0,(i-11.4)/5.950000000000001)),l=Math.pow(Math.max(0,1-Math.pow(a,2.15)),.54);return{yc:Pa-1.12*Math.pow(a,1.55),ry:Math.max(.02,La*l),rz:Math.max(.02,al*l*(1-.03*a))}}let e=Math.min(1,Math.max(0,(-7.1-i)/(21.15-7.1))),t=Pa+La-.56*Math.pow(e,1.35),n=Pa-La+3.25*Math.pow(e,1.45),s=(t+n)*.5,r=Math.max(.11,(t-n)*.5),o=Math.max(.11,al*(1-.94*Math.pow(e,1.32)));return{yc:s,ry:r,rz:o}}function Wg(i){let n=new Uint8Array(524288),s=i[0],r=i[i.length-1];for(let a=0;a<256;a++){let c=a/255*Math.PI*2,h=Math.cos(c);for(let u=0;u<512;u++){let f=u/511,p=s+f*(r-s),m=Math.max(0,-h),_=Math.pow(m,1.35)*.24,g=247*(1-_)+186*_,d=247*(1-_)+190*_,M=244*(1-_)+195*_;if(p<12.65&&p>-19.2){let x=p<-7.1?Math.min(.28,(-7.1-p)/12*.28):0,A=-.18+x,T=-.33+x,D=Math.abs(h-A)-.08,N=Math.abs(h-T)-.018,E=Math.max(1-Math.min(1,Math.max(0,(D+.008)/.016)),1-Math.min(1,Math.max(0,(N+.006)/.012)));E>0&&(g=g*(1-E)+44*E,d=d*(1-E)+110*E,M=M*(1-E)+76*E)}let S=(a*512+u)*4;n[S]=Math.round(g),n[S+1]=Math.round(d),n[S+2]=Math.round(M),n[S+3]=255}}let o=new fn(n,512,256,It);return o.colorSpace=vt,o.wrapS=Rn,o.wrapT=is,o.needsUpdate=!0,o}function Xg(){let t=new Uint8Array(131072);for(let s=0;s<256;s++){let r=s/255;for(let o=0;o<128;o++){let a=o/127,l=r+(a-.5)*.04,c=l>.34;l>.45&&l<.54&&(c=!1);let h=(s*128+o)*4;c?(t[h]=43,t[h+1]=110,t[h+2]=75):(t[h]=245,t[h+1]=245,t[h+2]=242),t[h+3]=255}}let n=new fn(t,128,256,It);return n.colorSpace=vt,n.needsUpdate=!0,n}function vu(i,e,t){let n=new Et,s=i*.5,r=e*.5,o=Math.min(t,s,r);return n.moveTo(-s+o,-r),n.lineTo(s-o,-r),n.quadraticCurveTo(s,-r,s,-r+o),n.lineTo(s,r-o),n.quadraticCurveTo(s,r,s-o,r),n.lineTo(-s+o,r),n.quadraticCurveTo(-s,r,-s,r-o),n.lineTo(-s,-r+o),n.quadraticCurveTo(-s,-r,-s+o,-r),n}function Mu(i,e){let t=new Ne;t.name="fuselage";let n=[];for(let C=-21.15;C<=-7.1;C+=.55)n.push(C);n.push(-7.1,-3.5,0,3.5,7.5,11.4);for(let C=1;C<=18;C++){let w=C/18;n.push(11.4+(17.35-11.4)*Math.sin(w*Math.PI*.5))}let s=44,r=[],o=[],a=[],l=n[0],c=n[n.length-1];for(let C=0;C<n.length;C++){let w=n[C],F=(w-l)/(c-l),{yc:B,ry:H,rz:W}=zi(w);for(let O=0;O<=s;O++){let J=O/s,ie=J*Math.PI*2,ce=B+H*Math.cos(ie),le=W*Math.sin(ie);r.push(w,ce,le),o.push(F,J)}}let h=s+1;for(let C=0;C<n.length-1;C++)for(let w=0;w<s;w++){let F=C*h+w,B=(C+1)*h+w,H=(C+1)*h+w+1,W=C*h+w+1;a.push(F,H,B,F,W,H)}let u=new ft;u.setAttribute("position",new Je(r,3)),u.setAttribute("uv",new Je(o,2)),u.setIndex(a),u.computeVertexNormals();let f=Wg(n),p=new wt({map:f,roughness:.36,metalness:.04}),m=new V(u,p);m.castShadow=!0,m.receiveShadow=!0,t.add(m);let _=new V(new qe(.1,.12,.35,14),e.trackDark);_.rotation.z=Math.PI/2,_.position.set(-21.05,6.08,0),t.add(_);let g=new kt(vu(.21,.32,.075)),d=new Ne;d.name="cabin_windows";for(let C of[1,-1])for(let w=0;w<43;w++){if(w===24||w===32)continue;let F=i.window_x0+w*i.window_pitch,B=i.window_y,H=zi(F),W=Math.max(-.92,Math.min(.92,(B-H.yc)/H.ry)),O=H.rz*Math.sqrt(Math.max(.04,1-W*W)),J=zi(F+.3),ie=zi(F-.3),ce=(J.rz-ie.rz)/.6,le=new V(g,e.windowDark);le.position.set(F,B,C*(O+.012)),le.rotation.y=C>0?Math.atan(ce):Math.PI-Math.atan(ce),le.rotation.x=-C*Math.asin(W)*.8,d.add(le)}t.add(d);let M=(C,w,F,B,H=1)=>{let W=zi(C),O=[],J=20,ce=vu(F,B,Math.min(F,B)*.16).getPoints(6);for(let le of ce){let Ae=C+le.x,ze=w+le.y,Re=zi(Ae),X=Math.max(-.95,Math.min(.95,(ze-Re.yc)/Re.ry)),Z=H*(Re.rz*Math.sqrt(Math.max(.02,1-X*X))+.015);O.push(new L(Ae,ze,Z))}for(let le=0;le<O.length;le++){let Ae=O[le],ze=O[(le+1)%O.length],Re=Ae.distanceTo(ze);if(Re<1e-4)continue;let X=new V(new qe(.016,.016,Re,6),e.doorLine);X.position.copy(Ae).lerp(ze,.5),X.quaternion.setFromUnitVectors(new L(0,1,0),ze.clone().sub(Ae).normalize()),t.add(X)}};for(let C of[1,-1])M(i.window_x0+24*i.window_pitch,4.65,.56,1.05,C),M(i.window_x0+32*i.window_pitch,4.65,.56,1.05,C),M(12.25,4.45,.88,1.72,C),M(-12.75,4.88,.78,1.56,C);let S=(C,w)=>{let F=[];for(let[H,W]of C){let O=zi(H),J=Math.max(-.95,Math.min(.95,(W-O.yc)/O.ry)),ie=w*(O.rz*Math.sqrt(Math.max(.01,1-J*J))+.022);F.push(H,W,ie)}let B=new ft;B.setAttribute("position",new Je(F,3)),B.setIndex(w>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),B.computeVertexNormals(),t.add(new V(B,e.cockpitGlass))};for(let C of[1,-1])S([[15.32,4.46],[15.78,4.3],[15.66,4.78],[15.22,4.92]],C),S([[14.7,4.54],[15.24,4.48],[15.16,4.96],[14.64,4.98]],C),S([[14.12,4.6],[14.6,4.56],[14.54,4.95],[14.1,4.86]],C);let x=new wi(1.05,7.8,10,20);x.rotateZ(Math.PI/2),x.scale(1,.52,1.98);let A=new V(x,e.body);A.position.set(.3,2.66,0),A.castShadow=!0,A.receiveShadow=!0,t.add(A);let T=new Ne;T.name="empennage";let D=C=>{let w=(C-6.55)/5.590000000000001,F=-14.7+(-18.44- -14.7)*w,B=-19.85+(-20.51- -19.85)*w,H=.26*(1-.55*w),W=[],O=12;for(let J=0;J<=O;J++){let ie=J/O,ce=F+(B-F)*ie,le=H*Math.sin(Math.pow(ie,.72)*Math.PI);W.push([ce,le])}for(let J=O-1;J>0;J--){let ie=J/O,ce=F+(B-F)*ie,le=-H*Math.sin(Math.pow(ie,.72)*Math.PI);W.push([ce,le])}return W};{let C=[6.55,7.8,9.2,10.6,12.14],F=D(C[0]).length,B=[],H=[],W=[];for(let Re=0;Re<C.length;Re++){let X=(C[Re]-C[0])/(C[C.length-1]-C[0]),Z=D(C[Re]);for(let pe=0;pe<F;pe++)B.push(Z[pe][0],C[Re],Z[pe][1]),H.push(pe/F,X)}for(let Re=0;Re<C.length-1;Re++)for(let X=0;X<F;X++){let Z=(X+1)%F,pe=Re*F+X,Ie=Re*F+Z,ye=(Re+1)*F+Z,ee=(Re+1)*F+X;W.push(pe,ye,Ie,pe,ee,ye)}let O=(C.length-1)*F,ie=D(C[C.length-1]).reduce((Re,X)=>Re+X[0],0)/F,ce=B.length/3;B.push(ie,C[C.length-1],0),H.push(.5,1);for(let Re=0;Re<F;Re++)W.push(ce,O+(Re+1)%F,O+Re);let le=new ft;le.setAttribute("position",new Je(B,3)),le.setAttribute("uv",new Je(H,2)),le.setIndex(W),le.computeVertexNormals();let Ae=new wt({map:Xg(),roughness:.42,metalness:.04}),ze=new V(le,Ae);ze.castShadow=!0,ze.receiveShadow=!0,T.add(ze)}for(let C of[1,-1]){let w=new Et;w.moveTo(-15.65,0),w.lineTo(-18.25,6.25*C),w.lineTo(-19.55,6.25*C),w.lineTo(-20.05,0),w.closePath();let F=new an(w,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});F.rotateX(-Math.PI/2);let B=new V(F,e.body);B.position.set(0,6.08,0),B.rotation.x=C*.07,B.castShadow=!0,B.receiveShadow=!0,T.add(B)}t.add(T);for(let[C,w,F]of[[6.4,6.96,1],[-4.8,6.95,.8]]){let B=new V(new Qe(.42*F,.32*F,.04),e.body);B.position.set(C,w,0),B.rotation.z=.25,t.add(B)}let N=new Ne;N.name="wheel_bay_cutaway";let E=new V(new Qe(2.75,1.38,1.65),e.ribGrey);E.position.set(-.22,3,1.35),N.add(E);for(let C of[-1.25,-.55,.25,.92]){let w=new V(new Qe(.08,1.32,.72),e.sparGrey);w.position.set(C,3.02,1.88),N.add(w)}let y=new V(new Qe(2.82,.09,1.4),e.cutGrey);y.position.set(-.22,3.68,1.72),N.add(y);let P=[[-1.58,2.38],[-1.58,3.7],[1.18,3.7],[1.18,2.38],[.35,2.32],[-.65,2.32]];return N.add(Jn(P,2.22,e.cutOrange,.048,!0)),t.add(N),{group:t,tailGroup:T,wheelBay:N}}function Su(i,e,t){let n=new Ne,s=i*.54,r=e*.5,o=[new Te(s,-r*.92),new Te(i*.92,-r),new Te(i,-r*.72),new Te(i,r*.72),new Te(i*.92,r),new Te(s,r*.92)],a=new or(o,28);a.rotateX(Math.PI/2);let l=new V(a,t.tireBlack);l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new qe(s*1.03,s*1.03,e*.88,24);c.rotateX(Math.PI/2),n.add(new V(c,t.hubLight));let h=s*.135,u=s*.62,f=new Sn(h,12),p=new qe(s*.22,s*.22,e*.96,16);p.rotateX(Math.PI/2),n.add(new V(p,t.trackDark));for(let m of[1,-1])for(let _=0;_<8;_++){let g=_/8*Math.PI*2,d=new V(f,t.tireBlack);d.position.set(Math.cos(g)*u,Math.sin(g)*u,m*(e*.448)),m<0&&(d.rotation.y=Math.PI),n.add(d)}return n}function Ts(i,e,t){let n=new L().subVectors(t,e),s=Math.max(.001,n.length());i.position.copy(e).add(t).multiplyScalar(.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors(new L(0,1,0),n.normalize())}function Eu(i,e){let t=new Ne;t.name=i>0?"main_gear_near":"main_gear_far";let n=-.22,s=2.66,r=i*3.94,o=.65,l=s-o,c=new Ne;c.name="gear_ibeam";let h=i*1.8,u=i*3.92,f=Math.abs(u-h),p=(h+u)*.5,m=new V(new Qe(.1,.34,f),e.ribGrey);m.position.set(n,s+.04,p),c.add(m);for(let le of[s+.21,s-.13]){let Ae=new V(new Qe(.32,.065,f),e.sparGrey);Ae.position.set(n,le,p),c.add(Ae)}let _=new V(new qe(.085,.085,.72,16),e.sparGrey);_.rotation.z=Math.PI/2,_.position.set(n,s,r),c.add(_);let g=new V(new Qe(.46,.36,.16),e.ribGrey);if(g.position.set(n,s+.02,i*3.94),c.add(g),i>0){let le=[[-.17,s+.25],[.17,s+.25],[.17,s+.17],[.06,s+.17],[.06,s-.09],[.17,s-.09],[.17,s-.17],[-.17,s-.17],[-.17,s-.09],[-.06,s-.09],[-.06,s+.17],[-.17,s+.17]];c.add(Jn(le,3.22,e.cutOrange,.032,!0))}t.add(c);let d=new Ne;d.position.set(n,s,r);let M=new V(new qe(.132,.125,1.34,18),e.strutGrey);M.position.set(0,-.67,0),M.castShadow=!0,d.add(M);let S=new V(new qe(.055,.055,.88,12),e.strutGrey);Ts(S,new L(-.34,-.04,0),new L(-.08,-.82,0)),d.add(S);let x=new V(new qe(.155,.155,.11,18),e.sparGrey);x.position.set(0,-1.32,0),d.add(x);let A=new V(new qe(.095,.095,l-1.25,16),e.chrome);A.position.set(0,-1.32-(l-1.25)*.5,0),A.castShadow=!0,d.add(A);let T=new V(new Qe(.06,.36,.09),e.sparGrey);Ts(T,new L(-.12,-1.32,0),new L(-.3,-1.56,0)),d.add(T);let D=new V(new Qe(.06,.36,.09),e.sparGrey);Ts(D,new L(-.3,-1.56,0),new L(-.12,-1.84,0)),d.add(D);let N=new V(new qe(.075,.075,.86,14),e.trackDark);N.rotation.x=Math.PI/2,N.position.set(0,-l,0),d.add(N);let E=new Ne;E.position.set(0,-l,0);for(let le of[-.33,.33]){let Ae=Su(o,.35,e);Ae.position.z=le,E.add(Ae)}d.add(E),t.add(d);let y=new L(n,2.52,i*2.38),P=new L(0,-1.26,-i*.11),C=new L(n,s+P.y,r+P.z),F=y.distanceTo(C)*.51,B=new V(new qe(.056,.056,1,12),e.flapGreen),H=new V(new qe(.056,.056,1,12),e.flapGreen),W=new V(new qe(.074,.074,.18,14),e.sparGrey);W.rotation.z=Math.PI/2,t.add(B,H,W);let O=new L,J=new L,ie=new L;function ce(le,Ae,ze){c.visible=ze;let Re=i*le*(Math.PI/180);d.rotation.x=Re,E.rotation.z=-Ae,O.copy(P).applyAxisAngle(new L(1,0,0),Re).add(d.position);let X=O.y-y.y,Z=O.z-y.z,pe=Math.max(.08,Math.hypot(X,Z)),Ie=Math.sqrt(Math.max(.001,F*F-pe*.5*(pe*.5))),ye=i*Z/pe,ee=-(i*X)/pe;ye<0&&(ye=-ye,ee=-ee),J.copy(y).add(O).multiplyScalar(.5),ie.set(n,J.y+ye*Ie,J.z+ee*Ie),Ts(B,y,ie),Ts(H,ie,O),W.position.copy(ie)}return{group:t,beamGroup:c,strutPivot:d,update:ce}}function qg(i){let e=new Ne;e.name="nose_gear";let t=12,n=2.6,s=.46,r=n-s,o=new Ne;o.position.set(t,n,0);let a=new V(new qe(.1,.095,1.32,16),i.strutGrey);a.position.set(0,-.66,0),a.castShadow=!0,o.add(a);let l=new V(new qe(.072,.072,r-1.22,14),i.chrome);l.position.set(0,-1.26-(r-1.22)*.5,0),o.add(l);let c=new V(new qe(.042,.042,.92,10),i.strutGrey);Ts(c,new L(.45,-.05,0),new L(.05,-.95,0)),o.add(c);let h=new V(new qe(.055,.055,.54,12),i.trackDark);h.rotation.x=Math.PI/2,h.position.set(0,-r,0),o.add(h);let u=new Ne;u.position.set(0,-r,0);for(let p of[-.22,.22]){let m=Su(s,.22,i);m.position.z=p,u.add(m)}o.add(u),e.add(o);function f(p,m){let _=Math.min(96,p*1.08)*(Math.PI/180);o.rotation.z=_,u.rotation.z=-m*1.38,e.visible=p<88}return{group:e,update:f}}function bu(i){let e=new Ne;e.name="landing_gear";let t=Eu(1,i),n=Eu(-1,i),s=qg(i);e.add(t.group,n.group,s.group);function r({gearDeg:o=0,belt:a=0,gearBayOpen:l=!1}={}){let c=a/.61;t.update(o,c,l),n.update(o,c,!1),s.update(o,c)}return{group:e,mainNear:t,mainFar:n,nose:s,update:r}}var Tu={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01111","10000","10000","10000","10000","10000","01111"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],F:["11111","10000","10000","11110","10000","10000","10000"],G:["01111","10000","10000","10111","10001","10001","01110"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["01110","00100","00100","00100","00100","00100","01110"],L:["10000","10000","10000","10000","10000","10000","11111"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],W:["10001","10001","10001","10101","10101","11011","10001"],0:["01110","10011","10101","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],9:["01110","10001","10001","01111","00001","00010","01100"],":":["00000","00100","00100","00000","00100","00100","00000"],",":["00000","00000","00000","00000","00100","00100","01000"],"\xB7":["00000","00000","00000","00100","00000","00000","00000"]," ":["00000","00000","00000","00000","00000","00000","00000"]};function Yg(){let t=new Uint8Array(393216);for(let r=0;r<192;r++)for(let o=0;o<512;o++){let a=Math.sin(o*.015+r*.02)*8+r/192*14-7,l=(r*512+o)*4;t[l]=Math.min(255,Math.max(0,210+a)),t[l+1]=Math.min(255,Math.max(0,174+a*.9)),t[l+2]=Math.min(255,Math.max(0,102+a*.6)),t[l+3]=255}let n=(r,o,a,l,c)=>{let h=6*l,u=r.length*h,f=Math.round(o-u*.5),p=Math.round(a-3.5*l);for(let m of r){let _=Tu[m]||Tu[" "];for(let g=0;g<7;g++)for(let d=0;d<5;d++)if(_[g][d]==="1")for(let M=0;M<l;M++)for(let S=0;S<l;S++){let x=f+d*l+S,A=p+g*l+M;if(x>=0&&x<512&&A>=0&&A<192){let T=((191-A)*512+x)*4;t[T]=c[0],t[T+1]=c[1],t[T+2]=c[2]}}f+=h}};n("WING 29 \xB7 1:100",512*.5,68,5,[56,42,22]),n("PUSH, RESHAPE, LIFT",512*.5,134,3,[86,66,36]);let s=new fn(t,512,192,It);return s.colorSpace=vt,s.needsUpdate=!0,s}function $g(){let t=new Uint8Array(1048576);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=(s*512+r)*4,a=Math.sin(r*.03)*2+Math.cos(s*.025)*2;t[o]=Math.round(224+a),t[o+1]=Math.round(216+a),t[o+2]=Math.round(202+a),t[o+3]=255}for(let s=40;s<220;s+=8){let o=(s-40)%40===0?22:12;for(let a=12;a<12+o;a++)for(let l=0;l<2;l++){let c=(a*512+(s+l))*4;t[c]=148,t[c+1]=140,t[c+2]=128}}let n=new fn(t,512,512,It);return n.colorSpace=vt,n.needsUpdate=!0,n}function Zg(i,e,t){let n=new Et,s=i*.5,r=e*.5;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.quadraticCurveTo(s,-r,s,-r+t),n.lineTo(s,r-t),n.quadraticCurveTo(s,r,s-t,r),n.lineTo(-s+t,r),n.quadraticCurveTo(-s,r,-s,r-t),n.lineTo(-s,-r+t),n.quadraticCurveTo(-s,-r,-s+t,-r),n}function wu(i,e){let t=new Ne;t.name="airport";let n=new wt({color:15790574,roughness:.72,metalness:0}),s=new wt({color:15119660,roughness:.65,metalness:0}),r=new wt({color:16777215,emissive:16775398,emissiveIntensity:.35,roughness:.25}),o=new wt({color:3900150,emissive:2450411,emissiveIntensity:.65,roughness:.25}),a=new wt({color:2278750,emissive:1483594,emissiveIntensity:.6}),l=new wt({color:15381256,emissive:13273604,emissiveIntensity:.6}),c=new wt({color:9347243,roughness:.58,metalness:.08}),h=new wt({color:7297094,roughness:.88}),u=new Ne;u.name="tabletop";let f=Zg(60,25,2.8),p=new an(f,{depth:.55,bevelEnabled:!0,bevelSize:.14,bevelThickness:.14,bevelSegments:3});p.rotateX(Math.PI/2);let m=p.attributes.position,_=new Float32Array(m.count*2);for(let $=0;$<m.count;$++)_[$*2]=(m.getX($)+30)/60,_[$*2+1]=1-(m.getZ($)+12.5)/25;p.setAttribute("uv",new Gt(_,2));let g=new wt({map:$g(),roughness:.85,metalness:0}),d=new V(p,g);d.position.set(0,-1.62,-1),d.receiveShadow=!0,u.add(d);for(let[$,me]of[[-27.5,-11.5],[27.5,-11.5],[-27.5,9.5],[27.5,9.5]]){let Ce=new V(new qe(.28,.28,.1,12),e.trackDark);Ce.position.set($,-1.52,me),u.add(Ce)}t.add(u);let M=new Ne;M.name="runway_belt_housing";let S=-24.5,x=24.5,A=x-S,T=9.15,D=new V(new Qe(A,.24,T),e.asphalt);D.position.set(0,-.12,0),D.receiveShadow=!0,M.add(D);for(let $ of[1,-1]){let me=new V(new Tt(A-.6,.2),n);me.rotation.x=-Math.PI/2,me.position.set(0,.008,$*3.82),me.receiveShadow=!0,M.add(me)}let N=[],E=[],y=[],P=new bt;for(let $ of[1,-1]){let me=new V(new Qe(A,1.25,.42),e.skirtCream);me.position.set(0,-.66,$*(T*.5+.16)),me.castShadow=!0,me.receiveShadow=!0,M.add(me);let Ce=new V(new Qe(A+.02,.16,.46),e.trimGreen);Ce.position.set(0,-.16,$*(T*.5+.16)),M.add(Ce);for(let et=-22.5;et<=22.5;et+=1.65)P.position.set(et,-.58,$*(T*.5+.37)),P.rotation.set(0,0,0),P.updateMatrix(),N.push(P.matrix.clone());let He=new V(new qe(.055,.055,A-1.5,10),e.body);He.rotation.z=Math.PI/2,He.position.set(0,-.98,$*(T*.5+.58)),M.add(He);for(let et=-21;et<=21;et+=7)P.position.set(et,-.98,$*(T*.5+.36)),P.rotation.set(Math.PI/2,0,0),P.updateMatrix(),E.push(P.matrix.clone());for(let et=-20;et<=20;et+=8)P.position.set(et,-1.44,$*(T*.5+.14)),P.rotation.set(0,0,0),P.updateMatrix(),y.push(P.matrix.clone())}let C=($,me,Ce)=>{let He=new pn($,me,Ce.length);Ce.forEach((et,Pt)=>He.setMatrixAt(Pt,et)),He.instanceMatrix.needsUpdate=!0,M.add(He)};C(new Qe(.72,.085,.04),e.trackDark,N),C(new qe(.045,.045,.42,8),e.sparGrey,E),C(new Qe(1.15,.36,.65),e.ribGrey,y),[a,l,a].forEach(($,me)=>{let Ce=new V(new bn(.1,10,8),$);Ce.position.set(13.2+me*.65,-.38,T*.5+.38),M.add(Ce)});let w=new Ne;w.position.set(S-.18,-.58,0);let F=new V(new qe(.56,.56,T+.45,24),e.ribGrey);F.rotation.x=Math.PI/2,w.add(F);for(let $=0;$<16;$++){let me=$/16*Math.PI*2,Ce=new V(new Qe(.06,.06,T+.46),e.trackDark);Ce.position.set(Math.cos(me)*.56,Math.sin(me)*.56,0),w.add(Ce)}M.add(w);let B=new Ne;B.name="belt_moving",M.add(B);let H=i.edge_light_pitch,W=[],O=new qe(.22,.25,.06,14),J=new bn(.155,14,10,0,Math.PI*2,0,Math.PI*.65);for(let $=-3;$<=9;$++)for(let me of[1,-1]){let Ce=new Ne,He=new V(O,e.trackDark);He.position.y=.03;let et=new V(J,r);et.position.y=.04,Ce.add(He,et),Ce.position.set(0,0,me*i.edge_light_z),B.add(Ce),W.push({g:Ce,idx:$})}let ie=new V(new Tt(A-.8,.18),s);ie.rotation.x=-Math.PI/2,ie.position.set(0,.01,0),B.add(ie);let ce=[];for(let $=-3;$<=9;$++){let me=new V(new Tt(.06,T-.3),e.trackDark);me.rotation.x=-Math.PI/2,me.position.y=.006,B.add(me),ce.push({m:me,idx:$})}let le=new Ne,Ae=i.piano_key_x_f1035[1]-i.piano_key_x_f1035[0],ze=new Tt(Ae,i.piano_key_width);ze.rotateX(-Math.PI/2);for(let $ of[1,-1])for(let me=0;me<4;me++){let Ce=$*(i.piano_key_first_inner_z+i.piano_key_width*.5+me*i.piano_key_pitch),He=new V(ze,n);He.position.set(0,.012,Ce),le.add(He)}B.add(le);let Re=i.centre_dash_pitch,X=new Tt(i.centre_dash_length,.24);X.rotateX(-Math.PI/2);let Z=[];for(let $=-4;$<=10;$++){let me=new V(X,n);me.position.y=.012,B.add(me),Z.push({m:me,idx:$})}t.add(M);let pe=new Ne;pe.name="airport_props";let Ie=new Ne,ye=new Et;ye.moveTo(7.4,-4.6),ye.quadraticCurveTo(13.2,-4.8,17.5,-9.2),ye.lineTo(24,-11.2),ye.lineTo(24,-4.6),ye.closePath();let ee=new an(ye,{depth:.22,bevelEnabled:!1});ee.rotateX(-Math.PI/2);let ue=new V(ee,e.asphalt);ue.position.y=-.22,ue.receiveShadow=!0,Ie.add(ue);let I=new Ri(new L(7.8,.02,4.9),new L(13.4,.02,5.4),new L(17.6,.02,9.6)),re=new Ri(new L(10.6,.015,4.8),new L(16,.015,6),new L(21.2,.015,10.2)).getPoints(20);for(let $=0;$<re.length-1;$++){let me=re[$],Ce=re[$+1],He=new V(new Tt(me.distanceTo(Ce)+.05,.16),s);He.rotation.x=-Math.PI/2,He.rotation.z=-Math.atan2(Ce.z-me.z,Ce.x-me.x),He.position.copy(me).lerp(Ce,.5),Ie.add(He)}for(let $=.15;$<=.95;$+=.25){let me=I.getPoint($),Ce=new V(new bn(.14,10,8),o);Ce.position.set(me.x,.1,me.z),Ie.add(Ce)}pe.add(Ie);let te=new Ne;te.name="brass_plaque";let K=7.4,Ee=2.75,fe=.14,Se=Yg(),Ve=new wt({map:Se,roughness:.36,metalness:.42}),We=new V(new Qe(K,Ee,fe),[e.plaqueBrass,e.plaqueBrass,e.plaqueBrass,e.plaqueBrass,Ve,e.plaqueBrass]);We.castShadow=!0,We.receiveShadow=!0,te.add(We);let R=new qe(.11,.11,.06,12);R.rotateX(Math.PI/2);for(let[$,me]of[[-K*.44,Ee*.38],[K*.44,Ee*.38],[-K*.44,-Ee*.38],[K*.44,-Ee*.38]]){let Ce=new V(R,e.body);Ce.position.set($,me,fe*.5+.02),te.add(Ce)}te.position.set(-9.6,-.58,7.1),te.rotation.x=-.56,t.add(te);let v=new Ne;v.name="control_tower",v.position.set(14.1,-1.55,-7.8);let z=new V(new Qe(4.2,1.5,4.2),e.body);z.position.y=.75,z.castShadow=!0,z.receiveShadow=!0,v.add(z);let Q=new V(new Qe(4.45,.22,4.45),c);Q.position.y=1.6,v.add(Q);let de=new V(new qe(.86,1.12,3.85,8),e.body);de.position.y=3.55,de.castShadow=!0,v.add(de);let se=new V(new qe(1.06,1.14,.55,8),e.trimGreen);se.position.y=2.15,v.add(se);let De=new V(new qe(1.78,.96,.75,8),e.body);De.position.y=5.78,v.add(De);let be=new V(new qe(1.98,1.74,1.32,8),e.towerGlass);be.position.y=6.78,v.add(be);for(let $=0;$<8;$++){let me=$/8*Math.PI*2+Math.PI/8,Ce=new V(new Qe(.1,1.38,.1),e.body);Ce.position.set(Math.cos(me)*1.88,6.78,Math.sin(me)*1.88),Ce.rotation.y=-me,v.add(Ce)}let Be=new V(new qe(2.1,2.06,.38,8),e.body);Be.position.y=7.62,Be.castShadow=!0,v.add(Be);let Oe=new V(new bn(.5,14,10,0,Math.PI*2,0,Math.PI*.45),e.body);Oe.position.set(-.68,8.12,.22),Oe.rotation.set(.6,.4,-.5),v.add(Oe);let ve=new V(new qe(.055,.07,.4,8),e.sparGrey);ve.position.set(-.68,7.95,.22),v.add(ve);let Le=new V(new qe(.04,.055,1.55,8),e.sparGrey);Le.position.set(.15,8.58,-.3),v.add(Le);let q=new V(new bn(.12,10,8),l);q.position.set(.15,9.38,-.3),v.add(q);let Y=new V(new qe(.03,.04,.92,8),e.sparGrey);Y.position.set(.76,8.26,.3),v.add(Y),pe.add(v);let oe=new Ne;oe.name="terminal",oe.position.set(-9.5,-1.55,-11.2);let xe=new V(new Qe(11.5,2.15,3.8),e.body);xe.position.y=1.08,xe.castShadow=!0,xe.receiveShadow=!0,oe.add(xe);let U=new V(new Qe(12.2,.28,4.4),e.body);U.position.y=2.28,oe.add(U);let ge=new V(new Qe(11.56,.38,3.86),e.trimGreen);ge.position.y=1.92,oe.add(ge);for(let $=-4.6;$<=4.6;$+=1.25){let me=new V(new Tt(.78,.65),e.towerGlass);me.position.set($,1.05,1.92),oe.add(me)}pe.add(oe);let Me=[[1.8,-6.5,.8],[3.2,-7.2,.68],[5.6,-6.5,.82],[7,-7.2,.7],[9.4,-6.5,.78],[10.8,-7.2,.68],[-12.2,-7.2,.76]];for(let[$,me,Ce]of Me){let He=new Ne;He.position.set($,-1.55,me);let et=new V(new qe(.14*Ce,.18*Ce,.75*Ce,8),h);et.position.y=.37*Ce;let Pt=new V(new ci(.95*Ce,2*Ce,12),e.treeGreen);Pt.position.y=1.55*Ce,Pt.castShadow=!0;let _n=new V(new ci(.72*Ce,1.65*Ce,12),e.treeGreen);_n.position.y=2.55*Ce,_n.castShadow=!0,He.add(et,Pt,_n),pe.add(He)}let Pe=new Ne;Pe.name="windsock",Pe.position.set(-18.8,-1.55,-8.8);for(let $=0;$<6;$++){let Ce=.36-$*.03,He=.36-($+1)*.03,et=new V(new qe(He,Ce,.92,14),$%2===0?e.body:e.sockOrange);et.position.y=.92*.5+$*.92,et.castShadow=!0,Pe.add(et)}let _e=new Ne;_e.position.set(0,5.52,0);for(let $=0;$<4;$++){let me=.24-$*.03,Ce=.24-($+1)*.03,He=new V(new qe(Ce,me,.36,12),$%2===0?e.sockOrange:e.body);He.rotation.z=Math.PI/2,He.position.set(-.22-$*.35,-$*.03,0),_e.add(He)}Pe.add(_e),pe.add(Pe),t.add(pe);function he({frameIndex:$=60,belt:me=0,camBelt:Ce=null}={}){let He=Ce??me,et=A-.8,Pt=Nt=>{let At=Nt;for(;At<S+.6;)At+=et;for(;At>x-.6;)At-=et;return At},_n=(He%H+H)%H;for(let Nt of W){let At=i.edge_light_x0_at_belt_0+Nt.idx*H-_n;Nt.g.position.x=At,Nt.g.visible=At>S+.5&&At<x-.5}for(let Nt of ce){let At=i.edge_light_x0_at_belt_0+Nt.idx*H-_n;Nt.m.position.x=At,Nt.m.visible=At>S+.5&&At<x-.5}let ln=$<25||$>=372;ie.visible=!ln,le.visible=ln;let Gi=He-1.467,br=(i.piano_key_x_f1035[0]+i.piano_key_x_f1035[1])*.5,Qn=8*Re,Xt=br-(Gi%Qn+Qn)%Qn;Xt<S+2.5&&(Xt+=Qn),Xt>x-2.5&&(Xt-=Qn),$>=372&&$<=400&&(Xt=1.8-($-380)*.2),le.position.x=Xt,le.visible=ln&&Xt>S+2.5&&Xt<x-2.5;let Tr=(Gi%Re+Re)%Re;for(let Nt of Z){let At=i.centre_dash_x0_f1035+Nt.idx*Re-Tr;Nt.m.position.x=At;let wr=le.visible&&Math.abs(At-Xt)<Ae*.5+i.centre_dash_length*.5+.6;Nt.m.visible=ln&&!wr&&At>S+1.8&&At<x-1.8}w.rotation.z=He/.56,_e.rotation.z=Math.sin($*.12)*.05}return{group:t,deskGroup:u,beltHousing:M,airportProps:pe,plaqueGroup:te,update:he}}var Au=1.834,Ru=5.796,Da=8.5;function Jg(){let t=new Uint8Array(196608),n=[110,166,232],s=[245,174,118];for(let o=0;o<192;o++){let a=o/191*2-1;for(let l=0;l<256;l++){let c=l/255*2-1,h=Math.hypot((c-.04)/.62,(a-.25)/.4),u=Math.hypot((c+.34)/.34,(a-.05)/.24),f=Math.min(1,Math.exp(-h*h*1.35)*.92+Math.exp(-u*u*2)*.55),p=Math.hypot((c-.02)/.68,(a+.26)/.42),m=Math.min(1,Math.exp(-p*p*1.25)*.88),_=Math.max(0,1-Math.pow(Math.max(0,(Math.abs(c)-.62)/.38),2)),g=Math.max(0,1-Math.pow(Math.max(0,(Math.abs(a)-.62)/.38),2)),d=_*g,M=f*d,S=m*d*(1-M*.6),x=1-(1-M)*(1-S),A=243,T=241,D=237;if(x>1e-4){let E=M*(1-S),y=S;A=(n[0]*E+s[0]*y)/x,T=(n[1]*E+s[1]*y)/x,D=(n[2]*E+s[2]*y)/x}let N=(o*256+l)*4;t[N]=Math.round(Math.min(255,Math.max(0,A))),t[N+1]=Math.round(Math.min(255,Math.max(0,T))),t[N+2]=Math.round(Math.min(255,Math.max(0,D))),t[N+3]=Math.round(Math.min(255,Math.max(0,x*255)))}}let r=new fn(t,256,192,It);return r.colorSpace=vt,r.minFilter=Zt,r.magFilter=Zt,r.needsUpdate=!0,r}function Cu(i,{dashCount:e=26,dashFrac:t=.56,radius:n=.017,hotStartX:s=null,withArrows:r=!1,zOff:o=0}){let a=new Ne,l=new Ke(2710968),c=new Ke(8171762),h=new Ke(15105058),u=new Ke(16234837),f=i.length*e,p=new qe(n,n,1,6),m=new Rt({color:16777215}),_=new pn(p,m,f);_.frustumCulled=!1,_.instanceMatrix.setUsage(ya);let g=new at().makeScale(0,0,0);for(let F=0;F<f;F++)_.setMatrixAt(F,g),_.setColorAt(F,l);_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),a.add(_);let d=null;if(r){let F=i.length*2,B=new ci(n*2.8,n*6.5,4);B.rotateZ(Math.PI/2);let H=new Rt({color:2710968});d=new pn(B,H,F),d.frustumCulled=!1,d.instanceMatrix.setUsage(ya);for(let W=0;W<F;W++)d.setMatrixAt(W,g);d.instanceMatrix.needsUpdate=!0,a.add(d)}let M=i.map((F,B)=>({curve:F,isCore:F.userData?.isCore||!1,phaseOffset:B*.17%1})),S=new L,x=new L,A=new L,T=new L,D=new L(1,1,1),N=new Jt,E=new at,y=new Qt,P=new L(0,1,0),C=new L(1,1,1);function w(F,B=1){if(a.visible=B>.01,!a.visible)return;let H=1/e,W=0,O=0;for(let J of M){for(let ie=0;ie<e;ie++){let ce=((ie*H+F+J.phaseOffset)%1+1)%1,le=Math.min(.999,ce+H*t);if(ce>B||le-ce<.004){_.setMatrixAt(W++,g);continue}let Ae=Math.min(le,B);J.curve.getPoint(ce,S),J.curve.getPoint(Ae,x),A.subVectors(x,S);let ze=A.length();if(ze<.005){_.setMatrixAt(W++,g);continue}T.copy(S).lerp(x,.5),T.z+=o,D.set(1,ze,1),N.setFromUnitVectors(P,A.divideScalar(ze)),E.compose(T,N,D),_.setMatrixAt(W,E);let Re=ie%2===0;J.isCore&&s!=null&&T.x<s?_.setColorAt(W,Re?h:u):_.setColorAt(W,Re?l:c),W++}if(d)for(let ie=0;ie<2;ie++){let ce=((.22+ie*.48+F*.65+J.phaseOffset)%1+1)%1;if(ce>B||ce<.04||ce>.96){d.setMatrixAt(O++,g);continue}J.curve.getPoint(ce,S),J.curve.getPoint(Math.min(.999,ce+.015),x),A.subVectors(x,S).normalize(),T.copy(S),T.z+=o+.005,y.set(0,0,Math.atan2(A.y,A.x)+Math.PI),N.setFromEuler(y),E.compose(T,N,C),d.setMatrixAt(O++,E)}}_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),d&&(d.instanceMatrix.needsUpdate=!0)}return{group:a,update:w}}function Iu(i=.088){let e=new Ne,t=new V(new Sn(i*1.32,24),new Rt({color:15755818,side:it})),n=new V(new Sn(i,24),new Rt({color:16777215,side:it}));return n.position.z=.004,e.add(t,n),e}function Pu(i,e=1){let t=new Ne,n=new Rt({color:i,side:it}),s=new V(new Tt(.18,1),n),r=new Et;r.moveTo(0,.32*e),r.lineTo(-.28,0),r.lineTo(.28,0),r.closePath();let o=new V(new kt(r),n);t.add(s,o);function a(l){let c=Math.max(.22,l),h=Math.max(.05,c-.28);s.scale.set(1,h,1),s.position.y=e*(h*.5),o.position.y=e*h}return a(1),{group:t,setLength:a}}function Lu(i){let e=new Ne;e.name="airflow_and_pressure";let t=new Ne;t.name="engine_airflow",t.position.set(0,Au,Ru+.035);let n=(C,w=!1)=>{let F=new Ai(C.map(([B,H])=>new L(B,H,0)));return F.userData={isCore:w},F},s=[n([[9.4,.9],[7.2,.87],[6.2,.86],[5.1,.9],[4.1,.85],[2.9,.8],[.4,.74]],!1),n([[9.4,.66],[7.2,.67],[6.2,.72],[5.1,.79],[4.1,.74],[2.9,.68],[.4,.62]],!1),n([[9.4,.44],[7.2,.48],[6.2,.56],[5.1,.69],[4.1,.64],[2.9,.56],[.4,.5]],!1),n([[9.4,.22],[7.2,.25],[6.1,.34],[5.4,.42],[4.7,.37],[4.25,.4],[3.65,.47],[3,.36],[2.3,.22],[.4,.17]],!0),n([[9.4,-.22],[7.2,-.25],[6.1,-.34],[5.4,-.42],[4.7,-.37],[4.25,-.4],[3.65,-.47],[3,-.36],[2.3,-.22],[.4,-.17]],!0),n([[9.4,-.44],[7.2,-.48],[6.2,-.56],[5.1,-.69],[4.1,-.64],[2.9,-.56],[.4,-.5]],!1),n([[9.4,-.66],[7.2,-.67],[6.2,-.72],[5.1,-.79],[4.1,-.74],[2.9,-.68],[.4,-.62]],!1),n([[9.4,-.9],[7.2,-.87],[6.2,-.86],[5.1,-.9],[4.1,-.85],[2.9,-.8],[.4,-.74]],!1)],r=Cu(s,{dashCount:24,dashFrac:.62,radius:.021,hotStartX:4.35,withArrows:!1,zOff:0});t.add(r.group);let o=[],a=new bn(.068,16,12),l=new Rt({color:16777215}),c=[0,1,2,5,6,7],h=[0,.14,.28,.08,.22,.34];for(let C=0;C<6;C++){let w=new V(a,l);t.add(w),o.push({mesh:w,curve:s[c[C]],stagger:h[C]})}let u=Iu(.075);u.position.z=.04,t.add(u),e.add(t);let f=new Ne;f.name="wing_pressure_card";let p=-.68,m=3.28;f.position.set(p,m,Da-.025);let _=10.6,g=6.6,d=new Rt({map:Jg(),transparent:!0,depthWrite:!1,side:it}),M=new V(new Tt(_,g),d);f.add(M);let S=[],x=[2.25,1.75,1.3,.9,.56,.28,-.38,-.78,-1.2,-1.66,-2.15];for(let C of x){let w=[];for(let B=0;B<15;B++){let W=5.4-B/14*10.8,O=Math.exp(-Math.abs(C)*.62),J=(C>=0?1.05:-.45)*.58*O*Math.exp(-Math.pow((W-.35)/1.95,2)),ie=-.68*Math.exp(-Math.abs(C)*.24)*(1/(1+Math.exp((W+.5)*.75))),ce=.24*Math.exp(-Math.abs(C)*.3)*(1/(1+Math.exp(-(W-1.5)*.6)));w.push(new L(W,C+J+ie+ce,.045))}S.push(new Ai(w))}let A=Cu(S,{dashCount:24,dashFrac:.64,radius:.028,hotStartX:null,withArrows:!0,zOff:0});f.add(A.group);let T=Iu(.115);T.position.z=.075,f.add(T);let D=new Ne;D.position.set(.05,.02,.09);let N=Pu(2914898,1),E=Pu(3553856,-1);D.add(N.group,E.group),f.add(D),e.add(f);let y={heroEngineBall:new L,heroWingBall:new L,liftTip:new L,weightTip:new L};function P(C,w=null){let F=C.engineAirProgress;if(t.visible=F>.01,t.visible){let H=C.f*.012%1;r.update(H,F);let W=C.f>=420&&C.f<=575;for(let O of o)if(O.mesh.visible=W,W){let J=((C.f-420)*.0085+O.stagger)%1;O.curve.getPoint(J,O.mesh.position),O.mesh.position.z=.03}if(u.visible=C.f>=418&&C.f<=575,u.visible){let O=.14+C.coreParcelS*.78;s[3].getPoint(Math.min(.98,Math.max(.02,O)),u.position),u.position.z=.05,y.heroEngineBall.set(u.position.x,Au+u.position.y,Ru+.08)}}let B=C.pressureCardScale;if(f.visible=B>.01,f.visible){f.scale.set(B,B,1);let H=C.f*.009%1;A.update(H,C.pressureStreamGrow);let W=C.f>=706&&C.f<=885;if(T.visible=W,W){let J=C.f<868?(C.f-706)/162:(C.f-868)/80,ie=Math.min(.96,Math.max(.04,J*.88+.06));S[5].getPoint(ie,T.position),T.position.z=.08,y.heroWingBall.set(p+T.position.x*B,m+T.position.y*B,Da+.08)}let O=C.f>=748&&C.f<=885;if(D.visible=O,O){let J=w??C.pitchRad;D.rotation.z=-J;let ie=1.32,ce=ie*Math.min(1.02,C.liftKn/686);E.setLength(ie),N.setLength(ce),y.liftTip.set(p+.05,m+ce+.14,Da+.1),y.weightTip.set(p+.05,m-ie-.14,Da+.1)}}}return{group:e,engineAirGroup:t,pressureCard:f,anchors:y,update:P}}function Du(i,e,t={}){let n=new Ti,s=gu(),r=_u(n,t.shadows!==!1),o=new Ne;o.name="diorama",n.add(o);let a=wu(i,s);n.add(a.deskGroup),o.add(a.beltHousing,a.airportProps,a.plaqueGroup);let l=new Ne;l.name="aircraft",o.add(l);let c=ol(e,s,{isCutaway:!0}),h=ol(e,s,{isCutaway:!1}),u=yu(e,s),f=Mu(i,s),p=bu(s),m=Lu(s);l.add(f.group,c.group,h.group,u.group,p.group,m.group);let _=new Ne;_.name="part_highlight_outline";let g=new Rt({color:15755818,side:it,transparent:!0,opacity:.85,depthTest:!1}),d=new V(new us(.455,.474,56),g),M=new V(new us(.515,.525,56),new Rt({color:15755818,side:it,transparent:!0,opacity:.28,depthTest:!1}));_.add(d,M);for(let y=0;y<4;y++){let P=y/4*Math.PI*2,C=new V(new Tt(.08,.018),g);C.position.set(Math.cos(P)*.48,Math.sin(P)*.48,0),C.rotation.z=P,_.add(C)}_.visible=!1,l.add(_);let S=[];o.traverse(y=>{y.isMesh&&y.material&&!_.children.includes(y)&&S.push({mesh:y,origMat:y.material})});let x=!1;function A(y){if(y!==x){x=y;for(let P of S)P.mesh.material=y?s.clay:P.origMat}}let T=null,D={fan:{pos:[6.15,1.83,5.86],r:1.05,rotY:0},bypass:{pos:[5.15,2.55,5.86],r:.55,rotY:0},compressor:{pos:[5.05,1.83,5.86],r:.65,rotY:0},combustor:{pos:[4.25,1.83,5.86],r:.58,rotY:0},turbine:{pos:[3.65,1.83,5.86],r:.62,rotY:0},slat:{pos:[1.02,3.32,8.58],r:.48,rotY:0},flap:{pos:[-2.1,3.12,8.58],r:.68,rotY:0},gear:{pos:[-.22,1.45,4.15],r:.95,rotY:0}};function N(y){T=y||null;let P=y&&D[y];if(!P){_.visible=!1;return}_.visible=!0,_.position.set(...P.pos),_.scale.setScalar(P.r/.45)}function E(y,P={},C={}){let w=mu(y);o.visible=!w.bareDesk,o.position.y=w.flyOut>0&&w.f<30?Math.pow(w.flyOut,2.5)*24:0;let F=w.f>=32&&w.f<56;A(F),a.beltHousing.position.y=w.drops.belt,a.beltHousing.visible=w.f<21||w.f>=32.8,a.airportProps.position.y=w.drops.airport,a.airportProps.visible=w.f<21||w.f>=47.2,a.plaqueGroup.position.y=-.55+w.drops.plaque,a.plaqueGroup.visible=w.f<21||w.f>=50.2,f.group.position.y=w.drops.fuselage,f.group.visible=w.f<21||w.f>=35.8,u.group.position.y=w.drops.fuselage,u.group.visible=w.f<21||w.f>=35.8,f.tailGroup.position.y=w.drops.tailEng-w.drops.fuselage,f.tailGroup.visible=w.f<21||w.f>=39.2,c.group.position.y=1.834+w.drops.tailEng,h.group.position.y=1.834+w.drops.tailEng,p.group.position.y=w.drops.gear,p.group.visible=w.f<21||w.f>=44.2;let B=P.lift!=null?P.lift:w.liftM,H=P.pitch!=null?P.pitch:w.pitchRad;l.position.set(0,B,0),l.rotation.set(0,0,H),l.updateMatrixWorld(!0);let W=C.forceWingCut||!1,O=C.forceGearCut||!1,J=w.wingCutOuter||W,ie=(w.gearBayOpen||O)&&!W,ce=O?!1:w.nearEngineVisible&&(w.f<21||w.f>=39.2);if(c.group.visible=ce,h.group.visible=w.f<21||w.f>=39.2,c.update({fanAngle:w.fanAngle,coreAngle:w.coreAngle,combustorGlow:w.combustorGlow,showCut:!0}),h.update({fanAngle:w.fanAngle,coreAngle:w.coreAngle,combustorGlow:w.combustorGlow,showCut:!1}),u.update({flapDeg:w.flapDeg,slatFrac:w.slatFrac,cutOuter:J,gearBayOpen:ie,showPressureCut:w.pressureCardScale>.25&&!W}),p.update({gearDeg:w.gearDeg,belt:P.belt!=null?P.belt:w.belt,gearBayOpen:ie}),a.update({frameIndex:y,belt:w.belt,camBelt:P.belt}),m.update(w,H),_.visible){let le=1+.06*Math.sin(performance.now()*.006),Ae=D[T];Ae&&_.scale.setScalar(Ae.r/.45*le)}return w}return{scene:n,diorama:o,aircraft:l,mats:s,lights:r,parts:{fuselage:f,engineNear:c,engineFar:h,wings:u,gear:p,airport:a,airflow:m},anchors:m.anchors,setHighlightPart:N,update:E}}var pi=28,ws=360,mi=156,Uu=36,Nn=i=>pi+Math.min(290,Math.max(0,i))/290*(ws-pi),Fn=i=>mi-Math.min(720,Math.max(0,i))/720*(mi-Uu);function Kg(){let i=[];for(let e=0;e<=267;e+=9)i.push([Nn(e),Fn(Ia(e,0))]);return i.push([Nn(276),Fn(508)],[Nn(284),Fn(686)]),i.map((e,t)=>`${t===0?"M":"L"}${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(" ")}function Qg(){let i=[];for(let e=0;e<=284;e+=14)i.push([Nn(e),Fn(uu(e))]);return i.map((e,t)=>`${t===0?"M":"L"}${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(" ")}var jg=Kg(),e_=Qg(),Er=[[0,1],[.1,1],[.22,1.9],[.28,2.4],[.42,6.2],[.52,14.5],[.64,32.6],[.76,32.2],[.8,20],[.86,6.6],[.92,2.4],[1,1]],Ua=i=>28+i*384,Sr=i=>{let e=Math.log10(Math.max(1,i)),t=Math.log10(38);return 156-e/t*116},t_=Er.map(([i,e],t)=>`${t===0?"M":"L"}${Ua(i).toFixed(1)},${Sr(e).toFixed(1)}`).join(" ");function Nu(i){for(let e=1;e<Er.length;e++){let[t,n]=Er[e-1],[s,r]=Er[e];if(i<=s){let o=(i-t)/(s-t||1e-6);return Math.pow(10,Math.log10(n)*(1-o)+Math.log10(r)*o)}}return 1}function n_(i){if(i<=.005)return"";let e=[];for(let[t,n]of Er)if(t<i)e.push([Ua(t),Sr(n)]);else break;return e.push([Ua(i),Sr(Nu(i))]),e.map((t,n)=>`${n===0?"M":"L"}${t[0].toFixed(1)},${t[1].toFixed(1)}`).join(" ")}function i_(i,e){let t=[],n=Math.min(i,267);for(let s=0;s<n;s+=9)t.push([Nn(s),Fn(Ia(s,0))]);return i>267&&t.push([Nn(267),Fn(Ia(267,0))]),t.push([Nn(i),Fn(e)]),t.map((s,r)=>`${r===0?"M":"L"}${s[0].toFixed(1)},${s[1].toFixed(1)}`).join(" ")}function s_(i){let s=(l,c=64)=>{let h=(l-90)*(Math.PI/180);return[86+c*Math.cos(h),86+c*Math.sin(h)]},r=(l,c,h=64)=>{let[u,f]=s(l,h),[p,m]=s(c,h),_=Math.abs(c-l)>180?1:0;return`M${u.toFixed(1)},${f.toFixed(1)} A${h},${h} 0 ${_},1 ${p.toFixed(1)},${m.toFixed(1)}`},o=l=>-135+l/100*270,a="";for(let l=0;l<=10;l++){let c=o(l*10),[h,u]=s(c,55),[f,p]=s(c,64-(l%5===0?18:14));a+=`<line x1="${h.toFixed(1)}" y1="${u.toFixed(1)}" x2="${f.toFixed(1)}" y2="${p.toFixed(1)}" stroke="${l%5===0?"#2b2d30":"#8b8e93"}" stroke-width="${l%5===0?2.2:1.3}" stroke-linecap="round"/>`}i.innerHTML=`
    <circle cx="86" cy="86" r="66" fill="#e9e6df"/>
    <path d="${r(o(0),o(100),64)}" fill="none" stroke="#d9d6ce" stroke-width="10" stroke-linecap="butt"/>
    <path d="${r(o(8),o(35),64)}" fill="none" stroke="#629be3" stroke-width="10"/>
    <path d="${r(o(66),o(88),64)}" fill="none" stroke="#2f855a" stroke-width="10"/>
    <path d="${r(o(90),o(100),64)}" fill="none" stroke="#d64545" stroke-width="10"/>
    ${a}
    <g id="n1-needle-g" transform="rotate(-135 86 86)">
      <line x1="86" y1="86" x2="86" y2="30" stroke="#f06a2a" stroke-width="4.2" stroke-linecap="round"/>
    </g>
    <circle cx="86" cy="86" r="33" fill="#ffffff" stroke="#e4e1d9" stroke-width="1.5"/>
    <text id="n1-val-txt" x="86" y="95" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="26" fill="#18191b">0</text>
  `}function r_(i){let e=Fn(686).toFixed(1),t=Nn(100).toFixed(1),n=Nn(200).toFixed(1),s=Sr(32.6).toFixed(1);i.innerHTML=`
    <g id="chart-lift-g">
      <line x1="${pi}" y1="${mi}" x2="${ws}" y2="${mi}" stroke="#c9c6be" stroke-width="1.2"/>
      <line x1="${pi}" y1="${Uu-6}" x2="${pi}" y2="${mi}" stroke="#c9c6be" stroke-width="1.2"/>
      <line x1="${pi}" y1="${e}" x2="${ws}" y2="${e}" stroke="#232528" stroke-width="2.0"/>
      <text x="${pi+6}" y="${Number(e)+17}" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="500" fill="#232528">WEIGHT 686 kN</text>
      <path d="${jg}" fill="none" stroke="#bdd5c7" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${e_}" fill="none" stroke="#85888e" stroke-width="1.6" stroke-dasharray="4 4"/>
      <text x="${ws+8}" y="${Fn(103)+4}" font-family="'JetBrains Mono', monospace" font-size="12" fill="#777a80">NO FLAP</text>
      <path id="lift-active-path" d="" fill="none" stroke="#2c7a52" stroke-width="3.2" stroke-linecap="round"/>
      <circle id="lift-dot" cx="${pi}" cy="${mi}" r="6.5" fill="#f3f1ed" stroke="#2c7a52" stroke-width="3"/>
      <text x="${t}" y="${mi+16}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11.5" fill="#888b90">100</text>
      <text x="${n}" y="${mi+16}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11.5" fill="#888b90">200</text>
      <text id="lift-big-num" x="${ws+10}" y="${Number(e)+22}" font-family="'Inter', sans-serif" font-weight="700" font-size="34" fill="#2c7a52">0</text>
      <text x="${ws+10}" y="${Number(e)+42}" font-family="'JetBrains Mono', monospace" font-size="12.5" fill="#6f7379">kN LIFT</text>
    </g>
    <g id="chart-core-g" style="display:none">
      <rect x="96"  y="26" width="44"  height="130" fill="#dce5f2" opacity="0.72"/>
      <rect x="146" y="26" width="136" height="130" fill="#dce5f2" opacity="0.72"/>
      <rect x="290" y="26" width="48"  height="130" fill="#f5e2d5" opacity="0.80"/>
      <rect x="344" y="26" width="60"  height="130" fill="#efe6db" opacity="0.80"/>
      <text x="118" y="19" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" fill="#7c8087">FAN</text>
      <text x="214" y="19" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" fill="#7c8087">COMPRESSOR</text>
      <text x="314" y="19" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" fill="#7c8087">BURN</text>
      <text x="374" y="19" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" fill="#7c8087">TURBINE</text>
      <line x1="88" y1="${s}" x2="290" y2="${s}" stroke="#9ea2a8" stroke-width="1.3" stroke-dasharray="3 3"/>
      <text x="82" y="${Number(s)+4}" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="700" fill="#232528">32.6\xD7</text>
      <path d="${t_}" fill="none" stroke="#c7c4bc" stroke-width="2.4" stroke-linejoin="round"/>
      <path id="core-active-path" d="" fill="none" stroke="#f06a2a" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
      <circle id="core-dot" cx="28" cy="156" r="6" fill="#ffffff" stroke="#222427" stroke-width="2.5" style="display:none"/>
    </g>
  `}function Fu(i,{onPartClick:e}){s_(i.gaugeSvg),r_(i.chartSvg),i.indexGrid.innerHTML=Mr.map((m,_)=>`
    <button type="button" class="part-item" data-part="${m.id}" data-num="${_+1}">
      <span class="part-head"><span class="part-num">${m.num}</span> <span class="part-name">${m.name}</span></span>
      <span class="part-desc">${m.desc}</span>
    </button>
  `).join(""),i.indexGrid.querySelectorAll(".part-item").forEach(m=>{m.addEventListener("click",()=>e(m.dataset.part))});let t=i.chartSvg.querySelector("#chart-lift-g"),n=i.chartSvg.querySelector("#chart-core-g"),s=i.chartSvg.querySelector("#lift-active-path"),r=i.chartSvg.querySelector("#lift-dot"),o=i.chartSvg.querySelector("#lift-big-num"),a=i.chartSvg.querySelector("#core-active-path"),l=i.chartSvg.querySelector("#core-dot"),c=i.gaugeSvg.querySelector("#n1-needle-g"),h=i.gaugeSvg.querySelector("#n1-val-txt"),u=new L;function f(m,_,g,d,M){return u.set(m[0],m[1],m[2]).applyMatrix4(_.matrixWorld).project(g),{x:(u.x*.5+.5)*d,y:(-u.y*.5+.5)*M,visible:u.z>-1&&u.z<1}}function p(m,{aircraft:_,camera:g,anchors:d,vw:M,vh:S,selectedPartId:x=null,hideCallouts:A=!1}={}){i.mThrustVal.textContent=String(m.thrustDisp),i.mSpeedVal.textContent=String(m.speedDisp),i.mLiftVal.textContent=String(m.liftDisp),i.mFlapVal.textContent=String(m.flapDisp),i.mThrustBar.style.width=`${Math.min(100,m.thrust/120*100).toFixed(1)}%`,i.mSpeedBar.style.width=`${Math.min(100,m.speed/290*100).toFixed(1)}%`,i.mLiftBar.style.width=`${Math.min(100,m.liftKn/686*100).toFixed(1)}%`,i.mFlapBar.style.width=`${Math.min(100,m.flapDeg/15*100).toFixed(1)}%`;for(let[w,F]of Object.entries(i.metricCards))F.classList.toggle("is-active",m.activeMetric===w);let T=m.chartMode==="pressure";if(i.chartTitle.textContent=T?"PRESSURE IN THE CORE":"LIFT AGAINST WEIGHT",i.chartStatus.textContent=m.chartStatus,i.chartStatus.classList.toggle("is-flying",m.chartStatusGreen),i.chartCaption.textContent=T?"Log scale: 1 = outside air. The line is one parcel.":"Lift over speed, km/h. Nose up: the line shoots up.",t.style.display=T?"none":"",n.style.display=T?"":"none",!T)s.setAttribute("d",i_(m.speed,m.liftKn)),r.setAttribute("cx",Nn(m.speed).toFixed(1)),r.setAttribute("cy",Fn(m.liftKn).toFixed(1)),o.textContent=String(m.liftDisp);else{let w=m.f>=418&&m.f<=575;a.setAttribute("d",w?n_(m.coreParcelS):""),l.style.display=w?"":"none",w&&(l.setAttribute("cx",Ua(m.coreParcelS).toFixed(1)),l.setAttribute("cy",Sr(Nu(m.coreParcelS)).toFixed(1)))}i.n1Status.textContent=m.n1Status;let D=-135+m.n1/100*270;c.setAttribute("transform",`rotate(${D.toFixed(1)} 86 86)`),h.textContent=String(m.n1Disp);for(let[w,F]of Object.entries(i.checklist))F.classList.toggle("is-on",!!m.check[w]);let N=x?Mr.findIndex(w=>w.id===x)+1:m.activePart;if(i.indexGrid.querySelectorAll(".part-item").forEach(w=>{let F=Number(w.dataset.num),B=N>0&&F===N,H=N>0&&F!==N;w.classList.toggle("is-active",B),w.classList.toggle("is-dim",H)}),m.stageCard?(i.stageCard.classList.add("is-visible"),i.stageNum.textContent=m.stageCard.stage,i.stageTitle.textContent=m.stageCard.title,i.stageOrange.textContent=m.stageCard.orange,i.stageBlack.textContent=m.stageCard.black):i.stageCard.classList.remove("is-visible"),m.speedTag?(i.speedTag.textContent=m.speedTag,i.speedTag.classList.add("is-visible")):i.speedTag.classList.remove("is-visible"),i.bottomLeftTag.textContent=m.bottomLeftTag,m.banner?(i.banner.textContent=m.banner,i.banner.classList.add("is-visible")):i.banner.classList.remove("is-visible"),i.footerRight.textContent=m.footerRight,!A&&m.callout&&_&&g&&M>0&&S>0){let w=f(m.callout.anchor,_,g,M,S);w.visible&&w.x>24&&w.x<M-24&&w.y>24&&w.y<S-24?(i.callout.classList.add("is-visible"),i.callout.classList.toggle("is-left",m.callout.side==="left"),i.callout.style.left=`${w.x.toFixed(1)}px`,i.callout.style.top=`${w.y.toFixed(1)}px`,i.calloutNum.textContent=String(m.callout.num),i.calloutLbl.textContent=m.callout.label):i.callout.classList.remove("is-visible")}else i.callout.classList.remove("is-visible");let y=!A&&m.f>=424&&m.f<=565&&d&&_&&g,P=!A&&m.f>=716&&m.f<=880&&d&&_&&g;if(y||P){let w=y?d.heroEngineBall:d.heroWingBall,F=f([w.x,w.y,w.z],_,g,M,S);if(F.visible&&F.x>30&&F.x<M-30&&F.y>30&&F.y<S-30){i.airTag.classList.add("is-visible");let B=F.x,H=F.y-(M<=520?18:26);if(M<=520&&m.stageCard){let W=i.stageCard.offsetLeft+i.stageCard.offsetWidth+6,O=i.stageCard.offsetTop+i.stageCard.offsetHeight+4,J=(i.airTag.offsetWidth||56)*.5,ie=i.airTag.offsetHeight||20;B-J<W&&H-ie<O&&(B=Math.min(M-J-10,W+J+4))}i.airTag.style.left=`${B.toFixed(1)}px`,i.airTag.style.top=`${H.toFixed(1)}px`}else i.airTag.classList.remove("is-visible")}else i.airTag.classList.remove("is-visible");let C=!A&&m.f>=716&&m.f<=880;if(i.s5Overlay.classList.toggle("is-visible",C),C&&_&&g){let w=m.f>=750&&m.f<=880;if(i.s5LiftLbl.style.display=w?"":"none",i.s5WeightLbl.style.display=w?"":"none",w&&d){let F=f([d.liftTip.x,d.liftTip.y,d.liftTip.z],_,g,M,S),B=f([d.weightTip.x,d.weightTip.y,d.weightTip.z],_,g,M,S);i.s5LiftLbl.style.left=`${(F.x-42).toFixed(1)}px`,i.s5LiftLbl.style.top=`${Math.max(24,F.y-12).toFixed(1)}px`,i.s5WeightLbl.style.left=`${(B.x-56).toFixed(1)}px`,i.s5WeightLbl.style.top=`${Math.min(S-42,B.y-8).toFixed(1)}px`}}}return{update:p}}var o_={overview:{label:"Overview",target:[0,3,0],pos:[32.3,25,46.2],fov:32.8},engine:{label:"Engine",target:[5,1.85,5.8],pos:[10.4,3.35,13.8],fov:28},wing:{label:"Wing",target:[-.8,3.3,8.5],pos:[3.2,4.7,15.8],fov:28.5,forceWingCut:!0},airflow:{label:"Airflow",target:[-.7,3.28,8.5],pos:[-.95,3.3,20.6],fov:28.8,forceFrame:765},gear:{label:"Gear",target:[.2,1.8,2.2],pos:[6.8,3.4,14],fov:29,forceGearCut:!0}};function a_(i){let e=JSON.parse(JSON.stringify(i.keyframes||i));e[705]={az:.24,el:-.08,pos:[4.2,4.4,18.8],f:2060,belt:null,pitch:0,lift:0,source:"stage5_in"};for(let n of["712","720","765","825","870","886"])if(e[n]){let s=n==="870"?7.6:n==="886"?9.8:0;e[n].az=-.01,e[n].el=0,e[n].pos=[-.72,3.3+(s>0?s*.025:0),21],e[n].f=2150,e[n].pitch=s*Math.PI/180,e[n].lift=0}e[895]={az:.36,el:-.11,pos:[4.5,4.1,17.6],f:2120,belt:null,pitch:8.5*Math.PI/180,lift:0,source:"stage5_out"};let t=[["900",1.2,0],["915",1.8,0],["930",3.2,0],["956",4.8,.48],["968",6.2,.82],["988",8.8,1.42]];for(let[n,s,r]of t)e[n]&&(e[n].az=.42,e[n].el=-.145,e[n].pos=[5.65,3.45+r*.72,14.4],e[n].f=2120,e[n].pitch=s*Math.PI/180,e[n].lift=r);return{keyframes:e}}async function c_(){let i=new URLSearchParams(location.search),e=i.get("poster")==="1";e&&document.documentElement.classList.add("poster-mode");let t=document.getElementById("stage-canvas"),n=document.getElementById("stage-wrap"),s=new Sa({canvas:t,antialias:!0,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});s.setClearColor(15987181,1),s.outputColorSpace=vt,s.toneMapping=Do,s.toneMappingExposure=1.04,s.shadowMap.enabled=!0,s.shadowMap.type=fr;let r=au(a_(ou)),o=Du(su,ru,{shadows:!0});o.scene.background=new Ke(15987181);let a=new Ms(s),l=a.fromScene(new Ta,.04).texture;o.scene.environment=l,o.scene.environmentIntensity=.34,a.dispose();let c=new Ot(32,1080/1113,.25,350),h={mode:"auto",target:new L(0,2.8,0),spherical:new dr(56,1.25,.62),flyFromPos:new L,flyToPos:new L,flyFromTgt:new L,flyToTgt:new L,flyFromFov:32,flyToFov:32,flyT:1,manualFov:32,forceWingCut:!1,forceGearCut:!1,selectedPartId:null},u=4.2,f=92,p=.18,m=Math.PI*.485;function _(ee=null){let ue=new L(0,0,-1).applyQuaternion(c.quaternion);if(ee)h.target.copy(ee);else{let ae=Math.max(8,Math.min(58,c.position.distanceTo(new L(0,2.5,2.5))));h.target.copy(c.position).addScaledVector(ue,ae),h.target.y=Math.max(.4,Math.min(7,h.target.y))}let I=c.position.clone().sub(h.target);h.spherical.setFromVector3(I),h.spherical.radius=Math.max(u,Math.min(f,h.spherical.radius)),h.spherical.phi=Math.max(p,Math.min(m,h.spherical.phi)),h.manualFov=c.fov}function g(){h.spherical.radius=Math.max(u,Math.min(f,h.spherical.radius)),h.spherical.phi=Math.max(p,Math.min(m,h.spherical.phi)),h.target.y=Math.max(.25,Math.min(12,h.target.y)),h.target.x=Math.max(-24,Math.min(24,h.target.x)),h.target.z=Math.max(-18,Math.min(18,h.target.z));let ee=new L().setFromSpherical(h.spherical);c.position.copy(h.target).add(ee),c.position.y<.45&&(c.position.y=.45),c.fov=h.manualFov,c.lookAt(h.target),c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}function d(ee,ue,I=30,{forceWingCut:ae=!1,forceGearCut:re=!1,partId:te=null}={}){h.flyFromPos.copy(c.position),h.mode==="auto"&&_(),h.flyFromTgt.copy(h.target),h.flyFromFov=c.fov,h.flyToPos.set(ee[0],ee[1],ee[2]),h.flyToTgt.set(ue[0],ue[1],ue[2]),h.flyToFov=I,h.flyT=0,h.mode="fly",h.forceWingCut=ae,h.forceGearCut=re,h.selectedPartId=te,o.setHighlightPart(te),F()}let M=i.has("frame")?Number(i.get("frame")):60,S=i.get("autoplay")!=="0",x=performance.now(),A={mThrustVal:document.getElementById("m-thrust-val"),mSpeedVal:document.getElementById("m-speed-val"),mLiftVal:document.getElementById("m-lift-val"),mFlapVal:document.getElementById("m-flap-val"),mThrustBar:document.getElementById("m-thrust-bar"),mSpeedBar:document.getElementById("m-speed-bar"),mLiftBar:document.getElementById("m-lift-bar"),mFlapBar:document.getElementById("m-flap-bar"),metricCards:{weight:document.getElementById("mc-weight"),thrust:document.getElementById("mc-thrust"),speed:document.getElementById("mc-speed"),lift:document.getElementById("mc-lift"),flap:document.getElementById("mc-flap"),bypass:document.getElementById("mc-bypass")},chartTitle:document.getElementById("chart-title"),chartStatus:document.getElementById("chart-status"),chartSvg:document.getElementById("chart-svg"),chartCaption:document.getElementById("chart-caption"),n1Status:document.getElementById("n1-status"),gaugeSvg:document.getElementById("gauge-svg"),checklist:{engines:document.getElementById("chk-engines"),flaps:document.getElementById("chk-flaps"),roll:document.getElementById("chk-roll"),noseUp:document.getElementById("chk-noseup"),gearUp:document.getElementById("chk-gearup")},indexGrid:document.getElementById("index-grid"),stageCard:document.getElementById("hud-stage-card"),stageNum:document.getElementById("hud-stage-num"),stageTitle:document.getElementById("hud-stage-title"),stageOrange:document.getElementById("hud-stage-orange"),stageBlack:document.getElementById("hud-stage-black"),speedTag:document.getElementById("hud-speed-tag"),bottomLeftTag:document.getElementById("hud-bl-tag"),banner:document.getElementById("hud-banner"),callout:document.getElementById("hud-callout"),calloutNum:document.getElementById("hud-callout-num"),calloutLbl:document.getElementById("hud-callout-lbl"),airTag:document.getElementById("hud-air-tag"),s5Overlay:document.getElementById("hud-s5-overlay"),s5LiftLbl:document.getElementById("s5-lift-lbl"),s5WeightLbl:document.getElementById("s5-weight-lbl"),footerRight:document.getElementById("footer-right")},T=document.getElementById("btn-play"),D=document.getElementById("timeline-scrub"),N=document.getElementById("timeline-time"),E=[...document.querySelectorAll("[data-stage]")],y=[...document.querySelectorAll("[data-view]")],P=document.getElementById("btn-reset"),C=document.getElementById("btn-fullscreen");function w(){T.textContent=S?"\u275A\u275A":"\u25B6",T.setAttribute("aria-label",S?"Pause":"Play")}function F(){y.forEach(ee=>{let ue=ee.dataset.view;ee.classList.toggle("is-active",ue==="auto"&&h.mode==="auto"||h.activeView===ue&&h.mode!=="auto")})}function B(ee){let ue=Mr.find(Ve=>Ve.id===ee);if(!ue)return;M=ue.frame,S=!1,w();let I=r.sample(M),ae=I.lift||0,re=I.pitch||0,te=Math.cos(re),K=Math.sin(re),Ee=ue.focus[0]*te-ue.focus[1]*K,fe=ue.focus[0]*K+ue.focus[1]*te+ae,Se=ue.focus[2];h.activeView=null,d([Ee+ue.camOff[0],fe+ue.camOff[1],Se+ue.camOff[2]],[Ee,fe,Se],28.5,{forceWingCut:ue.id==="slat"||ue.id==="flap",forceGearCut:ue.id==="gear",partId:ue.id})}let H=Fu(A,{onPartClick:B});E.forEach(ee=>{ee.addEventListener("click",()=>{let ue=Ca.find(I=>I.id===Number(ee.dataset.stage));ue&&(M=ue.frame,h.mode="auto",h.activeView="auto",h.forceWingCut=!1,h.forceGearCut=!1,h.selectedPartId=null,o.setHighlightPart(null),F())})}),y.forEach(ee=>{ee.addEventListener("click",()=>{let ue=ee.dataset.view;if(ue==="auto"){h.mode="auto",h.activeView="auto",h.forceWingCut=!1,h.forceGearCut=!1,h.selectedPartId=null,o.setHighlightPart(null),F();return}let I=o_[ue];I&&(h.activeView=ue,I.forceFrame!=null&&(M=I.forceFrame),d(I.pos,I.target,I.fov,{forceWingCut:!!I.forceWingCut,forceGearCut:!!I.forceGearCut,partId:null}))})}),T.addEventListener("click",()=>{S=!S,w()}),D.addEventListener("input",()=>{M=Number(D.value),h.selectedPartId&&(h.selectedPartId=null,o.setHighlightPart(null))});function W(){h.mode="auto",h.activeView="auto",h.forceWingCut=!1,h.forceGearCut=!1,h.selectedPartId=null,o.setHighlightPart(null),M=60,S=!0,w(),F()}P.addEventListener("click",W),C.addEventListener("click",()=>{let ee=document.getElementById("app-root");document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):ee.requestFullscreen?.().catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{C.textContent=document.fullscreenElement?"\u2922 Exit":"\u26F6 Full",pe()});let O=new Map,J=null,ie=0,ce=0,le=0;function Ae(){h.mode!=="manual"&&(_(h.mode==="fly"?h.target:null),h.mode="manual",h.activeView=null,F())}t.addEventListener("contextmenu",ee=>ee.preventDefault()),t.addEventListener("pointerdown",ee=>{if(t.setPointerCapture(ee.pointerId),O.set(ee.pointerId,{x:ee.clientX,y:ee.clientY,button:ee.button}),Ae(),O.size===1)J=ee.button===2||ee.shiftKey?"pan":"orbit",ie=ee.clientX,ce=ee.clientY;else if(O.size===2){J="pinch";let[ue,I]=[...O.values()];le=Math.hypot(ue.x-I.x,ue.y-I.y)||1,ie=(ue.x+I.x)*.5,ce=(ue.y+I.y)*.5}}),t.addEventListener("pointermove",ee=>{if(O.has(ee.pointerId)){if(O.set(ee.pointerId,{x:ee.clientX,y:ee.clientY,button:O.get(ee.pointerId).button}),O.size===1&&J==="orbit"){let ue=ee.clientX-ie,I=ee.clientY-ce;ie=ee.clientX,ce=ee.clientY,h.spherical.theta-=ue*.0065,h.spherical.phi-=I*.0055,g()}else if(O.size===1&&J==="pan"){let ue=ee.clientX-ie,I=ee.clientY-ce;ie=ee.clientX,ce=ee.clientY,Re(ue,I)}else if(O.size===2){let[ue,I]=[...O.values()],ae=Math.hypot(ue.x-I.x,ue.y-I.y)||1,re=(ue.x+I.x)*.5,te=(ue.y+I.y)*.5,K=le/ae;h.spherical.radius*=K,Re(re-ie,te-ce),le=ae,ie=re,ce=te}}});let ze=ee=>{if(O.delete(ee.pointerId),O.size===0)J=null;else if(O.size===1){let[ue]=[...O.values()];J="orbit",ie=ue.x,ce=ue.y}};t.addEventListener("pointerup",ze),t.addEventListener("pointercancel",ze),t.addEventListener("wheel",ee=>{ee.preventDefault(),Ae();let ue=ee.deltaY>0?1.09:.917;h.spherical.radius*=ue,g()},{passive:!1});function Re(ee,ue){let I=h.spherical.radius*.0014,ae=new L().setFromMatrixColumn(c.matrixWorld,0),re=new L().setFromMatrixColumn(c.matrixWorld,1);h.target.addScaledVector(ae,-ee*I),h.target.addScaledVector(re,ue*I),g()}let X=1080,Z=680;function pe(){let ee=n.getBoundingClientRect();X=Math.max(200,Math.round(ee.width)),Z=Math.max(200,Math.round(ee.height));let ue=Math.min(window.devicePixelRatio||1,e?1:1.5);s.setPixelRatio(ue),s.setSize(X,Z,!1),c.aspect=X/Z,c.updateProjectionMatrix()}window.addEventListener("resize",pe),pe();function Ie(ee=0){let ue=r.sample(M),I=o.update(M,ue,{forceWingCut:h.forceWingCut,forceGearCut:h.forceGearCut});if(h.mode==="auto"){let ae=.9703504043126685,re=2*Math.atan(556.5/ue.f)*180/Math.PI;c.fov=re,c.aspect=ae,c.near=.25,c.far=350,c.rotation.order="YXZ",c.rotation.set(ue.el,ue.az,0),c.position.set(ue.pos[0],ue.pos[1],ue.pos[2]);let te=Math.min(X/1080,Z/680),K=1080*te,Ee=1113*te,fe=(K-X)*.5,Se=620*te-Z*.5;c.setViewOffset(K,Ee,fe,Se,X,Z),c.updateProjectionMatrix(),c.updateMatrixWorld(!0)}else if(h.mode==="fly"){c.clearViewOffset(),c.aspect=X/Z,h.flyT=Math.min(1,h.flyT+Math.max(.03,ee*2.1));let ae=h.flyT*h.flyT*(3-2*h.flyT);c.position.lerpVectors(h.flyFromPos,h.flyToPos,ae),h.target.lerpVectors(h.flyFromTgt,h.flyToTgt,ae),c.fov=h.flyFromFov+(h.flyToFov-h.flyFromFov)*ae,c.lookAt(h.target),c.updateProjectionMatrix(),c.updateMatrixWorld(!0),h.flyT>=1&&(_(h.target),h.mode="manual")}else c.clearViewOffset(),c.aspect=X/Z,g();s.render(o.scene,c),D.value=String(Math.round(M)),N.textContent=`${(M/30).toFixed(1)}s / 35.0s`,E.forEach(ae=>{let re=Ca.find(te=>te.id===Number(ae.dataset.stage));ae.classList.toggle("is-active",re&&M>=re.start&&M<=re.end)}),H.update(I,{aircraft:o.aircraft,camera:c,anchors:o.anchors,vw:X,vh:Z,selectedPartId:h.selectedPartId,hideCallouts:h.mode!=="auto"})}o.update(M,r.sample(M));try{s.compileAsync?await s.compileAsync(o.scene,c):s.compile(o.scene,c)}catch{}Ie(0),w(),F(),document.documentElement.classList.add("is-ready");function ye(ee){let ue=Math.min(.05,Math.max(0,(ee-x)*.001));x=ee,S&&(M=(M+ue*30)%1050),Ie(ue),requestAnimationFrame(ye)}requestAnimationFrame(ye),window.__WING29={ready:!0,setFrame(ee){return S=!1,w(),h.mode="auto",h.forceWingCut=!1,h.forceGearCut=!1,h.selectedPartId=null,o.setHighlightPart(null),M=(Number(ee)%1050+1050)%1050,Ie(0),M},play(){S=!0,w()},pause(){S=!1,w()},jumpStage(ee){let ue=Ca.find(I=>I.id===Number(ee));ue&&(M=ue.frame,h.mode="auto",Ie(0))},focusPart(ee){B(ee),h.flyT=1,Ie(1)},setView(ee){let ue=y.find(I=>I.dataset.view===ee);ue&&ue.click(),h.mode==="fly"&&(h.flyT=1,Ie(1))},reset:W,getState(){return{frame:Number(M.toFixed(2)),playing:S,camMode:h.mode,camPos:c.position.toArray().map(ee=>Number(ee.toFixed(2))),radius:Number(h.spherical.radius.toFixed(2)),phi:Number(h.spherical.phi.toFixed(3)),selectedPartId:h.selectedPartId,vw:X,vh:Z,scrollW:document.documentElement.scrollWidth,clientW:document.documentElement.clientWidth}}}}c_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
